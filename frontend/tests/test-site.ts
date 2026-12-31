import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import mongoose from "@/lib/mongoose";
import { connectToDatabase } from "@backend/connect";
import { createAuth } from "@/lib/auth/config";

// Starts the finished website with its own empty database, and removes that database at the end.
// It never touches the real database and never sends an email.

const PORT = 3990;
export const SITE = `http://localhost:${PORT}`;
export const ADMIN = { name: "Test Admin", email: "admin@example.com", password: randomBytes(12).toString("hex") };

const PREFIX = "virelto_test_";
let server: ChildProcess | undefined;

export async function startSite() {
  const uri = new URL(process.env.MONGODB_URI ?? "");
  uri.pathname = `/${PREFIX}${randomBytes(4).toString("hex")}`;
  Object.assign(process.env, { MONGODB_URI: uri.href, RESEND_API_KEY: "", NOTIFY_EMAIL: "", CLOUDINARY_API_SECRET: "", NODE_ENV: "production" });

  const tsx = ["node_modules/tsx/dist/cli.mjs", "--tsconfig", "../backend/tsconfig.json"];
  execFileSync(process.execPath, [...tsx, "../backend/seed.ts"]);
  await connectToDatabase();
  const { api } = await createAuth({ allowSignUp: true });
  await api.signUpEmail({ body: ADMIN });

  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
  for (let i = 0; i < 80; i++) {
    if (await fetch(`${SITE}/admin/login`).then((response) => response.ok, () => false)) return;
    await new Promise((done) => setTimeout(done, 250));
  }
  throw new Error("The website did not start. Run npm run build first, then npm test.");
}

export async function stopSite() {
  server?.kill();
  // A last check, so a mistake can never delete the real database.
  if (mongoose.connection.name?.startsWith(PREFIX)) await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
}

export const collection = (name: string) => mongoose.connection.collection(name);

/** Everything in the database, except the counters for too many tries. */
export async function snapshot() {
  const names = (await mongoose.connection.listCollections()).map(({ name }) => name).filter((name) => name !== "ratelimits").sort();
  return JSON.stringify(await Promise.all(names.map((name) => collection(name).find().sort({ _id: 1 }).toArray())));
}

interface ServerAction {
  id: string;
  name: string;
  /** A page that has this action. */
  path: string;
}

/** All Server Actions of the built website, so a new action is tested without changing the tests. */
export function serverActions(): ServerAction[] {
  const manifest: { node: Record<string, { exportedName: string; workers: Record<string, unknown> }> } =
    JSON.parse(readFileSync(".next/server/server-reference-manifest.json", "utf8"));
  return Object.entries(manifest.node).map(([id, { exportedName, workers }]) => ({
    id,
    name: exportedName,
    path: Object.keys(workers)[0]
      .replace(/^app/, "").replace(/\/\([^)]+\)/g, "").replace(/\/page$/, "")
      .replace("[section]", "products").replace("[page]", "home").replace("[id]", "0".repeat(24)).replace("[slug]", "none") || "/",
  }));
}

/** Calls a Server Action the way an attacker would: directly, without the screen. */
export async function callAction(name: string, args: unknown[], headers: Record<string, string> = {}) {
  const action = serverActions().find((item) => item.name === name);
  if (!action) throw new Error(`There is no action called ${name}.`);
  const response = await fetch(SITE + action.path, {
    method: "POST",
    redirect: "manual",
    headers: { "next-action": action.id, "content-type": "text/plain;charset=UTF-8", origin: SITE, ...headers },
    body: JSON.stringify(args),
  });
  return { status: response.status, text: await response.text() };
}

/** Sends the login form as a browser without JavaScript does. */
export async function logIn(email: string, password: string, address: string) {
  const page = await (await fetch(`${SITE}/admin/login`)).text();
  const form = new FormData();
  for (const [tag] of page.matchAll(/<input type="hidden"[^>]*>/g)) {
    const read = (key: string) => (new RegExp(`${key}="([^"]*)"`).exec(tag)?.[1] ?? "").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    form.append(read("name"), read("value"));
  }
  form.append("email", email);
  form.append("password", password);
  const response = await fetch(`${SITE}/admin/login`, {
    method: "POST", body: form, redirect: "manual", headers: { origin: SITE, "x-forwarded-for": address },
  });
  const cookies = response.headers.getSetCookie();
  return { status: response.status, text: await response.text(), cookies, cookie: cookies.map((line) => line.split(";")[0]).join("; ") };
}

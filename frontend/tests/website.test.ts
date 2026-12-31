import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { after, before, describe, mock, test } from "node:test";
import { countAttempt } from "@backend/rate-limit";
import { ADMIN, callAction, collection, logIn, serverActions, SITE, snapshot, startSite, stopSite } from "./test-site";

// Run it inside frontend/ with: npm run build, then npm test

before(startSite, { timeout: 90_000 });
after(stopSite);

const get = (address: string, cookie = "") => fetch(SITE + address, { redirect: "manual", headers: { cookie } });
const ADMIN_PAGES = [
  "", "/products", "/features", "/solutions", "/services", "/industries", "/integrations", "/blog", "/testimonials", "/team",
  "/inquiries", "/demo-requests", "/media", "/settings", "/texts/home", "/texts/about", "/texts/pages", "/texts/chat",
].map((page) => `/admin${page}`);
/** Visitors may call only these. Every other action must ask for a login. */
const PUBLIC_ACTIONS = ["submitRequest", "login", "logout", "requestCode", "resetPassword"];

describe("login", () => {
  test("a wrong password and an unknown email get the same answer and no cookie", async () => {
    const wrong = await logIn(ADMIN.email, "wrong-password-123", "10.0.0.1");
    const unknown = await logIn("nobody@example.com", "wrong-password-123", "10.0.0.1");
    for (const answer of [wrong, unknown]) {
      assert.match(answer.text, /The email or the password is not correct\./);
      assert.equal(answer.cookies.length, 0);
    }
  });

  test("the right password opens every admin page, and the cookie is protected", async () => {
    const { cookie, cookies, status } = await logIn(ADMIN.email, ADMIN.password, "10.0.0.2");
    assert.equal(status, 303);
    const session = cookies.find((line) => line.includes("session_token")) ?? "";
    for (const part of ["__secure-", "; httponly", "; secure", "; samesite=lax"]) {
      assert.ok(session.toLowerCase().includes(part), `${part} is missing in: ${session.replace(/=[^;]+/, "=...")}`);
    }
    const pages = await Promise.all(ADMIN_PAGES.map(async (page) => [page, (await get(page, cookie)).status]));
    assert.deepEqual(pages, ADMIN_PAGES.map((page) => [page, 200]));
  });

  test("after logging out, a copied cookie does not work any more", async () => {
    const { cookie } = await logIn(ADMIN.email, ADMIN.password, "10.0.0.3");
    assert.equal((await get("/admin", cookie)).status, 200);
    await callAction("logout", [], { cookie });
    assert.equal((await get("/admin", cookie)).status, 307);
  });

  test("the sixth try is stopped, even with the right password", async () => {
    for (let i = 0; i < 5; i++) await logIn("someone@example.com", "wrong-password-123", "10.0.0.4");
    const sixth = await logIn(ADMIN.email, ADMIN.password, "10.0.0.4");
    assert.match(sixth.text, /Too many tries/);
    assert.equal(sixth.cookies.length, 0);
  });

  test("the ten minutes start at the first try, and a new period starts after them", async () => {
    const minute = 60_000;
    const who = "test-counter";
    const start = Date.UTC(2030, 0, 1, 12, 9, 59); // One second before a new block of ten minutes on the clock.
    mock.timers.enable({ apis: ["Date"], now: start });
    try {
      for (let i = 0; i < 5; i++) assert.equal(await countAttempt(who, 5), true);
      mock.timers.setTime(start + 9 * minute);
      assert.equal(await countAttempt(who, 5), false);
      mock.timers.setTime(start + 11 * minute);
      const together = await Promise.all(Array.from({ length: 12 }, () => countAttempt(who, 5)));
      assert.equal(together.filter(Boolean).length, 5);
    } finally {
      mock.timers.reset();
    }
  });

  test("nobody can make an account from outside", async () => {
    const users = await collection("adminusers").countDocuments();
    for (const address of ["/api/auth/sign-up/email", "/api/auth/sign-in/email", "/api/auth/get-session"]) {
      const response = await fetch(SITE + address, { method: "POST", body: JSON.stringify(ADMIN), headers: { origin: SITE } });
      assert.equal(response.status, 404, address);
    }
    assert.equal(await collection("adminusers").countDocuments(), users);
  });
});

describe("permissions", () => {
  const visitors = { "no cookie": "", "made-up cookie": "__Secure-virelto.session_token=abc.def; virelto.session_token=abc.def" };

  for (const [visitor, cookie] of Object.entries(visitors)) {
    test(`${visitor}: every admin page sends the visitor to the login`, async () => {
      for (const page of ADMIN_PAGES) {
        const response = await get(page, cookie);
        assert.equal(response.status, 307, page);
        assert.ok(response.headers.get("location")?.endsWith("/admin/login"), page);
      }
      for (const kind of ["inquiry", "demo"]) assert.equal((await get(`/admin/export/${kind}`, cookie)).status, 401);
    });

    test(`${visitor}: every admin action is refused and changes nothing`, async () => {
      const item = await collection("products").findOne();
      const now = await snapshot();
      const actions = serverActions().map(({ name }) => name).filter((name) => !PUBLIC_ACTIONS.includes(name));
      assert.ok(actions.length >= 16);
      for (const name of actions) {
        for (const args of [["products", String(item?._id), true], [String(item?._id)], []]) {
          const { status, text } = await callAction(name, args, { cookie });
          assert.ok(status < 500, `${name}: ${status}`);
          assert.match(text, /your login has ended/, name);
        }
      }
      assert.equal(await snapshot(), now);
    });
  }

  test("a logged-in admin with wrong data changes nothing either", async () => {
    const { cookie } = await logIn(ADMIN.email, ADMIN.password, "10.0.0.5");
    const now = await snapshot();
    const actions = serverActions().map(({ name }) => name).filter((name) => ![...PUBLIC_ACTIONS, "listPictures"].includes(name));
    const wrong = [[], [null, null, null], ["adminusers", { $ne: null }, {}], ["__proto__", "x", { status: "New" }], [{ $gt: "" }]];
    const calls = actions.flatMap((name) => wrong.map((args) => ({ name, args })));
    // Four at a time: faster, and still easy for a laptop.
    while (calls.length) {
      await Promise.all(calls.splice(0, 4).map(async ({ name, args }) => {
        const { status, text } = await callAction(name, args, { cookie });
        assert.ok(status < 500, `${name}: ${status}`);
        assert.doesNotMatch(text, /"ok":true/, name);
      }));
    }
    assert.equal(await snapshot(), now);
  });
});

describe("forms", () => {
  const contact = {
    name: "Sara Test", email: "sara@example.com", phone: "+1 415 555 0100", company: "", subject: "A question",
    message: "<script>alert(1)</script> Hello",
  };
  const demo = { ...contact, subject: undefined, country: "Kenya", interest: "Power Dialer", time: "Morning" };
  const chat = { name: "Omar", contact: "omar@example.com", product: "AI Dialer", message: "20 agents" };
  const send = (kind: string, data: object, address: string, extra: object = {}) =>
    callAction("submitRequest", [{ request: { kind, data }, page: "/contact", trap: "", filledInMs: 9000, ...extra }], { "x-forwarded-for": address });
  const count = async () => (await collection("inquiries").countDocuments()) + (await collection("demorequests").countDocuments());

  test("the contact form, demo form and chatbot are saved", async () => {
    for (const [kind, data] of [["contact", contact], ["demo", demo], ["chat", chat]] as const) {
      assert.match((await send(kind, data, "10.0.1.1")).text, /"saved"/, kind);
    }
    const saved = await collection("inquiries").findOne({ email: contact.email });
    assert.equal(saved?.message, contact.message);
    assert.equal(saved?.status, "New");
    assert.ok(await collection("demorequests").findOne({ country: "Kenya", interest: "Power Dialer" }));
    assert.ok(await collection("inquiries").findOne({ source: "chatbot", name: "Omar" }));
  });

  test("the admin sees the request, and code in it is only text", async () => {
    const { cookie } = await logIn(ADMIN.email, ADMIN.password, "10.0.0.6");
    const saved = await collection("inquiries").findOne({ email: contact.email });
    const page = await (await get(`/admin/inquiries/${saved?._id}`, cookie)).text();
    assert.ok(page.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
    assert.ok(!page.includes("<script>alert(1)</script>"));
  });

  test("wrong data and spam are not saved, and the answer never says saved", async () => {
    const before = await count();
    const answers = await Promise.all([
      send("contact", { ...contact, email: "wrong" }, "10.0.1.2"),
      send("contact", { ...contact, name: "" }, "10.0.1.2"),
      send("contact", { ...contact, name: { $gt: "" } }, "10.0.1.2"),
      send("contact", { ...contact, message: "a".repeat(3001) }, "10.0.1.2"),
      send("demo", { ...demo, time: "Midnight" }, "10.0.1.2"),
      send("adminusers", contact, "10.0.1.2"),
      send("contact", contact, "10.0.1.2", { trap: "I am a robot" }),
      send("contact", contact, "10.0.1.2", { filledInMs: 100 }),
      send("contact", contact, "10.0.1.2", { page: "https://evil.example" }),
      callAction("submitRequest", [null]),
    ]);
    for (const { text } of answers) assert.doesNotMatch(text, /"saved"/);
    assert.equal(await count(), before);
  });

  test("the sixth message in ten minutes from one connection is stopped", async () => {
    const before = await count();
    for (let i = 0; i < 5; i++) await send("contact", contact, "10.0.1.3");
    assert.match((await send("contact", contact, "10.0.1.3")).text, /"too-many"/);
    assert.equal(await count(), before + 5);
  });
});

describe("the finished website", () => {
  test("sends the security headers", async () => {
    for (const page of ["/admin/login", "/contact"]) {
      const { headers } = await get(page);
      assert.match(headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
      assert.equal(headers.get("x-content-type-options"), "nosniff");
      assert.equal(headers.get("x-frame-options"), "DENY");
      assert.equal(headers.get("x-powered-by"), null);
    }
  });

  test("does not give out private files", async () => {
    for (const file of ["/.env.local", "/.env", "/package.json", "/../.env.local", "/_next/server/server-reference-manifest.json"]) {
      assert.equal((await get(file)).status, 404, file);
    }
  });

  test("has no secret in the files for the browser", () => {
    const env = readFileSync(".env.local", "utf8");
    const secrets = ["MONGODB_URI", "BETTER_AUTH_SECRET", "RESEND_API_KEY", "CLOUDINARY_API_SECRET", "NOTIFY_EMAIL"].flatMap((name) => {
      const value = new RegExp(`^${name}=["']?([^"'\\r\\n]+)`, "m").exec(env)?.[1];
      return value ? [{ name, value }] : [];
    });
    const files = readdirSync(".next/static", { recursive: true, withFileTypes: true }).filter((file) => file.isFile());
    assert.ok(files.length > 10);
    for (const file of files) {
      const text = readFileSync(path.join(file.parentPath, file.name), "utf8");
      for (const { name, value } of secrets) assert.ok(!text.includes(value) && !text.includes(name), `${name} is in ${file.name}`);
    }
  });
});

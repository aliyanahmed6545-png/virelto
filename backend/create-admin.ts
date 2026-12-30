// Makes the admin login, or replaces it when the password is lost.
// Run it inside frontend/ with: npm run admin:create

import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { createAuth } from "@/lib/auth/config";
import { isEmail, MAX_PASSWORD, MIN_PASSWORD } from "@/lib/validation/login";
import { connectToDatabase } from "./connect";

let hidden = false;
const screen = new Writable({
  write(chunk, _encoding, done) {
    if (!hidden) process.stdout.write(chunk);
    done();
  },
});
const terminal = createInterface({ input: process.stdin, output: screen, terminal: process.stdin.isTTY });
const lines = terminal[Symbol.asyncIterator]();

/** Asks a question in the terminal. A secret answer is not shown while it is typed. */
async function ask(question: string, secret = false): Promise<string> {
  if (process.stdin.isTTY && !secret) {
    terminal.setPrompt(question); // Keeps the question on the line when the answer is corrected.
    terminal.prompt();
  } else {
    process.stdout.write(question);
    hidden = secret;
  }
  const { value, done } = await lines.next();
  hidden = false;
  if (secret) process.stdout.write("\n");
  if (done) throw new Error("Stopped. Nothing was changed.");
  return value;
}

async function askUntil(question: string, problem: (answer: string) => string | undefined, secret = false) {
  for (;;) {
    const answer = await ask(question, secret);
    const text = problem(answer);
    if (!text) return answer;
    console.log(`  ${text}`);
  }
}

/** Better Auth makes its indexes in the background. Closing the connection too early would stop that. */
async function indexesReady(sessions: { indexes(): Promise<unknown[]> }) {
  for (let i = 0; i < 20; i++) {
    const count = await sessions.indexes().then((list) => list.length, () => 0);
    if (count >= 3) return; // The id, the token and the user.
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
}

async function run() {
  const { connection } = await connectToDatabase();
  const users = connection.collection("adminusers");
  const existing = await users.findOne();

  if (existing) {
    console.log(`There is already an admin: ${existing.email}`);
    console.log("If you go on, that login is removed and replaced by a new one.");
    if ((await ask('Type "replace" to go on, or press Enter to stop: ')).trim() !== "replace") {
      console.log("Nothing was changed.");
      return;
    }
  }

  const name = (await askUntil("Name: ", (text) => (text.trim() ? undefined : "Enter a name."))).trim();
  const email = (
    await askUntil("Email: ", (text) => (isEmail(text) ? undefined : "Check the email address."))
  ).trim().toLowerCase();
  console.log(`The password needs at least ${MIN_PASSWORD} characters. It stays invisible while you type.`);
  const password = await askUntil(
    "Password: ",
    (text) => (text.length >= MIN_PASSWORD && text.length <= MAX_PASSWORD ? undefined : `Use ${MIN_PASSWORD} to ${MAX_PASSWORD} characters.`),
    true,
  );
  await askUntil("Password again: ", (text) => (text === password ? undefined : "That is not the same password."), true);

  // Everything is checked, so the old login can go. Its open sessions end too.
  for (const collection of ["adminsessions", "adminaccounts", "adminusers"]) {
    await connection.collection(collection).deleteMany({});
  }
  const { api } = await createAuth({ allowSignUp: true });
  await api.signUpEmail({ body: { name, email, password } });
  if (!(await users.findOne({ email }))) throw new Error("The admin was not saved. Run the command again.");
  await indexesReady(connection.collection("adminsessions"));
  console.log(`\nDone. Log in at /admin/login with ${email}.`);
}

run()
  .catch((error: unknown) => {
    console.error("\n", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    terminal.close();
    await (await connectToDatabase()).disconnect();
  });

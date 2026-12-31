import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { AdminProblem } from "@backend/admin-problem";
import { IMAGE_FORMATS } from "@/lib/admin/pictures";

// Talks to Cloudinary, where the uploaded pictures are kept. The secret key never leaves the server.

const API = process.env.CLOUDINARY_API_URL ?? "https://api.cloudinary.com";
const NOT_READY =
  "Pictures cannot be uploaded yet. Fill in the three CLOUDINARY lines in .env.local, then start the website again.";
const NO_ANSWER = "Cloudinary, the picture storage, did not answer. Please try again in a moment.";
const WRONG_KEYS = "Cloudinary did not accept the keys. Check the three CLOUDINARY lines in .env.local.";

function readKeys() {
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
  return cloud && key && secret ? { cloud, key, secret } : null;
}

export const cloudinaryReady = () => readKeys() !== null;

function keys() {
  const found = readKeys();
  if (!found) throw new AdminProblem(NOT_READY);
  return found;
}

/** Cloudinary makes the same code from the same values, so nobody can change a value on the way. */
function sign(values: Record<string, string>, { key, secret }: { key: string; secret: string }) {
  const text = Object.keys(values).sort().map((name) => `${name}=${values[name]}`).join("&");
  return { ...values, api_key: key, signature: createHash("sha256").update(text + secret).digest("hex") };
}

const now = () => String(Math.floor(Date.now() / 1000));

/** Permission to upload one picture, under a name that we choose. Cloudinary accepts it for one hour. */
export function signUpload() {
  const account = keys();
  const publicId = `virelto-${randomUUID()}`;
  const fields = sign(
    {
      allowed_formats: IMAGE_FORMATS.join(","),
      overwrite: "false",
      public_id: publicId,
      timestamp: now(),
      // Very large photos are made smaller. This also removes hidden details, such as the place of the photo.
      transformation: "c_limit,h_2400,w_2400",
    },
    account,
  );
  return { url: `${API}/v1_1/${account.cloud}/image/upload`, publicId, fields };
}

async function ask(url: string, options: RequestInit): Promise<{ status: number; answer: Record<string, unknown> }> {
  try {
    const response = await fetch(url, { ...options, cache: "no-store", signal: AbortSignal.timeout(15_000) });
    if (response.status === 401 || response.status === 403) throw new AdminProblem(WRONG_KEYS);
    if (!response.ok && response.status !== 404) throw new AdminProblem(NO_ANSWER);
    return { status: response.status, answer: await response.json() };
  } catch (error) {
    throw error instanceof AdminProblem ? error : new AdminProblem(NO_ANSWER);
  }
}

/** Asks Cloudinary itself about an uploaded file, because the browser could say anything. */
export async function findFile(publicId: string) {
  const { cloud, key, secret } = keys();
  const { status, answer } = await ask(`${API}/v1_1/${cloud}/resources/image/upload/${publicId}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}` },
  });
  const { secure_url: src, bytes, format } = answer;
  if (status === 404 || typeof src !== "string" || typeof bytes !== "number" || typeof format !== "string") return null;
  return { src, bytes, format };
}

/** A file that is already gone is fine too. */
export async function deleteFile(publicId: string) {
  const account = keys();
  const { answer } = await ask(`${API}/v1_1/${account.cloud}/image/destroy`, {
    method: "POST",
    body: new URLSearchParams(sign({ invalidate: "true", public_id: publicId, timestamp: now() }, account)),
  });
  if (answer.result !== "ok" && answer.result !== "not found") throw new AdminProblem(NO_ANSWER);
}

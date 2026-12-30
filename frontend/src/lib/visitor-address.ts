import "server-only";
import { headers } from "next/headers";

/** Vercel writes the visitor's address in these headers itself, so it cannot be faked there. */
export async function visitorAddress(): Promise<string> {
  const list = await headers();
  return list.get("x-real-ip") ?? list.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

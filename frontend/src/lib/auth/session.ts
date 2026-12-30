import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createAuth } from "./config";

let auth: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  auth ??= createAuth().catch((error: unknown) => {
    auth = undefined; // Let the next call try again.
    throw error;
  });
  return auth;
}

/** The logged-in admin, or null. One page load asks the database only once. */
export const getAdmin = cache(async () => {
  const { api } = await getAuth();
  const session = await api.getSession({ headers: await headers() });
  return session?.user ?? null;
});

/**
 * Call this first in every admin page, admin data function and admin Server Action.
 * A check in the layout alone is not enough, because actions can be called without a page.
 */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

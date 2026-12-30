import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/admin/AuthCard";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  if (await getAdmin()) redirect("/admin");
  const { changed } = await searchParams;
  return (
    <AuthCard title="Admin login">
      {changed && (
        <p role="status" className="mb-4 rounded-control bg-pale px-4 py-3 font-semibold">
          Your password is changed. Log in with the new one.
        </p>
      )}
      <LoginForm />
      <Link href="/admin/forgot-password" className="mt-3 flex min-h-11 items-center justify-center font-bold text-deep underline underline-offset-4">
        Forgot password?
      </Link>
    </AuthCard>
  );
}

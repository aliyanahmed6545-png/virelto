import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/admin/AuthCard";
import { ResetPasswordForm } from "@/components/admin/ResetPasswordForm";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Forgot password">
      <ResetPasswordForm />
      <Link href="/admin/login" className="mt-3 flex min-h-11 items-center font-bold text-deep underline underline-offset-4">
        Back to the login
      </Link>
    </AuthCard>
  );
}

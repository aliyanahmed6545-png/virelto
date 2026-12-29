import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-navy p-5">
      <div className="w-full max-w-[420px] rounded-panel bg-white p-8 shadow-panel">
        <Logo className="mx-auto mb-7 w-[210px]" />
        <h1 className="mb-5 text-[28px]">Admin login</h1>
        <LoginForm />
      </div>
    </main>
  );
}

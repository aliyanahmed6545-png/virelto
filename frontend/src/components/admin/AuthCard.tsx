import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";

/** The white card on navy, for the pages that open without a login. */
export function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-navy p-5">
      <div className="w-full max-w-[420px] rounded-panel bg-white p-8 shadow-panel">
        <Logo className="mx-auto mb-7 w-[210px]" />
        <h1 className="mb-5 text-[28px]">{title}</h1>
        {children}
      </div>
    </main>
  );
}

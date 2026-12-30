"use client";

import { LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createElement, useEffect, useRef, useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Logo } from "@/components/ui/Logo";
import { logout } from "@/lib/actions/login";
import { adminNav, isSavedPage } from "@/lib/admin/sections";
import { cn } from "@/lib/cn";
import { getIcon } from "@/lib/icons";
import { ToastProvider } from "./Toast";

const row = "flex min-h-11 items-center gap-3 rounded-[10px] px-3 text-[15px] font-semibold no-underline transition-colors [&_svg]:size-5";

/** The navy sidebar (a drawer on phones) and the white content area. */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <ToastProvider>
      <div className="min-h-dvh min-[1001px]:pl-[260px]">
        {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-navy/60 min-[1001px]:hidden" />}
        <aside
          id="admin-menu"
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col overflow-y-auto bg-navy p-4 text-white duration-[240ms] ease-brand",
            // Visibility is not animated on opening, because a hidden button cannot take focus.
            open ? "transition-transform" : "transition-[transform,visibility] max-[1000px]:invisible max-[1000px]:-translate-x-full",
          )}
        >
          <div className="mb-5 flex items-center justify-between">
            <Link href="/admin" aria-label="Dashboard" onClick={() => setOpen(false)}>
              <Logo tone="white" className="w-[170px]" />
            </Link>
            <button ref={closeRef} type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-[10px] hover:bg-white/10 min-[1001px]:hidden">
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <nav aria-label="Admin" className="grid gap-0.5">
            {adminNav.map((item) => {
              const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(row, active ? "bg-blue text-white" : "text-[#dce6ff] hover:bg-white/10")}
                >
                  {createElement(getIcon(item.icon), { "aria-hidden": true, strokeWidth: 1.8 })}
                  {item.title}
                </Link>
              );
            })}
          </nav>
          <form action={logout} className="mt-auto">
            <button type="submit" className={cn(row, "w-full text-[#dce6ff] hover:bg-white/10")}>
              <LogOut aria-hidden="true" strokeWidth={1.8} />
              Log out
            </button>
          </form>
        </aside>

        <header className="sticky top-0 z-20 flex min-h-16 items-center gap-3 border-b border-line bg-white px-[clamp(16px,3vw,36px)]">
          <button
            ref={menuRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="admin-menu"
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-[10px] bg-pale min-[1001px]:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
          {!isSavedPage(pathname) && (
            <>
              <Badge tone="orange">Sample data</Badge>
              <p className="text-sm text-muted max-[640px]:hidden">Changes stay on this screen only. Nothing is saved yet.</p>
            </>
          )}
          <Link href="/" className="ml-auto flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
            View website
          </Link>
        </header>
        <main className="px-[clamp(16px,3vw,36px)] py-7">{children}</main>
      </div>
    </ToastProvider>
  );
}

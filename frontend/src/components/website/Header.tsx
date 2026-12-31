"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/cn";
import type { MenuGroup } from "@/types/content";
import { MenuPanel } from "./MenuPanel";
import { ScrollProgress } from "./ScrollProgress";

const linkClass =
  "flex min-h-11 items-center rounded-lg px-[11px] text-[15px] whitespace-nowrap min-[1141px]:max-[1240px]:px-[7px] min-[1141px]:max-[1240px]:text-[14.5px] font-semibold no-underline hover:bg-pale hover:text-deep max-[1140px]:min-h-[54px] max-[1140px]:text-xl";

interface HeaderProps {
  menu: MenuGroup[];
  logo: string;
  companyName: string;
}

export function Header({ menu, logo, companyName }: HeaderProps) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close everything when the page changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenGroup(null);
    setNavOpen(false);
  }

  useEffect(() => {
    if (!openGroup && !navOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openGroup) document.getElementById(`menu-button-${openGroup}`)?.focus();
      else burgerRef.current?.focus();
      if (openGroup) setOpenGroup(null);
      else setNavOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openGroup, navOpen]);

  // The page behind the full-screen phone menu must not scroll.
  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  const closeAll = () => {
    setOpenGroup(null);
    setNavOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 bg-white"
      onBlur={(event) => {
        // Tabbing out of the header closes an open panel.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeAll();
      }}
    >
      <div className="relative mx-auto flex h-[78px] max-w-[1380px] items-center gap-[26px] px-[max(3vw,16px)] max-[480px]:h-[68px]">
        <Link href="/" aria-label={`${companyName} home`} onClick={closeAll}>
          <BrandLogo src={logo} name={companyName} animated className="block h-[52px] w-auto max-[480px]:h-[42px]" />
        </Link>

        <nav
          id="main-menu"
          aria-label="Main"
          className={cn(
            "ml-auto flex gap-0.5",
            "max-[1140px]:fixed max-[1140px]:inset-x-0 max-[1140px]:bottom-0 max-[1140px]:top-[78px] max-[1140px]:m-0 max-[1140px]:block max-[1140px]:overflow-auto max-[1140px]:bg-white max-[1140px]:px-[18px] max-[1140px]:pb-10 max-[1140px]:pt-3 max-[1140px]:transition-[opacity,transform,visibility] max-[1140px]:duration-[240ms] max-[1140px]:ease-brand max-[480px]:top-[68px]",
            !navOpen && "max-[1140px]:invisible max-[1140px]:-translate-y-3.5 max-[1140px]:opacity-0",
          )}
        >
          <Link href="/" className={linkClass} onClick={closeAll}>
            Home
          </Link>
          {menu.map((group) => (
            <MenuPanel
              key={group.title}
              group={group}
              open={openGroup === group.title}
              onOpenChange={(open) =>
                setOpenGroup((now) => (open ? group.title : now === group.title ? null : now))
              }
              onNavigate={closeAll}
            />
          ))}
          <Link href="/about" className={linkClass} onClick={closeAll}>
            About us
          </Link>
          <Link href="/contact" className={linkClass} onClick={closeAll}>
            Contact
          </Link>
        </nav>

        <button
          ref={burgerRef}
          type="button"
          aria-label="Menu"
          aria-expanded={navOpen}
          aria-controls="main-menu"
          onClick={() => setNavOpen((open) => !open)}
          className="ml-auto grid size-12 place-items-center content-center gap-[5px] rounded-control bg-pale min-[1141px]:hidden"
        >
          <i className={cn("block h-[2.5px] w-5 rounded-xs bg-navy transition-transform", navOpen && "translate-y-[3.75px] rotate-45")} />
          <i className={cn("block h-[2.5px] w-5 rounded-xs bg-navy transition-transform", navOpen && "-translate-y-[3.75px] -rotate-45")} />
        </button>
      </div>
      <ScrollProgress />
    </header>
  );
}

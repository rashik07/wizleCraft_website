"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data";
import { Logo } from "./brand";
import { Icon } from "./icons";

const versions = [
  { label: "V1", href: "/" },
  { label: "V2", href: "/v2" },
  { label: "V3", href: "/v3" },
  { label: "V4", href: "/v4" },
];

/** Landing page version switcher (prototype review aid). */
export function VersionSwitch({ pathname, className = "" }: { pathname: string; className?: string }) {
  return (
    <nav aria-label="Landing page versions" className={`items-center rounded-full border border-line bg-white p-1 ${className}`}>
      {versions.map((v) => {
        const active = pathname === v.href || (v.href !== "/" && pathname.startsWith(v.href + "/"));
        return (
          <Link
            key={v.href}
            href={v.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-3 py-1.5 text-[13px] font-bold transition-colors duration-150 ease-out ${
              active ? "bg-violet text-white" : "text-body hover:text-ink"
            }`}
          >
            {v.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Nav: 72 px, five doors, one violet button. */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-150 ease-out ${
        scrolled || open ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="WizzleCraft home" className="rounded-control">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-control px-4 py-2.5 text-[15px] font-semibold transition-colors duration-150 ease-out ${
                  active ? "text-violet" : "text-body hover:text-ink"
                }`}
              >
                {item.label}
                {active && <span className="mx-auto mt-0.5 block h-0.5 w-4 bg-electric" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <VersionSwitch pathname={pathname} className="hidden md:flex" />
          <Link
            href="/contact"
            className="press hidden h-12 items-center rounded-control bg-violet px-6 text-[15px] font-bold text-white sm:inline-flex md:hidden lg:inline-flex"
          >
            Book a call
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-control text-ink md:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap animate-arrive border-t border-line pb-6 md:hidden">
          <div className="flex items-center justify-between pt-4">
            <span className="text-[14px] font-semibold text-body">Landing version</span>
            <VersionSwitch pathname={pathname} className="flex" />
          </div>
          <ul className="flex flex-col py-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex h-14 items-center justify-between text-[20px] font-bold text-ink">
                  {item.label}
                  <Icon name="arrow" className="h-5 w-5 text-electric" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="press flex h-14 items-center justify-center rounded-control bg-violet text-[16px] font-bold text-white"
          >
            Book a call
          </Link>
        </nav>
      )}
    </header>
  );
}

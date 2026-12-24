"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BOOK, nav, PREVIEW } from "@/lib/data-v4";
import { Logo } from "./brand";
import { VersionSwitch } from "./header";
import { Icon } from "./icons";

/** Picks the v4 header or footer on /v4 pages, and the shared one elsewhere. */
export function ByVersion({ v4, children }: { v4: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname();
  return pathname === "/v4" || pathname.startsWith("/v4/") ? v4 : children;
}

/**
 * Next does nothing when a link's hash is already in the address, so a second
 * click on the same section link would not scroll. Do that scroll here.
 */
function useRepeatHashScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (link?.hash && link.href === window.location.href) {
        // After the menu has closed and unlocked the page.
        requestAnimationFrame(() => document.getElementById(link.hash.slice(1))?.scrollIntoView());
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

const menuButton =
  "inline-flex h-12 items-center rounded-control border-2 border-ink px-4 text-[15px] font-bold text-ink lg:hidden";

export function V4Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  useRepeatHashScroll();

  // The menu is for small screens only: do not leave the page locked behind it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const onChange = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {PREVIEW && (
        <div className="border-b border-line bg-paper">
          <div className="wrap flex min-h-12 items-center justify-between gap-4 py-1.5">
            <p className="text-[13px] leading-snug text-body">
              Preview. Text in [brackets] is <span className="whitespace-nowrap">still to come.</span>
            </p>
            <VersionSwitch pathname={pathname} className="flex shrink-0" />
          </div>
        </div>
      )}
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Link href="/v4" className="rounded-control">
              <Logo />
            </Link>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="inline-flex h-12 items-center px-3 text-[15px] font-semibold text-ink hover:text-electric">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="hidden items-center gap-6 lg:flex">
            <Link href="/v4#enterprise" className="text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-electric">
              For enterprise
            </Link>
            <Link href={BOOK} className="press inline-flex h-12 items-center rounded-control bg-violet px-6 text-[15px] font-bold text-white">
              Book a call
            </Link>
          </div>
          <button type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()} className={menuButton}>
            Menu
          </button>
        </div>
      </header>

      {/* A native modal dialog moves focus in, closes on Escape and hands focus back. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white text-ink"
      >
        <div className="wrap flex h-[72px] items-center justify-between border-b border-line">
          <Logo />
          <button type="button" autoFocus onClick={close} className={menuButton}>
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap pb-10 pt-2">
          <ul>
            {[...nav, { label: "Pricing", href: "/v4/pricing" }].map((n) => (
              <li key={n.href} className="border-b border-line">
                <Link href={n.href} onClick={close} className="flex h-[60px] items-center justify-between text-[20px] font-bold">
                  {n.label}
                  <Icon name="arrow" className="h-5 w-5 text-electric" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/v4#enterprise" onClick={close} className="mt-4 inline-flex h-12 items-center text-[17px] font-bold underline underline-offset-4">
            For enterprise
          </Link>
          <Link href={BOOK} onClick={close} className="press mt-3 flex h-14 items-center justify-center rounded-control bg-violet text-[16px] font-bold text-white">
            Book a call
          </Link>
        </nav>
      </dialog>
    </>
  );
}

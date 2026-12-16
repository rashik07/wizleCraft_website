"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { HeroSlide } from "@/lib/data-v3";
import { Icon } from "./icons";

const SLIDE_MS = 6500;
const RM_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * Tabbed hero: copy on the left, a matching visual on the right, numbered tabs below.
 * Auto-advances (pauses on hover/focus, off for reduced motion).
 */
export function HeroSlider({
  slides,
  visuals,
  eyebrow,
  proof,
}: {
  slides: HeroSlide[];
  visuals: React.ReactNode[];
  eyebrow?: React.ReactNode;
  proof?: React.ReactNode;
}) {
  const [i, setI] = useState(0);
  const reduced = useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM_QUERY).matches,
    () => true, // server: no auto-advance until hydrated
  );
  const s = slides[i];
  const next = () => setI((n) => (n + 1) % slides.length);

  return (
    <div aria-roledescription="carousel" aria-label="What we do" className="group/hero">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* copy */}
        <div className="lg:col-span-6">
          {eyebrow}
          <div key={i} className="min-h-[250px] sm:min-h-[270px] lg:min-h-[330px] xl:min-h-[300px]">
            <h1 className="mt-7 animate-arrive text-[42px] font-bold leading-[1.04] tracking-[-0.04em] text-ink sm:text-[56px] lg:text-[60px] xl:text-[68px]">
              {s.title}{" "}
              <span className="bg-gradient-to-r from-electric via-violet to-electric bg-clip-text text-transparent">{s.highlight}</span>
            </h1>
            <p className="mt-6 max-w-xl animate-arrive text-[18px] leading-[1.65] text-body [animation-delay:90ms] md:text-[19px]">{s.text}</p>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="press group/cta inline-flex h-14 items-center gap-2 rounded-full bg-ink pl-7 pr-2 text-[16px] font-semibold text-white shadow-[0_12px_30px_rgba(22,15,51,0.22)]"
            >
              Get a free audit
              <span className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-200 group-hover/cta:translate-x-0.5">
                <Icon name="arrow" className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href="#work"
              className="press inline-flex h-14 items-center rounded-full border border-line bg-white/80 px-7 text-[16px] font-semibold text-ink backdrop-blur hover:border-ink/30"
            >
              See case studies
            </Link>
          </div>

          {proof}
        </div>

        {/* visual stage */}
        <div className="relative lg:col-span-6">
          <div className="pointer-events-none absolute -inset-6 rounded-[48px] bg-[radial-gradient(60%_60%_at_60%_40%,rgba(123,77,255,0.20),transparent_70%),radial-gradient(40%_40%_at_20%_90%,rgba(43,251,211,0.22),transparent_70%)] blur-2xl" />
          <div className="relative grid">
            {visuals.map((v, n) => (
              <div
                key={n}
                aria-hidden={n !== i}
                className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out ${
                  n === i ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-[0.98] opacity-0"
                }`}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* tabs */}
      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 md:grid-cols-4">
        {slides.map((sl, n) => {
          const active = n === i;
          return (
            <button
              key={sl.tab}
              type="button"
              onClick={() => setI(n)}
              aria-current={active ? "true" : undefined}
              aria-label={`Slide ${n + 1}: ${sl.tab}`}
              className="text-left"
            >
              <span className="relative block h-[3px] overflow-hidden rounded-full bg-line">
                {active && (
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-electric to-mint group-hover/hero:[animation-play-state:paused] group-focus-within/hero:[animation-play-state:paused]"
                    style={reduced ? { width: "100%" } : { animation: `v3-fill ${SLIDE_MS}ms linear both` }}
                    onAnimationEnd={reduced ? undefined : next}
                  />
                )}
              </span>
              <span className={`mt-3 flex items-baseline gap-2 text-[14px] font-semibold transition-colors duration-150 ${active ? "text-ink" : "text-body/60 hover:text-ink"}`}>
                <span className="tabular-nums text-electric">{String(n + 1).padStart(2, "0")}</span>
                {sl.tab}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

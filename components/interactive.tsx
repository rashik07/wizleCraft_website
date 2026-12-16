"use client";

import { useEffect, useRef, useState } from "react";
import { budgets, services } from "@/lib/data";
import { Icon } from "./icons";

function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** Fast in, hard stop. */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  // Visible by default (server render, no JS, or already on screen).
  // Only content below the fold is hidden, then pressed in when it scrolls into view.
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "in">("static");
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("in");
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    setState("hidden");
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const cls = state === "static" ? "" : state === "hidden" ? "reveal" : "reveal is-in";
  return (
    <div ref={ref} className={`${cls} ${className}`} style={state === "in" ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/** Counter that presses up to its value once, then holds. */
export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 900;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span ref={ref} aria-label={`${prefix}${value.toFixed(decimals)}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {n.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
}

const TERMINAL_LINES: { text: string; status?: string; tone?: "ok" | "warn" }[] = [
  { text: "> wizzlecraft --audit northfield-coffee" },
  { text: "GA4 events .........", status: "verified", tone: "ok" },
  { text: "meta capi ..........", status: "fixed", tone: "ok" },
  { text: "event dedupe .......", status: "fixed", tone: "ok" },
  { text: "order values .......", status: "matched", tone: "ok" },
  { text: "orders recovered ...", status: "+34%", tone: "warn" },
  { text: "> status: ready to grow" },
];

/** The proof terminal: lines appear one by one, never letter by letter. */
export function Terminal({ className = "" }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-card border border-line-dark bg-night/90 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur ${className}`}
      role="img"
      aria-label="Audit terminal: GA4 events verified, Meta CAPI fixed, event dedupe fixed, order values matched, 34% more orders recovered. Status: ready to grow."
    >
      <div className="flex items-center gap-2 border-b border-line-dark px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line-dark" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-dark" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint" />
        <span className="pixel ml-2 lowercase text-lavender">proof terminal // demo</span>
      </div>
      <div className="space-y-2 p-5 md:p-6" aria-hidden="true">
        {inView &&
          TERMINAL_LINES.map((l, i) => (
            <div
              key={i}
              className="term-line pixel flex justify-between gap-4 text-[13px] lowercase text-white md:text-[14px]"
              style={{ animationDelay: `${i * 280}ms` }}
            >
              <span className={l.text.startsWith(">") ? "text-mint" : ""}>
                {l.text}
                {i === TERMINAL_LINES.length - 1 && <span className="animate-blink">_</span>}
              </span>
              {l.status && <span className={l.tone === "ok" ? "text-mint" : "text-sunshine"}>[ {l.status} ]</span>}
            </div>
          ))}
      </div>
    </div>
  );
}

const fmt = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-[15px] font-semibold text-white">
          {label}
        </label>
        <span className="pixel text-[15px] text-mint">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-12 w-full cursor-pointer accent-mint"
      />
    </div>
  );
}

/** Tracking gap estimator. Model outputs, not promises. */
export function GapCalculator() {
  const [spend, setSpend] = useState(20000);
  const [roas, setRoas] = useState(2.2);
  const [gap, setGap] = useState(30);

  const reported = spend * roas;
  const hidden = (reported * (gap / 100)) / (1 - gap / 100);
  const misallocated = spend * Math.min(0.35, (gap / 100) * 0.6);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-8 rounded-card border border-line-dark bg-raised p-6 md:p-8 lg:col-span-5">
        <Slider id="spend" label="Monthly ad spend" value={spend} min={2000} max={150000} step={1000} display={fmt(spend)} onChange={setSpend} />
        <Slider id="roas" label="Reported ROAS" value={roas} min={0.5} max={8} step={0.1} display={`${roas.toFixed(1)}x`} onChange={setRoas} />
        <Slider id="gap" label="Orders missing from tracking" value={gap} min={0} max={50} step={1} display={`${gap}%`} onChange={setGap} />
        <p className="text-[14px] leading-[1.5] text-lavender">
          Not sure? Our audits found an average gap of 31% (WizzleCraft audits, n=38, 2025 to 2026).
        </p>
      </div>

      <div className="flex flex-col rounded-card border border-line-dark bg-night p-6 md:p-8 lg:col-span-7">
        <p className="pixel lowercase text-lavender">[ estimate // per month ]</p>
        <p className="mt-6 text-[15px] font-semibold text-lavender">Revenue your platforms cannot see</p>
        <p className="mt-1 text-[56px] font-black leading-none tracking-[-0.03em] text-mint md:text-[72px]" aria-live="polite">
          {fmt(hidden)}
        </p>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-control border border-line-dark bg-line-dark sm:grid-cols-2">
          <div className="bg-night p-5">
            <dt className="pixel lowercase text-lavender">reported revenue</dt>
            <dd className="mt-2 text-[28px] font-black text-white">{fmt(reported)}</dd>
          </div>
          <div className="bg-night p-5">
            <dt className="pixel lowercase text-lavender">spend at risk of misallocation</dt>
            <dd className="mt-2 text-[28px] font-black text-white">{fmt(misallocated)}</dd>
          </div>
        </dl>
        <p className="mt-auto pt-6 text-[13px] leading-[1.5] text-lavender">
          These are model outputs, not promises. Hidden revenue assumes missing orders carry the same value as tracked ones.
          Misallocation assumes 60% of the gap distorts channel decisions, capped at 35% of spend.
        </p>
      </div>
    </div>
  );
}

/** Book a call form (demo: no data is sent). */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const field =
    "mt-2 h-14 w-full rounded-control border border-line bg-white px-4 text-[16px] text-ink placeholder:text-body/60 focus:border-electric focus:outline-none focus-visible:outline-3 focus-visible:outline-electric";

  if (sent) {
    return (
      <div className="animate-arrive rounded-card border border-line bg-white p-8 md:p-10" role="status">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-control bg-mint text-ink">
          <Icon name="verified" />
        </span>
        <h3 className="mt-6 text-[28px] font-black text-ink">Request received.</h3>
        <p className="mt-3 text-[17px] leading-[1.55] text-body">
          We reply within one working day with two times for a 30 minute call. Bring your ad accounts; we bring the checklist.
        </p>
        <p className="pixel mt-6 lowercase text-eyebrow">[ demo form // nothing was sent ]</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-card border border-line bg-white p-6 md:p-10"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-[15px] font-semibold text-ink">
          Name
          <input required name="name" autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block text-[15px] font-semibold text-ink">
          Company
          <input name="company" autoComplete="organization" className={field} placeholder="Company name" />
        </label>
        <label className="block text-[15px] font-semibold text-ink md:col-span-2">
          Work email
          <input required type="email" name="email" autoComplete="email" className={field} placeholder="you@company.com" />
        </label>
        <label className="block text-[15px] font-semibold text-ink">
          What do you need?
          <select name="service" className={field} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="block text-[15px] font-semibold text-ink">
          Monthly ad budget
          <select name="budget" className={field} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="block text-[15px] font-semibold text-ink md:col-span-2">
          What is not adding up?
          <textarea
            name="details"
            rows={4}
            className={`${field} h-auto py-3`}
            placeholder="For example: Meta says 120 sales, Shopify says 80."
          />
        </label>
      </div>
      <button
        type="submit"
        className="press mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-control bg-violet px-7 text-[16px] font-bold text-white md:w-auto"
      >
        Book a call
        <Icon name="arrow" className="h-5 w-5" />
      </button>
      <p className="mt-4 text-[14px] text-body">We reply within one working day. No sales sequence, no spam.</p>
    </form>
  );
}

"use client";

import { useEffect, useState } from "react";
import { budgetChips } from "@/lib/data-v2";
import { services, site } from "@/lib/data";
import { Icon } from "./icons";

/** Rotating highlighted word. Whole words arrive, never letter by letter. */
export function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="relative inline-flex rounded-control bg-mint/45 px-3 align-baseline">
      <span className="sr-only">{words.join(", ")}</span>
      <span key={i} aria-hidden="true" className="animate-arrive text-violet">
        {words[i]}
      </span>
      <span aria-hidden="true" className="ml-1 w-[3px] animate-blink self-stretch bg-violet" />
    </span>
  );
}

/** Split contact form with budget chips (demo: nothing is sent). */
export function ContactSplit() {
  const [budget, setBudget] = useState(budgetChips[0]);
  const [service, setService] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const field =
    "mt-2 h-14 w-full rounded-control border border-line bg-paper px-4 text-[16px] text-ink placeholder:text-body/60 focus:border-electric focus:bg-white focus:outline-none";
  const chip = (on: boolean) =>
    `inline-flex h-12 cursor-pointer items-center rounded-control border px-4 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-electric text-[14px] font-semibold transition-colors duration-150 ease-out ${
      on ? "border-violet bg-violet text-white" : "border-line bg-white text-ink hover:border-violet/50"
    }`;

  return (
    <div className="grid overflow-hidden rounded-card border border-line bg-white shadow-[0_24px_60px_rgba(55,41,105,0.08)] lg:grid-cols-12">
      <div className="relative overflow-hidden bg-night p-8 text-lavender md:p-10 lg:col-span-5">
        <p className="pixel lowercase text-mint">[ let&apos;s talk ]</p>
        <h3 className="mt-4 text-[32px] font-black leading-[1.1] tracking-[-0.02em] text-white md:text-[40px]">
          Tell us what is not adding up.
        </h3>
        <p className="mt-4 text-[17px] leading-[1.55]">We reply within one working day with two times for a 30 minute call.</p>
        <ul className="mt-10 space-y-5">
          {[
            { icon: "mail" as const, label: "email", value: site.email },
            { icon: "chat" as const, label: "phone", value: site.phone },
            { icon: "pin" as const, label: "studio", value: site.address },
            { icon: "clock" as const, label: "hours", value: "Mon to Fri, 9:00 to 18:00" },
          ].map((r) => (
            <li key={r.label} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-raised text-mint">
                <Icon name={r.icon} className="h-5 w-5" />
              </span>
              <span>
                <span className="pixel block lowercase text-lavender">{r.label}</span>
                <span className="block text-[16px] font-semibold text-white">{r.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-6 md:p-10 lg:col-span-7">
        {sent ? (
          <div className="animate-arrive py-10" role="status">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-control bg-mint text-ink">
              <Icon name="verified" />
            </span>
            <h3 className="mt-6 text-[28px] font-black text-ink">Request received.</h3>
            <p className="mt-3 max-w-md text-[17px] leading-[1.55] text-body">
              We will be in touch within one working day. Bring your ad accounts; we bring the checklist.
            </p>
            <p className="pixel mt-6 lowercase text-eyebrow">[ demo form // nothing was sent ]</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block text-[15px] font-semibold text-ink">
                Name
                <input required autoComplete="name" className={field} placeholder="Your name" />
              </label>
              <label className="block text-[15px] font-semibold text-ink">
                Company
                <input autoComplete="organization" className={field} placeholder="Company name" />
              </label>
              <label className="block text-[15px] font-semibold text-ink md:col-span-2">
                Work email
                <input required type="email" autoComplete="email" className={field} placeholder="you@company.com" />
              </label>
            </div>

            <fieldset className="mt-6">
              <legend className="text-[15px] font-semibold text-ink">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {services.map((s) => {
                  const on = service.includes(s.title);
                  return (
                    <label key={s.slug} className={chip(on)}>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() => setService((cur) => (on ? cur.filter((x) => x !== s.title) : [...cur, s.title]))}
                      />
                      {s.title}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="text-[15px] font-semibold text-ink">Monthly ad budget</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {budgetChips.map((b) => (
                  <label key={b} className={chip(budget === b)}>
                    <input type="radio" name="budget" className="sr-only" checked={budget === b} onChange={() => setBudget(b)} />
                    {b}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-6 block text-[15px] font-semibold text-ink">
              Project details
              <textarea rows={4} className={`${field} h-auto py-3`} placeholder="For example: Meta says 120 sales, Shopify says 80." />
            </label>

            <button
              type="submit"
              className="press mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-control bg-violet px-7 text-[16px] font-bold text-white"
            >
              Book a discovery call
              <Icon name="arrow" className="h-5 w-5" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

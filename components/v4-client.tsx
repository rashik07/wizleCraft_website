"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { isReal, PREVIEW, type Figure } from "@/lib/data-v4";
import { Media, ReceiptCard } from "./v4";

/* ---------- dashboard preview ---------- */

const SCREENS = ["Overview", "Tracking", "Tests", "Sources", "Weekly notes"];

export function Dashboard({ metrics, chart, chartNote }: { metrics: Figure[]; chart: string; chartNote: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const panel = useId();
  return (
    <div className="overflow-hidden rounded-card border border-line bg-white shadow-[0_24px_60px_rgba(22,15,51,0.10)]">
      <div className="flex items-center gap-2 border-b border-line px-5 py-4">
        <span className="h-3 w-3 bg-line" />
        <span className="h-3 w-3 bg-line" />
        <span className="h-3 w-3 bg-mint" />
        <span className="pixel ml-3 truncate lowercase text-eyebrow">dashboard.wizzlecraft.com</span>
      </div>
      <div className="lg:grid lg:grid-cols-[200px_1fr]">
        <ul className="hidden space-y-4 border-r border-line p-6 text-[15px] text-body lg:block">
          {SCREENS.map((s, i) => (
            <li key={s} className={i === 0 ? "font-bold text-ink" : ""}>
              {s}
            </li>
          ))}
        </ul>
        <div className="p-4 md:p-6">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {metrics.map((m, i) => (
              <button
                key={m.label}
                type="button"
                aria-expanded={open === i}
                aria-controls={panel}
                onClick={() => setOpen(open === i ? null : i)}
                className={`rounded-control border-2 p-4 text-left transition-colors duration-150 ease-out hover:border-electric ${open === i ? "border-violet" : "border-line"}`}
              >
                <span className="pixel block lowercase text-eyebrow">{m.label}</span>
                <span className="mt-1.5 block text-[26px] font-extrabold leading-tight tracking-[-0.02em]">{m.value}</span>
                <span className="mt-2 block text-[14px] font-semibold underline underline-offset-4">{open === i ? "Hide receipt" : "Show receipt"}</span>
              </button>
            ))}
          </div>
          <div id={panel} role="status">
            {open !== null && (
              <div className="pt-4">
                <p className="mb-2 text-[15px] font-bold">{metrics[open].label}</p>
                <ReceiptCard receipt={metrics[open].receipt} />
              </div>
            )}
          </div>
          <Media src={chart} alt="Revenue over time" className="mt-3 h-56 rounded-control md:h-72" />
          <p className="pixel mt-3 lowercase text-eyebrow">{chartNote}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- tracking-gap calculator ---------- */

const pounds = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

/** Reads "50000", "£50,000", "50k" or "1.2m". */
function parse(text: string): number {
  const m = text.toLowerCase().replace(/[£,%x\s]/g, "").match(/^(\d*\.?\d+)([km]?)$/);
  return m ? Number(m[1]) * ({ k: 1e3, m: 1e6 }[m[2]] ?? 1) : NaN;
}

type FieldProps = {
  label: string;
  range: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
};

function Field({ label, range, value, min, max, step, format, onChange }: FieldProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const typed = draft === null ? value : parse(draft);
  const invalid = !(typed >= min && typed <= max);
  const clamp = (n: number) => Math.min(max, Math.max(min, Number(n.toFixed(2))));
  const nudge = (by: number) => {
    setDraft(null);
    onChange(clamp(value + by));
  };
  const commit = () => {
    if (!Number.isNaN(typed)) onChange(clamp(typed));
    setDraft(null);
  };
  const btn = "press h-14 w-14 shrink-0 rounded-control border-2 border-violet bg-white text-[24px] font-bold leading-none text-violet";

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <label htmlFor={id} className="text-[16px] font-bold">
          {label}
        </label>
        <span id={`${id}-range`} className={`text-[14px] ${invalid ? "font-bold text-danger" : "text-body"}`}>
          {invalid ? `Enter ${range}` : range}
        </span>
      </div>
      <div className="mt-2 flex gap-2">
        <button type="button" className={btn} aria-label={`Lower ${label.toLowerCase()}`} onClick={() => nudge(-step)}>
          −
        </button>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          aria-describedby={`${id}-range`}
          aria-invalid={invalid}
          value={draft ?? format(value)}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            setDraft(e.target.value);
            const n = parse(e.target.value);
            if (n >= min && n <= max) onChange(n);
          }}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()}
          className={`h-14 w-full min-w-0 rounded-control border-2 bg-white text-center text-[18px] font-bold ${invalid ? "border-danger" : "border-eyebrow/50"}`}
        />
        <button type="button" className={btn} aria-label={`Raise ${label.toLowerCase()}`} onClick={() => nudge(step)}>
          +
        </button>
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        aria-valuetext={format(value)}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          setDraft(null);
          onChange(Number(e.target.value));
        }}
        className="mt-1 h-11 w-full cursor-pointer accent-violet"
      />
    </div>
  );
}

const LEAD_API = process.env.NEXT_PUBLIC_LEAD_API_URL;

const MESSAGES = {
  idle: "",
  sending: "Sending.",
  sent: "Sent. Check your inbox for the estimate and the tracking checklist.",
  failed: "That did not send. Your estimate is still here, so please try again.",
  offline: "Email is not connected in this preview. Nothing was sent.",
};

export function Calculator() {
  const [spend, setSpend] = useState(50000);
  const [roas, setRoas] = useState(2.5);
  const [gap, setGap] = useState(20);
  const [status, setStatus] = useState<keyof typeof MESSAGES>("idle");

  const reported = spend * roas;
  const share = gap / 100;
  const unseen = (reported * share) / (1 - share);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    if (!LEAD_API) return setStatus("offline");
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch(`${LEAD_API}/leads/calculator`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          marketing: form.get("marketing") === "on",
          spend,
          roas,
          gapPercent: gap,
          estimate: Math.round(unseen),
        }),
        signal: AbortSignal.timeout(15000),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-card border border-line bg-white p-5 md:p-10">
        <h2 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] md:text-[42px]">Is your pixel lying?</h2>
        <p className="mb-7 mt-3 text-[17px] text-body">These are example values. Change them to yours.</p>
        <div className="space-y-5">
          <Field label="Monthly ad spend" range="£20k to £2m" value={spend} min={20000} max={2000000} step={5000} format={pounds} onChange={setSpend} />
          <Field label="Reported ROAS" range="0.5 to 10" value={roas} min={0.5} max={10} step={0.1} format={(n) => String(Number(n.toFixed(2)))} onChange={setRoas} />
          <Field label="Orders missing (%)" range="0 to 50" value={gap} min={0} max={50} step={1} format={String} onChange={setGap} />
        </div>
      </div>

      <div className="flex flex-col rounded-card bg-ink p-5 text-white md:p-10">
        <p className="pixel lowercase text-lavender">estimate // per month</p>
        <p className="mt-5 text-[19px] font-semibold">Revenue your platforms cannot see</p>
        <output className="mt-2 block font-display text-[64px] leading-none text-mint md:text-[88px]">{pounds(unseen)}</output>
        <p className="mt-4 text-[15px] text-lavender">An estimate, not a promise.</p>
        <details className="group/formula mt-1">
          <summary className="inline-flex min-h-11 w-fit cursor-pointer items-center text-[15px] font-bold underline underline-offset-4 hover:text-mint">
            <span className="group-open/formula:hidden">See the formula</span>
            <span className="hidden group-open/formula:inline">Hide the formula</span>
          </summary>
          <div className="space-y-2 pb-2 text-[15px] leading-[1.55] text-lavender">
            <p>
              Reported revenue is spend × ROAS: {pounds(spend)} × {roas} = {pounds(reported)}.
            </p>
            <p>
              Unseen revenue is reported revenue × missing share ÷ tracked share: {pounds(reported)} × {gap}% ÷ {100 - gap}% = {pounds(unseen)}.
            </p>
            <p>It assumes missing orders are worth the same as tracked ones, and that the platform claims no sales it did not drive.</p>
          </div>
        </details>

        <form onSubmit={send} className="mt-auto pt-8">
          <label htmlFor="calc-email" className="text-[16px] font-bold">
            Email me a copy, with a tracking checklist (optional)
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id="calc-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Work email"
              className="h-14 w-full min-w-0 rounded-control border-2 border-lavender/50 bg-raised px-4 text-[16px] text-white placeholder:text-lavender"
            />
            <button type="submit" className="press h-14 shrink-0 rounded-control bg-white px-6 text-[16px] font-bold text-ink">
              Email me this
            </button>
          </div>
          <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
            <input name="marketing" type="checkbox" className="h-6 w-6 shrink-0 accent-mint" />
            Also send me WizzleCraft insights
          </label>
          <p role="status" className="min-h-6 text-[15px] font-semibold text-mint">
            {MESSAGES[status]}
          </p>
        </form>
      </div>
    </div>
  );
}

/* ---------- booking calendar: loads only when asked ---------- */

export function Booking({ url }: { url: string }) {
  const [load, setLoad] = useState(false);
  const link = "inline-flex min-h-11 items-center text-[15px] font-bold text-white underline underline-offset-4 hover:text-mint";

  if (!isReal(url)) {
    if (!PREVIEW) return null;
    return (
      <div>
        <Media src={url} alt="" dark className="h-72 rounded-card md:h-96" />
        <Link href="/contact" className={`${link} mt-2`}>
          Send a message instead
        </Link>
      </div>
    );
  }
  return (
    <div>
      {load ? (
        <iframe src={url} title="Booking calendar" className="h-[640px] w-full rounded-card bg-white" />
      ) : (
        <div className="flex h-72 items-center justify-center rounded-card border border-line-dark bg-raised md:h-96">
          <button type="button" onClick={() => setLoad(true)} className="press h-14 rounded-control bg-mint px-7 text-[16px] font-bold text-ink">
            Show available times
          </button>
        </div>
      )}
      <a href={url} target="_blank" rel="noreferrer" className={`${link} mt-2`}>
        Open the calendar in a new tab
      </a>
    </div>
  );
}

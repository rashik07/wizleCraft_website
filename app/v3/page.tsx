import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies, faqs, partners, process, site, stats, team, testimonials } from "@/lib/data";
import { v2Cases, v2Services } from "@/lib/data-v2";
import { heroSlides, playbooks } from "@/lib/data-v3";
import { WMark } from "@/components/brand";
import { Icon, type IconName } from "@/components/icons";
import { CountUp, Reveal } from "@/components/interactive";
import { MiniChart, ServiceVisual } from "@/components/v2";
import { HeroSlider } from "@/components/v3-client";

export const metadata: Metadata = {
  title: "Performance marketing, measured",
  description: site.boilerplate,
};

/* ---------- small building blocks ---------- */

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-semibold text-body shadow-[0_1px_2px_rgba(22,15,51,0.06)]">
      <span className="h-1.5 w-1.5 rounded-full bg-electric" />
      {children}
    </span>
  );
}

function SectionTitle({ kicker, title, sub, center = false }: { kicker: string; title: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={`mb-14 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-electric">{kicker}</p>
      <h2 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-ink md:text-[44px]">{title}</h2>
      {sub && <p className="mt-4 text-[17px] leading-[1.65] text-body md:text-[18px]">{sub}</p>}
    </div>
  );
}

/* ---------- hero slide visuals (HTML mocks, one per slide) ---------- */

function Stage({ title, meta, children, chip, chip2 }: { title: string; meta: string; children: React.ReactNode; chip: React.ReactNode; chip2?: React.ReactNode }) {
  return (
    <div className="relative px-2 py-6 sm:px-8">
      <div className="relative min-h-[400px] rounded-3xl border border-line bg-white/95 p-6 shadow-[0_30px_80px_rgba(22,15,51,0.14)] backdrop-blur sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <WMark className="h-7 w-auto" title="" />
            <div>
              <p className="text-[15px] font-bold leading-tight text-ink">{title}</p>
              <p className="text-[12px] text-body">{meta}</p>
            </div>
          </div>
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-electric" />
          </span>
        </div>
        <div className="mt-6">{children}</div>
      </div>
      <div className="absolute -left-1 top-0 animate-[v3-float_5s_ease-in-out_infinite] sm:left-0">{chip}</div>
      {chip2 && <div className="absolute -right-1 bottom-0 animate-[v3-float_6s_ease-in-out_infinite_reverse] sm:right-0">{chip2}</div>}
    </div>
  );
}

function Chip({ icon, children, tone = "light" }: { icon: IconName; children: React.ReactNode; tone?: "light" | "dark" | "mint" }) {
  const t = {
    light: "border border-line bg-white text-ink",
    dark: "bg-ink text-white",
    mint: "bg-mint text-ink",
  }[tone];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold shadow-[0_12px_30px_rgba(22,15,51,0.16)] ${t}`}>
      <Icon name={icon} className="h-4 w-4" />
      {children}
    </span>
  );
}

function VisualTracking() {
  const rows = [
    ["GA4 events", "Verified"],
    ["Meta Conversions API", "Fixed"],
    ["Event deduplication", "Fixed"],
    ["Order values vs Shopify", "Matched"],
    ["Google Ads enhanced conv.", "Verified"],
  ];
  return (
    <Stage
      title="Tracking audit"
      meta="Northfield Coffee · demo"
      chip={<Chip icon="verified" tone="mint">Tracking verified</Chip>}
      chip2={<Chip icon="search" tone="dark">38 audits run</Chip>}
    >
      <ul className="space-y-2.5">
        {rows.map(([k, v]) => (
          <li key={k} className="flex items-center justify-between rounded-xl border border-line px-4 py-3">
            <span className="flex items-center gap-3 text-[14px] font-semibold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint/25 text-mint-text">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 10.5l3.2 3L15 6.5" />
                </svg>
              </span>
              {k}
            </span>
            <span className="text-[12px] font-semibold text-mint-text">{v}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-ink px-4 py-3.5 text-white">
        <span className="text-[13px] text-lavender">Orders recovered in tracking</span>
        <span className="text-[22px] font-bold tracking-[-0.02em] text-mint">+34%</span>
      </div>
    </Stage>
  );
}

function VisualPaid() {
  const ch = [
    { n: "Meta ads", r: "3.2x", w: "88%", c: "bg-electric" },
    { n: "Google ads", r: "2.7x", w: "72%", c: "bg-violet" },
    { n: "TikTok ads", r: "1.9x", w: "48%", c: "bg-mint" },
  ];
  return (
    <Stage
      title="Spend vs revenue"
      meta="Last 30 days · demo data"
      chip={<Chip icon="lightning" tone="dark">Budget moved to proven angle</Chip>}
      chip2={<Chip icon="chart" tone="mint">ROAS 1.8x → 2.9x</Chip>}
    >
      <div className="rounded-2xl border border-line p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-[12px] text-body">Revenue from paid media</p>
          <p className="text-[12px] font-semibold text-mint-text">+64%</p>
        </div>
        <MiniChart data={v2Cases[0].chart} className="mt-2 h-28 w-full" />
      </div>
      <ul className="mt-4 space-y-3.5">
        {ch.map((c) => (
          <li key={c.n}>
            <div className="flex justify-between text-[13px]">
              <span className="font-semibold text-ink">{c.n}</span>
              <span className="font-bold text-ink">{c.r} ROAS</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-paper">
              <div className={`h-full rounded-full ${c.c}`} style={{ width: c.w }} />
            </div>
          </li>
        ))}
      </ul>
    </Stage>
  );
}

function VisualSearch() {
  return (
    <Stage
      title="AI answers & search"
      meta="Visibility report · demo"
      chip={<Chip icon="globe" tone="mint">Cited in AI answers</Chip>}
      chip2={<Chip icon="search" tone="dark">Page one · 18 keywords</Chip>}
    >
      <div className="rounded-2xl bg-paper p-4">
        <p className="flex items-center gap-2 text-[12px] font-semibold text-body">
          <Icon name="chat" className="h-4 w-4 text-electric" />
          Best dental clinic for implants near Clapham?
        </p>
        <div className="mt-3 rounded-xl bg-white p-4 text-[13px] leading-[1.6] text-ink shadow-sm">
          <span className="font-semibold">Halden Dental</span> is a well-reviewed option, offering implant consultations with transparent pricing and weekend
          appointments
          <span className="ml-1 inline-flex rounded-md bg-electric/10 px-1.5 text-[11px] font-bold text-electric">1</span>.
        </div>
        <p className="mt-2 text-[11px] text-body">Source [1]: haldendental.example</p>
      </div>
      <ul className="mt-4 space-y-2">
        {[
          ["#1", "dental implants clapham", "+6"],
          ["#2", "emergency dentist sw4", "+9"],
          ["#3", "invisalign cost london", "+14"],
        ].map(([pos, kw, d]) => (
          <li key={kw} className="flex items-center justify-between rounded-xl border border-line px-4 py-2.5 text-[13px]">
            <span className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-[11px] font-bold text-white">{pos}</span>
              <span className="font-medium text-ink">{kw}</span>
            </span>
            <span className="font-semibold text-mint-text">▲ {d}</span>
          </li>
        ))}
      </ul>
    </Stage>
  );
}

function VisualResults() {
  return (
    <Stage
      title="Board report"
      meta="Q3 2026 · demo data"
      chip={<Chip icon="database" tone="dark">Source on every number</Chip>}
      chip2={<Chip icon="verified" tone="mint">Weekly, not monthly</Chip>}
    >
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s, n) => (
          <div key={s.label} className={`rounded-2xl p-4 ${n === 0 ? "bg-ink text-white" : "border border-line"}`}>
            <p className={`text-[30px] font-bold leading-none tracking-[-0.03em] ${n === 0 ? "text-mint" : "text-ink"}`}>
              {s.prefix ?? ""}
              {s.value}
              {s.suffix}
            </p>
            <p className={`mt-2 text-[12px] leading-[1.4] ${n === 0 ? "text-lavender" : "text-body"}`}>{s.label}</p>
            <p className={`mt-2 text-[10px] ${n === 0 ? "text-lavender/60" : "text-body/60"}`}>
              {s.source} · {s.period}
            </p>
          </div>
        ))}
      </div>
    </Stage>
  );
}

function HeroProof() {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
      <div className="flex items-center gap-3">
        <span className="flex -space-x-2.5">
          {team.map((m, n) => (
            <span
              key={m.initials}
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold ${
                ["bg-violet text-mint", "bg-electric text-white", "bg-mint text-ink", "bg-ink text-white"][n % 4]
              }`}
            >
              {m.initials}
            </span>
          ))}
        </span>
        <span className="text-[13px] leading-[1.35] text-body">
          <span className="block font-bold text-ink">Senior team only</span>
          No hand-off to juniors
        </span>
      </div>
      <span className="hidden h-10 w-px bg-line sm:block" />
      <dl className="flex gap-8">
        {[stats[0], stats[2]].map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-[24px] font-bold leading-none tracking-[-0.03em] text-ink">
              {s.value}
              {s.suffix || "+"}
            </dd>
            <dd className="mt-1 text-[12px] text-body">{s === stats[0] ? "Growth Partners" : "Median ROAS"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------- hero product preview (HTML mock, no screenshot needed) ---------- */

function ProductPreview() {
  const c = v2Cases[0];
  const channels = [
    { name: "Meta ads", spend: "£24.1k", roas: "3.2x", trend: "+18%", w: "82%" },
    { name: "Google ads", spend: "£18.6k", roas: "2.7x", trend: "+9%", w: "66%" },
    { name: "Organic search", spend: "—", roas: "—", trend: "+31%", w: "48%" },
  ];
  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(123,77,255,0.18),transparent_70%)]" />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_rgba(22,15,51,0.14)]">
        {/* window bar */}
        <div className="flex items-center gap-3 border-b border-line bg-paper/70 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto hidden w-72 rounded-md border border-line bg-white px-3 py-1 text-center text-[12px] text-body sm:block">
            dashboard.wizzlecraft.com
          </div>
        </div>

        <div className="grid md:grid-cols-[200px_1fr]">
          {/* sidebar */}
          <aside className="hidden border-r border-line bg-paper/40 p-4 md:block">
            <div className="flex items-center gap-2">
              <WMark className="h-6 w-auto" title="" />
              <span className="text-[13px] font-bold text-ink">Northfield</span>
            </div>
            <ul className="mt-6 space-y-1 text-[13px] font-medium">
              {[
                ["chart", "Overview"],
                ["verified", "Tracking"],
                ["activity", "Tests"],
                ["database", "Sources"],
                ["chat", "Weekly notes"],
              ].map(([icon, label], i) => (
                <li
                  key={label}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${i === 0 ? "bg-white text-ink shadow-sm" : "text-body"}`}
                >
                  <Icon name={icon as IconName} className="h-4 w-4" />
                  {label}
                </li>
              ))}
            </ul>
          </aside>

          {/* main */}
          <div className="p-5 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[13px] text-body">Overview · last 30 days</p>
                <p className="text-[20px] font-bold tracking-[-0.02em] text-ink">Revenue you can trace</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/20 px-3 py-1 text-[12px] font-semibold text-mint-text">
                <span className="h-1.5 w-1.5 rounded-full bg-mint-text" />
                Tracking verified
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {c.kpis.map((k) => (
                <div key={k.label} className="rounded-xl border border-line p-3.5">
                  <p className="text-[12px] capitalize text-body">{k.label}</p>
                  <p className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-ink">{k.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-3 lg:grid-cols-5">
              <div className="rounded-xl border border-line p-4 lg:col-span-3">
                <p className="text-[12px] text-body">Subscription revenue · 6 months</p>
                <MiniChart data={c.chart} className="mt-3 h-32 w-full" />
              </div>
              <div className="rounded-xl border border-line p-4 lg:col-span-2">
                <p className="text-[12px] text-body">By channel</p>
                <ul className="mt-3 space-y-3.5">
                  {channels.map((ch) => (
                    <li key={ch.name}>
                      <div className="flex justify-between text-[13px]">
                        <span className="font-semibold text-ink">{ch.name}</span>
                        <span className="font-semibold text-mint-text">{ch.trend}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-paper">
                        <div className="h-full rounded-full bg-electric" style={{ width: ch.w }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-body/70">Source: {c.source} · demo data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- page content ---------- */


const engagements = [
  {
    name: "Tracking reset",
    tag: "One-off · ~2 weeks",
    text: "For brands under £5k a month in ad spend, or anyone who doubts their numbers.",
    items: ["Full pixel and event audit", "Server-side tagging and CAPI", "Order values matched to revenue", "Handover call and written report"],
    featured: false,
  },
  {
    name: "Growth partnership",
    tag: "Monthly · fixed fee",
    text: "Ongoing management for brands spending £5k to £150k a month.",
    items: ["Everything in Tracking reset", "Meta, Google and TikTok ads", "Test roadmap with read dates", "Live dashboard and weekly call"],
    featured: true,
  },
  {
    name: "SEO and content",
    tag: "Monthly · fixed fee",
    text: "Technical fixes and intent-led content, reported by revenue, not rankings.",
    items: ["Technical SEO audit and fixes", "Content plan from search intent", "Revenue-based reporting", "Works alongside paid media"],
    featured: false,
  },
];

export default function LandingV3() {
  return (
    <div className="bg-white">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-paper),white_75%)]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_70%_at_70%_30%,black,transparent)]"
        />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-electric/15 blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 top-1/2 h-[420px] w-[420px] rounded-full bg-mint/15 blur-[120px]" />
        <div className="wrap relative pb-16 pt-12 md:pb-20 md:pt-16">
          <HeroSlider
            slides={heroSlides}
            visuals={[<VisualTracking key="t" />, <VisualPaid key="p" />, <VisualSearch key="s" />, <VisualResults key="r" />]}
            eyebrow={
              <div className="flex flex-wrap items-center gap-3">
                <Pill>Performance marketing agency · London</Pill>
                <span className="text-[13px] font-medium text-body/80">One in-house team · Reported weekly</span>
              </div>
            }
            proof={<HeroProof />}
          />
        </div>
      </section>


      {/* ---------- Brands that chose us (marquee) ---------- */}
      <section aria-labelledby="brands-title" className="border-y border-line bg-white py-12">
        <div className="wrap flex flex-col items-center gap-2 text-center">
          <p id="brands-title" className="text-[13px] font-bold uppercase tracking-[0.16em] text-body">
            <span className="text-electric">{stats[0].value}+</span> brands that chose us to grow
          </p>
        </div>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-4 hover:[animation-play-state:paused]">
            {[...partners, ...partners].map((p, i) => (
              <li
                key={i}
                aria-hidden={i >= partners.length}
                className="flex h-16 shrink-0 items-center gap-3 rounded-2xl border border-line bg-paper/50 px-6 grayscale transition-[filter,background-color] duration-200 hover:bg-white hover:grayscale-0"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-[12px] font-black ${
                    i % 3 === 0 ? "bg-violet text-mint" : i % 3 === 1 ? "bg-electric text-white" : "bg-mint text-ink"
                  }`}
                >
                  {p
                    .split(/\s|&/)
                    .filter(Boolean)
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span className="whitespace-nowrap text-[17px] font-bold tracking-[-0.02em] text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Live dashboard preview ---------- */}
      <section className="bg-white pt-20 md:pt-28">
        <div className="wrap">
          <SectionTitle
            center
            kicker="Your dashboard"
            title="One live view everyone agrees on."
            sub="Spend, revenue and tests in one place, with the source and period on every number."
          />
          <ProductPreview />
        </div>
      </section>

      {/* ---------- Transforming brands (statement + visual strip) ---------- */}
      <section className="overflow-hidden py-20 md:py-28">
        <div className="wrap grid items-end gap-10 lg:grid-cols-12">
          <h2 className="text-[36px] font-bold leading-[1.08] tracking-[-0.035em] text-ink md:text-[56px] lg:col-span-7">
            Transforming brands with
            <br />
            <span className="bg-gradient-to-r from-electric to-violet bg-clip-text text-transparent">strategy, data</span>
            <br />
            &amp; creative excellence.
          </h2>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-[1.7] text-body md:text-[18px]">
              Strategy, tracking, paid media, SEO and creative work as one growth engine. Senior people set the plan, automation does the heavy lifting, and every
              result is measured against real revenue.
            </p>
            <Link
              href="/contact"
              className="press mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-2 pr-6 text-[15px] font-semibold text-white shadow-[0_10px_30px_rgba(22,15,51,0.2)]"
            >
              <span className="flex -space-x-2">
                {team.slice(0, 3).map((m, i) => (
                  <span
                    key={m.initials}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-[11px] font-bold ${
                      ["bg-mint text-ink", "bg-electric text-white", "bg-lavender text-ink"][i]
                    }`}
                  >
                    {m.initials}
                  </span>
                ))}
              </span>
              Let&apos;s collaborate
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] md:mt-20">
          <ul className="flex w-max animate-marquee gap-5 [animation-duration:60s] hover:[animation-play-state:paused]">
            {[...v2Services, ...v2Services].map((s, i) => (
              <li key={i} aria-hidden={i >= v2Services.length} className="w-[300px] shrink-0 md:w-[360px]">
                <Link href={s.href} tabIndex={i >= v2Services.length ? -1 : undefined} className="group block overflow-hidden rounded-2xl border border-line bg-paper">
                  <div className="relative h-52 overflow-hidden">
                    <ServiceVisual kind={s.visual} />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line bg-white px-5 py-4">
                    <span className="text-[15px] font-bold text-ink">{s.title}</span>
                    <Icon name="arrowUpRight" className="h-4 w-4 text-electric transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 md:px-14 md:py-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_100%_0%,rgba(123,77,255,0.45),transparent_70%),radial-gradient(40%_70%_at_0%_100%,rgba(43,251,211,0.18),transparent_70%)]" />
            <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-[44px] font-bold leading-none tracking-[-0.04em] text-white md:text-[52px]">
                    <CountUp value={s.value} decimals={s.decimals ?? 0} prefix={s.prefix ?? ""} suffix={s.suffix} />
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.5] text-lavender">{s.label}</p>
                  <p className="mt-2 text-[12px] text-lavender/60">
                    {s.source} · {s.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <SectionTitle
            kicker="How it works"
            title="Four steps. Always in this order."
            sub="Measurement comes before money. That one rule changes where most budgets end up."
          />
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.num} delay={i * 70} className="h-full">
                <li className="relative h-full rounded-2xl border border-line bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-[14px] font-bold text-white">{i + 1}</span>
                    <Icon name={p.icon} className="h-5 w-5 text-electric" />
                  </div>
                  <h3 className="mt-6 text-[20px] font-bold tracking-[-0.015em] text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-body">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Featured case studies ---------- */}
      <section id="work" className="scroll-mt-20 py-20 md:py-28">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-electric">Case studies</p>
              <h2 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-ink md:text-[44px]">Featured case studies</h2>
              <p className="mt-4 text-[17px] leading-[1.65] text-body md:text-[18px]">
                How measurement-first work turned ad spend into growth our Growth Partners can prove, with the source on every number.
              </p>
            </div>
            <Link
              href="/proof"
              className="press inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[14px] font-semibold text-ink hover:border-ink/30"
            >
              See all
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((c, i) => {
              const chart = v2Cases.find((v) => v.slug === c.slug)?.chart;
              return (
                <Reveal key={c.slug} delay={(i % 2) * 80} className="h-full">
                  <Link
                    href={`/proof/${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(22,15,51,0.12)]"
                  >
                    {/* visual */}
                    <div
                      className={`relative flex h-56 flex-col justify-between overflow-hidden p-6 md:h-64 ${
                        ["bg-gradient-to-br from-violet to-ink", "bg-gradient-to-br from-electric to-violet", "bg-gradient-to-br from-ink to-raised", "bg-gradient-to-br from-violet-dark to-electric"][i % 4]
                      }`}
                    >
                      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                      <div className="relative flex items-center justify-between">
                        <span className="text-[20px] font-black tracking-[-0.02em] text-white">{c.partner}</span>
                        <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur">{c.services.join(" · ")}</span>
                      </div>
                      <div className="relative flex items-end justify-between gap-6">
                        <div>
                          <p className="text-[56px] font-bold leading-none tracking-[-0.04em] text-mint md:text-[64px]">{c.metric}</p>
                          <p className="mt-2 text-[14px] text-lavender">{c.metricLabel}</p>
                        </div>
                        {chart && (
                          <div className="hidden w-44 rounded-xl bg-white/95 p-2 shadow-lg sm:block">
                            <MiniChart data={chart} className="h-16 w-full" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* body */}
                    <div className="flex flex-1 flex-col p-6 md:p-8">
                      <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-electric">{c.sector}</p>
                      <h3 className="mt-2 text-[24px] font-bold tracking-[-0.02em] text-ink">{c.partner}</h3>
                      <p className="mt-2 text-[15px] leading-[1.65] text-body">{c.summary}</p>
                      <dl className="mt-6 grid grid-cols-2 gap-3">
                        {c.results.slice(0, 2).map((r) => (
                          <div key={r.label} className="rounded-2xl bg-paper p-4">
                            <dt className="sr-only">{r.label}</dt>
                            <dd className="text-[28px] font-bold leading-none tracking-[-0.03em] text-ink">{r.value}</dd>
                            <dd className="mt-2 text-[13px] leading-[1.4] text-body">{r.label}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-auto flex items-center justify-between pt-6">
                        <span className="text-[12px] text-body/70">
                          {c.source} · {c.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                          View details
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition-colors duration-150 group-hover:bg-electric">
                            <Icon name="arrowUpRight" className="h-4 w-4" />
                          </span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Specialist playbooks ---------- */}
      <section className="border-t border-line bg-paper/60 py-20 md:py-28">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.12em] text-electric">
                Industries
                <span className="rounded-full bg-electric/10 px-2.5 py-0.5 text-[12px] normal-case tracking-normal text-electric">{playbooks.length} playbooks</span>
              </p>
              <h2 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-ink md:text-[44px]">
                Specialist playbooks for every industry we serve.
              </h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-electric hover:text-violet">
              Explore all
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {playbooks.map((p, i) => (
              <li key={p.name}>
                <Link
                  href="/contact"
                  className="group flex h-full min-h-[190px] flex-col rounded-2xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-electric/40 hover:shadow-[0_16px_40px_rgba(123,77,255,0.12)]"
                >
                  <span className="text-[13px] font-bold tabular-nums text-body/50 transition-colors duration-150 group-hover:text-electric">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold tracking-[-0.015em] text-ink">{p.name}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-body">{p.text}</p>
                  <Icon name="arrow" className="mt-4 h-4 w-4 text-electric transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className="group flex h-full min-h-[190px] flex-col justify-between rounded-2xl bg-ink p-6 text-white transition-colors duration-200 hover:bg-violet"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-ink">
                  <Icon name="globe" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[19px] font-bold tracking-[-0.015em]">All industries</span>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-mint">
                    Explore every playbook
                    <Icon name="arrow" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <SectionTitle center kicker="Testimonials" title="What our Growth Partners say." />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 70} className="h-full">
                <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-7">
                  <div className="flex gap-0.5 text-electric" aria-label="5 out of 5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <svg key={j} viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 text-[17px] leading-[1.6] text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet text-[13px] font-bold text-white">
                      {t.name
                        .split(" ")
                        .filter((w) => w !== "Dr")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                    <span>
                      <span className="block text-[14px] font-bold text-ink">{t.name}</span>
                      <span className="block text-[13px] text-body">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Engagements ---------- */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionTitle
            center
            kicker="Ways to work together"
            title="Simple engagements. Fixed fees."
            sub="Never a percentage of ad spend, so we are never paid more for spending more of your money."
          />
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {engagements.map((e) => (
              <div
                key={e.name}
                className={`relative flex flex-col rounded-2xl p-8 ${
                  e.featured ? "bg-ink text-white shadow-[0_30px_70px_rgba(22,15,51,0.25)]" : "border border-line bg-white"
                }`}
              >
                {e.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-mint px-3 py-1 text-[12px] font-bold text-ink">Most popular</span>
                )}
                <p className={`text-[13px] font-semibold ${e.featured ? "text-mint" : "text-electric"}`}>{e.tag}</p>
                <h3 className={`mt-2 text-[24px] font-bold tracking-[-0.02em] ${e.featured ? "text-white" : "text-ink"}`}>{e.name}</h3>
                <p className={`mt-2 text-[15px] leading-[1.6] ${e.featured ? "text-lavender" : "text-body"}`}>{e.text}</p>
                <ul className="mt-7 flex-1 space-y-3">
                  {e.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-[15px]">
                      <svg viewBox="0 0 20 20" className={`mt-0.5 h-5 w-5 shrink-0 ${e.featured ? "text-mint" : "text-electric"}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M5 10.5l3.2 3L15 6.5" />
                      </svg>
                      <span className={e.featured ? "text-white" : "text-ink"}>{it}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`press mt-8 inline-flex h-12 items-center justify-center rounded-full text-[15px] font-semibold ${
                    e.featured ? "bg-mint text-ink" : "border border-line text-ink hover:border-ink/30"
                  }`}
                >
                  Get a quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle kicker="FAQ" title="Questions, answered." sub="Can't find what you need? Write to us and a senior lead will reply." />
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-[15px] font-semibold text-electric hover:text-violet">
              <Icon name="mail" className="h-4 w-4" />
              {site.email}
            </a>
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-[17px] font-semibold text-ink">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-transform duration-200 group-open:rotate-45">
                    <Icon name="plus" className="h-4 w-4" />
                  </span>
                </summary>
                <p className="-mt-2 max-w-2xl pb-6 text-[16px] leading-[1.65] text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-electric via-violet to-ink px-6 py-16 text-center md:px-16 md:py-24">
            <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-white md:text-[52px]">Find out what your ads really return.</h2>
              <p className="mt-5 text-[17px] leading-[1.65] text-lavender md:text-[19px]">
                Book a discovery call. We look at your tracking live and tell you what we see, even if you never hire us.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="press inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-ink">
                  Book a discovery call
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link
                  href="/proof"
                  className="press inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-[15px] font-semibold text-white hover:bg-white/10"
                >
                  See case studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

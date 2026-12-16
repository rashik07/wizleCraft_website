import Link from "next/link";
import type { Article, CaseStudy, Service } from "@/lib/data";
import { faqs, partners } from "@/lib/data";
import { Chip, Eyebrow, PixelW, WMark, WPattern } from "./brand";
import { Icon } from "./icons";
import { Button } from "./ui";

/** Proof strip: partner logos, greyscale, looping. */
export function LogoStrip() {
  const row = [...partners, ...partners];
  return (
    <section aria-label="Growth Partners" className="border-y border-line bg-white py-8">
      <div className="wrap mb-5">
        <p className="pixel lowercase text-eyebrow">[ growth partners we measure for // demo names ]</p>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-14 hover:[animation-play-state:paused]">
          {row.map((p, i) => (
            <li
              key={i}
              aria-hidden={i >= partners.length}
              className="flex items-center gap-2.5 whitespace-nowrap text-[22px] font-black tracking-[-0.02em] text-ink/35 grayscale"
            >
              <span className="h-5 w-5 rotate-[26deg] rounded-[3px] border-2 border-ink/30" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className="group flex h-full flex-col rounded-card border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-150 ease-out hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_16px_40px_rgba(55,41,105,0.10)]"
    >
      <div className="flex items-center justify-between">
        <span className="pixel text-eyebrow">[ {s.num} ]</span>
        <span className="text-violet">
          <Icon name={s.icon} />
        </span>
      </div>
      <h3 className="mt-10 text-[26px] font-black leading-[1.15] tracking-[-0.02em] text-ink">{s.title}</h3>
      <p className="mt-3 text-[16px] leading-[1.55] text-body">{s.short}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-bold text-electric">
        Learn more
        <Icon name="arrow" className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function CaseCard({ c, featured = false }: { c: CaseStudy; featured?: boolean }) {
  return (
    <Link
      href={`/proof/${c.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-[border-color,box-shadow,transform] duration-150 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(55,41,105,0.10)] ${
        featured ? "md:flex-row" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-violet p-7 text-white ${featured ? "md:w-1/2 md:p-10" : ""}`}>
        <WPattern variant="violet" size={110} className="[mask-image:linear-gradient(to_left,black,transparent_55%)]" />
        <div className="relative">
          <p className="pixel lowercase text-lavender">[ {c.sector} ]</p>
          <p className="statement mt-8 text-[72px] text-mint md:text-[88px]">{c.metric}</p>
          <p className="mt-2 text-[17px] font-bold">{c.metricLabel}</p>
          <p className="pixel mt-4 lowercase text-lavender">
            source: {c.source} · {c.period}
          </p>
        </div>
      </div>
      <div className={`flex flex-1 flex-col p-7 ${featured ? "md:p-10" : ""}`}>
        <p className="text-[14px] font-bold text-eyebrow">{c.partner}</p>
        <h3 className="mt-2 text-[24px] font-black leading-[1.2] tracking-[-0.02em] text-ink">{c.headline}</h3>
        <p className="mt-3 text-[16px] leading-[1.55] text-body">{c.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {c.services.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-bold text-electric">
          Read the case study
          <Icon name="arrow" className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link
      href={`/insights/${a.slug}`}
      className="group flex h-full flex-col rounded-card border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-150 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(55,41,105,0.10)]"
    >
      <div className="flex items-center justify-between">
        <Chip>{a.category}</Chip>
        <span className="pixel lowercase text-eyebrow">{a.read}</span>
      </div>
      <h3 className="mt-8 text-[22px] font-black leading-[1.2] tracking-[-0.02em] text-ink group-hover:text-violet">{a.title}</h3>
      <p className="mt-3 text-[16px] leading-[1.55] text-body">{a.excerpt}</p>
      <p className="pixel mt-auto pt-8 lowercase text-eyebrow">{a.date}</p>
    </Link>
  );
}

export function FaqList() {
  return (
    <div className="divide-y divide-line rounded-card border border-line bg-white">
      {faqs.map((f, i) => (
        <details key={f.q} className="group px-6 md:px-8" open={i === 0}>
          <summary className="flex min-h-[72px] cursor-pointer items-center justify-between gap-6 py-5 text-[18px] font-bold text-ink">
            {f.q}
            <span className="faq-plus flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-paper text-violet transition-transform duration-150 ease-out">
              <Icon name="plus" className="h-5 w-5" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-[16px] leading-[1.6] text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** CTA band: violet outline pattern, every page ends in the same action. */
export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-violet">
      <WPattern variant="violet" className="[mask-image:linear-gradient(to_left,black,transparent_60%)]" />
      <div className="wrap relative grid items-center gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-8">
          <Eyebrow dark>next step // 30 minutes</Eyebrow>
          <h2 className="statement h1-scale mt-5 text-white">
            Let&apos;s prove it.
          </h2>
          <p className="mt-6 max-w-xl text-[18px] leading-[1.55] text-lavender">
            Book a call. We look at your tracking live and tell you what we see, even if you never hire us.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact" variant="glow">
              Book a call
              <Icon name="arrow" className="h-5 w-5" />
            </Button>
            <Button href="/proof" variant="ghost-dark">
              See our work
            </Button>
          </div>
        </div>
        <div className="hidden justify-end md:col-span-4 md:flex">
          <WMark colourway="on-violet" className="h-auto w-64 animate-glow" title="" />
        </div>
      </div>
    </section>
  );
}

/** Light inner-page hero with outline pattern. */
export function PageHero({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <WPattern variant="paper" className="[mask-image:linear-gradient(to_left,black,transparent_65%)]" />
      <div className="wrap relative py-16 md:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="statement h1-scale wipe mt-5 max-w-5xl text-violet">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl text-[18px] leading-[1.55] text-body md:text-[20px]">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

export { PixelW };

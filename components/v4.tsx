import Image from "next/image";
import Link from "next/link";
import { BOOK, contact, isReal, canShow, legal, nav, trustPage, type Case, type Figure, type Industry, type Receipt } from "@/lib/data-v4";
import { services } from "@/lib/data";
import { Logo } from "./brand";

/* ---------- small parts ---------- */

export function Label({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return <p className={`pixel lowercase ${dark ? "text-lavender" : "text-eyebrow"} ${className}`}>{children}</p>;
}

export function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-balance text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink md:text-[46px] ${className}`}>{children}</h2>
  );
}

export function Statement({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`statement text-[52px] text-ink md:text-[80px] ${className}`}>{children}</h2>;
}

export function Underlined({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center text-[16px] font-bold underline underline-offset-4 ${dark ? "text-white hover:text-mint" : "text-ink hover:text-electric"}`}
    >
      {children}
    </Link>
  );
}

const slotGrid = {
  light: "border-line bg-paper text-eyebrow [--g:var(--color-line)]",
  dark: "border-line-dark bg-raised text-lavender [--g:var(--color-line-dark)]",
};

/** Image or chart area. Shows a labelled pixel grid until the real file is set. */
export function Media({ src, alt, dark = false, className = "" }: { src: string; alt: string; dark?: boolean; className?: string }) {
  if (isReal(src)) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div
      className={`flex items-center justify-center border p-4 text-center [background-image:linear-gradient(var(--g)_1px,transparent_1px),linear-gradient(90deg,var(--g)_1px,transparent_1px)] [background-position:center] [background-size:20px_20px] ${slotGrid[dark ? "dark" : "light"]} ${className}`}
    >
      <span className={`px-2 py-1 text-[13px] font-semibold ${dark ? "bg-raised" : "bg-paper"}`}>{src}</span>
    </div>
  );
}

/* ---------- proof receipts ---------- */

const ROWS: [keyof Receipt, string][] = [
  ["partner", "growth partner"],
  ["before", "before"],
  ["after", "after"],
  ["period", "period"],
  ["comparedWith", "compared with"],
  ["source", "source system"],
  ["method", "method"],
  ["sample", "sample"],
  ["alsoChanged", "what else changed"],
  ["checkedBy", "checked by"],
];

export function ReceiptCard({ receipt, href }: { receipt: Receipt; href?: string }) {
  return (
    <div className="@container w-full max-w-[460px] border-2 border-b-0 border-ink bg-white text-ink">
      <div className="border-b-2 border-dashed border-ink p-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="statement text-[26px]">Receipt</p>
          <p className="pixel lowercase text-eyebrow">no. {receipt.id}</p>
        </div>
        <dl className="mt-3">
          {ROWS.map(([key, label]) => (
            <div key={key} className="border-b border-dashed border-eyebrow/40 py-2 @xs:flex @xs:items-baseline @xs:justify-between @xs:gap-4">
              <dt className="pixel shrink-0 lowercase text-eyebrow">{label}</dt>
              <dd className="text-[14px] font-semibold leading-snug @xs:text-right">{receipt[key]}</dd>
            </div>
          ))}
        </dl>
        {href && (
          <div className="mt-2">
            <Underlined href={href}>Read the full case</Underlined>
          </div>
        )}
      </div>
    </div>
  );
}

/** Goes under every number. A native disclosure, so it works without JavaScript. */
export function ShowReceipt({ figure, href, dark = false, button = false }: { figure: Figure; href?: string; dark?: boolean; button?: boolean }) {
  const look = button
    ? `press h-12 rounded-control px-5 ${dark ? "bg-white text-ink" : "bg-violet text-white"}`
    : `min-h-11 underline underline-offset-4 ${dark ? "text-white hover:text-mint" : "text-ink hover:text-electric"}`;
  return (
    <details className="group/receipt">
      <summary className={`inline-flex w-fit cursor-pointer items-center text-[15px] font-bold ${look}`}>
        <span className="group-open/receipt:hidden">Show receipt</span>
        <span className="hidden group-open/receipt:inline">Hide receipt</span>
        <span className="sr-only"> for {figure.label}</span>
      </summary>
      <div className="pt-3">
        <ReceiptCard receipt={figure.receipt} href={href} />
      </div>
    </details>
  );
}

/* ---------- service visuals, pixel style. Illustrations, not data. ---------- */

const visualBox = "rounded-control border border-line bg-paper";

export function EventsVisual() {
  const rows = [
    ["purchase", "verified"],
    ["add_to_cart", "verified"],
    ["lead", "fixing"],
  ];
  return (
    <div className={`${visualBox} flex flex-1 flex-col justify-center gap-3 p-3 sm:p-5 md:p-8`} role="img" aria-label="Example event checklist: purchase verified, add to cart verified, lead being fixed">
      {rows.map(([name, status]) => (
        <div key={name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-control border border-line bg-white p-4" aria-hidden="true">
          <span className="flex items-center gap-3">
            <span className="grid grid-cols-2 gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-2 w-2 ${status === "verified" || i === 0 ? "bg-mint-text" : "bg-line"}`} />
              ))}
            </span>
            <span className="pixel text-ink">{name}</span>
          </span>
          <span className={`pixel rounded px-2 py-1 ${status === "verified" ? "bg-mint text-ink" : "bg-sunshine text-ink"}`}>{status}</span>
        </div>
      ))}
    </div>
  );
}

export function CreativeVisual() {
  const heights = [2, 5, 3];
  return (
    <div className={`${visualBox} flex h-32 items-end justify-around p-4`} aria-hidden="true">
      {heights.map((h, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <div className="flex flex-col gap-0.5">
            {Array.from({ length: h }, (_, j) => (
              <span key={j} className={`h-3 w-12 ${i === 1 ? "bg-electric" : "bg-lavender"}`} />
            ))}
          </div>
          <span className="pixel text-ink">{"abc"[i]}</span>
        </div>
      ))}
    </div>
  );
}

export function SearchVisual() {
  return (
    <div className={`${visualBox} flex h-32 flex-col justify-center gap-3 p-4`} aria-hidden="true">
      <div className="flex h-9 items-center justify-between rounded border border-line bg-white px-3">
        <span className="h-2 w-24 bg-lavender" />
        <span className="h-3 w-3 bg-violet" />
      </div>
      <div className="flex items-center gap-2">
        <span className="pixel bg-mint px-1.5 text-ink">ad</span>
        <span className="h-2.5 w-32 bg-electric" />
      </div>
      <span className="h-2 w-4/5 bg-line" />
    </div>
  );
}

export function OrganicVisual() {
  const cols = [1, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6, 7];
  return (
    <div className={`${visualBox} flex h-32 items-end gap-1.5 p-4`} aria-hidden="true">
      {cols.map((n, i) => (
        <div key={i} className="flex flex-1 flex-col gap-0.5">
          {Array.from({ length: n }, (_, j) => (
            <span key={j} className={`h-2.5 ${i === cols.length - 1 ? "bg-electric" : "bg-lavender"}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- cards shared by the landing page and the index pages ---------- */

export const caseHref = (c: Case) => `/v4/proof/${c.slug}`;

export function FeaturedCase({ c }: { c: Case }) {
  const figure = c.figures[0];
  return (
    <article className="grid overflow-hidden rounded-card border border-line bg-white lg:grid-cols-2">
      <div className="flex flex-col justify-end bg-ink p-6 text-white md:p-10">
        <Label dark className="lg:pt-20">
          {c.industry} · {c.service}
        </Label>
        <p className="mt-3 font-display text-[88px] leading-none md:text-[120px]">{figure.value}</p>
        <p className="mt-2 text-[18px] font-semibold">{figure.label}</p>
        <Label dark className="mb-5 mt-2">
          source: {figure.receipt.source} · {figure.receipt.period}
        </Label>
        <ShowReceipt figure={figure} href={caseHref(c)} dark button />
      </div>
      <div className="flex flex-col p-6 md:p-10">
        <Label>{c.partner}</Label>
        <h3 className="mt-3 text-[26px] font-extrabold leading-tight tracking-[-0.02em] md:text-[30px]">{c.title}</h3>
        <p className="mt-3 text-[17px] leading-[1.55] text-body">{c.summary}</p>
        <Media src={c.happened.chart} alt="Result over time" className="mb-4 mt-6 max-h-80 min-h-40 flex-1 rounded-control" />
        <Underlined href={caseHref(c)}>Read the case study</Underlined>
      </div>
    </article>
  );
}

export function SmallCase({ c }: { c: Case }) {
  const figure = c.figures[0];
  return (
    <article className="rounded-card border border-line bg-white p-6 md:p-8">
      <Label>{c.industry}</Label>
      <p className="mt-3 font-display text-[64px] leading-none text-ink md:text-[76px]">{figure.value}</p>
      <p className="mt-2 text-[17px] font-bold">
        {figure.label} · {c.partner}
      </p>
      <Label className="mt-2">
        source: {figure.receipt.source} · {figure.receipt.period}
      </Label>
      <div className="mt-3 flex flex-wrap items-start gap-x-6">
        <ShowReceipt figure={figure} />
        <Underlined href={caseHref(c)}>Read the case study</Underlined>
      </div>
    </article>
  );
}

export function IndustryCard({ industry, index }: { industry: Industry; index: number }) {
  const body = (
    <>
      <Label>{String(index + 1).padStart(2, "0")}</Label>
      <h3 className="mt-3 text-[22px] font-extrabold tracking-[-0.02em]">{industry.name}</h3>
      <p className="mt-1.5 text-[16px] leading-[1.5] text-body">{industry.line}</p>
    </>
  );
  const box = "block h-full rounded-card border border-line bg-white p-6";
  // No playbook written yet means no page to link to.
  return canShow(industry.playbook) ? (
    <Link href={`/v4/industries/${industry.slug}`} className={`${box} transition-colors duration-150 ease-out hover:border-electric`}>
      {body}
    </Link>
  ) : (
    <div className={box}>{body}</div>
  );
}

/* ---------- inner page frame: case studies and playbooks ---------- */

export function FrameSection({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:py-14 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <Label>{num}</Label>
        <h2 className="mt-2 text-[26px] font-extrabold tracking-[-0.02em]">{title}</h2>
      </div>
      <div className="text-[18px] leading-[1.6] text-body lg:col-span-8">{children}</div>
    </section>
  );
}

export function PageTitle({ crumb, children }: { crumb?: { href: string; label: string; here: string }; children: React.ReactNode }) {
  return (
    <>
      {crumb && (
        <nav aria-label="Breadcrumb" className="text-[15px]">
          <Link href={crumb.href} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-electric">
            {crumb.label}
          </Link>{" "}
          <span className="text-body">/ {crumb.here}</span>
        </nav>
      )}
      <h1 className="mt-3 max-w-4xl text-balance text-[38px] font-extrabold leading-[1.06] tracking-[-0.03em] md:text-[60px]">{children}</h1>
    </>
  );
}

export function InnerPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white">
      <div className="wrap pb-16 pt-10 md:pb-24 md:pt-16">
        {children}
        <div className="mt-6 flex flex-col items-start gap-6 rounded-card bg-night p-6 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <p className="statement text-[36px] md:text-[48px]">Same problem? Let&rsquo;s prove it.</p>
          <Link href={BOOK} className="press inline-flex h-14 shrink-0 items-center rounded-control bg-mint px-7 text-[16px] font-bold text-ink">
            Book a call
          </Link>
        </div>
      </div>
      <MobileBar />
    </div>
  );
}

/** Keeps Book a call in reach on phones. Sticks to the bottom of its parent. */
export function MobileBar() {
  return (
    <div className="v4-bar sticky bottom-0 z-40 border-t border-line bg-white px-5 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <Link href={BOOK} className="press flex h-14 items-center justify-center rounded-control bg-violet text-[16px] font-bold text-white">
        Book a call
      </Link>
    </div>
  );
}

/* ---------- footer ---------- */

export function ContactLinks({ className = "" }: { className?: string }) {
  const { phone, email } = contact;
  const parts = [
    canShow(phone) && (
      <span key="p">
        or call {isReal(phone) ? <a href={`tel:${phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{phone}</a> : phone}
      </span>
    ),
    canShow(email) && (
      <span key="e">
        email {isReal(email) ? <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a> : email}
      </span>
    ),
  ].filter(Boolean);
  return parts.length ? <p className={`flex flex-wrap gap-x-4 gap-y-1 text-[15px] ${className}`}>{parts}</p> : null;
}

function FooterLink({ href, label }: { href: string; label: string }) {
  if (!isReal(href)) return <span title="Page still to be written">[{label}]</span>;
  return (
    <Link href={href} className="hover:text-white">
      {label}
    </Link>
  );
}

export function V4Footer() {
  const company = [...nav.filter((n) => n.label !== "Services"), { label: "Pricing", href: "/v4/pricing" }, ...trustPage];
  const details = [contact.email, contact.phone, contact.address].filter(canShow);
  const column = "mt-4 space-y-3 text-[15px]";
  return (
    <footer className="border-t border-line-dark bg-night text-lavender">
      <div className="wrap py-14 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo dark />
            <p className="mt-5 max-w-xs text-[16px] leading-[1.6]">Performance marketing that proves results before it scales spend.</p>
            <p className="statement mt-6 text-[36px] text-white">Proof, not guesswork.</p>
          </div>
          <div className="lg:col-span-3">
            <Label dark>services</Label>
            <ul className={column}>
              {services.map((s) => (
                <li key={s.slug}>
                  <FooterLink href={`/services/${s.slug}`} label={{ tracking: "Measurement", seo: "SEO and AI search" }[s.slug] ?? s.title} />
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <Label dark>company</Label>
            <ul className={column}>
              {company.map((n) => (
                <li key={n.label}>
                  <FooterLink {...n} />
                </li>
              ))}
            </ul>
          </div>
          {details.length > 0 && (
            <div className="lg:col-span-2">
              <Label dark>contact</Label>
              <ul className={column}>
                {details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line-dark pt-6 text-[14px]">
          <p>
            © 2026 WizzleCraft
            {canShow(contact.companyNumber) && ` · ${contact.companyNumber}`}
          </p>
          <ul className="flex gap-5">
            {legal.map((l) => (
              <li key={l.label}>
                <FooterLink {...l} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}


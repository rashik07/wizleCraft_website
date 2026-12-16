import type { Metadata } from "next";
import Link from "next/link";
import { apart, bento, industries, rotatingWords, v2Cases, v2Faqs, v2Process, v2Services } from "@/lib/data-v2";
import { Chip } from "@/components/brand";
import { Icon } from "@/components/icons";
import { CountUp, Reveal } from "@/components/interactive";
import { Badge, CenterHeader, HexCloud, MockDashboard, PixelIcon, ServiceVisual } from "@/components/v2";
import { ContactSplit, RotatingWord } from "@/components/v2-client";

export const metadata: Metadata = {
  title: "Growth you can prove",
  description: "WizzleCraft is a performance marketing agency that proves results before it scales spend.",
};

const tint = {
  mint: { card: "from-mint/15 to-white", icon: "bg-mint text-ink" },
  violet: { card: "from-violet/10 to-white", icon: "bg-violet text-mint" },
  electric: { card: "from-electric/10 to-white", icon: "bg-electric text-white" },
  paper: { card: "from-paper to-white", icon: "bg-ink text-mint" },
};

const bar = ["border-violet", "border-mint", "border-electric"];

export default function LandingV2() {
  return (
    <div className="bg-white">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_0%_0%,rgba(123,77,255,0.10),transparent_70%),radial-gradient(45%_55%_at_100%_10%,rgba(43,251,211,0.14),transparent_70%)]" />
        <div className="wrap relative grid items-center gap-12 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="animate-arrive">
              <Badge icon="lightning">Performance marketing agency</Badge>
            </div>
            <h1 className="mt-7 text-[40px] font-black leading-[1.12] tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[68px]">
              Scaling <RotatingWord words={rotatingWords} />
              <br />
              that earns its budget.
              <br />
              <span className="text-body/55">Proof, not guesswork.</span>
            </h1>
            <p className="mt-7 max-w-xl animate-arrive text-[18px] leading-[1.6] text-body [animation-delay:150ms] md:text-[19px]">
              We fix your tracking first, then run Meta ads, Google ads and SEO that can show exactly what they returned.
            </p>
            <div className="mt-10 flex animate-arrive flex-wrap gap-4 [animation-delay:250ms]">
              <Link href="#contact" className="press inline-flex h-14 items-center gap-2.5 rounded-control bg-violet px-7 text-[16px] font-bold text-white">
                <Icon name="chat" className="h-5 w-5" />
                Book a discovery call
              </Link>
              <Link href="#cases" className="press inline-flex h-14 items-center gap-2.5 rounded-control bg-mint px-7 text-[16px] font-bold text-ink">
                <Icon name="arrow" className="h-5 w-5" />
                Case studies
              </Link>
            </div>
          </div>
          <div className="hidden justify-center lg:col-span-5 lg:flex">
            <HexCloud className="origin-center scale-90 xl:scale-100" />
          </div>
        </div>
      </section>

      {/* ---------- Results bento ---------- */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <CenterHeader icon="verified" badge="Our results" title="Results that build trust." sub="Every figure shows where it came from and when." />
          <div className="grid gap-5 md:grid-cols-3 md:grid-rows-[auto_auto_auto]">
            <Reveal className="md:row-span-2">
              <div className="flex h-full min-h-[360px] flex-col rounded-card border border-line bg-gradient-to-b from-violet/[0.06] to-white p-8">
                <p className="text-[80px] font-black leading-none tracking-[-0.05em] text-ink">
                  <CountUp value={bento.partners.value} suffix={bento.partners.suffix} />
                </p>
                <div className="mt-auto">
                  <h3 className="text-[26px] font-black tracking-[-0.02em] text-ink">{bento.partners.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.55] text-body">{bento.partners.text}</p>
                  <p className="pixel mt-4 lowercase text-eyebrow">{bento.partners.source}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={60}>
              <div className="h-full rounded-card border border-line bg-white p-8">
                <h3 className="text-[26px] font-black leading-[1.15] tracking-[-0.02em] text-ink">{bento.team.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-body">{bento.team.text}</p>
              </div>
            </Reveal>
            <Reveal delay={120} className="md:row-span-2">
              <div className="flex h-full min-h-[360px] flex-col rounded-card border border-line bg-gradient-to-b from-mint/[0.14] to-white p-8">
                <p className="text-[80px] font-black leading-none tracking-[-0.05em] text-ink">
                  <CountUp value={bento.roas.value} decimals={bento.roas.decimals} suffix={bento.roas.suffix} />
                </p>
                <div className="mt-auto">
                  <h3 className="text-[26px] font-black tracking-[-0.02em] text-ink">{bento.roas.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.55] text-body">{bento.roas.text}</p>
                  <p className="pixel mt-4 lowercase text-eyebrow">{bento.roas.source}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={60}>
              <div className="h-full rounded-card border border-line bg-gradient-to-br from-electric/[0.08] to-white p-8">
                <p className="text-[56px] font-black leading-none tracking-[-0.04em] text-ink">
                  <CountUp value={bento.gap.value} suffix={bento.gap.suffix} />
                </p>
                <h3 className="mt-4 text-[22px] font-black tracking-[-0.02em] text-ink">{bento.gap.title}</h3>
                <p className="mt-1 text-[15px] leading-[1.5] text-body">{bento.gap.text}</p>
                <p className="pixel mt-3 lowercase text-eyebrow">{bento.gap.source}</p>
              </div>
            </Reveal>
            <Reveal className="md:col-span-3">
              <div className="flex flex-col gap-6 rounded-card border border-line bg-white p-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-[26px] font-black tracking-[-0.02em] text-ink">{bento.markets.title}</h3>
                  <p className="mt-1 text-[16px] text-body">{bento.markets.text}</p>
                </div>
                <div className="flex -space-x-2">
                  {bento.markets.codes.map((c, i) => (
                    <span
                      key={c}
                      className={`pixel flex h-12 w-12 items-center justify-center rounded-full border-2 border-white text-[12px] uppercase ${
                        i === bento.markets.codes.length - 1 ? "bg-mint text-ink" : "bg-violet text-white"
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Case studies ---------- */}
      <section id="cases" className="scroll-mt-20 bg-paper py-20 md:py-28">
        <div className="wrap">
          <CenterHeader icon="target" badge="Proof in every project" title={<>Turning ad spend<br />into proven growth.</>} />
          <div className="space-y-8">
            {v2Cases.map((c, i) => (
              <Reveal key={c.slug}>
                <article className="grid items-center gap-10 rounded-card border border-line bg-white p-6 md:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
                  <div className={i % 2 ? "lg:order-2" : ""}>
                    <div className="flex flex-wrap gap-2">
                      {c.tags.map((t, j) => (
                        <Chip key={t} tone={j === 0 ? "light" : "mint"}>
                          {t}
                        </Chip>
                      ))}
                    </div>
                    <h3 className="mt-5 text-[28px] font-black leading-[1.15] tracking-[-0.02em] text-ink md:text-[34px]">{c.title}</h3>
                    <p className="mt-4 text-[17px] leading-[1.6] text-body">{c.text}</p>
                    <Link
                      href={`/proof/${c.slug}`}
                      className="press mt-8 inline-flex h-12 items-center gap-2 rounded-control bg-mint px-6 text-[15px] font-bold text-ink"
                    >
                      <Icon name="arrow" className="h-4 w-4" />
                      View details
                    </Link>
                  </div>
                  <div className={`rounded-card bg-gradient-to-br from-violet/[0.08] via-paper to-mint/[0.12] p-4 md:p-8 ${i % 2 ? "lg:order-1" : ""}`}>
                    <MockDashboard c={c} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/proof" className="press inline-flex h-14 items-center gap-2 rounded-control bg-ink px-7 text-[16px] font-bold text-white">
              <Icon name="arrow" className="h-5 w-5" />
              View all case studies
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- What sets us apart ---------- */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="mb-12">
            <Badge icon="lightning">What makes us different</Badge>
            <h2 className="mt-5 text-[34px] font-black leading-[1.1] tracking-[-0.03em] text-ink md:text-[52px]">What sets us apart.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-6">
            {apart.map((a, i) => (
              <Reveal key={a.title} delay={i * 50} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
                <div className={`h-full rounded-card border border-line bg-gradient-to-br p-8 ${tint[a.tint].card}`}>
                  <span className={`flex h-12 w-12 items-center justify-center rounded-control ${tint[a.tint].icon}`}>
                    <Icon name={a.icon} />
                  </span>
                  <h3 className="mt-8 text-[22px] font-black tracking-[-0.02em] text-ink">{a.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.55] text-body">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <div className="mb-12">
            <Badge icon="settings">Our services</Badge>
            <h2 className="mt-5 text-[34px] font-black leading-[1.1] tracking-[-0.03em] text-ink md:text-[52px]">Services for growth you can prove.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {v2Services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 60} className="h-full">
                <Link
                  href={s.href}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-gradient-to-b from-paper to-white transition-shadow duration-150 ease-out hover:shadow-[0_16px_40px_rgba(55,41,105,0.10)]"
                >
                  <div className="p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-[22px] font-black tracking-[-0.02em] text-ink">{s.title}</h3>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-white text-violet transition-colors duration-150 ease-out group-hover:bg-violet group-hover:text-mint">
                        <Icon name="arrowUpRight" className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-2 text-[15px] leading-[1.55] text-body">{s.text}</p>
                  </div>
                  <div className="relative mt-auto h-48 overflow-hidden">
                    <ServiceVisual kind={s.visual} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/services" className="press inline-flex h-14 items-center gap-2 rounded-control bg-ink px-7 text-[16px] font-bold text-white">
              <Icon name="arrow" className="h-5 w-5" />
              View all services
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Process (dark) ---------- */}
      <section className="bg-night py-20 md:py-28">
        <div className="wrap">
          <CenterHeader dark icon="activity" badge="How we work" title="Our process." sub="Eight steps, always in this order. Measurement comes before money." />
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {v2Process.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 80} className={i % 2 ? "md:translate-y-10" : ""}>
                <div className="group flex min-h-[230px] items-end justify-between gap-4 rounded-card border border-line-dark bg-raised p-7 transition-colors duration-150 ease-out hover:border-mint/40">
                  <div className="max-w-[60%] self-start">
                    <span className="pixel text-mint">[ {String(i + 1).padStart(2, "0")} ]</span>
                    <h3 className="mt-3 text-[24px] font-black leading-[1.15] tracking-[-0.02em] text-white">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.55] text-lavender">{p.text}</p>
                  </div>
                  <PixelIcon name={p.icon} className="h-24 w-24 shrink-0 transition-[filter] duration-150 ease-out group-hover:drop-shadow-[0_0_16px_rgba(43,251,211,0.5)] md:h-28 md:w-28" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Industries marquee ---------- */}
      <section aria-label="Industries" className="overflow-hidden py-16 md:py-20">
        {[0, 1].map((row) => (
          <div key={row} className={`relative ${row === 1 ? "mt-10" : ""}`}>
            <ul className={`flex w-max animate-marquee gap-8 ${row === 1 ? "[animation-direction:reverse]" : ""}`}>
              {[...industries, ...industries].map((t, i) => (
                <li
                  key={i}
                  aria-hidden={i >= industries.length}
                  className={`whitespace-nowrap border-l-4 pl-3 text-[26px] font-semibold tracking-[-0.02em] text-ink md:text-[32px] ${bar[i % 3]}`}
                >
                  {t}
                </li>
              ))}
            </ul>
            {row === 0 && (
              <div className="wrap mt-10 grid gap-5 md:grid-cols-3">
                {v2Cases.map((c) => (
                  <div key={c.slug} className="rounded-card bg-gradient-to-br from-violet/[0.06] to-mint/[0.10] p-4">
                    <MockDashboard c={c} compact />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="relative overflow-hidden bg-paper py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_50%_at_0%_100%,rgba(43,251,211,0.12),transparent_70%),radial-gradient(40%_50%_at_100%_60%,rgba(123,77,255,0.08),transparent_70%)]" />
        <div className="wrap relative">
          <CenterHeader icon="chat" badge="Frequently asked questions" title={<>Clear answers.<br />Confident decisions.</>} />
          <div className="mx-auto max-w-3xl space-y-3">
            {v2Faqs.map((f) => (
              <details key={f.q} className="group rounded-card border border-line bg-white px-6 open:shadow-[0_12px_30px_rgba(55,41,105,0.08)]">
                <summary className="flex min-h-[68px] cursor-pointer items-center justify-between gap-6 py-4 text-[17px] font-bold text-ink">
                  {f.q}
                  <Icon name="arrow" className="h-5 w-5 shrink-0 rotate-90 text-violet transition-transform duration-150 ease-out group-open:-rotate-90" />
                </summary>
                <p className="pb-6 text-[16px] leading-[1.6] text-body">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/#faq" className="press inline-flex h-12 items-center gap-2 rounded-control bg-ink px-6 text-[15px] font-bold text-white">
              View all FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="scroll-mt-20 py-20 md:py-28">
        <div className="wrap">
          <CenterHeader icon="mail" badge="Contact us" title="Let's prove it." sub="Book a discovery call. We look at your tracking live and tell you what we see, even if you never hire us." />
          <ContactSplit />
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { caseStudies, differences, process, services, stats, testimonials } from "@/lib/data";
import { Chip, Eyebrow, PixelW } from "@/components/brand";
import { Icon } from "@/components/icons";
import { CountUp, GapCalculator, Reveal, Terminal } from "@/components/interactive";
import { CaseCard, CtaBand, FaqList, LogoStrip, ServiceCard } from "@/components/sections";
import { Button, SectionHeader, TextLink } from "@/components/ui";

export default function Home() {
  const [tracking, ...rest] = services;
  return (
    <>
      {/* Hero: dark is the stage. Pixel W crops in from the right. */}
      <section className="relative overflow-hidden bg-night">
        <PixelW
          className="pointer-events-none absolute -right-[38%] top-1/2 w-[130%] -translate-y-1/2 opacity-30 md:-right-[12%] md:w-[78%] md:opacity-70 lg:-right-[6%] lg:w-[66%]"
          off="rgba(255,255,255,0.035)"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_40%,rgba(123,77,255,0.25),transparent_70%)]" />
        <div className="wrap relative grid lg:min-h-[min(calc(100svh-72px),860px)] items-center gap-12 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="animate-arrive">
              <Eyebrow dark>performance marketing // london</Eyebrow>
            </div>
            <h1 className="statement wipe mt-6 text-[56px] text-white sm:text-[80px] lg:text-[120px] xl:text-[140px]">
              Growth you
              <br />
              can <span className="text-mint">prove.</span>
            </h1>
            <p className="mt-8 max-w-xl animate-arrive text-[18px] leading-[1.55] text-lavender [animation-delay:200ms] md:text-[20px]">
              We fix your tracking first, then run ads and SEO that earn their budget.
            </p>
            <div className="mt-10 flex animate-arrive flex-wrap gap-4 [animation-delay:300ms]">
              <Button href="/contact" variant="glow">
                Book a call
                <Icon name="arrow" className="h-5 w-5" />
              </Button>
              <Button href="/proof" variant="ghost-dark">
                See our work
              </Button>
            </div>
            <div className="mt-12 flex animate-arrive flex-wrap gap-2 [animation-delay:400ms]">
              <Chip tone="dark">meta ads</Chip>
              <Chip tone="dark">google ads</Chip>
              <Chip tone="dark">seo</Chip>
              <Chip tone="dark">tracking and attribution</Chip>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Terminal className="mx-auto max-w-md lg:ml-auto" />
          </div>
        </div>
      </section>

      <LogoStrip />

      {/* Stats: every number with source and period */}
      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <SectionHeader
            eyebrow="01 // the numbers"
            title="Lead with the finding."
            sub="The number first, then what it means. Every figure shows where it came from and when."
          />
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 60} className="h-full">
                <div className="flex h-full flex-col bg-white p-7 md:p-8">
                  <p className="text-[56px] font-black leading-none tracking-[-0.04em] text-violet md:text-[64px]">
                    <CountUp value={s.value} decimals={s.decimals ?? 0} prefix={s.prefix} suffix={s.suffix} />
                  </p>
                  <p className="mt-4 text-[16px] font-semibold leading-[1.45] text-ink">{s.label}</p>
                  <p className="pixel mt-auto pt-6 lowercase text-eyebrow">
                    {s.source} · {s.period}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper pb-20 md:pb-28">
        <div className="wrap">
          <SectionHeader
            eyebrow="02 // services"
            title={
              <>
                Measure first.
                <br />
                Then grow.
              </>
            }
            sub="Four services, one order of play. Tracking comes first, so every pound after it is spent on proof."
            action={<TextLink href="/services">All services</TextLink>}
          />
          <Reveal>
            <Link
              href={`/services/${tracking.slug}`}
              className="group mb-6 grid items-center gap-8 overflow-hidden rounded-card border border-line bg-white p-7 transition-shadow duration-150 ease-out hover:shadow-[0_16px_40px_rgba(55,41,105,0.10)] md:grid-cols-12 md:p-10"
            >
              <div className="md:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="pixel text-eyebrow">[ {tracking.num} ]</span>
                  <Chip tone="mint">where every partnership starts</Chip>
                </div>
                <h3 className="mt-6 text-[32px] font-black leading-[1.1] tracking-[-0.02em] text-ink md:text-[40px]">
                  {tracking.title}
                </h3>
                <p className="mt-4 max-w-xl text-[17px] leading-[1.55] text-body">{tracking.intro}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 font-bold text-electric">
                  Learn more
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
                </span>
              </div>
              <ul className="space-y-3 md:col-span-5">
                {tracking.includes.slice(0, 4).map((x) => (
                  <li key={x} className="flex items-center gap-3 rounded-control border border-line bg-paper px-4 py-3.5 text-[15px] font-semibold text-ink">
                    <span className="text-mint-text">
                      <Icon name="verified" className="h-5 w-5" />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((s, i) => (
              <Reveal key={s.slug} delay={i * 80} className="h-full">
                <ServiceCard s={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process: dark section opener */}
      <section className="relative overflow-hidden bg-night py-20 md:py-28">
        <div className="wrap relative">
          <SectionHeader
            dark
            eyebrow="03 // how we work"
            title={<span className="statement text-[48px] md:text-[88px]">Four keys. One order.</span>}
            sub="We never skip a step. It is slower for two weeks and faster for the rest of the year."
          />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.num} delay={i * 80} className="h-full">
                <li className="group relative flex h-full flex-col rounded-card border border-line-dark bg-raised p-7 transition-colors duration-150 ease-out hover:border-mint/50">
                  <div className="flex items-center justify-between">
                    <span className="pixel text-mint">[ {p.num} ]</span>
                    <span className="text-lavender group-hover:text-mint">
                      <Icon name={p.icon} />
                    </span>
                  </div>
                  <h3 className="statement mt-12 text-[48px] text-white">{p.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.55] text-lavender">{p.text}</p>
                  {i < process.length - 1 && (
                    <span className="pixel absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-mint lg:block">&gt;&gt;</span>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof */}
      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <SectionHeader
            eyebrow="04 // proof"
            title="One result, with its source."
            sub="Case studies live under Proof, never buried in a blog. Every result shows its source and period."
            action={<TextLink href="/proof">All case studies</TextLink>}
          />
          <Reveal>
            <CaseCard c={caseStudies[0]} featured />
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {caseStudies.slice(1, 3).map((c, i) => (
              <Reveal key={c.slug} delay={i * 80} className="h-full">
                <CaseCard c={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="bg-night py-20 md:py-28">
        <div className="wrap">
          <SectionHeader
            dark
            eyebrow="05 // tracking gap"
            title="Is your pixel lying?"
            sub="Move the sliders to estimate what a tracking gap is hiding from your ad platforms."
          />
          <GapCalculator />
        </div>
      </section>

      {/* Difference + testimonials */}
      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="06 // the difference" title="What Growth Partners get." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differences.map((d, i) => (
              <Reveal key={d.title} delay={i * 60}>
                <div className="border-t-2 border-violet pt-6">
                  <span className="text-violet">
                    <Icon name={d.icon} />
                  </span>
                  <h3 className="mt-5 text-[20px] font-black text-ink">{d.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.55] text-body">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80} className="h-full">
                <figure className="flex h-full flex-col rounded-card border border-line bg-white p-7">
                  <span className="statement text-[64px] leading-none text-violet/20" aria-hidden="true">
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 text-[19px] font-semibold leading-[1.45] text-ink">{t.quote}</blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-8">
                    <span className="flex h-11 w-11 items-center justify-center rounded-control bg-violet text-[14px] font-black text-white">
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(-2)
                        .join("")}
                    </span>
                    <span>
                      <span className="block text-[15px] font-bold text-ink">{t.name}</span>
                      <span className="block text-[14px] text-body">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-paper pb-20 md:pb-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="07 // faq" title="Straight answers." sub="Short and plain. If yours is not here, ask us on a call." />
          </div>
          <div className="lg:col-span-8">
            <FaqList />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

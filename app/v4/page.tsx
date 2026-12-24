import type { Metadata } from "next";
import Link from "next/link";
import { WPattern } from "@/components/brand";
import { ParticleW } from "@/components/particle-w";
import { Button } from "@/components/ui";
import {
  ContactLinks,
  CreativeVisual,
  EventsVisual,
  FeaturedCase,
  Heading,
  IndustryCard,
  Label,
  Media,
  MobileBar,
  OrganicVisual,
  SearchVisual,
  ShowReceipt,
  SmallCase,
  Statement,
  Underlined,
} from "@/components/v4";
import { Booking, Calculator, Dashboard } from "@/components/v4-client";
import {
  badges,
  BOOK,
  bookingUrl,
  cases,
  checks,
  dashboard,
  faqs,
  founder,
  founderQuote,
  gapFigure,
  growthPrice,
  industries,
  insights,
  isReal,
  keys,
  partners,
  people,
  trust,
  trustPage,
} from "@/lib/data-v4";

export const metadata: Metadata = {
  title: { absolute: "WizzleCraft · Growth you can prove." },
  description: "We fix your tracking first, then run paid media and SEO that can show what they returned.",
};

const section = "border-t border-line py-20 md:py-28";
const serviceCard = "flex min-w-0 flex-col gap-5 rounded-card border border-line bg-white p-6 transition-colors duration-150 ease-out hover:border-electric";

function ServiceText({ num, title, text }: { num: string; title: string; text: string }) {
  return (
    <div>
      <Label>[ {num} ]</Label>
      <h3 className="mt-3 text-[24px] font-extrabold tracking-[-0.02em]">{title}</h3>
      <p className="mt-1.5 text-[16px] leading-[1.5] text-body">{text}</p>
    </div>
  );
}

export default function LandingV4() {
  const [featured, ...moreCases] = cases;
  return (
    <>
      {/* Everything above the closing section, so the phone bar rests before it */}
      <div className="bg-white">
        {/* Hero: dark moment 1 of 2 */}
        <section className="relative overflow-hidden bg-night text-white">
          {/* V1's pixel W and violet glow. The W starts right of the headline and crops off the edge. */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_40%,rgba(123,77,255,0.25),transparent_70%)]" />
          <ParticleW className="pointer-events-none absolute -right-[5%] top-[calc(50%-40px)] hidden w-[56%] -translate-y-1/2 [mask-image:linear-gradient(to_right,transparent,black_22%)] lg:block" />
          <div className="wrap relative">
            <div className="py-12 md:py-20 lg:flex lg:min-h-[600px] lg:w-1/2 lg:flex-col lg:justify-center xl:min-h-[680px]">
              <p className="pixel lowercase text-mint">[ performance marketing // measurement first ]</p>
              <h1 className="statement mt-6 text-[clamp(56px,17.5vw,120px)] lg:text-[92px] xl:text-[128px]">
                Growth you
                <br />
                can prove.
              </h1>
              <p className="mt-6 max-w-lg text-[18px] leading-[1.55] text-lavender md:text-[21px]">
                We fix your tracking first, then run paid media and SEO that can show what they returned.
              </p>
              {/* On small screens the W has its own row, never behind the headline */}
              <ParticleW className="-ml-[8%] mt-8 w-[118%] max-w-none [mask-image:linear-gradient(to_right,transparent,black_22%)] lg:hidden" />
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={BOOK} variant="glow" className="max-md:hidden">
                  Book a call
                </Button>
                {featured && (
                  <Button href="#proof" variant="ghost-dark" className="w-full sm:w-auto">
                    See the proof
                  </Button>
                )}
              </div>
              <ContactLinks className="mt-6 text-lavender md:hidden" />
            </div>
            <dl className="grid grid-cols-2 border-t border-line-dark lg:grid-cols-4">
              {checks.map((c) => (
                <div
                  key={c.name}
                  className="border-line-dark py-5 pr-3 even:border-l even:pl-5 max-lg:nth-[n+3]:border-t lg:py-6 lg:pl-5 lg:not-first:border-l"
                >
                  <dt className="pixel lowercase text-lavender">{c.name}</dt>
                  <dd className="mt-2 text-[18px] font-bold">{c.status}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {partners.length > 0 && (
          <section aria-label="Growth Partners">
            <div className="wrap flex flex-col gap-5 py-10 lg:flex-row lg:items-center lg:gap-10">
              <Label className="shrink-0">growth partners</Label>
              <ul className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-5">
                {partners.map((p, i) => (
                  <li key={i} className="last:max-sm:col-span-2">
                    <Media src={p.logo} alt={p.name} className="h-16 rounded-control" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* The core claim, said once */}
        <section className={section}>
          <div className="wrap grid items-start gap-10 lg:grid-cols-12">
            <h2 className="text-balance text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] md:text-[60px] lg:col-span-7">
              Most ad accounts optimise on numbers that are wrong. <span className="block">We fix the numbers first.</span>
            </h2>
            {gapFigure && (
              <div className="border-l-4 border-electric pl-6 lg:col-span-5 lg:pl-8">
                <p className="font-display text-[96px] leading-none md:text-[120px]">{gapFigure.value}</p>
                <p className="mt-2 text-[18px] font-semibold">{gapFigure.label}</p>
                <Label className="mb-2 mt-2">
                  source: {gapFigure.receipt.source} · {gapFigure.receipt.period}
                </Label>
                <ShowReceipt figure={gapFigure} />
              </div>
            )}
          </div>
        </section>

        {/* Two ways in */}
        <section className={`${section} bg-paper`}>
          <div className="wrap grid gap-4 lg:grid-cols-2">
            <div id="growth" className="v4-anchor flex flex-col items-start rounded-card border-2 border-line bg-white p-6 md:p-10">
              <Label>for growing brands</Label>
              <Heading className="mt-4">Growth</Heading>
              <p className="mt-4 text-[18px] leading-[1.55] text-body">Fixed monthly fees. Tracking reset, paid social, search and SEO run by one senior pod.</p>
              {growthPrice && <p className="mt-5 text-[17px] font-semibold">From {growthPrice} a month</p>}
              <div className="mt-auto pt-8">
                <Button href="/v4/pricing" variant="secondary">
                  See Growth plans
                </Button>
              </div>
            </div>
            <div id="enterprise" className="v4-anchor flex flex-col items-start rounded-card border-2 border-violet bg-white p-6 md:p-10">
              <Label>for global teams</Label>
              <Heading className="mt-4">Enterprise</Heading>
              <p className="mt-4 text-[18px] leading-[1.55] text-body">
                Measurement programmes across markets: incrementality, mix modelling, server-side tracking and reporting your board trusts.
              </p>
              <p className="mt-5 text-[17px] font-semibold">Scoped engagements · RFPs welcome</p>
              <div className="mt-auto pt-8">
                <Button href="/contact">Talk to us</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services: measurement leads */}
        <section id="services" className={section}>
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <Statement>
                Measure first.
                <br />
                Then grow.
              </Statement>
              <Underlined href="/services">All services</Underlined>
            </div>
            <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
              <Link href="/services/tracking" className={`${serviceCard} md:p-10 lg:col-span-2 lg:row-span-2`}>
                <div>
                  <Label>[ 01 ] where every partnership starts</Label>
                  <h3 className="mt-4 text-[32px] font-extrabold leading-tight tracking-[-0.03em] md:text-[40px]">Tracking and measurement</h3>
                  <p className="mt-3 max-w-xl text-[18px] leading-[1.55] text-body">
                    Audit, fix and verify tracking before spend moves. For enterprise: incrementality tests, mix modelling, clean rooms and GA4 with BigQuery.
                  </p>
                </div>
                <EventsVisual />
              </Link>
              <Link href="/services/paid-social" className={serviceCard}>
                <ServiceText num="02" title="Paid social" text="Meta and TikTok, creative tests that earn budget." />
                <CreativeVisual />
              </Link>
              <Link href="/services/search-ads" className={serviceCard}>
                <ServiceText num="03" title="Search ads" text="Google and Microsoft on clean conversion data." />
                <SearchVisual />
              </Link>
              <Link href="/services/seo" className={`${serviceCard} lg:col-span-3 lg:grid lg:grid-cols-2 lg:items-center`}>
                <ServiceText num="04" title="SEO, content and AI search" text="Visibility in Google and in AI answers, reported by revenue." />
                <OrganicVisual />
              </Link>
            </div>
          </div>
        </section>

        {/* Process: the keycap is the brand device */}
        <section className={`${section} bg-paper`}>
          <div className="wrap">
            <Statement>Four keys. One order.</Statement>
            <p className="mt-4 text-[18px] text-body md:text-[20px]">We never skip a step. Slower for two weeks, faster for the rest of the year.</p>
            <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
              {keys.map((k, i) => {
                const last = i === keys.length - 1;
                return (
                  <li key={k.name}>
                    <h3
                      className={`statement flex h-28 items-center justify-center rounded-2xl border-2 border-b-[12px] text-[34px] md:h-40 md:text-[52px] ${
                        last ? "border-ink bg-violet text-mint" : "border-lavender bg-white text-ink"
                      }`}
                    >
                      {k.name}
                    </h3>
                    <p className="mt-4 text-[16px] leading-[1.5] text-body">{k.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {dashboard && (
          <section className={section}>
            <div className="wrap max-w-[1240px]">
              <div className="mb-10 text-center">
                <Label>your dashboard</Label>
                <Heading className="mt-3">One live view everyone agrees on.</Heading>
              </div>
              <Dashboard {...dashboard} />
            </div>
          </section>
        )}

        {featured && (
          <section id="proof" className={`${section} bg-paper`}>
            <div className="wrap">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <Statement>
                  One result,
                  <br />
                  with its source.
                </Statement>
                <Underlined href="/v4/proof">All case studies</Underlined>
              </div>
              <FeaturedCase c={featured} />
              <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
                {moreCases.slice(0, 2).map((c) => (
                  <SmallCase key={c.slug} c={c} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="industries" className={section}>
          <div className="wrap">
            <Heading className="mb-10">Playbooks by industry.</Heading>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((x, i) => (
                <li key={x.slug}>
                  <IndustryCard industry={x} index={i} />
                </li>
              ))}
              <li>
                <Link href="/v4/industries" className="press block h-full rounded-card bg-violet p-6 text-white">
                  <Label dark>all</Label>
                  <span className="mt-3 block text-[22px] font-extrabold tracking-[-0.02em]">All playbooks</span>
                  <span className="mt-1.5 block text-[16px] text-lavender">See every industry we work in</span>
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* Named people in place of testimonials */}
        {people.length > 0 && (
          <section id="about" className={`${section} bg-paper`}>
            <div className="wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Label>who runs your account</Label>
                <Heading className="mt-4">Senior people, named.</Heading>
                <p className="mt-5 text-[18px] leading-[1.55] text-body">The person who plans your account runs it, with a dedicated pod behind them.</p>
                {founderQuote && (
                  <figure className="mt-8 border-l-4 border-electric pl-6">
                    <blockquote className="text-[21px] font-bold leading-[1.4]">&ldquo;{founderQuote}&rdquo;</blockquote>
                    <figcaption className="pixel mt-3 lowercase text-eyebrow">
                      {founder.name} · {founder.role}
                    </figcaption>
                  </figure>
                )}
              </div>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
                {people.map((p, i) => (
                  <li key={i}>
                    <Media src={p.photo} alt={p.name} className="aspect-[3/4] rounded-card" />
                    <p className="mt-3 text-[17px] font-bold">{p.name}</p>
                    <p className="text-[15px] text-body">{p.role}</p>
                    {isReal(p.linkedin) ? (
                      <a href={p.linkedin} className="inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4">
                        LinkedIn<span className="sr-only">: {p.name}</span>
                      </a>
                    ) : (
                      <p className="text-[15px] text-body">{p.linkedin}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="calculator" className={section}>
          <div className="wrap">
            <Calculator />
          </div>
        </section>

        {insights.length > 0 && (
          <section id="insights" className={`${section} bg-paper`}>
            <div className="wrap">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <Heading>Insights and research.</Heading>
                <Underlined href="/insights">All insights</Underlined>
              </div>
              <ul className="grid gap-4 md:grid-cols-3">
                {insights.map((x) => (
                  <li key={x.title} className="overflow-hidden rounded-card border border-line bg-white">
                    <Media src={x.image} alt="" className="h-44 border-x-0 border-t-0" />
                    <div className="p-6">
                      <Label>{x.type}</Label>
                      <h3 className="mt-2 text-[21px] font-extrabold leading-snug tracking-[-0.02em]">
                        {isReal(x.href) ? (
                          <Link href={x.href} className="hover:text-electric">
                            {x.title}
                          </Link>
                        ) : (
                          x.title
                        )}
                      </h3>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Trust row for procurement */}
        <section aria-label="Trust and compliance" className={section}>
          <div className="wrap">
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {trust.map((t) => (
                <li key={t.title} className="border-t-4 border-violet pt-5">
                  <h3 className="text-[19px] font-extrabold">{t.title}</h3>
                  <p className="mt-1.5 text-[16px] leading-[1.5] text-body">{t.text}</p>
                </li>
              ))}
              {badges.length > 0 && (
                <li className="border-t-4 border-violet pt-5">
                  <h3 className="text-[19px] font-extrabold">Partner status</h3>
                  <div className="mt-3 flex gap-2">
                    {badges.map((b) => (
                      <Media key={b.name} src={b.logo} alt={b.name} className="h-14 w-28 rounded-control" />
                    ))}
                  </div>
                </li>
              )}
            </ul>
            {trustPage.map((t) => (
              <div key={t.label} className="mt-8">
                {isReal(t.href) ? <Underlined href={t.href}>{t.label}</Underlined> : <p className="font-bold text-body">[Link to the full {t.label} page]</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className={`${section} bg-paper`}>
          <div className="wrap grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Label>faq</Label>
              <Heading className="mt-3">Straight answers.</Heading>
              <p className="mt-4 text-[18px] text-body">
                Not here?{" "}
                <Link href={BOOK} className="font-semibold text-ink underline underline-offset-4 hover:text-electric">
                  Ask a senior lead on a call.
                </Link>
              </p>
            </div>
            <div className="lg:col-span-7">
              {faqs.map((f) => (
                <details key={f.q} className="border-b border-lavender">
                  <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-[18px] font-bold">
                    {f.q}
                    <span className="faq-plus text-[26px] leading-none text-electric transition-transform duration-150" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-[17px] leading-[1.6] text-body">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <MobileBar />
      </div>

      {/* Close: dark moment 2 of 2 */}
      <section id="book" className="relative overflow-hidden bg-night py-20 text-white md:py-28">
        <WPattern variant="night" className="opacity-60 [mask-image:linear-gradient(to_right,transparent_35%,black)]" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="statement text-[clamp(64px,19vw,120px)] lg:text-[84px] xl:text-[116px]">
              Let&rsquo;s prove
              <br />
              it.
            </h2>
            <p className="mt-6 max-w-lg text-[18px] leading-[1.55] text-lavender md:text-[21px]">
              30 minutes. We look at your tracking live and tell you what we see, even if you never hire us.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={isReal(bookingUrl) ? bookingUrl : "/contact"} variant="glow">
                Book a call
              </Button>
              <Button href="/contact" variant="ghost-dark">
                Enterprise enquiry
              </Button>
            </div>
          </div>
          <Booking url={bookingUrl} />
        </div>
      </section>
    </>
  );
}

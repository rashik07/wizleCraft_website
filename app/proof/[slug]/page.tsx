import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/data";
import { Chip, Eyebrow, PixelW } from "@/components/brand";
import { Icon } from "@/components/icons";
import { CaseCard, CtaBand } from "@/components/sections";
import { SectionHeader, Source } from "@/components/ui";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proof/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return { title: c ? `${c.partner} case study` : "Case study" };
}

export default async function CasePage({ params }: PageProps<"/proof/[slug]">) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const more = caseStudies.filter((x) => x.slug !== c.slug).slice(0, 2);

  return (
    <>
      <section className="relative overflow-hidden bg-night">
        <PixelW className="pointer-events-none absolute -right-[30%] top-1/2 w-[90%] -translate-y-1/2 opacity-40 md:-right-[10%] md:w-[55%]" />
        <div className="wrap relative py-16 md:py-24">
          <Link href="/proof" className="pixel inline-flex h-12 items-center gap-2 lowercase text-lavender hover:text-white">
            &lt;&lt; all case studies
          </Link>
          <div className="mt-6">
            <Eyebrow dark>{c.sector}</Eyebrow>
          </div>
          <h1 className="mt-5 max-w-4xl text-[40px] font-black leading-[1.05] tracking-[-0.03em] text-white md:text-[64px]">
            {c.headline}
          </h1>
          <p className="mt-6 text-[18px] font-bold text-lavender">{c.partner}</p>
          <div className="mt-12 flex flex-wrap items-end gap-6">
            <p className="statement text-[96px] text-mint md:text-[160px]">{c.metric}</p>
            <div className="pb-4">
              <p className="text-[20px] font-bold text-white">{c.metricLabel}</p>
              <div className="mt-2">
                <Source source={c.source} period={c.period} dark />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>01 // the problem</Eyebrow>
            <p className="mt-4 text-[22px] font-semibold leading-[1.45] text-ink">{c.challenge}</p>

            <div className="mt-14">
              <Eyebrow>02 // what we did</Eyebrow>
              <ol className="mt-6 space-y-4">
                {c.approach.map((a, i) => (
                  <li key={a} className="flex gap-4 rounded-card border border-line bg-white p-5">
                    <span className="pixel pt-1 text-eyebrow">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[17px] leading-[1.5] text-ink">{a}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-card border border-line bg-white p-7">
                <Eyebrow>03 // results</Eyebrow>
                <dl className="mt-6 divide-y divide-line">
                  {c.results.map((r) => (
                    <div key={r.label} className="flex items-baseline justify-between gap-4 py-4">
                      <dt className="text-[16px] text-body">{r.label}</dt>
                      <dd className="text-[32px] font-black tracking-[-0.02em] text-violet">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4">
                  <Source source={c.source} period={c.period} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {c.services.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {c.quote && (
        <section className="border-y border-line bg-white py-20">
          <figure className="wrap max-w-4xl text-center">
            <span className="text-violet">
              <Icon name="chat" className="mx-auto h-8 w-8" />
            </span>
            <blockquote className="mt-6 text-[28px] font-black leading-[1.3] tracking-[-0.02em] text-ink md:text-[36px]">
              &ldquo;{c.quote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[16px] text-body">
              <span className="font-bold text-ink">{c.quote.name}</span> · {c.quote.role}
            </figcaption>
          </figure>
        </section>
      )}

      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="more proof" title="Other results." />
          <div className="grid gap-6 md:grid-cols-2">
            {more.map((m) => (
              <CaseCard key={m.slug} c={m} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

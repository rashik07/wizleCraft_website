import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FrameSection, InnerPage, Label, Media, PageTitle, ShowReceipt } from "@/components/v4";
import { allCases, cases, isReal } from "@/lib/data-v4";

export function generateStaticParams() {
  return allCases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v4/proof/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: cases.find((c) => c.slug === slug)?.title ?? "Case study" };
}

export default async function CasePage({ params }: PageProps<"/v4/proof/[slug]">) {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <InnerPage>
      <PageTitle crumb={{ href: "/v4/proof", label: "Proof", here: c.partner }}>{c.title}</PageTitle>
      <Label className="mt-5">
        {c.industry} · {c.markets} · {c.service} · {c.period}
      </Label>

      <ul className="my-10 grid items-start gap-4 lg:grid-cols-3">
        {c.figures.map((f) => (
          <li key={f.label} className="rounded-card border border-line p-6">
            <p className="font-display text-[64px] leading-none">{f.value}</p>
            <p className="mb-2 mt-2 text-[17px] font-bold">{f.label}</p>
            <ShowReceipt figure={f} />
          </li>
        ))}
      </ul>

      <FrameSection num="01" title="What was broken">
        <p>{c.broken.text}</p>
        <Media src={c.broken.chart} alt="Platform orders against store orders, before" className="mt-6 h-56 rounded-control md:h-64" />
      </FrameSection>
      <FrameSection num="02" title="What we changed">
        <p>{c.changed.text}</p>
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-ink">
          {c.changed.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </FrameSection>
      <FrameSection num="03" title="What happened">
        <p>{c.happened.text}</p>
        <Media src={c.happened.chart} alt="Result over time, with the change dates marked" className="mt-6 h-64 rounded-control md:h-80" />
      </FrameSection>
      <FrameSection num="04" title="What did not work">
        <p>{c.miss}</p>
      </FrameSection>
      {c.quote && (
        <FrameSection num="05" title="In their words">
          <blockquote className="text-[22px] font-bold leading-[1.4] text-ink">&ldquo;{c.quote.text}&rdquo;</blockquote>
          <p className="mt-4 text-[16px]">
            {isReal(c.quote.profile) ? (
              <a href={c.quote.profile} className="font-semibold text-ink underline underline-offset-4">
                {c.quote.name}
              </a>
            ) : (
              c.quote.name
            )}
            , {c.quote.role}, {c.quote.company}
          </p>
        </FrameSection>
      )}
    </InnerPage>
  );
}

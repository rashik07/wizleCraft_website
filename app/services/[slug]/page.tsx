import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, services } from "@/lib/data";
import { Chip } from "@/components/brand";
import { Icon } from "@/components/icons";
import { CaseCard, CtaBand, PageHero, ServiceCard } from "@/components/sections";
import { Button, SectionHeader } from "@/components/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title ?? "Service" };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = caseStudies.filter((c) => c.services.includes(s.title)).slice(0, 2);
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={`${s.num} // ${s.title.toLowerCase()}`} title={s.title} sub={s.intro}>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/contact">Book a call</Button>
          <Button href="/proof" variant="secondary">
            See our work
          </Button>
        </div>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="what is included" title="Checked, fixed and verified." />
            <ul className="divide-y divide-line rounded-card border border-line bg-white">
              {s.includes.map((x, i) => (
                <li key={x} className="flex items-center gap-4 px-6 py-5 text-[17px] font-semibold text-ink">
                  <span className="pixel w-8 text-eyebrow">{String(i + 1).padStart(2, "0")}</span>
                  {x}
                  <span className="ml-auto text-mint-text">
                    <Icon name="verified" className="h-5 w-5" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-card bg-violet p-8 text-white">
              <p className="pixel lowercase text-lavender">[ at a glance ]</p>
              <dl className="mt-6 grid grid-cols-2 gap-6">
                {s.outcomes.map((o) => (
                  <div key={o.label}>
                    <dt className="text-[14px] text-lavender">{o.label}</dt>
                    <dd className="mt-1 text-[28px] font-black">{o.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 border-t border-white/15 pt-6 text-[14px] text-lavender">Best for</p>
              <p className="mt-1 text-[18px] font-bold">{s.forWho}</p>
              <div className="mt-8">
                <Chip tone="mint">measurement first</Chip>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-white py-20 md:py-28">
          <div className="wrap">
            <SectionHeader eyebrow="proof" title="Where we have done this." />
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((c) => (
                <CaseCard key={c.slug} c={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="other services" title="Works best together." />
          <div className="grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <ServiceCard key={o.slug} s={o} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

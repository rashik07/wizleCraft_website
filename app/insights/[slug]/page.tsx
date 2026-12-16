import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/data";
import { Chip } from "@/components/brand";
import { ArticleCard, CtaBand } from "@/components/sections";
import { SectionHeader } from "@/components/ui";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: articles.find((a) => a.slug === slug)?.title ?? "Insight" };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <article className="py-16 md:py-24">
        <div className="wrap max-w-3xl">
          <Link href="/insights" className="pixel inline-flex h-12 items-center lowercase text-eyebrow hover:text-violet">
            &lt;&lt; all insights
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Chip>{a.category}</Chip>
            <span className="pixel lowercase text-eyebrow">
              {a.date} · {a.read} read
            </span>
          </div>
          <h1 className="mt-6 text-[40px] font-black leading-[1.08] tracking-[-0.03em] text-ink md:text-[56px]">{a.title}</h1>
          <p className="mt-6 text-[21px] leading-[1.5] text-body">{a.excerpt}</p>
          <div className="mt-12 space-y-6 border-t border-line pt-12 text-[18px] leading-[1.7] text-ink">
            {a.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-14 rounded-card border border-line bg-white p-7">
            <p className="pixel lowercase text-eyebrow">[ want yours checked? ]</p>
            <p className="mt-3 text-[20px] font-black text-ink">We will look at your tracking live on a 30 minute call.</p>
            <Link href="/contact" className="press mt-6 inline-flex h-14 items-center rounded-control bg-violet px-7 font-bold text-white">
              Book a call
            </Link>
          </div>
        </div>
      </article>
      <section className="border-t border-line bg-white py-20">
        <div className="wrap">
          <SectionHeader eyebrow="keep reading" title="More insights." />
          <div className="grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <ArticleCard key={m.slug} a={m} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

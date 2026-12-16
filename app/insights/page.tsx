import type { Metadata } from "next";
import { articles } from "@/lib/data";
import { Reveal } from "@/components/interactive";
import { ArticleCard, CtaBand, PageHero } from "@/components/sections";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="insights // articles and guides"
        title="Spend less on guessing."
        sub="Short, practical notes on tracking, testing and growth. No hype, just what we have measured."
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 60} className="h-full">
              <ArticleCard a={a} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

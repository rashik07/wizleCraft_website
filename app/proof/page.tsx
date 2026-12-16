import type { Metadata } from "next";
import { caseStudies } from "@/lib/data";
import { Reveal } from "@/components/interactive";
import { CaseCard, CtaBand, PageHero } from "@/components/sections";

export const metadata: Metadata = { title: "Proof" };

export default function ProofPage() {
  const [first, ...rest] = caseStudies;
  return (
    <>
      <PageHero
        eyebrow="proof // case studies"
        title="Results, with receipts."
        sub="Every result below shows its source and period. If we could not measure it, it is not here."
      />
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <CaseCard c={first} featured />
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((c, i) => (
              <Reveal key={c.slug} delay={i * 60} className="h-full">
                <CaseCard c={c} />
              </Reveal>
            ))}
          </div>
          <p className="pixel mt-10 lowercase text-eyebrow">[ demo data // replace with verified partner results before launch ]</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

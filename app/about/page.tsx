import type { Metadata } from "next";
import { team, values } from "@/lib/data";
import { Eyebrow, WMark } from "@/components/brand";
import { Reveal } from "@/components/interactive";
import { CtaBand, PageHero } from "@/components/sections";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="about // our story"
        title="Built to end the guessing."
        sub="Most marketing budgets are spent on hope. Dashboards disagree, platforms claim the same sale twice, and nobody can say which channel really pays."
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[22px] font-semibold leading-[1.5] text-ink md:text-[26px]">
              WizzleCraft exists to fix that. We start every partnership by repairing how results are measured, then grow
              only what the numbers can prove.
            </p>
            <p className="mt-6 text-[18px] leading-[1.6] text-body">
              The W on a glowing key is that idea made physical: one key that matters, lit among all the noise.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative mx-auto grid max-w-sm grid-cols-3 gap-3 rounded-card bg-night p-5" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) =>
                i === 4 ? (
                  <div key={i} className="flex aspect-square items-center justify-center rounded-control bg-raised shadow-[0_0_40px_rgba(43,251,211,0.35)]">
                    <WMark colourway="on-violet" className="w-3/4 animate-glow" title="" />
                  </div>
                ) : (
                  <div key={i} className="aspect-square rounded-control border-b-4 border-night/60 bg-raised" />
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-28">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {[
            { k: "purpose", v: "Make every marketing budget accountable." },
            { k: "vision", v: "The agency serious brands call when they want growth they can prove." },
            { k: "mission", v: "Fix measurement first, then build campaigns that earn their budget." },
          ].map((x) => (
            <div key={x.k} className="rounded-card bg-paper p-8">
              <Eyebrow>{x.k}</Eyebrow>
              <p className="mt-5 text-[22px] font-black leading-[1.3] text-ink">{x.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-night py-20 md:py-28">
        <div className="wrap">
          <SectionHeader dark eyebrow="values" title={<span className="statement text-[48px] md:text-[80px]">Four keys we press.</span>} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.num} delay={i * 60} className="h-full">
                <div className="h-full rounded-card border border-line-dark bg-raised p-7">
                  <span className="pixel text-mint">[ {v.num} ]</span>
                  <h3 className="statement mt-10 text-[44px] text-white">{v.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.55] text-lavender">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="team" title="The people who bring the spreadsheet." sub="And the good jokes. Demo profiles below." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((t) => (
              <div key={t.name} className="rounded-card border border-line bg-white p-6">
                <div className="flex aspect-[4/3] items-center justify-center rounded-control bg-violet">
                  <span className="statement text-[64px] text-mint">{t.initials}</span>
                </div>
                <p className="mt-5 text-[18px] font-black text-ink">{t.name}</p>
                <p className="text-[15px] text-body">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

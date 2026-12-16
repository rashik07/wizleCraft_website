import type { Metadata } from "next";
import { process, services } from "@/lib/data";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/interactive";
import { CtaBand, PageHero, ServiceCard } from "@/components/sections";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="services // four keys"
        title="Fix measurement. Then spend."
        sub="Meta and Google ads, SEO and content, tracking and attribution. One team, one dashboard, one order of play."
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60} className="h-full">
              <ServiceCard s={s} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-t border-line bg-white py-20 md:py-28">
        <div className="wrap">
          <SectionHeader eyebrow="order of play" title="Every partnership runs the same four steps." />
          <ol className="grid gap-6 md:grid-cols-4">
            {process.map((p) => (
              <li key={p.num} className="border-t-2 border-violet pt-6">
                <div className="flex items-center gap-3 text-violet">
                  <Icon name={p.icon} />
                  <span className="pixel text-eyebrow">[ {p.num} ]</span>
                </div>
                <h3 className="mt-5 text-[22px] font-black text-ink">{p.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-body">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

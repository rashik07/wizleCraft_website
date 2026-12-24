import type { Metadata } from "next";
import { FeaturedCase, InnerPage, PageTitle, SmallCase } from "@/components/v4";
import { cases } from "@/lib/data-v4";

export const metadata: Metadata = { title: "Proof" };

export default function ProofIndex() {
  const [featured, ...rest] = cases;
  return (
    <InnerPage>
      <PageTitle>Every result, with its source.</PageTitle>
      <div className="mt-10 grid items-start gap-4 lg:grid-cols-2">
        {featured ? (
          <div className="lg:col-span-2">
            <FeaturedCase c={featured} />
          </div>
        ) : (
          <p className="pb-10 text-[18px] text-body">Our first approved case studies are on their way.</p>
        )}
        {rest.map((c) => (
          <SmallCase key={c.slug} c={c} />
        ))}
      </div>
    </InnerPage>
  );
}

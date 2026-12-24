import type { Metadata } from "next";
import { IndustryCard, InnerPage, PageTitle } from "@/components/v4";
import { industries } from "@/lib/data-v4";

export const metadata: Metadata = { title: "Industry playbooks" };

export default function IndustriesIndex() {
  return (
    <InnerPage>
      <PageTitle>Playbooks by industry.</PageTitle>
      <ul className="my-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((x, i) => (
          <li key={x.slug}>
            <IndustryCard industry={x} index={i} />
          </li>
        ))}
      </ul>
    </InnerPage>
  );
}

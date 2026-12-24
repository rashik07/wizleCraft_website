import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FrameSection, InnerPage, PageTitle } from "@/components/v4";
import { canShow, industries } from "@/lib/data-v4";

export function generateStaticParams() {
  return industries.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v4/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${industries.find((x) => x.slug === slug)?.name ?? "Industry"} playbook` };
}

export default async function PlaybookPage({ params }: PageProps<"/v4/industries/[slug]">) {
  const { slug } = await params;
  const x = industries.find((i) => i.slug === slug);
  if (!x || !canShow(x.playbook)) notFound();

  return (
    <InnerPage>
      <PageTitle crumb={{ href: "/v4/industries", label: "Industries", here: x.name }}>{x.name} playbook</PageTitle>
      <p className="mb-10 mt-5 text-[20px] text-body">{x.line}</p>
      <FrameSection num="01" title="What usually breaks">
        <p>{x.playbook.breaks}</p>
      </FrameSection>
      <FrameSection num="02" title="What we change first">
        <p>{x.playbook.first}</p>
      </FrameSection>
      <FrameSection num="03" title="What we report">
        <p>{x.playbook.report}</p>
      </FrameSection>
      <FrameSection num="04" title="What did not work">
        <p>{x.playbook.miss}</p>
      </FrameSection>
    </InnerPage>
  );
}

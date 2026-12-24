import type { Metadata } from "next";
import { InnerPage, Label, PageTitle, Underlined } from "@/components/v4";
import { canShow, plans } from "@/lib/data-v4";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <InnerPage>
      <PageTitle>Fixed fees for growing brands.</PageTitle>
      <p className="mt-5 max-w-2xl text-[20px] leading-[1.5] text-body">Every plan starts with tracking, because the rest depends on it.</p>
      <ul className="mt-10 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <li key={p.name} className="rounded-card border border-line p-6 md:p-8">
            <Label>{p.terms}</Label>
            <h2 className="mt-3 text-[26px] font-extrabold tracking-[-0.02em]">{p.name}</h2>
            {canShow(p.price) && <p className="mt-2 text-[18px] font-bold">{p.price}</p>}
            <p className="mt-3 text-[16px] leading-[1.55] text-body">{p.text}</p>
            <ul className="mt-5 list-[square] space-y-2 pl-5 text-[16px] marker:text-electric">
              {p.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mb-10 mt-8 flex flex-wrap items-center gap-x-3 text-[17px] text-body">
        Working across several markets? That work is scoped, not priced from a table.
        <Underlined href="/v4#enterprise">For enterprise</Underlined>
      </p>
    </InnerPage>
  );
}

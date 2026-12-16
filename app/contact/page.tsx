import type { Metadata } from "next";
import { site } from "@/lib/data";
import { Eyebrow, WPattern } from "@/components/brand";
import { Icon } from "@/components/icons";
import { ContactForm } from "@/components/interactive";

export const metadata: Metadata = { title: "Book a call" };

const steps = [
  "We reply within one working day with two call times.",
  "On the call we open your ad accounts and analytics together.",
  "You leave with a list of what is broken, whether you hire us or not.",
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <WPattern variant="paper" className="[mask-image:linear-gradient(to_bottom,black,transparent_22%)]" />
      <div className="wrap relative grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>book a call // 30 minutes</Eyebrow>
          <h1 className="statement h1-scale wipe mt-5 text-violet">Want yours checked?</h1>
          <p className="mt-6 max-w-md text-[18px] leading-[1.55] text-body">
            Tell us what is not adding up. We will look at your tracking live and tell you what we see.
          </p>

          <ol className="mt-10 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="pixel flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-violet text-mint">
                  {i + 1}
                </span>
                <span className="pt-1.5 text-[16px] leading-[1.5] text-ink">{s}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-12 space-y-4 border-t border-line pt-8 text-[16px] text-ink">
            <li className="flex items-center gap-3">
              <span className="text-violet">
                <Icon name="mail" />
              </span>
              <a href={`mailto:${site.email}`} className="font-semibold hover:text-violet">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-violet">
                <Icon name="chat" />
              </span>
              {site.phone}
            </li>
            <li className="flex items-center gap-3">
              <span className="text-violet">
                <Icon name="pin" />
              </span>
              {site.address}
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

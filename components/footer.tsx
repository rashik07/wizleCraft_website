import Link from "next/link";
import { nav, services, site } from "@/lib/data";
import { Logo, WPattern } from "./brand";

/** Footer: night ink, the W, links. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-lavender">
      <WPattern variant="night" className="opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_70%)]" />
      <div className="wrap relative py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo dark />
            <p className="mt-6 max-w-sm text-[16px] leading-[1.6]">{site.boilerplate}</p>
            <p className="statement mt-8 text-[40px] text-white">Proof, not guesswork.</p>
          </div>

          <div className="md:col-span-2">
            <p className="pixel lowercase text-mint">[ services ]</p>
            <ul className="mt-4 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="pixel lowercase text-mint">[ company ]</p>
            <ul className="mt-4 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-white">
                  Book a call
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="pixel lowercase text-mint">[ contact ]</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>{site.phone}</li>
              <li>{site.address}</li>
            </ul>
            <ul className="mt-6 flex gap-3" aria-label="Social">
              {["LinkedIn", "Instagram", "YouTube"].map((s) => (
                <li key={s}>
                  <a
                    href="#"
                    className="pixel inline-flex h-12 items-center rounded-control border border-line-dark px-3 lowercase hover:border-lavender hover:text-white"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line-dark pt-6 md:flex-row md:items-center md:justify-between">
          <p className="pixel lowercase">© 2026 wizzlecraft // all rights reserved</p>
          <p className="pixel lowercase">
            <span className="text-mint">&gt;</span> status: ready to grow<span className="animate-blink">_</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

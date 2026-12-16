import Link from "next/link";
import { Eyebrow } from "./brand";
import { Icon } from "./icons";

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "glow" | "ghost-dark";
  className?: string;
};

/** Buttons: 56 px tall, 8 px radius. Violet primary on light, mint glow on dark. */
export function Button({ href, children, variant = "primary", className = "" }: BtnProps) {
  const styles = {
    primary: "bg-violet text-white",
    secondary: "border-2 border-violet text-violet bg-transparent hover:bg-violet/5",
    glow: "bg-mint text-ink shadow-[0_0_32px_rgba(43,251,211,0.35)]",
    "ghost-dark": "border-2 border-lavender/40 text-white bg-transparent hover:border-lavender",
  }[variant];
  return (
    <Link
      href={href}
      className={`press inline-flex h-14 items-center justify-center gap-2 rounded-control px-7 text-[16px] font-bold ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-bold ${dark ? "text-mint" : "text-electric"}`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
    </Link>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  sub,
  dark = false,
  align = "left",
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  dark?: boolean;
  align?: "left" | "center";
  action?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={`mb-12 flex flex-col gap-6 md:mb-16 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-3xl" : "max-w-3xl"}>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2
          className={`mt-4 text-[32px] font-black leading-[1.1] tracking-[-0.02em] md:text-[44px] ${dark ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
        {sub && <p className={`mt-4 text-[18px] leading-[1.55] ${dark ? "text-lavender" : "text-body"}`}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/** Small "source · period" line that must accompany every number. */
export function Source({ source, period, dark = false }: { source: string; period: string; dark?: boolean }) {
  return (
    <p className={`pixel lowercase ${dark ? "text-lavender" : "text-eyebrow"}`}>
      source: {source} · {period}
    </p>
  );
}

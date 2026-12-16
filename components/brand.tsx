import { useId } from "react";
import { pixelW, wPolygon } from "@/lib/w";

type Colourway = "default" | "dark" | "mono" | "on-mint" | "on-violet";

const FIELD: Record<Colourway, { field?: string; w: string }> = {
  default: { field: "#372969", w: "#2BFBD3" },
  dark: { field: "#160F33", w: "#2BFBD3" },
  mono: { field: "#372969", w: "#FFFFFF" },
  "on-mint": { w: "#160F33" },
  "on-violet": { w: "#2BFBD3" },
};

/** The W mark: mint W cut into a violet field (512 x 420). */
export function WMark({
  className,
  colourway = "default",
  title = "WizzleCraft",
}: {
  className?: string;
  colourway?: Colourway;
  title?: string;
}) {
  const c = FIELD[colourway];
  return (
    <svg viewBox="0 0 512 420" className={className} role="img" aria-label={title}>
      {c.field && <rect width="512" height="420" rx="56" fill={c.field} />}
      <polygon points={wPolygon(64, 102, 384)} fill={c.w} />
    </svg>
  );
}

/** Horizontal lockup: mark + WIZZLECRAFT wordmark in Anton, +2% tracking. */
export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <WMark className="h-8 w-auto" colourway={dark ? "dark" : "default"} title="" />
      <span
        className={`font-display text-[22px] leading-none tracking-[0.02em] ${dark ? "text-white" : "text-ink"}`}
      >
        WIZZLECRAFT
      </span>
      <span className="sr-only">WizzleCraft home</span>
    </span>
  );
}

/** Giant pixel W texture. Cells stay visible; crop it off the edge. */
export function PixelW({
  className,
  on = "#2BFBD3",
  off = "rgba(255,255,255,0.04)",
  glowCell = true,
}: {
  className?: string;
  on?: string;
  off?: string;
  glowCell?: boolean;
}) {
  const grid = pixelW(25, 20, 1);
  const cell = 20;
  const gap = 2;
  return (
    <svg viewBox={`0 0 ${25 * cell} ${20 * cell}`} className={className} aria-hidden="true">
      {grid.flatMap((row, r) =>
        row.map((v, c) => (
          <rect
            key={`${r}-${c}`}
            x={c * cell + gap / 2}
            y={r * cell + gap / 2}
            width={cell - gap}
            height={cell - gap}
            rx="2"
            fill={v ? on : off}
            opacity={v && glowCell ? 0.55 + ((r * 7 + c * 3) % 5) * 0.1 : 1}
          />
        )),
      )}
    </svg>
  );
}

const PATTERN = {
  paper: { stroke: "#DCD4F3", bg: "transparent" },
  night: { stroke: "#2A2158", bg: "transparent" },
  violet: { stroke: "rgba(255,255,255,0.16)", bg: "transparent" },
};

/** Outline W pattern. Never behind body copy; one pattern per design. */
export function WPattern({
  variant = "paper",
  className = "",
  size = 150,
}: {
  variant?: keyof typeof PATTERN;
  className?: string;
  size?: number;
}) {
  const id = useId().replace(/:/g, "");
  const p = PATTERN[variant];
  const h = size * 0.8;
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width={size} height={h * 2} patternUnits="userSpaceOnUse">
          <polygon points={wPolygon(size * 0.15, h * 0.2, size * 0.7)} fill="none" stroke={p.stroke} strokeWidth="1.5" />
          <polygon
            points={wPolygon(size * 0.15 - size / 2, h * 1.2, size * 0.7)}
            fill="none"
            stroke={p.stroke}
            strokeWidth="1.5"
          />
          <polygon
            points={wPolygon(size * 0.15 + size / 2, h * 1.2, size * 0.7)}
            fill="none"
            stroke={p.stroke}
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Pixel eyebrow label, e.g. [ 01 // audit ] */
export function Eyebrow({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`pixel lowercase ${dark ? "text-mint" : "text-eyebrow"} ${className}`}>
      [ {children} ]
    </p>
  );
}

/** Status chip in pixel type. Always pairs colour with a word. */
export function Chip({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" | "mint" }) {
  const styles = {
    light: "border-line bg-white text-eyebrow",
    dark: "border-line-dark bg-raised text-lavender",
    mint: "border-mint bg-mint text-ink",
  }[tone];
  return <span className={`pixel inline-flex items-center rounded-control border px-2.5 py-1 lowercase ${styles}`}>{children}</span>;
}

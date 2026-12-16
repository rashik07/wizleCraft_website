import type { PixelIconName, V2Case, V2Service } from "@/lib/data-v2";
import { hexTools } from "@/lib/data-v2";
import { WMark } from "./brand";
import { Icon, type IconName } from "./icons";

/* ---------- section badge + centred header (ofnav pattern) ---------- */

export function Badge({ icon, children, dark = false }: { icon: IconName; children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-control border px-3 py-1.5 text-[14px] font-semibold shadow-sm ${
        dark ? "border-line-dark bg-raised text-white" : "border-line bg-white text-ink"
      }`}
    >
      <span className={dark ? "text-mint" : "text-violet"}>
        <Icon name={icon} className="h-4 w-4" />
      </span>
      {children}
    </span>
  );
}

export function CenterHeader({
  icon,
  badge,
  title,
  sub,
  dark = false,
}: {
  icon: IconName;
  badge: string;
  title: React.ReactNode;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
      <Badge icon={icon} dark={dark}>
        {badge}
      </Badge>
      <h2 className={`mt-5 text-[34px] font-black leading-[1.1] tracking-[-0.03em] md:text-[52px] ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-[18px] leading-[1.55] ${dark ? "text-lavender" : "text-body"}`}>{sub}</p>}
    </div>
  );
}

/* ---------- pixel icons: the brand's pixel system as illustration ---------- */

const PIXEL_ICONS: Record<PixelIconName, string[]> = {
  target: ["..#####..", ".#.....#.", "#..###..#", "#.#...#.#", "#.#.#.#.#", "#.#...#.#", "#..###..#", ".#.....#.", "..#####.."],
  search: [".####....", "#....#...", "#.##.#...", "#.#..#...", "#....#...", ".####....", ".....##..", "......##.", ".......##"],
  gear: ["...###...", ".#.###.#.", "..#####..", "###...###", "###...###", "###...###", "..#####..", ".#.###.#.", "...###..."],
  branch: [".##...##.", ".##...##.", ".##...##.", ".##..##..", ".##.##...", ".####....", ".##......", ".##......", ".##......"],
  bolt: [".....###.", "....###..", "...###...", "..######.", ".....##..", "....##...", "...##....", "..##.....", ".##......"],
  check: [".........", "........#", ".......##", "......##.", "#....##..", "##..##...", ".####....", "..##.....", "........."],
  bars: [".......##", ".......##", "....##.##", "....##.##", ".##.##.##", ".##.##.##", ".##.##.##", ".##.##.##", "#########"],
  arrow: ["...######", "......###", ".....####", "....###.#", "...###..#", "..###....", ".###.....", "###......", "##......."],
};

export function PixelIcon({ name, className = "h-28 w-28" }: { name: PixelIconName; className?: string }) {
  const rows = PIXEL_ICONS[name];
  return (
    <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
      {rows.flatMap((row, r) =>
        row.split("").map((ch, c) => (
          <rect
            key={`${r}-${c}`}
            x={c * 10 + 1}
            y={r * 10 + 1}
            width="8"
            height="8"
            rx="1.5"
            fill={ch === "#" ? "#2BFBD3" : "rgba(255,255,255,0.035)"}
            opacity={ch === "#" ? 0.7 + ((r + c) % 3) * 0.15 : 1}
          />
        )),
      )}
    </svg>
  );
}

/* ---------- honeycomb of tools, the W is the one lit key ---------- */

const HEX_POS: [number, number][] = [
  [110, 0], [220, 0],
  [55, 95], [165, 95], [275, 95],
  [0, 190], [110, 190], [220, 190], [330, 190],
  [55, 285], [165, 285], [275, 285],
  [165, 380],
];
const LIT = 3; // index of the glowing W

export function HexCloud({ className = "" }: { className?: string }) {
  let t = 0;
  return (
    <div className={`relative h-[490px] w-[434px] ${className}`} aria-hidden="true">
      {HEX_POS.map(([x, y], i) => {
        const lit = i === LIT;
        const label = lit ? "" : hexTools[t++ % hexTools.length];
        return (
          <div
            key={i}
            className={`group absolute transition-transform duration-150 ease-out hover:-translate-y-1 ${
              lit ? "drop-shadow-[0_0_28px_rgba(43,251,211,0.55)]" : "drop-shadow-[0_10px_18px_rgba(55,41,105,0.12)]"
            }`}
            style={{ left: x, top: y }}
          >
            <div
              className={`flex h-[116px] w-[104px] items-center justify-center ${lit ? "bg-night" : "bg-white"}`}
              style={{ clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)" }}
            >
              {lit ? (
                <WMark colourway="on-violet" className="w-16 animate-glow" title="" />
              ) : (
                <span className="pixel px-2 text-center text-[11px] lowercase leading-tight text-eyebrow group-hover:text-violet">
                  {label}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- mock app dashboard (brand "app screens") ---------- */

export function MiniChart({ data, className = "" }: { data: number[]; className?: string }) {
  const w = 300;
  const h = 110;
  const max = Math.max(...data) * 1.1;
  const min = Math.min(...data) * 0.8;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - ((v - min) / (max - min)) * h] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} preserveAspectRatio="none" aria-hidden="true">
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="#E3DEF3" strokeDasharray="3 4" />
      ))}
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="url(#mc-fill)" />
      <path d={line} fill="none" stroke="#7B4DFF" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      <defs>
        <linearGradient id="mc-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7B4DFF" stopOpacity="0.22" />
          <stop offset="1" stopColor="#7B4DFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx={pts[pts.length - 1][0] - 4} cy={pts[pts.length - 1][1]} r="5" fill="#2BFBD3" stroke="#160F33" strokeWidth="2" />
    </svg>
  );
}

export function MockDashboard({ c, compact = false }: { c: V2Case; compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-white shadow-[0_24px_60px_rgba(55,41,105,0.12)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <WMark className="h-5 w-auto" title="" />
          <span className="pixel lowercase text-eyebrow">[ {c.slug.replace("-", " ")} ] this week.</span>
        </div>
        <span className="pixel rounded-control bg-mint px-2 py-0.5 lowercase text-ink">verified</span>
      </div>
      <div className="grid grid-cols-[76px_1fr]">
        <div className="space-y-3 border-r border-line bg-paper p-3">
          {["home", "reports", "chat"].map((n, i) => (
            <div key={n} className={`pixel rounded-control px-1 py-1 text-center text-[8px] lowercase ${i === 1 ? "bg-violet text-white" : "text-eyebrow"}`}>
              {n}
            </div>
          ))}
        </div>
        <div className="p-4">
          <div className={`grid grid-cols-2 gap-2 ${compact ? "" : "sm:grid-cols-4"}`}>
            {c.kpis.map((k) => (
              <div key={k.label} className="rounded-control border border-line p-2.5">
                <p className="pixel text-[9px] lowercase text-eyebrow">{k.label}</p>
                <p className="mt-1 text-[20px] font-black leading-none text-ink">{k.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-control border border-line p-3">
            <p className="pixel text-[9px] lowercase text-eyebrow">{c.chartLabel}</p>
            <MiniChart data={c.chart} className="mt-2 h-28 w-full" />
          </div>
          <p className="pixel mt-2 text-[9px] lowercase text-eyebrow">source: {c.source}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- service card visuals (CSS mocks in place of screenshots) ---------- */

function Row({ w, tone = "line" }: { w: string; tone?: "line" | "violet" | "mint" }) {
  const bg = { line: "bg-line", violet: "bg-violet/70", mint: "bg-mint" }[tone];
  return <div className={`h-2 rounded-full ${bg}`} style={{ width: w }} />;
}

export function ServiceVisual({ kind }: { kind: V2Service["visual"] }) {
  const frame = "absolute inset-x-6 -bottom-4 top-0 rounded-t-card border border-line bg-white p-4 shadow-[0_16px_40px_rgba(55,41,105,0.10)] transition-transform duration-150 ease-out group-hover:-translate-y-2";
  switch (kind) {
    case "tracking":
      return (
        <div className={frame}>
          {["purchase", "add_to_cart", "lead", "begin_checkout"].map((e, i) => (
            <div key={e} className="flex items-center justify-between border-b border-line py-2 last:border-0">
              <span className="pixel text-[10px] lowercase text-ink">{e}</span>
              <span className={`pixel rounded px-1.5 text-[9px] lowercase ${i === 2 ? "bg-paper text-eyebrow" : "bg-mint text-ink"}`}>
                {i === 2 ? "fixing" : "verified"}
              </span>
            </div>
          ))}
        </div>
      );
    case "social":
      return (
        <div className={`${frame} grid grid-cols-3 gap-2`}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-control border border-line p-2">
              <div className={`aspect-[4/5] rounded ${i === 1 ? "bg-violet" : "bg-paper"} flex items-end p-1.5`}>
                {i === 1 && <span className="pixel text-[8px] lowercase text-mint">winner</span>}
              </div>
              <div className="mt-2 space-y-1">
                <Row w="80%" />
                <Row w={i === 1 ? "95%" : "50%"} tone={i === 1 ? "mint" : "line"} />
              </div>
            </div>
          ))}
        </div>
      );
    case "search":
      return (
        <div className={frame}>
          <div className="flex items-center gap-2 rounded-full border border-line px-3 py-2">
            <Icon name="search" className="h-3.5 w-3.5 text-eyebrow" />
            <span className="text-[11px] text-body">dentist near me open saturday</span>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="mt-3 space-y-1.5">
              <span className="pixel text-[9px] lowercase text-eyebrow">{i === 0 ? "sponsored" : "result"}</span>
              <Row w={i === 0 ? "70%" : "60%"} tone="violet" />
              <Row w="90%" />
              <Row w="75%" />
            </div>
          ))}
        </div>
      );
    case "seo":
      return (
        <div className={frame}>
          <p className="pixel text-[9px] lowercase text-eyebrow">organic sessions // 12 mo</p>
          <div className="mt-3 flex h-24 items-end gap-1.5">
            {[20, 24, 22, 30, 34, 33, 41, 46, 52, 58, 64, 72].map((v, i) => (
              <div key={i} className={`flex-1 rounded-t ${i === 11 ? "bg-mint" : "bg-violet/70"}`} style={{ height: `${v}%` }} />
            ))}
          </div>
        </div>
      );
    case "content":
      return (
        <div className={`${frame} flex gap-2`}>
          {["01 / 05", "02 / 05", "03 / 05"].map((n, i) => (
            <div key={n} className={`flex aspect-[4/5] flex-1 flex-col justify-between rounded-control p-2 ${i === 0 ? "bg-violet" : "border border-line bg-paper"}`}>
              <span className={`pixel text-[8px] ${i === 0 ? "text-lavender" : "text-eyebrow"}`}>{n}</span>
              <span className={`statement text-[13px] ${i === 0 ? "text-white" : "text-ink"}`}>{["Three checks.", "Pixel fires once.", "Values match."][i]}</span>
            </div>
          ))}
        </div>
      );
    case "report":
      return (
        <div className={frame}>
          <div className="grid grid-cols-2 gap-2">
            {[["roas", "2.4x"], ["spend", "£18k"]].map(([k, v]) => (
              <div key={k} className="rounded-control border border-line p-2">
                <p className="pixel text-[9px] lowercase text-eyebrow">{k}</p>
                <p className="text-[18px] font-black text-ink">{v}</p>
              </div>
            ))}
          </div>
          <MiniChart data={[10, 12, 11, 15, 17, 16, 20, 23]} className="mt-3 h-16 w-full" />
        </div>
      );
  }
}

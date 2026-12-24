"use client";

import { useEffect, useRef } from "react";
import { pixelW } from "@/lib/w";

const COLS = 25;
const ROWS = 20;
const CELL = 20;
const CELLS = pixelW(COLS, ROWS, 1).flatMap((row, r) => row.map((on, c) => ({ on, r, c, x: c * CELL + 1, y: r * CELL + 1 })));
const ON = CELLS.filter((p) => p.on);

const REACH = 70; // size of the area that grows, in SVG units (the W is 500 wide)
const GROW = 0.3; // how much bigger the pixel under the cursor gets
const SPEED = 12; // how quickly pixels grow and shrink back

/**
 * The pixel W. Pixels near the mouse grow slightly; the rest stay as they are.
 * Without JavaScript, or with reduced motion, it is the still W.
 */
export function ParticleW({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const group = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = svg.current;
    const stage = el?.closest("section");
    if (!el || !stage || !group.current) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const parts = Array.from(group.current.children, (node, i) => ({
      node,
      cx: ON[i].x + CELL / 2 - 1,
      cy: ON[i].y + CELL / 2 - 1,
      grow: 0,
    }));
    let mouse: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;
    let touchEnd = 0;

    const tick = (now: number) => {
      const ease = 1 - Math.exp((-SPEED * Math.min(50, now - last)) / 1000);
      last = now;
      let moving = false;
      for (const p of parts) {
        const d = mouse ? Math.hypot(p.cx - mouse.x, p.cy - mouse.y) : REACH;
        const near = Math.max(0, 1 - d / REACH);
        const target = GROW * near * near * (3 - 2 * near);
        if (p.grow === target) continue;
        p.grow += (target - p.grow) * ease;
        if (Math.abs(target - p.grow) < 0.002) p.grow = target;
        else moving = true;
        if (p.grow === 0) p.node.removeAttribute("transform");
        else p.node.setAttribute("transform", `translate(${p.cx} ${p.cy}) scale(${(1 + p.grow).toFixed(3)}) translate(${-p.cx} ${-p.cy})`);
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const point = (at: typeof mouse) => {
      mouse = at;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const leave = () => point(null);
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      if (calm.matches || !box.width) return leave();
      point({ x: ((e.clientX - box.left) / box.width) * COLS * CELL, y: ((e.clientY - box.top) / box.height) * ROWS * CELL });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") move(e);
    };
    // Lifting a finger also counts as leaving; the timer below handles that.
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") leave();
    };
    // Touch screens have no hover, so a tap shows it for a moment.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      move(e);
      window.clearTimeout(touchEnd);
      touchEnd = window.setTimeout(leave, 700);
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointerleave", onLeave);
      window.clearTimeout(touchEnd);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg ref={svg} viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`} className={className} aria-hidden="true">
      {CELLS.map((p) => (
        <rect key={`${p.r}-${p.c}`} x={p.x} y={p.y} width={CELL - 2} height={CELL - 2} rx="2" fill="rgba(255,255,255,0.035)" />
      ))}
      <g ref={group}>
        {ON.map((p) => (
          <rect key={`${p.r}-${p.c}`} x={p.x} y={p.y} width={CELL - 2} height={CELL - 2} rx="2" fill="#2BFBD3" opacity={0.55 + ((p.r * 7 + p.c * 3) % 5) * 0.1} />
        ))}
      </g>
    </svg>
  );
}

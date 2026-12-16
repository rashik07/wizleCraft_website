// Geometry for the WizzleCraft W: a heavy, forward-leaning W.
// Base shape lives in a 100 x 70 unit box, then leans forward.

const BASE: [number, number][] = [
  [0, 0], [19, 0], [27.5, 44], [41, 0], [59, 0], [72.5, 44], [81, 0], [100, 0],
  [82, 70], [63, 70], [50, 27], [37, 70], [18, 70],
];

const LEAN = 0.22; // forward lean (top shifts right)
const H = 70;
const W = 100 + H * LEAN;

/** Leaned W points, normalised to a 0..W by 0..H box. */
export const W_POINTS: [number, number][] = BASE.map(([x, y]) => [x + (H - y) * LEAN, y]);
export const W_BOX = { w: W, h: H };

/** SVG points string fitted into a box at (x, y) with width bw. */
export function wPolygon(x: number, y: number, bw: number): string {
  const s = bw / W;
  return W_POINTS.map(([px, py]) => `${(x + px * s).toFixed(2)},${(y + py * s).toFixed(2)}`).join(" ");
}

function inside(px: number, py: number): boolean {
  let hit = false;
  for (let i = 0, j = W_POINTS.length - 1; i < W_POINTS.length; j = i++) {
    const [xi, yi] = W_POINTS[i];
    const [xj, yj] = W_POINTS[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

/** Rasterise the W onto a cols x rows grid (pixel system, 25 x 20 by default). */
export function pixelW(cols = 25, rows = 20, margin = 1): boolean[][] {
  const innerC = cols - margin * 2;
  const innerR = rows - margin * 2;
  const scale = Math.min(innerC / W, innerR / H);
  const offX = margin + (innerC - W * scale) / 2;
  const offY = margin + (innerR - H * scale) / 2;
  const grid: boolean[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < cols; c++) {
      const ux = (c + 0.5 - offX) / scale;
      const uy = (r + 0.5 - offY) / scale;
      row.push(inside(ux, uy));
    }
    grid.push(row);
  }
  return grid;
}

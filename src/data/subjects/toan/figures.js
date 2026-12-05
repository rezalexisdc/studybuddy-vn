// Drawing helpers for Toán lessons and tests: each returns an SVG string for a `figure` / `svg` field.
// Graphs are computed from the function itself, so a drawing can't disagree with the maths.
// Lines and text use currentColor (works in the dark theme). KaTeX does not run inside SVG: labels are
// plain text, so write Unicode there (x², −∞, +∞, √, f′(x)).
//   import { plot, bbt, solid, tree } from "../figures.js";

const n1 = (v) => Math.round(v * 10) / 10;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const svg = (w, h, body) =>
  `<svg viewBox="0 0 ${n1(w)} ${n1(h)}" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const text = (x, y, s, anchor = "middle", extra = "") =>
  `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" fill="currentColor" stroke="none"${extra}>${esc(s)}</text>`;
const line = (x1, y1, x2, y2, extra = "") => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}"${extra}/>`;
const DASH = ` stroke-dasharray="4 4" stroke-width="1"`;

// An arrow head at (x, y) pointing along the direction (dx, dy).
function head(x, y, dx, dy, size = 6) {
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const bx = x - ux * size;
  const by = y - uy * size;
  const px = -uy * size * 0.45;
  const py = ux * size * 0.45;
  return `<path d="M${n1(bx + px)} ${n1(by + py)}L${n1(x)} ${n1(y)}L${n1(bx - px)} ${n1(by - py)}"/>`;
}

/**
 * A graph in the Oxy plane.
 *   plot({
 *     x: [-3, 3], y: [-2, 4],            // the window, in units
 *     unit: 40,                          // pixels per unit (or unitX / unitY separately)
 *     curves: [{ f: (x) => x ** 3 - 3 * x, from: -2.2, to: 2.2, dashed: false }],
 *     fills: [{ f, g: (x) => 0, from: 0, to: 2 }],   // shaded region between f and g
 *     vlines: [1], hlines: [2],          // dashed lines x = 1, y = 2 (asymptotes, guides)
 *     segments: [[x1, y1, x2, y2]],      // thin dashed guide segments
 *     points: [{ x: 1, y: -2, label: "A", dx: 8, dy: 14, open: false }],
 *     xticks: [-1, [1, "above"]],        // numbers written on the axes; [value, "above"] puts the number
     yticks: [2, [-1, "right"]],        // above the x-axis / right of the y-axis (away from a guide line)
 *     labels: [{ x: 2, y: 3, text: "y = f(x)" }],
 *     axisLabels: ["x", "y"],
 *   })
 */
export function plot({ x, y, unit = 40, unitX, unitY, curves = [], fills = [], vlines = [], hlines = [], segments = [], points = [], xticks = [], yticks = [], labels = [], axisLabels = ["x", "y"], origin = true }) {
  const ux = unitX ?? unit;
  const uy = unitY ?? unit;
  const pad = 14;
  const [x0, x1] = x;
  const [y0, y1] = y;
  const w = (x1 - x0) * ux + 2 * pad;
  const h = (y1 - y0) * uy + 2 * pad;
  const X = (v) => pad + (v - x0) * ux;
  const Y = (v) => pad + (y1 - v) * uy;
  const out = [];

  const sample = (f, from, to) => {
    const pieces = [];
    let cur = [];
    const N = 240;
    for (let i = 0; i <= N; i += 1) {
      const xv = from + ((to - from) * i) / N;
      const yv = f(xv);
      if (Number.isFinite(yv) && yv >= y0 - 0.02 && yv <= y1 + 0.02) cur.push([xv, yv]);
      else if (cur.length) {
        pieces.push(cur);
        cur = [];
      }
    }
    if (cur.length) pieces.push(cur);
    return pieces;
  };
  const path = (pts) => pts.map(([a, b], i) => `${i ? "L" : "M"}${n1(X(a))} ${n1(Y(b))}`).join("");

  fills.forEach(({ f, g = () => 0, from, to }) => {
    const top = sample(f, from, to).flat();
    const bottom = sample(g, from, to).flat().reverse();
    if (top.length && bottom.length) out.push(`<path d="${path([...top, ...bottom])}Z" fill="currentColor" fill-opacity="0.16" stroke="none"/>`);
  });

  // Axes.
  const ax = y0 <= 0 && y1 >= 0 ? Y(0) : Y(y0);
  const ay = x0 <= 0 && x1 >= 0 ? X(0) : X(x0);
  out.push(line(pad - 6, ax, w - 4, ax, ` stroke-width="1"`), head(w - 4, ax, 1, 0));
  out.push(line(ay, h - pad + 6, ay, 4, ` stroke-width="1"`), head(ay, 4, 0, -1));
  out.push(text(w - 6, ax + 15, axisLabels[0], "end", ` font-style="italic"`), text(ay - 7, 13, axisLabels[1], "end", ` font-style="italic"`));
  if (origin && x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0) out.push(text(ay - 6, ax + 15, "O", "end", ` font-style="italic"`));
  const num = (t) => String(t).replace("-", "−").replace(".", ",");
  xticks.forEach((tick) => {
    const [t, side] = Array.isArray(tick) ? tick : [tick, "below"];
    out.push(line(X(t), ax - 3, X(t), ax + 3, ` stroke-width="1"`), text(X(t), side === "above" ? ax - 7 : ax + 16, num(t)));
  });
  yticks.forEach((tick) => {
    const [t, side] = Array.isArray(tick) ? tick : [tick, "left"];
    out.push(line(ay - 3, Y(t), ay + 3, Y(t), ` stroke-width="1"`), text(side === "right" ? ay + 7 : ay - 7, Y(t) + 4, num(t), side === "right" ? "start" : "end"));
  });

  vlines.forEach((v) => out.push(line(X(v), pad, X(v), h - pad, DASH)));
  hlines.forEach((v) => out.push(line(pad, Y(v), w - pad, Y(v), DASH)));
  segments.forEach(([a, b, c, d]) => out.push(line(X(a), Y(b), X(c), Y(d), DASH)));

  curves.forEach(({ f, from = x0, to = x1, dashed }) => {
    sample(f, from, to).forEach((pts) => pts.length > 1 && out.push(`<path d="${path(pts)}"${dashed ? ` stroke-dasharray="5 4"` : ""} stroke-width="1.8"/>`));
  });

  points.forEach(({ x: px, y: py, label, dx = 8, dy = -8, open }) => {
    out.push(`<circle cx="${n1(X(px))}" cy="${n1(Y(py))}" r="3" ${open ? `fill="none"` : `fill="currentColor"`}/>`);
    if (label) out.push(text(X(px) + dx, Y(py) + dy, label, dx < 0 ? "end" : "start"));
  });
  labels.forEach(({ x: lx, y: ly, text: s, anchor = "start" }) => out.push(text(X(lx), Y(ly), s, anchor)));
  return svg(w, h, out.join(""));
}

/**
 * A bảng biến thiên (or, without `f`, a bảng xét dấu).
 *   bbt({
 *     x: ["−∞", "−1", "1", "+∞"],
 *     d: ["+", "0", "−", "0", "+"],      // sign between points, and the value of f′ at each inner point
 *                                        // ("0", or "‖" where f′ / f is not defined)
 *     f: ["−∞", "3", "−1", "+∞"],        // values under each x; arrows are drawn between them
 *     // at a point where f is not defined give the two one-sided limits: ["+∞", "−∞"] (left, right)
 *     names: ["x", "f′(x)", "f(x)"],
 *   })
 * Whether a value sits high or low is worked out from the signs in `d`.
 */
export function bbt({ x, d, f, names = ["x", "f′(x)", "f(x)"] }) {
  const n = x.length;
  const left = 58;
  const colW = n <= 3 ? 110 : n === 4 ? 86 : 70;
  const w = left + colW * (n - 1) + 44;
  const rowH = 30;
  const fH = 78;
  const h = rowH * 2 + (f ? fH : 0);
  const cx = (i) => left + 26 + colW * i;
  const out = [];
  out.push(`<rect x="1" y="1" width="${n1(w - 2)}" height="${n1(h - 2)}" stroke-width="1"/>`);
  out.push(line(left, 1, left, h - 1, ` stroke-width="1"`), line(1, rowH, w - 1, rowH, ` stroke-width="1"`));
  if (f) out.push(line(1, rowH * 2, w - 1, rowH * 2, ` stroke-width="1"`));
  out.push(text(left / 2, 20, names[0], "middle", ` font-style="italic"`), text(left / 2, rowH + 20, names[1]));
  if (f) out.push(text(left / 2, rowH * 2 + fH / 2 + 5, names[2]));
  x.forEach((v, i) => out.push(text(cx(i), 20, v)));
  // Row of signs: d = [s0, v1, s1, v2, ..., s(n-2)].
  const undefinedAt = new Set();
  d.forEach((v, k) => {
    if (k % 2 === 0) out.push(text((cx(k / 2) + cx(k / 2 + 1)) / 2, rowH + 20, v === "-" ? "−" : v));
    else {
      const i = (k + 1) / 2;
      if (v === "‖") {
        undefinedAt.add(i);
        out.push(line(cx(i) - 2, rowH, cx(i) - 2, h - 1, ` stroke-width="1"`), line(cx(i) + 2, rowH, cx(i) + 2, h - 1, ` stroke-width="1"`));
      } else out.push(text(cx(i), rowH + 20, v));
    }
  });
  if (f) {
    const top = rowH * 2 + 19;
    const bottom = rowH * 2 + fH - 10;
    const sign = (i) => d[2 * i]; // sign on the interval right of point i
    const up = (s) => s === "+";
    // Each point has a left-hand and a right-hand value position.
    const ends = x.map((_, i) => {
      const v = f[i];
      const two = Array.isArray(v);
      const leftV = two ? v[0] : v;
      const rightV = two ? v[1] : v;
      const yLeft = i === 0 ? null : up(sign(i - 1)) ? top : bottom;
      const yRight = i === n - 1 ? null : up(sign(i)) ? bottom : top;
      const off = two ? 20 : 0;
      return { leftV, rightV, two, yL: yLeft ?? yRight, yR: yRight ?? yLeft, xL: cx(i) - off, xR: cx(i) + off };
    });
    ends.forEach((e) => {
      if (e.two) out.push(text(e.xL, e.yL, e.leftV), text(e.xR, e.yR, e.rightV));
      else out.push(text(e.xL, e.yL === e.yR ? e.yL : e.yL, e.leftV));
    });
    for (let i = 0; i < n - 1; i += 1) {
      const a = ends[i];
      const b = ends[i + 1];
      const padX = 15 + 3 * Math.max(String(a.rightV).length, String(b.leftV).length);
      const xa = a.xR + padX;
      const xb = b.xL - padX;
      const ya = a.yR - 4 + (a.yR > b.yL ? -5 : 5);
      const yb = b.yL - 4 + (a.yR > b.yL ? 5 : -5);
      out.push(line(xa, ya, xb, yb, ` stroke-width="1.2"`), head(xb, yb, xb - xa, yb - ya));
    }
  }
  return svg(w, h, out.join(""));
}

/**
 * A solid or plane figure from named points.
 *   solid({
 *     size: [300, 240],
 *     pts: { S: [150, 20], A: [60, 170], B: [130, 215], C: [260, 190], D: [190, 150] },
 *     edges: "SA SB SC AB BC",           // solid lines
 *     hidden: "SD AD DC",                // dashed (hidden) lines
 *     labels: { S: "t", A: "l", B: "b", C: "r", D: "tr" },   // where each letter goes: t, b, l, r, tl, tr, bl, br
 *     marks: [{ at: [150, 190], text: "a" }],
 *     dots: "O",                         // points drawn as dots
 *   })
 * A point name may have several letters or a prime: write edges with "-" then, e.g. "A'-B' A-A'".
 */
export function solid({ size, pts, edges = "", hidden = "", labels = {}, marks = [], dots = "" }) {
  const out = [];
  const pair = (e) => (e.includes("-") ? e.split("-") : [e[0], e[1]]);
  const draw = (list, extra) =>
    list.split(/\s+/).filter(Boolean).forEach((e) => {
      const [a, b] = pair(e);
      if (!pts[a] || !pts[b]) throw new Error(`solid: unknown point in edge "${e}"`);
      out.push(line(...pts[a], ...pts[b], extra));
    });
  draw(hidden, DASH);
  draw(edges, "");
  dots.split(/\s+/).filter(Boolean).forEach((p) => out.push(`<circle cx="${pts[p][0]}" cy="${pts[p][1]}" r="2.5" fill="currentColor"/>`));
  const OFF = { t: [0, -8, "middle"], b: [0, 17, "middle"], l: [-8, 5, "end"], r: [8, 5, "start"], tl: [-6, -6, "end"], tr: [6, -6, "start"], bl: [-6, 15, "end"], br: [6, 15, "start"] };
  Object.entries(labels).forEach(([p, where]) => {
    const [dx, dy, anchor] = OFF[where] ?? OFF.t;
    out.push(text(pts[p][0] + dx, pts[p][1] + dy, p, anchor, ` font-style="italic"`));
  });
  marks.forEach(({ at, text: s }) => out.push(text(at[0], at[1], s)));
  return svg(size[0], size[1], out.join(""));
}

/**
 * A two-level probability tree (sơ đồ hình cây).
 *   tree({
 *     branches: [
 *       { p: "0,6", name: "A", children: [{ p: "0,02", name: "B" }, { p: "0,98", name: "B̄" }] },
 *       { p: "0,4", name: "Ā", children: [{ p: "0,03", name: "B" }, { p: "0,97", name: "B̄" }] },
 *     ],
 *   })
 */
export function tree({ branches }) {
  const leaves = branches.reduce((s, b) => s + b.children.length, 0);
  const gap = 34;
  const h = leaves * gap + 16;
  const w = 320;
  const out = [];
  const rootX = 14;
  const midX = 130;
  const leafX = 262;
  let k = 0;
  const rootY = h / 2;
  out.push(`<circle cx="${rootX}" cy="${n1(rootY)}" r="2.5" fill="currentColor"/>`);
  branches.forEach((b) => {
    const ys = b.children.map(() => 8 + gap / 2 + gap * k++);
    const my = (ys[0] + ys[ys.length - 1]) / 2;
    out.push(line(rootX, rootY, midX - 14, my, ` stroke-width="1.2"`));
    out.push(text((rootX + midX - 14) / 2, (rootY + my) / 2 + (my < rootY ? -7 : 16), b.p), text(midX, my + 5, b.name));
    b.children.forEach((c, i) => {
      out.push(line(midX + 14, my, leafX - 14, ys[i], ` stroke-width="1.2"`));
      out.push(text((midX + leafX) / 2, (my + ys[i]) / 2 + (ys[i] <= my ? -6 : 15), c.p), text(leafX, ys[i] + 5, c.name, "start"));
    });
  });
  return svg(w, h, out.join(""));
}

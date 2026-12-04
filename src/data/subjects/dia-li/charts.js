// Vẽ biểu đồ SVG cho đề và bài học Địa lí. Chỉ dùng currentColor (đậm nhạt khác nhau) để hợp cả giao diện tối.
// Không phải bài học hay đề thi: data/content.js chỉ tìm curriculum.js, lessons/ và exams/.
const W = 320;
const H = 210;
const PAD = { l: 38, r: 8, t: 30, b: 26 };
const FILLS = [1, 0.35, 0.65, 0.15];
const vn = (n) => String(n).replace(".", ",");
const open = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="11" fill="currentColor">`;

function frame(max, step, unit) {
  const y = (v) => H - PAD.b - (v / max) * (H - PAD.t - PAD.b);
  let s = `<text x="4" y="12">${unit}</text>`;
  for (let v = 0; v <= max + 1e-9; v += step) {
    s += `<line x1="${PAD.l}" x2="${W - PAD.r}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity="${v ? 0.15 : 0.8}"/>`;
    s += `<text x="${PAD.l - 4}" y="${y(v) + 4}" text-anchor="end">${vn(Math.round(v * 100) / 100)}</text>`;
  }
  return { y, s };
}

function legend(series, mark) {
  const slot = (W - 70) / series.length;
  return series.map((name, i) => mark(70 + i * slot, i) + `<text x="${70 + i * slot + 16}" y="12">${name}</text>`).join("");
}

/** Cột ghép: labels = nhãn trục ngang, series = [{ name, values }], max/step = thang trục dọc. */
export function barChart({ unit, labels, series, max, step }) {
  const { y, s } = frame(max, step, unit);
  const group = (W - PAD.l - PAD.r) / labels.length;
  const bw = Math.min(26, (group - 10) / series.length);
  let out = open + s;
  labels.forEach((label, g) => {
    const x0 = PAD.l + g * group + (group - bw * series.length) / 2;
    series.forEach((sr, i) => {
      const v = sr.values[g];
      const x = x0 + i * bw;
      out += `<rect x="${x}" y="${y(v)}" width="${bw - 2}" height="${y(0) - y(v)}" fill="currentColor" fill-opacity="${FILLS[i]}" stroke="currentColor"/>`;
      out += `<text x="${x + (bw - 2) / 2}" y="${y(v) - 3}" text-anchor="middle" font-size="10">${vn(v)}</text>`;
    });
    out += `<text x="${PAD.l + g * group + group / 2}" y="${H - 8}" text-anchor="middle">${label}</text>`;
  });
  if (series.length > 1) out += legend(series.map((sr) => sr.name), (x, i) => `<rect x="${x}" y="3" width="12" height="10" fill="currentColor" fill-opacity="${FILLS[i]}" stroke="currentColor"/>`);
  return out + "</svg>";
}

/** Đường: mỗi series một kiểu nét (liền, đứt, chấm). */
export function lineChart({ unit, labels, series, max, step }) {
  const { y, s } = frame(max, step, unit);
  const DASH = ["", "6 4", "2 3", "8 3 2 3"];
  const gap = (W - PAD.l - PAD.r - 30) / (labels.length - 1);
  const x = (g) => PAD.l + 15 + g * gap;
  let out = open + s;
  labels.forEach((label, g) => (out += `<text x="${x(g)}" y="${H - 8}" text-anchor="middle">${label}</text>`));
  series.forEach((sr, i) => {
    out += `<polyline fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="${DASH[i]}" points="${sr.values.map((v, g) => `${x(g)},${y(v)}`).join(" ")}"/>`;
    sr.values.forEach((v, g) => {
      out += `<circle cx="${x(g)}" cy="${y(v)}" r="3"/>`;
      out += `<text x="${x(g)}" y="${y(v) + (sr.below ? 15 : -7)}" text-anchor="middle" font-size="10">${vn(v)}</text>`;
    });
  });
  if (series.length > 1) out += legend(series.map((sr) => sr.name), (lx, i) => `<line x1="${lx}" x2="${lx + 14}" y1="8" y2="8" stroke="currentColor" stroke-width="2" stroke-dasharray="${DASH[i]}"/>`);
  return out + "</svg>";
}

/** Tròn: parts = [{ name, value }] (tổng 100), vẽ theo chiều kim đồng hồ từ 12 giờ. */
export function pieChart({ title, parts }) {
  const cx = 60;
  const cy = 112;
  const R = 52;
  let a = -Math.PI / 2;
  let out = open + `<text x="${cx}" y="14" text-anchor="middle">${title}</text>`;
  parts.forEach((p, i) => {
    const b = a + (p.value / 100) * 2 * Math.PI;
    const pt = (t, rad) => `${(cx + rad * Math.cos(t)).toFixed(1)},${(cy + rad * Math.sin(t)).toFixed(1)}`;
    out += `<path d="M${cx},${cy} L${pt(a, R)} A${R},${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${pt(b, R)} Z" fill="currentColor" fill-opacity="${FILLS[i]}" stroke="currentColor"/>`;
    out += `<rect x="122" y="${58 + i * 26}" width="12" height="12" fill="currentColor" fill-opacity="${FILLS[i]}" stroke="currentColor"/>`;
    out += `<text x="139" y="${68 + i * 26}">${p.name}: ${vn(p.value)}%</text>`;
    a = b;
  });
  return out + "</svg>";
}

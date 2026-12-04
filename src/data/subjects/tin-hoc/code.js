// Khối mã nguồn (Python, SQL, HTML, CSS) cho bài học và đề thi môn Tin học.
// Các trang dùng chung chưa có khối mã, nên mã nguồn được vẽ thành SVG và đặt vào `figure`
// (xem NOTES.md). Dùng: figure: code(`for i in range(3):\n    print(i)`)
// Giữ mỗi dòng không quá 44 kí tự để chữ không bị nhỏ trên điện thoại.
const CHAR = 8.4; // bề rộng một kí tự đơn cách ở cỡ chữ 14
const LINE = 21;
const MIN_COLS = 44;
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Mã nguồn -> SVG có đánh số dòng. `numbers: false` để bỏ số dòng (ví dụ kết quả in ra màn hình). */
export function code(source, { numbers = true } = {}) {
  const lines = source.replace(/^\n+|\s+$/g, "").split("\n");
  const gutter = numbers ? 34 : 12;
  const cols = Math.max(MIN_COLS, ...lines.map((l) => l.length));
  const width = Math.ceil(gutter + cols * CHAR + 12);
  const height = lines.length * LINE + 16;
  const rows = lines
    .map((line, i) => {
      const y = 24 + i * LINE;
      const number = numbers ? `<text x="${gutter - 10}" y="${y}" text-anchor="end" opacity="0.5">${i + 1}</text>` : "";
      return `${number}<text x="${gutter}" y="${y}" xml:space="preserve">${escape(line)}</text>`;
    })
    .join("");
  return (
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Mã nguồn" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace" font-size="14" fill="currentColor">` +
    `<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.3"/>` +
    rows +
    `</svg>`
  );
}

/** Kết quả in ra màn hình: như `code` nhưng không đánh số dòng. */
export const output = (text) => code(text, { numbers: false });

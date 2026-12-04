// Khối mã nguồn (Python, SQL, HTML, CSS) cho bài học và đề thi môn Tin học.
// `code()` trả về một khối <pre class="code-block"> đặt vào chỗ `figure` (components/Figure.jsx hiện nó như HTML):
// chữ đơn cách cỡ thật, có số dòng, chọn và sao chép được, dòng dài thì cuộn ngang. Dùng:
//   figure: code(`for i in range(3):\n    print(i)`)
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Mã nguồn -> khối mã có đánh số dòng. `numbers: false` để bỏ số dòng (ví dụ kết quả in ra màn hình). */
export function code(source, { numbers = true } = {}) {
  const lines = source.replace(/^\n+|\s+$/g, "").split("\n");
  const rows = lines
    .map((line, i) => `<span class="code-line">${numbers ? `<span class="code-n" aria-hidden="true">${i + 1}</span>` : ""}${escape(line) || " "}</span>`)
    .join("");
  return `<pre class="code-block${numbers ? "" : " code-output"}" aria-label="${numbers ? "Mã nguồn" : "Kết quả"}"><code>${rows}</code></pre>`;
}

/** Kết quả in ra màn hình: như `code` nhưng không đánh số dòng. */
export const output = (text) => code(text, { numbers: false });

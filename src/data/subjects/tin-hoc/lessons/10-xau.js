// Tin học 10, chủ đề 5 (chung): Xâu kí tự.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Xâu kí tự",
  goals: [
    r`Hiểu xâu là dãy kí tự, truy cập được từng kí tự bằng chỉ số và lấy xâu con bằng lát cắt.`,
    r`Dùng phép nối $\texttt{+}$, phép lặp $\texttt{*}$, toán tử $\texttt{in}$ và hàm $\texttt{len}$.`,
    r`Duyệt xâu bằng vòng lặp để đếm, lọc hoặc đảo kí tự.`,
  ],
  blocks: [
    { type: "heading", text: "Xâu là dãy kí tự" },
    {
      type: "text",
      text: r`Xâu (kiểu $\texttt{str}$) viết trong cặp nháy đơn hoặc nháy kép. Giống danh sách, mỗi kí tự có chỉ số từ 0, chỉ số âm đếm từ cuối, và lát cắt $\texttt{s[a:b]}$ lấy từ chỉ số $a$ đến trước $b$. Dấu cách cũng là một kí tự. Khác danh sách, xâu không sửa được từng kí tự: lệnh $\texttt{s[0] = "X"}$ báo lỗi; muốn đổi thì tạo xâu mới.`,
    },
    {
      type: "table",
      table: {
        head: ["Biểu thức (s = \"Tin hoc 10\")", "Kết quả"],
        rows: [
          [r`$\texttt{len(s)}$`, "10 (tính cả 2 dấu cách)"],
          [r`$\texttt{s[0]}$, $\texttt{s[-1]}$`, "T, 0"],
          [r`$\texttt{s[4:7]}$`, "hoc"],
          [r`$\texttt{s[:3]}$`, "Tin (bỏ số đầu thì bắt đầu từ 0)"],
          [r`$\texttt{"ab" * 3 + "c"}$`, "abababc"],
          [r`$\texttt{"in" in s}$`, "True (vì có trong Tin)"],
        ],
      },
    },
    {
      type: "key",
      title: "Xâu chữ số khác số",
      text: r`$\texttt{"12" + "3"}$ là phép nối xâu, cho $\texttt{"123"}$. $\texttt{int("12") + int("3")}$ mới là phép cộng số, cho 15. So sánh xâu phân biệt chữ hoa, chữ thường: $\texttt{"Hoc" in "Tin hoc"}$ là False.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`t = ""
for c in "python":
    t = c + t
print(t)`),
      steps: [
        r`Mỗi vòng đặt kí tự mới lên đầu xâu $\texttt{t}$.`,
        r`Sau "p": p. Sau "y": yp. Sau "t": typ.`,
        r`Sau "h": htyp. Sau "o": ohtyp. Sau "n": nohtyp.`,
        { text: r`Xâu bị đảo ngược. In ra:`, figure: output(`nohtyp`) },
      ],
    },
    {
      type: "example",
      q: r`Đếm số chữ số trong xâu $\texttt{"Ha Noi 2025"}$.`,
      figure: code(`k = 0
for ch in "Ha Noi 2025":
    if "0" <= ch <= "9":
        k += 1
print(k)`),
      steps: [
        r`Điều kiện $\texttt{"0" <= ch <= "9"}$ đúng khi $\texttt{ch}$ là một chữ số.`,
        r`Các chữ số trong xâu: 2, 0, 2, 5.`,
        r`In ra 4.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho $\texttt{s = "THPT Le Loi"}$. $\texttt{s[5:7]}$ là`,
      options: [r`" L"`, r`"Le"`, r`"e "`, r`"Le L"`],
      answer: 1,
      explain: r`Chỉ số: T0 H1 P2 T3, dấu cách 4, L5 e6. Lát cắt 5 đến trước 7 lấy "Le".`,
    },
    {
      kind: "choice",
      q: r`Lệnh $\texttt{print("12" + "3", int("12") + int("3"))}$ in ra`,
      options: [r`15 15`, r`123 123`, r`15 123`, r`123 15`],
      answer: 3,
      explain: r`Cộng hai xâu là nối xâu: "123". Đổi sang số rồi cộng: 15.`,
    },
    {
      kind: "choice",
      q: r`$\texttt{len("Xin chao!")}$ bằng bao nhiêu?`,
      options: [r`7`, r`8`, r`9`, r`10`],
      answer: 2,
      explain: r`Đếm cả dấu cách và dấu chấm than: X, i, n, dấu cách, c, h, a, o, ! là 9 kí tự.`,
    },
    {
      kind: "tf",
      q: r`Cho $\texttt{s = "abcde"}$.`,
      statements: [
        { text: r`$\texttt{s[-2]}$ là "d".`, answer: true, explain: r`$\texttt{s[-1]}$ là "e", $\texttt{s[-2]}$ là "d".` },
        { text: r`Lệnh $\texttt{s[0] = "A"}$ đổi s thành "Abcde".`, answer: false, explain: r`Xâu không sửa được từng kí tự; lệnh này báo lỗi TypeError. Có thể viết $\texttt{s = "A" + s[1:]}$.` },
        { text: r`$\texttt{s[1:]}$ là "bcde".`, answer: true, explain: r`Bỏ số cuối thì lát cắt lấy đến hết xâu.` },
        { text: r`$\texttt{"ce" in s}$ là True.`, answer: false, explain: r`$\texttt{in}$ tìm xâu con liền nhau. "c" và "e" không đứng cạnh nhau trong "abcde".` },
      ],
    },
  ],
};

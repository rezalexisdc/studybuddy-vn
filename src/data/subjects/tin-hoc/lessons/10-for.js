// Tin học 10, chủ đề 5 (chung): Câu lệnh lặp for.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Câu lệnh lặp for",
  goals: [
    r`Hiểu lệnh $\texttt{range}$ tạo ra dãy số nào với 1, 2 hoặc 3 tham số.`,
    r`Viết vòng lặp $\texttt{for}$ để tính tổng, tích, đếm theo điều kiện.`,
    r`Chạy tay được vòng lặp: biết biến lặp nhận giá trị nào ở mỗi vòng và biến tích luỹ thay đổi ra sao.`,
  ],
  blocks: [
    { type: "heading", text: "Lặp với số lần biết trước" },
    {
      type: "figure",
      svg: code(`for bien in day_gia_tri:
    khoi_lenh`),
      caption: "Biến lặp lần lượt nhận từng giá trị của dãy; mỗi giá trị chạy khối lệnh một lần",
    },
    {
      type: "table",
      table: {
        head: ["Lệnh", "Dãy tạo ra", "Ghi nhớ"],
        rows: [
          [r`$\texttt{range(5)}$`, "0, 1, 2, 3, 4", "Bắt đầu từ 0, không lấy 5"],
          [r`$\texttt{range(2, 7)}$`, "2, 3, 4, 5, 6", "Từ 2 đến trước 7"],
          [r`$\texttt{range(1, 10, 3)}$`, "1, 4, 7", "Bước nhảy 3, không vượt quá 9"],
          [r`$\texttt{range(10, 0, -3)}$`, "10, 7, 4, 1", "Bước âm thì đếm lùi"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`$\texttt{range(a, b)}$ cho các số từ $a$ đến $b - 1$, tức $b - a$ số. Vòng $\texttt{for}$ cũng duyệt được từng kí tự của một xâu hoặc từng phần tử của một danh sách. Muốn tính tổng: khởi tạo $\texttt{s = 0}$ trước vòng lặp; muốn tính tích: khởi tạo $\texttt{t = 1}$.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra giá trị nào?`,
      figure: code(`s = 0
for i in range(1, 11):
    if i % 3 == 0:
        s = s + i
print(s)`),
      steps: [
        r`$i$ chạy từ 1 đến 10.`,
        r`Chỉ cộng các $i$ chia hết cho 3: đó là 3, 6, 9.`,
        r`$s = 0 + 3 = 3$, rồi $3 + 6 = 9$, rồi $9 + 9 = 18$.`,
        { text: r`Chương trình in ra:`, figure: output(`18`) },
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau tính gì và in ra giá trị nào?`,
      figure: code(`t = 1
for k in range(1, 5):
    t = t * k
print(t)`),
      steps: [
        r`$k$ nhận 1, 2, 3, 4 (không lấy 5).`,
        r`$t = 1 \cdot 1 = 1$; $t = 1 \cdot 2 = 2$; $t = 2 \cdot 3 = 6$; $t = 6 \cdot 4 = 24$.`,
        r`Chương trình tính $4! = 1 \cdot 2 \cdot 3 \cdot 4$ và in ra 24.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`$\texttt{list(range(2, 10, 2))}$ cho dãy nào?`,
      options: [r`[2, 4, 6, 8, 10]`, r`[2, 4, 6, 8]`, r`[2, 3, 4, ..., 9]`, r`[4, 6, 8]`],
      answer: 1,
      explain: r`Bắt đầu từ 2, mỗi lần tăng 2, dừng trước 10: 2, 4, 6, 8.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra giá trị nào?`,
      figure: code(`dem = 0
for c in "hoc tin hoc":
    if c == "o":
        dem += 1
print(dem)`),
      options: [r`1`, r`3`, r`2`, r`11`],
      answer: 2,
      steps: [r`Vòng lặp duyệt từng kí tự của xâu, kể cả dấu cách.`, r`Chữ "o" xuất hiện trong "hoc" đầu và "hoc" cuối: 2 lần.`, r`In ra 2.`],
    },
    {
      kind: "short",
      q: r`Chương trình sau in ra số nào?`,
      figure: code(`x = 0
for i in range(2, 10, 2):
    x += i
print(x)`),
      answer: "20",
      steps: [r`$i$ nhận 2, 4, 6, 8.`, r`$x = 2 + 4 + 6 + 8 = 20$.`],
    },
    {
      kind: "tf",
      q: r`Xét vòng lặp $\texttt{for i in range(5, 0, -2):}$ với thân vòng lặp là $\texttt{print(i)}$.`,
      statements: [
        { text: r`Vòng lặp chạy 3 lần.`, answer: true, explain: r`$i$ nhận 5, 3, 1 rồi dừng vì số tiếp theo là $-1$, đã vượt qua 0.` },
        { text: r`Số cuối cùng được in ra là 0.`, answer: false, explain: r`$\texttt{range}$ không lấy giá trị dừng (0). Số cuối là 1.` },
        { text: r`Các số được in mỗi số trên một dòng.`, answer: true, explain: r`Mặc định $\texttt{print}$ xuống dòng sau khi in.` },
        { text: r`Đổi thành $\texttt{range(0, 5, -2)}$ thì vòng lặp in 0, 2, 4.`, answer: false, explain: r`Bước âm mà giá trị đầu 0 nhỏ hơn giá trị dừng 5 nên dãy rỗng: vòng lặp không chạy lần nào.` },
      ],
    },
  ],
};

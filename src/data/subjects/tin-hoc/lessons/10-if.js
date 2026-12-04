// Tin học 10, chủ đề 5 (chung): Câu lệnh rẽ nhánh if.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Câu lệnh rẽ nhánh if",
  goals: [
    r`Viết được câu lệnh $\texttt{if}$, $\texttt{if ... else}$, $\texttt{if ... elif ... else}$ đúng cú pháp và thụt lề.`,
    r`Viết điều kiện kết hợp bằng $\texttt{and}$, $\texttt{or}$, $\texttt{not}$.`,
    r`Chạy tay được chương trình có rẽ nhánh và biết nhánh nào được thực hiện.`,
  ],
  blocks: [
    { type: "heading", text: "Cú pháp" },
    {
      type: "figure",
      svg: code(`if dieu_kien_1:
    khoi_lenh_1
elif dieu_kien_2:
    khoi_lenh_2
else:
    khoi_lenh_3`),
      caption: "elif và else có thể không có; có thể có nhiều elif",
    },
    {
      type: "list",
      items: [
        r`Sau điều kiện có dấu hai chấm. Các lệnh trong một nhánh phải thụt lề như nhau (thường 4 dấu cách).`,
        r`Python xét điều kiện từ trên xuống. Gặp điều kiện đúng đầu tiên thì làm nhánh đó rồi bỏ qua mọi nhánh còn lại.`,
        r`Nếu không điều kiện nào đúng thì làm nhánh $\texttt{else}$ (nếu có).`,
        r`Hai câu $\texttt{if}$ riêng biệt (không có $\texttt{elif}$) được xét độc lập: cả hai đều có thể chạy.`,
      ],
    },
    {
      type: "key",
      title: "Điều kiện kết hợp",
      text: r`$\texttt{A and B}$ đúng khi cả A và B đúng. $\texttt{A or B}$ đúng khi ít nhất một trong hai đúng. $\texttt{not A}$ đổi đúng thành sai và ngược lại. Thứ tự ưu tiên: $\texttt{not}$, rồi $\texttt{and}$, rồi $\texttt{or}$. Ví dụ năm nhuận: $\texttt{y \% 4 == 0 and y \% 100 != 0 or y \% 400 == 0}$.`,
    },
    {
      type: "example",
      q: r`Chương trình xếp loại sau in ra gì?`,
      figure: code(`d = 7.5
if d >= 8:
    xl = "Gioi"
elif d >= 6.5:
    xl = "Kha"
elif d >= 5:
    xl = "TB"
else:
    xl = "Yeu"
print(xl)`),
      steps: [
        r`$d = 7.5$. Điều kiện đầu $7.5 \ge 8$ sai, bỏ qua nhánh "Gioi".`,
        r`Điều kiện thứ hai $7.5 \ge 6.5$ đúng: gán $\texttt{xl = "Kha"}$.`,
        r`Đã có nhánh đúng nên bỏ qua $\texttt{elif d >= 5}$ và $\texttt{else}$, dù $7.5 \ge 5$ cũng đúng.`,
        { text: r`Chương trình in ra:`, figure: output(`Kha`) },
      ],
    },
    {
      type: "example",
      q: r`Hai câu if riêng biệt: chương trình sau in ra gì?`,
      figure: code(`x = 5
if x > 3:
    x = x - 3
if x > 1:
    x = x * 10
print(x)`),
      steps: [
        r`Câu if thứ nhất: $5 > 3$ đúng, $x = 5 - 3 = 2$.`,
        r`Câu if thứ hai là câu riêng, xét với giá trị mới $x = 2$: $2 > 1$ đúng, $x = 2 \cdot 10 = 20$.`,
        r`Chương trình in ra 20. (Nếu dòng 4 là $\texttt{elif}$ thì nhánh thứ hai bị bỏ qua và in ra 2.)`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Với $\texttt{x = 12}$, chương trình sau in ra gì?`,
      figure: code(`if x % 3 == 0 and x % 4 == 0:
    print("A")
elif x % 3 == 0:
    print("B")
else:
    print("C")`),
      options: [r`A`, r`B`, r`C`, r`A và B`],
      answer: 0,
      steps: [
        r`12 chia hết cho 3 và chia hết cho 4: điều kiện đầu đúng, in "A".`,
        r`Đã làm nhánh đầu nên bỏ qua $\texttt{elif}$ và $\texttt{else}$, dù 12 cũng chia hết cho 3. Chỉ in A.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra giá trị nào?`,
      figure: code(`a, b, c = 4, 9, 6
m = a
if b > m:
    m = b
if c > m:
    m = c
print(m)`),
      options: [r`4`, r`6`, r`9`, r`19`],
      answer: 2,
      steps: [r`$m = 4$. $9 > 4$ đúng: $m = 9$.`, r`$6 > 9$ sai: $m$ giữ 9.`, r`In ra 9, số lớn nhất trong ba số.`],
    },
    {
      kind: "choice",
      q: r`Biểu thức $\texttt{y \% 4 == 0 and y \% 100 != 0 or y \% 400 == 0}$ (kiểm tra năm nhuận) cho True với năm nào?`,
      options: [r`1900`, r`2023`, r`2100`, r`2000`],
      answer: 3,
      steps: [
        r`1900 và 2100 chia hết cho 4 nhưng cũng chia hết cho 100, phần trước $\texttt{or}$ sai; không chia hết cho 400. Kết quả False.`,
        r`2023 không chia hết cho 4 và không chia hết cho 400: False.`,
        r`2000 chia hết cho 400 nên phần sau $\texttt{or}$ đúng: True.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho chương trình xếp loại trong ví dụ đầu bài, thay giá trị của $\texttt{d}$ ở dòng 1.`,
      statements: [
        { text: r`Với $\texttt{d = 8}$, chương trình in ra Gioi.`, answer: true, explain: r`$8 \ge 8$ đúng nên làm nhánh đầu tiên.` },
        { text: r`Với $\texttt{d = 6.5}$, chương trình in ra TB.`, answer: false, explain: r`$6.5 \ge 8$ sai, $6.5 \ge 6.5$ đúng nên in Kha.` },
        { text: r`Với $\texttt{d = 4.9}$, chương trình in ra Yeu.`, answer: true, explain: r`Cả ba điều kiện đều sai nên làm nhánh $\texttt{else}$.` },
        { text: r`Nếu đổi mọi $\texttt{elif}$ thành $\texttt{if}$, với $\texttt{d = 9}$ chương trình vẫn in Gioi.`, answer: false, explain: r`Khi thành các câu if riêng, $9 \ge 8$, $9 \ge 6.5$, $9 \ge 5$ đều đúng nên $\texttt{xl}$ bị gán lại lần lượt, cuối cùng là "TB" (câu $\texttt{else}$ chỉ gắn với câu if cuối nên không chạy). Chương trình in TB.` },
      ],
    },
  ],
};

// Tin học 11, chủ đề 6 (Khoa học máy tính): Thuật toán tìm kiếm tuần tự.
import { code, output } from "../code.js";
const r = String.raw;

const ham = `def tim_tuan_tu(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i
    return -1`;

export default {
  title: "Thuật toán tìm kiếm tuần tự",
  goals: [
    r`Mô tả được thuật toán tìm kiếm tuần tự và viết được nó bằng Python.`,
    r`Lần theo thuật toán trên một dãy cụ thể, đếm được số phép so sánh.`,
    r`Biết trường hợp tốt nhất, xấu nhất của thuật toán và biết nó dùng được cho dãy chưa sắp xếp.`,
  ],
  blocks: [
    { type: "heading", text: "Bài toán tìm kiếm" },
    {
      type: "text",
      text: r`Cho một dãy $a$ gồm $n$ phần tử và một giá trị $x$. Cần biết $x$ có trong dãy không, và nếu có thì ở vị trí nào. Ví dụ: tìm một số báo danh trong danh sách thí sinh, tìm một mã hàng trong kho.`,
    },
    {
      type: "key",
      title: "Ý tưởng tìm kiếm tuần tự",
      text: r`So sánh $x$ lần lượt với từng phần tử, từ phần tử đầu tiên. Gặp phần tử bằng $x$ thì dừng và trả về vị trí của nó. Đi hết dãy mà không gặp thì kết luận không có, theo quy ước trả về $-1$.`,
    },
    {
      type: "figure",
      svg: code(ham),
      caption: r`Hàm trả về chỉ số đầu tiên có a[i] bằng x, hoặc -1 nếu không tìm thấy`,
    },
    {
      type: "text",
      text: r`Lệnh $\texttt{return i}$ kết thúc hàm ngay, nên nếu $x$ xuất hiện nhiều lần thì hàm trả về vị trí xuất hiện đầu tiên. Lệnh $\texttt{return -1}$ chỉ chạy khi vòng lặp đã đi hết dãy.`,
    },
    { type: "heading", text: "Số phép so sánh" },
    {
      type: "text",
      text: r`Để đánh giá thuật toán nhanh hay chậm, ta đếm số lần so sánh $\texttt{a[i] == x}$. Nếu $x$ ở chỉ số $k$ thì cần $k + 1$ lần so sánh. Nếu $x$ không có trong dãy thì phải so sánh với cả $n$ phần tử.`,
    },
    {
      type: "table",
      table: {
        head: ["Trường hợp", "Khi nào", "Số phép so sánh"],
        rows: [
          ["Tốt nhất", r`$x$ là phần tử đầu tiên`, "1"],
          ["Xấu nhất", r`$x$ là phần tử cuối hoặc không có trong dãy`, r`$n$`],
        ],
      },
    },
    {
      type: "key",
      title: "Cần nhớ",
      text: r`Tìm kiếm tuần tự dùng được cho mọi dãy, kể cả dãy chưa sắp xếp. Đổi lại, trong trường hợp xấu nhất nó phải xét hết $n$ phần tử: dãy dài gấp đôi thì thời gian tìm cũng có thể gấp đôi.`,
    },
    {
      type: "example",
      q: r`Cho $\texttt{a = [12, 5, 8, 20, 7, 15]}$. Gọi $\texttt{tim\_tuan\_tu(a, 7)}$. Hàm trả về gì và thực hiện bao nhiêu phép so sánh $\texttt{a[i] == x}$?`,
      table: {
        head: ["i", "0", "1", "2", "3", "4"],
        rows: [
          ["a[i]", "12", "5", "8", "20", "7"],
          ["a[i] == 7?", "Sai", "Sai", "Sai", "Sai", "Đúng"],
        ],
      },
      steps: [
        r`$i = 0, 1, 2, 3$: các phần tử 12, 5, 8, 20 đều khác 7, vòng lặp đi tiếp. Đã có 4 phép so sánh.`,
        r`$i = 4$: $\texttt{a[4]}$ bằng 7. Đây là phép so sánh thứ 5, điều kiện đúng.`,
        r`Hàm chạy $\texttt{return 4}$ và dừng luôn, không xét phần tử 15.`,
        r`Kết quả: trả về 4, sau 5 phép so sánh.`,
      ],
    },
    {
      type: "example",
      q: r`Vẫn với dãy trên, chương trình sau in ra gì? Hàm đã thực hiện bao nhiêu phép so sánh?`,
      figure: code(`a = [12, 5, 8, 20, 7, 15]
k = tim_tuan_tu(a, 10)
if k == -1:
    print("Không tìm thấy")
else:
    print("Ở vị trí", k)`),
      steps: [
        r`Số 10 không có trong dãy, nên vòng lặp so sánh 10 với cả 6 phần tử, lần nào cũng sai.`,
        r`Vòng lặp kết thúc, hàm chạy $\texttt{return -1}$. Đây là trường hợp xấu nhất: 6 phép so sánh, bằng số phần tử.`,
        { text: r`$\texttt{k}$ bằng $-1$, chương trình in ra:`, figure: output(`Không tìm thấy`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho $\texttt{a = [9, 4, 13, 4, 8, 21]}$. Lời gọi $\texttt{tim\_tuan\_tu(a, 4)}$ trả về gì?`,
      options: [r`3`, r`2`, r`1`, r`$-1$`],
      answer: 2,
      steps: [
        r`$i = 0$: 9 khác 4. $i = 1$: $\texttt{a[1]}$ bằng 4.`,
        r`Hàm chạy $\texttt{return 1}$ và dừng ngay, không xét đến số 4 thứ hai ở chỉ số 3.`,
        r`Kết quả: 1, vị trí xuất hiện đầu tiên.`,
      ],
    },
    {
      kind: "choice",
      q: r`Với dãy $\texttt{a = [9, 4, 13, 4, 8, 21]}$, lời gọi $\texttt{tim\_tuan\_tu(a, 8)}$ thực hiện bao nhiêu phép so sánh $\texttt{a[i] == x}$?`,
      options: [r`5`, r`4`, r`6`, r`1`],
      answer: 0,
      steps: [
        r`Số 8 ở chỉ số 4.`,
        r`Hàm so sánh 8 với các phần tử ở chỉ số 0, 1, 2, 3 (đều sai), rồi chỉ số 4 (đúng).`,
        r`Tổng cộng $4 + 1 = 5$ phép so sánh.`,
      ],
    },
    {
      kind: "tf",
      q: r`Dùng hàm $\texttt{tim\_tuan\_tu}$ ở trên để tìm trong một dãy gồm 100 số nguyên chưa được sắp xếp.`,
      statements: [
        {
          text: r`Trường hợp tốt nhất chỉ cần 1 phép so sánh.`,
          answer: true,
          explain: r`Nếu $x$ chính là phần tử đầu tiên, lần so sánh đầu tiên đã đúng và hàm dừng ngay.`,
        },
        {
          text: r`Phải sắp xếp dãy trước thì mới dùng được tìm kiếm tuần tự.`,
          answer: false,
          explain: r`Tìm kiếm tuần tự xét lần lượt mọi phần tử, không cần biết thứ tự của chúng, nên dùng được cho dãy chưa sắp xếp.`,
        },
        {
          text: r`Nếu $x$ không có trong dãy, hàm thực hiện 99 phép so sánh rồi trả về $-1$.`,
          answer: false,
          explain: r`Phải so sánh $x$ với cả 100 phần tử mới biết chắc $x$ không có. Hàm thực hiện 100 phép so sánh.`,
        },
        {
          text: r`Nếu $x$ ở chỉ số 39 thì hàm thực hiện 40 phép so sánh.`,
          answer: true,
          explain: r`Hàm so sánh với các chỉ số từ 0 đến 39, tức $39 + 1 = 40$ phần tử.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hàm sau đếm số lần $x$ xuất hiện trong dãy. Gọi hàm với một dãy 50 phần tử, trong đó $x$ xuất hiện 3 lần. Hàm thực hiện bao nhiêu phép so sánh $\texttt{v == x}$?`,
      figure: code(`def dem(a, x):
    d = 0
    for v in a:
        if v == x:
            d += 1
    return d`),
      options: [r`3`, r`47`, r`Tuỳ vị trí của x`, r`50`],
      answer: 3,
      explain: r`Hàm này không có lệnh dừng sớm: muốn đếm đủ phải xét mọi phần tử. Vì vậy nó luôn thực hiện đúng 50 phép so sánh, dù $x$ ở đâu và xuất hiện bao nhiêu lần.`,
    },
    {
      kind: "short",
      q: r`Dãy $\texttt{a}$ có 25 phần tử, không có phần tử nào bằng 0. Lời gọi $\texttt{tim\_tuan\_tu(a, 0)}$ thực hiện bao nhiêu phép so sánh $\texttt{a[i] == x}$?`,
      answer: "25",
      explain: r`0 không có trong dãy, nên hàm phải so sánh với cả 25 phần tử rồi mới trả về $-1$. Đây là trường hợp xấu nhất.`,
    },
  ],
};

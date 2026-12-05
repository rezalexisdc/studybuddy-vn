// Tin học 11, chủ đề 6 (Khoa học máy tính): Độ phức tạp thời gian của thuật toán.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Độ phức tạp thời gian của thuật toán",
  goals: [
    r`Hiểu thời gian chạy của thuật toán được ước lượng bằng số phép toán cơ bản, theo kích thước dữ liệu $n$.`,
    r`Biết kí hiệu O lớn và các độ phức tạp thường gặp: $O(1)$, $O(\log n)$, $O(n)$, $O(n^2)$.`,
    r`Đếm được số lần lặp của một đoạn chương trình và suy ra độ phức tạp.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao không đo bằng giây?" },
    {
      type: "text",
      text: r`Cùng một chương trình chạy trên máy mạnh nhanh hơn trên máy yếu, nên số giây không phản ánh đúng thuật toán. Người ta đếm số phép toán cơ bản (so sánh, gán, cộng...) mà thuật toán thực hiện, và xem số đó tăng thế nào khi kích thước dữ liệu $n$ tăng.`,
    },
    {
      type: "key",
      title: "Kí hiệu O lớn",
      text: r`Khi số phép toán là một biểu thức như $3n^2 + 5n + 2$, ta chỉ giữ số hạng tăng nhanh nhất và bỏ hằng số nhân: độ phức tạp là $O(n^2)$. Các mức thường gặp, từ nhanh đến chậm: $O(1)$ (hằng số), $O(\log n)$ (lôgarit), $O(n)$ (tuyến tính), $O(n \log n)$, $O(n^2)$ (bình phương).`,
    },
    {
      type: "table",
      table: {
        head: ["Thuật toán", "Độ phức tạp (trường hợp xấu nhất)"],
        rows: [
          ["Lấy phần tử a[i] của danh sách", r`$O(1)$`],
          ["Tìm kiếm nhị phân", r`$O(\log n)$`],
          ["Tìm kiếm tuần tự, tính tổng dãy", r`$O(n)$`],
          ["Sắp xếp chọn, nổi bọt, chèn", r`$O(n^2)$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ví dụ với $n = 1000$: thuật toán $O(n)$ làm cỡ 1000 phép toán, $O(n^2)$ làm cỡ một triệu phép toán, còn $O(\log n)$ chỉ cỡ 10 phép toán. Khi $n$ lớn, khác biệt này quyết định chương trình chạy trong tích tắc hay mất hàng giờ.`,
    },
    {
      type: "example",
      q: r`Với $n = 5$, đoạn chương trình sau tăng biến $\texttt{dem}$ bao nhiêu lần? Độ phức tạp theo $n$ là gì?`,
      figure: code(`dem = 0
for i in range(n):
    for j in range(i, n):
        dem += 1`),
      steps: [
        r`Với mỗi $i$, vòng trong chạy $j$ từ $i$ đến $n - 1$, tức $n - i$ lần.`,
        r`$n = 5$: $i = 0$ chạy 5 lần, $i = 1$ chạy 4, $i = 2$ chạy 3, $i = 3$ chạy 2, $i = 4$ chạy 1.`,
        r`Tổng $5 + 4 + 3 + 2 + 1 = 15$ lần.`,
        r`Tổng quát: $n + (n-1) + \dots + 1 = \dfrac{n(n+1)}{2} = \dfrac{n^2}{2} + \dfrac{n}{2}$. Giữ số hạng lớn nhất, bỏ hằng số: $O(n^2)$.`,
      ],
    },
    {
      type: "example",
      q: r`Đoạn chương trình sau chạy vòng lặp bao nhiêu lần khi $n = 100$? Độ phức tạp là gì?`,
      figure: code(`dem = 0
while n > 1:
    n = n // 2
    dem += 1`),
      steps: [
        r`Mỗi vòng, $n$ giảm một nửa (lấy phần nguyên).`,
        r`$100 \to 50 \to 25 \to 12 \to 6 \to 3 \to 1$: 6 vòng thì $n = 1$ và dừng.`,
        r`Số vòng xấp xỉ $\log_2 n$ ($\log_2 100 \approx 6{,}6$).`,
        r`Độ phức tạp $O(\log n)$, giống tìm kiếm nhị phân: mỗi bước loại đi một nửa.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một thuật toán thực hiện $2n^2 + 100n + 7$ phép toán. Độ phức tạp thời gian là`,
      options: [r`$O(n)$`, r`$O(n^2)$`, r`$O(100n)$`, r`$O(1)$`],
      answer: 1,
      explain: r`Khi $n$ lớn, $2n^2$ áp đảo các số hạng khác. Bỏ hằng số nhân 2: $O(n^2)$.`,
    },
    {
      kind: "choice",
      q: r`Đoạn chương trình gồm hai vòng lặp nối tiếp (không lồng nhau), mỗi vòng chạy $n$ lần. Độ phức tạp là`,
      figure: code(`for i in range(n):
    dem += 1
for j in range(n):
    dem += 1`),
      options: [r`$O(n^2)$`, r`$O(\log n)$`, r`$O(1)$`, r`$O(n)$`],
      answer: 3,
      explain: r`Tổng số lần lặp là $n + n = 2n$. Bỏ hằng số 2: $O(n)$. Chỉ khi hai vòng lồng nhau mới thành $n \cdot n = n^2$.`,
    },
    {
      kind: "choice",
      q: r`Dãy có một triệu phần tử đã sắp xếp. Tìm kiếm nhị phân cần khoảng bao nhiêu lần so sánh trong trường hợp xấu nhất?`,
      options: [r`Khoảng 20`, r`Khoảng 1000`, r`Khoảng 500 nghìn`, r`Khoảng một triệu`],
      answer: 0,
      steps: [
        r`Mỗi lần so sánh, tìm kiếm nhị phân loại đi một nửa số phần tử.`,
        r`$2^{20} = 1\,048\,576$, lớn hơn một triệu một chút.`,
        r`Vậy chỉ cần khoảng 20 lần chia đôi là còn 1 phần tử: khoảng 20 lần so sánh.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bạn Nam có hai chương trình giải cùng một bài toán: chương trình A có độ phức tạp $O(n)$, chương trình B có độ phức tạp $O(n^2)$.`,
      statements: [
        {
          text: r`Khi $n$ tăng gấp 10 lần, thời gian chạy của B tăng khoảng 100 lần.`,
          answer: true,
          explain: r`$(10n)^2 = 100n^2$: số phép toán tăng khoảng 100 lần.`,
        },
        {
          text: r`Khi $n$ tăng gấp 10 lần, thời gian chạy của A tăng khoảng 100 lần.`,
          answer: false,
          explain: r`A là $O(n)$, số phép toán tăng tỉ lệ thuận với $n$: khoảng 10 lần.`,
        },
        {
          text: r`Với dữ liệu rất lớn, nên chọn chương trình A.`,
          answer: true,
          explain: r`Khi $n$ lớn, $n^2$ lớn hơn $n$ rất nhiều, nên A nhanh hơn hẳn.`,
        },
        {
          text: r`Độ phức tạp thay đổi khi chạy chương trình trên một máy tính mạnh hơn.`,
          answer: false,
          explain: r`Độ phức tạp là tính chất của thuật toán (số phép toán theo $n$), không phụ thuộc vào máy. Máy mạnh hơn chỉ làm mỗi phép toán nhanh hơn.`,
        },
      ],
    },
  ],
};

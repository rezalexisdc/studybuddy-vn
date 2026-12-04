// Tin học 11, chủ đề 6 (Khoa học máy tính): Thuật toán sắp xếp chọn.
import { code } from "../code.js";
const r = String.raw;

const chuongTrinh = `def sap_xep_chon(a):
    n = len(a)
    for i in range(n - 1):
        m = i
        for j in range(i + 1, n):
            if a[j] < a[m]:
                m = j
        if m != i:
            a[i], a[m] = a[m], a[i]`;

export default {
  title: "Thuật toán sắp xếp chọn",
  goals: [
    r`Hiểu ý tưởng sắp xếp chọn: mỗi lượt chọn phần tử nhỏ nhất của phần chưa sắp xếp và đưa về đầu.`,
    r`Viết được thuật toán bằng Python và chạy tay được trên một dãy cụ thể.`,
    r`Đếm được số phép so sánh và số lần đổi chỗ.`,
  ],
  blocks: [
    { type: "heading", text: "Ý tưởng" },
    {
      type: "text",
      text: r`Chia dãy thành hai phần: phần đầu đã sắp xếp (ban đầu rỗng) và phần sau chưa sắp xếp. Ở lượt thứ $i$ (tính từ 0), tìm vị trí $m$ của phần tử nhỏ nhất trong đoạn từ $a[i]$ đến cuối dãy, rồi đổi chỗ $a[i]$ với $a[m]$. Sau lượt đó, phần đã sắp xếp dài thêm một phần tử. Với dãy $n$ phần tử cần $n - 1$ lượt.`,
    },
    { type: "figure", svg: code(chuongTrinh), caption: "Sắp xếp chọn, tăng dần" },
    {
      type: "key",
      title: "Đếm phép toán",
      text: r`Lượt $i$ so sánh $n - 1 - i$ lần, nên tổng số phép so sánh luôn là $(n-1) + (n-2) + \dots + 1 = \dfrac{n(n-1)}{2}$, dù dãy ban đầu thế nào. Mỗi lượt đổi chỗ nhiều nhất một lần, nên tổng số lần đổi chỗ không quá $n - 1$. Độ phức tạp thời gian là $O(n^2)$.`,
    },
    {
      type: "example",
      q: r`Chạy tay sắp xếp chọn trên dãy $\texttt{a = [5, 2, 8, 1, 4]}$. Ghi dãy sau mỗi lượt, đếm số phép so sánh và số lần đổi chỗ.`,
      steps: [
        r`Lượt $i = 0$: nhỏ nhất trong cả dãy là 1 (vị trí 3). Đổi $a[0]$ với $a[3]$: $\texttt{[1, 2, 8, 5, 4]}$. 4 phép so sánh.`,
        r`Lượt $i = 1$: nhỏ nhất trong $\texttt{[2, 8, 5, 4]}$ là 2, đã ở đúng chỗ ($m = i$), không đổi: $\texttt{[1, 2, 8, 5, 4]}$. 3 phép so sánh.`,
        r`Lượt $i = 2$: nhỏ nhất trong $\texttt{[8, 5, 4]}$ là 4 (vị trí 4). Đổi $a[2]$ với $a[4]$: $\texttt{[1, 2, 4, 5, 8]}$. 2 phép so sánh.`,
        r`Lượt $i = 3$: so sánh 5 với 8, 5 đã nhỏ nhất, không đổi. 1 phép so sánh.`,
        r`Kết quả $\texttt{[1, 2, 4, 5, 8]}$. Tổng $4 + 3 + 2 + 1 = 10$ phép so sánh, 2 lần đổi chỗ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Sắp xếp chọn (tăng dần) dãy $\texttt{[3, 9, 6, 2]}$. Dãy sau lượt thứ nhất là`,
      options: [r`$\texttt{[2, 9, 6, 3]}$`, r`$\texttt{[3, 6, 9, 2]}$`, r`$\texttt{[2, 3, 9, 6]}$`, r`$\texttt{[2, 3, 6, 9]}$`],
      answer: 0,
      steps: [
        r`Lượt thứ nhất tìm phần tử nhỏ nhất của cả dãy: 2, ở vị trí 3.`,
        r`Đổi chỗ $a[0] = 3$ với $a[3] = 2$.`,
        r`Các phần tử khác giữ nguyên chỗ: $\texttt{[2, 9, 6, 3]}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Sắp xếp chọn một dãy 8 phần tử bằng chương trình trong bài thì thực hiện bao nhiêu phép so sánh $\texttt{a[j] < a[m]}$?`,
      answer: "28",
      steps: [r`Số phép so sánh là $\dfrac{n(n-1)}{2}$ với $n = 8$.`, r`$\dfrac{8 \cdot 7}{2} = 28$.`],
    },
    {
      kind: "choice",
      q: r`Muốn chương trình trong bài sắp xếp giảm dần, cần sửa dòng nào?`,
      options: [
        r`Dòng 3 thành $\texttt{for i in range(n):}$`,
        r`Dòng 4 thành $\texttt{m = 0}$`,
        r`Dòng 6 thành $\texttt{if a[j] > a[m]:}$`,
        r`Dòng 9 thành $\texttt{a[m], a[i] = a[i], a[i]}$`,
      ],
      answer: 2,
      explain: r`Để xếp giảm dần, mỗi lượt cần chọn phần tử lớn nhất thay vì nhỏ nhất, nên chỉ cần đổi phép so sánh ở dòng 6 thành dấu lớn hơn.`,
    },
    {
      kind: "tf",
      q: r`Chạy chương trình sắp xếp chọn trong bài trên dãy $\texttt{[3, 9, 6, 2]}$.`,
      statements: [
        {
          text: r`Sau lượt thứ hai, dãy là $\texttt{[2, 3, 6, 9]}$.`,
          answer: true,
          steps: [
            r`Sau lượt 1: $\texttt{[2, 9, 6, 3]}$.`,
            r`Lượt 2 tìm nhỏ nhất trong $\texttt{[9, 6, 3]}$: là 3 ở vị trí 3. Đổi với $a[1] = 9$.`,
            r`Dãy thành $\texttt{[2, 3, 6, 9]}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Thuật toán thực hiện tất cả 6 phép so sánh.`,
          answer: true,
          explain: r`$n = 4$: $3 + 2 + 1 = 6$ phép so sánh.`,
        },
        {
          text: r`Thuật toán đổi chỗ 3 lần.`,
          answer: false,
          explain: r`Lượt 1 đổi (3 với 2), lượt 2 đổi (9 với 3). Lượt 3 thấy 6 đã nhỏ nhất trong $\texttt{[6, 9]}$ nên không đổi. Tổng 2 lần.`,
        },
        {
          text: r`Nếu dãy ban đầu đã được sắp xếp tăng dần thì số phép so sánh giảm còn 3.`,
          answer: false,
          explain: r`Sắp xếp chọn luôn duyệt hết phần chưa sắp xếp để tìm phần tử nhỏ nhất, nên vẫn là 6 phép so sánh. Chỉ số lần đổi chỗ giảm về 0.`,
        },
      ],
    },
  ],
};

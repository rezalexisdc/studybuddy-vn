// Tin học 11, chủ đề 6 (Khoa học máy tính): Thuật toán sắp xếp nổi bọt.
import { code } from "../code.js";
const r = String.raw;

const chuongTrinh = `def noi_bot(a):
    n = len(a)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]`;

export default {
  title: "Thuật toán sắp xếp nổi bọt",
  goals: [
    r`Hiểu ý tưởng sắp xếp nổi bọt: so sánh từng cặp kề nhau, đổi chỗ nếu sai thứ tự.`,
    r`Chạy tay được thuật toán, ghi dãy sau mỗi lượt.`,
    r`Đếm được số phép so sánh và số lần đổi chỗ; so sánh với sắp xếp chọn.`,
  ],
  blocks: [
    { type: "heading", text: "Ý tưởng" },
    {
      type: "text",
      text: r`Đi từ đầu dãy, so sánh hai phần tử kề nhau $a[j]$ và $a[j+1]$; nếu $a[j] > a[j+1]$ thì đổi chỗ. Hết một lượt, phần tử lớn nhất của đoạn đang xét "nổi" về cuối, giống bọt khí nổi lên mặt nước. Lượt sau không cần xét phần tử cuối đó nữa, nên vòng trong ngắn dần.`,
    },
    { type: "figure", svg: code(chuongTrinh), caption: "Sắp xếp nổi bọt, tăng dần" },
    {
      type: "key",
      title: "Đếm phép toán",
      text: r`Lượt $i$ (từ 0) so sánh $n - 1 - i$ cặp, nên chương trình trên luôn làm $\dfrac{n(n-1)}{2}$ phép so sánh. Số lần đổi chỗ bằng số cặp phần tử đứng sai thứ tự trong dãy ban đầu: 0 nếu dãy đã sắp xếp, nhiều nhất $\dfrac{n(n-1)}{2}$ nếu dãy xếp ngược. Độ phức tạp $O(n^2)$.`,
    },
    {
      type: "example",
      q: r`Chạy tay sắp xếp nổi bọt trên dãy $\texttt{[7, 3, 9, 1]}$. Ghi dãy sau mỗi lượt và đếm số lần đổi chỗ.`,
      steps: [
        r`Lượt 1 ($j = 0, 1, 2$): 7 > 3 đổi: $\texttt{[3, 7, 9, 1]}$. 7 < 9 giữ. 9 > 1 đổi: $\texttt{[3, 7, 1, 9]}$. Có 2 lần đổi; 9 đã về cuối.`,
        r`Lượt 2 ($j = 0, 1$): 3 < 7 giữ. 7 > 1 đổi: $\texttt{[3, 1, 7, 9]}$. 1 lần đổi.`,
        r`Lượt 3 ($j = 0$): 3 > 1 đổi: $\texttt{[1, 3, 7, 9]}$. 1 lần đổi.`,
        r`Kết quả $\texttt{[1, 3, 7, 9]}$. Tổng $3 + 2 + 1 = 6$ phép so sánh, $2 + 1 + 1 = 4$ lần đổi chỗ.`,
      ],
    },
    {
      type: "text",
      text: r`Cải tiến hay dùng: nếu trong một lượt không có lần đổi chỗ nào thì dãy đã sắp xếp xong, có thể dừng sớm (dùng một biến cờ). Với dãy gần như đã sắp xếp, cải tiến này tiết kiệm rất nhiều phép so sánh.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Sắp xếp nổi bọt tăng dần dãy $\texttt{[4, 1, 5, 2, 3]}$. Dãy sau lượt thứ nhất là`,
      options: [r`$\texttt{[1, 4, 5, 2, 3]}$`, r`$\texttt{[1, 2, 3, 4, 5]}$`, r`$\texttt{[1, 4, 2, 3, 5]}$`, r`$\texttt{[1, 4, 2, 5, 3]}$`],
      answer: 2,
      steps: [
        r`4 > 1: đổi, $\texttt{[1, 4, 5, 2, 3]}$.`,
        r`4 < 5: giữ.`,
        r`5 > 2: đổi, $\texttt{[1, 4, 2, 5, 3]}$.`,
        r`5 > 3: đổi, $\texttt{[1, 4, 2, 3, 5]}$. Hết lượt 1, số lớn nhất 5 đã về cuối.`,
      ],
    },
    {
      kind: "short",
      q: r`Chương trình trong bài sắp xếp dãy $\texttt{[4, 1, 5, 2, 3]}$ thì đổi chỗ tất cả bao nhiêu lần?`,
      answer: "5",
      steps: [
        r`Lượt 1 đổi 3 lần, được $\texttt{[1, 4, 2, 3, 5]}$.`,
        r`Lượt 2: 1 < 4 giữ; 4 > 2 đổi; 4 > 3 đổi. Được $\texttt{[1, 2, 3, 4, 5]}$, 2 lần.`,
        r`Lượt 3 và 4 không đổi lần nào.`,
        r`Tổng $3 + 2 = 5$ lần. (Cũng bằng số cặp sai thứ tự ban đầu: (4,1), (4,2), (4,3), (5,2), (5,3).)`,
      ],
    },
    {
      kind: "choice",
      q: r`Với dãy đã sắp xếp tăng dần $\texttt{[1, 2, 3, 4]}$, chương trình trong bài (không có cải tiến dừng sớm) thực hiện bao nhiêu phép so sánh?`,
      options: [r`0`, r`3`, r`4`, r`6`],
      answer: 3,
      explain: r`Chương trình không dừng sớm nên vẫn chạy đủ 3 lượt: $3 + 2 + 1 = 6$ phép so sánh, nhưng không đổi chỗ lần nào.`,
    },
    {
      kind: "tf",
      q: r`So sánh sắp xếp nổi bọt (chương trình trong bài) và sắp xếp chọn trên cùng một dãy $n$ phần tử.`,
      statements: [
        {
          text: r`Cả hai đều thực hiện $\dfrac{n(n-1)}{2}$ phép so sánh.`,
          answer: true,
          explain: r`Cả hai đều có vòng trong chạy $n-1$, $n-2$, ..., 1 lần.`,
        },
        {
          text: r`Sắp xếp nổi bọt luôn đổi chỗ ít lần hơn sắp xếp chọn.`,
          answer: false,
          explain: r`Sắp xếp chọn đổi chỗ nhiều nhất $n - 1$ lần, còn nổi bọt có thể đổi tới $\dfrac{n(n-1)}{2}$ lần (dãy xếp ngược). Thường nổi bọt đổi chỗ nhiều hơn.`,
        },
        {
          text: r`Sau lượt đầu tiên của sắp xếp nổi bọt tăng dần, phần tử lớn nhất nằm ở cuối dãy.`,
          answer: true,
          explain: r`Phần tử lớn nhất thắng mọi phép so sánh với phần tử kề sau nên bị đẩy dần về cuối trong lượt đầu.`,
        },
        {
          text: r`Đổi điều kiện ở dòng 5 thành $\texttt{a[j] < a[j + 1]}$ thì dãy được sắp xếp tăng dần nhanh hơn.`,
          answer: false,
          explain: r`Đổi dấu thì thuật toán đổi chỗ khi phần tử trước nhỏ hơn phần tử sau, nên dãy được sắp xếp giảm dần.`,
        },
      ],
    },
  ],
};

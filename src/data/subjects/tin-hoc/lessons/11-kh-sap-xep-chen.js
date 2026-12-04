// Tin học 11, chủ đề 6 (Khoa học máy tính): Thuật toán sắp xếp chèn.
import { code } from "../code.js";
const r = String.raw;

const ham = `def sap_xep_chen(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key`;

export default {
  title: "Thuật toán sắp xếp chèn",
  goals: [
    r`Hiểu ý tưởng của sắp xếp chèn: chèn từng phần tử vào đúng chỗ trong phần đã sắp xếp.`,
    r`Viết được thuật toán bằng Python và giải thích từng dòng.`,
    r`Ghi được trạng thái của dãy sau mỗi lượt, đếm số phép so sánh và số lần dịch chuyển.`,
  ],
  blocks: [
    { type: "heading", text: "Ý tưởng" },
    {
      type: "text",
      text: r`Hãy nghĩ đến cách xếp bài trên tay. Mỗi lần rút thêm một lá, ta trượt nó sang trái qua những lá lớn hơn, đến khi gặp lá không lớn hơn nó thì đặt xuống. Phần bài trên tay luôn được xếp đúng thứ tự.`,
    },
    {
      type: "key",
      title: "Sắp xếp chèn (tăng dần)",
      text: r`Coi phần tử đầu tiên là một dãy con đã sắp xếp. Ở lượt $i$ (với $i$ từ 1 đến $n - 1$), lấy $\texttt{key = a[i]}$, dịch các phần tử lớn hơn $\texttt{key}$ trong dãy con sang phải một ô, rồi đặt $\texttt{key}$ vào ô trống. Sau lượt $i$, đoạn từ $\texttt{a[0]}$ đến $\texttt{a[i]}$ đã được sắp xếp. Dãy $n$ phần tử cần $n - 1$ lượt.`,
    },
    {
      type: "figure",
      svg: code(ham),
      caption: r`Hàm sắp xếp ngay trên mảng a, không tạo mảng mới`,
    },
    {
      type: "list",
      items: [
        r`Dòng 3: lưu phần tử cần chèn vào $\texttt{key}$, vì ô $\texttt{a[i]}$ sắp bị ghi đè.`,
        r`Dòng 5: lặp khi còn phần tử bên trái ($\texttt{j >= 0}$) và phần tử đó lớn hơn $\texttt{key}$.`,
        r`Dòng 6: dịch $\texttt{a[j]}$ sang phải một ô. Dòng 7: xét tiếp phần tử bên trái.`,
        r`Dòng 8: vòng $\texttt{while}$ dừng thì $\texttt{a[j + 1]}$ là chỗ trống, đặt $\texttt{key}$ vào đó.`,
      ],
    },
    {
      type: "text",
      text: r`Trong bài này, một phép so sánh là một lần kiểm tra $\texttt{a[j] > key}$. Khi $\texttt{j}$ đã bằng $-1$ thì $\texttt{and}$ dừng ngay ở $\texttt{j >= 0}$, không so sánh nữa. Một lần dịch chuyển là một lần chạy dòng 6.`,
    },
    {
      type: "example",
      q: r`Sắp xếp dãy $\texttt{a = [5, 2, 8, 1, 6]}$ bằng hàm trên. Ghi dãy sau mỗi lượt, số phép so sánh và số lần dịch chuyển.`,
      table: {
        head: ["Lượt i", "key", "Dãy sau lượt", "So sánh", "Dịch chuyển"],
        rows: [
          ["1", "2", r`$\texttt{[2, 5, 8, 1, 6]}$`, "1", "1"],
          ["2", "8", r`$\texttt{[2, 5, 8, 1, 6]}$`, "1", "0"],
          ["3", "1", r`$\texttt{[1, 2, 5, 8, 6]}$`, "3", "3"],
          ["4", "6", r`$\texttt{[1, 2, 5, 6, 8]}$`, "2", "1"],
        ],
      },
      steps: [
        r`Lượt 1, $\texttt{key = 2}$: 5 > 2 nên dịch 5 sang phải; $\texttt{j}$ thành $-1$, dừng. Đặt 2 vào đầu: $\texttt{[2, 5, 8, 1, 6]}$. 1 so sánh, 1 dịch chuyển.`,
        r`Lượt 2, $\texttt{key = 8}$: 5 > 8 sai, dừng ngay. 8 giữ nguyên chỗ: $\texttt{[2, 5, 8, 1, 6]}$. 1 so sánh, 0 dịch chuyển.`,
        r`Lượt 3, $\texttt{key = 1}$: 8, 5, 2 đều lớn hơn 1, cả ba bị dịch sang phải; $\texttt{j}$ thành $-1$, dừng. Được $\texttt{[1, 2, 5, 8, 6]}$. 3 so sánh, 3 dịch chuyển.`,
        r`Lượt 4, $\texttt{key = 6}$: 8 > 6 nên dịch 8; 5 > 6 sai, dừng. Đặt 6 sau 5: $\texttt{[1, 2, 5, 6, 8]}$. 2 so sánh, 1 dịch chuyển.`,
        r`Tổng cộng 4 lượt, $1 + 1 + 3 + 2 = 7$ phép so sánh và $1 + 0 + 3 + 1 = 5$ lần dịch chuyển.`,
      ],
    },
    { type: "heading", text: "Trường hợp tốt nhất và xấu nhất" },
    {
      type: "table",
      table: {
        head: ["Dãy ban đầu", "Mỗi lượt", "Tổng số phép so sánh", "Tổng số dịch chuyển"],
        rows: [
          ["Đã tăng dần (tốt nhất)", "1 so sánh, không dịch", r`$n - 1$`, "0"],
          ["Giảm dần (xấu nhất)", r`Lượt $i$: $i$ so sánh, $i$ dịch`, r`$1 + 2 + \dots + (n - 1) = \dfrac{n(n - 1)}{2}$`, r`$\dfrac{n(n - 1)}{2}$`],
        ],
      },
    },
    {
      type: "example",
      q: r`Dùng hàm trên với dãy $\texttt{[5, 4, 3, 2, 1]}$ và với dãy $\texttt{[1, 2, 3, 4, 5]}$. Mỗi trường hợp có bao nhiêu phép so sánh?`,
      steps: [
        r`Dãy giảm dần: ở lượt $i$, $\texttt{key}$ nhỏ hơn mọi phần tử đứng trước nên phải so sánh và dịch cả $i$ phần tử.`,
        r`Các lượt lần lượt có 1, 2, 3, 4 phép so sánh. Tổng $1 + 2 + 3 + 4 = 10 = \dfrac{5 \cdot 4}{2}$ phép so sánh, và cũng 10 lần dịch chuyển.`,
        r`Dãy đã tăng dần: mỗi lượt chỉ 1 phép so sánh (phần tử đứng trước không lớn hơn $\texttt{key}$), không dịch gì.`,
        r`Tổng $5 - 1 = 4$ phép so sánh, 0 lần dịch chuyển. Sắp xếp chèn chạy rất nhanh trên dãy đã gần như sắp xếp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dùng sắp xếp chèn tăng dần với dãy $\texttt{[6, 1, 4, 2]}$. Dãy sau lượt 2 ($i = 2$) là gì?`,
      options: [r`$\texttt{[1, 6, 4, 2]}$`, r`$\texttt{[1, 4, 6, 2]}$`, r`$\texttt{[1, 2, 4, 6]}$`, r`$\texttt{[1, 4, 2, 6]}$`],
      answer: 1,
      steps: [
        r`Lượt 1, $\texttt{key = 1}$: 6 > 1, dịch 6, đặt 1 vào đầu: $\texttt{[1, 6, 4, 2]}$.`,
        r`Lượt 2, $\texttt{key = 4}$: 6 > 4, dịch 6; 1 > 4 sai, dừng. Đặt 4 sau 1: $\texttt{[1, 4, 6, 2]}$.`,
        r`Số 2 chưa được xét, nó chỉ được chèn ở lượt 3.`,
      ],
    },
    {
      kind: "choice",
      q: r`Dùng hàm $\texttt{sap\_xep\_chen}$ ở trên với dãy $\texttt{[3, 8, 5, 1]}$. Tổng số phép so sánh $\texttt{a[j] > key}$ là bao nhiêu?`,
      options: [r`4`, r`3`, r`6`, r`5`],
      answer: 2,
      steps: [
        r`Lượt 1, $\texttt{key = 8}$: 3 > 8 sai, dừng. 1 so sánh. Dãy $\texttt{[3, 8, 5, 1]}$.`,
        r`Lượt 2, $\texttt{key = 5}$: 8 > 5 đúng (dịch), 3 > 5 sai. 2 so sánh. Dãy $\texttt{[3, 5, 8, 1]}$.`,
        r`Lượt 3, $\texttt{key = 1}$: 8, 5, 3 đều lớn hơn 1, dịch cả ba, $\texttt{j}$ thành $-1$ thì dừng. 3 so sánh. Dãy $\texttt{[1, 3, 5, 8]}$.`,
        r`Tổng $1 + 2 + 3 = 6$ phép so sánh.`,
      ],
    },
    {
      kind: "tf",
      q: r`Dùng hàm $\texttt{sap\_xep\_chen}$ ở trên với dãy $\texttt{a = [8, 3, 6, 2, 9]}$.`,
      statements: [
        {
          text: r`Sau lượt 1, dãy là $\texttt{[3, 8, 6, 2, 9]}$.`,
          answer: true,
          explain: r`$\texttt{key = 3}$, 8 > 3 nên 8 dịch sang phải, 3 được đặt vào đầu dãy.`,
        },
        {
          text: r`Sau lượt 2, dãy là $\texttt{[2, 3, 6, 8, 9]}$.`,
          answer: false,
          steps: [
            r`Lượt 2, $\texttt{key = 6}$: 8 > 6 nên dịch 8; 3 > 6 sai, dừng. Dãy là $\texttt{[3, 6, 8, 2, 9]}$.`,
            r`Số 2 chỉ được chèn lên đầu ở lượt 3, khi đó dãy mới là $\texttt{[2, 3, 6, 8, 9]}$.`,
          ],
        },
        {
          text: r`Ở lượt 4 ($\texttt{key = 9}$), chỉ có 1 phép so sánh và không phần tử nào bị dịch chuyển.`,
          answer: true,
          explain: r`Trước lượt 4, dãy là $\texttt{[2, 3, 6, 8, 9]}$. Phép so sánh 8 > 9 sai ngay, nên vòng $\texttt{while}$ dừng và 9 giữ nguyên chỗ.`,
        },
        {
          text: r`Dãy đã sắp xếp tăng dần là trường hợp xấu nhất của sắp xếp chèn.`,
          answer: false,
          explain: r`Đó là trường hợp tốt nhất: mỗi lượt chỉ 1 phép so sánh, không phải dịch. Trường hợp xấu nhất là dãy giảm dần.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Dùng hàm $\texttt{sap\_xep\_chen}$ với dãy giảm dần $\texttt{[6, 5, 4, 3, 2, 1]}$. Tổng số phép so sánh $\texttt{a[j] > key}$ là bao nhiêu?`,
      options: [r`15`, r`36`, r`5`, r`30`],
      answer: 0,
      steps: [
        r`Dãy giảm dần là trường hợp xấu nhất: ở lượt $i$, $\texttt{key}$ phải so sánh với cả $i$ phần tử đứng trước.`,
        r`Có 5 lượt, với 1, 2, 3, 4, 5 phép so sánh.`,
        r`Tổng $1 + 2 + 3 + 4 + 5 = 15 = \dfrac{6 \cdot 5}{2}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong hàm $\texttt{sap\_xep\_chen}$, nếu đổi điều kiện ở dòng 5 thành $\texttt{while j >= 0 and a[j] < key:}$ thì hàm làm gì?`,
      options: [
        r`Vẫn sắp xếp tăng dần`,
        r`Báo lỗi vì chỉ số âm`,
        r`Không thay đổi dãy`,
        r`Sắp xếp giảm dần`,
      ],
      answer: 3,
      explain: r`Bây giờ các phần tử nhỏ hơn $\texttt{key}$ bị dịch sang phải, nên số lớn được đưa lên trước. Ví dụ $\texttt{[4, 9, 3, 7, 1]}$ trở thành $\texttt{[9, 7, 4, 3, 1]}$: dãy được sắp xếp giảm dần.`,
    },
  ],
};

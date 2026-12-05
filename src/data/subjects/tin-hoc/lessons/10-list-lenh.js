// Tin học 10, chủ đề 5 (chung): Một số lệnh làm việc với danh sách.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Một số lệnh làm việc với danh sách",
  goals: [
    r`Dùng được các lệnh thêm, chèn, xoá phần tử: $\texttt{append}$, $\texttt{insert}$, $\texttt{remove}$, $\texttt{pop}$, $\texttt{del}$, $\texttt{clear}$.`,
    r`Dùng $\texttt{in}$, $\texttt{index}$, $\texttt{count}$, $\texttt{sort}$, $\texttt{reverse}$ và các hàm $\texttt{len}$, $\texttt{sum}$, $\texttt{max}$, $\texttt{min}$.`,
    r`Theo dõi đúng danh sách thay đổi qua một chuỗi lệnh.`,
  ],
  blocks: [
    {
      type: "table",
      table: {
        head: ["Lệnh", "Tác dụng", "Ví dụ với b = [3, 1, 4]"],
        rows: [
          [r`$\texttt{b.append(x)}$`, "Thêm x vào cuối", r`$\texttt{b.append(1)}$ cho [3, 1, 4, 1]`],
          [r`$\texttt{b.insert(i, x)}$`, "Chèn x vào trước vị trí i", r`$\texttt{b.insert(1, 5)}$ cho [3, 5, 1, 4]`],
          [r`$\texttt{b.remove(x)}$`, "Xoá phần tử bằng x đầu tiên gặp", r`$\texttt{b.remove(4)}$ cho [3, 1]`],
          [r`$\texttt{b.pop()}$`, "Xoá và trả về phần tử cuối", "Trả về 4, b còn [3, 1]"],
          [r`$\texttt{del b[i]}$`, "Xoá phần tử ở chỉ số i", r`$\texttt{del b[0]}$ cho [1, 4]`],
          [r`$\texttt{b.clear()}$`, "Xoá hết phần tử", "[]"],
          [r`$\texttt{b.index(x)}$`, "Chỉ số của x đầu tiên", r`$\texttt{b.index(4)}$ là 2`],
          [r`$\texttt{b.count(x)}$`, "Số lần x xuất hiện", r`$\texttt{b.count(1)}$ là 1`],
          [r`$\texttt{b.sort()}$, $\texttt{b.reverse()}$`, "Sắp xếp tăng dần; đảo ngược thứ tự", "[1, 3, 4]; [4, 1, 3]"],
        ],
      },
    },
    {
      type: "key",
      title: "Chú ý",
      text: r`$\texttt{remove}$ xoá theo giá trị, $\texttt{del}$ và $\texttt{pop(i)}$ xoá theo chỉ số. $\texttt{remove}$ hay $\texttt{index}$ với giá trị không có trong danh sách sẽ báo lỗi, nên kiểm tra trước bằng $\texttt{x in b}$. Các lệnh dạng $\texttt{b.sort()}$ sửa trực tiếp danh sách và không trả về danh sách mới.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`b = [3, 1, 4]
b.append(1)
b.insert(1, 5)
b.remove(1)
print(b)`),
      steps: [
        r`$\texttt{append(1)}$: $\texttt{[3, 1, 4, 1]}$.`,
        r`$\texttt{insert(1, 5)}$ chèn 5 vào vị trí 1: $\texttt{[3, 5, 1, 4, 1]}$.`,
        r`$\texttt{remove(1)}$ chỉ xoá số 1 đầu tiên gặp (ở chỉ số 2): $\texttt{[3, 5, 4, 1]}$.`,
        { text: r`In ra:`, figure: output(`[3, 5, 4, 1]`) },
      ],
    },
    {
      type: "example",
      q: r`Tạo danh sách bình phương các số từ 1 đến 5 bằng $\texttt{append}$. Chương trình in ra gì?`,
      figure: code(`g = []
for i in range(1, 6):
    g.append(i * i)
print(g, sum(g))`),
      steps: [
        r`Bắt đầu với danh sách rỗng.`,
        r`Mỗi vòng thêm $i^2$ vào cuối: 1, 4, 9, 16, 25.`,
        r`Tổng $1 + 4 + 9 + 16 + 25 = 55$.`,
        { text: r`In ra:`, figure: output(`[1, 4, 9, 16, 25] 55`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho $\texttt{c = [2, 4, 6, 8]}$. Sau lệnh $\texttt{del c[1]}$, danh sách $\texttt{c}$ là`,
      options: [r`[4, 6, 8]`, r`[2, 6, 8]`, r`[2, 4, 8]`, r`[1, 2, 4, 6, 8]`],
      answer: 1,
      explain: r`$\texttt{del c[1]}$ xoá phần tử ở chỉ số 1, tức số 4.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`h = [4, 1, 3]
h.sort()
h.reverse()
print(h)`),
      options: [r`[1, 3, 4]`, r`[3, 1, 4]`, r`[4, 3, 1]`, r`[4, 1, 3]`],
      answer: 2,
      steps: [r`Sau $\texttt{sort()}$: $\texttt{[1, 3, 4]}$.`, r`Sau $\texttt{reverse()}$: $\texttt{[4, 3, 1]}$.`],
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`d = [1, 2, 3]
e = d
e.append(4)
print(d)`),
      options: [r`[1, 2, 3]`, r`[4]`, r`Báo lỗi`, r`[1, 2, 3, 4]`],
      answer: 3,
      explain: r`Lệnh $\texttt{e = d}$ không tạo danh sách mới: $\texttt{e}$ và $\texttt{d}$ cùng chỉ tới một danh sách. Thêm vào $\texttt{e}$ thì $\texttt{d}$ cũng thấy phần tử mới. Muốn có bản sao riêng, dùng $\texttt{e = d.copy()}$.`,
    },
    {
      kind: "tf",
      q: r`Cho $\texttt{a = [5, 3, 5, 7]}$.`,
      statements: [
        { text: r`$\texttt{a.count(5)}$ bằng 2.`, answer: true, explain: r`Số 5 xuất hiện ở chỉ số 0 và 2.` },
        { text: r`Sau $\texttt{a.remove(5)}$, danh sách là $\texttt{[3, 7]}$.`, answer: false, explain: r`$\texttt{remove}$ chỉ xoá số 5 đầu tiên: còn $\texttt{[3, 5, 7]}$.` },
        { text: r`$\texttt{a.pop()}$ trả về 7.`, answer: true, explain: r`$\texttt{pop()}$ không có tham số xoá và trả về phần tử cuối.` },
        { text: r`$\texttt{a.index(9)}$ trả về $-1$ vì không có 9.`, answer: false, explain: r`$\texttt{index}$ với giá trị không có trong danh sách gây lỗi ValueError, không trả về $-1$.` },
      ],
    },
  ],
};

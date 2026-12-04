// Tin học 10, chủ đề 5 (chung): Kiểu dữ liệu danh sách.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Kiểu dữ liệu danh sách",
  goals: [
    r`Tạo được danh sách và truy cập phần tử bằng chỉ số (kể cả chỉ số âm).`,
    r`Thay đổi giá trị phần tử, lấy độ dài bằng $\texttt{len}$.`,
    r`Duyệt danh sách bằng $\texttt{for}$ để tính tổng, đếm, tìm giá trị.`,
  ],
  blocks: [
    { type: "heading", text: "Danh sách là gì?" },
    {
      type: "text",
      text: r`Danh sách (list) lưu nhiều giá trị trong một biến, viết trong cặp ngoặc vuông, cách nhau bởi dấu phẩy: $\texttt{a = [5, 8, 2, 9, 4]}$. Các phần tử được đánh chỉ số từ 0. Danh sách có thể chứa số, xâu, thậm chí lẫn nhiều kiểu, và thay đổi được sau khi tạo.`,
    },
    {
      type: "table",
      table: {
        head: ["Biểu thức (a = [5, 8, 2, 9, 4])", "Kết quả", "Giải thích"],
        rows: [
          [r`$\texttt{a[0]}$`, "5", "Phần tử đầu tiên có chỉ số 0"],
          [r`$\texttt{a[4]}$, $\texttt{a[-1]}$`, "4", "Phần tử cuối: chỉ số len(a) - 1, hoặc -1"],
          [r`$\texttt{len(a)}$`, "5", "Số phần tử"],
          [r`$\texttt{a[1:3]}$`, "[8, 2]", "Lát cắt: chỉ số 1 đến trước 3"],
          [r`$\texttt{a[5]}$`, "Lỗi IndexError", "Không có chỉ số 5"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Chỉ số chạy từ 0 đến $\texttt{len(a) - 1}$. Gán $\texttt{a[i] = gia\_tri}$ để sửa phần tử. Hai cách duyệt: theo giá trị $\texttt{for x in a:}$ (chỉ đọc), hoặc theo chỉ số $\texttt{for i in range(len(a)):}$ (đọc và sửa được $\texttt{a[i]}$). Toán tử $\texttt{in}$ kiểm tra một giá trị có trong danh sách không.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`a = [5, 8, 2, 9, 4]
a[2] = 7
s = 0
for x in a:
    if x % 2 == 0:
        s += x
print(a, s)`),
      steps: [
        r`Dòng 2 sửa phần tử chỉ số 2 (giá trị 2) thành 7: $\texttt{a = [5, 8, 7, 9, 4]}$.`,
        r`Vòng lặp cộng các phần tử chẵn: 8 và 4.`,
        r`$s = 8 + 4 = 12$. (Số 2 đã bị thay bằng 7 nên không được cộng.)`,
        { text: r`Chương trình in ra:`, figure: output(`[5, 8, 7, 9, 4] 12`) },
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau chia mỗi phần tử cho 10 (lấy nguyên). Kết quả là gì?`,
      figure: code(`l = [10, 20, 30, 40]
for i in range(len(l)):
    l[i] = l[i] // 10
print(l)`),
      steps: [
        r`$\texttt{len(l) = 4}$, nên $i$ chạy 0, 1, 2, 3.`,
        r`Mỗi vòng sửa trực tiếp $\texttt{l[i]}$: 10 thành 1, 20 thành 2, 30 thành 3, 40 thành 4.`,
        { text: r`In ra:`, figure: output(`[1, 2, 3, 4]`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho $\texttt{a = [3, 6, 9, 12, 15]}$. $\texttt{a[-2]}$ có giá trị nào?`,
      options: [r`6`, r`12`, r`9`, r`15`],
      answer: 1,
      explain: r`Chỉ số âm đếm từ cuối: $\texttt{a[-1] = 15}$, $\texttt{a[-2] = 12}$.`,
    },
    {
      kind: "choice",
      q: r`Cho $\texttt{a = [3, 6, 9, 12, 15]}$. Lệnh $\texttt{print(a[1:4])}$ in ra`,
      options: [r`[3, 6, 9, 12]`, r`[6, 9, 12, 15]`, r`[3, 6, 9]`, r`[6, 9, 12]`],
      answer: 3,
      explain: r`Lát cắt lấy chỉ số 1, 2, 3 (dừng trước 4): 6, 9, 12.`,
    },
    {
      kind: "choice",
      q: r`Cho $\texttt{f = [1, 2] * 2 + [3]}$. Phát biểu nào đúng?`,
      options: [r`$\texttt{len(f)}$ bằng 5`, r`$\texttt{f}$ là $\texttt{[2, 4, 3]}$`, r`$\texttt{3 in f}$ là False`, r`Lệnh bị lỗi`],
      answer: 0,
      steps: [
        r`$\texttt{[1, 2] * 2}$ lặp danh sách 2 lần: $\texttt{[1, 2, 1, 2]}$ (không nhân từng phần tử).`,
        r`Nối thêm $\texttt{[3]}$: $\texttt{[1, 2, 1, 2, 3]}$, có 5 phần tử và có chứa 3.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho $\texttt{diem = [7, 9, 5, 8]}$.`,
      statements: [
        { text: r`$\texttt{diem[4]}$ cho giá trị 8.`, answer: false, explain: r`Chỉ số lớn nhất là 3, $\texttt{diem[3] = 8}$. $\texttt{diem[4]}$ gây lỗi IndexError.` },
        { text: r`Sau lệnh $\texttt{diem[0] = 10}$, danh sách là $\texttt{[10, 9, 5, 8]}$.`, answer: true, explain: r`Gán vào chỉ số 0 thay phần tử đầu tiên.` },
        { text: r`Vòng lặp $\texttt{for x in diem: x = x + 1}$ làm mọi phần tử tăng 1.`, answer: false, explain: r`$\texttt{x}$ chỉ là bản sao giá trị của từng phần tử; gán cho $\texttt{x}$ không làm thay đổi danh sách. Phải dùng $\texttt{diem[i] = diem[i] + 1}$ với vòng lặp theo chỉ số.` },
        { text: r`$\texttt{sum(diem) / len(diem)}$ cho điểm trung bình 7.25.`, answer: true, explain: r`Tổng $7 + 9 + 5 + 8 = 29$, chia 4 được 7.25.` },
      ],
    },
  ],
};

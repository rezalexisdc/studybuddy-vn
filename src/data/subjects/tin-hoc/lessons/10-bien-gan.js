// Tin học 10, chủ đề 5 (chung): Biến, lệnh gán và các phép toán.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Biến, lệnh gán và các phép toán",
  goals: [
    r`Đặt tên biến đúng quy tắc và dùng lệnh gán để lưu, thay đổi giá trị.`,
    r`Dùng đúng các phép toán số học, đặc biệt $\texttt{//}$, $\texttt{\%}$, $\texttt{**}$ và các phép so sánh.`,
    r`Chạy tay được một đoạn chương trình gồm nhiều lệnh gán liên tiếp.`,
  ],
  blocks: [
    { type: "heading", text: "Biến và lệnh gán" },
    {
      type: "text",
      text: r`Biến là một tên dùng để lưu một giá trị trong bộ nhớ. Lệnh gán có dạng $\texttt{ten\_bien = bieu\_thuc}$ (tên biến, dấu bằng, biểu thức): máy tính tính giá trị biểu thức bên phải trước, rồi gán kết quả cho biến bên trái. Gán lại thì giá trị cũ bị thay bằng giá trị mới. Trong Python không cần khai báo kiểu: biến có kiểu của giá trị đang lưu ($\texttt{int}$, $\texttt{float}$, $\texttt{str}$, $\texttt{bool}$).`,
    },
    {
      type: "key",
      title: "Quy tắc đặt tên biến",
      text: r`Chỉ gồm chữ cái tiếng Anh, chữ số và dấu gạch dưới; không bắt đầu bằng chữ số; không chứa dấu cách; không trùng từ khoá ($\texttt{if}$, $\texttt{for}$, $\texttt{while}$...). Python phân biệt chữ hoa, chữ thường: $\texttt{Diem}$ và $\texttt{diem}$ là hai biến khác nhau. Ví dụ đúng: $\texttt{diem\_tb}$, $\texttt{x1}$. Ví dụ sai: $\texttt{1x}$, $\texttt{diem tb}$, $\texttt{for}$.`,
    },
    { type: "heading", text: "Các phép toán" },
    {
      type: "table",
      table: {
        head: ["Phép toán", "Ý nghĩa", "Ví dụ", "Kết quả"],
        rows: [
          [r`$\texttt{+ - *}$`, "Cộng, trừ, nhân", r`$\texttt{4 * 3}$`, "12"],
          [r`$\texttt{/}$`, "Chia, luôn cho số thực", r`$\texttt{17 / 4}$`, "4.25"],
          [r`$\texttt{//}$`, "Chia lấy phần nguyên", r`$\texttt{17 // 5}$`, "3"],
          [r`$\texttt{\%}$`, "Chia lấy phần dư", r`$\texttt{17 \% 5}$`, "2"],
          [r`$\texttt{**}$`, "Luỹ thừa", r`$\texttt{2 ** 5}$`, "32"],
          [r`$\texttt{== != < > <= >=}$`, "So sánh, cho True hoặc False", r`$\texttt{3 != 4}$`, "True"],
        ],
      },
    },
    {
      type: "key",
      title: "Thứ tự thực hiện",
      text: r`Trong ngoặc trước; rồi $\texttt{**}$; rồi $\texttt{* / // \%}$ (từ trái sang phải); rồi $\texttt{+ -}$; cuối cùng là phép so sánh. Lệnh gán rút gọn: $\texttt{s += 3}$ nghĩa là $\texttt{s = s + 3}$; tương tự $\texttt{-=}$, $\texttt{*=}$.`,
    },
    {
      type: "example",
      q: r`Biểu thức $\texttt{10 - 4 * 2 + 9 // 2}$ có giá trị bao nhiêu?`,
      steps: [
        r`Nhân và chia lấy nguyên làm trước: $\texttt{4 * 2 = 8}$, $\texttt{9 // 2 = 4}$.`,
        r`Biểu thức thành $10 - 8 + 4$.`,
        r`Cộng trừ từ trái sang phải: $10 - 8 = 2$, rồi $2 + 4 = 6$.`,
        r`Giá trị là 6.`,
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`a = 7
b = 3
a = a + b
b = a - b
a = a - b
print(a, b)`),
      steps: [
        r`Dòng 1, 2: $a = 7$, $b = 3$.`,
        r`Dòng 3: $a = 7 + 3 = 10$ ($b$ vẫn 3).`,
        r`Dòng 4: $b = 10 - 3 = 7$.`,
        r`Dòng 5: $a = 10 - 7 = 3$.`,
        { text: r`Chương trình in ra (hai giá trị đã đổi chỗ cho nhau):`, figure: output(`3 7`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tên biến nào sau đây hợp lệ trong Python?`,
      options: [r`$\texttt{2diem}$`, r`$\texttt{diem tin}$`, r`$\texttt{while}$`, r`$\texttt{diem\_tin2}$`],
      answer: 3,
      explain: r`$\texttt{2diem}$ bắt đầu bằng chữ số, $\texttt{diem tin}$ có dấu cách, $\texttt{while}$ là từ khoá. Chỉ $\texttt{diem\_tin2}$ hợp lệ.`,
    },
    {
      kind: "choice",
      q: r`Lệnh $\texttt{print(17 // 5, 17 \% 5)}$ in ra`,
      options: [r`3 2`, r`3.4 2`, r`2 3`, r`3 0.4`],
      answer: 0,
      explain: r`17 chia 5 được 3, dư 2. $\texttt{//}$ cho phần nguyên 3, $\texttt{\%}$ cho phần dư 2.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra giá trị nào?`,
      figure: code(`s = 5
s += 3
s *= 2
s -= 1
print(s)`),
      options: [r`9`, r`13`, r`15`, r`16`],
      answer: 2,
      steps: [r`$s = 5$, rồi $s = 5 + 3 = 8$.`, r`$s = 8 \cdot 2 = 16$.`, r`$s = 16 - 1 = 15$. In ra 15.`],
    },
    {
      kind: "tf",
      q: r`Cho $\texttt{x = 23}$. Xét các biểu thức Python sau.`,
      statements: [
        { text: r`$\texttt{x \% 2 == 1}$ có giá trị True.`, answer: true, explain: r`23 chia 2 dư 1, nên phép so sánh đúng: True. Đây là cách kiểm tra số lẻ.` },
        { text: r`$\texttt{x / 5}$ có giá trị 4.`, answer: false, explain: r`Phép $\texttt{/}$ luôn cho số thực: $23 / 5 = 4.6$. Phần nguyên 4 là kết quả của $\texttt{x // 5}$.` },
        { text: r`$\texttt{x // 10 + x \% 10}$ có giá trị 5.`, answer: true, explain: r`$\texttt{x // 10 = 2}$ (chữ số hàng chục), $\texttt{x \% 10 = 3}$ (chữ số hàng đơn vị). Tổng $2 + 3 = 5$.` },
        { text: r`$\texttt{2 ** 3 * 2}$ có giá trị 64.`, answer: false, explain: r`Luỹ thừa làm trước: $2^3 = 8$, rồi $8 \cdot 2 = 16$.` },
      ],
    },
  ],
};

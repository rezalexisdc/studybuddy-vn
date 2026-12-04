// Tin học 10, chủ đề 5 (chung): Lệnh vào ra và chuyển đổi kiểu dữ liệu.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Lệnh vào ra và chuyển đổi kiểu dữ liệu",
  goals: [
    r`Dùng $\texttt{input}$ để nhập dữ liệu từ bàn phím và $\texttt{print}$ để đưa kết quả ra màn hình.`,
    r`Biết $\texttt{input}$ luôn trả về xâu, và chuyển kiểu bằng $\texttt{int}$, $\texttt{float}$, $\texttt{str}$.`,
    r`Dùng được tham số $\texttt{sep}$ và $\texttt{end}$ của $\texttt{print}$.`,
  ],
  blocks: [
    { type: "heading", text: "Lệnh print" },
    {
      type: "text",
      text: r`$\texttt{print}$ in ra các giá trị, cách nhau bởi một dấu cách, rồi xuống dòng. Tham số $\texttt{sep}$ đổi kí tự ngăn cách, $\texttt{end}$ đổi kí tự in ở cuối (mặc định là xuống dòng).`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`print("Tong:", 3 + 4)
print(1, 2, 3, sep="-")
print("A", end="")
print("B")`),
      steps: [
        r`Dòng 1: biểu thức được tính trước, in $\texttt{Tong: 7}$ (có dấu cách giữa hai giá trị).`,
        r`Dòng 2: ngăn cách bằng dấu gạch: $\texttt{1-2-3}$.`,
        r`Dòng 3: in A nhưng không xuống dòng vì $\texttt{end=""}$, nên dòng 4 in B ngay sau A.`,
        { text: r`Kết quả:`, figure: output(`Tong: 7
1-2-3
AB`) },
      ],
    },
    { type: "heading", text: "Lệnh input và chuyển kiểu" },
    {
      type: "key",
      title: "input luôn trả về xâu",
      text: r`$\texttt{x = input("Nhap x: ")}$ in lời nhắc, chờ người dùng gõ rồi nhấn Enter, và gán cho $x$ một xâu. Muốn tính toán phải đổi kiểu: $\texttt{int(input())}$ cho số nguyên, $\texttt{float(input())}$ cho số thực. $\texttt{str(12)}$ đổi số thành xâu "12". $\texttt{int(3.9)}$ bỏ phần thập phân, cho 3. $\texttt{int("3.5")}$ báo lỗi vì "3.5" không phải số nguyên.`,
    },
    {
      type: "example",
      q: r`Người dùng nhập 5 rồi 3. Chương trình sau in ra gì?`,
      figure: code(`a = input("Nhap a: ")
b = input("Nhap b: ")
print(a + b)
print(int(a) + int(b))`),
      steps: [
        r`$a$ là xâu "5", $b$ là xâu "3".`,
        r`$\texttt{a + b}$ nối hai xâu: "53".`,
        r`$\texttt{int(a) + int(b)}$ cộng hai số: 8.`,
        { text: r`Hai dòng kết quả (sau các lời nhắc):`, figure: output(`53
8`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Lệnh nào nhập một số thực từ bàn phím và gán cho biến $\texttt{d}$ để dùng tính toán?`,
      options: [r`$\texttt{d = input()}$`, r`$\texttt{d = int(input())}$`, r`$\texttt{d = float(input())}$`, r`$\texttt{input(d)}$`],
      answer: 2,
      explain: r`$\texttt{input()}$ trả về xâu; bọc bằng $\texttt{float}$ để có số thực. $\texttt{int}$ sẽ báo lỗi nếu người dùng gõ 7.5.`,
    },
    {
      kind: "choice",
      q: r`Lệnh $\texttt{print(int("12") * 2, str(12) * 2)}$ in ra`,
      options: [r`24 24`, r`1212 24`, r`24 1212`, r`Báo lỗi`],
      answer: 2,
      explain: r`$\texttt{int("12") * 2}$ là phép nhân số: 24. $\texttt{str(12) * 2}$ lặp xâu "12" hai lần: "1212".`,
    },
    {
      kind: "choice",
      q: r`Lệnh $\texttt{print("2026", "12", "05", sep="/")}$ in ra`,
      options: [r`2026/12/05`, r`2026 12 05`, r`2026/ 12/ 05`, r`/2026/12/05/`],
      answer: 0,
      explain: r`$\texttt{sep="/"}$ thay dấu cách giữa các giá trị bằng dấu gạch chéo.`,
    },
    {
      kind: "tf",
      q: r`Xét các lệnh chuyển kiểu trong Python.`,
      statements: [
        { text: r`$\texttt{int(3.9)}$ cho 4.`, answer: false, explain: r`$\texttt{int}$ bỏ phần thập phân chứ không làm tròn: cho 3. Muốn làm tròn dùng $\texttt{round(3.9)}$.` },
        { text: r`$\texttt{float("2")}$ cho 2.0.`, answer: true, explain: r`Xâu "2" đổi thành số thực 2.0.` },
        { text: r`$\texttt{int("3.5")}$ cho 3.`, answer: false, explain: r`"3.5" không viết được dưới dạng số nguyên nên báo lỗi ValueError. Có thể dùng $\texttt{int(float("3.5"))}$.` },
        { text: r`Nếu người dùng nhập 7.5, $\texttt{d = float(input())}$ rồi $\texttt{print(d * 2)}$ in ra 15.0.`, answer: true, explain: r`$d = 7.5$ là số thực, $7.5 \cdot 2 = 15.0$.` },
      ],
    },
  ],
};

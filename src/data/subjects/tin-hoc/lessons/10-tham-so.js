// Tin học 10, chủ đề 5 (chung): Tham số của hàm.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Tham số của hàm",
  goals: [
    r`Phân biệt tham số (khi định nghĩa) và đối số (giá trị truyền vào khi gọi).`,
    r`Dùng tham số có giá trị mặc định và truyền đối số theo tên.`,
    r`Biết điều gì xảy ra khi hàm gán lại tham số, và khi hàm sửa một danh sách được truyền vào.`,
  ],
  blocks: [
    { type: "heading", text: "Tham số và đối số" },
    {
      type: "text",
      text: r`Trong $\texttt{def tinh(a, b):}$, $\texttt{a}$ và $\texttt{b}$ là tham số: tên đại diện cho dữ liệu hàm cần. Khi gọi $\texttt{tinh(3, 2)}$, các giá trị 3 và 2 là đối số, được gán cho tham số theo đúng thứ tự: $a = 3$, $b = 2$. Số đối số phải khớp số tham số, trừ những tham số có giá trị mặc định.`,
    },
    {
      type: "key",
      title: "Giá trị mặc định và gọi theo tên",
      text: r`$\texttt{def tinh(a, b=2):}$ cho phép gọi $\texttt{tinh(3)}$, khi đó $b$ lấy giá trị mặc định 2. Có thể truyền theo tên, không cần đúng thứ tự: $\texttt{tinh(b=1, a=5)}$. Tham số có mặc định phải đứng sau tham số không có mặc định. Hàm có thể trả về nhiều giá trị: $\texttt{return a + b, a - b}$.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`def tinh(a, b=2):
    return a ** b

print(tinh(3), tinh(2, 3), tinh(b=1, a=5))`),
      steps: [
        r`$\texttt{tinh(3)}$: $a = 3$, $b$ mặc định 2, trả về $3^2 = 9$.`,
        r`$\texttt{tinh(2, 3)}$: $a = 2$, $b = 3$, trả về $2^3 = 8$.`,
        r`$\texttt{tinh(b=1, a=5)}$: truyền theo tên, $a = 5$, $b = 1$, trả về 5.`,
        { text: r`In ra:`, figure: output(`9 8 5`) },
      ],
    },
    { type: "heading", text: "Hàm có làm thay đổi biến bên ngoài không?" },
    {
      type: "list",
      items: [
        r`Gán lại tham số bên trong hàm ($\texttt{n = n * 10}$) không làm thay đổi biến dùng làm đối số ở ngoài.`,
        r`Nhưng nếu đối số là danh sách và hàm sửa chính danh sách đó ($\texttt{append}$, gán $\texttt{ds[i]}$), thay đổi được thấy cả ở ngoài, vì tham số và biến bên ngoài cùng chỉ tới một danh sách.`,
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`def g(n):
    n = n * 10
    return n

def doi(ds):
    ds.append(0)

x = 5
lst = [1]
y = g(x)
doi(lst)
print(x, y, lst)`),
      steps: [
        r`$\texttt{g(x)}$: tham số $n$ nhận 5, gán lại $n = 50$ chỉ trong hàm, trả về 50. Biến $x$ ở ngoài vẫn là 5.`,
        r`$\texttt{doi(lst)}$: $\texttt{ds}$ và $\texttt{lst}$ cùng là một danh sách; $\texttt{append(0)}$ sửa danh sách đó thành $\texttt{[1, 0]}$.`,
        { text: r`In ra:`, figure: output(`5 50 [1, 0]`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Với $\texttt{def tong\_hieu(a, b): return a + b, a - b}$, lệnh $\texttt{t, h = tong\_hieu(7, 3)}$ cho kết quả`,
      options: [r`t = 4, h = 10`, r`t = 10, h = 4`, r`t = 7, h = 3`, r`Báo lỗi vì hàm trả về 2 giá trị`],
      answer: 1,
      explain: r`Hàm trả về hai giá trị theo thứ tự $a + b = 10$ và $a - b = 4$, được gán lần lượt cho $t$ và $h$.`,
    },
    {
      kind: "choice",
      q: r`Với $\texttt{def tinh(a, b=2): return a ** b}$, lời gọi nào báo lỗi?`,
      options: [r`$\texttt{tinh(4)}$`, r`$\texttt{tinh(4, 0)}$`, r`$\texttt{tinh(a=4)}$`, r`$\texttt{tinh()}$`],
      answer: 3,
      explain: r`Tham số $a$ không có giá trị mặc định nên bắt buộc phải truyền. $\texttt{tinh()}$ thiếu $a$, báo lỗi TypeError.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`def tang(ds):
    for i in range(len(ds)):
        ds[i] = ds[i] + 1

a = [1, 2, 3]
tang(a)
print(a)`),
      options: [r`[1, 2, 3]`, r`[2, 3, 4]`, r`None`, r`[1, 2, 3, 1]`],
      answer: 1,
      explain: r`Hàm sửa trực tiếp từng phần tử của danh sách được truyền vào, nên danh sách $\texttt{a}$ bên ngoài thay đổi thành $\texttt{[2, 3, 4]}$.`,
    },
    {
      kind: "tf",
      q: r`Cho hàm $\texttt{def gia(don\_gia, so\_luong=1, giam=0): return don\_gia * so\_luong - giam}$.`,
      statements: [
        { text: r`$\texttt{gia(20000)}$ trả về 20000.`, answer: true, explain: r`$so\_luong = 1$, $giam = 0$ theo mặc định: $20000 \cdot 1 - 0$.` },
        { text: r`$\texttt{gia(20000, 3, 5000)}$ trả về 65000.`, answer: false, explain: r`$20000 \cdot 3 - 5000 = 55000$.` },
        { text: r`$\texttt{gia(10000, giam=2000)}$ trả về 8000.`, answer: true, explain: r`$so\_luong$ mặc định 1, $giam = 2000$: $10000 - 2000 = 8000$.` },
        { text: r`Trong lời gọi $\texttt{gia(5000, 2)}$, 5000 và 2 là các tham số của hàm.`, answer: false, explain: r`5000 và 2 là đối số (giá trị truyền vào). Tham số là các tên $\texttt{don\_gia}$, $\texttt{so\_luong}$, $\texttt{giam}$ trong dòng $\texttt{def}$.` },
      ],
    },
  ],
};

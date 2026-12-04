// Tin học 10, chủ đề 5 (chung): Phạm vi của biến.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Phạm vi của biến",
  goals: [
    r`Phân biệt biến cục bộ (tạo trong hàm) và biến toàn cục (tạo ngoài hàm).`,
    r`Dự đoán đúng giá trị in ra khi biến trong hàm và ngoài hàm trùng tên.`,
    r`Biết dùng $\texttt{global}$ khi thật sự cần sửa biến toàn cục trong hàm.`,
  ],
  blocks: [
    { type: "heading", text: "Biến cục bộ và biến toàn cục" },
    {
      type: "list",
      items: [
        r`Biến toàn cục: được gán ở ngoài mọi hàm, dùng được ở mọi nơi trong chương trình sau khi gán.`,
        r`Biến cục bộ: được gán bên trong một hàm (kể cả các tham số), chỉ tồn tại trong lúc hàm chạy; ra khỏi hàm thì không dùng được.`,
        r`Nếu trong hàm có lệnh gán cho tên $\texttt{n}$, thì $\texttt{n}$ là biến cục bộ của hàm, khác hẳn biến toàn cục $\texttt{n}$ dù trùng tên.`,
        r`Nếu hàm chỉ đọc (không gán) một tên, Python tìm biến toàn cục mang tên đó.`,
      ],
    },
    {
      type: "key",
      title: "Lệnh global",
      text: r`Muốn gán lại biến toàn cục bên trong hàm, khai báo $\texttt{global ten\_bien}$ ở đầu hàm. Tuy vậy nên hạn chế: tốt hơn là truyền dữ liệu qua tham số và lấy kết quả qua $\texttt{return}$, để hàm dễ hiểu và dễ kiểm thử.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`n = 10

def h1():
    n = 3
    return n

def h2():
    return n + 1

print(h1(), n, h2())`),
      steps: [
        r`$\texttt{h1}$ gán $n = 3$: đây là biến cục bộ của $\texttt{h1}$, trả về 3. Biến toàn cục $n$ không bị ảnh hưởng.`,
        r`$n$ ở ngoài vẫn là 10.`,
        r`$\texttt{h2}$ không gán $n$, chỉ đọc, nên dùng biến toàn cục: $10 + 1 = 11$.`,
        { text: r`In ra:`, figure: output(`3 10 11`) },
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`dem = 0

def tang():
    global dem
    dem += 1

tang()
tang()
print(dem)`),
      steps: [
        r`Nhờ $\texttt{global dem}$, lệnh $\texttt{dem += 1}$ trong hàm sửa biến toàn cục.`,
        r`Gọi hàm hai lần: $\texttt{dem}$ từ 0 lên 1 rồi 2.`,
        { text: r`In ra:`, figure: output(`2`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chương trình sau có lỗi ở dòng nào?`,
      figure: code(`def tinh():
    kq = 5 * 4
    return kq

tinh()
print(kq)`),
      options: [r`Dòng 2`, r`Dòng 3`, r`Dòng 5`, r`Dòng 6`],
      answer: 3,
      explain: r`$\texttt{kq}$ là biến cục bộ của hàm $\texttt{tinh}$, không tồn tại ở ngoài. Dòng 6 báo lỗi NameError. Cách đúng: $\texttt{kq = tinh()}$ rồi in.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`x = 1

def f(x):
    x = x + 5
    return x

y = f(x)
print(x, y)`),
      options: [r`1 6`, r`6 6`, r`1 1`, r`6 1`],
      answer: 0,
      steps: [
        r`Tham số $x$ của $\texttt{f}$ là biến cục bộ, nhận giá trị 1.`,
        r`Trong hàm $x = 6$, trả về 6, gán cho $y$.`,
        r`Biến toàn cục $x$ vẫn là 1. In ra $\texttt{1 6}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho chương trình sau.`,
      figure: code(`t = 100

def mua(gia):
    con = t - gia
    return con

print(mua(30), t)`),
      statements: [
        { text: r`Chương trình in ra $\texttt{70 100}$.`, answer: true, explain: r`Hàm đọc biến toàn cục $t = 100$, tính $100 - 30 = 70$. Không có lệnh gán $t$ nên $t$ vẫn 100.` },
        { text: r`$\texttt{gia}$ và $\texttt{con}$ là các biến cục bộ của hàm $\texttt{mua}$.`, answer: true, explain: r`Tham số và biến được gán trong hàm đều là biến cục bộ.` },
        { text: r`Thêm $\texttt{print(con)}$ ở cuối chương trình sẽ in ra 70.`, answer: false, explain: r`$\texttt{con}$ chỉ tồn tại trong lúc hàm chạy; ở ngoài hàm dùng $\texttt{con}$ sẽ báo lỗi NameError.` },
        { text: r`Nếu sửa dòng 4 thành $\texttt{t = t - gia}$ (không có global) thì chương trình vẫn chạy và in $\texttt{70 70}$.`, answer: false, explain: r`Có lệnh gán $t$ trong hàm nên $t$ thành biến cục bộ, nhưng lại được đọc trước khi gán: Python báo lỗi UnboundLocalError.` },
      ],
    },
  ],
};

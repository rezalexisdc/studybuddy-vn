// Tin học 11, chủ đề 6 (Khoa học máy tính): Thiết kế chương trình theo mô đun.
import { code, output } from "../code.js";
const r = String.raw;

const tamGiac = `import math

def la_tam_giac(a, b, c):
    return a+b > c and b+c > a and a+c > b

def chu_vi(a, b, c):
    return a + b + c

def dien_tich(a, b, c):
    p = chu_vi(a, b, c) / 2
    s = p * (p - a) * (p - b) * (p - c)
    return math.sqrt(s)

a, b, c = 3, 4, 5
if la_tam_giac(a, b, c):
    print(chu_vi(a, b, c))
    print(dien_tich(a, b, c))
else:
    print("Khong phai tam giac")`;

export default {
  title: "Thiết kế chương trình theo mô đun",
  goals: [
    r`Hiểu thế nào là thiết kế chương trình theo mô đun và lợi ích của cách làm này.`,
    r`Viết được hàm có tham số và giá trị trả về; phân biệt $\texttt{return}$ với $\texttt{print}$.`,
    r`Dùng được hàm của thư viện bằng $\texttt{import}$ và tái sử dụng hàm tự viết.`,
  ],
  blocks: [
    { type: "heading", text: "Mô đun là gì?" },
    {
      type: "text",
      text: r`Một chương trình lớn được chia thành nhiều phần nhỏ, mỗi phần làm một việc rõ ràng, có tên, nhận dữ liệu vào và trả kết quả ra. Mỗi phần như vậy gọi là một mô đun. Trong Python, mô đun nhỏ nhất là một hàm; nhiều hàm có thể gom vào một tệp $\texttt{.py}$, và tệp đó cũng gọi là một mô đun.`,
    },
    {
      type: "text",
      text: r`Cách làm này đi liền với phương pháp làm mịn dần: các bước lớn tìm được khi làm mịn thường trở thành các hàm.`,
    },
    {
      type: "key",
      title: "Lợi ích của thiết kế theo mô đun",
      text: r`Dễ viết: mỗi lần chỉ nghĩ về một việc nhỏ. Dễ kiểm thử: thử riêng từng hàm. Dễ sửa: lỗi ở đâu sửa trong hàm đó. Tái sử dụng: viết một lần, gọi nhiều lần, dùng lại ở chương trình khác. Dễ làm việc nhóm: mỗi người viết một mô đun.`,
    },
    { type: "heading", text: "Hàm: tham số và giá trị trả về" },
    {
      type: "list",
      items: [
        r`Định nghĩa hàm bằng $\texttt{def ten\_ham(tham\_so):}$, thân hàm thụt vào.`,
        r`Tham số là tên đặt cho dữ liệu vào. Khi gọi hàm, giá trị truyền vào (đối số) được gán cho tham số theo thứ tự.`,
        r`$\texttt{return}$ trả kết quả về chỗ gọi hàm và kết thúc hàm. Hàm không có $\texttt{return}$ trả về giá trị đặc biệt $\texttt{None}$.`,
        r`$\texttt{print}$ chỉ in ra màn hình, không trả giá trị nào cho chỗ gọi. Muốn dùng kết quả để tính tiếp, phải dùng $\texttt{return}$.`,
        r`Biến tạo trong hàm (kể cả tham số) là biến cục bộ: chỉ tồn tại trong hàm, gán lại nó không làm thay đổi biến cùng tên bên ngoài.`,
      ],
    },
    { type: "heading", text: "Dùng thư viện: import" },
    {
      type: "text",
      text: r`Python có sẵn nhiều mô đun (thư viện chuẩn). $\texttt{import math}$ nạp mô đun $\texttt{math}$, rồi gọi hàm bằng tên mô đun, dấu chấm, tên hàm: $\texttt{math.sqrt(16)}$ cho $\texttt{4.0}$. Viết $\texttt{from math import sqrt}$ thì gọi thẳng $\texttt{sqrt(16)}$. Mô đun $\texttt{random}$ có $\texttt{randint(1, 6)}$ cho một số nguyên ngẫu nhiên từ 1 đến 6.`,
    },
    {
      type: "text",
      text: r`Hàm tự viết cũng dùng lại được như thế: lưu các hàm vào tệp $\texttt{hinh.py}$, rồi ở tệp khác cùng thư mục viết $\texttt{import hinh}$ và gọi $\texttt{hinh.chu\_vi(3, 4, 5)}$.`,
    },
    {
      type: "example",
      q: r`Chương trình sau gồm ba hàm và phần chương trình chính. Nó in ra gì? Hàm nào được tái sử dụng?`,
      figure: code(tamGiac),
      steps: [
        r`Dòng 1 nạp mô đun $\texttt{math}$ để dùng hàm căn bậc hai $\texttt{math.sqrt}$.`,
        r`Chương trình chính (dòng 14 trở đi) gán $a = 3$, $b = 4$, $c = 5$ rồi gọi $\texttt{la\_tam\_giac}$: $3 + 4 > 5$, $4 + 5 > 3$, $3 + 5 > 4$ đều đúng, hàm trả về $\texttt{True}$.`,
        r`$\texttt{chu\_vi(3, 4, 5)}$ trả về 12, dòng 16 in $\texttt{12}$.`,
        r`$\texttt{dien\_tich}$ gọi lại $\texttt{chu\_vi}$ để tính nửa chu vi $p = 6$, rồi $s = 6 \cdot 3 \cdot 2 \cdot 1 = 36$ và trả về $\sqrt{36}$, in $\texttt{6.0}$.`,
        { text: r`Kết quả in ra màn hình:`, figure: output(`12
6.0`) },
        r`Hàm $\texttt{chu\_vi}$ được gọi hai lần: một lần ở chương trình chính, một lần trong $\texttt{dien\_tich}$. Viết một lần, dùng nhiều chỗ: đó là tái sử dụng.`,
      ],
    },
    {
      type: "example",
      q: r`Đoạn chương trình sau in ra gì?`,
      figure: code(`def tang(x):
    x = x + 1
    return x

a = 5
b = tang(a)
print(a, b)`),
      steps: [
        r`Gọi $\texttt{tang(a)}$: tham số $\texttt{x}$ nhận giá trị 5.`,
        r`Trong hàm, $\texttt{x}$ thành 6 và được trả về, gán cho $\texttt{b}$.`,
        r`$\texttt{x}$ là biến cục bộ của hàm, gán lại $\texttt{x}$ không làm $\texttt{a}$ đổi: $\texttt{a}$ vẫn là 5.`,
        r`Chương trình in $\texttt{5 6}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đoạn chương trình sau in ra gì?`,
      figure: code(`def binh_phuong(x):
    print(x * x)

y = binh_phuong(3)
print(y)`),
      options: [r`$\texttt{9}$ rồi $\texttt{9}$`, r`$\texttt{9}$ rồi $\texttt{None}$`, r`Chỉ một dòng $\texttt{9}$`, r`Báo lỗi`],
      answer: 1,
      steps: [
        r`Dòng 4 gọi $\texttt{binh\_phuong(3)}$: trong hàm, dòng 2 in $\texttt{9}$.`,
        r`Hàm không có $\texttt{return}$ nên trả về $\texttt{None}$, gán cho $\texttt{y}$.`,
        r`Dòng 5 in $\texttt{None}$. Kết quả: $\texttt{9}$ rồi $\texttt{None}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đầu chương trình có dòng $\texttt{from math import sqrt}$. Cách viết nào tính đúng căn bậc hai của 25?`,
      options: [r`$\texttt{math.sqrt(25)}$`, r`$\texttt{math(sqrt(25))}$`, r`$\texttt{sqrt(25)}$`, r`$\texttt{import sqrt(25)}$`],
      answer: 2,
      explain: r`Lệnh $\texttt{from math import sqrt}$ chỉ đưa tên $\texttt{sqrt}$ vào chương trình, không đưa tên $\texttt{math}$. Vì vậy gọi thẳng $\texttt{sqrt(25)}$ được $\texttt{5.0}$, còn $\texttt{math.sqrt(25)}$ báo lỗi NameError.`,
    },
    {
      kind: "tf",
      q: r`Xét chương trình tam giác trong ví dụ 1 của bài.`,
      statements: [
        {
          text: r`$\texttt{la\_tam\_giac(1, 2, 3)}$ trả về $\texttt{False}$.`,
          answer: true,
          explain: r`$1 + 2 > 3$ sai (vì $3 > 3$ sai), nên biểu thức $\texttt{and}$ cho $\texttt{False}$: ba đoạn 1, 2, 3 không tạo thành tam giác.`,
        },
        {
          text: r`$\texttt{dien\_tich(5, 5, 6)}$ trả về $\texttt{12.0}$.`,
          answer: true,
          steps: [
            r`Nửa chu vi $p = 16 : 2 = 8$.`,
            r`$s = 8 \cdot 3 \cdot 3 \cdot 2 = 144$.`,
            r`$\sqrt{144} = 12$, hàm trả về $\texttt{12.0}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Vì $\texttt{dien\_tich}$ cần chu vi nên phải chép lại công thức chu vi vào trong $\texttt{dien\_tich}$.`,
          answer: false,
          explain: r`Không cần chép: $\texttt{dien\_tich}$ chỉ việc gọi hàm $\texttt{chu\_vi}$ đã có. Đó chính là tái sử dụng mô đun.`,
        },
        {
          text: r`Xoá dòng $\texttt{import math}$ thì chương trình vẫn in đủ hai kết quả.`,
          answer: false,
          explain: r`Không có $\texttt{import math}$ thì tên $\texttt{math}$ không tồn tại. Chương trình in được $\texttt{12}$, nhưng khi gọi $\texttt{dien\_tich}$ thì dừng và báo lỗi NameError.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Điều nào KHÔNG phải là lợi ích của việc thiết kế chương trình theo mô đun?`,
      options: [
        r`Chương trình chắc chắn chạy nhanh hơn`,
        r`Có thể kiểm thử riêng từng hàm`,
        r`Một hàm viết xong có thể gọi lại ở nhiều chỗ`,
        r`Nhiều người có thể cùng viết, mỗi người một mô đun`,
      ],
      answer: 0,
      explain: r`Chia thành mô đun giúp chương trình dễ viết, dễ kiểm thử, dễ sửa và tái sử dụng được. Nó không làm chương trình chạy nhanh hơn: tốc độ phụ thuộc vào thuật toán.`,
    },
    {
      kind: "choice",
      q: r`Hàm sau trả về gì khi gọi $\texttt{lon\_hon(4, 9)}$?`,
      figure: code(`def lon_hon(x, y):
    if x > y:
        return x
    return y`),
      options: [r`$\texttt{4}$`, r`$\texttt{True}$`, r`$\texttt{None}$`, r`$\texttt{9}$`],
      answer: 3,
      steps: [
        r`Tham số nhận giá trị theo thứ tự: $\texttt{x = 4}$, $\texttt{y = 9}$.`,
        r`$\texttt{4 > 9}$ sai nên bỏ qua dòng 3.`,
        r`Dòng 4 trả về $\texttt{y}$, tức $\texttt{9}$.`,
      ],
    },
  ],
};

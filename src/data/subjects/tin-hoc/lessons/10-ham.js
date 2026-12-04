// Tin học 10, chủ đề 5 (chung): Hàm trong Python.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Hàm trong Python",
  goals: [
    r`Biết một số hàm có sẵn và hiểu lợi ích của việc tự viết hàm.`,
    r`Viết được hàm với $\texttt{def}$, có tham số và lệnh $\texttt{return}$.`,
    r`Phân biệt hàm trả về giá trị và hàm không trả về giá trị (trả về $\texttt{None}$).`,
  ],
  blocks: [
    { type: "heading", text: "Hàm là gì?" },
    {
      type: "text",
      text: r`Hàm là một đoạn chương trình có tên, làm một việc cụ thể, gọi được nhiều lần. Python có sẵn nhiều hàm: $\texttt{print}$, $\texttt{input}$, $\texttt{len}$, $\texttt{int}$, $\texttt{abs}$, $\texttt{max}$, $\texttt{round}$... Tự viết hàm giúp chương trình ngắn gọn, dễ đọc, dễ sửa: một việc chỉ viết một lần, sửa ở một chỗ.`,
    },
    {
      type: "figure",
      svg: code(`def ten_ham(tham_so_1, tham_so_2):
    cac_lenh
    return gia_tri`),
      caption: "Dòng def kết thúc bằng dấu hai chấm, thân hàm thụt lề",
    },
    {
      type: "key",
      title: "Lệnh return",
      text: r`$\texttt{return}$ kết thúc hàm ngay lập tức và gửi giá trị về chỗ gọi hàm. Hàm không có $\texttt{return}$ (hoặc chỉ có $\texttt{return}$ trống) trả về giá trị đặc biệt $\texttt{None}$. Định nghĩa hàm chưa làm gì cả; thân hàm chỉ chạy khi hàm được gọi.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`def binh_phuong(x):
    return x * x

a = binh_phuong(3) + binh_phuong(4)
print(a)`),
      steps: [
        r`Dòng 1, 2 chỉ định nghĩa hàm, chưa chạy gì.`,
        r`Gọi $\texttt{binh\_phuong(3)}$: $x = 3$, trả về 9. Gọi $\texttt{binh\_phuong(4)}$: trả về 16.`,
        r`$a = 9 + 16 = 25$.`,
        { text: r`In ra:`, figure: output(`25`) },
      ],
    },
    {
      type: "example",
      q: r`Hàm kiểm tra số nguyên tố được dùng để đếm số nguyên tố nhỏ hơn 20. Chương trình in ra gì?`,
      figure: code(`def la_nguyen_to(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

dem = 0
for k in range(1, 20):
    if la_nguyen_to(k):
        dem += 1
print(dem)`),
      steps: [
        r`Hàm trả về False ngay khi $n < 2$ hoặc gặp một ước $i$ của $n$ (lệnh $\texttt{return}$ thoát hàm luôn).`,
        r`Nếu vòng lặp chạy hết mà không gặp ước nào, hàm trả về True.`,
        r`Các số nguyên tố từ 1 đến 19: 2, 3, 5, 7, 11, 13, 17, 19.`,
        { text: r`Có 8 số, in ra:`, figure: output(`8`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`def chao(ten):
    print("Chao", ten)

kq = chao("An")
print(kq)`),
      options: [r`Chao An`, r`Chao An rồi None trên dòng sau`, r`None`, r`Báo lỗi`],
      answer: 1,
      explain: r`Gọi $\texttt{chao("An")}$ in "Chao An". Hàm không có $\texttt{return}$ nên trả về $\texttt{None}$, gán cho $\texttt{kq}$, và lệnh cuối in None.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau in ra giá trị nào?`,
      figure: code(`def f(x):
    x = x + 1
    return x * 2

print(f(f(1)))`),
      options: [r`4`, r`6`, r`8`, r`10`],
      answer: 3,
      steps: [r`Tính hàm bên trong trước: $\texttt{f(1)}$: $x = 2$, trả về 4.`, r`$\texttt{f(4)}$: $x = 5$, trả về 10.`, r`In ra 10.`],
    },
    {
      kind: "choice",
      q: r`Hàm sau trả về gì khi gọi $\texttt{kt(7)}$?`,
      figure: code(`def kt(n):
    if n % 2 == 0:
        return "chan"
    return "le"
    print("xong")`),
      options: [r`"le" và in thêm "xong"`, r`"chan"`, r`"le"`, r`None`],
      answer: 2,
      explain: r`7 lẻ nên điều kiện sai, chạy tới $\texttt{return "le"}$ và thoát hàm. Lệnh $\texttt{print}$ sau $\texttt{return}$ không bao giờ được chạy.`,
    },
    {
      kind: "tf",
      q: r`Xét hàm $\texttt{la\_nguyen\_to}$ trong ví dụ thứ hai.`,
      statements: [
        { text: r`$\texttt{la\_nguyen\_to(1)}$ trả về False.`, answer: true, explain: r`$1 < 2$ nên trả về False ngay.` },
        { text: r`$\texttt{la\_nguyen\_to(9)}$ trả về True.`, answer: false, explain: r`Khi $i = 3$, $9 \% 3 = 0$ nên hàm trả về False.` },
        { text: r`Khi gọi $\texttt{la\_nguyen\_to(15)}$, vòng lặp chạy đủ với mọi $i$ từ 2 đến 14.`, answer: false, explain: r`$i = 2$: 15 không chia hết. $i = 3$: chia hết, $\texttt{return False}$ thoát hàm ngay. Vòng lặp dừng ở $i = 3$.` },
        { text: r`Nếu xoá dòng 1 đến 7 (phần định nghĩa hàm) thì chương trình báo lỗi khi gọi hàm.`, answer: true, explain: r`Gọi một hàm chưa được định nghĩa gây lỗi NameError.` },
      ],
    },
  ],
};

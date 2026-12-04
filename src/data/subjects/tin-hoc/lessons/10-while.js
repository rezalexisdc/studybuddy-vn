// Tin học 10, chủ đề 5 (chung): Câu lệnh lặp while.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Câu lệnh lặp while",
  goals: [
    r`Dùng $\texttt{while}$ cho những việc lặp mà chưa biết trước số lần.`,
    r`Chạy tay vòng lặp $\texttt{while}$: kiểm tra điều kiện trước mỗi vòng, biết khi nào dừng.`,
    r`Nhận ra và tránh vòng lặp vô hạn.`,
  ],
  blocks: [
    { type: "heading", text: "Lặp khi điều kiện còn đúng" },
    {
      type: "figure",
      svg: code(`while dieu_kien:
    khoi_lenh`),
      caption: "Kiểm tra điều kiện; nếu đúng thì chạy khối lệnh rồi quay lại kiểm tra; nếu sai thì thoát",
    },
    {
      type: "list",
      items: [
        r`Điều kiện được kiểm tra trước mỗi vòng. Nếu ngay từ đầu điều kiện đã sai, khối lệnh không chạy lần nào.`,
        r`Trong khối lệnh phải có lệnh làm thay đổi điều kiện, nếu không vòng lặp chạy mãi (vòng lặp vô hạn).`,
        r`Dùng $\texttt{for}$ khi biết trước số lần lặp; dùng $\texttt{while}$ khi lặp đến lúc đạt một điều kiện (gửi tiết kiệm đến khi đủ tiền, tách từng chữ số đến khi hết).`,
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau tính tổng các chữ số của $n$. Nó in ra gì?`,
      figure: code(`n = 1234
s = 0
while n > 0:
    s = s + n % 10
    n = n // 10
print(s)`),
      steps: [
        r`Vòng 1: $n = 1234 > 0$. $s = 0 + 4 = 4$, $n = 123$.`,
        r`Vòng 2: $s = 4 + 3 = 7$, $n = 12$.`,
        r`Vòng 3: $s = 7 + 2 = 9$, $n = 1$.`,
        r`Vòng 4: $s = 9 + 1 = 10$, $n = 0$.`,
        r`Kiểm tra lại: $0 > 0$ sai, thoát vòng lặp.`,
        { text: r`Chương trình in ra:`, figure: output(`10`) },
      ],
    },
    {
      type: "example",
      q: r`Gửi tiết kiệm 100 triệu đồng, lãi 10% mỗi năm, tiền lãi nhập vào gốc. Sau bao nhiêu năm số tiền đạt ít nhất 150 triệu?`,
      figure: code(`tien = 100
nam = 0
while tien < 150:
    tien = tien * 1.1
    nam += 1
print(nam)`),
      steps: [
        r`Năm 1: $110$. Năm 2: $121$. Năm 3: $133{,}1$.`,
        r`Năm 4: $146{,}41$, vẫn nhỏ hơn 150, lặp tiếp.`,
        r`Năm 5: $161{,}051 \ge 150$, điều kiện sai, dừng.`,
        r`Chương trình in ra 5.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chương trình sau in ra giá trị nào?`,
      figure: code(`i = 1
while i < 20:
    i = i * 3
print(i)`),
      options: [r`9`, r`20`, r`27`, r`81`],
      answer: 2,
      steps: [r`$i = 1 < 20$: $i = 3$. $3 < 20$: $i = 9$. $9 < 20$: $i = 27$.`, r`$27 < 20$ sai, dừng. In 27.`],
    },
    {
      kind: "choice",
      q: r`Chương trình sau có điều gì sai?`,
      figure: code(`k = 1
while k <= 10:
    print(k)`),
      options: [
        r`Lỗi cú pháp ở dòng 2`,
        r`Không in ra gì`,
        r`In 1 đến 10 rồi dừng`,
        r`Lặp vô hạn vì k không bao giờ thay đổi`,
      ],
      answer: 3,
      explain: r`Trong thân vòng lặp không có lệnh thay đổi $k$, nên $k \le 10$ luôn đúng: chương trình in số 1 mãi. Cần thêm $\texttt{k += 1}$ trong vòng lặp.`,
    },
    {
      kind: "choice",
      q: r`Chương trình sau (thuật toán Euclid) in ra giá trị nào?`,
      figure: code(`a, b = 48, 18
while b != 0:
    a, b = b, a % b
print(a)`),
      options: [r`6`, r`2`, r`18`, r`12`],
      answer: 0,
      steps: [
        r`$(a, b) = (48, 18)$. $48 \% 18 = 12$: thành $(18, 12)$.`,
        r`$18 \% 12 = 6$: thành $(12, 6)$.`,
        r`$12 \% 6 = 0$: thành $(6, 0)$. $b = 0$, dừng.`,
        r`In ra 6, ước chung lớn nhất của 48 và 18.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho chương trình sau.`,
      figure: code(`k = 10
dem = 0
while k > 0:
    k -= 3
    dem += 1
print(dem, k)`),
      statements: [
        { text: r`Vòng lặp chạy 3 lần.`, answer: false, steps: [r`$k$: 10, 7, 4, 1, $-2$. Mỗi lần trừ 3 là một vòng.`, r`Sau vòng thứ 3, $k = 1 > 0$ nên còn vòng thứ 4. Tổng 4 vòng.`] },
        { text: r`Chương trình in ra $\texttt{4 -2}$.`, answer: true, explain: r`Sau 4 vòng $\texttt{dem = 4}$ và $k = -2$.` },
        { text: r`Nếu ban đầu $\texttt{k = 0}$ thì vòng lặp không chạy lần nào.`, answer: true, explain: r`$0 > 0$ sai ngay từ đầu, khối lệnh không chạy, in $\texttt{0 0}$.` },
        { text: r`Đổi điều kiện thành $\texttt{k > 1}$ thì kết quả in ra không đổi.`, answer: false, steps: [r`$k$: $10 > 1$ thì thành 7; $7 > 1$ thì thành 4; $4 > 1$ thì thành 1.`, r`$1 > 1$ sai, dừng sau 3 vòng. In ra $\texttt{3 1}$, khác kết quả cũ.`] },
      ],
    },
  ],
};

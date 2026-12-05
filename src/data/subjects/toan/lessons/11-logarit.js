// Toán 11, chương 6: Lôgarit.
const r = String.raw;

export default {
  title: "Lôgarit",
  goals: [
    r`Hiểu $\log_a b$ là số mũ cần tìm và tính được lôgarit từ định nghĩa.`,
    r`Dùng quy tắc tính và công thức đổi cơ số để rút gọn, tính giá trị biểu thức lôgarit.`,
    r`Dùng lôgarit thập phân, lôgarit tự nhiên trong bài toán thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Lôgarit là gì?" },
    {
      type: "text",
      text: r`Phương trình $2^x = 8$ có nghiệm $x = 3$. Còn $2^x = 5$ thì sao? Vẫn có đúng một số $x$ như vậy (khoảng $2{,}32$), nhưng không viết được bằng phân số hay căn. Người ta đặt tên cho nó: $\log_2 5$, đọc là "lôgarit cơ số $2$ của $5$". Lôgarit chính là số mũ.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho $a > 0$, $a \ne 1$ và $b > 0$. Số $\alpha$ thoả mãn $a^{\alpha} = b$ gọi là lôgarit cơ số $a$ của $b$, kí hiệu $\log_a b$. Vậy $\alpha = \log_a b \Leftrightarrow a^{\alpha} = b$. Vì $a^{\alpha}$ luôn dương nên không có lôgarit của số âm và số $0$.`,
    },
    {
      type: "key",
      title: "Bốn công thức có ngay từ định nghĩa",
      text: r`Với $a > 0$, $a \ne 1$, $b > 0$: $\log_a 1 = 0$; $\log_a a = 1$; $\log_a a^{\alpha} = \alpha$; $a^{\log_a b} = b$.`,
    },
    {
      type: "example",
      q: r`Tính: a) $\log_2 \dfrac{1}{8}$; b) $\log_{\frac{1}{3}} 9$; c) $4^{\log_2 5}$.`,
      steps: [
        r`a) Hỏi: $2$ mũ mấy thì bằng $\dfrac{1}{8}$? Vì $\dfrac{1}{8} = 2^{-3}$ nên $\log_2 \dfrac{1}{8} = -3$.`,
        r`b) $9 = 3^2 = \left(\dfrac{1}{3}\right)^{-2}$ nên $\log_{\frac{1}{3}} 9 = -2$.`,
        r`c) Viết $4 = 2^2$: $4^{\log_2 5} = \left(2^{\log_2 5}\right)^2$.`,
        r`Vì $2^{\log_2 5} = 5$ nên $4^{\log_2 5} = 5^2 = 25$.`,
      ],
    },
    { type: "heading", text: "Quy tắc tính lôgarit" },
    {
      type: "key",
      title: "Lôgarit của tích, thương, luỹ thừa",
      text: r`Với $a > 0$, $a \ne 1$ và $M > 0$, $N > 0$: $\log_a (MN) = \log_a M + \log_a N$; $\log_a \dfrac{M}{N} = \log_a M - \log_a N$; $\log_a M^{\alpha} = \alpha \log_a M$. Đặc biệt $\log_a \dfrac{1}{N} = -\log_a N$ và $\log_a \sqrt[n]{M} = \dfrac{1}{n}\log_a M$.`,
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: không có công thức cho lôgarit của một tổng. $\log_a (M + N)$ không bằng $\log_a M + \log_a N$, và $\log_a M \cdot \log_a N$ không bằng $\log_a (MN)$.`,
    },
    {
      type: "example",
      q: r`Tính $A = \log_5 50 - \log_5 2 + \log_5 \sqrt{5}$.`,
      steps: [
        r`Hiệu hai lôgarit cùng cơ số là lôgarit của thương: $\log_5 50 - \log_5 2 = \log_5 \dfrac{50}{2} = \log_5 25$.`,
        r`$\log_5 25 = \log_5 5^2 = 2$.`,
        r`$\log_5 \sqrt{5} = \log_5 5^{\frac{1}{2}} = \dfrac{1}{2}$.`,
        r`Vậy $A = 2 + \dfrac{1}{2} = \dfrac{5}{2}$.`,
      ],
    },
    { type: "heading", text: "Đổi cơ số" },
    {
      type: "key",
      title: "Công thức đổi cơ số",
      text: r`Với $a$, $b$, $c$ dương, $a \ne 1$, $c \ne 1$: $\log_a b = \dfrac{\log_c b}{\log_c a}$. Hệ quả: $\log_a b = \dfrac{1}{\log_b a}$ (khi $b \ne 1$); $\log_{a^{\alpha}} b = \dfrac{1}{\alpha}\log_a b$ (khi $\alpha \ne 0$); $\log_a b \cdot \log_b c = \log_a c$ (khi $b \ne 1$).`,
    },
    {
      type: "example",
      q: r`Cho $\log_2 3 = a$. Tính $\log_{12} 18$ theo $a$.`,
      steps: [
        r`Đổi về cơ số $2$: $\log_{12} 18 = \dfrac{\log_2 18}{\log_2 12}$.`,
        r`$18 = 2 \cdot 3^2$ nên $\log_2 18 = \log_2 2 + 2\log_2 3 = 1 + 2a$.`,
        r`$12 = 2^2 \cdot 3$ nên $\log_2 12 = 2\log_2 2 + \log_2 3 = 2 + a$.`,
        r`Vậy $\log_{12} 18 = \dfrac{1 + 2a}{2 + a}$.`,
      ],
    },
    { type: "heading", text: "Lôgarit thập phân và lôgarit tự nhiên" },
    {
      type: "key",
      title: "Hai cơ số đặc biệt",
      text: r`Lôgarit cơ số $10$ gọi là lôgarit thập phân, viết $\log b$ (hoặc $\lg b$). Lôgarit cơ số $e$, với $e \approx 2{,}718$, gọi là lôgarit tự nhiên, viết $\ln b$. Máy tính cầm tay có sẵn hai phím này. Với cơ số khác, dùng công thức đổi cơ số: $\log_a b = \dfrac{\log b}{\log a} = \dfrac{\ln b}{\ln a}$.`,
    },
    {
      type: "example",
      q: r`Độ pH của một dung dịch được tính theo công thức $\mathrm{pH} = -\log [\mathrm{H^+}]$, trong đó $[\mathrm{H^+}]$ là nồng độ ion hiđrô (mol/L). Một mẫu nước mưa có $[\mathrm{H^+}] = 2{,}5 \cdot 10^{-5}$ mol/L. Tính độ pH của mẫu nước này, làm tròn đến hàng phần mười.`,
      steps: [
        r`Thay số: $\mathrm{pH} = -\log\left(2{,}5 \cdot 10^{-5}\right)$.`,
        r`Lôgarit của tích: $\log\left(2{,}5 \cdot 10^{-5}\right) = \log 2{,}5 + \log 10^{-5} = \log 2{,}5 - 5$.`,
        r`Bấm máy: $\log 2{,}5 \approx 0{,}398$.`,
        r`$\mathrm{pH} \approx -(0{,}398 - 5) = 4{,}602$.`,
        r`Vậy độ pH của mẫu nước mưa khoảng $4{,}6$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Giá trị của $\log_{\frac{1}{2}} 32$ bằng`,
      options: [r`$5$`, r`$-\dfrac{1}{5}$`, r`$\dfrac{1}{5}$`, r`$-5$`],
      answer: 3,
      steps: [
        r`Hỏi: $\dfrac{1}{2}$ mũ mấy thì bằng $32$?`,
        r`$32 = 2^5 = \left(\dfrac{1}{2}\right)^{-5}$.`,
        r`Vậy $\log_{\frac{1}{2}} 32 = -5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Với $a > 0$, $a \ne 1$, giá trị của $\log_a \left(a^3\sqrt{a}\right)$ bằng`,
      options: [r`$\dfrac{3}{2}$`, r`$\dfrac{7}{2}$`, r`$4$`, r`$\dfrac{5}{2}$`],
      answer: 1,
      steps: [
        r`$a^3\sqrt{a} = a^3 \cdot a^{\frac{1}{2}} = a^{\frac{7}{2}}$.`,
        r`Dùng $\log_a a^{\alpha} = \alpha$.`,
        r`Vậy $\log_a \left(a^3\sqrt{a}\right) = \dfrac{7}{2}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét tính đúng sai của các khẳng định sau.`,
      statements: [
        { text: r`$\log_3 81 = 4$.`, answer: true, explain: r`$3^4 = 81$ nên $\log_3 81 = 4$.` },
        {
          text: r`$\log_2 (8 + 8) = \log_2 8 + \log_2 8$.`,
          answer: false,
          steps: [
            r`Vế trái: $\log_2 16 = 4$.`,
            r`Vế phải: $3 + 3 = 6$.`,
            r`$4 \ne 6$ nên khẳng định sai. Không có công thức lôgarit của một tổng.`,
          ],
        },
        {
          text: r`$\log_4 9 = \log_2 3$.`,
          answer: true,
          steps: [
            r`$\log_4 9 = \log_{2^2} 3^2$.`,
            r`Số mũ $2$ ở cơ số cho hệ số $\dfrac{1}{2}$, số mũ $2$ ở trong cho hệ số $2$: $\log_{2^2} 3^2 = \dfrac{1}{2} \cdot 2 \cdot \log_2 3$.`,
            r`Vậy $\log_4 9 = \log_2 3$: khẳng định đúng.`,
          ],
        },
        {
          text: r`Nếu $\log_2 5 = a$ thì $\log_{20} 50 = \dfrac{1 + 2a}{1 + a}$.`,
          answer: false,
          steps: [
            r`Đổi về cơ số $2$: $\log_{20} 50 = \dfrac{\log_2 50}{\log_2 20}$.`,
            r`$50 = 2 \cdot 5^2$ nên $\log_2 50 = 1 + 2a$.`,
            r`$20 = 2^2 \cdot 5$ nên $\log_2 20 = 2 + a$.`,
            r`Vậy $\log_{20} 50 = \dfrac{1 + 2a}{2 + a}$, khác biểu thức đã cho: khẳng định sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính $A = 2\log_6 3 + \log_6 4 + 9^{\log_3 2}$.`,
      answer: "6",
      steps: [
        r`$2\log_6 3 = \log_6 3^2 = \log_6 9$.`,
        r`$\log_6 9 + \log_6 4 = \log_6 36 = 2$.`,
        r`$9^{\log_3 2} = \left(3^{\log_3 2}\right)^2 = 2^2 = 4$.`,
        r`Vậy $A = 2 + 4 = 6$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho $a$, $b$ là các số dương, $a \ne 1$ và $\log_a b = 3$. Tính $\log_{ab} \dfrac{b^2}{a}$.`,
      answer: "1,25",
      steps: [
        r`Đổi về cơ số $a$: $\log_{ab} \dfrac{b^2}{a} = \dfrac{\log_a \dfrac{b^2}{a}}{\log_a (ab)}$.`,
        r`Tử số: $\log_a \dfrac{b^2}{a} = 2\log_a b - \log_a a = 2 \cdot 3 - 1 = 5$.`,
        r`Mẫu số: $\log_a (ab) = \log_a a + \log_a b = 1 + 3 = 4$.`,
        r`Vậy giá trị cần tìm là $\dfrac{5}{4} = 1{,}25$.`,
      ],
    },
    {
      kind: "short",
      q: r`Độ lớn $M$ (độ Richter) của một trận động đất được tính theo công thức $M = \log \dfrac{A}{A_0}$, trong đó $A$ là biên độ rung chấn tối đa đo được và $A_0$ là biên độ chuẩn. Trận động đất thứ nhất có độ lớn $4{,}2$ độ Richter. Trận thứ hai có biên độ rung chấn tối đa gấp $400$ lần trận thứ nhất. Tính độ lớn của trận thứ hai, làm tròn kết quả đến hàng phần mười.`,
      answer: "6,8",
      steps: [
        r`Gọi $A_1$, $A_2$ là biên độ của hai trận. Ta có $\log \dfrac{A_1}{A_0} = 4{,}2$ và $A_2 = 400A_1$.`,
        r`$M_2 = \log \dfrac{400A_1}{A_0} = \log 400 + \log \dfrac{A_1}{A_0}$.`,
        r`$\log 400 = \log 4 + \log 100 \approx 0{,}602 + 2 = 2{,}602$.`,
        r`$M_2 \approx 2{,}602 + 4{,}2 = 6{,}802$.`,
        r`Vậy trận thứ hai có độ lớn khoảng $6{,}8$ độ Richter.`,
      ],
    },
  ],
};

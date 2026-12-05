// Toán 12, chương 4: Tích phân.
const r = String.raw;

export default {
  title: "Tích phân",
  goals: [
    r`Tính được tích phân bằng công thức Newton-Leibniz.`,
    r`Dùng các tính chất của tích phân, nhất là tách cận, để tính nhanh.`,
    r`Tính được tích phân của hàm số chứa dấu giá trị tuyệt đối hoặc cho bởi nhiều công thức.`,
  ],
  blocks: [
    { type: "heading", text: "Từ nguyên hàm đến tích phân" },
    {
      type: "text",
      text: r`Cho hàm số $f(x)$ liên tục trên đoạn $[a; b]$ và $F(x)$ là một nguyên hàm của nó. Hiệu $F(b) - F(a)$ không đổi dù ta chọn nguyên hàm nào, vì hằng số $C$ bị triệt tiêu: $[F(b) + C] - [F(a) + C] = F(b) - F(a)$. Hiệu đó gọi là tích phân từ $a$ đến $b$ của $f(x)$.`,
    },
    {
      type: "key",
      title: "Định nghĩa (công thức Newton-Leibniz)",
      text: r`Nếu $f(x)$ liên tục trên $[a; b]$ và $F(x)$ là một nguyên hàm của $f(x)$ trên $[a; b]$ thì $\displaystyle\int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a)$. Số $a$ là cận dưới, $b$ là cận trên. Quy ước: $\displaystyle\int_a^a f(x)\,dx = 0$ và $\displaystyle\int_b^a f(x)\,dx = -\displaystyle\int_a^b f(x)\,dx$.`,
    },
    {
      type: "text",
      text: r`Tích phân là một số, không còn $C$ và không phụ thuộc vào tên biến: $\displaystyle\int_a^b f(x)\,dx = \displaystyle\int_a^b f(t)\,dt$. Ý nghĩa hình học: nếu $f(x) \ge 0$ trên $[a; b]$ thì $\displaystyle\int_a^b f(x)\,dx$ là diện tích hình phẳng giới hạn bởi đồ thị $y = f(x)$, trục hoành và hai đường thẳng $x = a$, $x = b$.`,
    },
    {
      type: "example",
      q: r`Tính $I = \displaystyle\int_1^2 (3x^2 - 2x)\,dx$.`,
      steps: [
        r`Tìm một nguyên hàm: $F(x) = x^3 - x^2$ (không cần viết $C$).`,
        r`$F(2) = 8 - 4 = 4$.`,
        r`$F(1) = 1 - 1 = 0$.`,
        r`$I = F(2) - F(1) = 4 - 0 = 4$.`,
      ],
    },
    {
      type: "key",
      title: "Tính chất",
      text: r`Với $f$, $g$ liên tục trên $[a; b]$ và $k$ là hằng số: $\displaystyle\int_a^b k f(x)\,dx = k\displaystyle\int_a^b f(x)\,dx$. $\displaystyle\int_a^b [f(x) \pm g(x)]\,dx = \displaystyle\int_a^b f(x)\,dx \pm \displaystyle\int_a^b g(x)\,dx$. Tách cận: với $c$ nằm giữa $a$ và $b$ thì $\displaystyle\int_a^b f(x)\,dx = \displaystyle\int_a^c f(x)\,dx + \displaystyle\int_c^b f(x)\,dx$.`,
    },
    {
      type: "example",
      q: r`Cho $\displaystyle\int_1^4 f(x)\,dx = 7$ và $\displaystyle\int_1^2 f(x)\,dx = 3$. Tính $J = \displaystyle\int_2^4 [2f(x) - x]\,dx$.`,
      steps: [
        r`Tách cận: $\displaystyle\int_1^4 f(x)\,dx = \displaystyle\int_1^2 f(x)\,dx + \displaystyle\int_2^4 f(x)\,dx$.`,
        r`Suy ra $\displaystyle\int_2^4 f(x)\,dx = 7 - 3 = 4$.`,
        r`$\displaystyle\int_2^4 x\,dx = \dfrac{x^2}{2}\Big|_2^4 = 8 - 2 = 6$.`,
        r`$J = 2 \cdot 4 - 6 = 2$.`,
      ],
    },
    { type: "heading", text: "Hàm số có dấu giá trị tuyệt đối, hàm số cho bởi nhiều công thức" },
    {
      type: "text",
      text: r`Hàm số $|f(x)|$ không có sẵn trong bảng nguyên hàm. Ta phải bỏ dấu giá trị tuyệt đối trước, mà muốn bỏ thì cần biết dấu của $f(x)$. Vì vậy ta tách đoạn lấy tích phân tại các điểm $f(x)$ đổi dấu.`,
    },
    {
      type: "list",
      items: [
        r`Giải $f(x) = 0$, lấy các nghiệm nằm trong khoảng $(a; b)$.`,
        r`Tách tích phân tại các nghiệm đó.`,
        r`Trên mỗi đoạn, xét dấu $f(x)$: nếu $f(x) \ge 0$ thì $|f(x)| = f(x)$, nếu $f(x) \le 0$ thì $|f(x)| = -f(x)$.`,
        r`Tính từng tích phân rồi cộng lại.`,
      ],
    },
    {
      type: "example",
      q: r`Tính $I = \displaystyle\int_0^3 |x - 2|\,dx$.`,
      figure: r`<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"><path d="M64.5 52.6 L67.6 55.0 L70.6 57.5 L73.7 60.0 L76.7 62.4 L79.8 64.9 L82.8 67.4 L85.8 69.8 L88.9 72.3 L91.9 74.8 L95.0 77.2 L98.0 79.7 L101.1 82.2 L104.1 84.7 L107.2 87.1 L110.2 89.6 L113.2 92.1 L116.3 94.5 L119.3 97.0 L122.4 99.5 L125.4 101.9 L128.5 104.4 L131.5 106.9 L134.6 109.3 L137.6 111.8 L140.6 114.3 L143.7 116.8 L146.7 119.2 L149.8 121.7 L152.8 124.2 L155.9 126.6 L158.9 129.1 L162.0 131.6 L165.0 134.0 L168.0 136.5 L171.1 139.0 L174.1 141.4 L177.2 143.9 L180.2 146.4 L183.3 148.8 L186.3 151.3 L189.4 148.8 L192.4 146.4 L195.4 143.9 L198.5 141.4 L201.5 139.0 L204.6 136.5 L207.6 134.0 L210.7 131.6 L213.7 129.1 L216.8 126.6 L219.8 124.2 L222.8 121.7 L225.9 119.2 L228.9 116.8 L232.0 114.3 L235.0 111.8 L238.1 109.3 L241.1 106.9 L244.2 104.4 L247.2 101.9 L247.2 151.3 L244.2 151.3 L241.1 151.3 L238.1 151.3 L235.0 151.3 L232.0 151.3 L228.9 151.3 L225.9 151.3 L222.8 151.3 L219.8 151.3 L216.8 151.3 L213.7 151.3 L210.7 151.3 L207.6 151.3 L204.6 151.3 L201.5 151.3 L198.5 151.3 L195.4 151.3 L192.4 151.3 L189.4 151.3 L186.3 151.3 L183.3 151.3 L180.2 151.3 L177.2 151.3 L174.1 151.3 L171.1 151.3 L168.0 151.3 L165.0 151.3 L162.0 151.3 L158.9 151.3 L155.9 151.3 L152.8 151.3 L149.8 151.3 L146.7 151.3 L143.7 151.3 L140.6 151.3 L137.6 151.3 L134.6 151.3 L131.5 151.3 L128.5 151.3 L125.4 151.3 L122.4 151.3 L119.3 151.3 L116.3 151.3 L113.2 151.3 L110.2 151.3 L107.2 151.3 L104.1 151.3 L101.1 151.3 L98.0 151.3 L95.0 151.3 L91.9 151.3 L88.9 151.3 L85.8 151.3 L82.8 151.3 L79.8 151.3 L76.7 151.3 L73.7 151.3 L70.6 151.3 L67.6 151.3 L64.5 151.3 Z" fill="currentColor" opacity="0.15" stroke="none"/><path d="M22 151.3 H310 M64.5 182 V10" stroke="currentColor" fill="none"/><path d="M304 147.3 L310 151.3 L304 155.3 M60.5 16 L64.5 10 L68.5 16" stroke="currentColor" fill="none"/><text x="308" y="167.3" fill="currentColor" font-size="13" text-anchor="end">x</text><text x="72.5" y="17" fill="currentColor" font-size="13" text-anchor="start">y</text><text x="58.5" y="166.3" fill="currentColor" font-size="13" text-anchor="end">O</text><path d="M34.1 27.9 L38.5 31.4 L42.8 35.0 L47.2 38.5 L51.5 42.0 L55.9 45.6 L60.3 49.1 L64.6 52.6 L69.0 56.2 L73.4 59.7 L77.7 63.3 L82.1 66.8 L86.5 70.3 L90.8 73.9 L95.2 77.4 L99.5 81.0 L103.9 84.5 L108.3 88.0 L112.6 91.6 L117.0 95.1 L121.4 98.6 L125.7 102.2 L130.1 105.7 L134.5 109.3 L138.8 112.8 L143.2 116.3 L147.5 119.9 L151.9 123.4 L156.3 127.0 L160.6 130.5 L165.0 134.0 L169.4 137.6 L173.7 141.1 L178.1 144.6 L182.5 148.2 L186.8 150.9 L191.2 147.4 L195.5 143.8 L199.9 140.3 L204.3 136.7 L208.6 133.2 L213.0 129.7 L217.4 126.1 L221.7 122.6 L226.1 119.1 L230.5 115.5 L234.8 112.0 L239.2 108.4 L243.5 104.9 L247.9 101.4 L252.3 97.8 L256.6 94.3 L261.0 90.7 L265.4 87.2 L269.7 83.7 L274.1 80.1 L278.5 76.6 L282.8 73.1 L287.2 69.5 L291.5 66.0 L295.9 62.4" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M247.2 151.3 L247.2 101.9" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><path d="M186.3 148.3 v6" stroke="currentColor" fill="none"/><text x="186.3" y="166.3" fill="currentColor" font-size="13" text-anchor="middle">2</text><path d="M247.2 148.3 v6" stroke="currentColor" fill="none"/><text x="247.2" y="166.3" fill="currentColor" font-size="13" text-anchor="middle">3</text><path d="M61.5 52.6 h6" stroke="currentColor" fill="none"/><text x="57.5" y="56.6" fill="currentColor" font-size="13" text-anchor="end">2</text><path d="M61.5 101.9 h6" stroke="currentColor" fill="none"/><text x="57.5" y="105.9" fill="currentColor" font-size="13" text-anchor="end">1</text><text x="110.2" y="64.9" fill="currentColor" font-size="13" text-anchor="start">y = |x − 2|</text></svg>`,
      steps: [
        r`$x - 2 = 0 \Leftrightarrow x = 2$, nằm trong $(0; 3)$. Tách tại $x = 2$.`,
        r`Trên $[0; 2]$: $x - 2 \le 0$ nên $|x - 2| = 2 - x$. Trên $[2; 3]$: $x - 2 \ge 0$ nên $|x - 2| = x - 2$.`,
        r`$\displaystyle\int_0^2 (2 - x)\,dx = \left(2x - \dfrac{x^2}{2}\right)\Big|_0^2 = 4 - 2 = 2$.`,
        r`$\displaystyle\int_2^3 (x - 2)\,dx = \left(\dfrac{x^2}{2} - 2x\right)\Big|_2^3 = \left(\dfrac{9}{2} - 6\right) - (2 - 4) = \dfrac{1}{2}$.`,
        r`$I = 2 + \dfrac{1}{2} = \dfrac{5}{2}$. Trên hình, đó là tổng diện tích hai tam giác được tô.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hàm số $f(x) = 2x$ khi $x \le 1$ và $f(x) = 3x^2 - 1$ khi $x > 1$. Tính $I = \displaystyle\int_0^2 f(x)\,dx$.`,
      steps: [
        r`Hàm số liên tục tại $x = 1$ vì hai công thức cùng cho giá trị $2$. Công thức đổi tại $x = 1$ nên tách cận tại đó.`,
        r`$I = \displaystyle\int_0^1 2x\,dx + \displaystyle\int_1^2 (3x^2 - 1)\,dx$.`,
        r`$\displaystyle\int_0^1 2x\,dx = x^2\Big|_0^1 = 1$.`,
        r`$\displaystyle\int_1^2 (3x^2 - 1)\,dx = (x^3 - x)\Big|_1^2 = (8 - 2) - (1 - 1) = 6$.`,
        r`$I = 1 + 6 = 7$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Lấy $F(a) - F(b)$ thay vì $F(b) - F(a)$. Quên dấu ngoặc khi trừ $F(a)$ nên sai dấu. Coi $\displaystyle\int_a^b |f(x)|\,dx$ bằng $\left|\displaystyle\int_a^b f(x)\,dx\right|$: hai số này chỉ bằng nhau khi $f(x)$ không đổi dấu trên $[a; b]$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`$\displaystyle\int_0^1 (4x^3 + 2x)\,dx$ bằng`,
      options: [r`$1$`, r`$2$`, r`$3$`, r`$6$`],
      answer: 1,
      steps: [
        r`Một nguyên hàm: $F(x) = x^4 + x^2$.`,
        r`$F(1) = 1 + 1 = 2$, $F(0) = 0$.`,
        r`Tích phân bằng $F(1) - F(0) = 2$.`,
      ],
    },
    {
      kind: "choice",
      q: r`$\displaystyle\int_1^e \left(2x + \dfrac{1}{x}\right) dx$ bằng`,
      options: [r`$e^2 + 1$`, r`$e^2 - 1$`, r`$2e$`, r`$e^2$`],
      answer: 3,
      steps: [
        r`Trên $[1; e]$ có $x > 0$, một nguyên hàm là $F(x) = x^2 + \ln x$.`,
        r`$F(e) = e^2 + \ln e = e^2 + 1$.`,
        r`$F(1) = 1 + \ln 1 = 1$.`,
        r`Tích phân bằng $F(e) - F(1) = e^2 + 1 - 1 = e^2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x)$ liên tục trên $\mathbb{R}$, biết $\displaystyle\int_0^2 f(x)\,dx = 3$ và $\displaystyle\int_2^5 f(x)\,dx = -4$.`,
      statements: [
        {
          text: r`$\displaystyle\int_0^5 f(x)\,dx = -1$.`,
          answer: true,
          explain: r`Tách cận tại $2$: $\displaystyle\int_0^5 f(x)\,dx = 3 + (-4) = -1$.`,
        },
        {
          text: r`$\displaystyle\int_2^0 f(x)\,dx = 3$.`,
          answer: false,
          explain: r`Đổi chỗ hai cận thì tích phân đổi dấu: $\displaystyle\int_2^0 f(x)\,dx = -\displaystyle\int_0^2 f(x)\,dx = -3$.`,
        },
        {
          text: r`$\displaystyle\int_0^2 [f(x) + 2x]\,dx = 7$.`,
          answer: true,
          steps: [
            r`Tách thành $\displaystyle\int_0^2 f(x)\,dx + \displaystyle\int_0^2 2x\,dx$.`,
            r`$\displaystyle\int_0^2 2x\,dx = x^2\Big|_0^2 = 4$.`,
            r`Tổng: $3 + 4 = 7$.`,
          ],
        },
        {
          text: r`$\displaystyle\int_2^5 [3 - 2f(x)]\,dx = 1$.`,
          answer: false,
          steps: [
            r`Tách thành $\displaystyle\int_2^5 3\,dx - 2\displaystyle\int_2^5 f(x)\,dx$.`,
            r`$\displaystyle\int_2^5 3\,dx = 3x\Big|_2^5 = 15 - 6 = 9$.`,
            r`$-2\displaystyle\int_2^5 f(x)\,dx = -2 \cdot (-4) = 8$.`,
            r`Kết quả: $9 + 8 = 17$, không phải $1$.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = |x^2 - 1|$.`,
      statements: [
        {
          text: r`Với mọi $x \in [0; 1]$, $f(x) = 1 - x^2$.`,
          answer: true,
          explain: r`Trên $[0; 1]$ có $x^2 \le 1$ nên $x^2 - 1 \le 0$, do đó $|x^2 - 1| = 1 - x^2$.`,
        },
        {
          text: r`$\displaystyle\int_0^1 f(x)\,dx = \dfrac{2}{3}$.`,
          answer: true,
          steps: [
            r`Trên $[0; 1]$: $f(x) = 1 - x^2$.`,
            r`$\displaystyle\int_0^1 (1 - x^2)\,dx = \left(x - \dfrac{x^3}{3}\right)\Big|_0^1$.`,
            r`$= 1 - \dfrac{1}{3} = \dfrac{2}{3}$.`,
          ],
        },
        {
          text: r`$\displaystyle\int_0^2 f(x)\,dx = \displaystyle\int_0^2 (x^2 - 1)\,dx$.`,
          answer: false,
          steps: [
            r`$\displaystyle\int_0^2 (x^2 - 1)\,dx = \left(\dfrac{x^3}{3} - x\right)\Big|_0^2 = \dfrac{8}{3} - 2 = \dfrac{2}{3}$.`,
            r`Nhưng trên $[0; 1)$ thì $x^2 - 1 < 0$, nên ở đó $f(x) = 1 - x^2$, khác $x^2 - 1$.`,
            r`Tính đúng (xem ý sau) thì $\displaystyle\int_0^2 f(x)\,dx = 2 \ne \dfrac{2}{3}$.`,
          ],
        },
        {
          text: r`$\displaystyle\int_0^2 f(x)\,dx = 2$.`,
          answer: true,
          steps: [
            r`Tách tại $x = 1$: $\displaystyle\int_0^2 f(x)\,dx = \displaystyle\int_0^1 (1 - x^2)\,dx + \displaystyle\int_1^2 (x^2 - 1)\,dx$.`,
            r`$\displaystyle\int_0^1 (1 - x^2)\,dx = \dfrac{2}{3}$.`,
            r`$\displaystyle\int_1^2 (x^2 - 1)\,dx = \left(\dfrac{x^3}{3} - x\right)\Big|_1^2 = \dfrac{2}{3} - \left(-\dfrac{2}{3}\right) = \dfrac{4}{3}$.`,
            r`Tổng: $\dfrac{2}{3} + \dfrac{4}{3} = 2$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Biết $\displaystyle\int_0^m (2x - 4)\,dx = 5$ với $m > 0$. Tìm $m$.`,
      answer: "5",
      steps: [
        r`$\displaystyle\int_0^m (2x - 4)\,dx = (x^2 - 4x)\Big|_0^m = m^2 - 4m$.`,
        r`$m^2 - 4m = 5 \Leftrightarrow m^2 - 4m - 5 = 0$.`,
        r`$\Leftrightarrow m = -1$ hoặc $m = 5$.`,
        r`Vì $m > 0$ nên $m = 5$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính $\displaystyle\int_0^4 |x^2 - 4x + 3|\,dx$.`,
      answer: "4",
      steps: [
        r`$x^2 - 4x + 3 = 0 \Leftrightarrow x = 1$ hoặc $x = 3$. Tách tại $1$ và $3$.`,
        r`Dấu: $x^2 - 4x + 3 \ge 0$ trên $[0; 1]$ và $[3; 4]$, $\le 0$ trên $[1; 3]$.`,
        r`Đặt $F(x) = \dfrac{x^3}{3} - 2x^2 + 3x$. Ta có $F(0) = 0$, $F(1) = \dfrac{4}{3}$, $F(3) = 0$, $F(4) = \dfrac{4}{3}$.`,
        r`Trên $[0; 1]$: $F(1) - F(0) = \dfrac{4}{3}$. Trên $[1; 3]$ phải đổi dấu: $-[F(3) - F(1)] = \dfrac{4}{3}$. Trên $[3; 4]$: $F(4) - F(3) = \dfrac{4}{3}$.`,
        r`Tổng: $\dfrac{4}{3} + \dfrac{4}{3} + \dfrac{4}{3} = 4$.`,
      ],
    },
  ],
};

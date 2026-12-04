// Toán 12, chương 4: Nguyên hàm.
const r = String.raw;

export default {
  title: "Nguyên hàm",
  goals: [
    r`Hiểu nguyên hàm là gì và vì sao luôn có hằng số $C$.`,
    r`Dùng bảng nguyên hàm và các tính chất để tìm nguyên hàm của tổng, hiệu, tích với một số.`,
    r`Tìm được nguyên hàm $F(x)$ thoả mãn điều kiện $F(x_0) = y_0$.`,
  ],
  blocks: [
    { type: "heading", text: "Bài toán ngược của đạo hàm" },
    {
      type: "text",
      text: r`Em đã biết: cho hàm số thì tính được đạo hàm. Bây giờ ta làm ngược lại: biết đạo hàm, tìm lại hàm số ban đầu. Ví dụ, hàm số nào có đạo hàm bằng $2x$? Đó là $x^2$, nhưng $x^2 + 1$ hay $x^2 - 5$ cũng đúng, vì đạo hàm của hằng số bằng $0$.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho hàm số $f(x)$ xác định trên $K$ ($K$ là một khoảng, đoạn hoặc nửa khoảng). Hàm số $F(x)$ gọi là một nguyên hàm của $f(x)$ trên $K$ nếu $F'(x) = f(x)$ với mọi $x \in K$.`,
    },
    {
      type: "key",
      title: "Họ nguyên hàm",
      text: r`Nếu $F(x)$ là một nguyên hàm của $f(x)$ trên $K$ thì mọi nguyên hàm của $f(x)$ trên $K$ đều có dạng $F(x) + C$, với $C$ là hằng số. Kí hiệu: $\displaystyle\int f(x)\,dx = F(x) + C$. Mọi hàm số liên tục trên $K$ đều có nguyên hàm trên $K$.`,
    },
    {
      type: "key",
      title: "Tính chất",
      text: r`$\displaystyle\int k f(x)\,dx = k\displaystyle\int f(x)\,dx$ với $k$ là hằng số khác $0$. $\displaystyle\int [f(x) + g(x)]\,dx = \displaystyle\int f(x)\,dx + \displaystyle\int g(x)\,dx$. $\displaystyle\int [f(x) - g(x)]\,dx = \displaystyle\int f(x)\,dx - \displaystyle\int g(x)\,dx$.`,
    },
    { type: "heading", text: "Bảng nguyên hàm" },
    {
      type: "table",
      table: {
        head: [r`Hàm số $f(x)$`, r`$\displaystyle\int f(x)\,dx$`],
        rows: [
          [r`$0$`, r`$C$`],
          [r`$1$`, r`$x + C$`],
          [r`$x^\alpha$ ($\alpha \ne -1$)`, r`$\dfrac{x^{\alpha + 1}}{\alpha + 1} + C$`],
          [r`$\dfrac{1}{x}$`, r`$\ln|x| + C$`],
          [r`$\sin x$`, r`$-\cos x + C$`],
          [r`$\cos x$`, r`$\sin x + C$`],
          [r`$\dfrac{1}{\cos^2 x}$`, r`$\tan x + C$`],
          [r`$\dfrac{1}{\sin^2 x}$`, r`$-\cot x + C$`],
          [r`$e^x$`, r`$e^x + C$`],
          [r`$a^x$ ($a > 0$, $a \ne 1$)`, r`$\dfrac{a^x}{\ln a} + C$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Mẹo: đưa căn và phân thức về luỹ thừa rồi dùng dòng $x^\alpha$, ví dụ $\sqrt{x} = x^{\frac{1}{2}}$ và $\dfrac{1}{x^2} = x^{-2}$. Gặp tích hoặc thương thì khai triển, chia từng số hạng trước. Muốn kiểm tra kết quả, hãy lấy đạo hàm: phải ra đúng $f(x)$.`,
    },
    {
      type: "example",
      q: r`Tìm $\displaystyle\int \left(6x^2 - \dfrac{4}{x} + 2e^x\right) dx$.`,
      steps: [
        r`Tách thành từng số hạng và đưa hằng số ra ngoài: $6\displaystyle\int x^2\,dx - 4\displaystyle\int \dfrac{1}{x}\,dx + 2\displaystyle\int e^x\,dx$.`,
        r`$\displaystyle\int x^2\,dx = \dfrac{x^3}{3} + C$, nên số hạng đầu cho $2x^3$.`,
        r`$\displaystyle\int \dfrac{1}{x}\,dx = \ln|x| + C$, nên số hạng thứ hai cho $-4\ln|x|$.`,
        r`$\displaystyle\int e^x\,dx = e^x + C$, nên số hạng thứ ba cho $2e^x$.`,
        r`Vậy $\displaystyle\int \left(6x^2 - \dfrac{4}{x} + 2e^x\right) dx = 2x^3 - 4\ln|x| + 2e^x + C$.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm $\displaystyle\int \dfrac{x^2 - 3\sqrt{x}}{x}\,dx$ trên khoảng $(0; +\infty)$.`,
      steps: [
        r`Chia từng số hạng cho $x$: $\dfrac{x^2 - 3\sqrt{x}}{x} = x - 3x^{-\frac{1}{2}}$.`,
        r`$\displaystyle\int x\,dx = \dfrac{x^2}{2} + C$.`,
        r`$\displaystyle\int x^{-\frac{1}{2}}\,dx = \dfrac{x^{\frac{1}{2}}}{\frac{1}{2}} + C = 2\sqrt{x} + C$.`,
        r`Vậy $\displaystyle\int \dfrac{x^2 - 3\sqrt{x}}{x}\,dx = \dfrac{x^2}{2} - 6\sqrt{x} + C$.`,
      ],
    },
    { type: "heading", text: "Tìm nguyên hàm thoả mãn điều kiện" },
    {
      type: "text",
      text: r`Họ nguyên hàm có vô số hàm số. Khi đề cho thêm một điều kiện $F(x_0) = y_0$ thì chỉ còn đúng một hàm số, vì điều kiện đó cho ta tính được $C$.`,
    },
    {
      type: "list",
      items: [
        r`Tìm họ nguyên hàm: $F(x) = \ldots + C$.`,
        r`Thay $x = x_0$ vào, cho bằng $y_0$ để tìm $C$.`,
        r`Viết lại $F(x)$ với giá trị $C$ vừa tìm.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm nguyên hàm $F(x)$ của hàm số $f(x) = 3x^2 - 2x + 1$, biết $F(1) = 4$.`,
      steps: [
        r`Họ nguyên hàm: $F(x) = x^3 - x^2 + x + C$.`,
        r`Thay $x = 1$: $F(1) = 1 - 1 + 1 + C = 1 + C$.`,
        r`$F(1) = 4 \Leftrightarrow 1 + C = 4 \Leftrightarrow C = 3$.`,
        r`Vậy $F(x) = x^3 - x^2 + x + 3$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên cộng $C$. Viết $\displaystyle\int \dfrac{1}{x}\,dx = \ln x$ thay vì $\ln|x|$. Nhầm dấu: $\displaystyle\int \sin x\,dx = -\cos x + C$, không phải $\cos x + C$. Nhầm với đạo hàm: nguyên hàm của $a^x$ là $\dfrac{a^x}{\ln a}$, còn $a^x \ln a$ là đạo hàm. Không có quy tắc "nguyên hàm của tích bằng tích các nguyên hàm".`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`$\displaystyle\int (4x^3 - 6x)\,dx$ bằng`,
      options: [r`$12x^2 - 6 + C$`, r`$4x^4 - 6x^2 + C$`, r`$x^4 - 3x^2 + C$`, r`$x^4 - 6x^2 + C$`],
      answer: 2,
      steps: [
        r`$\displaystyle\int 4x^3\,dx = 4 \cdot \dfrac{x^4}{4} = x^4$.`,
        r`$\displaystyle\int 6x\,dx = 6 \cdot \dfrac{x^2}{2} = 3x^2$.`,
        r`Vậy $\displaystyle\int (4x^3 - 6x)\,dx = x^4 - 3x^2 + C$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Họ nguyên hàm của hàm số $f(x) = 2^x + \dfrac{1}{\cos^2 x}$ là`,
      options: [
        r`$\dfrac{2^x}{\ln 2} + \tan x + C$`,
        r`$2^x \ln 2 + \tan x + C$`,
        r`$\dfrac{2^x}{\ln 2} - \cot x + C$`,
        r`$\dfrac{2^x}{\ln 2} - \tan x + C$`,
      ],
      answer: 0,
      steps: [
        r`Theo bảng: $\displaystyle\int 2^x\,dx = \dfrac{2^x}{\ln 2} + C$.`,
        r`Theo bảng: $\displaystyle\int \dfrac{1}{\cos^2 x}\,dx = \tan x + C$.`,
        r`Cộng lại: $\displaystyle\int f(x)\,dx = \dfrac{2^x}{\ln 2} + \tan x + C$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = 2x - \dfrac{3}{x}$ trên khoảng $(0; +\infty)$. Gọi $F(x)$ là nguyên hàm của $f(x)$ trên khoảng đó thoả mãn $F(1) = 5$.`,
      statements: [
        {
          text: r`Hàm số $G(x) = \dfrac{3}{x^2}$ là một nguyên hàm của hàm số $g(x) = -\dfrac{3}{x}$.`,
          answer: false,
          explain: r`$G'(x) = (3x^{-2})' = -\dfrac{6}{x^3}$, khác $-\dfrac{3}{x}$. Trên $(0; +\infty)$, một nguyên hàm của $-\dfrac{3}{x}$ là $-3\ln x$.`,
        },
        {
          text: r`$\displaystyle\int f(x)\,dx = x^2 - 3\ln x + C$ trên $(0; +\infty)$.`,
          answer: true,
          explain: r`$\displaystyle\int 2x\,dx = x^2 + C$ và $\displaystyle\int \dfrac{3}{x}\,dx = 3\ln|x| + C = 3\ln x + C$ vì $x > 0$.`,
        },
        {
          text: r`$F(x) = x^2 - 3\ln x + 5$.`,
          answer: false,
          steps: [
            r`$F(x) = x^2 - 3\ln x + C$.`,
            r`$F(1) = 1 - 3\ln 1 + C = 1 + C$.`,
            r`$F(1) = 5 \Leftrightarrow C = 4$.`,
            r`Vậy $F(x) = x^2 - 3\ln x + 4$, không phải $+ 5$.`,
          ],
        },
        {
          text: r`$F(e) = e^2 + 1$.`,
          answer: true,
          steps: [
            r`Ta có $F(x) = x^2 - 3\ln x + 4$.`,
            r`$F(e) = e^2 - 3\ln e + 4 = e^2 - 3 + 4$.`,
            r`Vậy $F(e) = e^2 + 1$.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Biết $F(x)$ là một nguyên hàm của hàm số $f(x) = 3x^2 + 2x - 1$ và $F(-1) = 2$. Giá trị $F(2)$ bằng`,
      options: [r`$9$`, r`$10$`, r`$12$`, r`$11$`],
      answer: 3,
      steps: [
        r`$F(x) = x^3 + x^2 - x + C$.`,
        r`$F(-1) = -1 + 1 + 1 + C = 1 + C$.`,
        r`$F(-1) = 2 \Leftrightarrow C = 1$.`,
        r`$F(2) = 8 + 4 - 2 + 1 = 11$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho $F(x)$ là một nguyên hàm của hàm số $f(x) = \sin x + \cos x$ thoả mãn $F(0) = 1$. Tính $F\left(\dfrac{\pi}{2}\right)$.`,
      answer: "3",
      steps: [
        r`$F(x) = -\cos x + \sin x + C$.`,
        r`$F(0) = -1 + 0 + C = C - 1$.`,
        r`$F(0) = 1 \Leftrightarrow C = 2$.`,
        r`$F\left(\dfrac{\pi}{2}\right) = -\cos\dfrac{\pi}{2} + \sin\dfrac{\pi}{2} + 2 = 0 + 1 + 2 = 3$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một cây giống lúc mới trồng cao $12$ cm. Sau $t$ tuần ($0 \le t \le 16$), chiều cao $h(t)$ (cm) của cây tăng với tốc độ $h'(t) = 3\sqrt{t}$ (cm/tuần). Sau $9$ tuần, cây cao bao nhiêu xăng-ti-mét?`,
      answer: "66",
      steps: [
        r`$h(t)$ là một nguyên hàm của $h'(t) = 3t^{\frac{1}{2}}$.`,
        r`$h(t) = 3 \cdot \dfrac{t^{\frac{3}{2}}}{\frac{3}{2}} + C = 2t\sqrt{t} + C$.`,
        r`Lúc mới trồng: $h(0) = 12 \Leftrightarrow C = 12$. Vậy $h(t) = 2t\sqrt{t} + 12$.`,
        r`$h(9) = 2 \cdot 9 \cdot 3 + 12 = 66$.`,
        r`Sau $9$ tuần cây cao $66$ cm.`,
      ],
    },
  ],
};

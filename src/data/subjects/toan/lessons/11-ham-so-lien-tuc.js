// Toán 11, chương 5: Hàm số liên tục.
import { plot } from "../figures.js";

const r = String.raw;

// f(x) = (x² − x)/(x − 1) = x khi x ≠ 1, f(1) = 2: đồ thị đứt tại x = 1.
const figDut = plot({
  x: [-1.6, 3.4],
  y: [-1.6, 3.4],
  unit: 44,
  curves: [
    { f: (x) => x, from: -1.6, to: 0.95 },
    { f: (x) => x, from: 1.05, to: 3.4 },
  ],
  segments: [
    [1, 0, 1, 0.93],
    [1, 1.07, 1, 2],
    [0, 2, 1, 2],
    [0, 1, 0.93, 1],
  ],
  points: [
    { x: 1, y: 1, open: true },
    { x: 1, y: 2 },
  ],
  xticks: [1],
  yticks: [1, 2],
  origin: false,
  labels: [{ x: 0.12, y: -0.4, text: "O" }],
});

// f(x) = x³ + 2x − 5 trên [1; 2]: f(1) = −2 < 0, f(2) = 7 > 0, đồ thị cắt trục hoành giữa 1 và 2.
const figNghiem = plot({
  x: [-0.3, 2.5],
  y: [-3.5, 8.5],
  unitX: 100,
  unitY: 20,
  curves: [{ f: (x) => x ** 3 + 2 * x - 5, from: 0.75, to: 2.12 }],
  segments: [
    [1, 0, 1, -2],
    [2, 0, 2, 7],
    [0, -2, 1, -2],
    [0, 7, 2, 7],
  ],
  points: [
    { x: 1, y: -2 },
    { x: 2, y: 7 },
  ],
  xticks: [[1, "above"], 2],
  yticks: [-2, 7],
  labels: [{ x: 1.45, y: 4.6, text: "y = f(x)", anchor: "end" }],
});

export default {
  title: "Hàm số liên tục",
  goals: [
    r`Xét được tính liên tục của hàm số tại một điểm, trên một khoảng, trên một đoạn.`,
    r`Tìm được tham số để hàm số cho bởi nhiều công thức liên tục.`,
    r`Dùng tính liên tục để chứng minh phương trình có nghiệm trong một khoảng.`,
  ],
  blocks: [
    { type: "heading", text: "Liên tục tại một điểm" },
    {
      type: "text",
      text: r`Nói nôm na, hàm số liên tục khi đồ thị của nó là một nét liền, vẽ được mà không phải nhấc bút. Tại chỗ đồ thị bị đứt, hàm số không liên tục.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ chứa điểm $x_0$. Hàm số liên tục tại $x_0$ nếu $\lim\limits_{x \to x_0} f(x) = f(x_0)$. Nếu không, ta nói hàm số gián đoạn tại $x_0$.`,
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Tính $f(x_0)$.`,
        r`Tính $\lim\limits_{x \to x_0} f(x)$. Nếu hai bên $x_0$ dùng hai công thức khác nhau thì tính giới hạn bên trái và giới hạn bên phải.`,
        r`So sánh: giới hạn tồn tại và bằng $f(x_0)$ thì hàm số liên tục tại $x_0$. Các trường hợp còn lại là gián đoạn.`,
      ],
    },
    {
      type: "example",
      q: r`Xét tính liên tục của hàm số $f(x) = \begin{cases} \dfrac{x^2 - x}{x - 1} & \text{khi } x \neq 1 \\ 2 & \text{khi } x = 1 \end{cases}$ tại điểm $x_0 = 1$.`,
      figure: figDut,
      steps: [
        r`Giá trị tại điểm: $f(1) = 2$.`,
        r`Với $x \neq 1$: $\dfrac{x^2 - x}{x - 1} = \dfrac{x(x - 1)}{x - 1} = x$.`,
        r`Giới hạn: $\lim\limits_{x \to 1} f(x) = \lim\limits_{x \to 1} x = 1$.`,
        r`So sánh: $\lim\limits_{x \to 1} f(x) = 1 \neq 2 = f(1)$.`,
        r`Vậy hàm số gián đoạn tại $x_0 = 1$.`,
      ],
    },
    { type: "heading", text: "Liên tục trên khoảng, trên đoạn" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Hàm số liên tục trên khoảng $(a; b)$ nếu nó liên tục tại mọi điểm của khoảng đó. Hàm số liên tục trên đoạn $[a; b]$ nếu nó liên tục trên $(a; b)$ và $\lim\limits_{x \to a^+} f(x) = f(a)$, $\lim\limits_{x \to b^-} f(x) = f(b)$.`,
    },
    {
      type: "key",
      title: "Các hàm số liên tục thường gặp",
      text: r`Hàm đa thức, hàm $y = \sin x$, $y = \cos x$ liên tục trên $\mathbb{R}$. Hàm phân thức, hàm căn thức, hàm $y = \tan x$, $y = \cot x$ liên tục trên từng khoảng của tập xác định. Tổng, hiệu, tích của hai hàm số liên tục tại $x_0$ thì liên tục tại $x_0$; thương cũng vậy nếu mẫu khác $0$ tại $x_0$.`,
    },
    { type: "heading", text: "Hàm số cho bởi nhiều công thức" },
    {
      type: "text",
      text: r`Trên mỗi khoảng chỉ dùng một công thức, hàm số thường liên tục sẵn. Chỗ cần kiểm tra là điểm nối giữa hai công thức.`,
    },
    {
      type: "example",
      q: r`Tìm $m$ để hàm số $f(x) = \begin{cases} \dfrac{x^2 - 5x + 4}{x - 4} & \text{khi } x \neq 4 \\ 2m - 1 & \text{khi } x = 4 \end{cases}$ liên tục trên $\mathbb{R}$.`,
      steps: [
        r`Với $x \neq 4$, $f(x)$ là phân thức có mẫu khác $0$ nên liên tục. Chỉ cần xét tại $x = 4$.`,
        r`Phân tích tử: $x^2 - 5x + 4 = (x - 1)(x - 4)$. Với $x \neq 4$: $f(x) = x - 1$.`,
        r`$\lim\limits_{x \to 4} f(x) = 4 - 1 = 3$.`,
        r`$f(4) = 2m - 1$.`,
        r`Hàm số liên tục tại $x = 4$ khi $2m - 1 = 3$, tức là $m = 2$.`,
      ],
    },
    { type: "heading", text: "Chứng minh phương trình có nghiệm" },
    {
      type: "key",
      title: "Định lí",
      text: r`Nếu hàm số $f$ liên tục trên đoạn $[a; b]$ và $f(a) \cdot f(b) < 0$ thì phương trình $f(x) = 0$ có ít nhất một nghiệm thuộc khoảng $(a; b)$.`,
    },
    {
      type: "text",
      text: r`Ý nghĩa hình học: đồ thị là nét liền, đi từ một điểm nằm dưới trục hoành đến một điểm nằm trên trục hoành (hoặc ngược lại) thì phải cắt trục hoành ở giữa.`,
    },
    {
      type: "example",
      q: r`Chứng minh phương trình $x^3 + 2x - 5 = 0$ có ít nhất một nghiệm thuộc khoảng $(1; 2)$.`,
      figure: figNghiem,
      steps: [
        r`Đặt $f(x) = x^3 + 2x - 5$. Đây là hàm đa thức nên liên tục trên $\mathbb{R}$, do đó liên tục trên đoạn $[1; 2]$.`,
        r`$f(1) = 1 + 2 - 5 = -2$.`,
        r`$f(2) = 8 + 4 - 5 = 7$.`,
        r`$f(1) \cdot f(2) = -14 < 0$.`,
        r`Vậy phương trình $f(x) = 0$ có ít nhất một nghiệm thuộc khoảng $(1; 2)$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: (1) quên kiểm tra tính liên tục. Hàm số $f(x) = \dfrac{1}{x}$ có $f(-1) \cdot f(1) < 0$ nhưng phương trình $\dfrac{1}{x} = 0$ vô nghiệm, vì hàm số không liên tục trên $[-1; 1]$. (2) Định lí chỉ nói "có ít nhất một nghiệm", không nói có đúng một nghiệm. (3) Nếu $f(a) \cdot f(b) > 0$ thì chưa kết luận được gì: phương trình có thể có nghiệm hoặc không có nghiệm trong $(a; b)$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hàm số nào dưới đây liên tục trên $\mathbb{R}$?`,
      options: [r`$y = \dfrac{1}{x - 2}$`, r`$y = \tan x$`, r`$y = \dfrac{x + 1}{x^2 + 1}$`, r`$y = \sqrt{x - 1}$`],
      answer: 2,
      explain: r`$y = \dfrac{x + 1}{x^2 + 1}$ là phân thức có mẫu $x^2 + 1 > 0$ với mọi $x$, nên xác định và liên tục trên $\mathbb{R}$. Ba hàm số còn lại không xác định trên cả $\mathbb{R}$: $\dfrac{1}{x - 2}$ không xác định tại $x = 2$; $\tan x$ không xác định tại $x = \dfrac{\pi}{2} + k\pi$; $\sqrt{x - 1}$ chỉ xác định khi $x \geq 1$.`,
    },
    {
      kind: "choice",
      q: r`Hàm số $f(x) = \dfrac{x + 1}{x^2 - 5x + 6}$ liên tục trên khoảng nào dưới đây?`,
      options: [r`$(1; 4)$`, r`$(2; 3)$`, r`$(-\infty; 3)$`, r`$(2; +\infty)$`],
      answer: 1,
      steps: [
        r`Mẫu bằng $0$ khi $x^2 - 5x + 6 = 0$, tức là $x = 2$ hoặc $x = 3$.`,
        r`Hàm phân thức liên tục trên từng khoảng của tập xác định: $(-\infty; 2)$, $(2; 3)$ và $(3; +\infty)$.`,
        r`Khoảng $(1; 4)$ chứa $2$ và $3$; khoảng $(-\infty; 3)$ chứa $2$; khoảng $(2; +\infty)$ chứa $3$. Hàm số không xác định tại các điểm đó.`,
        r`Vậy hàm số liên tục trên khoảng $(2; 3)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = 2x^3 - 6x + 1$.`,
      statements: [
        { text: r`Hàm số $f$ liên tục trên $\mathbb{R}$.`, answer: true, explain: r`$f$ là hàm đa thức nên liên tục trên $\mathbb{R}$.` },
        {
          text: r`$f(0) \cdot f(1) > 0$.`,
          answer: false,
          steps: [r`$f(0) = 1$.`, r`$f(1) = 2 - 6 + 1 = -3$.`, r`$f(0) \cdot f(1) = -3 < 0$. Khẳng định sai.`],
        },
        {
          text: r`Phương trình $f(x) = 0$ có ít nhất một nghiệm thuộc khoảng $(1; 2)$.`,
          answer: true,
          steps: [
            r`$f$ liên tục trên đoạn $[1; 2]$.`,
            r`$f(1) = -3$ và $f(2) = 16 - 12 + 1 = 5$.`,
            r`$f(1) \cdot f(2) = -15 < 0$ nên phương trình có ít nhất một nghiệm thuộc $(1; 2)$. Khẳng định đúng.`,
          ],
        },
        {
          text: r`Phương trình $f(x) = 0$ có nghiệm thuộc khoảng $(-1; 0)$.`,
          answer: false,
          steps: [
            r`Tính: $f(-2) = -16 + 12 + 1 = -3$, $f(-1) = -2 + 6 + 1 = 5$, $f(0) = 1$, $f(1) = -3$, $f(2) = 5$.`,
            r`$f(-2) \cdot f(-1) < 0$, $f(0) \cdot f(1) < 0$, $f(1) \cdot f(2) < 0$ nên phương trình có nghiệm trong mỗi khoảng $(-2; -1)$, $(0; 1)$, $(1; 2)$.`,
            r`Đó là ba nghiệm phân biệt. Phương trình bậc ba có nhiều nhất ba nghiệm, nên không còn nghiệm nào khác.`,
            r`Vậy phương trình không có nghiệm thuộc $(-1; 0)$. Khẳng định sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hàm số $f(x) = \begin{cases} \dfrac{x^2 - x - 6}{x - 3} & \text{khi } x > 3 \\ 2x + m & \text{khi } x \leq 3 \end{cases}$. Tìm $m$ để hàm số liên tục tại $x = 3$.`,
      answer: "-1",
      steps: [
        r`Với $x > 3$: $\dfrac{x^2 - x - 6}{x - 3} = \dfrac{(x - 3)(x + 2)}{x - 3} = x + 2$. Vậy $\lim\limits_{x \to 3^+} f(x) = 5$.`,
        r`$\lim\limits_{x \to 3^-} f(x) = \lim\limits_{x \to 3^-} (2x + m) = 6 + m$.`,
        r`$f(3) = 2 \cdot 3 + m = 6 + m$.`,
        r`Hàm số liên tục tại $x = 3$ khi $\lim\limits_{x \to 3^+} f(x) = \lim\limits_{x \to 3^-} f(x) = f(3)$, tức là $6 + m = 5$.`,
        r`Vậy $m = -1$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho hàm số $f(x) = \begin{cases} \dfrac{\sqrt{2x + 2} - 2}{x - 1} & \text{khi } x > 1 \\ a & \text{khi } x = 1 \end{cases}$ xác định trên $[1; +\infty)$. Tìm $a$ để $\lim\limits_{x \to 1^+} f(x) = f(1)$.`,
      answer: "0,5",
      steps: [
        r`Thay $x = 1$ vào phân thức được dạng $\dfrac{0}{0}$. Nhân cả tử và mẫu với liên hợp $\sqrt{2x + 2} + 2$.`,
        r`Tử trở thành $(2x + 2) - 4 = 2(x - 1)$.`,
        r`Với $x > 1$: $f(x) = \dfrac{2(x - 1)}{(x - 1)\left(\sqrt{2x + 2} + 2\right)} = \dfrac{2}{\sqrt{2x + 2} + 2}$.`,
        r`$\lim\limits_{x \to 1^+} f(x) = \dfrac{2}{\sqrt{4} + 2} = \dfrac{1}{2}$.`,
        r`$f(1) = a$, nên $a = \dfrac{1}{2} = 0{,}5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một cửa hàng tính phí giao hàng $f(x)$ (nghìn đồng) cho gói hàng nặng $x$ kg theo công thức $f(x) = \begin{cases} 15 + 4x & \text{khi } 0 < x \leq 5 \\ a + 3x & \text{khi } x > 5 \end{cases}$. Để mức phí không bị "nhảy" tại mốc $5$ kg, tức là hàm số $f$ liên tục trên $(0; +\infty)$, thì $a$ bằng bao nhiêu?`,
      options: [r`$20$`, r`$15$`, r`$35$`, r`$25$`],
      answer: 0,
      steps: [
        r`Trên $(0; 5)$ và $(5; +\infty)$, $f$ là hàm bậc nhất nên liên tục. Chỉ cần xét tại $x = 5$.`,
        r`$f(5) = 15 + 4 \cdot 5 = 35$, và $\lim\limits_{x \to 5^-} f(x) = 35$.`,
        r`$\lim\limits_{x \to 5^+} f(x) = a + 3 \cdot 5 = a + 15$.`,
        r`Hàm số liên tục tại $x = 5$ khi $a + 15 = 35$.`,
        r`Vậy $a = 20$.`,
      ],
    },
  ],
};

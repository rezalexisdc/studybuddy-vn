// Toán 11, chương 5: Giới hạn của hàm số.
import { plot } from "../figures.js";

const r = String.raw;

// y = (x² − 1)/(x − 1) = x + 1 với x ≠ 1: đường thẳng thủng một lỗ tại (1; 2).
const figLo = plot({
  x: [-2, 3.2],
  y: [-1, 4.2],
  unit: 44,
  curves: [
    { f: (x) => x + 1, from: -2, to: 0.95 },
    { f: (x) => x + 1, from: 1.05, to: 3.2 },
  ],
  segments: [
    [1, 0, 1, 1.93],
    [0, 2, 0.93, 2],
  ],
  points: [{ x: 1, y: 2, open: true }],
  xticks: [1],
  yticks: [2],
});

// f(x) = x + 2 khi x < 1, f(x) = x² khi x ≥ 1: đồ thị nhảy tại x = 1.
const figNhay = plot({
  x: [-2.4, 2.6],
  y: [-0.6, 4.6],
  unit: 44,
  curves: [
    { f: (x) => x + 2, from: -2.4, to: 0.95 },
    { f: (x) => x * x, from: 1, to: 2.12 },
  ],
  segments: [
    [1, 0, 1, 2.93],
    [0, 3, 0.93, 3],
    [0, 1, 1, 1],
  ],
  points: [
    { x: 1, y: 3, open: true },
    { x: 1, y: 1 },
  ],
  xticks: [1],
  yticks: [1, 3],
});

export default {
  title: "Giới hạn của hàm số",
  goals: [
    r`Hiểu giới hạn của hàm số tại một điểm, giới hạn một bên, giới hạn tại vô cực và giới hạn vô cực.`,
    r`Tính được giới hạn bằng cách thay số, và khử dạng vô định $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$ bằng phân tích nhân tử hoặc nhân liên hợp.`,
  ],
  blocks: [
    { type: "heading", text: "Giới hạn tại một điểm" },
    {
      type: "text",
      text: r`Hàm số $f(x) = \dfrac{x^2 - 1}{x - 1}$ không xác định tại $x = 1$. Nhưng khi $x$ càng gần $1$ thì $f(x)$ càng gần $2$. Ta nói $f(x)$ có giới hạn là $2$ khi $x$ dần tới $1$.`,
    },
    {
      type: "table",
      table: {
        head: [r`$x$`, r`$0{,}9$`, r`$0{,}99$`, r`$1{,}01$`, r`$1{,}1$`],
        rows: [[r`$f(x)$`, r`$1{,}9$`, r`$1{,}99$`, r`$2{,}01$`, r`$2{,}1$`]],
      },
    },
    { type: "figure", svg: figLo, caption: "Đồ thị của hàm số f là đường thẳng y = x + 1 bỏ đi điểm (1; 2)." },
    {
      type: "key",
      title: "Giới hạn hữu hạn tại một điểm",
      text: r`Hàm số $f(x)$ có giới hạn là số $L$ khi $x$ dần tới $x_0$ nếu với mọi dãy số $(x_n)$ mà $x_n \neq x_0$ và $x_n \to x_0$, ta đều có $f(x_n) \to L$. Kí hiệu: $\lim\limits_{x \to x_0} f(x) = L$. Giới hạn này không phụ thuộc vào giá trị của $f$ tại $x_0$: hàm số có thể không xác định tại $x_0$.`,
    },
    {
      type: "key",
      title: "Quy tắc tính",
      text: r`Nếu $\lim\limits_{x \to x_0} f(x) = L$ và $\lim\limits_{x \to x_0} g(x) = M$ thì giới hạn của tổng, hiệu, tích, thương (khi $M \neq 0$) lần lượt bằng $L + M$, $L - M$, $L \cdot M$, $\dfrac{L}{M}$. Hệ quả: với đa thức, phân thức, căn thức xác định tại $x_0$, ta chỉ cần thay $x = x_0$ vào để tính giới hạn.`,
    },
    { type: "heading", text: "Khử dạng vô định 0/0" },
    {
      type: "text",
      text: r`Nếu thay $x = x_0$ mà cả tử và mẫu cùng bằng $0$ thì chưa kết luận được. Ta biến đổi để rút gọn nhân tử $(x - x_0)$ rồi mới thay số.`,
    },
    {
      type: "list",
      items: [
        r`Tử và mẫu là đa thức: phân tích thành nhân tử, rút gọn $(x - x_0)$.`,
        r`Có căn thức: nhân cả tử và mẫu với biểu thức liên hợp, rồi rút gọn $(x - x_0)$.`,
      ],
    },
    {
      type: "example",
      q: r`Tính $\lim\limits_{x \to 2} \dfrac{x^2 - 5x + 6}{x^2 - 4}$.`,
      steps: [
        r`Thay $x = 2$: tử bằng $4 - 10 + 6 = 0$, mẫu bằng $4 - 4 = 0$. Đây là dạng $\dfrac{0}{0}$.`,
        r`Phân tích: $x^2 - 5x + 6 = (x - 2)(x - 3)$ và $x^2 - 4 = (x - 2)(x + 2)$.`,
        r`Với $x \neq 2$, rút gọn $(x - 2)$: $\dfrac{x^2 - 5x + 6}{x^2 - 4} = \dfrac{x - 3}{x + 2}$.`,
        r`Thay $x = 2$: $\dfrac{2 - 3}{2 + 2} = -\dfrac{1}{4}$.`,
        r`Vậy giới hạn bằng $-\dfrac{1}{4}$.`,
      ],
    },
    {
      type: "example",
      q: r`Tính $\lim\limits_{x \to 3} \dfrac{\sqrt{x + 1} - 2}{x - 3}$.`,
      steps: [
        r`Thay $x = 3$: tử bằng $\sqrt{4} - 2 = 0$, mẫu bằng $0$. Đây là dạng $\dfrac{0}{0}$ có căn.`,
        r`Nhân cả tử và mẫu với liên hợp $\sqrt{x + 1} + 2$. Tử trở thành $(x + 1) - 4 = x - 3$.`,
        r`$\dfrac{\sqrt{x + 1} - 2}{x - 3} = \dfrac{x - 3}{(x - 3)\left(\sqrt{x + 1} + 2\right)} = \dfrac{1}{\sqrt{x + 1} + 2}$ (với $x \neq 3$).`,
        r`Thay $x = 3$: $\dfrac{1}{\sqrt{4} + 2} = \dfrac{1}{4}$.`,
        r`Vậy giới hạn bằng $\dfrac{1}{4}$.`,
      ],
    },
    { type: "heading", text: "Giới hạn một bên" },
    {
      type: "key",
      title: "Giới hạn bên phải, bên trái",
      text: r`$\lim\limits_{x \to x_0^+} f(x)$ là giới hạn khi $x$ dần tới $x_0$ với $x > x_0$ (bên phải). $\lim\limits_{x \to x_0^-} f(x)$ là giới hạn khi $x$ dần tới $x_0$ với $x < x_0$ (bên trái). $\lim\limits_{x \to x_0} f(x) = L$ khi và chỉ khi $\lim\limits_{x \to x_0^+} f(x) = \lim\limits_{x \to x_0^-} f(x) = L$.`,
    },
    {
      type: "example",
      q: r`Cho hàm số $f(x) = \begin{cases} x + 2 & \text{khi } x < 1 \\ x^2 & \text{khi } x \geq 1 \end{cases}$. Hàm số có giới hạn khi $x \to 1$ không?`,
      figure: figNhay,
      steps: [
        r`Bên trái ($x < 1$) dùng công thức $x + 2$: $\lim\limits_{x \to 1^-} f(x) = 1 + 2 = 3$.`,
        r`Bên phải ($x > 1$) dùng công thức $x^2$: $\lim\limits_{x \to 1^+} f(x) = 1^2 = 1$.`,
        r`Hai giới hạn một bên khác nhau: $3 \neq 1$.`,
        r`Vậy không tồn tại $\lim\limits_{x \to 1} f(x)$.`,
      ],
    },
    { type: "heading", text: "Giới hạn tại vô cực" },
    {
      type: "key",
      title: "Khi x dần tới vô cực",
      text: r`$\lim\limits_{x \to +\infty} f(x) = L$ nghĩa là $f(x)$ gần $L$ tuỳ ý khi $x$ đủ lớn. Tương tự với $x \to -\infty$. Cần nhớ: $\lim\limits_{x \to \pm\infty} \dfrac{c}{x^k} = 0$ với $k$ nguyên dương. Gặp dạng $\dfrac{\infty}{\infty}$: chia cả tử và mẫu cho luỹ thừa cao nhất của $x$ ở mẫu.`,
    },
    {
      type: "example",
      q: r`Tính $\lim\limits_{x \to -\infty} \dfrac{\sqrt{4x^2 + 1}}{x - 3}$.`,
      steps: [
        r`Đưa $x^2$ ra ngoài căn: $\sqrt{4x^2 + 1} = |x|\sqrt{4 + \dfrac{1}{x^2}}$.`,
        r`Vì $x \to -\infty$ nên $x < 0$, do đó $|x| = -x$. Tử bằng $-x\sqrt{4 + \dfrac{1}{x^2}}$.`,
        r`Mẫu: $x - 3 = x\left(1 - \dfrac{3}{x}\right)$.`,
        r`Rút gọn $x$: $\dfrac{\sqrt{4x^2 + 1}}{x - 3} = \dfrac{-\sqrt{4 + \dfrac{1}{x^2}}}{1 - \dfrac{3}{x}}$.`,
        r`Khi $x \to -\infty$: $\dfrac{1}{x^2} \to 0$ và $\dfrac{3}{x} \to 0$. Vậy giới hạn bằng $\dfrac{-\sqrt{4}}{1} = -2$.`,
      ],
    },
    { type: "heading", text: "Giới hạn vô cực" },
    {
      type: "key",
      title: "Khi f(x) dần tới vô cực",
      text: r`$\lim\limits_{x \to a^+} \dfrac{1}{x - a} = +\infty$ và $\lim\limits_{x \to a^-} \dfrac{1}{x - a} = -\infty$. Tổng quát: nếu tử dần tới số $L \neq 0$ và mẫu dần tới $0$ thì thương dần tới vô cực. Dấu của kết quả là dấu của $L$ chia cho dấu của mẫu: cùng dấu thì được $+\infty$, trái dấu thì được $-\infty$.`,
    },
    {
      type: "example",
      q: r`Tính $\lim\limits_{x \to 2^+} \dfrac{x - 5}{x - 2}$.`,
      steps: [
        r`Tử: $\lim\limits_{x \to 2^+} (x - 5) = -3 < 0$.`,
        r`Mẫu: $\lim\limits_{x \to 2^+} (x - 2) = 0$, và $x - 2 > 0$ vì $x > 2$.`,
        r`Tử âm, mẫu dương và dần tới $0$: thương là số âm, có giá trị tuyệt đối lớn tuỳ ý.`,
        r`Vậy $\lim\limits_{x \to 2^+} \dfrac{x - 5}{x - 2} = -\infty$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: (1) khi $x \to -\infty$ lại viết $\sqrt{x^2} = x$. Đúng phải là $\sqrt{x^2} = |x| = -x$. (2) Gặp dạng $\dfrac{0}{0}$ mà kết luận ngay giới hạn bằng $0$, bằng $1$ hoặc không tồn tại. Phải rút gọn trước rồi mới thay số.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tính $\lim\limits_{x \to 2} (x^3 - 3x + 1)$.`,
      options: [r`$3$`, r`$1$`, r`$15$`, r`$-1$`],
      answer: 0,
      steps: [
        r`Hàm số là đa thức, xác định tại $x = 2$, nên chỉ cần thay số.`,
        r`$2^3 - 3 \cdot 2 + 1 = 8 - 6 + 1$.`,
        r`Vậy giới hạn bằng $3$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tính $\lim\limits_{x \to -3} \dfrac{x^2 + x - 6}{x^2 + 3x}$.`,
      options: [r`$0$`, r`$-\dfrac{5}{3}$`, r`$1$`, r`$\dfrac{5}{3}$`],
      answer: 3,
      steps: [
        r`Thay $x = -3$: tử bằng $9 - 3 - 6 = 0$, mẫu bằng $9 - 9 = 0$. Dạng $\dfrac{0}{0}$.`,
        r`Phân tích: $x^2 + x - 6 = (x + 3)(x - 2)$ và $x^2 + 3x = x(x + 3)$.`,
        r`Với $x \neq -3$, rút gọn $(x + 3)$: phân thức bằng $\dfrac{x - 2}{x}$.`,
        r`Thay $x = -3$: $\dfrac{-3 - 2}{-3} = \dfrac{5}{3}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = \dfrac{3x - 1}{x - 2}$.`,
      statements: [
        {
          text: r`$\lim\limits_{x \to +\infty} f(x) = 3$.`,
          answer: true,
          steps: [
            r`Chia cả tử và mẫu cho $x$: $f(x) = \dfrac{3 - \dfrac{1}{x}}{1 - \dfrac{2}{x}}$.`,
            r`Khi $x \to +\infty$: $\dfrac{1}{x} \to 0$ và $\dfrac{2}{x} \to 0$.`,
            r`Giới hạn bằng $\dfrac{3}{1} = 3$. Khẳng định đúng.`,
          ],
        },
        {
          text: r`$\lim\limits_{x \to 1} f(x) = 2$.`,
          answer: false,
          explain: r`Hàm số xác định tại $x = 1$ nên thay số: $f(1) = \dfrac{3 - 1}{1 - 2} = -2$, không phải $2$.`,
        },
        {
          text: r`$\lim\limits_{x \to 2^+} f(x) = -\infty$.`,
          answer: false,
          steps: [
            r`Tử: $3x - 1 \to 3 \cdot 2 - 1 = 5 > 0$.`,
            r`Mẫu: $x - 2 \to 0$ và $x - 2 > 0$ khi $x > 2$.`,
            r`Tử dương, mẫu dương dần tới $0$ nên $\lim\limits_{x \to 2^+} f(x) = +\infty$. Khẳng định sai.`,
          ],
        },
        {
          text: r`$\lim\limits_{x \to 2^-} f(x) = -\infty$.`,
          answer: true,
          steps: [
            r`Tử: $3x - 1 \to 5 > 0$.`,
            r`Mẫu: $x - 2 \to 0$ và $x - 2 < 0$ khi $x < 2$.`,
            r`Tử dương, mẫu âm dần tới $0$ nên $\lim\limits_{x \to 2^-} f(x) = -\infty$. Khẳng định đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính $\lim\limits_{x \to 0} \dfrac{\sqrt{x + 4} - 2}{x}$.`,
      answer: "0,25",
      steps: [
        r`Thay $x = 0$ được dạng $\dfrac{0}{0}$. Nhân cả tử và mẫu với liên hợp $\sqrt{x + 4} + 2$.`,
        r`Tử trở thành $(x + 4) - 4 = x$.`,
        r`Với $x \neq 0$: $\dfrac{\sqrt{x + 4} - 2}{x} = \dfrac{x}{x\left(\sqrt{x + 4} + 2\right)} = \dfrac{1}{\sqrt{x + 4} + 2}$.`,
        r`Thay $x = 0$: $\dfrac{1}{\sqrt{4} + 2} = \dfrac{1}{4} = 0{,}25$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho hàm số $f(x) = \begin{cases} \dfrac{x^2 - 4}{x - 2} & \text{khi } x > 2 \\ ax + 1 & \text{khi } x \leq 2 \end{cases}$. Tìm $a$ để tồn tại $\lim\limits_{x \to 2} f(x)$.`,
      answer: "1,5",
      steps: [
        r`Bên phải: với $x > 2$, $\dfrac{x^2 - 4}{x - 2} = \dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$. Vậy $\lim\limits_{x \to 2^+} f(x) = 4$.`,
        r`Bên trái: $\lim\limits_{x \to 2^-} f(x) = \lim\limits_{x \to 2^-} (ax + 1) = 2a + 1$.`,
        r`Giới hạn tại $x = 2$ tồn tại khi hai giới hạn một bên bằng nhau: $2a + 1 = 4$.`,
        r`Vậy $a = \dfrac{3}{2} = 1{,}5$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tính $\lim\limits_{x \to -\infty} \left(\sqrt{x^2 + 2x} + x\right)$.`,
      options: [r`$0$`, r`$1$`, r`$-1$`, r`$-\infty$`],
      answer: 2,
      steps: [
        r`Khi $x \to -\infty$: $\sqrt{x^2 + 2x} \to +\infty$ còn $x \to -\infty$, nên chưa thể cộng ngay. Ta nhân liên hợp.`,
        r`$\sqrt{x^2 + 2x} + x = \dfrac{(x^2 + 2x) - x^2}{\sqrt{x^2 + 2x} - x} = \dfrac{2x}{\sqrt{x^2 + 2x} - x}$.`,
        r`Vì $x < 0$ nên $\sqrt{x^2 + 2x} = |x|\sqrt{1 + \dfrac{2}{x}} = -x\sqrt{1 + \dfrac{2}{x}}$.`,
        r`Mẫu bằng $-x\left(\sqrt{1 + \dfrac{2}{x}} + 1\right)$. Rút gọn $x$: biểu thức bằng $\dfrac{-2}{\sqrt{1 + \dfrac{2}{x}} + 1}$.`,
        r`Khi $x \to -\infty$: $\dfrac{2}{x} \to 0$, nên giới hạn bằng $\dfrac{-2}{1 + 1} = -1$.`,
      ],
    },
  ],
};

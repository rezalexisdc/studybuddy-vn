// Toán 10, chương 6: Dấu của tam thức bậc hai và bất phương trình bậc hai một ẩn.
import { plot, bbt } from "../figures.js";

const r = String.raw;

// Bảng xét dấu của f(x) = −x² + x + 6.
const signExample = bbt({ x: ["−∞", "−2", "3", "+∞"], d: ["−", "0", "+", "0", "−"], names: ["x", "f(x)"] });

// Parabol y = −x² + x + 6: phần nằm trên trục hoành ứng với f(x) > 0.
const figExample = plot({
  x: [-5, 6],
  y: [-3.4, 7.2],
  unitX: 28,
  unitY: 22,
  curves: [{ f: (x) => -x * x + x + 6 }],
  fills: [{ f: (x) => -x * x + x + 6, g: () => 0, from: -2, to: 3 }],
  points: [
    { x: -2, y: 0, label: "−2", dx: -22, dy: -6 },
    { x: 3, y: 0, label: "3", dx: 7, dy: -6 },
  ],
  labels: [
    { x: 1.3, y: 1.2, text: "f(x) > 0", anchor: "middle" },
    { x: -2.7, y: -2.6, text: "f(x) < 0", anchor: "end" },
    { x: 3.7, y: -2.6, text: "f(x) < 0" },
  ],
});

// Bảng xét dấu cho câu luyện tập: f(x) = −2x² + 3x + 5, nghiệm −1 và 5/2.
const signPractice = bbt({ x: ["−∞", "−1", "5/2", "+∞"], d: ["−", "0", "+", "0", "−"], names: ["x", "f(x)"] });

export default {
  title: "Dấu của tam thức bậc hai và bất phương trình bậc hai",
  goals: [
    r`Xét được dấu của tam thức bậc hai dựa vào $\Delta$ và dấu của hệ số $a$.`,
    r`Giải được bất phương trình bậc hai một ẩn.`,
    r`Vận dụng vào bài toán tìm tham số và bài toán thực tế (khi nào thì có lãi).`,
  ],
  blocks: [
    { type: "heading", text: "Tam thức bậc hai" },
    {
      type: "text",
      text: r`Tam thức bậc hai (đối với $x$) là biểu thức $f(x) = ax^2 + bx + c$ với $a \ne 0$. Nghiệm của phương trình $ax^2 + bx + c = 0$ cũng gọi là nghiệm của tam thức. Đồ thị của $y = f(x)$ là một parabol: $f(x) > 0$ ở chỗ parabol nằm trên trục hoành, $f(x) < 0$ ở chỗ parabol nằm dưới trục hoành.`,
    },
    {
      type: "key",
      title: "Định lí về dấu của tam thức bậc hai",
      text: r`Cho $f(x) = ax^2 + bx + c$ ($a \ne 0$), $\Delta = b^2 - 4ac$. Nếu $\Delta < 0$: $f(x)$ cùng dấu với $a$ với mọi $x$. Nếu $\Delta = 0$: $f(x)$ cùng dấu với $a$ với mọi $x \ne -\dfrac{b}{2a}$. Nếu $\Delta > 0$: $f(x)$ có hai nghiệm $x_1 < x_2$; $f(x)$ trái dấu với $a$ khi $x_1 < x < x_2$, và cùng dấu với $a$ khi $x < x_1$ hoặc $x > x_2$.`,
    },
    {
      type: "text",
      text: r`Cách nhớ cho trường hợp $\Delta > 0$: "trong trái, ngoài cùng". Giữa hai nghiệm thì trái dấu với $a$, ngoài hai nghiệm thì cùng dấu với $a$. Có thể dùng $\Delta' = b'^2 - ac$ (với $b = 2b'$) thay cho $\Delta$, vì hai số này cùng dấu.`,
    },
    {
      type: "example",
      q: r`Xét dấu tam thức $f(x) = -x^2 + x + 6$.`,
      steps: [
        r`$a = -1 < 0$ và $\Delta = 1 + 24 = 25 > 0$.`,
        r`$f(x) = 0 \Leftrightarrow x = -2$ hoặc $x = 3$.`,
        r`Giữa hai nghiệm, $f(x)$ trái dấu với $a$, tức dương; ngoài hai nghiệm, $f(x)$ cùng dấu với $a$, tức âm.`,
        { text: r`Bảng xét dấu:`, figure: signExample },
        { text: r`Kết luận: $f(x) > 0$ khi $-2 < x < 3$; $f(x) < 0$ khi $x < -2$ hoặc $x > 3$.`, figure: figExample },
      ],
    },
    { type: "heading", text: "Bất phương trình bậc hai một ẩn" },
    {
      type: "key",
      title: "Cách giải",
      text: r`Bất phương trình bậc hai một ẩn có dạng $ax^2 + bx + c > 0$ (hoặc $<$, $\ge$, $\le$) với $a \ne 0$. Để giải: xét dấu tam thức $f(x) = ax^2 + bx + c$, rồi chọn các khoảng mà $f(x)$ có dấu đúng như yêu cầu. Với dấu $\ge$ hoặc $\le$, nhớ lấy cả các nghiệm của tam thức.`,
    },
    {
      type: "example",
      q: r`Giải bất phương trình $2x^2 - 5x + 2 \le 0$.`,
      steps: [
        r`$f(x) = 2x^2 - 5x + 2$ có $a = 2 > 0$, $\Delta = 25 - 16 = 9 > 0$.`,
        r`Hai nghiệm: $x = \dfrac{5 - 3}{4} = \dfrac{1}{2}$ và $x = \dfrac{5 + 3}{4} = 2$.`,
        r`$f(x) \le 0$ khi $x$ nằm giữa hai nghiệm (trái dấu với $a$), kể cả hai nghiệm.`,
        r`Tập nghiệm: $S = \left[\dfrac{1}{2}; 2\right]$.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm $m$ để $x^2 - 2mx + m + 6 > 0$ với mọi $x \in \mathbb{R}$.`,
      steps: [
        r`Tam thức có $a = 1 > 0$. Nó dương với mọi $x$ khi và chỉ khi $\Delta' < 0$ (nếu $\Delta' \ge 0$ thì tam thức có nghiệm, tại đó nó bằng $0$).`,
        r`$\Delta' = m^2 - (m + 6) = m^2 - m - 6$.`,
        r`$m^2 - m - 6 < 0$. Tam thức này (ẩn $m$) có nghiệm $-2$ và $3$, hệ số $1 > 0$, nên âm khi $-2 < m < 3$.`,
        r`Vậy $-2 < m < 3$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên xét dấu của $a$: với $a < 0$, "trong trái" nghĩa là giữa hai nghiệm tam thức dương. Quên lấy hai đầu mút khi bất phương trình có dấu $\le$ hoặc $\ge$. Khi $\Delta < 0$, bất phương trình $f(x) > 0$ có tập nghiệm $\mathbb{R}$ hoặc vô nghiệm tuỳ dấu của $a$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tập nghiệm của bất phương trình $x^2 - 3x - 4 < 0$ là`,
      options: [r`$(-1; 4)$`, r`$(-\infty; -1) \cup (4; +\infty)$`, r`$(-4; 1)$`, r`$[-1; 4]$`],
      answer: 0,
      steps: [
        r`$x^2 - 3x - 4 = 0 \Leftrightarrow x = -1$ hoặc $x = 4$.`,
        r`$a = 1 > 0$, tam thức âm khi $x$ nằm giữa hai nghiệm.`,
        r`Dấu $<$ là dấu ngặt nên không lấy hai nghiệm. Tập nghiệm $(-1; 4)$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tam thức nào sau đây dương với mọi $x \in \mathbb{R}$?`,
      options: [r`$x^2 - 4x + 4$`, r`$x^2 - 2x + 3$`, r`$-x^2 + x + 1$`, r`$x^2 + x - 1$`],
      answer: 1,
      steps: [
        r`$x^2 - 4x + 4 = (x - 2)^2$ bằng $0$ tại $x = 2$: không dương với mọi $x$.`,
        r`$x^2 - 2x + 3$: $a = 1 > 0$, $\Delta' = 1 - 3 = -2 < 0$, nên dương với mọi $x$.`,
        r`$-x^2 + x + 1$ có $a < 0$; $x^2 + x - 1$ có $\Delta = 5 > 0$: cả hai đều có lúc âm.`,
        r`Đáp án: $x^2 - 2x + 3$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho tam thức $f(x) = -2x^2 + 3x + 5$, có bảng xét dấu như hình.`,
      figure: signPractice,
      statements: [
        { text: r`$f(3) > 0$.`, answer: false, explain: r`$f(3) = -18 + 9 + 5 = -4 < 0$. (Thật vậy, $3 > \dfrac{5}{2}$ nằm ngoài khoảng hai nghiệm nên $f(3)$ cùng dấu với $a = -2$.)` },
        { text: r`$f(0) > 0$.`, answer: true, explain: r`$f(0) = 5 > 0$. ($0$ nằm giữa hai nghiệm $-1$ và $\dfrac{5}{2}$.)` },
        {
          text: r`$f(x) > 0$ với mọi $x > 0$.`,
          answer: false,
          explain: r`$f(x) > 0$ chỉ khi $-1 < x < \dfrac{5}{2}$. Ví dụ $x = 3 > 0$ nhưng $f(3) = -4 < 0$. Mệnh đề sai.`,
        },
        {
          text: r`Tập nghiệm của bất phương trình $f(x) \ge 0$ chứa đúng $4$ số nguyên.`,
          answer: true,
          steps: [
            r`$f(x) = 0 \Leftrightarrow x = -1$ hoặc $x = \dfrac{5}{2}$.`,
            r`$a < 0$ nên $f(x) \ge 0 \Leftrightarrow -1 \le x \le \dfrac{5}{2}$.`,
            r`Các số nguyên trong $\left[-1; \dfrac{5}{2}\right]$: $-1, 0, 1, 2$. Có đúng $4$ số. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Có bao nhiêu số nguyên $m$ để $x^2 + 2(m - 1)x + m + 5 > 0$ với mọi $x \in \mathbb{R}$?`,
      answer: "4",
      steps: [
        r`$a = 1 > 0$, nên cần $\Delta' < 0$.`,
        r`$\Delta' = (m - 1)^2 - (m + 5) = m^2 - 3m - 4$.`,
        r`$m^2 - 3m - 4 < 0 \Leftrightarrow -1 < m < 4$.`,
        r`Các số nguyên: $0, 1, 2, 3$. Có $4$ số.`,
      ],
    },
    {
      kind: "short",
      q: r`Một xưởng làm $x$ trăm sản phẩm thì lợi nhuận là $P(x) = -x^2 + 60x - 500$ (triệu đồng). Có bao nhiêu giá trị nguyên dương của $x$ để xưởng có lãi, tức $P(x) > 0$?`,
      answer: "39",
      steps: [
        r`$P(x) > 0 \Leftrightarrow -x^2 + 60x - 500 > 0 \Leftrightarrow x^2 - 60x + 500 < 0$.`,
        r`$x^2 - 60x + 500 = 0 \Leftrightarrow x = 10$ hoặc $x = 50$.`,
        r`Tam thức có $a = 1 > 0$, âm khi $10 < x < 50$.`,
        r`Các số nguyên từ $11$ đến $49$: có $49 - 11 + 1 = 39$ giá trị.`,
      ],
    },
  ],
};

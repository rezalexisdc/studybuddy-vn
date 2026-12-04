// Toán 10, chương 4: Vectơ trong mặt phẳng toạ độ (toạ độ vectơ, toạ độ điểm, biểu thức toạ độ các phép toán).
import { plot } from "../figures.js";

const r = String.raw;

// Window and scale of the figure below, so arrows can be added in the same coordinates as plot().
const W = { x: [-2, 5], y: [-3, 3], unit: 34 };
const PX = (v) => 14 + (v - W.x[0]) * W.unit;
const PY = (v) => 14 + (W.y[1] - v) * W.unit;
const n1 = (v) => Math.round(v * 10) / 10;
function arrow(x1, y1, x2, y2, width = 2) {
  const [a, b, c, d] = [PX(x1), PY(y1), PX(x2), PY(y2)];
  const len = Math.hypot(c - a, d - b);
  const ux = (c - a) / len;
  const uy = (d - b) / len;
  const s = 10;
  const px = -uy * s * 0.45;
  const py = ux * s * 0.45;
  return `<path d="M${n1(a)} ${n1(b)}L${n1(c)} ${n1(d)}" stroke-width="${width}"/><path d="M${n1(c - ux * s + px)} ${n1(d - uy * s + py)}L${n1(c)} ${n1(d)}L${n1(c - ux * s - px)} ${n1(d - uy * s - py)}" stroke-width="${width}"/>`;
}

// A(1; 2), B(4; −2): AB→ = (3; −4). Các vectơ đơn vị i→, j→ ở gốc O.
const figCoords = plot({
  ...W,
  segments: [
    [1, 2, 4, 2],
    [4, 2, 4, -2],
  ],
  points: [
    { x: 1, y: 2, label: "A(1; 2)", dx: 8, dy: -8 },
    { x: 4, y: -2, label: "B(4; −2)", dx: -10, dy: 14 },
  ],
  xticks: [[1, "below"], [4, "above"]],
  yticks: [2, -2],
  labels: [
    { x: 2.9, y: 1.6, text: "3", anchor: "middle" },
    { x: 4.15, y: -1, text: "−4" },
    { x: 0.35, y: -0.45, text: "i" },
    { x: -0.4, y: 0.4, text: "j" },
  ],
}).replace("</svg>", `${arrow(1, 2, 4, -2)}${arrow(0, 0, 1, 0, 2.4)}${arrow(0, 0, 0, 1, 2.4)}</svg>`);

export default {
  title: "Vectơ trong mặt phẳng toạ độ",
  goals: [
    r`Hiểu toạ độ của vectơ, toạ độ của điểm; tính được toạ độ của $\overrightarrow{AB}$ và độ dài $AB$.`,
    r`Tính được toạ độ của tổng, hiệu, tích vectơ với số; toạ độ trung điểm, trọng tâm.`,
    r`Dùng toạ độ để kiểm tra hai vectơ cùng phương, ba điểm thẳng hàng, tìm đỉnh hình bình hành; áp dụng vào bài toán lực.`,
  ],
  blocks: [
    { type: "heading", text: "Toạ độ của vectơ" },
    {
      type: "text",
      text: r`Trên mặt phẳng toạ độ $Oxy$, gọi $\vec{i}$ là vectơ đơn vị trên trục $Ox$ (dài $1$, chỉ sang phải) và $\vec{j}$ là vectơ đơn vị trên trục $Oy$ (dài $1$, chỉ lên trên). Mọi vectơ đều phân tích được theo $\vec{i}$ và $\vec{j}$.`,
    },
    {
      type: "key",
      title: "Toạ độ vectơ và toạ độ điểm",
      text: r`$\vec{u} = (x; y)$ nghĩa là $\vec{u} = x\vec{i} + y\vec{j}$. Toạ độ của điểm $M$ là toạ độ của vectơ $\overrightarrow{OM}$: $M(x; y) \Leftrightarrow \overrightarrow{OM} = x\vec{i} + y\vec{j}$. Hai vectơ bằng nhau khi và chỉ khi chúng có cùng hoành độ và cùng tung độ.`,
    },
    {
      type: "key",
      title: "Vectơ nối hai điểm",
      text: r`Với $A(x_A; y_A)$ và $B(x_B; y_B)$: $\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$ (lấy điểm cuối trừ điểm đầu). Độ dài: $AB = |\overrightarrow{AB}| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$. Với $\vec{u} = (x; y)$: $|\vec{u}| = \sqrt{x^2 + y^2}$.`,
    },
    {
      type: "figure",
      svg: figCoords,
      caption: r`Đi từ $A(1; 2)$ đến $B(4; -2)$: sang phải $3$ đơn vị, xuống $4$ đơn vị, nên $\overrightarrow{AB} = (3; -4)$ và $AB = \sqrt{3^2 + 4^2} = 5$.`,
    },
    { type: "heading", text: "Biểu thức toạ độ của các phép toán" },
    {
      type: "key",
      title: "Cộng, trừ, nhân với số",
      text: r`Với $\vec{u} = (x; y)$, $\vec{v} = (x'; y')$ và số $k$: $\vec{u} + \vec{v} = (x + x'; y + y')$, $\vec{u} - \vec{v} = (x - x'; y - y')$, $k\vec{u} = (kx; ky)$. Hai vectơ $\vec{u}$, $\vec{v}$ (với $\vec{v} \ne \vec{0}$) cùng phương khi và chỉ khi có số $k$ để $\vec{u} = k\vec{v}$; khi $x'$, $y'$ khác $0$ điều này nghĩa là $\dfrac{x}{x'} = \dfrac{y}{y'}$. Cách viết gọn: $xy' - x'y = 0$.`,
    },
    {
      type: "key",
      title: "Trung điểm và trọng tâm",
      text: r`Trung điểm $M$ của $AB$: $M\left(\dfrac{x_A + x_B}{2}; \dfrac{y_A + y_B}{2}\right)$. Trọng tâm $G$ của tam giác $ABC$: $G\left(\dfrac{x_A + x_B + x_C}{3}; \dfrac{y_A + y_B + y_C}{3}\right)$.`,
    },
    {
      type: "example",
      q: r`Cho $A(1; 2)$, $B(4; -2)$, $C(-2; 3)$. Tìm toạ độ trung điểm $M$ của $BC$, trọng tâm $G$ của tam giác $ABC$ và điểm $D$ sao cho $ABCD$ là hình bình hành.`,
      steps: [
        r`$M\left(\dfrac{4 + (-2)}{2}; \dfrac{-2 + 3}{2}\right) = \left(1; \dfrac{1}{2}\right)$.`,
        r`$G\left(\dfrac{1 + 4 - 2}{3}; \dfrac{2 - 2 + 3}{3}\right) = (1; 1)$.`,
        r`$ABCD$ là hình bình hành khi $\overrightarrow{AD} = \overrightarrow{BC}$. Ta có $\overrightarrow{BC} = (-2 - 4; 3 - (-2)) = (-6; 5)$.`,
        r`Gọi $D(x; y)$: $\overrightarrow{AD} = (x - 1; y - 2) = (-6; 5)$, nên $x = -5$, $y = 7$.`,
        r`Vậy $D(-5; 7)$. (Kiểm tra: $A$, $B$, $C$ không thẳng hàng vì $\overrightarrow{AB} = (3; -4)$ và $\overrightarrow{AC} = (-3; 1)$ không cùng phương.)`,
      ],
    },
    {
      type: "example",
      q: r`Cho $A(1; 1)$, $B(3; 5)$, $C(m; 9)$. Tìm $m$ để ba điểm $A$, $B$, $C$ thẳng hàng.`,
      steps: [
        r`$\overrightarrow{AB} = (2; 4)$ và $\overrightarrow{AC} = (m - 1; 8)$.`,
        r`$A$, $B$, $C$ thẳng hàng khi $\overrightarrow{AC}$ cùng phương với $\overrightarrow{AB}$: $\dfrac{m - 1}{2} = \dfrac{8}{4}$.`,
        r`$\dfrac{m - 1}{2} = 2 \Leftrightarrow m - 1 = 4 \Leftrightarrow m = 5$.`,
        r`Kiểm tra: $C(5; 9)$, $\overrightarrow{AC} = (4; 8) = 2\overrightarrow{AB}$. Vậy $m = 5$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Tính $\overrightarrow{AB}$ bằng "điểm đầu trừ điểm cuối": sai dấu cả hai toạ độ. Khi tìm đỉnh $D$ của hình bình hành $ABCD$, nhớ thứ tự các đỉnh: $\overrightarrow{AD} = \overrightarrow{BC}$ (hay $\overrightarrow{AB} = \overrightarrow{DC}$), không phải $\overrightarrow{AD} = \overrightarrow{CB}$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho $\vec{a} = (2; -1)$ và $\vec{b} = (-3; 4)$. Toạ độ của vectơ $2\vec{a} - \vec{b}$ là`,
      options: [r`$(7; -6)$`, r`$(1; 2)$`, r`$(7; 2)$`, r`$(-7; 6)$`],
      answer: 0,
      steps: [
        r`$2\vec{a} = (4; -2)$.`,
        r`$2\vec{a} - \vec{b} = (4 - (-3); -2 - 4)$.`,
        r`$2\vec{a} - \vec{b} = (7; -6)$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hai điểm $A(-1; 3)$ và $B(5; -5)$. Độ dài đoạn $AB$ là`,
      options: [r`$8$`, r`$14$`, r`$10$`, r`$2\sqrt{7}$`],
      answer: 2,
      steps: [
        r`$\overrightarrow{AB} = (5 - (-1); -5 - 3) = (6; -8)$.`,
        r`$AB = \sqrt{6^2 + (-8)^2} = \sqrt{36 + 64} = \sqrt{100}$.`,
        r`$AB = 10$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(2; 1)$, $B(-1; 4)$, $C(5; 4)$.`,
      statements: [
        {
          text: r`Với $D(2; 7)$ thì $ABCD$ là hình bình hành.`,
          answer: false,
          steps: [
            r`$ABCD$ là hình bình hành khi $\overrightarrow{AD} = \overrightarrow{BC}$.`,
            r`$\overrightarrow{BC} = (6; 0)$, còn $\overrightarrow{AD} = (0; 6)$. Hai vectơ khác nhau.`,
            r`Đỉnh đúng là $D(8; 1)$. Điểm $(2; 7)$ cho hình bình hành $ABDC$ (thứ tự khác). Mệnh đề sai.`,
          ],
        },
        {
          text: r`Trọng tâm của tam giác $ABC$ là $G(2; 3)$.`,
          answer: true,
          explain: r`$x_G = \dfrac{2 - 1 + 5}{3} = 2$, $y_G = \dfrac{1 + 4 + 4}{3} = 3$. Vậy $G(2; 3)$.`,
        },
        {
          text: r`Trung điểm của $BC$ là $(3; 4)$.`,
          answer: false,
          explain: r`Trung điểm của $BC$ là $\left(\dfrac{-1 + 5}{2}; \dfrac{4 + 4}{2}\right) = (2; 4)$, không phải $(3; 4)$.`,
        },
        {
          text: r`$|\overrightarrow{AB}| = |\overrightarrow{AC}|$.`,
          answer: true,
          steps: [
            r`$\overrightarrow{AB} = (-3; 3)$, nên $|\overrightarrow{AB}| = \sqrt{9 + 9} = 3\sqrt{2}$.`,
            r`$\overrightarrow{AC} = (3; 3)$, nên $|\overrightarrow{AC}| = \sqrt{9 + 9} = 3\sqrt{2}$.`,
            r`Hai độ dài bằng nhau. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho $\vec{a} = (m - 1; 4)$ và $\vec{b} = (3; -2)$. Tìm $m$ để hai vectơ $\vec{a}$ và $\vec{b}$ cùng phương.`,
      answer: "-5",
      steps: [
        r`$\vec{a}$ cùng phương với $\vec{b}$ khi $\dfrac{m - 1}{3} = \dfrac{4}{-2}$.`,
        r`$\dfrac{m - 1}{3} = -2$.`,
        r`$m - 1 = -6$, nên $m = -5$.`,
        r`Kiểm tra: $\vec{a} = (-6; 4) = -2\vec{b}$. Vậy $m = -5$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật đứng yên dưới tác dụng của ba lực $\vec{F_1}$, $\vec{F_2}$, $\vec{F_3}$, tức là $\vec{F_1} + \vec{F_2} + \vec{F_3} = \vec{0}$. Trong hệ toạ độ (đơn vị trên mỗi trục là $1$ N), $\vec{F_1} = (3; 4)$ và $\vec{F_2} = (-1; 2)$. Tính độ lớn của $\vec{F_3}$ theo niutơn (làm tròn đến hàng phần trăm).`,
      answer: "6,32",
      steps: [
        r`$\vec{F_3} = -(\vec{F_1} + \vec{F_2})$.`,
        r`$\vec{F_1} + \vec{F_2} = (3 - 1; 4 + 2) = (2; 6)$, nên $\vec{F_3} = (-2; -6)$.`,
        r`$|\vec{F_3}| = \sqrt{(-2)^2 + (-6)^2} = \sqrt{40} = 2\sqrt{10}$.`,
        r`$2\sqrt{10} \approx 6{,}32$ N.`,
      ],
    },
  ],
};

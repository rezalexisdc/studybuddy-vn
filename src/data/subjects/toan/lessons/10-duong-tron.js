// Toán 10, chương 7: Đường tròn trong mặt phẳng toạ độ (phương trình, nhận dạng, tâm và bán kính, tiếp tuyến tại một điểm).
import { plot } from "../figures.js";

const r = String.raw;

// Đường tròn tâm I(2; −2), bán kính 5 (đường kính AB với A(−1; 2), B(5; −6)); tiếp tuyến tại M(5; 2): 3x + 4y − 23 = 0.
const up = (x) => -2 + Math.sqrt(Math.max(0, 25 - (x - 2) ** 2));
const down = (x) => -2 - Math.sqrt(Math.max(0, 25 - (x - 2) ** 2));
const figCircle = plot({
  x: [-3.8, 9.4],
  y: [-7.8, 4.4],
  unit: 24,
  curves: [
    { f: up, from: -3, to: 7 },
    { f: down, from: -3, to: 7 },
    { f: (x) => (23 - 3 * x) / 4, from: 2.2, to: 9.2 },
  ],
  segments: [
    [-1, 2, 5, -6],
    [2, -2, 5, 2],
  ],
  points: [
    { x: 2, y: -2, label: "I(2; −2)", dx: -8, dy: 16 },
    { x: -1, y: 2, label: "A", dx: -14, dy: -4 },
    { x: 5, y: -6, label: "B", dx: 8, dy: 12 },
    { x: 5, y: 2, label: "M(5; 2)", dx: 8, dy: -8 },
  ],
  labels: [{ x: 3.1, y: 3.7, text: "tiếp tuyến" }],
});

export default {
  title: "Đường tròn trong mặt phẳng toạ độ",
  goals: [
    r`Viết được phương trình đường tròn khi biết tâm và bán kính, hoặc biết các điều kiện xác định nó.`,
    r`Nhận biết một phương trình có phải là phương trình đường tròn không; tìm được tâm và bán kính.`,
    r`Viết được phương trình tiếp tuyến của đường tròn tại một điểm; giải bài toán thực tế (vùng phủ sóng).`,
  ],
  blocks: [
    { type: "heading", text: "Phương trình đường tròn" },
    {
      type: "text",
      text: r`Đường tròn tâm $I$, bán kính $R$ là tập hợp các điểm $M$ cách $I$ một khoảng đúng bằng $R$: $IM = R$. Với $I(a; b)$ và $M(x; y)$, ta có $IM^2 = (x - a)^2 + (y - b)^2$.`,
    },
    {
      type: "key",
      title: "Phương trình đường tròn",
      text: r`Đường tròn tâm $I(a; b)$, bán kính $R$ có phương trình $(x - a)^2 + (y - b)^2 = R^2$.`,
    },
    {
      type: "key",
      title: "Dạng khai triển",
      text: r`Phương trình $x^2 + y^2 - 2ax - 2by + c = 0$ là phương trình đường tròn khi và chỉ khi $a^2 + b^2 - c > 0$. Khi đó tâm là $I(a; b)$ và bán kính $R = \sqrt{a^2 + b^2 - c}$.`,
    },
    {
      type: "text",
      text: r`Để nhận dạng, kiểm tra ba điều: hệ số của $x^2$ và $y^2$ bằng nhau (chia cho hệ số đó để đưa về $1$), không có số hạng chứa $xy$, và $a^2 + b^2 - c > 0$. Chú ý dấu: hệ số của $x$ là $-2a$, nên $a$ bằng hệ số của $x$ chia cho $-2$.`,
    },
    {
      type: "example",
      q: r`Tìm tâm và bán kính của đường tròn $x^2 + y^2 - 4x + 6y - 3 = 0$.`,
      steps: [
        r`So với $x^2 + y^2 - 2ax - 2by + c = 0$: $-2a = -4$, $-2b = 6$, $c = -3$.`,
        r`Suy ra $a = 2$, $b = -3$.`,
        r`$a^2 + b^2 - c = 4 + 9 + 3 = 16 > 0$, nên đây là phương trình đường tròn.`,
        r`Tâm $I(2; -3)$, bán kính $R = \sqrt{16} = 4$.`,
      ],
    },
    {
      type: "example",
      q: r`Viết phương trình đường tròn đường kính $AB$, với $A(-1; 2)$ và $B(5; -6)$.`,
      steps: [
        r`Tâm $I$ là trung điểm của $AB$: $I\left(\dfrac{-1 + 5}{2}; \dfrac{2 - 6}{2}\right) = (2; -2)$.`,
        r`$AB = \sqrt{6^2 + 8^2} = 10$, nên bán kính $R = \dfrac{AB}{2} = 5$.`,
        r`Phương trình: $(x - 2)^2 + (y + 2)^2 = 25$.`,
      ],
    },
    { type: "heading", text: "Tiếp tuyến của đường tròn" },
    {
      type: "key",
      title: "Tiếp tuyến tại một điểm",
      text: r`Cho điểm $M(x_0; y_0)$ nằm trên đường tròn tâm $I(a; b)$. Tiếp tuyến tại $M$ là đường thẳng đi qua $M$ và vuông góc với $IM$, nên nhận $\overrightarrow{IM} = (x_0 - a; y_0 - b)$ làm vectơ pháp tuyến: $(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0$.`,
    },
    {
      type: "example",
      q: r`Viết phương trình tiếp tuyến của đường tròn $(C): (x - 2)^2 + (y + 2)^2 = 25$ tại điểm $M(5; 2)$.`,
      figure: figCircle,
      steps: [
        r`Kiểm tra $M \in (C)$: $(5 - 2)^2 + (2 + 2)^2 = 9 + 16 = 25$. Đúng.`,
        r`Tâm $I(2; -2)$, nên $\overrightarrow{IM} = (3; 4)$.`,
        r`Tiếp tuyến qua $M$, nhận $(3; 4)$ làm vectơ pháp tuyến: $3(x - 5) + 4(y - 2) = 0$.`,
        r`Rút gọn: $3x + 4y - 23 = 0$.`,
      ],
    },
    {
      type: "text",
      text: r`Một đường thẳng $\Delta$ tiếp xúc với đường tròn tâm $I$, bán kính $R$ khi và chỉ khi $d(I, \Delta) = R$. Kiểm tra lại ví dụ trên: $d(I, \Delta) = \dfrac{|6 - 8 - 23|}{5} = 5 = R$.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Đọc sai dấu của tâm: $(x + 2)^2 + (y - 1)^2 = 9$ có tâm $(-2; 1)$, không phải $(2; -1)$. Quên lấy căn: bán kính là $3$, không phải $9$. Kết luận một phương trình là đường tròn mà chưa kiểm tra $a^2 + b^2 - c > 0$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phương trình nào sau đây là phương trình của một đường tròn?`,
      options: [r`$x^2 + y^2 - 2x + 4y + 1 = 0$`, r`$x^2 + 2y^2 - 4x + 1 = 0$`, r`$x^2 + y^2 - 2x + 4y + 6 = 0$`, r`$x^2 - y^2 + 2x - 3 = 0$`],
      answer: 0,
      steps: [
        r`$x^2 + 2y^2 - 4x + 1 = 0$: hệ số của $x^2$ và $y^2$ khác nhau, loại. $x^2 - y^2 + 2x - 3 = 0$: hệ số khác nhau (trái dấu), loại.`,
        r`$x^2 + y^2 - 2x + 4y + 6 = 0$: $a = 1$, $b = -2$, $c = 6$, có $a^2 + b^2 - c = -1 < 0$, loại.`,
        r`$x^2 + y^2 - 2x + 4y + 1 = 0$: $a^2 + b^2 - c = 1 + 4 - 1 = 4 > 0$. Đây là đường tròn tâm $(1; -2)$, bán kính $2$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đường tròn tâm $I(1; -2)$ tiếp xúc với đường thẳng $3x - 4y + 4 = 0$ có phương trình là`,
      options: [r`$(x + 1)^2 + (y - 2)^2 = 9$`, r`$(x - 1)^2 + (y + 2)^2 = 9$`, r`$(x - 1)^2 + (y + 2)^2 = 3$`, r`$(x - 1)^2 + (y + 2)^2 = 15$`],
      answer: 1,
      steps: [
        r`Bán kính bằng khoảng cách từ $I$ đến đường thẳng: $R = \dfrac{|3 \cdot 1 - 4 \cdot (-2) + 4|}{\sqrt{9 + 16}} = \dfrac{15}{5} = 3$.`,
        r`Tâm $I(1; -2)$ cho $(x - 1)^2 + (y + 2)^2$.`,
        r`Phương trình: $(x - 1)^2 + (y + 2)^2 = 9$ (vế phải là $R^2 = 9$, không phải $R = 3$).`,
      ],
    },
    {
      kind: "tf",
      q: r`Trên một bản đồ có hệ trục $Oxy$ (đơn vị: km), một trạm phát sóng đặt tại $I(3; 4)$ và phủ sóng trong bán kính $5$ km (kể cả biên).`,
      statements: [
        { text: r`Đường biên của vùng phủ sóng có phương trình $(x - 3)^2 + (y - 4)^2 = 25$.`, answer: true, explain: r`Đường tròn tâm $I(3; 4)$, bán kính $5$: $(x - 3)^2 + (y - 4)^2 = 5^2 = 25$.` },
        { text: r`Gốc toạ độ $O$ nằm trên đường biên của vùng phủ sóng.`, answer: true, explain: r`$IO = \sqrt{3^2 + 4^2} = 5 = R$, nên $O$ nằm trên đường tròn.` },
        {
          text: r`Một ngôi nhà ở điểm $A(8; 2)$ nhận được sóng của trạm.`,
          answer: false,
          steps: [r`$IA = \sqrt{(8 - 3)^2 + (2 - 4)^2} = \sqrt{25 + 4} = \sqrt{29}$.`, r`$\sqrt{29} > 5$, nên $A$ nằm ngoài vùng phủ sóng. Mệnh đề sai.`],
        },
        {
          text: r`Tiếp tuyến của đường biên tại $O$ có phương trình $3x + 4y = 0$.`,
          answer: true,
          steps: [r`$\overrightarrow{IO} = (-3; -4)$, cùng phương với $(3; 4)$.`, r`Tiếp tuyến tại $O(0; 0)$ nhận $(3; 4)$ làm vectơ pháp tuyến: $3x + 4y = 0$. Mệnh đề đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính bán kính của đường tròn đi qua ba điểm $A(-1; 0)$, $B(3; 0)$, $C(1; 4)$.`,
      answer: "2,5",
      steps: [
        r`Gọi tâm $I(a; b)$. $IA = IB$: $I$ nằm trên trung trực của $AB$, là đường thẳng $x = 1$. Vậy $a = 1$.`,
        r`$IA = IC$: $(1 + 1)^2 + b^2 = (1 - 1)^2 + (b - 4)^2 \Leftrightarrow 4 + b^2 = b^2 - 8b + 16$.`,
        r`$8b = 12$, nên $b = 1{,}5$. Tâm $I(1; 1{,}5)$.`,
        r`$R = IA = \sqrt{4 + 2{,}25} = \sqrt{6{,}25} = 2{,}5$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho đường tròn $(C): x^2 + y^2 - 2x - 4y - 20 = 0$ và điểm $M(4; 6)$ thuộc $(C)$. Tiếp tuyến của $(C)$ tại $M$ cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?`,
      answer: "12",
      steps: [
        r`$(C)$ có tâm $I(1; 2)$ (bán kính $\sqrt{1 + 4 + 20} = 5$).`,
        r`$\overrightarrow{IM} = (3; 4)$. Tiếp tuyến tại $M$: $3(x - 4) + 4(y - 6) = 0 \Leftrightarrow 3x + 4y - 36 = 0$.`,
        r`Cho $y = 0$: $3x = 36$, nên $x = 12$.`,
      ],
    },
  ],
};

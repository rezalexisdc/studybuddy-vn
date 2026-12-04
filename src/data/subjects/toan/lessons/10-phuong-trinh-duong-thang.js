// Toán 10, chương 7: Phương trình đường thẳng (vectơ chỉ phương, vectơ pháp tuyến, phương trình tham số, phương trình tổng quát).
import { plot } from "../figures.js";

const r = String.raw;

// Cửa sổ và tỉ lệ của hình dưới đây, để vẽ thêm mũi tên vectơ trong cùng hệ toạ độ với plot().
const W = { x: [-1.5, 5.5], y: [-3.5, 4.5], unit: 32 };
const PX = (v) => 14 + (v - W.x[0]) * W.unit;
const PY = (v) => 14 + (W.y[1] - v) * W.unit;
const n1 = (v) => Math.round(v * 10) / 10;
function arrow(x1, y1, x2, y2) {
  const [a, b, c, d] = [PX(x1), PY(y1), PX(x2), PY(y2)];
  const len = Math.hypot(c - a, d - b);
  const ux = (c - a) / len;
  const uy = (d - b) / len;
  const s = 9;
  const px = -uy * s * 0.45;
  const py = ux * s * 0.45;
  return `<path d="M${n1(a)} ${n1(b)}L${n1(c)} ${n1(d)}" stroke-width="2.2"/><path d="M${n1(c - ux * s + px)} ${n1(d - uy * s + py)}L${n1(c)} ${n1(d)}L${n1(c - ux * s - px)} ${n1(d - uy * s - py)}" stroke-width="2.2"/>`;
}

// Đường thẳng 2x + y − 4 = 0 qua A(1; 2), B(3; −2); vectơ chỉ phương u→ = (1; −2) và vectơ pháp tuyến n→ = (2; 1) đặt tại A.
const figLine = plot({
  ...W,
  curves: [{ f: (x) => 4 - 2 * x, from: -0.2, to: 3.7 }],
  points: [
    { x: 1, y: 2, label: "A(1; 2)", dx: 10, dy: 18 },
    { x: 3, y: -2, label: "B(3; −2)", dx: 10, dy: 4 },
  ],
  labels: [
    { x: 2.15, y: 0.9, text: "u" },
    { x: 2.2, y: 3.15, text: "n" },
    { x: 3.1, y: -3.1, text: "2x + y − 4 = 0", anchor: "end" },
  ],
}).replace("</svg>", `${arrow(1, 2, 2, 0)}${arrow(1, 2, 3, 3)}</svg>`);

// Thuê xe: (3; 1,1) và (5; 1,7) nằm trên đường thẳng 3x − 10y + 2 = 0.
const figRent = plot({
  x: [-0.8, 9.2],
  y: [-0.4, 3.2],
  unitX: 32,
  unitY: 60,
  curves: [{ f: (x) => (3 * x + 2) / 10, from: 0, to: 9 }],
  segments: [
    [3, 0, 3, 1.1],
    [5, 0, 5, 1.7],
    [8, 0, 8, 2.6],
    [0, 2.6, 8, 2.6],
  ],
  points: [
    { x: 3, y: 1.1, label: "(3; 1,1)", dx: 6, dy: 16 },
    { x: 5, y: 1.7, label: "(5; 1,7)", dx: 6, dy: 16 },
    { x: 8, y: 2.6, label: "(8; ?)", dx: 6, dy: 16, open: true },
  ],
  xticks: [3, 5, 8],
});

export default {
  title: "Phương trình đường thẳng",
  goals: [
    r`Nhận biết vectơ chỉ phương, vectơ pháp tuyến của đường thẳng và mối liên hệ giữa chúng.`,
    r`Viết được phương trình tham số và phương trình tổng quát của đường thẳng.`,
    r`Viết được phương trình đường thẳng qua hai điểm; vận dụng vào bài toán thực tế có hai đại lượng tỉ lệ bậc nhất.`,
  ],
  blocks: [
    { type: "heading", text: "Vectơ chỉ phương và vectơ pháp tuyến" },
    {
      type: "key",
      title: "Hai loại vectơ của một đường thẳng",
      text: r`Vectơ $\vec{u} \ne \vec{0}$ là vectơ chỉ phương của đường thẳng $\Delta$ nếu giá của nó song song hoặc trùng với $\Delta$. Vectơ $\vec{n} \ne \vec{0}$ là vectơ pháp tuyến của $\Delta$ nếu giá của nó vuông góc với $\Delta$. Nếu $\vec{u} = (a; b)$ là vectơ chỉ phương thì $\vec{n} = (b; -a)$ là một vectơ pháp tuyến, và ngược lại.`,
    },
    {
      type: "text",
      text: r`Một đường thẳng có vô số vectơ chỉ phương (chúng cùng phương với nhau): $(1; -2)$, $(2; -4)$, $(-3; 6)$ đều chỉ phương cho cùng một đường thẳng. Ta nên chọn vectơ có toạ độ gọn nhất.`,
    },
    { type: "figure", svg: figLine, caption: r`Đường thẳng qua $A(1; 2)$ có vectơ chỉ phương $\vec{u} = (1; -2)$ và vectơ pháp tuyến $\vec{n} = (2; 1)$; $\vec{u} \cdot \vec{n} = 2 - 2 = 0$.` },
    { type: "heading", text: "Hai dạng phương trình" },
    {
      type: "key",
      title: "Phương trình tham số",
      text: r`Đường thẳng qua $M(x_0; y_0)$, có vectơ chỉ phương $\vec{u} = (a; b)$ có phương trình tham số $\begin{cases} x = x_0 + at \\ y = y_0 + bt \end{cases}$ ($t$ là tham số). Mỗi giá trị của $t$ cho một điểm của đường thẳng.`,
    },
    {
      type: "key",
      title: "Phương trình tổng quát",
      text: r`Đường thẳng qua $M(x_0; y_0)$, có vectơ pháp tuyến $\vec{n} = (a; b)$ có phương trình $a(x - x_0) + b(y - y_0) = 0$. Khai triển ra dạng tổng quát $ax + by + c = 0$ (với $a$, $b$ không đồng thời bằng $0$). Ngược lại, đường thẳng $ax + by + c = 0$ có vectơ pháp tuyến $\vec{n} = (a; b)$.`,
    },
    {
      type: "text",
      text: r`Trường hợp đặc biệt: đường thẳng cắt $Ox$ tại $(a; 0)$ và cắt $Oy$ tại $(0; b)$ (với $a, b \ne 0$) có phương trình đoạn chắn $\dfrac{x}{a} + \dfrac{y}{b} = 1$.`,
    },
    {
      type: "example",
      q: r`Viết phương trình tham số và phương trình tổng quát của đường thẳng đi qua hai điểm $A(1; 2)$ và $B(3; -2)$.`,
      steps: [
        r`$\overrightarrow{AB} = (2; -4)$ cùng phương với $\vec{u} = (1; -2)$. Chọn $\vec{u} = (1; -2)$ làm vectơ chỉ phương.`,
        r`Phương trình tham số (qua $A$): $\begin{cases} x = 1 + t \\ y = 2 - 2t \end{cases}$.`,
        r`Vectơ pháp tuyến: $\vec{n} = (2; 1)$ (đổi chỗ hai toạ độ của $\vec{u}$ và đổi dấu một toạ độ).`,
        r`Phương trình tổng quát: $2(x - 1) + 1(y - 2) = 0 \Leftrightarrow 2x + y - 4 = 0$.`,
        r`Kiểm tra với $B(3; -2)$: $6 - 2 - 4 = 0$. Đúng.`,
      ],
    },
    { type: "heading", text: "Ứng dụng: đại lượng thay đổi đều" },
    {
      type: "example",
      q: r`Một cửa hàng cho thuê xe máy tính tiền theo số ngày thuê: một khoản cố định cộng một khoản như nhau cho mỗi ngày. Thuê $3$ ngày hết $1{,}1$ triệu đồng, thuê $5$ ngày hết $1{,}7$ triệu đồng. Thuê $8$ ngày hết bao nhiêu tiền?`,
      figure: figRent,
      steps: [
        r`Gọi $x$ là số ngày, $y$ là số tiền (triệu đồng). Các điểm $(x; y)$ nằm trên một đường thẳng qua $A(3; 1{,}1)$ và $B(5; 1{,}7)$.`,
        r`$\overrightarrow{AB} = (2; 0{,}6)$, cùng phương với $\vec{u} = (10; 3)$. Vectơ pháp tuyến $\vec{n} = (3; -10)$.`,
        r`Phương trình: $3(x - 3) - 10(y - 1{,}1) = 0 \Leftrightarrow 3x - 10y + 2 = 0$.`,
        r`Thay $x = 8$: $24 - 10y + 2 = 0$, nên $y = 2{,}6$.`,
        r`Thuê $8$ ngày hết $2{,}6$ triệu đồng.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Dùng nhầm vectơ chỉ phương vào công thức $a(x - x_0) + b(y - y_0) = 0$ (công thức này cần vectơ pháp tuyến). Đọc vectơ pháp tuyến của $3x - 2y + 5 = 0$ là $(3; 2)$: phải giữ cả dấu, $\vec{n} = (3; -2)$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một vectơ pháp tuyến của đường thẳng $3x - 2y + 5 = 0$ là`,
      options: [r`$(3; -2)$`, r`$(3; 2)$`, r`$(2; 3)$`, r`$(-2; 3)$`],
      answer: 0,
      steps: [
        r`Đường thẳng $ax + by + c = 0$ có vectơ pháp tuyến $\vec{n} = (a; b)$.`,
        r`Ở đây $a = 3$, $b = -2$ (giữ cả dấu trừ).`,
        r`Vậy $\vec{n} = (3; -2)$. Vectơ $(2; 3)$ là một vectơ chỉ phương, không phải vectơ pháp tuyến.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đường thẳng đi qua $M(2; -1)$ và vuông góc với đường thẳng $d: x + 3y - 1 = 0$ có phương trình là`,
      options: [r`$x + 3y + 1 = 0$`, r`$3x - y - 7 = 0$`, r`$3x - y + 7 = 0$`, r`$3x + y - 5 = 0$`],
      answer: 1,
      steps: [
        r`$d$ có vectơ pháp tuyến $(1; 3)$, nên có vectơ chỉ phương $(3; -1)$.`,
        r`Đường thẳng cần tìm vuông góc với $d$, nên nhận $(3; -1)$ làm vectơ pháp tuyến.`,
        r`Phương trình: $3(x - 2) - 1(y + 1) = 0 \Leftrightarrow 3x - y - 7 = 0$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(1; 1)$, $B(5; 3)$, $C(2; 5)$.`,
      statements: [
        { text: r`Đường thẳng $AB$ có một vectơ chỉ phương là $(1; 2)$.`, answer: false, explain: r`$\overrightarrow{AB} = (4; 2)$, cùng phương với $(2; 1)$. Vectơ $(1; 2)$ không cùng phương với $(4; 2)$, nên không phải vectơ chỉ phương của $AB$.` },
        {
          text: r`Phương trình đường thẳng $AB$ là $x - 2y + 1 = 0$.`,
          answer: true,
          steps: [r`Vectơ chỉ phương $(2; 1)$, nên vectơ pháp tuyến $(1; -2)$.`, r`Qua $A(1; 1)$: $1(x - 1) - 2(y - 1) = 0 \Leftrightarrow x - 2y + 1 = 0$.`, r`Kiểm tra $B$: $5 - 6 + 1 = 0$. Mệnh đề đúng.`],
        },
        {
          text: r`Đường cao kẻ từ $C$ của tam giác có phương trình $2x + y - 9 = 0$.`,
          answer: true,
          steps: [r`Đường cao từ $C$ vuông góc với $AB$, nên nhận $\overrightarrow{AB} = (4; 2)$, hay $(2; 1)$, làm vectơ pháp tuyến.`, r`Qua $C(2; 5)$: $2(x - 2) + (y - 5) = 0 \Leftrightarrow 2x + y - 9 = 0$. Mệnh đề đúng.`],
        },
        {
          text: r`Đường trung tuyến kẻ từ $C$ có phương trình $x = 2$.`,
          answer: false,
          steps: [r`Trung điểm của $AB$ là $M(3; 2)$.`, r`Trung tuyến $CM$ đi qua $C(2; 5)$ và $M(3; 2)$. Điểm $M$ có hoành độ $3 \ne 2$, nên $M$ không nằm trên đường thẳng $x = 2$.`, r`Mệnh đề sai. (Phương trình đúng là $3x + y - 11 = 0$.)`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bể nước được xả với tốc độ không đổi. Sau $2$ giờ bể còn $840$ lít, sau $5$ giờ bể còn $600$ lít. Biểu diễn thời gian $x$ (giờ) và lượng nước $y$ (lít) trên mặt phẳng toạ độ, các điểm $(x; y)$ nằm trên một đường thẳng. Sau bao nhiêu giờ kể từ lúc bắt đầu xả thì bể cạn?`,
      answer: "12,5",
      steps: [
        r`Đường thẳng qua $A(2; 840)$ và $B(5; 600)$: $\overrightarrow{AB} = (3; -240)$, cùng phương với $(1; -80)$.`,
        r`Vectơ pháp tuyến $(80; 1)$. Phương trình: $80(x - 2) + (y - 840) = 0 \Leftrightarrow 80x + y - 1000 = 0$.`,
        r`Bể cạn khi $y = 0$: $80x = 1000$.`,
        r`$x = 12{,}5$. Bể cạn sau $12{,}5$ giờ.`,
      ],
    },
    {
      kind: "short",
      q: r`Đường thẳng $d$ đi qua $A(2; 3)$, cắt tia $Ox$ tại $M$ và tia $Oy$ tại $N$ sao cho $A$ là trung điểm của $MN$. Phương trình của $d$ có dạng $ax + by - 12 = 0$. Tính $a + b$.`,
      answer: "5",
      steps: [
        r`Gọi $M(m; 0)$, $N(0; n)$. $A$ là trung điểm của $MN$: $\dfrac{m}{2} = 2$, $\dfrac{n}{2} = 3$, nên $m = 4$, $n = 6$.`,
        r`Phương trình đoạn chắn: $\dfrac{x}{4} + \dfrac{y}{6} = 1$.`,
        r`Nhân hai vế với $12$: $3x + 2y = 12 \Leftrightarrow 3x + 2y - 12 = 0$.`,
        r`$a = 3$, $b = 2$, nên $a + b = 5$.`,
      ],
    },
  ],
};

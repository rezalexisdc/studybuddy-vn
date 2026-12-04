// Toán 10, chương 7: Vị trí tương đối giữa hai đường thẳng, góc giữa hai đường thẳng, khoảng cách từ một điểm đến một đường thẳng.
import { plot } from "../figures.js";

const r = String.raw;

// Khoảng cách từ M(3; −1) đến Δ: 3x + 4y − 10 = 0; H(3,6; −0,2) là hình chiếu của M trên Δ.
const figDistance = plot({
  x: [-1, 5.5],
  y: [-2.2, 3.4],
  unit: 40,
  curves: [{ f: (x) => (10 - 3 * x) / 4, from: -0.6, to: 5.3 }],
  segments: [[3, -1, 3.6, -0.2]],
  points: [
    { x: 3, y: -1, label: "M(3; −1)", dx: -10, dy: 16 },
    { x: 3.6, y: -0.2, label: "H", dx: 8, dy: 4 },
  ],
  labels: [
    { x: 0.3, y: 3, text: "Δ: 3x + 4y − 10 = 0" },
    { x: 3.05, y: -0.45, text: "d", anchor: "end" },
  ],
});

// Hai đường thẳng cắt nhau tạo thành hai cặp góc đối đỉnh: φ và 180° − φ. Góc giữa hai đường thẳng là góc không tù φ.
const n1 = (v) => Math.round(v * 10) / 10;
const C = [160, 84];
const pt = (deg, len) => [C[0] + len * Math.cos((deg * Math.PI) / 180), C[1] - len * Math.sin((deg * Math.PI) / 180)];
const seg = (deg) => {
  const [x1, y1] = pt(deg, 150);
  const [x2, y2] = pt(deg + 180, 150);
  return `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke-width="1.8"/>`;
};
const arc = (from, to, rad) => {
  const [x1, y1] = pt(from, rad);
  const [x2, y2] = pt(to, rad);
  return `<path d="M${n1(x1)} ${n1(y1)}A${rad} ${rad} 0 ${to - from > 180 ? 1 : 0} 0 ${n1(x2)} ${n1(y2)}" stroke-width="1"/>`;
};
const lbl = (deg, len, s) => {
  const [x, y] = pt(deg, len);
  return `<text x="${n1(x)}" y="${n1(y + 5)}" text-anchor="middle" fill="currentColor" stroke="none">${s}</text>`;
};
const figAngle = `<svg viewBox="0 0 320 168" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="none" stroke="currentColor" stroke-linecap="round"><clipPath id="vt-clip"><rect x="0" y="0" width="320" height="168"/></clipPath><g clip-path="url(#vt-clip)">${seg(18)}${seg(63)}</g>${arc(18, 63, 34)}${arc(63, 198, 22)}${lbl(40, 50, "φ")}${lbl(150, 58, "180° − φ")}<text x="${n1(pt(18, 136)[0])}" y="${n1(pt(18, 136)[1] + 20)}" text-anchor="middle" fill="currentColor" stroke="none">d₂</text><text x="${n1(pt(63, 86)[0] + 12)}" y="${n1(pt(63, 86)[1] + 4)}" fill="currentColor" stroke="none">d₁</text></svg>`;

export default {
  title: "Vị trí tương đối, góc và khoảng cách",
  goals: [
    r`Xét được vị trí tương đối của hai đường thẳng (cắt nhau, song song, trùng nhau) và tìm giao điểm.`,
    r`Tính được góc giữa hai đường thẳng; nhận biết hai đường thẳng vuông góc.`,
    r`Tính được khoảng cách từ một điểm đến một đường thẳng, và vận dụng vào bài toán thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Vị trí tương đối của hai đường thẳng" },
    {
      type: "key",
      title: "Xét vị trí tương đối",
      text: r`Cho $d_1: a_1x + b_1y + c_1 = 0$ và $d_2: a_2x + b_2y + c_2 = 0$, có vectơ pháp tuyến $\vec{n}_1 = (a_1; b_1)$, $\vec{n}_2 = (a_2; b_2)$. Nếu $\vec{n}_1$, $\vec{n}_2$ không cùng phương thì $d_1$, $d_2$ cắt nhau; giao điểm là nghiệm của hệ hai phương trình. Nếu $\vec{n}_1$, $\vec{n}_2$ cùng phương thì $d_1$, $d_2$ song song hoặc trùng nhau: lấy một điểm của $d_1$, thử xem nó có thuộc $d_2$ không.`,
    },
    {
      type: "example",
      q: r`Xét vị trí tương đối của $d_1: x - 2y + 3 = 0$ và $d_2: 2x + y - 4 = 0$. Nếu chúng cắt nhau, tìm giao điểm.`,
      steps: [
        r`$\vec{n}_1 = (1; -2)$, $\vec{n}_2 = (2; 1)$. Hai vectơ không cùng phương ($\dfrac{1}{2} \ne \dfrac{-2}{1}$), nên $d_1$ cắt $d_2$.`,
        r`Từ $d_1$: $x = 2y - 3$. Thay vào $d_2$: $2(2y - 3) + y - 4 = 0 \Leftrightarrow 5y = 10 \Leftrightarrow y = 2$.`,
        r`Suy ra $x = 2 \cdot 2 - 3 = 1$.`,
        r`Hai đường thẳng cắt nhau tại $(1; 2)$. Thêm nữa, $\vec{n}_1 \cdot \vec{n}_2 = 2 - 2 = 0$ nên chúng vuông góc.`,
      ],
    },
    { type: "heading", text: "Góc giữa hai đường thẳng" },
    {
      type: "text",
      text: r`Hai đường thẳng cắt nhau tạo thành bốn góc. Góc nhỏ nhất trong số đó (không vượt quá $90^\circ$) gọi là góc giữa hai đường thẳng. Hai đường thẳng song song hoặc trùng nhau thì góc giữa chúng là $0^\circ$.`,
    },
    { type: "figure", svg: figAngle, caption: r`Góc giữa $d_1$ và $d_2$ là góc $\varphi$ không tù, không phải góc $180^\circ - \varphi$.` },
    {
      type: "key",
      title: "Công thức tính góc",
      text: r`Góc $\varphi$ giữa $d_1$, $d_2$ (với vectơ pháp tuyến $\vec{n}_1 = (a_1; b_1)$, $\vec{n}_2 = (a_2; b_2)$) thoả $\cos\varphi = \dfrac{|a_1a_2 + b_1b_2|}{\sqrt{a_1^2 + b_1^2} \cdot \sqrt{a_2^2 + b_2^2}}$. Đặc biệt: $d_1 \perp d_2 \Leftrightarrow a_1a_2 + b_1b_2 = 0$. Công thức vẫn đúng nếu thay hai vectơ pháp tuyến bằng hai vectơ chỉ phương.`,
    },
    {
      type: "example",
      q: r`Tính góc giữa hai đường thẳng $d_1: 2x - y + 1 = 0$ và $d_2: x - 3y + 4 = 0$.`,
      steps: [
        r`$\vec{n}_1 = (2; -1)$, $\vec{n}_2 = (1; -3)$.`,
        r`$|a_1a_2 + b_1b_2| = |2 \cdot 1 + (-1)(-3)| = 5$.`,
        r`$\sqrt{2^2 + 1^2} \cdot \sqrt{1^2 + 3^2} = \sqrt{5} \cdot \sqrt{10} = \sqrt{50} = 5\sqrt{2}$.`,
        r`$\cos\varphi = \dfrac{5}{5\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, nên $\varphi = 45^\circ$.`,
      ],
    },
    { type: "heading", text: "Khoảng cách từ một điểm đến một đường thẳng" },
    {
      type: "key",
      title: "Công thức khoảng cách",
      text: r`Khoảng cách từ điểm $M(x_0; y_0)$ đến đường thẳng $\Delta: ax + by + c = 0$ là $d(M, \Delta) = \dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$. Đó là độ dài đoạn $MH$, với $H$ là hình chiếu vuông góc của $M$ trên $\Delta$.`,
    },
    {
      type: "example",
      q: r`Tính khoảng cách từ điểm $M(3; -1)$ đến đường thẳng $\Delta: 3x + 4y - 10 = 0$.`,
      figure: figDistance,
      steps: [
        r`Thay toạ độ $M$ vào vế trái: $3 \cdot 3 + 4 \cdot (-1) - 10 = 9 - 4 - 10 = -5$.`,
        r`$\sqrt{a^2 + b^2} = \sqrt{9 + 16} = 5$.`,
        r`$d(M, \Delta) = \dfrac{|-5|}{5} = 1$.`,
      ],
    },
    {
      type: "text",
      text: r`Khoảng cách giữa hai đường thẳng song song bằng khoảng cách từ một điểm bất kì trên đường này đến đường kia.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên dấu giá trị tuyệt đối, ra khoảng cách âm. Quên chia cho $\sqrt{a^2 + b^2}$. Với góc giữa hai đường thẳng, quên giá trị tuyệt đối ở tử nên ra góc tù: góc giữa hai đường thẳng không bao giờ vượt quá $90^\circ$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vị trí tương đối của hai đường thẳng $d_1: x - 2y + 1 = 0$ và $d_2: -2x + 4y - 2 = 0$ là`,
      options: [r`Cắt nhau nhưng không vuông góc`, r`Song song`, r`Trùng nhau`, r`Vuông góc`],
      answer: 2,
      steps: [
        r`$\vec{n}_1 = (1; -2)$, $\vec{n}_2 = (-2; 4) = -2\vec{n}_1$: cùng phương, nên hai đường thẳng song song hoặc trùng nhau.`,
        r`Lấy $A(-1; 0) \in d_1$. Thay vào $d_2$: $2 + 0 - 2 = 0$, nên $A \in d_2$.`,
        r`Vậy $d_1$ và $d_2$ trùng nhau. (Thật ra phương trình $d_2$ chính là phương trình $d_1$ nhân với $-2$.)`,
      ],
    },
    {
      kind: "choice",
      q: r`Khoảng cách giữa hai đường thẳng song song $3x - 4y + 2 = 0$ và $3x - 4y - 8 = 0$ là`,
      options: [r`$10$`, r`$\dfrac{6}{5}$`, r`$\dfrac{2}{5}$`, r`$2$`],
      answer: 3,
      steps: [
        r`Lấy điểm $A(2; 2)$ trên đường thẳng thứ nhất: $6 - 8 + 2 = 0$.`,
        r`Khoảng cách từ $A$ đến đường thẳng thứ hai: $\dfrac{|3 \cdot 2 - 4 \cdot 2 - 8|}{\sqrt{9 + 16}} = \dfrac{|-10|}{5}$.`,
        r`Vậy khoảng cách là $2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hai đường thẳng $d: x + y - 2 = 0$ và $\Delta: x - 7y + 1 = 0$.`,
      statements: [
        { text: r`$d$ vuông góc với $\Delta$.`, answer: false, explain: r`$\vec{n}_d \cdot \vec{n}_\Delta = 1 \cdot 1 + 1 \cdot (-7) = -6 \ne 0$, nên $d$ không vuông góc với $\Delta$.` },
        {
          text: r`Gọi $\varphi$ là góc giữa $d$ và $\Delta$, thì $\cos\varphi = 0{,}6$.`,
          answer: true,
          steps: [r`$\cos\varphi = \dfrac{|1 - 7|}{\sqrt{2} \cdot \sqrt{50}} = \dfrac{6}{\sqrt{100}}$.`, r`$\cos\varphi = \dfrac{6}{10} = 0{,}6$. Mệnh đề đúng.`],
        },
        {
          text: r`$d$ và $\Delta$ cắt nhau tại điểm $\left(\dfrac{3}{2}; \dfrac{1}{2}\right)$.`,
          answer: false,
          steps: [
            r`Từ $\Delta$: $x = 7y - 1$. Thay vào $d$: $7y - 1 + y - 2 = 0$, nên $y = \dfrac{3}{8}$, $x = \dfrac{13}{8}$.`,
            r`Giao điểm là $\left(\dfrac{13}{8}; \dfrac{3}{8}\right)$. (Điểm $\left(\dfrac{3}{2}; \dfrac{1}{2}\right)$ thuộc $d$ nhưng không thuộc $\Delta$.) Mệnh đề sai.`,
          ],
        },
        {
          text: r`Khoảng cách từ $M(1; 3)$ đến $d$ bằng $\sqrt{2}$.`,
          answer: true,
          steps: [r`$d(M, d) = \dfrac{|1 + 3 - 2|}{\sqrt{1^2 + 1^2}} = \dfrac{2}{\sqrt{2}}$.`, r`$\dfrac{2}{\sqrt{2}} = \sqrt{2}$. Mệnh đề đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trên bản đồ (mỗi đơn vị ứng với $100$ m), một con đường thẳng có phương trình $3x - 4y + 6 = 0$ và ngôi nhà của Nam ở điểm $N(4; 7)$. Nam muốn làm một lối đi ngắn nhất từ nhà ra đường. Lối đi dài bao nhiêu mét?`,
      answer: "200",
      steps: [
        r`Lối đi ngắn nhất là đoạn vuông góc từ $N$ đến con đường, dài bằng khoảng cách từ $N$ đến đường thẳng.`,
        r`$d = \dfrac{|3 \cdot 4 - 4 \cdot 7 + 6|}{\sqrt{9 + 16}} = \dfrac{|-10|}{5} = 2$ (đơn vị).`,
        r`Đổi ra mét: $2 \cdot 100 = 200$ m.`,
      ],
    },
    {
      kind: "short",
      q: r`Tìm số thực $m > 0$ để khoảng cách từ điểm $A(1; 2)$ đến đường thẳng $4x + 3y + m = 0$ bằng $3$.`,
      answer: "5",
      steps: [
        r`$d(A, \Delta) = \dfrac{|4 + 6 + m|}{\sqrt{16 + 9}} = \dfrac{|10 + m|}{5}$.`,
        r`Cho bằng $3$: $|10 + m| = 15$.`,
        r`$10 + m = 15$ hoặc $10 + m = -15$, tức $m = 5$ hoặc $m = -25$.`,
        r`Vì $m > 0$ nên $m = 5$.`,
      ],
    },
  ],
};

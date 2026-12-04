// Toán 10, chương 4: Khái niệm vectơ (vectơ, độ dài, cùng phương, cùng hướng, hai vectơ bằng nhau).
const r = String.raw;

const n1 = (v) => Math.round(v * 10) / 10;
// A segment from (x1, y1) to (x2, y2) with an arrow head at the end.
function arrow(x1, y1, x2, y2, width = 2) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const s = 10;
  const bx = x2 - ux * s;
  const by = y2 - uy * s;
  const px = -uy * s * 0.45;
  const py = ux * s * 0.45;
  return `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke-width="${width}"/><path d="M${n1(bx + px)} ${n1(by + py)}L${n1(x2)} ${n1(y2)}L${n1(bx - px)} ${n1(by - py)}" stroke-width="${width}"/>`;
}
const label = (x, y, s, anchor = "middle") => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" fill="currentColor" stroke="none" font-style="italic">${s}</text>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

// Vectơ AB: điểm đầu A, điểm cuối B.
const figVector = svg(
  300,
  90,
  arrow(40, 60, 250, 30) +
    `<circle cx="40" cy="60" r="3" fill="currentColor"/>` +
    label(32, 78, "A", "end") +
    label(262, 30, "B", "start") +
    `<text x="40" y="82" fill="currentColor" stroke="none" font-size="12">điểm đầu</text><text x="250" y="56" fill="currentColor" stroke="none" font-size="12" text-anchor="end">điểm cuối</text>`,
);

// Hình bình hành ABCD: AB→ = DC→ (cùng hướng, cùng độ dài).
const figParallelogram = svg(
  300,
  170,
  `<path d="M40 140L100 40M200 140L260 40" stroke-width="1"/>` +
    arrow(40, 140, 200, 140) +
    arrow(100, 40, 260, 40) +
    label(32, 156, "A", "end") +
    label(208, 156, "B", "start") +
    label(268, 36, "C", "start") +
    label(92, 36, "D", "end"),
);

// Lục giác đều ABCDEF tâm O (A ở bên phải, các đỉnh đi ngược chiều kim đồng hồ).
const hx = (k) => 150 + 90 * Math.cos((k * Math.PI) / 3);
const hy = (k) => 100 - 90 * Math.sin((k * Math.PI) / 3);
const where = [
  [12, 5, "start"],
  [6, -8, "start"],
  [-6, -8, "end"],
  [-12, 5, "end"],
  [-6, 18, "end"],
  [6, 18, "start"],
];
const figHexagon = svg(
  300,
  200,
  `<path d="${[0, 1, 2, 3, 4, 5].map((k) => `${k ? "L" : "M"}${n1(hx(k))} ${n1(hy(k))}`).join("")}Z"/>` +
    [0, 1, 2].map((k) => `<path d="M${n1(hx(k))} ${n1(hy(k))}L${n1(hx(k + 3))} ${n1(hy(k + 3))}" stroke-dasharray="4 4" stroke-width="1"/>`).join("") +
    `<circle cx="150" cy="100" r="3" fill="currentColor"/>` +
    label(150, 122, "O") +
    "ABCDEF".split("").map((c, k) => label(hx(k) + where[k][0], hy(k) + where[k][1], c, where[k][2])).join(""),
);

export default {
  title: "Khái niệm vectơ",
  goals: [
    r`Hiểu vectơ là đoạn thẳng có hướng; biết điểm đầu, điểm cuối, giá và độ dài của vectơ.`,
    r`Nhận biết hai vectơ cùng phương, cùng hướng, ngược hướng, hai vectơ bằng nhau và vectơ-không.`,
    r`Dùng vectơ để biểu diễn các đại lượng có hướng như lực, vận tốc.`,
  ],
  blocks: [
    { type: "heading", text: "Vectơ là gì?" },
    {
      type: "text",
      text: r`Nói "gió thổi $20$ km/h" là chưa đủ: ta còn cần biết gió thổi theo hướng nào. Những đại lượng có cả độ lớn và hướng như lực, vận tốc, độ dời được biểu diễn bằng vectơ.`,
    },
    {
      type: "key",
      title: "Định nghĩa vectơ",
      text: r`Vectơ là một đoạn thẳng có hướng, tức là đã chỉ rõ điểm nào là điểm đầu, điểm nào là điểm cuối. Vectơ có điểm đầu $A$, điểm cuối $B$ kí hiệu là $\overrightarrow{AB}$. Vectơ còn được kí hiệu bằng một chữ thường: $\vec{a}$, $\vec{b}$, $\vec{u}$...`,
    },
    { type: "figure", svg: figVector, caption: r`Vectơ $\overrightarrow{AB}$. Chú ý $\overrightarrow{AB}$ và $\overrightarrow{BA}$ là hai vectơ khác nhau.` },
    {
      type: "key",
      title: "Độ dài và giá",
      text: r`Độ dài của $\overrightarrow{AB}$ là độ dài đoạn $AB$, kí hiệu $|\overrightarrow{AB}| = AB$. Đường thẳng đi qua $A$ và $B$ gọi là giá của $\overrightarrow{AB}$. Vectơ có điểm đầu trùng điểm cuối, như $\overrightarrow{AA}$, gọi là vectơ-không, kí hiệu $\vec{0}$; nó có độ dài $0$.`,
    },
    { type: "heading", text: "Cùng phương, cùng hướng" },
    {
      type: "key",
      title: "Hai vectơ cùng phương",
      text: r`Hai vectơ (khác $\vec{0}$) gọi là cùng phương nếu giá của chúng song song hoặc trùng nhau. Hai vectơ cùng phương thì hoặc cùng hướng, hoặc ngược hướng. Quy ước: $\vec{0}$ cùng phương, cùng hướng với mọi vectơ.`,
    },
    {
      type: "key",
      title: "Ba điểm thẳng hàng",
      text: r`Ba điểm phân biệt $A$, $B$, $C$ thẳng hàng khi và chỉ khi $\overrightarrow{AB}$ và $\overrightarrow{AC}$ cùng phương.`,
    },
    { type: "heading", text: "Hai vectơ bằng nhau" },
    {
      type: "key",
      title: "Hai vectơ bằng nhau",
      text: r`$\vec{a} = \vec{b}$ khi hai vectơ cùng hướng và có cùng độ dài. Cho một vectơ $\vec{a}$ và một điểm $O$, có đúng một điểm $A$ sao cho $\overrightarrow{OA} = \vec{a}$.`,
    },
    {
      type: "figure",
      svg: figParallelogram,
      caption: r`Trong hình bình hành $ABCD$: $\overrightarrow{AB} = \overrightarrow{DC}$ vì hai vectơ cùng hướng và $AB = DC$. Nhưng $\overrightarrow{AB} \ne \overrightarrow{CD}$ vì chúng ngược hướng.`,
    },
    {
      type: "example",
      q: r`Cho hình bình hành $ABCD$. Tìm các vectơ khác $\vec{0}$, có điểm đầu và điểm cuối là các đỉnh của hình bình hành, bằng $\overrightarrow{AD}$; và các vectơ cùng phương với $\overrightarrow{AB}$ (xem hình trên).`,
      steps: [
        r`$\overrightarrow{AD}$ có độ dài $AD$, hướng từ $A$ đến $D$. Cạnh $BC$ song song và bằng $AD$, cùng chiều "đi lên".`,
        r`Vậy vectơ bằng $\overrightarrow{AD}$ (khác chính nó) là $\overrightarrow{BC}$.`,
        r`Các vectơ có giá là $AB$ hoặc $CD$ (song song với $AB$) thì cùng phương với $\overrightarrow{AB}$.`,
        r`Đó là $\overrightarrow{BA}$, $\overrightarrow{DC}$, $\overrightarrow{CD}$ (cùng với chính $\overrightarrow{AB}$). Trong đó $\overrightarrow{DC}$ cùng hướng, còn $\overrightarrow{BA}$ và $\overrightarrow{CD}$ ngược hướng với $\overrightarrow{AB}$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho lục giác đều $ABCDEF$ tâm $O$ (hình vẽ). Tìm các vectơ khác $\overrightarrow{OA}$, có điểm đầu và điểm cuối thuộc $7$ điểm $A$, $B$, $C$, $D$, $E$, $F$, $O$, bằng $\overrightarrow{OA}$.`,
      figure: figHexagon,
      steps: [
        r`Lục giác đều được chia thành $6$ tam giác đều bằng nhau, nên mọi cạnh và mọi đoạn nối tâm với đỉnh đều bằng $OA$.`,
        r`Ta cần các đoạn song song (hoặc trùng giá) với $OA$, và cùng hướng "từ $O$ về $A$". $D$, $O$, $A$ thẳng hàng nên $\overrightarrow{DO} = \overrightarrow{OA}$.`,
        r`$OABC$ là hình thoi nên $CB \parallel OA$ và $\overrightarrow{CB} = \overrightarrow{OA}$. Tương tự $OAFE$ là hình thoi nên $\overrightarrow{EF} = \overrightarrow{OA}$.`,
        r`Vậy có $3$ vectơ: $\overrightarrow{DO}$, $\overrightarrow{CB}$, $\overrightarrow{EF}$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Hai vectơ có cùng độ dài chưa chắc bằng nhau: còn phải cùng hướng. Hai vectơ cùng phương chưa chắc cùng hướng. Và $\overrightarrow{AB} \ne \overrightarrow{BA}$ (trừ khi $A \equiv B$), dù $|\overrightarrow{AB}| = |\overrightarrow{BA}|$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho tam giác $ABC$. Có bao nhiêu vectơ khác $\vec{0}$ có điểm đầu và điểm cuối là các đỉnh của tam giác?`,
      options: [r`$3$`, r`$9$`, r`$4$`, r`$6$`],
      answer: 3,
      steps: [
        r`Chọn điểm đầu: $3$ cách ($A$, $B$ hoặc $C$).`,
        r`Chọn điểm cuối khác điểm đầu: $2$ cách.`,
        r`Có $3 \cdot 2 = 6$ vectơ: $\overrightarrow{AB}$, $\overrightarrow{BA}$, $\overrightarrow{AC}$, $\overrightarrow{CA}$, $\overrightarrow{BC}$, $\overrightarrow{CB}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình bình hành $ABCD$ có tâm $O$. Khẳng định nào sau đây đúng?`,
      options: [
        r`$\overrightarrow{AB} = \overrightarrow{CD}$`,
        r`$\overrightarrow{AD} = \overrightarrow{CB}$`,
        r`$\overrightarrow{AO} = \overrightarrow{OC}$`,
        r`$\overrightarrow{OB} = \overrightarrow{OD}$`,
      ],
      answer: 2,
      steps: [
        r`$\overrightarrow{AB}$ và $\overrightarrow{CD}$ ngược hướng; $\overrightarrow{AD}$ và $\overrightarrow{CB}$ cũng ngược hướng. Loại hai phương án đầu.`,
        r`$O$ là trung điểm $BD$, nên $\overrightarrow{OB}$ và $\overrightarrow{OD}$ ngược hướng. Loại.`,
        r`$O$ là trung điểm $AC$: $\overrightarrow{AO}$ và $\overrightarrow{OC}$ cùng hướng (từ $A$ về phía $C$) và $AO = OC$.`,
        r`Vậy $\overrightarrow{AO} = \overrightarrow{OC}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình vuông $ABCD$ cạnh $2$, tâm $O$.`,
      statements: [
        {
          text: r`$|\overrightarrow{AC}| = 2\sqrt{2}$.`,
          answer: true,
          explain: r`$|\overrightarrow{AC}| = AC$ là đường chéo của hình vuông cạnh $2$: $AC = 2\sqrt{2}$.`,
        },
        {
          text: r`$|\overrightarrow{OA}| = |\overrightarrow{OB}|$ nên $\overrightarrow{OA} = \overrightarrow{OB}$.`,
          answer: false,
          explain: r`Hai vectơ có cùng độ dài nhưng không cùng hướng (giá $OA$ và $OB$ vuông góc với nhau), nên chúng không bằng nhau.`,
        },
        {
          text: r`$\overrightarrow{AB}$ và $\overrightarrow{DC}$ cùng hướng.`,
          answer: true,
          explain: r`$ABCD$ là hình vuông nên $AB \parallel DC$, và hai vectơ $\overrightarrow{AB}$, $\overrightarrow{DC}$ cùng chiều (thực ra $\overrightarrow{AB} = \overrightarrow{DC}$).`,
        },
        {
          text: r`$\overrightarrow{BA}$ và $\overrightarrow{CD}$ ngược hướng.`,
          answer: false,
          explain: r`$\overrightarrow{BA} = -\overrightarrow{AB}$ và $\overrightarrow{CD}$ ngược hướng với $\overrightarrow{DC} = \overrightarrow{AB}$. Cả hai đều ngược hướng với $\overrightarrow{AB}$, nên chúng cùng hướng với nhau (thực ra $\overrightarrow{BA} = \overrightarrow{CD}$).`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho lục giác đều $ABCDEF$ tâm $O$ như ở ví dụ trên. Có bao nhiêu vectơ có điểm đầu và điểm cuối thuộc $7$ điểm $A$, $B$, $C$, $D$, $E$, $F$, $O$ và bằng $\overrightarrow{AB}$ (kể cả chính $\overrightarrow{AB}$)?`,
      answer: "4",
      figure: figHexagon,
      steps: [
        r`Các đoạn dài bằng $AB$ và song song với $AB$: $OC$, $FO$ (cùng nằm trên đường chéo $FC$) và $ED$.`,
        r`$ABCO$ là hình thoi nên $\overrightarrow{AB} = \overrightarrow{OC}$. $ABOF$ là hình thoi nên $\overrightarrow{AB} = \overrightarrow{FO}$.`,
        r`$ABDE$ là hình chữ nhật nên $\overrightarrow{AB} = \overrightarrow{ED}$.`,
        r`Cùng với chính nó: $\overrightarrow{AB}$, $\overrightarrow{OC}$, $\overrightarrow{FO}$, $\overrightarrow{ED}$. Có $4$ vectơ.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho ba điểm phân biệt $A$, $B$, $C$ thẳng hàng, $B$ nằm giữa $A$ và $C$. Khẳng định nào sau đây đúng?`,
      options: [
        r`$\overrightarrow{AB}$ và $\overrightarrow{AC}$ cùng hướng.`,
        r`$\overrightarrow{BA}$ và $\overrightarrow{BC}$ cùng hướng.`,
        r`$\overrightarrow{AB}$ và $\overrightarrow{CB}$ cùng hướng.`,
        r`$\overrightarrow{AC}$ và $\overrightarrow{CA}$ cùng hướng.`,
      ],
      answer: 0,
      steps: [
        r`Đặt các điểm theo thứ tự $A$, $B$, $C$ từ trái sang phải.`,
        r`$\overrightarrow{AB}$ và $\overrightarrow{AC}$ đều hướng sang phải: cùng hướng.`,
        r`$\overrightarrow{BA}$ hướng sang trái, $\overrightarrow{BC}$ sang phải; $\overrightarrow{CB}$ hướng sang trái; $\overrightarrow{CA}$ ngược hướng với $\overrightarrow{AC}$.`,
        r`Đáp án: $\overrightarrow{AB}$ và $\overrightarrow{AC}$ cùng hướng.`,
      ],
    },
  ],
};

// Toán 10, chương 4: Tích của một vectơ với một số (định nghĩa, tính chất, cùng phương, phân tích vectơ).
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

// Vectơ a→, 2a→ và −1,5 a→.
const figMultiples = svg(
  300,
  130,
  arrow(20, 30, 100, 30) +
    arrow(20, 70, 180, 70) +
    arrow(260, 110, 140, 110) +
    `<g fill="currentColor" stroke="none" font-style="italic"><text x="110" y="35">a</text><text x="190" y="75">2a</text><text x="128" y="115" text-anchor="end">−1,5a</text></g>`,
);

// Tam giác ABC, điểm M trên BC với BM = 2MC.
const Bx = 30;
const Cx = 270;
const Mx = Bx + ((Cx - Bx) * 2) / 3;
const figTriangle = svg(
  300,
  190,
  `<path d="M110 25L30 165L270 165Z" stroke-width="1.2"/>` +
    arrow(110, 25, Mx, 165) +
    `<circle cx="${n1(Mx)}" cy="165" r="3" fill="currentColor"/>` +
    label(110, 17, "A") +
    label(22, 180, "B", "end") +
    label(278, 180, "C", "start") +
    label(Mx, 184, "M") +
    `<g fill="currentColor" stroke="none"><text x="${n1((Bx + Mx) / 2)}" y="158" text-anchor="middle">2 phần</text><text x="${n1((Mx + Cx) / 2)}" y="158" text-anchor="middle">1 phần</text></g>`,
);

export default {
  title: "Tích của một vectơ với một số",
  goals: [
    r`Hiểu tích $k\vec{a}$: hướng và độ dài của nó; dùng được các tính chất của phép nhân vectơ với số.`,
    r`Dùng điều kiện cùng phương $\vec{b} = k\vec{a}$ để chứng minh ba điểm thẳng hàng, tìm tham số.`,
    r`Phân tích được một vectơ theo hai vectơ không cùng phương; dùng tính chất trung điểm và trọng tâm.`,
  ],
  blocks: [
    { type: "heading", text: "Định nghĩa" },
    {
      type: "text",
      text: r`Một ca nô chạy với vận tốc $\vec{v}$. Nếu nó tăng tốc gấp đôi mà giữ nguyên hướng thì vận tốc mới là $2\vec{v}$. Nếu nó quay ngược lại và chạy với tốc độ như cũ thì vận tốc mới là $-\vec{v}$. Đó là phép nhân vectơ với một số.`,
    },
    {
      type: "key",
      title: "Tích của vectơ với một số",
      text: r`Cho số $k \ne 0$ và vectơ $\vec{a} \ne \vec{0}$. Tích $k\vec{a}$ là một vectơ: cùng hướng với $\vec{a}$ nếu $k > 0$, ngược hướng với $\vec{a}$ nếu $k < 0$, và có độ dài $|k\vec{a}| = |k| \cdot |\vec{a}|$. Quy ước $0\vec{a} = \vec{0}$ và $k\vec{0} = \vec{0}$.`,
    },
    { type: "figure", svg: figMultiples, caption: r`$2\vec{a}$ cùng hướng, dài gấp đôi $\vec{a}$; $-1{,}5\vec{a}$ ngược hướng, dài gấp $1{,}5$ lần $\vec{a}$.` },
    {
      type: "key",
      title: "Tính chất",
      text: r`Với mọi vectơ $\vec{a}$, $\vec{b}$ và mọi số $h$, $k$: $k(\vec{a} + \vec{b}) = k\vec{a} + k\vec{b}$; $(h + k)\vec{a} = h\vec{a} + k\vec{a}$; $h(k\vec{a}) = (hk)\vec{a}$; $1\vec{a} = \vec{a}$; $(-1)\vec{a} = -\vec{a}$.`,
    },
    { type: "heading", text: "Trung điểm, trọng tâm, ba điểm thẳng hàng" },
    {
      type: "key",
      title: "Hai đẳng thức hay dùng",
      text: r`Nếu $I$ là trung điểm của $AB$ thì với mọi điểm $M$: $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$. Nếu $G$ là trọng tâm tam giác $ABC$ thì với mọi điểm $M$: $\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC} = 3\overrightarrow{MG}$.`,
    },
    {
      type: "key",
      title: "Điều kiện cùng phương",
      text: r`Hai vectơ $\vec{a}$ và $\vec{b}$ (với $\vec{a} \ne \vec{0}$) cùng phương khi và chỉ khi có số $k$ sao cho $\vec{b} = k\vec{a}$. Do đó ba điểm phân biệt $A$, $B$, $C$ thẳng hàng khi và chỉ khi có số $k$ để $\overrightarrow{AB} = k\overrightarrow{AC}$.`,
    },
    {
      type: "example",
      q: r`Cho tam giác $ABC$ có $M$ là trung điểm $BC$ và $G$ là trọng tâm. Biểu thị $\overrightarrow{AG}$ theo $\overrightarrow{AB}$ và $\overrightarrow{AC}$.`,
      steps: [
        r`$M$ là trung điểm $BC$, áp dụng đẳng thức trung điểm với điểm $A$: $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AM}$.`,
        r`Suy ra $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AC}$.`,
        r`$G$ nằm trên trung tuyến $AM$ với $AG = \dfrac{2}{3}AM$, và $\overrightarrow{AG}$ cùng hướng $\overrightarrow{AM}$: $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$.`,
        r`Vậy $\overrightarrow{AG} = \dfrac{1}{3}\overrightarrow{AB} + \dfrac{1}{3}\overrightarrow{AC}$.`,
      ],
    },
    { type: "heading", text: "Phân tích một vectơ theo hai vectơ" },
    {
      type: "key",
      title: "Phân tích vectơ",
      text: r`Cho hai vectơ $\vec{a}$, $\vec{b}$ không cùng phương. Mọi vectơ $\vec{x}$ đều viết được một cách duy nhất dưới dạng $\vec{x} = h\vec{a} + k\vec{b}$. Cách làm: dùng quy tắc ba điểm để "đi đường vòng" qua các vectơ đã biết.`,
    },
    {
      type: "example",
      q: r`Cho tam giác $ABC$, điểm $M$ thuộc cạnh $BC$ sao cho $BM = 2MC$. Phân tích $\overrightarrow{AM}$ theo $\overrightarrow{AB}$ và $\overrightarrow{AC}$.`,
      figure: figTriangle,
      steps: [
        r`Quy tắc ba điểm: $\overrightarrow{AM} = \overrightarrow{AB} + \overrightarrow{BM}$.`,
        r`$M$ thuộc cạnh $BC$ và $BM = \dfrac{2}{3}BC$, nên $\overrightarrow{BM} = \dfrac{2}{3}\overrightarrow{BC}$.`,
        r`Quy tắc hiệu: $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$.`,
        r`$\overrightarrow{AM} = \overrightarrow{AB} + \dfrac{2}{3}\left(\overrightarrow{AC} - \overrightarrow{AB}\right) = \dfrac{1}{3}\overrightarrow{AB} + \dfrac{2}{3}\overrightarrow{AC}$.`,
      ],
    },
    {
      type: "text",
      text: r`Để ý: điểm $M$ gần $C$ hơn thì hệ số của $\overrightarrow{AC}$ lớn hơn. Hai hệ số luôn có tổng bằng $1$ khi $M$ nằm trên đường thẳng $BC$.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Viết $\overrightarrow{BM} = \dfrac{2}{3}\overrightarrow{BC}$ khi $M$ không nằm giữa $B$ và $C$ thì có thể sai dấu: luôn kiểm tra hai vectơ cùng hướng hay ngược hướng. Một lỗi khác là cho rằng độ dài của $k\vec{a}$ bằng $k|\vec{a}|$ kể cả khi $k < 0$: phải là $|k| \cdot |\vec{a}|$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho vectơ $\vec{a}$ có độ dài $3$. Vectơ $-2\vec{a}$`,
      options: [
        r`cùng hướng với $\vec{a}$ và có độ dài $6$.`,
        r`cùng hướng với $\vec{a}$ và có độ dài $2$.`,
        r`ngược hướng với $\vec{a}$ và có độ dài $6$.`,
        r`ngược hướng với $\vec{a}$ và có độ dài $-6$.`,
      ],
      answer: 2,
      steps: [
        r`$k = -2 < 0$ nên $-2\vec{a}$ ngược hướng với $\vec{a}$.`,
        r`Độ dài: $|-2| \cdot |\vec{a}| = 2 \cdot 3 = 6$. Độ dài không bao giờ âm.`,
        r`Đáp án: ngược hướng, độ dài $6$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho $I$ là trung điểm của đoạn $AB$ và $M$ là một điểm bất kì. Khẳng định nào sau đây đúng?`,
      options: [
        r`$\overrightarrow{MA} + \overrightarrow{MB} = \overrightarrow{MI}$`,
        r`$\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$`,
        r`$\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{IM}$`,
        r`$\overrightarrow{MA} + \overrightarrow{MB} = \vec{0}$`,
      ],
      answer: 1,
      steps: [
        r`$\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ và $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB}$.`,
        r`Cộng lại: $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI} + (\overrightarrow{IA} + \overrightarrow{IB})$.`,
        r`$I$ là trung điểm $AB$ nên $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$. Vậy tổng bằng $2\overrightarrow{MI}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho tam giác $ABC$ có trọng tâm $G$. Điểm $N$ thuộc cạnh $AC$ sao cho $AN = 2NC$.`,
      statements: [
        {
          text: r`$\overrightarrow{NC} = -\dfrac{1}{2}\overrightarrow{AN}$.`,
          answer: false,
          explain: r`$N$ nằm giữa $A$ và $C$ nên $\overrightarrow{NC}$ và $\overrightarrow{AN}$ cùng hướng (cùng chỉ về phía $C$), và $NC = \dfrac{1}{2}AN$. Vậy $\overrightarrow{NC} = \dfrac{1}{2}\overrightarrow{AN}$, không có dấu trừ.`,
        },
        {
          text: r`$\overrightarrow{AG} = \dfrac{1}{3}\overrightarrow{AB} + \dfrac{1}{3}\overrightarrow{AC}$.`,
          answer: true,
          steps: [
            r`Với $M$ là trung điểm $BC$: $\overrightarrow{AM} = \dfrac{1}{2}(\overrightarrow{AB} + \overrightarrow{AC})$.`,
            r`$\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM} = \dfrac{1}{3}\overrightarrow{AB} + \dfrac{1}{3}\overrightarrow{AC}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$\overrightarrow{AN} = \dfrac{2}{3}\overrightarrow{AC}$.`,
          answer: true,
          explain: r`$AN = 2NC$ nên $AN = \dfrac{2}{3}AC$; $\overrightarrow{AN}$ và $\overrightarrow{AC}$ cùng hướng. Vậy $\overrightarrow{AN} = \dfrac{2}{3}\overrightarrow{AC}$.`,
        },
        {
          text: r`$\overrightarrow{BN} = \overrightarrow{AB} + \dfrac{2}{3}\overrightarrow{AC}$.`,
          answer: false,
          steps: [
            r`Quy tắc ba điểm: $\overrightarrow{BN} = \overrightarrow{BA} + \overrightarrow{AN}$.`,
            r`$\overrightarrow{BA} = -\overrightarrow{AB}$ và $\overrightarrow{AN} = \dfrac{2}{3}\overrightarrow{AC}$.`,
            r`$\overrightarrow{BN} = -\overrightarrow{AB} + \dfrac{2}{3}\overrightarrow{AC}$: hệ số của $\overrightarrow{AB}$ là $-1$, không phải $1$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hai vectơ $\vec{a}$, $\vec{b}$ không cùng phương. Đặt $\vec{u} = 2\vec{a} - 3\vec{b}$ và $\vec{v} = (m - 1)\vec{a} + 6\vec{b}$. Tìm $m$ để $\vec{u}$ và $\vec{v}$ cùng phương.`,
      answer: "-3",
      steps: [
        r`$\vec{u} \ne \vec{0}$, nên $\vec{v}$ cùng phương với $\vec{u}$ khi có số $k$ để $\vec{v} = k\vec{u} = 2k\vec{a} - 3k\vec{b}$.`,
        r`Vì $\vec{a}$, $\vec{b}$ không cùng phương nên hệ số phải bằng nhau: $m - 1 = 2k$ và $6 = -3k$.`,
        r`Từ $6 = -3k$ được $k = -2$.`,
        r`$m - 1 = 2 \cdot (-2) = -4$, nên $m = -3$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho tam giác $ABC$, điểm $M$ thuộc cạnh $BC$ sao cho $MB = 3MC$. Khi đó $\overrightarrow{AM}$ bằng`,
      options: [
        r`$\dfrac{3}{4}\overrightarrow{AB} + \dfrac{1}{4}\overrightarrow{AC}$`,
        r`$\dfrac{1}{3}\overrightarrow{AB} + \dfrac{2}{3}\overrightarrow{AC}$`,
        r`$-\dfrac{1}{2}\overrightarrow{AB} + \dfrac{3}{2}\overrightarrow{AC}$`,
        r`$\dfrac{1}{4}\overrightarrow{AB} + \dfrac{3}{4}\overrightarrow{AC}$`,
      ],
      answer: 3,
      steps: [
        r`$MB = 3MC$ và $M$ thuộc cạnh $BC$ nên $BM = \dfrac{3}{4}BC$, do đó $\overrightarrow{BM} = \dfrac{3}{4}\overrightarrow{BC}$.`,
        r`$\overrightarrow{AM} = \overrightarrow{AB} + \overrightarrow{BM} = \overrightarrow{AB} + \dfrac{3}{4}(\overrightarrow{AC} - \overrightarrow{AB})$.`,
        r`$\overrightarrow{AM} = \dfrac{1}{4}\overrightarrow{AB} + \dfrac{3}{4}\overrightarrow{AC}$.`,
      ],
    },
  ],
};

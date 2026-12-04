// Toán 10, chương 4: Tổng và hiệu của hai vectơ (quy tắc ba điểm, hình bình hành, trung điểm, trọng tâm).
const r = String.raw;

const n1 = (v) => Math.round(v * 10) / 10;
// A segment from (x1, y1) to (x2, y2) with an arrow head at the end.
function arrow(x1, y1, x2, y2, width = 2, dashed = false) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const s = 10;
  const bx = x2 - ux * s;
  const by = y2 - uy * s;
  const px = -uy * s * 0.45;
  const py = ux * s * 0.45;
  const dash = dashed ? ` stroke-dasharray="5 4"` : "";
  return `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke-width="${width}"${dash}/><path d="M${n1(bx + px)} ${n1(by + py)}L${n1(x2)} ${n1(y2)}L${n1(bx - px)} ${n1(by - py)}" stroke-width="${width}"/>`;
}
const label = (x, y, s, anchor = "middle") => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" fill="currentColor" stroke="none" font-style="italic">${s}</text>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

// Quy tắc ba điểm: AB→ + BC→ = AC→.
const figThreePoints = svg(
  300,
  170,
  arrow(30, 140, 170, 30) + arrow(170, 30, 270, 140) + arrow(30, 140, 270, 140, 2.6) + label(22, 156, "A", "end") + label(170, 22, "B") + label(278, 156, "C", "start"),
);

// Quy tắc hình bình hành: AB→ + AD→ = AC→.
const figParallelogram = svg(
  300,
  170,
  `<path d="M200 140L260 40M100 40L260 40" stroke-width="1" stroke-dasharray="4 4"/>` +
    arrow(40, 140, 200, 140) +
    arrow(40, 140, 100, 40) +
    arrow(40, 140, 260, 40, 2.6) +
    label(32, 156, "A", "end") +
    label(208, 156, "B", "start") +
    label(268, 36, "C", "start") +
    label(92, 36, "D", "end"),
);

export default {
  title: "Tổng và hiệu của hai vectơ",
  goals: [
    r`Tìm được tổng của hai vectơ bằng quy tắc ba điểm và quy tắc hình bình hành.`,
    r`Hiểu vectơ đối, tìm được hiệu của hai vectơ bằng quy tắc hiệu.`,
    r`Dùng được tính chất trung điểm, trọng tâm và tính được độ dài của tổng, hiệu; áp dụng để tìm hợp lực.`,
  ],
  blocks: [
    { type: "heading", text: "Tổng của hai vectơ" },
    {
      type: "text",
      text: r`Một chiếc thuyền đi từ $A$ đến $B$, rồi từ $B$ đến $C$. Kết quả cuối cùng giống như thuyền đi thẳng từ $A$ đến $C$. Đó là ý tưởng của phép cộng vectơ.`,
    },
    {
      type: "key",
      title: "Quy tắc ba điểm",
      text: r`Với ba điểm bất kì $A$, $B$, $C$: $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. Điểm cuối của vectơ thứ nhất là điểm đầu của vectơ thứ hai. Muốn cộng $\vec{a} + \vec{b}$, ta vẽ $\overrightarrow{AB} = \vec{a}$ rồi vẽ tiếp $\overrightarrow{BC} = \vec{b}$; khi đó $\vec{a} + \vec{b} = \overrightarrow{AC}$.`,
    },
    { type: "figure", svg: figThreePoints, caption: r`$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ (vectơ nét đậm).` },
    {
      type: "key",
      title: "Quy tắc hình bình hành",
      text: r`Nếu $ABCD$ là hình bình hành thì $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$. Hai vectơ chung điểm đầu thì tổng là vectơ đường chéo xuất phát từ điểm đầu đó.`,
    },
    { type: "figure", svg: figParallelogram, caption: r`$\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$ (vì $\overrightarrow{AD} = \overrightarrow{BC}$).` },
    {
      type: "key",
      title: "Tính chất",
      text: r`Giao hoán: $\vec{a} + \vec{b} = \vec{b} + \vec{a}$. Kết hợp: $(\vec{a} + \vec{b}) + \vec{c} = \vec{a} + (\vec{b} + \vec{c})$. Cộng với vectơ-không: $\vec{a} + \vec{0} = \vec{a}$.`,
    },
    { type: "heading", text: "Hiệu của hai vectơ" },
    {
      type: "key",
      title: "Vectơ đối và hiệu",
      text: r`Vectơ đối của $\vec{a}$, kí hiệu $-\vec{a}$, cùng độ dài và ngược hướng với $\vec{a}$; ta có $\vec{a} + (-\vec{a}) = \vec{0}$ và $-\overrightarrow{AB} = \overrightarrow{BA}$. Hiệu: $\vec{a} - \vec{b} = \vec{a} + (-\vec{b})$. Quy tắc hiệu: với ba điểm bất kì $O$, $A$, $B$: $\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB}$.`,
    },
    {
      type: "key",
      title: "Trung điểm và trọng tâm",
      text: r`$I$ là trung điểm của đoạn $AB$ khi và chỉ khi $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$. $G$ là trọng tâm của tam giác $ABC$ khi và chỉ khi $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$.`,
    },
    {
      type: "example",
      q: r`Cho bốn điểm bất kì $A$, $B$, $C$, $D$. Chứng minh rằng $\overrightarrow{AB} + \overrightarrow{CD} = \overrightarrow{AD} + \overrightarrow{CB}$.`,
      steps: [
        r`Chèn điểm $D$ vào $\overrightarrow{AB}$ bằng quy tắc ba điểm: $\overrightarrow{AB} = \overrightarrow{AD} + \overrightarrow{DB}$.`,
        r`Vế trái: $\overrightarrow{AB} + \overrightarrow{CD} = \overrightarrow{AD} + \overrightarrow{DB} + \overrightarrow{CD}$.`,
        r`Đổi chỗ (giao hoán): $\overrightarrow{CD} + \overrightarrow{DB} = \overrightarrow{CB}$.`,
        r`Vậy vế trái $= \overrightarrow{AD} + \overrightarrow{CB}$, bằng vế phải.`,
      ],
    },
    {
      type: "example",
      q: r`Cho tam giác đều $ABC$ cạnh $a$. Tính $|\overrightarrow{AB} + \overrightarrow{AC}|$ và $|\overrightarrow{AB} - \overrightarrow{AC}|$.`,
      steps: [
        r`Dựng hình bình hành $ABDC$: $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AD}$. Gọi $M$ là trung điểm $BC$, thì $M$ cũng là trung điểm $AD$, nên $AD = 2AM$.`,
        r`$AM$ là đường cao của tam giác đều cạnh $a$: $AM = \dfrac{a\sqrt{3}}{2}$.`,
        r`Vậy $|\overrightarrow{AB} + \overrightarrow{AC}| = 2AM = a\sqrt{3}$.`,
        r`Quy tắc hiệu: $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$, nên $|\overrightarrow{AB} - \overrightarrow{AC}| = CB = a$.`,
      ],
    },
    { type: "heading", text: "Ứng dụng: hợp lực" },
    {
      type: "text",
      text: r`Khi hai lực $\vec{F_1}$, $\vec{F_2}$ cùng tác động vào một vật, tác dụng của chúng giống như một lực duy nhất $\vec{F} = \vec{F_1} + \vec{F_2}$, gọi là hợp lực. Ví dụ, hai lực vuông góc có độ lớn $30$ N và $40$ N thì hình bình hành tạo bởi chúng là hình chữ nhật, nên hợp lực có độ lớn $\sqrt{30^2 + 40^2} = 50$ N.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Viết $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{BC}$ là sai: quy tắc ba điểm chỉ dùng khi điểm cuối của vectơ này trùng điểm đầu của vectơ kia. Và $|\vec{a} + \vec{b}|$ nói chung khác $|\vec{a}| + |\vec{b}|$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Với ba điểm bất kì $A$, $B$, $C$, vectơ $\overrightarrow{AB} - \overrightarrow{AC}$ bằng`,
      options: [r`$\overrightarrow{BC}$`, r`$\overrightarrow{CB}$`, r`$\overrightarrow{CA}$`, r`$\vec{0}$`],
      answer: 1,
      steps: [
        r`Quy tắc hiệu: $\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB}$ (hai vectơ chung điểm đầu $O$).`,
        r`Ở đây điểm đầu chung là $A$: $\overrightarrow{AB} - \overrightarrow{AC}$ là vectơ đi từ $C$ đến $B$.`,
        r`Vậy $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho tam giác $ABC$ vuông cân tại $A$ có $AB = AC = 3$. Độ dài của vectơ $\overrightarrow{AB} + \overrightarrow{AC}$ là`,
      options: [r`$3\sqrt{2}$`, r`$6$`, r`$3$`, r`$0$`],
      answer: 0,
      steps: [
        r`Dựng hình bình hành $ABDC$: $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AD}$.`,
        r`Góc $A$ vuông và $AB = AC$ nên $ABDC$ là hình vuông cạnh $3$.`,
        r`$AD$ là đường chéo: $AD = 3\sqrt{2}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình bình hành $ABCD$ có tâm $O$.`,
      statements: [
        {
          text: r`$\overrightarrow{AB} - \overrightarrow{AD} = \overrightarrow{BD}$.`,
          answer: false,
          explain: r`Quy tắc hiệu: $\overrightarrow{AB} - \overrightarrow{AD} = \overrightarrow{DB}$, là vectơ đối của $\overrightarrow{BD}$.`,
        },
        {
          text: r`$\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$.`,
          answer: true,
          explain: r`Đây đúng là quy tắc hình bình hành cho hình bình hành $ABCD$.`,
        },
        {
          text: r`$\overrightarrow{CO} - \overrightarrow{OB} = \overrightarrow{BA}$.`,
          answer: true,
          steps: [
            r`$-\overrightarrow{OB} = \overrightarrow{BO}$, và $O$ là trung điểm $BD$ nên $\overrightarrow{BO} = \overrightarrow{OD}$.`,
            r`$\overrightarrow{CO} - \overrightarrow{OB} = \overrightarrow{CO} + \overrightarrow{OD} = \overrightarrow{CD}$.`,
            r`$ABCD$ là hình bình hành nên $\overrightarrow{CD} = \overrightarrow{BA}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$\overrightarrow{OA} + \overrightarrow{OB} = \overrightarrow{CD}$.`,
          answer: false,
          steps: [
            r`Dựng hình bình hành $OAEB$: $\overrightarrow{OA} + \overrightarrow{OB} = \overrightarrow{OE}$. Hai đường chéo cắt nhau tại trung điểm $K$ của $AB$, nên $E$ nằm trên đường thẳng $OK$.`,
            r`$\overrightarrow{CD} = \overrightarrow{BA}$ có giá song song với đường thẳng $AB$.`,
            r`$K$ nằm trên $AB$ còn $O$ thì không, nên đường thẳng $OK$ (giá của $\overrightarrow{OE}$) cắt $AB$: hai vectơ $\overrightarrow{OE}$ và $\overrightarrow{CD}$ không cùng phương.`,
            r`Vậy chúng không bằng nhau. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Hai lực $\vec{F_1}$, $\vec{F_2}$ cùng tác động vào một vật, có độ lớn $6$ N và $8$ N, góc giữa hai lực là $60^\circ$. Tính độ lớn hợp lực theo niutơn (làm tròn đến hàng phần mười).`,
      answer: "12,2",
      steps: [
        r`Vẽ $\overrightarrow{OA} = \vec{F_1}$, $\overrightarrow{OB} = \vec{F_2}$ và hình bình hành $OACB$. Hợp lực là $\overrightarrow{OC}$.`,
        r`Trong tam giác $OAC$: $OA = 6$, $AC = OB = 8$, và $\widehat{OAC} = 180^\circ - 60^\circ = 120^\circ$.`,
        r`Định lí côsin: $OC^2 = 6^2 + 8^2 - 2 \cdot 6 \cdot 8 \cdot \cos 120^\circ = 36 + 64 + 48 = 148$.`,
        r`$OC = \sqrt{148} \approx 12{,}17$. Hợp lực khoảng $12{,}2$ N.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$. Khẳng định nào sau đây đúng?`,
      options: [
        r`$\overrightarrow{GA} = 2\overrightarrow{GM}$`,
        r`$\overrightarrow{AM} = \overrightarrow{AB} + \overrightarrow{AC}$`,
        r`$\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = 3\overrightarrow{GM}$`,
        r`$\overrightarrow{GB} + \overrightarrow{GC} = 2\overrightarrow{GM}$`,
      ],
      answer: 3,
      steps: [
        r`Dựng hình bình hành $GBNC$; $M$ là trung điểm $BC$ nên cũng là trung điểm $GN$.`,
        r`Quy tắc hình bình hành: $\overrightarrow{GB} + \overrightarrow{GC} = \overrightarrow{GN} = 2\overrightarrow{GM}$. Đúng.`,
        r`Các phương án khác sai: $\overrightarrow{GA}$ ngược hướng với $\overrightarrow{GM}$ (nên $\overrightarrow{GA} = -2\overrightarrow{GM}$); $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AM}$; tổng ba vectơ $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$.`,
      ],
    },
  ],
};

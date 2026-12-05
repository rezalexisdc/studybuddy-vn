// Toán 11, chương 7: Đường thẳng vuông góc với mặt phẳng.
import { solid } from "../figures.js";

const r = String.raw;

// Hình vẽ được chiếu từ toạ độ không gian thật của các điểm (trục y đi vào trong), nên chân đường
// vuông góc, trung điểm... nằm đúng chỗ.
const fig = ({ o, u, k = [0.5, 0.3], p, ...rest }) =>
  solid({
    pts: Object.fromEntries(
      Object.entries(p).map(([name, [x, y, z]]) => [name, [Math.round(o[0] + u * (x + k[0] * y)), Math.round(o[1] - u * (z + k[1] * y))]]),
    ),
    ...rest,
  });
// Chân đường vuông góc kẻ từ P xuống đường thẳng AB.
const foot = (P, A, B) => {
  const d = B.map((b, i) => b - A[i]);
  const t = d.reduce((s, di, i) => s + di * (P[i] - A[i]), 0) / d.reduce((s, di) => s + di * di, 0);
  return A.map((a, i) => a + t * d[i]);
};

// Hình chóp S.ABCD đáy hình chữ nhật AB = a (ngang), AD = b (vào trong), SA = h vuông góc với đáy.
const rectPyramid = (a, b, h, { extra = {}, k = [0.35, 0.45], ...more } = {}) => {
  const u = 75;
  const height = Math.round(u * Math.max(h, k[1] * b) + 50);
  return fig({
    size: [Math.round(u * (a + k[0] * b) + 80), height],
    o: [40, height - 25],
    u,
    k,
    p: { A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], S: [0, 0, h], ...extra },
    edges: "SA SB SC AB BC",
    hidden: "SD AD DC",
    labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl" },
    ...more,
  });
};

const S1 = [0, 0, 2];
const H1 = foot([0, 0, 0], S1, [2, 0, 0]);

const S4 = [0, 0, 2];
const H4 = foot([0, 0, 0], S4, [1, 0, 0]);
const K4 = foot([0, 0, 0], S4, [0, 2, 0]);

// Hình chóp S.ABC có SA = SB = SC, đáy vuông tại B: chân đường cao H là trung điểm AC.
const figSameEdges = fig({
  size: [240, 255],
  o: [40, 200],
  u: 15,
  k: [0.45, 0.4],
  p: { A: [0, 0, 0], C: [10, 0, 0], B: [3.6, -4.8, 0], H: [5, 0, 0], S: [5, 0, 12] },
  edges: "SA SB SC AB BC",
  hidden: "AC SH HB",
  labels: { S: "t", A: "l", B: "b", C: "r", H: "tr" },
  dots: "H",
});

// Hình chóp tam giác đều S.ABC, cạnh đáy 6, cạnh bên 5: chân đường cao là trọng tâm G.
const R3 = Math.sqrt(3);
const figRegular = fig({
  size: [270, 200],
  o: [40, 170],
  u: 30,
  k: [0.45, 0.4],
  p: { A: [0, 0, 0], B: [6, 0, 0], C: [3, 3 * R3, 0], G: [3, R3, 0], S: [3, R3, Math.sqrt(13)] },
  edges: "SA SB SC AB BC",
  hidden: "AC SG AG",
  labels: { S: "t", A: "bl", B: "br", C: "r", G: "b" },
  dots: "G",
});

export default {
  title: "Đường thẳng vuông góc với mặt phẳng",
  goals: [
    r`Nhận biết và chứng minh được đường thẳng vuông góc với mặt phẳng.`,
    r`Dùng quan hệ vuông góc để chứng minh hai đường thẳng vuông góc.`,
    r`Nắm được liên hệ giữa quan hệ song song và quan hệ vuông góc, tìm chân đường cao của hình chóp.`,
  ],
  blocks: [
    { type: "heading", text: "Định nghĩa và dấu hiệu" },
    {
      type: "text",
      text: r`Cột cờ dựng thẳng đứng trên sân phẳng thì vuông góc với mọi đường kẻ trên sân, dù đường đó có đi qua chân cột hay không. Đó là hình ảnh của đường thẳng vuông góc với mặt phẳng.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Đường thẳng $d$ vuông góc với mặt phẳng $(P)$ nếu $d$ vuông góc với mọi đường thẳng nằm trong $(P)$. Kí hiệu $d \perp (P)$.`,
    },
    {
      type: "key",
      title: "Dấu hiệu nhận biết",
      text: r`Nếu đường thẳng $d$ vuông góc với hai đường thẳng cắt nhau cùng nằm trong $(P)$ thì $d \perp (P)$. Hệ quả: nếu $d \perp (P)$ thì $d$ vuông góc với mọi đường thẳng nằm trong $(P)$. Đây là cách hay dùng nhất để chứng minh hai đường thẳng vuông góc.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông, $SA \perp (ABCD)$. Gọi $H$ là chân đường vuông góc kẻ từ $A$ xuống $SB$. Chứng minh: $BC \perp (SAB)$, $BD \perp (SAC)$ và $AH \perp SC$.`,
      figure: rectPyramid(2, 2, 2, { extra: { H: H1 }, edges: "SA SB SC AB BC AH", hidden: "SD AD DC AC BD", labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", H: "r" } }),
      steps: [
        r`$SA \perp (ABCD)$ nên $SA$ vuông góc với mọi đường thẳng trong đáy, đặc biệt $SA \perp BC$ và $SA \perp BD$.`,
        r`$BC \perp AB$ (hình vuông) và $BC \perp SA$. Hai đường $AB$, $SA$ cắt nhau trong $(SAB)$, nên $BC \perp (SAB)$.`,
        r`$BD \perp AC$ (hai đường chéo hình vuông) và $BD \perp SA$, nên $BD \perp (SAC)$.`,
        r`$AH \subset (SAB)$ và $BC \perp (SAB)$, nên $AH \perp BC$. Lại có $AH \perp SB$. Do đó $AH \perp (SBC)$.`,
        r`$SC \subset (SBC)$, nên $AH \perp SC$.`,
      ],
    },
    { type: "heading", text: "Tính chất" },
    {
      type: "list",
      items: [
        r`Qua một điểm có duy nhất một mặt phẳng vuông góc với một đường thẳng cho trước, và duy nhất một đường thẳng vuông góc với một mặt phẳng cho trước.`,
        r`Mặt phẳng trung trực của đoạn $AB$ là mặt phẳng vuông góc với $AB$ tại trung điểm của nó. Đó là tập hợp các điểm cách đều $A$ và $B$.`,
      ],
    },
    {
      type: "key",
      title: "Liên hệ giữa song song và vuông góc",
      text: r`Một: nếu $a \parallel b$ và $(P) \perp a$ thì $(P) \perp b$; hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song. Hai: nếu $(P) \parallel (Q)$ và $a \perp (P)$ thì $a \perp (Q)$; hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song. Ba: nếu $a \parallel (P)$ và $b \perp (P)$ thì $b \perp a$; nếu $a \perp b$, $(P) \perp b$ và $a$ không nằm trong $(P)$ thì $a \parallel (P)$.`,
    },
    { type: "heading", text: "Hình chóp có các cạnh bên bằng nhau" },
    {
      type: "key",
      title: "Chân đường cao",
      text: r`Nếu hình chóp có các cạnh bên bằng nhau thì chân đường cao trùng với tâm đường tròn ngoại tiếp đáy. Với hình chóp đều, đó là tâm của đa giác đáy; với đáy là tam giác vuông, đó là trung điểm cạnh huyền.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABC$ có $SA = SB = SC = 13$, đáy $ABC$ là tam giác vuông tại $B$ với $AB = 6$, $BC = 8$. Tính chiều cao của hình chóp.`,
      figure: figSameEdges,
      steps: [
        r`Gọi $H$ là chân đường vuông góc kẻ từ $S$ xuống $(ABC)$. Ba tam giác $SHA$, $SHB$, $SHC$ vuông tại $H$, chung cạnh $SH$ và có cạnh huyền bằng nhau.`,
        r`Suy ra $HA = HB = HC$: $H$ là tâm đường tròn ngoại tiếp tam giác $ABC$.`,
        r`Tam giác $ABC$ vuông tại $B$ nên $H$ là trung điểm cạnh huyền $AC$. $AC = \sqrt{36 + 64} = 10$, nên $HA = 5$.`,
        r`$SH = \sqrt{SA^2 - HA^2} = \sqrt{169 - 25} = \sqrt{144} = 12$.`,
        r`Vậy chiều cao của hình chóp là $12$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: kết luận $d \perp (P)$ khi $d$ chỉ vuông góc với hai đường thẳng song song trong $(P)$. Hai đường đó phải cắt nhau.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABC$ có $SA \perp (ABC)$ và tam giác $ABC$ vuông tại $B$. Mệnh đề nào sau đây đúng?`,
      options: [r`$AB \perp (SBC)$`, r`$BC \perp (SAC)$`, r`$AC \perp (SAB)$`, r`$BC \perp (SAB)$`],
      answer: 3,
      steps: [
        r`$SA \perp (ABC)$ nên $SA \perp BC$.`,
        r`Tam giác $ABC$ vuông tại $B$ nên $BC \perp AB$.`,
        r`$AB$ và $SA$ cắt nhau tại $A$, cùng nằm trong $(SAB)$. Vậy $BC \perp (SAB)$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $4$ và cạnh bên bằng $6$. Chiều cao của hình chóp bằng`,
      options: [r`$2\sqrt{7}$`, r`$2\sqrt{5}$`, r`$4\sqrt{2}$`, r`$\sqrt{34}$`],
      answer: 0,
      steps: [
        r`Các cạnh bên bằng nhau nên chân đường cao là tâm $O$ của hình vuông $ABCD$.`,
        r`$AC = 4\sqrt{2}$, nên $OA = 2\sqrt{2}$.`,
        r`$SO = \sqrt{SA^2 - OA^2} = \sqrt{36 - 8} = \sqrt{28}$.`,
        r`Vậy chiều cao bằng $2\sqrt{7}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hai đường thẳng phân biệt $a$, $b$ và mặt phẳng $(P)$ với $a \perp (P)$. Mệnh đề nào sau đây đúng?`,
      options: [r`Nếu $b \perp a$ thì $b \parallel (P)$.`, r`Nếu $b \parallel (P)$ thì $b \perp a$.`, r`Nếu $b \perp a$ thì $b \subset (P)$.`, r`Nếu $b \parallel a$ thì $b \parallel (P)$.`],
      answer: 1,
      steps: [
        r`Mệnh đề "Nếu $b \parallel (P)$ thì $b \perp a$" đúng: đó là tính chất liên hệ thứ ba.`,
        r`Nếu $b \perp a$ thì $b$ có thể nằm trong $(P)$ hoặc song song với $(P)$: hai mệnh đề thứ nhất và thứ ba đều sai.`,
        r`Nếu $b \parallel a$ thì $b \perp (P)$, không thể song song với $(P)$: mệnh đề thứ tư sai.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình chữ nhật, $AB = 1$, $AD = 2$, $SA \perp (ABCD)$ và $SA = 2$. Gọi $H$, $K$ lần lượt là chân đường vuông góc kẻ từ $A$ xuống $SB$, $SD$.`,
      figure: rectPyramid(1, 2, 2, { k: [0.6, 0.3], extra: { H: H4, K: K4 }, edges: "SA SB SC AB BC AH", hidden: "SD AD DC AK HK BD", labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", H: "r", K: "tr" } }),
      statements: [
        {
          text: r`$CD \perp (SAD)$.`,
          answer: true,
          explain: r`$CD \perp AD$ (hình chữ nhật) và $CD \perp SA$ (vì $SA \perp (ABCD)$). $AD$, $SA$ cắt nhau trong $(SAD)$, nên $CD \perp (SAD)$. Mệnh đề đúng.`,
        },
        {
          text: r`$AH \perp SC$.`,
          answer: true,
          steps: [r`$BC \perp AB$ và $BC \perp SA$ nên $BC \perp (SAB)$, suy ra $BC \perp AH$.`, r`$AH \perp SB$ và $AH \perp BC$ nên $AH \perp (SBC)$.`, r`Do đó $AH \perp SC$. Mệnh đề đúng.`],
        },
        {
          text: r`$BD \perp (SAC)$.`,
          answer: false,
          explain: r`Nếu $BD \perp (SAC)$ thì $BD \perp AC$. Nhưng hai đường chéo của hình chữ nhật $ABCD$ với $AB = 1$, $AD = 2$ không vuông góc (chỉ hình vuông mới có). Mệnh đề sai.`,
        },
        {
          text: r`$HK \parallel BD$.`,
          answer: false,
          steps: [
            r`Tam giác $SAB$ vuông tại $A$, $AH$ là đường cao: $SH \cdot SB = SA^2$, nên $\dfrac{SH}{SB} = \dfrac{SA^2}{SB^2} = \dfrac{4}{5}$.`,
            r`Tương tự trong tam giác $SAD$: $\dfrac{SK}{SD} = \dfrac{SA^2}{SD^2} = \dfrac{4}{8} = \dfrac{1}{2}$.`,
            r`Hai tỉ số khác nhau, nên theo định lí Thalès đảo, $HK$ không song song với $BD$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy bằng $6$ và cạnh bên bằng $5$. Tính chiều cao của hình chóp (làm tròn kết quả đến hàng phần trăm).`,
      figure: figRegular,
      answer: "3,61",
      steps: [
        r`Hình chóp đều nên chân đường cao là tâm $G$ của tam giác đều $ABC$ (cũng là trọng tâm).`,
        r`Đường trung tuyến của tam giác đều cạnh $6$ dài $\dfrac{6\sqrt{3}}{2} = 3\sqrt{3}$, nên $GA = \dfrac{2}{3} \cdot 3\sqrt{3} = 2\sqrt{3}$.`,
        r`$SG = \sqrt{SA^2 - GA^2} = \sqrt{25 - 12} = \sqrt{13}$.`,
        r`$\sqrt{13} \approx 3{,}606$. Làm tròn: $3{,}61$.`,
      ],
    },
  ],
};

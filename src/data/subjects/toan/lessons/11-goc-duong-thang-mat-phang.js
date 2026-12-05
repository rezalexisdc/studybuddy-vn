// Toán 11, chương 7: Phép chiếu vuông góc, định lí ba đường vuông góc, góc giữa đường thẳng và mặt phẳng.
import { solid } from "../figures.js";

const r = String.raw;

// Hình vẽ được chiếu từ toạ độ không gian thật của các điểm (trục y đi vào trong).
const fig = ({ o, u, k = [0.5, 0.3], p, ...rest }) =>
  solid({
    pts: Object.fromEntries(
      Object.entries(p).map(([name, [x, y, z]]) => [name, [Math.round(o[0] + u * (x + k[0] * y)), Math.round(o[1] - u * (z + k[1] * y))]]),
    ),
    ...rest,
  });
const mid = (P, Q) => P.map((a, i) => (a + Q[i]) / 2);

// Đường thẳng d cắt (P) tại O; M thuộc d, H là hình chiếu vuông góc của M trên (P).
const GO = [1.2, 1.4, 0];
const GM = [4, 2.2, 2.6];
const figGoc = fig({
  size: [335, 200],
  o: [20, 180],
  u: 40,
  k: [0.6, 0.35],
  p: {
    P1: [0, 0, 0], P2: [5.5, 0, 0], P3: [5.5, 3.6, 0], P4: [0, 3.6, 0],
    O: GO, H: [4, 2.2, 0], M: GM, d2: GO.map((v, i) => v + 1.33 * (GM[i] - v)),
  },
  edges: "P1-P2 P2-P3 P3-P4 P4-P1 O-d2 O-H",
  hidden: "M-H",
  labels: { O: "l", H: "b", M: "l" },
  dots: "O H M",
  marks: [{ at: [44, 168], text: "(P)" }, { at: [288, 20], text: "d" }, { at: [172, 172], text: "d′" }],
});

// Hình chóp S.ABCD đáy hình chữ nhật AB = a, AD = b, SA = h vuông góc với đáy.
const rectPyramid = (a, b, h, more = {}) => {
  const u = 40;
  const height = Math.round(u * Math.max(h, 0.3 * b) + 50);
  return fig({
    size: [Math.round(u * (a + 0.5 * b) + 80), height],
    o: [40, height - 25],
    u,
    p: { A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], S: [0, 0, h] },
    edges: "SA SB SC AB BC",
    hidden: "SD AD DC AC",
    labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl" },
    ...more,
  });
};

// Hình chóp tứ giác đều có mọi cạnh bằng 2.
const R2 = Math.SQRT2;
const regular = fig({
  size: [300, 200],
  o: [40, 180],
  u: 80,
  p: { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], O: [1, 1, 0], S: [1, 1, R2], M: [1, 2, 0] },
  edges: "SA SB SC AB BC",
  hidden: "SD AD DC AC BD SO SM OM",
  labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b", M: "t" },
  dots: "O M",
});

// Tam giác ABC đều, SA vuông góc với đáy, M là trung điểm BC.
const R3 = Math.sqrt(3);
const triPyramid = fig({
  size: [260, 250],
  o: [40, 205],
  u: 55,
  k: [0.45, 0.4],
  p: { A: [0, 0, 0], B: [R3, -1, 0], C: [R3, 1, 0], S: [0, 0, 3], M: mid([R3, -1, 0], [R3, 1, 0]) },
  edges: "SA SB SC AB BC SM",
  hidden: "AC AM",
  labels: { S: "t", A: "l", B: "b", C: "r", M: "r" },
});

export default {
  title: "Phép chiếu vuông góc, góc giữa đường thẳng và mặt phẳng",
  goals: [
    r`Xác định được hình chiếu vuông góc của một điểm, một đường thẳng trên một mặt phẳng.`,
    r`Dùng được định lí ba đường vuông góc.`,
    r`Xác định và tính được góc giữa đường thẳng và mặt phẳng.`,
  ],
  blocks: [
    { type: "heading", text: "Phép chiếu vuông góc" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Phép chiếu song song lên mặt phẳng $(P)$ theo phương vuông góc với $(P)$ gọi là phép chiếu vuông góc lên $(P)$. Hình chiếu vuông góc của điểm $M$ là chân $H$ của đường thẳng qua $M$ vuông góc với $(P)$. Nếu $d$ không vuông góc với $(P)$ thì hình chiếu vuông góc của $d$ là một đường thẳng $d'$ nằm trong $(P)$.`,
    },
    {
      type: "text",
      text: r`Đây là trường hợp riêng của phép chiếu song song, nên nó có đủ tính chất của phép chiếu song song: giữ thẳng hàng, giữ song song, giữ tỉ số trên một đường thẳng. Lúc giữa trưa, khi mặt trời ở đúng đỉnh đầu, bóng của vật trên mặt đất phẳng gần đúng là hình chiếu vuông góc.`,
    },
    {
      type: "key",
      title: "Định lí ba đường vuông góc",
      text: r`Cho đường thẳng $a$ nằm trong $(P)$ và đường thẳng $b$ không vuông góc với $(P)$, có hình chiếu vuông góc trên $(P)$ là $b'$. Khi đó $a \perp b$ khi và chỉ khi $a \perp b'$.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABC$ có $SA \perp (ABC)$, tam giác $ABC$ đều, $M$ là trung điểm $BC$. Chứng minh $BC \perp SM$.`,
      figure: triPyramid,
      steps: [
        r`$SA \perp (ABC)$ nên hình chiếu vuông góc của $S$ trên $(ABC)$ là $A$, và hình chiếu của $M$ là chính nó.`,
        r`Vậy hình chiếu vuông góc của đường thẳng $SM$ trên $(ABC)$ là $AM$.`,
        r`Tam giác $ABC$ đều nên trung tuyến $AM$ cũng là đường cao: $BC \perp AM$.`,
        r`$BC$ nằm trong $(ABC)$ và vuông góc với hình chiếu $AM$, nên theo định lí ba đường vuông góc, $BC \perp SM$.`,
      ],
    },
    { type: "heading", text: "Góc giữa đường thẳng và mặt phẳng" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Nếu $d \perp (P)$ thì góc giữa $d$ và $(P)$ bằng $90^\circ$. Nếu $d$ không vuông góc với $(P)$ thì góc giữa $d$ và $(P)$ là góc giữa $d$ và hình chiếu vuông góc $d'$ của nó trên $(P)$. Góc này từ $0^\circ$ đến $90^\circ$; bằng $0^\circ$ khi $d \parallel (P)$ hoặc $d \subset (P)$.`,
    },
    {
      type: "figure",
      svg: figGoc,
      caption: r`$d$ cắt $(P)$ tại $O$, $H$ là hình chiếu của $M \in d$. Góc giữa $d$ và $(P)$ là $\widehat{MOH}$.`,
    },
    {
      type: "list",
      items: [
        r`Tìm giao điểm $O$ của đường thẳng với mặt phẳng.`,
        r`Lấy một điểm $M$ trên đường thẳng, tìm hình chiếu vuông góc $H$ của $M$ trên mặt phẳng (thường $M$ là đỉnh hình chóp, $H$ là chân đường cao).`,
        r`Góc cần tìm là $\widehat{MOH}$ trong tam giác $MOH$ vuông tại $H$: $\tan\widehat{MOH} = \dfrac{MH}{OH}$, $\sin\widehat{MOH} = \dfrac{MH}{OM}$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA \perp (ABCD)$ và $SA = 2\sqrt{6}$. Tính góc giữa $SC$ và mặt phẳng $(ABCD)$, và góc giữa $SC$ và mặt phẳng $(SAB)$ (làm tròn đến độ).`,
      figure: rectPyramid(2, 2, 2 * Math.sqrt(6)),
      steps: [
        r`$SA \perp (ABCD)$ nên hình chiếu của $SC$ trên đáy là $AC$. Góc giữa $SC$ và $(ABCD)$ là $\widehat{SCA}$.`,
        r`$AC = 2\sqrt{2}$, nên $\tan\widehat{SCA} = \dfrac{SA}{AC} = \dfrac{2\sqrt{6}}{2\sqrt{2}} = \sqrt{3}$. Vậy $\widehat{SCA} = 60^\circ$.`,
        r`$BC \perp AB$ và $BC \perp SA$ nên $BC \perp (SAB)$: hình chiếu của $C$ trên $(SAB)$ là $B$, của $SC$ là $SB$. Góc giữa $SC$ và $(SAB)$ là $\widehat{BSC}$.`,
        r`$SB = \sqrt{SA^2 + AB^2} = \sqrt{24 + 4} = 2\sqrt{7}$. Tam giác $SBC$ vuông tại $B$: $\tan\widehat{BSC} = \dfrac{BC}{SB} = \dfrac{2}{2\sqrt{7}} = \dfrac{1}{\sqrt{7}}$.`,
        r`$\widehat{BSC} \approx 20{,}7^\circ$. Vậy hai góc cần tìm là $60^\circ$ và khoảng $21^\circ$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: lấy góc giữa $SC$ và một đường thẳng bất kì trong mặt phẳng (ví dụ $BC$ hay $CD$). Phải là góc với hình chiếu của $SC$. Muốn có hình chiếu, cần một đường thẳng vuông góc với mặt phẳng đó.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$. Gọi $\alpha$ là góc giữa đường thẳng $A'C$ và mặt phẳng $(ABCD)$. Giá trị của $\cos\alpha$ bằng`,
      options: [r`$\dfrac{\sqrt{3}}{3}$`, r`$\dfrac{\sqrt{6}}{3}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$\dfrac{1}{3}$`],
      answer: 1,
      steps: [
        r`Gọi cạnh hình lập phương là $a$. $AA' \perp (ABCD)$ nên hình chiếu của $A'C$ trên đáy là $AC$, và $\alpha = \widehat{A'CA}$.`,
        r`$AC = a\sqrt{2}$ và $A'C = \sqrt{AC^2 + AA'^2} = \sqrt{2a^2 + a^2} = a\sqrt{3}$.`,
        r`Tam giác $A'AC$ vuông tại $A$: $\cos\alpha = \dfrac{AC}{A'C} = \dfrac{\sqrt{2}}{\sqrt{3}}$.`,
        r`Vậy $\cos\alpha = \dfrac{\sqrt{6}}{3}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABC$ có $SA \perp (ABC)$, $SA = 3$, tam giác $ABC$ đều cạnh $2$. Gọi $M$ là trung điểm $BC$. Góc giữa $SM$ và mặt phẳng $(ABC)$ bằng`,
      figure: triPyramid,
      options: [r`$60^\circ$`, r`$30^\circ$`, r`$45^\circ$`, r`$90^\circ$`],
      answer: 0,
      steps: [
        r`Hình chiếu của $SM$ trên $(ABC)$ là $AM$, nên góc cần tìm là $\widehat{SMA}$.`,
        r`$AM$ là đường cao của tam giác đều cạnh $2$: $AM = \sqrt{3}$.`,
        r`$\tan\widehat{SMA} = \dfrac{SA}{AM} = \dfrac{3}{\sqrt{3}} = \sqrt{3}$.`,
        r`Vậy góc giữa $SM$ và $(ABC)$ bằng $60^\circ$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh bằng $2$, $O$ là tâm của đáy, $M$ là trung điểm $CD$.`,
      figure: regular,
      statements: [
        {
          text: r`$SO \perp (ABCD)$.`,
          answer: true,
          explain: r`Hình chóp đều có chân đường cao là tâm của đáy, nên $SO \perp (ABCD)$. Mệnh đề đúng.`,
        },
        {
          text: r`Góc giữa $SA$ và mặt phẳng $(ABCD)$ bằng $60^\circ$.`,
          answer: false,
          steps: [r`Hình chiếu của $SA$ trên đáy là $OA$, nên góc cần tìm là $\widehat{SAO}$.`, r`$OA = \dfrac{2\sqrt{2}}{2} = \sqrt{2}$ và $SO = \sqrt{SA^2 - OA^2} = \sqrt{4 - 2} = \sqrt{2}$.`, r`$\tan\widehat{SAO} = 1$, nên góc bằng $45^\circ$, không phải $60^\circ$. Mệnh đề sai.`],
        },
        {
          text: r`Góc giữa $SB$ và mặt phẳng $(SAC)$ bằng $60^\circ$.`,
          answer: false,
          steps: [r`$BO \perp AC$ và $BO \perp SO$ nên $BO \perp (SAC)$. Hình chiếu của $SB$ trên $(SAC)$ là $SO$.`, r`Góc cần tìm là $\widehat{BSO}$, với $\sin\widehat{BSO} = \dfrac{BO}{SB} = \dfrac{\sqrt{2}}{2}$.`, r`Vậy góc bằng $45^\circ$, không phải $60^\circ$. Mệnh đề sai.`],
        },
        {
          text: r`Gọi $\varphi$ là góc giữa $SM$ và mặt phẳng $(ABCD)$. Khi đó $\tan\varphi = \sqrt{2}$.`,
          answer: true,
          steps: [r`Hình chiếu của $SM$ trên đáy là $OM$, nên $\varphi = \widehat{SMO}$.`, r`$OM = \dfrac{AD}{2} = 1$ và $SO = \sqrt{2}$.`, r`$\tan\varphi = \dfrac{SO}{OM} = \sqrt{2}$. Mệnh đề đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cột ăng-ten thẳng đứng trên mặt đất phẳng, cao $15$ m. Một sợi cáp căng thẳng nối đỉnh cột với một điểm trên mặt đất cách chân cột $8$ m. Góc giữa sợi cáp và mặt đất bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      answer: "62",
      steps: [
        r`Gọi đỉnh cột là $S$, chân cột là $H$, đầu cáp trên mặt đất là $M$. Cột thẳng đứng nên $SH$ vuông góc với mặt đất.`,
        r`Hình chiếu của sợi cáp $SM$ trên mặt đất là $HM$, nên góc cần tìm là $\widehat{SMH}$.`,
        r`Tam giác $SHM$ vuông tại $H$: $\tan\widehat{SMH} = \dfrac{SH}{HM} = \dfrac{15}{8}$.`,
        r`$\widehat{SMH} \approx 61{,}93^\circ$. Làm tròn: $62$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình chữ nhật, $AB = 3$, $AD = 4$, $SA \perp (ABCD)$ và $SA = 5$. Góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      figure: rectPyramid(3, 4, 5),
      answer: "34",
      steps: [
        r`$BC \perp AB$ và $BC \perp SA$ nên $BC \perp (SAB)$. Hình chiếu của $C$ trên $(SAB)$ là $B$.`,
        r`Hình chiếu của $SC$ trên $(SAB)$ là $SB$, nên góc cần tìm là $\widehat{BSC}$.`,
        r`$SB = \sqrt{SA^2 + AB^2} = \sqrt{25 + 9} = \sqrt{34}$ và $BC = AD = 4$.`,
        r`Tam giác $SBC$ vuông tại $B$: $\tan\widehat{BSC} = \dfrac{4}{\sqrt{34}}$, nên $\widehat{BSC} \approx 34{,}45^\circ$.`,
        r`Làm tròn: $34$.`,
      ],
    },
  ],
};

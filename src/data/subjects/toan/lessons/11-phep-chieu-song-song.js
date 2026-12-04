// Toán 11, chương 4: Phép chiếu song song, hình biểu diễn của một hình không gian.
import { solid } from "../figures.js";

const r = String.raw;

const fig = ({ o, u, k = [0.5, 0.3], p, ...rest }) =>
  solid({
    pts: Object.fromEntries(
      Object.entries(p).map(([name, [x, y, z]]) => [name, [Math.round(o[0] + u * (x + k[0] * y)), Math.round(o[1] - u * (z + k[1] * y))]]),
    ),
    ...rest,
  });

// Phép chiếu song song lên mặt phẳng (P) theo phương l: M' = M + t.l nằm trên (P) (z = 0).
const L = [1.2, 0.6, -2];
const proj = ([x, y, z]) => [x - (z / L[2]) * L[0], y - (z / L[2]) * L[1], 0];
const M = [1.4, 1.2, 2.2];
const N = [3.2, 1.6, 1.4];
const figDinhNghia = fig({
  size: [320, 190],
  o: [20, 175],
  u: 36,
  k: [0.6, 0.35],
  p: {
    P1: [0, 0, 0], P2: [5.4, 0, 0], P3: [5.4, 3.6, 0], P4: [0, 3.6, 0],
    M, N, "M'": proj(M), "N'": proj(N),
    l1: [5, 2, 3.6], l2: [5 + 0.6 * L[0], 2 + 0.6 * L[1], 3.6 + 0.6 * L[2]],
  },
  edges: "P1-P2 P2-P3 P3-P4 P4-P1 M-N M'-N' l1-l2",
  hidden: "M-M' N-N'",
  labels: { M: "l", N: "r", "M'": "b", "N'": "b" },
  dots: "M N M' N'",
  marks: [{ at: [44, 163], text: "(P)" }, { at: [288, 48], text: "l" }],
});

// Lục giác đều ABCDEF tâm O: OABC là hình thoi. Hình biểu diễn: O'A'B'C' là một hình bình hành bất kì,
// D', E', F' đối xứng với A', B', C' qua O'.
const hexagon = (() => {
  const Oh = [150, 105];
  const a = [92, 18];
  const c = [-38, 62];
  const add = (P, v, s = 1) => [P[0] + s * v[0], P[1] + s * v[1]];
  const A = add(Oh, a);
  const C = add(Oh, c);
  const B = add(A, c);
  return solid({
    size: [300, 215],
    pts: { "O'": Oh, "A'": A, "B'": B, "C'": C, "D'": add(Oh, a, -1), "E'": add(Oh, B.map((v, i) => v - Oh[i]), -1), "F'": add(Oh, c, -1) },
    edges: "A'-B' B'-C' C'-D' D'-E' E'-F' F'-A'",
    hidden: "A'-D' B'-E' C'-F'",
    labels: { "O'": "t", "A'": "r", "B'": "br", "C'": "bl", "D'": "l", "E'": "tl", "F'": "tr" },
    dots: "O'",
  });
})();

// Hai cọc thẳng đứng và bóng nắng của chúng.
const figBong = solid({
  size: [320, 150],
  pts: { G1: [10, 130], G2: [310, 130], A: [40, 130], B: [40, 70], "B'": [120, 130], C: [170, 130], D: [170, 34], "D'": [298, 130] },
  edges: "G1-G2 A-B C-D",
  hidden: "B-B' D-D'",
  labels: { A: "b", B: "l", "B'": "b", C: "b", D: "l", "D'": "b" },
});

export default {
  title: "Phép chiếu song song",
  goals: [
    r`Nhận biết phép chiếu song song và các tính chất nó giữ lại.`,
    r`Vẽ được hình biểu diễn của tam giác, hình bình hành, lục giác đều, hình hộp, hình chóp.`,
    r`Giải thích được bóng nắng của vật bằng phép chiếu song song.`,
  ],
  blocks: [
    { type: "heading", text: "Phép chiếu song song là gì?" },
    {
      type: "text",
      text: r`Buổi trưa nắng, bóng của chiếc cửa sổ in trên sàn nhà. Các tia nắng gần như song song với nhau. Mỗi điểm của khung cửa đi theo tia nắng, rơi xuống sàn thành một điểm của bóng. Đó là một phép chiếu song song.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho mặt phẳng $(P)$ và đường thẳng $l$ cắt $(P)$. Với mỗi điểm $M$, đường thẳng qua $M$ song song hoặc trùng với $l$ cắt $(P)$ tại $M'$. Điểm $M'$ là hình chiếu song song của $M$ trên $(P)$ theo phương $l$. $(P)$ là mặt phẳng chiếu, $l$ là phương chiếu. Hình chiếu của một hình $\mathcal{H}$ là tập hợp hình chiếu của mọi điểm thuộc $\mathcal{H}$.`,
    },
    {
      type: "figure",
      svg: figDinhNghia,
      caption: r`$MM'$ và $NN'$ cùng song song với phương chiếu $l$. Đoạn $M'N'$ là hình chiếu của đoạn $MN$.`,
    },
    { type: "heading", text: "Các tính chất" },
    {
      type: "key",
      title: "Phép chiếu song song giữ lại",
      text: r`Xét các đoạn thẳng, đường thẳng không song song hoặc trùng với phương chiếu. Một: ba điểm thẳng hàng có hình chiếu là ba điểm thẳng hàng, thứ tự không đổi; đoạn thẳng thành đoạn thẳng, đường thẳng thành đường thẳng. Hai: hai đường thẳng song song có hình chiếu song song hoặc trùng nhau. Ba: tỉ số độ dài của hai đoạn thẳng nằm trên hai đường thẳng song song hoặc trùng nhau không đổi. Riêng trung điểm thành trung điểm, trọng tâm tam giác thành trọng tâm tam giác.`,
    },
    {
      type: "key",
      title: "Phép chiếu song song không giữ",
      text: r`Độ dài đoạn thẳng, số đo góc, quan hệ vuông góc. Tỉ số của hai đoạn thẳng không song song (ví dụ hai cạnh bên của tam giác cân) cũng có thể thay đổi.`,
    },
    {
      type: "example",
      q: r`Cùng một thời điểm, một cọc thẳng đứng cao $1{,}5$ m có bóng nắng trên mặt sân phẳng dài $2$ m. Bóng của một cột đèn thẳng đứng trên sân đó dài $3{,}2$ m. Cột đèn cao bao nhiêu mét?`,
      figure: figBong,
      steps: [
        r`Tia nắng song song, nên bóng là hình chiếu song song lên mặt sân theo phương tia nắng. Gọi cọc là $AB$, cột đèn là $CD$ ($A$, $C$ trên sân); bóng của chúng là $AB'$, $CD'$.`,
        r`Cọc và cột đèn cùng thẳng đứng nên $AB \parallel CD$.`,
        r`Phép chiếu giữ tỉ số độ dài của hai đoạn song song: $\dfrac{CD}{AB} = \dfrac{CD'}{AB'} = \dfrac{3{,}2}{2} = 1{,}6$.`,
        r`$CD = 1{,}6 \cdot 1{,}5 = 2{,}4$.`,
        r`Vậy cột đèn cao $2{,}4$ m.`,
      ],
    },
    { type: "heading", text: "Hình biểu diễn của một hình không gian" },
    {
      type: "text",
      text: r`Hình biểu diễn là hình chiếu song song của hình đó lên một mặt phẳng (trang giấy), có thể phóng to hoặc thu nhỏ. Đường nhìn thấy vẽ nét liền, đường bị che vẽ nét đứt.`,
    },
    {
      type: "list",
      items: [
        r`Tam giác (vuông, cân, đều hay bất kì) được biểu diễn bởi một tam giác bất kì.`,
        r`Hình bình hành, hình chữ nhật, hình thoi, hình vuông được biểu diễn bởi một hình bình hành.`,
        r`Hình thang được biểu diễn bởi một hình thang có cùng tỉ số hai đáy.`,
        r`Đường tròn thường được biểu diễn bởi một đường elip.`,
      ],
    },
    {
      type: "example",
      q: r`Vẽ hình biểu diễn của một lục giác đều $ABCDEF$.`,
      figure: hexagon,
      steps: [
        r`Gọi $O$ là tâm lục giác đều. Tứ giác $OABC$ là hình thoi, và $D$, $E$, $F$ lần lượt đối xứng với $A$, $B$, $C$ qua $O$.`,
        r`Vẽ một hình bình hành bất kì $O'A'B'C'$ làm hình biểu diễn của hình thoi $OABC$.`,
        r`Phép chiếu giữ trung điểm: lấy $D'$, $E'$, $F'$ đối xứng với $A'$, $B'$, $C'$ qua $O'$.`,
        r`Nối $A'B'C'D'E'F'$, ta được hình biểu diễn của lục giác đều. Các cạnh đối của nó song song và bằng nhau.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: vẽ hình biểu diễn của hình vuông bằng một hình vuông và của góc vuông bằng một góc vuông. Không cần như vậy: hình bình hành bất kì đều được, và góc vuông thường được vẽ thành góc nhọn hoặc tù.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phép chiếu song song (với phương chiếu không song song với các đường thẳng đang xét) không giữ tính chất nào sau đây?`,
      options: [r`Ba điểm thẳng hàng`, r`Hai đường thẳng vuông góc`, r`Trung điểm của đoạn thẳng`, r`Hai đường thẳng song song`],
      answer: 1,
      explain: r`Phép chiếu song song giữ tính thẳng hàng, giữ song song (thành song song hoặc trùng) và giữ tỉ số trên một đường thẳng, nên giữ trung điểm. Nó không giữ số đo góc, nên hai đường thẳng vuông góc có thể có hình chiếu không vuông góc.`,
    },
    {
      kind: "choice",
      q: r`Hình nào sau đây không thể là hình biểu diễn của một hình chữ nhật?`,
      options: [r`Hình bình hành`, r`Hình vuông`, r`Hình thang có hai đáy không bằng nhau`, r`Hình thoi`],
      answer: 2,
      steps: [
        r`Hình chữ nhật có hai cặp cạnh đối song song và bằng nhau.`,
        r`Phép chiếu giữ song song và giữ tỉ số của hai đoạn song song, nên hình chiếu cũng có hai cặp cạnh đối song song và bằng nhau: một hình bình hành.`,
        r`Hình vuông, hình thoi là những hình bình hành đặc biệt, nên vẫn có thể là hình biểu diễn.`,
        r`Hình thang có hai đáy không bằng nhau không phải hình bình hành. Đáp án: hình thang có hai đáy không bằng nhau.`,
      ],
    },
    {
      kind: "tf",
      q: r`Tam giác $ABC$ có hình chiếu song song trên mặt phẳng $(P)$ là tam giác $A'B'C'$. Điểm $M$ thuộc cạnh $BC$ với $BM = 2MC$, $G$ là trọng tâm tam giác $ABC$; $M'$, $G'$ là hình chiếu của $M$, $G$.`,
      statements: [
        {
          text: r`$M'$ thuộc đoạn $B'C'$ và $B'M' = 2M'C'$.`,
          answer: true,
          explain: r`$B$, $M$, $C$ thẳng hàng theo thứ tự đó nên $B'$, $M'$, $C'$ cũng vậy. $BM$ và $MC$ nằm trên cùng một đường thẳng, nên tỉ số $\dfrac{B'M'}{M'C'} = \dfrac{BM}{MC} = 2$. Mệnh đề đúng.`,
        },
        {
          text: r`$G'$ là trọng tâm tam giác $A'B'C'$.`,
          answer: true,
          explain: r`Trung điểm $I$ của $BC$ có hình chiếu là trung điểm $I'$ của $B'C'$. $G$ nằm trên $AI$ với $AG = 2GI$, nên $G'$ nằm trên $A'I'$ với $A'G' = 2G'I'$. Vậy $G'$ là trọng tâm tam giác $A'B'C'$. Mệnh đề đúng.`,
        },
        {
          text: r`Nếu tam giác $ABC$ vuông tại $A$ thì tam giác $A'B'C'$ vuông tại $A'$.`,
          answer: false,
          explain: r`Phép chiếu song song không giữ số đo góc. Một tam giác vuông có thể được biểu diễn bởi một tam giác bất kì, chẳng hạn một tam giác đều. Mệnh đề sai.`,
        },
        {
          text: r`Nếu $AB = AC$ thì $A'B' = A'C'$.`,
          answer: false,
          explain: r`$AB$ và $AC$ nằm trên hai đường thẳng cắt nhau, không song song. Phép chiếu chỉ giữ tỉ số của hai đoạn trên hai đường thẳng song song hoặc trùng nhau, nên $A'B'$ và $A'C'$ có thể khác nhau. Mệnh đề sai.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một tấm bìa hình tam giác $ABC$ được đặt dưới nắng, bóng của nó trên mặt sàn là tam giác $A'B'C'$. Trên cạnh $AB$ có điểm $M$ với $AM = 3$ cm, $MB = 5$ cm. Bóng của cạnh $AB$ dài $A'B' = 12$ cm. Tính độ dài $A'M'$ (cm), với $M'$ là bóng của $M$.`,
      answer: "4,5",
      steps: [
        r`Bóng nắng là hình chiếu song song, nên $A'$, $M'$, $B'$ thẳng hàng theo thứ tự đó.`,
        r`$AM$ và $AB$ cùng nằm trên một đường thẳng, nên $\dfrac{A'M'}{A'B'} = \dfrac{AM}{AB} = \dfrac{3}{8}$.`,
        r`$A'M' = \dfrac{3}{8} \cdot 12 = 4{,}5$.`,
        r`Vậy $A'M' = 4{,}5$ cm.`,
      ],
    },
    {
      kind: "short",
      q: r`Hình bình hành $A'B'C'D'$ là hình biểu diễn của hình vuông $ABCD$. Điểm $M$ thuộc cạnh $CD$ sao cho $DM = 3MC$. Đường thẳng $AM$ cắt $BD$ tại $N$. Gọi $M'$, $N'$ là hình chiếu của $M$, $N$. Tính tỉ số $\dfrac{N'D'}{N'B'}$.`,
      answer: "0,75",
      steps: [
        r`Trong hình vuông: $DM = \dfrac{3}{4}DC = \dfrac{3}{4}AB$.`,
        r`$DM \parallel AB$ nên hai tam giác $NDM$ và $NBA$ đồng dạng: $\dfrac{ND}{NB} = \dfrac{DM}{BA} = \dfrac{3}{4}$.`,
        r`$N$, $D$, $B$ thẳng hàng, nên phép chiếu giữ tỉ số $\dfrac{N'D'}{N'B'} = \dfrac{ND}{NB}$.`,
        r`Vậy $\dfrac{N'D'}{N'B'} = \dfrac{3}{4} = 0{,}75$.`,
      ],
    },
  ],
};

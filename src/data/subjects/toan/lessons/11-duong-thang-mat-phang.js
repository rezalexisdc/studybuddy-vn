// Toán 11, chương 4: Đường thẳng và mặt phẳng trong không gian.
import { solid } from "../figures.js";

const r = String.raw;

// Điểm trên hình vẽ: phép chiếu song song giữ nguyên trung điểm, tỉ số trên một đường thẳng và giao điểm
// của hai đường thẳng đồng phẳng, nên các điểm phụ được tính thẳng từ các đỉnh trên hình.
const n1 = (v) => Math.round(v * 10) / 10;
const div = (p, q, t) => [n1(p[0] + (q[0] - p[0]) * t), n1(p[1] + (q[1] - p[1]) * t)]; // điểm X với PX = t.PQ
const mid = (p, q) => div(p, q, 0.5);
const meet = (a, b, c, d) => {
  const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
  const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
  return div(a, b, t);
};

// Hình chóp S.ABCD, đáy là hình bình hành, A ở phía sau (các cạnh qua A bị khuất).
const S = [140, 18];
const A = [95, 135];
const B = [35, 195];
const C = [215, 195];
const D = [275, 135];
const O = mid(A, C);
const PYR_LABELS = { S: "t", A: "tl", B: "bl", C: "br", D: "r" };

const figChop = solid({
  size: [310, 220],
  pts: { S, A, B, C, D },
  edges: "SB SC SD BC CD",
  hidden: "SA AB AD",
  labels: PYR_LABELS,
});

// Tứ diện ABCD.
const figTuDien = solid({
  size: [290, 235],
  pts: { A: [130, 20], B: [40, 165], C: [120, 215], D: [250, 165] },
  edges: "AB AC AD BC CD",
  hidden: "BD",
  labels: { A: "t", B: "l", C: "b", D: "r" },
});

// Ví dụ giao tuyến: đáy là tứ giác có AB cắt CD tại E.
const figGiaoTuyen = (() => {
  const s = [150, 16];
  const a = [70, 120];
  const b = [110, 170];
  const c = [200, 170];
  const d = [250, 120];
  const e = meet(a, b, d, c);
  const o = meet(a, c, b, d);
  return solid({
    size: [320, 245],
    pts: { S: s, A: a, B: b, C: c, D: d, E: e, O: o },
    edges: "SA SB SC SD AB BC CD BE CE SE",
    hidden: "AD AC BD SO",
    labels: { S: "t", A: "l", B: "l", C: "r", D: "r", E: "b", O: "b" },
    dots: "O E",
  });
})();

// Ví dụ giao điểm: M là trung điểm SC, I = AM ∩ SO.
const figGiaoDiem = (() => {
  const M = mid(S, C);
  const I = meet(A, M, S, O);
  return solid({
    size: [310, 220],
    pts: { S, A, B, C, D, O, M, I },
    edges: "SB SC SD BC CD",
    hidden: "SA AB AD AC BD SO AM",
    labels: { ...PYR_LABELS, O: "b", M: "r", I: "tl" },
    dots: "O M I",
  });
})();

// Luyện tập: đáy là tứ giác có AD cắt BC tại F.
const figSF = (() => {
  const s = [120, 20];
  const a = [95, 135];
  const b = [45, 195];
  const c = [185, 195];
  const d = [200, 165];
  const f = meet(a, d, b, c);
  const o = meet(a, c, b, d);
  return solid({
    size: [330, 225],
    pts: { S: s, A: a, B: b, C: c, D: d, F: f, O: o },
    edges: "SB SC SD BC CD CF DF",
    hidden: "SA AB AD AC BD",
    labels: { S: "t", A: "tl", B: "bl", C: "b", D: "tr", F: "b", O: "b" },
    dots: "O F",
  });
})();

// Luyện tập: M là trung điểm SA.
const figCM = (() => {
  const M = mid(S, A);
  return solid({
    size: [310, 220],
    pts: { S, A, B, C, D, O, M },
    edges: "SB SC SD BC CD",
    hidden: "SA AB AD AC BD SO CM",
    labels: { ...PYR_LABELS, O: "b", M: "l" },
    dots: "O M",
  });
})();

// Luyện tập: M trên SC với SM = 2MC, I = AM ∩ SO.
const figSM2MC = (() => {
  const M = div(S, C, 2 / 3);
  const I = meet(A, M, S, O);
  return solid({
    size: [310, 220],
    pts: { S, A, B, C, D, O, M, I },
    edges: "SB SC SD BC CD",
    hidden: "SA AB AD AC BD SO AM",
    labels: { ...PYR_LABELS, O: "b", M: "r", I: "tl" },
    dots: "O M I",
  });
})();

// Luyện tập: tứ diện, M là trung điểm AB, AN = 2ND, E = MN ∩ BD.
const figMNE = (() => {
  const a = [120, 20];
  const b = [40, 150];
  const c = [110, 215];
  const d = [175, 160];
  const M = mid(a, b);
  const N = div(a, d, 2 / 3);
  const E = meet(M, N, b, d);
  return solid({
    size: [335, 235],
    pts: { A: a, B: b, C: c, D: d, M, N, E },
    edges: "AB AC AD BC CD NE DE",
    hidden: "BD MN",
    labels: { A: "t", B: "l", C: "b", D: "br", M: "l", N: "tr", E: "r" },
    dots: "M N E",
  });
})();

export default {
  title: "Đường thẳng và mặt phẳng trong không gian",
  goals: [
    r`Nắm được các tính chất thừa nhận và ba cách xác định một mặt phẳng.`,
    r`Nhận biết được hình chóp, hình tứ diện và các yếu tố của chúng.`,
    r`Tìm được giao tuyến của hai mặt phẳng, giao điểm của đường thẳng và mặt phẳng.`,
  ],
  blocks: [
    { type: "heading", text: "Điểm, đường thẳng, mặt phẳng" },
    {
      type: "text",
      text: r`Mặt bàn, mặt bảng, mặt hồ lặng gió cho ta hình ảnh một phần của mặt phẳng. Mặt phẳng không có bề dày và trải rộng mãi về mọi phía. Ta kí hiệu mặt phẳng là $(P)$, $(Q)$, hoặc gọi theo ba điểm không thẳng hàng của nó, ví dụ $(ABC)$.`,
    },
    {
      type: "list",
      items: [
        r`Điểm $A$ thuộc mặt phẳng $(P)$: viết $A \in (P)$. Điểm $A$ không thuộc $(P)$: viết $A \notin (P)$.`,
        r`Đường thẳng $d$ nằm trong mặt phẳng $(P)$ (mọi điểm của $d$ đều thuộc $(P)$): viết $d \subset (P)$.`,
        r`Khi vẽ hình không gian, đường nhìn thấy vẽ nét liền, đường bị che khuất vẽ nét đứt.`,
      ],
    },
    { type: "heading", text: "Các tính chất thừa nhận" },
    {
      type: "list",
      items: [
        r`Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.`,
        r`Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng.`,
        r`Tồn tại bốn điểm không cùng thuộc một mặt phẳng.`,
        r`Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì cả đường thẳng nằm trong mặt phẳng đó.`,
        r`Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng có một đường thẳng chung duy nhất chứa mọi điểm chung. Đường thẳng đó gọi là giao tuyến của hai mặt phẳng.`,
        r`Trong mỗi mặt phẳng, các kết quả của hình học phẳng đều đúng.`,
      ],
    },
    {
      type: "key",
      title: "Ba cách xác định một mặt phẳng",
      text: r`Một mặt phẳng được xác định duy nhất khi biết một trong ba điều sau: nó đi qua ba điểm không thẳng hàng; nó đi qua một đường thẳng và một điểm không thuộc đường thẳng đó; nó chứa hai đường thẳng cắt nhau.`,
    },
    { type: "heading", text: "Hình chóp và hình tứ diện" },
    {
      type: "text",
      text: r`Cho đa giác $ABCD$ và điểm $S$ nằm ngoài mặt phẳng chứa đa giác. Nối $S$ với các đỉnh, ta được hình chóp $S.ABCD$. Điểm $S$ là đỉnh, $ABCD$ là mặt đáy. Các tam giác $SAB$, $SBC$, $SCD$, $SDA$ là mặt bên. $SA$, $SB$, $SC$, $SD$ là cạnh bên; $AB$, $BC$, $CD$, $DA$ là cạnh đáy.`,
    },
    { type: "figure", svg: figChop, caption: r`Hình chóp tứ giác $S.ABCD$ có 5 mặt, 8 cạnh.` },
    {
      type: "text",
      text: r`Bốn điểm $A$, $B$, $C$, $D$ không cùng thuộc một mặt phẳng tạo thành hình tứ diện $ABCD$. Tứ diện có 4 đỉnh, 6 cạnh và 4 mặt đều là tam giác. Tứ diện cũng là hình chóp tam giác, và mặt nào cũng có thể coi là đáy. Tứ diện có 6 cạnh bằng nhau gọi là tứ diện đều.`,
    },
    { type: "figure", svg: figTuDien, caption: r`Tứ diện $ABCD$. Cạnh $BD$ bị khuất.` },
    { type: "heading", text: "Tìm giao tuyến của hai mặt phẳng" },
    {
      type: "key",
      title: "Giao tuyến đi qua hai điểm chung",
      text: r`Muốn tìm giao tuyến của hai mặt phẳng, ta tìm hai điểm chung phân biệt của chúng. Đường thẳng đi qua hai điểm đó là giao tuyến. Điểm chung thứ hai thường là giao điểm của hai đường thẳng cùng nằm trong một mặt phẳng, mỗi đường thuộc một trong hai mặt phẳng đang xét.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là tứ giác với $AB$ cắt $CD$ tại $E$, $AC$ cắt $BD$ tại $O$. Tìm giao tuyến của: a) $(SAC)$ và $(SBD)$; b) $(SAB)$ và $(SCD)$.`,
      figure: figGiaoTuyen,
      steps: [
        r`a) $S$ thuộc cả $(SAC)$ và $(SBD)$: đây là điểm chung thứ nhất.`,
        r`$O \in AC$ nên $O \in (SAC)$. $O \in BD$ nên $O \in (SBD)$. Vậy $O$ là điểm chung thứ hai.`,
        r`Suy ra $(SAC) \cap (SBD) = SO$.`,
        r`b) $S$ là một điểm chung của $(SAB)$ và $(SCD)$. $E \in AB$ nên $E \in (SAB)$; $E \in CD$ nên $E \in (SCD)$.`,
        r`Vậy $(SAB) \cap (SCD) = SE$.`,
      ],
    },
    { type: "heading", text: "Tìm giao điểm của đường thẳng và mặt phẳng" },
    {
      type: "list",
      items: [
        r`Nếu thấy ngay trong $(P)$ một đường thẳng cắt $d$ thì giao điểm của hai đường thẳng đó là điểm cần tìm.`,
        r`Nếu chưa thấy: chọn một mặt phẳng phụ $(Q)$ chứa $d$.`,
        r`Tìm giao tuyến $\Delta$ của $(Q)$ và $(P)$.`,
        r`Trong $(Q)$, gọi $I$ là giao điểm của $d$ và $\Delta$. Khi đó $I$ là giao điểm của $d$ và $(P)$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$, $M$ là trung điểm của $SC$. Tìm giao điểm $I$ của đường thẳng $AM$ và mặt phẳng $(SBD)$, rồi tính tỉ số $\dfrac{AI}{AM}$.`,
      figure: figGiaoDiem,
      steps: [
        r`Chọn mặt phẳng phụ $(SAC)$ chứa $AM$.`,
        r`$S$ và $O$ là hai điểm chung của $(SAC)$ và $(SBD)$ nên $(SAC) \cap (SBD) = SO$.`,
        r`Trong $(SAC)$, gọi $I$ là giao điểm của $AM$ và $SO$. Vì $I \in SO \subset (SBD)$ nên $I$ là giao điểm của $AM$ và $(SBD)$.`,
        r`Trong tam giác $SAC$: $O$ là trung điểm $AC$, $M$ là trung điểm $SC$, nên $SO$ và $AM$ là hai đường trung tuyến.`,
        r`Do đó $I$ là trọng tâm tam giác $SAC$, suy ra $\dfrac{AI}{AM} = \dfrac{2}{3}$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Hai đường thẳng trông như cắt nhau trên hình vẽ chưa chắc đã cắt nhau thật. Chỉ được lấy giao điểm của hai đường thẳng khi đã chỉ ra chúng cùng nằm trong một mặt phẳng. Ngoài ra, muốn chứng minh ba điểm thẳng hàng, ta chỉ ra chúng cùng thuộc hai mặt phẳng phân biệt: khi đó cả ba nằm trên giao tuyến.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong các yếu tố sau, yếu tố nào không xác định được duy nhất một mặt phẳng?`,
      options: [
        r`Ba điểm không thẳng hàng`,
        r`Hai đường thẳng cắt nhau`,
        r`Một đường thẳng và một điểm không thuộc đường thẳng đó`,
        r`Ba điểm phân biệt thẳng hàng`,
      ],
      answer: 3,
      explain: r`Ba điểm thẳng hàng cùng nằm trên một đường thẳng, và có vô số mặt phẳng chứa đường thẳng đó. Ba yếu tố còn lại chính là ba cách xác định một mặt phẳng.`,
    },
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABCD$ có đáy là tứ giác với $AD$ cắt $BC$ tại $F$, $AC$ cắt $BD$ tại $O$ (hình bên). Giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ là đường thẳng`,
      figure: figSF,
      options: [r`$SO$`, r`$SF$`, r`$SC$`, r`$DF$`],
      answer: 1,
      steps: [
        r`$S$ thuộc cả $(SAD)$ và $(SBC)$: điểm chung thứ nhất.`,
        r`$F \in AD$ nên $F \in (SAD)$. $F \in BC$ nên $F \in (SBC)$: điểm chung thứ hai.`,
        r`Vậy $(SAD) \cap (SBC) = SF$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Gọi $M$ là trung điểm của $SA$ (hình bên).`,
      figure: figCM,
      statements: [
        { text: r`Hình chóp $S.ABCD$ có 5 mặt và 8 cạnh.`, answer: true, explain: r`Có 4 mặt bên và 1 mặt đáy; 4 cạnh bên và 4 cạnh đáy.` },
        {
          text: r`Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là đường thẳng $SA$.`,
          answer: false,
          explain: r`Hai điểm chung là $S$ và $O$ ($O$ thuộc cả $AC$ và $BD$), nên giao tuyến là $SO$. Điểm $A$ không thuộc $(SBD)$.`,
        },
        {
          text: r`Đường thẳng $CM$ cắt đường thẳng $SB$.`,
          answer: false,
          steps: [
            r`$CM$ nằm trong mặt phẳng $(SAC)$.`,
            r`$B \notin (SAC)$ nên đường thẳng $SB$ chỉ có một điểm chung với $(SAC)$ là $S$.`,
            r`Nếu $CM$ cắt $SB$ thì giao điểm phải là $S$. Nhưng $S$ không thuộc $CM$.`,
            r`Vậy $CM$ và $SB$ không cắt nhau.`,
          ],
        },
        {
          text: r`Gọi $I$ là giao điểm của đường thẳng $CM$ và mặt phẳng $(SBD)$. Khi đó $IC = 2IM$.`,
          answer: true,
          steps: [
            r`$CM \subset (SAC)$ và $(SAC) \cap (SBD) = SO$.`,
            r`Trong $(SAC)$, $CM$ cắt $SO$ tại $I$. Đó là giao điểm của $CM$ và $(SBD)$.`,
            r`Trong tam giác $SAC$, $CM$ và $SO$ là hai đường trung tuyến nên $I$ là trọng tâm.`,
            r`Suy ra $IC = \dfrac{2}{3}CM$ và $IM = \dfrac{1}{3}CM$, tức là $IC = 2IM$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Điểm $M$ thuộc cạnh $SC$ sao cho $SM = 2MC$. Gọi $I$ là giao điểm của đường thẳng $AM$ và mặt phẳng $(SBD)$ (hình bên). Tính tỉ số $\dfrac{SI}{IO}$.`,
      figure: figSM2MC,
      answer: "4",
      steps: [
        r`$AM \subset (SAC)$ và $(SAC) \cap (SBD) = SO$, nên $I$ là giao điểm của $AM$ và $SO$.`,
        r`Trong $(SAC)$, kẻ $OK \parallel AM$ với $K$ thuộc $SC$.`,
        r`Tam giác $CAM$ có $O$ là trung điểm $AC$ và $OK \parallel AM$ nên $K$ là trung điểm $MC$: $MK = \dfrac{1}{2}MC$.`,
        r`Mà $SM = 2MC$ nên $SM = 4MK$.`,
        r`Tam giác $SOK$ có $IM \parallel OK$ nên theo định lí Thalès: $\dfrac{SI}{IO} = \dfrac{SM}{MK}$.`,
        r`Vậy $\dfrac{SI}{IO} = 4$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho tứ diện $ABCD$. Gọi $M$ là trung điểm của $AB$, $N$ là điểm thuộc cạnh $AD$ sao cho $AN = 2ND$. Gọi $E$ là giao điểm của đường thẳng $MN$ và mặt phẳng $(BCD)$ (hình bên). Tính tỉ số $\dfrac{BE}{BD}$.`,
      figure: figMNE,
      answer: "2",
      steps: [
        r`$MN$ và $BD$ cùng nằm trong $(ABD)$ và không song song (vì $\dfrac{AM}{AB} \ne \dfrac{AN}{AD}$), nên chúng cắt nhau tại một điểm $E$.`,
        r`$E \in BD \subset (BCD)$ nên $E$ chính là giao điểm của $MN$ và $(BCD)$.`,
        r`Trong $(ABD)$, kẻ $DK \parallel AB$ với $K$ thuộc $MN$. Theo Thalès: $\dfrac{DK}{AM} = \dfrac{ND}{NA} = \dfrac{1}{2}$.`,
        r`Vì $AM = MB$ nên $DK = \dfrac{1}{2}MB$.`,
        r`Tam giác $EBM$ có $DK \parallel BM$ nên $\dfrac{ED}{EB} = \dfrac{DK}{BM} = \dfrac{1}{2}$: $D$ là trung điểm $BE$.`,
        r`Vậy $\dfrac{BE}{BD} = 2$.`,
      ],
    },
  ],
};

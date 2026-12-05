// Toán 11, chương 4: Hai đường thẳng song song.
import { solid } from "../figures.js";

const r = String.raw;

// Điểm trên hình vẽ: phép chiếu song song giữ nguyên trung điểm, tỉ số trên một đường thẳng, nên các điểm
// phụ được tính thẳng từ các đỉnh trên hình.
const n1 = (v) => Math.round(v * 10) / 10;
const div = (p, q, t) => [n1(p[0] + (q[0] - p[0]) * t), n1(p[1] + (q[1] - p[1]) * t)]; // điểm X với PX = t.PQ
const mid = (p, q) => div(p, q, 0.5);
const centroid = (p, q, s) => [n1((p[0] + q[0] + s[0]) / 3), n1((p[1] + q[1] + s[1]) / 3)];

// Tứ diện ABCD: các mặt ABC, ACD nhìn thấy; cạnh BD khuất.
const TA = [130, 20];
const TB = [40, 165];
const TC = [120, 215];
const TD = [250, 165];
const TET_LABELS = { A: "t", B: "l", C: "b", D: "r" };

// Hình chóp S.ABCD đáy là hình bình hành, AB ở phía trước, D ở phía sau (các cạnh qua D bị khuất).
const S = [140, 25];
const A = [40, 195];
const B = [200, 195];
const C = [270, 140];
const D = [110, 140];
const PYR_LABELS = { S: "t", A: "bl", B: "br", C: "r", D: "tl" };

const figLapPhuong = solid({
  size: [270, 215],
  pts: { A: [40, 190], B: [170, 190], C: [230, 150], D: [100, 150], "A'": [40, 60], "B'": [170, 60], "C'": [230, 20], "D'": [100, 20] },
  edges: "A-B B-C A'-B' B'-C' C'-D' D'-A' A-A' B-B' C-C'",
  hidden: "A-D D-C D-D'",
  labels: { A: "bl", B: "b", C: "r", D: "tl", "A'": "l", "B'": "br", "C'": "r", "D'": "t" },
});

// Ví dụ: giao tuyến d của (SAB) và (SCD) đi qua S, song song với AB.
const figQuaS = solid({
  size: [305, 220],
  pts: { S, A, B, C, D, d1: [S[0] - 75, S[1]], d2: [S[0] + 95, S[1]] },
  edges: "SA SB SC AB BC d1-d2",
  hidden: "SD DA DC",
  labels: PYR_LABELS,
  marks: [{ at: [S[0] + 100, S[1] - 7], text: "d" }],
});

// Ví dụ: G, K là trọng tâm các tam giác ABC, ABD; I là trung điểm AB.
const figTrongTam = (() => {
  const I = mid(TA, TB);
  const G = centroid(TA, TB, TC);
  const K = centroid(TA, TB, TD);
  return solid({
    size: [290, 235],
    pts: { A: TA, B: TB, C: TC, D: TD, I, G, K },
    edges: "AB AC AD BC CD IC",
    hidden: "BD ID GK",
    labels: { ...TET_LABELS, I: "l", G: "bl", K: "t" },
    dots: "I G K",
  });
})();

const figTuDien = solid({
  size: [290, 235],
  pts: { A: TA, B: TB, C: TC, D: TD },
  edges: "AB AC AD BC CD",
  hidden: "BD",
  labels: TET_LABELS,
});

// Luyện tập: đáy là hình thang, AB // CD, AB = 2CD.
const figHinhThang = solid({
  size: [255, 220],
  pts: { S: [130, 25], A: [35, 195], B: [215, 195], C: [200, 140], D: [110, 140] },
  edges: "SA SB SC AB BC",
  hidden: "SD DA DC",
  labels: { S: "t", A: "bl", B: "br", C: "r", D: "tl" },
});

// Luyện tập: M, N là trung điểm SA, SB.
const figMN = (() => {
  const M = mid(S, A);
  const N = mid(S, B);
  return solid({
    size: [305, 220],
    pts: { S, A, B, C, D, M, N },
    edges: "SA SB SC AB BC MN NC",
    hidden: "SD DA DC MD",
    labels: { ...PYR_LABELS, M: "l", N: "r" },
    dots: "M N",
  });
})();

// Luyện tập: đỉnh A của đáy ở phía trước để thấy hai mặt (SAB), (SAD). G, K là trọng tâm của chúng.
const figGK = (() => {
  const s = [140, 18];
  const a = [215, 195];
  const b = [35, 195];
  const c = [95, 135];
  const d = [275, 135];
  const E = mid(a, b);
  const F = mid(a, d);
  const G = centroid(s, a, b);
  const K = centroid(s, a, d);
  return solid({
    size: [310, 220],
    pts: { S: s, A: a, B: b, C: c, D: d, E, F, G, K },
    edges: "SA SB SD AB AD SE SF",
    hidden: "SC CB CD BD EF GK",
    labels: { S: "t", A: "b", B: "bl", C: "tl", D: "r", E: "b", F: "br", G: "l", K: "r" },
    dots: "E F G K",
  });
})();

// Luyện tập: M, N là trung điểm AB, AC; CP = 2PD; PQ // BC.
const figMNPQ = (() => {
  const M = mid(TA, TB);
  const N = mid(TA, TC);
  const P = div(TC, TD, 2 / 3);
  const Q = div(TB, TD, 2 / 3);
  return solid({
    size: [290, 235],
    pts: { A: TA, B: TB, C: TC, D: TD, M, N, P, Q },
    edges: "AB AC AD BC CD MN NP",
    hidden: "BD PQ MQ",
    labels: { ...TET_LABELS, M: "l", N: "r", P: "br", Q: "t" },
    dots: "M N P Q",
  });
})();

export default {
  title: "Hai đường thẳng song song",
  goals: [
    r`Phân biệt được hai đường thẳng cắt nhau, song song và chéo nhau trong không gian.`,
    r`Chứng minh được hai đường thẳng song song bằng đường trung bình, định lí Thalès hoặc đường thẳng thứ ba.`,
    r`Dùng định lí về giao tuyến của ba mặt phẳng để tìm giao tuyến song song với một đường thẳng cho trước.`,
  ],
  blocks: [
    { type: "heading", text: "Vị trí tương đối của hai đường thẳng" },
    {
      type: "text",
      text: r`Trong mặt phẳng, hai đường thẳng không có điểm chung thì song song. Trong không gian có thêm một khả năng mới: hai đường thẳng không cùng nằm trong bất kì mặt phẳng nào. Ta gọi đó là hai đường thẳng chéo nhau.`,
    },
    {
      type: "table",
      table: {
        head: ["Vị trí", "Cùng nằm trong một mặt phẳng?", "Số điểm chung"],
        rows: [
          ["Cắt nhau", "Có", "1"],
          ["Song song", "Có", "0"],
          ["Trùng nhau", "Có", "Vô số"],
          ["Chéo nhau", "Không", "0"],
        ],
      },
    },
    {
      type: "figure",
      svg: figLapPhuong,
      caption: r`Trong hình lập phương: $AB$ cắt $BC$; $AB \parallel CD$; $AB$ và $CC'$ chéo nhau.`,
    },
    {
      type: "key",
      title: "Hai đường thẳng song song",
      text: r`Hai đường thẳng song song là hai đường thẳng cùng nằm trong một mặt phẳng và không có điểm chung. Kí hiệu $a \parallel b$. Hai đường thẳng song song xác định một mặt phẳng: đây là cách thứ tư để xác định mặt phẳng.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Không có điểm chung chưa đủ để kết luận song song: hai đường thẳng đó có thể chéo nhau. Ví dụ, trong tứ diện $ABCD$, hai cạnh $AB$ và $CD$ không có điểm chung nhưng chéo nhau. Thật vậy, nếu chúng cùng nằm trong một mặt phẳng thì bốn điểm $A$, $B$, $C$, $D$ đồng phẳng, vô lí.`,
    },
    { type: "heading", text: "Tính chất" },
    {
      type: "list",
      items: [
        r`Qua một điểm nằm ngoài một đường thẳng, có đúng một đường thẳng song song với đường thẳng đó.`,
        r`Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.`,
        r`Trong một mặt phẳng, vẫn dùng được các cách quen thuộc: đường trung bình của tam giác, định lí Thalès đảo, cạnh đối của hình bình hành.`,
      ],
    },
    {
      type: "example",
      q: r`Cho tứ diện $ABCD$ có $CD = 12$. Gọi $G$, $K$ lần lượt là trọng tâm của các tam giác $ABC$ và $ABD$. Chứng minh $GK \parallel CD$ và tính độ dài $GK$.`,
      figure: figTrongTam,
      steps: [
        r`Gọi $I$ là trung điểm của $AB$. Khi đó $CI$ và $DI$ là trung tuyến của các tam giác $ABC$ và $ABD$.`,
        r`$G$ là trọng tâm tam giác $ABC$ nên $G \in CI$ và $\dfrac{IG}{IC} = \dfrac{1}{3}$.`,
        r`$K$ là trọng tâm tam giác $ABD$ nên $K \in DI$ và $\dfrac{IK}{ID} = \dfrac{1}{3}$.`,
        r`Trong tam giác $ICD$ có $\dfrac{IG}{IC} = \dfrac{IK}{ID}$ nên $GK \parallel CD$ (định lí Thalès đảo).`,
        r`Khi đó $\dfrac{GK}{CD} = \dfrac{IG}{IC} = \dfrac{1}{3}$, suy ra $GK = \dfrac{12}{3} = 4$.`,
      ],
    },
    { type: "heading", text: "Giao tuyến của ba mặt phẳng" },
    {
      type: "key",
      title: "Định lí về giao tuyến của ba mặt phẳng",
      text: r`Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó hoặc đồng quy, hoặc đôi một song song.`,
    },
    {
      type: "key",
      title: "Hệ quả dùng để tìm giao tuyến",
      text: r`Nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng (nếu có) song song với hai đường thẳng đó, hoặc trùng với một trong hai đường thẳng đó.`,
    },
    {
      type: "list",
      items: [
        r`Tìm một điểm chung $M$ của hai mặt phẳng $(P)$ và $(Q)$.`,
        r`Chỉ ra $a \subset (P)$, $b \subset (Q)$ và $a \parallel b$.`,
        r`Kết luận: giao tuyến là đường thẳng đi qua $M$ và song song với $a$, $b$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Tìm giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$.`,
      figure: figQuaS,
      steps: [
        r`$S$ là một điểm chung của $(SAB)$ và $(SCD)$.`,
        r`Ta có $AB \subset (SAB)$, $CD \subset (SCD)$ và $AB \parallel CD$ (hai cạnh đối của hình bình hành).`,
        r`Theo hệ quả, giao tuyến của hai mặt phẳng song song với $AB$ và $CD$.`,
        r`Vậy giao tuyến là đường thẳng $d$ đi qua $S$ và song song với $AB$.`,
      ],
    },
    {
      type: "text",
      text: r`Ở đây $AB$ và $CD$ không cắt nhau nên không tìm được điểm chung thứ hai theo cách của bài trước. Khi hai mặt phẳng chứa hai đường thẳng song song, hãy nghĩ ngay đến hệ quả trên.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho tứ diện $ABCD$ (hình bên). Cặp đường thẳng nào sau đây chéo nhau?`,
      figure: figTuDien,
      options: [r`$AB$ và $AC$`, r`$BC$ và $BD$`, r`$AD$ và $BC$`, r`$AC$ và $CD$`],
      answer: 2,
      explain: r`Nếu $AD$ và $BC$ cùng nằm trong một mặt phẳng thì bốn điểm $A$, $B$, $C$, $D$ đồng phẳng, vô lí. Vậy $AD$ và $BC$ chéo nhau. Ba cặp còn lại đều cắt nhau tại một đỉnh chung.`,
    },
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình thang với $AB \parallel CD$ (hình bên). Gọi $O$ là giao điểm của $AC$ và $BD$. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là`,
      figure: figHinhThang,
      options: [
        r`đường thẳng đi qua $S$ và song song với $AB$`,
        r`đường thẳng $SO$`,
        r`đường thẳng đi qua $S$ và song song với $AD$`,
        r`đường thẳng đi qua $S$ và song song với $BC$`,
      ],
      answer: 0,
      steps: [
        r`$S$ là một điểm chung của $(SAB)$ và $(SCD)$.`,
        r`$AB \subset (SAB)$, $CD \subset (SCD)$ và $AB \parallel CD$.`,
        r`Vậy giao tuyến là đường thẳng đi qua $S$ và song song với $AB$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Gọi $M$, $N$ lần lượt là trung điểm của $SA$, $SB$ (hình bên).`,
      figure: figMN,
      statements: [
        { text: r`$MN \parallel AB$.`, answer: true, explain: r`$MN$ là đường trung bình của tam giác $SAB$.` },
        {
          text: r`$MN \parallel BC$.`,
          answer: false,
          steps: [
            r`Ta có $MN \parallel AB$.`,
            r`Nếu $MN \parallel BC$ thì $AB \parallel BC$ hoặc $AB$ trùng $BC$, vô lí vì $AB$ và $BC$ cắt nhau tại $B$ và không trùng nhau.`,
            r`Vậy $MN$ không song song với $BC$. (Hai đường thẳng này chéo nhau.)`,
          ],
        },
        {
          text: r`Tứ giác $MNCD$ là hình thang.`,
          answer: true,
          steps: [
            r`$MN \parallel AB$ (đường trung bình) và $AB \parallel CD$ (hình bình hành).`,
            r`Suy ra $MN \parallel CD$.`,
            r`Vậy tứ giác $MNCD$ có hai cạnh đối song song nên là hình thang.`,
          ],
        },
        {
          text: r`Giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ song song với $MN$.`,
          answer: false,
          steps: [
            r`$S$ là điểm chung; $AD \subset (SAD)$, $BC \subset (SBC)$ và $AD \parallel BC$.`,
            r`Nên giao tuyến là đường thẳng $\Delta$ đi qua $S$ và song song với $AD$.`,
            r`Nếu $\Delta \parallel MN$ thì $AD \parallel AB$ hoặc $AD$ trùng $AB$ (vì $MN \parallel AB$), vô lí.`,
            r`Vậy giao tuyến không song song với $MN$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành, $BD = 15$. Gọi $G$, $K$ lần lượt là trọng tâm của các tam giác $SAB$ và $SAD$ (hình bên). Tính độ dài đoạn thẳng $GK$.`,
      figure: figGK,
      answer: "5",
      steps: [
        r`Gọi $E$, $F$ lần lượt là trung điểm của $AB$, $AD$. Khi đó $G \in SE$, $K \in SF$ và $\dfrac{SG}{SE} = \dfrac{SK}{SF} = \dfrac{2}{3}$.`,
        r`Trong tam giác $SEF$, theo định lí Thalès đảo: $GK \parallel EF$ và $GK = \dfrac{2}{3}EF$.`,
        r`$EF$ là đường trung bình của tam giác $ABD$ nên $EF = \dfrac{BD}{2} = 7{,}5$.`,
        r`Vậy $GK = \dfrac{2}{3} \cdot 7{,}5 = 5$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho tứ diện $ABCD$ có $BC = 18$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$, $AC$; $P$ là điểm thuộc cạnh $CD$ sao cho $CP = 2PD$. Mặt phẳng $(MNP)$ cắt cạnh $BD$ tại $Q$ (hình bên). Tính độ dài đoạn thẳng $PQ$.`,
      figure: figMNPQ,
      answer: "6",
      steps: [
        r`$MN$ là đường trung bình của tam giác $ABC$ nên $MN \parallel BC$.`,
        r`Hai mặt phẳng $(MNP)$ và $(BCD)$ có điểm chung $P$, lần lượt chứa $MN$ và $BC$ song song với nhau.`,
        r`Nên giao tuyến $PQ$ của chúng song song với $BC$.`,
        r`Trong tam giác $DBC$ có $PQ \parallel BC$: $\dfrac{PQ}{BC} = \dfrac{DP}{DC} = \dfrac{1}{3}$ (vì $CP = 2PD$).`,
        r`Vậy $PQ = \dfrac{18}{3} = 6$.`,
      ],
    },
  ],
};

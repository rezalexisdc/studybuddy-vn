// Toán 11, chương 4: Hai mặt phẳng song song.
import { solid } from "../figures.js";

const r = String.raw;

// Các hình được tính từ toạ độ không gian rồi chiếu song song ra mặt giấy, nên quan hệ song song và
// tỉ số trên hình luôn đúng với bài toán.
const n1 = (v) => Math.round(v * 10) / 10;
const view = (ox, oy, s, kx = 0.42, ky = 0.3) => (x, y, z = 0) => [n1(ox + s * (x + kx * y)), n1(oy - s * (z + ky * y))];
const to2d = (v, pts3) => Object.fromEntries(Object.entries(pts3).map(([k, p]) => [k, v(...p)]));
const lerp = (a, b, t) => a.map((c, i) => c + (b[i] - c) * t);

// Hình chóp S.ABCD, đáy là hình bình hành.
const CHOP = { S: [2, 1.5, 4.3], A: [0, 0, 0], B: [4, 0, 0], C: [4, 3, 0], D: [0, 3, 0] };
const chop = ({ extra = {}, edges = "", hidden = "", labels = {}, dots = "" }) =>
  solid({
    size: [300, 262],
    pts: to2d(view(22, 240, 48), { ...CHOP, ...extra }),
    edges: `S-A S-B S-C A-B B-C ${edges}`,
    hidden: `S-D A-D D-C ${hidden}`,
    labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", ...labels },
    dots,
  });

// Hình hộp ABCD.A'B'C'D'.
const U = [0.4, 0, 3.2]; // vectơ AA'
const up = (p) => p.map((c, i) => c + U[i]);
const BASE = { A: [0, 0, 0], B: [4, 0, 0], C: [4, 3, 0], D: [0, 3, 0] };
const HOP = { ...BASE, "A'": up(BASE.A), "B'": up(BASE.B), "C'": up(BASE.C), "D'": up(BASE.D) };
const hop = ({ extra = {}, edges = "", hidden = "", labels = {}, dots = "" }) =>
  solid({
    size: [310, 238],
    pts: to2d(view(24, 214, 46), { ...HOP, ...extra }),
    edges: `A-B B-C A'-B' B'-C' C'-D' D'-A' A-A' B-B' C-C' ${edges}`,
    hidden: `A-D D-C D-D' ${hidden}`,
    labels: { A: "bl", B: "b", C: "r", D: "tl", "A'": "l", "B'": "br", "C'": "r", "D'": "t", ...labels },
    dots,
  });

// Ba mặt phẳng song song (P), (Q), (R) ở các độ cao zs, cắt hai đường thẳng d và d'.
// Phần đường thẳng bị mặt phẳng che được vẽ nét đứt.
function thales(zs) {
  const s = 44;
  const W = 4;
  const H = 2.6;
  const y0 = 1.3;
  const ky = 0.3;
  const top = zs[0] + 0.55;
  const bottom = zs[2] - 0.75;
  const v = view(16, 14 + s * (top + ky * H), s, 0.42, ky);
  const pts = {};
  const edges = [];
  const hidden = [];
  zs.forEach((z, k) => {
    const c = [[0, 0], [W, 0], [W, H], [0, H]];
    c.forEach(([x, y], i) => {
      pts[`m${k}${i}`] = v(x, y, z);
      edges.push(`m${k}${i}-m${k}${(i + 1) % 4}`);
    });
  });
  const labels = {};
  const lines = [
    { x: [1.05, 1.45], names: ["A", "B", "C"], where: "l" },
    { x: [2.5, 3.3], names: ["A'", "B'", "C'"], where: "r" },
  ];
  lines.forEach(({ x, names, where }, j) => {
    // điểm của đường thẳng ở độ cao z
    const at = (z) => [x[0] + ((x[1] - x[0]) * (zs[0] - z)) / (zs[0] - zs[2]), y0, z];
    let prev = `t${j}`;
    pts[prev] = v(...at(top));
    zs.forEach((z, k) => {
      pts[names[k]] = v(...at(z));
      labels[names[k]] = where;
      edges.push(`${prev}-${names[k]}`);
      // ngay dưới mặt phẳng, đường thẳng bị che cho tới khi ra khỏi mép trước của mặt phẳng
      const out = `e${j}${k}`;
      pts[out] = v(...at(z - y0 * ky));
      hidden.push(`${names[k]}-${out}`);
      prev = out;
    });
    pts[`b${j}`] = v(...at(bottom));
    edges.push(`${prev}-b${j}`);
  });
  const mark = (k, t) => ({ at: [pts[`m${k}1`][0] + 4, pts[`m${k}1`][1] - 7], text: t });
  return solid({
    size: [300, n1(pts.b0[1] + 12)],
    pts,
    edges: edges.join(" "),
    hidden: hidden.join(" "),
    labels,
    dots: "A B C A' B' C'",
    marks: [
      mark(0, "(P)"),
      mark(1, "(Q)"),
      mark(2, "(R)"),
      { at: [pts.t0[0] - 10, pts.t0[1] + 6], text: "d" },
      { at: [pts.t1[0] + 12, pts.t1[1] + 6], text: "d′" },
    ],
  });
}

// Hình lăng trụ tam giác ABC.A'B'C'.
const LT = { A: [0, 0, 0], B: [3.6, 0, 0], C: [1.3, 2.8, 0] };
const upLT = (p) => [p[0] + 0.7, p[1], p[2] + 3.3];
const langTru = solid({
  size: [280, 232],
  pts: to2d(view(26, 208, 46), { ...LT, "A'": upLT(LT.A), "B'": upLT(LT.B), "C'": upLT(LT.C) }),
  edges: "A-B A-A' B-B' A'-B' B'-C' C'-A'",
  hidden: "A-C B-C C-C'",
  labels: { A: "bl", B: "br", C: "tl", "A'": "l", "B'": "r", "C'": "t" },
});

const S = CHOP.S;
const half = (p) => lerp(S, p, 1 / 2);
const twoThirds = (p) => lerp(S, p, 2 / 3);
const O = [2, 1.5, 0];
const O1 = up(O);

export default {
  title: "Hai mặt phẳng song song",
  goals: [
    r`Chứng minh được hai mặt phẳng song song bằng cách tìm hai đường thẳng cắt nhau.`,
    r`Dùng được tính chất của hai mặt phẳng song song và định lí Thalès trong không gian để tìm giao tuyến, tính tỉ số và độ dài.`,
    r`Nhận biết được hình lăng trụ, hình hộp và các tính chất cơ bản của chúng.`,
  ],
  blocks: [
    { type: "heading", text: "Hai mặt phẳng song song là gì?" },
    {
      type: "text",
      text: r`Sàn nhà và trần nhà không bao giờ gặp nhau. Hai mặt phẳng $(P)$ và $(Q)$ được gọi là song song nếu chúng không có điểm chung. Kí hiệu: $(P) \parallel (Q)$. Khi đó mọi đường thẳng nằm trong $(P)$ đều song song với $(Q)$.`,
    },
    {
      type: "key",
      title: "Điều kiện để hai mặt phẳng song song",
      text: r`Nếu mặt phẳng $(P)$ chứa hai đường thẳng cắt nhau $a$, $b$ và cả hai cùng song song với mặt phẳng $(Q)$ thì $(P) \parallel (Q)$.`,
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: chỉ tìm một đường thẳng, hoặc tìm hai đường thẳng song song với nhau. Như thế chưa đủ. Nếu $(P)$ cắt $(Q)$ theo giao tuyến $c$ thì mọi đường thẳng nằm trong $(P)$ và song song với $c$ đều song song với $(Q)$, dù hai mặt phẳng không song song. Vì vậy luôn kiểm tra: hai đường thẳng tìm được phải cắt nhau.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Gọi $M$, $N$, $P$ lần lượt là trung điểm của $SA$, $SB$, $SD$. Chứng minh $(MNP) \parallel (ABCD)$.`,
      figure: chop({
        extra: { M: half(CHOP.A), N: half(CHOP.B), P: half(CHOP.D) },
        edges: "M-N",
        hidden: "M-P N-P",
        labels: { M: "l", N: "r", P: "tr" },
        dots: "M N P",
      }),
      steps: [
        r`$MN$ là đường trung bình của tam giác $SAB$ nên $MN \parallel AB$.`,
        r`$AB$ nằm trong $(ABCD)$, còn $MN$ không nằm trong $(ABCD)$. Vậy $MN \parallel (ABCD)$.`,
        r`Tương tự, $MP$ là đường trung bình của tam giác $SAD$ nên $MP \parallel AD$, suy ra $MP \parallel (ABCD)$.`,
        r`$MN$ và $MP$ cắt nhau tại $M$, cùng nằm trong $(MNP)$ và cùng song song với $(ABCD)$.`,
        r`Vậy $(MNP) \parallel (ABCD)$.`,
      ],
    },
    { type: "heading", text: "Tính chất" },
    {
      type: "key",
      title: "Ba tính chất cần nhớ",
      text: r`(1) Qua một điểm nằm ngoài mặt phẳng $(Q)$ có đúng một mặt phẳng song song với $(Q)$. (2) Hai mặt phẳng phân biệt cùng song song với mặt phẳng thứ ba thì song song với nhau. (3) Cho $(P) \parallel (Q)$. Nếu mặt phẳng $(R)$ cắt $(P)$ theo giao tuyến $a$ thì $(R)$ cũng cắt $(Q)$ theo giao tuyến $b$, và $a \parallel b$.`,
    },
    {
      type: "example",
      q: r`Vẫn với hình chóp trên: $M$, $N$, $P$ là trung điểm của $SA$, $SB$, $SD$ và đã có $(MNP) \parallel (ABCD)$. Mặt phẳng $(MNP)$ cắt cạnh $SC$ tại $Q$. Chứng minh $Q$ là trung điểm của $SC$.`,
      figure: chop({
        extra: { M: half(CHOP.A), N: half(CHOP.B), P: half(CHOP.D), Q: half(CHOP.C) },
        edges: "M-N N-Q",
        hidden: "M-P P-Q",
        labels: { M: "l", N: "bl", P: "tl", Q: "r" },
        dots: "M N P Q",
      }),
      steps: [
        r`Mặt phẳng $(SBC)$ cắt $(ABCD)$ theo giao tuyến $BC$.`,
        r`Vì $(MNP) \parallel (ABCD)$ nên theo tính chất (3), $(SBC)$ cắt $(MNP)$ theo một giao tuyến song song với $BC$.`,
        r`$N$ và $Q$ cùng thuộc $(SBC)$ và $(MNP)$, nên giao tuyến đó là $NQ$. Vậy $NQ \parallel BC$.`,
        r`Trong tam giác $SBC$: $N$ là trung điểm của $SB$ và $NQ \parallel BC$, nên $Q$ là trung điểm của $SC$.`,
      ],
    },
    { type: "heading", text: "Định lí Thalès trong không gian" },
    {
      type: "key",
      title: "Định lí Thalès",
      text: r`Ba mặt phẳng đôi một song song chắn trên hai đường thẳng bất kì những đoạn thẳng tương ứng tỉ lệ. Nếu đường thẳng $d$ cắt ba mặt phẳng tại $A$, $B$, $C$ và đường thẳng $d'$ cắt chúng tại $A'$, $B'$, $C'$ thì $\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'} = \dfrac{AC}{A'C'}$.`,
    },
    {
      type: "example",
      q: r`Ba mặt phẳng song song $(P)$, $(Q)$, $(R)$ cắt đường thẳng $d$ lần lượt tại $A$, $B$, $C$ và cắt đường thẳng $d'$ lần lượt tại $A'$, $B'$, $C'$. Biết $AB = 6$, $BC = 9$ và $A'C' = 20$. Tính $A'B'$ và $B'C'$.`,
      figure: thales([3, 1.8, 0]),
      steps: [
        r`$AC = AB + BC = 6 + 9 = 15$.`,
        r`Theo định lí Thalès: $\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'} = \dfrac{AC}{A'C'} = \dfrac{15}{20} = \dfrac{3}{4}$.`,
        r`$A'B' = AB \cdot \dfrac{4}{3} = 6 \cdot \dfrac{4}{3} = 8$.`,
        r`$B'C' = BC \cdot \dfrac{4}{3} = 9 \cdot \dfrac{4}{3} = 12$.`,
        r`Vậy $A'B' = 8$ và $B'C' = 12$ (kiểm tra: $8 + 12 = 20$).`,
      ],
    },
    { type: "heading", text: "Hình lăng trụ và hình hộp" },
    {
      type: "text",
      text: r`Hình lăng trụ có hai đáy là hai đa giác bằng nhau, nằm trong hai mặt phẳng song song. Các cạnh bên song song và bằng nhau. Các mặt bên là hình bình hành. Tên gọi theo đáy: lăng trụ tam giác, lăng trụ tứ giác...`,
    },
    {
      type: "figure",
      svg: langTru,
      caption: r`Hình lăng trụ tam giác $ABC.A'B'C'$: $(ABC) \parallel (A'B'C')$, $AA' \parallel BB' \parallel CC'$.`,
    },
    {
      type: "key",
      title: "Hình hộp",
      text: r`Hình hộp là hình lăng trụ có đáy là hình bình hành. Hình hộp có 6 mặt đều là hình bình hành. Hai mặt đối diện song song và bằng nhau. Bốn đường chéo $AC'$, $BD'$, $CA'$, $DB'$ cắt nhau tại trung điểm của mỗi đường.`,
    },
    {
      type: "example",
      q: r`Cho hình hộp $ABCD.A'B'C'D'$. Chứng minh $(AB'D') \parallel (BDC')$.`,
      figure: hop({ edges: "A-B' B'-D' B-C'", hidden: "A-D' B-D D-C'" }),
      steps: [
        r`$BB'$ và $DD'$ song song và bằng nhau nên $BB'D'D$ là hình bình hành. Suy ra $B'D' \parallel BD$.`,
        r`$BD$ nằm trong $(BDC')$, $B'D'$ không nằm trong $(BDC')$. Vậy $B'D' \parallel (BDC')$.`,
        r`$AB$ và $D'C'$ song song và bằng nhau (cùng song song và bằng $DC$) nên $ABC'D'$ là hình bình hành. Suy ra $AD' \parallel BC'$.`,
        r`$BC'$ nằm trong $(BDC')$, $AD'$ không nằm trong $(BDC')$. Vậy $AD' \parallel (BDC')$.`,
        r`$B'D'$ và $AD'$ cắt nhau tại $D'$, cùng nằm trong $(AB'D')$ và cùng song song với $(BDC')$. Vậy $(AB'D') \parallel (BDC')$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hai mặt phẳng phân biệt $(P)$ và $(Q)$. Điều kiện nào dưới đây đủ để kết luận $(P) \parallel (Q)$?`,
      options: [
        r`$(P)$ chứa một đường thẳng song song với $(Q)$.`,
        r`$(P)$ chứa hai đường thẳng cắt nhau cùng song song với $(Q)$.`,
        r`$(P)$ chứa hai đường thẳng song song với nhau và cùng song song với $(Q)$.`,
        r`$(P)$ và $(Q)$ cùng song song với một đường thẳng.`,
      ],
      answer: 1,
      explain: r`Cần hai đường thẳng cắt nhau trong $(P)$ cùng song song với $(Q)$. Ở ba phương án còn lại, $(P)$ và $(Q)$ vẫn có thể cắt nhau. Chẳng hạn hai mặt bên $(ABB'A')$ và $(BCC'B')$ của một hình hộp cắt nhau theo $BB'$, nhưng: $(ABB'A')$ chứa $AA'$ và đường thẳng nối trung điểm của $AB$, $A'B'$ (hai đường này song song với nhau và cùng song song với $(BCC'B')$); cả hai mặt cùng song song với đường thẳng $DD'$.`,
    },
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M$, $N$ lần lượt là trung điểm của $SA$, $SD$. Mặt phẳng $(OMN)$ song song với mặt phẳng nào dưới đây?`,
      figure: chop({
        extra: { M: half(CHOP.A), N: half(CHOP.D), O },
        hidden: "A-C B-D O-M O-N M-N",
        labels: { M: "l", N: "tr", O: "b" },
        dots: "M N O",
      }),
      options: [r`$(SBC)$`, r`$(SAB)$`, r`$(SCD)$`, r`$(ABCD)$`],
      answer: 0,
      steps: [
        r`$O$ là trung điểm của $AC$, $M$ là trung điểm của $SA$ nên $OM$ là đường trung bình của tam giác $SAC$: $OM \parallel SC$.`,
        r`$O$ là trung điểm của $BD$, $N$ là trung điểm của $SD$ nên $ON$ là đường trung bình của tam giác $SBD$: $ON \parallel SB$.`,
        r`$SC$ và $SB$ nằm trong $(SBC)$, còn $OM$, $ON$ không nằm trong $(SBC)$. Vậy $OM \parallel (SBC)$ và $ON \parallel (SBC)$.`,
        r`$OM$ và $ON$ cắt nhau tại $O$ nên $(OMN) \parallel (SBC)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình hộp $ABCD.A'B'C'D'$.`,
      figure: hop({}),
      statements: [
        {
          text: r`Mặt phẳng $(ADD'A')$ song song với mặt phẳng $(BCC'B')$.`,
          answer: true,
          explain: r`Đây là hai mặt đối diện của hình hộp nên chúng song song.`,
        },
        {
          text: r`Đường thẳng $A'B$ cắt mặt phẳng $(CDD'C')$.`,
          answer: false,
          explain: r`$A'B$ nằm trong mặt $(ABB'A')$, mà $(ABB'A') \parallel (CDD'C')$ (hai mặt đối diện). Vậy $A'B \parallel (CDD'C')$, không cắt.`,
        },
        {
          text: r`Mặt phẳng $(ACB')$ song song với mặt phẳng $(A'C'D)$.`,
          answer: true,
          steps: [
            r`$AA'$ và $CC'$ song song và bằng nhau nên $ACC'A'$ là hình bình hành: $AC \parallel A'C'$. Suy ra $AC \parallel (A'C'D)$.`,
            r`$AD$ và $B'C'$ song song và bằng nhau (cùng song song và bằng $BC$) nên $ADC'B'$ là hình bình hành: $AB' \parallel DC'$. Suy ra $AB' \parallel (A'C'D)$.`,
            r`$AC$ và $AB'$ cắt nhau tại $A$, cùng nằm trong $(ACB')$. Vậy $(ACB') \parallel (A'C'D)$: khẳng định đúng.`,
          ],
        },
        {
          text: r`Giao tuyến của mặt phẳng $(ACB')$ với mặt phẳng $(A'B'C'D')$ song song với $BD$.`,
          answer: false,
          steps: [
            r`$(ABCD) \parallel (A'B'C'D')$ và $(ACB')$ cắt $(ABCD)$ theo giao tuyến $AC$.`,
            r`Theo tính chất (3), $(ACB')$ cắt $(A'B'C'D')$ theo giao tuyến $d$ đi qua $B'$ và $d \parallel AC$.`,
            r`$AC$ và $BD$ là hai đường chéo của hình bình hành nên cắt nhau. Do đó $d$ song song với $AC$ thì không song song với $BD$: khẳng định sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Ba mặt phẳng song song $(P)$, $(Q)$, $(R)$ cắt đường thẳng $d$ lần lượt tại $A$, $B$, $C$ và cắt đường thẳng $d'$ lần lượt tại $A'$, $B'$, $C'$. Biết $AB = 4$, $AC = 14$ và $A'B' = 6$. Tính $B'C'$.`,
      figure: thales([3.5, 2.5, 0]),
      answer: "15",
      steps: [
        r`$B$ nằm giữa $A$ và $C$ nên $BC = AC - AB = 14 - 4 = 10$.`,
        r`Theo định lí Thalès: $\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'}$, tức là $\dfrac{4}{6} = \dfrac{10}{B'C'}$.`,
        r`$B'C' = \dfrac{10 \cdot 6}{4} = 15$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành với diện tích bằng $54$. Điểm $M$ thuộc cạnh $SA$ sao cho $SM = 2MA$. Mặt phẳng $(\alpha)$ đi qua $M$ và song song với $(ABCD)$, cắt các cạnh $SB$, $SC$, $SD$ lần lượt tại $N$, $P$, $Q$. Tính diện tích tứ giác $MNPQ$.`,
      figure: chop({
        extra: { M: twoThirds(CHOP.A), N: twoThirds(CHOP.B), P: twoThirds(CHOP.C), Q: twoThirds(CHOP.D) },
        edges: "M-N N-P",
        hidden: "P-Q Q-M",
        labels: { M: "l", N: "bl", P: "r", Q: "tl" },
        dots: "M N P Q",
      }),
      answer: "24",
      steps: [
        r`$(\alpha) \parallel (ABCD)$; mặt phẳng $(SAB)$ cắt hai mặt phẳng này theo $MN$ và $AB$ nên $MN \parallel AB$. Tương tự $NP \parallel BC$, $PQ \parallel CD$, $QM \parallel DA$.`,
        r`Trong tam giác $SAB$ có $MN \parallel AB$: $\dfrac{SN}{SB} = \dfrac{MN}{AB} = \dfrac{SM}{SA} = \dfrac{2}{3}$. Tương tự trong tam giác $SBC$: $\dfrac{NP}{BC} = \dfrac{SN}{SB} = \dfrac{2}{3}$.`,
        r`$MN \parallel AB \parallel CD \parallel PQ$ và $NP \parallel QM$ nên $MNPQ$ là hình bình hành. Hai cạnh $NM$, $NP$ cùng hướng với $BA$, $BC$ nên $\widehat{MNP} = \widehat{ABC}$.`,
        r`$S_{MNPQ} = MN \cdot NP \cdot \sin\widehat{MNP} = \dfrac{2}{3}AB \cdot \dfrac{2}{3}BC \cdot \sin\widehat{ABC} = \dfrac{4}{9}S_{ABCD}$.`,
        r`$S_{MNPQ} = \dfrac{4}{9} \cdot 54 = 24$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình hộp $ABCD.A'B'C'D'$. Gọi $O'$ là tâm của mặt $A'B'C'D'$ và $G$ là giao điểm của đường chéo $A'C$ với mặt phẳng $(AB'D')$. Tỉ số $\dfrac{A'G}{A'C}$ bằng`,
      figure: hop({
        extra: { "O'": O1, G: lerp(HOP["A'"], HOP.C, 1 / 3) },
        edges: "A-B' B'-D' A'-C'",
        hidden: "A-D' A-C A'-C A-O'",
        labels: { "O'": "t", G: "r" },
        dots: "O' G",
      }),
      options: [r`$\dfrac{1}{2}$`, r`$\dfrac{2}{3}$`, r`$\dfrac{1}{4}$`, r`$\dfrac{1}{3}$`],
      answer: 3,
      steps: [
        r`$O'$ là trung điểm của $B'D'$ nên $AO'$ nằm trong $(AB'D')$. $O'$ cũng là trung điểm của $A'C'$ nên $AO'$ nằm trong mặt phẳng $(ACC'A')$, cùng với $A'C$.`,
        r`Trong hình bình hành $ACC'A'$, $A'C$ cắt $AO'$ tại một điểm. Điểm đó thuộc $A'C$ và thuộc $(AB'D')$ nên chính là $G$.`,
        r`$A'O' \parallel AC$ nên hai tam giác $GA'O'$ và $GCA$ đồng dạng: $\dfrac{GA'}{GC} = \dfrac{A'O'}{AC} = \dfrac{1}{2}$.`,
        r`Suy ra $GC = 2GA'$, nên $A'C = 3A'G$.`,
        r`Vậy $\dfrac{A'G}{A'C} = \dfrac{1}{3}$.`,
      ],
    },
  ],
};

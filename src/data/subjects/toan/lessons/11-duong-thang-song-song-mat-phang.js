// Toán 11, chương 4: Đường thẳng song song với mặt phẳng.
import { solid } from "../figures.js";

const r = String.raw;

// Hình vẽ được chiếu từ toạ độ không gian thật (trục y đi vào trong), nên trung điểm, điểm chia đoạn
// và các đường song song nằm đúng chỗ.
const fig = ({ o, u, k = [0.5, 0.3], p, ...rest }) =>
  solid({
    pts: Object.fromEntries(
      Object.entries(p).map(([name, [x, y, z]]) => [name, [Math.round(o[0] + u * (x + k[0] * y)), Math.round(o[1] - u * (z + k[1] * y))]]),
    ),
    ...rest,
  });
const at = (P, Q, t) => P.map((a, i) => a + (Q[i] - a) * t); // điểm X trên đoạn PQ với PX = t.PQ
const mid = (P, Q) => at(P, Q, 0.5);

// Hình chóp S.ABCD đáy là hình bình hành tâm O.
const A = [0, 0, 0];
const B = [3, 0, 0];
const C = [3.9, 2.6, 0];
const D = [0.9, 2.6, 0];
const S = [1.6, 1.1, 2.7];
const O = mid(A, C);
const pyramid = (extra, more) =>
  fig({
    size: [300, 225],
    o: [30, 205],
    u: 50,
    k: [0.4, 0.4],
    p: { S, A, B, C, D, O, ...extra },
    edges: "SA SB SC AB BC",
    hidden: "SD AD DC AC BD",
    labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b" },
    dots: "O",
    ...more,
  });

// Tứ diện ABCD: mặt ABC, ACD nhìn thấy; mặt ABD và đáy BCD bị che.
const TA = [1.6, 0.2, 3];
const TB = [0, 0, 0];
const TC = [2.2, -1.5, 0];
const TD = [4, 0.8, 0];
const tetra = (extra, more) =>
  fig({
    size: [290, 245],
    o: [30, 188],
    u: 55,
    p: { A: TA, B: TB, C: TC, D: TD, ...extra },
    edges: "AB AC AD BC CD",
    hidden: "BD",
    labels: { A: "t", B: "l", C: "b", D: "r" },
    ...more,
  });

const figVitri = fig({
  size: [330, 170],
  o: [20, 140],
  u: 40,
  k: [0.6, 0.35],
  p: {
    P1: [0, 0, 0], P2: [5, 0, 0], P3: [5, 4, 0], P4: [0, 4, 0],
    a1: [0.6, 1.2, 1.6], a2: [4.6, 1.2, 1.6], b1: [0.6, 1.2, 0], b2: [4.6, 1.2, 0],
  },
  edges: "P1-P2 P2-P3 P3-P4 P4-P1 a1-a2 b1-b2",
  marks: [{ at: [244, 64], text: "a" }, { at: [244, 128], text: "b" }, { at: [44, 128], text: "(P)" }],
});

export default {
  title: "Đường thẳng song song với mặt phẳng",
  goals: [
    r`Nhận biết ba vị trí tương đối của một đường thẳng và một mặt phẳng.`,
    r`Chứng minh được một đường thẳng song song với một mặt phẳng.`,
    r`Dùng tính chất song song để tìm giao tuyến và xác định thiết diện.`,
  ],
  blocks: [
    { type: "heading", text: "Ba vị trí tương đối" },
    {
      type: "text",
      text: r`Một cây thước đặt trên mặt bàn thì nằm trong mặt bàn. Một chiếc bút cắm xiên xuống bàn thì cắt mặt bàn tại một điểm. Thanh xà ngang phía trên bàn, chạy dọc theo mép bàn, thì không chạm mặt bàn ở đâu cả.`,
    },
    {
      type: "key",
      title: "Vị trí của đường thẳng a và mặt phẳng (P)",
      text: r`Có ba trường hợp. $a$ nằm trong $(P)$: mọi điểm của $a$ thuộc $(P)$, kí hiệu $a \subset (P)$. $a$ cắt $(P)$: có đúng một điểm chung. $a$ song song với $(P)$: không có điểm chung, kí hiệu $a \parallel (P)$.`,
    },
    {
      type: "key",
      title: "Dấu hiệu nhận biết",
      text: r`Nếu đường thẳng $a$ không nằm trong $(P)$ và $a$ song song với một đường thẳng $b$ nằm trong $(P)$ thì $a \parallel (P)$.`,
    },
    {
      type: "figure",
      svg: figVitri,
      caption: r`$a \parallel b$ và $b \subset (P)$, $a$ nằm ngoài $(P)$, nên $a \parallel (P)$.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Gọi $M$, $N$ lần lượt là trung điểm của $SA$, $SB$. Chứng minh $MN \parallel (SCD)$ và $OM \parallel (SCD)$.`,
      figure: pyramid({ M: mid(S, A), N: mid(S, B) }, { edges: "SA SB SC AB BC MN", hidden: "SD AD DC AC BD OM", labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b", M: "l", N: "r" } }),
      steps: [
        r`$MN$ là đường trung bình của tam giác $SAB$, nên $MN \parallel AB$.`,
        r`$ABCD$ là hình bình hành nên $AB \parallel CD$. Suy ra $MN \parallel CD$, mà $CD \subset (SCD)$.`,
        r`$M$ không thuộc $(SCD)$ nên $MN \not\subset (SCD)$. Theo dấu hiệu nhận biết, $MN \parallel (SCD)$.`,
        r`$O$ là trung điểm $AC$, $M$ là trung điểm $SA$: $OM$ là đường trung bình của tam giác $SAC$, nên $OM \parallel SC$.`,
        r`$SC \subset (SCD)$ và $OM \not\subset (SCD)$, nên $OM \parallel (SCD)$.`,
      ],
    },
    { type: "heading", text: "Tính chất" },
    {
      type: "key",
      title: "Tính chất của đường thẳng song song với mặt phẳng",
      text: r`Nếu $a \parallel (P)$ và mặt phẳng $(Q)$ chứa $a$, cắt $(P)$ theo giao tuyến $b$, thì $b \parallel a$. Hệ quả: nếu hai mặt phẳng cắt nhau cùng song song với một đường thẳng thì giao tuyến của chúng song song với đường thẳng đó.`,
    },
    {
      type: "text",
      text: r`Tính chất này cho cách vẽ giao tuyến: biết $(P)$ song song với $a$ và đi qua điểm $M$ nằm trên mặt phẳng $(Q) \supset a$, thì giao tuyến của $(P)$ và $(Q)$ là đường thẳng qua $M$, song song với $a$. Cũng nhờ đó, nếu $a$ và $b$ chéo nhau thì có đúng một mặt phẳng chứa $a$ và song song với $b$.`,
    },
    {
      type: "example",
      q: r`Cho tứ diện $ABCD$ có $AC = 6$, $BD = 8$. Gọi $M$ là trung điểm $AB$. Mặt phẳng $(\alpha)$ đi qua $M$, song song với $AC$ và $BD$. Xác định thiết diện của tứ diện cắt bởi $(\alpha)$ và tính chu vi thiết diện.`,
      figure: tetra(
        { M: mid(TA, TB), N: mid(TB, TC), P: mid(TC, TD), Q: mid(TA, TD) },
        { edges: "AB AC AD BC CD MN PQ", hidden: "BD NP QM", labels: { A: "t", B: "l", C: "b", D: "r", M: "l", N: "bl", P: "br", Q: "r" } },
      ),
      steps: [
        r`$(\alpha) \parallel AC$ và cắt mặt $(ABC)$ tại $M$, nên giao tuyến là đường qua $M$ song song với $AC$. Nó cắt $BC$ tại $N$, với $N$ là trung điểm $BC$ (đường trung bình).`,
        r`Tương tự, $(\alpha) \parallel BD$: trong mặt $(BCD)$ kẻ qua $N$ đường song song với $BD$, cắt $CD$ tại trung điểm $P$. Trong mặt $(ABD)$ kẻ qua $M$ đường song song với $BD$, cắt $AD$ tại trung điểm $Q$.`,
        r`Thiết diện là tứ giác $MNPQ$ có $MN \parallel PQ \parallel AC$ và $NP \parallel QM \parallel BD$: một hình bình hành.`,
        r`Theo đường trung bình: $MN = PQ = \dfrac{AC}{2} = 3$ và $NP = QM = \dfrac{BD}{2} = 4$.`,
        r`Chu vi thiết diện là $2(3 + 4) = 14$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: chỉ ra $a \parallel b$ với $b \subset (P)$ rồi kết luận ngay $a \parallel (P)$, quên kiểm tra $a$ không nằm trong $(P)$. Nếu $a$ nằm trong $(P)$ thì $a$ không song song với $(P)$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho đường thẳng $a$ song song với mặt phẳng $(P)$. Mệnh đề nào sau đây đúng?`,
      options: [
        r`$a$ song song với mọi đường thẳng nằm trong $(P)$.`,
        r`$a$ cắt ít nhất một đường thẳng nằm trong $(P)$.`,
        r`$a$ không có điểm chung với bất kì đường thẳng nào nằm trong $(P)$.`,
        r`Trong $(P)$ có đúng một đường thẳng song song với $a$.`,
      ],
      answer: 2,
      steps: [
        r`$a \parallel (P)$ nghĩa là $a$ và $(P)$ không có điểm chung. Mọi đường thẳng trong $(P)$ cũng không có điểm chung với $a$: mệnh đề thứ ba đúng, mệnh đề thứ hai sai.`,
        r`Một đường thẳng trong $(P)$ có thể chéo với $a$, nên mệnh đề thứ nhất sai.`,
        r`Mọi đường thẳng trong $(P)$ song song với giao tuyến của $(P)$ và một mặt phẳng chứa $a$ đều song song với $a$: có vô số đường như vậy. Mệnh đề thứ tư sai.`,
        r`Vậy đáp án đúng: $a$ không có điểm chung với bất kì đường thẳng nào nằm trong $(P)$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình thang, $AB \parallel CD$. Đường thẳng $AB$ song song với mặt phẳng nào sau đây?`,
      options: [r`$(SCD)$`, r`$(SAD)$`, r`$(SBC)$`, r`$(SAC)$`],
      answer: 0,
      steps: [
        r`$AB \parallel CD$ và $CD \subset (SCD)$.`,
        r`$A$ không thuộc $(SCD)$ nên $AB \not\subset (SCD)$. Vậy $AB \parallel (SCD)$.`,
        r`Ba mặt phẳng còn lại đều chứa $A$ hoặc $B$, nên có điểm chung với $AB$.`,
        r`Đáp án: $(SCD)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Gọi $M$, $N$ lần lượt là trung điểm của $SC$, $SD$.`,
      figure: pyramid(
        { M: mid(S, C), N: mid(S, D) },
        { edges: "SA SB SC AB BC", hidden: "SD AD DC AC BD OM MN", labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b", M: "r", N: "l" } },
      ),
      statements: [
        {
          text: r`$OM \parallel (SAB)$.`,
          answer: true,
          steps: [r`$OM$ là đường trung bình của tam giác $SAC$, nên $OM \parallel SA$.`, r`$SA \subset (SAB)$ và $O \notin (SAB)$.`, r`Vậy $OM \parallel (SAB)$. Mệnh đề đúng.`],
        },
        {
          text: r`$OM \parallel (SAC)$.`,
          answer: false,
          explain: r`$O$ thuộc $AC$, $M$ thuộc $SC$, nên cả $O$ và $M$ đều nằm trong $(SAC)$. Đường thẳng $OM$ nằm trong $(SAC)$, không song song với nó. Mệnh đề sai.`,
        },
        {
          text: r`$BN \parallel (SAC)$.`,
          answer: false,
          steps: [
            r`Trong mặt phẳng $(SBD)$: $BN$ là trung tuyến của tam giác $SBD$ kẻ từ $B$, $SO$ là trung tuyến kẻ từ $S$.`,
            r`Hai trung tuyến cắt nhau tại trọng tâm $G$ của tam giác $SBD$.`,
            r`$G$ thuộc $SO \subset (SAC)$, nên $BN$ cắt $(SAC)$ tại $G$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Giao tuyến của hai mặt phẳng $(OMN)$ và $(ABCD)$ là đường thẳng qua $O$ và song song với $CD$.`,
          answer: true,
          steps: [
            r`$MN$ là đường trung bình của tam giác $SCD$, nên $MN \parallel CD$. Suy ra $CD \parallel (OMN)$.`,
            r`$(ABCD)$ chứa $CD$ và cắt $(OMN)$ tại $O$.`,
            r`Theo tính chất, giao tuyến đi qua $O$ và song song với $CD$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho tứ diện $ABCD$ có $AC = 12$, $BD = 6$. Điểm $M$ thuộc cạnh $AB$ sao cho $AM = 2MB$. Mặt phẳng $(\alpha)$ qua $M$, song song với $AC$ và $BD$, cắt tứ diện theo một thiết diện. Tính chu vi của thiết diện đó.`,
      figure: tetra(
        { M: at(TA, TB, 2 / 3), N: at(TB, TC, 1 / 3), P: at(TC, TD, 2 / 3), Q: at(TA, TD, 2 / 3) },
        { edges: "AB AC AD BC CD MN PQ", hidden: "BD NP QM", labels: { A: "t", B: "l", C: "b", D: "r", M: "l", N: "bl", P: "b", Q: "r" } },
      ),
      answer: "16",
      steps: [
        r`Trong $(ABC)$, kẻ $MN \parallel AC$ ($N \in BC$). Vì $\dfrac{BM}{BA} = \dfrac{1}{3}$ nên $MN = \dfrac{AC}{3} = 4$ và $\dfrac{BN}{BC} = \dfrac{1}{3}$.`,
        r`Trong $(BCD)$, kẻ $NP \parallel BD$ ($P \in CD$). Vì $\dfrac{CN}{CB} = \dfrac{2}{3}$ nên $NP = \dfrac{2}{3}BD = 4$ và $\dfrac{DP}{DC} = \dfrac{1}{3}$.`,
        r`Trong $(ACD)$, kẻ $PQ \parallel AC$ ($Q \in AD$): $PQ = \dfrac{AC}{3} = 4$ và $\dfrac{AQ}{AD} = \dfrac{2}{3}$.`,
        r`Trong $(ABD)$: $\dfrac{AQ}{AD} = \dfrac{AM}{AB} = \dfrac{2}{3}$ nên $QM \parallel BD$ và $QM = \dfrac{2}{3}BD = 4$.`,
        r`Thiết diện là hình bình hành $MNPQ$ (thực ra là hình thoi) có chu vi $4 + 4 + 4 + 4 = 16$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho tứ diện $ABCD$. Gọi $G$ là trọng tâm tam giác $ABD$ và $M$ là điểm trên cạnh $BC$ sao cho $GM \parallel (ACD)$. Tính tỉ số $\dfrac{BC}{BM}$.`,
      figure: (() => {
        const I = mid(TA, TD);
        const G = at(TB, I, 2 / 3);
        return tetra(
          { I, G, M: at(TB, TC, 2 / 3) },
          { edges: "AB AC AD BC CD IC", hidden: "BD BI GM", labels: { A: "t", B: "l", C: "b", D: "r", I: "r", G: "t", M: "b" }, dots: "G" },
        );
      })(),
      answer: "1,5",
      steps: [
        r`Gọi $I$ là trung điểm $AD$. Trọng tâm $G$ nằm trên $BI$ và $\dfrac{BG}{BI} = \dfrac{2}{3}$.`,
        r`$G$ và $M$ cùng nằm trong mặt phẳng $(BIC)$. Mặt phẳng này cắt $(ACD)$ theo giao tuyến $IC$.`,
        r`$GM \parallel (ACD)$ và $GM \subset (BIC)$ nên $GM \parallel IC$.`,
        r`Trong tam giác $BIC$, theo định lí Thalès: $\dfrac{BM}{BC} = \dfrac{BG}{BI} = \dfrac{2}{3}$.`,
        r`Vậy $\dfrac{BC}{BM} = \dfrac{3}{2} = 1{,}5$.`,
      ],
    },
  ],
};

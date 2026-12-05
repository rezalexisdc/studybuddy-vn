// Toán 11, chương 7: Góc giữa hai đường thẳng, hai đường thẳng vuông góc.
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

// Hình hộp chữ nhật ABCD.A'B'C'D' với AB = a (ngang), AD = b (vào trong), AA' = c (đứng).
const box = (a, b, c, extra = {}) => ({
  A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0],
  "A'": [0, 0, c], "B'": [a, 0, c], "C'": [a, b, c], "D'": [0, b, c], ...extra,
});
const BOX_EDGES = "A-B B-C A'-B' B'-C' C'-D' D'-A' A-A' B-B' C-C'";
const BOX_HIDDEN = "A-D D-C D-D'";
const BOX_LABELS = { A: "bl", B: "br", C: "r", D: "tl", "A'": "l", "B'": "br", "C'": "r", "D'": "tl" };
const cube = (edges, hidden) =>
  fig({
    size: [270, 230],
    o: [40, 205],
    u: 140,
    k: [0.45, 0.35],
    p: box(1, 1, 1),
    edges: `${BOX_EDGES} ${edges}`,
    hidden: `${BOX_HIDDEN} ${hidden}`,
    labels: BOX_LABELS,
  });

// Tứ diện ABCD với M, N, P là trung điểm BC, AD, AC.
const TA = [1.4, 0.6, 2.6];
const TB = [0, 0, 0];
const TC = [2.2, -1.3, 0];
const TD = [3.8, 0.9, 0];
const tetraMid = fig({
  size: [305, 240],
  o: [30, 190],
  u: 58,
  p: { A: TA, B: TB, C: TC, D: TD, M: mid(TB, TC), N: mid(TA, TD), P: mid(TA, TC) },
  edges: "AB AC AD BC CD PM PN",
  hidden: "BD MN",
  labels: { A: "t", B: "l", C: "b", D: "r", M: "bl", N: "r", P: "l" },
  dots: "M N P",
});

export default {
  title: "Hai đường thẳng vuông góc",
  goals: [
    r`Xác định và tính được góc giữa hai đường thẳng trong không gian, kể cả hai đường thẳng chéo nhau.`,
    r`Nhận biết và chứng minh được hai đường thẳng vuông góc.`,
    r`Dùng cách "dời về cùng một điểm" và định lí côsin để tính góc.`,
  ],
  blocks: [
    { type: "heading", text: "Góc giữa hai đường thẳng" },
    {
      type: "text",
      text: r`Trong mặt phẳng, hai đường thẳng cắt nhau tạo thành góc. Trong không gian, hai đường thẳng có thể chéo nhau: không cắt nhau, cũng không song song. Ví dụ: một cạnh của trần nhà và một cạnh đứng của bức tường đối diện. Để đo góc giữa chúng, ta dời chúng về cùng một điểm.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Góc giữa hai đường thẳng $a$ và $b$ trong không gian, kí hiệu $(a, b)$, là góc giữa hai đường thẳng $a'$ và $b'$ cùng đi qua một điểm $O$ và lần lượt song song (hoặc trùng) với $a$ và $b$. Góc này không phụ thuộc cách chọn $O$ và luôn từ $0^\circ$ đến $90^\circ$. Nếu $a \parallel b$ hoặc $a$ trùng $b$ thì $(a, b) = 0^\circ$.`,
    },
    {
      type: "text",
      text: r`Thường ta chọn $O$ nằm ngay trên một trong hai đường thẳng: giữ nguyên $a$, rồi thay $b$ bằng một đường thẳng song song với $b$ cắt $a$. Góc cần tìm thường là một góc trong một tam giác dễ tính.`,
    },
    {
      type: "example",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$. Tính góc giữa hai đường thẳng $AC$ và $DA'$.`,
      figure: cube("C-B' A-B'", "A-C D-A'"),
      steps: [
        r`$A'B' \parallel DC$ và $A'B' = DC$ nên $A'B'CD$ là hình bình hành. Suy ra $DA' \parallel CB'$.`,
        r`Do đó $(AC, DA') = (AC, CB')$.`,
        r`$AC$, $CB'$, $AB'$ đều là đường chéo của các mặt hình vuông bằng nhau, nên $AC = CB' = AB'$.`,
        r`Tam giác $ACB'$ đều, nên $\widehat{ACB'} = 60^\circ$.`,
        r`Vậy góc giữa $AC$ và $DA'$ bằng $60^\circ$.`,
      ],
    },
    { type: "heading", text: "Hai đường thẳng vuông góc" },
    {
      type: "key",
      title: "Định nghĩa và tính chất",
      text: r`Hai đường thẳng $a$ và $b$ vuông góc với nhau nếu góc giữa chúng bằng $90^\circ$, kí hiệu $a \perp b$. Hai đường thẳng vuông góc có thể cắt nhau hoặc chéo nhau. Nếu $a \parallel b$ và $c \perp a$ thì $c \perp b$.`,
    },
    {
      type: "text",
      text: r`Với hai đường thẳng chéo nhau trong tứ diện, cách hay dùng là lấy trung điểm. Nếu $M$, $P$ là trung điểm $BC$, $AC$ thì $PM$ là đường trung bình của tam giác $ABC$: $PM \parallel AB$ và $PM = \dfrac{AB}{2}$. Hai đường trung bình chung đỉnh $P$ cho ta một tam giác chứa góc cần tìm.`,
    },
    {
      type: "example",
      q: r`Cho tứ diện $ABCD$ có $AB = 6$, $CD = 8$. Gọi $M$, $N$ lần lượt là trung điểm của $BC$, $AD$. Biết $MN = 5$. Chứng minh $AB \perp CD$.`,
      figure: tetraMid,
      steps: [
        r`Gọi $P$ là trung điểm $AC$.`,
        r`$PM$ là đường trung bình của tam giác $ABC$: $PM \parallel AB$, $PM = 3$. $PN$ là đường trung bình của tam giác $ACD$: $PN \parallel CD$, $PN = 4$.`,
        r`Do đó $(AB, CD) = (PM, PN)$.`,
        r`Tam giác $PMN$ có $PM^2 + PN^2 = 9 + 16 = 25 = MN^2$, nên vuông tại $P$ (định lí Pythagore đảo).`,
        r`Vậy $(AB, CD) = 90^\circ$, tức là $AB \perp CD$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: góc $\widehat{MPN}$ trong tam giác có thể tù. Nếu $\widehat{MPN} = 120^\circ$ thì góc giữa hai đường thẳng là $180^\circ - 120^\circ = 60^\circ$, không phải $120^\circ$. Khi dùng định lí côsin, lấy $\cos(a, b) = |\cos\widehat{MPN}|$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai đường thẳng $A'B$ và $B'D'$ bằng`,
      figure: cube("A'-B", "B-D"),
      options: [r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`],
      answer: 2,
      steps: [
        r`$BB'D'D$ là hình chữ nhật nên $B'D' \parallel BD$. Do đó $(A'B, B'D') = (A'B, BD)$.`,
        r`$A'B$, $BD$, $A'D$ là đường chéo của ba mặt hình vuông bằng nhau, nên bằng nhau.`,
        r`Tam giác $A'BD$ đều, nên $\widehat{A'BD} = 60^\circ$.`,
        r`Vậy góc giữa $A'B$ và $B'D'$ bằng $60^\circ$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho tứ diện đều $ABCD$ cạnh $a$. Góc giữa hai đường thẳng $AB$ và $CD$ bằng`,
      options: [r`$90^\circ$`, r`$60^\circ$`, r`$45^\circ$`, r`$30^\circ$`],
      answer: 0,
      steps: [
        r`Gọi $M$, $N$, $P$ là trung điểm $BC$, $AD$, $AC$. Ta có $PM \parallel AB$, $PN \parallel CD$ và $PM = PN = \dfrac{a}{2}$.`,
        r`$AM$, $DM$ là đường cao của hai tam giác đều cạnh $a$, nên $AM = DM = \dfrac{a\sqrt{3}}{2}$. Tam giác $AMD$ cân tại $M$, $N$ là trung điểm $AD$ nên $MN \perp AD$.`,
        r`$MN^2 = AM^2 - AN^2 = \dfrac{3a^2}{4} - \dfrac{a^2}{4} = \dfrac{a^2}{2}$.`,
        r`$PM^2 + PN^2 = \dfrac{a^2}{4} + \dfrac{a^2}{4} = \dfrac{a^2}{2} = MN^2$, nên tam giác $PMN$ vuông tại $P$.`,
        r`Vậy góc giữa $AB$ và $CD$ bằng $90^\circ$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$.`,
      figure: cube("", ""),
      statements: [
        {
          text: r`$AB \perp CC'$.`,
          answer: true,
          explain: r`$CC' \parallel BB'$ và $AB \perp BB'$ (mặt $ABB'A'$ là hình vuông). Vậy $AB \perp CC'$. Mệnh đề đúng.`,
        },
        {
          text: r`Góc giữa hai đường thẳng $AC$ và $A'D$ bằng $45^\circ$.`,
          answer: false,
          steps: [r`$A'B'CD$ là hình bình hành nên $A'D \parallel B'C$. Do đó $(AC, A'D) = (AC, B'C)$.`, r`Tam giác $ACB'$ có ba cạnh là đường chéo của ba mặt bằng nhau, nên là tam giác đều.`, r`Góc cần tìm bằng $60^\circ$, không phải $45^\circ$. Mệnh đề sai.`],
        },
        {
          text: r`$BD \perp A'C'$.`,
          answer: true,
          explain: r`$ACC'A'$ là hình chữ nhật nên $A'C' \parallel AC$. Hai đường chéo của hình vuông $ABCD$ vuông góc: $AC \perp BD$. Do đó $BD \perp A'C'$. Mệnh đề đúng.`,
        },
        {
          text: r`$AB' \perp BC'$.`,
          answer: false,
          steps: [r`$ABC'D'$ là hình bình hành nên $BC' \parallel AD'$. Do đó $(AB', BC') = (AB', AD')$.`, r`Tam giác $AB'D'$ có ba cạnh là đường chéo của ba mặt, nên là tam giác đều.`, r`Góc cần tìm bằng $60^\circ$, nên $AB'$ không vuông góc với $BC'$. Mệnh đề sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho tứ diện $ABCD$ có $AB = CD = 6$. Gọi $M$, $N$ lần lượt là trung điểm của $BC$, $AD$, biết $MN = 3\sqrt{3}$. Góc giữa hai đường thẳng $AB$ và $CD$ bằng bao nhiêu độ?`,
      figure: tetraMid,
      answer: "60",
      steps: [
        r`Gọi $P$ là trung điểm $AC$: $PM \parallel AB$, $PN \parallel CD$, $PM = PN = 3$.`,
        r`Định lí côsin trong tam giác $PMN$: $\cos\widehat{MPN} = \dfrac{PM^2 + PN^2 - MN^2}{2 \cdot PM \cdot PN} = \dfrac{9 + 9 - 27}{18} = -\dfrac{1}{2}$.`,
        r`Vậy $\widehat{MPN} = 120^\circ$. Đây là góc tù, chưa phải góc giữa hai đường thẳng.`,
        r`$(AB, CD) = 180^\circ - 120^\circ = 60^\circ$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một hộp quà có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ với $AB = 4$ dm, $AD = 3$ dm, $AA' = 2$ dm. Góc giữa hai đường thẳng $AB$ và $A'C$ bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      figure: fig({
        size: [290, 155],
        o: [35, 138],
        u: 40,
        k: [0.45, 0.35],
        p: box(4, 3, 2),
        edges: BOX_EDGES,
        hidden: `${BOX_HIDDEN} A'-D A'-C`,
        labels: BOX_LABELS,
      }),
      answer: "42",
      steps: [
        r`$AB \parallel CD$ nên $(AB, A'C) = (CD, CA')$, là góc $\widehat{A'CD}$ của tam giác $A'CD$.`,
        r`$A'D^2 = AD^2 + AA'^2 = 9 + 4 = 13$; $CD = 4$; $A'C^2 = AB^2 + AD^2 + AA'^2 = 29$.`,
        r`$A'D^2 + CD^2 = 13 + 16 = 29 = A'C^2$, nên tam giác $A'CD$ vuông tại $D$.`,
        r`$\tan\widehat{A'CD} = \dfrac{A'D}{CD} = \dfrac{\sqrt{13}}{4}$, nên $\widehat{A'CD} \approx 42{,}03^\circ$.`,
        r`Làm tròn: góc giữa $AB$ và $A'C$ khoảng $42^\circ$.`,
      ],
    },
  ],
};

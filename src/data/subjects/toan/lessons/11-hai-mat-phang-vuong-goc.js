// Toán 11, chương 7: Hai mặt phẳng vuông góc, góc nhị diện.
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
const mid = (A, B) => A.map((a, i) => (a + B[i]) / 2);
// Chân đường vuông góc kẻ từ P xuống đường thẳng AB.
const foot = (P, A, B) => {
  const d = B.map((b, i) => b - A[i]);
  const t = d.reduce((s, di, i) => s + di * (P[i] - A[i]), 0) / d.reduce((s, di) => s + di * di, 0);
  return A.map((a, i) => a + t * d[i]);
};

// Hình chóp S.ABCD có đáy là hình vuông cạnh 2, SA vuông góc với đáy, SA = h.
const squarePyramid = (h, extra = {}, more = {}) => {
  const p = { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], S: [0, 0, h], O: [1, 1, 0], ...extra };
  return fig({
    size: [300, 225],
    o: [40, 200],
    u: 70,
    p,
    edges: "SA SB SC AB BC",
    hidden: "SD AD DC AC BD",
    labels: { S: "t", A: "bl", B: "b", C: "r", D: "tr", O: "b" },
    dots: "O",
    ...more,
  });
};

const S5 = [0, 0, 2];
const H5 = foot([2, 0, 0], S5, [2, 2, 0]);

export default {
  title: "Hai mặt phẳng vuông góc, góc nhị diện",
  goals: [
    r`Xác định và tính được góc giữa hai mặt phẳng, số đo của góc nhị diện.`,
    r`Chứng minh được hai mặt phẳng vuông góc và biết dùng tính chất của chúng để tìm đường cao.`,
    r`Nhận ra hình lăng trụ đứng, hình hộp chữ nhật, hình chóp đều và dùng được tính chất của chúng.`,
  ],
  blocks: [
    { type: "heading", text: "Góc giữa hai mặt phẳng" },
    {
      type: "text",
      text: r`Mái nhà dốc nhiều hay ít? Cánh cửa mở rộng bao nhiêu? Để trả lời, ta cần đo độ "mở" giữa hai mặt phẳng. Bài trước đã có góc giữa đường thẳng và mặt phẳng; bài này thêm góc giữa hai mặt phẳng.`,
    },
    {
      type: "key",
      title: "Góc giữa hai mặt phẳng",
      text: r`Góc giữa hai mặt phẳng $(P)$ và $(Q)$ là góc giữa hai đường thẳng lần lượt vuông góc với $(P)$ và $(Q)$. Góc này luôn từ $0^\circ$ đến $90^\circ$. Cách xác định thường dùng: gọi $c$ là giao tuyến của $(P)$ và $(Q)$. Lấy điểm $I$ trên $c$. Trong $(P)$ kẻ $a \perp c$ tại $I$, trong $(Q)$ kẻ $b \perp c$ tại $I$. Khi đó góc giữa $(P)$ và $(Q)$ bằng góc giữa $a$ và $b$.`,
    },
    {
      type: "key",
      title: "Góc nhị diện và góc phẳng nhị diện",
      text: r`Hai nửa mặt phẳng $(P)$, $(Q)$ có chung bờ $d$ tạo thành một góc nhị diện, kí hiệu $[P, d, Q]$. Lấy điểm $O$ trên $d$, kẻ tia $Ox$ trong $(P)$ và tia $Oy$ trong $(Q)$ cùng vuông góc với $d$. Góc $xOy$ là góc phẳng nhị diện. Số đo của nó là số đo của góc nhị diện, từ $0^\circ$ đến $180^\circ$. Với hình chóp, ta viết $[S, BC, A]$ cho góc nhị diện có cạnh $BC$, hai mặt lần lượt chứa $S$ và $A$.`,
    },
    {
      type: "figure",
      svg: fig({
        size: [290, 200],
        o: [30, 190],
        u: 50,
        p: {
          M: [0, 0, 0], N: [0, 3, 0], P1: [3, 0, 0], P2: [3, 3, 0], Q1: [1.5, 0, 2.6], Q2: [1.5, 3, 2.6],
          O: [0, 1.5, 0], x: [2.2, 1.5, 0], y: [1.1, 1.5, 1.9],
        },
        edges: "M-N M-P1 P1-P2 N-P2 M-Q1 Q1-Q2 N-Q2 O-x O-y",
        labels: { O: "l", x: "b", y: "r" },
        dots: "O",
        marks: [{ at: [48, 165], text: "d" }, { at: [225, 180], text: "(P)" }, { at: [150, 45], text: "(Q)" }],
      }),
      caption: r`Góc nhị diện $[P, d, Q]$ và góc phẳng nhị diện $xOy$.`,
    },
    { type: "heading", text: "Cách tính góc nhị diện trong hình chóp" },
    {
      type: "list",
      items: [
        r`Tìm cạnh của góc nhị diện (giao tuyến của hai mặt).`,
        r`Từ chân đường cao của hình chóp, kẻ đường vuông góc với cạnh đó tại $K$.`,
        r`Nối đỉnh $S$ với $K$. Cạnh nhị diện vuông góc với cả đường cao và đoạn vừa kẻ, nên cũng vuông góc với $SK$.`,
        r`Góc phẳng nhị diện là góc tại $K$. Tính nó bằng $\tan$ trong tam giác vuông: $\tan = \dfrac{\text{đường cao}}{\text{đoạn vừa kẻ}}$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, tâm $O$. Cạnh $SA$ vuông góc với đáy và $SA = \sqrt{6}$. Tính số đo góc nhị diện $[S, BD, A]$.`,
      figure: squarePyramid(Math.sqrt(6), {}, { hidden: "SD AD DC AC BD SO" }),
      steps: [
        r`Cạnh của góc nhị diện là $BD$. Chân đường cao là $A$.`,
        r`Đáy là hình vuông nên $AO \perp BD$ tại $O$.`,
        r`$BD \perp AO$ và $BD \perp SA$ nên $BD \perp (SAO)$, suy ra $BD \perp SO$.`,
        r`Vậy góc phẳng nhị diện là $\widehat{SOA}$.`,
        r`$AC = 2\sqrt{2}$ nên $AO = \sqrt{2}$. Tam giác $SAO$ vuông tại $A$: $\tan\widehat{SOA} = \dfrac{SA}{AO} = \dfrac{\sqrt{6}}{\sqrt{2}} = \sqrt{3}$.`,
        r`Vậy góc nhị diện $[S, BD, A]$ có số đo $60^\circ$.`,
      ],
    },
    { type: "heading", text: "Hai mặt phẳng vuông góc" },
    {
      type: "key",
      title: "Định nghĩa và cách chứng minh",
      text: r`Hai mặt phẳng vuông góc với nhau nếu góc giữa chúng bằng $90^\circ$. Kí hiệu $(P) \perp (Q)$. Cách chứng minh: nếu mặt phẳng $(P)$ chứa một đường thẳng vuông góc với $(Q)$ thì $(P) \perp (Q)$.`,
    },
    {
      type: "key",
      title: "Hai tính chất hay dùng",
      text: r`Một: nếu $(P) \perp (Q)$ thì đường thẳng nằm trong $(P)$ và vuông góc với giao tuyến sẽ vuông góc với $(Q)$. Đây là cách tìm đường cao khi đề cho "mặt bên vuông góc với đáy". Hai: nếu hai mặt phẳng cắt nhau cùng vuông góc với mặt phẳng thứ ba thì giao tuyến của chúng vuông góc với mặt phẳng thứ ba.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình chữ nhật, $AB = 2$, $AD = 3$. Mặt bên $SAB$ là tam giác đều và nằm trong mặt phẳng vuông góc với đáy. Tính số đo góc nhị diện $[S, CD, A]$.`,
      figure: fig({
        size: [300, 205],
        o: [45, 180],
        u: 60,
        p: { A: [0, 0, 0], B: [2, 0, 0], C: [2, 3, 0], D: [0, 3, 0], S: [1, 0, Math.sqrt(3)], H: [1, 0, 0], K: [1, 3, 0] },
        edges: "SA SB SC AB BC SH",
        hidden: "SD AD DC HK SK",
        labels: { S: "t", A: "bl", B: "b", C: "r", D: "l", H: "b", K: "tr" },
      }),
      steps: [
        r`Gọi $H$ là trung điểm $AB$. Tam giác $SAB$ đều nên $SH \perp AB$ và $SH = \dfrac{2\sqrt{3}}{2} = \sqrt{3}$.`,
        r`$(SAB) \perp (ABCD)$, giao tuyến là $AB$, $SH \subset (SAB)$ và $SH \perp AB$ nên $SH \perp (ABCD)$.`,
        r`Gọi $K$ là trung điểm $CD$. Khi đó $HK \perp CD$ và $HK = AD = 3$.`,
        r`$CD \perp HK$ và $CD \perp SH$ nên $CD \perp (SHK)$, suy ra $CD \perp SK$. Góc phẳng nhị diện là $\widehat{SKH}$.`,
        r`Tam giác $SHK$ vuông tại $H$: $\tan\widehat{SKH} = \dfrac{SH}{HK} = \dfrac{\sqrt{3}}{3}$.`,
        r`Vậy góc nhị diện $[S, CD, A]$ có số đo $30^\circ$.`,
      ],
    },
    { type: "heading", text: "Lăng trụ đứng, hình hộp chữ nhật, hình chóp đều" },
    {
      type: "list",
      items: [
        r`Hình lăng trụ đứng: các cạnh bên vuông góc với đáy. Các mặt bên là hình chữ nhật và vuông góc với đáy.`,
        r`Hình lăng trụ đều: lăng trụ đứng có đáy là đa giác đều.`,
        r`Hình hộp chữ nhật: hình hộp đứng có đáy là hình chữ nhật. Cả sáu mặt là hình chữ nhật. Nếu ba kích thước là $a$, $b$, $c$ thì đường chéo dài $\sqrt{a^2 + b^2 + c^2}$. Hình lập phương là hình hộp chữ nhật có $a = b = c$.`,
        r`Hình chóp đều: đáy là đa giác đều và các cạnh bên bằng nhau. Chân đường cao trùng với tâm của đáy. Các mặt bên là những tam giác cân bằng nhau.`,
        r`Hình chóp cụt đều: phần của hình chóp đều nằm giữa đáy và một mặt phẳng song song với đáy. Các mặt bên là những hình thang cân bằng nhau.`,
      ],
    },
    {
      type: "example",
      q: r`Mái của một ngôi nhà có dạng hình chóp tứ giác đều $S.ABCD$, cạnh đáy $8$ m, đỉnh mái cao hơn mặt đáy $3$ m. Độ dốc của mái là góc giữa một mặt mái và mặt đáy. Tính độ dốc đó (làm tròn đến độ).`,
      figure: fig({
        size: [300, 175],
        o: [30, 150],
        u: 20,
        p: { A: [0, 0, 0], B: [8, 0, 0], C: [8, 8, 0], D: [0, 8, 0], S: [4, 4, 3], O: [4, 4, 0], M: [8, 4, 0] },
        edges: "SA SB SC AB BC SM",
        hidden: "SD AD DC SO OM",
        labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b", M: "r" },
        dots: "O",
      }),
      steps: [
        r`Gọi $O$ là tâm đáy. Hình chóp đều nên $SO \perp (ABCD)$ và $SO = 3$.`,
        r`Gọi $M$ là trung điểm $BC$. Ta có $OM \perp BC$ và $OM = \dfrac{AB}{2} = 4$.`,
        r`Tam giác $SBC$ cân tại $S$ nên $SM \perp BC$. Góc giữa mặt mái $(SBC)$ và mặt đáy là $\widehat{SMO}$.`,
        r`Tam giác $SOM$ vuông tại $O$: $\tan\widehat{SMO} = \dfrac{SO}{OM} = \dfrac{3}{4}$.`,
        r`$\widehat{SMO} \approx 36{,}87^\circ$. Mái dốc khoảng $37^\circ$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: nhầm góc nhị diện với góc giữa hai mặt phẳng. Góc nhị diện có thể tù (đến $180^\circ$), còn góc giữa hai mặt phẳng không vượt quá $90^\circ$. Nếu góc nhị diện bằng $120^\circ$ thì góc giữa hai mặt phẳng chứa hai mặt của nó là $180^\circ - 120^\circ = 60^\circ$. Lỗi thứ hai: lấy một góc mà hai cạnh chưa cùng vuông góc với giao tuyến.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 6$, $AD = 3$, $AA' = 2$. Độ dài đường chéo $AC'$ bằng`,
      figure: fig({
        size: [300, 150],
        o: [30, 130],
        u: 32,
        p: {
          A: [0, 0, 0], B: [6, 0, 0], C: [6, 3, 0], D: [0, 3, 0],
          "A'": [0, 0, 2], "B'": [6, 0, 2], "C'": [6, 3, 2], "D'": [0, 3, 2],
        },
        edges: "A-B B-C A'-B' B'-C' C'-D' D'-A' A-A' B-B' C-C'",
        hidden: "A-D D-C D-D' A-C'",
        labels: { A: "bl", B: "b", C: "r", D: "tl", "A'": "l", "B'": "br", "C'": "r", "D'": "t" },
      }),
      options: [r`$11$`, r`$3\sqrt{5}$`, r`$7$`, r`$\sqrt{13}$`],
      answer: 2,
      steps: [
        r`Đường chéo hình hộp chữ nhật: $AC' = \sqrt{AB^2 + AD^2 + AA'^2}$.`,
        r`$AC' = \sqrt{36 + 9 + 4} = \sqrt{49}$.`,
        r`Vậy $AC' = 7$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABC$ có $SA \perp (ABC)$, tam giác $ABC$ vuông tại $B$, $AB = 3$, $BC = 4$, $SA = 3\sqrt{3}$. Số đo góc nhị diện $[S, BC, A]$ bằng`,
      figure: fig({
        size: [260, 245],
        o: [40, 195],
        u: 36,
        k: [0.25, 0.4],
        p: { A: [0, 0, 0], C: [5, 0, 0], B: [1.8, -2.4, 0], S: [0, 0, 3 * Math.sqrt(3)] },
        edges: "SA SB SC AB BC",
        hidden: "AC",
        labels: { S: "t", A: "l", B: "b", C: "r" },
      }),
      options: [r`$60^\circ$`, r`$30^\circ$`, r`$45^\circ$`, r`$90^\circ$`],
      answer: 0,
      steps: [
        r`Cạnh của góc nhị diện là $BC$. Ta có $AB \perp BC$ (tam giác $ABC$ vuông tại $B$).`,
        r`$BC \perp AB$ và $BC \perp SA$ nên $BC \perp (SAB)$, suy ra $BC \perp SB$.`,
        r`Góc phẳng nhị diện là $\widehat{SBA}$.`,
        r`Tam giác $SAB$ vuông tại $A$: $\tan\widehat{SBA} = \dfrac{SA}{AB} = \dfrac{3\sqrt{3}}{3} = \sqrt{3}$.`,
        r`Vậy góc nhị diện $[S, BC, A]$ có số đo $60^\circ$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, tâm $O$. Cạnh $SA$ vuông góc với đáy và $SA = 2$.`,
      figure: squarePyramid(2),
      statements: [
        {
          text: r`$(SAC) \perp (ABCD)$.`,
          answer: true,
          explain: r`$SA \perp (ABCD)$ và $SA$ nằm trong $(SAC)$, nên $(SAC) \perp (ABCD)$.`,
        },
        {
          text: r`$(SBD) \perp (SAC)$.`,
          answer: true,
          steps: [
            r`$BD \perp AC$ (hai đường chéo hình vuông).`,
            r`$BD \perp SA$ vì $SA \perp (ABCD)$.`,
            r`Suy ra $BD \perp (SAC)$. Mặt phẳng $(SBD)$ chứa $BD$ nên $(SBD) \perp (SAC)$.`,
          ],
        },
        {
          text: r`Góc nhị diện $[S, CD, A]$ có số đo $60^\circ$.`,
          answer: false,
          steps: [
            r`$CD \perp AD$ và $CD \perp SA$ nên $CD \perp (SAD)$, suy ra $CD \perp SD$.`,
            r`Góc phẳng nhị diện là $\widehat{SDA}$.`,
            r`Tam giác $SAD$ vuông tại $A$ có $SA = AD = 2$ nên $\widehat{SDA} = 45^\circ$, không phải $60^\circ$.`,
          ],
        },
        {
          text: r`Góc nhị diện $[B, SC, D]$ có số đo $60^\circ$.`,
          answer: false,
          steps: [
            {
              text: r`Kẻ $BH \perp SC$ tại $H$. Hai tam giác $SBC$ và $SDC$ bằng nhau nên $DH \perp SC$ và $DH = BH$. Góc phẳng nhị diện là $\widehat{BHD}$.`,
              figure: squarePyramid(2, { H: H5 }, { edges: "SA SB SC AB BC BH", hidden: "SD AD DC BD DH", labels: { S: "t", A: "bl", B: "b", C: "r", D: "tr", H: "tr" }, dots: "" }),
            },
            r`$BC \perp (SAB)$ nên tam giác $SBC$ vuông tại $B$, với $SB = 2\sqrt{2}$, $BC = 2$, $SC = \sqrt{8 + 4} = 2\sqrt{3}$.`,
            r`$BH = \dfrac{SB \cdot BC}{SC} = \dfrac{4\sqrt{2}}{2\sqrt{3}}$, nên $BH^2 = \dfrac{8}{3}$.`,
            r`$BD = 2\sqrt{2}$. Định lí côsin: $\cos\widehat{BHD} = \dfrac{BH^2 + DH^2 - BD^2}{2 \cdot BH \cdot DH} = \dfrac{\frac{16}{3} - 8}{\frac{16}{3}} = -\dfrac{1}{2}$.`,
            r`Vậy góc nhị diện $[B, SC, D]$ có số đo $120^\circ$, không phải $60^\circ$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hình lăng trụ đều $ABC.A'B'C'$ có cạnh đáy bằng $4$ và cạnh bên bằng $2$. Góc giữa hai mặt phẳng $(A'BC)$ và $(ABC)$ bằng bao nhiêu độ?`,
      figure: fig({
        size: [300, 205],
        o: [60, 120],
        u: 45,
        k: [0.25, 0.4],
        p: {
          B: [0, 0, 0], C: [4, 0, 0], A: [2, -2 * Math.sqrt(3), 0],
          "B'": [0, 0, 2], "C'": [4, 0, 2], "A'": [2, -2 * Math.sqrt(3), 2], M: [2, 0, 0],
        },
        edges: "A-B A-C A-A' B-B' C-C' A'-B' A'-C' B'-C' A'-B A'-C",
        hidden: "B-C A-M A'-M",
        labels: { B: "l", C: "r", A: "b", "B'": "tl", "C'": "tr", "A'": "t", M: "tr" },
      }),
      answer: "30",
      steps: [
        r`Gọi $M$ là trung điểm $BC$. Tam giác $ABC$ đều nên $AM \perp BC$ và $AM = \dfrac{4\sqrt{3}}{2} = 2\sqrt{3}$.`,
        r`$BC \perp AM$ và $BC \perp AA'$ nên $BC \perp (A'AM)$, suy ra $BC \perp A'M$.`,
        r`Góc giữa $(A'BC)$ và $(ABC)$ là $\widehat{A'MA}$.`,
        r`Tam giác $A'AM$ vuông tại $A$: $\tan\widehat{A'MA} = \dfrac{AA'}{AM} = \dfrac{2}{2\sqrt{3}} = \dfrac{1}{\sqrt{3}}$.`,
        r`Vậy góc cần tìm bằng $30^\circ$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh bằng $2$. Số đo góc nhị diện $[A, SB, C]$ bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      figure: fig({
        size: [300, 195],
        o: [30, 175],
        u: 80,
        p: {
          A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], S: [1, 1, Math.SQRT2],
          M: mid([1, 1, Math.SQRT2], [2, 0, 0]),
        },
        edges: "SA SB SC AB BC AM CM",
        hidden: "SD AD DC AC",
        labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", M: "tr" },
      }),
      answer: "109",
      steps: [
        r`Hai mặt bên $SAB$ và $SBC$ là tam giác đều cạnh $2$. Gọi $M$ là trung điểm $SB$.`,
        r`$AM \perp SB$ và $CM \perp SB$ nên góc phẳng nhị diện là $\widehat{AMC}$.`,
        r`$AM = CM = \dfrac{2\sqrt{3}}{2} = \sqrt{3}$ và $AC = 2\sqrt{2}$.`,
        r`Định lí côsin: $\cos\widehat{AMC} = \dfrac{AM^2 + CM^2 - AC^2}{2 \cdot AM \cdot CM} = \dfrac{3 + 3 - 8}{6} = -\dfrac{1}{3}$.`,
        r`$\widehat{AMC} \approx 109{,}47^\circ$. Làm tròn: $109$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một ngôi nhà có hai mặt mái là hai hình chữ nhật bằng nhau, gặp nhau ở đường nóc $CC'$. Mặt cắt vuông góc với đường nóc là tam giác cân $ABC$ có đáy $AB = 8$ m và đường cao $CI = 2{,}5$ m (hình bên). Góc nhị diện tạo bởi hai mặt mái bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      figure: fig({
        size: [300, 140],
        o: [20, 112],
        u: 20,
        k: [0.5, 0.2],
        p: {
          A: [0, 0, 0], B: [8, 0, 0], C: [4, 0, 2.5], I: [4, 0, 0],
          "A'": [0, 10, 0], "B'": [8, 10, 0], "C'": [4, 10, 2.5],
        },
        edges: "A-B B-C C-A C-C' B-B' B'-C'",
        hidden: "A-A' A'-B' A'-C' C-I",
        labels: { A: "bl", B: "b", C: "t", I: "b", "B'": "r", "C'": "t", "A'": "t" },
      }),
      answer: "116",
      steps: [
        r`Đường nóc $CC'$ vuông góc với mặt cắt $(ABC)$ nên $CA \perp CC'$ và $CB \perp CC'$.`,
        r`$CA$, $CB$ nằm trên hai mặt mái, nên góc phẳng nhị diện là $\widehat{ACB}$.`,
        r`Tam giác $ABC$ cân tại $C$ nên $I$ là trung điểm $AB$: $AI = 4$ m.`,
        r`Tam giác $ACI$ vuông tại $I$: $\tan\widehat{ACI} = \dfrac{AI}{CI} = \dfrac{4}{2{,}5} = 1{,}6$, nên $\widehat{ACI} \approx 57{,}99^\circ$.`,
        r`$\widehat{ACB} = 2 \cdot \widehat{ACI} \approx 115{,}99^\circ$. Làm tròn: $116$.`,
      ],
    },
  ],
};

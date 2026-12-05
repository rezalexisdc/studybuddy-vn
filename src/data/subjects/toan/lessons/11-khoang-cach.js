// Toán 11, chương 7: Khoảng cách trong không gian.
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

// Hình chóp S.ABCD đáy hình vuông cạnh 2, SA = 2 vuông góc với đáy, O là tâm đáy.
const SQ = { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], S: [0, 0, 2], O: [1, 1, 0] };
const squarePyramid = (extra, more) =>
  fig({
    size: [290, 215],
    o: [40, 190],
    u: 75,
    k: [0.45, 0.35],
    p: { ...SQ, ...extra },
    edges: "SA SB SC AB BC",
    hidden: "SD AD DC AC BD",
    labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b" },
    dots: "O",
    ...more,
  });

// Lăng trụ đứng ABC.A'B'C' đáy tam giác đều cạnh 4, cạnh bên 3; M là trung điểm BC.
const R3 = Math.sqrt(3);
const figPrism = fig({
  size: [260, 225],
  o: [40, 170],
  u: 40,
  k: [0.45, 0.4],
  p: {
    A: [0, 0, 0], B: [2 * R3, -2, 0], C: [2 * R3, 2, 0], M: [2 * R3, 0, 0],
    "A'": [0, 0, 3], "B'": [2 * R3, -2, 3], "C'": [2 * R3, 2, 3],
  },
  edges: "A-B B-C A-A' B-B' C-C' A'-B' B'-C' C'-A'",
  hidden: "A-C A-M",
  labels: { A: "l", B: "b", C: "r", M: "r", "A'": "l", "B'": "bl", "C'": "r" },
});

// Hình chóp tứ giác đều S.ABCD cạnh đáy 4, chiều cao 3; M trung điểm CD, H chân đường vuông góc từ O xuống SM.
const RS = [2, 2, 3];
const RM = [2, 4, 0];
const figRegular = fig({
  size: [300, 200],
  o: [40, 180],
  u: 40,
  p: { A: [0, 0, 0], B: [4, 0, 0], C: [4, 4, 0], D: [0, 4, 0], O: [2, 2, 0], S: RS, M: RM, H: foot([2, 2, 0], RS, RM) },
  edges: "SA SB SC AB BC",
  hidden: "SD AD DC AC BD SO SM OM OH",
  labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b", M: "t", H: "l" },
  dots: "O",
});

const SH1 = foot([0, 0, 0], [0, 0, 2], [2, 0, 0]);
const OK5 = foot([1, 1, 0], [0, 0, 2], [2, 2, 0]);

export default {
  title: "Khoảng cách trong không gian",
  goals: [
    r`Xác định và tính được khoảng cách từ một điểm đến một đường thẳng, đến một mặt phẳng.`,
    r`Tính được khoảng cách giữa đường thẳng và mặt phẳng song song, giữa hai mặt phẳng song song.`,
    r`Tìm được đường vuông góc chung và khoảng cách giữa hai đường thẳng chéo nhau trong trường hợp đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Khoảng cách từ một điểm" },
    {
      type: "key",
      title: "Điểm đến đường thẳng, điểm đến mặt phẳng",
      text: r`Khoảng cách từ $M$ đến đường thẳng $a$ là $MH$, với $H$ là chân đường vuông góc kẻ từ $M$ xuống $a$. Khoảng cách từ $M$ đến mặt phẳng $(P)$, kí hiệu $d(M, (P))$, là $MH$, với $H$ là hình chiếu vuông góc của $M$ trên $(P)$. Đó là đoạn ngắn nhất nối $M$ với một điểm của $a$ (hoặc của $(P)$).`,
    },
    {
      type: "text",
      text: r`Chiều cao của một bức tường là khoảng cách từ đỉnh tường xuống mặt sàn. Chiều cao của hình chóp chính là khoảng cách từ đỉnh đến mặt phẳng đáy.`,
    },
    {
      type: "key",
      title: "Cách tính khoảng cách từ chân đường cao",
      text: r`Cho $SA \perp (ABC)$. Để tính $d(A, (SBC))$: kẻ $AK \perp BC$ tại $K$, rồi kẻ $AH \perp SK$ tại $H$. Vì $BC \perp AK$ và $BC \perp SA$ nên $BC \perp (SAK)$, suy ra $BC \perp AH$. Vậy $AH \perp (SBC)$ và $d(A, (SBC)) = AH$, với $\dfrac{1}{AH^2} = \dfrac{1}{SA^2} + \dfrac{1}{AK^2}$.`,
    },
    {
      type: "key",
      title: "Đổi điểm",
      text: r`Nếu đường thẳng $MA$ cắt $(P)$ tại $I$ thì $\dfrac{d(M, (P))}{d(A, (P))} = \dfrac{IM}{IA}$. Nếu $MA \parallel (P)$ thì $d(M, (P)) = d(A, (P))$. Nhờ đó ta đưa mọi điểm về điểm dễ tính (thường là chân đường cao).`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, tâm $O$, $SA \perp (ABCD)$ và $SA = 2$. Tính $d(A, (SBC))$, $d(D, (SBC))$ và $d(O, (SBC))$.`,
      figure: squarePyramid({ H: SH1 }, { edges: "SA SB SC AB BC AH", labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b", H: "r" } }),
      steps: [
        r`$BC \perp AB$ nên $K$ trùng $B$. Kẻ $AH \perp SB$ tại $H$; khi đó $AH \perp (SBC)$.`,
        r`$\dfrac{1}{AH^2} = \dfrac{1}{SA^2} + \dfrac{1}{AB^2} = \dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}$, nên $d(A, (SBC)) = AH = \sqrt{2}$.`,
        r`$AD \parallel BC$ nên $AD \parallel (SBC)$. Mọi điểm của $AD$ cách đều $(SBC)$: $d(D, (SBC)) = d(A, (SBC)) = \sqrt{2}$.`,
        r`Đường thẳng $AO$ cắt $(SBC)$ tại $C$, và $\dfrac{CO}{CA} = \dfrac{1}{2}$. Suy ra $d(O, (SBC)) = \dfrac{1}{2}d(A, (SBC))$.`,
        r`Vậy $d(A, (SBC)) = d(D, (SBC)) = \sqrt{2}$ và $d(O, (SBC)) = \dfrac{\sqrt{2}}{2}$.`,
      ],
    },
    { type: "heading", text: "Khoảng cách giữa các đối tượng song song" },
    {
      type: "key",
      title: "Đường thẳng song song với mặt phẳng, hai mặt phẳng song song",
      text: r`Nếu $a \parallel (P)$ thì $d(a, (P))$ bằng khoảng cách từ một điểm bất kì của $a$ đến $(P)$. Nếu $(P) \parallel (Q)$ thì $d((P), (Q))$ bằng khoảng cách từ một điểm bất kì của mặt này đến mặt kia. Chiều cao của hình lăng trụ là khoảng cách giữa hai mặt đáy.`,
    },
    { type: "heading", text: "Hai đường thẳng chéo nhau" },
    {
      type: "key",
      title: "Đường vuông góc chung",
      text: r`Hai đường thẳng chéo nhau $a$, $b$ có đúng một đường thẳng $c$ cắt cả hai và vuông góc với cả hai, gọi là đường vuông góc chung. Nếu $c$ cắt $a$, $b$ tại $M$, $N$ thì $d(a, b) = MN$. Cách khác: $d(a, b)$ bằng khoảng cách từ $a$ đến mặt phẳng chứa $b$ và song song với $a$.`,
    },
    {
      type: "example",
      q: r`Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác đều cạnh $4$ và $AA' = 3$. Tính khoảng cách giữa hai đường thẳng $AA'$ và $BC$.`,
      figure: figPrism,
      steps: [
        r`Gọi $M$ là trung điểm $BC$. Tam giác $ABC$ đều nên $AM \perp BC$.`,
        r`Lăng trụ đứng nên $AA' \perp (ABC)$, suy ra $AA' \perp AM$.`,
        r`$AM$ cắt cả $AA'$ (tại $A$) và $BC$ (tại $M$), vuông góc với cả hai: $AM$ là đoạn vuông góc chung.`,
        r`$d(AA', BC) = AM = \dfrac{4\sqrt{3}}{2} = 2\sqrt{3}$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: lấy $SB$ hay $SK$ làm khoảng cách từ $A$ đến $(SBC)$. Khoảng cách phải đo theo đường vuông góc với cả mặt phẳng, tức là đoạn $AH$ trong tam giác $SAK$, ngắn hơn cả $SA$ và $AK$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $3$. Khoảng cách giữa hai đường thẳng $AA'$ và $BD$ bằng`,
      options: [r`$3$`, r`$3\sqrt{2}$`, r`$\sqrt{3}$`, r`$\dfrac{3\sqrt{2}}{2}$`],
      answer: 3,
      steps: [
        r`Gọi $O$ là tâm hình vuông $ABCD$. Hai đường chéo vuông góc: $AO \perp BD$.`,
        r`$AA' \perp (ABCD)$ nên $AA' \perp AO$. Vậy $AO$ là đoạn vuông góc chung của $AA'$ và $BD$.`,
        r`$AO = \dfrac{AC}{2} = \dfrac{3\sqrt{2}}{2}$.`,
        r`Vậy $d(AA', BD) = \dfrac{3\sqrt{2}}{2}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình chóp $S.ABC$ có $SA \perp (ABC)$, $SA = 3$, tam giác $ABC$ vuông tại $B$ và $AB = 4$. Khoảng cách từ $A$ đến mặt phẳng $(SBC)$ bằng`,
      options: [r`$5$`, r`$\dfrac{12}{5}$`, r`$3$`, r`$\dfrac{12}{7}$`],
      answer: 1,
      steps: [
        r`$BC \perp AB$ và $BC \perp SA$ nên $BC \perp (SAB)$. Kẻ $AH \perp SB$ tại $H$, thì $AH \perp BC$, nên $AH \perp (SBC)$.`,
        r`Tam giác $SAB$ vuông tại $A$: $SB = \sqrt{9 + 16} = 5$.`,
        r`$AH = \dfrac{SA \cdot AB}{SB} = \dfrac{3 \cdot 4}{5}$.`,
        r`Vậy $d(A, (SBC)) = \dfrac{12}{5}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, tâm $O$, $SA \perp (ABCD)$ và $SA = 2$.`,
      figure: squarePyramid({}, {}),
      statements: [
        {
          text: r`$d(S, (ABCD)) = 2$.`,
          answer: true,
          explain: r`$SA \perp (ABCD)$ nên $A$ là hình chiếu của $S$ và $d(S, (ABCD)) = SA = 2$. Mệnh đề đúng.`,
        },
        {
          text: r`$d(B, (SAC)) = \sqrt{2}$.`,
          answer: true,
          steps: [r`$BO \perp AC$ và $BO \perp SA$ nên $BO \perp (SAC)$.`, r`$d(B, (SAC)) = BO = \dfrac{BD}{2} = \dfrac{2\sqrt{2}}{2}$.`, r`$d(B, (SAC)) = \sqrt{2}$. Mệnh đề đúng.`],
        },
        {
          text: r`$d(C, (SAB)) = 2\sqrt{2}$.`,
          answer: false,
          steps: [r`$CB \perp AB$ và $CB \perp SA$ nên $CB \perp (SAB)$.`, r`$d(C, (SAB)) = CB = 2$.`, r`Không phải $2\sqrt{2}$ (đó là độ dài $CA$, không vuông góc với $(SAB)$). Mệnh đề sai.`],
        },
        {
          text: r`$d(O, (SCD)) = \sqrt{2}$.`,
          answer: false,
          steps: [
            r`Tương tự ví dụ: $CD \perp (SAD)$; kẻ $AH \perp SD$ thì $d(A, (SCD)) = AH$.`,
            r`$\dfrac{1}{AH^2} = \dfrac{1}{4} + \dfrac{1}{4}$, nên $AH = \sqrt{2}$.`,
            r`$AO$ cắt $(SCD)$ tại $C$, $\dfrac{CO}{CA} = \dfrac{1}{2}$, nên $d(O, (SCD)) = \dfrac{\sqrt{2}}{2}$.`,
            r`Không phải $\sqrt{2}$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $4$ và chiều cao bằng $3$. Tính khoảng cách từ $A$ đến mặt phẳng $(SCD)$ (làm tròn kết quả đến hàng phần trăm).`,
      figure: figRegular,
      answer: "3,33",
      steps: [
        r`Gọi $O$ là tâm đáy, $M$ là trung điểm $CD$. Ta có $SO = 3$, $OM = 2$, $CD \perp OM$ và $CD \perp SO$, nên $CD \perp (SOM)$.`,
        r`Kẻ $OH \perp SM$ tại $H$. Khi đó $OH \perp CD$, nên $OH \perp (SCD)$ và $d(O, (SCD)) = OH$.`,
        r`$SM = \sqrt{9 + 4} = \sqrt{13}$, $OH = \dfrac{SO \cdot OM}{SM} = \dfrac{6}{\sqrt{13}}$.`,
        r`$AO$ cắt $(SCD)$ tại $C$ và $\dfrac{CA}{CO} = 2$, nên $d(A, (SCD)) = 2 \cdot OH = \dfrac{12}{\sqrt{13}}$.`,
        r`$\dfrac{12}{\sqrt{13}} \approx 3{,}328$. Làm tròn: $3{,}33$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, tâm $O$, $SA \perp (ABCD)$ và $SA = 2$. Tính khoảng cách giữa hai đường thẳng chéo nhau $SC$ và $BD$ (làm tròn kết quả đến hàng phần trăm).`,
      figure: squarePyramid({ K: OK5 }, { hidden: "SD AD DC AC BD OK", labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl", O: "b", K: "r" } }),
      answer: "0,82",
      steps: [
        r`$BD \perp AC$ và $BD \perp SA$ nên $BD \perp (SAC)$ tại $O$.`,
        r`Trong $(SAC)$, kẻ $OK \perp SC$ tại $K$. $OK$ nằm trong $(SAC)$ nên $OK \perp BD$. Vậy $OK$ là đoạn vuông góc chung.`,
        r`$AC = 2\sqrt{2}$, $SC = \sqrt{4 + 8} = 2\sqrt{3}$, nên $\sin\widehat{SCA} = \dfrac{SA}{SC} = \dfrac{1}{\sqrt{3}}$.`,
        r`Tam giác $OKC$ vuông tại $K$: $OK = OC \cdot \sin\widehat{SCA} = \sqrt{2} \cdot \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{6}}{3}$.`,
        r`$\dfrac{\sqrt{6}}{3} \approx 0{,}816$. Làm tròn: $0{,}82$.`,
      ],
    },
  ],
};

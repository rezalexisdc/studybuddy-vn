// Toán 11, chương 7: Thể tích khối chóp, khối lăng trụ, khối chóp cụt đều.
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
const R2 = Math.SQRT2;
const R3 = Math.sqrt(3);

// Ví dụ 1: S.ABCD đáy hình vuông cạnh 2, SA = 2√2 vuông góc với đáy.
const figPyramid = fig({
  size: [260, 250],
  o: [40, 220],
  u: 60,
  k: [0.45, 0.35],
  p: { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], S: [0, 0, 2 * R2] },
  edges: "SA SB SC AB BC",
  hidden: "SD AD DC AC",
  labels: { S: "t", A: "bl", B: "b", C: "r", D: "tl" },
});

// Lăng trụ đứng tam giác đều ABC.A'B'C' cạnh đáy 4, cạnh bên 3.
const figPrism = fig({
  size: [260, 225],
  o: [40, 170],
  u: 40,
  k: [0.45, 0.4],
  p: {
    A: [0, 0, 0], B: [2 * R3, -2, 0], C: [2 * R3, 2, 0],
    "A'": [0, 0, 3], "B'": [2 * R3, -2, 3], "C'": [2 * R3, 2, 3],
  },
  edges: "A-B B-C A-A' B-B' C-C' A'-B' B'-C' C'-A' A'-B",
  hidden: "A-C",
  labels: { A: "l", B: "b", C: "r", "A'": "l", "B'": "bl", "C'": "r" },
});

// Chóp cụt tứ giác đều: đáy nhỏ cạnh 2 ở dưới, đáy lớn (miệng thùng) cạnh 4 ở trên, cao 3.
const figFrustum = fig({
  size: [295, 205],
  o: [30, 185],
  u: 40,
  k: [0.5, 0.3],
  p: {
    A: [1, 1, 0], B: [3, 1, 0], C: [3, 3, 0], D: [1, 3, 0],
    "A'": [0, 0, 3], "B'": [4, 0, 3], "C'": [4, 4, 3], "D'": [0, 4, 3],
  },
  edges: "A-B B-C A'-B' B'-C' C'-D' D'-A' A-A' B-B' C-C'",
  hidden: "A-D D-C D-D'",
  labels: { A: "bl", B: "br", C: "r", D: "l", "A'": "l", "B'": "r", "C'": "r", "D'": "tl" },
});

// Hình lập phương và tứ diện ACB'D' bên trong.
const figCube = fig({
  size: [250, 225],
  o: [40, 200],
  u: 130,
  k: [0.45, 0.35],
  p: {
    A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0],
    "A'": [0, 0, 1], "B'": [1, 0, 1], "C'": [1, 1, 1], "D'": [0, 1, 1],
  },
  edges: "A-B B-C A'-B' B'-C' C'-D' D'-A' A-A' B-B' C-C' A-B' B'-C B'-D'",
  hidden: "A-D D-C D-D' A-C A-D' C-D'",
  labels: { A: "bl", B: "br", C: "r", D: "tl", "A'": "l", "B'": "br", "C'": "r", "D'": "tl" },
});

// tf: S.ABC, SA vuông góc với đáy, đáy đều cạnh 2, SA = 3, M trung điểm SB.
const TS = [0, 0, 3];
const TB = [R3, -1, 0];
const figTri = fig({
  size: [250, 250],
  o: [40, 205],
  u: 55,
  k: [0.45, 0.4],
  p: { A: [0, 0, 0], B: TB, C: [R3, 1, 0], S: TS, M: mid(TS, TB) },
  edges: "SA SB SC AB BC MA",
  hidden: "AC MC",
  labels: { S: "t", A: "l", B: "b", C: "r", M: "r" },
});

export default {
  title: "Thể tích khối chóp, khối lăng trụ",
  goals: [
    r`Tính được thể tích khối chóp, khối lăng trụ, khối hộp chữ nhật, khối lập phương.`,
    r`Tính được thể tích khối chóp cụt đều.`,
    r`Dùng thể tích để giải bài toán thực tế và để tìm khoảng cách.`,
  ],
  blocks: [
    { type: "heading", text: "Khối lăng trụ và khối chóp" },
    {
      type: "text",
      text: r`Thể tích đo phần không gian một vật chiếm chỗ: bao nhiêu nước chứa đầy một cái bể, bao nhiêu bê tông đổ một cây cột. Hai bài trước đã cho ta chiều cao (khoảng cách) và diện tích đáy; giờ ghép chúng lại.`,
    },
    {
      type: "key",
      title: "Thể tích khối lăng trụ",
      text: r`$V = S \cdot h$, với $S$ là diện tích đáy và $h$ là chiều cao (khoảng cách giữa hai đáy). Khối hộp chữ nhật ba kích thước $a$, $b$, $c$: $V = abc$. Khối lập phương cạnh $a$: $V = a^3$.`,
    },
    {
      type: "key",
      title: "Thể tích khối chóp",
      text: r`$V = \dfrac{1}{3}S \cdot h$, với $S$ là diện tích đáy và $h$ là chiều cao (khoảng cách từ đỉnh đến mặt đáy). Một khối chóp có thể tích bằng một phần ba khối lăng trụ cùng đáy, cùng chiều cao.`,
    },
    {
      type: "example",
      q: r`Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA \perp (ABCD)$, góc giữa $SC$ và mặt đáy bằng $45^\circ$. Tính thể tích khối chóp.`,
      figure: figPyramid,
      steps: [
        r`$SA \perp (ABCD)$ nên chiều cao là $SA$, và góc giữa $SC$ với đáy là $\widehat{SCA} = 45^\circ$.`,
        r`Tam giác $SAC$ vuông cân tại $A$: $SA = AC = 2\sqrt{2}$.`,
        r`Diện tích đáy: $S_{ABCD} = 2^2 = 4$.`,
        r`$V = \dfrac{1}{3} \cdot 4 \cdot 2\sqrt{2} = \dfrac{8\sqrt{2}}{3}$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác đều cạnh $4$ và $A'B = 5$. Tính thể tích khối lăng trụ.`,
      figure: figPrism,
      steps: [
        r`Lăng trụ đứng nên $AA' \perp AB$; chiều cao là $AA'$.`,
        r`Tam giác $A'AB$ vuông tại $A$: $AA' = \sqrt{A'B^2 - AB^2} = \sqrt{25 - 16} = 3$.`,
        r`Diện tích tam giác đều cạnh $4$: $S = \dfrac{4^2\sqrt{3}}{4} = 4\sqrt{3}$.`,
        r`$V = S \cdot AA' = 4\sqrt{3} \cdot 3 = 12\sqrt{3}$.`,
      ],
    },
    { type: "heading", text: "Khối chóp cụt đều" },
    {
      type: "key",
      title: "Thể tích khối chóp cụt đều",
      text: r`$V = \dfrac{h}{3}\left(S + S' + \sqrt{S \cdot S'}\right)$, với $S$, $S'$ là diện tích hai đáy và $h$ là chiều cao (khoảng cách giữa hai đáy).`,
    },
    {
      type: "example",
      q: r`Một thùng đựng nước có dạng khối chóp cụt tứ giác đều: miệng thùng là hình vuông cạnh $40$ cm, đáy thùng là hình vuông cạnh $20$ cm, chiều cao $30$ cm. Thùng chứa đầy được bao nhiêu lít nước? (Bỏ qua bề dày của thành thùng.)`,
      figure: figFrustum,
      steps: [
        r`Diện tích hai đáy: $S = 40^2 = 1600$ cm², $S' = 20^2 = 400$ cm². Khi đó $\sqrt{S \cdot S'} = \sqrt{640\,000} = 800$.`,
        r`$V = \dfrac{30}{3}(1600 + 400 + 800) = 10 \cdot 2800 = 28\,000$ cm³.`,
        r`$1$ lít $= 1$ dm³ $= 1000$ cm³.`,
        r`Vậy thùng chứa được $28$ lít nước.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: quên hệ số $\dfrac{1}{3}$ của khối chóp, hoặc lấy cạnh bên làm chiều cao. Chiều cao luôn là đoạn vuông góc với mặt đáy. Với khối chóp cụt, không được lấy trung bình cộng hai diện tích đáy rồi nhân với $h$.`,
    },
    {
      type: "text",
      text: r`Thể tích còn giúp tính khoảng cách: nếu biết $V$ của khối chóp và diện tích một mặt, thì khoảng cách từ đỉnh đối diện đến mặt đó là $h = \dfrac{3V}{S}$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thể tích khối chóp tứ giác đều có cạnh đáy bằng $2$ và cạnh bên bằng $3$ là`,
      options: [r`$\dfrac{4\sqrt{7}}{3}$`, r`$4\sqrt{7}$`, r`$\dfrac{4\sqrt{5}}{3}$`, r`$\dfrac{8\sqrt{2}}{3}$`],
      answer: 0,
      steps: [
        r`Gọi $O$ là tâm đáy. Hình chóp đều nên chiều cao là $SO$.`,
        r`$OA = \dfrac{2\sqrt{2}}{2} = \sqrt{2}$, nên $SO = \sqrt{9 - 2} = \sqrt{7}$.`,
        r`Diện tích đáy: $2^2 = 4$.`,
        r`$V = \dfrac{1}{3} \cdot 4 \cdot \sqrt{7} = \dfrac{4\sqrt{7}}{3}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác vuông cân tại $A$, $AB = 2$. Góc giữa hai mặt phẳng $(A'BC)$ và $(ABC)$ bằng $60^\circ$. Thể tích khối lăng trụ bằng`,
      options: [r`$\dfrac{2\sqrt{6}}{3}$`, r`$\sqrt{6}$`, r`$2\sqrt{6}$`, r`$2\sqrt{2}$`],
      answer: 2,
      steps: [
        r`Gọi $M$ là trung điểm $BC$. Tam giác $ABC$ vuông cân tại $A$ nên $AM \perp BC$ và $AM = \dfrac{BC}{2} = \dfrac{2\sqrt{2}}{2} = \sqrt{2}$.`,
        r`$BC \perp AM$ và $BC \perp AA'$ nên $BC \perp A'M$. Góc giữa $(A'BC)$ và $(ABC)$ là $\widehat{A'MA} = 60^\circ$.`,
        r`$AA' = AM \cdot \tan 60^\circ = \sqrt{2} \cdot \sqrt{3} = \sqrt{6}$.`,
        r`Diện tích đáy: $\dfrac{1}{2} \cdot 2 \cdot 2 = 2$. Vậy $V = 2\sqrt{6}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình chóp $S.ABC$ có $SA \perp (ABC)$, $SA = 3$, đáy $ABC$ là tam giác đều cạnh $2$. Gọi $V$ là thể tích khối chóp $S.ABC$ và $M$ là trung điểm $SB$.`,
      figure: figTri,
      statements: [
        {
          text: r`Diện tích tam giác $ABC$ bằng $\sqrt{3}$.`,
          answer: true,
          explain: r`Tam giác đều cạnh $2$ có diện tích $\dfrac{2^2\sqrt{3}}{4} = \sqrt{3}$. Mệnh đề đúng.`,
        },
        {
          text: r`$V = \sqrt{3}$.`,
          answer: true,
          steps: [r`Chiều cao là $SA = 3$.`, r`$V = \dfrac{1}{3} \cdot \sqrt{3} \cdot 3 = \sqrt{3}$.`, r`Mệnh đề đúng.`],
        },
        {
          text: r`Thể tích khối chóp $M.ABC$ bằng $\dfrac{V}{3}$.`,
          answer: false,
          steps: [
            r`$M$ là trung điểm $SB$, đường thẳng $SM$ cắt $(ABC)$ tại $B$, nên $d(M, (ABC)) = \dfrac{1}{2}d(S, (ABC)) = \dfrac{3}{2}$.`,
            r`Khối chóp $M.ABC$ có cùng đáy $ABC$, chiều cao bằng một nửa.`,
            r`Thể tích của nó bằng $\dfrac{V}{2}$, không phải $\dfrac{V}{3}$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Khoảng cách từ $A$ đến mặt phẳng $(SBC)$ bằng $1$.`,
          answer: false,
          steps: [
            r`Gọi $K$ là trung điểm $BC$: $AK = \sqrt{3}$, $AK \perp BC$, và $SK \perp BC$ (ba đường vuông góc).`,
            r`$SK = \sqrt{SA^2 + AK^2} = \sqrt{9 + 3} = 2\sqrt{3}$, nên $S_{SBC} = \dfrac{1}{2} \cdot 2 \cdot 2\sqrt{3} = 2\sqrt{3}$.`,
            r`$V = \dfrac{1}{3} \cdot S_{SBC} \cdot d(A, (SBC))$, nên $d(A, (SBC)) = \dfrac{3V}{S_{SBC}} = \dfrac{3\sqrt{3}}{2\sqrt{3}} = 1{,}5$.`,
            r`Không phải $1$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một chậu trồng cây có dạng khối chóp cụt tứ giác đều: miệng chậu là hình vuông cạnh $50$ cm, đáy chậu là hình vuông cạnh $30$ cm, chiều cao $45$ cm. Chậu chứa được bao nhiêu lít đất khi đổ đầy? (Bỏ qua bề dày thành chậu.)`,
      answer: "73,5",
      steps: [
        r`$S = 50^2 = 2500$ cm², $S' = 30^2 = 900$ cm², $\sqrt{S \cdot S'} = 50 \cdot 30 = 1500$ cm².`,
        r`$V = \dfrac{45}{3}(2500 + 900 + 1500) = 15 \cdot 4900$.`,
        r`$V = 73\,500$ cm³.`,
        r`Đổi đơn vị: $73\,500$ cm³ $= 73{,}5$ dm³ $= 73{,}5$ lít.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $3$. Tính thể tích khối tứ diện $ACB'D'$.`,
      figure: figCube,
      answer: "9",
      steps: [
        r`Cắt đi bốn góc của hình lập phương: các khối tứ diện $B.AB'C$, $D.ACD'$, $A'.AB'D'$, $C'.B'CD'$. Phần còn lại là tứ diện $ACB'D'$.`,
        r`Mỗi góc là một khối chóp có đáy là tam giác vuông cân cạnh góc vuông $3$, chiều cao $3$. Thể tích mỗi góc: $V_1 = \dfrac{1}{3} \cdot \dfrac{9}{2} \cdot 3 = \dfrac{9}{2}$.`,
        r`Thể tích hình lập phương: $3^3 = 27$.`,
        r`$V_{ACB'D'} = 27 - 4V_1 = 27 - 18 = 9$.`,
      ],
    },
  ],
};

// Toán 10, chương 7: Ba đường conic (elip, hypebol, parabol): định nghĩa, phương trình chính tắc, các yếu tố cơ bản.
import { plot } from "../figures.js";

const r = String.raw;

// Elip x²/25 + y²/9 = 1: a = 5, b = 3, c = 4.
const figEllipse = plot({
  x: [-6.2, 6.6],
  y: [-3.8, 4.2],
  unit: 26,
  curves: [
    { f: (x) => 3 * Math.sqrt(Math.max(0, 1 - (x * x) / 25)), from: -5, to: 5 },
    { f: (x) => -3 * Math.sqrt(Math.max(0, 1 - (x * x) / 25)), from: -5, to: 5 },
  ],
  segments: [
    [-4, 0, 3, 2.4],
    [3, 2.4, 4, 0],
  ],
  points: [
    { x: -4, y: 0, label: "F₁", dx: -6, dy: 16 },
    { x: 4, y: 0, label: "F₂", dx: -6, dy: 16 },
    { x: 3, y: 2.4, label: "M", dx: 6, dy: -6 },
    { x: -5, y: 0, label: "−5", dx: -24, dy: -6 },
    { x: 5, y: 0, label: "5", dx: 6, dy: -6 },
    { x: 0, y: 3, label: "3", dx: 6, dy: -6 },
    { x: 0, y: -3, label: "−3", dx: 6, dy: 14 },
  ],
});

// Hypebol x²/16 − y²/9 = 1: a = 4, b = 3, c = 5.
const hyp = (x) => 3 * Math.sqrt(Math.max(0, (x * x) / 16 - 1));
const figHyperbola = plot({
  x: [-8, 8],
  y: [-4.6, 4.6],
  unit: 22,
  curves: [
    { f: hyp, from: 4, to: 8 },
    { f: (x) => -hyp(x), from: 4, to: 8 },
    { f: hyp, from: -8, to: -4 },
    { f: (x) => -hyp(x), from: -8, to: -4 },
  ],
  points: [
    { x: -5, y: 0, label: "F₁", dx: -6, dy: 16 },
    { x: 5, y: 0, label: "F₂", dx: -2, dy: 16 },
    { x: -4, y: 0, label: "−4", dx: 6, dy: -6 },
    { x: 4, y: 0, label: "4", dx: -12, dy: -6 },
  ],
});

// Parabol y² = 8x: p = 4, tiêu điểm F(2; 0), đường chuẩn x = −2.
const par = (x) => Math.sqrt(Math.max(0, 8 * x));
const figParabola = plot({
  x: [-5.4, 6.4],
  y: [-6.4, 6.4],
  unit: 20,
  curves: [
    { f: par, from: 0, to: 6.4 },
    { f: (x) => -par(x), from: 0, to: 6.4 },
  ],
  vlines: [-2],
  segments: [
    [-2, 4, 2, 4],
    [2, 4, 2, 0],
  ],
  points: [
    { x: 2, y: 0, label: "F(2; 0)", dx: 6, dy: 16 },
    { x: 2, y: 4, label: "M(2; 4)", dx: 8, dy: 18 },
  ],
  labels: [{ x: -2.2, y: -5.6, text: "x = −2", anchor: "end" }],
});

export default {
  title: "Ba đường conic",
  goals: [
    r`Nhận biết elip, hypebol, parabol qua định nghĩa hình học.`,
    r`Viết được phương trình chính tắc và tìm được các yếu tố cơ bản: tiêu điểm, tiêu cự, đỉnh, trục, đường chuẩn.`,
    r`Vận dụng vào bài toán thực tế: sân hình elip, chảo ăng-ten parabol.`,
  ],
  blocks: [
    { type: "heading", text: "Elip" },
    {
      type: "key",
      title: "Định nghĩa elip",
      text: r`Cho hai điểm cố định $F_1$, $F_2$ với $F_1F_2 = 2c$ ($c > 0$) và một số $a > c$. Elip là tập hợp các điểm $M$ sao cho $MF_1 + MF_2 = 2a$. $F_1$, $F_2$ là hai tiêu điểm, $2c$ là tiêu cự.`,
    },
    {
      type: "text",
      text: r`Cách vẽ elip bằng tay: đóng hai cái đinh tại $F_1$, $F_2$, buộc một sợi dây dài $2a$ vào hai đinh, dùng bút căng dây và đi một vòng. Tổng hai đoạn dây $MF_1 + MF_2$ luôn bằng độ dài sợi dây.`,
    },
    {
      type: "key",
      title: "Phương trình chính tắc của elip",
      text: r`$\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ với $a > b > 0$ và $b^2 = a^2 - c^2$. Tiêu điểm $F_1(-c; 0)$, $F_2(c; 0)$. Bốn đỉnh $(\pm a; 0)$, $(0; \pm b)$. Trục lớn dài $2a$, trục nhỏ dài $2b$.`,
    },
    { type: "figure", svg: figEllipse, caption: r`Elip $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$: $MF_1 + MF_2 = 10$ với mọi điểm $M$ trên elip.` },
    {
      type: "example",
      q: r`Cho elip $(E): \dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$. Tìm tiêu điểm, tiêu cự, độ dài các trục. Sau đó viết phương trình chính tắc của elip có trục lớn dài $10$ và tiêu cự $6$.`,
      steps: [
        r`$a^2 = 25$, $b^2 = 9$, nên $a = 5$, $b = 3$. $c^2 = a^2 - b^2 = 16$, nên $c = 4$.`,
        r`Tiêu điểm $F_1(-4; 0)$, $F_2(4; 0)$; tiêu cự $2c = 8$; trục lớn $2a = 10$, trục nhỏ $2b = 6$.`,
        r`Elip thứ hai: $2a = 10$, $2c = 6$, nên $a = 5$, $c = 3$.`,
        r`$b^2 = a^2 - c^2 = 25 - 9 = 16$.`,
        r`Phương trình: $\dfrac{x^2}{25} + \dfrac{y^2}{16} = 1$.`,
      ],
    },
    { type: "heading", text: "Hypebol" },
    {
      type: "key",
      title: "Định nghĩa và phương trình chính tắc",
      text: r`Cho $F_1F_2 = 2c$ và $0 < a < c$. Hypebol là tập hợp các điểm $M$ sao cho $|MF_1 - MF_2| = 2a$. Phương trình chính tắc: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ với $a > 0$, $b > 0$ và $b^2 = c^2 - a^2$. Tiêu điểm $F_1(-c; 0)$, $F_2(c; 0)$; hai đỉnh $(\pm a; 0)$.`,
    },
    {
      type: "text",
      text: r`Khác với elip: ở hypebol, $c^2 = a^2 + b^2$ (dấu cộng), nên $c$ lớn hơn cả $a$ và $b$. Hypebol có hai nhánh tách rời nhau.`,
    },
    { type: "figure", svg: figHyperbola, caption: r`Hypebol $\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1$: $a = 4$, $b = 3$, $c = \sqrt{16 + 9} = 5$; tiêu điểm $(\pm 5; 0)$, đỉnh $(\pm 4; 0)$.` },
    { type: "heading", text: "Parabol" },
    {
      type: "key",
      title: "Định nghĩa và phương trình chính tắc",
      text: r`Cho điểm $F$ và đường thẳng $\Delta$ không đi qua $F$. Parabol là tập hợp các điểm $M$ cách đều $F$ và $\Delta$: $MF = d(M, \Delta)$. $F$ là tiêu điểm, $\Delta$ là đường chuẩn. Phương trình chính tắc: $y^2 = 2px$ ($p > 0$), với tiêu điểm $F\left(\dfrac{p}{2}; 0\right)$ và đường chuẩn $x = -\dfrac{p}{2}$.`,
    },
    {
      type: "example",
      q: r`Cho parabol $(P): y^2 = 8x$. Tìm tiêu điểm, đường chuẩn và tính khoảng cách từ điểm $M(2; 4)$ của $(P)$ đến tiêu điểm.`,
      figure: figParabola,
      steps: [
        r`$2p = 8$, nên $p = 4$.`,
        r`Tiêu điểm $F(2; 0)$, đường chuẩn $\Delta: x = -2$.`,
        r`Kiểm tra $M \in (P)$: $4^2 = 16 = 8 \cdot 2$. Đúng.`,
        r`Theo định nghĩa, $MF = d(M, \Delta) = x_M + \dfrac{p}{2} = 2 + 2 = 4$.`,
      ],
    },
    {
      type: "text",
      text: r`Ứng dụng: mặt chảo ăng-ten, đèn pha ô tô có mặt cắt là parabol. Tia sóng song song với trục đi vào chảo sẽ phản xạ và hội tụ tại tiêu điểm, nên đầu thu sóng được đặt ở tiêu điểm.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Dùng nhầm hệ thức: elip có $b^2 = a^2 - c^2$, hypebol có $b^2 = c^2 - a^2$. Lấy $a^2$ làm $a$ (từ $\dfrac{x^2}{25}$ phải ra $a = 5$). Với parabol $y^2 = 2px$, tiêu điểm là $\left(\dfrac{p}{2}; 0\right)$, không phải $(p; 0)$ hay $(2p; 0)$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Các tiêu điểm của elip $\dfrac{x^2}{169} + \dfrac{y^2}{144} = 1$ là`,
      options: [r`$(\pm 13; 0)$`, r`$(0; \pm 5)$`, r`$(\pm 5; 0)$`, r`$(\pm 12; 0)$`],
      answer: 2,
      steps: [r`$a^2 = 169$, $b^2 = 144$.`, r`$c^2 = a^2 - b^2 = 25$, nên $c = 5$.`, r`Tiêu điểm nằm trên trục lớn (trục $Ox$): $(\pm 5; 0)$.`],
    },
    {
      kind: "choice",
      q: r`Parabol có phương trình chính tắc và có tiêu điểm $F(3; 0)$ là`,
      options: [r`$y^2 = 6x$`, r`$y^2 = 3x$`, r`$x^2 = 12y$`, r`$y^2 = 12x$`],
      answer: 3,
      steps: [r`Phương trình chính tắc $y^2 = 2px$ có tiêu điểm $\left(\dfrac{p}{2}; 0\right)$.`, r`$\dfrac{p}{2} = 3$, nên $p = 6$ và $2p = 12$.`, r`Phương trình: $y^2 = 12x$.`],
    },
    {
      kind: "choice",
      q: r`Điểm $M$ nằm trên elip $\dfrac{x^2}{25} + \dfrac{y^2}{16} = 1$ có $MF_1 = 3$, với $F_1$, $F_2$ là hai tiêu điểm. Khi đó $MF_2$ bằng`,
      options: [r`$7$`, r`$2$`, r`$13$`, r`$5$`],
      answer: 0,
      steps: [r`$a^2 = 25$, nên $a = 5$.`, r`Mọi điểm trên elip có $MF_1 + MF_2 = 2a = 10$.`, r`$MF_2 = 10 - 3 = 7$.`],
    },
    {
      kind: "tf",
      q: r`Cho hypebol $(H): \dfrac{x^2}{9} - \dfrac{y^2}{16} = 1$ với hai tiêu điểm $F_1$, $F_2$.`,
      statements: [
        { text: r`$c = \sqrt{7}$.`, answer: false, explain: r`Với hypebol, $c^2 = a^2 + b^2 = 9 + 16 = 25$, nên $c = 5$. Số $\sqrt{7}$ có được do dùng nhầm công thức của elip.` },
        { text: r`Tiêu cự của $(H)$ bằng $10$.`, answer: true, explain: r`$c = 5$, tiêu cự $2c = 10$.` },
        { text: r`Điểm $(3; 0)$ thuộc $(H)$.`, answer: true, explain: r`$\dfrac{3^2}{9} - \dfrac{0^2}{16} = 1$. Điểm $(3; 0)$ là một đỉnh của $(H)$.` },
        {
          text: r`Với mọi điểm $M$ thuộc $(H)$, $|MF_1 - MF_2| = 8$.`,
          answer: false,
          steps: [r`$a^2 = 9$, nên $a = 3$.`, r`Theo định nghĩa, $|MF_1 - MF_2| = 2a = 6$, không phải $8$. Mệnh đề sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một chảo ăng-ten có mặt cắt qua trục là một parabol. Miệng chảo rộng $120$ cm, chảo sâu $20$ cm. Đầu thu sóng đặt tại tiêu điểm. Đầu thu cách đáy chảo (đỉnh parabol) bao nhiêu xentimét?`,
      answer: "45",
      steps: [
        r`Đặt hệ trục: đỉnh parabol tại $O$, trục của chảo là $Ox$. Parabol có dạng $y^2 = 2px$.`,
        r`Mép miệng chảo cách trục $60$ cm và cách đỉnh $20$ cm theo trục: điểm $(20; 60)$ thuộc parabol.`,
        r`$60^2 = 2p \cdot 20 \Leftrightarrow 3600 = 40p$, nên $p = 90$.`,
        r`Tiêu điểm $F\left(\dfrac{p}{2}; 0\right) = (45; 0)$.`,
        r`Đầu thu cách đáy chảo $45$ cm.`,
      ],
    },
    {
      kind: "short",
      q: r`Một sân khấu ngoài trời có mặt sàn hình elip với trục lớn dài $120$ m, trục nhỏ dài $80$ m. Tính khoảng cách giữa hai tiêu điểm của elip (mét, làm tròn đến hàng phần mười).`,
      answer: "89,4",
      steps: [
        r`$2a = 120$, $2b = 80$, nên $a = 60$, $b = 40$.`,
        r`$c^2 = a^2 - b^2 = 3600 - 1600 = 2000$.`,
        r`$c = \sqrt{2000} \approx 44{,}72$.`,
        r`Khoảng cách giữa hai tiêu điểm: $2c \approx 89{,}44$. Làm tròn: $89{,}4$ m.`,
      ],
    },
  ],
};

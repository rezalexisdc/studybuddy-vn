// Đề thi thử tốt nghiệp THPT môn Toán, số 1 (90 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Hình vẽ: ../figures.js.
import { plot, bbt, solid } from "../figures.js";

const r = String.raw;
const cubic = (x) => x ** 3 - 3 * x ** 2 + 2;
const barrel = (x) => 4 - x ** 2 / 9;

export default {
  part1: [
    {
      q: r`Họ nguyên hàm của hàm số $f(x) = \sin x + 2x$ là`,
      options: [r`$\cos x + x^2 + C$`, r`$-\cos x + x^2 + C$`, r`$-\cos x + 2 + C$`, r`$\cos x + 2x^2 + C$`],
      answer: 1,
      explain: r`$\displaystyle\int \sin x\,dx = -\cos x + C$ và $\displaystyle\int 2x\,dx = x^2 + C$, nên họ nguyên hàm là $-\cos x + x^2 + C$.`,
    },
    {
      q: r`Cho hàm số bậc ba $y = f(x)$ có đồ thị như hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?`,
      figure: plot({
        x: [-1.7, 3.7],
        y: [-2.9, 3.3],
        unit: 44,
        curves: [{ f: cubic, from: -1.2, to: 3.2 }],
        segments: [[2, 0, 2, -2], [0, -2, 2, -2]],
        xticks: [[2, "above"]],
        yticks: [[2, "right"], -2],
      }),
      options: [r`$(-\infty; 0)$`, r`$(2; +\infty)$`, r`$(0; 2)$`, r`$(-2; 2)$`],
      answer: 2,
      explain: r`Trên khoảng $(0; 2)$ đồ thị đi xuống từ trái sang phải (từ điểm $(0; 2)$ xuống điểm $(2; -2)$), nên hàm số nghịch biến trên $(0; 2)$. Chú ý $(-2; 2)$ là khoảng giá trị của $y$, không phải của $x$.`,
    },
    {
      q: r`Cho hàm số $y = f(x)$ có bảng biến thiên như hình bên. Giá trị cực tiểu của hàm số đã cho bằng`,
      figure: bbt({ x: ["−∞", "−1", "2", "+∞"], d: ["+", "0", "−", "0", "+"], f: ["−∞", "4", "−5", "+∞"] }),
      options: [r`$-5$`, r`$2$`, r`$4$`, r`$-1$`],
      answer: 0,
      explain: r`$f'(x)$ đổi dấu từ âm sang dương tại $x = 2$ nên hàm số đạt cực tiểu tại $x = 2$ (điểm cực tiểu), và giá trị cực tiểu là $f(2) = -5$.`,
    },
    {
      q: r`Tiệm cận xiên của đồ thị hàm số $y = \dfrac{x^2 - 3x + 4}{x - 1}$ là đường thẳng`,
      options: [r`$y = x - 3$`, r`$y = x + 2$`, r`$y = x - 1$`, r`$y = x - 2$`],
      answer: 3,
      steps: [
        r`Chia tử cho mẫu: $x^2 - 3x + 4 = (x - 1)(x - 2) + 2$.`,
        r`Do đó $y = x - 2 + \dfrac{2}{x - 1}$.`,
        r`Vì $\lim\limits_{x \to \pm\infty} \dfrac{2}{x - 1} = 0$ nên tiệm cận xiên là $y = x - 2$.`,
      ],
    },
    {
      q: r`Cho cấp số nhân $(u_n)$ có $u_2 = 6$ và $u_5 = 48$. Công bội của cấp số nhân đã cho bằng`,
      options: [r`$2$`, r`$3$`, r`$8$`, r`$4$`],
      answer: 0,
      steps: [r`$u_5 = u_2 \cdot q^3$.`, r`$q^3 = \dfrac{48}{6} = 8$.`, r`Vậy $q = 2$.`],
    },
    {
      q: r`Tập nghiệm của bất phương trình $\log_{\frac{1}{2}} (x - 1) > -3$ là`,
      options: [r`$(9; +\infty)$`, r`$(-\infty; 9)$`, r`$(1; 9)$`, r`$(1; 7)$`],
      answer: 2,
      steps: [
        r`Điều kiện: $x - 1 > 0 \Leftrightarrow x > 1$.`,
        r`Cơ số $\dfrac{1}{2} < 1$ nên bất phương trình đổi chiều: $x - 1 < \left(\dfrac{1}{2}\right)^{-3} = 8$.`,
        r`Suy ra $x < 9$. Kết hợp điều kiện: $1 < x < 9$.`,
        r`Tập nghiệm là $(1; 9)$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, đường thẳng đi qua điểm $A(1; -2; 3)$ và có vectơ chỉ phương $\vec{u} = (2; 1; -1)$ có phương trình tham số là`,
      options: [
        r`$\begin{cases} x = 2 + t \\ y = 1 - 2t \\ z = -1 + 3t \end{cases}$`,
        r`$\begin{cases} x = 1 + 2t \\ y = -2 - t \\ z = 3 + t \end{cases}$`,
        r`$\begin{cases} x = 1 - 2t \\ y = 2 + t \\ z = 3 - t \end{cases}$`,
        r`$\begin{cases} x = 1 + 2t \\ y = -2 + t \\ z = 3 - t \end{cases}$`,
      ],
      answer: 3,
      explain: r`Đường thẳng qua $A(x_0; y_0; z_0)$ có vectơ chỉ phương $(a; b; c)$: $x = x_0 + at$, $y = y_0 + bt$, $z = z_0 + ct$. Thay $A(1; -2; 3)$ và $\vec{u} = (2; 1; -1)$.`,
    },
    {
      q: r`Trong không gian $Oxyz$, mặt cầu có tâm $I(1; 0; -2)$ và đi qua điểm $A(3; 2; -1)$ có phương trình là`,
      options: [
        r`$(x + 1)^2 + y^2 + (z - 2)^2 = 9$`,
        r`$(x - 1)^2 + y^2 + (z + 2)^2 = 9$`,
        r`$(x - 1)^2 + y^2 + (z + 2)^2 = 3$`,
        r`$(x - 3)^2 + (y - 2)^2 + (z + 1)^2 = 9$`,
      ],
      answer: 1,
      steps: [
        r`Bán kính: $R = IA = \sqrt{(3 - 1)^2 + (2 - 0)^2 + (-1 + 2)^2} = \sqrt{9} = 3$.`,
        r`Mặt cầu tâm $I(1; 0; -2)$, bán kính $R$: $(x - 1)^2 + y^2 + (z + 2)^2 = R^2$.`,
        r`Vậy phương trình là $(x - 1)^2 + y^2 + (z + 2)^2 = 9$.`,
      ],
    },
    {
      q: r`Diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = e^x$, trục hoành và hai đường thẳng $x = 0$, $x = \ln 3$ bằng`,
      options: [r`$2$`, r`$3$`, r`$\ln 3$`, r`$3 - \ln 3$`],
      answer: 0,
      steps: [
        r`Vì $e^x > 0$ nên $S = \displaystyle\int_0^{\ln 3} e^x\,dx$.`,
        r`$S = e^x \Big|_0^{\ln 3} = e^{\ln 3} - e^0$.`,
        r`$S = 3 - 1 = 2$.`,
      ],
    },
    {
      q: r`Thời gian chờ xe buýt của $20$ hành khách được ghi lại trong bảng dưới. Thời gian chờ trung bình của mẫu số liệu ghép nhóm này là bao nhiêu phút?`,
      table: {
        head: ["Thời gian (phút)", r`$[0; 10)$`, r`$[10; 20)$`, r`$[20; 30)$`, r`$[30; 40)$`],
        rows: [["Số hành khách", "2", "5", "8", "5"]],
      },
      options: [r`$20$`, r`$25$`, r`$22$`, r`$23$`],
      answer: 3,
      steps: [
        r`Giá trị đại diện của các nhóm: $5$; $15$; $25$; $35$.`,
        r`$\bar{x} = \dfrac{2 \cdot 5 + 5 \cdot 15 + 8 \cdot 25 + 5 \cdot 35}{20} = \dfrac{460}{20}$.`,
        r`Vậy $\bar{x} = 23$ (phút).`,
      ],
    },
    {
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$ (hình bên). Góc giữa hai đường thẳng $AC$ và $A'D$ bằng`,
      figure: solid({
        size: [270, 215],
        pts: { A: [40, 190], B: [170, 190], C: [230, 150], D: [100, 150], "A'": [40, 60], "B'": [170, 60], "C'": [230, 20], "D'": [100, 20] },
        edges: "A-B B-C A'-B' B'-C' C'-D' D'-A' A-A' B-B' C-C'",
        hidden: "A-D D-C D-D' A-C A'-D",
        labels: { A: "bl", B: "b", C: "r", D: "tl", "A'": "l", "B'": "br", "C'": "r", "D'": "t" },
      }),
      options: [r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`, r`$30^\circ$`],
      answer: 1,
      steps: [
        r`Ta có $A'D \parallel B'C$ nên góc giữa $AC$ và $A'D$ bằng góc giữa $AC$ và $B'C$.`,
        r`$AC$, $B'C$, $AB'$ đều là đường chéo của các mặt hình lập phương nên bằng nhau: tam giác $AB'C$ đều.`,
        r`Vậy góc cần tìm bằng $\widehat{ACB'} = 60^\circ$.`,
      ],
    },
    {
      q: r`Cho $A$ và $B$ là hai biến cố độc lập với $P(A) = 0{,}3$ và $P(B) = 0{,}5$. Xác suất $P(A \cup B)$ bằng`,
      options: [r`$0{,}8$`, r`$0{,}15$`, r`$0{,}65$`, r`$0{,}35$`],
      answer: 2,
      steps: [
        r`$A$, $B$ độc lập nên $P(AB) = P(A) \cdot P(B) = 0{,}3 \cdot 0{,}5 = 0{,}15$.`,
        r`Công thức cộng: $P(A \cup B) = P(A) + P(B) - P(AB)$.`,
        r`$P(A \cup B) = 0{,}3 + 0{,}5 - 0{,}15 = 0{,}65$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Cho hàm số $f(x) = x^2 - 8\ln x$ xác định trên khoảng $(0; +\infty)$.`,
      statements: [
        {
          text: r`$f'(x) = 2x - \dfrac{8}{x}$ với mọi $x > 0$.`,
          answer: true,
          explain: r`$(x^2)' = 2x$ và $(\ln x)' = \dfrac{1}{x}$.`,
        },
        {
          text: r`Hàm số đồng biến trên khoảng $(0; 2)$.`,
          answer: false,
          steps: [
            r`$f'(x) = 2x - \dfrac{8}{x} = \dfrac{2(x - 2)(x + 2)}{x}$.`,
            r`Với $0 < x < 2$: $x > 0$, $x + 2 > 0$, $x - 2 < 0$ nên $f'(x) < 0$.`,
            r`Hàm số nghịch biến trên $(0; 2)$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Giá trị cực tiểu của hàm số bằng $4 - 8\ln 2$.`,
          answer: true,
          steps: [
            r`$f'(x) = 0 \Leftrightarrow x = 2$ (vì $x > 0$).`,
            r`$f'(x) < 0$ trên $(0; 2)$ và $f'(x) > 0$ trên $(2; +\infty)$ nên hàm số đạt cực tiểu tại $x = 2$.`,
            r`$f(2) = 4 - 8\ln 2$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị lớn nhất của hàm số trên đoạn $[1; e]$ bằng $1$.`,
          answer: true,
          steps: [
            r`Trên $[1; e]$ hàm số nghịch biến trên $[1; 2]$ và đồng biến trên $[2; e]$, nên giá trị lớn nhất đạt tại một trong hai đầu mút.`,
            r`$f(1) = 1 - 8\ln 1 = 1$.`,
            r`$f(e) = e^2 - 8 \approx -0{,}61$.`,
            r`$f(1) > f(e)$ nên giá trị lớn nhất bằng $1$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một máy bơm bơm nước vào một bể đang cạn. Tại thời điểm $t$ phút kể từ lúc bắt đầu bơm ($0 \le t \le 8$), tốc độ bơm là $v(t) = -t^2 + 8t$ (lít/phút). Sau $8$ phút thì máy dừng.`,
      statements: [
        {
          text: r`Tại thời điểm $t = 2$ phút, tốc độ bơm là $12$ lít/phút.`,
          answer: true,
          explain: r`$v(2) = -4 + 16 = 12$ (lít/phút).`,
        },
        {
          text: r`Tốc độ bơm lớn nhất là $16$ lít/phút.`,
          answer: true,
          steps: [
            r`$v'(t) = -2t + 8 = 0 \Leftrightarrow t = 4$.`,
            r`$v'(t) > 0$ khi $t < 4$ và $v'(t) < 0$ khi $t > 4$ nên $v$ lớn nhất tại $t = 4$.`,
            r`$v(4) = -16 + 32 = 16$ (lít/phút). Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Tổng lượng nước máy bơm được trong $8$ phút nhỏ hơn $85$ lít.`,
          answer: false,
          steps: [
            r`Lượng nước bơm được là $\displaystyle\int_0^8 (-t^2 + 8t)\,dt$.`,
            r`$\displaystyle\int_0^8 (-t^2 + 8t)\,dt = \left(-\dfrac{t^3}{3} + 4t^2\right)\Big|_0^8 = -\dfrac{512}{3} + 256 = \dfrac{256}{3}$.`,
            r`$\dfrac{256}{3} \approx 85{,}3 > 85$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Sau $4$ phút đầu, lượng nước trong bể bằng đúng một nửa lượng nước khi máy dừng.`,
          answer: true,
          steps: [
            r`Lượng nước sau $4$ phút: $\displaystyle\int_0^4 (-t^2 + 8t)\,dt = \left(-\dfrac{t^3}{3} + 4t^2\right)\Big|_0^4 = -\dfrac{64}{3} + 64 = \dfrac{128}{3}$ (lít).`,
            r`Lượng nước khi máy dừng: $\dfrac{256}{3}$ (lít).`,
            r`$\dfrac{128}{3} = \dfrac{1}{2} \cdot \dfrac{256}{3}$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là kilômét, mặt đất là mặt phẳng $Oxy$), một đài ra đa đặt tại gốc toạ độ $O$ theo dõi được các vật thể cách nó không quá $65$ km. Một máy bay bay thẳng đều; $t$ phút sau khi ra đa bắt đầu phát hiện, máy bay ở vị trí $M(60 - 12t; -20 + 9t; 15)$.`,
      statements: [
        {
          text: r`Đường bay của máy bay có một vectơ chỉ phương là $\vec{u} = (-4; 3; 0)$.`,
          answer: true,
          explain: r`Các hệ số của $t$ cho vectơ chỉ phương $(-12; 9; 0) = 3 \cdot (-4; 3; 0)$.`,
        },
        {
          text: r`Tốc độ của máy bay là $720$ km/h.`,
          answer: false,
          steps: [
            r`Mỗi phút máy bay dịch chuyển theo vectơ $(-12; 9; 0)$.`,
            r`Quãng đường mỗi phút: $\sqrt{12^2 + 9^2 + 0^2} = 15$ (km).`,
            r`Tốc độ: $15 \cdot 60 = 900$ km/h, không phải $720$ km/h. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Khoảng cách ngắn nhất giữa máy bay và đài ra đa là $25$ km.`,
          answer: true,
          steps: [
            r`$OM^2 = (60 - 12t)^2 + (-20 + 9t)^2 + 15^2 = 225t^2 - 1800t + 4225$.`,
            r`Viết lại: $OM^2 = 225(t - 4)^2 + 625$.`,
            r`$OM^2$ nhỏ nhất bằng $625$ khi $t = 4$.`,
            r`Khoảng cách ngắn nhất: $\sqrt{625} = 25$ (km). Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Ra đa theo dõi được máy bay trong đúng $10$ phút.`,
          answer: false,
          steps: [
            r`Ra đa theo dõi được máy bay khi $OM \le 65 \Leftrightarrow OM^2 \le 4225$.`,
            r`$225t^2 - 1800t + 4225 \le 4225 \Leftrightarrow 225t(t - 8) \le 0 \Leftrightarrow 0 \le t \le 8$.`,
            r`Thời gian theo dõi được là $8$ phút, không phải $10$ phút. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Trong hộp thư của một công ty, $20\%$ số thư điện tử gửi đến là thư rác. Bộ lọc của công ty chặn được $95\%$ số thư rác, nhưng cũng chặn nhầm $3\%$ số thư bình thường. Chọn ngẫu nhiên một thư gửi đến.`,
      statements: [
        {
          text: r`Biết thư được chọn là thư rác, xác suất để nó bị chặn bằng $0{,}95$.`,
          answer: true,
          explain: r`Bộ lọc chặn được $95\%$ số thư rác.`,
        },
        {
          text: r`Xác suất để thư được chọn là thư bình thường và bị chặn bằng $0{,}024$.`,
          answer: true,
          steps: [
            r`Gọi $R$: "thư là thư rác", $C$: "thư bị chặn". $P(\overline{R}) = 0{,}8$ và $P(C \mid \overline{R}) = 0{,}03$.`,
            r`Công thức nhân: $P(\overline{R}C) = P(\overline{R}) \cdot P(C \mid \overline{R})$.`,
            r`$P(\overline{R}C) = 0{,}8 \cdot 0{,}03 = 0{,}024$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Xác suất để thư được chọn bị chặn bằng $0{,}22$.`,
          answer: false,
          steps: [
            r`Công thức xác suất toàn phần: $P(C) = P(R) \cdot P(C \mid R) + P(\overline{R}) \cdot P(C \mid \overline{R})$.`,
            r`$P(C) = 0{,}2 \cdot 0{,}95 + 0{,}8 \cdot 0{,}03 = 0{,}19 + 0{,}024$.`,
            r`$P(C) = 0{,}214 \ne 0{,}22$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Biết thư được chọn bị chặn, xác suất để nó đúng là thư rác lớn hơn $0{,}9$.`,
          answer: false,
          steps: [
            r`Công thức Bayes: $P(R \mid C) = \dfrac{P(R) \cdot P(C \mid R)}{P(C)}$.`,
            r`$P(R \mid C) = \dfrac{0{,}19}{0{,}214} \approx 0{,}888$.`,
            r`$0{,}888 < 0{,}9$. Mệnh đề sai.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = 3$, $AD = 4$; cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA = 4$. Tính khoảng cách giữa hai đường thẳng $AB$ và $SC$ (làm tròn kết quả đến hàng phần trăm).`,
      figure: solid({
        size: [310, 225],
        pts: { S: [90, 18], A: [90, 150], B: [40, 200], C: [240, 200], D: [290, 150] },
        edges: "SB SC SD BC CD",
        hidden: "SA AB AD",
        labels: { S: "t", A: "tl", B: "bl", C: "br", D: "r" },
      }),
      answer: "2,83",
      steps: [
        r`$AB \parallel CD$ nên $AB \parallel (SCD)$. Mặt phẳng $(SCD)$ chứa $SC$, do đó $d(AB, SC) = d(AB, (SCD)) = d(A, (SCD))$.`,
        r`$CD \perp AD$ và $CD \perp SA$ nên $CD \perp (SAD)$.`,
        r`Kẻ $AH \perp SD$ tại $H$. Vì $AH \subset (SAD)$ nên $AH \perp CD$, suy ra $AH \perp (SCD)$ và $d(A, (SCD)) = AH$.`,
        r`Tam giác $SAD$ vuông tại $A$ có $SA = AD = 4$: $AH = \dfrac{SA \cdot AD}{\sqrt{SA^2 + AD^2}} = \dfrac{16}{4\sqrt{2}} = 2\sqrt{2}$.`,
        r`$2\sqrt{2} \approx 2{,}83$.`,
      ],
    },
    {
      q: r`Một hòn đảo nằm ở vị trí $C$, cách điểm gần nhất $A$ trên bờ biển (thẳng) $3$ km. Trạm điện ở vị trí $B$ trên bờ, cách $A$ $8$ km. Người ta kéo đường dây điện từ $B$ dọc theo bờ đến một điểm $M$ nằm giữa $A$ và $B$, rồi đi ngầm dưới biển theo đường thẳng từ $M$ đến $C$. Chi phí cho mỗi kilômét dây trên bờ là $3$ tỉ đồng, dưới biển là $5$ tỉ đồng. Chi phí nhỏ nhất để kéo đường dây là bao nhiêu tỉ đồng?`,
      figure: solid({
        size: [320, 150],
        pts: { A: [40, 120], B: [290, 120], C: [40, 25], M: [112, 120] },
        edges: "A-B C-M",
        hidden: "A-C",
        dots: "A B C M",
        labels: { A: "b", B: "b", C: "t", M: "b" },
        marks: [{ at: [20, 78], text: "3 km" }, { at: [165, 142], text: "8 km" }, { at: [215, 60], text: "biển" }],
      }),
      answer: "36",
      steps: [
        r`Đặt $AM = x$ (km), $0 \le x \le 8$. Khi đó $MB = 8 - x$ và $CM = \sqrt{x^2 + 9}$.`,
        r`Chi phí: $f(x) = 5\sqrt{x^2 + 9} + 3(8 - x)$ (tỉ đồng).`,
        r`$f'(x) = \dfrac{5x}{\sqrt{x^2 + 9}} - 3$. $f'(x) = 0 \Leftrightarrow 5x = 3\sqrt{x^2 + 9} \Leftrightarrow 25x^2 = 9x^2 + 81 \Leftrightarrow x = \dfrac{9}{4}$ (vì $x \ge 0$).`,
        r`$f'(x) < 0$ khi $x < \dfrac{9}{4}$ và $f'(x) > 0$ khi $x > \dfrac{9}{4}$, nên $f$ nhỏ nhất tại $x = \dfrac{9}{4}$.`,
        r`$f\left(\dfrac{9}{4}\right) = 5 \cdot \dfrac{15}{4} + 3 \cdot \dfrac{23}{4} = \dfrac{75 + 69}{4} = 36$.`,
        r`Chi phí nhỏ nhất là $36$ tỉ đồng.`,
      ],
    },
    {
      q: r`Một thùng gỗ đựng nước mắm có dạng khối tròn xoay, tạo thành khi quay quanh trục $Ox$ hình phẳng giới hạn bởi parabol $y = 4 - \dfrac{x^2}{9}$, trục $Ox$ và hai đường thẳng $x = -3$, $x = 3$ (đơn vị trên mỗi trục là đềximét, hình bên). Thùng chứa được tối đa bao nhiêu lít (bỏ qua độ dày của gỗ, làm tròn kết quả đến hàng đơn vị)?`,
      figure: plot({
        x: [-4.2, 4.6],
        y: [-0.8, 4.8],
        unit: 34,
        curves: [{ f: barrel, from: -3, to: 3 }],
        fills: [{ f: barrel, from: -3, to: 3 }],
        segments: [[-3, 0, -3, 3], [3, 0, 3, 3]],
        xticks: [-3, 3],
        yticks: [[4, "right"]],
      }),
      answer: "255",
      steps: [
        r`Thể tích khối tròn xoay: $V = \pi \displaystyle\int_{-3}^{3} \left(4 - \dfrac{x^2}{9}\right)^2 dx$.`,
        r`Khai triển: $\left(4 - \dfrac{x^2}{9}\right)^2 = 16 - \dfrac{8x^2}{9} + \dfrac{x^4}{81}$.`,
        r`Hàm dưới dấu tích phân là hàm chẵn: $V = 2\pi \left(16x - \dfrac{8x^3}{27} + \dfrac{x^5}{405}\right)\Big|_0^3 = 2\pi \left(48 - 8 + \dfrac{3}{5}\right)$.`,
        r`$V = \dfrac{406\pi}{5} \approx 255{,}1$ (dm³).`,
        r`Vì $1$ dm³ $= 1$ lít nên thùng chứa được khoảng $255$ lít.`,
      ],
    },
    {
      q: r`Một hộp có $6$ viên bi đỏ và $4$ viên bi xanh. An lấy ngẫu nhiên đồng thời $2$ viên bi từ hộp (không trả lại), sau đó Bình lấy ngẫu nhiên $1$ viên bi trong số các viên còn lại. Biết rằng Bình lấy được bi đỏ, xác suất để An lấy được hai viên bi cùng màu là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "0,44",
      steps: [
        r`Gọi $A$: "An lấy được hai bi cùng màu", $B$: "Bình lấy được bi đỏ". Cần tính $P(A \mid B) = \dfrac{P(AB)}{P(B)}$.`,
        r`An lấy $2$ đỏ: xác suất $\dfrac{C_6^2}{C_{10}^2} = \dfrac{15}{45}$; khi đó còn $4$ đỏ trong $8$ viên nên Bình lấy được đỏ với xác suất $\dfrac{4}{8}$. Tích: $\dfrac{15}{45} \cdot \dfrac{4}{8} = \dfrac{1}{6}$.`,
        r`An lấy $2$ xanh: xác suất $\dfrac{C_4^2}{C_{10}^2} = \dfrac{6}{45}$; khi đó còn $6$ đỏ trong $8$ viên. Tích: $\dfrac{6}{45} \cdot \dfrac{6}{8} = \dfrac{1}{10}$. Vậy $P(AB) = \dfrac{1}{6} + \dfrac{1}{10} = \dfrac{4}{15}$.`,
        r`An lấy $1$ đỏ, $1$ xanh: xác suất $\dfrac{6 \cdot 4}{45} = \dfrac{24}{45}$; khi đó còn $5$ đỏ trong $8$ viên. Tích: $\dfrac{24}{45} \cdot \dfrac{5}{8} = \dfrac{1}{3}$.`,
        r`$P(B) = \dfrac{4}{15} + \dfrac{1}{3} = \dfrac{3}{5}$.`,
        r`$P(A \mid B) = \dfrac{4}{15} : \dfrac{3}{5} = \dfrac{4}{9} \approx 0{,}44$.`,
      ],
    },
    {
      q: r`Người ta lắp một tấm pin mặt trời phẳng trên sân thượng. Chọn hệ trục toạ độ $Oxyz$ sao cho mặt sân là mặt phẳng $Oxy$, đơn vị trên mỗi trục là mét. Tấm pin đi qua ba điểm $A(0; 0; 3)$, $B(4; 0; 2)$ và $C(0; 5; 1{,}5)$. Góc giữa tấm pin và mặt sân bằng bao nhiêu độ (làm tròn kết quả đến hàng phần mười)?`,
      answer: "21,3",
      steps: [
        r`$\overrightarrow{AB} = (4; 0; -1)$ và $\overrightarrow{AC} = (0; 5; -1{,}5)$.`,
        r`Một vectơ pháp tuyến của mặt phẳng chứa tấm pin: $\vec{n} = \left[\overrightarrow{AB}, \overrightarrow{AC}\right] = (0 \cdot (-1{,}5) - (-1) \cdot 5;\ (-1) \cdot 0 - 4 \cdot (-1{,}5);\ 4 \cdot 5 - 0 \cdot 0) = (5; 6; 20)$.`,
        r`Mặt sân $Oxy$ có vectơ pháp tuyến $\vec{k} = (0; 0; 1)$.`,
        r`Gọi $\alpha$ là góc giữa hai mặt phẳng: $\cos \alpha = \dfrac{|\vec{n} \cdot \vec{k}|}{|\vec{n}| \cdot |\vec{k}|} = \dfrac{20}{\sqrt{25 + 36 + 400}} = \dfrac{20}{\sqrt{461}}$.`,
        r`$\alpha \approx 21{,}3^\circ$.`,
      ],
    },
    {
      q: r`Anh Nam vay ngân hàng $500$ triệu đồng với lãi suất $0{,}8\%$ một tháng, tính trên số tiền còn nợ. Cuối mỗi tháng, sau khi ngân hàng tính lãi, anh trả $10$ triệu đồng (tháng cuối cùng có thể trả ít hơn). Sau ít nhất bao nhiêu tháng thì anh Nam trả hết nợ?`,
      answer: "65",
      steps: [
        r`Gọi $T_n$ (triệu đồng) là số tiền còn nợ sau $n$ tháng, $T_0 = 500$. Mỗi tháng: $T_{n+1} = 1{,}008 \cdot T_n - 10$.`,
        r`Áp dụng liên tiếp: $T_n = 500 \cdot 1{,}008^n - 10\left(1 + 1{,}008 + \dots + 1{,}008^{n-1}\right)$.`,
        r`Tổng của cấp số nhân: $1 + 1{,}008 + \dots + 1{,}008^{n-1} = \dfrac{1{,}008^n - 1}{0{,}008}$. Do đó $T_n = 500 \cdot 1{,}008^n - 1250\left(1{,}008^n - 1\right) = 1250 - 750 \cdot 1{,}008^n$.`,
        r`Hết nợ khi $T_n \le 0 \Leftrightarrow 1{,}008^n \ge \dfrac{5}{3} \Leftrightarrow n \ge \log_{1{,}008} \dfrac{5}{3} \approx 64{,}1$.`,
        r`$n$ là số nguyên nên cần ít nhất $65$ tháng.`,
      ],
    },
  ],
};

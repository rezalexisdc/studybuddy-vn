// Đề thi thử tốt nghiệp THPT môn Toán, số 3 (90 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Hình vẽ: ../figures.js.
import { plot, bbt, solid } from "../figures.js";

const r = String.raw;
const hyperbola = (x) => (2 * x + 1) / (x - 1);
const arch = (x) => 4 - (4 * x ** 2) / 9;

// Mặt cắt qua trục của khối nón nội tiếp mặt cầu (vẽ với R = 6, h = 9: 1 cm = 13 px).
const coneInSphere =
  `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="100" cy="100" r="78" stroke-width="1.2"/>` +
  `<path d="M100 22L32.5 139L167.5 139Z"/>` +
  `<path d="M100 22L100 139" stroke-dasharray="4 4" stroke-width="1"/>` +
  `<path d="M100 100L167.5 139" stroke-dasharray="4 4" stroke-width="1"/>` +
  `<circle cx="100" cy="100" r="2.5" fill="currentColor"/>` +
  `<text x="100" y="15" text-anchor="middle" fill="currentColor" stroke="none" font-style="italic">S</text>` +
  `<text x="92" y="104" text-anchor="end" fill="currentColor" stroke="none" font-style="italic">I</text>` +
  `<text x="100" y="155" text-anchor="middle" fill="currentColor" stroke="none" font-style="italic">H</text>` +
  `<text x="26" y="150" text-anchor="end" fill="currentColor" stroke="none" font-style="italic">A</text>` +
  `<text x="174" y="150" text-anchor="start" fill="currentColor" stroke="none" font-style="italic">B</text>` +
  `<text x="140" y="112" text-anchor="middle" fill="currentColor" stroke="none">6</text>` +
  `</svg>`;

export default {
  part1: [
    {
      q: r`Trên khoảng $\left(-\dfrac{\pi}{2}; \dfrac{\pi}{2}\right)$, họ nguyên hàm của hàm số $f(x) = \dfrac{1}{\cos^2 x} - 4x^3$ là`,
      options: [r`$-\tan x - x^4 + C$`, r`$\tan x - 12x^2 + C$`, r`$\tan x - x^4 + C$`, r`$\cot x - x^4 + C$`],
      answer: 2,
      explain: r`$\displaystyle\int \dfrac{1}{\cos^2 x}\,dx = \tan x + C$ và $\displaystyle\int 4x^3\,dx = x^4 + C$, nên họ nguyên hàm là $\tan x - x^4 + C$.`,
    },
    {
      q: r`Đường cong trong hình bên là đồ thị của hàm số nào dưới đây? (Hai đường nét đứt là các đường tiệm cận của đồ thị.)`,
      figure: plot({
        x: [-4, 6],
        y: [-3.4, 7.4],
        unit: 26,
        curves: [{ f: hyperbola, from: -4, to: 6 }],
        vlines: [1],
        hlines: [2],
        yticks: [[-1, "right"]],
        labels: [{ x: 1.25, y: -0.75, text: "1" }, { x: -0.3, y: 2.3, text: "2", anchor: "end" }],
      }),
      options: [r`$y = \dfrac{2x + 1}{x - 1}$`, r`$y = \dfrac{2x - 1}{x + 1}$`, r`$y = \dfrac{x + 2}{x - 1}$`, r`$y = \dfrac{2x + 1}{x + 1}$`],
      answer: 0,
      steps: [
        r`Đồ thị có tiệm cận đứng $x = 1$: mẫu số phải bằng $0$ tại $x = 1$, nên loại hai hàm số có mẫu $x + 1$.`,
        r`Đồ thị có tiệm cận ngang $y = 2$. Hàm số $y = \dfrac{x + 2}{x - 1}$ có tiệm cận ngang $y = 1$ nên bị loại.`,
        r`Hàm số $y = \dfrac{2x + 1}{x - 1}$ có tiệm cận đứng $x = 1$, tiệm cận ngang $y = 2$ và đồ thị cắt trục tung tại điểm $(0; -1)$, đúng với hình vẽ.`,
      ],
    },
    {
      q: r`Cho hàm số $y = f(x)$ liên tục trên $\mathbb{R}$ và có bảng biến thiên như hình bên. Số nghiệm thực của phương trình $f(x) = 2$ là`,
      figure: bbt({ x: ["−∞", "−2", "1", "+∞"], d: ["−", "0", "+", "0", "−"], f: ["+∞", "−3", "5", "−∞"] }),
      options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`],
      answer: 3,
      steps: [
        r`Số nghiệm của phương trình là số giao điểm của đồ thị $y = f(x)$ với đường thẳng $y = 2$.`,
        r`Trên $(-\infty; -2)$ hàm số giảm từ $+\infty$ xuống $-3$; trên $(-2; 1)$ tăng từ $-3$ lên $5$; trên $(1; +\infty)$ giảm từ $5$ xuống $-\infty$.`,
        r`Vì $-3 < 2 < 5$ nên trên mỗi khoảng đó đồ thị cắt đường thẳng $y = 2$ đúng một lần.`,
        r`Vậy phương trình có $3$ nghiệm.`,
      ],
    },
    {
      q: r`Cho cấp số cộng $(u_n)$ có $u_3 = 7$ và $u_7 = 19$. Tổng $10$ số hạng đầu của cấp số cộng đã cho bằng`,
      options: [r`$135$`, r`$145$`, r`$155$`, r`$290$`],
      answer: 1,
      steps: [
        r`$u_7 - u_3 = 4d = 12$ nên $d = 3$.`,
        r`$u_1 = u_3 - 2d = 7 - 6 = 1$.`,
        r`$u_{10} = u_1 + 9d = 28$.`,
        r`$S_{10} = \dfrac{10(u_1 + u_{10})}{2} = 5 \cdot 29 = 145$.`,
      ],
    },
    {
      q: r`Tổng tất cả các nghiệm của phương trình $4^x - 5 \cdot 2^x + 4 = 0$ bằng`,
      options: [r`$2$`, r`$5$`, r`$4$`, r`$0$`],
      answer: 0,
      steps: [
        r`Đặt $t = 2^x$ ($t > 0$). Phương trình trở thành $t^2 - 5t + 4 = 0$.`,
        r`$t = 1$ hoặc $t = 4$.`,
        r`$2^x = 1 \Leftrightarrow x = 0$; $2^x = 4 \Leftrightarrow x = 2$.`,
        r`Tổng các nghiệm: $0 + 2 = 2$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(2; 0; 0)$, $B(0; -3; 0)$ và $C(0; 0; 6)$ có phương trình là`,
      options: [r`$3x + 2y + z - 6 = 0$`, r`$2x - 3y + 6z - 1 = 0$`, r`$3x - 2y + z - 6 = 0$`, r`$3x - 2y + z + 6 = 0$`],
      answer: 2,
      steps: [
        r`Ba điểm nằm trên ba trục toạ độ nên dùng phương trình đoạn chắn: $\dfrac{x}{2} + \dfrac{y}{-3} + \dfrac{z}{6} = 1$.`,
        r`Nhân hai vế với $6$: $3x - 2y + z = 6$.`,
        r`Vậy phương trình là $3x - 2y + z - 6 = 0$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, đường thẳng đi qua điểm $M(2; -1; 4)$ và vuông góc với mặt phẳng $(P)\colon x - 3y + 2z + 1 = 0$ có phương trình là`,
      options: [
        r`$\dfrac{x + 2}{1} = \dfrac{y - 1}{-3} = \dfrac{z + 4}{2}$`,
        r`$\dfrac{x - 2}{1} = \dfrac{y + 1}{-3} = \dfrac{z - 4}{2}$`,
        r`$\dfrac{x - 1}{2} = \dfrac{y + 3}{-1} = \dfrac{z - 2}{4}$`,
        r`$\dfrac{x - 2}{1} = \dfrac{y + 1}{3} = \dfrac{z - 4}{2}$`,
      ],
      answer: 1,
      explain: r`Đường thẳng vuông góc với $(P)$ nên nhận vectơ pháp tuyến $\vec{n} = (1; -3; 2)$ của $(P)$ làm vectơ chỉ phương. Đường thẳng qua $M(2; -1; 4)$ nên có phương trình $\dfrac{x - 2}{1} = \dfrac{y + 1}{-3} = \dfrac{z - 4}{2}$.`,
    },
    {
      q: r`Giá trị của $\displaystyle\int_1^2 \left(3x^2 - \dfrac{2}{x}\right) dx$ bằng`,
      options: [r`$7 + 2\ln 2$`, r`$8 - 2\ln 2$`, r`$7 - \ln 2$`, r`$7 - 2\ln 2$`],
      answer: 3,
      steps: [
        r`Một nguyên hàm của $3x^2 - \dfrac{2}{x}$ trên $[1; 2]$ là $x^3 - 2\ln x$.`,
        r`$\displaystyle\int_1^2 \left(3x^2 - \dfrac{2}{x}\right) dx = \left(x^3 - 2\ln x\right)\Big|_1^2 = (8 - 2\ln 2) - (1 - 0)$.`,
        r`Kết quả: $7 - 2\ln 2$.`,
      ],
    },
    {
      q: r`Tốc độ của $40$ ô tô khi đi qua một điểm đo trên quốc lộ được ghi lại trong bảng dưới. Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm này bằng`,
      table: {
        head: ["Tốc độ (km/h)", r`$[40; 50)$`, r`$[50; 60)$`, r`$[60; 70)$`, r`$[70; 80)$`, r`$[80; 90)$`],
        rows: [["Số ô tô", "4", "8", "14", "10", "4"]],
      },
      options: [r`$57{,}5$`, r`$55$`, r`$52{,}5$`, r`$60$`],
      answer: 0,
      steps: [
        r`Cỡ mẫu $n = 40$ nên $\dfrac{n}{4} = 10$.`,
        r`Tần số tích luỹ: nhóm $[40; 50)$ là $4$, nhóm $[50; 60)$ là $12$. Vì $4 < 10 \le 12$ nên nhóm chứa $Q_1$ là $[50; 60)$.`,
        r`$Q_1 = 50 + \dfrac{10 - 4}{8} \cdot (60 - 50)$.`,
        r`$Q_1 = 50 + 7{,}5 = 57{,}5$.`,
      ],
    },
    {
      q: r`Cho hình chóp $S.ABC$ có $SA$ vuông góc với mặt phẳng $(ABC)$, tam giác $ABC$ vuông cân tại $B$ với $AB = BC = a$ và $SA = a\sqrt{2}$ (hình bên). Góc giữa đường thẳng $SC$ và mặt phẳng $(ABC)$ bằng`,
      figure: solid({
        size: [270, 215],
        pts: { S: [60, 22], A: [60, 160], B: [140, 198], C: [240, 160] },
        edges: "SA SB SC AB BC",
        hidden: "AC",
        labels: { S: "t", A: "l", B: "b", C: "r" },
      }),
      options: [r`$30^\circ$`, r`$60^\circ$`, r`$90^\circ$`, r`$45^\circ$`],
      answer: 3,
      steps: [
        r`$SA \perp (ABC)$ nên $AC$ là hình chiếu của $SC$ trên $(ABC)$. Góc cần tìm là $\widehat{SCA}$.`,
        r`Tam giác $ABC$ vuông cân tại $B$: $AC = \sqrt{a^2 + a^2} = a\sqrt{2}$.`,
        r`Tam giác $SAC$ vuông tại $A$: $\tan \widehat{SCA} = \dfrac{SA}{AC} = \dfrac{a\sqrt{2}}{a\sqrt{2}} = 1$.`,
        r`Vậy góc cần tìm bằng $45^\circ$.`,
      ],
    },
    {
      q: r`Gieo một con xúc xắc cân đối và đồng chất hai lần liên tiếp. Xác suất để tổng số chấm của hai lần gieo bằng $9$ là`,
      options: [r`$\dfrac{1}{12}$`, r`$\dfrac{1}{9}$`, r`$\dfrac{5}{36}$`, r`$\dfrac{1}{6}$`],
      answer: 1,
      steps: [
        r`Không gian mẫu có $6 \cdot 6 = 36$ kết quả đồng khả năng.`,
        r`Các kết quả có tổng bằng $9$: $(3; 6)$, $(4; 5)$, $(5; 4)$, $(6; 3)$. Có $4$ kết quả.`,
        r`Xác suất: $\dfrac{4}{36} = \dfrac{1}{9}$.`,
      ],
    },
    {
      q: r`Tiếp tuyến của đồ thị hàm số $y = x^3 - 2x$ tại điểm có hoành độ $x = 1$ có phương trình là`,
      options: [r`$y = x + 2$`, r`$y = -x$`, r`$y = x - 2$`, r`$y = 3x - 4$`],
      answer: 2,
      steps: [
        r`$y' = 3x^2 - 2$ nên hệ số góc của tiếp tuyến là $y'(1) = 1$.`,
        r`Tiếp điểm: $y(1) = 1 - 2 = -1$, tức là điểm $(1; -1)$.`,
        r`Phương trình tiếp tuyến: $y = 1 \cdot (x - 1) - 1 = x - 2$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Cho hàm số $f(x) = x + 2\cos x$ xét trên đoạn $[0; \pi]$.`,
      statements: [
        {
          text: r`$f'(x) = 1 - 2\sin x$.`,
          answer: true,
          explain: r`$(x)' = 1$ và $(\cos x)' = -\sin x$ nên $f'(x) = 1 - 2\sin x$.`,
        },
        {
          text: r`Hàm số đồng biến trên khoảng $\left(0; \dfrac{\pi}{2}\right)$.`,
          answer: false,
          steps: [
            r`$f'(x) = 0 \Leftrightarrow \sin x = \dfrac{1}{2}$. Trên $[0; \pi]$: $x = \dfrac{\pi}{6}$ hoặc $x = \dfrac{5\pi}{6}$.`,
            r`Với $\dfrac{\pi}{6} < x < \dfrac{\pi}{2}$ thì $\sin x > \dfrac{1}{2}$ nên $f'(x) < 0$.`,
            r`Hàm số nghịch biến trên $\left(\dfrac{\pi}{6}; \dfrac{\pi}{2}\right)$, nên không đồng biến trên cả khoảng $\left(0; \dfrac{\pi}{2}\right)$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Trên khoảng $(0; \pi)$, giá trị cực đại của hàm số bằng $\dfrac{\pi}{6} + \sqrt{3}$.`,
          answer: true,
          steps: [
            r`$f'(x) > 0$ khi $0 < x < \dfrac{\pi}{6}$ (vì $\sin x < \dfrac{1}{2}$) và $f'(x) < 0$ khi $\dfrac{\pi}{6} < x < \dfrac{5\pi}{6}$.`,
            r`$f'(x)$ đổi dấu từ dương sang âm tại $x = \dfrac{\pi}{6}$ nên hàm số đạt cực đại tại $x = \dfrac{\pi}{6}$.`,
            r`$f\left(\dfrac{\pi}{6}\right) = \dfrac{\pi}{6} + 2 \cdot \dfrac{\sqrt{3}}{2} = \dfrac{\pi}{6} + \sqrt{3}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị nhỏ nhất của hàm số trên đoạn $[0; \pi]$ bằng $\pi - 2$.`,
          answer: false,
          steps: [
            r`So sánh giá trị của $f$ tại hai đầu mút và tại các điểm $f'(x) = 0$: $x = \dfrac{\pi}{6}$, $x = \dfrac{5\pi}{6}$.`,
            r`$f(0) = 2$; $f\left(\dfrac{\pi}{6}\right) = \dfrac{\pi}{6} + \sqrt{3} \approx 2{,}26$; $f(\pi) = \pi - 2 \approx 1{,}14$.`,
            r`$f\left(\dfrac{5\pi}{6}\right) = \dfrac{5\pi}{6} - \sqrt{3} \approx 0{,}89$.`,
            r`Giá trị nhỏ nhất là $\dfrac{5\pi}{6} - \sqrt{3}$, nhỏ hơn $\pi - 2$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Trên một đoạn đường cao tốc thẳng, một xe tải chạy với vận tốc không đổi $22{,}5$ m/s. Đúng lúc xe tải đi ngang qua một ô tô đang đứng yên ở làn bên cạnh thì ô tô bắt đầu chạy cùng chiều. Trong $10$ giây đầu, vận tốc của ô tô là $v(t) = 6t - 0{,}3t^2$ (m/s), với $t$ là thời gian tính bằng giây kể từ lúc ô tô xuất phát. Từ giây thứ $10$ trở đi, ô tô giữ nguyên vận tốc đã đạt được.`,
      statements: [
        {
          text: r`Tại thời điểm $t = 5$ giây, hai xe có cùng vận tốc.`,
          answer: true,
          explain: r`$v(5) = 6 \cdot 5 - 0{,}3 \cdot 25 = 30 - 7{,}5 = 22{,}5$ (m/s), bằng vận tốc của xe tải.`,
        },
        {
          text: r`Trong $10$ giây đầu, ô tô đi được $200$ m.`,
          answer: true,
          steps: [
            r`Quãng đường ô tô đi được: $\displaystyle\int_0^{10} \left(6t - 0{,}3t^2\right) dt$.`,
            r`$\displaystyle\int_0^{10} \left(6t - 0{,}3t^2\right) dt = \left(3t^2 - 0{,}1t^3\right)\Big|_0^{10} = 300 - 100$.`,
            r`Ô tô đi được $200$ m. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Trong $10$ giây đầu, khoảng cách lớn nhất giữa hai xe là $25$ m.`,
          answer: false,
          steps: [
            r`Sau $t$ giây ($0 \le t \le 10$), xe tải đi được $22{,}5t$ (m), ô tô đi được $3t^2 - 0{,}1t^3$ (m).`,
            r`Khoảng cách giữa hai xe: $d(t) = 22{,}5t - 3t^2 + 0{,}1t^3$.`,
            r`$d'(t) = 22{,}5 - 6t + 0{,}3t^2 = 0{,}3(t - 5)(t - 15)$. Trên $[0; 10]$: $d'(t) = 0 \Leftrightarrow t = 5$.`,
            r`$d'(t) > 0$ khi $t < 5$ và $d'(t) < 0$ khi $5 < t \le 10$ nên $d$ lớn nhất tại $t = 5$.`,
            r`$d(5) = 112{,}5 - 75 + 12{,}5 = 50$ (m), không phải $25$ m. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Kể từ lúc xuất phát, ô tô cần hơn $14$ giây để đuổi kịp xe tải.`,
          answer: false,
          steps: [
            r`Tại $t = 10$: xe tải đã đi $225$ m, ô tô đã đi $200$ m, nên ô tô còn ở sau xe tải $25$ m (trong $10$ giây đầu ô tô chưa đuổi kịp vì $d(t) > 0$).`,
            r`Từ đó ô tô chạy đều với vận tốc $v(10) = 60 - 30 = 30$ (m/s).`,
            r`Mỗi giây ô tô rút ngắn được $30 - 22{,}5 = 7{,}5$ (m).`,
            r`Thời gian chạy thêm: $\dfrac{25}{7{,}5} = \dfrac{10}{3}$ (giây).`,
            r`Tổng thời gian: $10 + \dfrac{10}{3} \approx 13{,}3$ giây, ít hơn $14$ giây. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một căn phòng áp mái được mô hình hoá trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét). Sàn phòng là hình chữ nhật $OABC$ nằm trong mặt phẳng $Oxy$ với $A(4; 0; 0)$, $B(4; 6; 0)$, $C(0; 6; 0)$. Bốn bức tường thẳng đứng. Trần phòng là một mặt phẳng nghiêng đi qua ba điểm $M(0; 0; 3{,}5)$, $N(4; 0; 2{,}5)$ và $P(0; 6; 2)$ (hình bên).`,
      figure: solid({
        size: [320, 205],
        pts: { O: [84, 140], A: [24, 188], B: [240, 188], C: [300, 140], M: [84, 21], N: [24, 103], P: [300, 72], Q: [240, 154] },
        edges: "A-B A-N B-Q N-Q N-M M-P P-Q B-C C-P",
        hidden: "O-A O-C O-M",
        labels: { O: "tr", A: "bl", B: "b", C: "r", M: "t", N: "l", P: "r" },
      }),
      statements: [
        {
          text: r`$\vec{n} = (1; 1; -4)$ là một vectơ pháp tuyến của mặt phẳng chứa trần phòng.`,
          answer: false,
          steps: [
            r`$\overrightarrow{MN} = (4; 0; -1)$ và $\overrightarrow{MP} = (0; 6; -1{,}5)$.`,
            r`$\left[\overrightarrow{MN}, \overrightarrow{MP}\right] = (0 \cdot (-1{,}5) - (-1) \cdot 6;\ (-1) \cdot 0 - 4 \cdot (-1{,}5);\ 4 \cdot 6 - 0 \cdot 0) = (6; 6; 24)$.`,
            r`Các vectơ pháp tuyến của mặt trần cùng phương với $(6; 6; 24) = 6 \cdot (1; 1; 4)$.`,
            r`$(1; 1; -4)$ không cùng phương với $(1; 1; 4)$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Tại góc phòng phía trên điểm $B$, trần cao $1$ m so với sàn.`,
          answer: true,
          steps: [
            r`Mặt trần qua $M(0; 0; 3{,}5)$, có vectơ pháp tuyến $(1; 1; 4)$: $x + y + 4(z - 3{,}5) = 0 \Leftrightarrow x + y + 4z - 14 = 0$.`,
            r`Điểm của trần ở phía trên $B(4; 6; 0)$ có $x = 4$, $y = 6$: $4 + 6 + 4z - 14 = 0$.`,
            r`$z = 1$, tức là trần cao $1$ m. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Góc giữa trần phòng và sàn phòng lớn hơn $30^\circ$.`,
          answer: false,
          steps: [
            r`Mặt trần có vectơ pháp tuyến $\vec{n} = (1; 1; 4)$, mặt sàn $Oxy$ có vectơ pháp tuyến $\vec{k} = (0; 0; 1)$.`,
            r`$\cos \alpha = \dfrac{|\vec{n} \cdot \vec{k}|}{|\vec{n}| \cdot |\vec{k}|} = \dfrac{4}{\sqrt{1 + 1 + 16}} = \dfrac{4}{3\sqrt{2}} \approx 0{,}943$.`,
            r`$\alpha \approx 19{,}5^\circ < 30^\circ$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Một máy chiếu đặt tại điểm $I(2; 2; 1)$. Điểm trên trần phòng gần máy chiếu nhất cách sàn $\dfrac{7}{3}$ m.`,
          answer: true,
          steps: [
            r`Điểm trên mặt trần gần $I$ nhất là hình chiếu vuông góc $H$ của $I$ trên mặt phẳng $x + y + 4z - 14 = 0$.`,
            r`Đường thẳng qua $I$ vuông góc với mặt trần: $x = 2 + t$, $y = 2 + t$, $z = 1 + 4t$.`,
            r`Thay vào phương trình mặt trần: $(2 + t) + (2 + t) + 4(1 + 4t) - 14 = 0 \Leftrightarrow 18t - 6 = 0 \Leftrightarrow t = \dfrac{1}{3}$.`,
            r`$H\left(\dfrac{7}{3}; \dfrac{7}{3}; \dfrac{7}{3}\right)$. Điểm này nằm phía trên sàn phòng vì $0 \le \dfrac{7}{3} \le 4$ và $0 \le \dfrac{7}{3} \le 6$.`,
            r`Cao độ của $H$ là $\dfrac{7}{3}$ nên $H$ cách sàn $\dfrac{7}{3}$ m. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một trường THPT khảo sát $200$ học sinh lớp 12 về việc có đăng kí dự kì thi đánh giá năng lực hay không. Kết quả được cho trong bảng dưới. Chọn ngẫu nhiên một học sinh trong số $200$ học sinh này.`,
      table: {
        head: ["Giới tính", "Có đăng kí", "Không đăng kí"],
        rows: [["Nam", "48", "32"], ["Nữ", "84", "36"]],
      },
      statements: [
        {
          text: r`Xác suất để học sinh được chọn là nam bằng $0{,}4$.`,
          answer: true,
          explain: r`Có $48 + 32 = 80$ học sinh nam trong $200$ học sinh, nên xác suất là $\dfrac{80}{200} = 0{,}4$.`,
        },
        {
          text: r`Biết học sinh được chọn là nữ, xác suất để bạn ấy có đăng kí bằng $0{,}6$.`,
          answer: false,
          steps: [
            r`Số học sinh nữ: $84 + 36 = 120$.`,
            r`Trong đó có $84$ bạn đăng kí, nên xác suất cần tìm là $\dfrac{84}{120}$.`,
            r`$\dfrac{84}{120} = 0{,}7 \ne 0{,}6$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Biết học sinh được chọn có đăng kí, xác suất để bạn ấy là nam bằng $\dfrac{4}{11}$.`,
          answer: true,
          steps: [
            r`Số học sinh có đăng kí: $48 + 84 = 132$.`,
            r`Trong đó có $48$ bạn nam, nên xác suất cần tìm là $\dfrac{48}{132}$.`,
            r`$\dfrac{48}{132} = \dfrac{4}{11}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Chọn ngẫu nhiên đồng thời hai học sinh trong số các học sinh có đăng kí. Xác suất để hai bạn được chọn cùng giới tính lớn hơn $0{,}5$.`,
          answer: true,
          steps: [
            r`Có $132$ học sinh đăng kí ($48$ nam, $84$ nữ). Số cách chọn hai bạn: $C_{132}^2 = 8646$.`,
            r`Số cách chọn hai bạn nam: $C_{48}^2 = 1128$. Số cách chọn hai bạn nữ: $C_{84}^2 = 3486$.`,
            r`Xác suất hai bạn cùng giới tính: $\dfrac{1128 + 3486}{8646} = \dfrac{4614}{8646} \approx 0{,}534$.`,
            r`$0{,}534 > 0{,}5$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$, góc giữa mặt bên $(SCD)$ và mặt đáy bằng $60^\circ$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(SCD)$ (làm tròn kết quả đến hàng phần mười).`,
      figure: solid({
        size: [310, 225],
        pts: { S: [160, 20], A: [50, 200], B: [210, 200], C: [270, 150], D: [110, 150], O: [160, 175], M: [190, 150] },
        edges: "SA SB SC AB BC",
        hidden: "SD AD DC SO OM SM AC",
        dots: "O M",
        labels: { S: "t", A: "bl", B: "b", C: "r", D: "l", O: "b", M: "tr" },
      }),
      answer: "5,2",
      steps: [
        r`Gọi $O$ là tâm của đáy và $M$ là trung điểm của $CD$. Ta có $SO \perp (ABCD)$, $OM \perp CD$ và $SM \perp CD$, nên góc giữa $(SCD)$ và mặt đáy là $\widehat{SMO} = 60^\circ$, với $OM = 3$.`,
        r`Kẻ $OH \perp SM$ tại $H$. Vì $CD \perp OM$ và $CD \perp SO$ nên $CD \perp (SOM)$, suy ra $CD \perp OH$.`,
        r`$OH \perp SM$ và $OH \perp CD$ nên $OH \perp (SCD)$: $d(O, (SCD)) = OH$.`,
        r`Tam giác $OHM$ vuông tại $H$: $OH = OM \cdot \sin 60^\circ = \dfrac{3\sqrt{3}}{2}$.`,
        r`Đường thẳng $AO$ cắt $(SCD)$ tại $C$ và $AC = 2 \cdot OC$ nên $d(A, (SCD)) = 2 \cdot d(O, (SCD)) = 3\sqrt{3}$.`,
        r`$3\sqrt{3} \approx 5{,}2$.`,
      ],
    },
    {
      q: r`Từ một khối gỗ hình cầu bán kính $6$ cm, một người thợ tiện ra một khối nón có đỉnh và đường tròn đáy đều nằm trên mặt cầu (hình bên là mặt cắt đi qua trục của khối nón). Thể tích lớn nhất của khối nón đó là bao nhiêu centimét khối (làm tròn kết quả đến hàng đơn vị)? Biết khối nón có bán kính đáy $r$, chiều cao $h$ thì có thể tích $V = \dfrac{1}{3}\pi r^2 h$.`,
      figure: coneInSphere,
      answer: "268",
      steps: [
        r`Gọi $h$ (cm) là chiều cao $SH$ của khối nón, $0 < h < 12$. Tâm $I$ của mặt cầu nằm trên đường thẳng $SH$, $IS = 6$ nên $IH = |h - 6|$.`,
        r`Tam giác $IHB$ vuông tại $H$, $IB = 6$: $r^2 = HB^2 = 36 - (h - 6)^2 = 12h - h^2$.`,
        r`Thể tích: $V(h) = \dfrac{1}{3}\pi \left(12h - h^2\right) h = \dfrac{\pi}{3}\left(12h^2 - h^3\right)$.`,
        r`$V'(h) = \dfrac{\pi}{3}\left(24h - 3h^2\right) = \pi h(8 - h)$. Trên $(0; 12)$: $V'(h) = 0 \Leftrightarrow h = 8$.`,
        r`$V'(h) > 0$ khi $0 < h < 8$ và $V'(h) < 0$ khi $8 < h < 12$, nên $V$ lớn nhất tại $h = 8$.`,
        r`$V(8) = \dfrac{\pi}{3} \cdot 64 \cdot 4 = \dfrac{256\pi}{3} \approx 268$ (cm³).`,
      ],
    },
    {
      q: r`Một nhà kính trồng rau dài $12$ m. Tại vị trí cách đầu nhà $x$ mét ($0 \le x \le 12$), mặt cắt vuông góc với chiều dài của nhà là hình phẳng giới hạn bởi một parabol và mặt đất (hình bên): chân parabol rộng $6$ m, đỉnh parabol cao $h(x) = 3 + \dfrac{x(12 - x)}{18}$ (m). Thể tích phần không gian bên trong nhà kính là bao nhiêu mét khối?`,
      figure: plot({
        x: [-3.8, 3.8],
        y: [-1, 4.9],
        unit: 36,
        curves: [{ f: arch, from: -3, to: 3 }],
        fills: [{ f: arch, from: -3, to: 3 }],
        axisLabels: ["", ""],
        origin: false,
        labels: [{ x: 0.2, y: 4.25, text: "h(x)" }, { x: 0, y: -0.55, text: "6 m", anchor: "middle" }, { x: -3, y: -0.55, text: "−3", anchor: "middle" }, { x: 3, y: -0.55, text: "3", anchor: "middle" }],
      }),
      answer: "208",
      steps: [
        r`Xét một mặt cắt có đỉnh cao $h$. Chọn hệ trục có gốc ở chính giữa chân parabol, trục hoành nằm trên mặt đất. Parabol có đỉnh $(0; h)$ và đi qua $(\pm 3; 0)$ nên có phương trình $y = h\left(1 - \dfrac{u^2}{9}\right)$.`,
        r`Diện tích mặt cắt: $\displaystyle\int_{-3}^{3} h\left(1 - \dfrac{u^2}{9}\right) du = h\left(u - \dfrac{u^3}{27}\right)\Big|_{-3}^{3} = h(2 + 2) = 4h$.`,
        r`Vậy mặt cắt tại vị trí $x$ có diện tích $S(x) = 4h(x) = 12 + \dfrac{2}{9}\left(12x - x^2\right)$ (m²).`,
        r`Thể tích: $V = \displaystyle\int_0^{12} S(x)\,dx = \left[12x + \dfrac{2}{9}\left(6x^2 - \dfrac{x^3}{3}\right)\right]\Big|_0^{12}$.`,
        r`$V = 144 + \dfrac{2}{9}(864 - 576) = 144 + 64 = 208$.`,
        r`Thể tích bên trong nhà kính là $208$ m³.`,
      ],
    },
    {
      q: r`Một hộp có $20$ tấm thẻ được đánh số từ $1$ đến $20$. Rút ngẫu nhiên đồng thời $3$ tấm thẻ. Xác suất để tổng ba số ghi trên ba tấm thẻ chia hết cho $3$ là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "0,34",
      steps: [
        r`Số cách rút $3$ thẻ: $C_{20}^3 = 1140$.`,
        r`Chia các số từ $1$ đến $20$ theo số dư khi chia cho $3$: dư $0$ có $6$ số ($3, 6, \dots, 18$); dư $1$ có $7$ số ($1, 4, \dots, 19$); dư $2$ có $7$ số ($2, 5, \dots, 20$).`,
        r`Tổng ba số chia hết cho $3$ khi ba số có cùng số dư, hoặc ba số có ba số dư khác nhau ($0 + 1 + 2 = 3$).`,
        r`Cùng số dư: $C_6^3 + C_7^3 + C_7^3 = 20 + 35 + 35 = 90$ cách.`,
        r`Ba số dư khác nhau: $6 \cdot 7 \cdot 7 = 294$ cách.`,
        r`Xác suất: $\dfrac{90 + 294}{1140} = \dfrac{384}{1140} = \dfrac{32}{95} \approx 0{,}34$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét, trục $Oz$ hướng thẳng đứng lên trên), một sườn đồi phẳng nằm trong mặt phẳng $(P)\colon x + 2y + 5z - 20 = 0$. Tại điểm $A(4; 8; 0)$ trên sườn đồi, người ta dựng một cột đèn thẳng đứng cao $6$ m. Các tia nắng song song với nhau và cùng hướng với vectơ $\vec{u} = (-1; -2; -1)$. Bóng của cột đèn trên sườn đồi dài bao nhiêu mét (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "7,35",
      steps: [
        r`Cột đèn thẳng đứng, chân $A(4; 8; 0)$, cao $6$ m nên đỉnh cột là $B(4; 8; 6)$.`,
        r`Tia nắng đi qua $B$: $x = 4 - t$, $y = 8 - 2t$, $z = 6 - t$ ($t \ge 0$).`,
        r`Thay vào $(P)$: $(4 - t) + 2(8 - 2t) + 5(6 - t) - 20 = 0 \Leftrightarrow 30 - 10t = 0 \Leftrightarrow t = 3$.`,
        r`Bóng của đỉnh cột trên sườn đồi là điểm $B'(1; 2; 3)$.`,
        r`Chân cột $A$ nằm trên sườn đồi nên bóng của cột đèn là đoạn thẳng $AB'$, với $\overrightarrow{AB'} = (-3; -6; 3)$.`,
        r`$AB' = \sqrt{9 + 36 + 9} = \sqrt{54} = 3\sqrt{6} \approx 7{,}35$ (m).`,
      ],
    },
    {
      q: r`Một bệnh nhân mỗi ngày uống một viên thuốc chứa $200$ mg hoạt chất, vào cùng một giờ. Cứ sau mỗi $24$ giờ, cơ thể đào thải $60\%$ lượng hoạt chất đang có. Gọi $u_n$ (mg) là lượng hoạt chất trong cơ thể ngay sau khi uống viên thứ $n$. Kể từ viên thứ bao nhiêu thì $u_n$ vượt quá $333$ mg?`,
      answer: "8",
      steps: [
        r`Sau $24$ giờ còn lại $40\%$ lượng hoạt chất, rồi được cộng thêm $200$ mg: $u_1 = 200$ và $u_{n+1} = 0{,}4u_n + 200$.`,
        r`Áp dụng liên tiếp: $u_n = 200\left(1 + 0{,}4 + 0{,}4^2 + \dots + 0{,}4^{n-1}\right)$.`,
        r`Tổng của cấp số nhân: $u_n = 200 \cdot \dfrac{1 - 0{,}4^n}{1 - 0{,}4} = \dfrac{1000}{3}\left(1 - 0{,}4^n\right)$.`,
        r`$u_n > 333 \Leftrightarrow 1 - 0{,}4^n > 0{,}999 \Leftrightarrow 0{,}4^n < 0{,}001$.`,
        r`Vì cơ số $0{,}4 < 1$ nên $n > \log_{0{,}4} 0{,}001 \approx 7{,}54$.`,
        r`$n$ là số nguyên nên kể từ viên thứ $8$.`,
      ],
    },
  ],
};

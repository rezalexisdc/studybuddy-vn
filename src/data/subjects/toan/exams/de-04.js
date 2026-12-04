// Đề luyện thi tốt nghiệp THPT môn Toán, số 4. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Hình vẽ: ../figures.js.
import { plot, bbt, solid } from "../figures.js";

const r = String.raw;
const homographic = (x) => (2 * x + 1) / (x - 1);
const cubic = (x) => -(x ** 3) + 6 * x ** 2 - 9 * x + 3;
const speedUp = (t) => -0.75 * t ** 2 + 6 * t;

export default {
  part1: [
    {
      q: r`Họ nguyên hàm của hàm số $f(x) = 3^x$ là`,
      options: [r`$3^x \ln 3 + C$`, r`$\dfrac{3^x}{\ln 3} + C$`, r`$\dfrac{3^{x+1}}{x + 1} + C$`, r`$x \cdot 3^{x-1} + C$`],
      answer: 1,
      explain: r`Với $a > 0$, $a \ne 1$: $\displaystyle\int a^x\,dx = \dfrac{a^x}{\ln a} + C$. Ở đây $a = 3$.`,
    },
    {
      q: r`Cho hàm số $y = \dfrac{ax + b}{cx + d}$ có đồ thị như hình bên (hai đường nét đứt là hai đường tiệm cận). Tiệm cận ngang của đồ thị hàm số là đường thẳng`,
      figure: plot({
        x: [-3.6, 5.6],
        y: [-2.6, 6.6],
        unit: 30,
        curves: [
          { f: homographic, from: -3.6, to: 0.9 },
          { f: homographic, from: 1.1, to: 5.6 },
        ],
        vlines: [1],
        hlines: [2],
        labels: [
          { x: 1.15, y: -0.55, text: "1" },
          { x: -0.2, y: 2.2, text: "2", anchor: "end" },
        ],
      }),
      options: [r`$y = 1$`, r`$x = 2$`, r`$y = 2$`, r`$x = 1$`],
      answer: 2,
      explain: r`Khi $x \to \pm\infty$, đồ thị tiến sát đường nét đứt nằm ngang $y = 2$, nên tiệm cận ngang là $y = 2$. Đường nét đứt thẳng đứng $x = 1$ là tiệm cận đứng.`,
    },
    {
      q: r`Cho hàm số $y = f(x)$ có bảng biến thiên như hình bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?`,
      figure: bbt({ x: ["−∞", "−2", "1", "+∞"], d: ["−", "0", "+", "0", "−"], f: ["+∞", "−3", "5", "−∞"] }),
      options: [r`$(-\infty; -2)$`, r`$(-3; 5)$`, r`$(1; +\infty)$`, r`$(-2; 1)$`],
      answer: 3,
      explain: r`$f'(x) > 0$ trên khoảng $(-2; 1)$ nên hàm số đồng biến trên $(-2; 1)$. Chú ý $(-3; 5)$ là khoảng giá trị của $f(x)$, không phải của $x$.`,
    },
    {
      q: r`Giá trị nhỏ nhất của hàm số $y = x + \dfrac{4}{x}$ trên đoạn $[1; 4]$ bằng`,
      options: [r`$4$`, r`$5$`, r`$2$`, r`$3$`],
      answer: 0,
      steps: [
        r`$y' = 1 - \dfrac{4}{x^2} = \dfrac{x^2 - 4}{x^2}$.`,
        r`Trên đoạn $[1; 4]$: $y' = 0 \Leftrightarrow x = 2$.`,
        r`Tính giá trị: $y(1) = 5$, $y(2) = 2 + 2 = 4$, $y(4) = 4 + 1 = 5$.`,
        r`Số nhỏ nhất trong các giá trị trên là $4$. Vậy giá trị nhỏ nhất bằng $4$.`,
      ],
    },
    {
      q: r`Cho cấp số cộng $(u_n)$ có $u_1 = 5$ và công sai $d = 2$. Tổng $10$ số hạng đầu tiên của cấp số cộng đã cho bằng`,
      options: [r`$95$`, r`$230$`, r`$140$`, r`$115$`],
      answer: 2,
      steps: [
        r`Công thức: $S_n = \dfrac{n\left[2u_1 + (n - 1)d\right]}{2}$.`,
        r`Thay $n = 10$, $u_1 = 5$, $d = 2$: $S_{10} = \dfrac{10 \cdot (2 \cdot 5 + 9 \cdot 2)}{2} = 5 \cdot 28$.`,
        r`Vậy $S_{10} = 140$.`,
      ],
    },
    {
      q: r`Tập nghiệm của bất phương trình $\left(\dfrac{1}{3}\right)^x \ge 9$ là`,
      options: [r`$[-2; +\infty)$`, r`$(-\infty; -2]$`, r`$(-\infty; 2]$`, r`$[2; +\infty)$`],
      answer: 1,
      steps: [
        r`Viết $9 = \left(\dfrac{1}{3}\right)^{-2}$, bất phương trình thành $\left(\dfrac{1}{3}\right)^x \ge \left(\dfrac{1}{3}\right)^{-2}$.`,
        r`Cơ số $\dfrac{1}{3} < 1$ nên đổi chiều: $x \le -2$.`,
        r`Tập nghiệm là $(-\infty; -2]$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho đường thẳng $d\colon \begin{cases} x = 1 + 2t \\ y = -1 + t \\ z = 3 - t \end{cases}$. Điểm nào dưới đây thuộc đường thẳng $d$?`,
      options: [r`$M(3; 0; 2)$`, r`$N(2; 1; -1)$`, r`$P(1; -1; -3)$`, r`$Q(3; 0; 4)$`],
      answer: 0,
      explain: r`Với $t = 1$ ta được $x = 3$, $y = 0$, $z = 2$, nên $M(3; 0; 2)$ thuộc $d$. Điểm $N$ có toạ độ trùng với vectơ chỉ phương chứ không thuộc $d$; $P$ và $Q$ sai cao độ ($t = 0$ cho $z = 3$, $t = 1$ cho $z = 2$).`,
    },
    {
      q: r`Trong không gian $Oxyz$, cho hai vectơ $\vec{a} = (1; 2; 2)$ và $\vec{b} = (2; -1; 2)$. Côsin của góc giữa hai vectơ $\vec{a}$ và $\vec{b}$ bằng`,
      options: [r`$\dfrac{2}{3}$`, r`$\dfrac{2}{9}$`, r`$\dfrac{8}{9}$`, r`$\dfrac{4}{9}$`],
      answer: 3,
      steps: [
        r`Tích vô hướng: $\vec{a} \cdot \vec{b} = 1 \cdot 2 + 2 \cdot (-1) + 2 \cdot 2 = 4$.`,
        r`Độ dài: $|\vec{a}| = \sqrt{1 + 4 + 4} = 3$ và $|\vec{b}| = \sqrt{4 + 1 + 4} = 3$.`,
        r`$\cos\left(\vec{a}, \vec{b}\right) = \dfrac{\vec{a} \cdot \vec{b}}{|\vec{a}| \cdot |\vec{b}|} = \dfrac{4}{9}$.`,
      ],
    },
    {
      q: r`Giá trị của $\displaystyle\int_1^2 \left(2x + \dfrac{1}{x^2}\right)dx$ bằng`,
      options: [r`$\dfrac{7}{2}$`, r`$\dfrac{5}{2}$`, r`$3$`, r`$\dfrac{9}{2}$`],
      answer: 0,
      steps: [
        r`Một nguyên hàm của $2x + \dfrac{1}{x^2}$ là $x^2 - \dfrac{1}{x}$.`,
        r`$\displaystyle\int_1^2 \left(2x + \dfrac{1}{x^2}\right)dx = \left(x^2 - \dfrac{1}{x}\right)\Big|_1^2 = \left(4 - \dfrac{1}{2}\right) - (1 - 1)$.`,
        r`Kết quả bằng $\dfrac{7}{2}$.`,
      ],
    },
    {
      q: r`Khối lượng của $40$ quả xoài trong một thùng được cho trong bảng dưới. Mốt của mẫu số liệu ghép nhóm này bằng bao nhiêu gam?`,
      table: {
        head: ["Khối lượng (g)", r`$[250; 300)$`, r`$[300; 350)$`, r`$[350; 400)$`, r`$[400; 450)$`, r`$[450; 500)$`],
        rows: [["Số quả", "5", "9", "15", "6", "5"]],
      },
      options: [r`$375$`, r`$370$`, r`$380$`, r`$365$`],
      answer: 1,
      steps: [
        r`Nhóm có tần số lớn nhất là $[350; 400)$ (tần số $15$), độ dài nhóm $h = 50$. Tần số nhóm liền trước là $9$, nhóm liền sau là $6$.`,
        r`Công thức: $M_o = 350 + \dfrac{15 - 9}{(15 - 9) + (15 - 6)} \cdot 50$.`,
        r`$M_o = 350 + \dfrac{6}{15} \cdot 50 = 350 + 20 = 370$ (g).`,
      ],
    },
    {
      q: r`Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $B$ (hình bên). Đường thẳng nào dưới đây vuông góc với mặt phẳng $(ABB'A')$?`,
      figure: solid({
        size: [270, 225],
        pts: { A: [40, 170], B: [120, 202], C: [230, 170], "A'": [40, 40], "B'": [120, 72], "C'": [230, 40] },
        edges: "A-B B-C A-A' B-B' C-C' A'-B' B'-C' A'-C'",
        hidden: "A-C",
        labels: { A: "l", B: "b", C: "r", "A'": "tl", "B'": "br", "C'": "tr" },
      }),
      options: [r`$AC$`, r`$A'C$`, r`$BC$`, r`$B'C$`],
      answer: 2,
      explain: r`$BC \perp AB$ (tam giác $ABC$ vuông tại $B$) và $BC \perp BB'$ (lăng trụ đứng nên $BB'$ vuông góc với đáy). $AB$ và $BB'$ cắt nhau và cùng nằm trong $(ABB'A')$, nên $BC \perp (ABB'A')$.`,
    },
    {
      q: r`Phương trình tiếp tuyến của đồ thị hàm số $y = x^3 - 2x$ tại điểm có hoành độ $x = 1$ là`,
      options: [r`$y = x$`, r`$y = -x$`, r`$y = x + 2$`, r`$y = x - 2$`],
      answer: 3,
      steps: [
        r`Tung độ tiếp điểm: $y(1) = 1 - 2 = -1$.`,
        r`$y' = 3x^2 - 2$ nên hệ số góc của tiếp tuyến là $y'(1) = 1$.`,
        r`Tiếp tuyến: $y = 1 \cdot (x - 1) + (-1)$.`,
        r`Vậy $y = x - 2$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Cho hàm số bậc ba $y = f(x)$ có đồ thị như hình bên. Đồ thị có hai điểm cực trị là $(1; -1)$ và $(3; 3)$.`,
      figure: plot({
        x: [-0.9, 4.9],
        y: [-1.9, 3.9],
        unit: 44,
        curves: [{ f: cubic, from: -0.2, to: 4.3 }],
        segments: [[1, 0, 1, -1], [0, -1, 1, -1], [3, 0, 3, 3], [0, 3, 3, 3]],
        xticks: [[1, "above"], 3],
        yticks: [3, -1],
      }),
      statements: [
        {
          text: r`Hàm số đồng biến trên khoảng $(-1; 3)$.`,
          answer: false,
          explain: r`Trên khoảng $(-1; 1)$ đồ thị đi xuống nên hàm số nghịch biến ở đó. Hàm số chỉ đồng biến trên khoảng $(1; 3)$. Chú ý $(-1; 3)$ là khoảng giá trị của $y$ giữa hai điểm cực trị, không phải của $x$.`,
        },
        {
          text: r`Hàm số đạt cực tiểu tại $x = 1$ và giá trị cực tiểu bằng $-1$.`,
          answer: true,
          explain: r`Tại điểm $(1; -1)$ đồ thị đổi từ đi xuống sang đi lên, nên hàm số đạt cực tiểu tại $x = 1$, giá trị cực tiểu là $f(1) = -1$.`,
        },
        {
          text: r`$f(x) = -x^3 + 6x^2 - 9x + 3$.`,
          answer: true,
          steps: [
            r`Hàm số đạt cực trị tại $x = 1$ và $x = 3$ nên $f'(x) = k(x - 1)(x - 3) = k(x^2 - 4x + 3)$.`,
            r`Lấy nguyên hàm: $f(x) = k\left(\dfrac{x^3}{3} - 2x^2 + 3x\right) + d$.`,
            r`$f(3) = 3$: $k(9 - 18 + 9) + d = 3$ nên $d = 3$.`,
            r`$f(1) = -1$: $k\left(\dfrac{1}{3} - 2 + 3\right) + 3 = -1$ nên $\dfrac{4k}{3} = -4$, tức là $k = -3$.`,
            r`$f(x) = -3\left(\dfrac{x^3}{3} - 2x^2 + 3x\right) + 3 = -x^3 + 6x^2 - 9x + 3$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị nhỏ nhất của hàm số trên đoạn $[0; 5]$ bằng $-1$.`,
          answer: false,
          steps: [
            r`Theo ý trước, $f(x) = -x^3 + 6x^2 - 9x + 3$. Trên đoạn $[0; 5]$, $f'(x) = 0$ tại $x = 1$ và $x = 3$.`,
            r`$f(0) = 3$, $f(1) = -1$, $f(3) = 3$.`,
            r`$f(5) = -125 + 150 - 45 + 3 = -17$.`,
            r`Giá trị nhỏ nhất trên $[0; 5]$ là $-17$ (tại $x = 5$), không phải $-1$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Lúc $6$ giờ sáng, nhiệt độ trong một nhà kính trồng rau là $18\,^\circ\mathrm{C}$. Gọi $T(t)$ ($^\circ\mathrm{C}$) là nhiệt độ trong nhà kính sau $t$ giờ kể từ $6$ giờ sáng ($0 \le t \le 12$). Tốc độ thay đổi nhiệt độ là $T'(t) = \dfrac{3}{16}\,t(8 - t)$ ($^\circ\mathrm{C}$/giờ).`,
      statements: [
        {
          text: r`Lúc $8$ giờ sáng, nhiệt độ trong nhà kính đang tăng với tốc độ $2{,}25\,^\circ\mathrm{C}$/giờ.`,
          answer: true,
          explain: r`$8$ giờ sáng ứng với $t = 2$: $T'(2) = \dfrac{3}{16} \cdot 2 \cdot 6 = \dfrac{36}{16} = 2{,}25 > 0$.`,
        },
        {
          text: r`Nhiệt độ trong nhà kính đạt cao nhất lúc $14$ giờ.`,
          answer: true,
          steps: [
            r`$T'(t) = 0 \Leftrightarrow t = 0$ hoặc $t = 8$.`,
            r`$T'(t) > 0$ khi $0 < t < 8$ và $T'(t) < 0$ khi $8 < t \le 12$.`,
            r`Nhiệt độ tăng đến $t = 8$ rồi giảm, nên cao nhất tại $t = 8$, tức là lúc $6 + 8 = 14$ giờ. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Nhiệt độ cao nhất trong nhà kính là $36\,^\circ\mathrm{C}$.`,
          answer: false,
          steps: [
            r`Nhiệt độ cao nhất là $T(8) = T(0) + \displaystyle\int_0^8 T'(t)\,dt$.`,
            r`$\displaystyle\int_0^8 \dfrac{3}{16}\left(8t - t^2\right)dt = \dfrac{3}{16}\left(4t^2 - \dfrac{t^3}{3}\right)\Big|_0^8 = \dfrac{3}{16}\left(256 - \dfrac{512}{3}\right) = \dfrac{3}{16} \cdot \dfrac{256}{3} = 16$.`,
            r`$T(8) = 18 + 16 = 34$ ($^\circ\mathrm{C}$), không phải $36\,^\circ\mathrm{C}$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Từ $10$ giờ đến $14$ giờ, nhiệt độ trong nhà kính tăng thêm $10\,^\circ\mathrm{C}$.`,
          answer: false,
          steps: [
            r`$10$ giờ ứng với $t = 4$, $14$ giờ ứng với $t = 8$. Độ tăng nhiệt độ là $T(8) - T(4) = \displaystyle\int_4^8 T'(t)\,dt$.`,
            r`$\displaystyle\int_4^8 \dfrac{3}{16}\left(8t - t^2\right)dt = \dfrac{3}{16}\left(4t^2 - \dfrac{t^3}{3}\right)\Big|_4^8$.`,
            r`Tại $t = 8$: $256 - \dfrac{512}{3} = \dfrac{256}{3}$. Tại $t = 4$: $64 - \dfrac{64}{3} = \dfrac{128}{3}$.`,
            r`$\dfrac{3}{16}\left(\dfrac{256}{3} - \dfrac{128}{3}\right) = \dfrac{3}{16} \cdot \dfrac{128}{3} = 8$.`,
            r`Nhiệt độ chỉ tăng thêm $8\,^\circ\mathrm{C}$, không phải $10\,^\circ\mathrm{C}$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Trong một nhà máy, người ta chọn hệ trục toạ độ $Oxyz$ sao cho mặt đất là mặt phẳng $Oxy$, đơn vị trên mỗi trục là mét. Một bồn chứa khí hình cầu có tâm $I(4; 3; 6)$ và bán kính $5$ m. Gọi $(S)$ là mặt cầu ứng với vỏ bồn (bỏ qua độ dày của vỏ).`,
      statements: [
        {
          text: r`Mặt cầu $(S)$ có phương trình $(x - 4)^2 + (y - 3)^2 + (z - 6)^2 = 25$.`,
          answer: true,
          explain: r`Mặt cầu tâm $(a; b; c)$, bán kính $R$ có phương trình $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$. Ở đây tâm $I(4; 3; 6)$ và $R^2 = 5^2 = 25$.`,
        },
        {
          text: r`Điểm $A(7; 5; 9)$ nằm bên ngoài bồn chứa.`,
          answer: false,
          steps: [
            r`$IA^2 = (7 - 4)^2 + (5 - 3)^2 + (9 - 6)^2 = 9 + 4 + 9 = 22$.`,
            r`$R^2 = 25$, nên $IA^2 < R^2$, tức là $IA < R$.`,
            r`Điểm $A$ nằm bên trong bồn chứa, không phải bên ngoài. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Một sàn thao tác nằm ngang ở độ cao $9$ m (thuộc mặt phẳng $z = 9$) cắt mặt cầu $(S)$ theo một đường tròn có bán kính $4$ m.`,
          answer: true,
          steps: [
            r`Khoảng cách từ tâm $I(4; 3; 6)$ đến mặt phẳng $z = 9$: $d = |6 - 9| = 3$.`,
            r`$d = 3 < R = 5$ nên mặt phẳng cắt mặt cầu theo một đường tròn có bán kính $r = \sqrt{R^2 - d^2}$.`,
            r`$r = \sqrt{25 - 9} = 4$ (m). Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Một tấm chắn phẳng tiếp xúc với vỏ bồn tại điểm $M(1; 3; 2)$. Tấm chắn nằm trong mặt phẳng có phương trình $3x + 4z - 11 = 0$.`,
          answer: true,
          steps: [
            r`Kiểm tra $M$ thuộc $(S)$: $(1 - 4)^2 + (3 - 3)^2 + (2 - 6)^2 = 9 + 0 + 16 = 25$.`,
            r`Mặt phẳng tiếp xúc với $(S)$ tại $M$ đi qua $M$ và vuông góc với $IM$, nên nhận $\overrightarrow{IM} = (-3; 0; -4)$ làm vectơ pháp tuyến.`,
            r`Phương trình: $-3(x - 1) + 0(y - 3) - 4(z - 2) = 0 \Leftrightarrow -3x - 4z + 11 = 0$.`,
            r`Nhân hai vế với $-1$: $3x + 4z - 11 = 0$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một vườn ươm đo chiều cao của $40$ cây giống sau $6$ tuần gieo hạt và ghi lại trong bảng sau.`,
      table: {
        head: ["Chiều cao (cm)", r`$[10; 14)$`, r`$[14; 18)$`, r`$[18; 22)$`, r`$[22; 26)$`, r`$[26; 30)$`],
        rows: [["Số cây", "4", "10", "14", "8", "4"]],
      },
      statements: [
        {
          text: r`Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm là $Q_1 = 16{,}4$.`,
          answer: true,
          steps: [
            r`$n = 40$ nên $\dfrac{n}{4} = 10$. Tần số tích luỹ của các nhóm: $4$; $14$; $28$; $36$; $40$.`,
            r`Vì $4 < 10 \le 14$ nên nhóm chứa $Q_1$ là $[14; 18)$, có tần số $10$, độ dài $4$; tần số tích luỹ của nhóm liền trước là $4$.`,
            r`$Q_1 = 14 + \dfrac{10 - 4}{10} \cdot 4 = 14 + 2{,}4 = 16{,}4$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Khoảng tứ phân vị của mẫu số liệu ghép nhóm bằng $8$.`,
          answer: false,
          steps: [
            r`$\dfrac{3n}{4} = 30$. Vì $28 < 30 \le 36$ nên nhóm chứa $Q_3$ là $[22; 26)$, có tần số $8$; tần số tích luỹ của nhóm liền trước là $28$.`,
            r`$Q_3 = 22 + \dfrac{30 - 28}{8} \cdot 4 = 22 + 1 = 23$.`,
            r`$\Delta_Q = Q_3 - Q_1 = 23 - 16{,}4 = 6{,}6$.`,
            r`$6{,}6 \ne 8$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Phương sai của mẫu số liệu ghép nhóm bằng $19{,}96$.`,
          answer: true,
          steps: [
            r`Giá trị đại diện của các nhóm: $12$; $16$; $20$; $24$; $28$.`,
            r`Số trung bình: $\bar{x} = \dfrac{4 \cdot 12 + 10 \cdot 16 + 14 \cdot 20 + 8 \cdot 24 + 4 \cdot 28}{40} = \dfrac{792}{40} = 19{,}8$.`,
            r`Trung bình của các bình phương: $\dfrac{4 \cdot 12^2 + 10 \cdot 16^2 + 14 \cdot 20^2 + 8 \cdot 24^2 + 4 \cdot 28^2}{40} = \dfrac{16\,480}{40} = 412$.`,
            r`$s^2 = 412 - 19{,}8^2 = 412 - 392{,}04 = 19{,}96$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Người ta đo thêm một cây giống cao $31$ cm. So với mẫu số liệu trên, chiều cao này là giá trị ngoại lệ.`,
          answer: false,
          steps: [
            r`Giá trị $x$ là ngoại lệ nếu $x > Q_3 + 1{,}5\Delta_Q$ hoặc $x < Q_1 - 1{,}5\Delta_Q$.`,
            r`Với $Q_1 = 16{,}4$, $Q_3 = 23$, $\Delta_Q = 6{,}6$: $Q_3 + 1{,}5\Delta_Q = 23 + 9{,}9 = 32{,}9$ và $Q_1 - 1{,}5\Delta_Q = 16{,}4 - 9{,}9 = 6{,}5$.`,
            r`$6{,}5 \le 31 \le 32{,}9$ nên $31$ cm không phải là giá trị ngoại lệ. Mệnh đề sai.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $4$, cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA = 3$. Góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ bằng bao nhiêu độ (làm tròn kết quả đến hàng phần mười)?`,
      figure: solid({
        size: [300, 225],
        pts: { S: [100, 18], A: [100, 150], B: [40, 200], C: [220, 200], D: [280, 150] },
        edges: "SB SC SD BC CD",
        hidden: "SA AB AD",
        labels: { S: "t", A: "tl", B: "bl", C: "br", D: "r" },
      }),
      answer: "38,7",
      steps: [
        r`$BC \perp AB$ (đáy là hình vuông) và $BC \perp SA$ (vì $SA$ vuông góc với đáy), nên $BC \perp (SAB)$.`,
        r`Do đó $B$ là hình chiếu của $C$ trên $(SAB)$, và $SB$ là hình chiếu của $SC$ trên $(SAB)$. Góc cần tìm là $\widehat{CSB}$.`,
        r`Tam giác $SAB$ vuông tại $A$: $SB = \sqrt{SA^2 + AB^2} = \sqrt{9 + 16} = 5$.`,
        r`Tam giác $SBC$ vuông tại $B$: $\tan \widehat{CSB} = \dfrac{BC}{SB} = \dfrac{4}{5}$.`,
        r`$\widehat{CSB} \approx 38{,}7^\circ$.`,
      ],
    },
    {
      q: r`Từ một tấm tôn hình chữ nhật rộng $60$ cm, người ta gập hai mép dọc lên, mỗi mép rộng $20$ cm, để làm một máng dẫn nước. Mặt cắt ngang của máng là hình thang cân $ABCD$ có đáy nhỏ $BC = 20$ cm và hai cạnh bên $AB = CD = 20$ cm (hình bên). Diện tích mặt cắt ngang lớn nhất của máng là bao nhiêu centimét vuông (làm tròn kết quả đến hàng đơn vị)?`,
      figure: solid({
        size: [320, 175],
        pts: { A: [40, 34], D: [280, 34], B: [100, 138], C: [220, 138], H: [100, 34] },
        edges: "A-B B-C C-D",
        hidden: "A-D B-H",
        labels: { A: "tl", D: "tr", B: "bl", C: "br", H: "t" },
        marks: [{ at: [160, 158], text: "20 cm" }, { at: [42, 96], text: "20 cm" }, { at: [279, 96], text: "20 cm" }, { at: [70, 50], text: "x" }],
      }),
      answer: "520",
      steps: [
        r`Kẻ $BH \perp AD$ tại $H$ và đặt $AH = x$ (cm), $0 \le x < 20$. Khi đó $AD = 20 + 2x$ và chiều cao $BH = \sqrt{400 - x^2}$.`,
        r`Diện tích hình thang: $S(x) = \dfrac{(AD + BC) \cdot BH}{2} = \dfrac{(40 + 2x)\sqrt{400 - x^2}}{2} = (20 + x)\sqrt{400 - x^2}$.`,
        r`$S'(x) = \sqrt{400 - x^2} - \dfrac{x(20 + x)}{\sqrt{400 - x^2}} = \dfrac{400 - 20x - 2x^2}{\sqrt{400 - x^2}}$.`,
        r`$S'(x) = 0 \Leftrightarrow x^2 + 10x - 200 = 0 \Leftrightarrow x = 10$ (loại $x = -20$).`,
        r`$S'(x) > 0$ khi $0 \le x < 10$ và $S'(x) < 0$ khi $10 < x < 20$, nên $S$ lớn nhất tại $x = 10$.`,
        r`$S(10) = 30\sqrt{300} = 300\sqrt{3} \approx 520$ (cm²).`,
      ],
    },
    {
      q: r`Một xe điện xuất phát từ trạng thái đứng yên và chạy trên một đoạn đường thẳng trong $14$ giây. Đồ thị vận tốc $v$ (m/s) theo thời gian $t$ (giây) của xe như hình bên: trong $4$ giây đầu là một phần của parabol có đỉnh $I(4; 12)$ và đi qua gốc toạ độ, sau đó là hai đoạn thẳng. Quãng đường xe đi được trong $14$ giây đó là bao nhiêu mét?`,
      figure: plot({
        x: [-1, 15.6],
        y: [-2.2, 14.6],
        unitX: 17,
        unitY: 13,
        curves: [
          { f: speedUp, from: 0, to: 4 },
          { f: () => 12, from: 4, to: 10 },
          { f: (t) => 12 - 3 * (t - 10), from: 10, to: 14 },
        ],
        segments: [[4, 0, 4, 12], [0, 12, 4, 12], [10, 0, 10, 12]],
        points: [{ x: 4, y: 12, label: "I", dx: -2, dy: -8 }],
        xticks: [4, 10, 14],
        yticks: [12],
        axisLabels: ["t", "v"],
      }),
      answer: "128",
      steps: [
        r`Parabol có đỉnh $I(4; 12)$ nên $v(t) = a(t - 4)^2 + 12$. Đi qua gốc toạ độ: $16a + 12 = 0 \Leftrightarrow a = -\dfrac{3}{4}$. Vậy $v(t) = -\dfrac{3}{4}t^2 + 6t$ với $0 \le t \le 4$.`,
        r`Quãng đường trong $4$ giây đầu: $\displaystyle\int_0^4 \left(-\dfrac{3}{4}t^2 + 6t\right)dt = \left(-\dfrac{t^3}{4} + 3t^2\right)\Big|_0^4 = -16 + 48 = 32$ (m).`,
        r`Từ $t = 4$ đến $t = 10$ xe chạy đều với vận tốc $12$ m/s: quãng đường là $12 \cdot 6 = 72$ (m).`,
        r`Từ $t = 10$ đến $t = 14$ vận tốc giảm đều từ $12$ m/s về $0$: quãng đường bằng diện tích tam giác $\dfrac{1}{2} \cdot 4 \cdot 12 = 24$ (m).`,
        r`Tổng quãng đường: $32 + 72 + 24 = 128$ (m).`,
      ],
    },
    {
      q: r`Một trò chơi gồm hai vòng độc lập với nhau. Ở vòng $1$, người chơi gieo đồng thời hai con xúc xắc cân đối và đạt vòng này nếu tổng số chấm xuất hiện không nhỏ hơn $9$. Ở vòng $2$, người chơi rút ngẫu nhiên đồng thời $2$ thẻ từ một hộp có $10$ thẻ đánh số từ $1$ đến $10$ và đạt vòng này nếu tổng hai số ghi trên thẻ chia hết cho $3$. Người chơi nhận quà nếu đạt ít nhất một vòng. Xác suất để người chơi nhận quà là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "0,52",
      steps: [
        r`Vòng $1$: có $36$ kết quả. Tổng bằng $9$ có $4$ kết quả, bằng $10$ có $3$, bằng $11$ có $2$, bằng $12$ có $1$: tất cả $10$ kết quả. Xác suất đạt vòng $1$ là $\dfrac{10}{36} = \dfrac{5}{18}$.`,
        r`Vòng $2$: có $C_{10}^2 = 45$ cách rút. Chia các số theo số dư khi chia cho $3$: dư $0$ gồm $3; 6; 9$ ($3$ số), dư $1$ gồm $1; 4; 7; 10$ ($4$ số), dư $2$ gồm $2; 5; 8$ ($3$ số).`,
        r`Tổng chia hết cho $3$ khi hai số cùng dư $0$ ($C_3^2 = 3$ cách) hoặc một số dư $1$ và một số dư $2$ ($4 \cdot 3 = 12$ cách). Xác suất đạt vòng $2$ là $\dfrac{15}{45} = \dfrac{1}{3}$.`,
        r`Hai vòng độc lập nên xác suất không đạt vòng nào là $\left(1 - \dfrac{5}{18}\right)\left(1 - \dfrac{1}{3}\right) = \dfrac{13}{18} \cdot \dfrac{2}{3} = \dfrac{13}{27}$.`,
        r`Xác suất nhận quà: $1 - \dfrac{13}{27} = \dfrac{14}{27} \approx 0{,}52$.`,
      ],
    },
    {
      q: r`Trong một nhà xưởng, người ta chọn hệ trục toạ độ $Oxyz$ sao cho sàn xưởng là mặt phẳng $Oxy$, đơn vị trên mỗi trục là mét. Một đường ống khí nén thẳng chạy sát trần, đi qua hai điểm $A(0; 2; 6)$ và $B(8; 6; 7)$. Một máy đặt tại điểm $M(5; 0; 1)$ cần được nối với đường ống bằng một đoạn ống thẳng. Đoạn ống nối ngắn nhất dài bao nhiêu mét (làm tròn kết quả đến hàng phần mười)?`,
      answer: "6,7",
      steps: [
        r`Đoạn ống nối ngắn nhất là $MH$, với $H$ là hình chiếu vuông góc của $M$ trên đường thẳng $AB$.`,
        r`$\overrightarrow{AB} = (8; 4; 1)$. Điểm trên đường thẳng $AB$: $H(8t; 2 + 4t; 6 + t)$, nên $\overrightarrow{MH} = (8t - 5; 4t + 2; t + 5)$.`,
        r`$MH \perp AB \Leftrightarrow 8(8t - 5) + 4(4t + 2) + (t + 5) = 0 \Leftrightarrow 81t - 27 = 0 \Leftrightarrow t = \dfrac{1}{3}$.`,
        r`Vì $0 < \dfrac{1}{3} < 1$ nên $H$ nằm giữa $A$ và $B$. Khi đó $\overrightarrow{MH} = \left(-\dfrac{7}{3}; \dfrac{10}{3}; \dfrac{16}{3}\right)$.`,
        r`$MH = \dfrac{\sqrt{49 + 100 + 256}}{3} = \dfrac{\sqrt{405}}{3} = 3\sqrt{5} \approx 6{,}7$ (m).`,
      ],
    },
    {
      q: r`Mức cường độ âm $L$ (đơn vị: đêxiben, kí hiệu dB) tại một điểm được tính theo công thức $L = 10\log\dfrac{I}{I_0}$, trong đó $I$ (W/m²) là cường độ âm tại điểm đó và $I_0 = 10^{-12}$ W/m². Trong một xưởng may, khi chỉ một máy may hoạt động thì mức cường độ âm tại vị trí của người quản lí là $70$ dB. Khi $n$ máy giống nhau cùng hoạt động thì cường độ âm tại vị trí đó gấp $n$ lần so với khi một máy hoạt động. Có thể cho nhiều nhất bao nhiêu máy cùng hoạt động để mức cường độ âm tại vị trí của người quản lí không vượt quá $85$ dB?`,
      answer: "31",
      steps: [
        r`Gọi $I$ là cường độ âm do một máy gây ra: $10\log\dfrac{I}{I_0} = 70$.`,
        r`Khi $n$ máy cùng hoạt động, cường độ âm là $nI$: $L_n = 10\log\dfrac{nI}{I_0} = 10\log n + 10\log\dfrac{I}{I_0} = 10\log n + 70$.`,
        r`$L_n \le 85 \Leftrightarrow 10\log n \le 15 \Leftrightarrow \log n \le 1{,}5 \Leftrightarrow n \le 10^{1{,}5}$.`,
        r`$10^{1{,}5} \approx 31{,}6$ và $n$ là số nguyên, nên $n \le 31$.`,
        r`Có thể cho nhiều nhất $31$ máy cùng hoạt động.`,
      ],
    },
  ],
};

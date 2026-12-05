// Đề thi thử tốt nghiệp THPT môn Toán, số 2 (90 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Hình vẽ: ../figures.js.
import { plot, bbt, solid } from "../figures.js";

const r = String.raw;
const cubic = (x) => -(x ** 3) + 3 * x + 1;
const gate = (x) => 6 - (3 * x ** 2) / 8;

// Lăng trụ tam giác ABC.A'B'C' nhìn từ phía trước, cạnh AC ở phía sau.
const prism = (extraEdges = "", extraHidden = "") =>
  solid({
    size: [270, 250],
    pts: { A: [40, 200], B: [120, 232], C: [235, 190], "A'": [40, 50], "B'": [120, 82], "C'": [235, 40] },
    edges: `A-B B-C A'-B' B'-C' C'-A' A-A' B-B' C-C' ${extraEdges}`,
    hidden: `A-C ${extraHidden}`,
    labels: { A: "l", B: "b", C: "r", "A'": "l", "B'": "tr", "C'": "r" },
  });

export default {
  part1: [
    {
      q: r`Trên khoảng $(0; +\infty)$, họ nguyên hàm của hàm số $f(x) = e^x + \dfrac{1}{x}$ là`,
      options: [r`$e^x - \dfrac{1}{x^2} + C$`, r`$e^x + \ln x + C$`, r`$xe^{x - 1} + \ln x + C$`, r`$e^x - \ln x + C$`],
      answer: 1,
      explain: r`$\displaystyle\int e^x\,dx = e^x + C$ và trên $(0; +\infty)$ thì $\displaystyle\int \dfrac{1}{x}\,dx = \ln x + C$. Phương án A là đạo hàm chứ không phải nguyên hàm.`,
    },
    {
      q: r`Cho hàm số $y = f(x)$ có bảng biến thiên như hình bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?`,
      figure: bbt({ x: ["−∞", "0", "2", "+∞"], d: ["-", "0", "+", "0", "-"], f: ["+∞", "−1", "3", "−∞"] }),
      options: [r`$(-\infty; 0)$`, r`$(2; +\infty)$`, r`$(-1; 3)$`, r`$(0; 2)$`],
      answer: 3,
      explain: r`$f'(x) > 0$ trên khoảng $(0; 2)$ nên hàm số đồng biến trên $(0; 2)$. Khoảng $(-1; 3)$ là khoảng giá trị của $y$, không phải của $x$.`,
    },
    {
      q: r`Cho hàm số bậc ba $y = f(x)$ có đồ thị như hình bên. Giá trị cực đại của hàm số đã cho bằng`,
      figure: plot({
        x: [-2.3, 2.5],
        y: [-1.9, 3.8],
        unit: 44,
        curves: [{ f: cubic, from: -2.1, to: 2.15 }],
        segments: [[1, 0, 1, 3], [0, 3, 1, 3], [-1, 0, -1, -1], [-1, -1, 0, -1]],
        xticks: [[-1, "above"], 1],
        yticks: [3, [-1, "right"], [1, "right"]],
      }),
      options: [r`$3$`, r`$1$`, r`$-1$`, r`$0$`],
      answer: 0,
      explain: r`Đồ thị đi lên rồi đổi chiều đi xuống tại điểm $(1; 3)$, nên hàm số đạt cực đại tại $x = 1$ và giá trị cực đại là $y = 3$. Số $1$ là điểm cực đại (hoành độ), không phải giá trị cực đại.`,
    },
    {
      q: r`Tiệm cận ngang của đồ thị hàm số $y = \dfrac{2x - 1}{x + 1}$ là đường thẳng`,
      options: [r`$x = -1$`, r`$y = -1$`, r`$y = 2$`, r`$x = 2$`],
      answer: 2,
      steps: [
        r`Tiệm cận ngang có dạng $y = b$ với $b = \lim\limits_{x \to \pm\infty} y$.`,
        r`Chia cả tử và mẫu cho $x$: $\lim\limits_{x \to \pm\infty} \dfrac{2 - \frac{1}{x}}{1 + \frac{1}{x}} = 2$.`,
        r`Tiệm cận ngang là $y = 2$ (còn $x = -1$ là tiệm cận đứng).`,
      ],
    },
    {
      q: r`Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 3$ và công sai $d = 4$. Số hạng $u_{10}$ bằng`,
      options: [r`$39$`, r`$43$`, r`$35$`, r`$42$`],
      answer: 0,
      steps: [r`Số hạng tổng quát: $u_n = u_1 + (n - 1)d$.`, r`$u_{10} = 3 + 9 \cdot 4 = 39$.`],
    },
    {
      q: r`Nghiệm của phương trình $\log_2 (x + 3) = 3$ là`,
      options: [r`$x = 3$`, r`$x = 5$`, r`$x = 6$`, r`$x = 11$`],
      answer: 1,
      steps: [
        r`Điều kiện: $x + 3 > 0 \Leftrightarrow x > -3$.`,
        r`$\log_2 (x + 3) = 3 \Leftrightarrow x + 3 = 2^3 = 8$.`,
        r`$x = 5$, thoả mãn điều kiện.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho hai vectơ $\vec{a} = (1; -2; 2)$ và $\vec{b} = (3; 0; -1)$. Tích vô hướng $\vec{a} \cdot \vec{b}$ bằng`,
      options: [r`$5$`, r`$-5$`, r`$3$`, r`$1$`],
      answer: 3,
      steps: [
        r`$\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2 + z_1z_2$.`,
        r`$\vec{a} \cdot \vec{b} = 1 \cdot 3 + (-2) \cdot 0 + 2 \cdot (-1) = 3 + 0 - 2 = 1$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, khoảng cách từ điểm $A(1; 2; -1)$ đến mặt phẳng $(P)\colon 2x - y + 2z - 3 = 0$ bằng`,
      options: [r`$\dfrac{5}{9}$`, r`$5$`, r`$\dfrac{5}{3}$`, r`$\dfrac{1}{3}$`],
      answer: 2,
      steps: [
        r`$d(A, (P)) = \dfrac{|2x_A - y_A + 2z_A - 3|}{\sqrt{2^2 + (-1)^2 + 2^2}}$.`,
        r`Tử số: $|2 - 2 - 2 - 3| = |-5| = 5$. Mẫu số: $\sqrt{9} = 3$.`,
        r`$d(A, (P)) = \dfrac{5}{3}$.`,
      ],
    },
    {
      q: r`Cho $\displaystyle\int_0^2 f(x)\,dx = 3$ và $\displaystyle\int_0^2 g(x)\,dx = -1$. Giá trị của $\displaystyle\int_0^2 \big(2f(x) - 3g(x)\big)\,dx$ bằng`,
      options: [r`$3$`, r`$9$`, r`$5$`, r`$-3$`],
      answer: 1,
      steps: [
        r`Tách tích phân: $\displaystyle\int_0^2 \big(2f(x) - 3g(x)\big)\,dx = 2\int_0^2 f(x)\,dx - 3\int_0^2 g(x)\,dx$.`,
        r`$= 2 \cdot 3 - 3 \cdot (-1) = 6 + 3 = 9$.`,
      ],
    },
    {
      q: r`Khối lượng của $30$ kiện hàng ở một kho được ghi lại trong bảng dưới. Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng bao nhiêu kilôgam?`,
      table: {
        head: ["Khối lượng (kg)", r`$[10; 15)$`, r`$[15; 20)$`, r`$[20; 25)$`, r`$[25; 30)$`, r`$[30; 35)$`],
        rows: [["Số kiện", "3", "8", "12", "5", "2"]],
      },
      options: [r`$25$`, r`$20$`, r`$12$`, r`$10$`],
      answer: 0,
      steps: [
        r`Khoảng biến thiên của mẫu ghép nhóm = đầu mút phải của nhóm cuối có số liệu − đầu mút trái của nhóm đầu có số liệu.`,
        r`Nhóm đầu $[10; 15)$ và nhóm cuối $[30; 35)$ đều có số liệu.`,
        r`$R = 35 - 10 = 25$ (kg).`,
      ],
    },
    {
      q: r`Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác đều cạnh $a$ và cạnh bên $AA' = a\sqrt{3}$ (hình bên). Góc giữa đường thẳng $A'B$ và mặt phẳng $(ABC)$ bằng`,
      figure: prism("A'-B"),
      options: [r`$30^\circ$`, r`$45^\circ$`, r`$90^\circ$`, r`$60^\circ$`],
      answer: 3,
      steps: [
        r`Lăng trụ đứng nên $AA' \perp (ABC)$; hình chiếu của $A'B$ trên $(ABC)$ là $AB$.`,
        r`Góc cần tìm là góc $\widehat{A'BA}$ trong tam giác $A'AB$ vuông tại $A$.`,
        r`$\tan \widehat{A'BA} = \dfrac{AA'}{AB} = \dfrac{a\sqrt{3}}{a} = \sqrt{3}$.`,
        r`Vậy $\widehat{A'BA} = 60^\circ$.`,
      ],
    },
    {
      q: r`Một nhóm có $5$ bạn nam và $7$ bạn nữ. Chọn ngẫu nhiên $3$ bạn. Xác suất để trong $3$ bạn được chọn có đúng $2$ bạn nữ là`,
      options: [r`$\dfrac{7}{44}$`, r`$\dfrac{21}{220}$`, r`$\dfrac{21}{44}$`, r`$\dfrac{35}{44}$`],
      answer: 2,
      steps: [
        r`Số cách chọn $3$ bạn từ $12$ bạn: $C_{12}^3 = 220$.`,
        r`Chọn $2$ nữ từ $7$ nữ và $1$ nam từ $5$ nam: $C_7^2 \cdot C_5^1 = 21 \cdot 5 = 105$ cách.`,
        r`Xác suất: $\dfrac{105}{220} = \dfrac{21}{44}$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Cho hàm số $f(x) = \dfrac{x^2 - x + 4}{x - 1}$ có đồ thị $(C)$.`,
      statements: [
        {
          text: r`Đường thẳng $x = 1$ là tiệm cận đứng của $(C)$.`,
          answer: true,
          explain: r`Khi $x \to 1^+$, tử số dần tới $4 > 0$ và mẫu số dần tới $0$ với giá trị dương, nên $f(x) \to +\infty$. Vậy $x = 1$ là tiệm cận đứng.`,
        },
        {
          text: r`Đường thẳng $y = x + 1$ là tiệm cận xiên của $(C)$.`,
          answer: false,
          steps: [
            r`Chia đa thức: $x^2 - x + 4 = x(x - 1) + 4$.`,
            r`Nên $f(x) = x + \dfrac{4}{x - 1}$, và $\dfrac{4}{x - 1} \to 0$ khi $x \to \pm\infty$.`,
            r`Tiệm cận xiên là $y = x$, không phải $y = x + 1$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Giá trị cực đại của hàm số bằng $-3$.`,
          answer: true,
          steps: [
            r`$f'(x) = \dfrac{(2x - 1)(x - 1) - (x^2 - x + 4)}{(x - 1)^2} = \dfrac{x^2 - 2x - 3}{(x - 1)^2}$.`,
            r`$f'(x) = 0 \Leftrightarrow x = -1$ hoặc $x = 3$.`,
            r`$f'(x)$ đổi dấu từ dương sang âm khi đi qua $x = -1$, nên hàm số đạt cực đại tại $x = -1$.`,
            r`Giá trị cực đại: $f(-1) = \dfrac{1 + 1 + 4}{-2} = -3$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Đường thẳng $y = 4$ cắt $(C)$ tại hai điểm phân biệt.`,
          answer: false,
          steps: [
            r`Phương trình hoành độ giao điểm: $\dfrac{x^2 - x + 4}{x - 1} = 4$ với $x \ne 1$.`,
            r`$\Leftrightarrow x^2 - x + 4 = 4x - 4 \Leftrightarrow x^2 - 5x + 8 = 0$.`,
            r`$\Delta = 25 - 32 = -7 < 0$: phương trình vô nghiệm.`,
            r`Đường thẳng $y = 4$ không cắt $(C)$. Mệnh đề sai. (Thật vậy, giá trị cực đại $-3$ và giá trị cực tiểu $f(3) = 5$ kẹp số $4$ ở giữa.)`,
          ],
        },
      ],
    },
    {
      q: r`Trong mùa khô, người ta theo dõi mực nước của một hồ chứa trong $8$ ngày. Tại thời điểm $t$ ngày ($0 \le t \le 8$), mực nước thay đổi với tốc độ $h'(t) = 0{,}3t^2 - 2{,}4t + 3{,}6$ (cm/ngày); $h'(t) > 0$ nghĩa là mực nước đang dâng, $h'(t) < 0$ nghĩa là mực nước đang hạ.`,
      statements: [
        {
          text: r`Trong $2$ ngày đầu, mực nước của hồ dâng lên.`,
          answer: true,
          steps: [
            r`$h'(t) = 0{,}3(t^2 - 8t + 12) = 0{,}3(t - 2)(t - 6)$.`,
            r`Với $0 \le t < 2$: $t - 2 < 0$ và $t - 6 < 0$ nên $h'(t) > 0$.`,
            r`Mực nước dâng lên trong $2$ ngày đầu. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Sau $8$ ngày, mực nước cao hơn lúc bắt đầu theo dõi $3{,}2$ cm.`,
          answer: true,
          steps: [
            r`Độ thay đổi mực nước: $\displaystyle\int_0^8 h'(t)\,dt = \left(0{,}1t^3 - 1{,}2t^2 + 3{,}6t\right)\Big|_0^8$.`,
            r`$= 0{,}1 \cdot 512 - 1{,}2 \cdot 64 + 3{,}6 \cdot 8 = 51{,}2 - 76{,}8 + 28{,}8 = 3{,}2$.`,
            r`Mực nước cao hơn ban đầu $3{,}2$ cm. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Từ thời điểm $t = 2$ đến thời điểm $t = 6$, mực nước hạ xuống $4$ cm.`,
          answer: false,
          steps: [
            r`Đặt $H(t) = 0{,}1t^3 - 1{,}2t^2 + 3{,}6t$ (một nguyên hàm của $h'$).`,
            r`$H(6) = 21{,}6 - 43{,}2 + 21{,}6 = 0$ và $H(2) = 0{,}8 - 4{,}8 + 7{,}2 = 3{,}2$.`,
            r`$\displaystyle\int_2^6 h'(t)\,dt = H(6) - H(2) = -3{,}2$: mực nước hạ $3{,}2$ cm, không phải $4$ cm. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Mực nước hạ nhanh nhất tại thời điểm $t = 4$, với tốc độ $1{,}2$ cm/ngày.`,
          answer: true,
          steps: [
            r`$h'(t)$ là hàm bậc hai có hệ số $0{,}3 > 0$, nhỏ nhất tại đỉnh $t = \dfrac{2{,}4}{2 \cdot 0{,}3} = 4$.`,
            r`$h'(4) = 0{,}3 \cdot 16 - 2{,}4 \cdot 4 + 3{,}6 = 4{,}8 - 9{,}6 + 3{,}6 = -1{,}2$.`,
            r`Tại $t = 4$ mực nước hạ với tốc độ $1{,}2$ cm/ngày, nhanh nhất trong cả đợt. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho mặt phẳng $(P)\colon x + 2y - 2z + 5 = 0$ và hai điểm $A(1; 1; 3)$, $B(3; 5; -1)$.`,
      statements: [
        {
          text: r`Mặt phẳng $(P)$ có một vectơ pháp tuyến là $\vec{n} = (1; 2; 2)$.`,
          answer: false,
          explain: r`Các hệ số của $x$, $y$, $z$ cho vectơ pháp tuyến $\vec{n} = (1; 2; -2)$. Vectơ $(1; 2; 2)$ không cùng phương với nó.`,
        },
        {
          text: r`Đường thẳng $AB$ vuông góc với mặt phẳng $(P)$.`,
          answer: true,
          steps: [
            r`$\overrightarrow{AB} = (3 - 1; 5 - 1; -1 - 3) = (2; 4; -4)$.`,
            r`$\overrightarrow{AB} = 2 \cdot (1; 2; -2) = 2\vec{n}$, cùng phương với vectơ pháp tuyến của $(P)$.`,
            r`Vậy $AB \perp (P)$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Khoảng cách từ $A$ đến $(P)$ bằng $\dfrac{2}{3}$.`,
          answer: true,
          steps: [
            r`$d(A, (P)) = \dfrac{|1 + 2 \cdot 1 - 2 \cdot 3 + 5|}{\sqrt{1 + 4 + 4}}$.`,
            r`$= \dfrac{|2|}{3} = \dfrac{2}{3}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Mặt cầu tâm $B$ tiếp xúc với $(P)$ có bán kính bằng $6$.`,
          answer: false,
          steps: [
            r`Mặt cầu tâm $B$ tiếp xúc với $(P)$ có bán kính $R = d(B, (P))$.`,
            r`$d(B, (P)) = \dfrac{|3 + 10 + 2 + 5|}{3} = \dfrac{20}{3}$.`,
            r`$R = \dfrac{20}{3} \ne 6$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một cửa hàng nhập bóng đèn từ hai nhà máy: $60\%$ số bóng từ nhà máy I và $40\%$ từ nhà máy II. Tỉ lệ bóng hỏng của nhà máy I là $2\%$, của nhà máy II là $5\%$. Chọn ngẫu nhiên một bóng đèn trong cửa hàng.`,
      statements: [
        {
          text: r`Biết bóng được chọn của nhà máy I, xác suất để nó bị hỏng bằng $0{,}02$.`,
          answer: true,
          explain: r`Tỉ lệ bóng hỏng của nhà máy I là $2\%$, nên $P(H \mid I) = 0{,}02$.`,
        },
        {
          text: r`Xác suất để bóng được chọn bị hỏng bằng $0{,}032$.`,
          answer: true,
          steps: [
            r`Gọi $H$: "bóng bị hỏng". Công thức xác suất toàn phần: $P(H) = P(I) \cdot P(H \mid I) + P(II) \cdot P(H \mid II)$.`,
            r`$P(H) = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05 = 0{,}012 + 0{,}02$.`,
            r`$P(H) = 0{,}032$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Biết bóng được chọn bị hỏng, xác suất để nó là của nhà máy II bằng $0{,}6$.`,
          answer: false,
          steps: [
            r`Công thức Bayes: $P(II \mid H) = \dfrac{P(II) \cdot P(H \mid II)}{P(H)}$.`,
            r`$P(II \mid H) = \dfrac{0{,}4 \cdot 0{,}05}{0{,}032} = \dfrac{0{,}02}{0{,}032} = 0{,}625$.`,
            r`$0{,}625 \ne 0{,}6$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Chọn ngẫu nhiên lần lượt hai bóng (số bóng rất lớn nên coi hai lần chọn là độc lập). Xác suất để cả hai bóng đều tốt nhỏ hơn $0{,}93$.`,
          answer: false,
          steps: [
            r`Xác suất một bóng tốt: $1 - 0{,}032 = 0{,}968$.`,
            r`Hai lần chọn độc lập: $P = 0{,}968^2 \approx 0{,}937$.`,
            r`$0{,}937 > 0{,}93$. Mệnh đề sai.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác $ABC$ vuông tại $A$ với $AB = 3$, $AC = 4$ và cạnh bên $AA' = 2$ (hình bên). Tính khoảng cách từ điểm $A$ đến mặt phẳng $(A'BC)$ (làm tròn kết quả đến hàng phần trăm).`,
      figure: prism("A'-B", "A'-C"),
      answer: "1,54",
      steps: [
        r`Ba cạnh $AB$, $AC$, $AA'$ đôi một vuông góc tại $A$ (đáy vuông tại $A$, lăng trụ đứng).`,
        r`Với tứ diện vuông như vậy: $\dfrac{1}{d^2} = \dfrac{1}{AB^2} + \dfrac{1}{AC^2} + \dfrac{1}{AA'^2}$.`,
        r`$\dfrac{1}{d^2} = \dfrac{1}{9} + \dfrac{1}{16} + \dfrac{1}{4} = \dfrac{16 + 9 + 36}{144} = \dfrac{61}{144}$.`,
        r`$d = \dfrac{12}{\sqrt{61}} \approx 1{,}536$.`,
        r`Làm tròn đến hàng phần trăm: $1{,}54$.`,
      ],
    },
    {
      q: r`Một khách sạn có $50$ phòng. Nếu giá thuê mỗi phòng là $400$ nghìn đồng một ngày thì tất cả các phòng đều có khách. Cứ tăng giá thêm $20$ nghìn đồng thì có thêm $1$ phòng trống. Mỗi phòng có khách tốn $80$ nghìn đồng chi phí phục vụ mỗi ngày. Để lợi nhuận mỗi ngày lớn nhất, khách sạn nên cho thuê mỗi phòng với giá bao nhiêu nghìn đồng?`,
      answer: "740",
      steps: [
        r`Gọi $x$ là số lần tăng giá ($x$ nguyên, $0 \le x \le 50$). Giá phòng $400 + 20x$, số phòng có khách $50 - x$.`,
        r`Lợi nhuận mỗi ngày: $L(x) = (400 + 20x - 80)(50 - x) = (320 + 20x)(50 - x)$ (nghìn đồng).`,
        r`Xét $L$ trên $[0; 50]$: $L'(x) = 20(50 - x) - (320 + 20x) = 680 - 40x$, $L'(x) = 0 \Leftrightarrow x = 17$.`,
        r`$L' > 0$ khi $x < 17$ và $L' < 0$ khi $x > 17$, nên $L$ lớn nhất tại $x = 17$ (số nguyên): $L(17) = 660 \cdot 33 = 21\,780$.`,
        r`Giá phòng: $400 + 20 \cdot 17 = 740$ (nghìn đồng).`,
      ],
    },
    {
      q: r`Một cổng chào có dạng parabol, chân cổng rộng $8$ m và đỉnh cổng cao $6$ m so với mặt đất. Ở chính giữa có một cửa ra vào hình chữ nhật rộng $4$ m, hai đỉnh trên của cửa nằm trên parabol (hình bên). Phần mặt cổng ngoài cửa được ốp tấm trang trí với giá $1{,}2$ triệu đồng mỗi mét vuông. Tính số tiền ốp (đơn vị: triệu đồng).`,
      figure: plot({
        x: [-5, 5],
        y: [-0.6, 7],
        unit: 30,
        curves: [{ f: gate, from: -4, to: 4 }],
        fills: [
          { f: gate, g: () => 0, from: -4, to: -2 },
          { f: gate, g: () => 4.5, from: -2, to: 2 },
          { f: gate, g: () => 0, from: 2, to: 4 },
        ],
        segments: [[-2, 0, -2, 4.5], [-2, 4.5, 2, 4.5], [2, 4.5, 2, 0]],
        xticks: [-4, -2, 2, 4],
        yticks: [[6, "right"]],
      }),
      answer: "16,8",
      steps: [
        r`Chọn hệ trục như hình: parabol có đỉnh $(0; 6)$ và đi qua $(\pm 4; 0)$, nên $y = 6 - \dfrac{3}{8}x^2$.`,
        r`Diện tích mặt cổng: $\displaystyle\int_{-4}^{4} \left(6 - \dfrac{3}{8}x^2\right) dx = \left(6x - \dfrac{x^3}{8}\right)\Big|_{-4}^{4} = 16 - (-16) = 32$ (m²).`,
        r`Đỉnh trên của cửa có hoành độ $x = \pm 2$, nên chiều cao cửa là $y(2) = 6 - \dfrac{3}{8} \cdot 4 = 4{,}5$ m.`,
        r`Diện tích cửa: $4 \cdot 4{,}5 = 18$ (m²). Phần ốp: $32 - 18 = 14$ (m²).`,
        r`Số tiền: $14 \cdot 1{,}2 = 16{,}8$ (triệu đồng).`,
      ],
    },
    {
      q: r`Gieo một con xúc xắc cân đối và đồng chất ba lần liên tiếp. Biết rằng tổng số chấm của ba lần gieo bằng $10$, tính xác suất để có ít nhất một lần xuất hiện mặt $6$ chấm (làm tròn kết quả đến hàng phần trăm).`,
      answer: "0,33",
      steps: [
        r`Gọi $A$: "tổng bằng $10$", $B$: "có ít nhất một mặt $6$". Cần tính $P(B \mid A) = \dfrac{n(AB)}{n(A)}$.`,
        r`Đếm $n(A)$: các bộ số (không kể thứ tự) có tổng $10$ là $\{1, 3, 6\}$, $\{1, 4, 5\}$, $\{2, 2, 6\}$, $\{2, 3, 5\}$, $\{2, 4, 4\}$, $\{3, 3, 4\}$. Số kết quả có thứ tự: $6 + 6 + 3 + 6 + 3 + 3 = 27$.`,
        r`Đếm $n(AB)$: các bộ chứa số $6$ là $\{1, 3, 6\}$ ($6$ thứ tự) và $\{2, 2, 6\}$ ($3$ thứ tự): $n(AB) = 9$.`,
        r`$P(B \mid A) = \dfrac{9}{27} = \dfrac{1}{3} \approx 0{,}333$.`,
        r`Làm tròn đến hàng phần trăm: $0{,}33$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét, mặt đất là mặt phẳng $Oxy$), một sợi cáp được căng thẳng từ đỉnh cột $A(0; 0; 12)$ xuống điểm neo $B(16; 12; 0)$ trên mặt đất. Một thiết bị bay không người lái đang đứng yên tại điểm $M(10; 2; 9)$. Khoảng cách ngắn nhất từ thiết bị đến sợi cáp bằng bao nhiêu mét (làm tròn kết quả đến hàng phần mười)?`,
      answer: "4,9",
      steps: [
        r`Khoảng cách ngắn nhất là khoảng cách từ $M$ đến đường thẳng $AB$: $d = \dfrac{\left|\left[\overrightarrow{AB}, \overrightarrow{AM}\right]\right|}{\left|\overrightarrow{AB}\right|}$. (Chân đường vuông góc nằm giữa $A$ và $B$, nên đó cũng là khoảng cách tới sợi cáp.)`,
        r`$\overrightarrow{AB} = (16; 12; -12)$, $\overrightarrow{AM} = (10; 2; -3)$.`,
        r`$\left[\overrightarrow{AB}, \overrightarrow{AM}\right] = (12 \cdot (-3) - (-12) \cdot 2;\ -12 \cdot 10 - 16 \cdot (-3);\ 16 \cdot 2 - 12 \cdot 10) = (-12; -72; -88)$.`,
        r`Độ dài: $\sqrt{144 + 5184 + 7744} = \sqrt{13\,072} \approx 114{,}33$ và $\left|\overrightarrow{AB}\right| = \sqrt{256 + 144 + 144} = \sqrt{544} \approx 23{,}32$.`,
        r`$d \approx \dfrac{114{,}33}{23{,}32} \approx 4{,}90$. Làm tròn: $4{,}9$ m.`,
      ],
    },
    {
      q: r`Số vi khuẩn trong một mẻ nuôi cấy tăng theo công thức $N(t) = N_0 \cdot e^{rt}$, trong đó $N_0$ là số vi khuẩn ban đầu, $t$ là thời gian (giờ) và $r > 0$ là tỉ lệ tăng trưởng. Ban đầu có $500$ con; sau $2$ giờ có $1200$ con. Sau bao nhiêu giờ kể từ lúc bắt đầu thì số vi khuẩn đạt $10\,000$ con (làm tròn kết quả đến hàng phần mười)?`,
      answer: "6,8",
      steps: [
        r`Từ $N(2) = 1200$: $500e^{2r} = 1200 \Rightarrow e^{2r} = 2{,}4 \Rightarrow r = \dfrac{\ln 2{,}4}{2}$.`,
        r`Cần $t$ sao cho $500e^{rt} = 10\,000 \Leftrightarrow e^{rt} = 20 \Leftrightarrow t = \dfrac{\ln 20}{r}$.`,
        r`$t = \dfrac{2\ln 20}{\ln 2{,}4} \approx \dfrac{2 \cdot 2{,}9957}{0{,}8755} \approx 6{,}84$.`,
        r`Làm tròn đến hàng phần mười: $6{,}8$ giờ.`,
      ],
    },
  ],
};

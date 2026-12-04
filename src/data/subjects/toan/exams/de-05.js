// Đề luyện thi tốt nghiệp THPT môn Toán, số 5. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Hình vẽ: ../figures.js.
import { plot, bbt, solid, tree } from "../figures.js";

const r = String.raw;
const cubic = (x) => -(x ** 3) + 3 * x + 1;
const homographic = (x) => (2 * x + 1) / (x - 1);
const outerArch = (x) => 4.5 - x ** 2 / 2;
const innerArch = (x) => Math.max(4 - x ** 2, 0);

export default {
  part1: [
    {
      q: r`Họ nguyên hàm của hàm số $f(x) = 2^x$ là`,
      options: [r`$2^x \ln 2 + C$`, r`$\dfrac{2^x}{\ln 2} + C$`, r`$\dfrac{2^{x + 1}}{x + 1} + C$`, r`$x \cdot 2^{x - 1} + C$`],
      answer: 1,
      explain: r`Với $a > 0$, $a \ne 1$: $\displaystyle\int a^x\,dx = \dfrac{a^x}{\ln a} + C$. Thay $a = 2$ được $\dfrac{2^x}{\ln 2} + C$. (Còn $2^x \ln 2$ là đạo hàm của $2^x$.)`,
    },
    {
      q: r`Cho hàm số bậc ba $y = f(x)$ có đồ thị như hình bên. Số nghiệm thực của phương trình $f(x) = 2$ là`,
      figure: plot({
        x: [-2.6, 2.8],
        y: [-2.2, 4.2],
        unit: 44,
        curves: [{ f: cubic, from: -2.15, to: 2.25 }],
        segments: [[1, 0, 1, 3], [0, 3, 1, 3], [-1, 0, -1, -1], [0, -1, -1, -1]],
        xticks: [[-1, "above"], 1],
        yticks: [3, [-1, "right"]],
        origin: false,
      }),
      options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`],
      answer: 3,
      steps: [
        r`Số nghiệm của phương trình $f(x) = 2$ bằng số giao điểm của đồ thị với đường thẳng $y = 2$.`,
        r`Từ đồ thị: giá trị cực tiểu là $-1$, giá trị cực đại là $3$, và $-1 < 2 < 3$.`,
        r`Đường thẳng $y = 2$ nằm giữa hai điểm cực trị nên cắt đồ thị tại $3$ điểm.`,
        r`Vậy phương trình có $3$ nghiệm thực.`,
      ],
    },
    {
      q: r`Cho hàm số $y = f(x)$ có bảng biến thiên như hình bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?`,
      figure: bbt({ x: ["−∞", "0", "2", "+∞"], d: ["-", "0", "+", "0", "-"], f: ["+∞", "−3", "1", "−∞"] }),
      options: [r`$(0; 2)$`, r`$(-3; 1)$`, r`$(-\infty; 0)$`, r`$(2; +\infty)$`],
      answer: 0,
      explain: r`$f'(x) > 0$ trên khoảng $(0; 2)$ nên hàm số đồng biến trên $(0; 2)$. Chú ý $(-3; 1)$ là khoảng giá trị của $f(x)$, không phải của $x$.`,
    },
    {
      q: r`Giá trị nhỏ nhất của hàm số $y = x + \dfrac{4}{x}$ trên đoạn $[1; 4]$ bằng`,
      options: [r`$5$`, r`$2$`, r`$4$`, r`$3$`],
      answer: 2,
      steps: [
        r`$y' = 1 - \dfrac{4}{x^2}$.`,
        r`Trên $[1; 4]$: $y' = 0 \Leftrightarrow x^2 = 4 \Leftrightarrow x = 2$.`,
        r`$y(1) = 5$, $y(2) = 4$, $y(4) = 5$.`,
        r`Giá trị nhỏ nhất bằng $4$, đạt tại $x = 2$.`,
      ],
    },
    {
      q: r`Đạo hàm của hàm số $y = x \sin x$ là`,
      options: [r`$y' = \sin x + x\cos x$`, r`$y' = \cos x$`, r`$y' = \sin x - x\cos x$`, r`$y' = x\cos x$`],
      answer: 0,
      explain: r`Quy tắc đạo hàm của tích: $(uv)' = u'v + uv'$ với $u = x$, $v = \sin x$. Ta được $y' = 1 \cdot \sin x + x \cdot \cos x$.`,
    },
    {
      q: r`Tập nghiệm của bất phương trình $\left(\dfrac{1}{3}\right)^x \ge 9$ là`,
      options: [r`$[-2; +\infty)$`, r`$(-\infty; 2]$`, r`$[2; +\infty)$`, r`$(-\infty; -2]$`],
      answer: 3,
      steps: [
        r`Viết $9 = \left(\dfrac{1}{3}\right)^{-2}$, bất phương trình thành $\left(\dfrac{1}{3}\right)^x \ge \left(\dfrac{1}{3}\right)^{-2}$.`,
        r`Cơ số $\dfrac{1}{3} < 1$ nên bất phương trình đổi chiều: $x \le -2$.`,
        r`Tập nghiệm là $(-\infty; -2]$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho hai điểm $A(1; -2; 3)$ và $B(3; 2; -1)$. Trung điểm của đoạn thẳng $AB$ có toạ độ là`,
      options: [r`$(1; 2; -2)$`, r`$(2; 0; 1)$`, r`$(4; 0; 2)$`, r`$(2; 4; -4)$`],
      answer: 1,
      explain: r`Toạ độ trung điểm là trung bình cộng toạ độ hai đầu mút: $\left(\dfrac{1 + 3}{2}; \dfrac{-2 + 2}{2}; \dfrac{3 - 1}{2}\right) = (2; 0; 1)$.`,
    },
    {
      q: r`Trong không gian $Oxyz$, mặt phẳng đi qua điểm $M(1; -1; 2)$ và vuông góc với đường thẳng $d\colon \begin{cases} x = 3 + 2t \\ y = -1 + t \\ z = 4 - 3t \end{cases}$ có phương trình là`,
      options: [
        r`$2x + y - 3z - 5 = 0$`,
        r`$x - y + 2z - 6 = 0$`,
        r`$2x + y - 3z + 5 = 0$`,
        r`$3x - y + 4z - 12 = 0$`,
      ],
      answer: 2,
      steps: [
        r`Đường thẳng $d$ có vectơ chỉ phương $\vec{u} = (2; 1; -3)$.`,
        r`Mặt phẳng vuông góc với $d$ nên nhận $\vec{u}$ làm vectơ pháp tuyến.`,
        r`Phương trình: $2(x - 1) + 1 \cdot (y + 1) - 3(z - 2) = 0$.`,
        r`Rút gọn: $2x + y - 3z + 5 = 0$.`,
      ],
    },
    {
      q: r`Giá trị của $\displaystyle\int_1^e \left(1 + \dfrac{2}{x}\right) dx$ bằng`,
      options: [r`$e + 2$`, r`$e - 1$`, r`$e + 3$`, r`$e + 1$`],
      answer: 3,
      steps: [
        r`Một nguyên hàm của $1 + \dfrac{2}{x}$ trên $[1; e]$ là $x + 2\ln x$.`,
        r`$\displaystyle\int_1^e \left(1 + \dfrac{2}{x}\right) dx = (e + 2\ln e) - (1 + 2\ln 1)$.`,
        r`$= (e + 2) - 1 = e + 1$.`,
      ],
    },
    {
      q: r`Quãng đường chạy bộ trong một tuần của $40$ thành viên một câu lạc bộ được cho trong bảng dưới. Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm này bằng`,
      table: {
        head: ["Quãng đường (km)", r`$[0; 4)$`, r`$[4; 8)$`, r`$[8; 12)$`, r`$[12; 16)$`],
        rows: [["Số thành viên", "4", "12", "16", "8"]],
      },
      options: [r`$5$`, r`$6$`, r`$7$`, r`$4$`],
      answer: 1,
      steps: [
        r`Cỡ mẫu $n = 40$ nên $\dfrac{n}{4} = 10$.`,
        r`Tần số tích luỹ: $4$; $16$; $32$; $40$. Vì $4 < 10 \le 16$ nên nhóm chứa $Q_1$ là $[4; 8)$.`,
        r`$Q_1 = 4 + \dfrac{10 - 4}{12} \cdot (8 - 4)$.`,
        r`$Q_1 = 4 + 2 = 6$.`,
      ],
    },
    {
      q: r`Cho hình chóp $S.ABC$ có $SA$ vuông góc với mặt phẳng $(ABC)$, tam giác $ABC$ vuông tại $B$, $AB = 3$, $BC = 4$ và $SA = 5$ (hình bên). Góc giữa đường thẳng $SC$ và mặt phẳng $(ABC)$ bằng`,
      figure: solid({
        size: [300, 225],
        pts: { S: [70, 18], A: [70, 150], B: [150, 203], C: [270, 150] },
        edges: "SA SB SC AB BC",
        hidden: "AC",
        labels: { S: "t", A: "l", B: "b", C: "r" },
      }),
      options: [r`$30^\circ$`, r`$60^\circ$`, r`$45^\circ$`, r`$90^\circ$`],
      answer: 2,
      steps: [
        r`$SA \perp (ABC)$ nên $AC$ là hình chiếu của $SC$ trên $(ABC)$. Góc cần tìm là $\widehat{SCA}$.`,
        r`Tam giác $ABC$ vuông tại $B$: $AC = \sqrt{3^2 + 4^2} = 5$.`,
        r`Tam giác $SAC$ vuông tại $A$: $\tan \widehat{SCA} = \dfrac{SA}{AC} = \dfrac{5}{5} = 1$.`,
        r`Vậy góc giữa $SC$ và $(ABC)$ bằng $45^\circ$.`,
      ],
    },
    {
      q: r`Một tổ có $10$ học sinh. Số cách chọn ra $3$ học sinh của tổ để đi trực nhật (không phân biệt nhiệm vụ) là`,
      options: [r`$120$`, r`$720$`, r`$30$`, r`$1000$`],
      answer: 0,
      explain: r`Chọn $3$ trong $10$ học sinh, không kể thứ tự: $C_{10}^3 = \dfrac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 120$. (Còn $720 = A_{10}^3$ là số cách chọn có kể thứ tự.)`,
    },
  ],

  part2: [
    {
      q: r`Cho hàm số $f(x) = \dfrac{ax + b}{x + c}$ ($a$, $b$, $c$ là các số thực) có đồ thị như hình bên. Hai đường nét đứt là hai đường tiệm cận của đồ thị.`,
      figure: plot({
        x: [-3.6, 5.6],
        y: [-3.2, 6.4],
        unit: 32,
        curves: [
          { f: homographic, from: -3.6, to: 0.95 },
          { f: homographic, from: 1.05, to: 5.6 },
        ],
        vlines: [1],
        hlines: [2],
        points: [{ x: 0, y: -1 }],
        labels: [
          { x: -0.2, y: 2.2, text: "2", anchor: "end" },
          { x: 1.2, y: -0.5, text: "1" },
          { x: -0.25, y: -1.15, text: "−1", anchor: "end" },
          { x: 0.15, y: 0.2, text: "O" },
        ],
        origin: false,
      }),
      statements: [
        {
          text: r`Đồ thị hàm số có tiệm cận ngang là đường thẳng $y = 2$.`,
          answer: true,
          explain: r`Khi $x \to +\infty$ và khi $x \to -\infty$, đồ thị tiến sát đường nét đứt nằm ngang $y = 2$. Vậy $y = 2$ là tiệm cận ngang.`,
        },
        {
          text: r`Hàm số đồng biến trên khoảng $(1; +\infty)$.`,
          answer: false,
          explain: r`Trên khoảng $(1; +\infty)$ đồ thị đi xuống từ trái sang phải, nên hàm số nghịch biến trên khoảng này. Mệnh đề sai.`,
        },
        {
          text: r`$a + b + c = 4$.`,
          answer: false,
          steps: [
            r`Tiệm cận đứng là $x = -c$. Từ hình: $-c = 1$ nên $c = -1$.`,
            r`Tiệm cận ngang là $y = a$. Từ hình: $a = 2$.`,
            r`Đồ thị đi qua điểm $(0; -1)$: $f(0) = \dfrac{b}{c} = -1$ nên $b = 1$.`,
            r`$a + b + c = 2 + 1 - 1 = 2 \ne 4$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Trên đồ thị hàm số có đúng $4$ điểm mà hoành độ và tung độ đều là số nguyên.`,
          answer: true,
          steps: [
            r`Từ $a = 2$, $b = 1$, $c = -1$: $f(x) = \dfrac{2x + 1}{x - 1} = 2 + \dfrac{3}{x - 1}$.`,
            r`Với $x$ nguyên, $f(x)$ nguyên khi và chỉ khi $x - 1$ là ước của $3$: $x - 1 \in \{-3; -1; 1; 3\}$.`,
            r`Suy ra $x \in \{-2; 0; 2; 4\}$, ứng với các điểm $(-2; 1)$, $(0; -1)$, $(2; 5)$, $(4; 3)$.`,
            r`Có đúng $4$ điểm. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Sau khi tiêm một loại thuốc cho bệnh nhân, nồng độ thuốc trong máu sau $t$ giờ ($t \ge 0$) được mô tả bởi hàm số $C(t) = \dfrac{20t}{t^2 + 4}$ (mg/l).`,
      statements: [
        {
          text: r`Sau khi tiêm $1$ giờ, nồng độ thuốc trong máu là $4$ mg/l.`,
          answer: true,
          explain: r`$C(1) = \dfrac{20 \cdot 1}{1 + 4} = 4$ (mg/l).`,
        },
        {
          text: r`$C'(t) = \dfrac{20(4 - t^2)}{(t^2 + 4)^2}$ với mọi $t \ge 0$.`,
          answer: true,
          steps: [
            r`Quy tắc đạo hàm của thương: $C'(t) = \dfrac{(20t)'(t^2 + 4) - 20t \cdot (t^2 + 4)'}{(t^2 + 4)^2}$.`,
            r`$C'(t) = \dfrac{20(t^2 + 4) - 20t \cdot 2t}{(t^2 + 4)^2} = \dfrac{80 - 20t^2}{(t^2 + 4)^2}$.`,
            r`$C'(t) = \dfrac{20(4 - t^2)}{(t^2 + 4)^2}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Nồng độ thuốc trong máu tăng trong suốt $3$ giờ đầu sau khi tiêm.`,
          answer: false,
          steps: [
            r`$C'(t) = \dfrac{20(2 - t)(2 + t)}{(t^2 + 4)^2}$ cùng dấu với $2 - t$ (vì $t \ge 0$).`,
            r`$C'(t) > 0$ khi $0 \le t < 2$ và $C'(t) < 0$ khi $t > 2$.`,
            r`Nồng độ thuốc chỉ tăng trong $2$ giờ đầu, sau đó giảm. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Thuốc có tác dụng khi nồng độ trong máu từ $4$ mg/l trở lên. Khoảng thời gian thuốc có tác dụng kéo dài $4$ giờ.`,
          answer: false,
          steps: [
            r`Thuốc có tác dụng khi $C(t) \ge 4 \Leftrightarrow \dfrac{20t}{t^2 + 4} \ge 4$.`,
            r`Vì $t^2 + 4 > 0$: $20t \ge 4t^2 + 16 \Leftrightarrow t^2 - 5t + 4 \le 0$.`,
            r`$(t - 1)(t - 4) \le 0 \Leftrightarrow 1 \le t \le 4$.`,
            r`Thuốc có tác dụng từ giờ thứ $1$ đến giờ thứ $4$, tức là kéo dài $3$ giờ, không phải $4$ giờ. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Trong một buổi trình diễn ánh sáng, hai thiết bị bay không người lái cùng xuất phát và bay thẳng đều. Chọn hệ trục toạ độ $Oxyz$ với mặt đất là mặt phẳng $Oxy$, đơn vị trên mỗi trục là mét. Tại thời điểm $t$ giây ($0 \le t \le 8$), thiết bị thứ nhất ở vị trí $M(2t; t; 10 + 2t)$ và thiết bị thứ hai ở vị trí $N(-4 + 2t; 16 - 2t; 24 - t)$.`,
      statements: [
        {
          text: r`Thiết bị thứ nhất bay với tốc độ $3$ m/s.`,
          answer: true,
          steps: [
            r`Mỗi giây thiết bị thứ nhất dịch chuyển theo vectơ $\vec{u_1} = (2; 1; 2)$ (các hệ số của $t$).`,
            r`Quãng đường mỗi giây: $|\vec{u_1}| = \sqrt{2^2 + 1^2 + 2^2} = 3$ (m).`,
            r`Tốc độ là $3$ m/s. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Góc giữa hai đường bay bằng $60^\circ$.`,
          answer: false,
          steps: [
            r`Hai đường bay có vectơ chỉ phương $\vec{u_1} = (2; 1; 2)$ và $\vec{u_2} = (2; -2; -1)$.`,
            r`$\vec{u_1} \cdot \vec{u_2} = 2 \cdot 2 + 1 \cdot (-2) + 2 \cdot (-1) = 0$.`,
            r`Hai vectơ chỉ phương vuông góc nên góc giữa hai đường bay bằng $90^\circ$, không phải $60^\circ$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Hai đường bay cắt nhau tại điểm $I(8; 4; 18)$.`,
          answer: true,
          steps: [
            r`Đường bay thứ nhất: $(2t; t; 10 + 2t)$. Đường bay thứ hai (dùng tham số $s$): $(-4 + 2s; 16 - 2s; 24 - s)$.`,
            r`Cho hoành độ và tung độ bằng nhau: $2t = -4 + 2s$ và $t = 16 - 2s$.`,
            r`Từ phương trình đầu: $t = s - 2$. Thay vào: $s - 2 = 16 - 2s \Leftrightarrow s = 6$, suy ra $t = 4$.`,
            r`Kiểm tra cao độ: $10 + 2 \cdot 4 = 18$ và $24 - 6 = 18$, bằng nhau.`,
            r`Hai đường bay cắt nhau tại điểm $(8; 4; 18)$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Trong lúc bay, khoảng cách nhỏ nhất giữa hai thiết bị là $3$ m.`,
          answer: false,
          steps: [
            r`Tại cùng thời điểm $t$: $\overrightarrow{MN} = (-4; 16 - 3t; 14 - 3t)$.`,
            r`$MN^2 = 16 + (16 - 3t)^2 + (14 - 3t)^2 = 18t^2 - 180t + 468$.`,
            r`Viết lại: $MN^2 = 18(t - 5)^2 + 18$.`,
            r`$MN^2$ nhỏ nhất bằng $18$ khi $t = 5$ (thoả mãn $0 \le t \le 8$).`,
            r`Khoảng cách nhỏ nhất là $\sqrt{18} = 3\sqrt{2} \approx 4{,}24$ (m), không phải $3$ m. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Để dậy đúng giờ, bạn Minh đặt hai chiếc đồng hồ báo thức. Xác suất để chiếc thứ nhất reo đúng giờ là $0{,}9$, chiếc thứ hai là $0{,}8$; hai chiếc hoạt động độc lập với nhau. Gọi $A$ là biến cố "Chiếc thứ nhất reo đúng giờ" và $B$ là biến cố "Chiếc thứ hai reo đúng giờ".`,
      statements: [
        {
          text: r`Xác suất để cả hai chiếc cùng reo đúng giờ là $0{,}72$.`,
          answer: true,
          explain: r`$A$ và $B$ độc lập nên $P(AB) = P(A) \cdot P(B) = 0{,}9 \cdot 0{,}8 = 0{,}72$.`,
        },
        {
          text: r`Xác suất để không chiếc nào reo đúng giờ là $0{,}28$.`,
          answer: false,
          steps: [
            r`$P(\overline{A}) = 1 - 0{,}9 = 0{,}1$ và $P(\overline{B}) = 1 - 0{,}8 = 0{,}2$.`,
            r`$A$, $B$ độc lập nên $\overline{A}$, $\overline{B}$ cũng độc lập: $P(\overline{A}\,\overline{B}) = 0{,}1 \cdot 0{,}2 = 0{,}02$.`,
            r`$0{,}02 \ne 0{,}28$ (số $0{,}28 = 1 - 0{,}72$ là xác suất để có chiếc không reo). Mệnh đề sai.`,
          ],
        },
        {
          text: r`Xác suất để có ít nhất một chiếc reo đúng giờ là $0{,}98$.`,
          answer: true,
          steps: [
            r`Công thức cộng: $P(A \cup B) = P(A) + P(B) - P(AB)$.`,
            r`$P(A \cup B) = 0{,}9 + 0{,}8 - 0{,}72$.`,
            r`$P(A \cup B) = 0{,}98$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Biết rằng sáng nay chỉ có đúng một chiếc reo đúng giờ, xác suất để chiếc đó là chiếc thứ nhất bằng $\dfrac{9}{13}$.`,
          answer: true,
          steps: [
            r`Gọi $D$: "Có đúng một chiếc reo đúng giờ". $D$ xảy ra khi chỉ chiếc thứ nhất reo ($A\overline{B}$) hoặc chỉ chiếc thứ hai reo ($\overline{A}B$).`,
            r`$P(A\overline{B}) = 0{,}9 \cdot 0{,}2 = 0{,}18$ và $P(\overline{A}B) = 0{,}1 \cdot 0{,}8 = 0{,}08$.`,
            r`$P(D) = 0{,}18 + 0{,}08 = 0{,}26$.`,
            r`Xác suất cần tìm: $P(A \mid D) = \dfrac{P(A\overline{B})}{P(D)} = \dfrac{0{,}18}{0{,}26}$.`,
            r`$P(A \mid D) = \dfrac{9}{13}$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Lòng một chậu trồng cây bằng xi măng có dạng khối chóp cụt tứ giác đều: miệng chậu là hình vuông cạnh $8$ dm, đáy chậu là hình vuông cạnh $4$ dm, mỗi cạnh bên dài $5$ dm (hình bên). Chậu chứa được tối đa bao nhiêu lít đất (làm tròn kết quả đến hàng đơn vị)?`,
      figure: solid({
        size: [300, 215],
        pts: {
          P: [30, 62], Q: [210, 62], R: [270, 22], T: [90, 22],
          A: [90, 190], B: [180, 190], C: [210, 170], D: [120, 170],
        },
        edges: "PQ QR RT TP AB BC PA QB RC",
        hidden: "CD DA TD",
        marks: [{ at: [170, 54], text: "8 dm" }, { at: [135, 208], text: "4 dm" }, { at: [38, 135], text: "5 dm" }],
      }),
      answer: "154",
      steps: [
        r`Nửa đường chéo của miệng chậu: $\dfrac{8\sqrt{2}}{2} = 4\sqrt{2}$ (dm). Nửa đường chéo của đáy chậu: $\dfrac{4\sqrt{2}}{2} = 2\sqrt{2}$ (dm).`,
        r`Xét hình thang vuông tạo bởi đường nối hai tâm, hai nửa đường chéo và một cạnh bên: cạnh bên $5$ dm là cạnh huyền của tam giác vuông có một cạnh góc vuông là chiều cao $h$, cạnh kia là $4\sqrt{2} - 2\sqrt{2} = 2\sqrt{2}$ (dm).`,
        r`Chiều cao: $h = \sqrt{5^2 - (2\sqrt{2})^2} = \sqrt{17}$ (dm).`,
        r`Diện tích hai đáy: $S_1 = 8^2 = 64$, $S_2 = 4^2 = 16$ (dm²).`,
        r`Thể tích khối chóp cụt: $V = \dfrac{h}{3}\left(S_1 + S_2 + \sqrt{S_1 S_2}\right) = \dfrac{\sqrt{17}}{3}(64 + 16 + 32) = \dfrac{112\sqrt{17}}{3}$.`,
        r`$V \approx 153{,}9$ dm³. Vì $1$ dm³ $= 1$ lít nên chậu chứa được khoảng $154$ lít đất.`,
      ],
    },
    {
      q: r`Bác Tư rào một mảnh vườn hình chữ nhật có diện tích $600$ m², một cạnh của vườn là bức tường có sẵn nên không cần rào (hình bên). Cạnh đối diện với bức tường được rào bằng lưới thép giá $60$ nghìn đồng mỗi mét, hai cạnh còn lại được rào bằng lưới nhựa giá $45$ nghìn đồng mỗi mét. Chi phí mua lưới ít nhất là bao nhiêu triệu đồng?`,
      figure: solid({
        size: [320, 150],
        pts: { P: [20, 28], Q: [300, 28], A: [70, 28], B: [250, 28], C: [250, 120], D: [70, 120] },
        edges: "P-Q A-D D-C C-B",
        marks: [{ at: [160, 20], text: "tường" }, { at: [160, 140], text: "lưới thép" }, { at: [160, 78], text: "600 m²" }, { at: [36, 78], text: "lưới" }, { at: [36, 93], text: "nhựa" }, { at: [284, 78], text: "lưới" }, { at: [284, 93], text: "nhựa" }],
      }),
      answer: "3,6",
      steps: [
        r`Gọi $x$ (m) là độ dài cạnh đối diện bức tường, $x > 0$. Mỗi cạnh còn lại dài $\dfrac{600}{x}$ (m).`,
        r`Chi phí: $f(x) = 60x + 45 \cdot 2 \cdot \dfrac{600}{x} = 60x + \dfrac{54000}{x}$ (nghìn đồng).`,
        r`$f'(x) = 60 - \dfrac{54000}{x^2}$. $f'(x) = 0 \Leftrightarrow x^2 = 900 \Leftrightarrow x = 30$ (vì $x > 0$).`,
        r`$f'(x) < 0$ khi $0 < x < 30$ và $f'(x) > 0$ khi $x > 30$, nên $f$ nhỏ nhất tại $x = 30$.`,
        r`$f(30) = 60 \cdot 30 + \dfrac{54000}{30} = 1800 + 1800 = 3600$ (nghìn đồng).`,
        r`Chi phí ít nhất là $3{,}6$ triệu đồng.`,
      ],
    },
    {
      q: r`Mặt trước của một cổng vòm bằng đá là phần tô đậm trong hình bên. Trong hệ trục $Oxy$ (đơn vị trên mỗi trục là mét, trục $Ox$ nằm trên mặt đất), viền ngoài của cổng là parabol $y = \dfrac{9}{2} - \dfrac{x^2}{2}$, viền trong là parabol $y = 4 - x^2$, và chỉ tính phần phía trên mặt đất. Diện tích mặt trước của cổng là bao nhiêu mét vuông (làm tròn kết quả đến hàng phần mười)?`,
      figure: plot({
        x: [-3.8, 3.9],
        y: [-0.7, 5.2],
        unit: 38,
        curves: [
          { f: outerArch, from: -3, to: 3 },
          { f: (x) => 4 - x ** 2, from: -2, to: 2 },
        ],
        fills: [{ f: outerArch, g: innerArch, from: -3, to: 3 }],
        xticks: [-3, -2, 2, 3],
        origin: false,
      }),
      answer: "7,3",
      steps: [
        r`Viền ngoài cắt trục $Ox$ khi $\dfrac{9}{2} - \dfrac{x^2}{2} = 0 \Leftrightarrow x = \pm 3$. Viền trong cắt trục $Ox$ khi $4 - x^2 = 0 \Leftrightarrow x = \pm 2$.`,
        r`Diện tích cần tìm bằng diện tích dưới viền ngoài trừ đi diện tích dưới viền trong (phần trên trục $Ox$).`,
        r`Dưới viền ngoài: $S_1 = \displaystyle\int_{-3}^{3} \left(\dfrac{9}{2} - \dfrac{x^2}{2}\right) dx = \left(\dfrac{9x}{2} - \dfrac{x^3}{6}\right)\Big|_{-3}^{3} = 9 - (-9) = 18$.`,
        r`Dưới viền trong: $S_2 = \displaystyle\int_{-2}^{2} (4 - x^2)\,dx = \left(4x - \dfrac{x^3}{3}\right)\Big|_{-2}^{2} = \dfrac{16}{3} - \left(-\dfrac{16}{3}\right) = \dfrac{32}{3}$.`,
        r`$S = S_1 - S_2 = 18 - \dfrac{32}{3} = \dfrac{22}{3}$.`,
        r`$S \approx 7{,}3$ m².`,
      ],
    },
    {
      q: r`Một cửa hàng nhập xoài từ hai nhà vườn: $70\%$ số quả của vườn A và $30\%$ số quả của vườn B. Trong số xoài của vườn A có $80\%$ quả đạt loại I, của vườn B có $60\%$ quả đạt loại I (xem sơ đồ, $L$ là biến cố "quả đạt loại I"). Chọn ngẫu nhiên một quả xoài của cửa hàng thì được quả loại I. Xác suất để quả đó của vườn B là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      figure: tree({
        branches: [
          { p: "0,7", name: "A", children: [{ p: "0,8", name: "L" }, { p: "0,2", name: "L̄" }] },
          { p: "0,3", name: "B", children: [{ p: "0,6", name: "L" }, { p: "0,4", name: "L̄" }] },
        ],
      }),
      answer: "0,24",
      steps: [
        r`Gọi $A$: "quả của vườn A", $B$: "quả của vườn B", $L$: "quả đạt loại I". Ta có $P(A) = 0{,}7$; $P(B) = 0{,}3$; $P(L \mid A) = 0{,}8$; $P(L \mid B) = 0{,}6$.`,
        r`Công thức xác suất toàn phần: $P(L) = P(A) \cdot P(L \mid A) + P(B) \cdot P(L \mid B)$.`,
        r`$P(L) = 0{,}7 \cdot 0{,}8 + 0{,}3 \cdot 0{,}6 = 0{,}56 + 0{,}18 = 0{,}74$.`,
        r`Công thức Bayes: $P(B \mid L) = \dfrac{P(B) \cdot P(L \mid B)}{P(L)} = \dfrac{0{,}18}{0{,}74} = \dfrac{9}{37}$.`,
        r`$P(B \mid L) \approx 0{,}24$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$ (mặt đất là mặt phẳng $Oxy$, mỗi đơn vị trên các trục ứng với $100$ m), một tuyến cáp treo thẳng nối ga dưới $A(-5; -2; 1)$ với ga trên $B(13; 7; 7)$. Trạm cứu hộ đặt tại điểm $C(3; -1; 0)$ trên mặt đất. Người ta muốn căng một dây thoát hiểm thẳng từ $C$ đến một điểm $M$ trên tuyến cáp sao cho dây ngắn nhất. Khi đó dây dài bao nhiêu mét (làm tròn kết quả đến hàng đơn vị)?`,
      answer: "412",
      steps: [
        r`$\overrightarrow{AB} = (18; 9; 6) = 3 \cdot (6; 3; 2)$, nên tuyến cáp có vectơ chỉ phương $\vec{u} = (6; 3; 2)$.`,
        r`Điểm $M$ trên tuyến cáp: $M(-5 + 6t; -2 + 3t; 1 + 2t)$, với $0 \le t \le 3$ ($t = 0$ là $A$, $t = 3$ là $B$).`,
        r`$\overrightarrow{CM} = (-8 + 6t; -1 + 3t; 1 + 2t)$. Dây ngắn nhất khi $CM$ vuông góc với tuyến cáp: $\overrightarrow{CM} \cdot \vec{u} = 0$.`,
        r`$6(-8 + 6t) + 3(-1 + 3t) + 2(1 + 2t) = 0 \Leftrightarrow 49t - 49 = 0 \Leftrightarrow t = 1$ (thoả mãn $0 \le t \le 3$).`,
        r`Khi đó $M(1; 1; 3)$ và $\overrightarrow{CM} = (-2; 2; 3)$, nên $CM = \sqrt{4 + 4 + 9} = \sqrt{17} \approx 4{,}123$ (đơn vị).`,
        r`Mỗi đơn vị ứng với $100$ m nên dây dài khoảng $412$ m.`,
      ],
    },
    {
      q: r`Một quả bóng được thả rơi từ độ cao $5$ m xuống sàn. Sau mỗi lần chạm sàn, bóng nảy lên đến độ cao bằng $\dfrac{3}{5}$ độ cao của lần rơi ngay trước đó rồi lại rơi xuống. Tính tổng quãng đường quả bóng đi được từ lúc thả đến lúc chạm sàn lần thứ $6$, theo đơn vị mét (làm tròn kết quả đến hàng phần mười).`,
      answer: "18,8",
      steps: [
        r`Lần rơi đầu tiên bóng đi $5$ m. Sau lần chạm sàn thứ $k$, bóng nảy lên rồi rơi xuống cùng một độ cao $h_k = 5 \cdot \left(\dfrac{3}{5}\right)^k$ (m).`,
        r`Đến lúc chạm sàn lần thứ $6$, bóng đã nảy lên và rơi xuống $5$ lần, nên quãng đường là $S = 5 + 2(h_1 + h_2 + h_3 + h_4 + h_5)$.`,
        r`$h_1, h_2, \dots, h_5$ là $5$ số hạng đầu của cấp số nhân có $h_1 = 3$, công bội $q = \dfrac{3}{5}$.`,
        r`$h_1 + \dots + h_5 = h_1 \cdot \dfrac{1 - q^5}{1 - q} = 3 \cdot \dfrac{1 - 0{,}6^5}{0{,}4} = 7{,}5 \cdot (1 - 0{,}07776) = 6{,}9168$.`,
        r`$S = 5 + 2 \cdot 6{,}9168 = 18{,}8336$.`,
        r`Quả bóng đi được khoảng $18{,}8$ m.`,
      ],
    },
  ],
};

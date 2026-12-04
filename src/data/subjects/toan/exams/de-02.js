// Đề luyện thi tốt nghiệp THPT môn Toán, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Họ nguyên hàm của hàm số $f(x) = \cos 2x$ là`,
      options: [r`$\sin 2x + C$`, r`$-\dfrac{1}{2}\sin 2x + C$`, r`$2\sin 2x + C$`, r`$\dfrac{1}{2}\sin 2x + C$`],
      answer: 3,
      explain: r`$\left(\dfrac{1}{2}\sin 2x\right)' = \cos 2x$.`,
    },
    {
      q: r`Cho hàm số $f(x)$ có đạo hàm $f'(x) = x(x - 1)^2(x + 2)$ với mọi $x \in \mathbb{R}$. Số điểm cực trị của hàm số là`,
      options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`],
      answer: 1,
      explain: r`$f'(x)$ đổi dấu khi qua $x = -2$ và $x = 0$, không đổi dấu khi qua $x = 1$ (nghiệm kép). Hàm số có $2$ điểm cực trị.`,
      steps: [
        r`$f'(x) = 0 \Leftrightarrow x = -2$, $x = 0$ hoặc $x = 1$.`,
        r`$x = -2$ và $x = 0$ là nghiệm đơn nên $f'(x)$ đổi dấu khi qua hai điểm này.`,
        r`$x = 1$ là nghiệm kép (do $(x - 1)^2 \ge 0$) nên $f'(x)$ không đổi dấu khi qua $x = 1$.`,
        r`Vậy hàm số có $2$ điểm cực trị.`,
      ],
    },
    {
      q: r`Tiệm cận ngang của đồ thị hàm số $y = \dfrac{3x - 1}{x + 2}$ là đường thẳng`,
      options: [r`$y = 3$`, r`$x = -2$`, r`$y = -\dfrac{1}{2}$`, r`$y = -2$`],
      answer: 0,
      explain: r`$\lim\limits_{x \to \pm\infty} \dfrac{3x - 1}{x + 2} = 3$.`,
    },
    {
      q: r`Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và công bội $q = 2$. Số hạng $u_5$ bằng`,
      options: [r`$24$`, r`$96$`, r`$48$`, r`$11$`],
      answer: 2,
      explain: r`$u_5 = u_1 q^4 = 3 \cdot 16 = 48$.`,
      steps: [
        r`Công thức số hạng tổng quát của cấp số nhân: $u_n = u_1 q^{n - 1}$.`,
        r`$u_5 = 3 \cdot 2^4 = 3 \cdot 16$.`,
        r`Vậy $u_5 = 48$.`,
      ],
    },
    {
      q: r`Tập xác định của hàm số $y = \log_3 (4 - x)$ là`,
      options: [r`$(4; +\infty)$`, r`$(-\infty; 4]$`, r`$\mathbb{R} \setminus \{4\}$`, r`$(-\infty; 4)$`],
      answer: 3,
      explain: r`Điều kiện: $4 - x > 0 \Leftrightarrow x < 4$.`,
    },
    {
      q: r`Trong không gian $Oxyz$, đường thẳng $d\colon \dfrac{x - 1}{2} = \dfrac{y + 3}{-1} = \dfrac{z}{4}$ có một vectơ chỉ phương là`,
      options: [r`$\vec{u} = (1; -3; 0)$`, r`$\vec{u} = (2; -1; 4)$`, r`$\vec{u} = (2; 1; 4)$`, r`$\vec{u} = (-1; 3; 0)$`],
      answer: 1,
      explain: r`Các mẫu số trong phương trình chính tắc cho vectơ chỉ phương $(2; -1; 4)$.`,
    },
    {
      q: r`Trong không gian $Oxyz$, cho $\vec{a} = (1; 2; -2)$ và $\vec{b} = (3; 0; 1)$. Tích vô hướng $\vec{a} \cdot \vec{b}$ bằng`,
      options: [r`$1$`, r`$5$`, r`$-1$`, r`$3$`],
      answer: 0,
      explain: r`$\vec{a} \cdot \vec{b} = 1 \cdot 3 + 2 \cdot 0 + (-2) \cdot 1 = 1$.`,
    },
    {
      q: r`Giá trị của $\displaystyle\int_0^1 e^x\,dx$ bằng`,
      options: [r`$e$`, r`$e + 1$`, r`$e - 1$`, r`$1 - e$`],
      answer: 2,
      explain: r`$\displaystyle\int_0^1 e^x\,dx = e^1 - e^0 = e - 1$.`,
    },
    {
      q: r`Nghiệm của phương trình $3^{2x - 1} = 27$ là`,
      options: [r`$x = 1$`, r`$x = 2$`, r`$x = 3$`, r`$x = 5$`],
      answer: 1,
      explain: r`$2x - 1 = 3 \Leftrightarrow x = 2$.`,
      steps: [
        r`Viết $27 = 3^3$, phương trình thành $3^{2x - 1} = 3^3$.`,
        r`Hai luỹ thừa cùng cơ số bằng nhau: $2x - 1 = 3$.`,
        r`Vậy $x = 2$.`,
      ],
    },
    {
      q: r`Số giờ dùng điện thoại mỗi ngày của $30$ học sinh được cho trong bảng dưới. Nhóm chứa trung vị của mẫu số liệu là`,
      table: {
        head: ["Số giờ", r`$[0; 2)$`, r`$[2; 4)$`, r`$[4; 6)$`, r`$[6; 8)$`, r`$[8; 10)$`],
        rows: [["Số học sinh", "3", "7", "12", "6", "2"]],
      },
      options: [r`$[2; 4)$`, r`$[6; 8)$`, r`$[0; 2)$`, r`$[4; 6)$`],
      answer: 3,
      explain: r`Trung vị là trung bình cộng của giá trị thứ $15$ và thứ $16$. Tần số tích luỹ: $3; 10; 22$, nên cả hai giá trị này thuộc nhóm $[4; 6)$.`,
      steps: [
        r`Cỡ mẫu $n = 30$ nên trung vị là trung bình cộng của giá trị thứ $15$ và thứ $16$.`,
        r`Tần số tích luỹ của các nhóm: $3$; $10$; $22$; $28$; $30$.`,
        r`Giá trị thứ $11$ đến thứ $22$ thuộc nhóm $[4; 6)$, trong đó có giá trị thứ $15$ và $16$.`,
        r`Vậy nhóm chứa trung vị là $[4; 6)$.`,
      ],
    },
    {
      q: r`Một khối lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông bằng $3$ và $4$, chiều cao bằng $5$. Thể tích khối lăng trụ bằng`,
      options: [r`$30$`, r`$60$`, r`$10$`, r`$20$`],
      answer: 0,
      explain: r`$V = S_{\text{đáy}} \cdot h = \dfrac{1}{2} \cdot 3 \cdot 4 \cdot 5 = 30$.`,
      steps: [
        r`Diện tích đáy (tam giác vuông): $S = \dfrac{1}{2} \cdot 3 \cdot 4 = 6$.`,
        r`Thể tích khối lăng trụ: $V = S \cdot h = 6 \cdot 5$.`,
        r`Vậy $V = 30$.`,
      ],
    },
    {
      q: r`Cho hai biến cố $A$, $B$ có $P(A) = 0{,}5$; $P(B) = 0{,}4$ và $P(AB) = 0{,}2$. Xác suất có điều kiện $P(A \mid B)$ bằng`,
      options: [r`$0{,}4$`, r`$0{,}8$`, r`$0{,}5$`, r`$0{,}1$`],
      answer: 2,
      explain: r`$P(A \mid B) = \dfrac{P(AB)}{P(B)} = \dfrac{0{,}2}{0{,}4} = 0{,}5$.`,
      steps: [
        r`Công thức: $P(A \mid B) = \dfrac{P(AB)}{P(B)}$.`,
        r`Thay số: $\dfrac{0{,}2}{0{,}4}$.`,
        r`Vậy $P(A \mid B) = 0{,}5$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Cho hàm số $f(x) = x^3 - 3x^2 - 9x + 5$.`,
      statements: [
        {
          text: r`$f'(x) = 3x^2 - 6x - 9$.`,
          answer: true,
          explain: r`Đạo hàm từng số hạng.`,
        },
        {
          text: r`Hàm số nghịch biến trên khoảng $(-1; 3)$.`,
          answer: true,
          explain: r`$f'(x) = 3(x + 1)(x - 3) < 0 \Leftrightarrow -1 < x < 3$.`,
          steps: [
            r`$f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$.`,
            r`$f'(x) < 0 \Leftrightarrow -1 < x < 3$.`,
            r`Vậy hàm số nghịch biến trên $(-1; 3)$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị cực đại của hàm số bằng $10$.`,
          answer: true,
          explain: r`Hàm số đạt cực đại tại $x = -1$ và $f(-1) = -1 - 3 + 9 + 5 = 10$.`,
          steps: [
            r`$f'(x) = 3(x + 1)(x - 3)$ đổi dấu từ dương sang âm tại $x = -1$, nên hàm số đạt cực đại tại $x = -1$.`,
            r`$f(-1) = (-1)^3 - 3 \cdot 1 - 9 \cdot (-1) + 5 = -1 - 3 + 9 + 5$.`,
            r`$f(-1) = 10$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị nhỏ nhất của hàm số trên đoạn $[0; 4]$ bằng $-15$.`,
          answer: false,
          explain: r`$f(0) = 5$, $f(3) = -22$, $f(4) = -15$. Giá trị nhỏ nhất là $f(3) = -22$.`,
          steps: [
            r`Trên đoạn $[0; 4]$: $f'(x) = 0 \Leftrightarrow x = 3$ (loại $x = -1$ vì không thuộc đoạn).`,
            r`$f(0) = 5$; $f(3) = 27 - 27 - 27 + 5 = -22$; $f(4) = 64 - 48 - 36 + 5 = -15$.`,
            r`Giá trị nhỏ nhất là $f(3) = -22$, không phải $-15$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Gọi $(H)$ là hình phẳng giới hạn bởi đồ thị hàm số $y = \sqrt{x}$, trục hoành và đường thẳng $x = 4$.`,
      statements: [
        {
          text: r`Diện tích của $(H)$ được tính bằng $\displaystyle\int_0^4 \sqrt{x}\,dx$.`,
          answer: true,
          explain: r`Trên $[0; 4]$ ta có $\sqrt{x} \ge 0$ nên $S = \displaystyle\int_0^4 \sqrt{x}\,dx$.`,
        },
        {
          text: r`Diện tích của $(H)$ bằng $\dfrac{16}{3}$.`,
          answer: true,
          explain: r`$S = \dfrac{2}{3} x^{3/2} \Big|_0^4 = \dfrac{2}{3} \cdot 8 = \dfrac{16}{3}$.`,
          steps: [
            r`$\sqrt{x} = x^{1/2}$ có một nguyên hàm là $\dfrac{2}{3} x^{3/2}$.`,
            r`$S = \dfrac{2}{3} x^{3/2} \Big|_0^4 = \dfrac{2}{3} \cdot 4^{3/2}$.`,
            r`$4^{3/2} = 8$ nên $S = \dfrac{16}{3}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Khối tròn xoay tạo thành khi quay $(H)$ quanh trục $Ox$ có thể tích bằng $16\pi$.`,
          answer: false,
          explain: r`$V = \pi \displaystyle\int_0^4 x\,dx = \pi \cdot \dfrac{16}{2} = 8\pi$.`,
          steps: [
            r`Công thức: $V = \pi \displaystyle\int_0^4 \left(\sqrt{x}\right)^2 dx = \pi \displaystyle\int_0^4 x\,dx$.`,
            r`$\displaystyle\int_0^4 x\,dx = \dfrac{x^2}{2}\Big|_0^4 = 8$.`,
            r`$V = 8\pi$, không phải $16\pi$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Đường thẳng $x = 2$ chia $(H)$ thành hai phần có diện tích bằng nhau.`,
          answer: false,
          explain: r`Phần bên trái có diện tích $\dfrac{2}{3} \cdot 2^{3/2} = \dfrac{4\sqrt{2}}{3} \approx 1{,}89$, khác một nửa diện tích $(H)$ là $\dfrac{8}{3} \approx 2{,}67$.`,
          steps: [
            r`Diện tích phần bên trái đường thẳng $x = 2$: $S_1 = \displaystyle\int_0^2 \sqrt{x}\,dx = \dfrac{2}{3} \cdot 2^{3/2} = \dfrac{4\sqrt{2}}{3} \approx 1{,}89$.`,
            r`Một nửa diện tích của $(H)$: $\dfrac{1}{2} \cdot \dfrac{16}{3} = \dfrac{8}{3} \approx 2{,}67$.`,
            r`$S_1 \ne \dfrac{8}{3}$ nên hai phần không bằng nhau. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho điểm $M(1; -1; 2)$ và mặt phẳng $(P)\colon 2x - 2y + z - 3 = 0$.`,
      statements: [
        {
          text: r`$\vec{n} = (2; -2; 1)$ là một vectơ pháp tuyến của $(P)$.`,
          answer: true,
          explain: r`Lấy các hệ số của $x$, $y$, $z$ trong phương trình của $(P)$.`,
        },
        {
          text: r`Điểm $M$ thuộc mặt phẳng $(P)$.`,
          answer: false,
          explain: r`$2 \cdot 1 - 2 \cdot (-1) + 2 - 3 = 3 \ne 0$.`,
        },
        {
          text: r`Khoảng cách từ $M$ đến $(P)$ bằng $1$.`,
          answer: true,
          explain: r`$d(M, (P)) = \dfrac{|3|}{\sqrt{4 + 4 + 1}} = 1$.`,
          steps: [
            r`Thay toạ độ $M$ vào vế trái: $2 \cdot 1 - 2 \cdot (-1) + 2 - 3 = 3$.`,
            r`$|\vec{n}| = \sqrt{2^2 + (-2)^2 + 1^2} = 3$.`,
            r`$d(M, (P)) = \dfrac{|3|}{3} = 1$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Hình chiếu vuông góc của $M$ trên $(P)$ là điểm $H\left(\dfrac{1}{3}; -\dfrac{1}{3}; \dfrac{5}{3}\right)$.`,
          answer: true,
          explain: r`Đường thẳng qua $M$ vuông góc với $(P)$: $x = 1 + 2t$, $y = -1 - 2t$, $z = 2 + t$. Thay vào $(P)$: $9t + 3 = 0 \Leftrightarrow t = -\dfrac{1}{3}$, được $H\left(\dfrac{1}{3}; -\dfrac{1}{3}; \dfrac{5}{3}\right)$.`,
          steps: [
            r`Đường thẳng $\Delta$ qua $M$ và vuông góc với $(P)$ nhận $\vec{n} = (2; -2; 1)$ làm vectơ chỉ phương: $x = 1 + 2t$, $y = -1 - 2t$, $z = 2 + t$.`,
            r`$H$ là giao điểm của $\Delta$ và $(P)$. Thay vào $(P)$: $2(1 + 2t) - 2(-1 - 2t) + (2 + t) - 3 = 0$.`,
            r`Rút gọn: $9t + 3 = 0 \Leftrightarrow t = -\dfrac{1}{3}$.`,
            r`$H\left(1 - \dfrac{2}{3}; -1 + \dfrac{2}{3}; 2 - \dfrac{1}{3}\right) = \left(\dfrac{1}{3}; -\dfrac{1}{3}; \dfrac{5}{3}\right)$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Thời gian tự học mỗi ngày của $40$ học sinh được cho trong bảng sau.`,
      table: {
        head: ["Thời gian (phút)", r`$[30; 60)$`, r`$[60; 90)$`, r`$[90; 120)$`, r`$[120; 150)$`, r`$[150; 180)$`],
        rows: [["Số học sinh", "4", "10", "14", "9", "3"]],
      },
      statements: [
        {
          text: r`Khoảng biến thiên của mẫu số liệu ghép nhóm bằng $150$.`,
          answer: true,
          explain: r`$R = 180 - 30 = 150$.`,
        },
        {
          text: r`Nhóm chứa tứ phân vị thứ ba là $[90; 120)$.`,
          answer: false,
          explain: r`$Q_3$ là trung bình cộng của giá trị thứ $30$ và thứ $31$. Tần số tích luỹ: $4; 14; 28; 37$, nên cả hai thuộc nhóm $[120; 150)$.`,
          steps: [
            r`Cỡ mẫu $n = 40$, $\dfrac{3n}{4} = 30$: $Q_3$ là trung bình cộng của giá trị thứ $30$ và thứ $31$.`,
            r`Tần số tích luỹ: $4$; $14$; $28$; $37$; $40$.`,
            r`Giá trị thứ $29$ đến thứ $37$ thuộc nhóm $[120; 150)$. Vậy nhóm chứa $Q_3$ là $[120; 150)$, không phải $[90; 120)$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm bằng $78$.`,
          answer: true,
          explain: r`$Q_1$ thuộc nhóm $[60; 90)$: $Q_1 = 60 + \dfrac{\frac{40}{4} - 4}{10} \cdot 30 = 78$.`,
          steps: [
            r`$\dfrac{n}{4} = 10$. Tần số tích luỹ $4$; $14$ cho thấy $Q_1$ thuộc nhóm $[60; 90)$ (tần số $10$, tần số tích luỹ của nhóm trước là $4$).`,
            r`$Q_1 = 60 + \dfrac{10 - 4}{10} \cdot (90 - 60)$.`,
            r`$Q_1 = 60 + 18 = 78$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Khoảng tứ phân vị của mẫu số liệu ghép nhóm lớn hơn $50$.`,
          answer: false,
          explain: r`$Q_3 = 120 + \dfrac{30 - 28}{9} \cdot 30 \approx 126{,}67$, nên $\Delta_Q = Q_3 - Q_1 \approx 48{,}67 < 50$.`,
          steps: [
            r`$Q_3$ thuộc nhóm $[120; 150)$ (tần số $9$, tần số tích luỹ của nhóm trước là $28$).`,
            r`$Q_3 = 120 + \dfrac{30 - 28}{9} \cdot 30 \approx 126{,}67$.`,
            r`$\Delta_Q = Q_3 - Q_1 \approx 126{,}67 - 78 = 48{,}67$.`,
            r`$48{,}67 < 50$. Mệnh đề sai.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $2$ và cạnh bên bằng $3$. Góc giữa đường thẳng $SA$ và mặt phẳng $(ABCD)$ bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      answer: "62",
      explain: r`Gọi $O$ là tâm đáy thì $SO \perp (ABCD)$ và $AO = \sqrt{2}$. Góc cần tìm là $\widehat{SAO}$ với $\cos \widehat{SAO} = \dfrac{AO}{SA} = \dfrac{\sqrt{2}}{3}$, suy ra $\widehat{SAO} \approx 62^\circ$.`,
      steps: [
        r`Gọi $O$ là tâm đáy. Hình chóp đều nên $SO \perp (ABCD)$.`,
        r`Hình chiếu của $SA$ trên mặt đáy là $AO$, nên góc cần tìm là $\widehat{SAO}$.`,
        r`$AC = 2\sqrt{2}$ nên $AO = \sqrt{2}$.`,
        r`Tam giác $SAO$ vuông tại $O$: $\cos \widehat{SAO} = \dfrac{AO}{SA} = \dfrac{\sqrt{2}}{3}$.`,
        r`$\widehat{SAO} \approx 61{,}9^\circ$, làm tròn được $62^\circ$.`,
      ],
    },
    {
      q: r`Một cơ sở làm $x$ kg bánh mỗi ngày ($1 \le x \le 20$) với tổng chi phí $C(x) = x^3 - 6x^2 + 30x + 200$ (nghìn đồng). Toàn bộ bánh được bán hết với giá $165$ nghìn đồng mỗi kilôgam. Lợi nhuận lớn nhất trong một ngày của cơ sở là bao nhiêu nghìn đồng?`,
      answer: "772",
      explain: r`Lợi nhuận $L(x) = 165x - C(x) = -x^3 + 6x^2 + 135x - 200$. $L'(x) = -3x^2 + 12x + 135 = 0 \Leftrightarrow x = 9$ (loại $x = -5$). $L'$ đổi dấu từ dương sang âm tại $x = 9$ nên lợi nhuận lớn nhất là $L(9) = 772$.`,
      steps: [
        r`Doanh thu là $165x$ (nghìn đồng). Lợi nhuận: $L(x) = 165x - C(x) = -x^3 + 6x^2 + 135x - 200$ với $1 \le x \le 20$.`,
        r`$L'(x) = -3x^2 + 12x + 135 = -3(x - 9)(x + 5)$.`,
        r`Trên $[1; 20]$: $L'(x) = 0 \Leftrightarrow x = 9$; $L'(x) > 0$ khi $x < 9$ và $L'(x) < 0$ khi $x > 9$.`,
        r`Vậy $L$ lớn nhất tại $x = 9$: $L(9) = -729 + 486 + 1215 - 200$.`,
        r`Lợi nhuận lớn nhất là $772$ nghìn đồng.`,
      ],
    },
    {
      q: r`Một chất điểm chuyển động trên một đường thẳng với vận tốc $v(t) = 3t^2 - 12t + 9$ (m/s), $t$ tính bằng giây. Quãng đường chất điểm đi được trong $4$ giây đầu tiên là bao nhiêu mét?`,
      answer: "12",
      explain: r`$v(t) = 3(t - 1)(t - 3)$ đổi dấu tại $t = 1$ và $t = 3$. Với $F(t) = t^3 - 6t^2 + 9t$: $F(0) = 0$, $F(1) = 4$, $F(3) = 0$, $F(4) = 4$. Quãng đường $= \displaystyle\int_0^4 |v(t)|\,dt = 4 + 4 + 4 = 12$.`,
      steps: [
        r`$v(t) = 3(t - 1)(t - 3)$: $v \ge 0$ trên $[0; 1]$, $v \le 0$ trên $[1; 3]$, $v \ge 0$ trên $[3; 4]$. Vật đổi chiều hai lần, nên quãng đường là $\displaystyle\int_0^4 |v(t)|\,dt$.`,
        r`Một nguyên hàm của $v$: $F(t) = t^3 - 6t^2 + 9t$, với $F(0) = 0$, $F(1) = 4$, $F(3) = 0$, $F(4) = 4$.`,
        r`Từ $0$ đến $1$: đi được $F(1) - F(0) = 4$ (m).`,
        r`Từ $1$ đến $3$: đi được $|F(3) - F(1)| = 4$ (m). Từ $3$ đến $4$: đi được $F(4) - F(3) = 4$ (m).`,
        r`Tổng quãng đường: $4 + 4 + 4 = 12$ (m).`,
      ],
    },
    {
      q: r`Ở một địa phương, tỉ lệ người mắc bệnh X là $1\%$. Một loại xét nghiệm cho kết quả dương tính với $95\%$ số người mắc bệnh và với $2\%$ số người không mắc bệnh. Một người được chọn ngẫu nhiên có kết quả xét nghiệm dương tính. Xác suất để người đó thực sự mắc bệnh X là bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "0,32",
      explain: r`Theo công thức Bayes: $\dfrac{0{,}01 \cdot 0{,}95}{0{,}01 \cdot 0{,}95 + 0{,}99 \cdot 0{,}02} = \dfrac{0{,}0095}{0{,}0293} \approx 0{,}32$.`,
      steps: [
        r`Gọi $B$: "người đó mắc bệnh", $D$: "xét nghiệm dương tính". $P(B) = 0{,}01$; $P(\overline{B}) = 0{,}99$; $P(D \mid B) = 0{,}95$; $P(D \mid \overline{B}) = 0{,}02$.`,
        r`Xác suất toàn phần: $P(D) = 0{,}01 \cdot 0{,}95 + 0{,}99 \cdot 0{,}02 = 0{,}0095 + 0{,}0198 = 0{,}0293$.`,
        r`Công thức Bayes: $P(B \mid D) = \dfrac{P(B) \cdot P(D \mid B)}{P(D)} = \dfrac{0{,}0095}{0{,}0293}$.`,
        r`$P(B \mid D) \approx 0{,}32$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho mặt cầu $(S)$ có tâm $I(1; 2; 3)$, bán kính $5$ và mặt phẳng $(P)\colon 2x - y + 2z + 3 = 0$. Mặt phẳng $(P)$ cắt mặt cầu $(S)$ theo một đường tròn. Bán kính của đường tròn đó bằng bao nhiêu?`,
      answer: "4",
      explain: r`$d(I, (P)) = \dfrac{|2 - 2 + 6 + 3|}{3} = 3$. Bán kính đường tròn: $r = \sqrt{5^2 - 3^2} = 4$.`,
      steps: [
        r`Khoảng cách từ tâm đến mặt phẳng: $d = d(I, (P)) = \dfrac{|2 \cdot 1 - 2 + 2 \cdot 3 + 3|}{\sqrt{4 + 1 + 4}} = \dfrac{9}{3} = 3$.`,
        r`$d = 3 < R = 5$ nên $(P)$ cắt $(S)$ theo một đường tròn bán kính $r$ với $r^2 = R^2 - d^2$.`,
        r`$r = \sqrt{25 - 9} = 4$.`,
      ],
    },
    {
      q: r`Cô Hoa gửi $100$ triệu đồng vào ngân hàng với lãi suất $6\%$ một năm, theo hình thức lãi kép (tiền lãi mỗi năm được nhập vào vốn) và lãi suất không đổi. Sau ít nhất bao nhiêu năm thì cô Hoa có nhiều hơn $150$ triệu đồng?`,
      answer: "7",
      explain: r`Sau $n$ năm có $100 \cdot 1{,}06^n$ triệu đồng. $1{,}06^n > 1{,}5 \Leftrightarrow n > \log_{1{,}06} 1{,}5 \approx 6{,}96$, nên cần ít nhất $7$ năm.`,
      steps: [
        r`Sau $n$ năm, số tiền là $100 \cdot 1{,}06^n$ (triệu đồng).`,
        r`Cần $100 \cdot 1{,}06^n > 150 \Leftrightarrow 1{,}06^n > 1{,}5$.`,
        r`$n > \log_{1{,}06} 1{,}5 \approx 6{,}96$.`,
        r`$n$ là số nguyên nên cần ít nhất $7$ năm.`,
      ],
    },
  ],
};

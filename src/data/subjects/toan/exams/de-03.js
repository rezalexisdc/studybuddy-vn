// Đề luyện thi tốt nghiệp THPT môn Toán, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Trên khoảng $(0; +\infty)$, họ nguyên hàm của hàm số $f(x) = e^x + \dfrac{1}{x}$ là`,
      options: [
        r`$e^x - \dfrac{1}{x^2} + C$`,
        r`$e^x + \ln x + C$`,
        r`$xe^{x-1} + \ln x + C$`,
        r`$e^x - \ln x + C$`,
      ],
      answer: 1,
      explain: r`$\left(e^x + \ln x\right)' = e^x + \dfrac{1}{x}$ với $x > 0$.`,
    },
    {
      q: r`Giá trị cực đại của hàm số $y = x^4 - 2x^2 + 3$ bằng`,
      options: [r`$2$`, r`$0$`, r`$1$`, r`$3$`],
      answer: 3,
      explain: r`$y' = 4x^3 - 4x = 4x(x - 1)(x + 1)$. $y'$ đổi dấu từ dương sang âm tại $x = 0$ nên hàm số đạt cực đại tại $x = 0$, $y(0) = 3$.`,
      steps: [
        r`$y' = 4x^3 - 4x = 4x(x - 1)(x + 1)$; $y' = 0 \Leftrightarrow x = -1$, $x = 0$ hoặc $x = 1$.`,
        r`Xét dấu: $y' > 0$ trên $(-1; 0)$ và $y' < 0$ trên $(0; 1)$, nên hàm số đạt cực đại tại $x = 0$.`,
        r`Giá trị cực đại: $y(0) = 3$.`,
      ],
    },
    {
      q: r`Tiệm cận xiên của đồ thị hàm số $y = \dfrac{x^2 + 1}{x}$ là đường thẳng`,
      options: [r`$y = x$`, r`$y = x + 1$`, r`$x = 0$`, r`$y = 2x$`],
      answer: 0,
      explain: r`$y = x + \dfrac{1}{x}$ và $\dfrac{1}{x} \to 0$ khi $x \to \pm\infty$.`,
    },
    {
      q: r`Tất cả các nghiệm của phương trình $\sin x = \dfrac{1}{2}$ là`,
      options: [
        r`$x = \pm\dfrac{\pi}{6} + k2\pi,\ k \in \mathbb{Z}$`,
        r`$x = \dfrac{\pi}{3} + k2\pi$ và $x = \dfrac{2\pi}{3} + k2\pi,\ k \in \mathbb{Z}$`,
        r`$x = \dfrac{\pi}{6} + k2\pi$ và $x = \dfrac{5\pi}{6} + k2\pi,\ k \in \mathbb{Z}$`,
        r`$x = \dfrac{\pi}{6} + k\pi,\ k \in \mathbb{Z}$`,
      ],
      answer: 2,
      explain: r`$\sin x = \sin\dfrac{\pi}{6} \Leftrightarrow x = \dfrac{\pi}{6} + k2\pi$ hoặc $x = \pi - \dfrac{\pi}{6} + k2\pi$.`,
    },
    {
      q: r`Với $a$ là số thực dương tuỳ ý, $\log_2 (8a)$ bằng`,
      options: [r`$8 + \log_2 a$`, r`$3\log_2 a$`, r`$8\log_2 a$`, r`$3 + \log_2 a$`],
      answer: 3,
      explain: r`$\log_2 (8a) = \log_2 8 + \log_2 a = 3 + \log_2 a$.`,
      steps: [
        r`Lôgarit của một tích: $\log_2 (8a) = \log_2 8 + \log_2 a$.`,
        r`$\log_2 8 = \log_2 2^3 = 3$.`,
        r`Vậy $\log_2 (8a) = 3 + \log_2 a$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A(1; 2; 3)$ và có vectơ pháp tuyến $\vec{n} = (1; -2; 1)$ có phương trình là`,
      options: [
        r`$x - 2y + z = 0$`,
        r`$x + 2y + 3z = 0$`,
        r`$x - 2y + z - 6 = 0$`,
        r`$x - 2y + z + 6 = 0$`,
      ],
      answer: 0,
      explain: r`$1(x - 1) - 2(y - 2) + 1(z - 3) = 0 \Leftrightarrow x - 2y + z = 0$.`,
      steps: [
        r`Mặt phẳng qua $M(x_0; y_0; z_0)$ có vectơ pháp tuyến $(A; B; C)$: $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$.`,
        r`Thay số: $1(x - 1) - 2(y - 2) + 1(z - 3) = 0$.`,
        r`Khai triển: $x - 2y + z - 1 + 4 - 3 = 0 \Leftrightarrow x - 2y + z = 0$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho tam giác $ABC$ với $A(1; 2; 3)$, $B(2; 0; -1)$, $C(0; 4; 1)$. Trọng tâm của tam giác $ABC$ có toạ độ là`,
      options: [r`$(3; 6; 3)$`, r`$(1; 2; 1)$`, r`$\left(\dfrac{3}{2}; 3; \dfrac{3}{2}\right)$`, r`$(1; 2; 3)$`],
      answer: 1,
      explain: r`$G = \left(\dfrac{1 + 2 + 0}{3}; \dfrac{2 + 0 + 4}{3}; \dfrac{3 - 1 + 1}{3}\right) = (1; 2; 1)$.`,
      steps: [
        r`Toạ độ trọng tâm bằng trung bình cộng toạ độ ba đỉnh.`,
        r`$x_G = \dfrac{1 + 2 + 0}{3} = 1$; $y_G = \dfrac{2 + 0 + 4}{3} = 2$; $z_G = \dfrac{3 - 1 + 1}{3} = 1$.`,
        r`Vậy $G(1; 2; 1)$.`,
      ],
    },
    {
      q: r`Cho hàm số $y = f(x)$ liên tục trên đoạn $[a; b]$. Diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = f(x)$, trục hoành và hai đường thẳng $x = a$, $x = b$ là`,
      options: [
        r`$S = \displaystyle\int_a^b f(x)\,dx$`,
        r`$S = \pi\displaystyle\int_a^b f^2(x)\,dx$`,
        r`$S = \displaystyle\int_a^b |f(x)|\,dx$`,
        r`$S = \left|\displaystyle\int_a^b f(x)\,dx\right|$`,
      ],
      answer: 2,
      explain: r`Đây là công thức tính diện tích hình phẳng: $S = \displaystyle\int_a^b |f(x)|\,dx$.`,
    },
    {
      q: r`Giá trị của $\lim\limits_{n \to +\infty} \dfrac{2n + 1}{n - 3}$ bằng`,
      options: [r`$-\dfrac{1}{3}$`, r`$2$`, r`$+\infty$`, r`$1$`],
      answer: 1,
      explain: r`Chia tử và mẫu cho $n$: $\lim \dfrac{2 + \frac{1}{n}}{1 - \frac{3}{n}} = 2$.`,
      steps: [
        r`Chia cả tử và mẫu cho $n$: $\dfrac{2n + 1}{n - 3} = \dfrac{2 + \frac{1}{n}}{1 - \frac{3}{n}}$.`,
        r`Khi $n \to +\infty$: $\dfrac{1}{n} \to 0$ và $\dfrac{3}{n} \to 0$.`,
        r`Giới hạn bằng $\dfrac{2}{1} = 2$.`,
      ],
    },
    {
      q: r`Một mẫu số liệu ghép nhóm có phương sai bằng $16$. Độ lệch chuẩn của mẫu số liệu đó bằng`,
      options: [r`$256$`, r`$8$`, r`$32$`, r`$4$`],
      answer: 3,
      explain: r`Độ lệch chuẩn là căn bậc hai số học của phương sai: $\sqrt{16} = 4$.`,
    },
    {
      q: r`Cho hình hộp $ABCD.A'B'C'D'$. Vectơ $\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AA'}$ bằng vectơ nào dưới đây?`,
      options: [r`$\overrightarrow{AC'}$`, r`$\overrightarrow{AC}$`, r`$\overrightarrow{A'C}$`, r`$\overrightarrow{BD'}$`],
      answer: 0,
      explain: r`Quy tắc hình hộp: $\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AA'} = \overrightarrow{AC'}$.`,
    },
    {
      q: r`Đạo hàm của hàm số $y = \ln (2x + 1)$ trên khoảng $\left(-\dfrac{1}{2}; +\infty\right)$ là`,
      options: [
        r`$y' = \dfrac{1}{2x + 1}$`,
        r`$y' = \dfrac{2}{x}$`,
        r`$y' = \dfrac{2}{2x + 1}$`,
        r`$y' = \dfrac{1}{2(2x + 1)}$`,
      ],
      answer: 2,
      explain: r`$(\ln u)' = \dfrac{u'}{u}$ với $u = 2x + 1$, $u' = 2$.`,
      steps: [
        r`Đặt $u = 2x + 1$ thì $u' = 2$.`,
        r`Công thức: $(\ln u)' = \dfrac{u'}{u}$.`,
        r`Vậy $y' = \dfrac{2}{2x + 1}$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Cho hàm số $f(x) = (x - 2)e^x$.`,
      statements: [
        {
          text: r`$f'(x) = (x - 2)e^x$ với mọi $x \in \mathbb{R}$.`,
          answer: false,
          explain: r`$f'(x) = e^x + (x - 2)e^x = (x - 1)e^x$.`,
          steps: [
            r`Đạo hàm của tích: $(uv)' = u'v + uv'$ với $u = x - 2$, $v = e^x$.`,
            r`$f'(x) = 1 \cdot e^x + (x - 2)e^x$.`,
            r`$f'(x) = (x - 1)e^x$, khác $(x - 2)e^x$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Hàm số đồng biến trên khoảng $(1; +\infty)$.`,
          answer: true,
          explain: r`$f'(x) = (x - 1)e^x > 0 \Leftrightarrow x > 1$.`,
          steps: [
            r`$f'(x) = (x - 1)e^x$ và $e^x > 0$ với mọi $x$.`,
            r`$f'(x) > 0 \Leftrightarrow x - 1 > 0 \Leftrightarrow x > 1$.`,
            r`Vậy hàm số đồng biến trên $(1; +\infty)$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị cực tiểu của hàm số bằng $-e$.`,
          answer: true,
          explain: r`$f'$ đổi dấu từ âm sang dương tại $x = 1$ và $f(1) = -e$.`,
          steps: [
            r`$f'(x) = (x - 1)e^x$: âm khi $x < 1$, dương khi $x > 1$.`,
            r`$f'$ đổi dấu từ âm sang dương tại $x = 1$ nên hàm số đạt cực tiểu tại $x = 1$.`,
            r`$f(1) = (1 - 2)e = -e$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giá trị lớn nhất của hàm số trên đoạn $[0; 2]$ bằng $-2$.`,
          answer: false,
          explain: r`$f(0) = -2$, $f(1) = -e$, $f(2) = 0$. Giá trị lớn nhất là $f(2) = 0$.`,
          steps: [
            r`Trên $[0; 2]$: $f'(x) = 0 \Leftrightarrow x = 1$.`,
            r`$f(0) = -2$; $f(1) = -e \approx -2{,}72$; $f(2) = 0$.`,
            r`Giá trị lớn nhất là $f(2) = 0$, không phải $-2$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một vật bắt đầu chuyển động thẳng từ trạng thái nghỉ với gia tốc $a(t) = 6 - 2t$ (m/s²), trong đó $t$ là thời gian tính bằng giây kể từ lúc bắt đầu chuyển động, $0 \le t \le 6$.`,
      statements: [
        {
          text: r`Vận tốc của vật tại thời điểm $t$ là $v(t) = 6t - t^2$ (m/s).`,
          answer: true,
          explain: r`$v(t) = \displaystyle\int (6 - 2t)\,dt = 6t - t^2 + C$ và $v(0) = 0$ nên $C = 0$.`,
          steps: [
            r`Vận tốc là nguyên hàm của gia tốc: $v(t) = \displaystyle\int (6 - 2t)\,dt = 6t - t^2 + C$.`,
            r`Vật xuất phát từ trạng thái nghỉ: $v(0) = 0 \Rightarrow C = 0$.`,
            r`Vậy $v(t) = 6t - t^2$ (m/s). Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Vận tốc lớn nhất của vật là $9$ m/s.`,
          answer: true,
          explain: r`$v(t) = 9 - (t - 3)^2 \le 9$, dấu bằng xảy ra khi $t = 3$.`,
          steps: [
            r`$v'(t) = a(t) = 6 - 2t = 0 \Leftrightarrow t = 3$.`,
            r`$v'(t) > 0$ khi $t < 3$ và $v'(t) < 0$ khi $t > 3$, nên $v$ lớn nhất tại $t = 3$.`,
            r`$v(3) = 18 - 9 = 9$ (m/s). Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Trong $3$ giây đầu tiên, vật đi được $27$ m.`,
          answer: false,
          explain: r`$\displaystyle\int_0^3 (6t - t^2)\,dt = \left(3t^2 - \dfrac{t^3}{3}\right)\Big|_0^3 = 27 - 9 = 18$ (m).`,
          steps: [
            r`Trên $[0; 3]$ ta có $v(t) = t(6 - t) \ge 0$, nên quãng đường là $\displaystyle\int_0^3 (6t - t^2)\,dt$.`,
            r`Nguyên hàm: $3t^2 - \dfrac{t^3}{3}$.`,
            r`$\left(3t^2 - \dfrac{t^3}{3}\right)\Big|_0^3 = 27 - 9 = 18$ (m), không phải $27$ m. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Vật dừng lại tại thời điểm $t = 6$ giây.`,
          answer: true,
          explain: r`$v(6) = 36 - 36 = 0$.`,
        },
      ],
    },
    {
      q: r`Trong không gian $Oxyz$, cho đường thẳng $d\colon \begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3 + 2t \end{cases}$ và mặt phẳng $(P)\colon x + y + z - 6 = 0$.`,
      statements: [
        {
          text: r`Đường thẳng $d$ đi qua điểm $A(1; 2; 3)$.`,
          answer: true,
          explain: r`Ứng với $t = 0$.`,
        },
        {
          text: r`$\vec{u} = (1; -1; 2)$ là một vectơ chỉ phương của $d$.`,
          answer: true,
          explain: r`Lấy các hệ số của $t$ trong phương trình tham số.`,
        },
        {
          text: r`Đường thẳng $d$ song song với mặt phẳng $(P)$.`,
          answer: false,
          explain: r`$\vec{u} \cdot \vec{n} = 1 - 1 + 2 = 2 \ne 0$ nên $d$ cắt $(P)$ (tại chính điểm $A$, vì $1 + 2 + 3 - 6 = 0$).`,
          steps: [
            r`Vectơ chỉ phương của $d$: $\vec{u} = (1; -1; 2)$. Vectơ pháp tuyến của $(P)$: $\vec{n} = (1; 1; 1)$.`,
            r`$\vec{u} \cdot \vec{n} = 1 - 1 + 2 = 2 \ne 0$.`,
            r`Vì $\vec{u}$ không vuông góc với $\vec{n}$ nên $d$ cắt $(P)$, không song song. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Góc giữa đường thẳng $d$ và mặt phẳng $(P)$ lớn hơn $30^\circ$.`,
          answer: false,
          explain: r`$\sin \alpha = \dfrac{|\vec{u} \cdot \vec{n}|}{|\vec{u}| \cdot |\vec{n}|} = \dfrac{2}{\sqrt{6} \cdot \sqrt{3}} = \dfrac{\sqrt{2}}{3} \approx 0{,}47 < \sin 30^\circ$, nên $\alpha \approx 28^\circ < 30^\circ$.`,
          steps: [
            r`Gọi $\alpha$ là góc giữa $d$ và $(P)$: $\sin \alpha = \dfrac{|\vec{u} \cdot \vec{n}|}{|\vec{u}| \cdot |\vec{n}|}$.`,
            r`$|\vec{u} \cdot \vec{n}| = 2$; $|\vec{u}| = \sqrt{1 + 1 + 4} = \sqrt{6}$; $|\vec{n}| = \sqrt{3}$.`,
            r`$\sin \alpha = \dfrac{2}{\sqrt{18}} = \dfrac{\sqrt{2}}{3} \approx 0{,}47$.`,
            r`$0{,}47 < 0{,}5 = \sin 30^\circ$ nên $\alpha < 30^\circ$ (cụ thể $\alpha \approx 28^\circ$). Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một lớp có $40$ học sinh, trong đó $25$ bạn thích bóng đá, $18$ bạn thích cầu lông và $10$ bạn thích cả hai môn. Chọn ngẫu nhiên một học sinh của lớp. Gọi $A$ là biến cố "Bạn được chọn thích bóng đá", $B$ là biến cố "Bạn được chọn thích cầu lông".`,
      statements: [
        {
          text: r`$P(A) = 0{,}625$.`,
          answer: true,
          explain: r`$P(A) = \dfrac{25}{40} = 0{,}625$.`,
        },
        {
          text: r`Xác suất để bạn được chọn thích ít nhất một trong hai môn bằng $0{,}8$.`,
          answer: false,
          explain: r`$P(A \cup B) = \dfrac{25 + 18 - 10}{40} = \dfrac{33}{40} = 0{,}825$.`,
          steps: [
            r`Số bạn thích ít nhất một môn: $25 + 18 - 10 = 33$ (trừ $10$ bạn bị đếm hai lần).`,
            r`$P(A \cup B) = \dfrac{33}{40} = 0{,}825$.`,
            r`$0{,}825 \ne 0{,}8$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$P(B \mid A) = 0{,}4$.`,
          answer: true,
          explain: r`Trong $25$ bạn thích bóng đá có $10$ bạn thích cầu lông: $P(B \mid A) = \dfrac{10}{25} = 0{,}4$.`,
          steps: [
            r`$P(B \mid A) = \dfrac{P(AB)}{P(A)} = \dfrac{n(AB)}{n(A)}$.`,
            r`$n(A) = 25$, $n(AB) = 10$.`,
            r`$P(B \mid A) = \dfrac{10}{25} = 0{,}4$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$A$ và $B$ là hai biến cố độc lập.`,
          answer: false,
          explain: r`$P(A) \cdot P(B) = 0{,}625 \cdot 0{,}45 = 0{,}28125 \ne P(AB) = 0{,}25$.`,
          steps: [
            r`$A$ và $B$ độc lập khi và chỉ khi $P(AB) = P(A) \cdot P(B)$.`,
            r`$P(A) = 0{,}625$; $P(B) = \dfrac{18}{40} = 0{,}45$; $P(AB) = \dfrac{10}{40} = 0{,}25$.`,
            r`$P(A) \cdot P(B) = 0{,}28125 \ne 0{,}25$. Hai biến cố không độc lập. Mệnh đề sai.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình lăng trụ tam giác đều $ABC.A'B'C'$ có cạnh đáy bằng $2$ và cạnh bên bằng $3$. Khoảng cách từ điểm $A$ đến mặt phẳng $(A'BC)$ bằng bao nhiêu?`,
      answer: "1,5",
      explain: r`Gọi $M$ là trung điểm $BC$ thì $AM = \sqrt{3}$ và $BC \perp (A'AM)$. Kẻ $AH \perp A'M$ thì $AH \perp (A'BC)$ và $AH = \dfrac{AA' \cdot AM}{\sqrt{AA'^2 + AM^2}} = \dfrac{3\sqrt{3}}{\sqrt{12}} = 1{,}5$.`,
      steps: [
        r`Gọi $M$ là trung điểm $BC$. Tam giác $ABC$ đều cạnh $2$ nên $AM \perp BC$ và $AM = \dfrac{2\sqrt{3}}{2} = \sqrt{3}$.`,
        r`$BC \perp AM$ và $BC \perp AA'$ nên $BC \perp (A'AM)$.`,
        r`Kẻ $AH \perp A'M$ tại $H$. Khi đó $AH \perp BC$, suy ra $AH \perp (A'BC)$. Khoảng cách cần tìm là $AH$.`,
        r`Tam giác $A'AM$ vuông tại $A$: $AH = \dfrac{AA' \cdot AM}{\sqrt{AA'^2 + AM^2}} = \dfrac{3\sqrt{3}}{\sqrt{9 + 3}}$.`,
        r`$AH = \dfrac{3\sqrt{3}}{2\sqrt{3}} = 1{,}5$.`,
      ],
    },
    {
      q: r`Một hãng nước giải khát muốn làm lon hình trụ có thể tích $1000$ cm³. Để diện tích toàn phần của lon nhỏ nhất (ít tốn vật liệu nhất) thì bán kính đáy của lon bằng bao nhiêu centimét (làm tròn kết quả đến hàng phần mười)?`,
      answer: "5,4",
      explain: r`$h = \dfrac{1000}{\pi r^2}$ nên $S(r) = 2\pi r^2 + 2\pi r h = 2\pi r^2 + \dfrac{2000}{r}$. $S'(r) = 4\pi r - \dfrac{2000}{r^2} = 0 \Leftrightarrow r = \sqrt[3]{\dfrac{500}{\pi}} \approx 5{,}4$, và $S'$ đổi dấu từ âm sang dương tại đó.`,
      steps: [
        r`Gọi $r$, $h$ (cm) là bán kính đáy và chiều cao. Thể tích: $\pi r^2 h = 1000 \Rightarrow h = \dfrac{1000}{\pi r^2}$.`,
        r`Diện tích toàn phần: $S(r) = 2\pi r^2 + 2\pi r h = 2\pi r^2 + \dfrac{2000}{r}$ với $r > 0$.`,
        r`$S'(r) = 4\pi r - \dfrac{2000}{r^2}$; $S'(r) = 0 \Leftrightarrow r^3 = \dfrac{500}{\pi}$.`,
        r`$S'$ đổi dấu từ âm sang dương tại $r = \sqrt[3]{\dfrac{500}{\pi}}$ nên $S$ nhỏ nhất tại đó.`,
        r`$r = \sqrt[3]{\dfrac{500}{\pi}} \approx 5{,}4$ (cm).`,
      ],
    },
    {
      q: r`Một bình hoa có dạng khối tròn xoay, tạo thành khi quay quanh trục $Ox$ hình phẳng giới hạn bởi đồ thị hàm số $y = \sin x + 2$, trục $Ox$ và hai đường thẳng $x = 0$, $x = 2\pi$ (đơn vị trên mỗi trục là đềximét). Thể tích của bình hoa là bao nhiêu đềximét khối (bỏ qua độ dày của thành bình, làm tròn kết quả đến hàng phần mười)?`,
      answer: "88,8",
      explain: r`$V = \pi \displaystyle\int_0^{2\pi} (\sin x + 2)^2\,dx = \pi \displaystyle\int_0^{2\pi} \left(\sin^2 x + 4\sin x + 4\right)dx = \pi(\pi + 0 + 8\pi) = 9\pi^2 \approx 88{,}8$.`,
      steps: [
        r`Công thức: $V = \pi \displaystyle\int_0^{2\pi} (\sin x + 2)^2\,dx$.`,
        r`Khai triển: $(\sin x + 2)^2 = \sin^2 x + 4\sin x + 4$, với $\sin^2 x = \dfrac{1 - \cos 2x}{2}$.`,
        r`$\displaystyle\int_0^{2\pi} \sin^2 x\,dx = \pi$; $\displaystyle\int_0^{2\pi} 4\sin x\,dx = 0$; $\displaystyle\int_0^{2\pi} 4\,dx = 8\pi$.`,
        r`$V = \pi(\pi + 0 + 8\pi) = 9\pi^2$.`,
        r`$9\pi^2 \approx 88{,}8$ (dm³).`,
      ],
    },
    {
      q: r`Hộp I có $3$ viên bi đỏ và $2$ viên bi xanh. Hộp II có $2$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên một viên bi từ hộp I bỏ sang hộp II, rồi lấy ngẫu nhiên một viên bi từ hộp II. Xác suất để viên bi lấy ra từ hộp II là bi đỏ bằng bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "0,37",
      explain: r`Theo công thức xác suất toàn phần: $\dfrac{3}{5} \cdot \dfrac{3}{7} + \dfrac{2}{5} \cdot \dfrac{2}{7} = \dfrac{13}{35} \approx 0{,}37$.`,
      steps: [
        r`Gọi $A$: "viên bi chuyển sang là bi đỏ", $P(A) = \dfrac{3}{5}$, $P(\overline{A}) = \dfrac{2}{5}$. Gọi $B$: "viên bi lấy từ hộp II là bi đỏ".`,
        r`Nếu chuyển bi đỏ, hộp II có $3$ đỏ trong $7$ viên: $P(B \mid A) = \dfrac{3}{7}$.`,
        r`Nếu chuyển bi xanh, hộp II có $2$ đỏ trong $7$ viên: $P(B \mid \overline{A}) = \dfrac{2}{7}$.`,
        r`$P(B) = \dfrac{3}{5} \cdot \dfrac{3}{7} + \dfrac{2}{5} \cdot \dfrac{2}{7} = \dfrac{13}{35}$.`,
        r`$\dfrac{13}{35} \approx 0{,}37$.`,
      ],
    },
    {
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét, mặt đất là mặt phẳng $Oxy$), một cột ăng-ten có đỉnh $S(0; 0; 12)$ được giữ bằng hai dây cáp thẳng nối $S$ với hai điểm $A(4; 3; 0)$ và $B(-3; 4; 0)$ trên mặt đất. Góc giữa hai dây cáp bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      answer: "32",
      explain: r`$\overrightarrow{SA} = (4; 3; -12)$, $\overrightarrow{SB} = (-3; 4; -12)$, $SA = SB = 13$. $\cos \widehat{ASB} = \dfrac{-12 + 12 + 144}{13 \cdot 13} = \dfrac{144}{169}$, suy ra $\widehat{ASB} \approx 32^\circ$.`,
      steps: [
        r`$\overrightarrow{SA} = (4; 3; -12)$ và $\overrightarrow{SB} = (-3; 4; -12)$.`,
        r`$SA = \sqrt{16 + 9 + 144} = 13$ và $SB = \sqrt{9 + 16 + 144} = 13$.`,
        r`$\overrightarrow{SA} \cdot \overrightarrow{SB} = -12 + 12 + 144 = 144$.`,
        r`$\cos \widehat{ASB} = \dfrac{144}{13 \cdot 13} = \dfrac{144}{169}$.`,
        r`$\widehat{ASB} \approx 31{,}6^\circ$, làm tròn được $32^\circ$.`,
      ],
    },
    {
      q: r`Một chất phóng xạ có chu kì bán rã là $8$ ngày: sau $t$ ngày, khối lượng chất còn lại là $m(t) = m_0 \left(\dfrac{1}{2}\right)^{t/8}$, với $m_0$ là khối lượng ban đầu. Sau bao nhiêu ngày thì khối lượng chất đó còn lại $10\%$ so với ban đầu (làm tròn kết quả đến hàng phần mười)?`,
      answer: "26,6",
      explain: r`$\left(\dfrac{1}{2}\right)^{t/8} = 0{,}1 \Leftrightarrow \dfrac{t}{8} = \log_2 10 \Leftrightarrow t = 8\log_2 10 \approx 26{,}6$.`,
      steps: [
        r`Còn lại $10\%$ nghĩa là $m(t) = 0{,}1 m_0$, tức $\left(\dfrac{1}{2}\right)^{t/8} = 0{,}1$.`,
        r`$2^{-t/8} = 10^{-1} \Leftrightarrow 2^{t/8} = 10 \Leftrightarrow \dfrac{t}{8} = \log_2 10$.`,
        r`$t = 8\log_2 10 \approx 8 \cdot 3{,}3219$.`,
        r`$t \approx 26{,}6$ (ngày).`,
      ],
    },
  ],
};

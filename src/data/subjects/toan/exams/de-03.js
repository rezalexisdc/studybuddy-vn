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
    },
    {
      q: r`Trong không gian $Oxyz$, cho tam giác $ABC$ với $A(1; 2; 3)$, $B(2; 0; -1)$, $C(0; 4; 1)$. Trọng tâm của tam giác $ABC$ có toạ độ là`,
      options: [r`$(3; 6; 3)$`, r`$(1; 2; 1)$`, r`$\left(\dfrac{3}{2}; 3; \dfrac{3}{2}\right)$`, r`$(1; 2; 3)$`],
      answer: 1,
      explain: r`$G = \left(\dfrac{1 + 2 + 0}{3}; \dfrac{2 + 0 + 4}{3}; \dfrac{3 - 1 + 1}{3}\right) = (1; 2; 1)$.`,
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
        },
        {
          text: r`Hàm số đồng biến trên khoảng $(1; +\infty)$.`,
          answer: true,
          explain: r`$f'(x) = (x - 1)e^x > 0 \Leftrightarrow x > 1$.`,
        },
        {
          text: r`Giá trị cực tiểu của hàm số bằng $-e$.`,
          answer: true,
          explain: r`$f'$ đổi dấu từ âm sang dương tại $x = 1$ và $f(1) = -e$.`,
        },
        {
          text: r`Giá trị lớn nhất của hàm số trên đoạn $[0; 2]$ bằng $-2$.`,
          answer: false,
          explain: r`$f(0) = -2$, $f(1) = -e$, $f(2) = 0$. Giá trị lớn nhất là $f(2) = 0$.`,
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
        },
        {
          text: r`Vận tốc lớn nhất của vật là $9$ m/s.`,
          answer: true,
          explain: r`$v(t) = 9 - (t - 3)^2 \le 9$, dấu bằng xảy ra khi $t = 3$.`,
        },
        {
          text: r`Trong $3$ giây đầu tiên, vật đi được $27$ m.`,
          answer: false,
          explain: r`$\displaystyle\int_0^3 (6t - t^2)\,dt = \left(3t^2 - \dfrac{t^3}{3}\right)\Big|_0^3 = 27 - 9 = 18$ (m).`,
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
        },
        {
          text: r`Góc giữa đường thẳng $d$ và mặt phẳng $(P)$ lớn hơn $30^\circ$.`,
          answer: false,
          explain: r`$\sin \alpha = \dfrac{|\vec{u} \cdot \vec{n}|}{|\vec{u}| \cdot |\vec{n}|} = \dfrac{2}{\sqrt{6} \cdot \sqrt{3}} = \dfrac{\sqrt{2}}{3} \approx 0{,}47 < \sin 30^\circ$, nên $\alpha \approx 28^\circ < 30^\circ$.`,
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
        },
        {
          text: r`$P(B \mid A) = 0{,}4$.`,
          answer: true,
          explain: r`Trong $25$ bạn thích bóng đá có $10$ bạn thích cầu lông: $P(B \mid A) = \dfrac{10}{25} = 0{,}4$.`,
        },
        {
          text: r`$A$ và $B$ là hai biến cố độc lập.`,
          answer: false,
          explain: r`$P(A) \cdot P(B) = 0{,}625 \cdot 0{,}45 = 0{,}28125 \ne P(AB) = 0{,}25$.`,
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho hình lăng trụ tam giác đều $ABC.A'B'C'$ có cạnh đáy bằng $2$ và cạnh bên bằng $3$. Khoảng cách từ điểm $A$ đến mặt phẳng $(A'BC)$ bằng bao nhiêu?`,
      answer: "1,5",
      explain: r`Gọi $M$ là trung điểm $BC$ thì $AM = \sqrt{3}$ và $BC \perp (A'AM)$. Kẻ $AH \perp A'M$ thì $AH \perp (A'BC)$ và $AH = \dfrac{AA' \cdot AM}{\sqrt{AA'^2 + AM^2}} = \dfrac{3\sqrt{3}}{\sqrt{12}} = 1{,}5$.`,
    },
    {
      q: r`Một hãng nước giải khát muốn làm lon hình trụ có thể tích $1000$ cm³. Để diện tích toàn phần của lon nhỏ nhất (ít tốn vật liệu nhất) thì bán kính đáy của lon bằng bao nhiêu centimét (làm tròn kết quả đến hàng phần mười)?`,
      answer: "5,4",
      explain: r`$h = \dfrac{1000}{\pi r^2}$ nên $S(r) = 2\pi r^2 + 2\pi r h = 2\pi r^2 + \dfrac{2000}{r}$. $S'(r) = 4\pi r - \dfrac{2000}{r^2} = 0 \Leftrightarrow r = \sqrt[3]{\dfrac{500}{\pi}} \approx 5{,}4$, và $S'$ đổi dấu từ âm sang dương tại đó.`,
    },
    {
      q: r`Một bình hoa có dạng khối tròn xoay, tạo thành khi quay quanh trục $Ox$ hình phẳng giới hạn bởi đồ thị hàm số $y = \sin x + 2$, trục $Ox$ và hai đường thẳng $x = 0$, $x = 2\pi$ (đơn vị trên mỗi trục là đềximét). Thể tích của bình hoa là bao nhiêu đềximét khối (bỏ qua độ dày của thành bình, làm tròn kết quả đến hàng phần mười)?`,
      answer: "88,8",
      explain: r`$V = \pi \displaystyle\int_0^{2\pi} (\sin x + 2)^2\,dx = \pi \displaystyle\int_0^{2\pi} \left(\sin^2 x + 4\sin x + 4\right)dx = \pi(\pi + 0 + 8\pi) = 9\pi^2 \approx 88{,}8$.`,
    },
    {
      q: r`Hộp I có $3$ viên bi đỏ và $2$ viên bi xanh. Hộp II có $2$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên một viên bi từ hộp I bỏ sang hộp II, rồi lấy ngẫu nhiên một viên bi từ hộp II. Xác suất để viên bi lấy ra từ hộp II là bi đỏ bằng bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,
      answer: "0,37",
      explain: r`Theo công thức xác suất toàn phần: $\dfrac{3}{5} \cdot \dfrac{3}{7} + \dfrac{2}{5} \cdot \dfrac{2}{7} = \dfrac{13}{35} \approx 0{,}37$.`,
    },
    {
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét, mặt đất là mặt phẳng $Oxy$), một cột ăng-ten có đỉnh $S(0; 0; 12)$ được giữ bằng hai dây cáp thẳng nối $S$ với hai điểm $A(4; 3; 0)$ và $B(-3; 4; 0)$ trên mặt đất. Góc giữa hai dây cáp bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`,
      answer: "32",
      explain: r`$\overrightarrow{SA} = (4; 3; -12)$, $\overrightarrow{SB} = (-3; 4; -12)$, $SA = SB = 13$. $\cos \widehat{ASB} = \dfrac{-12 + 12 + 144}{13 \cdot 13} = \dfrac{144}{169}$, suy ra $\widehat{ASB} \approx 32^\circ$.`,
    },
    {
      q: r`Một chất phóng xạ có chu kì bán rã là $8$ ngày: sau $t$ ngày, khối lượng chất còn lại là $m(t) = m_0 \left(\dfrac{1}{2}\right)^{t/8}$, với $m_0$ là khối lượng ban đầu. Sau bao nhiêu ngày thì khối lượng chất đó còn lại $10\%$ so với ban đầu (làm tròn kết quả đến hàng phần mười)?`,
      answer: "26,6",
      explain: r`$\left(\dfrac{1}{2}\right)^{t/8} = 0{,}1 \Leftrightarrow \dfrac{t}{8} = \log_2 10 \Leftrightarrow t = 8\log_2 10 \approx 26{,}6$.`,
    },
  ],
};

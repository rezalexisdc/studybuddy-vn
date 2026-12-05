// Toán 12, chương 1: Cực trị của hàm số. Nối tiếp bài 12-don-dieu.
const r = String.raw;

// Đồ thị y = x³ − 3x² + 1 (đường cong tính từ hàm số).
const graph = `<svg viewBox="0 0 239.2 303.6" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1" opacity="0.15"><line x1="27.6" y1="0" x2="27.6" y2="303.6"/><line x1="73.6" y1="0" x2="73.6" y2="303.6"/><line x1="119.6" y1="0" x2="119.6" y2="303.6"/><line x1="165.6" y1="0" x2="165.6" y2="303.6"/><line x1="211.6" y1="0" x2="211.6" y2="303.6"/><line x1="0" y1="303.6" x2="239.2" y2="303.6"/><line x1="0" y1="257.6" x2="239.2" y2="257.6"/><line x1="0" y1="211.6" x2="239.2" y2="211.6"/><line x1="0" y1="165.6" x2="239.2" y2="165.6"/><line x1="0" y1="119.6" x2="239.2" y2="119.6"/><line x1="0" y1="73.6" x2="239.2" y2="73.6"/><line x1="0" y1="27.6" x2="239.2" y2="27.6"/></g><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="119.6" x2="238.2" y2="119.6"/><polyline points="232.8,117 238.2,119.6 232.8,122.2"/><line x1="73.6" y1="303.6" x2="73.6" y2="1"/><polyline points="71,6.4 73.6,1 76.2,6.4"/><line x1="27.6" y1="116.6" x2="27.6" y2="122.6"/><line x1="119.6" y1="116.6" x2="119.6" y2="122.6"/><line x1="165.6" y1="116.6" x2="165.6" y2="122.6"/><line x1="211.6" y1="116.6" x2="211.6" y2="122.6"/><line x1="70.6" y1="257.6" x2="76.6" y2="257.6"/><line x1="70.6" y1="73.6" x2="76.6" y2="73.6"/></g><g stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="5 4"><line x1="165.6" y1="257.6" x2="165.6" y2="119.6"/><line x1="165.6" y1="257.6" x2="73.6" y2="257.6"/></g><g stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><path d="M23.9 292.5L26.1 271.4L28.3 251.6L30.4 233.1L32.6 215.7L34.8 199.4L37 184.4L39.1 170.4L41.3 157.5L43.5 145.6L45.7 134.8L47.8 125L50 116.1L52.2 108.1L54.4 101.1L56.5 94.9L58.7 89.6L60.9 85.1L63.1 81.4L65.2 78.4L67.4 76.2L69.6 74.7L71.8 73.8L73.9 73.6L76.1 74L78.3 75L80.5 76.5L82.6 78.6L84.8 81.1L87 84.1L89.2 87.6L91.3 91.5L93.5 95.7L95.7 100.3L97.9 105.2L100 110.4L102.2 115.9L104.4 121.6L106.6 127.5L108.7 133.6L110.9 139.8L113.1 146.2L115.3 152.6L117.4 159.1L119.6 165.6L121.8 172.1L123.9 178.6L126.1 185L128.3 191.4L130.5 197.6L132.6 203.7L134.8 209.6L137 215.3L139.2 220.8L141.3 226L143.5 230.9L145.7 235.5L147.9 239.7L150 243.6L152.2 247.1L154.4 250.1L156.6 252.6L158.7 254.7L160.9 256.2L163.1 257.2L165.3 257.6L167.4 257.4L169.6 256.5L171.8 255L174 252.8L176.1 249.8L178.3 246.1L180.5 241.6L182.7 236.3L184.8 230.1L187 223.1L189.2 215.1L191.4 206.2L193.5 196.4L195.7 185.6L197.9 173.7L200.1 160.8L202.2 146.8L204.4 131.8L206.6 115.5L208.8 98.1L210.9 79.6L213.1 59.8L215.3 38.7L217.5 16.3"/></g><g fill="currentColor"><circle cx="73.6" cy="73.6" r="3"/><circle cx="165.6" cy="257.6" r="3"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="231.2" y="135.6">x</text><text x="63.6" y="12">y</text><text x="64.6" y="134.6">O</text><text x="27.6" y="135.6">−1</text><text x="119.6" y="135.6">1</text><text x="165.6" y="135.6">2</text><text x="211.6" y="135.6">3</text><text x="62.6" y="261.6">−3</text><text x="62.6" y="77.6">1</text><text x="108.1" y="52.9">cực đại</text><text x="200.1" y="269.1">cực tiểu</text></g></svg>`;
// Bảng biến thiên của y = x³ − 3x² + 1.
const bbtCubic = `<svg viewBox="0 0 340 152" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="30" x2="340" y2="30"/><line x1="0" y1="60" x2="340" y2="60"/><line x1="52" y1="0" x2="52" y2="152"/></g><g stroke="currentColor" fill="none" stroke-width="1.3"><line x1="93" y1="125.1" x2="143" y2="88.9"/><polyline points="137.1,89.9 143,88.9 140.2,94.2"/><line x1="173" y1="88.9" x2="223" y2="125.1"/><polyline points="220.2,119.8 223,125.1 217.1,124.1"/><line x1="253" y1="125.1" x2="303" y2="88.9"/><polyline points="297.1,89.9 303,88.9 300.2,94.2"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="26" y="20">x</text><text x="26" y="50">y′</text><text x="26" y="110">y</text><text x="78" y="20">−∞</text><text x="78" y="140">−∞</text><text x="158" y="20">0</text><text x="158" y="50">0</text><text x="158" y="82">1</text><text x="238" y="20">2</text><text x="238" y="50">0</text><text x="238" y="140">−3</text><text x="318" y="20">+∞</text><text x="318" y="82">+∞</text><text x="118" y="50">+</text><text x="198" y="50">−</text><text x="278" y="50">+</text></g></svg>`;
// Bảng biến thiên của y = (x² + 3)/(x − 1).
const bbtRational = `<svg viewBox="0 0 360 152" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="30" x2="360" y2="30"/><line x1="0" y1="60" x2="360" y2="60"/><line x1="52" y1="0" x2="52" y2="152"/><line x1="206" y1="30" x2="206" y2="152"/><line x1="210" y1="30" x2="210" y2="152"/></g><g stroke="currentColor" fill="none" stroke-width="1.3"><line x1="93" y1="122.6" x2="128" y2="91.4"/><polyline points="122.2,93 128,91.4 125.7,96.9"/><line x1="158" y1="96.1" x2="176" y2="117.9"/><polyline points="174.6,112 176,117.9 170.5,115.4"/><line x1="240" y1="96.1" x2="258" y2="117.9"/><polyline points="256.6,112 258,117.9 252.5,115.4"/><line x1="288" y1="122.6" x2="323" y2="91.4"/><polyline points="317.2,93 323,91.4 320.7,96.9"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="26" y="20">x</text><text x="26" y="50">y′</text><text x="26" y="110">y</text><text x="78" y="20">−∞</text><text x="78" y="140">−∞</text><text x="143" y="20">−1</text><text x="143" y="50">0</text><text x="143" y="82">−2</text><text x="208" y="20">1</text><text x="191" y="140">−∞</text><text x="225" y="82">+∞</text><text x="273" y="20">3</text><text x="273" y="50">0</text><text x="273" y="140">6</text><text x="338" y="20">+∞</text><text x="338" y="82">+∞</text><text x="110.5" y="50">+</text><text x="175.5" y="50">−</text><text x="240.5" y="50">−</text><text x="305.5" y="50">+</text></g></svg>`;
// Bảng biến thiên cho câu luyện tập 1.
const bbtPractice = `<svg viewBox="0 0 360 152" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="30" x2="360" y2="30"/><line x1="0" y1="60" x2="360" y2="60"/><line x1="52" y1="0" x2="52" y2="152"/></g><g stroke="currentColor" fill="none" stroke-width="1.3"><line x1="93" y1="91.4" x2="128" y2="122.6"/><polyline points="125.7,117.1 128,122.6 122.2,121"/><line x1="158" y1="124" x2="193" y2="95.8"/><polyline points="187.2,97.2 193,95.8 190.4,101.3"/><line x1="223" y1="91.8" x2="258" y2="110.6"/><polyline points="254.5,105.7 258,110.6 252,110.3"/><line x1="288" y1="109.2" x2="323" y2="87.4"/><polyline points="317,88 323,87.4 319.8,92.4"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="26" y="20">x</text><text x="26" y="50">f′(x)</text><text x="26" y="110">f(x)</text><text x="78" y="20">−∞</text><text x="78" y="82">+∞</text><text x="143" y="20">−2</text><text x="143" y="50">0</text><text x="143" y="140">−3</text><text x="208" y="20">1</text><text x="208" y="50">0</text><text x="208" y="87.8">5</text><text x="273" y="20">4</text><text x="273" y="50">0</text><text x="273" y="122.6">0</text><text x="338" y="20">+∞</text><text x="338" y="82">+∞</text><text x="110.5" y="50">−</text><text x="175.5" y="50">+</text><text x="240.5" y="50">−</text><text x="305.5" y="50">+</text></g></svg>`;

export default {
  title: "Cực trị của hàm số",
  goals: [
    r`Hiểu điểm cực đại, điểm cực tiểu, giá trị cực đại, giá trị cực tiểu của hàm số.`,
    r`Tìm được cực trị của hàm số bằng cách xét dấu đạo hàm và lập bảng biến thiên.`,
    r`Đọc được cực trị từ bảng biến thiên, từ đồ thị và từ dấu của $f'(x)$.`,
  ],
  blocks: [
    { type: "heading", text: "Cực đại, cực tiểu là gì?" },
    {
      type: "text",
      text: r`Ở bài trước, ta dùng dấu của $f'(x)$ để biết hàm số đồng biến hay nghịch biến. Chỗ đồ thị đang đi lên rồi quay đầu đi xuống là một "đỉnh đồi": đó là cực đại. Chỗ đồ thị đang đi xuống rồi quay đầu đi lên là một "đáy thung lũng": đó là cực tiểu.`,
    },
    {
      type: "figure",
      svg: graph,
      caption: r`Đồ thị hàm số $y = x^3 - 3x^2 + 1$: cực đại tại $x = 0$, cực tiểu tại $x = 2$.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho hàm số $y = f(x)$ liên tục trên khoảng $(a; b)$ và $x_0 \in (a; b)$. Nếu có một khoảng nhỏ quanh $x_0$ mà $f(x) < f(x_0)$ với mọi $x \ne x_0$ trong khoảng đó thì hàm số đạt cực đại tại $x_0$. Nếu $f(x) > f(x_0)$ với mọi $x \ne x_0$ trong khoảng đó thì hàm số đạt cực tiểu tại $x_0$. Cực đại và cực tiểu gọi chung là cực trị.`,
    },
    {
      type: "key",
      title: "Gọi tên cho đúng",
      text: r`Nếu hàm số đạt cực đại tại $x_0$ thì: $x_0$ là điểm cực đại của hàm số; $f(x_0)$ là giá trị cực đại (viết là $y_{\text{CĐ}}$); điểm $M(x_0; f(x_0))$ là điểm cực đại của đồ thị. Với cực tiểu cũng gọi tương tự ($y_{\text{CT}}$). Đề hỏi "điểm cực đại của hàm số" thì trả lời $x_0$, hỏi "giá trị cực đại" thì trả lời $f(x_0)$.`,
    },
    { type: "heading", text: "Tìm cực trị bằng dấu của đạo hàm" },
    {
      type: "key",
      title: "Dấu hiệu nhận biết",
      text: r`Cho hàm số $f$ liên tục tại $x_0$ và có đạo hàm ở hai bên $x_0$. Nếu $f'(x)$ đổi dấu từ dương sang âm khi $x$ đi qua $x_0$ thì $x_0$ là điểm cực đại. Nếu $f'(x)$ đổi dấu từ âm sang dương khi $x$ đi qua $x_0$ thì $x_0$ là điểm cực tiểu. Nếu $f'(x)$ không đổi dấu khi qua $x_0$ thì $x_0$ không phải là điểm cực trị.`,
    },
    {
      type: "list",
      items: [
        r`Tìm tập xác định.`,
        r`Tính $f'(x)$. Tìm các điểm thuộc tập xác định mà $f'(x) = 0$ hoặc $f'(x)$ không xác định.`,
        r`Lập bảng biến thiên.`,
        r`Đọc kết luận: $f'$ đổi dấu từ $+$ sang $-$ là cực đại, từ $-$ sang $+$ là cực tiểu.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm cực trị của hàm số $y = x^3 - 3x^2 + 1$.`,
      steps: [
        r`Tập xác định: $\mathbb{R}$.`,
        r`Tính đạo hàm: $y' = 3x^2 - 6x = 3x(x - 2)$.`,
        r`$y' = 0 \Leftrightarrow x = 0$ hoặc $x = 2$.`,
        r`Tính giá trị: $y(0) = 1$ và $y(2) = 8 - 12 + 1 = -3$.`,
        { text: r`Lập bảng biến thiên: $y' > 0$ khi $x < 0$ hoặc $x > 2$; $y' < 0$ khi $0 < x < 2$.`, figure: bbtCubic },
        r`Kết luận: hàm số đạt cực đại tại $x = 0$, $y_{\text{CĐ}} = 1$; đạt cực tiểu tại $x = 2$, $y_{\text{CT}} = -3$.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm cực trị của hàm số $y = \dfrac{x^2 + 3}{x - 1}$.`,
      steps: [
        r`Tập xác định: $\mathbb{R} \setminus \{1\}$.`,
        r`Tính đạo hàm: $y' = \dfrac{2x(x - 1) - (x^2 + 3)}{(x - 1)^2} = \dfrac{x^2 - 2x - 3}{(x - 1)^2}$.`,
        r`$y' = 0 \Leftrightarrow x^2 - 2x - 3 = 0 \Leftrightarrow x = -1$ hoặc $x = 3$.`,
        r`Tính giá trị: $y(-1) = \dfrac{4}{-2} = -2$ và $y(3) = \dfrac{12}{2} = 6$.`,
        { text: r`Mẫu $(x - 1)^2 > 0$ nên $y'$ cùng dấu với $x^2 - 2x - 3$. Lập bảng biến thiên, nhớ rằng hàm số không xác định tại $x = 1$.`, figure: bbtRational },
        r`Kết luận: hàm số đạt cực đại tại $x = -1$, $y_{\text{CĐ}} = -2$; đạt cực tiểu tại $x = 3$, $y_{\text{CT}} = 6$.`,
      ],
    },
    {
      type: "text",
      text: r`Ở ví dụ trên, giá trị cực đại ($-2$) lại nhỏ hơn giá trị cực tiểu ($6$). Điều này không sai: cực trị chỉ so sánh với các điểm ở gần $x_0$, không so sánh trên cả tập xác định.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Thấy $f'(x_0) = 0$ là kết luận ngay có cực trị. Ví dụ $y = x^3$ có $y' = 3x^2$, $y'(0) = 0$ nhưng $y' \ge 0$ ở cả hai bên nên hàm số không có cực trị. Phải kiểm tra $f'$ có đổi dấu hay không.`,
        r`Nghiệm bội chẵn của $f'(x)$, như $x = 1$ trong $f'(x) = (x - 1)^2(x + 2)$, không làm $f'$ đổi dấu nên không phải điểm cực trị.`,
        r`Bỏ sót điểm mà $f'$ không xác định. Hàm số $y = |x|$ không có đạo hàm tại $x = 0$ nhưng vẫn đạt cực tiểu tại đó.`,
        r`Điểm mà hàm số không xác định (như $x = 1$ của hàm số $y = \dfrac{x^2 + 3}{x - 1}$ ở trên) không bao giờ là điểm cực trị.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hàm số $y = f(x)$ liên tục trên $\mathbb{R}$ và có bảng biến thiên như hình. Giá trị cực đại của hàm số bằng`,
      figure: bbtPractice,
      options: [r`$1$`, r`$5$`, r`$-3$`, r`$4$`],
      answer: 1,
      explain: r`$f'(x)$ đổi dấu từ $+$ sang $-$ khi qua $x = 1$ nên hàm số đạt cực đại tại $x = 1$. Giá trị cực đại là $f(1) = 5$. Số $1$ là điểm cực đại, không phải giá trị cực đại.`,
    },
    {
      kind: "choice",
      q: r`Giá trị cực đại của hàm số $y = -x^3 + 3x + 2$ bằng`,
      options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`],
      answer: 3,
      steps: [
        r`$y' = -3x^2 + 3 = -3(x - 1)(x + 1)$.`,
        r`$y' = 0 \Leftrightarrow x = -1$ hoặc $x = 1$.`,
        r`$y' > 0$ khi $-1 < x < 1$ và $y' < 0$ khi $x > 1$, nên $y'$ đổi dấu từ $+$ sang $-$ tại $x = 1$.`,
        r`Hàm số đạt cực đại tại $x = 1$, $y_{\text{CĐ}} = -1 + 3 + 2 = 4$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = x^4 - 8x^2 + 5$.`,
      statements: [
        { text: r`$f'(x) = 4x^3 - 16x$.`, answer: true, explain: r`Đạo hàm từng số hạng: $(x^4)' = 4x^3$, $(8x^2)' = 16x$, $(5)' = 0$.` },
        {
          text: r`Hàm số đạt cực đại tại $x = 0$.`,
          answer: true,
          steps: [
            r`$f'(x) = 4x(x - 2)(x + 2)$, bằng $0$ tại $x = -2$, $x = 0$, $x = 2$.`,
            r`Trên $(-2; 0)$: $f'(x) > 0$ (thử $x = -1$: $f'(-1) = 12$).`,
            r`Trên $(0; 2)$: $f'(x) < 0$ (thử $x = 1$: $f'(1) = -12$).`,
            r`$f'$ đổi dấu từ $+$ sang $-$ tại $x = 0$ nên hàm số đạt cực đại tại $x = 0$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Hàm số có đúng hai điểm cực trị.`,
          answer: false,
          steps: [
            r`$f'(x) = 4x(x - 2)(x + 2)$ có ba nghiệm đơn: $-2$, $0$, $2$.`,
            r`$f'$ đổi dấu khi qua mỗi nghiệm đơn.`,
            r`Hàm số có ba điểm cực trị (hai cực tiểu, một cực đại). Mệnh đề sai.`,
          ],
        },
        {
          text: r`Khoảng cách giữa hai điểm cực tiểu của đồ thị hàm số bằng $8$.`,
          answer: false,
          steps: [
            r`Hàm số đạt cực tiểu tại $x = -2$ và $x = 2$.`,
            r`$f(-2) = f(2) = 16 - 32 + 5 = -11$.`,
            r`Hai điểm cực tiểu của đồ thị là $A(-2; -11)$ và $B(2; -11)$.`,
            r`$AB = 2 - (-2) = 4$, không phải $8$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = x(x - 1)^2(x + 3)^3$ với mọi $x \in \mathbb{R}$. Hàm số có bao nhiêu điểm cực trị?`,
      answer: "2",
      steps: [
        r`$f'(x) = 0 \Leftrightarrow x = 0$, $x = 1$ hoặc $x = -3$.`,
        r`$x = 0$ là nghiệm đơn, $x = -3$ là nghiệm bội ba (bội lẻ): $f'$ đổi dấu khi qua hai điểm này.`,
        r`$x = 1$ là nghiệm bội hai (bội chẵn): $f'$ không đổi dấu khi qua $x = 1$.`,
        r`Vậy hàm số có $2$ điểm cực trị.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tìm $m$ để hàm số $y = x^3 - 3mx^2 + 3(m^2 - 1)x + 2$ đạt cực tiểu tại $x = 2$.`,
      options: [r`$m = 1$`, r`$m = 3$`, r`$m = -1$`, r`$m = 2$`],
      answer: 0,
      steps: [
        r`$y' = 3x^2 - 6mx + 3(m^2 - 1) = 3\left[(x - m)^2 - 1\right]$.`,
        r`$y' = 0 \Leftrightarrow x = m - 1$ hoặc $x = m + 1$.`,
        r`$y' < 0$ khi $m - 1 < x < m + 1$ và $y' > 0$ khi $x > m + 1$, nên $y'$ đổi dấu từ $-$ sang $+$ tại $x = m + 1$.`,
        r`Hàm số đạt cực tiểu tại $x = m + 1$ (và đạt cực đại tại $x = m - 1$).`,
        r`$m + 1 = 2 \Leftrightarrow m = 1$. Với $m = 3$ thì $x = 2$ lại là điểm cực đại.`,
      ],
    },
    {
      kind: "short",
      q: r`Đồ thị hàm số $y = x^3 - 6x^2 + 9x - 1$ có hai điểm cực trị $A$ và $B$. Tính diện tích tam giác $OAB$, với $O$ là gốc toạ độ.`,
      answer: "5",
      steps: [
        r`$y' = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$, bằng $0$ tại $x = 1$ và $x = 3$ (hai nghiệm đơn nên đều là điểm cực trị).`,
        r`$y(1) = 1 - 6 + 9 - 1 = 3$ và $y(3) = 27 - 54 + 27 - 1 = -1$.`,
        r`Hai điểm cực trị của đồ thị: $A(1; 3)$ và $B(3; -1)$.`,
        r`Với $\overrightarrow{OA} = (x_1; y_1)$, $\overrightarrow{OB} = (x_2; y_2)$ thì $S_{OAB} = \dfrac{1}{2}\left|x_1 y_2 - x_2 y_1\right|$.`,
        r`$S_{OAB} = \dfrac{1}{2}\left|1 \cdot (-1) - 3 \cdot 3\right| = \dfrac{1}{2} \cdot 10 = 5$.`,
      ],
    },
  ],
};

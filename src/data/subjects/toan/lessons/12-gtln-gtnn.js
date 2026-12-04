// Toán 12, chương 1: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số. Nối tiếp 12-don-dieu và 12-cuc-tri.
const r = String.raw;

// Bảng biến thiên của f(x) = x + 4/x trên (0; +∞).
const bbtOpen = `<svg viewBox="0 0 300 152" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="30" x2="300" y2="30"/><line x1="0" y1="60" x2="300" y2="60"/><line x1="52" y1="0" x2="52" y2="152"/></g><g stroke="currentColor" fill="none" stroke-width="1.3"><line x1="93" y1="86.7" x2="163" y2="127.3"/><polyline points="159.6,122.3 163,127.3 157,126.8"/><line x1="193" y1="127.3" x2="263" y2="86.7"/><polyline points="257,87.2 263,86.7 259.6,91.7"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="26" y="20">x</text><text x="26" y="50">f′(x)</text><text x="26" y="110">f(x)</text><text x="78" y="20">0</text><text x="78" y="82">+∞</text><text x="178" y="20">2</text><text x="178" y="50">0</text><text x="178" y="140">4</text><text x="278" y="20">+∞</text><text x="278" y="82">+∞</text><text x="128" y="50">−</text><text x="228" y="50">+</text></g></svg>`;
// Bảng biến thiên cho câu luyện tập 1 (trên đoạn [−2; 5]).
const bbtPractice = `<svg viewBox="0 0 340 152" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="30" x2="340" y2="30"/><line x1="0" y1="60" x2="340" y2="60"/><line x1="52" y1="0" x2="52" y2="152"/></g><g stroke="currentColor" fill="none" stroke-width="1.3"><line x1="93" y1="109.5" x2="143" y2="98.7"/><polyline points="137.2,97.3 143,98.7 138.3,102.4"/><line x1="173" y1="103" x2="223" y2="128.4"/><polyline points="219.4,123.6 223,128.4 217,128.3"/><line x1="253" y1="125.1" x2="303" y2="88.9"/><polyline points="297.1,89.9 303,88.9 300.2,94.2"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="26" y="20">x</text><text x="26" y="50">f′(x)</text><text x="26" y="110">f(x)</text><text x="78" y="20">−2</text><text x="78" y="116.8">1</text><text x="158" y="20">0</text><text x="158" y="50">0</text><text x="158" y="99.4">4</text><text x="238" y="20">3</text><text x="238" y="50">0</text><text x="238" y="140">−3</text><text x="318" y="20">5</text><text x="318" y="82">7</text><text x="118" y="50">+</text><text x="198" y="50">−</text><text x="278" y="50">+</text></g></svg>`;

export default {
  title: "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
  goals: [
    r`Hiểu giá trị lớn nhất, giá trị nhỏ nhất của hàm số trên một tập và phân biệt với cực trị.`,
    r`Tìm được giá trị lớn nhất, giá trị nhỏ nhất của hàm số trên một đoạn, trên một khoảng.`,
    r`Giải được bài toán thực tế đơn giản bằng cách đưa về tìm giá trị lớn nhất, nhỏ nhất.`,
  ],
  blocks: [
    { type: "heading", text: "Lớn nhất, nhỏ nhất trên một tập" },
    {
      type: "text",
      text: r`Cực trị chỉ so sánh $f(x_0)$ với các giá trị ở gần $x_0$. Còn giá trị lớn nhất, giá trị nhỏ nhất thì so sánh trên toàn bộ tập $D$ đang xét. Các câu hỏi như "lợi nhuận cao nhất là bao nhiêu", "tốn ít vật liệu nhất khi nào" đều là câu hỏi về giá trị lớn nhất, nhỏ nhất.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho hàm số $y = f(x)$ xác định trên tập $D$. Số $M$ là giá trị lớn nhất của $f$ trên $D$, viết $M = \max\limits_{D} f(x)$, nếu $f(x) \le M$ với mọi $x \in D$ và có $x_0 \in D$ để $f(x_0) = M$. Số $m$ là giá trị nhỏ nhất của $f$ trên $D$, viết $m = \min\limits_{D} f(x)$, nếu $f(x) \ge m$ với mọi $x \in D$ và có $x_0 \in D$ để $f(x_0) = m$.`,
    },
    {
      type: "text",
      text: r`Chú ý điều kiện thứ hai: giá trị đó phải đạt được tại một điểm thuộc $D$. Ví dụ trên khoảng $(0; 1)$, hàm số $y = x$ luôn nhỏ hơn $1$ nhưng không bao giờ bằng $1$, nên nó không có giá trị lớn nhất trên $(0; 1)$.`,
    },
    { type: "heading", text: "Trên một đoạn" },
    {
      type: "key",
      title: "Hàm số liên tục trên đoạn",
      text: r`Hàm số liên tục trên đoạn $[a; b]$ luôn có giá trị lớn nhất và giá trị nhỏ nhất trên đoạn đó. Chúng chỉ có thể đạt tại hai đầu mút $a$, $b$ hoặc tại các điểm trong $(a; b)$ mà $f'(x) = 0$ hoặc $f'(x)$ không xác định.`,
    },
    {
      type: "list",
      items: [
        r`Tính $f'(x)$. Tìm các điểm $x_1, x_2, \ldots$ thuộc khoảng $(a; b)$ mà $f'(x) = 0$ hoặc $f'(x)$ không xác định.`,
        r`Tính $f(a)$, $f(b)$ và $f(x_1), f(x_2), \ldots$`,
        r`So sánh: số lớn nhất là $\max\limits_{[a; b]} f(x)$, số nhỏ nhất là $\min\limits_{[a; b]} f(x)$. Không cần lập bảng biến thiên.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x) = x^3 - 3x^2 - 9x + 5$ trên đoạn $[-2; 2]$.`,
      steps: [
        r`$f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$.`,
        r`$f'(x) = 0 \Leftrightarrow x = -1$ hoặc $x = 3$. Chỉ có $x = -1$ thuộc $(-2; 2)$; loại $x = 3$.`,
        r`$f(-2) = -8 - 12 + 18 + 5 = 3$.`,
        r`$f(-1) = -1 - 3 + 9 + 5 = 10$.`,
        r`$f(2) = 8 - 12 - 18 + 5 = -17$.`,
        r`So sánh ba số $3$, $10$, $-17$: $\max\limits_{[-2; 2]} f(x) = 10$ (tại $x = -1$) và $\min\limits_{[-2; 2]} f(x) = -17$ (tại $x = 2$).`,
      ],
    },
    { type: "heading", text: "Trên một khoảng hoặc nửa khoảng" },
    {
      type: "text",
      text: r`Trên khoảng, nửa khoảng (kể cả khi có $\pm\infty$), hàm số có thể không có giá trị lớn nhất hoặc không có giá trị nhỏ nhất. Cách chắc chắn nhất là lập bảng biến thiên trên tập đó rồi đọc kết quả.`,
    },
    {
      type: "example",
      q: r`Tìm giá trị lớn nhất, giá trị nhỏ nhất (nếu có) của hàm số $f(x) = x + \dfrac{4}{x}$ trên khoảng $(0; +\infty)$.`,
      steps: [
        r`$f'(x) = 1 - \dfrac{4}{x^2} = \dfrac{x^2 - 4}{x^2}$.`,
        r`Trên $(0; +\infty)$: $f'(x) = 0 \Leftrightarrow x = 2$.`,
        r`$f'(x) < 0$ khi $0 < x < 2$ và $f'(x) > 0$ khi $x > 2$. Tính $f(2) = 2 + 2 = 4$.`,
        { text: r`Giới hạn: $\lim\limits_{x \to 0^+} f(x) = +\infty$ và $\lim\limits_{x \to +\infty} f(x) = +\infty$. Lập bảng biến thiên.`, figure: bbtOpen },
        r`Kết luận: $\min\limits_{(0; +\infty)} f(x) = 4$, đạt tại $x = 2$. Hàm số không có giá trị lớn nhất trên $(0; +\infty)$.`,
      ],
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Quên loại nghiệm của $f'(x) = 0$ nằm ngoài đoạn đang xét.`,
        r`Lấy giá trị cực đại làm giá trị lớn nhất mà không so với giá trị ở hai đầu mút. Trên một đoạn, giá trị lớn nhất nhiều khi nằm ở đầu mút.`,
        r`Trên một khoảng, lấy luôn giá trị ở "đầu mút" dù đầu mút không thuộc khoảng. Hàm số không đạt giá trị tại điểm đó.`,
      ],
    },
    { type: "heading", text: "Bài toán thực tế" },
    {
      type: "list",
      items: [
        r`Chọn ẩn $x$ (hoặc $t$) và ghi điều kiện của ẩn theo đề bài.`,
        r`Viết đại lượng cần lớn nhất, nhỏ nhất thành một hàm số $f(x)$.`,
        r`Tìm giá trị lớn nhất, nhỏ nhất của $f$ trên tập điều kiện, rồi trả lời đúng câu hỏi của đề (kèm đơn vị).`,
      ],
    },
    {
      type: "example",
      q: r`Một xe đồ chơi chạy trên đường thẳng. Quãng đường xe đi được sau $t$ giây là $s(t) = -t^3 + 9t^2$ (mét), với $0 \le t \le 5$. Vận tốc lớn nhất của xe trong $5$ giây đó là bao nhiêu?`,
      steps: [
        r`Vận tốc là đạo hàm của quãng đường: $v(t) = s'(t) = -3t^2 + 18t$ (m/s).`,
        r`Cần tìm giá trị lớn nhất của $v(t)$ trên đoạn $[0; 5]$.`,
        r`$v'(t) = -6t + 18$; $v'(t) = 0 \Leftrightarrow t = 3$ (thuộc $(0; 5)$).`,
        r`$v(0) = 0$; $v(3) = -27 + 54 = 27$; $v(5) = -75 + 90 = 15$.`,
        r`Vận tốc lớn nhất là $27$ m/s, đạt tại $t = 3$ giây.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hàm số $y = f(x)$ liên tục trên đoạn $[-2; 5]$ và có bảng biến thiên như hình. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn $[-2; 5]$ lần lượt là`,
      figure: bbtPractice,
      options: [r`$4$ và $-3$`, r`$7$ và $1$`, r`$7$ và $-3$`, r`$5$ và $-2$`],
      answer: 2,
      explain: r`Các giá trị cần so sánh trong bảng là $f(-2) = 1$, $f(0) = 4$, $f(3) = -3$, $f(5) = 7$. Số lớn nhất là $7$ (tại đầu mút $x = 5$, lớn hơn giá trị cực đại $4$), số nhỏ nhất là $-3$ (tại $x = 3$).`,
    },
    {
      kind: "choice",
      q: r`Giá trị nhỏ nhất của hàm số $f(x) = x^4 - 2x^2 + 3$ trên đoạn $[0; 2]$ bằng`,
      options: [r`$2$`, r`$3$`, r`$1$`, r`$11$`],
      answer: 0,
      steps: [
        r`$f'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1)$.`,
        r`$f'(x) = 0 \Leftrightarrow x = 0$, $x = 1$ hoặc $x = -1$. Trong khoảng $(0; 2)$ chỉ có $x = 1$.`,
        r`$f(0) = 3$; $f(1) = 1 - 2 + 3 = 2$; $f(2) = 16 - 8 + 3 = 11$.`,
        r`Số nhỏ nhất là $2$. Vậy $\min\limits_{[0; 2]} f(x) = 2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = \dfrac{2x + 1}{x - 1}$ xét trên đoạn $[2; 4]$.`,
      statements: [
        {
          text: r`$f'(x) = \dfrac{-3}{(x - 1)^2}$.`,
          answer: true,
          steps: [
            r`Dùng quy tắc đạo hàm của thương: $f'(x) = \dfrac{2(x - 1) - (2x + 1) \cdot 1}{(x - 1)^2}$.`,
            r`Tử số: $2x - 2 - 2x - 1 = -3$.`,
            r`Vậy $f'(x) = \dfrac{-3}{(x - 1)^2}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Hàm số đồng biến trên đoạn $[2; 4]$.`,
          answer: false,
          explain: r`$f'(x) = \dfrac{-3}{(x - 1)^2} < 0$ với mọi $x \ne 1$, nên hàm số nghịch biến trên $[2; 4]$.`,
        },
        {
          text: r`Giá trị lớn nhất của hàm số trên đoạn $[2; 4]$ bằng $5$.`,
          answer: true,
          steps: [
            r`Hàm số nghịch biến trên $[2; 4]$ nên đạt giá trị lớn nhất tại đầu mút trái $x = 2$.`,
            r`$f(2) = \dfrac{2 \cdot 2 + 1}{2 - 1} = 5$.`,
            r`Vậy $\max\limits_{[2; 4]} f(x) = 5$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn $[2; 4]$ bằng $7$.`,
          answer: false,
          steps: [
            r`Giá trị lớn nhất: $f(2) = 5$.`,
            r`Hàm số nghịch biến nên giá trị nhỏ nhất đạt tại $x = 4$: $f(4) = \dfrac{9}{3} = 3$.`,
            r`Tổng bằng $5 + 3 = 8$, không phải $7$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tìm giá trị nhỏ nhất của hàm số $f(x) = (x^2 - 3)e^x$ trên đoạn $[0; 2]$ (làm tròn kết quả đến hàng phần mười).`,
      answer: "-5,4",
      steps: [
        r`$f'(x) = 2x e^x + (x^2 - 3)e^x = (x^2 + 2x - 3)e^x = (x - 1)(x + 3)e^x$.`,
        r`$f'(x) = 0 \Leftrightarrow x = 1$ hoặc $x = -3$. Trong khoảng $(0; 2)$ chỉ có $x = 1$.`,
        r`$f(0) = -3$; $f(1) = -2e \approx -5{,}44$; $f(2) = e^2 \approx 7{,}39$.`,
        r`Số nhỏ nhất là $-2e \approx -5{,}44$. Làm tròn đến hàng phần mười: $-5{,}4$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bác Tư có $60$ m lưới để rào một mảnh vườn hình chữ nhật sát bờ tường. Cạnh sát tường không cần rào, ba cạnh còn lại rào bằng lưới. Diện tích lớn nhất của mảnh vườn là`,
      options: [r`$225\ \text{m}^2$`, r`$300\ \text{m}^2$`, r`$400\ \text{m}^2$`, r`$450\ \text{m}^2$`],
      answer: 3,
      steps: [
        r`Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với tường. Cạnh song song với tường dài $60 - 2x$ (m).`,
        r`Điều kiện: $x > 0$ và $60 - 2x > 0$, tức là $0 < x < 30$.`,
        r`Diện tích: $S(x) = x(60 - 2x) = 60x - 2x^2$.`,
        r`$S'(x) = 60 - 4x$; $S'(x) = 0 \Leftrightarrow x = 15$. $S'(x) > 0$ khi $x < 15$ và $S'(x) < 0$ khi $x > 15$.`,
        r`Vậy $S$ lớn nhất tại $x = 15$: $S(15) = 15 \cdot 30 = 450\ \text{m}^2$.`,
      ],
    },
    {
      kind: "short",
      q: r`Sau khi uống một loại thuốc, nồng độ thuốc trong máu của người bệnh sau $t$ giờ là $C(t) = \dfrac{0{,}28t}{t^2 + 4}$ (mg/l), với $t > 0$. Nồng độ thuốc trong máu cao nhất là bao nhiêu mg/l?`,
      answer: "0,07",
      steps: [
        r`$C'(t) = \dfrac{0{,}28(t^2 + 4) - 0{,}28t \cdot 2t}{(t^2 + 4)^2} = \dfrac{0{,}28(4 - t^2)}{(t^2 + 4)^2}$.`,
        r`Với $t > 0$: $C'(t) = 0 \Leftrightarrow t = 2$.`,
        r`$C'(t) > 0$ khi $0 < t < 2$ và $C'(t) < 0$ khi $t > 2$, nên $C$ tăng rồi giảm: $C$ lớn nhất tại $t = 2$.`,
        r`$C(2) = \dfrac{0{,}28 \cdot 2}{4 + 4} = \dfrac{0{,}56}{8} = 0{,}07$.`,
        r`Nồng độ cao nhất là $0{,}07$ mg/l, đạt sau $2$ giờ.`,
      ],
    },
  ],
};

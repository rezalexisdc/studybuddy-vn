// Toán 11, chương 6: Hàm số mũ và hàm số lôgarit.
import { plot } from "../figures.js";

const r = String.raw;

const doThiMu = plot({
  x: [-3.4, 3.4],
  y: [-0.6, 4.6],
  unit: 44,
  curves: [
    { f: (x) => 2 ** x, from: -3.4, to: 2.2 },
    { f: (x) => 0.5 ** x, from: -2.2, to: 3.4, dashed: true },
  ],
  segments: [
    [1, 0, 1, 2],
    [0, 2, 1, 2],
    [-1, 0, -1, 2],
    [-1, 2, 0, 2],
  ],
  points: [
    { x: 0, y: 1, label: "1", dx: 9, dy: 16 },
    { x: 1, y: 2 },
    { x: -1, y: 2 },
  ],
  xticks: [-1, 1],
  yticks: [[2, "right"]],
  labels: [
    { x: 2.15, y: 3.3, text: "y = 2ˣ" },
    { x: -2.15, y: 3.3, text: "y = (½)ˣ", anchor: "end" },
  ],
});

const doThiLog = plot({
  x: [-0.7, 6.3],
  y: [-3.3, 3.3],
  unit: 44,
  curves: [
    { f: (x) => Math.log2(x), from: 0.1, to: 6.3 },
    { f: (x) => -Math.log2(x), from: 0.1, to: 6.3, dashed: true },
  ],
  segments: [
    [2, -1, 2, 1],
    [0, 1, 2, 1],
    [0, -1, 2, -1],
    [4, -2, 4, 2],
    [0, 2, 4, 2],
    [0, -2, 4, -2],
  ],
  points: [
    { x: 1, y: 0, label: "1", dx: 6, dy: 16 },
    { x: 2, y: 1 },
    { x: 4, y: 2 },
    { x: 2, y: -1 },
    { x: 4, y: -2 },
  ],
  xticks: [2, 4],
  yticks: [-2, -1, 1, 2],
  labels: [
    { x: 4.5, y: 2.75, text: "y = log₂x" },
    { x: 4.5, y: -2.9, text: "y = log½ x" },
  ],
});

const doiXung = plot({
  x: [-3.2, 5.2],
  y: [-3.2, 5.2],
  unit: 38,
  curves: [
    { f: (x) => 2 ** x, from: -3.2, to: 2.4 },
    { f: (x) => Math.log2(x), from: 0.11, to: 5.2 },
    { f: (x) => x, from: -3, to: 5, dashed: true },
  ],
  segments: [[1, 2, 2, 1]],
  points: [
    { x: 0, y: 1 },
    { x: 1, y: 0 },
    { x: 1, y: 2, label: "(1; 2)", dx: -8, dy: -4 },
    { x: 2, y: 1, label: "(2; 1)", dx: 8, dy: 14 },
  ],
  xticks: [1],
  yticks: [1],
  labels: [
    { x: 2.35, y: 4.3, text: "y = 2ˣ" },
    { x: 3.6, y: 1.35, text: "y = log₂x" },
    { x: 4.3, y: 3.6, text: "y = x" },
  ],
});

export default {
  title: "Hàm số mũ và hàm số lôgarit",
  goals: [
    r`Nhận biết hàm số mũ, hàm số lôgarit; tìm được tập xác định và biết khi nào hàm số đồng biến, nghịch biến.`,
    r`Đọc được đồ thị của $y = a^x$ và $y = \log_a x$, dùng tính đơn điệu để so sánh hai số.`,
    r`Tính được với các mô hình lãi kép, tăng trưởng và phân rã.`,
  ],
  blocks: [
    { type: "heading", text: "Hàm số mũ" },
    {
      type: "text",
      text: r`Một tế bào cứ sau mỗi giờ lại nhân đôi. Sau $x$ giờ có $2^x$ tế bào. Ở đây biến $x$ nằm trên số mũ: đó là hàm số mũ. Nó mô tả những đại lượng tăng (hoặc giảm) theo cùng một tỉ lệ sau mỗi khoảng thời gian bằng nhau, như tiền gửi lãi kép, dân số, chất phóng xạ.`,
    },
    {
      type: "key",
      title: "Hàm số mũ",
      text: r`Hàm số $y = a^x$ với $a > 0$, $a \ne 1$ gọi là hàm số mũ cơ số $a$. Tập xác định: $\mathbb{R}$. Tập giá trị: $(0; +\infty)$, tức là $a^x > 0$ với mọi $x$. Nếu $a > 1$ thì hàm số đồng biến trên $\mathbb{R}$. Nếu $0 < a < 1$ thì hàm số nghịch biến trên $\mathbb{R}$.`,
    },
    {
      type: "figure",
      svg: doThiMu,
      caption: r`Đồ thị $y = 2^x$ (nét liền, đi lên) và $y = \left(\frac{1}{2}\right)^x$ (nét đứt, đi xuống). Cả hai nằm phía trên trục hoành và đi qua điểm $(0; 1)$.`,
    },
    {
      type: "text",
      text: r`Đồ thị $y = a^x$ luôn đi qua hai điểm $(0; 1)$ và $(1; a)$, nằm hoàn toàn phía trên trục hoành. Về một phía, đồ thị sát dần trục hoành nhưng không bao giờ chạm.`,
    },
    { type: "heading", text: "Hàm số lôgarit" },
    {
      type: "key",
      title: "Hàm số lôgarit",
      text: r`Hàm số $y = \log_a x$ với $a > 0$, $a \ne 1$ gọi là hàm số lôgarit cơ số $a$. Tập xác định: $(0; +\infty)$. Tập giá trị: $\mathbb{R}$. Nếu $a > 1$ thì hàm số đồng biến trên $(0; +\infty)$. Nếu $0 < a < 1$ thì hàm số nghịch biến trên $(0; +\infty)$.`,
    },
    {
      type: "figure",
      svg: doThiLog,
      caption: r`Đồ thị $y = \log_2 x$ (nét liền, đi lên) và $y = \log_{\frac{1}{2}} x$ (nét đứt, đi xuống). Cả hai nằm bên phải trục tung và đi qua điểm $(1; 0)$.`,
    },
    {
      type: "text",
      text: r`Đồ thị $y = \log_a x$ luôn đi qua hai điểm $(1; 0)$ và $(a; 1)$, nằm hoàn toàn bên phải trục tung. Vì $y = \log_a x \Leftrightarrow x = a^y$ nên đồ thị của $y = \log_a x$ và $y = a^x$ đối xứng nhau qua đường thẳng $y = x$.`,
    },
    {
      type: "figure",
      svg: doiXung,
      caption: r`Đồ thị $y = 2^x$ và $y = \log_2 x$ đối xứng nhau qua đường thẳng $y = x$ (nét đứt).`,
    },
    { type: "heading", text: "Tập xác định và so sánh" },
    {
      type: "list",
      items: [
        r`Hàm số $y = \log_a u(x)$ xác định khi $u(x) > 0$ (lớn hơn hẳn, không lấy dấu bằng).`,
        r`Hàm số $y = a^{u(x)}$ xác định khi $u(x)$ xác định.`,
        r`So sánh hai giá trị: đưa về cùng cơ số. Cơ số lớn hơn $1$ thì giữ chiều, cơ số nhỏ hơn $1$ thì đổi chiều.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm tập xác định của hàm số $y = \log_{0{,}5}\left(6 + x - x^2\right)$.`,
      steps: [
        r`Hàm số xác định khi $6 + x - x^2 > 0$.`,
        r`Tam thức $-x^2 + x + 6$ có hai nghiệm $x = -2$ và $x = 3$, hệ số của $x^2$ âm.`,
        r`Nên $-x^2 + x + 6 > 0$ khi $x$ nằm giữa hai nghiệm: $-2 < x < 3$.`,
        r`Tập xác định: $D = (-2; 3)$.`,
      ],
    },
    {
      type: "example",
      q: r`So sánh $\log_{\frac{1}{3}} 7$ và $-2$.`,
      steps: [
        r`Viết $-2$ thành lôgarit cơ số $\dfrac{1}{3}$: $-2 = \log_{\frac{1}{3}} \left(\dfrac{1}{3}\right)^{-2} = \log_{\frac{1}{3}} 9$.`,
        r`Hàm số $y = \log_{\frac{1}{3}} x$ nghịch biến vì cơ số $\dfrac{1}{3} < 1$.`,
        r`Vì $7 < 9$ nên $\log_{\frac{1}{3}} 7 > \log_{\frac{1}{3}} 9$.`,
        r`Vậy $\log_{\frac{1}{3}} 7 > -2$.`,
      ],
    },
    { type: "heading", text: "Mô hình thực tế" },
    {
      type: "key",
      title: "Lãi kép, tăng trưởng, phân rã",
      text: r`Lãi kép: gửi số tiền $P$ với lãi suất $r$ mỗi kì, lãi nhập vào gốc, sau $n$ kì có $A = P(1 + r)^n$. Tăng trưởng hoặc suy giảm theo hàm mũ: $N(t) = N_0 \cdot a^t$ hoặc $N(t) = N_0 e^{kt}$, với $N_0$ là lượng ban đầu; tăng khi $a > 1$ ($k > 0$), giảm khi $0 < a < 1$ ($k < 0$). Chất phóng xạ có chu kì bán rã $T$: $m(t) = m_0 \left(\dfrac{1}{2}\right)^{\frac{t}{T}}$.`,
    },
    {
      type: "example",
      q: r`Bác Lâm gửi $200$ triệu đồng vào ngân hàng với lãi suất $6{,}5\%$ một năm, theo hình thức lãi kép. Sau $5$ năm, bác có khoảng bao nhiêu triệu đồng (làm tròn đến hàng đơn vị)?`,
      steps: [
        r`Công thức lãi kép: $A = P(1 + r)^n$ với $P = 200$, $r = 0{,}065$, $n = 5$.`,
        r`$A = 200 \cdot 1{,}065^5$.`,
        r`Bấm máy: $1{,}065^5 \approx 1{,}37009$.`,
        r`$A \approx 200 \cdot 1{,}37009 \approx 274{,}02$.`,
        r`Sau $5$ năm bác Lâm có khoảng $274$ triệu đồng.`,
      ],
    },
    {
      type: "example",
      q: r`Một chất phóng xạ có chu kì bán rã $8$ ngày. Ban đầu có $40$ g. Sau $20$ ngày còn lại khoảng bao nhiêu gam (làm tròn đến hàng phần trăm)?`,
      steps: [
        r`Công thức: $m(t) = m_0 \left(\dfrac{1}{2}\right)^{\frac{t}{T}}$ với $m_0 = 40$, $T = 8$, $t = 20$.`,
        r`Số mũ: $\dfrac{20}{8} = 2{,}5$.`,
        r`$\left(\dfrac{1}{2}\right)^{2{,}5} = \dfrac{1}{4\sqrt{2}} \approx 0{,}17678$.`,
        r`$m(20) \approx 40 \cdot 0{,}17678 \approx 7{,}07$.`,
        r`Sau $20$ ngày còn lại khoảng $7{,}07$ g.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hàm số nào dưới đây đồng biến trên $\mathbb{R}$?`,
      options: [r`$y = (0{,}8)^x$`, r`$y = \left(\dfrac{e}{3}\right)^x$`, r`$y = \left(\dfrac{\sqrt{5}}{2}\right)^x$`, r`$y = 3^{-x}$`],
      answer: 2,
      steps: [
        r`Hàm số $y = a^x$ đồng biến trên $\mathbb{R}$ khi $a > 1$.`,
        r`$0{,}8 < 1$; $\dfrac{e}{3} \approx 0{,}906 < 1$; $3^{-x} = \left(\dfrac{1}{3}\right)^x$ có cơ số $\dfrac{1}{3} < 1$. Ba hàm số này nghịch biến.`,
        r`$\dfrac{\sqrt{5}}{2} \approx 1{,}118 > 1$ nên $y = \left(\dfrac{\sqrt{5}}{2}\right)^x$ đồng biến trên $\mathbb{R}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tập xác định của hàm số $y = \log_2 \dfrac{x + 1}{3 - x}$ là`,
      options: [r`$(-1; 3)$`, r`$[-1; 3]$`, r`$(-\infty; -1) \cup (3; +\infty)$`, r`$\mathbb{R} \setminus \{3\}$`],
      answer: 0,
      steps: [
        r`Hàm số xác định khi $\dfrac{x + 1}{3 - x} > 0$.`,
        r`Phân thức dương khi tử và mẫu cùng dấu.`,
        r`Cùng dương: $x > -1$ và $x < 3$, tức $-1 < x < 3$. Cùng âm: $x < -1$ và $x > 3$, không xảy ra.`,
        r`Tập xác định là $(-1; 3)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hai hàm số $f(x) = \left(\dfrac{1}{3}\right)^x$ và $g(x) = \log_3 x$.`,
      statements: [
        { text: r`Tập xác định của hàm số $g$ là $(0; +\infty)$.`, answer: true, explain: r`Hàm số lôgarit $y = \log_a x$ chỉ xác định khi $x > 0$.` },
        { text: r`Đồ thị hàm số $f$ đi qua điểm $(-2; 9)$.`, answer: true, explain: r`$f(-2) = \left(\dfrac{1}{3}\right)^{-2} = 3^2 = 9$.` },
        { text: r`Hàm số $f$ đồng biến trên $\mathbb{R}$.`, answer: false, explain: r`Cơ số $\dfrac{1}{3} < 1$ nên $f$ nghịch biến trên $\mathbb{R}$.` },
        {
          text: r`$f\left(\sqrt{2}\right) < f(1{,}4)$.`,
          answer: true,
          steps: [
            r`$1{,}4^2 = 1{,}96 < 2$ nên $\sqrt{2} > 1{,}4$.`,
            r`Hàm số $f$ nghịch biến: giá trị $x$ lớn hơn cho $f(x)$ nhỏ hơn.`,
            r`Vậy $f\left(\sqrt{2}\right) < f(1{,}4)$: khẳng định đúng.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Cô Hạnh gửi $150$ triệu đồng vào ngân hàng với lãi suất $6\%$ một năm theo hình thức lãi kép và không rút tiền. Gọi $A(n)$ (triệu đồng) là số tiền cô có sau $n$ năm.`,
      statements: [
        {
          text: r`Sau $1$ năm, cô Hạnh có $159$ triệu đồng.`,
          answer: true,
          explain: r`$A(1) = 150 \cdot 1{,}06 = 159$ (triệu đồng).`,
        },
        {
          text: r`Sau $2$ năm, tổng tiền lãi cô nhận được là $18$ triệu đồng.`,
          answer: false,
          steps: [
            r`$A(2) = 150 \cdot 1{,}06^2 = 150 \cdot 1{,}1236 = 168{,}54$.`,
            r`Tiền lãi: $168{,}54 - 150 = 18{,}54$ triệu đồng.`,
            r`Lãi năm thứ hai tính trên cả lãi năm đầu nên tổng lãi lớn hơn $18$ triệu: khẳng định sai.`,
          ],
        },
        {
          text: r`Sau $10$ năm, cô Hạnh có hơn $270$ triệu đồng.`,
          answer: false,
          steps: [
            r`$A(10) = 150 \cdot 1{,}06^{10}$.`,
            r`Bấm máy: $1{,}06^{10} \approx 1{,}7908$.`,
            r`$A(10) \approx 268{,}6$ triệu đồng, chưa đến $270$ triệu: khẳng định sai.`,
          ],
        },
        {
          text: r`Sau $12$ năm, số tiền cô Hạnh có nhiều hơn $2$ lần số tiền gửi ban đầu.`,
          answer: true,
          steps: [
            r`Số tiền sau $12$ năm gấp $1{,}06^{12}$ lần số tiền ban đầu.`,
            r`Bấm máy: $1{,}06^{12} \approx 2{,}0122$.`,
            r`$2{,}0122 > 2$ nên khẳng định đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Dân số của một thành phố được ước tính theo công thức $P(t) = 80 \cdot e^{0{,}012t}$ (nghìn người), trong đó $t$ là số năm kể từ năm $2020$. Theo công thức này, năm $2035$ thành phố có khoảng bao nhiêu nghìn người? Làm tròn kết quả đến hàng đơn vị.`,
      answer: "96",
      steps: [
        r`Năm $2035$ ứng với $t = 2035 - 2020 = 15$.`,
        r`Số mũ: $0{,}012 \cdot 15 = 0{,}18$.`,
        r`Bấm máy: $e^{0{,}18} \approx 1{,}1972$.`,
        r`$P(15) \approx 80 \cdot 1{,}1972 \approx 95{,}78$.`,
        r`Làm tròn: khoảng $96$ nghìn người.`,
      ],
    },
    {
      kind: "short",
      q: r`Sau khi tiêm, lượng thuốc còn lại trong máu của một bệnh nhân sau $t$ giờ là $m(t) = 250 \cdot (0{,}8)^t$ (mg). Sau $6$ giờ, lượng thuốc còn lại là bao nhiêu miligam? Làm tròn kết quả đến hàng phần mười.`,
      answer: "65,5",
      steps: [
        r`Thay $t = 6$: $m(6) = 250 \cdot (0{,}8)^6$.`,
        r`$(0{,}8)^2 = 0{,}64$; $(0{,}8)^6 = 0{,}64^3 = 0{,}262144$.`,
        r`$m(6) = 250 \cdot 0{,}262144 = 65{,}536$.`,
        r`Làm tròn đến hàng phần mười: $65{,}5$ mg.`,
      ],
    },
  ],
};

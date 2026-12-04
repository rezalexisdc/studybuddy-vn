// Toán 10, chương 6: Hàm số và đồ thị (định nghĩa, tập xác định, đồ thị, đồng biến, nghịch biến).
import { plot } from "../figures.js";

const r = String.raw;

// Hàm số có đồ thị là đường gấp khúc qua các điểm cho trước.
const broken = (pts) => (x) => {
  for (let i = 0; i < pts.length - 1; i += 1) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    if (x >= x1 - 1e-9 && x <= x2 + 1e-9) return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
  }
  return NaN;
};

// Đồ thị qua (−3; −1), (−1; 3), (2; −2), (4; 2): lên, xuống, lên.
const figMono = plot({
  x: [-3.6, 4.6],
  y: [-2.8, 3.8],
  unit: 34,
  curves: [{ f: broken([[-3, -1], [-1, 3], [2, -2], [4, 2]]), from: -3, to: 4 }],
  segments: [
    [-1, 0, -1, 3],
    [2, 0, 2, -2],
  ],
  points: [
    { x: -3, y: -1 },
    { x: -1, y: 3 },
    { x: 2, y: -2 },
    { x: 4, y: 2 },
  ],
  xticks: [-3, [-1, "below"], [2, "above"], 4],
  yticks: [3, -2],
});

// Câu luyện tập: đồ thị qua (−2; 3), (0; −1), (3; 2), (5; 0).
const figPractice = plot({
  x: [-2.6, 5.6],
  y: [-1.8, 3.8],
  unit: 32,
  curves: [{ f: broken([[-2, 3], [0, -1], [3, 2], [5, 0]]), from: -2, to: 5 }],
  segments: [
    [-2, 0, -2, 3],
    [3, 0, 3, 2],
    [0, 3, -2, 3],
    [0, 2, 3, 2],
  ],
  points: [
    { x: -2, y: 3 },
    { x: 0, y: -1 },
    { x: 3, y: 2 },
    { x: 5, y: 0 },
  ],
  xticks: [-2, 3, 5],
  yticks: [[3, "right"], 2, -1],
  origin: false,
  labels: [{ x: 3.6, y: 1.6, text: "y = f(x)" }],
});

export default {
  title: "Hàm số và đồ thị",
  goals: [
    r`Hiểu khái niệm hàm số, tìm được tập xác định của hàm số cho bằng công thức.`,
    r`Hiểu đồ thị hàm số; kiểm tra được một điểm có thuộc đồ thị hay không.`,
    r`Nhận biết hàm số đồng biến, nghịch biến trên một khoảng, từ định nghĩa và từ đồ thị.`,
    r`Lập được hàm số mô tả một tình huống thực tế (cước taxi, tiền điện).`,
  ],
  blocks: [
    { type: "heading", text: "Hàm số là gì?" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho tập hợp $D$ khác rỗng. Nếu với mỗi $x \in D$ có một và chỉ một số $y$ tương ứng thì ta có một hàm số, viết $y = f(x)$. $x$ là biến số, $D$ là tập xác định. Tập các giá trị $f(x)$ khi $x$ chạy khắp $D$ gọi là tập giá trị.`,
    },
    {
      type: "text",
      text: r`Hàm số có thể cho bằng bảng (bảng giá vé theo độ tuổi), bằng biểu đồ (nhiệt độ theo giờ) hay bằng công thức ($y = 2x + 1$). Khi cho bằng công thức mà không nói gì thêm, tập xác định là tập các số $x$ làm biểu thức $f(x)$ có nghĩa.`,
    },
    {
      type: "key",
      title: "Điều kiện thường gặp",
      text: r`$\dfrac{1}{A}$ có nghĩa khi $A \ne 0$. $\sqrt{A}$ có nghĩa khi $A \ge 0$. $\dfrac{1}{\sqrt{A}}$ có nghĩa khi $A > 0$.`,
    },
    {
      type: "example",
      q: r`Tìm tập xác định của hàm số $y = \sqrt{x - 2} + \dfrac{1}{x - 5}$.`,
      steps: [
        r`$\sqrt{x - 2}$ có nghĩa khi $x - 2 \ge 0$, tức $x \ge 2$.`,
        r`$\dfrac{1}{x - 5}$ có nghĩa khi $x - 5 \ne 0$, tức $x \ne 5$.`,
        r`Hàm số xác định khi cả hai điều kiện cùng đúng: $x \ge 2$ và $x \ne 5$.`,
        r`Vậy $D = [2; +\infty) \setminus \{5\}$.`,
      ],
    },
    { type: "heading", text: "Đồ thị của hàm số" },
    {
      type: "key",
      title: "Đồ thị",
      text: r`Đồ thị của hàm số $y = f(x)$ là tập hợp tất cả các điểm $M(x; f(x))$ trên mặt phẳng toạ độ, với $x \in D$. Điểm $M(x_0; y_0)$ thuộc đồ thị khi và chỉ khi $x_0 \in D$ và $y_0 = f(x_0)$.`,
    },
    {
      type: "text",
      text: r`Ví dụ: điểm $A(2; 2)$ thuộc đồ thị hàm số $y = 2x^2 - 3x$ vì $2 \cdot 2^2 - 3 \cdot 2 = 2$. Điểm $B(1; 1)$ không thuộc đồ thị vì $2 \cdot 1^2 - 3 \cdot 1 = -1 \ne 1$.`,
    },
    {
      type: "example",
      q: r`Một hãng taxi tính cước (nghìn đồng) theo quãng đường $x$ (km): km đầu tiên giá $12$; từ km thứ $2$ đến km thứ $25$ giá $15$ mỗi km; từ km thứ $26$ trở đi giá $11$ mỗi km. Viết hàm số tính tiền cước $f(x)$ và tính tiền đi $30$ km.`,
      steps: [
        r`Khi $0 < x \le 1$: $f(x) = 12$.`,
        r`Khi $1 < x \le 25$: $f(x) = 12 + 15(x - 1)$. Đi hết $25$ km mất $f(25) = 12 + 15 \cdot 24 = 372$.`,
        r`Khi $x > 25$: $f(x) = 372 + 11(x - 25)$.`,
        r`Đi $30$ km: $f(30) = 372 + 11 \cdot 5 = 427$.`,
        r`Vậy đi $30$ km hết $427$ nghìn đồng.`,
      ],
    },
    { type: "heading", text: "Hàm số đồng biến, nghịch biến" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Hàm số $y = f(x)$ đồng biến (tăng) trên khoảng $(a; b)$ nếu với mọi $x_1, x_2 \in (a; b)$: $x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$. Hàm số nghịch biến (giảm) trên $(a; b)$ nếu $x_1 < x_2 \Rightarrow f(x_1) > f(x_2)$.`,
    },
    {
      type: "text",
      text: r`Trên đồ thị: đi từ trái sang phải, nếu đồ thị đi lên thì hàm số đồng biến, nếu đồ thị đi xuống thì hàm số nghịch biến. Khoảng đồng biến, nghịch biến được đọc trên trục hoành ($x$), không phải trên trục tung.`,
    },
    {
      type: "figure",
      svg: figMono,
      caption: r`Hàm số đồng biến trên $(-3; -1)$ và $(2; 4)$, nghịch biến trên $(-1; 2)$.`,
    },
    {
      type: "example",
      q: r`Chứng minh hàm số $f(x) = \dfrac{1}{x}$ nghịch biến trên khoảng $(0; +\infty)$.`,
      steps: [
        r`Lấy hai số bất kì $x_1, x_2 \in (0; +\infty)$ với $x_1 < x_2$.`,
        r`Xét hiệu: $f(x_1) - f(x_2) = \dfrac{1}{x_1} - \dfrac{1}{x_2} = \dfrac{x_2 - x_1}{x_1 x_2}$.`,
        r`Vì $x_2 - x_1 > 0$ và $x_1 x_2 > 0$ nên $f(x_1) - f(x_2) > 0$, tức $f(x_1) > f(x_2)$.`,
        r`Vậy hàm số nghịch biến trên $(0; +\infty)$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Tìm tập xác định mà quên điều kiện ở mẫu, hoặc viết $x \ge 0$ cho $\dfrac{1}{\sqrt{x}}$ (đúng là $x > 0$). Đọc khoảng đồng biến theo trục tung thay vì trục hoành.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tập xác định của hàm số $y = \dfrac{x + 1}{x^2 - 4}$ là`,
      options: [r`$\mathbb{R} \setminus \{2\}$`, r`$\mathbb{R} \setminus \{-1\}$`, r`$(2; +\infty)$`, r`$\mathbb{R} \setminus \{-2; 2\}$`],
      answer: 3,
      steps: [r`Hàm số xác định khi $x^2 - 4 \ne 0$.`, r`$x^2 - 4 = 0 \Leftrightarrow x = 2$ hoặc $x = -2$.`, r`Vậy $D = \mathbb{R} \setminus \{-2; 2\}$.`],
    },
    {
      kind: "choice",
      q: r`Điểm nào sau đây thuộc đồ thị hàm số $y = x^2 - 4x + 1$?`,
      options: [r`$(3; -2)$`, r`$(1; 2)$`, r`$(-1; 4)$`, r`$(0; -1)$`],
      answer: 0,
      steps: [
        r`$x = 3$: $y = 9 - 12 + 1 = -2$. Điểm $(3; -2)$ thuộc đồ thị.`,
        r`$x = 1$: $y = 1 - 4 + 1 = -2 \ne 2$. $x = -1$: $y = 1 + 4 + 1 = 6 \ne 4$. $x = 0$: $y = 1 \ne -1$.`,
        r`Đáp án: $(3; -2)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $y = f(x)$ xác định trên đoạn $[-2; 5]$ có đồ thị là đường gấp khúc như hình.`,
      figure: figPractice,
      statements: [
        { text: r`Hàm số đồng biến trên khoảng $(0; 3)$.`, answer: true, explain: r`Trên $(0; 3)$, đồ thị đi lên từ điểm $(0; -1)$ đến điểm $(3; 2)$, nên hàm số đồng biến.` },
        { text: r`$f(0) = 1$.`, answer: false, explain: r`Đồ thị đi qua điểm $(0; -1)$, nên $f(0) = -1$.` },
        {
          text: r`Giá trị lớn nhất của $f(x)$ trên đoạn $[-2; 5]$ bằng $3$.`,
          answer: true,
          explain: r`Điểm cao nhất của đồ thị là $(-2; 3)$, nên giá trị lớn nhất là $f(-2) = 3$.`,
        },
        {
          text: r`Phương trình $f(x) = 1$ có đúng $2$ nghiệm.`,
          answer: false,
          steps: [
            r`Số nghiệm của $f(x) = 1$ là số giao điểm của đồ thị với đường thẳng $y = 1$.`,
            r`Trên $[-2; 0]$, $f$ giảm từ $3$ xuống $-1$: cắt $y = 1$ một lần. Trên $[0; 3]$, $f$ tăng từ $-1$ lên $2$: cắt một lần. Trên $[3; 5]$, $f$ giảm từ $2$ xuống $0$: cắt một lần.`,
            r`Phương trình có $3$ nghiệm, không phải $2$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một nơi tính tiền điện như sau: $50$ kWh đầu giá $1{,}8$ nghìn đồng mỗi kWh; từ kWh thứ $51$ đến kWh thứ $100$ giá $1{,}9$ nghìn đồng mỗi kWh; từ kWh thứ $101$ trở đi giá $2{,}2$ nghìn đồng mỗi kWh. Một gia đình dùng hết $160$ kWh trong tháng. Tính tiền điện phải trả (nghìn đồng).`,
      answer: "317",
      steps: [
        r`$50$ kWh đầu: $50 \cdot 1{,}8 = 90$.`,
        r`$50$ kWh tiếp theo (từ $51$ đến $100$): $50 \cdot 1{,}9 = 95$.`,
        r`$60$ kWh còn lại (từ $101$ đến $160$): $60 \cdot 2{,}2 = 132$.`,
        r`Tổng: $90 + 95 + 132 = 317$ nghìn đồng.`,
      ],
    },
    {
      kind: "short",
      q: r`Tập xác định của hàm số $y = \sqrt{6 - x} + \dfrac{1}{\sqrt{x + 2}}$ chứa bao nhiêu số nguyên?`,
      answer: "8",
      steps: [
        r`$\sqrt{6 - x}$ có nghĩa khi $x \le 6$.`,
        r`$\dfrac{1}{\sqrt{x + 2}}$ có nghĩa khi $x + 2 > 0$, tức $x > -2$.`,
        r`$D = (-2; 6]$.`,
        r`Các số nguyên trong $D$: $-1, 0, 1, 2, 3, 4, 5, 6$. Có $8$ số.`,
      ],
    },
  ],
};

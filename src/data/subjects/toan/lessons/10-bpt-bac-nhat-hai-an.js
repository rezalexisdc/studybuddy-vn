// Toán 10, chương 2: Bất phương trình bậc nhất hai ẩn (nghiệm, miền nghiệm, bài toán thực tế).
import { plot } from "../figures.js";

const r = String.raw;

// Miền nghiệm của x + 2y ≤ 4: nửa mặt phẳng chứa O, kể cả đường thẳng (tô đậm).
const figExample = plot({
  x: [-2, 5],
  y: [-2, 3],
  unit: 36,
  fills: [{ f: (x) => (4 - x) / 2, g: () => -2, from: -2, to: 5 }],
  curves: [{ f: (x) => (4 - x) / 2 }],
  xticks: [[4, "above"]],
  points: [{ x: 0, y: 2, label: "2", dx: -8, dy: -8 }],
  labels: [{ x: 1.6, y: 2.3, text: "x + 2y = 4" }],
});

// Câu luyện tập: miền tô đậm nằm phía dưới đường thẳng 2x − y = 2 (kể cả đường thẳng), không chứa O.
const figPractice = plot({
  x: [-2, 4],
  y: [-3, 3],
  unit: 32,
  fills: [{ f: (x) => Math.min(2 * x - 2, 3), g: () => -3, from: -0.5, to: 4 }],
  curves: [{ f: (x) => 2 * x - 2 }],
  points: [
    { x: 1, y: 0, label: "(1; 0)", dx: 8, dy: 16 },
    { x: 0, y: -2, label: "(0; −2)", dx: -8, dy: -6 },
  ],
});

export default {
  title: "Bất phương trình bậc nhất hai ẩn",
  goals: [
    r`Nhận biết bất phương trình bậc nhất hai ẩn và kiểm tra được một cặp số có phải là nghiệm hay không.`,
    r`Biểu diễn được miền nghiệm của bất phương trình bậc nhất hai ẩn trên mặt phẳng toạ độ.`,
    r`Viết được bất phương trình mô tả một tình huống thực tế (tiền mua hàng, thời gian làm việc...).`,
  ],
  blocks: [
    { type: "heading", text: "Bất phương trình bậc nhất hai ẩn" },
    {
      type: "text",
      text: r`Bạn An có $100$ nghìn đồng để mua vở và bút. Mỗi quyển vở giá $8$ nghìn, mỗi cây bút giá $5$ nghìn. Nếu mua $x$ quyển vở và $y$ cây bút thì số tiền phải trả là $8x + 5y$ (nghìn đồng), và An chỉ mua được khi $8x + 5y \le 100$. Đó là một bất phương trình bậc nhất hai ẩn.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Bất phương trình bậc nhất hai ẩn $x$, $y$ có một trong các dạng $ax + by < c$, $ax + by > c$, $ax + by \le c$, $ax + by \ge c$, trong đó $a$, $b$, $c$ là các số thực, $a$ và $b$ không đồng thời bằng $0$. Cặp số $(x_0; y_0)$ là một nghiệm nếu thay vào ta được bất đẳng thức đúng.`,
    },
    {
      type: "example",
      q: r`Cặp số nào là nghiệm của bất phương trình $2x - 3y + 5 > 0$: $(1; 2)$ hay $(-1; 3)$?`,
      steps: [
        r`Thay $(1; 2)$: $2 \cdot 1 - 3 \cdot 2 + 5 = 1$.`,
        r`$1 > 0$ đúng, nên $(1; 2)$ là nghiệm.`,
        r`Thay $(-1; 3)$: $2 \cdot (-1) - 3 \cdot 3 + 5 = -6$.`,
        r`$-6 > 0$ sai, nên $(-1; 3)$ không là nghiệm.`,
      ],
    },
    { type: "heading", text: "Miền nghiệm" },
    {
      type: "text",
      text: r`Bất phương trình bậc nhất hai ẩn có vô số nghiệm. Tập hợp các điểm $(x; y)$ thoả mãn nó gọi là miền nghiệm. Đường thẳng $ax + by = c$ chia mặt phẳng thành hai nửa: ở một nửa thì $ax + by < c$, ở nửa kia thì $ax + by > c$.`,
    },
    {
      type: "key",
      title: "Cách biểu diễn miền nghiệm",
      text: r`Bước 1: vẽ đường thẳng $d: ax + by = c$. Bước 2: lấy một điểm $M(x_0; y_0)$ không nằm trên $d$ (thường lấy gốc $O(0; 0)$ nếu $c \ne 0$) và tính $ax_0 + by_0$. Bước 3: nếu $M$ thoả mãn bất phương trình thì miền nghiệm là nửa mặt phẳng bờ $d$ chứa $M$; nếu không thì là nửa mặt phẳng không chứa $M$. Với dấu $\le$ hoặc $\ge$, các điểm trên $d$ cũng thuộc miền nghiệm; với dấu $<$ hoặc $>$ thì không (vẽ $d$ bằng nét đứt).`,
    },
    {
      type: "example",
      q: r`Biểu diễn miền nghiệm của bất phương trình $x + 2y \le 4$.`,
      figure: figExample,
      steps: [
        r`Vẽ đường thẳng $d: x + 2y = 4$. Cho $x = 0$ được $y = 2$; cho $y = 0$ được $x = 4$. Vậy $d$ đi qua $(0; 2)$ và $(4; 0)$.`,
        r`Lấy $O(0; 0)$, không nằm trên $d$. Thay vào: $0 + 2 \cdot 0 = 0 \le 4$ đúng.`,
        r`Miền nghiệm là nửa mặt phẳng bờ $d$ chứa gốc $O$.`,
        r`Dấu là "$\le$" nên các điểm trên $d$ cũng thuộc miền nghiệm. Trong hình, phần tô đậm (kể cả đường thẳng) là miền nghiệm.`,
      ],
    },
    {
      type: "text",
      text: r`Ở bài này, phần tô đậm là miền nghiệm. Một số sách làm ngược lại: gạch bỏ phần không phải miền nghiệm và để trống miền nghiệm. Khi đọc đề, hãy xem đề nói phần nào là miền nghiệm.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Chọn điểm thử nằm ngay trên đường thẳng: khi đó không kết luận được gì. Nếu đường thẳng đi qua $O$ (tức $c = 0$), hãy thử một điểm khác như $(1; 0)$ hoặc $(0; 1)$. Lỗi thứ hai: quên xét dấu bằng, nên không biết đường thẳng có thuộc miền nghiệm hay không.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?`,
      options: [r`$2x^2 + y > 1$`, r`$3x - y + 2 \le 0$`, r`$xy < 5$`, r`$x + \dfrac{1}{y} \ge 2$`],
      answer: 1,
      explain: r`Bất phương trình bậc nhất hai ẩn chỉ chứa $x$ và $y$ ở bậc một, dạng $ax + by \le c$. $3x - y + 2 \le 0 \Leftrightarrow 3x - y \le -2$ đúng dạng đó. Các bất phương trình còn lại chứa $x^2$, $xy$ hoặc $\dfrac{1}{y}$.`,
    },
    {
      kind: "choice",
      q: r`Cặp số nào sau đây là nghiệm của bất phương trình $3x - 2y + 1 < 0$?`,
      options: [r`$(1; 1)$`, r`$(2; 3)$`, r`$(0; 1)$`, r`$(-1; -2)$`],
      answer: 2,
      steps: [
        r`$(1; 1)$: $3 - 2 + 1 = 2$, không nhỏ hơn $0$.`,
        r`$(2; 3)$: $6 - 6 + 1 = 1$, không nhỏ hơn $0$.`,
        r`$(0; 1)$: $0 - 2 + 1 = -1 < 0$. Thoả mãn.`,
        r`$(-1; -2)$: $-3 + 4 + 1 = 2$, không nhỏ hơn $0$. Vậy đáp án là $(0; 1)$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Phần tô đậm trong hình (kể cả đường thẳng đi qua $(1; 0)$ và $(0; -2)$) là miền nghiệm của bất phương trình nào?`,
      figure: figPractice,
      options: [r`$2x - y \ge 2$`, r`$2x - y \le 2$`, r`$x - 2y \ge 2$`, r`$2x + y \ge 2$`],
      answer: 0,
      steps: [
        r`Đường thẳng qua $(1; 0)$ và $(0; -2)$: thử $2x - y = 2$, ta có $2 \cdot 1 - 0 = 2$ và $0 - (-2) = 2$. Đúng. Hai phương án $x - 2y \ge 2$ và $2x + y \ge 2$ có đường thẳng khác nên bị loại.`,
        r`Gốc $O$ không nằm trong phần tô đậm.`,
        r`Tại $O$: $2 \cdot 0 - 0 = 0$, và $0 \ge 2$ sai. Vậy $2x - y \ge 2$ có miền nghiệm không chứa $O$, khớp với hình.`,
        r`Đường thẳng được tính vào miền nghiệm nên dùng dấu "$\ge$". Đáp án: $2x - y \ge 2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bạn An có $100$ nghìn đồng, muốn mua $x$ quyển vở (giá $8$ nghìn đồng một quyển) và $y$ cây bút (giá $5$ nghìn đồng một cây). Điều kiện để An đủ tiền là $8x + 5y \le 100$.`,
      statements: [
        {
          text: r`An đủ tiền mua $10$ quyển vở và $5$ cây bút.`,
          answer: false,
          steps: [r`Số tiền cần: $8 \cdot 10 + 5 \cdot 5 = 80 + 25 = 105$ (nghìn đồng).`, r`$105 > 100$ nên An không đủ tiền. Mệnh đề sai.`],
        },
        {
          text: r`An đủ tiền mua $5$ quyển vở và $12$ cây bút.`,
          answer: true,
          steps: [r`Số tiền cần: $8 \cdot 5 + 5 \cdot 12 = 40 + 60 = 100$ (nghìn đồng).`, r`$100 \le 100$ nên An vừa đủ tiền. Mệnh đề đúng.`],
        },
        {
          text: r`Điểm $O(0; 0)$ không thuộc miền nghiệm của bất phương trình $8x + 5y \le 100$.`,
          answer: false,
          explain: r`Thay $O$: $8 \cdot 0 + 5 \cdot 0 = 0 \le 100$ đúng, nên $O$ thuộc miền nghiệm (không mua gì thì chắc chắn đủ tiền).`,
        },
        {
          text: r`Nếu mua $7$ quyển vở thì An mua được nhiều nhất $8$ cây bút.`,
          answer: true,
          steps: [
            r`Thay $x = 7$: $56 + 5y \le 100 \Leftrightarrow 5y \le 44 \Leftrightarrow y \le 8{,}8$.`,
            r`$y$ là số tự nhiên nên $y \le 8$.`,
            r`An mua được nhiều nhất $8$ cây bút. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Có bao nhiêu cặp số nguyên dương $(x; y)$ là nghiệm của bất phương trình $2x + 3y \le 12$?`,
      answer: "8",
      steps: [
        r`$x \ge 1$ nên $3y \le 12 - 2 = 10$, suy ra $y \le 3$. Xét $y = 1, 2, 3$.`,
        r`$y = 1$: $2x \le 9 \Leftrightarrow x \le 4{,}5$, được $x \in \{1; 2; 3; 4\}$: $4$ cặp.`,
        r`$y = 2$: $2x \le 6 \Leftrightarrow x \le 3$, được $x \in \{1; 2; 3\}$: $3$ cặp.`,
        r`$y = 3$: $2x \le 3 \Leftrightarrow x \le 1{,}5$, được $x = 1$: $1$ cặp.`,
        r`Tổng cộng $4 + 3 + 1 = 8$ cặp.`,
      ],
    },
  ],
};

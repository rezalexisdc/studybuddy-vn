// Toán 10, chương 2: Hệ bất phương trình bậc nhất hai ẩn và bài toán tối ưu.
import { plot } from "../figures.js";

const r = String.raw;

// Miền nghiệm của hệ x ≥ 0, y ≥ 0, x + 2y ≤ 8, 3x + y ≤ 9: tứ giác OABC với A(3; 0), B(2; 3), C(0; 4).
const figExample = plot({
  x: [-1, 6],
  y: [-1, 6],
  unit: 34,
  fills: [{ f: (x) => Math.min((8 - x) / 2, 9 - 3 * x), g: () => 0, from: 0, to: 3 }],
  curves: [{ f: (x) => (8 - x) / 2, from: -1, to: 6 }, { f: (x) => 9 - 3 * x, from: 1, to: 3.4 }],
  points: [
    { x: 3, y: 0, label: "A(3; 0)", dx: -6, dy: 16 },
    { x: 2, y: 3, label: "B(2; 3)", dx: 8, dy: -6 },
    { x: 0, y: 4, label: "C(0; 4)", dx: 8, dy: -8 },
  ],
  labels: [
    { x: 3.6, y: 2.5, text: "x + 2y = 8" },
    { x: 1.6, y: 5.5, text: "3x + y = 9" },
  ],
});

// Bài toán trồng ngô và đậu: x + y ≤ 8, 2x + 3y ≤ 18, x ≥ 0, y ≥ 0.
const figFarm = plot({
  x: [-1, 10],
  y: [-1, 9],
  unit: 26,
  fills: [{ f: (x) => Math.min(8 - x, (18 - 2 * x) / 3), g: () => 0, from: 0, to: 8 }],
  curves: [{ f: (x) => 8 - x, from: -1, to: 9 }, { f: (x) => (18 - 2 * x) / 3, from: -1, to: 10 }],
  points: [
    { x: 8, y: 0, label: "(8; 0)", dx: -4, dy: 16 },
    { x: 6, y: 2, label: "(6; 2)", dx: 8, dy: -4 },
    { x: 0, y: 6, label: "(0; 6)", dx: 8, dy: -8 },
  ],
  labels: [
    { x: 0.6, y: 8.3, text: "x + y = 8" },
    { x: 6.2, y: 3.4, text: "2x + 3y = 18" },
  ],
});

export default {
  title: "Hệ bất phương trình bậc nhất hai ẩn",
  goals: [
    r`Biểu diễn được miền nghiệm của hệ bất phương trình bậc nhất hai ẩn trên mặt phẳng toạ độ.`,
    r`Tìm được giá trị lớn nhất, nhỏ nhất của biểu thức $F = ax + by$ trên một miền đa giác.`,
    r`Giải được bài toán tối ưu thực tế (lợi nhuận lớn nhất, chi phí nhỏ nhất) bằng hệ bất phương trình.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ bất phương trình và miền nghiệm" },
    {
      type: "key",
      title: "Hệ bất phương trình bậc nhất hai ẩn",
      text: r`Hệ bất phương trình bậc nhất hai ẩn gồm hai hay nhiều bất phương trình bậc nhất hai ẩn. Một cặp số $(x_0; y_0)$ là nghiệm của hệ nếu nó là nghiệm của tất cả các bất phương trình trong hệ. Miền nghiệm của hệ là phần chung (giao) của các miền nghiệm.`,
    },
    {
      type: "list",
      items: [
        r`Vẽ từng đường thẳng bờ trên cùng một hệ trục.`,
        r`Với mỗi bất phương trình, xác định nửa mặt phẳng là miền nghiệm (thử một điểm, thường là $O$).`,
        r`Phần chung của tất cả các nửa mặt phẳng đó là miền nghiệm của hệ. Thường đó là một đa giác.`,
      ],
    },
    {
      type: "example",
      q: r`Biểu diễn miền nghiệm của hệ gồm bốn bất phương trình $x \ge 0$, $y \ge 0$, $x + 2y \le 8$, $3x + y \le 9$ và tìm toạ độ các đỉnh của miền nghiệm.`,
      figure: figExample,
      steps: [
        r`$x \ge 0$ và $y \ge 0$: miền nghiệm nằm trong góc phần tư thứ nhất (kể cả hai trục).`,
        r`$x + 2y \le 8$: đường thẳng qua $(0; 4)$ và $(8; 0)$. Thử $O$: $0 \le 8$ đúng, lấy nửa mặt phẳng chứa $O$.`,
        r`$3x + y \le 9$: đường thẳng qua $(0; 9)$ và $(3; 0)$. Thử $O$: $0 \le 9$ đúng, lấy nửa mặt phẳng chứa $O$.`,
        r`Giao điểm của hai đường thẳng: từ $3x + y = 9$ có $y = 9 - 3x$; thay vào $x + 2y = 8$ được $x + 18 - 6x = 8$, nên $x = 2$, $y = 3$.`,
        r`Miền nghiệm là tứ giác $OABC$ (tô đậm) với $O(0; 0)$, $A(3; 0)$, $B(2; 3)$, $C(0; 4)$.`,
      ],
    },
    { type: "heading", text: "Giá trị lớn nhất, nhỏ nhất trên miền đa giác" },
    {
      type: "key",
      title: "Quy tắc tìm cực trị của F = ax + by",
      text: r`Nếu miền nghiệm của hệ là một đa giác (kể cả biên) thì biểu thức $F = ax + by$ đạt giá trị lớn nhất và giá trị nhỏ nhất tại các đỉnh của đa giác đó. Cách làm: tìm toạ độ các đỉnh, tính $F$ tại từng đỉnh, rồi so sánh.`,
    },
    {
      type: "text",
      text: r`Ví dụ, trên tứ giác $OABC$ ở trên, với $F = 2x + 3y$: $F(O) = 0$, $F(A) = 6$, $F(B) = 13$, $F(C) = 12$. Vậy giá trị lớn nhất của $F$ là $13$ (tại $B(2; 3)$), giá trị nhỏ nhất là $0$ (tại $O$).`,
    },
    { type: "heading", text: "Bài toán tối ưu trong thực tế" },
    {
      type: "list",
      items: [
        r`Đặt ẩn: $x$, $y$ là các số lượng cần tìm.`,
        r`Viết các điều kiện (nguồn lực có hạn, số lượng không âm) thành một hệ bất phương trình.`,
        r`Viết biểu thức $F$ cần lớn nhất (lợi nhuận) hoặc nhỏ nhất (chi phí).`,
        r`Vẽ miền nghiệm, tìm các đỉnh, tính $F$ tại các đỉnh và kết luận.`,
      ],
    },
    {
      type: "example",
      q: r`Một bác nông dân có $8$ ha đất để trồng ngô và đậu. Mỗi ha ngô cần $20$ ngày công và cho lãi $40$ triệu đồng; mỗi ha đậu cần $30$ ngày công và cho lãi $50$ triệu đồng. Bác có không quá $180$ ngày công. Nên trồng bao nhiêu ha mỗi loại để tiền lãi lớn nhất?`,
      figure: figFarm,
      steps: [
        r`Gọi $x$, $y$ (ha) là diện tích trồng ngô và đậu. Điều kiện: $x \ge 0$, $y \ge 0$, $x + y \le 8$ (đất), $20x + 30y \le 180$, tức $2x + 3y \le 18$ (ngày công).`,
        r`Tiền lãi (triệu đồng): $F = 40x + 50y$, cần lớn nhất.`,
        r`Miền nghiệm là tứ giác có các đỉnh $(0; 0)$, $(8; 0)$, $(0; 6)$ và giao điểm của $x + y = 8$ với $2x + 3y = 18$. Giải hệ: $y = 8 - x$, $2x + 24 - 3x = 18$, nên $x = 6$, $y = 2$.`,
        r`Tính $F$ tại các đỉnh: $F(0; 0) = 0$; $F(8; 0) = 320$; $F(6; 2) = 240 + 100 = 340$; $F(0; 6) = 300$.`,
        r`Lãi lớn nhất là $340$ triệu đồng, khi trồng $6$ ha ngô và $2$ ha đậu.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên các điều kiện $x \ge 0$, $y \ge 0$ (số ha, số sản phẩm không thể âm). Chỉ tính $F$ ở vài đỉnh dễ thấy mà bỏ sót đỉnh là giao điểm của hai đường thẳng: đỉnh đó thường chính là đáp án.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cặp số nào sau đây là nghiệm của hệ gồm ba bất phương trình $x + y \le 4$, $2x - y \ge 1$, $y \ge 0$?`,
      options: [r`$(0; 2)$`, r`$(3; 2)$`, r`$(1; 3)$`, r`$(1; 1)$`],
      answer: 3,
      steps: [
        r`$(0; 2)$: $2x - y = -2$, không thoả $2x - y \ge 1$.`,
        r`$(3; 2)$: $x + y = 5$, không thoả $x + y \le 4$.`,
        r`$(1; 3)$: $x + y = 4$ thoả, nhưng $2x - y = -1$ không thoả $2x - y \ge 1$.`,
        r`$(1; 1)$: $x + y = 2 \le 4$, $2x - y = 1 \ge 1$, $y = 1 \ge 0$. Thoả cả ba. Đáp án $(1; 1)$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Giá trị lớn nhất của $F = 3x + 2y$ trên miền nghiệm của hệ gồm $x \ge 0$, $y \ge 0$, $x + y \le 6$, $x + 3y \le 12$ là`,
      options: [r`$15$`, r`$8$`, r`$18$`, r`$12$`],
      answer: 2,
      steps: [
        r`Giao điểm của $x + y = 6$ và $x + 3y = 12$: trừ vế được $2y = 6$, nên $y = 3$, $x = 3$.`,
        r`Các đỉnh của miền nghiệm: $(0; 0)$, $(6; 0)$, $(3; 3)$, $(0; 4)$.`,
        r`$F(0; 0) = 0$, $F(6; 0) = 18$, $F(3; 3) = 15$, $F(0; 4) = 8$.`,
        r`Giá trị lớn nhất là $18$, đạt tại $(6; 0)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Câu lạc bộ của trường làm thiệp và móc khoá để bán gây quỹ. Mỗi tấm thiệp làm mất $30$ phút, mỗi móc khoá mất $20$ phút; tổng thời gian không quá $600$ phút. Câu lạc bộ làm tối đa $25$ sản phẩm. Mỗi thiệp lãi $12$ nghìn đồng, mỗi móc khoá lãi $10$ nghìn đồng. Gọi $x$, $y$ là số thiệp và số móc khoá.`,
      statements: [
        {
          text: r`Có thể làm $12$ thiệp và $14$ móc khoá.`,
          answer: false,
          steps: [
            r`Thời gian: $30 \cdot 12 + 20 \cdot 14 = 360 + 280 = 640$ phút.`,
            r`$640 > 600$, vượt quá thời gian cho phép. (Số sản phẩm $26 > 25$ cũng vượt.) Mệnh đề sai.`,
          ],
        },
        {
          text: r`Các điều kiện là $x \ge 0$, $y \ge 0$, $3x + 2y \le 60$, $x + y \le 25$.`,
          answer: true,
          explain: r`Thời gian: $30x + 20y \le 600$, chia hai vế cho $10$ được $3x + 2y \le 60$. Số sản phẩm: $x + y \le 25$. Số lượng không âm: $x \ge 0$, $y \ge 0$.`,
        },
        {
          text: r`Tiền lãi lớn nhất là $250$ nghìn đồng.`,
          answer: false,
          steps: [
            r`Các đỉnh của miền nghiệm: $(0; 0)$, $(20; 0)$, $(10; 15)$, $(0; 25)$.`,
            r`Lãi $F = 12x + 10y$: $F(20; 0) = 240$, $F(10; 15) = 120 + 150 = 270$, $F(0; 25) = 250$.`,
            r`Lãi lớn nhất là $270$ nghìn đồng, không phải $250$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Miền nghiệm của hệ điều kiện là một tứ giác có một đỉnh là $(10; 15)$.`,
          answer: true,
          steps: [
            r`Giao điểm của $3x + 2y = 60$ và $x + y = 25$: từ $y = 25 - x$ có $3x + 50 - 2x = 60$, nên $x = 10$, $y = 15$.`,
            r`Miền nghiệm là tứ giác với các đỉnh $(0; 0)$, $(20; 0)$, $(10; 15)$, $(0; 25)$.`,
            r`Vậy $(10; 15)$ là một đỉnh. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tìm giá trị nhỏ nhất của $F = x - 2y$ trên miền nghiệm của hệ gồm $x \ge 0$, $y \ge 0$, $x + y \le 5$, $y \le 3$.`,
      answer: "-6",
      steps: [
        r`Giao điểm của $y = 3$ với $x + y = 5$ là $(2; 3)$; với trục tung là $(0; 3)$.`,
        r`Các đỉnh của miền nghiệm: $(0; 0)$, $(5; 0)$, $(2; 3)$, $(0; 3)$.`,
        r`$F(0; 0) = 0$, $F(5; 0) = 5$, $F(2; 3) = 2 - 6 = -4$, $F(0; 3) = -6$.`,
        r`Giá trị nhỏ nhất là $-6$, đạt tại $(0; 3)$.`,
      ],
    },
  ],
};

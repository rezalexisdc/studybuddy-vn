// Toán 12, chương 1: Tính đơn điệu của hàm số. Bài mẫu cho định dạng bài học (src/data/README.md).
const r = String.raw;

export default {
  title: "Tính đơn điệu của hàm số",
  goals: [
    r`Biết dùng dấu của đạo hàm để tìm khoảng đồng biến, nghịch biến của hàm số.`,
    r`Lập được bảng xét dấu $f'(x)$ và đọc kết luận từ đó.`,
  ],
  blocks: [
    { type: "heading", text: "Đồng biến, nghịch biến là gì?" },
    {
      type: "text",
      text: r`Hàm số $y = f(x)$ đồng biến trên khoảng $K$ nếu $x$ tăng thì $f(x)$ cũng tăng: với mọi $x_1 < x_2$ thuộc $K$ ta có $f(x_1) < f(x_2)$. Ngược lại, hàm số nghịch biến trên $K$ nếu $x$ tăng thì $f(x)$ giảm.`,
    },
    {
      type: "key",
      title: "Dấu của đạo hàm quyết định chiều biến thiên",
      text: r`Cho hàm số $f$ có đạo hàm trên khoảng $K$. Nếu $f'(x) > 0$ với mọi $x \in K$ thì $f$ đồng biến trên $K$. Nếu $f'(x) < 0$ với mọi $x \in K$ thì $f$ nghịch biến trên $K$.`,
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Tìm tập xác định.`,
        r`Tính $f'(x)$, tìm các điểm mà $f'(x) = 0$ hoặc $f'(x)$ không xác định.`,
        r`Xét dấu $f'(x)$ trên từng khoảng rồi kết luận.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm các khoảng đồng biến, nghịch biến của hàm số $y = x^3 - 3x + 1$.`,
      steps: [
        r`Tập xác định: $\mathbb{R}$.`,
        r`Tính đạo hàm: $y' = 3x^2 - 3 = 3(x - 1)(x + 1)$.`,
        r`$y' = 0 \Leftrightarrow x = -1$ hoặc $x = 1$.`,
        r`Xét dấu: $y' > 0$ khi $x < -1$ hoặc $x > 1$; $y' < 0$ khi $-1 < x < 1$.`,
        r`Kết luận: hàm số đồng biến trên $(-\infty; -1)$ và $(1; +\infty)$, nghịch biến trên $(-1; 1)$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hàm số $y = -x^2 + 4x$ đồng biến trên khoảng nào dưới đây?`,
      options: [r`$(2; +\infty)$`, r`$(-\infty; 2)$`, r`$(0; 4)$`, r`$(-\infty; +\infty)$`],
      answer: 1,
      steps: [r`$y' = -2x + 4$.`, r`$y' > 0 \Leftrightarrow -2x + 4 > 0 \Leftrightarrow x < 2$.`, r`Vậy hàm số đồng biến trên $(-\infty; 2)$.`],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = x^3 - 6x^2 + 9x$.`,
      statements: [
        { text: r`$f'(x) = 3x^2 - 12x + 9$.`, answer: true, explain: r`Đạo hàm từng số hạng.` },
        { text: r`Hàm số nghịch biến trên khoảng $(1; 3)$.`, answer: true, explain: r`$f'(x) = 3(x - 1)(x - 3) < 0 \Leftrightarrow 1 < x < 3$.` },
        { text: r`Hàm số đồng biến trên $\mathbb{R}$.`, answer: false, explain: r`Trên $(1; 3)$ hàm số nghịch biến.` },
        { text: r`$f(4) > f(3)$.`, answer: true, explain: r`Hàm số đồng biến trên $(3; +\infty)$; cụ thể $f(4) = 4$, $f(3) = 0$.` },
      ],
    },
    {
      kind: "short",
      q: r`Hàm số $y = x^3 - 12x$ nghịch biến trên khoảng $(a; b)$ với $b - a$ lớn nhất. Tính $b - a$.`,
      answer: "4",
      steps: [r`$y' = 3x^2 - 12 = 3(x - 2)(x + 2)$.`, r`$y' < 0 \Leftrightarrow -2 < x < 2$.`, r`Khoảng nghịch biến dài nhất là $(-2; 2)$, nên $b - a = 4$.`],
    },
  ],
};

// Toán 10, chương 6: Hàm số bậc hai (đỉnh, trục đối xứng, bảng biến thiên, đồ thị, ứng dụng cổng parabol).
import { plot } from "../figures.js";

const r = String.raw;

// Bảng biến thiên kiểu lớp 10 (chỉ hai dòng x và y), ba mốc: −∞, đỉnh, +∞.
// low = true: giá trị ở đỉnh nằm dưới (a > 0); low = false: nằm trên (a < 0).
function bbt2(x, y, low) {
  const top = 82;
  const bottom = 126;
  const cx = [90, 190, 290];
  const ys = low ? [top, bottom, top] : [bottom, top, bottom];
  const t = (px, py, s) => `<text x="${px}" y="${py}" text-anchor="middle" fill="currentColor" stroke="none">${s}</text>`;
  const arrow = (x1, y1, x2, y2) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ux = (x2 - x1) / len;
    const uy = (y2 - y1) / len;
    const bx = x2 - ux * 7;
    const by = y2 - uy * 7;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke-width="1.2"/><path d="M${(bx - uy * 3.2).toFixed(1)} ${(by + ux * 3.2).toFixed(1)}L${x2} ${y2}L${(bx + uy * 3.2).toFixed(1)} ${(by - ux * 3.2).toFixed(1)}" stroke-width="1.2"/>`;
  };
  const a1 = arrow(118, ys[0] + (low ? 4 : -10), 162, ys[1] + (low ? -12 : 2));
  const a2 = arrow(218, ys[1] + (low ? -12 : 2), 262, ys[2] + (low ? 4 : -10));
  return `<svg viewBox="0 0 330 140" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="none" stroke="currentColor" stroke-width="1"><rect x="1" y="1" width="328" height="138"/><path d="M1 36L329 36M50 1L50 139"/>${t(25, 24, "x")}${t(25, 94, "y")}${x.map((v, i) => t(cx[i], 24, v)).join("")}${y.map((v, i) => t(cx[i], ys[i], v)).join("")}${a1}${a2}</svg>`;
}

const bbtExample = bbt2(["−∞", "2", "+∞"], ["+∞", "−1", "+∞"], true);
const bbtGeneralUp = bbt2(["−∞", "−b/(2a)", "+∞"], ["+∞", "−Δ/(4a)", "+∞"], true);
const bbtGeneralDown = bbt2(["−∞", "−b/(2a)", "+∞"], ["−∞", "−Δ/(4a)", "−∞"], false);

// Đồ thị y = x² − 4x + 3: đỉnh I(2; −1), cắt Ox tại 1 và 3, cắt Oy tại 3.
const figExample = plot({
  x: [-1.2, 5.2],
  y: [-1.8, 5.2],
  unit: 34,
  curves: [{ f: (x) => x * x - 4 * x + 3 }],
  vlines: [2],
  segments: [[0, -1, 2, -1]],
  points: [
    { x: 2, y: -1, label: "I(2; −1)", dx: 8, dy: 14 },
    { x: 1, y: 0, label: "1", dx: -14, dy: 16 },
    { x: 3, y: 0, label: "3", dx: 6, dy: 16 },
    { x: 0, y: 3, label: "3", dx: 7, dy: 4 },
  ],
  yticks: [-1],
  labels: [{ x: 2.12, y: 4.9, text: "x = 2" }],
});

// Cổng parabol rộng 8 m, cao 4 m: y = −x²/4 + 4. Xe rộng 2,4 m đi chính giữa.
const figArch = plot({
  x: [-4.8, 4.8],
  y: [-0.6, 4.8],
  unit: 32,
  curves: [{ f: (x) => -(x * x) / 4 + 4, from: -4, to: 4 }],
  segments: [
    [-1.2, 0, -1.2, 3.64],
    [1.2, 0, 1.2, 3.64],
    [-1.2, 3.64, 1.2, 3.64],
  ],
  points: [
    { x: -4, y: 0, label: "A(−4; 0)", dx: 4, dy: 18 },
    { x: 4, y: 0, label: "B(4; 0)", dx: -4, dy: 18 },
    { x: 0, y: 4, label: "(0; 4)", dx: 8, dy: -6 },
    { x: 1.2, y: 3.64 },
  ],
  xticks: [1.2],
});

// Đồ thị cho câu luyện tập: y = −x² + 2x + 3.
const figPractice = plot({
  x: [-2.2, 4.2],
  y: [-2.4, 4.8],
  unit: 30,
  curves: [{ f: (x) => -x * x + 2 * x + 3 }],
  segments: [
    [1, 0, 1, 4],
    [0, 4, 1, 4],
  ],
  points: [
    { x: 1, y: 4 },
    { x: -1, y: 0, label: "−1", dx: -20, dy: -6 },
    { x: 3, y: 0, label: "3", dx: 7, dy: -6 },
    { x: 0, y: 3 },
  ],
  xticks: [1],
  yticks: [4, [3, "right"]],
});

export default {
  title: "Hàm số bậc hai",
  goals: [
    r`Nhận biết hàm số bậc hai; tìm được toạ độ đỉnh và trục đối xứng của parabol.`,
    r`Lập được bảng biến thiên, vẽ được đồ thị hàm số bậc hai.`,
    r`Đọc được tính chất của hàm số từ đồ thị; giải bài toán thực tế về cổng parabol, quỹ đạo ném.`,
  ],
  blocks: [
    { type: "heading", text: "Hàm số bậc hai" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Hàm số bậc hai là hàm số cho bởi công thức $y = ax^2 + bx + c$, với $a, b, c$ là các số cho trước và $a \ne 0$. Tập xác định là $\mathbb{R}$. Kí hiệu $\Delta = b^2 - 4ac$.`,
    },
    {
      type: "text",
      text: r`Hàm số bậc hai có mặt ở nhiều nơi: độ cao của quả bóng ném lên theo thời gian, hình dáng cổng chào, cầu vòm, dây cáp cầu treo đều gần với một parabol.`,
    },
    { type: "heading", text: "Đồ thị là một parabol" },
    {
      type: "key",
      title: "Đỉnh và trục đối xứng",
      text: r`Đồ thị của $y = ax^2 + bx + c$ là một parabol có đỉnh $I\left(-\dfrac{b}{2a}; -\dfrac{\Delta}{4a}\right)$ và trục đối xứng là đường thẳng $x = -\dfrac{b}{2a}$. Nếu $a > 0$, parabol quay bề lõm lên trên; nếu $a < 0$, parabol quay bề lõm xuống dưới.`,
    },
    {
      type: "text",
      text: r`Tung độ đỉnh có thể tính nhanh bằng cách thay hoành độ đỉnh vào công thức hàm số, không cần nhớ $-\dfrac{\Delta}{4a}$.`,
    },
    {
      type: "key",
      title: "Bảng biến thiên",
      text: r`Khi $a > 0$: hàm số nghịch biến trên $\left(-\infty; -\dfrac{b}{2a}\right)$, đồng biến trên $\left(-\dfrac{b}{2a}; +\infty\right)$ và có giá trị nhỏ nhất $-\dfrac{\Delta}{4a}$ tại đỉnh. Khi $a < 0$: hàm số đồng biến trên $\left(-\infty; -\dfrac{b}{2a}\right)$, nghịch biến trên $\left(-\dfrac{b}{2a}; +\infty\right)$ và có giá trị lớn nhất $-\dfrac{\Delta}{4a}$ tại đỉnh.`,
    },
    { type: "figure", svg: bbtGeneralUp, caption: r`Bảng biến thiên khi $a > 0$: giảm rồi tăng, đỉnh là điểm thấp nhất.` },
    { type: "figure", svg: bbtGeneralDown, caption: r`Bảng biến thiên khi $a < 0$: tăng rồi giảm, đỉnh là điểm cao nhất.` },
    {
      type: "list",
      items: [
        r`Tìm toạ độ đỉnh $I$ và vẽ trục đối xứng.`,
        r`Tìm giao điểm với trục tung $(0; c)$ và với trục hoành (nghiệm của $ax^2 + bx + c = 0$, nếu có).`,
        r`Lấy thêm điểm đối xứng với các điểm trên qua trục đối xứng.`,
        r`Nối các điểm thành đường cong trơn, đúng chiều bề lõm.`,
      ],
    },
    {
      type: "example",
      q: r`Lập bảng biến thiên và vẽ đồ thị hàm số $y = x^2 - 4x + 3$.`,
      steps: [
        r`$a = 1 > 0$: parabol quay bề lõm lên trên. Hoành độ đỉnh $x = -\dfrac{-4}{2 \cdot 1} = 2$, tung độ $y = 4 - 8 + 3 = -1$. Đỉnh $I(2; -1)$, trục đối xứng $x = 2$.`,
        { text: r`Bảng biến thiên: hàm số nghịch biến trên $(-\infty; 2)$, đồng biến trên $(2; +\infty)$, giá trị nhỏ nhất là $-1$ tại $x = 2$.`, figure: bbtExample },
        r`Giao với trục tung: $(0; 3)$. Giao với trục hoành: $x^2 - 4x + 3 = 0 \Leftrightarrow x = 1$ hoặc $x = 3$.`,
        r`Điểm đối xứng với $(0; 3)$ qua $x = 2$ là $(4; 3)$.`,
        { text: r`Nối các điểm $(0; 3)$, $(1; 0)$, $(2; -1)$, $(3; 0)$, $(4; 3)$ thành parabol.`, figure: figExample },
      ],
    },
    { type: "heading", text: "Ứng dụng: cổng parabol" },
    {
      type: "example",
      q: r`Một cổng có dạng parabol, hai chân cổng cách nhau $8$ m, đỉnh cổng cao $4$ m so với mặt đất. Một xe tải rộng $2{,}4$ m đi qua chính giữa cổng. Thùng xe cao bao nhiêu thì xe đi qua được?`,
      figure: figArch,
      steps: [
        r`Đặt hệ trục: trục $Ox$ trên mặt đất, trục $Oy$ đi qua đỉnh cổng. Hai chân cổng là $A(-4; 0)$, $B(4; 0)$, đỉnh là $(0; 4)$.`,
        r`Parabol đối xứng qua $Oy$ nên có dạng $y = ax^2 + 4$. Đi qua $B(4; 0)$: $16a + 4 = 0$, nên $a = -\dfrac{1}{4}$. Vậy $y = -\dfrac{1}{4}x^2 + 4$.`,
        r`Xe rộng $2{,}4$ m đi chính giữa, nên hai mép thùng xe ở $x = -1{,}2$ và $x = 1{,}2$.`,
        r`Tại $x = 1{,}2$: $y = -\dfrac{1{,}44}{4} + 4 = -0{,}36 + 4 = 3{,}64$ (m).`,
        r`Vậy thùng xe phải thấp hơn $3{,}64$ m thì mới đi qua được cổng.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên dấu trừ trong $x = -\dfrac{b}{2a}$. Đọc sai chiều biến thiên khi $a < 0$. Khi đặt hệ trục cho bài toán thực tế, nên đặt trục $Oy$ là trục đối xứng: khi đó $b = 0$ và tính toán gọn hơn nhiều.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Toạ độ đỉnh của parabol $y = -2x^2 + 8x - 5$ là`,
      options: [r`$(2; -3)$`, r`$(-2; -29)$`, r`$(2; 3)$`, r`$(4; -5)$`],
      answer: 2,
      steps: [r`Hoành độ đỉnh: $x = -\dfrac{8}{2 \cdot (-2)} = 2$.`, r`Tung độ đỉnh: $y = -2 \cdot 4 + 8 \cdot 2 - 5 = -8 + 16 - 5 = 3$.`, r`Đỉnh là $(2; 3)$.`],
    },
    {
      kind: "choice",
      q: r`Hàm số $y = x^2 - 6x + 1$ đồng biến trên khoảng nào?`,
      options: [r`$(-\infty; 3)$`, r`$(-3; +\infty)$`, r`$(-\infty; -3)$`, r`$(3; +\infty)$`],
      answer: 3,
      steps: [
        r`$a = 1 > 0$, hoành độ đỉnh $x = -\dfrac{-6}{2} = 3$.`,
        r`Với $a > 0$, hàm số nghịch biến trên $(-\infty; 3)$ và đồng biến trên $(3; +\infty)$.`,
        r`Đáp án: $(3; +\infty)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đồ thị hàm số $y = ax^2 + bx + c$ là parabol như hình (đỉnh $(1; 4)$, cắt trục hoành tại $-1$ và $3$, cắt trục tung tại $3$).`,
      figure: figPractice,
      statements: [
        { text: r`$a > 0$.`, answer: false, explain: r`Parabol quay bề lõm xuống dưới nên $a < 0$.` },
        { text: r`$c = 3$.`, answer: true, explain: r`Parabol cắt trục tung tại điểm $(0; 3)$, mà $y(0) = c$, nên $c = 3$.` },
        { text: r`Trục đối xứng của parabol là đường thẳng $x = 1$.`, answer: true, explain: r`Trục đối xứng đi qua đỉnh $(1; 4)$, nên là đường thẳng $x = 1$. (Cũng là trung điểm của hai nghiệm: $\dfrac{-1 + 3}{2} = 1$.)` },
        {
          text: r`Giá trị lớn nhất của hàm số là $3$.`,
          answer: false,
          steps: [r`Bề lõm quay xuống nên hàm số đạt giá trị lớn nhất tại đỉnh.`, r`Đỉnh là $(1; 4)$, nên giá trị lớn nhất là $4$, không phải $3$. Mệnh đề sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng được ném thẳng lên từ độ cao $1{,}5$ m. Độ cao của bóng sau $t$ giây là $h(t) = -5t^2 + 20t + 1{,}5$ (m). Bóng lên cao nhất bao nhiêu mét?`,
      answer: "21,5",
      steps: [
        r`$h(t)$ là hàm số bậc hai có $a = -5 < 0$, nên đạt giá trị lớn nhất tại đỉnh.`,
        r`Hoành độ đỉnh: $t = -\dfrac{20}{2 \cdot (-5)} = 2$ (giây).`,
        r`$h(2) = -5 \cdot 4 + 20 \cdot 2 + 1{,}5 = -20 + 40 + 1{,}5 = 21{,}5$.`,
        r`Bóng lên cao nhất $21{,}5$ m.`,
      ],
    },
    {
      kind: "short",
      q: r`Parabol $y = ax^2 + bx + 2$ có đỉnh $I(1; -1)$. Tính $a - b$.`,
      answer: "9",
      steps: [
        r`Hoành độ đỉnh bằng $1$: $-\dfrac{b}{2a} = 1$, suy ra $b = -2a$.`,
        r`Đỉnh thuộc parabol: $a + b + 2 = -1$, tức $a + b = -3$.`,
        r`Thay $b = -2a$: $a - 2a = -3$, nên $a = 3$ và $b = -6$.`,
        r`$a - b = 3 - (-6) = 9$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một cổng hình parabol có hai chân cách nhau $10$ m. Trên cổng có hai điểm đối xứng nhau, cách nhau $6$ m và cùng cao $3{,}2$ m so với mặt đất. Tính chiều cao của cổng (mét).`,
      answer: "5",
      steps: [
        r`Đặt hệ trục: $Ox$ trên mặt đất, $Oy$ là trục đối xứng. Hai chân cổng là $(-5; 0)$ và $(5; 0)$.`,
        r`Parabol có dạng $y = a(x^2 - 25)$ (vì $y = 0$ tại $x = \pm 5$).`,
        r`Hai điểm cách nhau $6$ m nên có hoành độ $\pm 3$. Tại $x = 3$: $a(9 - 25) = 3{,}2$, nên $a = -0{,}2$.`,
        r`Chiều cao cổng là tung độ đỉnh: $y(0) = -0{,}2 \cdot (0 - 25) = 5$.`,
        r`Cổng cao $5$ m.`,
      ],
    },
  ],
};

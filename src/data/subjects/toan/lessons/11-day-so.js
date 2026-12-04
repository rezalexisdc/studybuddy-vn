// Toán 11, chương 2: Dãy số (cách cho dãy số, dãy tăng, dãy giảm, dãy bị chặn).
import { plot } from "../figures.js";

const r = String.raw;

// u_n = (3n + 1)/(n + 2): dùng cho ví dụ và hình vẽ.
const u = (n) => (3 * n + 1) / (n + 2);
const figDaySo = plot({
  x: [-0.7, 9],
  y: [0, 3.5],
  unitX: 34,
  unitY: 50,
  hlines: [3],
  points: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ x: n, y: u(n) })),
  xticks: [1, 2, 3, 4, 5, 6, 7, 8],
  yticks: [1, 2, 3],
  axisLabels: ["n", "uₙ"],
});

export default {
  title: "Dãy số",
  goals: [
    r`Hiểu dãy số là gì và tính được các số hạng khi dãy cho bằng công thức số hạng tổng quát hoặc hệ thức truy hồi.`,
    r`Xét được một dãy số là tăng hay giảm.`,
    r`Nhận biết và chứng minh được một dãy số bị chặn.`,
  ],
  blocks: [
    { type: "heading", text: "Dãy số là gì?" },
    {
      type: "text",
      text: r`Viết các số chẵn dương theo thứ tự: $2, 4, 6, 8, \ldots$ Số đứng thứ nhất là $2$, số đứng thứ hai là $4$, số đứng thứ $n$ là $2n$. Mỗi số nguyên dương $n$ cho đúng một số. Đó là một dãy số.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Dãy số vô hạn là một hàm số $u$ xác định trên tập các số nguyên dương $\mathbb{N}^*$. Ta viết $u_n$ thay cho $u(n)$ và kí hiệu dãy số là $(u_n)$. Số $u_1$ là số hạng đầu, $u_n$ là số hạng thứ $n$, còn gọi là số hạng tổng quát. Nếu hàm số chỉ xác định với $n \in \{1; 2; \ldots; m\}$ thì ta có dãy số hữu hạn, $u_m$ là số hạng cuối.`,
    },
    { type: "heading", text: "Các cách cho một dãy số" },
    {
      type: "list",
      items: [
        r`Liệt kê các số hạng (chỉ dùng cho dãy hữu hạn và ít số hạng): $1, 4, 9, 16, 25$.`,
        r`Cho công thức của số hạng tổng quát: $u_n = n^2$. Muốn có số hạng nào, thay $n$ vào.`,
        r`Cho hệ thức truy hồi: cho số hạng đầu và công thức tính số hạng sau theo số hạng trước, ví dụ $u_1 = 1$, $u_{n+1} = u_n + 3$.`,
        r`Mô tả bằng lời: $u_n$ là số nguyên tố thứ $n$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho dãy số $(u_n)$ với $u_n = \dfrac{2n - 1}{n + 1}$. Tính $u_5$. Số $\dfrac{7}{4}$ là số hạng thứ mấy của dãy?`,
      steps: [
        r`Thay $n = 5$: $u_5 = \dfrac{2 \cdot 5 - 1}{5 + 1} = \dfrac{9}{6} = \dfrac{3}{2}$.`,
        r`Tìm $n$ nguyên dương sao cho $\dfrac{2n - 1}{n + 1} = \dfrac{7}{4}$.`,
        r`Nhân chéo: $4(2n - 1) = 7(n + 1) \Leftrightarrow 8n - 4 = 7n + 7$.`,
        r`Suy ra $n = 11$ (là số nguyên dương, nhận).`,
        r`Vậy $u_5 = \dfrac{3}{2}$ và $\dfrac{7}{4}$ là số hạng thứ $11$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho dãy số $(u_n)$ xác định bởi $u_1 = 3$ và $u_{n+1} = u_n + 2n$ với mọi $n \geq 1$. Tính $u_5$.`,
      steps: [
        r`Với hệ thức truy hồi, ta tính lần lượt từ $u_1$.`,
        r`$n = 1$: $u_2 = u_1 + 2 \cdot 1 = 3 + 2 = 5$.`,
        r`$n = 2$: $u_3 = u_2 + 2 \cdot 2 = 5 + 4 = 9$.`,
        r`$n = 3$: $u_4 = u_3 + 2 \cdot 3 = 9 + 6 = 15$.`,
        r`$n = 4$: $u_5 = u_4 + 2 \cdot 4 = 15 + 8 = 23$.`,
        r`Vậy $u_5 = 23$.`,
      ],
    },
    { type: "heading", text: "Dãy số tăng, dãy số giảm" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Dãy số $(u_n)$ là dãy số tăng nếu $u_{n+1} > u_n$ với mọi $n \in \mathbb{N}^*$. Dãy số $(u_n)$ là dãy số giảm nếu $u_{n+1} < u_n$ với mọi $n \in \mathbb{N}^*$.`,
    },
    {
      type: "list",
      items: [
        r`Cách 1: xét hiệu $u_{n+1} - u_n$. Hiệu luôn dương thì dãy tăng, luôn âm thì dãy giảm.`,
        r`Cách 2 (chỉ khi mọi số hạng đều dương): xét tỉ số $\dfrac{u_{n+1}}{u_n}$. Tỉ số luôn lớn hơn $1$ thì dãy tăng, luôn nhỏ hơn $1$ thì dãy giảm.`,
      ],
    },
    {
      type: "example",
      q: r`Xét tính tăng, giảm của dãy số $(u_n)$ với $u_n = \dfrac{3n + 1}{n + 2}$.`,
      steps: [
        r`Thay $n$ bởi $n + 1$: $u_{n+1} = \dfrac{3(n + 1) + 1}{(n + 1) + 2} = \dfrac{3n + 4}{n + 3}$.`,
        r`Xét hiệu: $u_{n+1} - u_n = \dfrac{3n + 4}{n + 3} - \dfrac{3n + 1}{n + 2} = \dfrac{(3n + 4)(n + 2) - (3n + 1)(n + 3)}{(n + 3)(n + 2)}$.`,
        r`Tử số: $(3n^2 + 10n + 8) - (3n^2 + 10n + 3) = 5$.`,
        r`Vậy $u_{n+1} - u_n = \dfrac{5}{(n + 2)(n + 3)} > 0$ với mọi $n \in \mathbb{N}^*$.`,
        r`Kết luận: $(u_n)$ là dãy số tăng.`,
      ],
    },
    {
      type: "figure",
      svg: figDaySo,
      caption: "Tám số hạng đầu của dãy số trong ví dụ trên: các điểm cao dần nhưng không bao giờ vượt đường y = 3.",
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: thử vài số hạng đầu rồi kết luận ngay. Thử chỉ giúp ta đoán, còn kết luận phải đúng với mọi $n$. Cũng có những dãy không tăng và không giảm, ví dụ $u_n = (-1)^n$: $-1, 1, -1, 1, \ldots$`,
    },
    { type: "heading", text: "Dãy số bị chặn" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Dãy số $(u_n)$ bị chặn trên nếu có số $M$ sao cho $u_n \leq M$ với mọi $n \in \mathbb{N}^*$. Dãy số $(u_n)$ bị chặn dưới nếu có số $m$ sao cho $u_n \geq m$ với mọi $n \in \mathbb{N}^*$. Dãy số bị chặn là dãy vừa bị chặn trên vừa bị chặn dưới: $m \leq u_n \leq M$ với mọi $n$.`,
    },
    {
      type: "example",
      q: r`Chứng minh dãy số $(u_n)$ với $u_n = \dfrac{3n + 1}{n + 2}$ bị chặn.`,
      steps: [
        r`Tách phần nguyên: $3n + 1 = 3(n + 2) - 5$ nên $u_n = 3 - \dfrac{5}{n + 2}$.`,
        r`Vì $\dfrac{5}{n + 2} > 0$ nên $u_n < 3$ với mọi $n$: dãy bị chặn trên.`,
        r`Vì $n \geq 1$ nên $n + 2 \geq 3$, suy ra $\dfrac{5}{n + 2} \leq \dfrac{5}{3}$.`,
        r`Do đó $u_n \geq 3 - \dfrac{5}{3} = \dfrac{4}{3}$ với mọi $n$: dãy bị chặn dưới.`,
        r`Vậy $\dfrac{4}{3} \leq u_n < 3$ với mọi $n$, nên $(u_n)$ bị chặn.`,
      ],
    },
    {
      type: "text",
      text: r`Mẹo: một dãy số tăng luôn bị chặn dưới bởi $u_1$, một dãy số giảm luôn bị chặn trên bởi $u_1$. Khi đó chỉ cần tìm thêm chặn ở phía còn lại.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho dãy số $(u_n)$ xác định bởi $u_1 = 1$ và $u_{n+1} = 3u_n - 2n$ với mọi $n \geq 1$. Giá trị của $u_4$ bằng`,
      options: [r`$-9$`, r`$-1$`, r`$-7$`, r`$-15$`],
      answer: 0,
      steps: [
        r`$n = 1$: $u_2 = 3u_1 - 2 \cdot 1 = 3 - 2 = 1$.`,
        r`$n = 2$: $u_3 = 3u_2 - 2 \cdot 2 = 3 - 4 = -1$.`,
        r`$n = 3$: $u_4 = 3u_3 - 2 \cdot 3 = -3 - 6 = -9$.`,
        r`Vậy $u_4 = -9$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát dưới đây, dãy số nào là dãy số giảm?`,
      options: [r`$u_n = 2n - 5$`, r`$u_n = \dfrac{(-1)^n}{n}$`, r`$u_n = \dfrac{n + 3}{n + 1}$`, r`$u_n = n^2 - 4n$`],
      answer: 2,
      steps: [
        r`$u_n = 2n - 5$: $u_{n+1} - u_n = 2 > 0$, dãy tăng.`,
        r`$u_n = \dfrac{(-1)^n}{n}$: $u_1 = -1$, $u_2 = \dfrac{1}{2}$, $u_3 = -\dfrac{1}{3}$. Dãy lên rồi xuống, không tăng, không giảm.`,
        r`$u_n = n^2 - 4n$: $u_1 = -3$, $u_2 = -4$, $u_3 = -3$. Dãy xuống rồi lên, không tăng, không giảm.`,
        r`$u_n = \dfrac{n + 3}{n + 1} = 1 + \dfrac{2}{n + 1}$. Khi $n$ tăng thì $\dfrac{2}{n + 1}$ giảm, nên $u_{n+1} < u_n$ với mọi $n$.`,
        r`Vậy dãy $u_n = \dfrac{n + 3}{n + 1}$ là dãy số giảm.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát dưới đây, dãy số nào bị chặn?`,
      options: [r`$u_n = n^2 + 1$`, r`$u_n = (-1)^n \cdot n$`, r`$u_n = 5 - 2n$`, r`$u_n = \dfrac{n}{n + 1}$`],
      answer: 3,
      explain: r`Với mọi $n \geq 1$ ta có $0 < \dfrac{n}{n + 1} < 1$ nên dãy này bị chặn. Dãy $n^2 + 1$ lớn tuỳ ý nên không bị chặn trên. Dãy $5 - 2n$ nhỏ tuỳ ý nên không bị chặn dưới. Dãy $(-1)^n \cdot n$ có $|u_n| = n$ lớn tuỳ ý nên không bị chặn.`,
    },
    {
      kind: "tf",
      q: r`Cho dãy số $(u_n)$ với $u_n = \dfrac{2n + 5}{n + 1}$.`,
      statements: [
        {
          text: r`$u_1 = \dfrac{7}{2}$.`,
          answer: true,
          explain: r`$u_1 = \dfrac{2 \cdot 1 + 5}{1 + 1} = \dfrac{7}{2}$.`,
        },
        {
          text: r`Số $\dfrac{11}{5}$ là số hạng thứ $15$ của dãy.`,
          answer: false,
          steps: [
            r`Giải $\dfrac{2n + 5}{n + 1} = \dfrac{11}{5}$.`,
            r`Nhân chéo: $5(2n + 5) = 11(n + 1) \Leftrightarrow 10n + 25 = 11n + 11$.`,
            r`Suy ra $n = 14$.`,
            r`Vậy $\dfrac{11}{5}$ là số hạng thứ $14$, không phải thứ $15$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$(u_n)$ là dãy số giảm.`,
          answer: true,
          steps: [
            r`Tách: $2n + 5 = 2(n + 1) + 3$ nên $u_n = 2 + \dfrac{3}{n + 1}$.`,
            r`$u_{n+1} - u_n = \dfrac{3}{n + 2} - \dfrac{3}{n + 1} = \dfrac{-3}{(n + 1)(n + 2)}$.`,
            r`Hiệu này âm với mọi $n \in \mathbb{N}^*$.`,
            r`Vậy $(u_n)$ là dãy số giảm. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Dãy số có đúng $5$ số hạng lớn hơn $2{,}5$.`,
          answer: false,
          steps: [
            r`$u_n > 2{,}5 \Leftrightarrow 2 + \dfrac{3}{n + 1} > 2{,}5 \Leftrightarrow \dfrac{3}{n + 1} > 0{,}5$.`,
            r`Vì $n + 1 > 0$ nên điều này tương đương $n + 1 < 6$, tức là $n < 5$.`,
            r`Các giá trị thoả mãn: $n \in \{1; 2; 3; 4\}$.`,
            r`Chỉ có $4$ số hạng lớn hơn $2{,}5$ (còn $u_5 = 2{,}5$). Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho dãy số $(u_n)$ với $u_n = 2n^2 - 19n + 3$. Số hạng nhỏ nhất của dãy số bằng bao nhiêu?`,
      answer: "-42",
      steps: [
        r`Xét hàm số $f(x) = 2x^2 - 19x + 3$. Đồ thị là parabol quay bề lõm lên, đỉnh tại $x = \dfrac{19}{4} = 4{,}75$.`,
        r`$n$ phải là số nguyên dương, nên số hạng nhỏ nhất ứng với $n = 4$ hoặc $n = 5$ (hai số nguyên gần $4{,}75$ nhất).`,
        r`$u_4 = 2 \cdot 16 - 19 \cdot 4 + 3 = -41$.`,
        r`$u_5 = 2 \cdot 25 - 19 \cdot 5 + 3 = -42$.`,
        r`Vậy số hạng nhỏ nhất là $u_5 = -42$.`,
      ],
    },
    {
      kind: "short",
      q: r`Mỗi sáng một bệnh nhân uống một liều $20$ mg thuốc. Sau mỗi ngày, cơ thể đào thải $40\%$ lượng thuốc đang có. Gọi $u_n$ (mg) là lượng thuốc trong cơ thể ngay sau khi uống liều thứ $n$. Tính $u_4$ (làm tròn kết quả đến hàng phần mười).`,
      answer: "43,5",
      steps: [
        r`Sau một ngày còn lại $60\%$ lượng thuốc, rồi thêm liều mới $20$ mg: $u_{n+1} = 0{,}6u_n + 20$, với $u_1 = 20$.`,
        r`$u_2 = 0{,}6 \cdot 20 + 20 = 32$.`,
        r`$u_3 = 0{,}6 \cdot 32 + 20 = 39{,}2$.`,
        r`$u_4 = 0{,}6 \cdot 39{,}2 + 20 = 43{,}52$.`,
        r`Làm tròn đến hàng phần mười: $u_4 \approx 43{,}5$ mg.`,
      ],
    },
  ],
};

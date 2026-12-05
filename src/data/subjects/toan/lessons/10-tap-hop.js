// Toán 10, chương 1: Tập hợp và các phép toán trên tập hợp.
const r = String.raw;

// Biểu đồ Ven cho ví dụ lớp 10A: 17 bạn chỉ thích bóng đá, 8 bạn thích cả hai, 10 bạn chỉ thích cầu lông, 5 bạn không thích môn nào.
const venn = `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="4" y="4" width="312" height="182" rx="6" stroke-width="1"/>
<circle cx="125" cy="100" r="68" fill="currentColor" fill-opacity="0.08"/>
<circle cx="200" cy="100" r="68" fill="currentColor" fill-opacity="0.08"/>
<g fill="currentColor" stroke="none" text-anchor="middle">
<text x="95" y="26">Bóng đá (25)</text>
<text x="235" y="26">Cầu lông (18)</text>
<text x="95" y="106" font-size="16">17</text>
<text x="162" y="106" font-size="16">8</text>
<text x="232" y="106" font-size="16">10</text>
<text x="290" y="176" font-size="16">5</text>
<text x="30" y="176">Lớp (40)</text>
</g>
</svg>`;

// Trục số: A = [−1; 4), B = (2; 6] và A ∩ B = (2; 4). Chấm đặc: lấy đầu mút; chấm rỗng: không lấy.
const X = (v) => 50 + (v + 2) * 30;
const row = (y, name, a, b, closedA, closedB) => {
  // An open end is an empty circle; the thick segment stops at its edge so the circle stays empty.
  const xa = X(a) + (closedA ? 0 : 4.5);
  const xb = X(b) - (closedB ? 0 : 4.5);
  return (
    `<path d="M40 ${y}L325 ${y}" stroke-width="1"/><path d="M${xa} ${y}L${xb} ${y}" stroke-width="4"/>` +
    `<circle cx="${X(a)}" cy="${y}" r="4.5" ${closedA ? `fill="currentColor"` : ""}/>` +
    `<circle cx="${X(b)}" cy="${y}" r="4.5" ${closedB ? `fill="currentColor"` : ""}/>` +
    `<text x="${name.length > 1 ? 2 : 10}" y="${y + 5}" fill="currentColor" stroke="none" font-style="italic">${name}</text>` +
    [a, b].map((v) => `<text x="${X(v)}" y="${y + 22}" fill="currentColor" stroke="none" text-anchor="middle">${String(v).replace("-", "−")}</text>`).join("")
  );
};
const intervals = `<svg viewBox="0 0 340 180" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">${row(30, "A", -1, 4, true, false)}${row(85, "B", 2, 6, false, true)}${row(140, "A∩B", 2, 4, false, false)}</svg>`;

export default {
  title: "Tập hợp và các phép toán trên tập hợp",
  goals: [
    r`Viết được một tập hợp bằng cách liệt kê phần tử hoặc chỉ ra tính chất đặc trưng; dùng đúng các kí hiệu $\in$, $\notin$, $\subset$, $\varnothing$.`,
    r`Tìm được giao, hợp, hiệu của hai tập hợp và phần bù của một tập con, kể cả với khoảng, đoạn, nửa khoảng.`,
    r`Dùng biểu đồ Ven để giải bài toán đếm trong thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Tập hợp và phần tử" },
    {
      type: "text",
      text: r`Tập hợp là một khái niệm cơ bản, không định nghĩa. Ta hiểu nó như một nhóm đối tượng xác định: các bạn trong lớp, các số tự nhiên nhỏ hơn $5$... Nếu $a$ thuộc tập $A$ ta viết $a \in A$, nếu không thì viết $a \notin A$. Tập không có phần tử nào là tập rỗng, kí hiệu $\varnothing$.`,
    },
    {
      type: "key",
      title: "Hai cách cho một tập hợp",
      text: r`Liệt kê các phần tử: $A = \{0; 1; 2; 3\}$. Chỉ ra tính chất đặc trưng: $A = \{x \in \mathbb{N} \mid x < 4\}$. Mỗi phần tử chỉ viết một lần, thứ tự không quan trọng. Các tập số quen thuộc: $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$.`,
    },
    {
      type: "key",
      title: "Tập con và hai tập bằng nhau",
      text: r`$A \subset B$ (A là tập con của B) nếu mọi phần tử của $A$ đều thuộc $B$. Mọi tập đều có hai tập con là $\varnothing$ và chính nó. $A = B$ khi $A \subset B$ và $B \subset A$. Một tập có $n$ phần tử thì có $2^n$ tập con.`,
    },
    { type: "heading", text: "Giao, hợp, hiệu, phần bù" },
    {
      type: "key",
      title: "Các phép toán",
      text: r`Giao $A \cap B$ gồm các phần tử thuộc cả $A$ và $B$. Hợp $A \cup B$ gồm các phần tử thuộc ít nhất một trong hai tập. Hiệu $A \setminus B$ gồm các phần tử thuộc $A$ nhưng không thuộc $B$. Nếu $A \subset E$ thì phần bù của $A$ trong $E$ là $C_E A = E \setminus A$.`,
    },
    {
      type: "example",
      q: r`Cho $A = \{x \in \mathbb{Z} \mid -2 \le x < 3\}$ và $B = \{x \in \mathbb{R} \mid x^2 - 3x + 2 = 0\}$. Liệt kê các phần tử của $A$, $B$ rồi tìm $A \cap B$, $A \cup B$, $A \setminus B$.`,
      steps: [
        r`$A$ gồm các số nguyên từ $-2$ đến $2$ (không lấy $3$): $A = \{-2; -1; 0; 1; 2\}$.`,
        r`$x^2 - 3x + 2 = 0 \Leftrightarrow (x - 1)(x - 2) = 0 \Leftrightarrow x = 1$ hoặc $x = 2$. Vậy $B = \{1; 2\}$.`,
        r`Mọi phần tử của $B$ đều thuộc $A$, nên $B \subset A$. Do đó $A \cap B = B = \{1; 2\}$ và $A \cup B = A$.`,
        r`$A \setminus B$: bỏ khỏi $A$ các phần tử thuộc $B$, được $A \setminus B = \{-2; -1; 0\}$.`,
      ],
    },
    { type: "heading", text: "Khoảng, đoạn, nửa khoảng" },
    {
      type: "table",
      table: {
        head: ["Tên gọi", "Kí hiệu", "Tập hợp"],
        rows: [
          ["Khoảng", r`$(a; b)$`, r`$\{x \in \mathbb{R} \mid a < x < b\}$`],
          ["Đoạn", r`$[a; b]$`, r`$\{x \in \mathbb{R} \mid a \le x \le b\}$`],
          ["Nửa khoảng", r`$[a; b)$`, r`$\{x \in \mathbb{R} \mid a \le x < b\}$`],
          ["Nửa khoảng", r`$(a; b]$`, r`$\{x \in \mathbb{R} \mid a < x \le b\}$`],
          ["Khoảng", r`$(a; +\infty)$`, r`$\{x \in \mathbb{R} \mid x > a\}$`],
          ["Nửa khoảng", r`$(-\infty; b]$`, r`$\{x \in \mathbb{R} \mid x \le b\}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Để tìm giao, hợp, hiệu của các khoảng, hãy vẽ chúng lên trục số. Ngoặc vuông nghĩa là lấy đầu mút, ngoặc tròn là không lấy. Đầu mút $\pm\infty$ luôn dùng ngoặc tròn.`,
    },
    {
      type: "example",
      q: r`Cho $A = [-1; 4)$ và $B = (2; 6]$. Tìm $A \cap B$, $A \cup B$, $A \setminus B$ và $C_{\mathbb{R}} A$.`,
      figure: intervals,
      steps: [
        r`Vẽ $A$ và $B$ trên trục số. Phần chung nằm giữa $2$ và $4$; số $2$ không thuộc $B$, số $4$ không thuộc $A$. Vậy $A \cap B = (2; 4)$.`,
        r`Gộp lại được từ $-1$ (thuộc $A$) đến $6$ (thuộc $B$): $A \cup B = [-1; 6]$.`,
        r`$A \setminus B$: lấy phần của $A$ không nằm trong $B$, tức là từ $-1$ đến $2$. Số $2$ không thuộc $B$ nên được giữ lại: $A \setminus B = [-1; 2]$.`,
        r`$C_{\mathbb{R}} A = \mathbb{R} \setminus A = (-\infty; -1) \cup [4; +\infty)$.`,
      ],
    },
    { type: "heading", text: "Ứng dụng: bài toán đếm" },
    {
      type: "key",
      title: "Số phần tử của tập hợp",
      text: r`Gọi $n(A)$ là số phần tử của tập hữu hạn $A$. Khi đếm hợp của hai tập, phần chung bị đếm hai lần nên phải trừ đi một lần: $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.`,
    },
    {
      type: "example",
      q: r`Lớp 10A có $40$ học sinh. Có $25$ bạn thích bóng đá, $18$ bạn thích cầu lông, trong đó $8$ bạn thích cả hai môn. Hỏi có bao nhiêu bạn không thích môn nào trong hai môn này?`,
      figure: venn,
      steps: [
        r`Gọi $A$ là tập các bạn thích bóng đá, $B$ là tập các bạn thích cầu lông. $n(A) = 25$, $n(B) = 18$, $n(A \cap B) = 8$.`,
        r`Số bạn thích ít nhất một môn: $n(A \cup B) = 25 + 18 - 8 = 35$.`,
        r`Số bạn không thích môn nào: $40 - 35 = 5$.`,
        r`Biểu đồ Ven cho thấy rõ: $17$ bạn chỉ thích bóng đá, $8$ bạn thích cả hai, $10$ bạn chỉ thích cầu lông và $5$ bạn còn lại.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Khi tính $A \setminus B$ với các khoảng, nhiều bạn chép nhầm ngoặc ở chỗ cắt: đầu mút nào không thuộc $B$ thì phải được giữ lại trong $A \setminus B$ (dùng ngoặc vuông nếu nó thuộc $A$). Một lỗi khác là cộng thẳng $n(A) + n(B)$ mà quên trừ phần chung.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tập hợp $\{a; b; c; d\}$ có bao nhiêu tập con?`,
      options: [r`$8$`, r`$16$`, r`$15$`, r`$4$`],
      answer: 1,
      steps: [
        r`Một tập có $n$ phần tử thì có $2^n$ tập con.`,
        r`Tập đã cho có $n = 4$ phần tử.`,
        r`Số tập con là $2^4 = 16$ (kể cả $\varnothing$ và chính nó).`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho $A = (-3; 5]$ và $B = [1; 7)$. Tập hợp $A \setminus B$ là`,
      options: [r`$(-3; 1]$`, r`$[5; 7)$`, r`$(-3; 7)$`, r`$(-3; 1)$`],
      answer: 3,
      steps: [
        r`$A \setminus B$ gồm các số thuộc $A$ mà không thuộc $B$.`,
        r`Các số của $A$ từ $1$ trở lên (đến $5$) đều thuộc $B$, nên bị bỏ.`,
        r`Số $1$ thuộc $B$ (ngoặc vuông) nên cũng bị bỏ: dùng ngoặc tròn ở $1$.`,
        r`Vậy $A \setminus B = (-3; 1)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho $A = \{x \in \mathbb{N} \mid x < 6\}$ và $B = \{x \in \mathbb{Z} \mid x^2 \le 4\}$.`,
      statements: [
        {
          text: r`$A \cup B$ có $9$ phần tử.`,
          answer: false,
          steps: [
            r`$A = \{0; 1; 2; 3; 4; 5\}$ và $B = \{-2; -1; 0; 1; 2\}$.`,
            r`$A \cup B = \{-2; -1; 0; 1; 2; 3; 4; 5\}$.`,
            r`$A \cup B$ có $8$ phần tử, không phải $9$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Tập $A$ có $6$ phần tử.`,
          answer: true,
          explain: r`$\mathbb{N}$ chứa số $0$, nên $A = \{0; 1; 2; 3; 4; 5\}$ có $6$ phần tử.`,
        },
        {
          text: r`$B \setminus A = \{-2; -1; 0\}$.`,
          answer: false,
          explain: r`$0 \in A$ nên $0$ không thuộc $B \setminus A$. Đúng ra $B \setminus A = \{-2; -1\}$.`,
        },
        {
          text: r`$A \cap B = \{0; 1; 2\}$.`,
          answer: true,
          explain: r`Các số vừa thuộc $A = \{0; 1; 2; 3; 4; 5\}$ vừa thuộc $B = \{-2; -1; 0; 1; 2\}$ là $0$, $1$, $2$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một lớp có $45$ học sinh. Trong đợt thi chọn đội tuyển, có $28$ bạn thi Toán, $20$ bạn thi Tin học và $6$ bạn không thi môn nào. Có bao nhiêu bạn thi cả hai môn?`,
      answer: "9",
      steps: [
        r`Gọi $T$ là tập các bạn thi Toán, $I$ là tập các bạn thi Tin học.`,
        r`Số bạn thi ít nhất một môn: $n(T \cup I) = 45 - 6 = 39$.`,
        r`Từ $n(T \cup I) = n(T) + n(I) - n(T \cap I)$ suy ra $n(T \cap I) = 28 + 20 - 39$.`,
        r`$n(T \cap I) = 9$. Có $9$ bạn thi cả hai môn.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho $A = [m - 1; m + 2]$ và $B = (-2; 6)$. Có bao nhiêu số nguyên $m$ để $A \subset B$?`,
      answer: "4",
      steps: [
        r`$A \subset B$ khi cả hai đầu mút của $A$ nằm trong khoảng $(-2; 6)$.`,
        r`Đầu trái: $m - 1 > -2 \Leftrightarrow m > -1$ (không lấy dấu bằng vì $-2 \notin B$).`,
        r`Đầu phải: $m + 2 < 6 \Leftrightarrow m < 4$.`,
        r`Vậy $-1 < m < 4$. Các số nguyên là $0$, $1$, $2$, $3$.`,
        r`Có $4$ số nguyên $m$.`,
      ],
    },
  ],
};

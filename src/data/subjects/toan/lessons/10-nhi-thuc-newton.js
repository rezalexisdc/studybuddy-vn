// Toán 10, chương 8: Nhị thức Newton với số mũ 4 và 5 (theo Chương trình GDPT 2018).
const r = String.raw;

// Tam giác Pascal, hàng 0 đến hàng 5: mỗi số bằng tổng hai số ngay trên nó.
const C = (n, k) => {
  let v = 1;
  for (let i = 1; i <= k; i += 1) v = (v * (n - i + 1)) / i;
  return v;
};
const rows = [0, 1, 2, 3, 4, 5]
  .map((n) =>
    Array.from({ length: n + 1 }, (_, k) => `<text x="${185 + (k - n / 2) * 40}" y="${26 + n * 30}" text-anchor="middle" fill="currentColor" stroke="none"${n >= 4 ? ` font-weight="bold"` : ""}>${C(n, k)}</text>`).join(""),
  )
  .join("");
const labels = [0, 1, 2, 3, 4, 5].map((n) => `<text x="6" y="${26 + n * 30}" fill="currentColor" stroke="none" font-size="12">n = ${n}</text>`).join("");
// Hai mũi tên nhỏ chỉ 4 + 6 = 10 ở hàng 4 sang hàng 5.
const figPascal = `<svg viewBox="0 0 330 200" xmlns="http://www.w3.org/2000/svg" font-size="15" fill="none" stroke="currentColor" stroke-width="1">${labels}${rows}<path d="M150 151L159 161M180 151L171 161" stroke-width="1.2"/></svg>`;

export default {
  title: "Nhị thức Newton",
  goals: [
    r`Khai triển được $(a + b)^n$ với $n = 4$ và $n = 5$ bằng tổ hợp hoặc tam giác Pascal.`,
    r`Tìm được hệ số của một số hạng trong khai triển, tổng các hệ số.`,
    r`Dùng khai triển để tính gần đúng (ví dụ tiền lãi sau vài năm).`,
  ],
  blocks: [
    { type: "heading", text: "Công thức khai triển" },
    {
      type: "text",
      text: r`Ta đã biết $(a + b)^2 = a^2 + 2ab + b^2$ và $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. Khi nhân $(a + b)^4 = (a + b)(a + b)(a + b)(a + b)$, mỗi số hạng có được bằng cách chọn $a$ hoặc $b$ từ mỗi ngoặc. Số cách chọn đúng $k$ lần $b$ (từ $4$ ngoặc) là $C_4^k$, nên hệ số của $a^{4-k}b^k$ là $C_4^k$.`,
    },
    {
      type: "key",
      title: "Nhị thức Newton với n = 4",
      text: r`$(a + b)^4 = C_4^0 a^4 + C_4^1 a^3b + C_4^2 a^2b^2 + C_4^3 ab^3 + C_4^4 b^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$.`,
    },
    {
      type: "key",
      title: "Nhị thức Newton với n = 5",
      text: r`$(a + b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5$. Các hệ số là $C_5^0, C_5^1, \ldots, C_5^5$.`,
    },
    {
      type: "list",
      items: [
        r`Khai triển $(a + b)^n$ có $n + 1$ số hạng.`,
        r`Số mũ của $a$ giảm dần từ $n$ về $0$, số mũ của $b$ tăng dần từ $0$ lên $n$; tổng hai số mũ luôn bằng $n$.`,
        r`Các hệ số đối xứng: $C_n^k = C_n^{n-k}$.`,
        r`Với $(a - b)^n$, thay $b$ bằng $-b$: các dấu xen kẽ $+, -, +, -, \ldots$`,
      ],
    },
    { type: "figure", svg: figPascal, caption: r`Tam giác Pascal: mỗi số bằng tổng hai số ngay phía trên (ví dụ $4 + 6 = 10$). Hàng $n$ cho các hệ số của $(a + b)^n$.` },
    {
      type: "example",
      q: r`Khai triển $(2x - 1)^4$.`,
      steps: [
        r`Dùng $(a + b)^4$ với $a = 2x$, $b = -1$: hệ số $1, 4, 6, 4, 1$.`,
        r`$(2x - 1)^4 = (2x)^4 + 4(2x)^3(-1) + 6(2x)^2(-1)^2 + 4(2x)(-1)^3 + (-1)^4$.`,
        r`Tính từng số hạng: $16x^4$; $4 \cdot 8x^3 \cdot (-1) = -32x^3$; $6 \cdot 4x^2 = 24x^2$; $4 \cdot 2x \cdot (-1) = -8x$; $1$.`,
        r`Vậy $(2x - 1)^4 = 16x^4 - 32x^3 + 24x^2 - 8x + 1$.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm hệ số của $x^3$ trong khai triển $(x + 2)^5$.`,
      steps: [
        r`Số hạng tổng quát: $C_5^k x^{5-k} 2^k$.`,
        r`Số mũ của $x$ bằng $3$ khi $5 - k = 3$, tức $k = 2$.`,
        r`Hệ số: $C_5^2 \cdot 2^2 = 10 \cdot 4 = 40$.`,
      ],
    },
    { type: "heading", text: "Ứng dụng: tính gần đúng" },
    {
      type: "example",
      q: r`Bác Tư gửi $100$ triệu đồng vào ngân hàng, lãi suất $2\%$ mỗi năm, lãi năm trước được cộng vào vốn năm sau. Sau $5$ năm bác có $100 \cdot 1{,}02^5$ triệu đồng. Dùng ba số hạng đầu của khai triển $(1 + 0{,}02)^5$ để tính gần đúng số tiền này.`,
      steps: [
        r`$(1 + 0{,}02)^5 = 1 + 5 \cdot 0{,}02 + 10 \cdot 0{,}02^2 + 10 \cdot 0{,}02^3 + 5 \cdot 0{,}02^4 + 0{,}02^5$.`,
        r`Ba số hạng đầu: $1 + 0{,}1 + 10 \cdot 0{,}0004 = 1 + 0{,}1 + 0{,}004 = 1{,}104$.`,
        r`Các số hạng sau rất nhỏ ($10 \cdot 0{,}02^3 = 0{,}00008$), có thể bỏ qua.`,
        r`Số tiền sau $5$ năm khoảng $100 \cdot 1{,}104 = 110{,}4$ triệu đồng.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên luỹ thừa hệ số đi kèm: $(2x)^3 = 8x^3$, không phải $2x^3$. Quên dấu khi $b$ âm: $(-1)^3 = -1$. Nhầm "hệ số của $x^3$" với "số hạng chứa $x^3$": hệ số là $40$, số hạng là $40x^3$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hệ số của $x^2$ trong khai triển $(1 + 3x)^4$ là`,
      options: [r`$18$`, r`$54$`, r`$6$`, r`$36$`],
      answer: 1,
      steps: [r`Số hạng tổng quát: $C_4^k (3x)^k = C_4^k 3^k x^k$.`, r`Số mũ của $x$ bằng $2$ khi $k = 2$.`, r`Hệ số: $C_4^2 \cdot 3^2 = 6 \cdot 9 = 54$.`],
    },
    {
      kind: "choice",
      q: r`Trong khai triển $(x - 2)^5$, số hạng chứa $x^2$ là`,
      options: [r`$80x^2$`, r`$40x^2$`, r`$-40x^2$`, r`$-80x^2$`],
      answer: 3,
      steps: [
        r`Số hạng tổng quát: $C_5^k x^{5-k}(-2)^k$.`,
        r`Số mũ của $x$ bằng $2$ khi $k = 3$.`,
        r`Số hạng: $C_5^3 x^2 (-2)^3 = 10 \cdot (-8) x^2 = -80x^2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét khai triển của $\left(x + \dfrac{1}{x}\right)^4$ (với $x \ne 0$).`,
      statements: [
        { text: r`Khai triển có $5$ số hạng.`, answer: true, explain: r`Khai triển $(a + b)^4$ có $4 + 1 = 5$ số hạng.` },
        {
          text: r`Số hạng không chứa $x$ bằng $6$.`,
          answer: true,
          steps: [r`Số hạng tổng quát: $C_4^k x^{4-k} \left(\dfrac{1}{x}\right)^k = C_4^k x^{4-2k}$.`, r`Không chứa $x$ khi $4 - 2k = 0$, tức $k = 2$: số hạng là $C_4^2 = 6$. Mệnh đề đúng.`],
        },
        {
          text: r`Hệ số của $x^2$ bằng $6$.`,
          answer: false,
          steps: [r`$x^{4-2k} = x^2$ khi $k = 1$.`, r`Hệ số là $C_4^1 = 4$, không phải $6$. Mệnh đề sai.`],
        },
        {
          text: r`Tổng các hệ số trong khai triển bằng $8$.`,
          answer: false,
          explain: r`Khai triển là $x^4 + 4x^2 + 6 + \dfrac{4}{x^2} + \dfrac{1}{x^4}$, tổng các hệ số là $1 + 4 + 6 + 4 + 1 = 16$ (bằng giá trị khi $x = 1$: $2^4 = 16$), không phải $8$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính tổng các hệ số trong khai triển của $(3x - 1)^5$.`,
      answer: "32",
      steps: [
        r`Khai triển có dạng $a_5x^5 + a_4x^4 + \ldots + a_1x + a_0$.`,
        r`Thay $x = 1$: tổng các hệ số $a_5 + a_4 + \ldots + a_0 = (3 \cdot 1 - 1)^5$.`,
        r`$(3 - 1)^5 = 2^5 = 32$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tìm hệ số của $x^3$ trong khai triển $(2x - 3)^4$.`,
      answer: "-96",
      steps: [
        r`Số hạng tổng quát: $C_4^k (2x)^{4-k} (-3)^k$.`,
        r`Số mũ của $x$ bằng $3$ khi $4 - k = 3$, tức $k = 1$.`,
        r`Hệ số: $C_4^1 \cdot 2^3 \cdot (-3) = 4 \cdot 8 \cdot (-3) = -96$.`,
      ],
    },
  ],
};

// Toán 10, chương 6: Phương trình quy về phương trình bậc hai (dạng √f = √g và √f = g).
const r = String.raw;

// Hải đăng A cách bờ 3 km; H là chân đường vuông góc; B trên bờ, HB = 9 km; M trên đoạn HB, HM = x.
const figLighthouse = `<svg viewBox="0 0 330 150" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 112L320 112" stroke-width="1"/><path d="M14 120L24 112M40 120L50 112M66 120L76 112M92 120L102 112M118 120L128 112M144 120L154 112M170 120L180 112M196 120L206 112M222 120L232 112M248 120L258 112M274 120L284 112M300 120L310 112" stroke-width="0.8"/><path d="M40 22L40 112" stroke-dasharray="4 4" stroke-width="1"/><path d="M40 102L50 102L50 112" stroke-width="1"/><path d="M40 22L160 112" stroke-width="2"/><path d="M160 112L300 112" stroke-width="2.6"/><g fill="currentColor"><circle cx="40" cy="22" r="3.5"/><circle cx="40" cy="112" r="3"/><circle cx="160" cy="112" r="3"/><circle cx="300" cy="112" r="3"/></g><g fill="currentColor" stroke="none"><text x="32" y="20" text-anchor="end" font-style="italic">A</text><text x="40" y="134" text-anchor="middle" font-style="italic">H</text><text x="160" y="134" text-anchor="middle" font-style="italic">M</text><text x="300" y="134" text-anchor="middle" font-style="italic">B</text><text x="30" y="72" text-anchor="end">3</text><text x="100" y="104" text-anchor="middle" font-style="italic">x</text><text x="230" y="104" text-anchor="middle">đi bộ</text><text x="110" y="56">chèo thuyền</text><text x="170" y="148" text-anchor="middle" font-size="12">HB = 9 (km)</text></g></svg>`;

export default {
  title: "Phương trình quy về phương trình bậc hai",
  goals: [
    r`Giải được phương trình dạng $\sqrt{ax^2 + bx + c} = \sqrt{dx^2 + ex + f}$.`,
    r`Giải được phương trình dạng $\sqrt{ax^2 + bx + c} = dx + e$.`,
    r`Biết thử lại để loại nghiệm ngoại lai; giải được bài toán thực tế về quãng đường.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải thử lại?" },
    {
      type: "text",
      text: r`Để bỏ dấu căn, ta bình phương hai vế. Nhưng bình phương có thể sinh thêm nghiệm sai. Ví dụ: $x = 2$ có đúng một nghiệm, nhưng $x^2 = 4$ có hai nghiệm $2$ và $-2$. Nghiệm sinh thêm như vậy gọi là nghiệm ngoại lai. Vì thế sau khi bình phương, ta phải đặt điều kiện hoặc thử lại.`,
    },
    { type: "heading", text: "Dạng căn bằng căn" },
    {
      type: "key",
      title: "Phương trình √f(x) = √g(x)",
      text: r`Bình phương hai vế: $f(x) = g(x)$. Giải phương trình này (thường là bậc hai). Thử lại từng nghiệm: giữ nghiệm làm $f(x) \ge 0$ (khi đó $g(x) = f(x) \ge 0$), loại nghiệm làm $f(x) < 0$.`,
    },
    {
      type: "example",
      q: r`Giải phương trình $\sqrt{2x^2 - 3x - 1} = \sqrt{x^2 + x - 4}$.`,
      steps: [
        r`Bình phương hai vế: $2x^2 - 3x - 1 = x^2 + x - 4$.`,
        r`Rút gọn: $x^2 - 4x + 3 = 0 \Leftrightarrow x = 1$ hoặc $x = 3$.`,
        r`Thử $x = 1$: $2 - 3 - 1 = -2 < 0$, căn không có nghĩa. Loại.`,
        r`Thử $x = 3$: $18 - 9 - 1 = 8 \ge 0$ (và $9 + 3 - 4 = 8$). Nhận.`,
        r`Vậy phương trình có nghiệm duy nhất $x = 3$.`,
      ],
    },
    { type: "heading", text: "Dạng căn bằng biểu thức bậc nhất" },
    {
      type: "key",
      title: "Phương trình √f(x) = g(x)",
      text: r`Vế trái là căn nên luôn $\ge 0$, do đó cần $g(x) \ge 0$. Ta có $\sqrt{f(x)} = g(x) \Leftrightarrow g(x) \ge 0$ và $f(x) = [g(x)]^2$. Giải phương trình $f(x) = [g(x)]^2$, rồi chỉ giữ các nghiệm thoả $g(x) \ge 0$.`,
    },
    {
      type: "example",
      q: r`Giải phương trình $\sqrt{2x^2 - 4x - 2} = x - 1$.`,
      steps: [
        r`Điều kiện: $x - 1 \ge 0$, tức $x \ge 1$.`,
        r`Bình phương hai vế: $2x^2 - 4x - 2 = x^2 - 2x + 1$.`,
        r`Rút gọn: $x^2 - 2x - 3 = 0 \Leftrightarrow x = -1$ hoặc $x = 3$.`,
        r`$x = -1$ không thoả $x \ge 1$, loại. $x = 3$ thoả.`,
        r`Thử lại: $\sqrt{18 - 12 - 2} = \sqrt{4} = 2 = 3 - 1$. Vậy nghiệm là $x = 3$.`,
      ],
    },
    {
      type: "text",
      text: r`Ở dạng này, ta không cần xét riêng $f(x) \ge 0$: khi $f(x) = [g(x)]^2$ thì $f(x)$ tự động không âm.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Bình phương xong là kết luận ngay, không thử lại hay không đặt điều kiện. Ví dụ ở trên, $x = -1$ là nghiệm của phương trình sau khi bình phương, nhưng vế phải $x - 1 = -2 < 0$ trong khi vế trái $\sqrt{4} = 2$. Một lỗi nữa: bình phương vế phải $x - 1$ thành $x^2 - 1$ (đúng là $x^2 - 2x + 1$).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Số nghiệm của phương trình $\sqrt{x^2 - 5x + 4} = \sqrt{x - 1}$ là`,
      options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`],
      answer: 2,
      steps: [
        r`Bình phương: $x^2 - 5x + 4 = x - 1 \Leftrightarrow x^2 - 6x + 5 = 0$.`,
        r`Nghiệm: $x = 1$ hoặc $x = 5$.`,
        r`Thử $x = 1$: $x - 1 = 0 \ge 0$, nhận. Thử $x = 5$: $x - 1 = 4 \ge 0$, nhận.`,
        r`Phương trình có $2$ nghiệm.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nghiệm của phương trình $\sqrt{x + 7} = x + 1$ là`,
      options: [r`$x = -3$`, r`$x = 2$ và $x = -3$`, r`Vô nghiệm`, r`$x = 2$`],
      answer: 3,
      steps: [
        r`Điều kiện: $x + 1 \ge 0$, tức $x \ge -1$.`,
        r`Bình phương: $x + 7 = x^2 + 2x + 1 \Leftrightarrow x^2 + x - 6 = 0$, nên $x = 2$ hoặc $x = -3$.`,
        r`$x = -3 < -1$, loại. Nghiệm duy nhất là $x = 2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét phương trình $\sqrt{2x^2 + 4x - 7} = x + 1$.`,
      statements: [
        { text: r`Nghiệm của phương trình phải thoả $x \ge -1$.`, answer: true, explain: r`Vế trái là căn bậc hai nên không âm. Do đó vế phải $x + 1 \ge 0$, tức $x \ge -1$.` },
        {
          text: r`Bình phương hai vế và rút gọn ta được $x^2 + 2x - 8 = 0$.`,
          answer: true,
          steps: [r`$2x^2 + 4x - 7 = (x + 1)^2 = x^2 + 2x + 1$.`, r`Chuyển vế: $x^2 + 2x - 8 = 0$. Mệnh đề đúng.`],
        },
        {
          text: r`$x = -4$ là một nghiệm của phương trình.`,
          answer: false,
          explain: r`$x = -4$ là nghiệm của $x^2 + 2x - 8 = 0$, nhưng $x + 1 = -3 < 0$ nên không thoả điều kiện. Đây là nghiệm ngoại lai.`,
        },
        {
          text: r`Tổng các nghiệm của phương trình bằng $-2$.`,
          answer: false,
          steps: [
            r`$x^2 + 2x - 8 = 0 \Leftrightarrow x = 2$ hoặc $x = -4$.`,
            r`Chỉ $x = 2$ thoả $x \ge -1$. Thử lại: $\sqrt{8 + 8 - 7} = 3 = 2 + 1$.`,
            r`Phương trình chỉ có một nghiệm $x = 2$, tổng các nghiệm là $2$, không phải $-2$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ngọn hải đăng $A$ cách bờ biển (coi là đường thẳng) $3$ km; $H$ là điểm trên bờ gần $A$ nhất. Làng $B$ nằm trên bờ, cách $H$ là $9$ km. Một người chèo thuyền từ $A$ đến điểm $M$ trên đoạn $HB$, rồi đi bộ từ $M$ đến $B$. Biết quãng đường chèo thuyền dài hơn quãng đường đi bộ $1$ km. Tính $HM$ (km, làm tròn đến hàng phần trăm).`,
      figure: figLighthouse,
      answer: "4,55",
      steps: [
        r`Đặt $HM = x$ ($0 \le x \le 9$). Tam giác $AHM$ vuông tại $H$: $AM = \sqrt{x^2 + 9}$. Quãng đường đi bộ $MB = 9 - x$.`,
        r`Theo đề: $\sqrt{x^2 + 9} = (9 - x) + 1 = 10 - x$.`,
        r`Với $0 \le x \le 9$ thì $10 - x > 0$. Bình phương: $x^2 + 9 = 100 - 20x + x^2$.`,
        r`$20x = 91$, nên $x = 4{,}55$ (thoả $0 \le x \le 9$).`,
        r`Thử lại: $AM = \sqrt{4{,}55^2 + 9} = 5{,}45$ và $MB = 4{,}45$, hơn kém nhau đúng $1$ km. Vậy $HM = 4{,}55$ km.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính tổng các nghiệm của phương trình $\sqrt{3x^2 - 5x - 1} = \sqrt{x^2 - 2x + 1}$.`,
      answer: "1,5",
      steps: [
        r`Bình phương: $3x^2 - 5x - 1 = x^2 - 2x + 1 \Leftrightarrow 2x^2 - 3x - 2 = 0$.`,
        r`Nghiệm: $x = 2$ hoặc $x = -\dfrac{1}{2}$.`,
        r`Thử $x = 2$: $x^2 - 2x + 1 = 1 \ge 0$, nhận. Thử $x = -\dfrac{1}{2}$: $x^2 - 2x + 1 = \dfrac{9}{4} \ge 0$, nhận.`,
        r`Tổng các nghiệm: $2 + \left(-\dfrac{1}{2}\right) = 1{,}5$.`,
      ],
    },
  ],
};

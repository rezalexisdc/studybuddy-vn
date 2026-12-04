// Toán 11, chương 6: Phương trình, bất phương trình mũ và lôgarit.
const r = String.raw;

export default {
  title: "Phương trình, bất phương trình mũ và lôgarit",
  goals: [
    r`Giải được phương trình mũ, phương trình lôgarit cơ bản và dạng đưa về cùng cơ số, có đặt điều kiện xác định.`,
    r`Giải được bất phương trình mũ, lôgarit và biết khi nào phải đổi chiều.`,
    r`Giải được bài toán thực tế: thời gian gửi tiết kiệm, chu kì bán rã, độ pH, mức cường độ âm.`,
  ],
  blocks: [
    { type: "heading", text: "Phương trình mũ" },
    {
      type: "text",
      text: r`Gửi tiền lãi kép thì bao lâu số tiền tăng gấp đôi? Câu hỏi này dẫn đến phương trình có ẩn nằm trên số mũ. Công cụ để "kéo" ẩn xuống là lôgarit.`,
    },
    {
      type: "key",
      title: "Phương trình mũ cơ bản",
      text: r`Xét $a^x = b$ với $a > 0$, $a \ne 1$. Nếu $b > 0$ thì phương trình có đúng một nghiệm $x = \log_a b$. Nếu $b \le 0$ thì phương trình vô nghiệm, vì $a^x > 0$ với mọi $x$. Khi hai vế cùng cơ số: $a^{u(x)} = a^{v(x)} \Leftrightarrow u(x) = v(x)$.`,
    },
    {
      type: "example",
      q: r`Giải các phương trình: a) $5^{x - 1} = 7$; b) $3^{x^2 - 4x} = \dfrac{1}{27}$.`,
      steps: [
        r`a) Vì $7 > 0$ nên $x - 1 = \log_5 7$.`,
        r`Vậy $x = 1 + \log_5 7$ (khoảng $2{,}21$).`,
        r`b) Đưa về cùng cơ số $3$: $\dfrac{1}{27} = 3^{-3}$, phương trình thành $3^{x^2 - 4x} = 3^{-3}$.`,
        r`Cho hai số mũ bằng nhau: $x^2 - 4x = -3 \Leftrightarrow x^2 - 4x + 3 = 0$.`,
        r`Vậy $x = 1$ hoặc $x = 3$.`,
      ],
    },
    { type: "heading", text: "Phương trình lôgarit" },
    {
      type: "key",
      title: "Phương trình lôgarit cơ bản",
      text: r`Với $a > 0$, $a \ne 1$: $\log_a x = b \Leftrightarrow x = a^b$ (luôn có đúng một nghiệm, với mọi $b$). Khi hai vế cùng cơ số: $\log_a u(x) = \log_a v(x) \Leftrightarrow u(x) = v(x)$ và $u(x) > 0$ (hoặc $v(x) > 0$).`,
    },
    {
      type: "list",
      items: [
        r`Đặt điều kiện: mọi biểu thức nằm trong lôgarit phải dương.`,
        r`Đưa hai vế về cùng cơ số, gộp các lôgarit bằng quy tắc tích, thương.`,
        r`Bỏ lôgarit, giải phương trình còn lại.`,
        r`Đối chiếu điều kiện, loại nghiệm không thoả mãn rồi kết luận.`,
      ],
    },
    {
      type: "example",
      q: r`Giải phương trình $\log_2 (x - 1) + \log_2 (x + 1) = 3$.`,
      steps: [
        r`Điều kiện: $x - 1 > 0$ và $x + 1 > 0$, tức $x > 1$.`,
        r`Gộp vế trái: $\log_2 \left[(x - 1)(x + 1)\right] = 3$.`,
        r`Bỏ lôgarit: $(x - 1)(x + 1) = 2^3 \Leftrightarrow x^2 - 1 = 8 \Leftrightarrow x^2 = 9$.`,
        r`Suy ra $x = 3$ hoặc $x = -3$.`,
        r`Đối chiếu điều kiện $x > 1$: loại $x = -3$. Phương trình có nghiệm $x = 3$.`,
      ],
    },
    { type: "heading", text: "Bất phương trình mũ và lôgarit" },
    {
      type: "key",
      title: "Cơ số quyết định chiều của bất phương trình",
      text: r`Nếu $a > 1$ (giữ chiều): $a^{u} > a^{v} \Leftrightarrow u > v$ và $\log_a u > \log_a v \Leftrightarrow u > v > 0$. Nếu $0 < a < 1$ (đổi chiều): $a^{u} > a^{v} \Leftrightarrow u < v$ và $\log_a u > \log_a v \Leftrightarrow 0 < u < v$. Với dấu $\ge$, $<$, $\le$ làm tương tự.`,
    },
    {
      type: "example",
      q: r`Giải bất phương trình $\left(\dfrac{1}{2}\right)^{x^2 - 3x} \ge 4$.`,
      steps: [
        r`Đưa về cơ số $\dfrac{1}{2}$: $4 = \left(\dfrac{1}{2}\right)^{-2}$.`,
        r`Bất phương trình thành $\left(\dfrac{1}{2}\right)^{x^2 - 3x} \ge \left(\dfrac{1}{2}\right)^{-2}$.`,
        r`Cơ số $\dfrac{1}{2} < 1$ nên đổi chiều: $x^2 - 3x \le -2 \Leftrightarrow x^2 - 3x + 2 \le 0$.`,
        r`Tam thức $x^2 - 3x + 2$ có nghiệm $1$ và $2$, nên nó không dương khi $1 \le x \le 2$.`,
        r`Tập nghiệm: $S = [1; 2]$.`,
      ],
    },
    {
      type: "example",
      q: r`Giải bất phương trình $\log_{0{,}5} (2x - 1) > -3$.`,
      steps: [
        r`Điều kiện: $2x - 1 > 0 \Leftrightarrow x > \dfrac{1}{2}$.`,
        r`Viết vế phải thành lôgarit cơ số $0{,}5$: $-3 = \log_{0{,}5} (0{,}5)^{-3} = \log_{0{,}5} 8$.`,
        r`Cơ số $0{,}5 < 1$ nên đổi chiều: $2x - 1 < 8 \Leftrightarrow x < \dfrac{9}{2}$.`,
        r`Kết hợp với điều kiện: $\dfrac{1}{2} < x < \dfrac{9}{2}$.`,
        r`Tập nghiệm: $S = \left(\dfrac{1}{2}; \dfrac{9}{2}\right)$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: quên đổi chiều khi cơ số nhỏ hơn $1$; quên điều kiện của lôgarit (ở bất phương trình trên, nếu bỏ điều kiện sẽ ra $x < \dfrac{9}{2}$, thừa rất nhiều giá trị); và giữ lại nghiệm làm biểu thức trong lôgarit âm.`,
    },
    { type: "heading", text: "Bài toán thực tế" },
    {
      type: "example",
      q: r`Chị Mai gửi $100$ triệu đồng với lãi suất $6{,}8\%$ một năm theo hình thức lãi kép. Sau ít nhất bao nhiêu năm (số nguyên) thì chị có hơn $160$ triệu đồng?`,
      steps: [
        r`Sau $n$ năm chị có $100 \cdot 1{,}068^n$ triệu đồng.`,
        r`Cần $100 \cdot 1{,}068^n > 160 \Leftrightarrow 1{,}068^n > 1{,}6$.`,
        r`Cơ số $1{,}068 > 1$ nên $n > \log_{1{,}068} 1{,}6 = \dfrac{\ln 1{,}6}{\ln 1{,}068}$.`,
        r`Bấm máy: $\dfrac{\ln 1{,}6}{\ln 1{,}068} \approx 7{,}14$.`,
        r`$n$ là số nguyên nên $n \ge 8$. Sau ít nhất $8$ năm chị Mai có hơn $160$ triệu đồng.`,
      ],
    },
    {
      type: "example",
      q: r`Độ pH của dung dịch tính theo công thức $\mathrm{pH} = -\log [\mathrm{H^+}]$, với $[\mathrm{H^+}]$ là nồng độ ion hiđrô (mol/L). Nước chanh có độ pH bằng $2{,}4$, cà phê đen có độ pH bằng $5$. Nồng độ ion hiđrô trong nước chanh gấp khoảng bao nhiêu lần trong cà phê đen (làm tròn đến hàng đơn vị)?`,
      steps: [
        r`Giải phương trình lôgarit: $-\log [\mathrm{H^+}] = \mathrm{pH} \Leftrightarrow [\mathrm{H^+}] = 10^{-\mathrm{pH}}$.`,
        r`Nước chanh: $[\mathrm{H^+}] = 10^{-2{,}4}$. Cà phê đen: $[\mathrm{H^+}] = 10^{-5}$.`,
        r`Tỉ số: $\dfrac{10^{-2{,}4}}{10^{-5}} = 10^{-2{,}4 + 5} = 10^{2{,}6}$.`,
        r`Bấm máy: $10^{2{,}6} \approx 398{,}1$.`,
        r`Nồng độ ion hiđrô trong nước chanh gấp khoảng $398$ lần trong cà phê đen.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nghiệm của phương trình $2^{2x - 1} = 32$ là`,
      options: [r`$x = 2$`, r`$x = \dfrac{5}{2}$`, r`$x = \dfrac{33}{2}$`, r`$x = 3$`],
      answer: 3,
      steps: [
        r`Đưa về cùng cơ số: $32 = 2^5$.`,
        r`$2^{2x - 1} = 2^5 \Leftrightarrow 2x - 1 = 5$.`,
        r`Vậy $x = 3$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tập nghiệm của bất phương trình $\log_{\frac{1}{3}} (x - 2) \ge -2$ là`,
      options: [r`$[11; +\infty)$`, r`$(2; 11]$`, r`$(-\infty; 11]$`, r`$(2; 11)$`],
      answer: 1,
      steps: [
        r`Điều kiện: $x - 2 > 0 \Leftrightarrow x > 2$.`,
        r`$-2 = \log_{\frac{1}{3}} \left(\dfrac{1}{3}\right)^{-2} = \log_{\frac{1}{3}} 9$.`,
        r`Cơ số $\dfrac{1}{3} < 1$ nên đổi chiều: $x - 2 \le 9 \Leftrightarrow x \le 11$.`,
        r`Kết hợp điều kiện: $2 < x \le 11$. Tập nghiệm là $(2; 11]$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho phương trình $\log_3 \left(x^2 - 8\right) = \log_3 (2x)$.`,
      statements: [
        {
          text: r`$x = -2$ là một nghiệm của phương trình.`,
          answer: false,
          explain: r`Với $x = -2$ thì $2x = -4 < 0$ và $x^2 - 8 = -4 < 0$: cả hai lôgarit đều không xác định.`,
        },
        {
          text: r`Điều kiện xác định của phương trình là $x > 2\sqrt{2}$.`,
          answer: true,
          steps: [
            r`Cần $2x > 0 \Leftrightarrow x > 0$.`,
            r`Cần $x^2 - 8 > 0 \Leftrightarrow x < -2\sqrt{2}$ hoặc $x > 2\sqrt{2}$.`,
            r`Kết hợp hai điều kiện: $x > 2\sqrt{2}$. Khẳng định đúng.`,
          ],
        },
        {
          text: r`Phương trình có đúng một nghiệm.`,
          answer: true,
          steps: [
            r`Bỏ lôgarit: $x^2 - 8 = 2x \Leftrightarrow x^2 - 2x - 8 = 0$.`,
            r`Suy ra $x = 4$ hoặc $x = -2$.`,
            r`Điều kiện $x > 2\sqrt{2} \approx 2{,}83$: nhận $x = 4$, loại $x = -2$.`,
            r`Phương trình có đúng một nghiệm $x = 4$: khẳng định đúng.`,
          ],
        },
        {
          text: r`Mọi nghiệm của phương trình đã cho đều là nghiệm của bất phương trình $2^{x - 1} > 10$.`,
          answer: false,
          steps: [
            r`Phương trình chỉ có nghiệm $x = 4$.`,
            r`Thay vào: $2^{4 - 1} = 2^3 = 8$.`,
            r`$8 > 10$ là sai, nên $x = 4$ không là nghiệm của bất phương trình: khẳng định sai.`,
          ],
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một chất phóng xạ có chu kì bán rã $12$ năm. Ban đầu có $80$ g chất này, sau $t$ năm khối lượng còn lại là $m(t) = 80 \cdot \left(\dfrac{1}{2}\right)^{\frac{t}{12}}$ (g).`,
      statements: [
        { text: r`Sau $12$ năm, khối lượng còn lại là $40$ g.`, answer: true, explain: r`$m(12) = 80 \cdot \left(\dfrac{1}{2}\right)^1 = 40$ (g): sau một chu kì bán rã còn một nửa.` },
        {
          text: r`Sau $36$ năm, khối lượng còn lại là $20$ g.`,
          answer: false,
          steps: [
            r`$36$ năm là $\dfrac{36}{12} = 3$ chu kì bán rã.`,
            r`$m(36) = 80 \cdot \left(\dfrac{1}{2}\right)^3 = 80 \cdot \dfrac{1}{8} = 10$.`,
            r`Còn lại $10$ g, không phải $20$ g: khẳng định sai.`,
          ],
        },
        {
          text: r`Sau $6$ năm, khối lượng còn lại nhiều hơn $56$ g.`,
          answer: true,
          steps: [
            r`$m(6) = 80 \cdot \left(\dfrac{1}{2}\right)^{\frac{1}{2}} = \dfrac{80}{\sqrt{2}}$.`,
            r`$\dfrac{80}{\sqrt{2}} = 40\sqrt{2} \approx 56{,}57$.`,
            r`$56{,}57 > 56$ nên khẳng định đúng.`,
          ],
        },
        {
          text: r`Khối lượng còn lại đúng bằng $8$ g sau khoảng $39{,}9$ năm (làm tròn đến hàng phần mười).`,
          answer: true,
          steps: [
            r`Giải $80 \cdot \left(\dfrac{1}{2}\right)^{\frac{t}{12}} = 8 \Leftrightarrow \left(\dfrac{1}{2}\right)^{\frac{t}{12}} = \dfrac{1}{10}$.`,
            r`Tương đương $2^{\frac{t}{12}} = 10 \Leftrightarrow \dfrac{t}{12} = \log_2 10$.`,
            r`$t = 12\log_2 10 = 12 \cdot \dfrac{\log 10}{\log 2} \approx 12 \cdot 3{,}3219 \approx 39{,}86$.`,
            r`Làm tròn đến hàng phần mười: $t \approx 39{,}9$ năm. Khẳng định đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Mức cường độ âm $L$ (đơn vị dB) của một âm có cường độ $I$ được tính theo công thức $L = 10\log \dfrac{I}{I_0}$, với $I_0$ là cường độ âm chuẩn. Tại chỗ người thợ đứng, tiếng máy khoan có mức cường độ âm $96$ dB. Để mức cường độ âm tại đó không vượt quá $85$ dB, cường độ âm $I$ phải giảm đi ít nhất bao nhiêu lần? Làm tròn kết quả đến hàng phần mười.`,
      answer: "12,6",
      steps: [
        r`Gọi $I_1$ là cường độ âm lúc đầu, $I_2$ là cường độ âm sau khi giảm. Ta có $10\log \dfrac{I_1}{I_0} = 96$ và cần $10\log \dfrac{I_2}{I_0} \le 85$.`,
        r`Trừ hai vế: $10\log \dfrac{I_1}{I_0} - 10\log \dfrac{I_2}{I_0} \ge 96 - 85$, tức $10\log \dfrac{I_1}{I_2} \ge 11$.`,
        r`$\log \dfrac{I_1}{I_2} \ge 1{,}1$. Cơ số $10 > 1$ nên $\dfrac{I_1}{I_2} \ge 10^{1{,}1}$.`,
        r`Bấm máy: $10^{1{,}1} \approx 12{,}59$.`,
        r`Cường độ âm phải giảm ít nhất khoảng $12{,}6$ lần.`,
      ],
    },
    {
      kind: "short",
      q: r`Anh Tuấn gửi $80$ triệu đồng vào ngân hàng với lãi suất $0{,}5\%$ một tháng theo hình thức lãi kép và không rút tiền. Sau ít nhất bao nhiêu tháng thì anh có nhiều hơn $100$ triệu đồng?`,
      answer: "45",
      steps: [
        r`Sau $n$ tháng anh Tuấn có $80 \cdot 1{,}005^n$ triệu đồng.`,
        r`Cần $80 \cdot 1{,}005^n > 100 \Leftrightarrow 1{,}005^n > 1{,}25$.`,
        r`Cơ số $1{,}005 > 1$ nên $n > \log_{1{,}005} 1{,}25 = \dfrac{\ln 1{,}25}{\ln 1{,}005}$.`,
        r`Bấm máy: $\dfrac{\ln 1{,}25}{\ln 1{,}005} \approx 44{,}74$.`,
        r`$n$ là số nguyên nên $n \ge 45$. Sau ít nhất $45$ tháng.`,
      ],
    },
  ],
};

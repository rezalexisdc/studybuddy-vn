// Toán 11, chương 6: Luỹ thừa với số mũ thực.
const r = String.raw;

export default {
  title: "Luỹ thừa với số mũ thực",
  goals: [
    r`Tính được luỹ thừa với số mũ nguyên, số mũ hữu tỉ và căn bậc $n$.`,
    r`Dùng các tính chất của luỹ thừa để rút gọn biểu thức.`,
    r`So sánh được hai luỹ thừa cùng cơ số hoặc cùng số mũ.`,
  ],
  blocks: [
    { type: "heading", text: "Số mũ nguyên" },
    {
      type: "text",
      text: r`Em đã biết $a^n$ là tích của $n$ thừa số $a$ khi $n$ là số nguyên dương. Bài này mở rộng số mũ: từ số nguyên âm, đến phân số, rồi đến mọi số thực như $\sqrt{2}$ hay $\pi$. Các quy tắc tính vẫn giữ nguyên.`,
    },
    {
      type: "key",
      title: "Số mũ 0 và số mũ nguyên âm",
      text: r`Với $a \ne 0$ và $n$ nguyên dương: $a^0 = 1$ và $a^{-n} = \dfrac{1}{a^n}$. Ví dụ $2^{-3} = \dfrac{1}{8}$, $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{3}{2}$. Chú ý: $0^0$ và $0^{-n}$ không có nghĩa.`,
    },
    { type: "heading", text: "Căn bậc n" },
    {
      type: "key",
      title: "Căn bậc n của một số",
      text: r`Cho số nguyên $n \ge 2$. Số $b$ là căn bậc $n$ của $a$ nếu $b^n = a$. Khi $n$ lẻ: mỗi số thực $a$ có đúng một căn bậc $n$, kí hiệu $\sqrt[n]{a}$. Khi $n$ chẵn: số âm không có căn bậc $n$; số $0$ có một căn là $0$; số $a > 0$ có hai căn đối nhau là $\sqrt[n]{a}$ (dương) và $-\sqrt[n]{a}$.`,
    },
    {
      type: "text",
      text: r`Ví dụ $\sqrt[3]{-8} = -2$ vì $(-2)^3 = -8$; $\sqrt[4]{81} = 3$ vì $3^4 = 81$ và $3 > 0$. Lỗi hay gặp: với $n$ chẵn, $\sqrt[n]{a^n} = |a|$ chứ không phải $a$. Chẳng hạn $\sqrt[4]{(-3)^4} = 3$.`,
    },
    { type: "heading", text: "Số mũ hữu tỉ và số mũ thực" },
    {
      type: "key",
      title: "Luỹ thừa với số mũ hữu tỉ",
      text: r`Cho $a > 0$, $m$ là số nguyên và $n$ là số nguyên, $n \ge 2$. Ta có $a^{\frac{m}{n}} = \sqrt[n]{a^m}$. Đặc biệt $a^{\frac{1}{n}} = \sqrt[n]{a}$, ví dụ $a^{\frac{1}{2}} = \sqrt{a}$.`,
    },
    {
      type: "text",
      text: r`Với số mũ vô tỉ như $\sqrt{2}$, ta lấy các số hữu tỉ ngày càng gần $\sqrt{2}$: $1{,}4;\ 1{,}41;\ 1{,}414;\ \ldots$ Khi đó $3^{1{,}4};\ 3^{1{,}41};\ 3^{1{,}414};\ \ldots$ tiến dần đến một số, số đó là $3^{\sqrt{2}}$. Máy tính cho $3^{\sqrt{2}} \approx 4{,}73$. Nhớ điều kiện: khi số mũ không nguyên thì cơ số phải dương. Vì thế $(-8)^{\frac{1}{3}}$ không có nghĩa, dù $\sqrt[3]{-8} = -2$.`,
    },
    {
      type: "key",
      title: "Tính chất của luỹ thừa",
      text: r`Với $a > 0$, $b > 0$ và $\alpha$, $\beta$ là số thực: $a^{\alpha} \cdot a^{\beta} = a^{\alpha + \beta}$; $\dfrac{a^{\alpha}}{a^{\beta}} = a^{\alpha - \beta}$; $\left(a^{\alpha}\right)^{\beta} = a^{\alpha\beta}$; $(ab)^{\alpha} = a^{\alpha} b^{\alpha}$; $\left(\dfrac{a}{b}\right)^{\alpha} = \dfrac{a^{\alpha}}{b^{\alpha}}$.`,
    },
    {
      type: "example",
      q: r`Tính $A = 27^{\frac{2}{3}} + \left(\dfrac{1}{4}\right)^{-1{,}5} - 32^{0{,}4}$.`,
      steps: [
        r`Viết mỗi cơ số thành luỹ thừa: $27 = 3^3$, $\dfrac{1}{4} = 2^{-2}$, $32 = 2^5$.`,
        r`$27^{\frac{2}{3}} = \left(3^3\right)^{\frac{2}{3}} = 3^2 = 9$.`,
        r`$\left(\dfrac{1}{4}\right)^{-1{,}5} = \left(2^{-2}\right)^{-1{,}5} = 2^3 = 8$.`,
        r`$32^{0{,}4} = \left(2^5\right)^{0{,}4} = 2^2 = 4$.`,
        r`Vậy $A = 9 + 8 - 4 = 13$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho $a > 0$. Rút gọn $P = \dfrac{a^{\sqrt{5} + 2} \cdot a^{1 - \sqrt{5}}}{\left(a^{\sqrt{3} - 1}\right)^{\sqrt{3} + 1}}$ và $Q = \sqrt{a\sqrt[3]{a}}$.`,
      steps: [
        r`Tử số của $P$: cộng số mũ, $(\sqrt{5} + 2) + (1 - \sqrt{5}) = 3$, nên tử số bằng $a^3$.`,
        r`Mẫu số của $P$: nhân số mũ, $(\sqrt{3} - 1)(\sqrt{3} + 1) = 3 - 1 = 2$, nên mẫu số bằng $a^2$.`,
        r`Vậy $P = \dfrac{a^3}{a^2} = a$.`,
        r`Với $Q$: đổi căn thành số mũ, $a\sqrt[3]{a} = a^1 \cdot a^{\frac{1}{3}} = a^{\frac{4}{3}}$.`,
        r`Vậy $Q = \left(a^{\frac{4}{3}}\right)^{\frac{1}{2}} = a^{\frac{2}{3}}$.`,
      ],
    },
    { type: "heading", text: "So sánh hai luỹ thừa" },
    {
      type: "key",
      title: "Cùng cơ số thì nhìn vào số mũ",
      text: r`Nếu $a > 1$ thì $a^{\alpha} > a^{\beta} \Leftrightarrow \alpha > \beta$ (số mũ lớn hơn cho luỹ thừa lớn hơn). Nếu $0 < a < 1$ thì $a^{\alpha} > a^{\beta} \Leftrightarrow \alpha < \beta$ (đổi chiều). Khi cùng số mũ, với $0 < a < b$: $a^{\alpha} < b^{\alpha}$ nếu $\alpha > 0$, và $a^{\alpha} > b^{\alpha}$ nếu $\alpha < 0$.`,
    },
    {
      type: "list",
      items: [
        r`Đưa hai số về cùng cơ số (hoặc cùng số mũ).`,
        r`So sánh hai số mũ.`,
        r`Xem cơ số lớn hơn $1$ hay nhỏ hơn $1$ rồi kết luận. Cơ số nhỏ hơn $1$ thì đổi chiều.`,
      ],
    },
    {
      type: "example",
      q: r`So sánh: a) $(0{,}6)^{\sqrt{5}}$ và $(0{,}6)^{2{,}2}$; b) $\sqrt[3]{4}$ và $\sqrt[4]{8}$.`,
      steps: [
        r`a) So sánh số mũ: $2{,}2^2 = 4{,}84 < 5$ nên $\sqrt{5} > 2{,}2$.`,
        r`Cơ số $0{,}6 < 1$ nên đổi chiều: $(0{,}6)^{\sqrt{5}} < (0{,}6)^{2{,}2}$.`,
        r`b) Đưa về cơ số $2$: $\sqrt[3]{4} = 2^{\frac{2}{3}}$ và $\sqrt[4]{8} = 2^{\frac{3}{4}}$.`,
        r`So sánh số mũ: $\dfrac{2}{3} = \dfrac{8}{12} < \dfrac{9}{12} = \dfrac{3}{4}$.`,
        r`Cơ số $2 > 1$ nên giữ chiều: $\sqrt[3]{4} < \sqrt[4]{8}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Giá trị của $\left(\dfrac{1}{27}\right)^{-\frac{2}{3}}$ bằng`,
      options: [r`$9$`, r`$\dfrac{1}{9}$`, r`$-9$`, r`$18$`],
      answer: 0,
      steps: [
        r`$\dfrac{1}{27} = 3^{-3}$.`,
        r`$\left(3^{-3}\right)^{-\frac{2}{3}} = 3^{(-3) \cdot \left(-\frac{2}{3}\right)} = 3^2$.`,
        r`Vậy giá trị cần tìm là $9$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Với $a > 0$, biểu thức $\sqrt[3]{a^2\sqrt{a}}$ bằng`,
      options: [r`$a^{\frac{5}{3}}$`, r`$a^{\frac{7}{6}}$`, r`$a^{\frac{5}{6}}$`, r`$a^{\frac{1}{3}}$`],
      answer: 2,
      steps: [
        r`$\sqrt{a} = a^{\frac{1}{2}}$ nên $a^2\sqrt{a} = a^{2 + \frac{1}{2}} = a^{\frac{5}{2}}$.`,
        r`Căn bậc ba là luỹ thừa $\dfrac{1}{3}$: $\left(a^{\frac{5}{2}}\right)^{\frac{1}{3}} = a^{\frac{5}{2} \cdot \frac{1}{3}}$.`,
        r`Vậy biểu thức bằng $a^{\frac{5}{6}}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét tính đúng sai của các khẳng định sau.`,
      statements: [
        { text: r`$5^{-2} = \dfrac{1}{25}$.`, answer: true, explain: r`$5^{-2} = \dfrac{1}{5^2} = \dfrac{1}{25}$.` },
        { text: r`$\sqrt[4]{(-3)^4} = -3$.`, answer: false, explain: r`$(-3)^4 = 81$ và $\sqrt[4]{81} = 3$. Căn bậc chẵn không âm: $\sqrt[4]{a^4} = |a|$.` },
        {
          text: r`$\left(\dfrac{2}{3}\right)^{\sqrt{2}} > \left(\dfrac{2}{3}\right)^{1{,}4}$.`,
          answer: false,
          steps: [
            r`So sánh số mũ: $1{,}4^2 = 1{,}96 < 2$ nên $\sqrt{2} > 1{,}4$.`,
            r`Cơ số $\dfrac{2}{3} < 1$ nên số mũ lớn hơn cho luỹ thừa nhỏ hơn.`,
            r`Vậy $\left(\dfrac{2}{3}\right)^{\sqrt{2}} < \left(\dfrac{2}{3}\right)^{1{,}4}$: khẳng định sai.`,
          ],
        },
        {
          text: r`$\sqrt[3]{9} > \sqrt[5]{27}$.`,
          answer: true,
          steps: [
            r`Đưa về cơ số $3$: $\sqrt[3]{9} = 3^{\frac{2}{3}}$ và $\sqrt[5]{27} = 3^{\frac{3}{5}}$.`,
            r`So sánh số mũ: $\dfrac{2}{3} = \dfrac{10}{15} > \dfrac{9}{15} = \dfrac{3}{5}$.`,
            r`Cơ số $3 > 1$ nên $3^{\frac{2}{3}} > 3^{\frac{3}{5}}$: khẳng định đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính $A = 16^{0{,}75} + \left(\dfrac{1}{8}\right)^{-\frac{4}{3}} - 25^{1{,}5}$.`,
      answer: "-101",
      steps: [
        r`$16^{0{,}75} = \left(2^4\right)^{\frac{3}{4}} = 2^3 = 8$.`,
        r`$\left(\dfrac{1}{8}\right)^{-\frac{4}{3}} = \left(2^{-3}\right)^{-\frac{4}{3}} = 2^4 = 16$.`,
        r`$25^{1{,}5} = \left(5^2\right)^{\frac{3}{2}} = 5^3 = 125$.`,
        r`Vậy $A = 8 + 16 - 125 = -101$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho số thực $x$ thoả mãn $4^x + 4^{-x} = 14$. Tính $2^x + 2^{-x}$.`,
      answer: "4",
      steps: [
        r`Đặt $t = 2^x + 2^{-x}$, ta có $t > 0$.`,
        r`Bình phương: $t^2 = \left(2^x\right)^2 + 2 \cdot 2^x \cdot 2^{-x} + \left(2^{-x}\right)^2 = 4^x + 2 + 4^{-x}$.`,
        r`Thay $4^x + 4^{-x} = 14$: $t^2 = 16$.`,
        r`Vì $t > 0$ nên $t = 4$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một mẻ nuôi cấy, số vi khuẩn sau $t$ giờ là $N(t) = 500 \cdot 2^{\frac{t}{3}}$ (con). Sau $7{,}5$ giờ, mẻ nuôi cấy có khoảng bao nhiêu con vi khuẩn? Làm tròn kết quả đến hàng chục.`,
      answer: "2830",
      steps: [
        r`Thay $t = 7{,}5$: số mũ là $\dfrac{7{,}5}{3} = 2{,}5$.`,
        r`$2^{2{,}5} = 2^2 \cdot 2^{0{,}5} = 4\sqrt{2} \approx 5{,}6569$.`,
        r`$N(7{,}5) = 500 \cdot 4\sqrt{2} = 2000\sqrt{2} \approx 2828{,}4$.`,
        r`Làm tròn đến hàng chục: khoảng $2830$ con.`,
      ],
    },
  ],
};

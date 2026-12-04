// Toán 12, chương 5: Phương trình mặt phẳng.
const r = String.raw;

const figDoanChan = `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5" font-size="13">
<line x1="150" y1="150" x2="60" y2="222"/><polyline points="70,208 60,222 76,218"/>
<line x1="150" y1="150" x2="296" y2="150"/><polyline points="286,145 296,150 286,155"/>
<line x1="150" y1="150" x2="150" y2="18"/><polyline points="145,28 150,18 155,28"/>
<polygon points="90,198 250,150 150,50" stroke-width="2" fill="currentColor" fill-opacity="0.08"/>
<circle cx="90" cy="198" r="3" fill="currentColor"/><circle cx="250" cy="150" r="3" fill="currentColor"/><circle cx="150" cy="50" r="3" fill="currentColor"/>
<g fill="currentColor" stroke="none">
<text x="136" y="146">O</text><text x="46" y="234">x</text><text x="300" y="154">y</text><text x="156" y="22">z</text>
<text x="20" y="194">A(a; 0; 0)</text><text x="226" y="172">B(0; b; 0)</text><text x="160" y="50">C(0; 0; c)</text>
</g></svg>`;

export default {
  title: "Phương trình mặt phẳng",
  goals: [
    r`Tìm được vectơ pháp tuyến và viết được phương trình tổng quát của mặt phẳng (qua một điểm, qua ba điểm, theo đoạn chắn).`,
    r`Nhận biết được hai mặt phẳng song song, vuông góc.`,
    r`Tính được khoảng cách từ một điểm đến một mặt phẳng.`,
  ],
  blocks: [
    { type: "heading", text: "Vectơ pháp tuyến" },
    {
      type: "text",
      text: r`Một mặt bàn phẳng có thể nghiêng theo nhiều kiểu. Muốn biết nó nghiêng thế nào, ta chỉ cần biết hướng của một chiếc đinh đóng vuông góc với mặt bàn. Trong không gian $Oxyz$, "chiếc đinh" đó là vectơ pháp tuyến.`,
    },
    {
      type: "key",
      title: "Vectơ pháp tuyến",
      text: r`Vectơ $\vec{n} \ne \vec{0}$ có giá vuông góc với mặt phẳng $(P)$ gọi là một vectơ pháp tuyến của $(P)$. Nếu $\vec{n}$ là vectơ pháp tuyến thì $k\vec{n}$ (với $k \ne 0$) cũng là vectơ pháp tuyến của $(P)$.`,
    },
    {
      type: "key",
      title: "Cặp vectơ chỉ phương",
      text: r`Hai vectơ $\vec{a}$, $\vec{b}$ không cùng phương, có giá song song hoặc nằm trong $(P)$, gọi là một cặp vectơ chỉ phương của $(P)$. Khi đó tích có hướng $\vec{n} = [\vec{a}, \vec{b}]$ là một vectơ pháp tuyến của $(P)$.`,
    },
    { type: "heading", text: "Phương trình tổng quát" },
    {
      type: "key",
      title: "Phương trình tổng quát của mặt phẳng",
      text: r`Mặt phẳng đi qua điểm $M_0(x_0; y_0; z_0)$ và có vectơ pháp tuyến $\vec{n} = (A; B; C)$ có phương trình $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$. Khai triển ra, ta được dạng tổng quát $Ax + By + Cz + D = 0$ ($A$, $B$, $C$ không đồng thời bằng $0$). Ngược lại, mặt phẳng $Ax + By + Cz + D = 0$ có một vectơ pháp tuyến là $\vec{n} = (A; B; C)$.`,
    },
    {
      type: "example",
      q: r`Viết phương trình mặt phẳng $(P)$ đi qua $M(1; -2; 3)$ và có vectơ pháp tuyến $\vec{n} = (2; 1; -1)$.`,
      steps: [
        r`Dùng công thức: $2(x - 1) + 1(y + 2) - 1(z - 3) = 0$.`,
        r`Khai triển: $2x - 2 + y + 2 - z + 3 = 0$.`,
        r`Rút gọn: $2x + y - z + 3 = 0$.`,
        r`Thử lại với $M$: $2 \cdot 1 + (-2) - 3 + 3 = 0$. Đúng. Vậy $(P)$: $2x + y - z + 3 = 0$.`,
      ],
    },
    { type: "heading", text: "Mặt phẳng đi qua ba điểm" },
    {
      type: "list",
      items: [
        r`Tính hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{AC}$. Đây là một cặp vectơ chỉ phương của mặt phẳng $(ABC)$.`,
        r`Tính $\vec{n} = [\overrightarrow{AB}, \overrightarrow{AC}]$. Đây là một vectơ pháp tuyến.`,
        r`Viết phương trình mặt phẳng đi qua $A$ với vectơ pháp tuyến $\vec{n}$.`,
        r`Thử lại bằng cách thay toạ độ $B$ và $C$ vào phương trình.`,
      ],
    },
    {
      type: "example",
      q: r`Viết phương trình mặt phẳng đi qua ba điểm $A(1; 0; 2)$, $B(2; 1; 0)$, $C(0; 3; 1)$.`,
      steps: [
        r`$\overrightarrow{AB} = (1; 1; -2)$ và $\overrightarrow{AC} = (-1; 3; -1)$.`,
        r`Tích có hướng: $[\overrightarrow{AB}, \overrightarrow{AC}] = \big(1 \cdot (-1) - (-2) \cdot 3;\ (-2) \cdot (-1) - 1 \cdot (-1);\ 1 \cdot 3 - 1 \cdot (-1)\big) = (5; 3; 4)$.`,
        r`Mặt phẳng qua $A(1; 0; 2)$, vectơ pháp tuyến $\vec{n} = (5; 3; 4)$: $5(x - 1) + 3(y - 0) + 4(z - 2) = 0$.`,
        r`Rút gọn: $5x + 3y + 4z - 13 = 0$.`,
        r`Thử lại: với $B$: $10 + 3 + 0 - 13 = 0$; với $C$: $0 + 9 + 4 - 13 = 0$. Vậy $(ABC)$: $5x + 3y + 4z - 13 = 0$.`,
      ],
    },
    {
      type: "key",
      title: "Phương trình đoạn chắn",
      text: r`Mặt phẳng cắt ba trục $Ox$, $Oy$, $Oz$ lần lượt tại $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ với $abc \ne 0$ có phương trình $\dfrac{x}{a} + \dfrac{y}{b} + \dfrac{z}{c} = 1$.`,
    },
    { type: "figure", svg: figDoanChan, caption: r`Mặt phẳng $(ABC)$ chắn ba trục toạ độ tại $A$, $B$, $C$.` },
    { type: "heading", text: "Hai mặt phẳng song song, vuông góc" },
    {
      type: "key",
      title: "Điều kiện song song, vuông góc",
      text: r`Cho $(P)$: $A_1x + B_1y + C_1z + D_1 = 0$ có $\vec{n}_1 = (A_1; B_1; C_1)$ và $(Q)$: $A_2x + B_2y + C_2z + D_2 = 0$ có $\vec{n}_2 = (A_2; B_2; C_2)$. Hai mặt phẳng vuông góc khi $\vec{n}_1 \cdot \vec{n}_2 = 0$, tức là $A_1A_2 + B_1B_2 + C_1C_2 = 0$. Hai mặt phẳng song song khi $\vec{n}_1 = k\vec{n}_2$ và $D_1 \ne kD_2$. Nếu $\vec{n}_1 = k\vec{n}_2$ và $D_1 = kD_2$ thì hai mặt phẳng trùng nhau.`,
    },
    {
      type: "text",
      text: r`Hệ quả hay dùng: mọi mặt phẳng song song với $(Q)$: $Ax + By + Cz + D = 0$ đều có dạng $Ax + By + Cz + D' = 0$ với $D' \ne D$.`,
    },
    { type: "heading", text: "Khoảng cách từ một điểm đến một mặt phẳng" },
    {
      type: "key",
      title: "Công thức khoảng cách",
      text: r`Khoảng cách từ điểm $M(x_0; y_0; z_0)$ đến mặt phẳng $(P)$: $Ax + By + Cz + D = 0$ là $d(M, (P)) = \dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}$.`,
    },
    {
      type: "example",
      q: r`Tính khoảng cách từ điểm $M(1; 2; -1)$ đến mặt phẳng $(P)$: $2x - 2y + z + 9 = 0$.`,
      steps: [
        r`Tử số: $|2 \cdot 1 - 2 \cdot 2 + (-1) + 9| = |6| = 6$.`,
        r`Mẫu số: $\sqrt{2^2 + (-2)^2 + 1^2} = \sqrt{9} = 3$.`,
        r`Vậy $d(M, (P)) = \dfrac{6}{3} = 2$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: quên dấu giá trị tuyệt đối ở tử số; chưa chuyển phương trình về dạng có vế phải bằng $0$ trước khi đọc $D$; thấy hai vectơ pháp tuyến cùng phương là kết luận ngay "song song" mà không kiểm tra hai mặt phẳng có trùng nhau không. Muốn tính khoảng cách giữa hai mặt phẳng song song, hãy lấy một điểm trên mặt phẳng này rồi tính khoảng cách đến mặt phẳng kia.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vectơ nào dưới đây là một vectơ pháp tuyến của mặt phẳng $(P)$: $3x - y + 2z - 5 = 0$?`,
      options: [r`$\vec{n}_1 = (3; -1; -5)$`, r`$\vec{n}_2 = (3; 1; 2)$`, r`$\vec{n}_3 = (-6; 2; -4)$`, r`$\vec{n}_4 = (-1; 2; -5)$`],
      answer: 2,
      explain: r`$(P)$ có vectơ pháp tuyến $\vec{n} = (3; -1; 2)$. Ta có $(-6; 2; -4) = -2\vec{n}$ nên cũng là vectơ pháp tuyến. Ba vectơ còn lại không cùng phương với $\vec{n}$.`,
    },
    {
      kind: "choice",
      q: r`Mặt phẳng đi qua $M(2; -1; 1)$ và song song với mặt phẳng $(Q)$: $x + 2y - 3z + 4 = 0$ có phương trình là`,
      options: [r`$x + 2y - 3z + 3 = 0$`, r`$x + 2y - 3z - 3 = 0$`, r`$2x - y + z + 3 = 0$`, r`$x + 2y - 3z + 4 = 0$`],
      answer: 0,
      steps: [
        r`Mặt phẳng song song với $(Q)$ có dạng $x + 2y - 3z + D = 0$ với $D \ne 4$.`,
        r`Thay $M(2; -1; 1)$: $2 + 2 \cdot (-1) - 3 \cdot 1 + D = 0 \Leftrightarrow -3 + D = 0$.`,
        r`Suy ra $D = 3$ (khác $4$). Phương trình cần tìm: $x + 2y - 3z + 3 = 0$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong không gian $Oxyz$, cho ba điểm $A(2; 0; 0)$, $B(0; 3; 0)$, $C(0; 0; 6)$.`,
      statements: [
        {
          text: r`Mặt phẳng $(ABC)$ có phương trình $\dfrac{x}{2} + \dfrac{y}{3} + \dfrac{z}{6} = 1$.`,
          answer: true,
          explain: r`Đây là phương trình đoạn chắn với $a = 2$, $b = 3$, $c = 6$.`,
        },
        {
          text: r`$\vec{n} = (2; 3; 6)$ là một vectơ pháp tuyến của $(ABC)$.`,
          answer: false,
          steps: [
            r`Nhân hai vế của $\dfrac{x}{2} + \dfrac{y}{3} + \dfrac{z}{6} = 1$ với $6$: $3x + 2y + z - 6 = 0$.`,
            r`Vậy $(ABC)$ có vectơ pháp tuyến $(3; 2; 1)$.`,
            r`$(2; 3; 6)$ không cùng phương với $(3; 2; 1)$ vì $\dfrac{2}{3} \ne \dfrac{3}{2}$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$(ABC)$ vuông góc với mặt phẳng $(Q)$: $x - 2y + z + 1 = 0$.`,
          answer: true,
          steps: [
            r`$(ABC)$: $3x + 2y + z - 6 = 0$ có $\vec{n}_1 = (3; 2; 1)$; $(Q)$ có $\vec{n}_2 = (1; -2; 1)$.`,
            r`$\vec{n}_1 \cdot \vec{n}_2 = 3 \cdot 1 + 2 \cdot (-2) + 1 \cdot 1 = 0$.`,
            r`Tích vô hướng bằng $0$ nên hai mặt phẳng vuông góc. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Khoảng cách từ gốc toạ độ $O$ đến $(ABC)$ bằng $\dfrac{6}{7}$.`,
          answer: false,
          steps: [
            r`$(ABC)$: $3x + 2y + z - 6 = 0$.`,
            r`$d(O, (ABC)) = \dfrac{|3 \cdot 0 + 2 \cdot 0 + 0 - 6|}{\sqrt{3^2 + 2^2 + 1^2}} = \dfrac{6}{\sqrt{14}}$.`,
            r`$\dfrac{6}{\sqrt{14}} = \dfrac{3\sqrt{14}}{7} \approx 1{,}6$, khác $\dfrac{6}{7}$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính khoảng cách giữa hai mặt phẳng song song $(P)$: $2x - y + 2z - 3 = 0$ và $(Q)$: $2x - y + 2z + 9 = 0$.`,
      answer: "4",
      steps: [
        r`Lấy một điểm thuộc $(P)$: cho $x = 0$, $z = 0$ thì $-y - 3 = 0$, được $M(0; -3; 0)$.`,
        r`Khoảng cách giữa hai mặt phẳng song song bằng $d(M, (Q))$.`,
        r`$d(M, (Q)) = \dfrac{|2 \cdot 0 - (-3) + 2 \cdot 0 + 9|}{\sqrt{2^2 + (-1)^2 + 2^2}} = \dfrac{12}{3}$.`,
        r`Vậy khoảng cách bằng $4$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét, mặt sân là mặt phẳng $(Oxy)$), một tấm mái che phẳng được căng qua ba đầu cột $A(0; 0; 3)$, $B(4; 0; 2)$, $C(0; 5; 2{,}5)$. Người ta dựng thêm một cột chống thẳng đứng từ điểm $H(2; 2; 0)$ trên sân lên chạm mái. Cột chống đó cao bao nhiêu mét?`,
      answer: "2,3",
      steps: [
        r`$\overrightarrow{AB} = (4; 0; -1)$ và $\overrightarrow{AC} = (0; 5; -0{,}5)$.`,
        r`$[\overrightarrow{AB}, \overrightarrow{AC}] = \big(0 \cdot (-0{,}5) - (-1) \cdot 5;\ (-1) \cdot 0 - 4 \cdot (-0{,}5);\ 4 \cdot 5 - 0 \cdot 0\big) = (5; 2; 20)$.`,
        r`Mặt phẳng mái qua $A(0; 0; 3)$: $5x + 2y + 20(z - 3) = 0 \Leftrightarrow 5x + 2y + 20z - 60 = 0$.`,
        r`Đầu cột chống là điểm $(2; 2; z)$ thuộc mái: $5 \cdot 2 + 2 \cdot 2 + 20z - 60 = 0$.`,
        r`$20z = 46 \Leftrightarrow z = 2{,}3$. Cột chống cao $2{,}3$ m.`,
      ],
    },
  ],
};

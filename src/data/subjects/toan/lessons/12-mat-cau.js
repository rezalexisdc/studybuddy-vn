// Toán 12, chương 5: Phương trình mặt cầu.
const r = String.raw;

const figMatCauMatPhang = `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5" font-size="13">
<circle cx="170" cy="96" r="80"/>
<line x1="40" y1="144" x2="300" y2="144" stroke-width="2"/>
<line x1="170" y1="96" x2="170" y2="144" stroke-dasharray="5 4"/>
<line x1="170" y1="96" x2="234" y2="144"/>
<polyline points="170,134 180,134 180,144" stroke-width="1"/>
<circle cx="170" cy="96" r="3" fill="currentColor"/><circle cx="170" cy="144" r="3" fill="currentColor"/><circle cx="234" cy="144" r="3" fill="currentColor"/>
<g fill="currentColor" stroke="none">
<text x="156" y="92">I</text><text x="164" y="162">H</text><text x="240" y="162">M</text>
<text x="154" y="126">d</text><text x="206" y="112">R</text><text x="198" y="160">r</text><text x="44" y="138">(P)</text>
</g></svg>`;

export default {
  title: "Phương trình mặt cầu",
  goals: [
    r`Viết được phương trình mặt cầu khi biết tâm và bán kính; tìm được tâm, bán kính từ phương trình.`,
    r`Xét được vị trí của một điểm, một mặt phẳng so với mặt cầu.`,
    r`Áp dụng được vào bài toán vùng phủ sóng, ra-đa, định vị.`,
  ],
  blocks: [
    { type: "heading", text: "Mặt cầu là gì?" },
    {
      type: "text",
      text: r`Một trạm phát sóng phủ sóng được trong bán kính $5$ km. Những điểm xa nhất còn bắt được sóng đều cách trạm đúng $5$ km: chúng tạo thành một mặt cầu. Mặt cầu tâm $I$, bán kính $R$ là tập hợp các điểm $M$ trong không gian sao cho $IM = R$.`,
    },
    {
      type: "key",
      title: "Phương trình mặt cầu",
      text: r`Mặt cầu tâm $I(a; b; c)$, bán kính $R$ có phương trình $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$.`,
    },
    {
      type: "example",
      q: r`Viết phương trình mặt cầu tâm $I(1; -2; 3)$ và đi qua điểm $A(3; 0; 4)$.`,
      steps: [
        r`Bán kính là khoảng cách $IA$.`,
        r`$R^2 = IA^2 = (3 - 1)^2 + (0 + 2)^2 + (4 - 3)^2 = 4 + 4 + 1 = 9$.`,
        r`Vậy mặt cầu có phương trình $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 9$ (bán kính $R = 3$).`,
      ],
    },
    { type: "heading", text: "Dạng khai triển" },
    {
      type: "key",
      title: "Nhận biết mặt cầu từ dạng khai triển",
      text: r`Phương trình $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ là phương trình mặt cầu khi $a^2 + b^2 + c^2 - d > 0$. Khi đó mặt cầu có tâm $I(a; b; c)$ và bán kính $R = \sqrt{a^2 + b^2 + c^2 - d}$.`,
    },
    {
      type: "list",
      items: [
        r`Kiểm tra hệ số của $x^2$, $y^2$, $z^2$ đều bằng $1$ (nếu bằng nhau mà khác $1$ thì chia cả hai vế cho hệ số đó).`,
        r`Tìm tâm: lấy hệ số của $x$, $y$, $z$ chia cho $-2$.`,
        r`Tính $a^2 + b^2 + c^2 - d$. Nếu dương thì đó là $R^2$.`,
      ],
    },
    {
      type: "example",
      q: r`Tìm tâm và bán kính của mặt cầu $(S)$: $x^2 + y^2 + z^2 - 2x + 4y - 6z - 11 = 0$.`,
      steps: [
        r`Hệ số của $x$, $y$, $z$ là $-2$, $4$, $-6$. Chia cho $-2$: $a = 1$, $b = -2$, $c = 3$.`,
        r`Hệ số tự do: $d = -11$.`,
        r`$a^2 + b^2 + c^2 - d = 1 + 4 + 9 + 11 = 25 > 0$.`,
        r`Vậy $(S)$ có tâm $I(1; -2; 3)$ và bán kính $R = \sqrt{25} = 5$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: đọc sai dấu của tâm (mặt cầu $(x + 2)^2 + (y - 1)^2 + z^2 = 16$ có tâm $(-2; 1; 0)$); lấy $R^2$ làm bán kính ($R = 4$, không phải $16$); quên chia đôi hệ số ở dạng khai triển.`,
    },
    { type: "heading", text: "Vị trí của một điểm so với mặt cầu" },
    {
      type: "key",
      title: "So sánh IM với R",
      text: r`Cho mặt cầu tâm $I$, bán kính $R$ và điểm $M$. Nếu $IM < R$ thì $M$ nằm trong mặt cầu. Nếu $IM = R$ thì $M$ nằm trên mặt cầu. Nếu $IM > R$ thì $M$ nằm ngoài mặt cầu. Để khỏi tính căn, hãy so sánh $IM^2$ với $R^2$.`,
    },
    {
      type: "example",
      q: r`Trong không gian $Oxyz$ (đơn vị km), một trạm phát sóng đặt tại $I(1; 2; 0)$ và phủ sóng trong bán kính $5$ km. Bạn An ở vị trí $A(4; 5; 0)$, một khinh khí cầu ở vị trí $B(-3; 5; 1)$. Vị trí nào nằm trong vùng phủ sóng?`,
      steps: [
        r`Vùng phủ sóng là phần bên trong và trên mặt cầu tâm $I$, bán kính $R = 5$, nên $R^2 = 25$.`,
        r`$IA^2 = (4 - 1)^2 + (5 - 2)^2 + 0^2 = 18 < 25$. An ở trong vùng phủ sóng.`,
        r`$IB^2 = (-3 - 1)^2 + (5 - 2)^2 + 1^2 = 26 > 25$. Khinh khí cầu ở ngoài vùng phủ sóng.`,
        r`Vậy chỉ có vị trí $A$ nằm trong vùng phủ sóng.`,
      ],
    },
    { type: "heading", text: "Vị trí của một mặt phẳng so với mặt cầu" },
    {
      type: "key",
      title: "So sánh khoảng cách d(I, (P)) với R",
      text: r`Đặt $d = d(I, (P))$. Nếu $d > R$ thì $(P)$ và mặt cầu không có điểm chung. Nếu $d = R$ thì $(P)$ tiếp xúc với mặt cầu tại đúng một điểm. Nếu $d < R$ thì $(P)$ cắt mặt cầu theo một đường tròn có bán kính $r = \sqrt{R^2 - d^2}$.`,
    },
    {
      type: "figure",
      svg: figMatCauMatPhang,
      caption: r`Nhìn ngang: $H$ là hình chiếu của tâm $I$ trên $(P)$, $M$ là một điểm chung. Tam giác $IHM$ vuông tại $H$ nên $r^2 = R^2 - d^2$.`,
    },
    {
      type: "text",
      text: r`Định vị vệ tinh (GPS) cũng dựa trên mặt cầu: máy thu đo được khoảng cách đến từng vệ tinh, nên nó nằm trên mặt cầu có tâm là vệ tinh đó. Giao của các mặt cầu từ nhiều vệ tinh cho ra vị trí của máy thu.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mặt cầu $(S)$: $(x + 2)^2 + (y - 1)^2 + z^2 = 16$ có tâm $I$ và bán kính $R$ là`,
      options: [r`$I(2; -1; 0)$, $R = 4$`, r`$I(-2; 1; 0)$, $R = 16$`, r`$I(2; -1; 0)$, $R = 16$`, r`$I(-2; 1; 0)$, $R = 4$`],
      answer: 3,
      explain: r`Viết lại: $(x - (-2))^2 + (y - 1)^2 + (z - 0)^2 = 4^2$. Vậy tâm $I(-2; 1; 0)$ và $R = 4$.`,
    },
    {
      kind: "choice",
      q: r`Cho hai điểm $A(1; 2; -1)$ và $B(3; -2; 3)$. Mặt cầu đường kính $AB$ có phương trình là`,
      options: [
        r`$(x - 2)^2 + y^2 + (z - 1)^2 = 9$`,
        r`$(x - 2)^2 + y^2 + (z - 1)^2 = 36$`,
        r`$(x + 2)^2 + y^2 + (z + 1)^2 = 9$`,
        r`$(x - 2)^2 + y^2 + (z - 1)^2 = 3$`,
      ],
      answer: 0,
      steps: [
        r`Tâm là trung điểm của $AB$: $I\left(\dfrac{1 + 3}{2}; \dfrac{2 - 2}{2}; \dfrac{-1 + 3}{2}\right) = (2; 0; 1)$.`,
        r`$AB = \sqrt{2^2 + (-4)^2 + 4^2} = \sqrt{36} = 6$.`,
        r`Bán kính $R = \dfrac{AB}{2} = 3$, nên $R^2 = 9$.`,
        r`Phương trình: $(x - 2)^2 + y^2 + (z - 1)^2 = 9$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho mặt cầu $(S)$: $x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0$.`,
      statements: [
        {
          text: r`$(S)$ có tâm $I(-2; 1; -3)$.`,
          answer: false,
          explain: r`Chia các hệ số $-4$, $2$, $-6$ cho $-2$ được $a = 2$, $b = -1$, $c = 3$. Tâm là $I(2; -1; 3)$.`,
        },
        {
          text: r`$(S)$ có bán kính $R = 3$.`,
          answer: true,
          steps: [
            r`$a = 2$, $b = -1$, $c = 3$, $d = 5$.`,
            r`$R^2 = a^2 + b^2 + c^2 - d = 4 + 1 + 9 - 5 = 9$.`,
            r`Vậy $R = 3$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Điểm $M(3; 1; 2)$ nằm trong mặt cầu $(S)$.`,
          answer: true,
          steps: [
            r`Tâm $I(2; -1; 3)$, $R^2 = 9$.`,
            r`$IM^2 = (3 - 2)^2 + (1 + 1)^2 + (2 - 3)^2 = 1 + 4 + 1 = 6$.`,
            r`$6 < 9$ nên $IM < R$: $M$ nằm trong mặt cầu. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Mặt phẳng $(P)$: $2x - 2y + z + 3 = 0$ tiếp xúc với $(S)$.`,
          answer: false,
          steps: [
            r`Tâm $I(2; -1; 3)$, bán kính $R = 3$.`,
            r`$d(I, (P)) = \dfrac{|2 \cdot 2 - 2 \cdot (-1) + 3 + 3|}{\sqrt{4 + 4 + 1}} = \dfrac{12}{3} = 4$.`,
            r`$4 > 3$ nên $(P)$ không có điểm chung với $(S)$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Mặt cầu $(S)$ có tâm $I(1; 2; -2)$ và tiếp xúc với mặt phẳng $(P)$: $2x + y - 2z + 1 = 0$. Tính bán kính của $(S)$.`,
      answer: "3",
      steps: [
        r`Mặt cầu tiếp xúc với $(P)$ nên $R = d(I, (P))$.`,
        r`Tử số: $|2 \cdot 1 + 2 - 2 \cdot (-2) + 1| = |9| = 9$.`,
        r`Mẫu số: $\sqrt{2^2 + 1^2 + (-2)^2} = 3$.`,
        r`Vậy $R = \dfrac{9}{3} = 3$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong không gian $Oxyz$ (đơn vị km, mặt đất là mặt phẳng $(Oxy)$), một trạm phát sóng điện thoại đặt tại điểm $I(2; 1; 0)$. Vùng phủ sóng là khối cầu tâm $I$, bán kính $4$ km.`,
      statements: [
        {
          text: r`Mặt cầu giới hạn vùng phủ sóng có phương trình $(x - 2)^2 + (y - 1)^2 + z^2 = 16$.`,
          answer: true,
          explain: r`Tâm $I(2; 1; 0)$, $R = 4$ nên $R^2 = 16$.`,
        },
        {
          text: r`Một người đứng ở vị trí $A(5; 3; 0)$ nằm trong vùng phủ sóng.`,
          answer: true,
          steps: [
            r`$IA^2 = (5 - 2)^2 + (3 - 1)^2 + 0^2 = 9 + 4 = 13$.`,
            r`$13 < 16$ nên $IA < R$.`,
            r`Người đó nằm trong vùng phủ sóng. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Một flycam ở vị trí $B(4; 4; 2)$ nằm trong vùng phủ sóng.`,
          answer: false,
          steps: [
            r`$IB^2 = (4 - 2)^2 + (4 - 1)^2 + 2^2 = 4 + 9 + 4 = 17$.`,
            r`$17 > 16$ nên $IB > R$.`,
            r`Flycam nằm ngoài vùng phủ sóng. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Ở độ cao $2$ km (mặt phẳng $z = 2$), vùng phủ sóng là một hình tròn bán kính $2\sqrt{3}$ km.`,
          answer: true,
          steps: [
            r`Khoảng cách từ $I(2; 1; 0)$ đến mặt phẳng $z = 2$ là $d = 2$.`,
            r`$d < R$ nên mặt phẳng cắt mặt cầu theo đường tròn bán kính $r = \sqrt{R^2 - d^2} = \sqrt{16 - 4}$.`,
            r`$r = \sqrt{12} = 2\sqrt{3}$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong không gian $Oxyz$ (đơn vị km), một ra-đa đặt tại điểm $I(1; -3; 0)$ phát hiện được các vật thể cách nó không quá $13$ km. Một máy bay bay thẳng theo đường thẳng $d$: $\begin{cases} x = 4t \\ y = 3t \\ z = 4 \end{cases}$ Đoạn đường bay nằm trong vùng phát hiện của ra-đa dài bao nhiêu km?`,
      answer: "24",
      steps: [
        r`Máy bay ở điểm $M(4t; 3t; 4)$ bị phát hiện khi $IM \le 13$. Tìm hai điểm biên: $IM^2 = 169$.`,
        r`$(4t - 1)^2 + (3t + 3)^2 + 4^2 = 169$.`,
        r`Khai triển: $25t^2 + 10t + 26 = 169 \Leftrightarrow 25t^2 + 10t - 143 = 0$.`,
        r`Giải: $t = \dfrac{-10 \pm 120}{50}$, tức $t_1 = -2{,}6$ và $t_2 = 2{,}2$.`,
        r`Vectơ chỉ phương $\vec{u} = (4; 3; 0)$ có độ dài $5$, nên đoạn đường dài $|t_2 - t_1| \cdot 5 = 4{,}8 \cdot 5$.`,
        r`Vậy đoạn đường bay trong vùng phát hiện dài $24$ km.`,
      ],
    },
  ],
};

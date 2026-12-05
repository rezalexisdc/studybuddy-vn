// Toán 12, chương 2: Hệ trục toạ độ trong không gian.
const r = String.raw;

const figTruc = `<svg viewBox="0 0 330 255" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hệ trục Oxyz và điểm M(3; 4; 3)"><line x1="130" y1="165" x2="29.2" y2="249" stroke="currentColor" stroke-width="1.5"/><path d="M29.2 249.0L33.8 240.5L38.4 246.0Z" fill="currentColor" stroke="none"/><line x1="130" y1="165" x2="310" y2="165" stroke="currentColor" stroke-width="1.5"/><path d="M310.0 165.0L301.0 168.6L301.0 161.4Z" fill="currentColor" stroke="none"/><line x1="130" y1="165" x2="130" y2="27" stroke="currentColor" stroke-width="1.5"/><path d="M130.0 27.0L133.6 36.0L126.4 36.0Z" fill="currentColor" stroke="none"/><line x1="76" y1="210" x2="196" y2="210" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><line x1="250" y1="165" x2="196" y2="210" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><line x1="196" y1="210" x2="196" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><line x1="130" y1="75" x2="196" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><line x1="130" y1="165" x2="196" y2="210" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><line x1="130" y1="165" x2="196" y2="120" stroke="currentColor" stroke-width="2.4"/><path d="M196.0 120.0L190.6 128.0L186.5 122.1Z" fill="currentColor" stroke="none"/><circle cx="196" cy="120" r="2.5" fill="currentColor"/><circle cx="196" cy="210" r="2.5" fill="currentColor"/><text x="19.2" y="251" font-size="13" fill="currentColor" text-anchor="middle">x</text><text x="312" y="157" font-size="13" fill="currentColor" text-anchor="middle">y</text><text x="120" y="33" font-size="13" fill="currentColor" text-anchor="middle">z</text><text x="119" y="161" font-size="13" fill="currentColor" text-anchor="middle">O</text><text x="66" y="208" font-size="13" fill="currentColor" text-anchor="middle">3</text><text x="250" y="181" font-size="13" fill="currentColor" text-anchor="middle">4</text><text x="120" y="79" font-size="13" fill="currentColor" text-anchor="middle">3</text><text x="203" y="116" font-size="13" fill="currentColor" text-anchor="start">M(3; 4; 3)</text><text x="203" y="224" font-size="13" fill="currentColor" text-anchor="start">M₁(3; 4; 0)</text></svg>`;
const figHopXyz = `<svg viewBox="0 0 340 255" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hình hộp chữ nhật ABCD.A′B′C′D′ gắn hệ trục Oxyz, gốc O trùng A"><line x1="120" y1="165" x2="60" y2="215" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="120" y1="165" x2="270" y2="165" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="120" y1="165" x2="120" y2="65" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="60" y1="215" x2="210" y2="215" stroke="currentColor" stroke-width="1.5"/><line x1="210" y1="215" x2="270" y2="165" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="215" x2="60" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="210" y1="215" x2="210" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="270" y1="165" x2="270" y2="65" stroke="currentColor" stroke-width="1.5"/><line x1="120" y1="65" x2="60" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="115" x2="210" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="210" y1="115" x2="270" y2="65" stroke="currentColor" stroke-width="1.5"/><line x1="270" y1="65" x2="120" y2="65" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="215" x2="30" y2="240" stroke="currentColor" stroke-width="1.5"/><path d="M30.0 240.0L34.6 231.5L39.2 237.0Z" fill="currentColor" stroke="none"/><line x1="270" y1="165" x2="310.5" y2="165" stroke="currentColor" stroke-width="1.5"/><path d="M310.5 165.0L301.5 168.6L301.5 161.4Z" fill="currentColor" stroke="none"/><line x1="120" y1="65" x2="120" y2="20" stroke="currentColor" stroke-width="1.5"/><path d="M120.0 20.0L123.6 29.0L116.4 29.0Z" fill="currentColor" stroke="none"/><text x="20" y="240" font-size="13" fill="currentColor" text-anchor="middle">x</text><text x="310.5" y="157" font-size="13" fill="currentColor" text-anchor="middle">y</text><text x="110" y="26" font-size="13" fill="currentColor" text-anchor="middle">z</text><text x="135" y="231" font-size="13" fill="currentColor" text-anchor="middle">3</text><text x="250" y="196" font-size="13" fill="currentColor" text-anchor="middle">4</text><text x="280" y="119" font-size="13" fill="currentColor" text-anchor="middle">2</text><text x="96" y="160" font-size="13" fill="currentColor" text-anchor="middle">A ≡ O</text><text x="64" y="231" font-size="13" fill="currentColor" text-anchor="middle">B</text><text x="274" y="182" font-size="13" fill="currentColor" text-anchor="middle">D</text><text x="218" y="230" font-size="13" fill="currentColor" text-anchor="middle">C</text><text x="132" y="59" font-size="13" fill="currentColor" text-anchor="middle">A′</text><text x="47" y="117" font-size="13" fill="currentColor" text-anchor="middle">B′</text><text x="222" y="127" font-size="13" fill="currentColor" text-anchor="middle">C′</text><text x="282" y="61" font-size="13" fill="currentColor" text-anchor="middle">D′</text></svg>`;

export default {
  title: "Hệ trục toạ độ trong không gian",
  goals: [
    r`Đọc và viết được toạ độ của điểm, của vectơ trong hệ trục $Oxyz$.`,
    r`Tính được toạ độ của $\overrightarrow{AB}$ khi biết toạ độ hai điểm $A$, $B$.`,
    r`Gắn được hệ trục toạ độ vào hình hộp chữ nhật hoặc một tình huống thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ trục toạ độ Oxyz" },
    {
      type: "text",
      text: r`Nhìn vào một góc phòng: hai mép sàn và mép tường gặp nhau tại một điểm và đôi một vuông góc. Đó chính là hình ảnh của hệ trục toạ độ trong không gian. Hệ trục $Oxyz$ gồm ba trục $Ox$, $Oy$, $Oz$ đôi một vuông góc tại gốc $O$, với ba vectơ đơn vị $\vec{i}$, $\vec{j}$, $\vec{k}$ lần lượt nằm trên ba trục. Ba mặt phẳng toạ độ là $(Oxy)$, $(Oyz)$, $(Ozx)$.`,
    },
    {
      type: "key",
      title: "Toạ độ của điểm",
      text: r`Điểm $M$ có toạ độ $(x; y; z)$, viết $M(x; y; z)$, nghĩa là $\overrightarrow{OM} = x\vec{i} + y\vec{j} + z\vec{k}$. Số $x$ là hoành độ, $y$ là tung độ, $z$ là cao độ của $M$.`,
    },
    {
      type: "figure",
      svg: figTruc,
      caption: r`Điểm $M(3; 4; 3)$: từ $O$ đi $3$ đơn vị theo trục $Ox$, $4$ đơn vị theo trục $Oy$ rồi lên cao $3$ đơn vị. Điểm $M_1(3; 4; 0)$ là hình chiếu vuông góc của $M$ trên mặt phẳng $(Oxy)$.`,
    },
    {
      type: "list",
      items: [
        r`Điểm nằm trên trục $Ox$ có dạng $(x; 0; 0)$; trên $Oy$: $(0; y; 0)$; trên $Oz$: $(0; 0; z)$.`,
        r`Điểm nằm trong mặt phẳng $(Oxy)$ có cao độ bằng $0$: $(x; y; 0)$. Tương tự, $(Oyz)$: $(0; y; z)$ và $(Ozx)$: $(x; 0; z)$.`,
        r`Hình chiếu vuông góc của $M(x; y; z)$: giữ lại các toạ độ ứng với trục hoặc mặt phẳng chiếu lên, các toạ độ còn lại thay bằng $0$. Ví dụ chiếu lên $(Oxy)$ được $(x; y; 0)$, chiếu lên trục $Oz$ được $(0; 0; z)$.`,
      ],
    },
    { type: "heading", text: "Toạ độ của vectơ" },
    {
      type: "key",
      title: "Toạ độ của vectơ",
      text: r`$\vec{a} = (a_1; a_2; a_3)$ nghĩa là $\vec{a} = a_1\vec{i} + a_2\vec{j} + a_3\vec{k}$. Toạ độ của $\overrightarrow{OM}$ chính là toạ độ của điểm $M$. Hai vectơ bằng nhau khi và chỉ khi ba toạ độ tương ứng bằng nhau.`,
    },
    {
      type: "key",
      title: "Vectơ nối hai điểm",
      text: r`Với $A(x_A; y_A; z_A)$ và $B(x_B; y_B; z_B)$: $\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$. Nhớ: toạ độ điểm cuối trừ toạ độ điểm đầu.`,
    },
    {
      type: "example",
      q: r`Cho ba điểm $A(1; -2; 3)$, $B(4; 0; -1)$, $C(2; 5; 1)$. Tìm toạ độ của $\overrightarrow{AB}$ và toạ độ điểm $D$ sao cho $ABCD$ là hình bình hành.`,
      steps: [
        r`$\overrightarrow{AB} = (4 - 1; 0 - (-2); -1 - 3) = (3; 2; -4)$.`,
        r`$ABCD$ là hình bình hành khi $\overrightarrow{DC} = \overrightarrow{AB}$.`,
        r`Gọi $D(x; y; z)$ thì $\overrightarrow{DC} = (2 - x; 5 - y; 1 - z)$.`,
        r`Cho ba toạ độ tương ứng bằng nhau: $2 - x = 3$, $5 - y = 2$, $1 - z = -4$.`,
        r`Suy ra $x = -1$, $y = 3$, $z = 5$. Vậy $\overrightarrow{AB} = (3; 2; -4)$ và $D(-1; 3; 5)$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: tính $\overrightarrow{AB}$ bằng toạ độ $A$ trừ toạ độ $B$ (bị ngược dấu), và viết sai thứ tự đỉnh của hình bình hành. Với hình bình hành $ABCD$, đẳng thức đúng là $\overrightarrow{AB} = \overrightarrow{DC}$, không phải $\overrightarrow{AB} = \overrightarrow{CD}$.`,
    },
    { type: "heading", text: "Gắn hệ trục toạ độ vào hình" },
    {
      type: "list",
      items: [
        r`Chọn gốc $O$ tại một đỉnh có ba cạnh đôi một vuông góc (đỉnh của hình hộp chữ nhật, góc phòng, chân cột...).`,
        r`Đặt ba trục $Ox$, $Oy$, $Oz$ dọc theo ba cạnh đó và nói rõ đơn vị trên trục.`,
        r`Đọc toạ độ từng điểm: đi dọc $Ox$ bao nhiêu, dọc $Oy$ bao nhiêu, lên cao bao nhiêu.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 4$, $AD = 3$, $AA' = 2$. Chọn hệ trục $Oxyz$ có gốc $O$ trùng $A$, các điểm $B$, $D$, $A'$ lần lượt nằm trên các tia $Ox$, $Oy$, $Oz$. Tìm toạ độ các điểm $C$, $C'$ và vectơ $\overrightarrow{BD'}$.`,
      figure: figHopXyz,
      steps: [
        r`Ba đỉnh nằm trên trục: $B(4; 0; 0)$, $D(0; 3; 0)$, $A'(0; 0; 2)$.`,
        r`$C$ nằm trong mặt phẳng $(Oxy)$: từ $A$ đi $4$ theo $Ox$ rồi $3$ theo $Oy$, nên $C(4; 3; 0)$.`,
        r`$C'$ ở ngay phía trên $C$, cao hơn $2$ đơn vị: $C'(4; 3; 2)$.`,
        r`Tương tự, $D'$ ở ngay phía trên $D$: $D'(0; 3; 2)$.`,
        r`$\overrightarrow{BD'} = (0 - 4; 3 - 0; 2 - 0) = (-4; 3; 2)$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong không gian $Oxyz$, cho vectơ $\vec{a} = 2\vec{i} - 3\vec{k}$. Toạ độ của $\vec{a}$ là`,
      options: [r`$(2; -3; 0)$`, r`$(0; 2; -3)$`, r`$(-3; 0; 2)$`, r`$(2; 0; -3)$`],
      answer: 3,
      explain: r`Viết đủ ba vectơ đơn vị: $\vec{a} = 2\vec{i} + 0\vec{j} - 3\vec{k}$. Không có $\vec{j}$ nghĩa là tung độ bằng $0$, nên $\vec{a} = (2; 0; -3)$.`,
    },
    {
      kind: "choice",
      q: r`Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 4)$ và $B(-1; 3; 2)$. Toạ độ của vectơ $\overrightarrow{AB}$ là`,
      options: [r`$(3; -4; 2)$`, r`$(-3; 4; -2)$`, r`$(1; 2; 6)$`, r`$(-3; 2; -2)$`],
      answer: 1,
      steps: [
        r`Lấy toạ độ điểm cuối $B$ trừ toạ độ điểm đầu $A$.`,
        r`$\overrightarrow{AB} = (-1 - 2; 3 - (-1); 2 - 4)$.`,
        r`$\overrightarrow{AB} = (-3; 4; -2)$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $2$. Chọn hệ trục $Oxyz$ có gốc $O$ trùng $A$, các điểm $B$, $D$, $A'$ lần lượt nằm trên các tia $Ox$, $Oy$, $Oz$. Toạ độ của vectơ $\overrightarrow{B'D}$ là`,
      options: [r`$(-2; 2; -2)$`, r`$(2; -2; 2)$`, r`$(-2; 2; 2)$`, r`$(2; 2; -2)$`],
      answer: 0,
      steps: [
        r`$B(2; 0; 0)$ và $B'$ ở ngay phía trên $B$, cao hơn $2$ đơn vị: $B'(2; 0; 2)$.`,
        r`$D$ nằm trên tia $Oy$ và $AD = 2$: $D(0; 2; 0)$.`,
        r`$\overrightarrow{B'D} = (0 - 2; 2 - 0; 0 - 2) = (-2; 2; -2)$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong không gian $Oxyz$, cho điểm $M(3; -2; 5)$.`,
      statements: [
        {
          text: r`Hình chiếu vuông góc của $M$ trên mặt phẳng $(Oxy)$ là điểm $(3; -2; 0)$.`,
          answer: true,
          explain: r`Chiếu lên $(Oxy)$: giữ hoành độ và tung độ, cao độ thay bằng $0$.`,
        },
        {
          text: r`Hình chiếu vuông góc của $M$ trên trục $Oy$ là điểm $(3; 0; 5)$.`,
          answer: false,
          explain: r`Chiếu lên trục $Oy$ chỉ giữ lại tung độ: được điểm $(0; -2; 0)$. Điểm $(3; 0; 5)$ là hình chiếu của $M$ trên mặt phẳng $(Ozx)$.`,
        },
        {
          text: r`Khoảng cách từ $M$ đến mặt phẳng $(Ozx)$ bằng $5$.`,
          answer: false,
          steps: [
            r`Hình chiếu vuông góc của $M$ trên $(Ozx)$ là $H(3; 0; 5)$.`,
            r`$\overrightarrow{MH} = (0; 2; 0)$ nên $MH = 2$.`,
            r`Khoảng cách từ $M$ đến $(Ozx)$ bằng $|y_M| = 2$, không phải $5$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Điểm $N$ thoả mãn $\overrightarrow{MN} = (-1; 4; -2)$ có toạ độ $(2; 2; 3)$.`,
          answer: true,
          steps: [
            r`Gọi $N(x; y; z)$ thì $\overrightarrow{MN} = (x - 3; y + 2; z - 5)$.`,
            r`Cho bằng $(-1; 4; -2)$: $x - 3 = -1$, $y + 2 = 4$, $z - 5 = -2$.`,
            r`Suy ra $x = 2$, $y = 2$, $z = 3$, tức $N(2; 2; 3)$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong không gian $Oxyz$, cho ba điểm $A(1; 2; -1)$, $B(3; 0; 4)$, $C(-2; 5; 1)$. Biết $ABCD$ là hình bình hành và $D(a; b; c)$. Tính $a + b + c$.`,
      answer: "-1",
      steps: [
        r`$ABCD$ là hình bình hành khi $\overrightarrow{AD} = \overrightarrow{BC}$.`,
        r`$\overrightarrow{BC} = (-2 - 3; 5 - 0; 1 - 4) = (-5; 5; -3)$.`,
        r`$\overrightarrow{AD} = (a - 1; b - 2; c + 1)$ nên $a - 1 = -5$, $b - 2 = 5$, $c + 1 = -3$.`,
        r`Suy ra $D(-4; 7; -4)$.`,
        r`$a + b + c = -4 + 7 - 4 = -1$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một căn phòng dạng hình hộp chữ nhật dài $6$ m, rộng $4$ m, cao $3$ m. Chọn hệ trục $Oxyz$ có gốc $O$ tại một góc sàn, tia $Ox$ dọc theo chiều dài, tia $Oy$ dọc theo chiều rộng của sàn, tia $Oz$ hướng thẳng lên trần, đơn vị trên mỗi trục là mét. Một bóng đèn được treo thẳng xuống từ tâm của trần nhà bằng sợi dây dài $0{,}5$ m. Coi bóng đèn là điểm $(a; b; c)$. Tính $a + b + c$.`,
      answer: "7,5",
      steps: [
        r`Trần nhà là hình chữ nhật $6 \times 4$ nằm ở độ cao $z = 3$.`,
        r`Tâm của trần cách đều các mép: hoành độ $6 : 2 = 3$, tung độ $4 : 2 = 2$. Tâm trần là điểm $(3; 2; 3)$.`,
        r`Bóng đèn ở ngay phía dưới tâm trần $0{,}5$ m nên chỉ cao độ giảm: $3 - 0{,}5 = 2{,}5$.`,
        r`Bóng đèn ở điểm $(3; 2; 2{,}5)$.`,
        r`$a + b + c = 3 + 2 + 2{,}5 = 7{,}5$.`,
      ],
    },
  ],
};

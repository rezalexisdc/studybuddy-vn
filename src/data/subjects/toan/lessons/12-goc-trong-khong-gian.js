// Toán 12, chương 5: Công thức tính góc trong không gian.
const r = String.raw;

const figGocDuongMat = `<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5" font-size="13">
<polygon points="30,165 250,165 320,105 100,105" fill="currentColor" fill-opacity="0.06"/>
<line x1="150" y1="135" x2="250" y2="35" stroke-width="2"/>
<line x1="150" y1="135" x2="150" y2="22" stroke-dasharray="5 4"/><polyline points="145,32 150,22 155,32"/>
<line x1="150" y1="135" x2="250" y2="135"/>
<line x1="250" y1="35" x2="250" y2="135" stroke-dasharray="5 4"/>
<polyline points="240,135 240,125 250,125" stroke-width="1"/>
<path d="M 178 135 A 28 28 0 0 0 169.8 115.2" stroke-width="1"/>
<path d="M 150 113 A 22 22 0 0 1 165.6 119.4" stroke-width="1"/>
<circle cx="150" cy="135" r="3" fill="currentColor"/>
<g fill="currentColor" stroke="none">
<text x="134" y="150">A</text><text x="256" y="38">d</text><text x="136" y="30">n</text><text x="256" y="140">d′</text>
<text x="184" y="128">α</text><text x="154" y="80" font-size="11">90° − α</text><text x="44" y="158">(P)</text>
</g></svg>`;

export default {
  title: "Công thức tính góc trong không gian",
  goals: [
    r`Tính được góc giữa hai đường thẳng, giữa đường thẳng và mặt phẳng, giữa hai mặt phẳng bằng toạ độ.`,
    r`Biết khi nào dùng côsin, khi nào dùng sin.`,
    r`Áp dụng được vào bài toán thực tế như độ dốc của mái nhà, đường dốc.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần công thức tính góc?" },
    {
      type: "text",
      text: r`Mái nhà dốc bao nhiêu độ? Đường dốc cho xe lăn có quá dốc không? Khi đã gắn hệ toạ độ $Oxyz$, ta trả lời được các câu hỏi này chỉ bằng vectơ chỉ phương của đường thẳng và vectơ pháp tuyến của mặt phẳng. Cả ba loại góc trong bài đều nằm trong khoảng từ $0^\circ$ đến $90^\circ$.`,
    },
    { type: "heading", text: "Góc giữa hai đường thẳng" },
    {
      type: "key",
      title: "Hai đường thẳng: dùng côsin",
      text: r`Cho $d_1$, $d_2$ có vectơ chỉ phương $\vec{u}_1$, $\vec{u}_2$. Khi đó $\cos(d_1, d_2) = \dfrac{|\vec{u}_1 \cdot \vec{u}_2|}{|\vec{u}_1| \cdot |\vec{u}_2|}$.`,
    },
    {
      type: "example",
      q: r`Tính góc giữa hai đường thẳng $d_1$: $\begin{cases} x = 1 + t \\ y = 2 \\ z = -1 + t \end{cases}$ và $d_2$: $\begin{cases} x = s \\ y = 1 + s \\ z = 3 \end{cases}$`,
      steps: [
        r`Vectơ chỉ phương: $\vec{u}_1 = (1; 0; 1)$, $\vec{u}_2 = (1; 1; 0)$.`,
        r`$\vec{u}_1 \cdot \vec{u}_2 = 1 \cdot 1 + 0 \cdot 1 + 1 \cdot 0 = 1$.`,
        r`$|\vec{u}_1| = \sqrt{2}$, $|\vec{u}_2| = \sqrt{2}$.`,
        r`$\cos(d_1, d_2) = \dfrac{|1|}{\sqrt{2} \cdot \sqrt{2}} = \dfrac{1}{2}$.`,
        r`Vậy góc giữa $d_1$ và $d_2$ bằng $60^\circ$.`,
      ],
    },
    { type: "heading", text: "Góc giữa đường thẳng và mặt phẳng" },
    {
      type: "key",
      title: "Đường thẳng và mặt phẳng: dùng sin",
      text: r`Cho đường thẳng $d$ có vectơ chỉ phương $\vec{u}$ và mặt phẳng $(P)$ có vectơ pháp tuyến $\vec{n}$. Khi đó $\sin(d, (P)) = \dfrac{|\vec{u} \cdot \vec{n}|}{|\vec{u}| \cdot |\vec{n}|}$.`,
    },
    {
      type: "figure",
      svg: figGocDuongMat,
      caption: r`Góc $\alpha$ giữa $d$ và $(P)$ là góc giữa $d$ và hình chiếu $d'$ của nó trên $(P)$. Góc giữa $d$ và pháp tuyến $\vec{n}$ bằng $90^\circ - \alpha$.`,
    },
    {
      type: "text",
      text: r`Vì sao là sin? Vectơ $\vec{n}$ vuông góc với $(P)$, nên góc giữa $d$ và giá của $\vec{n}$ bằng $90^\circ - \alpha$. Côsin của góc này chính là $\sin \alpha$.`,
    },
    {
      type: "example",
      q: r`Tính góc giữa đường thẳng $d$: $\dfrac{x - 1}{2} = \dfrac{y}{1} = \dfrac{z + 3}{1}$ và mặt phẳng $(P)$: $x - y + 2z - 4 = 0$.`,
      steps: [
        r`$\vec{u} = (2; 1; 1)$ và $\vec{n} = (1; -1; 2)$.`,
        r`$\vec{u} \cdot \vec{n} = 2 \cdot 1 + 1 \cdot (-1) + 1 \cdot 2 = 3$.`,
        r`$|\vec{u}| = \sqrt{4 + 1 + 1} = \sqrt{6}$, $|\vec{n}| = \sqrt{1 + 1 + 4} = \sqrt{6}$.`,
        r`$\sin(d, (P)) = \dfrac{|3|}{\sqrt{6} \cdot \sqrt{6}} = \dfrac{1}{2}$.`,
        r`Vậy góc giữa $d$ và $(P)$ bằng $30^\circ$.`,
      ],
    },
    { type: "heading", text: "Góc giữa hai mặt phẳng" },
    {
      type: "key",
      title: "Hai mặt phẳng: dùng côsin",
      text: r`Cho $(P)$, $(Q)$ có vectơ pháp tuyến $\vec{n}_1$, $\vec{n}_2$. Khi đó $\cos((P), (Q)) = \dfrac{|\vec{n}_1 \cdot \vec{n}_2|}{|\vec{n}_1| \cdot |\vec{n}_2|}$.`,
    },
    {
      type: "example",
      q: r`Trong không gian $Oxyz$ (đơn vị mét, mặt đất là mặt phẳng $(Oxy)$), một mái nhà phẳng đi qua ba điểm $A(0; 0; 3)$, $B(4; 0; 3)$, $C(0; 3; 5)$. Mái nhà nghiêng bao nhiêu độ so với mặt đất? Làm tròn kết quả đến hàng đơn vị.`,
      steps: [
        r`$\overrightarrow{AB} = (4; 0; 0)$, $\overrightarrow{AC} = (0; 3; 2)$.`,
        r`Vectơ pháp tuyến của mái: $[\overrightarrow{AB}, \overrightarrow{AC}] = (0 \cdot 2 - 0 \cdot 3;\ 0 \cdot 0 - 4 \cdot 2;\ 4 \cdot 3 - 0 \cdot 0) = (0; -8; 12)$. Chọn $\vec{n}_1 = (0; -2; 3)$.`,
        r`Mặt đất $(Oxy)$ có vectơ pháp tuyến $\vec{n}_2 = \vec{k} = (0; 0; 1)$.`,
        r`$\cos \alpha = \dfrac{|0 \cdot 0 + (-2) \cdot 0 + 3 \cdot 1|}{\sqrt{0 + 4 + 9} \cdot 1} = \dfrac{3}{\sqrt{13}} \approx 0{,}832$.`,
        r`Bấm máy: $\alpha \approx 33{,}7^\circ$. Vậy mái nhà nghiêng khoảng $34^\circ$ so với mặt đất.`,
      ],
    },
    { type: "heading", text: "Tóm tắt" },
    {
      type: "table",
      table: {
        head: ["Góc giữa", "Dùng hai vectơ", "Công thức"],
        rows: [
          ["Hai đường thẳng", r`$\vec{u}_1$, $\vec{u}_2$`, r`$\cos = \dfrac{|\vec{u}_1 \cdot \vec{u}_2|}{|\vec{u}_1| \cdot |\vec{u}_2|}$`],
          ["Đường thẳng và mặt phẳng", r`$\vec{u}$, $\vec{n}$`, r`$\sin = \dfrac{|\vec{u} \cdot \vec{n}|}{|\vec{u}| \cdot |\vec{n}|}$`],
          ["Hai mặt phẳng", r`$\vec{n}_1$, $\vec{n}_2$`, r`$\cos = \dfrac{|\vec{n}_1 \cdot \vec{n}_2|}{|\vec{n}_1| \cdot |\vec{n}_2|}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: quên dấu giá trị tuyệt đối ở tử số (góc giữa các đường thẳng, mặt phẳng không bao giờ lớn hơn $90^\circ$); dùng côsin cho góc giữa đường thẳng và mặt phẳng. Mẹo nhớ: hai vectơ cùng loại (cùng là chỉ phương hoặc cùng là pháp tuyến) thì dùng côsin, khác loại thì dùng sin.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hai đường thẳng $d_1$, $d_2$ lần lượt có vectơ chỉ phương $\vec{u}_1 = (2; -1; 2)$ và $\vec{u}_2 = (1; 2; -2)$. Côsin của góc giữa $d_1$ và $d_2$ bằng`,
      options: [r`$-\dfrac{4}{9}$`, r`$\dfrac{8}{9}$`, r`$\dfrac{4}{9}$`, r`$\dfrac{5}{9}$`],
      answer: 2,
      steps: [
        r`$\vec{u}_1 \cdot \vec{u}_2 = 2 \cdot 1 + (-1) \cdot 2 + 2 \cdot (-2) = -4$.`,
        r`$|\vec{u}_1| = \sqrt{4 + 1 + 4} = 3$, $|\vec{u}_2| = \sqrt{1 + 4 + 4} = 3$.`,
        r`$\cos(d_1, d_2) = \dfrac{|-4|}{3 \cdot 3} = \dfrac{4}{9}$. Nhớ lấy giá trị tuyệt đối nên kết quả không âm.`,
      ],
    },
    {
      kind: "choice",
      q: r`Góc giữa hai mặt phẳng $(P)$: $x - 2y + 2z + 1 = 0$ và $(Q)$: $x - y - 5 = 0$ bằng`,
      options: [r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`],
      answer: 1,
      steps: [
        r`$\vec{n}_1 = (1; -2; 2)$, $\vec{n}_2 = (1; -1; 0)$.`,
        r`$\vec{n}_1 \cdot \vec{n}_2 = 1 + 2 + 0 = 3$.`,
        r`$|\vec{n}_1| = 3$, $|\vec{n}_2| = \sqrt{2}$.`,
        r`$\cos((P), (Q)) = \dfrac{3}{3\sqrt{2}} = \dfrac{1}{\sqrt{2}}$, nên góc bằng $45^\circ$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho đường thẳng $d$: $\begin{cases} x = 1 + t \\ y = 2 + t \\ z = 3 \end{cases}$ và mặt phẳng $(P)$: $x + z - 1 = 0$.`,
      statements: [
        {
          text: r`$\vec{n} = (1; 0; 1)$ là một vectơ pháp tuyến của $(P)$.`,
          answer: true,
          explain: r`Phương trình $(P)$ là $1x + 0y + 1z - 1 = 0$.`,
        },
        {
          text: r`Góc giữa $d$ và trục $Ox$ bằng $60^\circ$.`,
          answer: false,
          steps: [
            r`$d$ có vectơ chỉ phương $\vec{u} = (1; 1; 0)$; trục $Ox$ có vectơ chỉ phương $\vec{i} = (1; 0; 0)$.`,
            r`$\cos(d, Ox) = \dfrac{|1|}{\sqrt{2} \cdot 1} = \dfrac{1}{\sqrt{2}}$.`,
            r`Góc bằng $45^\circ$, không phải $60^\circ$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Góc giữa $d$ và $(P)$ bằng $30^\circ$.`,
          answer: true,
          steps: [
            r`$\vec{u} = (1; 1; 0)$, $\vec{n} = (1; 0; 1)$, $\vec{u} \cdot \vec{n} = 1$.`,
            r`$\sin(d, (P)) = \dfrac{|1|}{\sqrt{2} \cdot \sqrt{2}} = \dfrac{1}{2}$.`,
            r`Góc bằng $30^\circ$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Góc giữa $(P)$ và mặt phẳng $(Oxy)$ bằng $45^\circ$.`,
          answer: true,
          steps: [
            r`$(Oxy)$ có vectơ pháp tuyến $\vec{k} = (0; 0; 1)$; $(P)$ có $\vec{n} = (1; 0; 1)$.`,
            r`$\cos((P), (Oxy)) = \dfrac{|1|}{\sqrt{2} \cdot 1} = \dfrac{1}{\sqrt{2}}$.`,
            r`Góc bằng $45^\circ$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong không gian $Oxyz$ (đơn vị mét, mặt đất là mặt phẳng $(Oxy)$), một đường dốc thẳng dành cho xe lăn nối điểm $A(0; 0; 0)$ trên mặt đất với điểm $B(6; 8; 1)$ ở thềm nhà. Góc giữa đường dốc và mặt đất bằng bao nhiêu độ? Làm tròn kết quả đến hàng phần mười.`,
      answer: "5,7",
      steps: [
        r`Đường dốc có vectơ chỉ phương $\overrightarrow{AB} = (6; 8; 1)$. Mặt đất có vectơ pháp tuyến $\vec{k} = (0; 0; 1)$.`,
        r`$\overrightarrow{AB} \cdot \vec{k} = 1$ và $|\overrightarrow{AB}| = \sqrt{36 + 64 + 1} = \sqrt{101}$.`,
        r`Góc giữa đường thẳng và mặt phẳng dùng sin: $\sin \alpha = \dfrac{1}{\sqrt{101}} \approx 0{,}0995$.`,
        r`Bấm máy: $\alpha \approx 5{,}71^\circ$. Làm tròn: $5{,}7^\circ$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong không gian $Oxyz$ (đơn vị mét), một ngôi nhà có hai mái phẳng gặp nhau ở nóc. Mái thứ nhất đi qua ba điểm $A(0; 0; 3)$, $B(6; 0; 3)$, $C(0; 4; 6)$. Mái thứ hai đi qua ba điểm $C(0; 4; 6)$, $D(6; 4; 6)$, $E(0; 8; 3)$. Góc giữa hai mặt phẳng chứa hai mái bằng bao nhiêu độ? Làm tròn kết quả đến hàng phần mười.`,
      answer: "73,7",
      steps: [
        r`Mái thứ nhất: $\overrightarrow{AB} = (6; 0; 0)$, $\overrightarrow{AC} = (0; 4; 3)$, $[\overrightarrow{AB}, \overrightarrow{AC}] = (0; -18; 24)$. Chọn $\vec{n}_1 = (0; -3; 4)$.`,
        r`Mái thứ hai: $\overrightarrow{CD} = (6; 0; 0)$, $\overrightarrow{CE} = (0; 4; -3)$, $[\overrightarrow{CD}, \overrightarrow{CE}] = (0; 18; 24)$. Chọn $\vec{n}_2 = (0; 3; 4)$.`,
        r`$\vec{n}_1 \cdot \vec{n}_2 = 0 - 9 + 16 = 7$ và $|\vec{n}_1| = |\vec{n}_2| = 5$.`,
        r`$\cos \alpha = \dfrac{|7|}{5 \cdot 5} = 0{,}28$.`,
        r`Bấm máy: $\alpha \approx 73{,}74^\circ$. Làm tròn: $73{,}7^\circ$.`,
      ],
    },
  ],
};

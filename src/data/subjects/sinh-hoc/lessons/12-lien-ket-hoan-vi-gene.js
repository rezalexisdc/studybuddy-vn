// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Liên kết gene và hoán vị gene.
const r = String.raw;

const crossover = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="80" y="16">Trước trao đổi chéo</text><text x="270" y="16">Bốn loại giao tử</text></g>
<g stroke-width="6" stroke-linecap="round">
<line x1="30" y1="40" x2="130" y2="40"/><line x1="30" y1="60" x2="130" y2="60"/>
</g>
<g stroke-width="6" stroke-linecap="round" opacity="0.35">
<line x1="30" y1="90" x2="130" y2="90"/><line x1="30" y1="110" x2="130" y2="110"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="40" y="34">A</text><text x="120" y="34">B</text><text x="150" y="54" font-size="11">2 chromatid</text>
<text x="40" y="128">a</text><text x="120" y="128">b</text>
</g>
<path d="M60 64 C80 72, 80 80, 100 88" fill="none" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="M60 88 C80 80, 80 72, 100 64" fill="none" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="92" y="160" stroke="none" text-anchor="middle" font-size="11">Trao đổi chéo giữa 2 chromatid</text>
<text x="92" y="176" stroke="none" text-anchor="middle" font-size="11">không chị em, nằm giữa A và B</text>
<g stroke-width="5" stroke-linecap="round">
<line x1="220" y1="40" x2="320" y2="40"/>
<line x1="220" y1="70" x2="270" y2="70"/>
</g>
<g stroke-width="5" stroke-linecap="round" opacity="0.35">
<line x1="270" y1="70" x2="320" y2="70"/>
<line x1="220" y1="100" x2="270" y2="100"/>
<line x1="220" y1="130" x2="320" y2="130"/>
</g>
<line x1="270" y1="100" x2="320" y2="100" stroke-width="5" stroke-linecap="round"/>
<g stroke="none">
<text x="330" y="45">AB</text><text x="330" y="75">Ab</text><text x="330" y="105">aB</text><text x="330" y="135">ab</text>
</g>
<g stroke="none" font-size="11" text-anchor="middle"><text x="270" y="160">AB, ab: giao tử liên kết</text><text x="270" y="176">Ab, aB: giao tử hoán vị</text></g>
</svg>`;

export default {
  title: "Liên kết gene và hoán vị gene",
  goals: [
    r`Trình bày được thí nghiệm của Morgan và giải thích được hiện tượng liên kết gene, hoán vị gene.`,
    r`Tính được tỉ lệ giao tử và tần số hoán vị gene, và dùng tần số hoán vị để lập bản đồ di truyền.`,
    r`Giải được các bài tập lai hai cặp gene liên kết thường gặp trong đề thi.`,
  ],
  blocks: [
    { type: "heading", text: "Thí nghiệm của Morgan" },
    {
      type: "text",
      text: r`Ở ruồi giấm, allele $B$ (thân xám) trội hoàn toàn so với $b$ (thân đen), allele $V$ (cánh dài) trội hoàn toàn so với $v$ (cánh cụt). Morgan lai ruồi thuần chủng thân xám, cánh dài với thân đen, cánh cụt; $F_1$ toàn thân xám, cánh dài. Sau đó ông lai phân tích $F_1$ theo hai cách.`,
    },
    {
      type: "table",
      table: {
        head: ["Phép lai", "Kết quả đời con", "Giải thích"],
        rows: [
          [r`♂ $F_1$ × ♀ thân đen, cánh cụt`, r`$1$ xám, dài $: 1$ đen, cụt`, r`Ruồi đực $F_1$ chỉ cho 2 loại giao tử: liên kết hoàn toàn`],
          [r`♀ $F_1$ × ♂ thân đen, cánh cụt`, r`$41{,}5\%$ xám, dài; $41{,}5\%$ đen, cụt; $8{,}5\%$ xám, cụt; $8{,}5\%$ đen, dài`, r`Ruồi cái $F_1$ cho 4 loại giao tử không bằng nhau: có hoán vị gene`],
        ],
      },
    },
    {
      type: "text",
      text: r`Nếu hai gene phân li độc lập, lai phân tích phải cho $1 : 1 : 1 : 1$. Kết quả $1 : 1$ cho thấy hai gene nằm trên cùng một nhiễm sắc thể và đi cùng nhau về một giao tử. Ở ruồi cái, một phần tế bào có trao đổi chéo nên xuất hiện thêm các giao tử mang tổ hợp mới. Ở ruồi giấm, hoán vị gene chỉ xảy ra ở giới cái.`,
    },
    {
      type: "key",
      title: "Liên kết gene",
      text: r`Các gene nằm trên cùng một nhiễm sắc thể thường di truyền cùng nhau và tạo thành một nhóm gene liên kết. Số nhóm gene liên kết của một loài bằng số nhiễm sắc thể trong bộ đơn bội ($n$). Kí hiệu: $\dfrac{AB}{ab}$ (dị hợp tử đều), $\dfrac{Ab}{aB}$ (dị hợp tử chéo).`,
    },
    { type: "heading", text: "Hoán vị gene" },
    {
      type: "text",
      text: r`Ở kì đầu giảm phân I, hai chromatid không chị em của cặp nhiễm sắc thể tương đồng có thể trao đổi đoạn cho nhau. Nếu điểm trao đổi nằm giữa hai gene, các allele đổi chỗ và tạo ra giao tử hoán vị.`,
    },
    {
      type: "figure",
      svg: crossover,
      caption: r`Tế bào $\dfrac{AB}{ab}$ có trao đổi chéo giữa $A$ và $B$ cho 2 giao tử liên kết và 2 giao tử hoán vị.`,
    },
    {
      type: "key",
      title: "Tần số hoán vị gene",
      text: r`Tần số hoán vị $f$ = tổng tỉ lệ các loại giao tử hoán vị. Mỗi giao tử hoán vị chiếm $\dfrac{f}{2}$, mỗi giao tử liên kết chiếm $\dfrac{1 - f}{2}$. Luôn có $0 \le f \le 50\%$. Với $\dfrac{AB}{ab}$: giao tử $AB = ab = \dfrac{1 - f}{2}$, $Ab = aB = \dfrac{f}{2}$. Với $\dfrac{Ab}{aB}$ thì ngược lại.`,
    },
    {
      type: "text",
      text: r`Hai gene càng xa nhau trên nhiễm sắc thể thì trao đổi chéo càng dễ xảy ra giữa chúng, nên tần số hoán vị càng lớn. Vì thế người ta dùng tần số hoán vị để đo khoảng cách: $1\%$ hoán vị $= 1$ centiMorgan (cM). Sắp xếp các gene theo khoảng cách ta được bản đồ di truyền.`,
    },
    {
      type: "list",
      items: [
        r`Ý nghĩa của liên kết hoàn toàn: giữ ổn định những nhóm tính trạng tốt đi cùng nhau.`,
        r`Ý nghĩa của hoán vị gene: tạo biến dị tổ hợp, đưa các gene tốt nằm trên các nhiễm sắc thể khác nhau về cùng một nhiễm sắc thể; là cơ sở để lập bản đồ di truyền.`,
      ],
    },
    { type: "heading", text: "Cách giải bài tập hai cặp gene liên kết" },
    {
      type: "key",
      title: "Công thức nhanh",
      text: r`Khi lai hai cơ thể đều dị hợp hai cặp gene (trội hoàn toàn), gọi $x$ là tỉ lệ kiểu hình lặn - lặn $aabb$ ở đời con. Khi đó: $A\text{-}B\text{-} = 0{,}5 + x$; $A\text{-}bb = aaB\text{-} = 0{,}25 - x$. Công thức đúng cho cả phân li độc lập ($x = \dfrac{1}{16}$) lẫn liên kết, hoán vị.`,
    },
    {
      type: "example",
      q: r`Cho ruồi cái $\dfrac{AB}{ab}$ lai phân tích với ruồi đực $\dfrac{ab}{ab}$. Biết hoán vị gene xảy ra với tần số $20\%$. Tỉ lệ kiểu hình ở đời con là gì? (Allele $A$, $B$ trội hoàn toàn.)`,
      steps: [
        r`Ruồi cái $\dfrac{AB}{ab}$, $f = 20\%$: giao tử liên kết $AB = ab = \dfrac{1 - 0{,}2}{2} = 0{,}4$; giao tử hoán vị $Ab = aB = 0{,}1$.`,
        r`Ruồi đực $\dfrac{ab}{ab}$ chỉ cho giao tử $ab$, nên kiểu hình đời con do giao tử cái quyết định.`,
        r`Đời con: $40\%$ $A\text{-}B\text{-}$; $40\%$ $aabb$; $10\%$ $A\text{-}bb$; $10\%$ $aaB\text{-}$.`,
        r`Tỉ lệ kiểu hình: $4 : 4 : 1 : 1$.`,
      ],
    },
    {
      type: "example",
      q: r`Ở một loài thực vật, cho cây dị hợp hai cặp gene $\dfrac{Ab}{aB}$ tự thụ phấn. Đời con có $4\%$ cây mang hai tính trạng lặn ($aabb$). Biết hoán vị gene xảy ra ở cả hai giới với tần số như nhau. Tính tần số hoán vị gene và tỉ lệ cây mang hai tính trạng trội.`,
      steps: [
        r`$aabb = (ab)^2 = 0{,}04$, nên giao tử $ab = 0{,}2$.`,
        r`Cây $\dfrac{Ab}{aB}$ có $ab$ là giao tử hoán vị: $ab = \dfrac{f}{2} = 0{,}2$, nên $f = 40\%$.`,
        r`Kiểm tra: $f = 40\% \le 50\%$, hợp lí.`,
        r`Cây hai tính trạng trội: $A\text{-}B\text{-} = 0{,}5 + 0{,}04 = 0{,}54$, tức $54\%$.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Giao tử nào là giao tử hoán vị phụ thuộc vào kiểu gene dị hợp đều hay chéo. Với $\dfrac{Ab}{aB}$, giao tử $AB$ và $ab$ là giao tử hoán vị.`,
        r`Giao tử hoán vị luôn chiếm tỉ lệ nhỏ hơn hoặc bằng giao tử liên kết, vì $f \le 50\%$. Nếu tính ra $f > 50\%$ thì đã nhầm dị hợp đều với dị hợp chéo.`,
        r`Ruồi giấm đực và tằm cái không có hoán vị gene. Đề bài sẽ nói hoán vị xảy ra ở một giới hay cả hai giới: đọc kĩ trước khi nhân.`,
        r`Đếm số kiểu gene: hai cặp gene trên một cặp nhiễm sắc thể thường có tối đa $10$ kiểu gene (không phải $9$), vì $\dfrac{AB}{ab}$ và $\dfrac{Ab}{aB}$ là hai kiểu gene khác nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một cơ thể có kiểu gene $\dfrac{Ab}{aB}$ giảm phân, xảy ra hoán vị gene với tần số $30\%$. Tỉ lệ giao tử $AB$ là`,
      options: [r`$15\%$.`, r`$35\%$.`, r`$30\%$.`, r`$70\%$.`],
      answer: 0,
      explain: r`Với $\dfrac{Ab}{aB}$, $AB$ là giao tử hoán vị, chiếm $\dfrac{f}{2} = \dfrac{30\%}{2} = 15\%$.`,
    },
    {
      kind: "choice",
      q: r`Trên một nhiễm sắc thể, khoảng cách giữa gene $A$ và $B$ là $12$ cM, giữa $B$ và $C$ là $7$ cM, giữa $A$ và $C$ là $19$ cM. Trật tự của ba gene trên nhiễm sắc thể là`,
      options: [r`$A - C - B$.`, r`$B - A - C$.`, r`$A - B - C$.`, r`$C - A - B$.`],
      answer: 2,
      explain: r`$AB + BC = 12 + 7 = 19 = AC$, nên $B$ nằm giữa $A$ và $C$. Trật tự là $A - B - C$.`,
    },
    {
      kind: "tf",
      q: r`Ở một loài thực vật, mỗi gene quy định một tính trạng, trội hoàn toàn. Cho cây $\dfrac{AB}{ab}$ tự thụ phấn; hoán vị gene xảy ra ở cả hai giới với tần số $40\%$.`,
      statements: [
        {
          text: r`Đời con có tối đa 10 loại kiểu gene.`,
          answer: true,
          explain: r`Cả hai bên đều cho 4 loại giao tử, nên đời con có đủ 10 kiểu gene có thể có của hai cặp gene liên kết.`,
        },
        {
          text: r`Cây mang hai tính trạng lặn chiếm $9\%$.`,
          answer: true,
          steps: [
            r`$\dfrac{AB}{ab}$, $f = 40\%$: giao tử $ab$ (liên kết) $= \dfrac{1 - 0{,}4}{2} = 0{,}3$.`,
            r`$aabb = 0{,}3 \cdot 0{,}3 = 0{,}09 = 9\%$.`,
          ],
        },
        {
          text: r`Cây mang tính trạng trội $A$ và lặn $b$ chiếm $21\%$.`,
          answer: false,
          explain: r`$A\text{-}bb = 0{,}25 - 0{,}09 = 0{,}16 = 16\%$, không phải $21\%$.`,
        },
        {
          text: r`Kiểu gene $\dfrac{AB}{AB}$ chiếm $4\%$.`,
          answer: false,
          explain: r`Giao tử $AB$ cũng là giao tử liên kết, chiếm $0{,}3$. $\dfrac{AB}{AB} = 0{,}3 \cdot 0{,}3 = 9\%$. Con số $4\%$ là $(0{,}2)^2$, tức nhầm $AB$ thành giao tử hoán vị.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Lai phân tích ruồi cái thân xám, cánh dài dị hợp hai cặp gene thu được 412 con thân xám, cánh dài; 408 con thân đen, cánh cụt; 92 con thân xám, cánh cụt; 88 con thân đen, cánh dài. Tần số hoán vị gene là bao nhiêu phần trăm?`,
      answer: "18",
      steps: [
        r`Tổng số con: $412 + 408 + 92 + 88 = 1000$.`,
        r`Hai nhóm ít là con sinh ra từ giao tử hoán vị: $92 + 88 = 180$.`,
        r`$f = \dfrac{180}{1000} = 18\%$. Đáp số: $18$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài thực vật, mỗi gene quy định một tính trạng, trội hoàn toàn. Cho phép lai $\dfrac{Ab}{aB} \times \dfrac{Ab}{aB}$, hoán vị gene xảy ra ở cả hai giới với tần số $20\%$. Cây mang hai tính trạng trội chiếm bao nhiêu phần trăm?`,
      answer: "51",
      steps: [
        r`$\dfrac{Ab}{aB}$: $ab$ là giao tử hoán vị, $ab = \dfrac{0{,}2}{2} = 0{,}1$.`,
        r`$aabb = 0{,}1 \cdot 0{,}1 = 0{,}01$.`,
        r`$A\text{-}B\text{-} = 0{,}5 + 0{,}01 = 0{,}51 = 51\%$. Đáp số: $51$.`,
      ],
    },
  ],
};

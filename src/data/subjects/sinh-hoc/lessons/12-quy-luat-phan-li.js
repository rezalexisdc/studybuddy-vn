// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Thí nghiệm của Mendel và quy luật phân li.
const r = String.raw;

const punnett = `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle">
<text x="150" y="18" font-weight="bold">F1 (Aa) × F1 (Aa)</text>
<text x="40" y="44" font-size="12">Giao tử</text>
<text x="135" y="44">1/2 A</text><text x="235" y="44">1/2 a</text>
<text x="40" y="100">1/2 A</text><text x="40" y="180">1/2 a</text>
</g>
<g fill="none" stroke-width="1.3">
<rect x="85" y="56" width="200" height="160"/>
<line x1="185" y1="56" x2="185" y2="216"/><line x1="85" y1="136" x2="285" y2="136"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="135" y="94">AA</text><text x="135" y="114" font-size="11">vàng</text>
<text x="235" y="94">Aa</text><text x="235" y="114" font-size="11">vàng</text>
<text x="135" y="174">Aa</text><text x="135" y="194" font-size="11">vàng</text>
<text x="235" y="174">aa</text><text x="235" y="194" font-size="11">xanh</text>
</g>
</svg>`;

export default {
  title: "Thí nghiệm của Mendel và quy luật phân li",
  goals: [
    r`Trình bày được phương pháp nghiên cứu di truyền của Mendel (phân tích các thế hệ lai).`,
    r`Phát biểu được quy luật phân li và giải thích bằng sự phân li của cặp nhiễm sắc thể tương đồng trong giảm phân.`,
    r`Dùng được lai phân tích để kiểm tra kiểu gene và giải được bài tập lai một tính trạng.`,
  ],
  blocks: [
    { type: "heading", text: "Phương pháp của Mendel" },
    {
      type: "text",
      text: r`Gregor Mendel làm thí nghiệm trên đậu Hà Lan vì cây này tự thụ phấn nghiêm ngặt, dễ tạo dòng thuần, vòng đời ngắn và có nhiều tính trạng tương phản dễ nhận (hạt vàng / xanh, hoa tím / trắng...). Cách làm của ông gọi là phương pháp phân tích các thế hệ lai:`,
    },
    {
      type: "list",
      items: [
        r`Tạo các dòng thuần chủng về từng tính trạng bằng cách cho tự thụ phấn qua nhiều thế hệ.`,
        r`Lai các dòng thuần khác nhau về một (hoặc vài) tính trạng tương phản, rồi theo dõi riêng từng tính trạng ở $F_1$, $F_2$, $F_3$.`,
        r`Đếm số lượng lớn cá thể và dùng xác suất thống kê để tìm quy luật.`,
        r`Dùng lai phân tích để kiểm tra giả thuyết.`,
      ],
    },
    { type: "heading", text: "Thí nghiệm lai một tính trạng" },
    {
      type: "text",
      text: r`Mendel lai cây đậu hạt vàng thuần chủng với cây hạt xanh thuần chủng. $F_1$ toàn hạt vàng. Cho $F_1$ tự thụ phấn, $F_2$ có cả hạt vàng và hạt xanh với tỉ lệ xấp xỉ $3$ vàng $: 1$ xanh. Cho từng cây $F_2$ tự thụ, ông thấy: cây hạt xanh chỉ cho hạt xanh; trong các cây hạt vàng, $\dfrac{1}{3}$ chỉ cho hạt vàng, $\dfrac{2}{3}$ cho cả vàng và xanh theo tỉ lệ $3 : 1$. Vậy tỉ lệ $3 : 1$ ở kiểu hình thực chất là $1 : 2 : 1$ ở kiểu gene.`,
    },
    {
      type: "text",
      text: r`Mendel giải thích bằng "nhân tố di truyền" (ngày nay gọi là gene): mỗi tính trạng do một cặp nhân tố quy định, một từ bố, một từ mẹ. Các nhân tố không hoà trộn vào nhau. Khi tạo giao tử, mỗi giao tử chỉ nhận một nhân tố của cặp.`,
    },
    {
      type: "figure",
      svg: punnett,
      caption: r`Sơ đồ lai $F_1 \times F_1$: mỗi bên cho 2 loại giao tử bằng nhau, tạo $F_2$ gồm $1AA : 2Aa : 1aa$, tức 3 vàng : 1 xanh.`,
    },
    {
      type: "key",
      title: "Quy luật phân li",
      text: r`Mỗi tính trạng do một cặp allele quy định, một có nguồn gốc từ bố, một từ mẹ. Khi giảm phân tạo giao tử, hai allele của cặp phân li đồng đều về các giao tử, nên mỗi giao tử chỉ chứa một allele của cặp: cơ thể $Aa$ cho $\dfrac{1}{2}A : \dfrac{1}{2}a$.`,
    },
    { type: "heading", text: "Cơ sở tế bào học" },
    {
      type: "text",
      text: r`Trong tế bào lưỡng bội, nhiễm sắc thể tồn tại thành từng cặp tương đồng, và gene nằm trên nhiễm sắc thể. Allele $A$ nằm trên một chiếc, allele $a$ nằm ở vị trí tương ứng trên chiếc kia. Ở giảm phân I, hai chiếc của cặp tương đồng tách nhau đi về hai cực, nên hai allele cũng tách nhau. Kết quả: một nửa số giao tử mang $A$, một nửa mang $a$. Khi thụ tinh, giao tử kết hợp ngẫu nhiên, cặp allele được khôi phục ở hợp tử.`,
    },
    { type: "heading", text: "Lai phân tích và các kiểu trội" },
    {
      type: "key",
      title: "Lai phân tích",
      text: r`Lai cơ thể mang tính trạng trội cần kiểm tra kiểu gene với cơ thể mang tính trạng lặn ($aa$). Đời con đồng tính trội thì cơ thể đem lai là $AA$; đời con phân li $1$ trội $: 1$ lặn thì cơ thể đem lai là $Aa$.`,
    },
    {
      type: "table",
      table: {
        head: ["Kiểu trội", r`Kiểu hình $F_1$ ($Aa$)`, r`Tỉ lệ kiểu hình $F_2$`],
        rows: [
          ["Trội hoàn toàn", "Giống bố hoặc mẹ mang tính trạng trội", r`$3 : 1$`],
          ["Trội không hoàn toàn", "Trung gian (ví dụ hoa hồng giữa đỏ và trắng)", r`$1 : 2 : 1$, trùng với tỉ lệ kiểu gene`],
          ["Đồng trội", r`Biểu hiện cả hai allele (ví dụ nhóm máu $AB$)`, r`$1 : 2 : 1$`],
        ],
      },
    },
    {
      type: "example",
      q: r`Ở một loài thực vật, allele $A$ (hoa đỏ) trội hoàn toàn so với $a$ (hoa trắng). Cho cây hoa đỏ $F_1$ ($Aa$) tự thụ phấn được $F_2$. Lấy ngẫu nhiên một cây hoa đỏ ở $F_2$, xác suất để cây đó thuần chủng là bao nhiêu? Lấy ngẫu nhiên 2 cây hoa đỏ ở $F_2$, xác suất để cả hai đều thuần chủng là bao nhiêu?`,
      steps: [
        r`$Aa \times Aa$ cho $F_2$: $\dfrac{1}{4}AA : \dfrac{2}{4}Aa : \dfrac{1}{4}aa$.`,
        r`Cây hoa đỏ gồm $AA$ và $Aa$, theo tỉ lệ $1 : 2$.`,
        r`Trong số cây hoa đỏ, cây thuần chủng $AA$ chiếm $\dfrac{1}{1 + 2} = \dfrac{1}{3}$.`,
        r`Hai cây được lấy độc lập, nên xác suất cả hai đều $AA$ là $\dfrac{1}{3} \cdot \dfrac{1}{3} = \dfrac{1}{9}$.`,
        r`Đáp số: $\dfrac{1}{3}$ và $\dfrac{1}{9}$.`,
      ],
    },
    {
      type: "example",
      q: r`Ở hoa phấn, allele $A$ (hoa đỏ) trội không hoàn toàn so với $a$ (hoa trắng); $Aa$ cho hoa hồng. Cho cây hoa hồng lai với cây hoa đỏ. Tỉ lệ kiểu hình ở đời con là gì?`,
      steps: [
        r`Hoa hồng là $Aa$, hoa đỏ là $AA$. Phép lai $Aa \times AA$.`,
        r`$Aa$ cho $\dfrac{1}{2}A : \dfrac{1}{2}a$; $AA$ chỉ cho $A$.`,
        r`Đời con: $\dfrac{1}{2}AA : \dfrac{1}{2}Aa$.`,
        r`Trội không hoàn toàn nên mỗi kiểu gene một kiểu hình: $1$ đỏ $: 1$ hồng.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Quy luật phân li nói về sự phân li của các allele khi tạo giao tử, không phải "đời con phân li $3 : 1$". Tỉ lệ $3 : 1$ chỉ là hệ quả khi trội hoàn toàn và lai $Aa \times Aa$.`,
        r`Tỉ lệ Mendel là tỉ lệ lí thuyết, chỉ đúng khi số cá thể đủ lớn, các giao tử có sức sống như nhau và các hợp tử có sức sống như nhau.`,
        r`"Trong số cây hoa đỏ" thì mẫu số là số cây hoa đỏ ($\dfrac{3}{4}$), không phải toàn bộ $F_2$.`,
        r`Ở trội không hoàn toàn, nhìn kiểu hình là biết kiểu gene, không cần lai phân tích.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Mendel, cơ sở tế bào học của quy luật phân li là`,
      options: [
        r`sự nhân đôi của nhiễm sắc thể ở kì trung gian.`,
        r`sự phân li của cặp nhiễm sắc thể tương đồng trong giảm phân.`,
        r`sự trao đổi chéo giữa hai chiếc của cặp nhiễm sắc thể tương đồng.`,
        r`sự tiếp hợp của các nhiễm sắc thể ở kì đầu giảm phân I.`,
      ],
      answer: 1,
      explain: r`Hai allele của một gene nằm trên hai chiếc của cặp nhiễm sắc thể tương đồng. Hai chiếc này phân li về hai giao tử khác nhau ở giảm phân I, nên mỗi giao tử chỉ mang một allele. (Mendel chưa biết đến nhiễm sắc thể; cơ sở tế bào học được giải thích sau này.)`,
    },
    {
      kind: "choice",
      q: r`Ở đậu Hà Lan, allele $A$ (hạt vàng) trội hoàn toàn so với $a$ (hạt xanh). Phép lai nào sau đây cho đời con có tỉ lệ kiểu hình $1$ hạt vàng $: 1$ hạt xanh?`,
      options: [r`$AA \times aa$.`, r`$Aa \times Aa$.`, r`$AA \times Aa$.`, r`$Aa \times aa$.`],
      answer: 3,
      explain: r`$Aa \times aa$ cho $\dfrac{1}{2}Aa$ (vàng) $: \dfrac{1}{2}aa$ (xanh). Đây chính là kết quả lai phân tích một cơ thể dị hợp.`,
    },
    {
      kind: "tf",
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp). Cho cây $Aa$ tự thụ phấn được $F_1$.`,
      statements: [
        {
          text: r`$F_1$ có 3 loại kiểu gene và 2 loại kiểu hình.`,
          answer: true,
          explain: r`$F_1$: $1AA : 2Aa : 1aa$, gồm 3 kiểu gene; kiểu hình là thân cao ($AA$, $Aa$) và thân thấp ($aa$).`,
        },
        {
          text: r`Trong số các cây thân cao ở $F_1$, cây dị hợp chiếm $\dfrac{1}{2}$.`,
          answer: false,
          explain: r`Cây thân cao gồm $1AA : 2Aa$, nên cây dị hợp chiếm $\dfrac{2}{3}$.`,
        },
        {
          text: r`Lai phân tích một cây thân cao bất kì ở $F_1$ có thể cho đời con toàn thân cao.`,
          answer: true,
          explain: r`Nếu cây được chọn là $AA$ thì $AA \times aa$ cho toàn $Aa$, thân cao.`,
        },
        {
          text: r`Cho tất cả các cây thân cao ở $F_1$ tự thụ phấn, tỉ lệ cây thân thấp ở đời sau là $\dfrac{1}{4}$.`,
          answer: false,
          steps: [
            r`Cây thân cao: $\dfrac{1}{3}AA$ và $\dfrac{2}{3}Aa$.`,
            r`$AA$ tự thụ không cho thân thấp; $Aa$ tự thụ cho $\dfrac{1}{4}aa$.`,
            r`Thân thấp $= \dfrac{2}{3} \cdot \dfrac{1}{4} = \dfrac{1}{6}$, không phải $\dfrac{1}{4}$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài thực vật, allele $A$ (hoa đỏ) trội hoàn toàn so với $a$ (hoa trắng). Cho cây $Aa$ tự thụ phấn được $F_1$. Lấy ngẫu nhiên 3 cây hoa đỏ ở $F_1$. Xác suất để trong 3 cây đó có đúng 1 cây thuần chủng là bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,44",
      steps: [
        r`Trong số cây hoa đỏ ở $F_1$: $\dfrac{1}{3}AA$, $\dfrac{2}{3}Aa$.`,
        r`Chọn 1 trong 3 cây là $AA$: có $3$ cách.`,
        r`Mỗi cách có xác suất $\dfrac{1}{3} \cdot \dfrac{2}{3} \cdot \dfrac{2}{3} = \dfrac{4}{27}$.`,
        r`Xác suất $= 3 \cdot \dfrac{4}{27} = \dfrac{12}{27} = \dfrac{4}{9} \approx 0{,}44$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở hoa phấn, allele $A$ (hoa đỏ) trội không hoàn toàn so với $a$ (hoa trắng); $Aa$ cho hoa hồng. Cho các cây hoa hồng tự thụ phấn qua 2 thế hệ liên tiếp. Ở thế hệ thứ hai, cây hoa hồng chiếm bao nhiêu phần trăm?`,
      answer: "25",
      steps: [
        r`Thế hệ 1: $Aa$ tự thụ cho $\dfrac{1}{4}AA : \dfrac{1}{2}Aa : \dfrac{1}{4}aa$.`,
        r`Ở thế hệ 2, chỉ các cây $Aa$ mới cho con $Aa$; mỗi cây $Aa$ tự thụ cho $\dfrac{1}{2}Aa$.`,
        r`Tỉ lệ $Aa$ ở thế hệ 2 $= \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4}$.`,
        r`Hoa hồng ($Aa$) chiếm $25\%$. Đáp số: $25$.`,
      ],
    },
  ],
};

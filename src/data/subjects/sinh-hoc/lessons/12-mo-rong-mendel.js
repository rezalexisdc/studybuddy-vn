// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Mở rộng học thuyết Mendel: tương tác gene và gene đa hiệu.
const r = String.raw;

const pathway = `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3"><rect x="6" y="104" width="88" height="46" rx="8"/><rect x="136" y="104" width="88" height="46" rx="8"/><rect x="266" y="104" width="88" height="46" rx="8" stroke-width="2.5"/></g>
<g stroke="none" text-anchor="middle">
<text x="50" y="123">Tiền chất</text><text x="50" y="140">(trắng)</text>
<text x="180" y="123">Chất trung gian</text><text x="180" y="140">(trắng)</text>
<text x="310" y="123" font-weight="bold">Sắc tố đỏ</text><text x="310" y="140">(hoa đỏ)</text>
<text x="115" y="18" font-weight="bold">Allele A</text><text x="245" y="18" font-weight="bold">Allele B</text>
<text x="115" y="62">Enzyme A</text><text x="245" y="62">Enzyme B</text>
</g>
<g stroke-width="1.3"><line x1="115" y1="24" x2="115" y2="40"/><line x1="245" y1="24" x2="245" y2="40"/><line x1="115" y1="68" x2="115" y2="112"/><line x1="245" y1="68" x2="245" y2="112"/><line x1="96" y1="127" x2="126" y2="127"/><line x1="226" y1="127" x2="256" y2="127"/></g>
<g stroke="none"><path d="M115 48 l-5 -9 h10 z"/><path d="M245 48 l-5 -9 h10 z"/><path d="M115 121 l-5 -9 h10 z"/><path d="M245 121 l-5 -9 h10 z"/><path d="M134 127 l-9 -5 v10 z"/><path d="M264 127 l-9 -5 v10 z"/></g>
</svg>`;

export default {
  title: "Mở rộng học thuyết Mendel: tương tác gene và gene đa hiệu",
  goals: [
    r`Phân biệt được trội không hoàn toàn, đồng trội và gene đa allele; xác định được nhóm máu ABO của con từ kiểu gene của bố mẹ.`,
    r`Giải thích được tương tác bổ sung (tỉ lệ $9 : 7$, $9 : 6 : 1$) và tương tác cộng gộp, tính được tỉ lệ kiểu hình ở đời con.`,
    r`Nêu được thế nào là gene đa hiệu và cho được ví dụ.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần mở rộng học thuyết Mendel?" },
    {
      type: "text",
      text: r`Trong thí nghiệm của Mendel, mỗi gene quy định một tính trạng, mỗi gene có hai allele và allele trội lấn át hoàn toàn allele lặn. Thực tế phong phú hơn: hai allele có thể cùng biểu hiện, một gene có thể có nhiều allele, nhiều gene có thể cùng quy định một tính trạng, và một gene có thể ảnh hưởng đến nhiều tính trạng.`,
    },
    {
      type: "text",
      text: r`Điều quan trọng: trong mọi trường hợp dưới đây, các allele vẫn phân li trong giảm phân đúng như Mendel mô tả. Tỉ lệ kiểu gene không đổi. Chỉ có cách kiểu gene biểu hiện thành kiểu hình là khác đi.`,
    },
    { type: "heading", text: "Tương tác giữa các allele của cùng một gene" },
    {
      type: "text",
      text: r`Trội không hoàn toàn: cơ thể dị hợp có kiểu hình trung gian giữa hai kiểu đồng hợp. Ở cây hoa mõm chó, lai cây hoa đỏ ($AA$) với cây hoa trắng ($aa$) được $F_1$ toàn hoa hồng ($Aa$). $F_1$ tự thụ phấn cho $F_2$: 1 đỏ : 2 hồng : 1 trắng. Tỉ lệ kiểu hình trùng với tỉ lệ kiểu gene $1 : 2 : 1$, vì mỗi kiểu gene có một kiểu hình riêng.`,
    },
    {
      type: "text",
      text: r`Đồng trội: cả hai allele đều biểu hiện đầy đủ ở cơ thể dị hợp. Gene đa allele: trong quần thể, một gene có từ ba allele trở lên (mỗi cá thể lưỡng bội vẫn chỉ mang hai allele). Nhóm máu ABO ở người là ví dụ cho cả hai hiện tượng. Gene quy định nhóm máu có ba allele $I^A$, $I^B$, $I^O$. Hai allele $I^A$ và $I^B$ đồng trội với nhau và đều trội hoàn toàn so với $I^O$.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm máu", "Kiểu gene", "Kháng nguyên trên hồng cầu"],
        rows: [
          ["A", r`$I^AI^A$ hoặc $I^AI^O$`, "A"],
          ["B", r`$I^BI^B$ hoặc $I^BI^O$`, "B"],
          ["AB", r`$I^AI^B$`, "A và B"],
          ["O", r`$I^OI^O$`, "Không có A, không có B"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhóm máu ABO: 3 allele, 6 kiểu gene, 4 kiểu hình",
      text: r`Người nhóm máu O luôn có kiểu gene $I^OI^O$, nên cả bố và mẹ đều phải mang $I^O$. Người nhóm máu AB luôn là $I^AI^B$. Người nhóm máu A hoặc B có thể đồng hợp hoặc dị hợp: phải dựa vào bố mẹ hoặc con để biết.`,
    },
    { type: "heading", text: "Tương tác bổ sung giữa các gene không allele" },
    {
      type: "text",
      text: r`Gene không tương tác trực tiếp với nhau. Thứ tương tác là sản phẩm của chúng (các enzyme, protein). Nhiều tính trạng được tạo ra qua một chuỗi phản ứng gồm nhiều bước, mỗi bước cần một enzyme do một gene quy định. Thiếu một enzyme bất kì thì chuỗi phản ứng dừng lại.`,
    },
    {
      type: "figure",
      svg: pathway,
      caption: r`Mô hình giải thích tỉ lệ $9 : 7$. Phải có cả enzyme A và enzyme B thì sắc tố đỏ mới được tạo ra. Allele lặn $a$, $b$ không tạo được enzyme có hoạt tính.`,
    },
    {
      type: "text",
      text: r`Ở đậu thơm, lai hai dòng hoa trắng thuần chủng $AAbb \times aaBB$ lại được $F_1$ toàn hoa đỏ ($AaBb$). $F_1$ tự thụ phấn cho $F_2$: 9 đỏ : 7 trắng. Giải thích: hai cặp gene phân li độc lập nên $F_2$ vẫn là $9A\text{-}B\text{-} : 3A\text{-}bb : 3aaB\text{-} : 1aabb$. Chỉ nhóm $A\text{-}B\text{-}$ có đủ hai enzyme nên hoa đỏ. Ba nhóm còn lại đều thiếu ít nhất một enzyme nên đều hoa trắng: $3 + 3 + 1 = 7$.`,
    },
    {
      type: "text",
      text: r`Ở bí ngô, hình dạng quả cũng do hai cặp gene tương tác bổ sung nhưng cho ba kiểu hình. Có cả $A$ và $B$: quả dẹt. Chỉ có một trong hai loại allele trội ($A\text{-}bb$ hoặc $aaB\text{-}$): quả tròn. Không có allele trội nào ($aabb$): quả dài. Vì vậy $AaBb \times AaBb$ cho 9 dẹt : 6 tròn : 1 dài.`,
    },
    {
      type: "key",
      title: "Tương tác bổ sung",
      text: r`Các allele trội của hai (hoặc nhiều) gene không allele khi cùng có mặt trong kiểu gene sẽ cho một kiểu hình mới, khác với khi chỉ có một loại allele trội. Dấu hiệu: $F_2$ của phép lai $AaBb \times AaBb$ có 16 tổ hợp nhưng tỉ lệ kiểu hình là biến dạng của $9 : 3 : 3 : 1$, như $9 : 7$ hoặc $9 : 6 : 1$.`,
    },
    {
      type: "example",
      q: r`Ở một loài thực vật, màu hoa do hai cặp gene phân li độc lập quy định. Kiểu gene có cả allele trội $A$ và $B$ cho hoa đỏ, các kiểu gene còn lại cho hoa trắng. Cho cây hoa đỏ $AaBb$ lai với cây hoa trắng $Aabb$. Tính tỉ lệ kiểu hình ở đời con.`,
      steps: [
        r`Tách từng cặp gene: $Aa \times Aa$ và $Bb \times bb$.`,
        r`$Aa \times Aa$ cho $\dfrac{3}{4}A\text{-} : \dfrac{1}{4}aa$. $Bb \times bb$ cho $\dfrac{1}{2}B\text{-} : \dfrac{1}{2}bb$.`,
        r`Hoa đỏ phải có cả $A$ và $B$: $\dfrac{3}{4} \cdot \dfrac{1}{2} = \dfrac{3}{8}$.`,
        r`Hoa trắng là tất cả phần còn lại: $1 - \dfrac{3}{8} = \dfrac{5}{8}$.`,
        r`Vậy đời con có tỉ lệ 3 hoa đỏ : 5 hoa trắng.`,
      ],
    },
    { type: "heading", text: "Tương tác cộng gộp" },
    {
      type: "text",
      text: r`Ở tương tác cộng gộp, mỗi allele trội (thuộc bất kì gene nào trong nhóm) đều góp một phần như nhau vào sự biểu hiện của tính trạng. Kiểu hình phụ thuộc vào số allele trội có trong kiểu gene, không phụ thuộc đó là allele của gene nào. Càng nhiều allele trội, tính trạng biểu hiện càng mạnh.`,
    },
    {
      type: "text",
      text: r`Màu da người là ví dụ quen thuộc: nhiều gene cùng chi phối lượng sắc tố melanin, người mang càng nhiều allele trội thì da càng sẫm màu. Với hai cặp gene, $AaBb \times AaBb$ cho các nhóm có 4, 3, 2, 1, 0 allele trội theo tỉ lệ $1 : 4 : 6 : 4 : 1$. Loại trung bình nhiều nhất, hai loại cực đoan ít nhất.`,
    },
    {
      type: "text",
      text: r`Các tính trạng số lượng như chiều cao, khối lượng, năng suất, sản lượng sữa thường do nhiều gene tương tác cộng gộp quy định. Càng nhiều gene tham gia thì càng nhiều mức kiểu hình và các mức càng sát nhau. Những tính trạng này cũng chịu ảnh hưởng nhiều của môi trường.`,
    },
    {
      type: "key",
      title: "Đếm allele trội trong tương tác cộng gộp",
      text: r`Với $n$ cặp gene dị hợp tự thụ phấn (hoặc giao phối với nhau), đời con có $2n + 1$ mức kiểu hình, ứng với $0, 1, 2, \ldots, 2n$ allele trội. Tỉ lệ kiểu gene có đúng $k$ allele trội là $\dfrac{C_{2n}^{k}}{4^n}$.`,
    },
    {
      type: "example",
      q: r`Ở một loài thực vật, chiều cao cây do ba cặp gene $A, a$; $B, b$; $D, d$ phân li độc lập, tương tác cộng gộp quy định. Cây $aabbdd$ cao $100$ cm, cứ thêm một allele trội thì cây cao thêm $5$ cm. Cho cây $AaBbDd$ tự thụ phấn. Theo lí thuyết, cây cao $115$ cm chiếm tỉ lệ bao nhiêu ở đời con?`,
      steps: [
        r`Cây cao $115$ cm cao hơn cây thấp nhất $15$ cm, tức là có $15 : 5 = 3$ allele trội.`,
        r`Cây $AaBbDd$ có 3 cặp gene dị hợp. Mỗi cây con nhận 6 allele (3 từ bố, 3 từ mẹ), mỗi allele có xác suất $\dfrac{1}{2}$ là allele trội.`,
        r`Tổng số tổ hợp giao tử: $2^3 \cdot 2^3 = 64$.`,
        r`Số tổ hợp có đúng 3 allele trội trong 6 vị trí: $C_6^3 = 20$.`,
        r`Tỉ lệ cây cao $115$ cm $= \dfrac{20}{64} = \dfrac{5}{16}$.`,
      ],
    },
    { type: "heading", text: "Gene đa hiệu" },
    {
      type: "text",
      text: r`Gene đa hiệu là một gene mà sản phẩm của nó ảnh hưởng đến nhiều tính trạng khác nhau. Lí do: một protein có thể tham gia vào nhiều quá trình hoặc có mặt ở nhiều loại tế bào, nên khi gene thay đổi thì nhiều tính trạng cùng thay đổi theo.`,
    },
    {
      type: "list",
      items: [
        r`Ở người, đột biến ở gene mã hoá chuỗi $\beta$-globin tạo hemoglobin HbS làm hồng cầu có hình lưỡi liềm. Hồng cầu dễ vỡ gây thiếu máu, dễ làm tắc mạch máu nhỏ, từ đó gây đau, tổn thương tim, não, thận, lách. Một gene, rất nhiều biểu hiện.`,
        r`Ở đậu Hà Lan, Mendel nhận thấy cây hoa tím luôn có hạt màu nâu và nách lá có chấm đen; cây hoa trắng luôn có hạt màu nhạt và nách lá không có chấm.`,
      ],
    },
    {
      type: "key",
      title: "Phân biệt tương tác gene và gene đa hiệu",
      text: r`Tương tác gene: nhiều gene cùng quy định một tính trạng. Gene đa hiệu: một gene chi phối nhiều tính trạng. Vì vậy quan hệ giữa gene và tính trạng không phải lúc nào cũng là "một gene, một tính trạng".`,
    },
    { type: "heading", text: "Bảng nhận dạng nhanh và những chỗ dễ nhầm" },
    {
      type: "table",
      table: {
        head: ["Hiện tượng", "Phép lai", "Tỉ lệ kiểu hình đời con"],
        rows: [
          ["Trội hoàn toàn", r`$Aa \times Aa$`, r`$3 : 1$`],
          ["Trội không hoàn toàn", r`$Aa \times Aa$`, r`$1 : 2 : 1$`],
          ["Mỗi gene một tính trạng", r`$AaBb \times AaBb$`, r`$9 : 3 : 3 : 1$`],
          ["Bổ sung, hai kiểu hình", r`$AaBb \times AaBb$`, r`$9 : 7$`],
          ["Bổ sung, ba kiểu hình", r`$AaBb \times AaBb$`, r`$9 : 6 : 1$`],
          ["Cộng gộp, hai cặp gene", r`$AaBb \times AaBb$`, r`$1 : 4 : 6 : 4 : 1$`],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Tỉ lệ $9 : 7$ hay $9 : 6 : 1$ không có nghĩa là các gene "phá vỡ" quy luật Mendel. Hai cặp gene vẫn phân li độc lập, đời con vẫn có 16 tổ hợp và 9 kiểu gene.`,
        r`Đề cho một tính trạng nhưng đời con có 16 tổ hợp (tổng tỉ lệ bằng 16): nghĩ ngay đến hai cặp gene tương tác.`,
        r`Lai phân tích cây $AaBb$: kiểu $9 : 7$ cho 1 đỏ : 3 trắng; kiểu $9 : 6 : 1$ cho 1 dẹt : 2 tròn : 1 dài. Không phải $1 : 1 : 1 : 1$.`,
        r`Gene đa allele: quần thể có nhiều allele, nhưng mỗi người chỉ mang hai allele của gene đó.`,
        r`Trội không hoàn toàn khác đồng trội. Trội không hoàn toàn cho kiểu hình trung gian (hồng). Đồng trội cho cả hai kiểu hình cùng lúc (nhóm máu AB có cả kháng nguyên A và B).`,
      ],
    },
    {
      type: "text",
      text: r`Đề thi tốt nghiệp thường hỏi: xác định nhóm máu của con hoặc kiểu gene của bố mẹ, nhận ra kiểu tương tác từ tỉ lệ đời con, tính tỉ lệ một kiểu hình khi biết quy ước gene, và đếm số allele trội trong bài cộng gộp.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở một loài hoa, allele $A$ quy định hoa đỏ trội không hoàn toàn so với allele $a$ quy định hoa trắng, kiểu gene $Aa$ cho hoa hồng. Cho cây hoa hồng lai với cây hoa trắng, tỉ lệ kiểu hình ở đời con là`,
      options: [r`1 đỏ : 2 hồng : 1 trắng.`, r`1 hồng : 1 trắng.`, r`3 hồng : 1 trắng.`, r`$100\%$ hoa hồng.`],
      answer: 1,
      explain: r`$Aa \times aa$ cho $\dfrac{1}{2}Aa : \dfrac{1}{2}aa$, tức 1 hồng : 1 trắng. Tỉ lệ 1 đỏ : 2 hồng : 1 trắng là của phép lai hồng $\times$ hồng.`,
    },
    {
      kind: "choice",
      q: r`Một người bố nhóm máu A và một người mẹ nhóm máu B sinh con đầu lòng nhóm máu O. Kiểu gene của bố và mẹ lần lượt là`,
      options: [r`$I^AI^A$ và $I^BI^O$.`, r`$I^AI^O$ và $I^BI^B$.`, r`$I^AI^A$ và $I^BI^B$.`, r`$I^AI^O$ và $I^BI^O$.`],
      answer: 3,
      explain: r`Con nhóm máu O có kiểu gene $I^OI^O$, nhận một $I^O$ từ bố và một $I^O$ từ mẹ. Vậy bố nhóm máu A phải là $I^AI^O$, mẹ nhóm máu B phải là $I^BI^O$.`,
    },
    {
      kind: "choice",
      q: r`Ở người, một đột biến ở gene mã hoá chuỗi $\beta$-globin làm hồng cầu có hình lưỡi liềm, kéo theo thiếu máu, tắc mạch, tổn thương nhiều cơ quan. Đây là ví dụ về`,
      options: [r`tương tác bổ sung.`, r`tương tác cộng gộp.`, r`gene đa hiệu.`, r`gene đa allele.`],
      answer: 2,
      explain: r`Chỉ một gene thay đổi nhưng nhiều tính trạng cùng bị ảnh hưởng: đó là gene đa hiệu. Tương tác bổ sung và cộng gộp là nhiều gene cùng quy định một tính trạng. Gene đa allele là một gene có từ ba allele trở lên trong quần thể.`,
    },
    {
      kind: "tf",
      q: r`Ở bí ngô, hình dạng quả do hai cặp gene phân li độc lập quy định: kiểu gene có cả $A$ và $B$ cho quả dẹt; chỉ có $A$ hoặc chỉ có $B$ cho quả tròn; không có allele trội nào cho quả dài. Cho cây $AaBb$ tự thụ phấn được $F_1$.`,
      statements: [
        {
          text: r`Các cây quả tròn ở $F_1$ có 2 loại kiểu gene.`,
          answer: false,
          explain: r`Quả tròn gồm $A\text{-}bb$ ($AAbb$, $Aabb$) và $aaB\text{-}$ ($aaBB$, $aaBb$): có 4 loại kiểu gene.`,
        },
        {
          text: r`Cây quả dẹt chiếm $\dfrac{9}{16}$ số cây $F_1$.`,
          answer: true,
          explain: r`Quả dẹt là $A\text{-}B\text{-}$ $= \dfrac{3}{4} \cdot \dfrac{3}{4} = \dfrac{9}{16}$.`,
        },
        {
          text: r`Trong số các cây quả tròn ở $F_1$, cây thuần chủng chiếm $\dfrac{1}{3}$.`,
          answer: true,
          steps: [
            r`Quả tròn chiếm $\dfrac{6}{16}$, gồm $1AAbb : 2Aabb : 1aaBB : 2aaBb$.`,
            r`Cây thuần chủng là $AAbb$ và $aaBB$: $\dfrac{2}{16}$.`,
            r`Tỉ lệ trong số cây quả tròn: $\dfrac{2}{6} = \dfrac{1}{3}$.`,
          ],
        },
        {
          text: r`Cho cây $AaBb$ lai phân tích, đời con có 4 loại kiểu hình với tỉ lệ $1 : 1 : 1 : 1$.`,
          answer: false,
          explain: r`$AaBb \times aabb$ cho $1AaBb : 1Aabb : 1aaBb : 1aabb$. Hai kiểu gene $Aabb$ và $aaBb$ đều cho quả tròn, nên tỉ lệ kiểu hình là 1 dẹt : 2 tròn : 1 dài.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài thực vật, kiểu gene có cả allele trội $A$ và $B$ cho hoa đỏ, các kiểu gene còn lại cho hoa trắng; hai cặp gene phân li độc lập. Cho cây $AaBb$ tự thụ phấn được $F_1$. Trong số các cây hoa trắng ở $F_1$, cây thuần chủng chiếm tỉ lệ bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,43",
      steps: [
        r`$F_1$ có $9A\text{-}B\text{-}$ (đỏ) : $3A\text{-}bb : 3aaB\text{-} : 1aabb$ (trắng). Hoa trắng chiếm $\dfrac{7}{16}$.`,
        r`Các cây hoa trắng thuần chủng: $AAbb$, $aaBB$, $aabb$, mỗi loại $\dfrac{1}{16}$, tổng $\dfrac{3}{16}$.`,
        r`Tỉ lệ trong số cây hoa trắng: $\dfrac{3}{16} : \dfrac{7}{16} = \dfrac{3}{7}$.`,
        r`$\dfrac{3}{7} \approx 0{,}43$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài cây, khối lượng quả do hai cặp gene $A, a$ và $B, b$ phân li độc lập, tương tác cộng gộp quy định. Cây $aabb$ có quả nặng $100$ g, cứ thêm một allele trội thì quả nặng thêm $10$ g. Cho cây $AaBb$ lai với cây $Aabb$. Theo lí thuyết, cây có quả nặng $120$ g chiếm bao nhiêu phần trăm ở đời con?`,
      answer: "37,5",
      steps: [
        r`Quả nặng $120$ g ứng với $(120 - 100) : 10 = 2$ allele trội.`,
        r`Cây $Aabb$ luôn cho $b$. Vậy cây con có 2 allele trội thuộc một trong hai trường hợp: $AAbb$ hoặc $AaBb$.`,
        r`$AAbb$: $\dfrac{1}{4}$ (từ $Aa \times Aa$) $\cdot$ $\dfrac{1}{2}$ (từ $Bb \times bb$) $= \dfrac{1}{8}$.`,
        r`$AaBb$: $\dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4}$.`,
        r`Tổng: $\dfrac{1}{8} + \dfrac{1}{4} = \dfrac{3}{8} = 37{,}5\%$. Đáp số: $37{,}5$.`,
      ],
    },
  ],
};

// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Quy luật phân li độc lập.
const r = String.raw;

const metaphase = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="92" y="16">Cách xếp 1</text><text x="268" y="16">Cách xếp 2</text></g>
<g fill="none" stroke-width="1.2"><rect x="12" y="26" width="160" height="118" rx="10"/><rect x="188" y="26" width="160" height="118" rx="10"/></g>
<g stroke-width="0.8" stroke-dasharray="4 3" opacity="0.6"><line x1="92" y1="32" x2="92" y2="138"/><line x1="268" y1="32" x2="268" y2="138"/></g>
<g stroke="none">
<rect x="50" y="44" width="30" height="34" rx="6"/><rect x="104" y="44" width="30" height="34" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="56" y="98" width="24" height="24" rx="6"/><rect x="104" y="98" width="24" height="24" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="226" y="44" width="30" height="34" rx="6"/><rect x="280" y="44" width="30" height="34" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="232" y="98" width="24" height="24" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="280" y="98" width="24" height="24" rx="6"/>
</g>
<g stroke="none" font-size="13" text-anchor="middle">
<text x="34" y="66">A</text><text x="150" y="66">a</text><text x="34" y="115">B</text><text x="150" y="115">b</text>
<text x="210" y="66">A</text><text x="326" y="66">a</text><text x="210" y="115">b</text><text x="326" y="115">B</text>
</g>
<g stroke-width="1.2"><line x1="92" y1="148" x2="92" y2="170"/><line x1="268" y1="148" x2="268" y2="170"/></g>
<g stroke="none"><path d="M92 178 l-5 -9 h10 z"/><path d="M268 178 l-5 -9 h10 z"/></g>
<g stroke="none" text-anchor="middle"><text x="92" y="198">Giao tử AB và ab</text><text x="268" y="198">Giao tử Ab và aB</text>
<text x="180" y="226">Hai cách xếp có xác suất như nhau, nên</text><text x="180" y="243">AB = Ab = aB = ab = 1/4</text></g>
</svg>`;

export default {
  title: "Quy luật phân li độc lập",
  goals: [
    r`Trình bày được thí nghiệm lai hai tính trạng của Mendel và nội dung quy luật phân li độc lập.`,
    r`Giải thích được quy luật bằng sự phân li độc lập của các cặp nhiễm sắc thể trong giảm phân.`,
    r`Dùng được cách "tách từng cặp gene rồi nhân" để tính số loại giao tử, số kiểu gene, số kiểu hình và tỉ lệ ở đời con.`,
  ],
  blocks: [
    { type: "heading", text: "Thí nghiệm lai hai tính trạng của Mendel" },
    {
      type: "text",
      text: r`Mendel lai hai dòng đậu Hà Lan thuần chủng khác nhau về hai tính trạng: hạt vàng, trơn với hạt xanh, nhăn. $F_1$ thu được toàn hạt vàng, trơn. Cho $F_1$ tự thụ phấn, $F_2$ có 556 hạt gồm 315 vàng, trơn; 108 xanh, trơn; 101 vàng, nhăn và 32 xanh, nhăn.`,
    },
    {
      type: "text",
      text: r`Tỉ lệ này xấp xỉ $9 : 3 : 3 : 1$. Điều đáng chú ý là nếu xét riêng từng tính trạng thì vàng : xanh vẫn xấp xỉ $3 : 1$ và trơn : nhăn cũng xấp xỉ $3 : 1$. Tức là tính trạng màu hạt di truyền như thể không hề có tính trạng hình dạng hạt, và ngược lại.`,
    },
    {
      type: "text",
      text: r`Về mặt toán học, $9 : 3 : 3 : 1 = (3 : 1) \times (3 : 1)$. Tỉ lệ của hai tính trạng bằng tích tỉ lệ của từng tính trạng: đó là dấu hiệu của hai sự kiện độc lập với nhau.`,
    },
    {
      type: "key",
      title: "Quy luật phân li độc lập",
      text: r`Các cặp allele quy định các tính trạng khác nhau phân li độc lập với nhau trong quá trình hình thành giao tử. Điều kiện: các cặp gene nằm trên các cặp nhiễm sắc thể tương đồng khác nhau.`,
    },
    { type: "heading", text: "Cơ sở tế bào học" },
    {
      type: "text",
      text: r`Giả sử gene $A, a$ nằm trên một cặp nhiễm sắc thể, gene $B, b$ nằm trên một cặp khác. Ở kì giữa của giảm phân I, mỗi cặp nhiễm sắc thể xếp thành hai hàng trên mặt phẳng xích đạo. Cặp này quay hướng nào không phụ thuộc vào cặp kia.`,
    },
    {
      type: "figure",
      svg: metaphase,
      caption: r`Hai cách xếp của hai cặp nhiễm sắc thể ở kì giữa giảm phân I trong tế bào $AaBb$. Mỗi tế bào chỉ theo một cách xếp; xét rất nhiều tế bào thì cơ thể cho 4 loại giao tử bằng nhau.`,
    },
    {
      type: "text",
      text: r`Vì hai cách xếp xảy ra với xác suất như nhau, cơ thể $AaBb$ tạo 4 loại giao tử $AB$, $Ab$, $aB$, $ab$, mỗi loại $\dfrac{1}{4}$. Khi thụ tinh, 4 loại giao tử đực kết hợp ngẫu nhiên với 4 loại giao tử cái tạo 16 tổ hợp, gồm 9 kiểu gene và 4 kiểu hình theo tỉ lệ $9 : 3 : 3 : 1$.`,
    },
    {
      type: "table",
      table: {
        head: [r`Kiểu hình $F_2$`, "Kiểu gene", "Tỉ lệ"],
        rows: [
          [r`Vàng, trơn ($A\text{-}B\text{-}$)`, r`$1AABB$, $2AaBB$, $2AABb$, $4AaBb$`, r`$\dfrac{9}{16}$`],
          [r`Vàng, nhăn ($A\text{-}bb$)`, r`$1AAbb$, $2Aabb$`, r`$\dfrac{3}{16}$`],
          [r`Xanh, trơn ($aaB\text{-}$)`, r`$1aaBB$, $2aaBb$`, r`$\dfrac{3}{16}$`],
          [r`Xanh, nhăn ($aabb$)`, r`$1aabb$`, r`$\dfrac{1}{16}$`],
        ],
      },
    },
    { type: "heading", text: "Cách làm bài: tách từng cặp gene rồi nhân" },
    {
      type: "text",
      text: r`Không cần kẻ bảng 16 ô. Vì các cặp gene phân li độc lập, ta xét riêng từng cặp như một phép lai một tính trạng, rồi nhân các kết quả với nhau.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: tách phép lai thành từng cặp gene. Ví dụ $AaBb \times Aabb$ tách thành $Aa \times Aa$ và $Bb \times bb$.`,
        r`Bước 2: viết kết quả của từng cặp. $Aa \times Aa$ cho 3 kiểu gene, 2 kiểu hình ($\frac{3}{4}$ trội : $\frac{1}{4}$ lặn). $Bb \times bb$ cho 2 kiểu gene, 2 kiểu hình ($\frac{1}{2}$ trội : $\frac{1}{2}$ lặn).`,
        r`Bước 3: nhân. Số kiểu gene $= 3 \cdot 2 = 6$. Số kiểu hình $= 2 \cdot 2 = 4$. Tỉ lệ một kiểu gene hoặc kiểu hình cụ thể bằng tích các tỉ lệ thành phần.`,
      ],
    },
    {
      type: "key",
      title: "Ba phép lai một cặp gene cần thuộc",
      text: r`$Aa \times Aa \to \dfrac{1}{4}AA : \dfrac{2}{4}Aa : \dfrac{1}{4}aa$ (3 trội : 1 lặn). $Aa \times aa \to \dfrac{1}{2}Aa : \dfrac{1}{2}aa$ (1 trội : 1 lặn). $AA \times aa \to 100\%$ $Aa$. Mọi bài phân li độc lập đều ghép từ các phép lai này.`,
    },
    {
      type: "example",
      q: r`Cho biết mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn, các cặp gene phân li độc lập. Xét phép lai $AaBbDd \times AaBbdd$. Đời con có bao nhiêu loại kiểu gene, bao nhiêu loại kiểu hình, và kiểu hình trội về cả ba tính trạng chiếm tỉ lệ bao nhiêu?`,
      steps: [
        r`Tách thành ba phép lai: $Aa \times Aa$; $Bb \times Bb$; $Dd \times dd$.`,
        r`$Aa \times Aa$: 3 kiểu gene, 2 kiểu hình, trội chiếm $\dfrac{3}{4}$. $Bb \times Bb$ cũng vậy.`,
        r`$Dd \times dd$: 2 kiểu gene, 2 kiểu hình, trội chiếm $\dfrac{1}{2}$.`,
        r`Số kiểu gene $= 3 \cdot 3 \cdot 2 = 18$. Số kiểu hình $= 2 \cdot 2 \cdot 2 = 8$.`,
        r`Tỉ lệ $A\text{-}B\text{-}D\text{-}$ $= \dfrac{3}{4} \cdot \dfrac{3}{4} \cdot \dfrac{1}{2} = \dfrac{9}{32}$.`,
        r`Vậy đời con có 18 kiểu gene, 8 kiểu hình, kiểu hình trội cả ba tính trạng chiếm $\dfrac{9}{32}$.`,
      ],
    },
    { type: "heading", text: "Công thức tổng quát cho n cặp gene dị hợp" },
    {
      type: "text",
      text: r`Khi cơ thể dị hợp về $n$ cặp gene phân li độc lập (mỗi gene một tính trạng, trội hoàn toàn) tự thụ phấn, mỗi cặp gene đóng góp một thừa số giống nhau. Vì vậy chỉ cần lấy kết quả của một cặp rồi nâng lên luỹ thừa $n$.`,
    },
    {
      type: "table",
      table: {
        head: ["Đại lượng", "1 cặp", "2 cặp", r`$n$ cặp`],
        rows: [
          [r`Số loại giao tử của $F_1$`, r`$2$`, r`$4$`, r`$2^n$`],
          [r`Số tổ hợp giao tử ở $F_2$`, r`$4$`, r`$16$`, r`$4^n$`],
          [r`Số loại kiểu gene ở $F_2$`, r`$3$`, r`$9$`, r`$3^n$`],
          [r`Số loại kiểu hình ở $F_2$`, r`$2$`, r`$4$`, r`$2^n$`],
          [r`Tỉ lệ kiểu hình ở $F_2$`, r`$3 : 1$`, r`$9 : 3 : 3 : 1$`, r`$(3 : 1)^n$`],
        ],
      },
    },
    {
      type: "key",
      title: "Đếm số loại giao tử",
      text: r`Số loại giao tử của một cơ thể $= 2^k$, với $k$ là số cặp gene dị hợp. Cặp đồng hợp chỉ cho 1 loại nên không làm tăng số loại giao tử. Ví dụ $AaBBDd$ có $k = 2$, cho $2^2 = 4$ loại giao tử.`,
    },
    {
      type: "example",
      q: r`Cây có kiểu gene $AaBbDd$ tự thụ phấn. Biết mỗi gene quy định một tính trạng, trội hoàn toàn, các cặp gene phân li độc lập. Tính tỉ lệ cây con mang kiểu hình trội về đúng hai tính trạng và lặn về một tính trạng.`,
      steps: [
        r`Mỗi cặp gene dị hợp tự thụ cho $\dfrac{3}{4}$ trội và $\dfrac{1}{4}$ lặn.`,
        r`Xét một trường hợp cụ thể, ví dụ trội ở $A$, trội ở $B$, lặn ở $D$: $\dfrac{3}{4} \cdot \dfrac{3}{4} \cdot \dfrac{1}{4} = \dfrac{9}{64}$.`,
        r`Tính trạng lặn có thể rơi vào cặp $A$, cặp $B$ hoặc cặp $D$: có 3 trường hợp, mỗi trường hợp đều bằng $\dfrac{9}{64}$.`,
        r`Cộng lại: $3 \cdot \dfrac{9}{64} = \dfrac{27}{64}$.`,
        r`Vậy tỉ lệ cần tìm là $\dfrac{27}{64}$ (khoảng $42{,}2\%$).`,
      ],
    },
    { type: "heading", text: "Ý nghĩa và những chỗ dễ nhầm" },
    {
      type: "text",
      text: r`Phân li độc lập kết hợp với thụ tinh ngẫu nhiên tạo ra rất nhiều biến dị tổ hợp: các kiểu hình mới do tổ hợp lại tính trạng của bố mẹ, như vàng, nhăn và xanh, trơn ở $F_2$. Đây là nguồn nguyên liệu phong phú cho chọn giống và tiến hoá, và là lí do sinh sản hữu tính tạo ra đời con đa dạng. Nếu biết các gene phân li độc lập, ta còn dự đoán được tỉ lệ kiểu hình ở đời sau.`,
    },
    {
      type: "list",
      items: [
        r`Quy luật chỉ đúng khi các cặp gene nằm trên các cặp nhiễm sắc thể khác nhau. Hai gene cùng nằm trên một nhiễm sắc thể thì di truyền cùng nhau (xem bài Liên kết gene và hoán vị gene).`,
        r`Số loại giao tử tính theo số cặp dị hợp, không phải số cặp gene. $AABbDd$ cho 4 loại giao tử, không phải 8.`,
        r`Một tế bào sinh tinh $AaBb$ giảm phân (không có trao đổi chéo) chỉ cho 2 loại tinh trùng: hoặc $AB$ và $ab$, hoặc $Ab$ và $aB$. Con số 4 loại là của cả cơ thể.`,
        r`"Trong số" làm đổi mẫu số. Ở $F_2$, cây $AABB$ chiếm $\dfrac{1}{16}$ tổng số cây, nhưng chiếm $\dfrac{1}{9}$ trong số các cây vàng, trơn.`,
        r`Biến dị tổ hợp không tạo allele mới, chỉ xếp lại các allele đã có ở bố mẹ.`,
      ],
    },
    {
      type: "text",
      text: r`Trong đề thi tốt nghiệp, phần này thường hỏi: số loại giao tử, số kiểu gene và kiểu hình của một phép lai nhiều cặp gene, tỉ lệ một kiểu gene hoặc kiểu hình, và tìm kiểu gene của bố mẹ từ tỉ lệ đời con. Tất cả đều giải bằng cách tách từng cặp rồi nhân.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Các cặp gene phân li độc lập. Cơ thể có kiểu gene $AaBbDDEe$ giảm phân bình thường cho tối đa bao nhiêu loại giao tử?`,
      options: [r`$4$.`, r`$6$.`, r`$8$.`, r`$16$.`],
      answer: 2,
      explain: r`Cơ thể có 3 cặp gene dị hợp ($Aa$, $Bb$, $Ee$); cặp $DD$ đồng hợp chỉ cho một loại. Số loại giao tử $= 2^3 = 8$. Đáp án $16$ là do đếm cả 4 cặp gene.`,
    },
    {
      kind: "choice",
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); allele $B$ (hoa đỏ) trội hoàn toàn so với $b$ (hoa trắng); hai cặp gene phân li độc lập. Một phép lai cho đời con có tỉ lệ 3 cao, đỏ : 3 cao, trắng : 1 thấp, đỏ : 1 thấp, trắng. Kiểu gene của bố mẹ là`,
      options: [r`$AaBb \times Aabb$.`, r`$AaBb \times aaBb$.`, r`$AaBb \times AaBb$.`, r`$AaBb \times aabb$.`],
      answer: 0,
      steps: [
        r`Xét chiều cao: cao : thấp $= (3 + 3) : (1 + 1) = 3 : 1$, nên bố mẹ là $Aa \times Aa$.`,
        r`Xét màu hoa: đỏ : trắng $= (3 + 1) : (3 + 1) = 1 : 1$, nên bố mẹ là $Bb \times bb$.`,
        r`Ghép lại: $AaBb \times Aabb$.`,
        r`Phép lai $AaBb \times aaBb$ cũng cho $3 : 3 : 1 : 1$ nhưng là 3 cao, đỏ : 3 thấp, đỏ : 1 cao, trắng : 1 thấp, trắng, không khớp với đề.`,
      ],
    },
    {
      kind: "tf",
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); allele $B$ (hoa đỏ) trội hoàn toàn so với $b$ (hoa trắng); hai cặp gene phân li độc lập. Thực hiện phép lai $AaBb \times aaBb$.`,
      statements: [
        {
          text: r`Đời con có 6 loại kiểu gene.`,
          answer: true,
          explain: r`$Aa \times aa$ cho 2 kiểu gene, $Bb \times Bb$ cho 3 kiểu gene, nên có $2 \cdot 3 = 6$ kiểu gene.`,
        },
        {
          text: r`Đời con có 4 loại kiểu hình với tỉ lệ $3 : 3 : 1 : 1$.`,
          answer: true,
          explain: r`Lấy (1 cao : 1 thấp) nhân với (3 đỏ : 1 trắng), được 3 cao, đỏ : 3 thấp, đỏ : 1 cao, trắng : 1 thấp, trắng.`,
        },
        {
          text: r`Cây thân thấp, hoa trắng chiếm $\dfrac{1}{4}$ đời con.`,
          answer: false,
          explain: r`$aabb = \dfrac{1}{2} \cdot \dfrac{1}{4} = \dfrac{1}{8}$, không phải $\dfrac{1}{4}$.`,
        },
        {
          text: r`Trong số các cây thân cao, hoa đỏ ở đời con, cây thuần chủng chiếm $\dfrac{1}{3}$.`,
          answer: false,
          explain: r`$Aa \times aa$ không thể cho $AA$, nên mọi cây thân cao ở đời con đều là $Aa$. Không có cây cao, đỏ nào thuần chủng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Các cặp gene phân li độc lập. Phép lai $AaBbDdEe \times AaBbddEe$ cho đời con có tối đa bao nhiêu loại kiểu gene?`,
      answer: "54",
      steps: [
        r`Tách từng cặp: $Aa \times Aa$ cho 3 kiểu gene; $Bb \times Bb$ cho 3; $Dd \times dd$ cho 2; $Ee \times Ee$ cho 3.`,
        r`Nhân lại: $3 \cdot 3 \cdot 2 \cdot 3 = 54$.`,
        r`Vậy đời con có tối đa 54 loại kiểu gene.`,
      ],
    },
    {
      kind: "short",
      q: r`Các cặp gene phân li độc lập. Ở phép lai $AaBbDd \times AaBbDd$, kiểu gene dị hợp về cả ba cặp gene chiếm bao nhiêu phần trăm số cá thể đời con?`,
      answer: "12,5",
      steps: [
        r`Mỗi cặp: $Aa \times Aa$ cho $\dfrac{2}{4} = \dfrac{1}{2}$ là $Aa$. Hai cặp còn lại tương tự.`,
        r`Tỉ lệ $AaBbDd$ $= \dfrac{1}{2} \cdot \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{8}$.`,
        r`$\dfrac{1}{8} = 12{,}5\%$. Đáp số: $12{,}5$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); allele $B$ (hoa đỏ) trội hoàn toàn so với $b$ (hoa trắng); hai cặp gene phân li độc lập. Cho cây $AaBb$ tự thụ phấn được $F_1$. Lấy tất cả các cây thân cao, hoa trắng ở $F_1$ cho giao phấn ngẫu nhiên với nhau được $F_2$. Theo lí thuyết, cây thân thấp, hoa trắng chiếm tỉ lệ bao nhiêu ở $F_2$? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,11",
      steps: [
        r`Cây thân cao, hoa trắng ở $F_1$ là $A\text{-}bb$, gồm $1AAbb : 2Aabb$, tức $\dfrac{1}{3}AAbb$ và $\dfrac{2}{3}Aabb$.`,
        r`Cặp $bb$: mọi cây đều cho giao tử $b$, nên $F_2$ toàn $bb$ (hoa trắng).`,
        r`Cặp $A, a$: tỉ lệ giao tử $a$ của nhóm cây này $= \dfrac{2}{3} \cdot \dfrac{1}{2} = \dfrac{1}{3}$.`,
        r`Giao phấn ngẫu nhiên: $aa = \dfrac{1}{3} \cdot \dfrac{1}{3} = \dfrac{1}{9}$.`,
        r`Cây thấp, trắng ($aabb$) chiếm $\dfrac{1}{9} \approx 0{,}11$.`,
      ],
    },
  ],
};

// Sinh học 12, chương 3 (Kiểu gene, môi trường và chọn giống): Thành tựu chọn, tạo giống bằng lai hữu tính.
const r = String.raw;

const heteroChart = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="50" y1="170" x2="345" y2="170" stroke-width="1.5"/>
<line x1="50" y1="170" x2="50" y2="12" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="50" y1="135" x2="340" y2="135"/><line x1="50" y1="100" x2="340" y2="100"/><line x1="50" y1="65" x2="340" y2="65"/><line x1="50" y1="30" x2="340" y2="30"/></g>
<g stroke="none" text-anchor="end"><text x="44" y="174">0</text><text x="44" y="139">25</text><text x="44" y="104">50</text><text x="44" y="69">75</text><text x="44" y="34">100</text></g>
<g stroke="none"><rect x="75" y="30" width="40" height="140"/><rect x="145" y="100" width="40" height="70"/><rect x="215" y="135" width="40" height="35"/><rect x="285" y="152.5" width="40" height="17.5"/></g>
<g stroke="none" text-anchor="middle"><text x="95" y="24">100</text><text x="165" y="94">50</text><text x="235" y="129">25</text><text x="305" y="146">12,5</text>
<text x="95" y="186">F1</text><text x="165" y="186">F2</text><text x="235" y="186">F3</text><text x="305" y="186">F4</text><text x="200" y="208">Thế hệ (F1 tự thụ phấn liên tiếp)</text></g>
<text x="14" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 14 100)">Cây dị hợp Aa (%)</text>
</svg>`;

export default {
  title: "Thành tựu chọn, tạo giống bằng lai hữu tính",
  goals: [
    r`Nêu được các bước tạo giống thuần từ nguồn biến dị tổ hợp.`,
    r`Giải thích được ưu thế lai và vì sao không dùng con lai F1 làm giống.`,
    r`Tính được tỉ lệ kiểu gene qua các thế hệ tự thụ phấn và số dòng thuần có thể tạo ra.`,
    r`Kể được một số thành tựu chọn, tạo giống cây trồng, vật nuôi bằng lai hữu tính.`,
  ],
  blocks: [
    { type: "heading", text: "Lai hữu tính tạo ra nguyên liệu gì?" },
    {
      type: "text",
      text: r`Chọn giống cần có nhiều kiểu gene khác nhau để chọn. Lai hữu tính là cách lâu đời và phổ biến nhất để tạo ra sự đa dạng đó. Khi lai hai cá thể khác nhau, các allele của bố và mẹ được tổ hợp lại qua giảm phân và thụ tinh, tạo ra rất nhiều kiểu gene mới ở đời con, gọi là biến dị tổ hợp.`,
    },
    {
      type: "text",
      text: r`Từ nguồn biến dị tổ hợp, nhà chọn giống đi theo hai hướng. Hướng thứ nhất: chọn ra tổ hợp gene tốt rồi làm cho nó thuần chủng, tạo thành giống thuần. Hướng thứ hai: dùng ngay con lai F1 có ưu thế lai để sản xuất.`,
    },
    { type: "heading", text: "Tạo giống thuần từ biến dị tổ hợp" },
    {
      type: "list",
      items: [
        r`Bước 1: chọn các dòng (giống) bố mẹ mang những đặc điểm tốt khác nhau rồi cho lai với nhau.`,
        r`Bước 2: cho đời lai tự thụ phấn hoặc giao phối gần. Từ F2, các tính trạng phân li, xuất hiện nhiều tổ hợp gene mới.`,
        r`Bước 3: chọn những cá thể có tổ hợp tính trạng mong muốn.`,
        r`Bước 4: cho các cá thể đã chọn tự thụ phấn hoặc giao phối gần qua nhiều thế hệ, kết hợp chọn lọc, để tạo dòng thuần. Dòng thuần tốt nhất được nhân lên thành giống mới.`,
      ],
    },
    {
      type: "key",
      title: "Vì sao phải tự thụ phấn hoặc giao phối gần?",
      text: r`Tự thụ phấn và giao phối gần làm tỉ lệ kiểu gene dị hợp giảm dần, tỉ lệ đồng hợp tăng dần. Nhờ vậy các gene tốt được đưa về trạng thái đồng hợp, giống trở nên thuần chủng và đời sau không phân li nữa.`,
    },
    {
      type: "example",
      q: r`Ở một loài lúa, allele $A$ (nhiều hạt) trội hoàn toàn so với $a$ (ít hạt); allele $B$ (kháng bệnh) trội hoàn toàn so với $b$ (nhiễm bệnh). Hai cặp gene phân li độc lập. Lai giống thuần nhiều hạt, nhiễm bệnh ($AAbb$) với giống thuần ít hạt, kháng bệnh ($aaBB$) được F1, cho F1 tự thụ phấn được F2. Ở F2, cây nhiều hạt, kháng bệnh chiếm tỉ lệ bao nhiêu? Trong số các cây đó, cây thuần chủng chiếm tỉ lệ bao nhiêu?`,
      steps: [
        r`P: $AAbb \times aaBB$ cho F1 toàn $AaBb$ (nhiều hạt, kháng bệnh).`,
        r`F1 tự thụ phấn. Tách riêng: $Aa \times Aa$ cho $\frac{3}{4}A\text{-} : \frac{1}{4}aa$; $Bb \times Bb$ cho $\frac{3}{4}B\text{-} : \frac{1}{4}bb$.`,
        r`Cây nhiều hạt, kháng bệnh ($A\text{-}B\text{-}$) ở F2: $\frac{3}{4} \cdot \frac{3}{4} = \frac{9}{16}$.`,
        r`Cây thuần chủng $AABB$ ở F2: $\frac{1}{4} \cdot \frac{1}{4} = \frac{1}{16}$.`,
        r`Trong số cây $A\text{-}B\text{-}$, cây thuần chủng chiếm $\frac{1}{16} : \frac{9}{16} = \frac{1}{9}$.`,
        r`Kết luận: $\frac{9}{16}$ số cây F2 có kiểu hình mong muốn, nhưng chỉ $\frac{1}{9}$ trong số đó là thuần chủng. Vì thế phải cho tự thụ phấn và chọn lọc tiếp nhiều thế hệ mới có giống thuần.`,
      ],
    },
    { type: "heading", text: "Ưu thế lai" },
    {
      type: "text",
      text: r`Khi lai hai dòng thuần khác nhau, con lai F1 thường lớn nhanh hơn, khoẻ hơn, chống chịu tốt hơn và cho năng suất cao hơn cả bố lẫn mẹ. Hiện tượng đó gọi là ưu thế lai.`,
    },
    {
      type: "key",
      title: "Ưu thế lai",
      text: r`Ưu thế lai là hiện tượng con lai có năng suất, sức chống chịu, khả năng sinh trưởng và phát triển vượt trội so với các dạng bố mẹ. Ưu thế lai biểu hiện cao nhất ở F1 rồi giảm dần qua các thế hệ.`,
    },
    {
      type: "text",
      text: r`Một cách giải thích được dùng nhiều là giả thuyết siêu trội: cơ thể dị hợp về nhiều cặp gene có kiểu hình vượt trội so với các cơ thể đồng hợp. F1 của hai dòng thuần khác nhau dị hợp về nhiều cặp gene nhất, nên ưu thế lai cao nhất.`,
    },
    {
      type: "list",
      items: [
        r`Cách tạo: tạo các dòng thuần khác nhau, cho lai khác dòng (lai thuận và lai nghịch), rồi tìm tổ hợp lai cho F1 có ưu thế lai cao nhất.`,
        r`Không phải cặp dòng thuần nào lai với nhau cũng cho ưu thế lai, nên phải thử nhiều tổ hợp.`,
        r`Con lai F1 chỉ dùng vào mục đích kinh tế (lấy hạt, thịt, trứng, sữa), không dùng làm giống.`,
      ],
    },
    {
      type: "example",
      q: r`Một ruộng ngô lai F1 gồm toàn cây dị hợp $Aa$. Nếu người nông dân giữ hạt lại làm giống và các cây tự thụ phấn liên tiếp, tỉ lệ cây dị hợp thay đổi thế nào từ F1 đến F4? Từ đó giải thích vì sao không dùng F1 làm giống.`,
      figure: heteroChart,
      steps: [
        r`Mỗi lần tự thụ phấn, cây $Aa$ cho đời con $\frac{1}{4}AA : \frac{1}{2}Aa : \frac{1}{4}aa$. Cây $AA$ và $aa$ tự thụ phấn chỉ cho con đồng hợp.`,
        r`Vậy sau mỗi thế hệ tự thụ phấn, tỉ lệ dị hợp giảm còn một nửa.`,
        r`F1: $100\%$. F2: $50\%$. F3: $25\%$. F4: $12{,}5\%$.`,
        r`Tổng quát: sau $n$ thế hệ tự thụ phấn kể từ thế hệ toàn $Aa$, tỉ lệ dị hợp là $\left(\frac{1}{2}\right)^n$.`,
        r`Ưu thế lai gắn với trạng thái dị hợp. Tỉ lệ dị hợp giảm thì ưu thế lai giảm, đời sau lại phân li không đồng đều, có thể xuất hiện các tổ hợp đồng hợp lặn có hại.`,
        r`Kết luận: không dùng F1 làm giống. Mỗi vụ phải dùng hạt lai F1 mới, được tạo ra bằng cách lai lại hai dòng bố mẹ thuần.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Giống thuần", "Giống lai F1 (ưu thế lai)"],
        rows: [
          ["Kiểu gene", "Đồng hợp về các gene được chọn", "Dị hợp về nhiều cặp gene"],
          ["Cách tạo", "Lai, chọn lọc, rồi tự thụ phấn hoặc giao phối gần nhiều thế hệ", "Lai hai dòng thuần khác nhau"],
          ["Đời sau", "Ổn định, không phân li", "Phân li, ưu thế lai giảm dần"],
          ["Cách dùng", "Giữ lại làm giống cho các vụ sau được", "Chỉ dùng làm sản phẩm, mỗi vụ phải lai lại"],
        ],
      },
    },
    { type: "heading", text: "Một số thành tựu" },
    {
      type: "list",
      items: [
        r`Cây trồng: nhiều giống lúa thuần năng suất cao, chất lượng gạo tốt, chống chịu sâu bệnh được tạo ra bằng cách lai các giống khác nhau rồi chọn lọc qua nhiều thế hệ. Các giống lúa lai, ngô lai F1 cho năng suất cao được trồng rộng rãi.`,
        r`Vật nuôi: lai giống địa phương với giống nhập nội để con lai vừa thích nghi tốt với điều kiện trong nước, vừa có năng suất cao hơn. Ví dụ: bò lai Sind (bò vàng Việt Nam lai với bò Sind đỏ), lợn lai F1 giữa lợn nái Móng Cái và lợn đực giống ngoại, các giống gà, vịt lai nuôi lấy thịt, lấy trứng.`,
        r`Phép lai dùng con lai F1 làm sản phẩm, không dùng để nhân giống, gọi là lai kinh tế.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Tự thụ phấn và giao phối gần không tạo ra allele mới. Chúng chỉ làm đổi tỉ lệ kiểu gene: dị hợp giảm, đồng hợp tăng.`,
        r`Tự thụ phấn có thể gây thoái hoá giống (do các gene lặn có hại ở trạng thái đồng hợp biểu hiện ra), nhưng vẫn là bước bắt buộc để tạo dòng thuần.`,
        r`Ưu thế lai cao nhất ở F1, không phải ở F2 hay các đời sau.`,
        r`Một cây dị hợp $n$ cặp gene phân li độc lập, tự thụ phấn nhiều thế hệ, cho tối đa $2^n$ dòng thuần khác nhau.`,
        r`Trong đề thi tốt nghiệp, phần này thường hỏi: nhận biết phương pháp tạo giống, giải thích ưu thế lai, tính tỉ lệ dị hợp sau vài thế hệ tự thụ phấn, đếm số dòng thuần.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ưu thế lai là hiện tượng con lai`,
      options: [
        r`có kiểu gene đồng hợp về tất cả các gene.`,
        r`có năng suất, sức chống chịu, khả năng sinh trưởng vượt trội so với bố mẹ.`,
        r`mang một gene mới chưa có ở bố mẹ.`,
        r`có bộ nhiễm sắc thể tăng gấp đôi so với bố mẹ.`,
      ],
      answer: 1,
      explain: r`Đó là định nghĩa ưu thế lai. Con lai F1 dị hợp về nhiều cặp gene chứ không đồng hợp; lai hữu tính chỉ tổ hợp lại các allele đã có, không tạo gene mới và không làm tăng gấp đôi bộ nhiễm sắc thể.`,
    },
    {
      kind: "choice",
      q: r`Vì sao người ta không dùng con lai F1 có ưu thế lai để làm giống?`,
      options: [
        r`Vì con lai F1 không có khả năng sinh sản.`,
        r`Vì con lai F1 mang nhiều đột biến có hại.`,
        r`Vì con lai F1 có kiểu hình không đồng đều.`,
        r`Vì ở các đời sau tỉ lệ dị hợp giảm, ưu thế lai giảm dần và tính trạng phân li.`,
      ],
      answer: 3,
      explain: r`F1 dị hợp về nhiều cặp gene. Khi F1 sinh sản, đời sau phân li, tỉ lệ dị hợp giảm nên ưu thế lai giảm. F1 của hai dòng thuần vẫn sinh sản bình thường và có kiểu hình rất đồng đều.`,
    },
    {
      kind: "choice",
      q: r`Một cây có kiểu gene $AaBbDd$ (ba cặp gene phân li độc lập) tự thụ phấn qua nhiều thế hệ. Số dòng thuần khác nhau tối đa có thể thu được là`,
      options: [r`$8$.`, r`$3$.`, r`$6$.`, r`$27$.`],
      answer: 0,
      steps: [
        r`Dòng thuần đồng hợp về tất cả các cặp gene.`,
        r`Mỗi cặp gene có 2 cách đồng hợp: $AA$ hoặc $aa$; $BB$ hoặc $bb$; $DD$ hoặc $dd$.`,
        r`Số dòng thuần: $2 \cdot 2 \cdot 2 = 2^3 = 8$.`,
        r`Lưu ý: $27 = 3^3$ là tổng số kiểu gene ở đời con, không phải số dòng thuần.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một công ti giống lai hai dòng ngô thuần chủng khác nhau để sản xuất hạt ngô lai F1 bán cho nông dân. Ruộng ngô F1 cho cây rất đồng đều và năng suất cao hơn hẳn hai dòng bố mẹ.`,
      statements: [
        {
          text: r`Các cây ngô F1 đồng đều vì chúng có cùng một kiểu gene.`,
          answer: true,
          explain: r`Mỗi dòng thuần chỉ cho một loại giao tử, nên mọi cây F1 đều có cùng kiểu gene (dị hợp về các cặp gene mà hai dòng khác nhau).`,
        },
        {
          text: r`Nếu nông dân giữ hạt thu từ ruộng F1 để gieo vụ sau thì ruộng vụ sau vẫn đồng đều và năng suất như ruộng F1.`,
          answer: false,
          explain: r`Hạt thu từ cây F1 là đời F2. Ở F2 các tính trạng phân li, tỉ lệ dị hợp giảm nên cây không đồng đều và năng suất giảm.`,
        },
        {
          text: r`Cho một dòng ngô tự thụ phấn bắt buộc qua nhiều thế hệ sẽ làm tỉ lệ kiểu gene dị hợp trong dòng tăng dần.`,
          answer: false,
          explain: r`Ngược lại: tự thụ phấn làm tỉ lệ dị hợp giảm dần, tỉ lệ đồng hợp tăng dần. Đó là cách tạo dòng thuần.`,
        },
        {
          text: r`Để có hạt lai F1 cho mỗi vụ, công ti phải duy trì hai dòng bố mẹ thuần chủng và cho lai lại.`,
          answer: true,
          explain: r`F1 không dùng làm giống được, nên phải giữ hai dòng bố mẹ và lai lại để có hạt F1 mới.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể thực vật ban đầu gồm toàn cây có kiểu gene $Aa$. Cho quần thể tự thụ phấn bắt buộc qua 3 thế hệ liên tiếp. Ở thế hệ thứ 3, cây dị hợp chiếm bao nhiêu phần trăm? (Viết kết quả với một chữ số thập phân.)`,
      answer: "12,5",
      steps: [
        r`Qua mỗi thế hệ tự thụ phấn, tỉ lệ dị hợp giảm còn một nửa.`,
        r`Ban đầu: $100\%$. Sau 1 thế hệ: $50\%$. Sau 2 thế hệ: $25\%$.`,
        r`Sau 3 thế hệ: $\left(\frac{1}{2}\right)^3 = \frac{1}{8} = 12{,}5\%$.`,
        r`Vậy đáp án là $12{,}5$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Ở một trang trại, người ta cho lợn nái Móng Cái (giống địa phương, thích nghi tốt với điều kiện nuôi trong nước) giao phối với lợn đực thuộc một giống ngoại lớn nhanh, nhiều nạc. Toàn bộ lợn con F1 được nuôi để bán thịt.`,
      statements: [
        {
          text: r`Lợn con F1 đồng hợp về hầu hết các gene mà hai giống bố mẹ khác nhau.`,
          answer: false,
          explain: r`F1 nhận một allele từ mỗi giống, nên dị hợp về các gene mà hai giống bố mẹ khác nhau.`,
        },
        {
          text: r`Đây là phép lai kinh tế: con lai F1 được dùng làm sản phẩm, không dùng để nhân giống.`,
          answer: true,
          explain: r`Lai kinh tế là lai hai giống khác nhau rồi dùng con lai F1 (có ưu thế lai) làm sản phẩm.`,
        },
        {
          text: r`Nếu cho các con lợn F1 giao phối với nhau thì ưu thế lai ở đời F2 sẽ cao hơn ở F1.`,
          answer: false,
          explain: r`Ưu thế lai cao nhất ở F1 và giảm dần ở các đời sau vì tỉ lệ dị hợp giảm.`,
        },
        {
          text: r`Muốn tiếp tục có lợn F1 nuôi thịt, trang trại cần giữ đàn lợn nái Móng Cái và nguồn lợn đực (hoặc tinh) của giống ngoại.`,
          answer: true,
          explain: r`F1 không dùng làm giống, nên mỗi lứa F1 đều phải được tạo ra từ hai giống bố mẹ ban đầu.`,
        },
      ],
    },
  ],
};

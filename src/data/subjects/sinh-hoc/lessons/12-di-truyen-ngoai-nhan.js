// Sinh học 12, chương 2 (Di truyền nhiễm sắc thể): Di truyền gene ngoài nhân.
const r = String.raw;

const zygote = `<svg viewBox="0 0 390 175" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3">
<circle cx="70" cy="80" r="52"/><circle cx="70" cy="80" r="16"/>
<ellipse cx="150" cy="80" rx="12" ry="7"/><path d="M162 80 q15 -10 30 0 q15 10 30 0"/>
<circle cx="330" cy="80" r="52"/><circle cx="330" cy="80" r="17"/>
</g>
<g stroke-width="1"><ellipse cx="45" cy="55" rx="8" ry="4"/><ellipse cx="95" cy="60" rx="8" ry="4"/><ellipse cx="50" cy="108" rx="8" ry="4"/><ellipse cx="98" cy="104" rx="8" ry="4"/>
<ellipse cx="303" cy="55" rx="8" ry="4"/><ellipse cx="358" cy="58" rx="8" ry="4"/><ellipse cx="305" cy="106" rx="8" ry="4"/><ellipse cx="356" cy="104" rx="8" ry="4"/></g>
<g stroke="none" text-anchor="middle">
<text x="70" y="84">nhân</text><text x="70" y="150">Trứng: nhân</text><text x="70" y="165">và nhiều ti thể</text>
<text x="190" y="62">Tinh trùng</text><text x="190" y="104" font-size="11">gần như</text><text x="190" y="118" font-size="11">chỉ góp nhân</text>
<text x="330" y="84">nhân</text><text x="330" y="150">Hợp tử:</text><text x="330" y="165">ti thể từ mẹ</text>
</g>
</svg>`;

export default {
  title: "Di truyền gene ngoài nhân",
  goals: [
    r`Nêu được gene ngoài nhân nằm ở đâu và có đặc điểm gì.`,
    r`Giải thích được vì sao tính trạng do gene ngoài nhân quy định di truyền theo dòng mẹ.`,
    r`Phân biệt được di truyền ngoài nhân với di truyền liên kết với giới tính dựa vào kết quả lai thuận, lai nghịch.`,
  ],
  blocks: [
    { type: "heading", text: "Gene ngoài nhân nằm ở đâu" },
    {
      type: "text",
      text: r`Phần lớn gene của tế bào nhân thực nằm trên nhiễm sắc thể trong nhân. Ngoài ra, ti thể (ở mọi tế bào nhân thực) và lục lạp (ở thực vật, tảo) có DNA riêng. DNA này dạng vòng, trần (không liên kết với histone), giống DNA của vi khuẩn. Gene trên DNA ti thể và lục lạp gọi là gene ngoài nhân (gene tế bào chất).`,
    },
    {
      type: "list",
      items: [
        r`DNA ti thể mang gene mã hoá một số protein của chuỗi truyền electron, rRNA và tRNA của ti thể. Đột biến ở đây có thể gây bệnh, ví dụ bệnh thần kinh thị giác di truyền Leber ở người, gây mù.`,
        r`DNA lục lạp mang gene mã hoá một số thành phần của bộ máy quang hợp và gene kháng một số thuốc diệt cỏ, thuốc kháng sinh.`,
        r`Mỗi tế bào có nhiều ti thể, lục lạp, mỗi bào quan có nhiều bản sao DNA, nên gene ngoài nhân có nhiều bản sao trong một tế bào.`,
      ],
    },
    { type: "heading", text: "Thí nghiệm của Correns" },
    {
      type: "text",
      text: r`Năm 1909, Correns lai hai thứ cây hoa phấn (Mirabilis jalapa): thứ lá xanh và thứ lá đốm (có vùng trắng không có lục lạp hoạt động).`,
    },
    {
      type: "table",
      table: {
        head: ["Phép lai", "Cây mẹ (cho noãn)", "Cây bố (cho hạt phấn)", "Đời con"],
        rows: [
          ["Lai thuận", "Lá đốm", "Lá xanh", "Toàn lá đốm"],
          ["Lai nghịch", "Lá xanh", "Lá đốm", "Toàn lá xanh"],
        ],
      },
    },
    {
      type: "text",
      text: r`Kết quả lai thuận và lai nghịch khác nhau, và đời con luôn giống cây mẹ. Lí do: khi thụ tinh, giao tử đực (hạt phấn, tinh trùng) gần như chỉ truyền nhân; tế bào chất của hợp tử, cùng ti thể và lục lạp trong đó, chủ yếu do tế bào trứng cung cấp.`,
    },
    {
      type: "figure",
      svg: zygote,
      caption: r`Hợp tử nhận nhân từ cả bố và mẹ, nhưng ti thể (và lục lạp ở thực vật) gần như chỉ từ trứng.`,
    },
    {
      type: "key",
      title: "Di truyền theo dòng mẹ",
      text: r`Tính trạng do gene ngoài nhân quy định di truyền theo dòng mẹ: đời con có kiểu hình giống mẹ; kết quả lai thuận và lai nghịch khác nhau; tính trạng không phân li theo tỉ lệ Mendel. Thay nhân của tế bào bằng nhân khác thì tính trạng do gene ngoài nhân vẫn giữ nguyên.`,
    },
    { type: "heading", text: "Phân biệt với di truyền liên kết giới tính" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Gene ngoài nhân", "Gene trên nhiễm sắc thể X"],
        rows: [
          ["Lai thuận, lai nghịch", "Khác nhau", "Khác nhau"],
          ["Đời con", "Mọi con đều giống mẹ, ở cả hai giới", "Kiểu hình khác nhau giữa hai giới (ví dụ con đực giống mẹ)"],
          ["Tỉ lệ phân li", "Không theo tỉ lệ Mendel", "Theo quy luật Mendel, tính riêng từng giới"],
        ],
      },
    },
    {
      type: "example",
      q: r`Ở một loài thực vật, khi lai cây hạt vàng (làm mẹ) với cây hạt xanh (làm bố) thu được $F_1$ toàn hạt vàng; lai nghịch thu được $F_1$ toàn hạt xanh. Cho $F_1$ của phép lai thuận tự thụ phấn. Dự đoán kiểu hình của $F_2$.`,
      steps: [
        r`Lai thuận và lai nghịch khác nhau, và $F_1$ luôn giống mẹ ở mọi cây: tính trạng do gene ngoài nhân quy định.`,
        r`$F_1$ của phép lai thuận có tế bào chất từ mẹ hạt vàng, nên mang gene ngoài nhân "hạt vàng".`,
        r`$F_1$ tự thụ: cây $F_1$ vừa là mẹ, nên $F_2$ nhận tế bào chất của $F_1$.`,
        r`$F_2$ toàn hạt vàng, không có phân li $3 : 1$.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Giống mẹ" ở đây là giống kiểu hình của mẹ, không phải do mẹ trội hơn bố. Trội lặn chỉ áp dụng cho gene trong nhân.`,
        r`Lai thuận nghịch khác nhau chưa đủ để kết luận là gene ngoài nhân: gene trên X cũng cho kết quả lai thuận nghịch khác nhau. Phải xem đời con có giống mẹ ở cả hai giới không.`,
        r`Một người mẹ mang đột biến ti thể có thể truyền cho tất cả con trai và con gái; người bố mang đột biến ti thể không truyền cho con.`,
        r`Vì có nhiều bản sao DNA ti thể trong một tế bào, có thể có cả bản bình thường và bản đột biến cùng lúc, nên mức độ biểu hiện bệnh ti thể khác nhau giữa các con.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đặc điểm nào sau đây là của gene ngoài nhân ở tế bào nhân thực?`,
      options: [
        r`Nằm trên DNA dạng thẳng liên kết với protein histone.`,
        r`Luôn tồn tại thành từng cặp allele.`,
        r`Nằm trên DNA dạng vòng trong ti thể hoặc lục lạp.`,
        r`Phân li đồng đều về các giao tử trong giảm phân.`,
      ],
      answer: 2,
      explain: r`Gene ngoài nhân nằm trên DNA vòng, trần của ti thể và lục lạp. Chúng không tồn tại thành cặp allele và không phân li theo quy luật Mendel.`,
    },
    {
      kind: "choice",
      q: r`Ở người, một bệnh do đột biến gene trong ti thể gây ra. Một cặp vợ chồng, người vợ bị bệnh, người chồng bình thường. Dự đoán nào đúng về các con của họ?`,
      options: [
        r`Chỉ con trai bị bệnh.`,
        r`Chỉ con gái bị bệnh.`,
        r`Một nửa số con bị bệnh.`,
        r`Các con, cả trai và gái, đều có thể bị bệnh.`,
      ],
      answer: 3,
      explain: r`Ti thể của con nhận từ trứng của mẹ, nên người mẹ bị bệnh truyền gene đột biến cho cả con trai và con gái. Không có tỉ lệ $1 : 1$ như gene trong nhân.`,
    },
    {
      kind: "tf",
      q: r`Ở một loài thực vật, lai cây lá xanh (làm mẹ) với cây lá đốm (làm bố) thu được $F_1$ toàn lá xanh; lai nghịch thu được $F_1$ toàn lá đốm. Biết tính trạng do một gene quy định.`,
      statements: [
        {
          text: r`Gene quy định màu lá nằm trong tế bào chất.`,
          answer: true,
          explain: r`Lai thuận, nghịch khác nhau và $F_1$ luôn giống mẹ ở mọi cây: đúng đặc điểm di truyền theo dòng mẹ.`,
        },
        {
          text: r`Lá xanh là tính trạng trội so với lá đốm.`,
          answer: false,
          explain: r`Khái niệm trội lặn không dùng cho gene ngoài nhân. Ở lai nghịch, $F_1$ toàn lá đốm, cho thấy kiểu hình chỉ phụ thuộc cây mẹ.`,
        },
        {
          text: r`Lấy hạt phấn của cây $F_1$ lá đốm thụ phấn cho cây lá xanh, đời con toàn lá xanh.`,
          answer: true,
          explain: r`Cây mẹ là cây lá xanh, nên đời con nhận tế bào chất của mẹ và có lá xanh.`,
        },
        {
          text: r`Cho cây $F_1$ lá xanh tự thụ phấn, đời con phân li theo tỉ lệ $3$ xanh $: 1$ đốm.`,
          answer: false,
          explain: r`Gene ngoài nhân không phân li theo Mendel. Cây $F_1$ lá xanh làm mẹ nên đời con toàn lá xanh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Người ta chuyển nhân của tế bào trứng loài A vào tế bào trứng đã bị loại nhân của loài B, rồi cho phát triển thành cơ thể. Tính trạng do gene trong ti thể quy định của cơ thể này sẽ giống`,
      options: [r`loài A.`, r`loài B.`, r`cả hai loài, theo tỉ lệ $1 : 1$.`, r`loài nào có tính trạng trội.`],
      answer: 1,
      explain: r`Ti thể nằm trong tế bào chất của trứng loài B, nên tính trạng do gene ti thể quy định giống loài B. Tính trạng do gene trong nhân mới giống loài A.`,
    },
  ],
};

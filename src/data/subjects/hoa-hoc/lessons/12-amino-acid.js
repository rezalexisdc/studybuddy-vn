// Hóa học 12, chương 3 (Hợp chất chứa nitrogen): bài Amino acid.
const r = String.raw;

export default {
  title: "Amino acid",
  goals: [
    r`Nêu được khái niệm amino acid; nhớ tên, công thức và phân tử khối của glycine, alanine, valine, glutamic acid, lysine.`,
    r`Giải thích được tính chất vật lí và tính lưỡng tính của amino acid từ dạng ion lưỡng cực.`,
    r`Dự đoán được chiều di chuyển của amino acid trong điện trường theo pH (tính điện di).`,
    r`Viết được phản ứng ester hóa, phản ứng trùng ngưng tạo nylon-6, nylon-7 và giải được bài toán amino acid tác dụng với acid, base.`,
  ],
  blocks: [
    { type: "heading", text: "Amino acid là gì?" },
    {
      type: "text",
      text: r`Amino acid là hợp chất hữu cơ tạp chức, trong phân tử có đồng thời nhóm amino ($\mathrm{-NH_2}$) và nhóm carboxyl ($\mathrm{-COOH}$). Nếu nhóm $\mathrm{NH_2}$ gắn vào carbon ngay cạnh nhóm $\mathrm{COOH}$ (carbon số 2, còn gọi là vị trí $\alpha$) thì đó là $\alpha$-amino acid. Protein trong cơ thể sống được tạo nên từ khoảng 20 $\alpha$-amino acid.`,
    },
    {
      type: "table",
      table: {
        head: ["Tên (kí hiệu)", "Công thức", "Phân tử khối", r`Số nhóm $\mathrm{NH_2}$ / $\mathrm{COOH}$`],
        rows: [
          ["Glycine (Gly)", r`$\mathrm{H_2N-CH_2-COOH}$`, "75", "1 / 1"],
          ["Alanine (Ala)", r`$\mathrm{CH_3-CH(NH_2)-COOH}$`, "89", "1 / 1"],
          ["Valine (Val)", r`$\mathrm{(CH_3)_2CH-CH(NH_2)-COOH}$`, "117", "1 / 1"],
          ["Glutamic acid (Glu)", r`$\mathrm{HOOC-[CH_2]_2-CH(NH_2)-COOH}$`, "147", "1 / 2"],
          ["Lysine (Lys)", r`$\mathrm{H_2N-[CH_2]_4-CH(NH_2)-COOH}$`, "146", "2 / 1"],
        ],
      },
    },
    {
      type: "text",
      text: r`Tên thay thế đánh số từ carbon của nhóm $\mathrm{COOH}$: glycine là aminoethanoic acid, alanine là 2-aminopropanoic acid. Trong bài tập, tên thường (glycine, alanine...) được dùng nhiều nhất.`,
    },
    { type: "heading", text: "Ion lưỡng cực và tính chất vật lí" },
    {
      type: "text",
      text: r`Nhóm $\mathrm{COOH}$ có tính acid, nhóm $\mathrm{NH_2}$ có tính base. Hai nhóm này ở ngay trong một phân tử nên $\mathrm{H^+}$ chuyển từ $\mathrm{COOH}$ sang $\mathrm{NH_2}$. Kết quả: amino acid tồn tại chủ yếu ở dạng ion lưỡng cực, ví dụ glycine là $\mathrm{H_3N^+-CH_2-COO^-}$.`,
    },
    {
      type: "key",
      title: "Vì là ion lưỡng cực nên...",
      text: r`Giữa các ion lưỡng cực có lực hút tĩnh điện mạnh, giống hợp chất ion. Do đó ở điều kiện thường amino acid là chất rắn, nhiệt độ nóng chảy cao và thường dễ tan trong nước.`,
    },
    { type: "heading", text: "Tính lưỡng tính" },
    {
      type: "text",
      text: r`Amino acid vừa phản ứng với acid mạnh (nhờ nhóm $\mathrm{NH_2}$), vừa phản ứng với base mạnh (nhờ nhóm $\mathrm{COOH}$):`,
    },
    {
      type: "list",
      items: [
        r`Với acid: $\mathrm{H_2N-CH_2-COOH + HCl \to ClH_3N-CH_2-COOH}$.`,
        r`Với base: $\mathrm{H_2N-CH_2-COOH + NaOH \to H_2N-CH_2-COONa + H_2O}$.`,
      ],
    },
    {
      type: "key",
      title: "Đếm nhóm chức để biết tỉ lệ phản ứng và màu quỳ tím",
      text: r`Mỗi nhóm $\mathrm{NH_2}$ phản ứng với 1 HCl, mỗi nhóm $\mathrm{COOH}$ phản ứng với 1 NaOH. Màu quỳ tím: số nhóm $\mathrm{NH_2}$ bằng số nhóm $\mathrm{COOH}$ (Gly, Ala, Val) thì quỳ không đổi màu; nhiều $\mathrm{COOH}$ hơn (Glu) thì quỳ hóa đỏ; nhiều $\mathrm{NH_2}$ hơn (Lys) thì quỳ hóa xanh.`,
    },
    { type: "heading", text: "Tính điện di" },
    {
      type: "text",
      text: r`Điện tích của amino acid thay đổi theo pH của dung dịch. Trong môi trường acid mạnh (pH thấp), nhóm $\mathrm{COO^-}$ nhận $\mathrm{H^+}$, amino acid thành cation và đi về cực âm. Trong môi trường base mạnh (pH cao), nhóm $\mathrm{NH_3^+}$ nhường $\mathrm{H^+}$, amino acid thành anion và đi về cực dương. Ở một giá trị pH thích hợp, amino acid tồn tại chủ yếu ở dạng ion lưỡng cực (tổng điện tích bằng 0) và hầu như không di chuyển.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 160" font-size="12" font-family="sans-serif"><rect x="30" y="50" width="260" height="50" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="160" y1="44" x2="160" y2="106" stroke="currentColor" stroke-dasharray="4 3"/><text x="30" y="24" fill="currentColor">Cực dương (+)</text><text x="290" y="24" fill="currentColor" text-anchor="end">Cực âm (−)</text><text x="160" y="38" fill="currentColor" text-anchor="middle">vạch xuất phát</text><circle cx="80" cy="75" r="9" fill="currentColor"/><circle cx="160" cy="75" r="9" fill="currentColor"/><circle cx="240" cy="75" r="9" fill="currentColor"/><line x1="148" y1="75" x2="98" y2="75" stroke="currentColor" stroke-width="1.2"/><path d="M98 75l8 -4v8z" fill="currentColor"/><line x1="172" y1="75" x2="222" y2="75" stroke="currentColor" stroke-width="1.2"/><path d="M222 75l-8 -4v8z" fill="currentColor"/><text x="80" y="124" fill="currentColor" text-anchor="middle">Glu</text><text x="80" y="140" fill="currentColor" text-anchor="middle">(anion)</text><text x="160" y="124" fill="currentColor" text-anchor="middle">Gly</text><text x="160" y="140" fill="currentColor" text-anchor="middle">(lưỡng cực)</text><text x="240" y="124" fill="currentColor" text-anchor="middle">Lys</text><text x="240" y="140" fill="currentColor" text-anchor="middle">(cation)</text></svg>`,
      caption: r`Điện di hỗn hợp Gly, Glu, Lys ở pH = 6: Glu đi về cực dương, Lys đi về cực âm, Gly hầu như đứng yên.`,
    },
    {
      type: "key",
      title: "Ở pH = 6: Gly đứng yên, Glu về cực dương, Lys về cực âm",
      text: r`Tại pH = 6, glycine ở dạng ion lưỡng cực nên hầu như không di chuyển. Glutamic acid còn một nhóm $\mathrm{COOH}$ nữa, nhóm này nhường $\mathrm{H^+}$ nên phân tử mang điện âm (anion), đi về cực dương. Lysine còn một nhóm $\mathrm{NH_2}$ nữa, nhóm này nhận $\mathrm{H^+}$ nên phân tử mang điện dương (cation), đi về cực âm. Nhờ vậy điện di tách được các amino acid ra khỏi nhau.`,
    },
    { type: "heading", text: "Phản ứng ester hóa" },
    {
      type: "text",
      text: r`Nhóm $\mathrm{COOH}$ của amino acid phản ứng với alcohol khi có acid mạnh làm xúc tác, giống carboxylic acid: $\mathrm{H_2N-CH_2-COOH + C_2H_5OH \rightleftharpoons H_2N-CH_2-COOC_2H_5 + H_2O}$ (xúc tác HCl khí). Trong thực tế, vì có HCl nên ester sinh ra ở dạng muối $\mathrm{ClH_3N-CH_2-COOC_2H_5}$.`,
    },
    { type: "heading", text: "Phản ứng trùng ngưng" },
    {
      type: "text",
      text: r`Khi đun nóng, nhóm $\mathrm{COOH}$ của phân tử này phản ứng với nhóm $\mathrm{NH_2}$ của phân tử khác, tách ra $\mathrm{H_2O}$ và nối các phân tử thành mạch dài bằng liên kết amide $\mathrm{-CO-NH-}$. Các amino acid có hai nhóm chức ở hai đầu mạch ($\varepsilon$- và $\omega$-amino acid) tạo ra polyamide dùng làm tơ.`,
    },
    {
      type: "list",
      items: [
        r`$\varepsilon$-aminocaproic acid (6-aminohexanoic acid) tạo nylon-6: $\mathrm{nH_2N-[CH_2]_5-COOH \xrightarrow{t^\circ} (-HN-[CH_2]_5-CO-)_n + nH_2O}$.`,
        r`$\omega$-aminoenanthic acid (7-aminoheptanoic acid) tạo nylon-7: $\mathrm{nH_2N-[CH_2]_6-COOH \xrightarrow{t^\circ} (-HN-[CH_2]_6-CO-)_n + nH_2O}$.`,
      ],
    },
    {
      type: "key",
      title: "Số trong tên nylon",
      text: r`Con số sau chữ nylon là số nguyên tử carbon trong một mắt xích: nylon-6 có 6 C, nylon-7 có 7 C. Mỗi mắt xích nhẹ hơn phân tử amino acid ban đầu đúng 18 (một phân tử $\mathrm{H_2O}$ đã tách ra).`,
    },
    {
      type: "example",
      q: r`Cho 8,9 g alanine vào 150 mL dung dịch HCl 1 M, thu được dung dịch X. Cho X tác dụng vừa đủ với dung dịch NaOH rồi cô cạn, thu được $m$ gam muối khan. Tính $m$. Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16; Na = 23; Cl = 35,5.`,
      steps: [
        r`$n_{\mathrm{Ala}} = 8{,}9 : 89 = 0{,}1$ mol; $n_{\mathrm{HCl}} = 0{,}15 \cdot 1 = 0{,}15$ mol.`,
        r`Mẹo: coi dung dịch X như hỗn hợp gồm alanine (0,1 mol) và HCl (0,15 mol) chưa phản ứng với nhau. Kết quả cuối không đổi, vì NaOH trung hòa hết mọi $\mathrm{H^+}$.`,
        r`NaOH phản ứng với HCl: $\mathrm{HCl + NaOH \to NaCl + H_2O}$, tạo 0,15 mol NaCl.`,
        r`NaOH phản ứng với alanine: $\mathrm{CH_3CH(NH_2)COOH + NaOH \to CH_3CH(NH_2)COONa + H_2O}$, tạo 0,1 mol muối ($M = 89 + 22 = 111$ g/mol).`,
        r`$m = 0{,}15 \cdot 58{,}5 + 0{,}1 \cdot 111 = 8{,}775 + 11{,}1 = 19{,}875$ g.`,
        r`Vậy $m = 19{,}875$ g (số mol NaOH đã dùng là $0{,}15 + 0{,}1 = 0{,}25$ mol).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dung dịch của amino acid nào sau đây làm quỳ tím hóa đỏ?`,
      options: ["Glycine", "Glutamic acid", "Lysine", "Valine"],
      answer: 1,
      explain: r`Glutamic acid có 2 nhóm $\mathrm{COOH}$ và 1 nhóm $\mathrm{NH_2}$ nên dung dịch có tính acid, làm quỳ tím hóa đỏ. Glycine và valine có số nhóm $\mathrm{NH_2}$ bằng số nhóm $\mathrm{COOH}$ nên quỳ không đổi màu. Lysine có 2 nhóm $\mathrm{NH_2}$ nên làm quỳ hóa xanh.`,
    },
    {
      kind: "choice",
      q: r`Trong phòng thí nghiệm sinh hóa, người ta chấm hỗn hợp gồm glycine, glutamic acid và lysine lên giữa một băng giấy thấm dung dịch đệm có pH = 6, rồi đặt băng giấy vào điện trường. Sau một thời gian, chất nào di chuyển về phía cực âm?`,
      options: ["Glycine", "Glutamic acid", "Cả glycine và glutamic acid", "Lysine"],
      answer: 3,
      explain: r`Ở pH = 6, lysine có thêm một nhóm $\mathrm{NH_2}$ đã nhận $\mathrm{H^+}$ nên mang điện dương (cation), bị hút về cực âm. Glutamic acid ở dạng anion nên đi về cực dương. Glycine ở dạng ion lưỡng cực, hầu như không di chuyển.`,
    },
    {
      kind: "choice",
      q: r`Amino acid X có trong tơ tằm, phân tử có một nhóm $\mathrm{NH_2}$ và một nhóm $\mathrm{COOH}$. Cho 3,56 g X tác dụng với dung dịch HCl dư, thu được 5,02 g muối. Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16; Cl = 35,5. X là`,
      options: ["alanine.", "glycine.", "valine.", "lysine."],
      answer: 0,
      steps: [
        r`X có một nhóm $\mathrm{NH_2}$ nên phản ứng với HCl theo tỉ lệ 1 : 1, muối bằng X cộng HCl.`,
        r`$m_{\mathrm{HCl}} = 5{,}02 - 3{,}56 = 1{,}46$ g, nên $n_{\mathrm{HCl}} = 1{,}46 : 36{,}5 = 0{,}04$ mol.`,
        r`$n_{\mathrm{X}} = 0{,}04$ mol, suy ra $M_{\mathrm{X}} = 3{,}56 : 0{,}04 = 89$ g/mol.`,
        r`Amino acid có phân tử khối 89 là alanine.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bột ngọt (mì chính) là muối monosodium của glutamic acid, được sản xuất bằng cách lên men tinh bột hoặc rỉ đường để tạo glutamic acid, rồi trung hòa một nhóm $\mathrm{COOH}$ bằng NaOH. Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16; Na = 23.`,
      statements: [
        { text: r`Dung dịch glutamic acid không làm đổi màu quỳ tím.`, answer: false, explain: r`Glutamic acid có 2 nhóm $\mathrm{COOH}$ nhưng chỉ có 1 nhóm $\mathrm{NH_2}$ nên dung dịch có tính acid, làm quỳ tím hóa đỏ.` },
        { text: r`Phân tử glutamic acid có hai nhóm carboxyl và một nhóm amino.`, answer: true, explain: r`Công thức của glutamic acid là $\mathrm{HOOC-[CH_2]_2-CH(NH_2)-COOH}$.` },
        {
          text: r`Cho 14,7 g glutamic acid tác dụng với dung dịch NaOH dư thì thu được 19,1 g muối.`,
          answer: true,
          steps: [
            r`$n_{\mathrm{Glu}} = 14{,}7 : 147 = 0{,}1$ mol.`,
            r`NaOH dư nên cả hai nhóm $\mathrm{COOH}$ đều phản ứng, tạo muối $\mathrm{NaOOC-[CH_2]_2-CH(NH_2)-COONa}$.`,
            r`Phân tử khối của muối: $147 + 2 \cdot 22 = 191$ (mỗi H thay bằng Na thì tăng 22).`,
            r`$m = 0{,}1 \cdot 191 = 19{,}1$ g. Phát biểu đúng.`,
          ],
        },
        { text: r`1 mol glutamic acid phản ứng được với tối đa 2 mol HCl.`, answer: false, explain: r`HCl phản ứng với nhóm $\mathrm{NH_2}$. Glutamic acid chỉ có một nhóm $\mathrm{NH_2}$ nên 1 mol phản ứng với tối đa 1 mol HCl (còn với NaOH thì tối đa 2 mol).` },
      ],
    },
    {
      kind: "tf",
      q: r`Tơ nylon-6 dùng để dệt vải, làm dây cáp, dây dù, lưới đánh cá. Một cách tạo ra nylon-6 là trùng ngưng $\varepsilon$-aminocaproic acid $\mathrm{H_2N-[CH_2]_5-COOH}$. Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16.`,
      statements: [
        { text: r`Phản ứng trên là phản ứng trùng ngưng vì ngoài polymer còn tạo ra phân tử nhỏ là nước.`, answer: true, explain: r`Mỗi lần nhóm $\mathrm{COOH}$ nối với nhóm $\mathrm{NH_2}$ thì tách ra một phân tử $\mathrm{H_2O}$. Đó là đặc điểm của phản ứng trùng ngưng.` },
        { text: r`Mỗi mắt xích của nylon-6 có công thức $\mathrm{C_6H_{11}NO}$.`, answer: true, explain: r`Monomer là $\mathrm{C_6H_{13}NO_2}$. Bớt đi một phân tử $\mathrm{H_2O}$ thì còn mắt xích $\mathrm{-HN-[CH_2]_5-CO-}$, tức $\mathrm{C_6H_{11}NO}$.` },
        { text: r`Liên kết $\mathrm{-CO-NH-}$ nối các mắt xích trong nylon-6 được gọi là liên kết peptide.`, answer: false, explain: r`Liên kết peptide chỉ là liên kết $\mathrm{-CO-NH-}$ giữa hai đơn vị $\alpha$-amino acid. Monomer của nylon-6 không phải $\alpha$-amino acid, nên đây là liên kết amide.` },
        {
          text: r`Trùng ngưng hoàn toàn 13,1 kg $\varepsilon$-aminocaproic acid thu được 13,1 kg nylon-6.`,
          answer: false,
          steps: [
            r`Phân tử khối của monomer là 131, nên $n = 13{,}1 : 131 = 0{,}1$ kmol.`,
            r`Mỗi phân tử monomer tách ra một phân tử nước: $m_{\mathrm{H_2O}} = 0{,}1 \cdot 18 = 1{,}8$ kg.`,
            r`Khối lượng nylon-6: $13{,}1 - 1{,}8 = 11{,}3$ kg, nhỏ hơn 13,1 kg. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho 14,7 g glutamic acid vào 200 mL dung dịch HCl 1 M, thu được dung dịch X. Cho X tác dụng vừa đủ với dung dịch NaOH, rồi cô cạn dung dịch sau phản ứng thì thu được bao nhiêu gam muối khan? Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16; Na = 23; Cl = 35,5. Làm tròn kết quả đến hàng phần mười.`,
      answer: "30,8",
      steps: [
        r`$n_{\mathrm{Glu}} = 14{,}7 : 147 = 0{,}1$ mol; $n_{\mathrm{HCl}} = 0{,}2$ mol.`,
        r`Coi X như hỗn hợp glutamic acid (0,1 mol) và HCl (0,2 mol) cùng phản ứng với NaOH.`,
        r`HCl tạo 0,2 mol NaCl: $m_{\mathrm{NaCl}} = 0{,}2 \cdot 58{,}5 = 11{,}7$ g.`,
        r`Glutamic acid có 2 nhóm $\mathrm{COOH}$, tạo 0,1 mol muối $\mathrm{NaOOC-[CH_2]_2-CH(NH_2)-COONa}$ ($M = 147 + 44 = 191$ g/mol): $m = 19{,}1$ g.`,
        r`Tổng khối lượng muối: $11{,}7 + 19{,}1 = 30{,}8$ g.`,
      ],
    },
  ],
};

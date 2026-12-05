// Hóa học 11, chương 5: Phenol (cấu tạo, tính chất vật lí, tính acid yếu, phản ứng thế ở vòng với nước bromine, ứng dụng).
const r = String.raw;

export default {
  title: "Phenol",
  goals: [
    r`Phân biệt phenol với alcohol thơm dựa vào vị trí nhóm $\mathrm{-OH}$.`,
    r`Chứng minh được phenol có tính acid yếu, yếu hơn carbonic acid.`,
    r`Viết được phương trình phản ứng thế ở vòng của phenol với nước bromine và nitric acid.`,
    r`Giải được bài toán hỗn hợp phenol và alcohol.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm" },
    {
      type: "key",
      title: "Phenol",
      text: r`Phenol là hợp chất hữu cơ có nhóm $\mathrm{-OH}$ liên kết trực tiếp với nguyên tử carbon của vòng benzene. Chất đơn giản nhất là phenol $\mathrm{C_6H_5OH}$.`,
    },
    {
      type: "text",
      text: r`Chú ý: benzyl alcohol $\mathrm{C_6H_5CH_2OH}$ có vòng benzene nhưng nhóm $\mathrm{-OH}$ gắn vào carbon no của nhánh $\mathrm{-CH_2-}$, nên là alcohol, không phải phenol. Còn $\mathrm{CH_3C_6H_4OH}$ (cresol) có $\mathrm{-OH}$ gắn thẳng vào vòng nên là phenol.`,
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "list",
      items: [
        r`Phenol là chất rắn, không màu, nóng chảy ở khoảng 43 °C. Để lâu trong không khí, phenol bị oxi hóa một phần nên ngả màu hồng.`,
        r`Phenol ít tan trong nước lạnh, tan nhiều trong nước nóng và tan tốt trong ethanol.`,
        r`Phenol độc, gây bỏng nặng khi rơi vào da. Khi làm thí nghiệm phải đeo găng tay.`,
      ],
    },
    { type: "heading", text: "Tính acid" },
    {
      type: "text",
      text: r`Vòng benzene hút electron làm liên kết O–H trong phenol phân cực hơn trong alcohol. Vì vậy phenol có tính acid yếu: ngoài phản ứng với sodium, phenol còn tác dụng được với dung dịch kiềm, điều mà alcohol không làm được.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{2C_6H_5OH + 2Na \to 2C_6H_5ONa + H_2\uparrow}$`,
        r`$\mathrm{C_6H_5OH + NaOH \to C_6H_5ONa + H_2O}$ (sodium phenolate tan tốt, nên phenol vẩn đục trong nước sẽ tan hết, dung dịch trở nên trong suốt).`,
        r`Sục khí $\mathrm{CO_2}$ vào dung dịch sodium phenolate, phenol bị đẩy ra làm dung dịch vẩn đục: $\mathrm{C_6H_5ONa + CO_2 + H_2O \to C_6H_5OH + NaHCO_3}$.`,
      ],
    },
    {
      type: "key",
      title: "Phenol là acid rất yếu",
      text: r`Phenol yếu hơn carbonic acid: không làm đổi màu quỳ tím, không tác dụng với $\mathrm{NaHCO_3}$, bị $\mathrm{CO_2}$ đẩy ra khỏi muối phenolate.`,
    },
    { type: "heading", text: "Phản ứng thế ở vòng benzene" },
    {
      type: "text",
      text: r`Nhóm $\mathrm{-OH}$ làm vòng benzene phản ứng thế dễ hơn nhiều so với benzene, ưu tiên ở các vị trí 2, 4, 6. Nhỏ nước bromine vào dung dịch phenol, màu bromine mất ngay và xuất hiện kết tủa trắng 2,4,6-tribromophenol, không cần xúc tác: $\mathrm{C_6H_5OH + 3Br_2 \to C_6H_2Br_3OH\downarrow + 3HBr}$.`,
    },
    {
      type: "text",
      text: r`Với $\mathrm{HNO_3}$ đặc (xúc tác $\mathrm{H_2SO_4}$ đặc), phenol tạo 2,4,6-trinitrophenol (picric acid), chất rắn màu vàng: $\mathrm{C_6H_5OH + 3HNO_3 \to C_6H_2(NO_2)_3OH + 3H_2O}$.`,
    },
    {
      type: "example",
      q: r`Cho 9,4 g phenol tác dụng với lượng dư nước bromine. Tính khối lượng kết tủa thu được. Cho nguyên tử khối: H = 1; C = 12; O = 16; Br = 80.`,
      steps: [
        r`Số mol phenol: $9{,}4 : 94 = 0{,}1$ mol.`,
        r`Mỗi mol phenol tạo 1 mol 2,4,6-tribromophenol $\mathrm{C_6H_2Br_3OH}$.`,
        r`$M = 6 \cdot 12 + 3 \cdot 1 + 3 \cdot 80 + 16 = 331$.`,
        r`Khối lượng kết tủa: $0{,}1 \cdot 331 = 33{,}1$ g.`,
      ],
    },
    { type: "heading", text: "So sánh alcohol và phenol" },
    {
      type: "table",
      table: {
        head: ["Phản ứng với", "Ethanol", "Phenol"],
        rows: [
          ["Na", "có", "có"],
          [r`dung dịch $\mathrm{NaOH}$`, "không", "có"],
          [r`dung dịch $\mathrm{NaHCO_3}$`, "không", "không"],
          ["nước bromine", "không", "có, kết tủa trắng"],
        ],
      },
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "text",
      text: r`Phenol là nguyên liệu sản xuất nhựa phenol formaldehyde, phẩm nhuộm, thuốc nổ, chất diệt nấm mốc, chất sát trùng và một số dược phẩm. Trong công nghiệp, phenol chủ yếu được sản xuất từ cumene (isopropylbenzene).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chất nào sau đây thuộc loại phenol?`,
      options: [
        r`$\mathrm{C_6H_5CH_2OH}$`,
        r`$\mathrm{CH_3C_6H_4OH}$`,
        r`$\mathrm{C_6H_5OCH_3}$`,
        r`$\mathrm{CH_3CH_2OH}$`,
      ],
      answer: 1,
      explain: r`Trong $\mathrm{CH_3C_6H_4OH}$ (cresol), nhóm $\mathrm{-OH}$ gắn thẳng vào vòng benzene. $\mathrm{C_6H_5CH_2OH}$ là alcohol thơm; $\mathrm{C_6H_5OCH_3}$ là ether, không có nhóm $\mathrm{-OH}$; $\mathrm{CH_3CH_2OH}$ là alcohol.`,
    },
    {
      kind: "choice",
      q: r`Phenol tác dụng được với chất nào sau đây?`,
      options: [r`$\mathrm{NaHCO_3}$`, r`$\mathrm{NaCl}$`, r`$\mathrm{NaOH}$`, r`$\mathrm{HCl}$`],
      answer: 2,
      explain: r`Phenol có tính acid yếu nên tác dụng với dung dịch kiềm $\mathrm{NaOH}$. Phenol yếu hơn carbonic acid nên không tác dụng với $\mathrm{NaHCO_3}$.`,
    },
    {
      kind: "choice",
      q: r`Nhỏ nước bromine vào dung dịch phenol, hiện tượng quan sát được là`,
      options: [
        "nước bromine mất màu, xuất hiện kết tủa trắng",
        "xuất hiện kết tủa vàng",
        "dung dịch chuyển sang màu xanh lam",
        "có bọt khí không màu thoát ra",
      ],
      answer: 0,
      explain: r`Phenol thế ba nguyên tử H ở vị trí 2, 4, 6 bằng Br, tạo 2,4,6-tribromophenol kết tủa trắng, nên màu nâu đỏ của bromine mất đi.`,
    },
    {
      kind: "tf",
      q: r`Cho phenol vào ống nghiệm chứa nước, lắc đều thấy hỗn hợp vẩn đục. Nhỏ tiếp dung dịch $\mathrm{NaOH}$ đến dư, lắc đều. Sau đó sục khí $\mathrm{CO_2}$ vào dung dịch thu được.`,
      statements: [
        {
          text: r`Sau khi thêm $\mathrm{NaOH}$, hỗn hợp trở nên trong suốt.`,
          answer: true,
          explain: r`Phenol phản ứng với $\mathrm{NaOH}$ tạo sodium phenolate tan tốt trong nước, nên hết vẩn đục.`,
        },
        {
          text: r`Dung dịch phenol trong nước làm quỳ tím hóa đỏ.`,
          answer: false,
          explain: r`Phenol có tính acid rất yếu, không đủ để làm đổi màu quỳ tím.`,
        },
        {
          text: r`Khi sục $\mathrm{CO_2}$, dung dịch lại vẩn đục.`,
          answer: true,
          explain: r`$\mathrm{CO_2}$ (cùng nước) đẩy phenol ra khỏi muối: $\mathrm{C_6H_5ONa + CO_2 + H_2O \to C_6H_5OH + NaHCO_3}$. Phenol ít tan nên dung dịch vẩn đục.`,
        },
        {
          text: r`Thí nghiệm chứng tỏ phenol có tính acid mạnh hơn carbonic acid.`,
          answer: false,
          explain: r`Ngược lại: carbonic acid đẩy được phenol ra khỏi muối, chứng tỏ phenol yếu hơn carbonic acid.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho dung dịch chứa m gam phenol tác dụng với lượng dư nước bromine, thu được 6,62 g kết tủa. Tính m. Làm tròn kết quả đến hàng phần trăm. Cho nguyên tử khối: H = 1; C = 12; O = 16; Br = 80.`,
      answer: "1,88",
      steps: [
        r`Kết tủa là $\mathrm{C_6H_2Br_3OH}$, $M = 331$. Số mol: $6{,}62 : 331 = 0{,}02$ mol.`,
        r`Số mol phenol bằng số mol kết tủa: 0,02 mol.`,
        r`$m = 0{,}02 \cdot 94 = 1{,}88$ g.`,
      ],
    },
    {
      kind: "short",
      q: r`Hỗn hợp X gồm phenol và ethanol. Cho X tác dụng với sodium dư, thu được 3,7185 L khí $\mathrm{H_2}$ (điều kiện chuẩn, 24,79 L/mol). Mặt khác, X tác dụng vừa đủ với 100 mL dung dịch $\mathrm{NaOH}$ 1 M. Phần trăm khối lượng phenol trong X là bao nhiêu? Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "50,5",
      steps: [
        r`Chỉ phenol phản ứng với $\mathrm{NaOH}$: $n_\text{phenol} = n_\mathrm{NaOH} = 0{,}1$ mol.`,
        r`$n_\mathrm{H_2} = 3{,}7185 : 24{,}79 = 0{,}15$ mol. Cả hai chất đều phản ứng với Na, tổng số mol nhóm $\mathrm{-OH}$ là $2 \cdot 0{,}15 = 0{,}3$ mol.`,
        r`Số mol ethanol: $0{,}3 - 0{,}1 = 0{,}2$ mol.`,
        r`Khối lượng: phenol $0{,}1 \cdot 94 = 9{,}4$ g; ethanol $0{,}2 \cdot 46 = 9{,}2$ g.`,
        r`$\%m_\text{phenol} = \dfrac{9{,}4}{18{,}6} \cdot 100\% \approx 50{,}54\%$, làm tròn: 50,5.`,
      ],
    },
  ],
};

// Hóa học 11, chương 2: Sulfuric acid (loãng, đặc, an toàn, sản xuất bằng phương pháp tiếp xúc) và muối sulfate (nhận biết, ứng dụng).
const r = String.raw;

export default {
  title: "Sulfuric acid và muối sulfate",
  goals: [
    r`Nêu được tính chất vật lí của sulfuric acid và cách pha loãng, bảo quản, sử dụng an toàn.`,
    r`Phân biệt được tính chất của sulfuric acid loãng (tính acid) và sulfuric acid đặc (tính oxi hóa mạnh, tính háo nước).`,
    r`Trình bày được các giai đoạn sản xuất sulfuric acid bằng phương pháp tiếp xúc.`,
    r`Nhận biết được ion sulfate bằng ion $\mathrm{Ba^{2+}}$ và nêu được ứng dụng của một số muối sulfate.`,
  ],
  blocks: [
    { type: "heading", text: "Tính chất vật lí và an toàn" },
    {
      type: "text",
      text: r`Sulfuric acid $\mathrm{H_2SO_4}$ là chất lỏng sánh như dầu, không màu, không bay hơi. Dung dịch 98% có khối lượng riêng 1,84 g/mL, nặng gần gấp đôi nước. Sulfuric acid đặc tan vô hạn trong nước và tỏa rất nhiều nhiệt.`,
    },
    {
      type: "key",
      title: "Pha loãng an toàn",
      text: r`Muốn pha loãng, phải rót từ từ acid đặc vào nước và khuấy đều, tuyệt đối không làm ngược lại. Nếu rót nước vào acid, nước nhẹ hơn nổi lên trên, sôi ngay vì nhiệt tỏa ra rất mạnh và làm acid bắn ra ngoài.`,
    },
    {
      type: "list",
      items: [
        r`Khi làm việc với sulfuric acid đặc phải đeo kính bảo hộ, găng tay, mặc áo thí nghiệm.`,
        r`Nếu bị acid dây vào da, rửa ngay dưới vòi nước nhiều lần, sau đó rửa bằng dung dịch $\mathrm{NaHCO_3}$ loãng và báo ngay cho giáo viên hoặc nhân viên y tế.`,
        r`Acid được đựng trong chai có nắp đậy kín, để ở nơi riêng, xa các chất dễ cháy.`,
      ],
    },
    { type: "heading", text: "Sulfuric acid loãng: tính acid mạnh" },
    {
      type: "text",
      text: r`Sulfuric acid loãng là acid mạnh, có đủ tính chất của một acid: làm quỳ tím hóa đỏ, tác dụng với basic oxide, base, nhiều muối và với kim loại đứng trước hydrogen, giải phóng khí $\mathrm{H_2}$. Ví dụ: $\mathrm{Fe + H_2SO_4 \to FeSO_4 + H_2}$; $\mathrm{CuO + H_2SO_4 \to CuSO_4 + H_2O}$. Đồng, bạc không tan trong sulfuric acid loãng.`,
    },
    { type: "heading", text: "Sulfuric acid đặc" },
    {
      type: "key",
      title: "Tính oxi hóa mạnh",
      text: r`Trong sulfuric acid đặc, chất oxi hóa là S có số oxi hóa $+6$. Acid đặc, nóng oxi hóa được nhiều kim loại (trừ vàng, platinum), kể cả đồng, và đưa kim loại lên số oxi hóa cao. Sản phẩm khử thường là $\mathrm{SO_2}$, không có $\mathrm{H_2}$.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{Cu + 2H_2SO_4 \to CuSO_4 + SO_2 + 2H_2O}$ (acid đặc, đun nóng).`,
        r`$\mathrm{2Fe + 6H_2SO_4 \to Fe_2(SO_4)_3 + 3SO_2 + 6H_2O}$ (acid đặc, đun nóng). Sắt lên số oxi hóa $+3$.`,
        r`Nhôm, sắt, chromium bị thụ động trong sulfuric acid đặc, nguội. Vì vậy có thể chuyên chở acid đặc trong thùng bằng thép.`,
        r`Với một số phi kim khi đun nóng: $\mathrm{C + 2H_2SO_4 \to CO_2 + 2SO_2 + 2H_2O}$.`,
      ],
    },
    {
      type: "key",
      title: "Tính háo nước",
      text: r`Sulfuric acid đặc hút nước rất mạnh, có thể lấy cả các nguyên tố H và O (theo tỉ lệ của nước) ra khỏi hợp chất hữu cơ. Cho acid đặc vào đường saccharose: $\mathrm{C_{12}H_{22}O_{11} \to 12C + 11H_2O}$. Đường hóa đen thành than. Một phần than bị acid oxi hóa sinh ra khí $\mathrm{CO_2}$, $\mathrm{SO_2}$, đẩy khối than xốp dâng lên. Acid đặc dây vào da, vải, giấy cũng làm chúng cháy đen như vậy.`,
    },
    { type: "heading", text: "Sản xuất bằng phương pháp tiếp xúc" },
    {
      type: "list",
      items: [
        r`Giai đoạn 1, tạo $\mathrm{SO_2}$: đốt sulfur $\mathrm{S + O_2 \to SO_2}$, hoặc đốt quặng pyrite $\mathrm{4FeS_2 + 11O_2 \to 2Fe_2O_3 + 8SO_2}$.`,
        r`Giai đoạn 2, tạo $\mathrm{SO_3}$: $\mathrm{2SO_2 + O_2 \rightleftharpoons 2SO_3}$, xúc tác $\mathrm{V_2O_5}$, khoảng 450 °C.`,
        r`Giai đoạn 3, hấp thụ $\mathrm{SO_3}$ bằng sulfuric acid đặc được oleum $\mathrm{H_2SO_4 \cdot nSO_3}$, rồi pha oleum vào nước để được acid có nồng độ cần dùng.`,
      ],
    },
    { type: "heading", text: "Muối sulfate và cách nhận biết" },
    {
      type: "key",
      title: "Nhận biết ion sulfate",
      text: r`Dùng dung dịch chứa ion $\mathrm{Ba^{2+}}$ (như $\mathrm{BaCl_2}$): $\mathrm{Ba^{2+} + SO_4^{2-} \to BaSO_4}$. Kết tủa $\mathrm{BaSO_4}$ màu trắng, không tan trong acid.`,
    },
    {
      type: "table",
      table: {
        head: ["Muối", "Ứng dụng"],
        rows: [
          [r`$\mathrm{BaSO_4}$`, "Chất cản quang khi chụp X-quang dạ dày, ruột (vì rất khó tan)"],
          [r`$\mathrm{CaSO_4}$`, "Thạch cao: làm vật liệu xây dựng, đúc tượng, bó bột khi gãy xương"],
          [r`$\mathrm{(NH_4)_2SO_4}$`, "Phân đạm"],
          [r`$\mathrm{Al_2(SO_4)_3}$; phèn chua $\mathrm{KAl(SO_4)_2 \cdot 12H_2O}$`, "Làm trong nước"],
          [r`$\mathrm{MgSO_4}$`, "Dùng trong y học và làm phân bón bổ sung magnesium"],
        ],
      },
    },
    {
      type: "example",
      q: r`Đun nóng 12,8 g Cu với dung dịch $\mathrm{H_2SO_4}$ đặc dư, sản phẩm khử duy nhất là $\mathrm{SO_2}$. Tính thể tích $\mathrm{SO_2}$ ở điều kiện chuẩn (làm tròn đến hàng phần trăm). Cho Cu = 64; ở điều kiện chuẩn 1 mol khí chiếm 24,79 L.`,
      steps: [
        r`Số mol Cu: $12{,}8 : 64 = 0{,}2$ mol.`,
        r`$\mathrm{Cu + 2H_2SO_4 \to CuSO_4 + SO_2 + 2H_2O}$, nên $n_{\mathrm{SO_2}} = 0{,}2$ mol.`,
        r`$V = 0{,}2 \cdot 24{,}79 = 4{,}958$ L.`,
        r`Làm tròn: $V \approx 4{,}96$ L.`,
      ],
    },
    {
      type: "example",
      q: r`Cho dung dịch $\mathrm{BaCl_2}$ dư vào 100 mL dung dịch $\mathrm{Na_2SO_4}$, thu được 4,66 g kết tủa trắng. Tính nồng độ mol của dung dịch $\mathrm{Na_2SO_4}$. Cho O = 16; S = 32; Ba = 137.`,
      steps: [
        r`$M_{\mathrm{BaSO_4}} = 137 + 32 + 4 \cdot 16 = 233$ g/mol.`,
        r`Số mol kết tủa: $4{,}66 : 233 = 0{,}02$ mol.`,
        r`$\mathrm{Na_2SO_4 + BaCl_2 \to BaSO_4 + 2NaCl}$, nên $n_{\mathrm{Na_2SO_4}} = 0{,}02$ mol.`,
        r`Nồng độ: $0{,}02 : 0{,}1 = 0{,}2$ M.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cách pha loãng sulfuric acid đặc nào sau đây là đúng và an toàn?`,
      options: [
        r`Rót nhanh nước vào acid đặc.`,
        r`Rót từ từ nước vào acid đặc và khuấy đều.`,
        r`Rót nhanh acid đặc vào nước rồi đun nóng.`,
        r`Rót từ từ acid đặc vào nước và khuấy đều.`,
      ],
      answer: 3,
      explain: r`Sulfuric acid đặc tan trong nước tỏa rất nhiều nhiệt. Rót từ từ acid vào nước và khuấy để nhiệt phân tán đều. Rót nước vào acid thì nước sôi ngay trên bề mặt, làm acid bắn ra.`,
    },
    {
      kind: "choice",
      q: r`Thuốc thử dùng để phân biệt hai dung dịch $\mathrm{Na_2SO_4}$ và $\mathrm{NaCl}$ là dung dịch`,
      options: [r`$\mathrm{KNO_3}$.`, r`$\mathrm{BaCl_2}$.`, r`$\mathrm{NaOH}$.`, r`$\mathrm{HCl}$.`],
      answer: 1,
      explain: r`$\mathrm{BaCl_2}$ tạo kết tủa trắng $\mathrm{BaSO_4}$ với $\mathrm{Na_2SO_4}$, còn với $\mathrm{NaCl}$ thì không có hiện tượng. Các dung dịch còn lại không phản ứng với cả hai muối.`,
    },
    {
      kind: "tf",
      q: r`Các phát biểu sau về sulfuric acid.`,
      statements: [
        {
          text: r`Nhỏ sulfuric acid đặc vào đường saccharose, đường hóa đen do tính háo nước của acid.`,
          answer: true,
          explain: r`Acid đặc lấy H và O theo tỉ lệ của nước ra khỏi đường: $\mathrm{C_{12}H_{22}O_{11} \to 12C + 11H_2O}$, để lại than màu đen.`,
        },
        {
          text: r`Sắt tác dụng với sulfuric acid loãng tạo ra iron(III) sulfate và khí hydrogen.`,
          answer: false,
          explain: r`Sulfuric acid loãng chỉ đưa sắt lên số oxi hóa $+2$: $\mathrm{Fe + H_2SO_4 \to FeSO_4 + H_2}$. Sản phẩm là iron(II) sulfate.`,
        },
        {
          text: r`Có thể dùng thùng bằng thép để chuyên chở sulfuric acid đặc, nguội.`,
          answer: true,
          explain: r`Sắt bị thụ động trong sulfuric acid đặc, nguội, nên thép không bị acid đặc, nguội ăn mòn.`,
        },
        {
          text: r`Đồng không phản ứng với sulfuric acid đặc, kể cả khi đun nóng.`,
          answer: false,
          explain: r`Đồng không tan trong acid loãng, nhưng tan trong acid đặc, nóng: $\mathrm{Cu + 2H_2SO_4 \to CuSO_4 + SO_2 + 2H_2O}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cần lấy bao nhiêu mL dung dịch $\mathrm{H_2SO_4}$ 98% (khối lượng riêng 1,84 g/mL) để pha thành 500 mL dung dịch $\mathrm{H_2SO_4}$ 1 M? (Làm tròn kết quả đến hàng phần mười.) Cho H = 1; O = 16; S = 32.`,
      answer: "27,2",
      steps: [
        r`Số mol $\mathrm{H_2SO_4}$ cần: $0{,}5 \cdot 1 = 0{,}5$ mol.`,
        r`Khối lượng $\mathrm{H_2SO_4}$: $0{,}5 \cdot 98 = 49$ g.`,
        r`Khối lượng dung dịch 98%: $49 : 0{,}98 = 50$ g.`,
        r`Thể tích: $50 : 1{,}84 \approx 27{,}17$ mL.`,
        r`Làm tròn đến hàng phần mười: $27{,}2$ mL.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nhà máy sản xuất sulfuric acid từ 1,2 tấn quặng pyrite (coi như chỉ chứa $\mathrm{FeS_2}$) theo phương pháp tiếp xúc. Hiệu suất của cả quá trình là 80%. Khối lượng $\mathrm{H_2SO_4}$ thu được là bao nhiêu tấn? (Làm tròn kết quả đến hàng phần trăm.) Cho H = 1; O = 16; S = 32; Fe = 56.`,
      answer: "1,57",
      steps: [
        r`$M_{\mathrm{FeS_2}} = 56 + 2 \cdot 32 = 120$; $M_{\mathrm{H_2SO_4}} = 98$.`,
        r`Bảo toàn S: mỗi $\mathrm{FeS_2}$ cho 2 $\mathrm{H_2SO_4}$, tức 120 tấn $\mathrm{FeS_2}$ cho $2 \cdot 98 = 196$ tấn acid.`,
        r`Theo lí thuyết: $1{,}2 \cdot \dfrac{196}{120} = 1{,}96$ tấn.`,
        r`Hiệu suất 80%: $1{,}96 \cdot 0{,}8 = 1{,}568$ tấn.`,
        r`Làm tròn đến hàng phần trăm: $1{,}57$ tấn.`,
      ],
    },
  ],
};

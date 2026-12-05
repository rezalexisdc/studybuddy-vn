// Hóa học 12, chương 8: Sự hình thành phức chất trong dung dịch (phức aqua, thay thế phối tử) và ứng dụng.
const r = String.raw;

export default {
  title: "Sự hình thành phức chất trong dung dịch và ứng dụng",
  goals: [
    r`Mô tả được sự tạo phức chất aqua của ion kim loại chuyển tiếp trong nước.`,
    r`Viết được phương trình và nêu được hiện tượng của một số phản ứng thay thế phối tử.`,
    r`Nhận ra dấu hiệu của sự tạo phức chất: dung dịch đổi màu, kết tủa tan.`,
    r`Nêu được một số ứng dụng của phức chất trong đời sống, y học và sản xuất.`,
  ],
  blocks: [
    { type: "heading", text: "Phức chất aqua: ion kim loại trong nước" },
    {
      type: "text",
      text: r`Trong dung dịch, ion kim loại chuyển tiếp không tồn tại riêng lẻ. Phân tử nước có cặp electron chưa liên kết trên nguyên tử O, nên đóng vai trò phối tử. Thường có 6 phân tử nước liên kết với một ion kim loại, tạo phức chất aqua dạng bát diện.`,
    },
    {
      type: "key",
      title: "Sự tạo phức chất aqua",
      text: r`$\mathrm{M^{n+} + 6H_2O \to [M(H_2O)_6]^{n+}}$. Ví dụ: $\mathrm{[Cu(H_2O)_6]^{2+}}$ màu xanh, $\mathrm{[Fe(H_2O)_6]^{2+}}$ màu lục nhạt, $\mathrm{[Co(H_2O)_6]^{2+}}$ màu hồng, $\mathrm{[Ni(H_2O)_6]^{2+}}$ màu xanh lục.`,
    },
    {
      type: "text",
      text: r`Bằng chứng dễ thấy: $\mathrm{CuSO_4}$ khan có màu trắng, nhưng khi tan trong nước thì dung dịch có màu xanh. Màu xanh là của phức chất $\mathrm{[Cu(H_2O)_6]^{2+}}$. Khi viết gọn $\mathrm{Cu^{2+}}(aq)$, ta hiểu đó chính là phức chất aqua này.`,
    },
    { type: "heading", text: "Phản ứng thay thế phối tử" },
    {
      type: "text",
      text: r`Phối tử $\mathrm{H_2O}$ trong phức chất aqua có thể bị phối tử khác ($\mathrm{NH_3}$, $\mathrm{Cl^-}$, $\mathrm{OH^-}$...) thay thế một phần hoặc toàn bộ. Phức chất mới thường bền hơn và có màu khác, nên ta nhìn thấy dung dịch đổi màu.`,
    },
    {
      type: "key",
      title: "Thêm dung dịch NH₃ vào dung dịch CuSO₄",
      text: r`Lúc đầu có kết tủa xanh nhạt: $\mathrm{Cu^{2+} + 2NH_3 + 2H_2O \to Cu(OH)_2 \downarrow + 2NH_4^+}$. Thêm tiếp $\mathrm{NH_3}$ đến dư, kết tủa tan, tạo dung dịch xanh lam đậm: $\mathrm{Cu(OH)_2 + 4NH_3 + 2H_2O \to [Cu(NH_3)_4(H_2O)_2]^{2+} + 2OH^-}$.`,
    },
    {
      type: "text",
      text: r`Gộp hai giai đoạn, ta thấy rõ bản chất là 4 phối tử $\mathrm{NH_3}$ thay cho 4 phối tử $\mathrm{H_2O}$: $\mathrm{[Cu(H_2O)_6]^{2+} + 4NH_3 \to [Cu(NH_3)_4(H_2O)_2]^{2+} + 4H_2O}$. Số oxi hóa của đồng vẫn là $+2$, số phối trí vẫn là 6.`,
    },
    {
      type: "key",
      title: "Thêm dung dịch HCl đặc vào dung dịch Cu²⁺",
      text: r`$\mathrm{[Cu(H_2O)_6]^{2+} + 4Cl^- \rightleftharpoons [CuCl_4]^{2-} + 6H_2O}$. Phức chất $\mathrm{[CuCl_4]^{2-}}$ có màu vàng. Trộn với màu xanh của $\mathrm{[Cu(H_2O)_6]^{2+}}$ còn lại, dung dịch chuyển sang màu xanh lá. Pha loãng bằng nước thì cân bằng chuyển dịch theo chiều nghịch, dung dịch xanh trở lại.`,
    },
    {
      type: "key",
      title: "AgCl tan trong dung dịch NH₃",
      text: r`$\mathrm{AgCl}$ không tan trong nước nhưng tan trong dung dịch $\mathrm{NH_3}$, vì tạo phức chất tan, không màu: $\mathrm{AgCl + 2NH_3 \to [Ag(NH_3)_2]^+ + Cl^-}$.`,
    },
    { type: "heading", text: "Dấu hiệu nhận biết sự tạo phức chất" },
    {
      type: "list",
      items: [
        r`Dung dịch đổi màu. Ví dụ: xanh nhạt thành xanh lam đậm khi thêm $\mathrm{NH_3}$ dư vào dung dịch $\mathrm{Cu^{2+}}$; xanh thành xanh lá khi thêm $\mathrm{HCl}$ đặc.`,
        r`Kết tủa tan ra. Ví dụ: $\mathrm{Cu(OH)_2}$ và $\mathrm{AgCl}$ tan trong dung dịch $\mathrm{NH_3}$.`,
        r`Cũng có khi phức chất tạo thành ít tan, khi đó xuất hiện kết tủa.`,
      ],
    },
    {
      type: "example",
      q: r`Nhỏ từ từ dung dịch $\mathrm{NH_3}$ đến dư vào ống nghiệm chứa $50$ mL dung dịch $\mathrm{CuSO_4}$ $0{,}20$ M. Nêu hiện tượng và tính số mol $\mathrm{NH_3}$ nằm trong phức chất khi toàn bộ đồng đã chuyển thành $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$.`,
      steps: [
        r`Lúc đầu: xuất hiện kết tủa xanh nhạt $\mathrm{Cu(OH)_2}$, vì dung dịch $\mathrm{NH_3}$ có tính base.`,
        r`Khi $\mathrm{NH_3}$ dư: kết tủa tan dần, dung dịch chuyển sang màu xanh lam đậm của $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$.`,
        r`Số mol đồng: $n_{\mathrm{Cu^{2+}}} = 0{,}050 \cdot 0{,}20 = 0{,}010$ mol.`,
        r`Mỗi phức chất chứa 4 phối tử $\mathrm{NH_3}$, nên $n_{\mathrm{NH_3}} = 4 \cdot 0{,}010 = 0{,}040$ mol.`,
        r`Vậy có 0,040 mol $\mathrm{NH_3}$ nằm trong phức chất.`,
      ],
    },
    { type: "heading", text: "Ứng dụng của phức chất" },
    {
      type: "table",
      table: {
        head: ["Phức chất", "Nguyên tử trung tâm", "Vai trò"],
        rows: [
          [r`Thuốc thử Tollens, chứa $\mathrm{[Ag(NH_3)_2]^+}$`, "Ag", "nhận biết aldehyde, glucose; tráng bạc lên gương, ruột phích"],
          [r`Cisplatin $\mathrm{[Pt(NH_3)_2Cl_2]}$`, "Pt", "thuốc điều trị một số bệnh ung thư"],
          ["Hemoglobin trong hồng cầu", "Fe", "vận chuyển oxygen trong máu"],
          ["Chlorophyll (chất diệp lục)", "Mg", "hấp thụ ánh sáng cho quang hợp"],
          [r`Vitamin $\mathrm{B_{12}}$`, "Co", "cần cho quá trình tạo máu"],
        ],
      },
    },
    {
      type: "text",
      text: r`Trong hemoglobin, ion sắt tạo liên kết cho – nhận với phân tử $\mathrm{O_2}$ ở phổi rồi nhả $\mathrm{O_2}$ ở các mô. Khí $\mathrm{CO}$ độc vì nó liên kết với sắt trong hemoglobin bền hơn $\mathrm{O_2}$ rất nhiều, làm máu mất khả năng chở oxygen.`,
    },
    {
      type: "list",
      items: [
        r`Mạ điện: dung dịch mạ thường chứa ion kim loại ở dạng phức chất, giúp lớp mạ mịn và bám chắc.`,
        r`Phân tích hóa học: nhiều phức chất có màu đặc trưng nên dùng để nhận biết và định lượng ion kim loại. Ví dụ: nhận biết $\mathrm{Cu^{2+}}$ bằng dung dịch $\mathrm{NH_3}$ dư (màu xanh lam đậm).`,
      ],
    },
    {
      type: "key",
      title: "Tóm tắt",
      text: r`Trong nước, ion kim loại chuyển tiếp ở dạng phức chất aqua. Phối tử $\mathrm{H_2O}$ có thể bị thay bằng phối tử khác. Phản ứng thay thế phối tử không làm đổi số oxi hóa của nguyên tử trung tâm; dấu hiệu thường gặp là đổi màu hoặc kết tủa tan.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhỏ từ từ đến dư dung dịch $\mathrm{NH_3}$ vào ống nghiệm chứa dung dịch $\mathrm{CuSO_4}$. Hiện tượng quan sát được là`,
      options: [
        r`có kết tủa xanh nhạt, kết tủa không tan khi $\mathrm{NH_3}$ dư.`,
        r`dung dịch mất màu xanh, không có kết tủa.`,
        r`có kết tủa xanh nhạt, sau đó kết tủa tan tạo dung dịch xanh lam đậm.`,
        r`có kết tủa nâu đỏ, sau đó kết tủa tan tạo dung dịch không màu.`,
      ],
      answer: 2,
      explain: r`Lúc đầu tạo kết tủa xanh nhạt $\mathrm{Cu(OH)_2}$. Khi $\mathrm{NH_3}$ dư, kết tủa tan vì tạo phức chất $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$ màu xanh lam đậm. Kết tủa nâu đỏ là của $\mathrm{Fe(OH)_3}$, không phải của đồng.`,
    },
    {
      kind: "choice",
      q: r`Người bị ngộ độc khí $\mathrm{CO}$ thiếu oxygen vì $\mathrm{CO}$ liên kết bền với nguyên tử trung tâm của hemoglobin trong hồng cầu. Nguyên tử trung tâm đó là của nguyên tố nào?`,
      options: ["Sắt (Fe)", "Magnesium (Mg)", "Cobalt (Co)", "Platinum (Pt)"],
      answer: 0,
      explain: r`Hemoglobin là phức chất của sắt. Magnesium có trong chlorophyll, cobalt có trong vitamin $\mathrm{B_{12}}$, platinum có trong thuốc cisplatin.`,
    },
    {
      kind: "tf",
      q: r`Một học sinh nhỏ dung dịch $\mathrm{NaCl}$ vào ống nghiệm chứa dung dịch $\mathrm{AgNO_3}$ thì thấy có kết tủa trắng. Thêm tiếp dung dịch $\mathrm{NH_3}$ đến dư và lắc đều, kết tủa tan hết, thu được dung dịch không màu.`,
      statements: [
        {
          text: r`Kết tủa trắng là $\mathrm{AgCl}$.`,
          answer: true,
          explain: r`$\mathrm{Ag^+ + Cl^- \to AgCl \downarrow}$ (kết tủa trắng).`,
        },
        {
          text: r`Kết tủa tan do tạo thành phức chất $\mathrm{[Ag(NH_3)_2]^+}$ tan trong nước.`,
          answer: true,
          explain: r`$\mathrm{AgCl + 2NH_3 \to [Ag(NH_3)_2]^+ + Cl^-}$. Kết tủa tan là một dấu hiệu của sự tạo phức chất.`,
        },
        {
          text: r`Trong phức chất $\mathrm{[Ag(NH_3)_2]^+}$, bạc có số oxi hóa $+2$.`,
          answer: false,
          explain: r`$\mathrm{NH_3}$ là phối tử trung hòa nên $x + 2 \cdot 0 = +1$, bạc có số oxi hóa $+1$. Số 2 là số phối trí.`,
        },
        {
          text: r`Trong phản ứng hòa tan kết tủa, $\mathrm{NH_3}$ đóng vai trò chất khử.`,
          answer: false,
          explain: r`Không có nguyên tố nào thay đổi số oxi hóa, đây không phải phản ứng oxi hóa – khử. $\mathrm{NH_3}$ là phối tử, cho cặp electron để tạo liên kết cho – nhận với $\mathrm{Ag^+}$.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Hòa tan $\mathrm{CuSO_4}$ khan (màu trắng) vào nước được dung dịch màu xanh. Thêm từ từ dung dịch $\mathrm{HCl}$ đặc vào thì dung dịch chuyển dần sang màu xanh lá. Cân bằng trong dung dịch: $\mathrm{[Cu(H_2O)_6]^{2+} + 4Cl^- \rightleftharpoons [CuCl_4]^{2-} + 6H_2O}$.`,
      statements: [
        {
          text: r`Màu xanh của dung dịch ban đầu là màu của ion $\mathrm{SO_4^{2-}}$.`,
          answer: false,
          explain: r`Ion $\mathrm{SO_4^{2-}}$ không màu ($\mathrm{CuSO_4}$ khan màu trắng, dung dịch $\mathrm{Na_2SO_4}$ không màu). Màu xanh là của phức chất aqua $\mathrm{[Cu(H_2O)_6]^{2+}}$.`,
        },
        {
          text: r`Khi thêm $\mathrm{HCl}$ đặc, phối tử $\mathrm{Cl^-}$ thay thế phối tử $\mathrm{H_2O}$ trong phức chất của đồng.`,
          answer: true,
          explain: r`Nồng độ $\mathrm{Cl^-}$ lớn làm cân bằng chuyển dịch theo chiều thuận, tạo $\mathrm{[CuCl_4]^{2-}}$ màu vàng. Vàng trộn với xanh cho màu xanh lá.`,
        },
        {
          text: r`Số oxi hóa của đồng trong $\mathrm{[CuCl_4]^{2-}}$ là $+2$.`,
          answer: true,
          explain: r`$x + 4 \cdot (-1) = -2$ nên $x = +2$. Phản ứng thay thế phối tử không làm đổi số oxi hóa của nguyên tử trung tâm.`,
        },
        {
          text: r`Pha loãng dung dịch màu xanh lá bằng nhiều nước thì dung dịch chuyển lại màu xanh.`,
          answer: true,
          explain: r`Thêm nước làm nồng độ $\mathrm{Cl^-}$ giảm, cân bằng chuyển dịch theo chiều nghịch, tạo lại $\mathrm{[Cu(H_2O)_6]^{2+}}$ màu xanh.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cisplatin $\mathrm{[Pt(NH_3)_2Cl_2]}$ là thuốc dùng trong điều trị ung thư. Một lọ thuốc tiêm chứa $50$ mg cisplatin. Khối lượng platinum trong lọ thuốc đó là bao nhiêu miligam? Cho nguyên tử khối: H = 1; N = 14; Cl = 35,5; Pt = 195. Làm tròn kết quả đến hàng phần mười.`,
      answer: "32,5",
      steps: [
        r`$M_{\text{cisplatin}} = 195 + 2 \cdot 17 + 2 \cdot 35{,}5 = 300$ g/mol.`,
        r`Phần trăm khối lượng Pt: $\dfrac{195}{300} = 65\%$.`,
        r`$m_{\mathrm{Pt}} = 50 \cdot 0{,}65 = 32{,}5$ mg.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong phòng thí nghiệm, người ta hòa tan $2{,}87$ g kết tủa $\mathrm{AgCl}$ bằng dung dịch $\mathrm{NH_3}$ $2{,}0$ M theo phản ứng $\mathrm{AgCl + 2NH_3 \to [Ag(NH_3)_2]^+ + Cl^-}$. Tính theo phương trình (coi phản ứng xảy ra hoàn toàn), thể tích dung dịch $\mathrm{NH_3}$ tối thiểu cần dùng là bao nhiêu mL? Cho nguyên tử khối: Cl = 35,5; Ag = 108.`,
      answer: "20",
      steps: [
        r`$M_{\mathrm{AgCl}} = 108 + 35{,}5 = 143{,}5$ g/mol.`,
        r`$n_{\mathrm{AgCl}} = \dfrac{2{,}87}{143{,}5} = 0{,}020$ mol.`,
        r`Theo phương trình: $n_{\mathrm{NH_3}} = 2 \cdot 0{,}020 = 0{,}040$ mol.`,
        r`$V = \dfrac{0{,}040}{2{,}0} = 0{,}020$ L $= 20$ mL.`,
      ],
    },
  ],
};

// Hóa học 12, chương 7: Nước cứng: khái niệm, phân loại, tác hại và các cách làm mềm.
const r = String.raw;

export default {
  title: "Nước cứng và làm mềm nước cứng",
  goals: [
    r`Nêu được nước cứng là gì và phân loại được tính cứng tạm thời, vĩnh cửu, toàn phần dựa vào các ion trong nước.`,
    r`Giải thích được tác hại của nước cứng trong đời sống và sản xuất.`,
    r`Chọn được cách làm mềm phù hợp với từng loại nước cứng và viết được phương trình hóa học.`,
    r`Tính được lượng hóa chất cần dùng để làm mềm một mẫu nước cứng.`,
  ],
  blocks: [
    { type: "heading", text: "Nước cứng là gì?" },
    {
      type: "text",
      text: r`Nước ngầm, nước sông chảy qua các lớp đá vôi, dolomite, thạch cao sẽ hòa tan một phần các khoáng chất này. Vì vậy nước tự nhiên thường chứa ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Nước cứng là nước chứa nhiều ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$. Nước chứa ít hoặc không chứa hai ion này là nước mềm.`,
    },
    { type: "heading", text: "Ba loại tính cứng" },
    {
      type: "text",
      text: r`Tính cứng luôn do cation $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ gây ra. Tên gọi của từng loại lại dựa vào anion đi kèm, vì anion quyết định việc đun sôi có loại được các cation này hay không.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại tính cứng", "Anion đi kèm", "Muối gây ra", "Khi đun sôi"],
        rows: [
          ["Tạm thời", r`$\mathrm{HCO_3^-}$`, r`$\mathrm{Ca(HCO_3)_2}$, $\mathrm{Mg(HCO_3)_2}$`, "Mất tính cứng"],
          ["Vĩnh cửu", r`$\mathrm{Cl^-}$, $\mathrm{SO_4^{2-}}$`, r`$\mathrm{CaCl_2}$, $\mathrm{MgCl_2}$, $\mathrm{CaSO_4}$, $\mathrm{MgSO_4}$`, "Không đổi"],
          ["Toàn phần", r`Cả $\mathrm{HCO_3^-}$ và $\mathrm{Cl^-}$, $\mathrm{SO_4^{2-}}$`, "Cả hai nhóm muối trên", "Chỉ giảm một phần"],
        ],
      },
    },
    {
      type: "text",
      text: r`Gọi là "tạm thời" vì muối hydrogencarbonate kém bền nhiệt: khi đun sôi, chúng phân hủy thành muối carbonate không tan và tính cứng mất đi. Muối chloride và sulfate bền nhiệt, đun sôi vẫn còn nguyên trong nước, nên gọi là "vĩnh cửu".`,
    },
    { type: "heading", text: "Tác hại của nước cứng" },
    {
      type: "list",
      items: [
        r`Tạo lớp cặn $\mathrm{CaCO_3}$, $\mathrm{MgCO_3}$ trong ấm đun, nồi hơi, đường ống nước nóng. Lớp cặn dẫn nhiệt kém nên tốn nhiên liệu, làm tắc ống và có thể gây nổ nồi hơi.`,
        r`Tốn xà phòng khi giặt rửa: ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ kết hợp với gốc acid béo của xà phòng tạo kết tủa, ví dụ $\mathrm{(C_{17}H_{35}COO)_2Ca}$. Xà phòng ít bọt, kết tủa bám vào vải làm vải mau mục.`,
        r`Nấu ăn bằng nước cứng làm thực phẩm lâu chín và giảm mùi vị. Pha trà bằng nước cứng, trà kém thơm ngon.`,
      ],
    },
    { type: "heading", text: "Làm mềm nước cứng" },
    {
      type: "key",
      title: "Nguyên tắc",
      text: r`Làm giảm nồng độ ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ trong nước. Có hai hướng: chuyển chúng vào hợp chất không tan (phương pháp kết tủa) hoặc thay chúng bằng ion khác không gây cứng (phương pháp trao đổi ion).`,
    },
    {
      type: "list",
      items: [
        r`Đun sôi: $\mathrm{Ca(HCO_3)_2 \xrightarrow{t^\circ} CaCO_3 \downarrow + CO_2 + H_2O}$ và $\mathrm{Mg(HCO_3)_2 \xrightarrow{t^\circ} MgCO_3 \downarrow + CO_2 + H_2O}$. Chỉ làm mất tính cứng tạm thời.`,
        r`Dùng $\mathrm{Ca(OH)_2}$ vừa đủ: $\mathrm{Ca(HCO_3)_2 + Ca(OH)_2 \to 2CaCO_3 \downarrow + 2H_2O}$. Chỉ làm mất tính cứng tạm thời. Nếu dùng dư, lượng $\mathrm{Ca^{2+}}$ thừa lại làm nước cứng trở lại.`,
        r`Dùng $\mathrm{Na_2CO_3}$: $\mathrm{Ca^{2+} + CO_3^{2-} \to CaCO_3 \downarrow}$ và $\mathrm{Mg^{2+} + CO_3^{2-} \to MgCO_3 \downarrow}$. Dùng được cho mọi loại nước cứng.`,
        r`Dùng $\mathrm{Na_3PO_4}$: $\mathrm{3Ca^{2+} + 2PO_4^{3-} \to Ca_3(PO_4)_2 \downarrow}$ và $\mathrm{3Mg^{2+} + 2PO_4^{3-} \to Mg_3(PO_4)_2 \downarrow}$. Dùng được cho mọi loại nước cứng.`,
      ],
    },
    {
      type: "text",
      text: r`Phương pháp trao đổi ion: cho nước cứng chảy qua cột chứa vật liệu trao đổi ion (nhựa cationite hoặc zeolite) đã nạp sẵn ion $\mathrm{Na^+}$. Vật liệu giữ lại $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ và nhả $\mathrm{Na^+}$ vào nước. Cách này làm mềm được mọi loại nước cứng và được dùng trong máy lọc nước gia đình. Khi vật liệu đã giữ đầy $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$, người ta ngâm nó trong dung dịch $\mathrm{NaCl}$ đậm đặc để dùng lại.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 230" font-family="sans-serif" font-size="12"><rect x="120" y="50" width="80" height="130" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><line x1="160" y1="18" x2="160" y2="50" stroke="currentColor" stroke-width="2"/><polygon points="155,40 165,40 160,50" fill="currentColor"/><line x1="160" y1="180" x2="160" y2="208" stroke="currentColor" stroke-width="2"/><polygon points="155,200 165,200 160,210" fill="currentColor"/><text x="172" y="30" fill="currentColor">Nước cứng: Ca<tspan baseline-shift="super" font-size="9">2+</tspan>, Mg<tspan baseline-shift="super" font-size="9">2+</tspan></text><text x="172" y="204" fill="currentColor">Nước mềm: Na<tspan baseline-shift="super" font-size="9">+</tspan></text><text x="160" y="100" text-anchor="middle" fill="currentColor">Hạt nhựa</text><text x="160" y="118" text-anchor="middle" fill="currentColor">trao đổi</text><text x="160" y="136" text-anchor="middle" fill="currentColor">ion</text><circle cx="135" cy="65" r="4" fill="none" stroke="currentColor"/><circle cx="185" cy="68" r="4" fill="none" stroke="currentColor"/><circle cx="133" cy="160" r="4" fill="none" stroke="currentColor"/><circle cx="187" cy="162" r="4" fill="none" stroke="currentColor"/><circle cx="160" cy="165" r="4" fill="none" stroke="currentColor"/><circle cx="160" cy="68" r="4" fill="none" stroke="currentColor"/><text x="12" y="112" fill="currentColor">Giữ lại Ca<tspan baseline-shift="super" font-size="9">2+</tspan>,</text><text x="12" y="130" fill="currentColor">Mg<tspan baseline-shift="super" font-size="9">2+</tspan></text></svg>`,
      caption: r`Cột trao đổi ion: ion gây cứng bị giữ lại trên hạt nhựa, ion sodium đi vào nước.`,
    },
    {
      type: "key",
      title: "Chọn cách làm mềm",
      text: r`Tính cứng tạm thời: đun sôi, dùng $\mathrm{Ca(OH)_2}$ vừa đủ, $\mathrm{Na_2CO_3}$, $\mathrm{Na_3PO_4}$ hoặc trao đổi ion. Tính cứng vĩnh cửu và toàn phần: chỉ dùng được $\mathrm{Na_2CO_3}$, $\mathrm{Na_3PO_4}$ hoặc trao đổi ion.`,
    },
    {
      type: "example",
      q: r`Một mẫu nước chứa các ion: $\mathrm{Ca^{2+}}$ ($0{,}02$ mol), $\mathrm{Mg^{2+}}$ ($0{,}01$ mol), $\mathrm{HCO_3^-}$ ($0{,}04$ mol) và $\mathrm{Cl^-}$ ($0{,}02$ mol). Mẫu nước có tính cứng loại nào? Sau khi đun sôi kĩ, nước còn cứng không?`,
      steps: [
        r`Mẫu nước chứa $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ cùng với cả $\mathrm{HCO_3^-}$ và $\mathrm{Cl^-}$, nên có tính cứng toàn phần.`,
        r`Khi đun sôi: $\mathrm{2HCO_3^- \xrightarrow{t^\circ} CO_3^{2-} + CO_2 + H_2O}$. Từ $0{,}04$ mol $\mathrm{HCO_3^-}$ tạo ra $0{,}02$ mol $\mathrm{CO_3^{2-}}$.`,
        r`$0{,}02$ mol $\mathrm{CO_3^{2-}}$ kết tủa được $0{,}02$ mol ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$.`,
        r`Tổng số mol $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ ban đầu là $0{,}03$ mol, nên còn lại $0{,}03 - 0{,}02 = 0{,}01$ mol trong nước, đi cùng ion $\mathrm{Cl^-}$.`,
        r`Vậy sau khi đun sôi nước vẫn còn cứng: phần còn lại là tính cứng vĩnh cửu.`,
      ],
    },
    {
      type: "example",
      q: r`Một mẫu nước cứng có nồng độ $\mathrm{Ca^{2+}}$ là $1{,}5 \cdot 10^{-3}$ mol/L và $\mathrm{Mg^{2+}}$ là $0{,}5 \cdot 10^{-3}$ mol/L. Tính khối lượng $\mathrm{Na_2CO_3}$ tối thiểu cần dùng để làm mềm $1$ m³ nước này. Cho nguyên tử khối: C = 12; O = 16; Na = 23.`,
      steps: [
        r`Đổi $1$ m³ $= 1000$ L.`,
        r`Tổng số mol ion gây cứng: $1000 \cdot (1{,}5 + 0{,}5) \cdot 10^{-3} = 2$ mol.`,
        r`$\mathrm{Ca^{2+} + CO_3^{2-} \to CaCO_3 \downarrow}$ và $\mathrm{Mg^{2+} + CO_3^{2-} \to MgCO_3 \downarrow}$: mỗi mol ion cần 1 mol $\mathrm{CO_3^{2-}}$.`,
        r`$n_{\mathrm{Na_2CO_3}} = 2$ mol.`,
        r`$m_{\mathrm{Na_2CO_3}} = 2 \cdot 106 = 212$ g.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kết quả phân tích một mẫu nước giếng cho thấy nước chứa nhiều ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$, $\mathrm{Cl^-}$ và $\mathrm{SO_4^{2-}}$, hầu như không có $\mathrm{HCO_3^-}$. Mẫu nước này thuộc loại nào?`,
      options: ["Nước có tính cứng vĩnh cửu", "Nước có tính cứng tạm thời", "Nước có tính cứng toàn phần", "Nước mềm"],
      answer: 0,
      explain: r`Nước chứa nhiều $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ nên là nước cứng. Anion đi kèm chỉ có $\mathrm{Cl^-}$, $\mathrm{SO_4^{2-}}$, không có $\mathrm{HCO_3^-}$, nên đó là tính cứng vĩnh cửu.`,
    },
    {
      kind: "choice",
      q: r`Chất nào sau đây làm mềm được nước có tính cứng vĩnh cửu?`,
      options: [r`$\mathrm{Ca(OH)_2}$`, r`$\mathrm{NaCl}$`, r`$\mathrm{HCl}$`, r`$\mathrm{Na_3PO_4}$`],
      answer: 3,
      explain: r`Ion $\mathrm{PO_4^{3-}}$ kết tủa được $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ dù anion đi kèm là gì. $\mathrm{Ca(OH)_2}$ chỉ xử lí được tính cứng tạm thời. $\mathrm{NaCl}$ và $\mathrm{HCl}$ không tạo kết tủa với hai ion này.`,
    },
    {
      kind: "tf",
      q: r`Một gia đình dùng nước giếng khoan ở vùng núi đá vôi. Sau vài tháng, đáy ấm đun nước có một lớp cặn trắng dày. Khi giặt quần áo bằng xà phòng, nước ít bọt và có váng trắng.`,
      statements: [
        {
          text: r`Lớp cặn trong ấm chủ yếu là $\mathrm{CaCO_3}$ và $\mathrm{MgCO_3}$.`,
          answer: true,
          explain: r`Khi đun, $\mathrm{Ca(HCO_3)_2}$ và $\mathrm{Mg(HCO_3)_2}$ trong nước bị phân hủy thành muối carbonate không tan, bám vào đáy ấm.`,
        },
        {
          text: r`Có thể ngâm ấm với giấm ăn để làm sạch lớp cặn.`,
          answer: true,
          explain: r`Acetic acid trong giấm hòa tan muối carbonate: $\mathrm{CaCO_3 + 2CH_3COOH \to (CH_3COO)_2Ca + CO_2 + H_2O}$.`,
        },
        {
          text: r`Đun sôi làm mất hoàn toàn tính cứng của mọi loại nước cứng.`,
          answer: false,
          explain: r`Đun sôi chỉ làm mất tính cứng tạm thời. Muối chloride, sulfate của calcium và magnesium không bị phân hủy khi đun.`,
        },
        {
          text: r`Váng trắng khi giặt là muối calcium, magnesium của acid béo, không tan trong nước.`,
          answer: true,
          explain: r`Ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ kết hợp với gốc acid béo của xà phòng tạo kết tủa, ví dụ $\mathrm{(C_{17}H_{35}COO)_2Ca}$. Vì vậy giặt bằng nước cứng tốn xà phòng.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một nhà máy xử lí nước cấp cho nồi hơi theo hai công đoạn: thêm vôi tôi $\mathrm{Ca(OH)_2}$ vào bể lắng, sau đó cho nước chảy qua cột nhựa trao đổi ion đã nạp ion $\mathrm{Na^+}$.`,
      statements: [
        {
          text: r`Thêm $\mathrm{Ca(OH)_2}$ càng dư thì nước thu được càng mềm.`,
          answer: false,
          explain: r`$\mathrm{Ca(OH)_2}$ phải dùng vừa đủ. Lượng dư đưa thêm ion $\mathrm{Ca^{2+}}$ vào nước, làm nước cứng trở lại.`,
        },
        {
          text: r`Khi qua cột nhựa, ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ bị giữ lại, còn ion $\mathrm{Na^+}$ đi vào nước.`,
          answer: true,
          explain: r`Đây là nguyên tắc trao đổi ion: ion gây cứng được thay bằng ion $\mathrm{Na^+}$ không gây cứng.`,
        },
        {
          text: r`Công đoạn dùng $\mathrm{Ca(OH)_2}$ loại được tính cứng vĩnh cửu.`,
          answer: false,
          explain: r`$\mathrm{Ca(OH)_2}$ chỉ phản ứng với muối hydrogencarbonate, tức là chỉ loại được tính cứng tạm thời. Phần tính cứng vĩnh cửu do cột trao đổi ion xử lí.`,
        },
        {
          text: r`Cột nhựa đã dùng lâu có thể được phục hồi bằng cách ngâm trong dung dịch $\mathrm{NaCl}$ đậm đặc.`,
          answer: true,
          explain: r`Nồng độ $\mathrm{Na^+}$ rất lớn đẩy ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ ra khỏi nhựa, nhựa lại được nạp $\mathrm{Na^+}$ như ban đầu.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một xưởng giặt là cần làm mềm $5$ m³ nước giếng chứa $80$ mg/L ion $\mathrm{Ca^{2+}}$ và $24$ mg/L ion $\mathrm{Mg^{2+}}$ bằng $\mathrm{Na_2CO_3}$. Tính khối lượng $\mathrm{Na_2CO_3}$ tối thiểu cần dùng theo kg (làm tròn đến hàng phần trăm). Cho nguyên tử khối: C = 12; O = 16; Na = 23; Mg = 24; Ca = 40.`,
      answer: "1,59",
      steps: [
        r`Trong 1 L nước: $n_{\mathrm{Ca^{2+}}} = \dfrac{80}{40} = 2$ mmol; $n_{\mathrm{Mg^{2+}}} = \dfrac{24}{24} = 1$ mmol. Tổng: $3$ mmol.`,
        r`Trong $5$ m³ $= 5000$ L: $5000 \cdot 3 = 15\,000$ mmol $= 15$ mol.`,
        r`Mỗi mol $\mathrm{Ca^{2+}}$ hoặc $\mathrm{Mg^{2+}}$ cần 1 mol $\mathrm{CO_3^{2-}}$, nên $n_{\mathrm{Na_2CO_3}} = 15$ mol.`,
        r`$m_{\mathrm{Na_2CO_3}} = 15 \cdot 106 = 1590$ g $= 1{,}59$ kg.`,
      ],
    },
    {
      kind: "short",
      q: r`Nước máy ở một khu dân cư có tính cứng tạm thời, chứa $\mathrm{Ca(HCO_3)_2}$ với nồng độ $1{,}2 \cdot 10^{-3}$ mol/L. Mỗi ngày một gia đình đun sôi $5$ L nước này trong cùng một ấm. Coi toàn bộ $\mathrm{Ca(HCO_3)_2}$ chuyển thành $\mathrm{CaCO_3}$ bám vào ấm. Sau 30 ngày, khối lượng cặn trong ấm là bao nhiêu gam? (Làm tròn đến hàng đơn vị.) Cho nguyên tử khối: C = 12; O = 16; Ca = 40.`,
      answer: "18",
      steps: [
        r`Mỗi ngày: $n_{\mathrm{Ca(HCO_3)_2}} = 5 \cdot 1{,}2 \cdot 10^{-3} = 6 \cdot 10^{-3}$ mol.`,
        r`$\mathrm{Ca(HCO_3)_2 \xrightarrow{t^\circ} CaCO_3 \downarrow + CO_2 + H_2O}$ nên mỗi ngày tạo $6 \cdot 10^{-3}$ mol $\mathrm{CaCO_3}$.`,
        r`Sau 30 ngày: $30 \cdot 6 \cdot 10^{-3} = 0{,}18$ mol.`,
        r`$m_{\mathrm{CaCO_3}} = 0{,}18 \cdot 100 = 18$ g.`,
      ],
    },
  ],
};

// Hóa học 10, chương 7: Hydrogen halide và hydrohalic acid: nhiệt độ sôi, liên kết hydrogen của HF, tính acid, tính khử của ion halide, nhận biết ion halide bằng AgNO₃, ứng dụng của HCl, HF, NaCl.
const r = String.raw;

const NHIET_DO_SOI = `<svg viewBox="0 0 320 205" font-family="sans-serif" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1"><path d="M55 15 V180 H300"/><path d="M51 39 H59 M51 89 H59 M51 139 H59"/><path d="M55 89 H300" stroke-dasharray="3 3"/></g><g fill="currentColor"><text x="47" y="43" text-anchor="end">50</text><text x="47" y="93" text-anchor="end">0</text><text x="47" y="143" text-anchor="end">−50</text><text x="14" y="95" transform="rotate(-90 14 95)" text-anchor="middle">t° sôi (°C)</text></g><g fill="currentColor"><circle cx="95" cy="69.5" r="4"/><circle cx="155" cy="174" r="4"/><circle cx="215" cy="156" r="4"/><circle cx="275" cy="124" r="4"/></g><path d="M155 174 L215 156 L275 124" stroke="currentColor" fill="none" stroke-width="1.5"/><path d="M95 69.5 L155 174" stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="4 3"/><g fill="currentColor" text-anchor="middle"><text x="95" y="198">HF</text><text x="155" y="198">HCl</text><text x="215" y="198">HBr</text><text x="275" y="198">HI</text><text x="112" y="60">20 °C</text><text x="175" y="167">−85</text><text x="235" y="149">−67</text><text x="275" y="114">−35</text></g></svg>`;

export default {
  title: "Hydrogen halide, hydrohalic acid và muối halide",
  goals: [
    r`Giải thích được xu hướng nhiệt độ sôi của các hydrogen halide và vì sao $\mathrm{HF}$ sôi cao bất thường.`,
    r`So sánh được tính acid của các hydrohalic acid và tính khử của các ion halide; nêu được phản ứng đặc trưng của $\mathrm{HF}$ với thủy tinh.`,
    r`Nhận biết được các ion halide bằng dung dịch $\mathrm{AgNO_3}$ và nêu được ứng dụng của $\mathrm{HCl}$, $\mathrm{HF}$, $\mathrm{NaCl}$.`,
  ],
  blocks: [
    { type: "heading", text: "Hydrogen halide và nhiệt độ sôi" },
    {
      type: "text",
      text: r`Hydrogen halide là hợp chất $\mathrm{HX}$ của hydrogen với halogen: $\mathrm{HF}$, $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$. Ở điều kiện thường chúng là chất khí (riêng HF sôi ở khoảng $20\,^\circ\mathrm{C}$ nên rất dễ hóa lỏng), tan rất tốt trong nước. Dung dịch của chúng trong nước gọi là hydrohalic acid: hydrofluoric acid, hydrochloric acid, hydrobromic acid, hydroiodic acid.`,
    },
    {
      type: "figure",
      svg: NHIET_DO_SOI,
      caption: "Nhiệt độ sôi gần đúng của các hydrogen halide. HF sôi cao bất thường nhờ liên kết hydrogen.",
    },
    {
      type: "text",
      text: r`Từ $\mathrm{HCl}$ đến $\mathrm{HI}$, khối lượng và kích thước phân tử tăng nên tương tác van der Waals mạnh dần, nhiệt độ sôi tăng dần. Riêng $\mathrm{HF}$ nhẹ nhất nhưng sôi cao nhất: F có độ âm điện rất lớn nên giữa các phân tử HF có liên kết hydrogen $\mathrm{F{-}H \cdots F}$.`,
    },
    { type: "heading", text: "Tính acid" },
    {
      type: "key",
      title: "Tính acid của hydrohalic acid",
      text: r`Tính acid tăng dần: $\mathrm{HF < HCl < HBr < HI}$. $\mathrm{HF}$ là acid yếu; $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$ là acid mạnh. Nguyên nhân: từ F đến I, bán kính nguyên tử tăng, liên kết $\mathrm{H{-}X}$ dài hơn và kém bền hơn, nên phân tử càng dễ phân li ra ion $\mathrm{H^+}$.`,
    },
    {
      type: "text",
      text: r`Hydrochloric acid có đầy đủ tính chất của một acid mạnh: làm quỳ tím hóa đỏ; tác dụng với kim loại đứng trước hydrogen ($\mathrm{Fe + 2HCl \to FeCl_2 + H_2}$), với oxide base, base và nhiều muối ($\mathrm{CaCO_3 + 2HCl \to CaCl_2 + CO_2 + H_2O}$).`,
    },
    {
      type: "text",
      text: r`Hydrofluoric acid tuy yếu nhưng có một tính chất riêng: ăn mòn thủy tinh, vì tác dụng được với silicon dioxide có trong thủy tinh: $\mathrm{SiO_2 + 4HF \to SiF_4 + 2H_2O}$. Vì vậy dung dịch HF được đựng trong bình nhựa, không đựng trong chai thủy tinh, và được dùng để khắc chữ, hoa văn lên thủy tinh.`,
    },
    { type: "heading", text: "Tính khử của ion halide" },
    {
      type: "key",
      title: "Tính khử của ion halide",
      text: r`Tính khử tăng dần: $\mathrm{F^- < Cl^- < Br^- < I^-}$. Ion có bán kính càng lớn thì electron ngoài cùng càng xa hạt nhân, càng dễ bị lấy đi.`,
    },
    {
      type: "list",
      items: [
        r`$\mathrm{Cl^-}$ khử yếu: $\mathrm{NaCl}$ rắn tác dụng với $\mathrm{H_2SO_4}$ đặc khi đun nóng chỉ tạo khí $\mathrm{HCl}$, không có phản ứng oxi hóa – khử: $\mathrm{NaCl + H_2SO_4 \to NaHSO_4 + HCl}$. Đây là cách điều chế HCl trong phòng thí nghiệm.`,
        r`$\mathrm{Br^-}$ khử mạnh hơn, đưa S từ $+6$ về $+4$: $\mathrm{2NaBr + 2H_2SO_4 \to Na_2SO_4 + Br_2 + SO_2 + 2H_2O}$.`,
        r`$\mathrm{I^-}$ khử mạnh nhất, đưa S về tận $-2$: $\mathrm{8NaI + 5H_2SO_4 \to 4Na_2SO_4 + 4I_2 + H_2S + 4H_2O}$.`,
      ],
    },
    { type: "heading", text: "Nhận biết ion halide" },
    {
      type: "table",
      table: {
        head: ["Ion trong dung dịch", r`Thêm dung dịch $\mathrm{AgNO_3}$`],
        rows: [
          [r`$\mathrm{F^-}$`, r`Không có kết tủa ($\mathrm{AgF}$ tan)`],
          [r`$\mathrm{Cl^-}$`, r`Kết tủa trắng $\mathrm{AgCl}$`],
          [r`$\mathrm{Br^-}$`, r`Kết tủa vàng nhạt $\mathrm{AgBr}$`],
          [r`$\mathrm{I^-}$`, r`Kết tủa vàng $\mathrm{AgI}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Ví dụ: $\mathrm{NaCl + AgNO_3 \to AgCl\downarrow + NaNO_3}$. Phản ứng này dùng để nhận biết ion chloride trong nước, trong muối ăn hay trong dung dịch hydrochloric acid.`,
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`$\mathrm{NaCl}$: gia vị, bảo quản thực phẩm; dung dịch $\mathrm{NaCl}$ $0{,}9\%$ là nước muối sinh lí; nguyên liệu điện phân sản xuất $\mathrm{NaOH}$, $\mathrm{Cl_2}$, $\mathrm{H_2}$.`,
        r`$\mathrm{HCl}$: làm sạch gỉ trên bề mặt kim loại trước khi sơn, mạ; sản xuất nhiều hóa chất. Dịch vị dạ dày của người có chứa hydrochloric acid loãng.`,
        r`$\mathrm{HF}$: khắc thủy tinh, sản xuất hợp chất chứa fluorine như chất chống dính Teflon.`,
      ],
    },
    {
      type: "example",
      q: r`Cho dung dịch chứa $5{,}85$ gam $\mathrm{NaCl}$ tác dụng với dung dịch $\mathrm{AgNO_3}$ dư. Tính khối lượng kết tủa thu được. Cho $\mathrm{Na} = 23$, $\mathrm{Cl} = 35{,}5$, $\mathrm{Ag} = 108$.`,
      steps: [
        r`$\mathrm{NaCl + AgNO_3 \to AgCl\downarrow + NaNO_3}$. Kết tủa là $\mathrm{AgCl}$ màu trắng.`,
        r`$n_{\mathrm{NaCl}} = \dfrac{5{,}85}{58{,}5} = 0{,}1$ mol, nên $n_{\mathrm{AgCl}} = 0{,}1$ mol.`,
        r`$M_{\mathrm{AgCl}} = 108 + 35{,}5 = 143{,}5$ g/mol.`,
        r`$m_{\mathrm{AgCl}} = 0{,}1 \times 143{,}5 = 14{,}35$ gam.`,
      ],
    },
    {
      type: "example",
      q: r`Có ba lọ mất nhãn đựng riêng các dung dịch $\mathrm{NaF}$, $\mathrm{NaCl}$, $\mathrm{NaI}$. Dùng một thuốc thử để nhận biết chúng.`,
      steps: [
        r`Lấy mỗi lọ một ít làm mẫu thử, nhỏ vào mỗi mẫu vài giọt dung dịch $\mathrm{AgNO_3}$.`,
        r`Mẫu không có kết tủa là $\mathrm{NaF}$, vì $\mathrm{AgF}$ tan.`,
        r`Mẫu có kết tủa trắng là $\mathrm{NaCl}$: $\mathrm{NaCl + AgNO_3 \to AgCl\downarrow + NaNO_3}$.`,
        r`Mẫu có kết tủa vàng là $\mathrm{NaI}$: $\mathrm{NaI + AgNO_3 \to AgI\downarrow + NaNO_3}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dãy nào sau đây xếp các acid theo chiều tính acid tăng dần?`,
      options: [r`$\mathrm{HF, HCl, HBr, HI}$`, r`$\mathrm{HI, HBr, HCl, HF}$`, r`$\mathrm{HCl, HF, HBr, HI}$`, r`$\mathrm{HF, HI, HBr, HCl}$`],
      answer: 0,
      explain: r`Từ F đến I, liên kết $\mathrm{H{-}X}$ dài dần và kém bền dần, phân tử càng dễ phân li ra $\mathrm{H^+}$. Vì vậy tính acid tăng dần từ $\mathrm{HF}$ (acid yếu) đến $\mathrm{HI}$ (acid mạnh nhất trong dãy).`,
    },
    {
      kind: "choice",
      q: r`Dung dịch acid nào sau đây không được đựng trong chai thủy tinh?`,
      options: [r`Hydrochloric acid.`, r`Hydrobromic acid.`, r`Hydroiodic acid.`, r`Hydrofluoric acid.`],
      answer: 3,
      explain: r`Hydrofluoric acid tác dụng với silicon dioxide trong thủy tinh: $\mathrm{SiO_2 + 4HF \to SiF_4 + 2H_2O}$, làm thủy tinh bị ăn mòn. Vì vậy HF được đựng trong bình nhựa.`,
    },
    {
      kind: "short",
      q: r`Cho $100$ mL dung dịch $\mathrm{NaBr}$ $0{,}2$ M tác dụng với dung dịch $\mathrm{AgNO_3}$ dư. Tính khối lượng kết tủa (gam) thu được. Cho $\mathrm{Br} = 80$, $\mathrm{Ag} = 108$. (Làm tròn kết quả đến hàng phần trăm.)`,
      answer: "3,76",
      steps: [
        r`$n_{\mathrm{NaBr}} = 0{,}1 \times 0{,}2 = 0{,}02$ mol.`,
        r`$\mathrm{NaBr + AgNO_3 \to AgBr\downarrow + NaNO_3}$, nên $n_{\mathrm{AgBr}} = 0{,}02$ mol.`,
        r`$M_{\mathrm{AgBr}} = 108 + 80 = 188$ g/mol.`,
        r`$m = 0{,}02 \times 188 = 3{,}76$ gam.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho $3{,}6$ gam magnesium tác dụng hết với dung dịch $\mathrm{HCl}$ dư. Tính thể tích khí $\mathrm{H_2}$ (lít) thu được ở điều kiện chuẩn. Cho $\mathrm{Mg} = 24$; thể tích mol khí ở điều kiện chuẩn là $24{,}79$ L/mol. (Làm tròn kết quả đến hàng phần trăm.)`,
      answer: "3,72",
      steps: [
        r`$\mathrm{Mg + 2HCl \to MgCl_2 + H_2}$.`,
        r`$n_{\mathrm{Mg}} = \dfrac{3{,}6}{24} = 0{,}15$ mol, nên $n_{\mathrm{H_2}} = 0{,}15$ mol.`,
        r`$V = 0{,}15 \times 24{,}79 = 3{,}7185$ L.`,
        r`Làm tròn đến hàng phần trăm: $3{,}72$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về hydrogen halide và muối halide.`,
      statements: [
        {
          text: r`$\mathrm{HF}$ có nhiệt độ sôi cao nhất trong dãy $\mathrm{HF}$, $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$ vì giữa các phân tử HF có liên kết hydrogen.`,
          answer: true,
          explain: r`HF sôi ở khoảng $20\,^\circ\mathrm{C}$, còn HCl, HBr, HI đều sôi dưới $-30\,^\circ\mathrm{C}$. Liên kết hydrogen $\mathrm{F{-}H \cdots F}$ mạnh hơn hẳn tương tác van der Waals.`,
        },
        {
          text: r`Nhỏ dung dịch $\mathrm{AgNO_3}$ vào dung dịch $\mathrm{NaF}$ thấy xuất hiện kết tủa trắng.`,
          answer: false,
          explain: r`$\mathrm{AgF}$ tan trong nước nên không có kết tủa. Kết tủa trắng là dấu hiệu của ion $\mathrm{Cl^-}$ ($\mathrm{AgCl}$).`,
        },
        {
          text: r`Ion $\mathrm{Cl^-}$ có tính khử mạnh hơn ion $\mathrm{I^-}$.`,
          answer: false,
          explain: r`Tính khử của ion halide tăng dần từ $\mathrm{F^-}$ đến $\mathrm{I^-}$. Ion $\mathrm{I^-}$ lớn hơn, dễ nhường electron hơn nên khử mạnh hơn $\mathrm{Cl^-}$.`,
        },
        {
          text: r`$\mathrm{NaBr}$ rắn tác dụng với $\mathrm{H_2SO_4}$ đặc, đun nóng, tạo ra $\mathrm{Br_2}$ và khí $\mathrm{SO_2}$.`,
          answer: true,
          explain: r`$\mathrm{Br^-}$ đủ mạnh để khử S từ $+6$ xuống $+4$: $\mathrm{2NaBr + 2H_2SO_4 \to Na_2SO_4 + Br_2 + SO_2 + 2H_2O}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nhỏ dung dịch $\mathrm{AgNO_3}$ vào dung dịch muối X thấy tạo kết tủa màu vàng nhạt. X là`,
      options: [r`$\mathrm{NaCl}$`, r`$\mathrm{NaBr}$`, r`$\mathrm{NaF}$`, r`$\mathrm{NaI}$`],
      answer: 1,
      explain: r`Kết tủa vàng nhạt là $\mathrm{AgBr}$, nên X là $\mathrm{NaBr}$. $\mathrm{NaCl}$ cho kết tủa trắng, $\mathrm{NaI}$ cho kết tủa vàng, còn $\mathrm{NaF}$ không tạo kết tủa.`,
    },
  ],
};

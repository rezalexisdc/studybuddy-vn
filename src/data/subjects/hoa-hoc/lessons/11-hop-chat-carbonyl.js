// Hóa học 11, chương 6: Hợp chất carbonyl – aldehyde và ketone (danh pháp, tính chất vật lí, khử bằng NaBH₄, thuốc thử Tollens, Cu(OH)₂/OH⁻, phản ứng iodoform, ứng dụng).
const r = String.raw;

export default {
  title: "Hợp chất carbonyl: aldehyde và ketone",
  goals: [
    r`Phân biệt aldehyde và ketone, gọi tên các hợp chất carbonyl đơn giản.`,
    r`Viết được phương trình phản ứng khử bằng $\mathrm{NaBH_4}$, phản ứng với thuốc thử Tollens, với $\mathrm{Cu(OH)_2}$ trong môi trường kiềm và phản ứng iodoform.`,
    r`Dùng phản ứng tráng bạc để tính lượng chất và tìm công thức aldehyde.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm và danh pháp" },
    {
      type: "list",
      items: [
        r`Hợp chất carbonyl có nhóm $\mathrm{>C{=}O}$.`,
        r`Aldehyde: nhóm $\mathrm{-CHO}$ gắn với gốc hydrocarbon hoặc H. Ví dụ $\mathrm{HCHO}$, $\mathrm{CH_3CHO}$.`,
        r`Ketone: nhóm $\mathrm{>C{=}O}$ gắn với hai gốc hydrocarbon. Ví dụ $\mathrm{CH_3COCH_3}$.`,
        r`Aldehyde và ketone no, đơn chức, mạch hở có cùng công thức chung $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O}$.`,
      ],
    },
    {
      type: "key",
      title: "Tên thay thế",
      text: r`Aldehyde: tên hydrocarbon mạch chính (tính cả carbon của nhóm $\mathrm{-CHO}$, đánh số 1) bỏ "e" + "al". Ketone: tên hydrocarbon mạch chính bỏ "e" + số chỉ vị trí nhóm $\mathrm{C{=}O}$ + "one".`,
    },
    {
      type: "table",
      table: {
        head: ["Công thức", "Tên thay thế", "Tên thường"],
        rows: [
          [r`$\mathrm{HCHO}$`, "methanal", "formaldehyde"],
          [r`$\mathrm{CH_3CHO}$`, "ethanal", "acetaldehyde"],
          [r`$\mathrm{CH_3CH_2CHO}$`, "propanal", "propionaldehyde"],
          [r`$\mathrm{CH_3COCH_3}$`, "propanone", "acetone"],
          [r`$\mathrm{CH_3COCH_2CH_3}$`, "butanone", "methyl ethyl ketone"],
        ],
      },
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Phân tử aldehyde, ketone không có H gắn với O nên không tạo liên kết hydrogen với nhau. Vì vậy chúng sôi thấp hơn alcohol có cùng số carbon. Formaldehyde là chất khí; dung dịch formaldehyde khoảng 37% trong nước gọi là formalin. Acetone là chất lỏng dễ bay hơi, tan vô hạn trong nước, hòa tan được nhiều chất hữu cơ.`,
    },
    { type: "heading", text: "Phản ứng khử" },
    {
      type: "text",
      text: r`Chất khử $\mathrm{NaBH_4}$ (hoặc $\mathrm{LiAlH_4}$) cung cấp hydrogen, kí hiệu [H], biến nhóm $\mathrm{C{=}O}$ thành nhóm $\mathrm{CH{-}OH}$: aldehyde tạo alcohol bậc I, ketone tạo alcohol bậc II. Ví dụ: $\mathrm{CH_3CHO + 2[H] \xrightarrow{NaBH_4} CH_3CH_2OH}$ và $\mathrm{CH_3COCH_3 + 2[H] \xrightarrow{NaBH_4} CH_3CH(OH)CH_3}$.`,
    },
    { type: "heading", text: "Phản ứng oxi hóa aldehyde" },
    {
      type: "text",
      text: r`Nhóm $\mathrm{-CHO}$ dễ bị oxi hóa thành nhóm $\mathrm{-COOH}$. Ketone khó bị oxi hóa. Nhờ đó ta phân biệt được aldehyde với ketone.`,
    },
    {
      type: "list",
      items: [
        r`Thuốc thử Tollens (dung dịch $\mathrm{AgNO_3}$ trong $\mathrm{NH_3}$), đun nhẹ: bạc bám lên thành ống nghiệm sáng như gương (phản ứng tráng bạc): $\mathrm{RCHO + 2[Ag(NH_3)_2]OH \to RCOONH_4 + 2Ag\downarrow + 3NH_3 + H_2O}$.`,
        r`$\mathrm{Cu(OH)_2}$ trong môi trường kiềm, đun nóng: tạo kết tủa đỏ gạch $\mathrm{Cu_2O}$: $\mathrm{RCHO + 2Cu(OH)_2 + NaOH \xrightarrow{t^\circ} RCOONa + Cu_2O\downarrow + 3H_2O}$.`,
        r`Aldehyde cũng làm mất màu nước bromine: $\mathrm{RCHO + Br_2 + H_2O \to RCOOH + 2HBr}$.`,
      ],
    },
    {
      type: "key",
      title: "Tỉ lệ trong phản ứng tráng bạc",
      text: r`Aldehyde đơn chức RCHO: 1 mol cho 2 mol Ag. Riêng formaldehyde HCHO có thể xem như có hai nhóm $\mathrm{-CHO}$: 1 mol cho 4 mol Ag.`,
    },
    {
      type: "example",
      q: r`Cho 2,9 g một aldehyde no, đơn chức, mạch hở X tác dụng với lượng dư thuốc thử Tollens, thu được 10,8 g Ag. Xác định X. Cho nguyên tử khối: H = 1; C = 12; O = 16; Ag = 108.`,
      steps: [
        r`Số mol Ag: $10{,}8 : 108 = 0{,}1$ mol.`,
        r`Nếu X là HCHO thì $n_\mathrm{X} = 0{,}1 : 4 = 0{,}025$ mol, $M = 2{,}9 : 0{,}025 = 116 \ne 30$. Loại.`,
        r`Vậy X là RCHO: $n_\mathrm{X} = 0{,}1 : 2 = 0{,}05$ mol, $M_\mathrm{X} = 2{,}9 : 0{,}05 = 58$.`,
        r`$\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O}$: $14n + 16 = 58$, $n = 3$. X là $\mathrm{CH_3CH_2CHO}$ (propanal).`,
      ],
    },
    { type: "heading", text: "Phản ứng iodoform" },
    {
      type: "text",
      text: r`Hợp chất có nhóm $\mathrm{CH_3CO-}$ (như acetone, butanone, acetaldehyde) tác dụng với iodine trong dung dịch $\mathrm{NaOH}$ tạo kết tủa màu vàng iodoform $\mathrm{CHI_3}$, có mùi đặc trưng: $\mathrm{CH_3COCH_3 + 3I_2 + 4NaOH \to CH_3COONa + CHI_3\downarrow + 3NaI + 3H_2O}$.`,
    },
    {
      type: "key",
      title: "Dùng phản ứng iodoform",
      text: r`Phản ứng iodoform giúp nhận ra nhóm methyl ketone $\mathrm{CH_3CO-}$. Ví dụ butanone $\mathrm{CH_3COCH_2CH_3}$ có phản ứng, còn pentan-3-one $\mathrm{CH_3CH_2COCH_2CH_3}$ thì không.`,
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Formaldehyde: sản xuất nhựa phenol formaldehyde, keo dán gỗ; formalin dùng ngâm mẫu sinh vật. Formaldehyde độc, bị cấm dùng trong thực phẩm.`,
        r`Acetone: dung môi pha sơn, chất tẩy sơn móng tay, nguyên liệu tổng hợp hữu cơ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chất nào sau đây cho phản ứng iodoform (tạo kết tủa vàng $\mathrm{CHI_3}$ với $\mathrm{I_2}$ trong dung dịch $\mathrm{NaOH}$)?`,
      options: ["propanal", "pentan-3-one", "butanone", "methanal"],
      answer: 2,
      explain: r`Butanone $\mathrm{CH_3COCH_2CH_3}$ có nhóm $\mathrm{CH_3CO-}$ nên cho phản ứng iodoform. Propanal $\mathrm{CH_3CH_2CHO}$, pentan-3-one và methanal đều không có nhóm $\mathrm{CH_3CO-}$.`,
    },
    {
      kind: "choice",
      q: r`Khử butanone $\mathrm{CH_3COCH_2CH_3}$ bằng $\mathrm{NaBH_4}$ thu được`,
      options: ["butan-2-ol", "butan-1-ol", "butanal", "2-methylpropan-1-ol"],
      answer: 0,
      explain: r`Ketone bị khử thành alcohol bậc II, mạch carbon giữ nguyên: nhóm $\mathrm{C{=}O}$ ở carbon 2 thành $\mathrm{CH{-}OH}$. Sản phẩm là $\mathrm{CH_3CH(OH)CH_2CH_3}$, butan-2-ol.`,
    },
    {
      kind: "choice",
      q: r`Thuốc thử nào sau đây dùng để phân biệt acetaldehyde với acetone?`,
      options: [r`dung dịch $\mathrm{NaCl}$`, "quỳ tím", "kim loại sodium", "thuốc thử Tollens"],
      answer: 3,
      explain: r`Acetaldehyde có phản ứng tráng bạc với thuốc thử Tollens, acetone thì không. Cả hai chất đều không phản ứng với $\mathrm{NaCl}$, quỳ tím hay sodium.`,
    },
    {
      kind: "tf",
      q: r`Acetone $\mathrm{CH_3COCH_3}$ là dung môi quen thuộc, có trong nước rửa sơn móng tay.`,
      statements: [
        {
          text: r`Acetone tham gia phản ứng tráng bạc.`,
          answer: false,
          explain: r`Acetone là ketone, không có nhóm $\mathrm{-CHO}$, nên không phản ứng với thuốc thử Tollens.`,
        },
        {
          text: r`Tên thay thế của acetone là propanone.`,
          answer: true,
          explain: r`Mạch chính có 3 carbon (propane), nhóm $\mathrm{C{=}O}$ ở carbon 2. Tên đầy đủ là propan-2-one, thường gọi gọn là propanone vì nhóm $\mathrm{C{=}O}$ chỉ có thể ở giữa.`,
        },
        {
          text: r`Acetone tác dụng với $\mathrm{I_2}$ trong dung dịch $\mathrm{NaOH}$ tạo kết tủa màu vàng.`,
          answer: true,
          explain: r`Acetone có nhóm $\mathrm{CH_3CO-}$ nên cho phản ứng iodoform, tạo kết tủa vàng $\mathrm{CHI_3}$.`,
        },
        {
          text: r`Khử acetone bằng $\mathrm{NaBH_4}$ thu được propan-1-ol.`,
          answer: false,
          explain: r`Ketone bị khử thành alcohol bậc II: acetone tạo propan-2-ol $\mathrm{CH_3CH(OH)CH_3}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho 2,25 g formaldehyde tác dụng với lượng dư thuốc thử Tollens. Tính khối lượng Ag thu được (gam). Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: H = 1; C = 12; O = 16; Ag = 108.`,
      answer: "32,4",
      steps: [
        r`Số mol HCHO: $2{,}25 : 30 = 0{,}075$ mol.`,
        r`1 mol HCHO cho 4 mol Ag, nên $n_\mathrm{Ag} = 4 \cdot 0{,}075 = 0{,}3$ mol.`,
        r`$m_\mathrm{Ag} = 0{,}3 \cdot 108 = 32{,}4$ g.`,
      ],
    },
    {
      kind: "short",
      q: r`Có bao nhiêu hợp chất carbonyl (aldehyde và ketone) mạch hở có công thức phân tử $\mathrm{C_4H_8O}$?`,
      answer: "3",
      steps: [
        r`Aldehyde $\mathrm{C_3H_7CHO}$: gốc $\mathrm{C_3H_7}$ có hai dạng, cho butanal $\mathrm{CH_3CH_2CH_2CHO}$ và 2-methylpropanal $\mathrm{(CH_3)_2CHCHO}$.`,
        r`Ketone: nhóm $\mathrm{C{=}O}$ phải nằm giữa hai carbon. Với 4 carbon chỉ có butanone $\mathrm{CH_3COCH_2CH_3}$.`,
        r`Tổng cộng: $2 + 1 = 3$ hợp chất.`,
      ],
    },
  ],
};

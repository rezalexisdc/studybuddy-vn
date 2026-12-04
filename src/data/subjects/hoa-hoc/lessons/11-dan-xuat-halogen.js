// Hóa học 11, chương 5: Dẫn xuất halogen (khái niệm, danh pháp, tính chất, phản ứng thế, phản ứng tách theo quy tắc Zaitsev, ứng dụng).
const r = String.raw;

export default {
  title: "Dẫn xuất halogen",
  goals: [
    r`Nêu được khái niệm, gọi được tên một số dẫn xuất halogen đơn giản.`,
    r`Viết được phương trình phản ứng thế nguyên tử halogen bằng nhóm $\mathrm{-OH}$ và phản ứng tách hydrogen halide.`,
    r`Dùng quy tắc Zaitsev để xác định sản phẩm chính của phản ứng tách.`,
  ],
  blocks: [
    { type: "heading", text: "Khái niệm và danh pháp" },
    {
      type: "key",
      title: "Dẫn xuất halogen",
      text: r`Khi thay một hay nhiều nguyên tử hydrogen trong phân tử hydrocarbon bằng nguyên tử halogen (F, Cl, Br, I), ta được dẫn xuất halogen của hydrocarbon. Dẫn xuất monohalogen thường viết là R–X.`,
    },
    {
      type: "text",
      text: r`Bậc của dẫn xuất halogen là bậc của nguyên tử carbon gắn với halogen: $\mathrm{CH_3CH_2Cl}$ bậc I, $\mathrm{CH_3CHClCH_3}$ bậc II, $\mathrm{(CH_3)_3CCl}$ bậc III.`,
    },
    {
      type: "key",
      title: "Tên thay thế",
      text: r`Tên = số chỉ vị trí halogen + tên halogen (fluoro, chloro, bromo, iodo) + tên hydrocarbon mạch chính. Mạch chính được đánh số như với hydrocarbon.`,
    },
    {
      type: "table",
      table: {
        head: ["Công thức", "Tên thay thế", "Tên thường"],
        rows: [
          [r`$\mathrm{CH_3CH_2Cl}$`, "chloroethane", "ethyl chloride"],
          [r`$\mathrm{CH_3CHBrCH_3}$`, "2-bromopropane", "isopropyl bromide"],
          [r`$\mathrm{CHCl_3}$`, "trichloromethane", "chloroform"],
          [r`$\mathrm{CH_2{=}CHCl}$`, "chloroethene", "vinyl chloride"],
        ],
      },
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Ở điều kiện thường, một số chất nhỏ như $\mathrm{CH_3Cl}$, $\mathrm{CH_3Br}$, $\mathrm{C_2H_5Cl}$ là chất khí; phần lớn các chất khác là chất lỏng hoặc rắn. Dẫn xuất halogen hầu như không tan trong nước, tan tốt trong dung môi hữu cơ. Chúng sôi cao hơn hydrocarbon tương ứng vì phân tử khối lớn hơn và liên kết C–X phân cực.`,
    },
    { type: "heading", text: "Phản ứng thế nguyên tử halogen" },
    {
      type: "text",
      text: r`Liên kết C–X phân cực về phía halogen. Đun nóng dẫn xuất halogen với dung dịch kiềm (trong nước), nhóm $\mathrm{-OH}$ thay thế nguyên tử halogen, tạo alcohol: $\mathrm{CH_3CH_2Br + NaOH \xrightarrow{t^\circ} CH_3CH_2OH + NaBr}$.`,
    },
    {
      type: "text",
      text: r`Để nhận ra halogen trong dẫn xuất, ta làm theo thứ tự: đun với dung dịch $\mathrm{NaOH}$ để tách halogen ra thành ion $\mathrm{X^-}$; acid hóa bằng $\mathrm{HNO_3}$ để trung hòa kiềm dư; rồi nhỏ dung dịch $\mathrm{AgNO_3}$ vào sẽ có kết tủa ($\mathrm{AgCl}$ trắng, $\mathrm{AgBr}$ vàng nhạt). Nhỏ thẳng $\mathrm{AgNO_3}$ vào dẫn xuất halogen thì không có kết tủa, vì halogen đang liên kết cộng hóa trị, không ở dạng ion.`,
    },
    {
      type: "example",
      q: r`Đun 10,9 g bromoethane $\mathrm{C_2H_5Br}$ với lượng dư dung dịch $\mathrm{NaOH}$ đến phản ứng hoàn toàn. Acid hóa dung dịch bằng $\mathrm{HNO_3}$ rồi thêm lượng dư dung dịch $\mathrm{AgNO_3}$. Tính khối lượng kết tủa. Cho nguyên tử khối: H = 1; C = 12; Br = 80; Ag = 108.`,
      steps: [
        r`$M_\mathrm{C_2H_5Br} = 24 + 5 + 80 = 109$. Số mol: $10{,}9 : 109 = 0{,}1$ mol.`,
        r`$\mathrm{C_2H_5Br + NaOH \to C_2H_5OH + NaBr}$: tạo 0,1 mol $\mathrm{NaBr}$.`,
        r`$\mathrm{NaBr + AgNO_3 \to AgBr\downarrow + NaNO_3}$: tạo 0,1 mol $\mathrm{AgBr}$.`,
        r`Khối lượng kết tủa: $0{,}1 \cdot 188 = 18{,}8$ g.`,
      ],
    },
    { type: "heading", text: "Phản ứng tách hydrogen halide" },
    {
      type: "text",
      text: r`Đun dẫn xuất halogen với $\mathrm{KOH}$ (hoặc $\mathrm{NaOH}$) hòa tan trong ethanol, nguyên tử halogen bị tách ra cùng một nguyên tử H ở carbon bên cạnh, tạo liên kết đôi: $\mathrm{CH_3CH_2Br + KOH \xrightarrow{C_2H_5OH,\ t^\circ} CH_2{=}CH_2 + KBr + H_2O}$.`,
    },
    {
      type: "key",
      title: "Quy tắc Zaitsev",
      text: r`Trong phản ứng tách HX, nguyên tử X ưu tiên tách ra cùng với nguyên tử H ở carbon bên cạnh có bậc cao hơn (có ít H hơn). Sản phẩm chính là alkene có nhiều nhóm thế hơn ở hai carbon của liên kết đôi.`,
    },
    {
      type: "example",
      q: r`Đun 2-bromobutane $\mathrm{CH_3CHBrCH_2CH_3}$ với $\mathrm{KOH}$ trong ethanol. Xác định sản phẩm chính và sản phẩm phụ.`,
      steps: [
        r`Carbon mang Br ($\mathrm{C^2}$) có hai carbon bên cạnh: $\mathrm{C^1}$ (nhóm $\mathrm{CH_3}$, bậc I) và $\mathrm{C^3}$ (nhóm $\mathrm{CH_2}$, bậc II).`,
        r`Tách H ở $\mathrm{C^3}$ (bậc cao hơn) cho but-2-ene $\mathrm{CH_3CH{=}CHCH_3}$: sản phẩm chính.`,
        r`Tách H ở $\mathrm{C^1}$ cho but-1-ene $\mathrm{CH_2{=}CHCH_2CH_3}$: sản phẩm phụ.`,
        r`But-2-ene còn có hai dạng cis và trans, nên tổng cộng thu được 3 alkene.`,
      ],
    },
    { type: "heading", text: "Ứng dụng và tác hại" },
    {
      type: "list",
      items: [
        r`Nguyên liệu tổng hợp: vinyl chloride dùng sản xuất nhựa PVC; tetrafluoroethene $\mathrm{CF_2{=}CF_2}$ dùng sản xuất Teflon chống dính.`,
        r`Dung môi, chất gây mê (trước đây dùng chloroform), thuốc bảo vệ thực vật.`,
        r`Các CFC (như $\mathrm{CF_2Cl_2}$) từng dùng làm chất làm lạnh, nhưng phá hủy tầng ozone nên đã bị cấm. Nhiều dẫn xuất halogen độc, khó phân hủy, tích tụ lâu trong môi trường.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tên theo danh pháp thay thế của $\mathrm{CH_3CHClCH_2CH_3}$ là`,
      options: ["2-chlorobutane", "3-chlorobutane", "1-chlorobutane", "2-chloropropane"],
      answer: 0,
      explain: r`Mạch chính có 4 carbon (butane). Đánh số từ đầu gần Cl hơn, Cl ở carbon số 2: 2-chlorobutane.`,
    },
    {
      kind: "choice",
      q: r`Đun 2-bromo-2-methylbutane $\mathrm{(CH_3)_2CBrCH_2CH_3}$ với $\mathrm{KOH}$ trong ethanol. Sản phẩm hữu cơ chính là`,
      options: ["2-methylbut-1-ene", "3-methylbut-1-ene", "2-methylbutan-2-ol", "2-methylbut-2-ene"],
      answer: 3,
      explain: r`Carbon mang Br có hai kiểu carbon bên cạnh: hai nhóm $\mathrm{CH_3}$ (bậc I) và nhóm $\mathrm{CH_2}$ (bậc II). Theo Zaitsev, H bị tách ở $\mathrm{CH_2}$, tạo $\mathrm{(CH_3)_2C{=}CHCH_3}$: 2-methylbut-2-ene. Alcohol chỉ tạo ra khi đun với dung dịch kiềm trong nước.`,
    },
    {
      kind: "choice",
      q: r`Các hợp chất CFC (chlorofluorocarbon) bị cấm sử dụng vì`,
      options: ["gây mưa acid", "phá hủy tầng ozone", "gây hiện tượng phú dưỡng", "làm nước bị nhiễm cứng"],
      answer: 1,
      explain: r`Trên tầng cao khí quyển, CFC bị phân hủy tạo nguyên tử chlorine, xúc tác cho phản ứng phân hủy ozone, làm thủng tầng ozone.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh làm thí nghiệm với chloroethane $\mathrm{CH_3CH_2Cl}$ và 2-chloropropane $\mathrm{CH_3CHClCH_3}$.`,
      statements: [
        {
          text: r`Đun chloroethane với dung dịch $\mathrm{NaOH}$ (dung môi nước) thu được ethanol.`,
          answer: true,
          explain: r`Nhóm $\mathrm{-OH}$ thế nguyên tử Cl: $\mathrm{CH_3CH_2Cl + NaOH \to CH_3CH_2OH + NaCl}$.`,
        },
        {
          text: r`Nhỏ dung dịch $\mathrm{AgNO_3}$ trực tiếp vào chloroethane thấy ngay kết tủa trắng.`,
          answer: false,
          explain: r`Cl trong chloroethane liên kết cộng hóa trị với carbon, không ở dạng ion $\mathrm{Cl^-}$, nên không tạo kết tủa $\mathrm{AgCl}$.`,
        },
        {
          text: r`Đun chloroethane với $\mathrm{KOH}$ trong ethanol thu được ethylene.`,
          answer: true,
          explain: r`Trong ethanol, kiềm gây phản ứng tách HCl: $\mathrm{CH_3CH_2Cl + KOH \to CH_2{=}CH_2 + KCl + H_2O}$.`,
        },
        {
          text: r`Phản ứng tách HCl từ 2-chloropropane tạo ra hai alkene khác nhau.`,
          answer: false,
          explain: r`Hai carbon bên cạnh carbon mang Cl đều là nhóm $\mathrm{CH_3}$ giống nhau, nên chỉ tạo một alkene là propene.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Đun 15,7 g 1-chloropropane với lượng dư dung dịch $\mathrm{NaOH}$ đến phản ứng hoàn toàn. Acid hóa dung dịch bằng $\mathrm{HNO_3}$, rồi thêm lượng dư dung dịch $\mathrm{AgNO_3}$. Tính khối lượng kết tủa thu được (gam). Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5; Ag = 108.`,
      answer: "28,7",
      steps: [
        r`$M_\mathrm{C_3H_7Cl} = 36 + 7 + 35{,}5 = 78{,}5$. Số mol: $15{,}7 : 78{,}5 = 0{,}2$ mol.`,
        r`Thủy phân hoàn toàn tạo 0,2 mol $\mathrm{NaCl}$.`,
        r`$\mathrm{NaCl + AgNO_3 \to AgCl\downarrow + NaNO_3}$: 0,2 mol $\mathrm{AgCl}$.`,
        r`Khối lượng kết tủa: $0{,}2 \cdot 143{,}5 = 28{,}7$ g.`,
      ],
    },
    {
      kind: "short",
      q: r`Đun 2-bromopentane $\mathrm{CH_3CHBrCH_2CH_2CH_3}$ với $\mathrm{KOH}$ trong ethanol. Thu được tối đa bao nhiêu alkene (tính cả đồng phân hình học)?`,
      answer: "3",
      steps: [
        r`Carbon mang Br ($\mathrm{C^2}$) có hai carbon bên cạnh: $\mathrm{C^1}$ và $\mathrm{C^3}$.`,
        r`Tách H ở $\mathrm{C^1}$: pent-1-ene $\mathrm{CH_2{=}CHCH_2CH_2CH_3}$, không có đồng phân hình học.`,
        r`Tách H ở $\mathrm{C^3}$: pent-2-ene $\mathrm{CH_3CH{=}CHCH_2CH_3}$, có dạng cis và trans.`,
        r`Tổng cộng: $1 + 2 = 3$ alkene.`,
      ],
    },
  ],
};

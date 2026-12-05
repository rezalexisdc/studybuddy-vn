// Địa lí 11, chương 1: Toàn cầu hoá và khu vực hoá kinh tế. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Toàn cầu hoá và khu vực hoá kinh tế",
  goals: [
    "Trình bày được các biểu hiện và hệ quả của toàn cầu hoá kinh tế.",
    "Trình bày được các biểu hiện, nguyên nhân và hệ quả của khu vực hoá kinh tế.",
    "Liên hệ được với Việt Nam; tính được tỉ lệ ngoại thương so với GDP và tốc độ tăng trưởng.",
  ],
  blocks: [
    { type: "heading", text: "Toàn cầu hoá kinh tế" },
    {
      type: "text",
      text: "Toàn cầu hoá kinh tế là quá trình các nền kinh tế trên thế giới liên kết ngày càng chặt chẽ, phụ thuộc lẫn nhau. Hàng hoá, dịch vụ, vốn, công nghệ và lao động đi lại giữa các nước ngày càng dễ dàng.",
    },
    {
      type: "list",
      items: [
        "Thương mại thế giới phát triển mạnh, tăng nhanh hơn sản xuất. Hàng rào thuế quan giảm dần.",
        "Đầu tư nước ngoài tăng nhanh, nhất là vào dịch vụ như tài chính, ngân hàng, viễn thông.",
        "Thị trường tài chính quốc tế mở rộng: ngân hàng các nước nối mạng với nhau, tiền vốn chuyển rất nhanh.",
        "Các công ty đa quốc gia có vai trò ngày càng lớn: có chi nhánh ở nhiều nước, nắm phần lớn thương mại và công nghệ.",
        "Các tổ chức quốc tế như WTO, IMF, Ngân hàng Thế giới đặt ra luật chơi chung.",
      ],
    },
    {
      type: "table",
      table: {
        head: ["Hệ quả", "Nội dung"],
        rows: [
          ["Tích cực", "Thúc đẩy sản xuất và tăng trưởng; mở rộng thị trường; chuyển giao công nghệ; tăng hợp tác quốc tế"],
          ["Tiêu cực", "Khoảng cách giàu nghèo dễ tăng; nước kém phát triển dễ bị phụ thuộc; cạnh tranh gay gắt; khủng hoảng ở một nơi lan nhanh ra nhiều nơi"],
        ],
      },
    },
    {
      type: "key",
      title: "Toàn cầu hoá là thời cơ và thách thức",
      text: "Thời cơ: thị trường, vốn, công nghệ, kinh nghiệm quản lí. Thách thức: cạnh tranh gay gắt, nguy cơ tụt hậu, ô nhiễm môi trường, giữ gìn bản sắc văn hoá. Nước nào chủ động hội nhập thì tận dụng được thời cơ.",
    },
    { type: "heading", text: "Khu vực hoá kinh tế" },
    {
      type: "text",
      text: "Khu vực hoá kinh tế là việc các nước trong một khu vực, thường gần nhau về địa lí, liên kết với nhau thành các tổ chức kinh tế. Nguyên nhân: các nước phát triển không đều, cạnh tranh ngày càng gay gắt, nên cần hợp tác để có sức mạnh lớn hơn.",
    },
    {
      type: "list",
      items: [
        "Một số tổ chức khu vực: Liên minh châu Âu (EU), Hiệp hội các quốc gia Đông Nam Á (ASEAN), Thị trường chung Nam Mỹ (MERCOSUR), Hiệp định Hoa Kỳ - Mê-hi-cô - Ca-na-đa (USMCA), Diễn đàn Hợp tác kinh tế châu Á - Thái Bình Dương (APEC).",
        "Hệ quả tích cực: tăng trưởng nhanh, tự do hoá thương mại và đầu tư trong khối, mở cửa thị trường từng nước, tạo đà cho toàn cầu hoá.",
        "Mặt trái: các nước phải nhường một phần quyền tự chủ kinh tế; hàng hoá trong nước chịu cạnh tranh mạnh hơn.",
      ],
    },
    {
      type: "key",
      title: "Việt Nam hội nhập",
      text: "Việt Nam gia nhập ASEAN năm 1995, APEC năm 1998, WTO năm 2007; đã kí nhiều hiệp định thương mại tự do như CPTPP, EVFTA, RCEP. Nhờ đó xuất khẩu và vốn đầu tư nước ngoài tăng mạnh.",
    },
    {
      type: "example",
      q: "Năm 2023, nước X có giá trị xuất khẩu 372 tỉ USD, nhập khẩu 358 tỉ USD, GDP 430 tỉ USD (số liệu giả định). Tính tỉ lệ tổng kim ngạch xuất nhập khẩu so với GDP và cán cân thương mại. Nhận xét mức độ mở cửa của nền kinh tế.",
      steps: [
        "Tổng kim ngạch xuất nhập khẩu = 372 + 358 = 730 tỉ USD.",
        "Tỉ lệ so với GDP = 730 : 430 × 100 ≈ 169,8%.",
        "Cán cân thương mại = xuất khẩu − nhập khẩu = 372 − 358 = 14 tỉ USD, dương nên xuất siêu.",
        "Ngoại thương lớn hơn cả GDP (gần 1,7 lần), nên nền kinh tế mở cửa rất mạnh, hội nhập sâu.",
        "Mặt trái: nền kinh tế dễ chịu ảnh hưởng khi thị trường thế giới biến động.",
      ],
    },
    {
      type: "example",
      q: "Vốn đầu tư trực tiếp nước ngoài (FDI) thực hiện ở nước X năm 2015 là 12,5 tỉ USD, năm 2023 là 20,0 tỉ USD (số liệu giả định). Tính tốc độ tăng trưởng năm 2023 so với năm 2015 (lấy năm 2015 = 100%).",
      steps: [
        "Tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100.",
        "20,0 : 12,5 × 100 = 160%.",
        "Nghĩa là năm 2023 vốn FDI bằng 160% năm 2015, tức tăng thêm 60%.",
        "Đây là một biểu hiện của toàn cầu hoá: vốn đầu tư nước ngoài tăng nhanh.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Biểu hiện nào sau đây thuộc về toàn cầu hoá kinh tế?",
      options: [
        "Các nước đóng cửa thị trường để bảo vệ sản xuất trong nước",
        "Thương mại thế giới giảm dần",
        "Các công ty đa quốc gia có vai trò ngày càng lớn",
        "Vốn đầu tư chỉ lưu chuyển trong từng quốc gia",
      ],
      answer: 2,
      explain: "Công ty đa quốc gia có chi nhánh ở nhiều nước, nắm nhiều vốn và công nghệ, là động lực của toàn cầu hoá. Ba phương án còn lại đi ngược với toàn cầu hoá.",
    },
    {
      kind: "choice",
      q: "Việt Nam trở thành thành viên của Tổ chức Thương mại Thế giới (WTO) vào năm",
      options: ["2007", "1995", "1998", "2015"],
      answer: 0,
      explain: "Việt Nam gia nhập WTO năm 2007. Năm 1995 là năm Việt Nam gia nhập ASEAN, năm 1998 gia nhập APEC.",
    },
    {
      kind: "choice",
      q: "Tổ chức nào sau đây là một liên kết kinh tế khu vực ở Nam Mỹ?",
      options: ["EU", "MERCOSUR", "ASEAN", "USMCA"],
      answer: 1,
      explain: "MERCOSUR là Thị trường chung Nam Mỹ. EU ở châu Âu, ASEAN ở Đông Nam Á, USMCA ở Bắc Mỹ.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về toàn cầu hoá và khu vực hoá kinh tế.",
      statements: [
        { text: "Toàn cầu hoá giúp các nước đang phát triển có thêm vốn, công nghệ và thị trường.", answer: true, explain: "Đây là thời cơ lớn mà toàn cầu hoá mang lại cho các nước đang phát triển." },
        { text: "Toàn cầu hoá làm khoảng cách giàu nghèo giữa các nước luôn thu hẹp.", answer: false, explain: "Các nước giàu hưởng lợi nhiều hơn nên khoảng cách giàu nghèo có thể còn tăng lên." },
        { text: "Một nguyên nhân của khu vực hoá là cạnh tranh giữa các khu vực ngày càng gay gắt.", answer: true, explain: "Các nước liên kết lại để tăng sức cạnh tranh với các khu vực và các nền kinh tế lớn khác." },
        { text: "Khi tham gia khu vực hoá, các nước giữ nguyên toàn bộ quyền tự chủ về kinh tế.", answer: false, explain: "Các nước phải tuân theo luật chơi chung của khối, nhường một phần quyền tự chủ (ví dụ về thuế quan)." },
      ],
    },
    {
      kind: "short",
      q: "Một nước có giá trị xuất khẩu 250 tỉ USD, nhập khẩu 230 tỉ USD và GDP 400 tỉ USD (số liệu giả định). Tổng kim ngạch xuất nhập khẩu bằng bao nhiêu phần trăm GDP? (Làm tròn đến hàng đơn vị.)",
      answer: "120",
      steps: ["Tổng kim ngạch = 250 + 230 = 480 tỉ USD.", "Tỉ lệ = 480 : 400 × 100 = 120.", "Đáp số: 120%."],
    },
    {
      kind: "short",
      q: "Kim ngạch xuất nhập khẩu của một nước tăng từ 160 tỉ USD năm 2010 lên 544 tỉ USD năm 2020 (số liệu giả định). Năm 2020 gấp bao nhiêu lần năm 2010? (Làm tròn đến một chữ số thập phân.)",
      answer: "3,4",
      steps: ["Số lần = giá trị năm 2020 : giá trị năm 2010.", "544 : 160 = 3,4.", "Đáp số: 3,4 lần."],
    },
  ],
};

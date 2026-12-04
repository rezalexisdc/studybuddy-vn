// Địa lí 11, chương 2: Mỹ La-tinh: kinh tế và tình hình Bra-xin. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Mỹ La-tinh: kinh tế và tình hình Bra-xin",
  goals: [
    "Trình bày được tình hình phát triển kinh tế chung của Mỹ La-tinh và nguyên nhân.",
    "Nêu được các ngành kinh tế chính và sản phẩm nổi bật.",
    "Trình bày được một số nét chính về kinh tế Bra-xin; tính được cán cân thương mại, tốc độ tăng trưởng, tỉ lệ nợ so với GDP.",
  ],
  blocks: [
    { type: "heading", text: "Tình hình kinh tế chung" },
    {
      type: "list",
      items: [
        "Tốc độ tăng trưởng kinh tế không đều, thiếu ổn định: có giai đoạn tăng nhanh, có giai đoạn suy thoái, lạm phát cao.",
        "Nhiều nước vay nợ nước ngoài lớn; kinh tế phụ thuộc vào vốn và công ty nước ngoài.",
        "Xuất khẩu chủ yếu nguyên liệu thô: khoáng sản, nông sản. Khi giá thế giới giảm, kinh tế bị ảnh hưởng nặng.",
        "Một số nước có nền công nghiệp khá phát triển: Bra-xin, Mê-hi-cô, Ác-hen-ti-na, Chi-lê.",
        "Các nước đang cải cách kinh tế, đẩy mạnh liên kết khu vực (MERCOSUR) và mở rộng quan hệ với châu Á.",
      ],
    },
    {
      type: "key",
      title: "Vì sao kinh tế thiếu ổn định?",
      text: "Tình hình chính trị nhiều lúc không ổn định; phụ thuộc vào vốn và thị trường nước ngoài; xuất khẩu chủ yếu nguyên liệu thô nên dễ bị giá thế giới chi phối; chênh lệch giàu nghèo lớn làm thị trường trong nước hạn chế.",
    },
    { type: "heading", text: "Các ngành kinh tế" },
    {
      type: "table",
      table: {
        head: ["Ngành", "Đặc điểm nổi bật"],
        rows: [
          ["Công nghiệp", "Khai thác dầu mỏ, đồng, sắt, bạc; chế biến nông sản; một số nước có công nghiệp ô tô, hoá chất, chế tạo máy bay"],
          ["Nông nghiệp", "Nhiều đồn điền và trang trại lớn; cây công nghiệp, cây ăn quả nhiệt đới (cà phê, mía, đậu tương, chuối, ca cao); chăn nuôi bò thịt trên các đồng cỏ rộng"],
          ["Dịch vụ", "Du lịch (biển Ca-ri-bê, di tích văn minh cổ, rừng A-ma-dôn); thương mại; kênh đào Pa-na-ma nối Thái Bình Dương với Đại Tây Dương"],
        ],
      },
    },
    { type: "heading", text: "Bra-xin" },
    {
      type: "list",
      items: [
        "Quốc gia rộng nhất và đông dân nhất Mỹ La-tinh (hơn 200 triệu người, số liệu làm tròn). Thủ đô là Bra-xi-li-a; ngôn ngữ chính là tiếng Bồ Đào Nha.",
        "Nền kinh tế lớn nhất Mỹ La-tinh; là thành viên sáng lập nhóm BRICS và thành viên MERCOSUR.",
        "Công nghiệp: khai thác quặng sắt, dầu mỏ; luyện kim, ô tô, hoá chất, chế biến nông sản; chế tạo máy bay là ngành nổi bật.",
        "Nông nghiệp: đứng đầu thế giới về sản lượng cà phê; sản xuất và xuất khẩu rất nhiều đậu tương, mía đường, nước cam, thịt bò.",
        "Khó khăn: chênh lệch giàu nghèo lớn, nợ công cao, rừng A-ma-dôn bị chặt phá để lấy đất trồng trọt và chăn nuôi.",
      ],
    },
    {
      type: "key",
      title: "Nhớ về Bra-xin",
      text: "Thủ đô Bra-xi-li-a, nói tiếng Bồ Đào Nha, kinh tế lớn nhất Mỹ La-tinh, thành viên BRICS. Nổi bật: cà phê số một thế giới, đậu tương, mía, quặng sắt, chế tạo máy bay.",
    },
    {
      type: "example",
      q: "Năm 2023, nước X ở Mỹ La-tinh xuất khẩu 340 tỉ USD và nhập khẩu 250 tỉ USD (số liệu giả định). Tính cán cân thương mại và tỉ lệ xuất khẩu so với nhập khẩu.",
      steps: [
        "Cán cân thương mại = xuất khẩu − nhập khẩu = 340 − 250 = 90 tỉ USD.",
        "Kết quả dương nên nước X xuất siêu 90 tỉ USD.",
        "Tỉ lệ xuất khẩu so với nhập khẩu = 340 : 250 × 100 = 136%.",
        "Lưu ý: nếu xuất khẩu chủ yếu là quặng sắt, đậu tương, dầu thô thì khi giá thế giới giảm, mức xuất siêu này có thể giảm mạnh.",
      ],
    },
    {
      type: "example",
      q: "GDP của nước X là 1 600 tỉ USD năm 2022 và 1 648 tỉ USD năm 2023 (số liệu giả định). Tính tốc độ tăng trưởng GDP năm 2023.",
      steps: [
        "Tốc độ tăng trưởng = (GDP năm sau − GDP năm trước) : GDP năm trước × 100.",
        "Mức tăng: 1 648 − 1 600 = 48 tỉ USD.",
        "48 : 1 600 × 100 = 3%.",
        "Đáp số: GDP năm 2023 tăng 3% so với năm 2022.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Ngôn ngữ chính thức của Bra-xin là",
      options: ["tiếng Tây Ban Nha", "tiếng Anh", "tiếng Pháp", "tiếng Bồ Đào Nha"],
      answer: 3,
      explain: "Bra-xin từng là thuộc địa của Bồ Đào Nha nên dùng tiếng Bồ Đào Nha; phần lớn các nước Mỹ La-tinh khác dùng tiếng Tây Ban Nha.",
    },
    {
      kind: "choice",
      q: "Nguyên nhân chủ yếu làm kinh tế nhiều nước Mỹ La-tinh phát triển thiếu ổn định là",
      options: [
        "phụ thuộc vào vốn, thị trường nước ngoài và chính trị nhiều lúc bất ổn",
        "thiếu tài nguyên khoáng sản",
        "dân số quá ít, thiếu lao động",
        "khí hậu quá lạnh, khó sản xuất nông nghiệp",
      ],
      answer: 0,
      explain: "Mỹ La-tinh giàu tài nguyên và đủ lao động; nguyên nhân chính là phụ thuộc nước ngoài, xuất khẩu nguyên liệu thô và chính trị bất ổn.",
    },
    {
      kind: "choice",
      q: "Nông sản mà Bra-xin đứng đầu thế giới về sản lượng là",
      options: ["lúa gạo", "lúa mì", "cà phê", "chè"],
      answer: 2,
      explain: "Khí hậu nhiệt đới và đất tốt trên sơn nguyên giúp Bra-xin trở thành nước sản xuất cà phê lớn nhất thế giới.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về Bra-xin.",
      statements: [
        { text: "Thủ đô của Bra-xin là Ri-ô đê Gia-nê-rô.", answer: false, explain: "Thủ đô là Bra-xi-li-a. Ri-ô đê Gia-nê-rô là thành phố lớn, nổi tiếng về du lịch." },
        { text: "Bra-xin là thành viên của nhóm BRICS.", answer: true, explain: "Bra-xin là một trong các thành viên sáng lập nhóm BRICS." },
        { text: "Bra-xin có ngành chế tạo máy bay phát triển.", answer: true, explain: "Chế tạo máy bay là một ngành công nghiệp nổi bật của Bra-xin." },
        { text: "Việc mở rộng đất trồng trọt và chăn nuôi ở Bra-xin không ảnh hưởng đến rừng A-ma-dôn.", answer: false, explain: "Chặt phá rừng để lấy đất trồng đậu tương, nuôi bò là nguyên nhân lớn làm rừng A-ma-dôn bị thu hẹp." },
      ],
    },
    {
      kind: "short",
      q: "Một nước có GDP 700 tỉ USD và nợ nước ngoài 280 tỉ USD (số liệu giả định). Nợ nước ngoài bằng bao nhiêu phần trăm GDP? (Làm tròn đến hàng đơn vị.)",
      answer: "40",
      steps: ["Tỉ lệ = nợ nước ngoài : GDP × 100.", "280 : 700 × 100 = 40.", "Đáp số: 40%."],
    },
    {
      kind: "short",
      q: "GDP của một nước tăng từ 1 600 tỉ USD năm 2022 lên 1 656 tỉ USD năm 2023 (số liệu giả định). Tốc độ tăng trưởng GDP năm 2023 là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "3,5",
      steps: ["Mức tăng: 1 656 − 1 600 = 56 tỉ USD.", "Tốc độ tăng trưởng = 56 : 1 600 × 100 = 3,5.", "Đáp số: 3,5%."],
    },
  ],
};

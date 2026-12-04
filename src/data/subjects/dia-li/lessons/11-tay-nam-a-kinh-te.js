// Địa lí 11: Khu vực Tây Nam Á, kinh tế và vấn đề dầu mỏ.
export default {
  title: "Tây Nam Á: kinh tế và vấn đề dầu mỏ",
  goals: [
    "Trình bày được đặc điểm chung và sự khác biệt về kinh tế giữa các nước Tây Nam Á.",
    "Phân tích được vai trò của dầu mỏ đối với kinh tế khu vực và thế giới.",
    "Giải thích được vì sao dầu mỏ gắn với nhiều xung đột, và vì sao các nước đang đa dạng hoá kinh tế.",
    "Tính được cán cân xuất nhập khẩu, tỉ trọng và GDP bình quân đầu người từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Đặc điểm chung của nền kinh tế" },
    {
      type: "text",
      text: "Kinh tế Tây Nam Á phát triển không đều. Có những nước rất giàu nhờ dầu mỏ như Ca-ta, Cô-oét, Các Tiểu vương quốc A-rập Thống nhất. Có những nước còn nghèo, kinh tế bị tàn phá vì chiến tranh và xung đột.",
    },
    {
      type: "list",
      items: [
        "Nhiều nước dựa chủ yếu vào khai thác và xuất khẩu dầu mỏ, khí tự nhiên. Dầu khí là nguồn thu ngoại tệ lớn nhất.",
        "Công nghiệp: khai thác dầu khí, lọc hoá dầu, hoá chất, phân bón. Một số nước phát triển được công nghiệp chế biến và công nghệ cao, như Thổ Nhĩ Kỳ, I-xra-en.",
        "Nông nghiệp gặp khó vì khô hạn, ít đất trồng. Trồng trọt nhờ tưới tiêu ở đồng bằng Lưỡng Hà, ven Địa Trung Hải và các ốc đảo: lúa mì, chà là, bông, cây ăn quả. Chăn nuôi du mục cừu, dê, lạc đà.",
        "Dịch vụ phát triển nhanh: tài chính, vận tải hàng không, cảng biển, du lịch (kể cả du lịch tôn giáo).",
      ],
    },
    {
      type: "key",
      title: "Đa dạng hoá kinh tế",
      text: "Dầu mỏ là tài nguyên không tái tạo và giá dầu lên xuống thất thường. Vì vậy các nước giàu dầu đang đầu tư vào du lịch, tài chính, logistics, năng lượng tái tạo, công nghệ để giảm phụ thuộc vào xuất khẩu dầu mỏ.",
    },
    { type: "heading", text: "Vấn đề dầu mỏ" },
    {
      type: "list",
      items: [
        "Trữ lượng và sản lượng dầu mỏ của khu vực rất lớn, tập trung quanh vịnh Péc-xích (A-rập Xê-út, I-ran, I-rắc, Cô-oét, Các Tiểu vương quốc A-rập Thống nhất, Ca-ta).",
        "Phần lớn dầu được xuất khẩu sang châu Á, châu Âu... qua eo biển Hoóc-mút, kênh đào Xuy-ê và các đường ống dẫn dầu.",
        "Nhiều nước trong khu vực là thành viên Tổ chức các nước xuất khẩu dầu mỏ (OPEC). Quyết định tăng hay giảm sản lượng của họ ảnh hưởng đến giá dầu thế giới.",
        "Dầu mỏ mang lại giàu có nhưng cũng là nguyên nhân của nhiều cuộc tranh chấp, chiến tranh và sự can thiệp của các nước lớn.",
      ],
    },
    {
      type: "key",
      title: "Vì sao dầu mỏ Tây Nam Á quan trọng với thế giới?",
      text: "Dầu mỏ vẫn là nguồn năng lượng và nguyên liệu chính của nhiều ngành. Khu vực có trữ lượng lớn, chi phí khai thác thấp, xuất khẩu nhiều. Khi khu vực bất ổn, giá dầu thế giới thường tăng mạnh.",
    },
    {
      type: "example",
      q: "Năm 2023, một quốc gia ở Tây Nam Á có giá trị xuất khẩu 280 tỉ USD, trong đó dầu thô và sản phẩm dầu đạt 196 tỉ USD; giá trị nhập khẩu 190 tỉ USD (số liệu giả định). Tính cán cân xuất nhập khẩu và tỉ trọng dầu mỏ trong giá trị xuất khẩu. Nhận xét.",
      table: {
        head: ["Chỉ tiêu", "Giá trị (tỉ USD)"],
        rows: [
          ["Tổng giá trị xuất khẩu", "280"],
          ["Trong đó: dầu thô và sản phẩm dầu", "196"],
          ["Giá trị nhập khẩu", "190"],
        ],
      },
      steps: [
        "Cán cân xuất nhập khẩu = xuất khẩu − nhập khẩu = 280 − 190 = 90 tỉ USD.",
        "Cán cân dương nên quốc gia xuất siêu 90 tỉ USD.",
        "Tỉ trọng dầu mỏ = 196 : 280 × 100 = 70%.",
        "Nhận xét: xuất khẩu phụ thuộc rất lớn vào dầu mỏ (70%). Nếu giá dầu giảm mạnh, thu nhập của quốc gia sẽ giảm theo. Đó là lí do phải đa dạng hoá kinh tế.",
      ],
    },
    {
      type: "example",
      q: "Vì sao Tây Nam Á là khu vực thường xuyên xảy ra tranh chấp, xung đột?",
      steps: [
        "Vị trí chiến lược ở nơi tiếp giáp ba châu lục, trên tuyến đường biển quốc tế, nên các nước lớn luôn muốn gây ảnh hưởng.",
        "Có trữ lượng dầu mỏ rất lớn: tranh giành nguồn dầu và tuyến vận chuyển dầu.",
        "Nguồn nước ngọt khan hiếm: tranh chấp nguồn nước các con sông lớn.",
        "Khác biệt về dân tộc, tôn giáo và các phe phái; tranh chấp lãnh thổ để lại từ lịch sử.",
        "Kết luận: vị trí, dầu mỏ, nguồn nước, dân tộc và tôn giáo đan xen nên xung đột kéo dài, làm kinh tế nhiều nước bị kìm hãm.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Dầu mỏ của Tây Nam Á tập trung nhiều nhất ở",
      options: ["ven Biển Đỏ", "ven Địa Trung Hải", "bán đảo Tiểu Á", "quanh vịnh Péc-xích"],
      answer: 3,
      explain: "Các mỏ dầu lớn nhất nằm ở những nước bao quanh vịnh Péc-xích như A-rập Xê-út, I-ran, I-rắc, Cô-oét.",
    },
    {
      kind: "choice",
      q: "Các nước giàu dầu mỏ ở Tây Nam Á đẩy mạnh du lịch, tài chính, năng lượng tái tạo chủ yếu nhằm",
      options: [
        "giảm sự phụ thuộc vào xuất khẩu dầu mỏ",
        "tăng nhanh sản lượng khai thác dầu",
        "mở rộng diện tích trồng lúa mì",
        "giảm số lao động nước ngoài trong ngành dầu khí",
      ],
      answer: 0,
      explain: "Dầu mỏ sẽ cạn dần và giá dầu thất thường. Đa dạng hoá kinh tế giúp các nước có nguồn thu ổn định, lâu dài.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về kinh tế Tây Nam Á.",
      statements: [
        { text: "Trình độ phát triển kinh tế giữa các nước trong khu vực khá đồng đều.", answer: false, explain: "Có nước rất giàu nhờ dầu mỏ, có nước còn nghèo và bị chiến tranh tàn phá: chênh lệch rất lớn." },
        { text: "Nông nghiệp chủ yếu dựa vào tưới tiêu ở đồng bằng, ven biển và ốc đảo.", answer: true, explain: "Khí hậu khô hạn nên trồng trọt chỉ phát triển được ở nơi có nguồn nước tưới." },
        { text: "Bất ổn ở Tây Nam Á có thể làm giá dầu thế giới tăng.", answer: true, explain: "Khu vực cung cấp lượng dầu lớn cho thế giới; khi nguồn cung bị đe doạ, giá dầu thường tăng." },
        { text: "Dầu mỏ là tài nguyên có thể tái tạo nên không cần đa dạng hoá kinh tế.", answer: false, explain: "Dầu mỏ là tài nguyên không tái tạo, sẽ cạn dần; vì vậy các nước phải đa dạng hoá kinh tế." },
      ],
    },
    {
      kind: "short",
      q: "Năm 2023, một quốc gia ở Tây Nam Á có GDP 840 tỉ USD và dân số 35 triệu người (số liệu giả định). GDP bình quân đầu người của quốc gia là bao nhiêu nghìn USD/người? (Làm tròn đến hàng đơn vị.)",
      answer: "24",
      steps: [
        "GDP bình quân đầu người = GDP : số dân.",
        "Đổi đơn vị: 840 tỉ USD = 840 000 triệu USD.",
        "840 000 : 35 = 24 000 USD/người.",
        "Đổi sang nghìn USD: 24 nghìn USD/người.",
      ],
    },
    {
      kind: "short",
      q: "Sản lượng dầu mỏ của một quốc gia tăng từ 9,6 triệu thùng/ngày năm 2015 lên 10,8 triệu thùng/ngày năm 2023 (số liệu giả định). Sản lượng tăng bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "12,5",
      steps: [
        "Mức tăng = 10,8 − 9,6 = 1,2 triệu thùng/ngày.",
        "Tỉ lệ tăng = 1,2 : 9,6 × 100.",
        "1,2 : 9,6 × 100 = 12,5.",
        "Đáp số: sản lượng tăng 12,5%.",
      ],
    },
  ],
};

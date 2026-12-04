// Địa lí 10, chương 8: Phân bố dân cư và đô thị hoá. Số liệu tỉnh, nước trong bài là số liệu giả định.
export default {
  title: "Phân bố dân cư và đô thị hoá",
  goals: [
    "Trình bày được đặc điểm phân bố dân cư và các nhân tố ảnh hưởng.",
    "Trình bày được khái niệm, đặc điểm và ảnh hưởng của đô thị hoá.",
    "Tính được mật độ dân số và tỉ lệ dân thành thị.",
  ],
  blocks: [
    { type: "heading", text: "Phân bố dân cư" },
    {
      type: "text",
      text: "Phân bố dân cư là sự sắp xếp dân số một cách tự phát hoặc tự giác trên một lãnh thổ. Thước đo thường dùng là mật độ dân số.",
    },
    {
      type: "key",
      title: "Mật độ dân số",
      text: "Mật độ dân số = số dân : diện tích (người/km²). Nếu số dân tính bằng nghìn người, đổi ra người trước khi chia.",
    },
    {
      type: "list",
      items: [
        "Dân cư thế giới phân bố không đều. Đông đúc ở các đồng bằng châu thổ, ven biển, vùng khí hậu ôn hoà, các đô thị lớn. Thưa thớt ở hoang mạc, vùng cực, núi cao, rừng rậm.",
        "Nhân tố tự nhiên: khí hậu, nguồn nước, địa hình, đất đai, khoáng sản.",
        "Nhân tố kinh tế - xã hội: trình độ phát triển lực lượng sản xuất (nhân tố quyết định), tính chất nền kinh tế, lịch sử khai thác lãnh thổ, chuyển cư.",
        "Ví dụ: vùng chuyên công nghiệp, dịch vụ thường đông dân hơn vùng chuyên trồng cây công nghiệp dài ngày hay chăn nuôi quảng canh.",
      ],
    },
    {
      type: "example",
      q: "Tính mật độ dân số của ba tỉnh sau và giải thích sự khác nhau (số liệu giả định).",
      table: {
        head: ["Tỉnh", "Diện tích (km²)", "Số dân (nghìn người)", "Đặc điểm"],
        rows: [
          ["A", "4 800", "1 440", "Đồng bằng trồng lúa"],
          ["B", "15 600", "624", "Núi cao, rừng"],
          ["C", "920", "2 760", "Thành phố lớn"],
        ],
      },
      steps: [
        "Tỉnh A: 1 440 000 : 4 800 = 300 người/km².",
        "Tỉnh B: 624 000 : 15 600 = 40 người/km².",
        "Tỉnh C: 2 760 000 : 920 = 3 000 người/km².",
        "C đông nhất vì là đô thị, tập trung công nghiệp và dịch vụ. A khá đông vì đồng bằng màu mỡ, làm lúa nước cần nhiều lao động. B thưa vì địa hình hiểm trở, đi lại khó.",
      ],
    },
    { type: "heading", text: "Đô thị hoá" },
    {
      type: "text",
      text: "Đô thị hoá là quá trình tăng nhanh số dân thành thị, sự tập trung dân cư vào các thành phố lớn và sự phổ biến rộng rãi lối sống thành thị. Từ khoảng năm 2007, số dân thành thị thế giới đã nhiều hơn số dân nông thôn; hiện nay hơn một nửa dân số thế giới sống ở thành thị (số liệu làm tròn).",
    },
    {
      type: "key",
      title: "Tỉ lệ dân thành thị",
      text: "Tỉ lệ dân thành thị (%) = số dân thành thị : tổng số dân × 100. Khi so sánh hai năm, lấy hiệu hai tỉ lệ và gọi là điểm phần trăm.",
    },
    {
      type: "list",
      items: [
        "Ảnh hưởng tích cực: thúc đẩy chuyển dịch cơ cấu kinh tế và cơ cấu lao động, tạo việc làm, nâng cao thu nhập, lan toả lối sống hiện đại.",
        "Ảnh hưởng tiêu cực (khi đô thị hoá nhanh, không gắn với công nghiệp hoá): thiếu việc làm, thiếu nhà ở, ùn tắc giao thông, ô nhiễm môi trường, nảy sinh khu nhà ổ chuột.",
        "Nước phát triển có tỉ lệ dân thành thị cao, tốc độ đô thị hoá chậm lại. Nước đang phát triển có tỉ lệ thấp hơn nhưng tốc độ nhanh.",
      ],
    },
    {
      type: "example",
      q: "Tỉnh D năm 2010 có 1 500 nghìn dân, trong đó 450 nghìn ở thành thị; năm 2023 có 1 800 nghìn dân, trong đó 702 nghìn ở thành thị (số liệu giả định). Tỉ lệ dân thành thị thay đổi thế nào?",
      steps: [
        "Năm 2010: 450 : 1 500 × 100 = 30%.",
        "Năm 2023: 702 : 1 800 × 100 = 39%.",
        "Thay đổi: 39 − 30 = 9 điểm phần trăm.",
        "Kết luận: tỉ lệ dân thành thị tăng 9 điểm phần trăm, đô thị hoá diễn ra khá nhanh.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nhân tố có ý nghĩa quyết định đến sự phân bố dân cư là",
      options: [
        "khí hậu và nguồn nước.",
        "địa hình và đất đai.",
        "lịch sử khai thác lãnh thổ.",
        "trình độ phát triển của lực lượng sản xuất.",
      ],
      answer: 3,
      explain: "Các nhân tố tự nhiên chỉ tạo thuận lợi hoặc khó khăn. Con người có thể đến sống ở nơi điều kiện khắc nghiệt nếu lực lượng sản xuất đủ phát triển (ví dụ các đô thị khai khoáng ở hoang mạc).",
    },
    {
      kind: "short",
      q: "Một tỉnh có diện tích 6 250 km² và số dân 1 175 nghìn người (số liệu giả định). Mật độ dân số của tỉnh là bao nhiêu người/km²? (Làm tròn đến hàng đơn vị.)",
      answer: "188",
      steps: ["Đổi 1 175 nghìn người = 1 175 000 người.", "Mật độ = 1 175 000 : 6 250 = 188.", "Đáp số: 188 người/km²."],
    },
    {
      kind: "short",
      q: "Một tỉnh có tổng số dân 2 400 nghìn người, trong đó 1 476 nghìn người sống ở nông thôn (số liệu giả định). Tỉ lệ dân thành thị của tỉnh là bao nhiêu %? (Làm tròn đến một chữ số thập phân.)",
      answer: "38,5",
      steps: [
        "Dân thành thị: 2 400 − 1 476 = 924 nghìn người.",
        "Tỉ lệ dân thành thị = 924 : 2 400 × 100 = 38,5%.",
        "Đáp số: 38,5.",
      ],
    },
    {
      kind: "choice",
      q: "Biểu hiện nào sau đây là hậu quả của đô thị hoá tự phát, không gắn với công nghiệp hoá?",
      options: [
        "Thất nghiệp, thiếu nhà ở và ô nhiễm môi trường ở đô thị.",
        "Cơ cấu lao động chuyển dịch theo hướng tích cực.",
        "Lối sống thành thị lan toả về nông thôn.",
        "Thu nhập của người lao động tăng nhanh.",
      ],
      answer: 0,
      explain: "Khi dân từ nông thôn đổ về thành phố nhanh hơn khả năng tạo việc làm và xây nhà ở, đô thị sẽ quá tải: thất nghiệp, nhà ổ chuột, ùn tắc, ô nhiễm. Ba phương án còn lại là mặt tích cực.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về phân bố dân cư và đô thị hoá.",
      statements: [
        {
          text: "Hiện nay hơn một nửa dân số thế giới sống ở thành thị (số liệu làm tròn).",
          answer: true,
          explain: "Từ khoảng năm 2007, dân thành thị thế giới đã vượt dân nông thôn, và tỉ lệ này vẫn tiếp tục tăng.",
        },
        {
          text: "Hoang mạc, vùng cực và vùng núi cao là những nơi dân cư thưa thớt.",
          answer: true,
          explain: "Khí hậu khắc nghiệt, thiếu nước hoặc địa hình hiểm trở làm cho sản xuất và đi lại khó khăn, nên dân cư thưa.",
        },
        {
          text: "Các nước đang phát triển có tỉ lệ dân thành thị cao hơn các nước phát triển.",
          answer: false,
          explain: "Nước phát triển thường có tỉ lệ dân thành thị cao hơn. Nước đang phát triển có tỉ lệ thấp hơn nhưng tốc độ đô thị hoá nhanh hơn.",
        },
        {
          text: "Mật độ dân số tăng gấp đôi khi số dân tăng gấp đôi và diện tích cũng tăng gấp đôi.",
          answer: false,
          steps: [
            "Mật độ = số dân : diện tích.",
            "Nếu cả số dân và diện tích cùng tăng gấp đôi thì thương số không đổi.",
            "Mật độ giữ nguyên, không tăng gấp đôi. Nhận định sai.",
          ],
        },
      ],
    },
  ],
};

// Địa lí 11, chương 1: Một số vấn đề an ninh toàn cầu. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Một số vấn đề an ninh toàn cầu",
  goals: [
    "Phân biệt được an ninh truyền thống và an ninh phi truyền thống.",
    "Trình bày được các vấn đề an ninh năng lượng, an ninh lương thực, an ninh nguồn nước, an ninh mạng.",
    "Hiểu vì sao phải bảo vệ hoà bình; tính được một số chỉ tiêu như lương thực bình quân, nước bình quân đầu người.",
  ],
  blocks: [
    { type: "heading", text: "An ninh toàn cầu là gì?" },
    {
      type: "text",
      text: "An ninh toàn cầu là sự ổn định, an toàn của thế giới, của từng khu vực và từng quốc gia trước những mối đe doạ. Các mối đe doạ được chia thành hai loại.",
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Ví dụ"],
        rows: [
          ["An ninh truyền thống", "Chiến tranh, xung đột quân sự, tranh chấp lãnh thổ, chạy đua vũ trang"],
          ["An ninh phi truyền thống", "Thiếu năng lượng, thiếu lương thực, thiếu nước, tấn công mạng, khủng bố, dịch bệnh, biến đổi khí hậu"],
        ],
      },
    },
    {
      type: "key",
      title: "Đặc điểm của an ninh phi truyền thống",
      text: "Không do quân đội gây ra là chủ yếu, có thể lan rộng qua biên giới, ảnh hưởng tới mọi người. Không nước nào tự giải quyết một mình được, nên cần hợp tác quốc tế.",
    },
    { type: "heading", text: "Bốn vấn đề an ninh phi truyền thống" },
    {
      type: "list",
      items: [
        "An ninh năng lượng: bảo đảm đủ năng lượng, giá hợp lí, ổn định cho sản xuất và đời sống. Nguy cơ: dầu mỏ, khí đốt dần cạn; xung đột ở vùng khai thác làm giá tăng vọt. Giải pháp: tiết kiệm, đa dạng nguồn cung, phát triển năng lượng tái tạo.",
        "An ninh lương thực: mọi người lúc nào cũng có đủ lương thực, thực phẩm an toàn, đủ dinh dưỡng và đủ tiền để mua. Nguy cơ: dân số tăng, thiên tai, biến đổi khí hậu, xung đột.",
        "An ninh nguồn nước: đủ nước sạch cho sinh hoạt và sản xuất. Nguy cơ: ô nhiễm, hạn hán, khai thác quá mức, tranh chấp nước trên các sông chảy qua nhiều nước.",
        "An ninh mạng: bảo vệ hệ thống thông tin, dữ liệu khỏi bị tấn công, đánh cắp. Nguy cơ: tin tặc, lừa đảo trực tuyến, tấn công vào hệ thống ngân hàng, điện, nước.",
      ],
    },
    {
      type: "key",
      title: "Mốc đánh giá nguồn nước",
      text: "Lượng nước ngọt tái tạo bình quân dưới 1 700 m³/người/năm: căng thẳng về nước. Dưới 1 000 m³/người/năm: khan hiếm nước. Dưới 500 m³/người/năm: khan hiếm nước nghiêm trọng.",
    },
    { type: "heading", text: "Bảo vệ hoà bình" },
    {
      type: "list",
      items: [
        "Hoà bình là điều kiện để phát triển kinh tế, xã hội. Chiến tranh phá huỷ cơ sở vật chất, gây chết chóc, làn sóng người tị nạn.",
        "Các nước cần giải quyết tranh chấp bằng biện pháp hoà bình, tôn trọng luật pháp quốc tế, hợp tác trong Liên hợp quốc.",
        "Việt Nam tham gia lực lượng gìn giữ hoà bình của Liên hợp quốc và chủ trương giải quyết tranh chấp trên Biển Đông bằng biện pháp hoà bình.",
      ],
    },
    {
      type: "example",
      q: "Một nước có tổng lượng nước ngọt tái tạo 54 tỉ m³/năm và số dân 40 triệu người (số liệu giả định). Tính lượng nước bình quân đầu người và đánh giá an ninh nguồn nước.",
      steps: [
        "Nước bình quân = tổng lượng nước : số dân.",
        "Đổi: 54 tỉ m³ = 54 000 triệu m³. Chia cho 40 triệu người: 54 000 : 40 = 1 350.",
        "Kết quả: 1 350 m³/người/năm.",
        "So với mốc: 1 350 nhỏ hơn 1 700 nhưng lớn hơn 1 000.",
        "Đánh giá: nước này đang căng thẳng về nước, cần tiết kiệm và bảo vệ nguồn nước.",
      ],
    },
    {
      type: "example",
      q: "Một nước tiêu thụ 80 triệu tấn dầu quy đổi năng lượng mỗi năm, nhưng chỉ tự sản xuất được 30 triệu tấn (số liệu giả định). Tính tỉ lệ năng lượng phải nhập khẩu.",
      steps: [
        "Lượng phải nhập khẩu = 80 − 30 = 50 triệu tấn.",
        "Tỉ lệ nhập khẩu = 50 : 80 × 100 = 62,5%.",
        "Nước này phụ thuộc nhiều vào năng lượng nhập khẩu.",
        "Khi giá năng lượng thế giới tăng hay nguồn cung bị gián đoạn, an ninh năng lượng của nước này bị đe doạ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Vấn đề nào sau đây thuộc an ninh truyền thống?",
      options: [
        "Tấn công mạng vào hệ thống ngân hàng",
        "Xung đột quân sự giữa các quốc gia",
        "Thiếu nước sạch do hạn hán",
        "Dịch bệnh lây lan qua biên giới",
      ],
      answer: 1,
      explain: "An ninh truyền thống gắn với quân sự, chiến tranh, xung đột. Ba vấn đề còn lại thuộc an ninh phi truyền thống.",
    },
    {
      kind: "choice",
      q: "An ninh lương thực được bảo đảm khi",
      options: [
        "một nước xuất khẩu được nhiều gạo",
        "giá lương thực luôn tăng cao",
        "mọi người luôn có đủ lương thực an toàn, đủ dinh dưỡng và có khả năng mua",
        "một nước chỉ trồng cây lương thực",
      ],
      answer: 2,
      explain: "An ninh lương thực không chỉ là sản xuất nhiều, mà mọi người phải luôn tiếp cận được lương thực đủ, an toàn, đủ dinh dưỡng.",
    },
    {
      kind: "choice",
      q: "Biện pháp nào sau đây góp phần trực tiếp bảo đảm an ninh mạng?",
      options: [
        "Bảo vệ dữ liệu, phát hiện và ngăn chặn tin tặc",
        "Trồng rừng đầu nguồn",
        "Xây dựng hồ chứa nước",
        "Phát triển điện gió",
      ],
      answer: 0,
      explain: "An ninh mạng là bảo vệ hệ thống thông tin và dữ liệu. Trồng rừng, hồ chứa liên quan đến nguồn nước; điện gió liên quan đến năng lượng.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về an ninh toàn cầu.",
      statements: [
        { text: "Biến đổi khí hậu là một vấn đề an ninh phi truyền thống.", answer: true, explain: "Biến đổi khí hậu không do quân đội gây ra, lan rộng toàn cầu, đe doạ lương thực, nguồn nước." },
        { text: "Mỗi nước có thể tự giải quyết các vấn đề an ninh phi truyền thống mà không cần hợp tác.", answer: false, explain: "Các vấn đề này vượt qua biên giới, nên phải hợp tác quốc tế mới giải quyết được." },
        { text: "Phát triển năng lượng tái tạo giúp giảm phụ thuộc vào dầu mỏ nhập khẩu.", answer: true, explain: "Năng lượng mặt trời, gió có sẵn trong nước, giúp đa dạng nguồn cung và tăng an ninh năng lượng." },
        { text: "Một nước có 1 200 m³ nước ngọt bình quân đầu người mỗi năm được xếp vào mức khan hiếm nước nghiêm trọng.", answer: false, explain: "1 200 m³ nằm giữa 1 000 và 1 700 m³, là mức căng thẳng về nước. Khan hiếm nghiêm trọng là dưới 500 m³." },
      ],
    },
    {
      kind: "short",
      q: "Một nước sản xuất được 4,8 triệu tấn lương thực, số dân là 12 triệu người (số liệu giả định). Sản lượng lương thực bình quân đầu người là bao nhiêu kg/người? (Làm tròn đến hàng đơn vị.)",
      answer: "400",
      steps: ["Đổi: 4,8 triệu tấn = 4 800 000 tấn = 4 800 000 000 kg.", "Số dân: 12 triệu = 12 000 000 người.", "4 800 000 000 : 12 000 000 = 400.", "Đáp số: 400 kg/người."],
    },
    {
      kind: "short",
      q: "Một nước tiêu thụ 120 triệu tấn dầu quy đổi năng lượng, tự sản xuất được 51 triệu tấn, phần còn lại phải nhập khẩu (số liệu giả định). Năng lượng nhập khẩu chiếm bao nhiêu phần trăm lượng tiêu thụ? (Làm tròn đến một chữ số thập phân.)",
      answer: "57,5",
      steps: ["Lượng nhập khẩu = 120 − 51 = 69 triệu tấn.", "Tỉ lệ = 69 : 120 × 100 = 57,5.", "Đáp số: 57,5%."],
    },
  ],
};

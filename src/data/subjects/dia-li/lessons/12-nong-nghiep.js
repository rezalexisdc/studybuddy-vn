// Địa lí 12, chương 3: Vấn đề phát triển nông nghiệp.
export default {
  title: "Vấn đề phát triển nông nghiệp",
  goals: [
    "Phân tích được thế mạnh và hạn chế về tự nhiên, kinh tế - xã hội đối với nông nghiệp nước ta.",
    "Trình bày được sự chuyển dịch cơ cấu nông nghiệp, tình hình phát triển và phân bố trồng trọt, chăn nuôi.",
    "Tính được năng suất, bình quân lương thực đầu người từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Thế mạnh và hạn chế" },
    {
      type: "table",
      table: {
        head: ["Nhân tố", "Thế mạnh", "Hạn chế"],
        rows: [
          ["Đất, địa hình", "Đất phù sa ở đồng bằng hợp cây lương thực; đất feralit ở đồi núi hợp cây công nghiệp lâu năm, cây ăn quả, đồng cỏ", "Bình quân đất nông nghiệp theo đầu người thấp; đất bị thoái hoá ở một số nơi"],
          ["Khí hậu", "Nhiệt đới ẩm gió mùa: trồng trọt quanh năm, tăng vụ; phân hoá đa dạng nên có cả cây nhiệt đới, cận nhiệt, ôn đới", "Thiên tai (bão, lũ, hạn, rét hại), sâu bệnh, dịch bệnh; tính mùa vụ khắt khe"],
          ["Nước", "Mạng lưới sông ngòi dày, nguồn nước ngầm khá", "Lũ mùa mưa, thiếu nước mùa khô, xâm nhập mặn"],
          ["Kinh tế - xã hội", "Lao động đông, giàu kinh nghiệm; thị trường mở rộng; khoa học công nghệ, công nghiệp chế biến phát triển; chính sách khuyến khích", "Sản xuất còn nhỏ lẻ; thị trường biến động; yêu cầu chất lượng ngày càng cao"],
        ],
      },
    },
    {
      type: "key",
      title: "Nền nông nghiệp nhiệt đới",
      text: "Thiên nhiên nhiệt đới ẩm gió mùa cho phép nước ta trồng trọt quanh năm, đa dạng cây trồng, vật nuôi và có nhiều nông sản xuất khẩu giá trị (gạo, cà phê, điều, hồ tiêu, rau quả). Đổi lại, sản xuất bấp bênh vì thiên tai và sâu bệnh.",
    },
    { type: "heading", text: "Chuyển dịch cơ cấu nông nghiệp" },
    {
      type: "list",
      items: [
        "Giảm tỉ trọng trồng trọt, tăng tỉ trọng chăn nuôi và dịch vụ nông nghiệp.",
        "Trong trồng trọt: giảm tỉ trọng cây lương thực; tăng cây công nghiệp, cây ăn quả, rau có giá trị cao.",
        "Từ sản xuất tự cấp, nhỏ lẻ sang nông nghiệp hàng hoá, gắn với chế biến và thị trường; ứng dụng công nghệ cao, nông nghiệp hữu cơ, nông nghiệp thông minh.",
      ],
    },
    { type: "heading", text: "Trồng trọt" },
    {
      type: "list",
      items: [
        "Cây lương thực: lúa là cây chính. Diện tích gieo trồng có xu hướng giảm nhưng năng suất tăng nhờ thâm canh, giống mới. Năm 2023 sản lượng lúa khoảng 43,5 triệu tấn; nước ta thuộc nhóm xuất khẩu gạo hàng đầu thế giới. Đồng bằng sông Cửu Long là vùng trồng lúa lớn nhất, tiếp theo là Đồng bằng sông Hồng.",
        "Cây công nghiệp lâu năm: cà phê (nhiều nhất ở Tây Nguyên), cao su (Đông Nam Bộ, Tây Nguyên), điều (Đông Nam Bộ), hồ tiêu (Tây Nguyên, Đông Nam Bộ), chè (Trung du và miền núi phía Bắc, Lâm Đồng), dừa (Đồng bằng sông Cửu Long).",
        "Cây công nghiệp hàng năm: mía, lạc, đậu tương... trồng ở các đồng bằng và trung du.",
        "Cây ăn quả: phát triển mạnh, lớn nhất là Đồng bằng sông Cửu Long, Đông Nam Bộ; Trung du và miền núi phía Bắc có quả cận nhiệt (vải, nhãn, mận, cam).",
      ],
    },
    {
      type: "key",
      title: "Cây nào, vùng nào",
      text: "Lúa: Đồng bằng sông Cửu Long. Cà phê: Tây Nguyên. Cao su và điều: Đông Nam Bộ. Chè: Trung du và miền núi phía Bắc. Cây công nghiệp lâu năm tập trung ở trung du, miền núi và cao nguyên vì hợp đất feralit, đất badan và khí hậu.",
    },
    { type: "heading", text: "Chăn nuôi" },
    {
      type: "list",
      items: [
        "Tỉ trọng chăn nuôi trong giá trị sản xuất nông nghiệp tăng; chăn nuôi theo hình thức trang trại, công nghiệp, an toàn sinh học ngày càng phổ biến.",
        "Lợn và gia cầm: nguồn cung cấp thịt chủ yếu, nuôi nhiều ở Trung du và miền núi phía Bắc, Đồng bằng sông Hồng, Đồng bằng sông Cửu Long, Đông Nam Bộ.",
        "Trâu: nhiều nhất ở Trung du và miền núi phía Bắc. Bò: nhiều ở Bắc Trung Bộ, ven biển Nam Trung Bộ, Tây Nguyên; bò sữa phát triển ở ven các đô thị lớn và một số cao nguyên (Mộc Châu, Lâm Đồng).",
        "Khó khăn: dịch bệnh, giá thức ăn chăn nuôi cao, thị trường chưa ổn định.",
      ],
    },
    {
      type: "key",
      title: "Vì sao chăn nuôi tăng tỉ trọng?",
      text: "Cơ sở thức ăn được bảo đảm tốt hơn (lương thực dư, thức ăn công nghiệp), dịch vụ giống và thú y tiến bộ, nhu cầu thịt, trứng, sữa của thị trường tăng nhanh.",
    },
    {
      type: "example",
      q: "Năm 2023, diện tích gieo trồng lúa của nước ta khoảng 7,12 triệu ha, sản lượng khoảng 43,5 triệu tấn. Tính năng suất lúa (tạ/ha, làm tròn đến một chữ số thập phân).",
      steps: [
        "Công thức: năng suất = sản lượng : diện tích.",
        "43,5 triệu tấn : 7,12 triệu ha ≈ 6,11 tấn/ha.",
        "Đổi đơn vị: 1 tấn = 10 tạ, nên 6,11 tấn/ha = 61,1 tạ/ha.",
        "Đáp số: năng suất lúa khoảng 61,1 tạ/ha.",
      ],
    },
    {
      type: "example",
      q: "Vì sao diện tích gieo trồng lúa của nước ta có xu hướng giảm nhưng sản lượng lúa vẫn giữ ở mức cao?",
      steps: [
        "Sản lượng = diện tích × năng suất. Diện tích giảm thì sản lượng chỉ giữ được khi năng suất tăng.",
        "Năng suất lúa tăng nhờ thâm canh: giống mới, thuỷ lợi, phân bón, cơ giới hoá.",
        "Diện tích giảm chủ yếu do chuyển đất lúa kém hiệu quả sang cây khác, nuôi thuỷ sản, hoặc sang đất công nghiệp, đô thị.",
        "Kết luận: năng suất tăng bù cho diện tích giảm, nên sản lượng vẫn cao.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nhân tố tự nhiên cho phép nước ta trồng trọt quanh năm và tăng vụ là",
      options: ["đất feralit ở đồi núi.", "khí hậu nhiệt đới ẩm gió mùa.", "nhiều đảo và quần đảo.", "địa hình nhiều đồi núi."],
      answer: 1,
      explain: "Nền nhiệt cao, ẩm lớn quanh năm cho phép cây trồng sinh trưởng liên tục, có thể làm nhiều vụ trong năm.",
    },
    {
      kind: "choice",
      q: "Vùng trồng cà phê lớn nhất nước ta là",
      options: ["Đồng bằng sông Hồng.", "Bắc Trung Bộ.", "Tây Nguyên.", "Đồng bằng sông Cửu Long."],
      answer: 2,
      explain: "Tây Nguyên có đất badan màu mỡ, khí hậu cận xích đạo với mùa khô rõ rệt, rất hợp cây cà phê.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về nông nghiệp nước ta.",
      statements: [
        { text: "Trong cơ cấu nông nghiệp, tỉ trọng chăn nuôi có xu hướng tăng.", answer: true, explain: "Trồng trọt giảm tỉ trọng, chăn nuôi và dịch vụ nông nghiệp tăng." },
        { text: "Trâu được nuôi nhiều nhất ở Đồng bằng sông Cửu Long.", answer: false, explain: "Trâu nhiều nhất ở Trung du và miền núi phía Bắc." },
        { text: "Thiên tai và sâu bệnh làm sản xuất nông nghiệp thiếu ổn định.", answer: true, explain: "Đây là mặt hạn chế của nền nông nghiệp nhiệt đới." },
        { text: "Cây cao su được trồng nhiều nhất ở Trung du và miền núi phía Bắc.", answer: false, explain: "Cao su trồng nhiều nhất ở Đông Nam Bộ, sau đó là Tây Nguyên." },
      ],
    },
    {
      kind: "short",
      q: "Một tỉnh (số liệu giả định) gieo trồng 186 nghìn ha lúa, thu được 1 153,2 nghìn tấn. Năng suất lúa của tỉnh là bao nhiêu tạ/ha? (Làm tròn đến hàng đơn vị.)",
      answer: "62",
      steps: [
        "Năng suất = sản lượng : diện tích = 1 153,2 : 186 = 6,2 tấn/ha.",
        "Đổi sang tạ: 6,2 × 10 = 62 tạ/ha.",
        "Đáp số: 62 tạ/ha.",
      ],
    },
    {
      kind: "short",
      q: "Một tỉnh (số liệu giả định) có 1 250 nghìn dân, sản lượng lương thực có hạt đạt 600 nghìn tấn. Bình quân lương thực có hạt theo đầu người là bao nhiêu kg/người? (Làm tròn đến hàng đơn vị.)",
      answer: "480",
      steps: [
        "Bình quân đầu người = sản lượng : số dân.",
        "Đổi 600 nghìn tấn = 600 000 000 kg; 1 250 nghìn người = 1 250 000 người.",
        "600 000 000 : 1 250 000 = 480.",
        "Đáp số: 480 kg/người.",
      ],
    },
    {
      kind: "choice",
      q: "Cây công nghiệp lâu năm ở nước ta tập trung chủ yếu ở trung du, miền núi và cao nguyên vì",
      options: [
        "có diện tích đất feralit, đất badan rộng và khí hậu phù hợp.",
        "ở đó dân cư đông nhất cả nước.",
        "ở đó không có mùa khô.",
        "đồng bằng không trồng được cây lâu năm.",
      ],
      answer: 0,
      explain: "Đất feralit, nhất là đất badan, trên các mặt bằng rộng cùng khí hậu nhiệt đới, cận xích đạo rất hợp cây công nghiệp lâu năm.",
    },
  ],
};

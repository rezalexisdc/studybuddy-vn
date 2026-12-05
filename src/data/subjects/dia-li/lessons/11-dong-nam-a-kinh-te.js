// Địa lí 11, chương 4: Đông Nam Á: kinh tế. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Đông Nam Á: kinh tế",
  goals: [
    "Trình bày được tình hình phát triển kinh tế chung và sự chuyển dịch cơ cấu kinh tế của Đông Nam Á.",
    "Trình bày được tình hình phát triển các ngành nông nghiệp, công nghiệp, dịch vụ.",
    "Tính được cơ cấu GDP, tỉ trọng xuất khẩu, năng suất lúa từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Tình hình chung" },
    {
      type: "list",
      items: [
        "Kinh tế các nước tăng trưởng khá nhanh, nhưng trình độ phát triển chênh lệch lớn: Xin-ga-po, Bru-nây có thu nhập cao; Lào, Cam-pu-chia, Mi-an-ma, Đông Ti-mo còn thấp.",
        "Cơ cấu kinh tế chuyển dịch theo hướng giảm tỉ trọng nông nghiệp, tăng tỉ trọng công nghiệp và dịch vụ.",
        "Các nước mở cửa, thu hút mạnh đầu tư nước ngoài, đẩy mạnh xuất khẩu và hội nhập (ASEAN, WTO, RCEP...).",
      ],
    },
    { type: "heading", text: "Nông nghiệp" },
    {
      type: "list",
      items: [
        "Trồng lúa nước là ngành truyền thống, phân bố ở các đồng bằng châu thổ. Thái Lan và Việt Nam thuộc nhóm nước xuất khẩu gạo hàng đầu thế giới.",
        "Cây công nghiệp nhiệt đới: cao su (Thái Lan, In-đô-nê-xi-a, Ma-lai-xi-a, Việt Nam), cà phê (Việt Nam, In-đô-nê-xi-a), cọ dầu (In-đô-nê-xi-a và Ma-lai-xi-a dẫn đầu thế giới về dầu cọ), hồ tiêu, dừa.",
        "Chăn nuôi gia súc, gia cầm phát triển; đánh bắt và nuôi trồng thuỷ sản là thế mạnh của hầu hết các nước.",
      ],
    },
    { type: "heading", text: "Công nghiệp" },
    {
      type: "list",
      items: [
        "Khai thác dầu khí (Bru-nây, In-đô-nê-xi-a, Ma-lai-xi-a, Việt Nam), than (In-đô-nê-xi-a, Việt Nam), thiếc, đồng.",
        "Lắp ráp và sản xuất điện tử phát triển mạnh nhờ vốn đầu tư nước ngoài (Xin-ga-po, Ma-lai-xi-a, Thái Lan, Việt Nam, Phi-líp-pin).",
        "Lắp ráp ô tô, xe máy (nổi bật ở Thái Lan, In-đô-nê-xi-a); dệt may, giày dép, chế biến thực phẩm dùng nhiều lao động.",
      ],
    },
    { type: "heading", text: "Dịch vụ" },
    {
      type: "list",
      items: [
        "Giao thông vận tải biển rất phát triển; Xin-ga-po là một trong những cảng biển và trung tâm tài chính lớn nhất thế giới.",
        "Du lịch là thế mạnh nhờ biển đảo đẹp, di sản văn hoá (Ăng-co Vát, Bô-rô-bu-đua, vịnh Hạ Long).",
        "Thương mại, tài chính, viễn thông tăng nhanh; thương mại điện tử phát triển mạnh.",
      ],
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: "Nông nghiệp: lúa gạo, cao su, cà phê, cọ dầu, thuỷ sản. Công nghiệp: dầu khí, điện tử, ô tô, dệt may. Dịch vụ: cảng biển, du lịch, tài chính (Xin-ga-po). Xu hướng: giảm nông nghiệp, tăng công nghiệp và dịch vụ.",
    },
    {
      type: "example",
      q: "Cho giá trị GDP của nước X theo ngành (số liệu giả định, đơn vị: tỉ USD). Tính cơ cấu GDP hai năm và nhận xét sự chuyển dịch.",
      table: {
        head: ["Ngành", "2005", "2023"],
        rows: [
          ["Nông nghiệp", "90", "160"],
          ["Công nghiệp", "150", "620"],
          ["Dịch vụ", "160", "820"],
          ["Tổng", "400", "1 600"],
        ],
      },
      steps: [
        "Tỉ trọng = giá trị ngành : tổng × 100.",
        "Năm 2005: nông nghiệp 90 : 400 × 100 = 22,5%; công nghiệp 150 : 400 × 100 = 37,5%; dịch vụ 160 : 400 × 100 = 40%.",
        "Năm 2023: nông nghiệp 160 : 1 600 × 100 = 10%; công nghiệp 620 : 1 600 × 100 = 38,75%; dịch vụ 820 : 1 600 × 100 = 51,25%.",
        "Nông nghiệp giảm 12,5 điểm phần trăm; công nghiệp tăng 1,25 điểm phần trăm; dịch vụ tăng 11,25 điểm phần trăm.",
        "Lưu ý: giá trị nông nghiệp vẫn tăng (90 lên 160) nhưng tăng chậm hơn hai ngành kia nên tỉ trọng giảm. Đây là xu hướng chung của Đông Nam Á.",
      ],
    },
    {
      type: "example",
      q: "Một năm, lượng gạo xuất khẩu của thế giới là 52 triệu tấn, trong đó các nước Đông Nam Á xuất khẩu 22,1 triệu tấn (số liệu giả định). Tính tỉ trọng của Đông Nam Á và giải thích.",
      steps: [
        "Tỉ trọng = 22,1 : 52 × 100 = 42,5%.",
        "Đông Nam Á chiếm khoảng hai phần năm lượng gạo xuất khẩu thế giới.",
        "Lí do: khí hậu nóng ẩm, đồng bằng châu thổ màu mỡ (sông Mê Công, Mê Nam, I-ra-oa-đi), nước tưới dồi dào, nông dân nhiều kinh nghiệm trồng lúa nước.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hai nước dẫn đầu thế giới về sản xuất dầu cọ là",
      options: ["Việt Nam và Thái Lan", "In-đô-nê-xi-a và Ma-lai-xi-a", "Phi-líp-pin và Lào", "Xin-ga-po và Bru-nây"],
      answer: 1,
      explain: "Khí hậu xích đạo nóng ẩm quanh năm giúp In-đô-nê-xi-a và Ma-lai-xi-a trồng cọ dầu với quy mô rất lớn.",
    },
    {
      kind: "choice",
      q: "Thế mạnh nổi bật của Xin-ga-po trong khu vực dịch vụ là",
      options: [
        "cảng biển, tài chính, ngân hàng",
        "trồng lúa và xuất khẩu gạo",
        "khai thác than đá",
        "trồng cây cao su",
      ],
      answer: 0,
      explain: "Xin-ga-po có vị trí trên eo biển Ma-lắc-ca, là cảng biển, trung tâm tài chính hàng đầu thế giới; diện tích nhỏ nên không có thế mạnh nông nghiệp, khai khoáng.",
    },
    {
      kind: "choice",
      q: "Xu hướng chuyển dịch cơ cấu kinh tế của các nước Đông Nam Á là",
      options: [
        "tăng tỉ trọng nông nghiệp",
        "giảm tỉ trọng dịch vụ",
        "giảm tỉ trọng công nghiệp và dịch vụ",
        "giảm tỉ trọng nông nghiệp, tăng tỉ trọng công nghiệp và dịch vụ",
      ],
      answer: 3,
      explain: "Quá trình công nghiệp hoá làm tỉ trọng nông nghiệp giảm, công nghiệp và dịch vụ tăng.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về kinh tế Đông Nam Á.",
      statements: [
        { text: "Thái Lan và Việt Nam thuộc nhóm nước xuất khẩu gạo hàng đầu thế giới.", answer: true, explain: "Hai nước có đồng bằng châu thổ lớn, trồng lúa nước lâu đời." },
        { text: "Trình độ phát triển kinh tế giữa các nước Đông Nam Á tương đối đồng đều.", answer: false, explain: "Chênh lệch rất lớn: Xin-ga-po thu nhập cao, trong khi Lào, Cam-pu-chia, Mi-an-ma còn thấp." },
        { text: "Ngành điện tử phát triển mạnh nhờ vốn đầu tư nước ngoài.", answer: true, explain: "Các tập đoàn nước ngoài đặt nhà máy điện tử ở Xin-ga-po, Ma-lai-xi-a, Thái Lan, Việt Nam..." },
        { text: "Khi tỉ trọng nông nghiệp trong GDP giảm thì giá trị sản xuất nông nghiệp chắc chắn giảm.", answer: false, explain: "Giá trị nông nghiệp vẫn có thể tăng, chỉ là tăng chậm hơn công nghiệp và dịch vụ nên tỉ trọng giảm." },
      ],
    },
    {
      kind: "short",
      q: "Năm 2023, GDP của một nước là 2 400 tỉ USD, trong đó dịch vụ đóng góp 1 140 tỉ USD (số liệu giả định). Tỉ trọng dịch vụ trong GDP là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "47,5",
      steps: ["Tỉ trọng = 1 140 : 2 400 × 100.", "1 140 : 2 400 = 0,475.", "Đáp số: 47,5%."],
    },
    {
      kind: "short",
      q: "Một nước có diện tích trồng lúa 7,25 triệu ha, sản lượng lúa 43,5 triệu tấn (số liệu giả định). Năng suất lúa là bao nhiêu tạ/ha? (Làm tròn đến hàng đơn vị.)",
      answer: "60",
      steps: ["Năng suất = sản lượng : diện tích.", "43,5 triệu tấn : 7,25 triệu ha = 6 tấn/ha.", "Đổi: 1 tấn = 10 tạ, nên 6 tấn/ha = 60 tạ/ha.", "Đáp số: 60 tạ/ha."],
    },
  ],
};

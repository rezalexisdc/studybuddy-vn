// Công nghệ 10 (Nông nghiệp), chương 1: Vai trò và triển vọng của trồng trọt.
const r = String.raw;

export default {
  title: "Vai trò và triển vọng của trồng trọt",
  goals: [
    r`Nêu được các vai trò của trồng trọt với đời sống con người và với nền kinh tế.`,
    r`Kể được một số công nghệ hiện đại đang được đưa vào trồng trọt và lợi ích của chúng.`,
    r`Trình bày được triển vọng của trồng trọt ở Việt Nam và yêu cầu với người lao động trong ngành.`,
  ],
  blocks: [
    { type: "heading", text: "Trồng trọt là gì?" },
    {
      type: "text",
      text: r`Trồng trọt là ngành sản xuất dùng đất (hoặc giá thể), nước, phân bón và công sức con người để nuôi cây, thu về sản phẩm như hạt, củ, quả, lá, hoa, thân, gỗ. Cùng với chăn nuôi, trồng trọt là một trong hai ngành chính của nông nghiệp.`,
    },

    { type: "heading", text: "Vai trò của trồng trọt" },
    {
      type: "table",
      table: {
        head: ["Vai trò", "Ví dụ"],
        rows: [
          ["Cung cấp lương thực, thực phẩm cho con người", "Gạo, ngô, khoai, sắn, rau, quả, đậu đỗ"],
          ["Cung cấp nguyên liệu cho công nghiệp chế biến", "Mía cho nhà máy đường, chè và cà phê cho chế biến đồ uống, bông cho ngành dệt, mủ cao su"],
          ["Cung cấp thức ăn cho chăn nuôi", "Ngô, sắn, cám gạo, cỏ trồng, bã đậu"],
          ["Tạo hàng hoá xuất khẩu", "Gạo, cà phê, hồ tiêu, hạt điều, rau quả"],
          ["Tạo việc làm, thu nhập", "Việc làm cho nông dân ở nông thôn và cho người làm ở các khâu chế biến, buôn bán"],
          ["Góp phần bảo vệ môi trường", "Cây xanh che phủ đất, giữ nước, hạn chế xói mòn, hấp thụ carbon dioxide"],
        ],
      },
    },
    {
      type: "text",
      text: r`Việt Nam là một trong những nước xuất khẩu gạo, cà phê, hồ tiêu và hạt điều hàng đầu thế giới. Vì vậy trồng trọt không chỉ nuôi sống người dân trong nước mà còn mang về nhiều ngoại tệ.`,
    },
    {
      type: "key",
      title: "Nhớ nhanh sáu vai trò",
      text: r`Trồng trọt cung cấp: lương thực, thực phẩm; nguyên liệu cho công nghiệp; thức ăn cho chăn nuôi; hàng xuất khẩu. Ngoài ra trồng trọt tạo việc làm và góp phần bảo vệ môi trường.`,
    },

    { type: "heading", text: "Trồng trọt trong thời đại công nghệ" },
    {
      type: "text",
      text: r`Cuộc cách mạng công nghiệp lần thứ tư (4.0) mang vào đồng ruộng nhiều công nghệ mới. Nhờ đó người trồng làm ít việc nặng nhọc hơn, dùng nước, phân, thuốc tiết kiệm hơn và làm ra sản phẩm sạch hơn.`,
    },
    {
      type: "list",
      items: [
        r`Cơ giới hoá: máy làm đất, máy gieo, máy cấy, máy gặt đập liên hợp, máy bay không người lái (drone) phun thuốc, bón phân.`,
        r`Internet vạn vật (IoT): cảm biến đo độ ẩm đất, nhiệt độ, ánh sáng gửi số liệu về điện thoại; hệ thống tưới tự bật khi đất khô.`,
        r`Nhà kính, nhà màng, tưới nhỏ giọt: kiểm soát được môi trường quanh cây, trồng được trái vụ.`,
        r`Công nghệ sinh học: tạo giống mới năng suất cao, chống chịu sâu bệnh; nuôi cấy mô để nhân giống nhanh.`,
        r`Trồng cây không dùng đất: thuỷ canh, khí canh, trồng trên giá thể.`,
        r`Dữ liệu lớn và trí tuệ nhân tạo: dự báo thời tiết, sâu bệnh; truy xuất nguồn gốc nông sản bằng mã QR.`,
      ],
    },

    { type: "heading", text: "Triển vọng của trồng trọt ở Việt Nam" },
    {
      type: "list",
      items: [
        r`Chuyển từ sản xuất nhỏ lẻ sang sản xuất hàng hoá quy mô lớn, liên kết từ trồng đến chế biến và bán.`,
        r`Phát triển nông nghiệp công nghệ cao, nông nghiệp hữu cơ, sản xuất theo tiêu chuẩn an toàn như VietGAP, GlobalGAP.`,
        r`Tăng chế biến sâu để bán sản phẩm có giá trị cao hơn thay cho bán nông sản thô.`,
        r`Sản xuất thân thiện với môi trường, thích ứng với biến đổi khí hậu (giống chịu hạn, chịu mặn, tiết kiệm nước).`,
      ],
    },
    {
      type: "key",
      title: "Người lao động trồng trọt cần gì?",
      text: r`Có sức khoẻ, yêu thiên nhiên, chăm chỉ; có kiến thức về cây trồng, đất, phân bón, sâu bệnh; biết dùng máy móc và công nghệ thông tin; tuân thủ an toàn lao động và bảo vệ môi trường.`,
    },

    {
      type: "example",
      q: r`Một hợp tác xã trồng rau muốn bán rau vào siêu thị. Siêu thị yêu cầu rau an toàn, có nguồn gốc rõ ràng và giao hàng đều quanh năm. Hợp tác xã nên áp dụng những công nghệ nào?`,
      steps: [
        r`Yêu cầu "rau an toàn": sản xuất theo quy trình VietGAP, dùng phân bón và thuốc bảo vệ thực vật đúng quy định, ghi chép nhật kí sản xuất.`,
        r`Yêu cầu "nguồn gốc rõ ràng": dán mã QR truy xuất nguồn gốc lên bao bì để người mua biết rau trồng ở đâu, khi nào.`,
        r`Yêu cầu "đều quanh năm": trồng trong nhà màng để tránh mưa lớn, sâu bệnh và trồng được trái vụ.`,
        r`Tiết kiệm công và nước: lắp tưới nhỏ giọt có cảm biến độ ẩm đất để tưới tự động.`,
        r`Kết luận: VietGAP, mã QR, nhà màng và tưới nhỏ giọt tự động giúp hợp tác xã đáp ứng cả ba yêu cầu của siêu thị.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ví dụ nào sau đây thể hiện vai trò "cung cấp nguyên liệu cho công nghiệp chế biến" của trồng trọt?`,
      options: [
        r`Gia đình trồng rau để ăn hằng ngày.`,
        r`Nông dân trồng cây keo để chống xói mòn đồi trọc.`,
        r`Vùng trồng mía cung cấp cây mía cho nhà máy đường.`,
        r`Nông dân trồng cỏ voi để nuôi bò.`,
      ],
      answer: 2,
      explain: r`Mía là nguyên liệu để nhà máy làm ra đường. Rau ăn hằng ngày là vai trò cung cấp thực phẩm, cây chống xói mòn là vai trò bảo vệ môi trường, còn cỏ voi là thức ăn chăn nuôi.`,
    },
    {
      kind: "choice",
      q: r`Công nghệ nào giúp người trồng biết độ ẩm đất ngay trên điện thoại và tự bật hệ thống tưới?`,
      options: [
        r`Hệ thống cảm biến kết nối Internet vạn vật (IoT).`,
        r`Nuôi cấy mô tế bào.`,
        r`Máy gặt đập liên hợp.`,
        r`Phân bón vi sinh.`,
      ],
      answer: 0,
      explain: r`Cảm biến đo độ ẩm đất gửi số liệu qua mạng về điện thoại, bộ điều khiển dựa vào số liệu đó để bật, tắt máy bơm. Đây là ứng dụng IoT. Các phương án còn lại không đo hay điều khiển gì.`,
    },
    {
      kind: "choice",
      q: r`Lợi ích chính của việc dùng máy bay không người lái (drone) để phun thuốc bảo vệ thực vật là`,
      options: [
        r`làm cho cây không bao giờ bị sâu bệnh nữa.`,
        r`thay được hoàn toàn việc chọn giống tốt.`,
        r`không cần dùng thuốc bảo vệ thực vật nữa.`,
        r`phun nhanh, đều và người phun ít tiếp xúc trực tiếp với thuốc.`,
      ],
      answer: 3,
      explain: r`Drone vẫn phun thuốc, chỉ là phun nhanh và đều hơn, người điều khiển đứng xa nên ít bị nhiễm thuốc. Drone không làm cây hết sâu bệnh mãi mãi và không thay được giống tốt.`,
    },
    {
      kind: "tf",
      q: r`Đọc các nhận định về trồng trọt ở Việt Nam.`,
      statements: [
        {
          text: r`Trồng trọt chỉ có vai trò cung cấp lương thực, thực phẩm cho con người.`,
          answer: false,
          explain: r`Trồng trọt còn cung cấp nguyên liệu cho công nghiệp, thức ăn chăn nuôi, hàng xuất khẩu, tạo việc làm và bảo vệ môi trường.`,
        },
        {
          text: r`Sản xuất theo tiêu chuẩn VietGAP giúp nông sản an toàn hơn và dễ bán vào siêu thị hơn.`,
          answer: true,
          explain: r`VietGAP quy định cách dùng phân, thuốc, nước và ghi chép nhật kí để sản phẩm an toàn, truy xuất được nguồn gốc.`,
        },
        {
          text: r`Chế biến sâu nông sản giúp tăng giá trị sản phẩm so với bán nông sản thô.`,
          answer: true,
          explain: r`Ví dụ bán cà phê rang xay, cà phê hoà tan có giá trị cao hơn bán cà phê nhân.`,
        },
        {
          text: r`Người lao động trong trồng trọt hiện đại không cần biết dùng máy móc hay công nghệ thông tin.`,
          answer: false,
          explain: r`Trồng trọt hiện đại dùng nhiều máy, cảm biến, phần mềm nên người lao động cần biết sử dụng chúng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Hướng phát triển nào giúp trồng trọt thích ứng với biến đổi khí hậu?`,
      options: [
        r`Đốt rơm rạ ngay trên ruộng sau mỗi vụ.`,
        r`Chọn tạo và dùng giống chịu hạn, chịu mặn; tưới tiết kiệm nước.`,
        r`Tăng lượng phân hoá học càng nhiều càng tốt.`,
        r`Phá rừng đầu nguồn để mở rộng diện tích trồng.`,
      ],
      answer: 1,
      explain: r`Biến đổi khí hậu làm hạn hán, xâm nhập mặn tăng. Giống chịu hạn, chịu mặn và tưới tiết kiệm giúp cây vẫn cho thu hoạch. Các phương án còn lại làm ô nhiễm môi trường hoặc làm biến đổi khí hậu nặng thêm.`,
    },
  ],
};

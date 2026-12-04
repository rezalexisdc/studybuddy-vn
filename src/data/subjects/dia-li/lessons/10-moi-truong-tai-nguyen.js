// Địa lí 10, chương 13: Môi trường và tài nguyên thiên nhiên. Số liệu trong bài là số liệu giả định.
export default {
  title: "Môi trường và tài nguyên thiên nhiên",
  goals: [
    "Trình bày được khái niệm, đặc điểm, chức năng và vai trò của môi trường.",
    "Trình bày được khái niệm, đặc điểm và cách phân loại tài nguyên thiên nhiên.",
    "Tính được tỉ lệ che phủ rừng và số năm khai thác còn lại của một loại khoáng sản.",
  ],
  blocks: [
    { type: "heading", text: "Môi trường" },
    {
      type: "text",
      text: "Môi trường là không gian sống của con người, bao gồm tất cả các yếu tố tự nhiên và nhân tạo bao quanh, có ảnh hưởng đến đời sống, sản xuất, sự tồn tại và phát triển của con người và sinh vật.",
    },
    {
      type: "list",
      items: [
        "Môi trường tự nhiên: các thành phần tự nhiên như địa hình, khí hậu, nước, đất, sinh vật. Chúng phát triển theo quy luật tự nhiên, nhưng chịu tác động của con người.",
        "Môi trường xã hội: các quan hệ giữa người với người (luật lệ, phong tục, thể chế).",
        "Môi trường nhân tạo: những thứ con người tạo ra (nhà cửa, đường sá, nhà máy, đô thị). Nếu không được con người chăm sóc, chúng sẽ bị huỷ hoại.",
      ],
    },
    {
      type: "key",
      title: "Ba chức năng của môi trường",
      text: "Là không gian sống của con người; là nơi cung cấp tài nguyên thiên nhiên; là nơi chứa đựng các chất thải do con người tạo ra. Môi trường có vai trò rất quan trọng, nhưng không quyết định sự phát triển của xã hội loài người.",
    },
    { type: "heading", text: "Tài nguyên thiên nhiên" },
    {
      type: "text",
      text: "Tài nguyên thiên nhiên là các thành phần của tự nhiên mà con người có thể khai thác, sử dụng ở trình độ khoa học - công nghệ nhất định. Cùng với tiến bộ khoa học, danh mục tài nguyên ngày càng mở rộng (ví dụ năng lượng mặt trời, gió).",
    },
    {
      type: "table",
      table: {
        head: ["Theo khả năng hao kiệt", "Ví dụ"],
        rows: [
          ["Không bị hao kiệt", "Năng lượng mặt trời, gió, sóng, thuỷ triều"],
          ["Bị hao kiệt nhưng có thể phục hồi", "Đất, rừng, sinh vật, nước ngọt (nếu khai thác hợp lí)"],
          ["Bị hao kiệt và không thể phục hồi", "Khoáng sản: than, dầu mỏ, khí đốt, quặng kim loại"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Ngoài ra còn phân loại theo công dụng kinh tế: tài nguyên nông nghiệp, công nghiệp, du lịch...",
        "Tài nguyên đang bị khai thác quá mức: rừng bị thu hẹp, đất bị thoái hoá, khoáng sản cạn dần, nguồn nước bị ô nhiễm.",
        "Cần sử dụng tiết kiệm, hợp lí, tái chế, tìm tài nguyên thay thế và tăng dùng năng lượng tái tạo.",
      ],
    },
    {
      type: "key",
      title: "Hai phép tính hay gặp",
      text: "Tỉ lệ che phủ rừng (%) = diện tích rừng : diện tích tự nhiên × 100. Số năm khai thác còn lại = trữ lượng có thể khai thác : sản lượng khai thác mỗi năm (giả sử sản lượng giữ nguyên).",
    },
    {
      type: "example",
      q: "Tỉnh Y có diện tích tự nhiên 3 000 nghìn ha, diện tích rừng năm 2010 là 1 050 nghìn ha và năm 2023 là 1 260 nghìn ha (số liệu giả định). Tính tỉ lệ che phủ rừng hai năm và nhận xét.",
      steps: [
        "Năm 2010: 1 050 : 3 000 × 100 = 35%.",
        "Năm 2023: 1 260 : 3 000 × 100 = 42%.",
        "Tỉ lệ che phủ tăng 42 − 35 = 7 điểm phần trăm.",
        "Nhận xét: nhờ trồng và bảo vệ rừng, độ che phủ tăng, góp phần giữ đất, giữ nước và giảm thiên tai.",
      ],
    },
    {
      type: "example",
      q: "Một mỏ than có trữ lượng có thể khai thác 450 triệu tấn, mỗi năm khai thác 15 triệu tấn (số liệu giả định). Nếu giữ nguyên mức khai thác, mỏ dùng được bao nhiêu năm nữa? Điều này nói lên đặc điểm gì của khoáng sản?",
      steps: [
        "Số năm = 450 : 15 = 30 năm.",
        "Sau khoảng 30 năm mỏ sẽ cạn, vì than không thể phục hồi trong thời gian con người sử dụng.",
        "Kết luận: khoáng sản là tài nguyên bị hao kiệt và không phục hồi, cần khai thác tiết kiệm và tìm nguồn thay thế.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Loại tài nguyên nào sau đây thuộc nhóm không bị hao kiệt?",
      options: ["Dầu mỏ.", "Rừng.", "Đất trồng.", "Năng lượng mặt trời."],
      answer: 3,
      explain: "Năng lượng mặt trời gần như vô tận với con người. Dầu mỏ là tài nguyên không phục hồi; rừng và đất có thể phục hồi nếu khai thác hợp lí.",
    },
    {
      kind: "choice",
      q: "Chức năng nào sau đây không phải là chức năng của môi trường?",
      options: [
        "Là không gian sống của con người.",
        "Là nơi cung cấp tài nguyên thiên nhiên.",
        "Quyết định sự phát triển của xã hội loài người.",
        "Là nơi chứa đựng chất thải do con người tạo ra.",
      ],
      answer: 2,
      explain: "Môi trường có vai trò rất quan trọng nhưng không quyết định sự phát triển của xã hội. Phương thức sản xuất mới là yếu tố quyết định.",
    },
    {
      kind: "short",
      q: "Một tỉnh có diện tích tự nhiên 1 640 nghìn ha, diện tích rừng 738 nghìn ha (số liệu giả định). Tỉ lệ che phủ rừng là bao nhiêu %? (Làm tròn đến hàng đơn vị.)",
      answer: "45",
      steps: ["Tỉ lệ che phủ = 738 : 1 640 × 100.", "738 : 1 640 = 0,45.", "Đáp số: 45%."],
    },
    {
      kind: "short",
      q: "Một mỏ quặng có trữ lượng có thể khai thác 84 triệu tấn, mỗi năm khai thác 3,5 triệu tấn (số liệu giả định). Nếu giữ nguyên mức khai thác, mỏ còn dùng được bao nhiêu năm? (Làm tròn đến hàng đơn vị.)",
      answer: "24",
      steps: ["Số năm = trữ lượng : sản lượng mỗi năm.", "84 : 3,5 = 24.", "Đáp số: 24 năm."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về môi trường và tài nguyên.",
      statements: [
        {
          text: "Rừng là tài nguyên không thể phục hồi.",
          answer: false,
          explain: "Rừng có thể phục hồi nhờ tái sinh tự nhiên và trồng rừng, nếu khai thác hợp lí.",
        },
        {
          text: "Môi trường tự nhiên phát triển hoàn toàn không chịu tác động của con người.",
          answer: false,
          explain: "Môi trường tự nhiên phát triển theo quy luật tự nhiên nhưng vẫn chịu tác động của con người (phá rừng, xả thải, đắp đập...).",
        },
        {
          text: "Môi trường nhân tạo sẽ bị huỷ hoại nếu không có sự chăm sóc của con người.",
          answer: true,
          explain: "Nhà cửa, đường sá, công viên do con người làm ra; không được duy tu, bảo dưỡng thì sẽ xuống cấp, hư hỏng.",
        },
        {
          text: "Nhờ tiến bộ khoa học - công nghệ, danh mục tài nguyên thiên nhiên ngày càng mở rộng.",
          answer: true,
          explain: "Trước đây gió, ánh nắng ít được dùng để làm điện; nay chúng trở thành tài nguyên năng lượng quan trọng.",
        },
      ],
    },
  ],
};

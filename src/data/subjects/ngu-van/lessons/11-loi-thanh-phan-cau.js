// Lớp 11, chương 8: lỗi về thành phần câu và cách sửa. Định dạng bài học: src/data/README.md.
export default {
  title: "Lỗi về thành phần câu và cách sửa",
  goals: [
    "Nhận ra các lỗi thiếu chủ ngữ, thiếu vị ngữ, thiếu cả chủ ngữ và vị ngữ, sai quan hệ giữa các thành phần.",
    "Sửa được câu sai bằng nhiều cách khác nhau.",
  ],
  blocks: [
    { type: "heading", text: "Câu cần có gì?" },
    {
      type: "text",
      text: "Một câu đơn bình thường cần có chủ ngữ (nói về ai, cái gì) và vị ngữ (người ấy, vật ấy làm gì, thế nào). Bài văn nghị luận hay mắc lỗi thành phần câu vì câu dài, nhiều trạng ngữ, khiến người viết tưởng mình đã viết đủ.",
    },
    {
      type: "list",
      items: [
        "Thiếu chủ ngữ: thường do biến chủ ngữ thành trạng ngữ bằng các từ “qua”, “với”, “trong”, “bằng”. Sai: “Qua đoạn thơ cho ta thấy tình yêu quê hương của tác giả.”",
        "Thiếu vị ngữ: câu chỉ có một cụm danh từ dài, chưa nói nó làm gì, thế nào. Sai: “Hình ảnh người mẹ tần tảo sớm hôm, một nắng hai sương nuôi con khôn lớn trong bài thơ.” (Câu mới nêu “hình ảnh người mẹ”, chưa nói hình ảnh ấy thế nào.)",
        "Thiếu cả chủ ngữ và vị ngữ: chỉ có trạng ngữ. Sai: “Trong những ngày ôn thi căng thẳng ấy.”",
        "Sai quan hệ giữa các thành phần: chủ ngữ không đi được với vị ngữ. Sai: “Giá cả mặt hàng này rất đắt.” (Giá thì “cao” hay “thấp”; hàng hoá mới “đắt” hay “rẻ”.)",
      ],
    },
    {
      type: "key",
      title: "Ba cách sửa câu thiếu chủ ngữ",
      text: "Bỏ từ biến chủ ngữ thành trạng ngữ: “Đoạn thơ cho ta thấy…”.\nBỏ “cho”, để “ta” làm chủ ngữ: “Qua đoạn thơ, ta thấy…”.\nThêm chủ ngữ mới: “Qua đoạn thơ, tác giả cho ta thấy…”.",
    },
    {
      type: "example",
      q: "Sửa câu: “Với tình yêu quê hương tha thiết đã giúp nhà thơ viết nên những vần thơ cảm động.”",
      steps: [
        "Tìm chủ ngữ: “Với tình yêu quê hương tha thiết” bắt đầu bằng “với” nên là trạng ngữ, không phải chủ ngữ. Câu thiếu chủ ngữ.",
        "Cách 1, bỏ “với”: “Tình yêu quê hương tha thiết đã giúp nhà thơ viết nên những vần thơ cảm động.”",
        "Cách 2, giữ trạng ngữ và thêm chủ ngữ: “Với tình yêu quê hương tha thiết, nhà thơ đã viết nên những vần thơ cảm động.”",
        "Kiểm tra: đọc lại, hỏi “ai/cái gì?” (chủ ngữ) và “làm gì?” (vị ngữ): cả hai câu đều trả lời được.",
      ],
    },
    {
      type: "example",
      q: "Sửa câu: “Những đêm thức trắng bên trang sách, những buổi sáng tinh mơ ra sân tập thể dục của cậu học trò nghèo ấy.”",
      steps: [
        "Câu chỉ có hai cụm danh từ dài nối nhau, không có vị ngữ nói chúng thế nào: câu thiếu vị ngữ.",
        "Cách 1, thêm vị ngữ: “Những đêm thức trắng…, những buổi sáng tinh mơ… của cậu học trò nghèo ấy đã giúp cậu đỗ đại học.”",
        "Cách 2, biến thành thành phần của một câu khác: “Tôi vẫn nhớ những đêm thức trắng bên trang sách, những buổi sáng tinh mơ… của cậu học trò nghèo ấy.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu “Qua bài thơ cho thấy vẻ đẹp của mùa thu.” mắc lỗi gì?",
      options: ["Thiếu vị ngữ", "Thiếu chủ ngữ", "Sai quan hệ chủ ngữ – vị ngữ", "Không có lỗi"],
      answer: 1,
      explain: "“Qua bài thơ” là trạng ngữ; câu không có chủ ngữ cho vị ngữ “cho thấy”.",
    },
    {
      kind: "choice",
      q: "Cách sửa nào đúng cho câu “Trong buổi sinh hoạt lớp sáng thứ Bảy vừa rồi.”?",
      options: [
        "Bỏ chữ “Trong”",
        "Thêm dấu chấm than ở cuối câu",
        "Đổi “thứ Bảy” thành “Chủ nhật”",
        "Thêm chủ ngữ và vị ngữ: “Trong buổi sinh hoạt lớp sáng thứ Bảy vừa rồi, lớp em đã bầu lớp trưởng mới.”",
      ],
      answer: 3,
      explain: "Câu chỉ có trạng ngữ, thiếu cả chủ ngữ và vị ngữ; cần thêm nòng cốt câu.",
    },
    {
      kind: "tf",
      q: "Xét các câu sau (viết cho bài học này).",
      statements: [
        { text: "“Bằng những hình ảnh giản dị, nhà thơ đã gợi lên vẻ đẹp làng quê.” là câu đúng.", answer: true, explain: "“Bằng những hình ảnh giản dị” là trạng ngữ, ngăn bằng dấu phẩy; chủ ngữ là “nhà thơ”." },
        { text: "“Bằng những hình ảnh giản dị đã gợi lên vẻ đẹp làng quê.” là câu đúng.", answer: false, explain: "Câu thiếu chủ ngữ: “bằng những hình ảnh giản dị” là trạng ngữ." },
        { text: "“Giá cả mặt hàng này rất đắt.” sai quan hệ giữa chủ ngữ và vị ngữ.", answer: true, explain: "“Giá” không đi với “đắt”. Sửa: “Giá mặt hàng này rất cao.” hoặc “Mặt hàng này rất đắt.”" },
        { text: "Câu dài, nhiều chữ thì chắc chắn đủ thành phần.", answer: false, explain: "Câu dài vẫn có thể chỉ là một cụm danh từ hay một trạng ngữ, thiếu nòng cốt câu." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào KHÔNG mắc lỗi thành phần câu?",
      options: [
        "Với sự cố gắng không ngừng đã giúp Lan đạt giải nhất.",
        "Những cánh đồng lúa chín vàng trải dài tới tận chân trời.",
        "Qua câu chuyện cho em hiểu giá trị của lòng trung thực.",
        "Khi tiếng trống tan trường vang lên giữa buổi trưa hè oi ả.",
      ],
      answer: 1,
      explain: "Câu B có chủ ngữ “những cánh đồng lúa chín vàng”, vị ngữ “trải dài tới tận chân trời”. A và C thiếu chủ ngữ; D chỉ có trạng ngữ.",
    },
  ],
};

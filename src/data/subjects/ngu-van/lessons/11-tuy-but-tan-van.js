// Lớp 11, chương 5: tuỳ bút, tản văn và truyện kí. Định dạng bài học: src/data/README.md.
export default {
  title: "Tuỳ bút, tản văn và truyện kí",
  goals: [
    "Phân biệt tuỳ bút, tản văn và truyện kí, ba thể loại thuộc loại hình kí.",
    "Nhận ra cái tôi tác giả, sự kết hợp tự sự, trữ tình, nghị luận trong một đoạn kí.",
    "Hiểu tính xác thực (phi hư cấu) của kí và vai trò của chi tiết có thật.",
  ],
  blocks: [
    { type: "heading", text: "Kí là gì?" },
    {
      type: "text",
      text: "Kí là loại văn ghi lại người thật, việc thật mà người viết từng chứng kiến, trải qua hoặc tìm hiểu kĩ. Khác với truyện, kí không bịa ra nhân vật và sự việc: đó là tính xác thực, hay tính phi hư cấu. Nhưng kí không chỉ chép lại sự thật: người viết còn bày tỏ cảm xúc, suy ngẫm của mình về sự thật ấy.",
    },
    {
      type: "list",
      items: [
        "Tuỳ bút: ghi chép tự do theo dòng cảm hứng, “tuỳ theo ngọn bút”. Cái tôi tác giả rất đậm, giàu cảm xúc, liên tưởng phóng khoáng, ngôn ngữ giàu hình ảnh. Ví dụ quen thuộc: “Người lái đò Sông Đà” của Nguyễn Tuân.",
        "Tản văn: bài viết ngắn, thường về chuyện đời thường (một món ăn, một góc phố, một kỉ niệm), giọng thủ thỉ, kết hợp kể, tả với suy ngẫm. Từ chuyện nhỏ gợi ra điều lớn.",
        "Truyện kí: kể về người thật, việc thật nhưng theo lối kể chuyện, có cốt truyện, nhân vật, chi tiết sinh động. Nhân vật và sự kiện chính phải có thật.",
      ],
    },
    {
      type: "key",
      title: "Ba thứ cần nhìn ra khi đọc kí",
      text: "1. Sự thật được ghi lại: người nào, việc gì, ở đâu, khi nào.\n2. Cái tôi tác giả: người viết xuất hiện ra sao, cảm xúc, thái độ thế nào.\n3. Sự kết hợp các phương thức: kể, tả để ghi sự thật; biểu cảm để bày tỏ lòng mình; nghị luận để rút ra suy ngẫm.",
    },
    {
      type: "text",
      text: "Đọc đoạn tản văn sau, viết cho bài học này:\n“Chợ quê tôi họp từ lúc trời còn nhá nhem. Bà bán xôi đã ngồi đó từ khi tôi còn bé tí, tay vẫn thoăn thoắt gói xôi trong lá chuối như ba mươi năm trước. Giờ thì quanh chợ mọc lên mấy cửa hàng tiện lợi sáng đèn suốt đêm. Người ta tiện thật, nhanh thật. Nhưng tôi vẫn cứ ghé hàng xôi lá chuối. Có những thứ nếu không giữ, mất đi rồi mới biết mình nghèo đi.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra sự kết hợp các phương thức biểu đạt trong đoạn văn trên.”",
      steps: [
        "Kể, tả: chợ họp lúc nhá nhem, bà bán xôi ngồi đó ba mươi năm, tay thoăn thoắt gói xôi, cửa hàng tiện lợi sáng đèn.",
        "Biểu cảm: “tôi vẫn cứ ghé hàng xôi lá chuối”, cho thấy tình cảm gắn bó, trân trọng.",
        "Nghị luận: câu cuối rút ra suy ngẫm về giá trị của những điều bình dị, truyền thống.",
        "Kết luận: đoạn tản văn đi từ chuyện nhỏ đời thường (gói xôi) tới một suy ngẫm lớn, nhờ kết hợp kể, tả, biểu cảm và nghị luận.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Cái tôi tác giả trong đoạn văn hiện lên như thế nào?”",
      steps: [
        "Tìm dấu hiệu: người viết xưng “tôi”, nhắc kỉ niệm “từ khi tôi còn bé tí”.",
        "Thái độ: không chê cửa hàng tiện lợi (“tiện thật, nhanh thật”) nhưng chọn giữ thói quen cũ.",
        "Trả lời: một cái tôi gắn bó với quê, trân trọng nét đẹp truyền thống, nhìn sự đổi thay một cách điềm tĩnh, có suy nghĩ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm nào phân biệt kí với truyện?",
      options: [
        "Kí ghi lại người thật, việc thật (tính phi hư cấu); truyện có thể hư cấu",
        "Kí luôn viết bằng thơ",
        "Kí không bao giờ có cảm xúc của người viết",
        "Kí chỉ viết về lịch sử xa xưa",
      ],
      answer: 0,
      explain: "Tính xác thực là đặc trưng của kí; người viết vẫn bày tỏ cảm xúc và suy ngẫm của mình.",
    },
    {
      kind: "choice",
      q: "Thể loại kí nào ghi chép tự do theo dòng cảm hứng, cái tôi tác giả rất đậm, liên tưởng phóng khoáng?",
      options: ["Truyện kí", "Phóng sự", "Tuỳ bút", "Tiểu thuyết"],
      answer: 2,
      explain: "“Tuỳ bút” là viết tuỳ theo ngọn bút, theo cảm hứng; cái tôi tài hoa, giàu cảm xúc của tác giả là linh hồn của tuỳ bút.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đoạn tản văn về chợ quê.",
      statements: [
        { text: "Đoạn văn chỉ dùng phương thức tự sự.", answer: false, explain: "Đoạn văn kết hợp kể, tả, biểu cảm và nghị luận." },
        { text: "Câu “Có những thứ nếu không giữ, mất đi rồi mới biết mình nghèo đi.” là một suy ngẫm mang tính nghị luận.", answer: true, explain: "Câu văn rút ra một nhận định khái quát từ chuyện hàng xôi." },
        { text: "Người viết tỏ ra ghét bỏ cửa hàng tiện lợi.", answer: false, explain: "Người viết thừa nhận chúng “tiện thật, nhanh thật”, chỉ là vẫn chọn giữ nét cũ." },
        { text: "Hình ảnh bà bán xôi gói xôi “như ba mươi năm trước” gợi sự bền bỉ của nét đẹp truyền thống.", answer: true, explain: "Thời gian thay đổi quanh chợ, còn bàn tay bà vẫn như xưa." },
      ],
    },
    {
      kind: "choice",
      q: "Truyện kí khác truyện ngắn ở điểm nào?",
      options: [
        "Truyện kí không có nhân vật",
        "Truyện kí không được kể theo trình tự",
        "Truyện kí luôn ngắn hơn truyện ngắn",
        "Truyện kí kể chuyện như truyện nhưng nhân vật, sự kiện chính phải có thật",
      ],
      answer: 3,
      explain: "Truyện kí mượn cách kể của truyện (cốt truyện, chi tiết), nhưng vẫn giữ tính xác thực của kí.",
    },
  ],
};

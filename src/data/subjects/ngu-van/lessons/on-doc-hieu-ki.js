// Ôn thi tốt nghiệp, chặng 2: đọc hiểu văn bản kí. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc hiểu văn bản kí",
  goals: [
    "Phân biệt các thể kí hay gặp: tuỳ bút, tản văn, du kí, hồi kí, nhật kí, phóng sự.",
    "Nhận ra tính phi hư cấu và cái tôi của người viết trong văn bản kí.",
    "Trả lời được câu hỏi về sự kết hợp tự sự, miêu tả, biểu cảm, nghị luận.",
  ],
  blocks: [
    { type: "heading", text: "Kí là gì?" },
    {
      type: "text",
      text: "Kí ghi lại người thật, việc thật, cảnh thật mà người viết đã chứng kiến hoặc trải qua, kèm theo cảm xúc và suy nghĩ của họ. Đó là tính phi hư cấu: khác với truyện, kí không bịa ra nhân vật và sự việc. Người viết thường xuất hiện trực tiếp, xưng “tôi”.",
    },
    {
      type: "list",
      items: [
        "Tuỳ bút: viết theo dòng cảm xúc, liên tưởng tự do; cái tôi tài hoa, giàu cảm xúc nổi lên rõ nhất.",
        "Tản văn: ngắn, nhẹ nhàng, từ một chuyện nhỏ đời thường mà gợi suy ngẫm.",
        "Du kí: ghi chép về chuyến đi, cảnh vật và con người nơi mình đến.",
        "Hồi kí: kể lại những gì đã qua trong đời người viết, nhìn từ hiện tại.",
        "Nhật kí: ghi theo ngày, viết cho chính mình, rất riêng tư và chân thật.",
        "Phóng sự: điều tra, phản ánh một vấn đề nóng của xã hội bằng sự kiện, con số, nhân chứng.",
      ],
    },
    {
      type: "key",
      title: "Hai câu hỏi luôn đúng với kí",
      text: "1. Người viết ghi lại điều gì có thật (sự việc, cảnh, người)? 2. Người viết cảm thấy và nghĩ gì về điều đó? Câu trả lời cho câu thứ hai chính là “cái tôi” của tác giả và thông điệp của văn bản.",
    },
    {
      type: "text",
      text: "Đọc đoạn tản văn sau, viết cho bài học này:\n“Tôi về quê đúng mùa gặt. Cánh đồng sau nhà không còn những người cúi lưng cắt lúa như hồi tôi bé, chỉ có chiếc máy gặt chạy rầm rì, nhả ra từng bao thóc. Nhanh thật. Chiều ấy mẹ vẫn ra đồng, nhặt những bông lúa máy bỏ sót bỏ vào chiếc rổ cũ. Mẹ bảo: “Hạt nào cũng là hạt gạo.” Tôi đứng nhìn mẹ, chợt hiểu có những thứ máy móc không gặt được.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra những phương thức biểu đạt được kết hợp trong đoạn văn và nêu tác dụng.”",
      steps: [
        "Tự sự: kể chuyện tôi về quê, mẹ ra đồng nhặt lúa.",
        "Miêu tả: cánh đồng, chiếc máy gặt “chạy rầm rì, nhả ra từng bao thóc”.",
        "Biểu cảm và nghị luận: “Nhanh thật”, “chợt hiểu có những thứ máy móc không gặt được”.",
        "Tác dụng: sự việc được kể sinh động, chân thực; đồng thời bộc lộ cảm xúc và suy ngẫm của người viết về sự đổi thay của làng quê và về đức tính quý trọng hạt gạo của mẹ.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Anh/Chị hiểu thế nào về câu: “có những thứ máy móc không gặt được”?”",
      steps: [
        "Nghĩa đen: máy gặt nhanh nhưng vẫn bỏ sót bông lúa, mẹ phải nhặt.",
        "Nghĩa sâu: thứ máy móc không gặt được là lòng quý trọng hạt gạo, sự tần tảo, nếp sống tiết kiệm của người nông dân như mẹ.",
        "Thái độ người viết: trân trọng những giá trị tinh thần ấy giữa lúc làng quê đổi mới.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm nào phân biệt kí với truyện?",
      options: [
        "Kí ghi chép người thật, việc thật; không hư cấu nhân vật, sự việc",
        "Kí luôn có cốt truyện ly kì",
        "Kí không bao giờ có yếu tố miêu tả",
        "Kí chỉ được viết bằng thơ",
      ],
      answer: 0,
      explain: "Tính phi hư cấu là đặc trưng của kí. Truyện có thể hư cấu nhân vật và sự việc.",
    },
    {
      kind: "choice",
      q: "Một văn bản ghi theo từng ngày, viết cho chính người viết, rất riêng tư. Đó là thể nào?",
      options: ["Phóng sự", "Du kí", "Tuỳ bút", "Nhật kí"],
      answer: 3,
      explain: "Nhật kí ghi chép hằng ngày, chủ yếu viết cho mình.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đoạn tản văn “Tôi về quê đúng mùa gặt…”.",
      statements: [
        { text: "Người viết xưng “tôi” và trực tiếp bày tỏ suy nghĩ.", answer: true, explain: "Câu cuối “Tôi… chợt hiểu…” là suy nghĩ trực tiếp của người viết." },
        { text: "Đoạn văn chê bai máy gặt và muốn quay về cắt lúa bằng tay.", answer: false, explain: "Người viết chỉ nhận ra rằng có những giá trị máy không thay được, không phủ nhận máy móc (“Nhanh thật”)." },
        { text: "Chi tiết mẹ nhặt những bông lúa bỏ sót cho thấy đức tính tần tảo, quý trọng thành quả lao động.", answer: true, explain: "Lời mẹ “Hạt nào cũng là hạt gạo” nói rõ điều đó." },
        { text: "Văn bản này thuộc thể phóng sự vì có nói về máy gặt.", answer: false, explain: "Phóng sự điều tra một vấn đề xã hội bằng sự kiện, nhân chứng. Đây là tản văn: ngắn, từ một chuyện nhỏ mà gợi suy ngẫm." },
      ],
    },
    {
      kind: "choice",
      q: "Câu “Nhanh thật.” trong đoạn tản văn chủ yếu thể hiện điều gì?",
      options: [
        "Một số liệu về tốc độ máy gặt",
        "Cảm xúc ngạc nhiên, có chút ngỡ ngàng của người viết trước sự đổi thay",
        "Lời nói của mẹ",
        "Lời phê phán gay gắt",
      ],
      answer: 1,
      explain: "Câu đặc biệt ngắn, đứng riêng, là lời cảm thán của người viết: ngạc nhiên trước sự nhanh chóng của máy móc, cũng ngầm báo trước suy nghĩ ở cuối đoạn.",
    },
  ],
};

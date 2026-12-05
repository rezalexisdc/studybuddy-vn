// Ngữ văn 10, chương 8: viết bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm",
  goals: [
    "Chọn được thói quen, quan niệm cần từ bỏ và xác định đúng người đọc.",
    "Dùng lí lẽ, bằng chứng và cách nói tôn trọng để thuyết phục.",
  ],
  blocks: [
    { type: "heading", text: "Thuyết phục khác với chê trách" },
    {
      type: "text",
      text: "Bài luận này hướng tới một người đọc cụ thể (một người bạn, các bạn cùng lớp, người thân) đang có một thói quen hay quan niệm chưa tốt: thức khuya, nói tục, “học chỉ để thi”, “con trai không được khóc”… Mục đích là để họ thay đổi. Người ta chỉ đổi khi thấy được tôn trọng và thấy lợi ích của việc đổi, không phải khi bị chê bai.",
    },
    {
      type: "key",
      title: "Bố cục bài luận thuyết phục",
      text: "Mở bài: nêu thói quen, quan niệm và lời đề nghị từ bỏ (nhẹ nhàng, rõ ràng).\nThân bài: mô tả thói quen và vì sao người ta mắc phải (thấu hiểu); tác hại (lí lẽ, bằng chứng); lợi ích khi từ bỏ; cách từ bỏ cụ thể, từng bước.\nKết bài: khẳng định lại, lời động viên.",
    },
    {
      type: "list",
      items: [
        "Thể hiện sự thấu hiểu: “Mình biết thức khuya đôi khi là cách duy nhất để có chút thời gian riêng…”.",
        "Dùng lí lẽ và bằng chứng cụ thể, gần với người đọc.",
        "Gợi cách làm khả thi: một bước nhỏ dễ bắt đầu hơn một lời hứa lớn.",
        "Giọng văn chân thành, tôn trọng; tránh mỉa mai, ra lệnh.",
      ],
    },
    {
      type: "example",
      q: "Lập dàn ý bài luận thuyết phục một người bạn từ bỏ thói quen “để nước đến chân mới nhảy” (dồn việc đến sát hạn).",
      steps: [
        "Mở bài: kể một tối bạn thức đến 2 giờ sáng làm bài nộp hôm sau; nêu đề nghị: thử bỏ thói quen dồn việc.",
        "Thấu hiểu: dồn việc vì việc nào cũng có vẻ còn lâu, vì áp lực sát hạn làm mình tập trung hơn.",
        "Tác hại: bài làm vội nên kém chất lượng; thiếu ngủ, căng thẳng; dễ trễ hạn khi có việc đột xuất.",
        "Lợi ích khi đổi: làm sớm có thời gian sửa, nhẹ đầu, ngủ đủ.",
        "Cách làm: chia việc lớn thành phần nhỏ; mỗi ngày làm một phần 20 phút; ghi hạn chót giả sớm hơn hạn thật hai ngày.",
        "Kết bài: “Mình tin cậu làm được. Thử một tuần thôi, rồi mình cùng xem nhé.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu mở bài nào phù hợp nhất cho bài luận thuyết phục bạn bỏ thói quen nói tục?",
      options: [
        "Nói tục là thói xấu xa, ai nói tục là người kém cỏi.",
        "Mình biết nhiều khi nói tục chỉ là thói quen buột miệng cho vui với bạn bè, nhưng mình muốn rủ cậu thử bỏ nó, vì cậu xứng đáng được người khác nhìn nhận đúng như con người tốt của cậu.",
        "Cậu phải bỏ nói tục ngay lập tức.",
        "Nói tục thì đã sao đâu.",
      ],
      answer: 1,
      explain: "Câu này thấu hiểu, tôn trọng và nêu rõ lời đề nghị; các câu khác chê bai, ra lệnh hoặc đi ngược mục đích.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài luận thuyết phục.",
      statements: [
        { text: "Cần xác định rõ người đọc mà bài luận hướng tới.", answer: true, explain: "Người đọc khác nhau cần lí lẽ, cách nói khác nhau." },
        { text: "Chê bai nặng lời sẽ khiến người đọc thay đổi nhanh hơn.", answer: false, explain: "Chê bai dễ khiến người đọc phản ứng ngược; sự tôn trọng mới mở lòng họ." },
        { text: "Đưa ra cách từ bỏ cụ thể, từng bước giúp bài luận có sức thuyết phục.", answer: true, explain: "Người đọc biết bắt đầu từ đâu." },
        { text: "Bài luận chỉ cần nêu tác hại, không cần nêu lợi ích khi thay đổi.", answer: false, explain: "Lợi ích khi thay đổi là động lực để người đọc hành động." },
      ],
    },
    {
      kind: "choice",
      q: "Quan niệm nào phù hợp để viết bài luận thuyết phục người khác từ bỏ?",
      options: [
        "Đọc sách giúp mở mang hiểu biết",
        "Cần tôn trọng người lớn tuổi",
        "Tập thể dục tốt cho sức khoẻ",
        "Con trai thì không được khóc",
      ],
      answer: 3,
      explain: "“Con trai không được khóc” là quan niệm khiến nhiều người phải giấu cảm xúc, đáng để thuyết phục người khác nghĩ lại; các quan niệm còn lại là tích cực.",
    },
  ],
};

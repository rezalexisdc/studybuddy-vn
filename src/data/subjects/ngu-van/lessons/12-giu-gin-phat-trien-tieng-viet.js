// Lớp 12, chương 8: giữ gìn và phát triển tiếng Việt. Định dạng bài học: src/data/README.md.
export default {
  title: "Giữ gìn và phát triển tiếng Việt",
  goals: [
    "Hiểu giữ gìn sự trong sáng của tiếng Việt nghĩa là gì trong đời sống hằng ngày.",
    "Biết dùng từ mượn, từ mới đúng chỗ, tránh lạm dụng tiếng nước ngoài và lối viết tắt.",
    "Nhận ra cách tiếng Việt phát triển: tạo từ mới, mượn và Việt hoá từ ngữ.",
  ],
  blocks: [
    { type: "heading", text: "Giữ gìn: dùng đúng, dùng hay" },
    {
      type: "text",
      text: "Tiếng Việt trong sáng là tiếng Việt được dùng đúng chuẩn (phát âm, chính tả, từ ngữ, ngữ pháp), diễn đạt rõ ràng, và lịch sự, có văn hoá. Giữ gìn tiếng Việt không có nghĩa là đóng cửa, không nhận từ mới. Nó có nghĩa là dùng tiếng Việt có ý thức: biết khi nào cần, khi nào không.",
    },
    {
      type: "list",
      items: [
        "Viết đúng chính tả, dấu thanh; phân biệt l/n, s/x, tr/ch, dấu hỏi/ngã.",
        "Không chêm tiếng nước ngoài khi tiếng Việt đã có từ tương ứng, rõ nghĩa. Ví dụ, “Hôm nay tớ busy lắm, deadline dí quá” có thể nói “Hôm nay tớ bận lắm, sắp hết hạn nộp bài rồi”.",
        "Không dùng chữ viết tắt, kí hiệu, tiếng lóng tuỳ tiện trong văn bản chính thức và bài làm.",
        "Không dùng từ ngữ thô tục, xúc phạm, kể cả trên mạng.",
      ],
    },
    { type: "heading", text: "Phát triển: tiếng Việt luôn đổi mới" },
    {
      type: "key",
      title: "Ba con đường phát triển",
      text: "1. Tạo từ mới từ vốn có: ghép các tiếng sẵn có thành từ chỉ sự vật mới, như “mạng xã hội”, “điện thoại thông minh”, “ví điện tử”.\n2. Thêm nghĩa mới cho từ cũ: “mạng”, “lướt”, “chia sẻ” có thêm nghĩa gắn với Internet.\n3. Mượn từ nước ngoài và Việt hoá: xưa mượn từ tiếng Hán (quốc gia, giáo dục), tiếng Pháp (ga, xà phòng, cà phê); nay mượn từ tiếng Anh (internet, video). Mượn là bình thường khi tiếng Việt chưa có từ tương đương.",
    },
    {
      type: "example",
      q: "Đoạn văn viết cho bài học này có chỗ nào chưa phù hợp? Hãy sửa: “Nhóm em đã có một buổi meeting rất hiệu quả để brainstorm ý tưởng cho dự án. Mọi người đều rất enjoy.”",
      steps: [
        "Tìm từ nước ngoài: “meeting”, “brainstorm”, “enjoy”.",
        "Hỏi: tiếng Việt có từ tương đương, rõ nghĩa không? “meeting” là “buổi họp”, “brainstorm” là “cùng nhau nghĩ ý tưởng” (hay “động não”), “enjoy” là “thích thú”.",
        "Sửa: “Nhóm em đã có một buổi họp rất hiệu quả để cùng nhau tìm ý tưởng cho dự án. Mọi người đều rất thích thú.”",
        "Nhận xét: câu sửa rõ nghĩa với mọi người đọc, kể cả người không biết tiếng Anh.",
      ],
    },
    {
      type: "example",
      q: "Khi nào việc dùng từ mượn là hợp lí? Xét câu: “Em xem video hướng dẫn trên internet.”",
      steps: [
        "“Video”, “internet” là từ mượn đã quen thuộc, được dùng rộng rãi.",
        "Thay bằng cách nói khác (“đoạn phim ghi hình”, “mạng toàn cầu”) lại dài và kém tự nhiên hơn.",
        "Kết luận: dùng từ mượn ở đây là hợp lí. Lạm dụng là khi chêm từ nước ngoài trong lúc tiếng Việt đã có từ gọn, rõ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hành động nào thể hiện ý thức giữ gìn sự trong sáng của tiếng Việt?",
      options: [
        "Viết bài văn bằng chữ viết tắt cho nhanh",
        "Chêm thật nhiều từ tiếng Anh để thể hiện mình sành điệu",
        "Kiểm tra lại chính tả, dấu câu trước khi nộp bài",
        "Dùng từ ngữ thô tục khi bình luận trên mạng",
      ],
      answer: 2,
      explain: "Viết đúng chính tả, dấu câu là việc cụ thể nhất để giữ gìn sự trong sáng của tiếng Việt.",
    },
    {
      kind: "choice",
      q: "Từ “lướt” trong “lướt mạng” là ví dụ cho con đường phát triển nào của tiếng Việt?",
      options: [
        "Thêm nghĩa mới cho từ đã có",
        "Mượn nguyên từ tiếng Anh",
        "Mượn từ tiếng Hán",
        "Dùng tiếng lóng",
      ],
      answer: 0,
      explain: "“Lướt” vốn là từ tiếng Việt, nay có thêm nghĩa xem nhanh các trang trên Internet.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về giữ gìn và phát triển tiếng Việt.",
      statements: [
        { text: "Giữ gìn tiếng Việt nghĩa là không được dùng bất kì từ mượn nào.", answer: false, explain: "Mượn từ là cách tiếng Việt phát triển; chỉ cần tránh lạm dụng khi đã có từ Việt tương đương." },
        { text: "“Ga”, “cà phê” là những từ tiếng Việt mượn từ tiếng Pháp.", answer: true, explain: "Đây là các từ mượn tiếng Pháp đã được Việt hoá về cách đọc, cách viết." },
        { text: "Ghép các tiếng sẵn có để gọi tên sự vật mới là một cách phát triển tiếng Việt.", answer: true, explain: "Ví dụ “ví điện tử”, “mạng xã hội”." },
        { text: "Trên mạng xã hội thì không cần quan tâm đến cách dùng tiếng Việt.", answer: false, explain: "Mạng xã hội cũng là nơi giao tiếp công khai; dùng tiếng Việt lịch sự, đúng mực vẫn rất cần." },
      ],
    },
    {
      kind: "choice",
      q: "Cách sửa nào tốt nhất cho câu “Bài thuyết trình của bạn ấy rất ok, slide đẹp, nội dung cũng rất well-prepared.”?",
      options: [
        "Giữ nguyên vì câu dễ hiểu",
        "Bài thuyết trình của bạn ấy rất ok, trang chiếu đẹp, nội dung well-prepared.",
        "Bài thuyết trình rất ok slide đẹp.",
        "Bài thuyết trình của bạn ấy rất tốt: trang chiếu đẹp, nội dung được chuẩn bị kĩ lưỡng.",
      ],
      answer: 3,
      explain: "Thay các từ nước ngoài có từ Việt tương đương rõ nghĩa (“tốt”, “trang chiếu”, “chuẩn bị kĩ lưỡng”), giữ câu đầy đủ, mạch lạc.",
    },
  ],
};

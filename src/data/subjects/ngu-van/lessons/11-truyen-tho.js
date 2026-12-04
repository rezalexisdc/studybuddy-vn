// Lớp 11, chương 1: đọc truyện thơ dân gian và truyện thơ Nôm. Định dạng bài học: src/data/README.md.
export default {
  title: "Truyện thơ dân gian và truyện thơ Nôm",
  goals: [
    "Nhận ra một truyện thơ: kể một câu chuyện bằng thơ, kết hợp tự sự với trữ tình.",
    "Phân biệt truyện thơ dân gian, truyện thơ Nôm bình dân và truyện thơ Nôm bác học.",
    "Biết đọc một đoạn truyện thơ: cốt truyện, nhân vật, lời kể và cảm xúc.",
  ],
  blocks: [
    { type: "heading", text: "Truyện thơ là gì?" },
    {
      type: "text",
      text: "Truyện thơ là tác phẩm kể một câu chuyện có nhân vật, có sự việc nối nhau, nhưng được viết bằng thơ. Vì vậy nó vừa có chất tự sự (kể chuyện) vừa có chất trữ tình (bộc lộ cảm xúc). Người đọc vừa theo dõi chuyện gì xảy ra, vừa nghe được nỗi lòng của nhân vật và người kể.",
    },
    {
      type: "list",
      items: [
        "Truyện thơ dân gian: do nhân dân sáng tác và lưu truyền bằng miệng, phổ biến ở các dân tộc thiểu số. Ví dụ quen thuộc: “Tiễn dặn người yêu” của dân tộc Thái. Thường kể về tình yêu đôi lứa bị ngăn cấm và khát vọng tự do.",
        "Truyện thơ Nôm bình dân: viết bằng chữ Nôm, phần lớn không rõ tác giả, lời thơ mộc mạc gần ca dao. Ví dụ: “Thạch Sanh”, “Tống Trân – Cúc Hoa”.",
        "Truyện thơ Nôm bác học: có tác giả là người có học, lời thơ trau chuốt, nhiều điển cố. Ví dụ: “Truyện Kiều” của Nguyễn Du, “Lục Vân Tiên” của Nguyễn Đình Chiểu.",
      ],
    },
    {
      type: "key",
      title: "Dấu hiệu nhận ra truyện thơ Nôm",
      text: "Phần lớn viết bằng thể lục bát.\nCốt truyện thường đi theo mô hình: gặp gỡ – chia li (tai biến) – đoàn tụ.\nNhân vật chính thường là người tốt gặp nạn; kết thúc thường có hậu, thể hiện ước mơ công lí của nhân dân.\nLời kể xen lời tả cảnh, tả tâm trạng, nhiều đoạn như một bài thơ trữ tình.",
    },
    { type: "heading", text: "Đọc một đoạn truyện thơ thế nào?" },
    {
      type: "list",
      items: [
        "Đoạn trích nằm ở chặng nào của cốt truyện: gặp gỡ, chia li hay đoàn tụ?",
        "Ai đang nói: người kể chuyện hay nhân vật? Lời kể có xen lời than, lời bình của người kể không?",
        "Nhân vật được khắc hoạ qua hành động, lời nói, hay qua cảnh vật bao quanh?",
        "Chỗ nào là kể (chuyện gì xảy ra), chỗ nào là trữ tình (cảm xúc ra sao)?",
      ],
    },
    {
      type: "text",
      text: "Đọc đoạn thơ sau, viết cho bài học này:\n“Chàng đi buôn ngược sông dài\nNàng ra bến cũ đứng hoài trông theo\nMười năm sóng cả gió reo\nThuyền về chỉ thấy mái chèo trơ vơ.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra yếu tố tự sự và yếu tố trữ tình trong đoạn thơ trên.”",
      steps: [
        "Tìm sự việc: chàng đi buôn xa; nàng ra bến đợi; mười năm trôi qua; thuyền về mà không có người. Đó là một chuỗi sự việc nối nhau: yếu tố tự sự.",
        "Tìm cảm xúc: “đứng hoài trông theo” gợi nỗi chờ đợi khắc khoải; “sóng cả gió reo” gợi gian truân; “mái chèo trơ vơ” gợi mất mát, cô đơn.",
        "Nhận xét: cảm xúc không nói thẳng mà gửi vào hình ảnh, đó là yếu tố trữ tình.",
        "Trả lời: đoạn thơ kể chuyện chàng đi, nàng đợi, thuyền về không người (tự sự), đồng thời gợi nỗi chờ mong và đau xót của người ở lại qua các hình ảnh “đứng hoài”, “trơ vơ” (trữ tình).",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Đoạn thơ trên ứng với chặng nào trong mô hình cốt truyện của truyện thơ Nôm?”",
      steps: [
        "Nhắc lại mô hình: gặp gỡ – chia li (tai biến) – đoàn tụ.",
        "Đoạn thơ kể cảnh chàng đi xa và thuyền về không có chàng: đôi lứa bị chia cắt, gặp tai biến.",
        "Trả lời: chặng chia li, tai biến.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm nào chung cho mọi truyện thơ?",
      options: [
        "Luôn có tác giả rõ ràng",
        "Luôn viết bằng chữ Hán",
        "Kể một câu chuyện bằng thơ, kết hợp tự sự với trữ tình",
        "Không có nhân vật, chỉ có cảm xúc",
      ],
      answer: 2,
      explain: "Truyện thơ có thể khuyết danh hoặc có tác giả, viết bằng chữ Nôm hoặc lưu truyền miệng; điểm chung là kể chuyện bằng thơ, vừa tự sự vừa trữ tình.",
    },
    {
      kind: "choice",
      q: "Tác phẩm nào là truyện thơ Nôm bác học?",
      options: ["Lục Vân Tiên", "Thạch Sanh", "Tiễn dặn người yêu", "Tống Trân – Cúc Hoa"],
      answer: 0,
      explain: "“Lục Vân Tiên” có tác giả là Nguyễn Đình Chiểu. “Thạch Sanh”, “Tống Trân – Cúc Hoa” là truyện Nôm bình dân; “Tiễn dặn người yêu” là truyện thơ dân gian dân tộc Thái.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về truyện thơ.",
      statements: [
        { text: "Truyện thơ Nôm phần lớn viết bằng thể lục bát.", answer: true, explain: "Lục bát là thể thơ dân tộc, dễ nhớ, dễ thuộc, hợp với lối kể chuyện dài." },
        { text: "Truyện thơ dân gian thường do một nhà nho sáng tác rồi in thành sách.", answer: false, explain: "Truyện thơ dân gian do nhân dân sáng tác, lưu truyền bằng miệng." },
        { text: "Mô hình cốt truyện quen thuộc của truyện thơ Nôm là gặp gỡ – chia li – đoàn tụ.", answer: true, explain: "Đó là khung cốt truyện thường gặp; kết thúc đoàn tụ thể hiện ước mơ của nhân dân." },
        { text: "Trong truyện thơ chỉ có lời người kể, không bao giờ có lời nhân vật.", answer: false, explain: "Truyện thơ có nhiều đoạn nhân vật tự nói, tự than, như lời Kiều khi trao duyên cho Thuý Vân." },
      ],
    },
    {
      kind: "choice",
      q: "Trong đoạn thơ “Chàng đi buôn ngược sông dài…”, hình ảnh “mái chèo trơ vơ” gợi điều gì?",
      options: [
        "Con thuyền vừa được sửa lại",
        "Chàng trở về giàu có",
        "Sóng gió đã yên",
        "Sự vắng bóng của người đi, nỗi mất mát và cô đơn của người đợi",
      ],
      answer: 3,
      explain: "Thuyền về mà chỉ còn mái chèo “trơ vơ”: người đi không trở lại. Hình ảnh gửi nỗi đau của người ở lại.",
    },
  ],
};

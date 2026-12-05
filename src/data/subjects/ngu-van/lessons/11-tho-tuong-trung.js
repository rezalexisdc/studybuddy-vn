// Lớp 11, chương 3: yếu tố tượng trưng trong thơ. Định dạng bài học: src/data/README.md.
export default {
  title: "Yếu tố tượng trưng trong thơ",
  goals: [
    "Nhận ra các dấu hiệu của yếu tố tượng trưng trong một bài thơ.",
    "Hiểu và nêu được tác dụng của biểu tượng, sự tương giao giữa các giác quan và nhạc tính trong thơ.",
  ],
  blocks: [
    { type: "heading", text: "Thơ tượng trưng là gì?" },
    {
      type: "text",
      text: "Thơ tượng trưng ra đời ở Pháp cuối thế kỉ XIX (Baudelaire, Verlaine, Rimbaud…). Các nhà thơ tượng trưng cho rằng thế giới có những điều bí ẩn mà lời tả rõ ràng không chạm tới được. Vì vậy thơ không cần tả rõ mà cần gợi: dùng hình ảnh, âm thanh, màu sắc để khơi lên cảm giác, liên tưởng. Thơ Việt Nam thời Thơ mới (những năm 1930–1945) chịu ảnh hưởng thơ tượng trưng, rõ nhất ở Hàn Mặc Tử và một số nhà thơ khác.",
    },
    {
      type: "key",
      title: "Bốn dấu hiệu của yếu tố tượng trưng",
      text: "1. Biểu tượng: sự vật cụ thể gợi một ý nghĩa trừu tượng, nhiều tầng, khó nói hết.\n2. Tương giao giữa các giác quan: nghe thấy màu, nhìn thấy mùi, sờ thấy âm thanh.\n3. Nhạc tính: thơ giàu nhạc điệu nhờ vần, nhịp, điệp âm, điệp từ; nhạc gợi cảm xúc trước cả nghĩa.\n4. Thế giới mơ hồ, huyền ảo: ranh giới giữa thực và mộng nhoà đi; nhiều câu hỏi không lời đáp.",
    },
    {
      type: "text",
      text: "Đọc khổ thơ thứ hai bài “Đây thôn Vĩ Dạ” của Hàn Mặc Tử:\n“Gió theo lối gió, mây đường mây,\nDòng nước buồn thiu, hoa bắp lay.\nThuyền ai đậu bến sông trăng đó,\nCó chở trăng về kịp tối nay?”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra yếu tố tượng trưng trong khổ thơ trên.”",
      steps: [
        "Câu 1: gió và mây vốn đi cùng nhau, ở đây lại tách đôi (“lối gió”, “đường mây”). Cảnh vật như mang nỗi chia lìa, gợi chứ không tả.",
        "Câu 3: “sông trăng”, dòng sông đầy ánh trăng, nửa thực nửa mộng. Câu 4: thuyền “chở trăng”, trăng thành một vật có thể chở đi: thế giới huyền ảo.",
        "Trăng ở đây là biểu tượng nhiều tầng: vẻ đẹp, hạnh phúc, niềm mong được gặp gỡ. Câu hỏi “có… kịp tối nay?” không có lời đáp, gợi khắc khoải, lo âu.",
        "Kết luận: biểu tượng (trăng, thuyền), không gian mộng ảo và câu hỏi bỏ ngỏ là những yếu tố tượng trưng, giúp khổ thơ diễn tả nỗi khao khát và mặc cảm chia lìa khó nói thành lời.",
      ],
    },
    { type: "heading", text: "Tương giao giữa các giác quan" },
    {
      type: "text",
      text: "Đọc hai dòng thơ sau, viết cho bài học này:\n“Tiếng mưa xanh rơi trên vai lạnh\nMùi hoa sữa trắng cả con đường.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Hai dòng thơ trên có sự tương giao giữa những giác quan nào? Tác dụng?”",
      steps: [
        "“Tiếng mưa xanh”: âm thanh (thính giác) mang màu sắc (thị giác).",
        "“Mùi hoa sữa trắng cả con đường”: mùi hương (khứu giác) lại nhuộm trắng cả không gian (thị giác).",
        "Tác dụng: các giác quan hoà vào nhau, cảm giác trở nên mới lạ, đậm đặc; người đọc không chỉ hiểu mà “cảm” được không khí mùa thu se lạnh, thơm ngát.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nguyên tắc chính của thơ tượng trưng là gì?",
      options: [
        "Tả thật chính xác, chi tiết như chụp ảnh",
        "Kể lại một câu chuyện có đầu có cuối",
        "Gợi hơn tả: dùng hình ảnh, âm thanh, màu sắc để khơi cảm giác và liên tưởng",
        "Chỉ dùng thể thơ lục bát",
      ],
      answer: 2,
      explain: "Thơ tượng trưng tin rằng những điều sâu kín chỉ có thể gợi ra, không thể tả hết.",
    },
    {
      kind: "choice",
      q: "Dòng thơ nào (viết cho bài học này) có sự tương giao giữa các giác quan?",
      options: [
        "Con đường làng dài hun hút",
        "Tiếng chuông chùa rơi vàng trên mặt hồ",
        "Mẹ ngồi vá áo bên hiên",
        "Trời hôm nay có nắng",
      ],
      answer: 1,
      explain: "Tiếng chuông (âm thanh) “rơi vàng” (có màu, có hình như vật thể): thính giác chuyển sang thị giác.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về khổ thơ “Gió theo lối gió, mây đường mây…” của Hàn Mặc Tử.",
      statements: [
        { text: "Hình ảnh “sông trăng” và “chở trăng” tạo ra một không gian nửa thực nửa mộng.", answer: true, explain: "Trăng tràn ngập dòng sông, lại có thể chở đi: cảnh huyền ảo, mang dấu ấn tượng trưng." },
        { text: "Câu “Gió theo lối gió, mây đường mây” tả gió và mây quấn quýt bên nhau.", answer: false, explain: "Gió một lối, mây một đường: gió mây chia lìa, gợi nỗi xa cách." },
        { text: "Câu hỏi cuối khổ thơ có câu trả lời rõ ràng trong bài.", answer: false, explain: "Câu hỏi bỏ ngỏ, không lời đáp, gợi khắc khoải: một nét của thơ tượng trưng." },
        { text: "Trăng trong khổ thơ là biểu tượng có nhiều tầng nghĩa.", answer: true, explain: "Trăng vừa là ánh trăng thật, vừa gợi vẻ đẹp, hạnh phúc, niềm mong gặp gỡ." },
      ],
    },
    {
      kind: "choice",
      q: "Thơ tượng trưng ra đời đầu tiên ở đâu?",
      options: ["Trung Quốc thời Đường", "Việt Nam thời Lý – Trần", "Nhật Bản", "Pháp cuối thế kỉ XIX"],
      answer: 3,
      explain: "Thơ tượng trưng ra đời ở Pháp cuối thế kỉ XIX, rồi ảnh hưởng tới nhiều nền thơ, trong đó có Thơ mới Việt Nam.",
    },
  ],
};

// Lớp 12, chương 8: ngôn ngữ trang trọng và ngôn ngữ thân mật. Định dạng bài học: src/data/README.md.
export default {
  title: "Ngôn ngữ trang trọng và ngôn ngữ thân mật",
  goals: [
    "Phân biệt ngôn ngữ trang trọng và ngôn ngữ thân mật qua từ ngữ, cách xưng hô, kiểu câu.",
    "Chọn cách nói phù hợp với hoàn cảnh, người nghe và mục đích giao tiếp.",
  ],
  blocks: [
    { type: "heading", text: "Hai cách nói cho hai hoàn cảnh" },
    {
      type: "key",
      title: "Ngôn ngữ trang trọng",
      text: "Dùng trong hoàn cảnh nghi thức, công việc: phát biểu ở buổi lễ, viết đơn, thư công việc, bài văn nghị luận, trao đổi với thầy cô, người lớn, người chưa quen. Đặc điểm: từ ngữ chuẩn mực, lịch sự, có thể có từ Hán Việt; xưng hô đúng vai (em, tôi, chúng tôi; thầy, cô, quý vị); câu đầy đủ thành phần; không dùng tiếng lóng, từ địa phương, chữ viết tắt.",
    },
    {
      type: "key",
      title: "Ngôn ngữ thân mật",
      text: "Dùng với người thân, bạn bè, trong hoàn cảnh đời thường: nói chuyện, nhắn tin. Đặc điểm: từ ngữ gần gũi, có thể dùng khẩu ngữ, tiếng lóng, từ địa phương; xưng hô thân thiết (tớ, cậu, mày, tao, anh em); câu ngắn, có thể tỉnh lược; nhiều từ tình thái (nhé, nha, à, ơi, hả).",
    },
    {
      type: "text",
      text: "Cùng một ý, hai cách nói (viết cho bài học này):\nThân mật, nhắn cho bạn: “Mai tớ ốm, nghỉ học nha. Ghi bài hộ tớ nhé!”\nTrang trọng, nhắn cho cô chủ nhiệm: “Em chào cô ạ. Em là Minh, lớp 12A2. Ngày mai em bị ốm nên xin phép cô cho em nghỉ học một buổi. Em cảm ơn cô ạ.”",
    },
    { type: "heading", text: "Lỗi hay gặp: dùng lệch hoàn cảnh" },
    {
      type: "list",
      items: [
        "Dùng ngôn ngữ thân mật ở nơi cần trang trọng: viết “k”, “ko”, “đc” trong đơn từ; xưng “mình” với thầy cô; dùng từ lóng trong bài văn. Người đọc sẽ thấy thiếu tôn trọng.",
        "Dùng ngôn ngữ trang trọng ở nơi cần thân mật: nói với bạn thân “Tôi xin trân trọng thông báo…”. Câu nói thành cứng nhắc, xa cách, hoặc thành đùa.",
        "Quy tắc chung: tự hỏi ba điều trước khi nói, viết: nói với ai, ở đâu, để làm gì?",
      ],
    },
    {
      type: "example",
      q: "Sửa tin nhắn sau gửi thầy dạy Toán cho phù hợp: “Thầy ơi, bài 5 khó xỉu, thầy giải hộ e đc ko ạ”",
      steps: [
        "Xác định hoàn cảnh: nhắn cho thầy, người lớn tuổi, quan hệ thầy trò. Cần ngôn ngữ trang trọng, lịch sự.",
        "Tìm chỗ không phù hợp: từ lóng “khó xỉu”, viết tắt “e”, “đc”, “ko”, thiếu lời chào và giới thiệu.",
        "Viết lại: “Em chào thầy ạ. Em là Lan, lớp 12A1. Em làm bài 5 nhưng chưa tìm ra cách giải. Thầy có thể hướng dẫn em được không ạ? Em cảm ơn thầy.”",
        "Kiểm tra: có lời chào, tự giới thiệu, nêu rõ việc, lời nhờ lịch sự, lời cảm ơn, không viết tắt.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hoàn cảnh nào cần dùng ngôn ngữ trang trọng?",
      options: [
        "Nhắn tin rủ bạn thân đi đá bóng",
        "Kể chuyện vui với em trai",
        "Phát biểu trong lễ tri ân thầy cô cuối năm",
        "Trò chuyện với bạn cùng bàn giờ ra chơi",
      ],
      answer: 2,
      explain: "Phát biểu trong buổi lễ là hoàn cảnh nghi thức, có nhiều người nghe, cần ngôn ngữ trang trọng.",
    },
    {
      kind: "choice",
      q: "Câu nào mang đặc điểm của ngôn ngữ thân mật?",
      options: [
        "Đi chơi không, ra cổng trường đợi tớ nha!",
        "Kính gửi Ban Giám hiệu nhà trường.",
        "Chúng tôi xin chân thành cảm ơn quý vị đại biểu.",
        "Em xin trình bày ý kiến của nhóm như sau.",
      ],
      answer: 0,
      explain: "Câu tỉnh lược, xưng “tớ”, có từ tình thái “nha”: dấu hiệu rõ của ngôn ngữ thân mật.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về ngôn ngữ trang trọng và thân mật.",
      statements: [
        { text: "Ngôn ngữ thân mật là ngôn ngữ sai, cần tránh hoàn toàn.", answer: false, explain: "Ngôn ngữ thân mật không sai; nó chỉ cần dùng đúng hoàn cảnh đời thường, với người thân quen." },
        { text: "Viết tắt kiểu “ko”, “đc” không phù hợp trong đơn xin phép gửi nhà trường.", answer: true, explain: "Đơn từ là văn bản hành chính, cần ngôn ngữ trang trọng, viết đầy đủ." },
        { text: "Cách xưng hô là một dấu hiệu để phân biệt hai loại ngôn ngữ.", answer: true, explain: "Xưng “tớ, cậu” là thân mật; “em, thầy, quý vị” là trang trọng." },
        { text: "Bài văn nghị luận trong đề thi nên dùng nhiều tiếng lóng cho sinh động.", answer: false, explain: "Bài nghị luận cần ngôn ngữ chuẩn mực, trang trọng; tiếng lóng làm bài văn thiếu nghiêm túc." },
      ],
    },
    {
      kind: "choice",
      q: "Bạn nói với bạn thân: “Tôi xin trân trọng mời bạn cùng tôi đi ăn kem.” Câu nói có vấn đề gì?",
      options: [
        "Sai chính tả",
        "Thiếu chủ ngữ",
        "Không có vấn đề gì",
        "Dùng ngôn ngữ trang trọng trong hoàn cảnh thân mật, nghe cứng nhắc hoặc thành đùa",
      ],
      answer: 3,
      explain: "Lời mời bạn thân đi ăn kem là hoàn cảnh đời thường; cách nói quá trang trọng làm lệch hoàn cảnh.",
    },
  ],
};

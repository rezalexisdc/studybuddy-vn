// Lớp 12, chương 10: thuyết trình, tranh luận có dùng phương tiện phi ngôn ngữ. Định dạng bài học: src/data/README.md.
export default {
  title: "Thuyết trình, tranh luận có dùng phương tiện phi ngôn ngữ",
  goals: [
    "Chuẩn bị và trình bày một bài thuyết trình có trang chiếu, hình ảnh, biểu đồ hỗ trợ.",
    "Tranh luận đúng cách: nghe, ghi nhận, phản bác bằng lí lẽ và bằng chứng.",
    "Dùng giọng nói, ánh mắt, cử chỉ để tăng sức thuyết phục.",
  ],
  blocks: [
    { type: "heading", text: "Phương tiện phi ngôn ngữ là gì?" },
    {
      type: "text",
      text: "Đó là mọi thứ giúp truyền đạt ý mà không phải là lời nói: trang chiếu, hình ảnh, biểu đồ, video ngắn, vật mẫu; và cả giọng nói (to nhỏ, nhanh chậm, ngừng nghỉ), ánh mắt, nét mặt, cử chỉ, tư thế của người nói. Dùng đúng, chúng làm bài nói rõ và cuốn hút hơn; dùng sai, chúng làm người nghe rối.",
    },
    {
      type: "key",
      title: "Trang chiếu tốt",
      text: "Mỗi trang một ý. Chữ ít, cỡ lớn, đọc được từ cuối phòng. Dùng từ khoá, không chép cả đoạn văn. Biểu đồ, hình ảnh phải liên quan và có chú thích, có nguồn. Đừng đọc lại trang chiếu: trang chiếu là để người nghe nhìn, lời nói là của bạn.",
    },
    { type: "heading", text: "Khi tranh luận" },
    {
      type: "list",
      items: [
        "Nghe hết ý của người khác, có thể ghi lại từ khoá. Nhắc lại ngắn gọn ý của họ trước khi phản hồi: “Bạn cho rằng…, đúng không?”.",
        "Ghi nhận điểm hợp lí, rồi mới nêu điểm khác: “Mình đồng ý ở chỗ…, nhưng…”.",
        "Phản bác bằng lí lẽ và bằng chứng, không công kích cá nhân. Nói về ý kiến, không nói về con người.",
        "Giữ giọng bình tĩnh, nhìn vào người đối thoại, không ngắt lời.",
        "Có thể dùng một biểu đồ, một hình ảnh làm bằng chứng: một hình ảnh đúng lúc nhiều khi thuyết phục hơn nhiều câu nói.",
      ],
    },
    {
      type: "example",
      q: "Nhóm bạn thuyết trình về chủ đề “Rác thải nhựa ở trường mình”. Hãy lên kế hoạch dùng phương tiện phi ngôn ngữ.",
      steps: [
        "Mở đầu: giơ lên một túi đựng toàn chai nhựa nhặt được trong một buổi ra chơi (vật mẫu). Người nghe chú ý ngay.",
        "Phần thực trạng: một trang chiếu có biểu đồ cột về số chai nhựa thu được mỗi ngày trong một tuần, ghi rõ nhóm tự đếm.",
        "Phần giải pháp: ba hình ảnh lớn (bình nước cá nhân, thùng phân loại, cây nước uống) với ba từ khoá, không đoạn văn dài.",
        "Khi nói: ngừng một nhịp sau con số quan trọng; nhìn khắp phòng; đứng thẳng, tay chỉ vào biểu đồ khi giải thích.",
        "Kết: một trang chiếu duy nhất với lời kêu gọi ngắn, và mời mọi người đặt câu hỏi.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trang chiếu nào được thiết kế tốt nhất?",
      options: [
        "Chép nguyên đoạn văn 200 chữ, chữ nhỏ",
        "Nhiều màu, nhiều hiệu ứng chuyển động, nhiều hình không liên quan",
        "Một biểu đồ có chú thích và ba từ khoá chữ lớn",
        "Một trang trắng chỉ có số trang",
      ],
      answer: 2,
      explain: "Trang chiếu tốt có ít chữ, chữ lớn, hình ảnh hoặc biểu đồ liên quan và có chú thích.",
    },
    {
      kind: "choice",
      q: "Câu nào phù hợp nhất để phản bác ý kiến của bạn trong một cuộc tranh luận?",
      options: [
        "Bạn chẳng hiểu gì cả.",
        "Mình đồng ý là mạng xã hội giúp kết nối, nhưng số liệu khảo sát lớp mình cho thấy nó cũng làm nhiều bạn ngủ muộn.",
        "Ý kiến đó sai, khỏi bàn.",
        "Thôi, nói với bạn mất thời gian.",
      ],
      answer: 1,
      explain: "Câu trả lời ghi nhận điểm hợp lí, rồi phản bác bằng bằng chứng, không công kích cá nhân.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về thuyết trình và tranh luận.",
      statements: [
        { text: "Giọng nói, ánh mắt, cử chỉ cũng là phương tiện phi ngôn ngữ.", answer: true, explain: "Chúng truyền đạt thái độ, cảm xúc mà không cần lời." },
        { text: "Người thuyết trình nên đọc nguyên văn từng trang chiếu.", answer: false, explain: "Đọc lại trang chiếu làm người nghe chán; hãy nói bằng lời của mình, trang chiếu chỉ để hỗ trợ." },
        { text: "Trong tranh luận, nên nhắc lại ý của người khác trước khi phản hồi.", answer: true, explain: "Nhắc lại cho thấy bạn đã nghe đúng và tránh hiểu lầm." },
        { text: "Hình ảnh, biểu đồ trên trang chiếu không cần ghi nguồn.", answer: false, explain: "Hình ảnh, số liệu không phải của mình cần ghi nguồn để tôn trọng tác giả và tăng độ tin cậy." },
      ],
    },
    {
      kind: "choice",
      q: "Ngừng một nhịp ngắn sau khi nói một con số quan trọng có tác dụng gì?",
      options: [
        "Cho thấy người nói quên bài",
        "Cho người nghe thời gian tiếp nhận và nhấn mạnh con số đó",
        "Làm bài nói dài hơn quy định",
        "Không có tác dụng gì",
      ],
      answer: 1,
      explain: "Khoảng ngừng là một phương tiện phi ngôn ngữ: nó làm nổi bật điều vừa nói.",
    },
  ],
};

// Lớp 12, chương 7: văn bản nghị luận (đánh giá lập luận, bác bỏ, ngôn ngữ biểu cảm). Định dạng bài học: src/data/README.md.
export default {
  title: "Văn bản nghị luận: đánh giá lập luận, bác bỏ, ngôn ngữ biểu cảm",
  goals: [
    "Đánh giá được một lập luận: lí lẽ có đúng không, bằng chứng có đủ và tin cậy không.",
    "Nhận ra thao tác bác bỏ và cách người viết bác bỏ.",
    "Chỉ ra vai trò của ngôn ngữ biểu cảm trong văn bản nghị luận.",
  ],
  blocks: [
    { type: "heading", text: "Đánh giá một lập luận" },
    {
      type: "text",
      text: "Ở lớp 10, 11 bạn đã biết tìm luận đề, luận điểm, lí lẽ, bằng chứng. Lớp 12 đi thêm một bước: đánh giá xem lập luận ấy mạnh hay yếu, thuyết phục hay không.",
    },
    {
      type: "key",
      title: "Bốn câu hỏi để đánh giá",
      text: "1. Lí lẽ có hợp lí không, có mâu thuẫn hay vơ đũa cả nắm không?\n2. Bằng chứng có thật, cụ thể, tiêu biểu, có nguồn rõ ràng không?\n3. Bằng chứng có thật sự chứng minh cho luận điểm không, hay chỉ liên quan lỏng lẻo?\n4. Người viết có xét đến ý kiến trái chiều không?",
    },
    { type: "heading", text: "Thao tác bác bỏ" },
    {
      type: "text",
      text: "Bác bỏ là chỉ ra một ý kiến sai, rồi đưa ra ý kiến đúng. Có ba cách bác bỏ: bác bỏ luận điểm (ý kiến ấy sai), bác bỏ lí lẽ (lí do đưa ra không đứng vững), bác bỏ bằng chứng (dẫn chứng sai hoặc không tiêu biểu). Bác bỏ tốt thì nêu ý kiến của đối phương một cách công bằng rồi mới phản bác, giọng thẳng thắn mà không xúc phạm.",
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau, viết cho bài học này:\n“Có người nói: đọc sách giấy đã lỗi thời, vì cái gì cũng có trên mạng. Nghe thì có lí, nhưng thử nghĩ lại. Trên mạng có nhiều thông tin, nhưng nhiều thông tin chưa phải là hiểu biết. Một bài đăng dài vài trăm chữ không thay được một cuốn sách mà tác giả mất nhiều năm để viết. Hơn nữa, đọc trên màn hình, ta dễ lướt và dễ bỏ dở. Sách không lỗi thời. Chỉ có thói quen đọc vội mới khiến ta nghĩ như vậy. Hãy cho mình một buổi tối không màn hình, với một cuốn sách thật sự hay!”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Đoạn văn bác bỏ ý kiến nào, bằng cách nào?”",
      steps: [
        "Ý kiến bị bác bỏ: “đọc sách giấy đã lỗi thời, vì cái gì cũng có trên mạng”.",
        "Người viết thừa nhận phần có lí (“Nghe thì có lí”) để tỏ ra công bằng.",
        "Bác bỏ lí lẽ: “nhiều thông tin chưa phải là hiểu biết”; bài đăng ngắn không thay được cuốn sách viết trong nhiều năm.",
        "Đưa thêm lí lẽ: đọc trên màn hình dễ lướt, dễ bỏ dở.",
        "Nêu ý kiến đúng: “Sách không lỗi thời”, và chỉ ra nguyên nhân thật của quan niệm sai: thói quen đọc vội.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Đánh giá điểm mạnh, điểm yếu của lập luận trong đoạn văn.”",
      steps: [
        "Điểm mạnh: nêu ý kiến đối phương công bằng; lí lẽ rõ, dễ hiểu; kết bằng lời kêu gọi cụ thể.",
        "Điểm yếu: đoạn văn chỉ có lí lẽ, chưa có bằng chứng cụ thể (ví dụ một khảo sát, một trải nghiệm có thật).",
        "Kết luận: lập luận khá thuyết phục, nhưng sẽ mạnh hơn nếu thêm bằng chứng có nguồn rõ ràng.",
      ],
    },
    {
      type: "key",
      title: "Ngôn ngữ biểu cảm trong nghị luận",
      text: "Nghị luận chủ yếu dùng lí lẽ, nhưng những câu cảm thán, câu cầu khiến, câu hỏi tu từ, từ ngữ giàu cảm xúc giúp chạm vào cảm xúc người đọc. Trong đoạn trên, câu “Hãy cho mình một buổi tối không màn hình, với một cuốn sách thật sự hay!” là lời kêu gọi tha thiết. Lí lẽ thuyết phục lí trí, ngôn ngữ biểu cảm thuyết phục trái tim.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu “Nghe thì có lí, nhưng thử nghĩ lại” có vai trò gì trong đoạn văn bác bỏ?",
      options: [
        "Đồng tình hoàn toàn với ý kiến đối phương",
        "Ghi nhận phần có lí của ý kiến đối phương trước khi phản bác, tạo sự công bằng",
        "Đưa ra bằng chứng số liệu",
        "Kết thúc lập luận",
      ],
      answer: 1,
      explain: "Thừa nhận trước rồi mới phản bác làm người đọc thấy người viết khách quan, dễ tin hơn.",
    },
    {
      kind: "choice",
      q: "Lập luận nào dưới đây mắc lỗi vơ đũa cả nắm?",
      options: [
        "Nhiều khảo sát cho thấy ngủ đủ giấc giúp học tốt hơn.",
        "Đọc sách giúp mở rộng vốn từ, vì ta gặp nhiều cách diễn đạt mới.",
        "Bạn A chơi game và học kém, vậy học sinh nào chơi game cũng học kém.",
        "Một số bạn trẻ nghiện mạng xã hội, nên cần hướng dẫn cách dùng hợp lí.",
      ],
      answer: 2,
      explain: "Từ một trường hợp mà kết luận cho tất cả là khái quát vội vàng, vơ đũa cả nắm.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đánh giá lập luận và bác bỏ.",
      statements: [
        { text: "Bằng chứng tốt cần có thật, cụ thể, tiêu biểu và có nguồn rõ ràng.", answer: true, explain: "Đây là các tiêu chí cơ bản để đánh giá độ tin cậy của bằng chứng." },
        { text: "Bác bỏ tốt là chế giễu, xúc phạm người có ý kiến khác.", answer: false, explain: "Bác bỏ nhắm vào ý kiến, không nhắm vào con người; giọng thẳng thắn nhưng tôn trọng." },
        { text: "Có thể bác bỏ một ý kiến bằng cách chỉ ra lí lẽ của nó không đứng vững.", answer: true, explain: "Bác bỏ lí lẽ là một trong ba cách bác bỏ." },
        { text: "Văn bản nghị luận không bao giờ dùng câu cảm thán hay câu cầu khiến.", answer: false, explain: "Ngôn ngữ biểu cảm vẫn được dùng để tăng sức thuyết phục, nhất là ở phần kêu gọi." },
      ],
    },
    {
      kind: "choice",
      q: "Muốn lập luận trong đoạn văn về đọc sách mạnh hơn, nên bổ sung gì?",
      options: [
        "Thêm nhiều câu cảm thán",
        "Viết lại ý kiến đối phương cho thật ngớ ngẩn",
        "Bỏ phần nêu ý kiến đối phương",
        "Một bằng chứng cụ thể có nguồn, như kết quả một khảo sát về thói quen đọc",
      ],
      answer: 3,
      explain: "Đoạn văn mới có lí lẽ; một bằng chứng cụ thể, đáng tin sẽ làm lập luận chắc chắn hơn.",
    },
  ],
};

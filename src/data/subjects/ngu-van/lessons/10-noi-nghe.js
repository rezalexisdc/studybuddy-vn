// Ngữ văn 10, chương 9: nói và nghe. Định dạng bài học: src/data/README.md.
export default {
  title: "Trình bày, thảo luận về một vấn đề và nghe có phản hồi",
  goals: [
    "Chuẩn bị và trình bày một bài nói ngắn về một vấn đề, rõ ràng, có dẫn chứng.",
    "Tham gia thảo luận: lắng nghe, ghi chép, phản hồi tôn trọng và có lí lẽ.",
  ],
  blocks: [
    { type: "heading", text: "Trình bày một bài nói" },
    {
      type: "list",
      items: [
        "Chuẩn bị: xác định đề tài, mục đích, người nghe, thời gian; lập dàn ý dạng từ khoá, không viết sẵn để đọc.",
        "Mở đầu: chào, giới thiệu vấn đề và lí do bàn đến nó.",
        "Nội dung: hai ba ý chính, mỗi ý có một ví dụ; có thể dùng tranh ảnh, sơ đồ, trang chiếu.",
        "Kết thúc: tóm lại ý chính, cảm ơn và mời mọi người đặt câu hỏi.",
        "Cách nói: giọng rõ, tốc độ vừa phải, nhìn vào người nghe, điệu bộ tự nhiên.",
      ],
    },
    { type: "heading", text: "Nghe và phản hồi" },
    {
      type: "list",
      items: [
        "Nghe hết ý người nói, ghi lại ý chính và điều mình còn băn khoăn.",
        "Phản hồi bằng cách ghi nhận trước: “Mình đồng ý với ý… của bạn.”",
        "Góp ý hoặc nêu ý khác có lí lẽ: “Mình nghĩ thêm rằng…, vì…”.",
        "Đặt câu hỏi để làm rõ, không để bắt bẻ.",
      ],
    },
    {
      type: "key",
      title: "Thảo luận là cùng tìm ra điều đúng",
      text: "Mục đích không phải để thắng, mà để hiểu vấn đề sâu hơn. Tôn trọng người nói, tập trung vào ý kiến chứ không nhắm vào con người.",
    },
    {
      type: "example",
      q: "Bạn A trình bày: “Học sinh nên đọc sách giấy thay vì đọc trên điện thoại.” Em không hoàn toàn đồng ý. Phản hồi thế nào cho hợp?",
      steps: [
        "Ghi nhận ý đúng: “Mình đồng ý với bạn rằng đọc sách giấy giúp tập trung hơn, ít bị thông báo làm phiền.”",
        "Nêu ý khác có lí lẽ: “Nhưng mình nghĩ đọc trên điện thoại cũng có ích: tiện mang theo, có nhiều sách miễn phí, tra từ nhanh.”",
        "Đề xuất hướng dung hoà: “Có lẽ điều quan trọng là đọc gì và đọc thế nào, hơn là đọc trên phương tiện nào. Ví dụ bật chế độ không làm phiền khi đọc.”",
        "Kết thúc bằng câu hỏi mở: “Bạn nghĩ sao về ý này?”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Khi chuẩn bị bài nói, nên chuẩn bị dàn ý thế nào?",
      options: [
        "Dàn ý dạng từ khoá, đủ ý chính và ví dụ",
        "Viết sẵn toàn bộ để đọc nguyên văn",
        "Không cần chuẩn bị gì",
        "Chỉ chuẩn bị trang chiếu thật đẹp",
      ],
      answer: 0,
      explain: "Dàn ý từ khoá giúp nói tự nhiên, nhìn được người nghe mà không quên ý.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về thảo luận.",
      statements: [
        { text: "Nên ghi nhận ý đúng của người khác trước khi nêu ý khác.", answer: true, explain: "Cách phản hồi này thể hiện sự tôn trọng và giúp cuộc trao đổi cởi mở." },
        { text: "Ngắt lời người nói ngay khi thấy họ sai.", answer: false, explain: "Nghe hết ý rồi mới phản hồi." },
        { text: "Phản hồi nên nhắm vào ý kiến, không nhắm vào con người.", answer: true, explain: "Chê bai con người làm cuộc thảo luận căng thẳng, không giúp hiểu vấn đề." },
        { text: "Mục đích của thảo luận là để thắng người khác.", answer: false, explain: "Mục đích là cùng hiểu vấn đề sâu hơn." },
      ],
    },
    {
      kind: "choice",
      q: "Câu phản hồi nào phù hợp nhất?",
      options: [
        "Bạn nói sai hết rồi.",
        "Ý đó nghe chẳng có gì hay.",
        "Mình thấy ví dụ của bạn rất rõ; mình muốn hỏi thêm: nếu áp dụng ở trường mình thì nên bắt đầu từ đâu?",
        "Thôi, mình không muốn nghe nữa.",
      ],
      answer: 2,
      explain: "Câu này ghi nhận điểm tốt và đặt câu hỏi để làm rõ, mở rộng vấn đề.",
    },
  ],
};

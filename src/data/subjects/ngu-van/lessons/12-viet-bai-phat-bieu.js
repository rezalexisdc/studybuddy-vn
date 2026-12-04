// Lớp 12, chương 9: viết bài phát biểu trong lễ phát động một phong trào. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài phát biểu trong lễ phát động một phong trào",
  goals: [
    "Nắm bố cục và yêu cầu của bài phát biểu phát động phong trào.",
    "Viết lời kêu gọi ngắn gọn, giàu sức truyền cảm, có hành động cụ thể.",
  ],
  blocks: [
    { type: "heading", text: "Bài phát biểu phát động là gì?" },
    {
      type: "text",
      text: "Đây là bài nói trong buổi lễ mở đầu một phong trào: “Trường học xanh”, “Nói không với bạo lực học đường”, “Mỗi tuần một cuốn sách”… Mục đích là làm người nghe hiểu vì sao phong trào cần thiết, và muốn tham gia ngay. Bài được viết để nói, nên câu cần ngắn, rõ, dễ nghe.",
    },
    {
      type: "key",
      title: "Bố cục",
      text: "1. Lời chào: chào đại biểu, thầy cô, các bạn theo thứ tự trang trọng; tự giới thiệu.\n2. Nêu tên phong trào và lí do phát động: thực trạng, ý nghĩa.\n3. Nội dung phong trào: thời gian, đối tượng, các hoạt động cụ thể, cách đánh giá.\n4. Lời kêu gọi: mời mọi người tham gia, nêu điều mỗi người có thể làm ngay.\n5. Lời cảm ơn, chúc.",
    },
    {
      type: "list",
      items: [
        "Dùng ngôn ngữ trang trọng nhưng gần gũi; xưng “tôi”, “em” hoặc “chúng ta” để kéo người nghe vào cùng.",
        "Có một hai con số hoặc hình ảnh cụ thể để người nghe thấy vấn đề thật.",
        "Lời kêu gọi có thể dùng câu cầu khiến, điệp ngữ để tăng sức truyền cảm, nhưng đừng hô khẩu hiệu suông.",
        "Độ dài vừa phải: 3 đến 5 phút nói, khoảng 400 đến 600 chữ.",
      ],
    },
    {
      type: "example",
      q: "Viết phần lí do và lời kêu gọi cho bài phát biểu phát động phong trào “Mỗi tuần một cuốn sách”.",
      steps: [
        "Nêu thực trạng bằng chi tiết gần gũi: “Thư viện trường có hơn ba nghìn cuốn sách, nhưng sổ mượn tháng trước chỉ ghi vài chục lượt.” (số liệu giả định cho bài học)",
        "Nêu ý nghĩa: “Mỗi cuốn sách là một chuyến đi. Đọc một cuốn mỗi tuần, một năm ta có hơn năm mươi chuyến đi mà không cần rời khỏi thành phố.”",
        "Nêu hoạt động cụ thể: góc đọc mỗi lớp, mỗi thứ Hai một bạn giới thiệu sách trong năm phút, cuối học kì bình chọn lớp đọc nhiều nhất.",
        "Lời kêu gọi dùng điệp ngữ: “Hãy bắt đầu từ hôm nay. Hãy bắt đầu từ một cuốn sách mỏng. Hãy bắt đầu bằng mười lăm phút trước khi ngủ.”",
        "Kết: “Thay mặt Ban Chấp hành Đoàn trường, em xin trân trọng phát động phong trào “Mỗi tuần một cuốn sách”. Em xin cảm ơn!”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Phần nào không thể thiếu trong bài phát biểu phát động phong trào?",
      options: [
        "Lời kêu gọi mọi người tham gia",
        "Một bài thơ dài",
        "Phần kể chuyện cười",
        "Danh sách tài liệu tham khảo",
      ],
      answer: 0,
      explain: "Mục đích của bài là kêu gọi hành động, nên lời kêu gọi là phần cốt lõi.",
    },
    {
      kind: "choice",
      q: "Lời kêu gọi nào cụ thể và có sức thuyết phục nhất cho phong trào “Trường học xanh”?",
      options: [
        "Chúng ta phải bảo vệ môi trường!",
        "Môi trường rất quan trọng với mọi người.",
        "Từ tuần sau, mỗi bạn hãy mang theo bình nước riêng, để trường mình bớt đi hàng trăm chai nhựa mỗi ngày.",
        "Ai cũng biết môi trường đang ô nhiễm.",
      ],
      answer: 2,
      explain: "Lời kêu gọi tốt nói rõ ai làm, làm gì, từ khi nào và kết quả ra sao.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài phát biểu phát động phong trào.",
      statements: [
        { text: "Bài phát biểu nên dùng câu ngắn, rõ vì được viết để nói.", answer: true, explain: "Người nghe không đọc lại được, nên câu ngắn giúp họ theo kịp." },
        { text: "Lời chào nên theo thứ tự: đại biểu, thầy cô, rồi các bạn.", answer: true, explain: "Thứ tự trang trọng thể hiện phép lịch sự trong buổi lễ." },
        { text: "Bài phát biểu càng dài càng thuyết phục.", answer: false, explain: "Bài quá dài làm người nghe mệt; 3 đến 5 phút là vừa." },
        { text: "Không cần nêu hoạt động cụ thể, chỉ cần hô khẩu hiệu thật to.", answer: false, explain: "Người nghe cần biết phải làm gì; khẩu hiệu suông không tạo được hành động." },
      ],
    },
    {
      kind: "choice",
      q: "Xưng “chúng ta” trong bài phát biểu có tác dụng gì?",
      options: [
        "Làm bài phát biểu trang trọng hơn hẳn",
        "Cho thấy người nói không chịu trách nhiệm",
        "Làm câu văn dài hơn",
        "Kéo người nghe vào cùng, tạo cảm giác cả tập thể cùng hành động",
      ],
      answer: 3,
      explain: "“Chúng ta” gồm cả người nói và người nghe, tạo sự gắn kết và tinh thần cùng tham gia.",
    },
  ],
};

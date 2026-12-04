// Lớp 12, chương 9: viết thư trao đổi công việc hoặc một vấn đề đáng quan tâm. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết thư trao đổi công việc hoặc một vấn đề đáng quan tâm",
  goals: [
    "Nắm cấu trúc một bức thư (hoặc thư điện tử) trao đổi công việc.",
    "Trình bày vấn đề, đề xuất rõ ràng, lịch sự, đúng mực với người nhận.",
  ],
  blocks: [
    { type: "heading", text: "Khi nào cần viết thư trao đổi?" },
    {
      type: "text",
      text: "Khi bạn cần gửi ý kiến, đề xuất, hỏi thông tin hay giải quyết một việc với một người hoặc một cơ quan: thư gửi Ban Giám hiệu đề xuất mở câu lạc bộ, thư điện tử gửi ban tổ chức một cuộc thi hỏi về thể lệ, thư gửi chính quyền phường về con đường ngập nước trước cổng trường. Đây là văn bản trang trọng, khác thư thăm hỏi người thân.",
    },
    {
      type: "key",
      title: "Cấu trúc thư",
      text: "1. Phần đầu: địa điểm, ngày tháng (với thư tay); tiêu đề rõ (với thư điện tử, ví dụ “Đề xuất thành lập câu lạc bộ Đọc sách”); lời gọi người nhận (Kính gửi…).\n2. Phần chính: giới thiệu ngắn bản thân; nêu lí do viết thư; trình bày vấn đề (thực trạng, lí do); nêu đề xuất hoặc câu hỏi cụ thể; cam kết hoặc điều mình sẵn sàng làm.\n3. Phần cuối: lời cảm ơn, mong được phản hồi; kí tên, thông tin liên hệ.",
    },
    {
      type: "list",
      items: [
        "Một bức thư, một mục đích. Nói ngay lí do viết thư ở đoạn đầu.",
        "Mỗi đoạn một ý, câu ngắn. Người nhận bận, họ cần đọc nhanh và hiểu ngay.",
        "Đề xuất phải cụ thể: làm gì, khi nào, ở đâu, cần hỗ trợ gì.",
        "Giọng lịch sự, tôn trọng, kể cả khi góp ý hay phàn nàn. Không trách móc, không dùng từ lóng, viết tắt.",
        "Thư điện tử: dùng địa chỉ thư nghiêm túc, tiêu đề rõ, đọc lại trước khi gửi.",
      ],
    },
    {
      type: "example",
      q: "Viết phần chính của thư gửi Ban Giám hiệu đề xuất lắp thêm giá để xe đạp (viết cho bài học này).",
      steps: [
        "Giới thiệu và lí do: “Em là Nguyễn Văn An, lớp trưởng lớp 12A3. Em viết thư này để đề xuất với nhà trường một việc về chỗ để xe của học sinh.”",
        "Trình bày vấn đề: “Từ đầu năm học, số bạn đi xe đạp tăng nhiều. Nhà xe hiện không đủ chỗ, nhiều bạn phải để xe ngoài sân, xe dễ đổ và cản lối đi.”",
        "Đề xuất cụ thể: “Em kính đề xuất nhà trường lắp thêm một dãy giá để xe ở khoảng đất trống cạnh nhà đa năng.”",
        "Điều mình sẵn sàng làm: “Lớp em xin nhận việc khảo sát số xe từng khối và hướng dẫn các bạn để xe đúng chỗ.”",
        "Kết: “Em rất mong nhà trường xem xét. Em xin chân thành cảm ơn!” rồi kí tên, ghi lớp.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Tiêu đề thư điện tử nào phù hợp nhất khi gửi ban tổ chức một cuộc thi?",
      options: [
        "Hỏi chút",
        "Câu hỏi về hạn nộp bài dự thi của học sinh lớp 12",
        "Gấp!!!",
        "(Không có tiêu đề)",
      ],
      answer: 1,
      explain: "Tiêu đề tốt nói rõ nội dung để người nhận biết ngay thư về việc gì.",
    },
    {
      kind: "choice",
      q: "Câu nào phù hợp nhất để mở đầu phần chính của thư đề xuất?",
      options: [
        "Hôm nay trời đẹp nên em viết thư.",
        "Em nghĩ nhà trường làm việc chưa tốt.",
        "Em là Lan, lớp 12A1. Em viết thư này để đề xuất thành lập câu lạc bộ Đọc sách của trường.",
        "Chắc thầy cô không có thời gian đọc thư này đâu ạ.",
      ],
      answer: 2,
      explain: "Câu mở đầu tốt giới thiệu người viết và nêu ngay mục đích của thư.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về thư trao đổi công việc.",
      statements: [
        { text: "Thư trao đổi công việc cần ngôn ngữ trang trọng, lịch sự.", answer: true, explain: "Người nhận thường là thầy cô, cơ quan, người chưa quen: cần sự tôn trọng." },
        { text: "Một bức thư nên gom thật nhiều việc khác nhau để đỡ phải viết nhiều lần.", answer: false, explain: "Mỗi thư nên có một mục đích chính, để người nhận dễ xử lí." },
        { text: "Khi góp ý, có thể dùng lời lẽ gay gắt để người nhận chú ý.", answer: false, explain: "Lời lẽ gay gắt làm giảm thiện cảm; góp ý cần thẳng thắn nhưng lịch sự." },
        { text: "Nêu điều mình sẵn sàng làm giúp đề xuất có sức thuyết phục hơn.", answer: true, explain: "Người nhận thấy người viết có trách nhiệm, không chỉ đòi hỏi." },
      ],
    },
    {
      kind: "choice",
      q: "Đề xuất nào cụ thể nhất?",
      options: [
        "Trường nên quan tâm hơn đến việc đọc sách.",
        "Mở câu lạc bộ Đọc sách, sinh hoạt chiều thứ Sáu hằng tuần tại thư viện, mong trường cho mượn phòng và cử một thầy cô cố vấn.",
        "Mọi người cần đọc sách nhiều hơn.",
        "Em mong có điều gì đó thay đổi.",
      ],
      answer: 1,
      explain: "Đề xuất nói rõ làm gì, khi nào, ở đâu và cần hỗ trợ gì, nên người nhận có thể trả lời được ngay.",
    },
  ],
};

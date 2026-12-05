// Lớp 12, chương 5: phóng sự, nhật kí và hồi kí. Định dạng bài học: src/data/README.md.
export default {
  title: "Phóng sự, nhật kí và hồi kí: tính phi hư cấu",
  goals: [
    "Hiểu tính phi hư cấu: kí kể chuyện có thật, người thật.",
    "Phân biệt phóng sự, nhật kí và hồi kí qua người viết, thời điểm viết và mục đích.",
    "Chỉ ra sự kết hợp giữa tự sự, miêu tả, biểu cảm và nghị luận trong một đoạn kí.",
  ],
  blocks: [
    { type: "heading", text: "Phi hư cấu nghĩa là gì?" },
    {
      type: "text",
      text: "Truyện có thể bịa ra nhân vật và sự việc (hư cấu). Kí thì không: người viết ghi lại người thật, việc thật, thường là điều chính mình thấy hoặc trải qua. Tác giả được chọn chi tiết, sắp xếp, bày tỏ cảm xúc, nhưng không được bịa sự thật. Đó là tính phi hư cấu.",
    },
    {
      type: "key",
      title: "Ba thể kí trong bài",
      text: "Phóng sự: nhà báo, nhà văn đi điều tra một vấn đề xã hội nóng rồi kể lại với nhiều sự kiện, số liệu, lời nhân chứng. Mục đích: phơi bày, cảnh báo, đòi thay đổi.\nNhật kí: ghi chép hằng ngày, viết ngay sau sự việc, chủ yếu cho chính mình. Thường có ngày tháng, giọng thân mật, cảm xúc tức thời.\nHồi kí: viết lại những điều đã qua sau một khoảng thời gian dài, nhìn từ hiện tại. Có hai lớp: chuyện ngày xưa và suy ngẫm của người viết bây giờ.",
    },
    {
      type: "list",
      items: [
        "Phóng sự: “Tôi kéo xe” của Tam Lang, “Cạm bẫy người” và “Kĩ nghệ lấy Tây” của Vũ Trọng Phụng, “Việc làng” của Ngô Tất Tố.",
        "Nhật kí: “Nhật kí Đặng Thuỳ Trâm”, nhật kí của một nữ bác sĩ thời chiến.",
        "Hồi kí: “Những ngày thơ ấu” của Nguyên Hồng, “Cát bụi chân ai” của Tô Hoài.",
      ],
    },
    { type: "heading", text: "Đọc một đoạn kí" },
    {
      type: "text",
      text: "Đọc đoạn hồi kí sau, viết cho bài học này:\n“Năm tôi mười tuổi, nhà không có điện. Tối nào mẹ cũng thắp ngọn đèn dầu đặt giữa phản cho hai anh em học. Mẹ ngồi khâu nón ở góc tối, chỉ nhờ chút ánh sáng hắt ra. Hồi ấy tôi không nghĩ gì. Bây giờ, khi đã ngoài bốn mươi, mỗi lần mất điện tôi lại nhớ cái góc tối ấy, và hiểu rằng mẹ đã nhường cho chúng tôi cả phần sáng của đời mẹ.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Đoạn văn thuộc thể kí nào? Dựa vào đâu?”",
      steps: [
        "Người kể xưng “tôi”, kể chuyện thật của gia đình mình.",
        "Thời điểm: kể chuyện “năm tôi mười tuổi” từ chỗ “bây giờ, khi đã ngoài bốn mươi”. Có khoảng cách thời gian dài.",
        "Có hai lớp: chuyện cũ (ngọn đèn dầu, mẹ khâu nón) và suy ngẫm hôm nay (mẹ nhường phần sáng của đời mẹ).",
        "Kết luận: đây là hồi kí. Nhật kí thì viết ngay trong ngày, không có độ lùi thời gian như vậy.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra các phương thức biểu đạt được kết hợp trong đoạn văn.”",
      steps: [
        "Tự sự: kể việc mẹ thắp đèn, ngồi khâu nón mỗi tối.",
        "Miêu tả: “ngọn đèn dầu đặt giữa phản”, “góc tối”, “chút ánh sáng hắt ra”.",
        "Biểu cảm và nghị luận: câu cuối vừa là cảm xúc biết ơn, vừa là nhận định về sự hi sinh của mẹ.",
        "Trả lời: tự sự là chính, kết hợp miêu tả, biểu cảm và nghị luận. Đây là nét quen thuộc của kí.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm chung quan trọng nhất của phóng sự, nhật kí và hồi kí là gì?",
      options: [
        "Đều viết bằng thơ",
        "Đều có nhân vật thần kì",
        "Đều tôn trọng sự thật: người thật, việc thật",
        "Đều phải có số liệu thống kê",
      ],
      answer: 2,
      explain: "Tính phi hư cấu là điểm chung của các thể kí. Số liệu là nét riêng hay gặp ở phóng sự.",
    },
    {
      kind: "choice",
      q: "Một văn bản ghi: “Ngày 12 tháng 3. Hôm nay đơn vị hành quân suốt đêm, chân mình phồng rộp. Nhớ nhà quá.” Đây là thể kí nào?",
      options: ["Phóng sự", "Hồi kí", "Tuỳ bút", "Nhật kí"],
      answer: 3,
      explain: "Có ngày tháng, viết ngay trong ngày, giọng riêng tư, cảm xúc tức thời: dấu hiệu của nhật kí.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về các thể kí.",
      statements: [
        { text: "Phóng sự thường dựa trên điều tra thực tế về một vấn đề xã hội.", answer: true, explain: "Người viết phóng sự đi tận nơi, gặp nhân chứng, thu thập sự kiện." },
        { text: "Hồi kí được viết ngay khi sự việc vừa xảy ra.", answer: false, explain: "Hồi kí viết lại sau một khoảng thời gian, nhìn quá khứ từ hiện tại. Viết ngay là nhật kí." },
        { text: "Người viết kí có thể bày tỏ cảm xúc và suy nghĩ của mình.", answer: true, explain: "Phi hư cấu không có nghĩa là khô khan; tác giả được bày tỏ thái độ, miễn không bịa sự thật." },
        { text: "“Tôi kéo xe” của Tam Lang là một hồi kí.", answer: false, explain: "“Tôi kéo xe” là phóng sự: tác giả trực tiếp làm phu xe để điều tra, phản ánh nỗi khổ của nghề này." },
      ],
    },
    {
      kind: "choice",
      q: "Trong đoạn hồi kí về ngọn đèn dầu, câu cuối “mẹ đã nhường cho chúng tôi cả phần sáng của đời mẹ” có tác dụng gì?",
      options: [
        "Thể hiện suy ngẫm hôm nay của người viết về sự hi sinh thầm lặng của mẹ",
        "Cung cấp số liệu về giá dầu thắp",
        "Kể lại một sự việc mới chưa nói tới",
        "Phê phán việc nhà không có điện",
      ],
      answer: 0,
      explain: "Đây là lớp suy ngẫm của hồi kí: người viết nhìn lại quá khứ và nhận ra ý nghĩa của nó.",
    },
  ],
};

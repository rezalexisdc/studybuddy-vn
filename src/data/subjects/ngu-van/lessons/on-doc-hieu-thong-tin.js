// Ôn thi tốt nghiệp, chặng 2: đọc hiểu văn bản thông tin. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc hiểu văn bản thông tin",
  goals: [
    "Nhận ra mục đích, thông tin chính và cách trình bày của một văn bản thông tin.",
    "Nêu được tác dụng của phương tiện phi ngôn ngữ (ảnh, bảng, sơ đồ, số liệu).",
    "Đánh giá được độ tin cậy và thái độ của người viết.",
  ],
  blocks: [
    { type: "heading", text: "Văn bản thông tin để làm gì?" },
    {
      type: "text",
      text: "Văn bản thông tin cung cấp hiểu biết về một sự vật, sự kiện, hiện tượng: một bản tin, một bài giới thiệu lễ hội, một bài báo khoa học phổ thông, một bản hướng dẫn. Mục đích chính là để người đọc biết và hiểu, không phải để bày tỏ cảm xúc.",
    },
    {
      type: "list",
      items: [
        "Nhan đề và sa pô (đoạn in đậm đầu bài): nói gọn thông tin chính.",
        "Đề mục nhỏ: chia thông tin thành từng phần.",
        "Cách triển khai: theo trình tự thời gian, theo quan hệ nguyên nhân – kết quả, theo mức độ quan trọng, hoặc theo từng mặt của đối tượng.",
        "Phương tiện phi ngôn ngữ: ảnh, bảng, biểu đồ, sơ đồ, số liệu. Chúng giúp thông tin trực quan, dễ hiểu, dễ nhớ và đáng tin hơn.",
        "Thái độ người viết: dù khách quan, người viết vẫn có thể bộc lộ sự trân trọng, lo lắng, khuyến nghị.",
      ],
    },
    {
      type: "key",
      title: "Tin được đến đâu?",
      text: "Một văn bản thông tin đáng tin khi có nguồn rõ ràng (ai nói, tổ chức nào, công bố khi nào), số liệu cụ thể, phân biệt sự thật với ý kiến. Câu “ai cũng biết rằng…” mà không có nguồn là dấu hiệu cần thận trọng.",
    },
    {
      type: "text",
      text: "Đọc văn bản sau, viết cho bài học này:\n“GIỜ NGỦ CỦA TUỔI MƯỜI BẢY\nNhiều học sinh lớp 12 ngủ ít hơn hẳn mức các bác sĩ thường khuyên cho tuổi mới lớn (khoảng 8 đến 10 tiếng mỗi đêm).\nVì sao ngủ ít? Học thêm buổi tối, điện thoại trước giờ ngủ, và thói quen “thức khuya mới học vào”.\nNgủ ít thì sao? Khó tập trung, dễ cáu gắt, nhớ bài kém hơn: điều ngược với mong muốn khi thức khuya để học.\nLàm gì? Đi ngủ và thức dậy vào giờ cố định; cất điện thoại trước giờ ngủ khoảng nửa tiếng; học khó vào buổi sáng.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Văn bản trình bày thông tin theo cách nào? Tác dụng?”",
      steps: [
        "Nhìn các câu mở đầu mỗi đoạn: “Vì sao ngủ ít?”, “Ngủ ít thì sao?”, “Làm gì?”. Đó là những câu hỏi làm đề mục.",
        "Trình tự: thực trạng → nguyên nhân → hậu quả → giải pháp. Đây là cách triển khai theo quan hệ nguyên nhân – kết quả.",
        "Tác dụng: thông tin rõ ràng, mạch lạc, đi đúng thứ tự người đọc muốn biết, dễ nhớ và dễ làm theo.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Nếu thêm một biểu đồ so sánh giờ ngủ thực tế của học sinh với mức khuyến nghị thì văn bản được gì?”",
      steps: [
        "Biểu đồ là phương tiện phi ngôn ngữ.",
        "Nó giúp người đọc thấy ngay khoảng cách giữa giờ ngủ thực tế và mức khuyến nghị, trực quan hơn câu chữ.",
        "Nếu ghi rõ nguồn số liệu, biểu đồ còn làm văn bản đáng tin hơn và tăng sức thuyết phục cho lời khuyên ở cuối.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Mục đích chính của văn bản thông tin là gì?",
      options: [
        "Bày tỏ cảm xúc của người viết",
        "Kể một câu chuyện hư cấu",
        "Thuyết phục người đọc theo một quan điểm bằng lí lẽ là chính",
        "Cung cấp hiểu biết chính xác về một đối tượng, sự kiện, hiện tượng",
      ],
      answer: 3,
      explain: "Văn bản thông tin giúp người đọc biết và hiểu. Bày tỏ cảm xúc là của văn biểu cảm, thuyết phục bằng lí lẽ là của văn nghị luận.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về văn bản “Giờ ngủ của tuổi mười bảy”.",
      statements: [
        { text: "Văn bản có đề mục dạng câu hỏi.", answer: true, explain: "“Vì sao ngủ ít?”, “Ngủ ít thì sao?”, “Làm gì?”." },
        { text: "Văn bản chỉ nêu thực trạng, không đưa ra giải pháp.", answer: false, explain: "Phần “Làm gì?” nêu ba giải pháp cụ thể." },
        { text: "Mức “khoảng 8 đến 10 tiếng mỗi đêm” được giới thiệu là lời khuyên của các bác sĩ.", answer: true, explain: "Văn bản nói đó là mức các bác sĩ thường khuyên; muốn tin cậy hơn, người viết nên nêu nguồn cụ thể." },
        { text: "Theo văn bản, thức khuya để học luôn giúp nhớ bài tốt hơn.", answer: false, explain: "Văn bản nói ngược lại: ngủ ít làm nhớ bài kém hơn." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào trong một bài báo là ý kiến, không phải sự thật có thể kiểm chứng?",
      options: [
        "Lễ hội được tổ chức vào ngày rằm tháng Giêng hằng năm.",
        "Đây là lễ hội đẹp nhất mà ai cũng phải đến một lần.",
        "Lễ hội có phần lễ ở đình và phần hội ở bãi sông.",
        "Ban tổ chức cho biết năm nay có thêm hội thi nấu cơm.",
      ],
      answer: 1,
      explain: "“Đẹp nhất”, “ai cũng phải đến” là đánh giá của người viết, không kiểm chứng được. Ba câu kia nêu sự việc có thể kiểm tra.",
    },
    {
      kind: "choice",
      q: "Tác dụng chính của bảng số liệu trong văn bản thông tin là gì?",
      options: [
        "Làm văn bản dài hơn",
        "Thay thế hoàn toàn phần chữ",
        "Trình bày thông tin trực quan, dễ so sánh, tăng độ tin cậy",
        "Bộc lộ cảm xúc của người viết",
      ],
      answer: 2,
      explain: "Bảng, biểu đồ giúp người đọc nắm nhanh và so sánh dễ; số liệu có nguồn làm văn bản đáng tin hơn.",
    },
  ],
};

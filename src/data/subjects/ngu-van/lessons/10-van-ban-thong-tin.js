// Ngữ văn 10, chương 6: văn bản thông tin và phương tiện phi ngôn ngữ. Định dạng bài học: src/data/README.md.
export default {
  title: "Văn bản thông tin và phương tiện phi ngôn ngữ",
  goals: [
    "Nhận biết các kiểu văn bản thông tin hay gặp và cách trình bày của chúng.",
    "Nêu được tác dụng của phương tiện phi ngôn ngữ: hình ảnh, sơ đồ, bảng biểu, biểu đồ.",
  ],
  blocks: [
    { type: "heading", text: "Văn bản thông tin quanh ta" },
    {
      type: "text",
      text: "Bản tin thời sự, bài giới thiệu một lễ hội, cuốn hướng dẫn dùng máy, bài báo khoa học phổ thông, tờ rơi tuyên truyền đều là văn bản thông tin. Chúng cung cấp thông tin khách quan, chính xác, để người đọc hiểu và làm theo.",
    },
    {
      type: "list",
      items: [
        "Nhan đề nêu đối tượng; sa pô tóm tắt nội dung chính.",
        "Thông tin được chia đề mục, sắp xếp theo thời gian, theo nguyên nhân – kết quả, theo mức độ quan trọng hoặc theo từng khía cạnh.",
        "Ngôn ngữ chính xác, rõ ràng; có số liệu, nguồn trích dẫn.",
      ],
    },
    {
      type: "key",
      title: "Phương tiện phi ngôn ngữ",
      text: "Là những phương tiện không phải chữ viết: hình ảnh, sơ đồ, bảng biểu, biểu đồ, kí hiệu, màu sắc. Chúng giúp thông tin trực quan, dễ hiểu, dễ nhớ, dễ so sánh, và đôi khi thay được cả một đoạn chữ dài.",
    },
    {
      type: "text",
      text: "Một bài giới thiệu lễ hội làng có ba phần: lịch sử lễ hội, phần lễ, phần hội. Kèm theo là một ảnh đám rước kiệu và một sơ đồ đường đi của đoàn rước từ đình ra bến sông (ví dụ viết cho bài học này).",
    },
    {
      type: "example",
      q: "Nêu tác dụng của ảnh đám rước và sơ đồ đường đi trong bài giới thiệu lễ hội.",
      steps: [
        "Gọi tên: đó là hai phương tiện phi ngôn ngữ, một hình ảnh và một sơ đồ.",
        "Ảnh đám rước: giúp người đọc hình dung trực tiếp không khí, trang phục, màu sắc mà chữ khó tả hết; làm bài viết sinh động, hấp dẫn.",
        "Sơ đồ đường đi: cho biết chính xác lộ trình đoàn rước, người muốn đến xem biết đứng ở đâu; thông tin gọn và dễ hiểu hơn một đoạn văn tả đường.",
        "Kết luận: phương tiện phi ngôn ngữ phối hợp với chữ viết làm thông tin đầy đủ, trực quan và hữu ích.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Văn bản nào KHÔNG phải văn bản thông tin?",
      options: [
        "Bản hướng dẫn sử dụng máy giặt",
        "Bản tin dự báo thời tiết",
        "Một bài thơ tình",
        "Bài giới thiệu về một di tích lịch sử",
      ],
      answer: 2,
      explain: "Bài thơ tình là văn bản văn học, bày tỏ cảm xúc; ba văn bản còn lại cung cấp thông tin.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về phương tiện phi ngôn ngữ.",
      statements: [
        { text: "Biểu đồ là một phương tiện phi ngôn ngữ.", answer: true, explain: "Biểu đồ trình bày số liệu bằng hình." },
        { text: "Phương tiện phi ngôn ngữ chỉ để trang trí cho đẹp.", answer: false, explain: "Chúng truyền tải thông tin: trực quan, dễ so sánh, dễ nhớ." },
        { text: "Bảng số liệu giúp người đọc so sánh các con số nhanh hơn.", answer: true, explain: "Số liệu xếp theo hàng, cột dễ đối chiếu." },
        { text: "Văn bản thông tin không bao giờ có hình ảnh.", answer: false, explain: "Hình ảnh rất thường gặp trong văn bản thông tin." },
      ],
    },
    {
      kind: "choice",
      q: "Muốn cho người đọc thấy số học sinh đọc sách tăng dần qua 5 năm, phương tiện nào phù hợp nhất?",
      options: ["Một bức ảnh thư viện", "Biểu đồ cột theo từng năm", "Một bài thơ", "Một bản đồ thành phố"],
      answer: 1,
      explain: "Biểu đồ cột theo năm cho thấy ngay xu hướng tăng dần.",
    },
  ],
};

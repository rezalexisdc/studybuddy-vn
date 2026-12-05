// Tin học 12, chủ đề 1 (chung): Làm quen với trí tuệ nhân tạo.
const r = String.raw;

export default {
  title: "Làm quen với trí tuệ nhân tạo",
  goals: [
    r`Nói được trí tuệ nhân tạo (AI) là gì và kể được năm đặc trưng của nó.`,
    r`Phân biệt được AI hẹp với AI tổng quát.`,
    r`Nhận ra một hệ thống có dùng AI hay chỉ tự động hoá theo kịch bản cố định.`,
  ],
  blocks: [
    { type: "heading", text: "Trí tuệ nhân tạo là gì?" },
    {
      type: "text",
      text: r`Con người nhìn một tấm ảnh là biết trong ảnh có ai, nghe một câu hỏi là hiểu người ta muốn gì, gặp bài toán mới thì tìm cách giải. Đó là những việc cần trí tuệ.
Trí tuệ nhân tạo (Artificial Intelligence, viết tắt là AI) là khả năng của máy tính làm được những việc như thế.`,
    },
    {
      type: "key",
      title: "Trí tuệ nhân tạo (AI)",
      text: r`AI là khả năng của máy tính thực hiện các công việc mang tính trí tuệ của con người, như học, suy luận, nhận biết hình ảnh và âm thanh, hiểu ngôn ngữ, giải quyết vấn đề.`,
    },
    { type: "heading", text: "Năm đặc trưng của AI" },
    {
      type: "table",
      table: {
        head: ["Đặc trưng", "Nghĩa là gì", "Ví dụ"],
        rows: [
          ["Khả năng học", "Rút ra quy luật từ dữ liệu, càng có nhiều dữ liệu càng làm tốt hơn", "Bộ lọc thư rác nhận ra kiểu thư rác mới sau khi người dùng đánh dấu nhiều thư"],
          ["Khả năng suy luận", "Từ những điều đã biết rút ra kết luận mới", "Hệ thống hỗ trợ chẩn đoán gợi ý bệnh từ các triệu chứng"],
          ["Khả năng nhận thức môi trường", "Thu nhận và hiểu hình ảnh, âm thanh, tín hiệu từ cảm biến", "Xe tự lái nhận ra người đi bộ và biển báo"],
          ["Khả năng hiểu ngôn ngữ", "Hiểu và tạo ra lời nói, chữ viết của con người", "Dịch máy, trợ lí ảo trả lời câu hỏi"],
          ["Khả năng giải quyết vấn đề", "Tìm cách đạt mục tiêu trong tình huống cụ thể", "Ứng dụng bản đồ tìm đường đi tránh chỗ tắc"],
        ],
      },
    },
    {
      type: "text",
      text: r`Một sản phẩm AI không cần có đủ cả năm đặc trưng. Trong đó khả năng học là điểm khác biệt rõ nhất so với phần mềm thông thường: người ta không viết sẵn mọi quy tắc cho máy, mà cho máy học từ dữ liệu.`,
    },
    { type: "heading", text: "AI hẹp và AI tổng quát" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "AI hẹp (AI yếu)", "AI tổng quát (AI mạnh)"],
        rows: [
          ["Phạm vi", "Làm tốt một nhiệm vụ hoặc một nhóm nhiệm vụ cụ thể", "Làm được mọi công việc trí tuệ như con người"],
          ["Chuyển sang việc khác", "Không tự làm được việc nằm ngoài phạm vi đã được xây dựng", "Tự học và áp dụng hiểu biết sang lĩnh vực mới"],
          ["Thực tế", "Mọi hệ thống AI đang dùng hiện nay", "Mới là mục tiêu nghiên cứu, chưa có"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chữ "yếu" không có nghĩa là kém. Một chương trình chơi cờ có thể thắng nhà vô địch thế giới, nhưng nó vẫn là AI hẹp vì chỉ biết chơi cờ. Nó không dịch được một câu tiếng Anh và cũng không nhận ra một con mèo trong ảnh.`,
    },
    { type: "heading", text: "Có AI hay chỉ là tự động hoá?" },
    {
      type: "text",
      text: r`Nhiều máy móc tự chạy mà không có AI. Chuông báo giờ ở trường reo đúng giờ đã cài. Máy giặt chạy lần lượt các bước giặt, xả, vắt. Chúng làm theo một kịch bản cố định do con người viết sẵn và lần nào cũng làm y như vậy.
Hệ thống có AI thì khác: nó xử lí được cả những trường hợp chưa ai liệt kê sẵn, nhờ đã học từ dữ liệu.`,
    },
    {
      type: "key",
      title: "Cách nhận biết",
      text: r`Hỏi hai câu. Một: quy tắc xử lí do người viết sẵn từng trường hợp, hay do máy rút ra từ dữ liệu? Hai: gặp tình huống mới, chưa có trong kịch bản, hệ thống có xử lí được không? Tự rút ra quy tắc từ dữ liệu và xử lí được tình huống mới là dấu hiệu của AI.`,
    },
    {
      type: "list",
      items: [
        r`Trợ lí ảo: nghe câu nói, hiểu yêu cầu rồi trả lời hoặc làm theo (đặt báo thức, mở nhạc).`,
        r`Dịch máy: dịch câu văn từ ngôn ngữ này sang ngôn ngữ khác.`,
        r`Nhận dạng khuôn mặt: mở khoá điện thoại, điểm danh bằng camera.`,
        r`Gợi ý nội dung: mạng xã hội, trang xem phim, trang bán hàng đề xuất thứ bạn có thể thích dựa vào những gì bạn đã xem.`,
        r`Xe tự lái: nhận biết đường, xe khác, người đi bộ rồi quyết định lái thế nào.`,
        r`AI tạo sinh: tạo ra văn bản, hình ảnh, âm thanh mới theo yêu cầu của người dùng.`,
      ],
    },
    {
      type: "example",
      q: r`Trường A có hai hệ thống ở cổng. Hệ thống 1: thanh chắn tự mở khi học sinh quẹt thẻ có mã nằm trong danh sách. Hệ thống 2: camera nhìn mặt học sinh rồi tự ghi tên vào sổ điểm danh, kể cả khi bạn đó đeo kính hoặc mới cắt tóc. Hệ thống nào dùng AI?`,
      steps: [
        r`Hệ thống 1 chỉ so mã thẻ với danh sách: có trong danh sách thì mở, không có thì đóng. Quy tắc này do người viết sẵn.`,
        r`Thẻ lạ hay thẻ hỏng thì hệ thống 1 không xử lí được gì thêm. Đây là tự động hoá theo kịch bản cố định, không có AI.`,
        r`Hệ thống 2 phải nhận ra khuôn mặt trong ảnh. Không ai viết sẵn được quy tắc cho mọi góc chụp, ánh sáng, kiểu tóc.`,
        r`Nó đã học từ nhiều ảnh khuôn mặt, nên vẫn nhận đúng khi gặp ảnh mới chưa từng thấy (đeo kính, cắt tóc). Đó là khả năng học và khả năng nhận thức môi trường.`,
        r`Kết luận: hệ thống 2 dùng AI, hệ thống 1 thì không.`,
      ],
    },
    {
      type: "example",
      q: r`Một ứng dụng dịch máy dịch rất tốt giữa tiếng Việt và tiếng Anh. Bạn Minh nói: "Nó giỏi ngoại ngữ hơn cả người, vậy nó là AI mạnh". Minh nói đúng hay sai?`,
      steps: [
        r`AI mạnh (AI tổng quát) phải làm được mọi công việc trí tuệ như con người và tự học sang lĩnh vực mới.`,
        r`Ứng dụng này chỉ làm một việc: dịch văn bản. Nó không giải được bài toán hình học, không lái được xe.`,
        r`Giỏi hơn người trong một nhiệm vụ không làm cho nó thành AI tổng quát. Phân loại dựa vào phạm vi công việc, không dựa vào mức độ giỏi.`,
        r`Kết luận: Minh nói sai. Ứng dụng dịch máy là AI hẹp (AI yếu).`,
      ],
    },
    {
      type: "list",
      items: [
        r`AI là khả năng của máy tính làm những việc mang tính trí tuệ của con người.`,
        r`Năm đặc trưng: học, suy luận, nhận thức môi trường, hiểu ngôn ngữ, giải quyết vấn đề.`,
        r`Mọi AI hiện nay là AI hẹp. AI tổng quát chưa có.`,
        r`Làm theo kịch bản cố định là tự động hoá thông thường. Học từ dữ liệu và xử lí được tình huống mới mới là AI.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một ứng dụng nghe nhạc ghi lại những bài bạn hay nghe. Càng dùng lâu, danh sách bài hát nó đề xuất càng hợp với sở thích của bạn. Điều này thể hiện rõ nhất đặc trưng nào của AI?`,
      options: [r`Khả năng hiểu ngôn ngữ`, r`Khả năng học`, r`Khả năng nhận thức môi trường`, r`Khả năng lưu trữ`],
      answer: 1,
      explain: r`Ứng dụng làm tốt dần lên nhờ dữ liệu về thói quen nghe nhạc của bạn: đó là khả năng học. Lưu trữ không phải là đặc trưng của AI, máy tính nào cũng lưu trữ được.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây đúng về AI tổng quát (AI mạnh)?`,
      options: [
        r`Là tên gọi của các trợ lí ảo trên điện thoại hiện nay`,
        r`Là AI chạy trên máy tính có cấu hình rất mạnh`,
        r`Là AI thắng được con người trong một trò chơi`,
        r`Là AI làm được mọi công việc trí tuệ như con người, hiện chưa có trong thực tế`,
      ],
      answer: 3,
      explain: r`AI tổng quát có thể học và làm mọi việc trí tuệ như con người, và đến nay vẫn chỉ là mục tiêu nghiên cứu. Trợ lí ảo hay chương trình chơi cờ đều là AI hẹp. Cách phân loại không liên quan đến cấu hình máy.`,
    },
    {
      kind: "choice",
      q: r`Thiết bị nào sau đây KHÔNG cần dùng AI?`,
      options: [
        r`Đèn hành lang tự bật lúc 18 giờ và tự tắt lúc 6 giờ theo giờ đã cài`,
        r`Điện thoại mở khoá khi nhận ra khuôn mặt chủ máy`,
        r`Ứng dụng chuyển lời nói của thầy cô thành chữ`,
        r`Phần mềm dịch một đoạn văn tiếng Anh sang tiếng Việt`,
      ],
      answer: 0,
      explain: r`Đèn bật tắt theo giờ đã cài là làm theo kịch bản cố định, ngày nào cũng như nhau, không học gì từ dữ liệu. Ba phương án còn lại phải nhận dạng khuôn mặt, nhận dạng tiếng nói, hiểu ngôn ngữ: đều là việc của AI.`,
    },
    {
      kind: "tf",
      q: r`Một cửa hàng dùng chatbot để trả lời khách. Ban đầu chatbot chỉ có 20 câu trả lời soạn sẵn: khách bấm chọn câu hỏi nào thì nó gửi câu trả lời tương ứng. Sau đó cửa hàng thay bằng chatbot mới: khách gõ câu hỏi tuỳ ý bằng tiếng Việt, chatbot hiểu ý và tự viết câu trả lời.`,
      statements: [
        {
          text: r`Chatbot ban đầu là ví dụ của tự động hoá theo kịch bản cố định.`,
          answer: true,
          explain: r`Mỗi câu hỏi đã gắn sẵn một câu trả lời do người soạn. Chatbot chỉ tra và gửi lại, không hiểu và không học gì.`,
        },
        {
          text: r`Chatbot mới thể hiện rõ nhất khả năng nhận thức môi trường qua cảm biến.`,
          answer: false,
          explain: r`Chatbot mới đọc hiểu câu hỏi gõ tự do và viết câu trả lời: đó là khả năng hiểu ngôn ngữ. Nó không dùng camera hay cảm biến nào.`,
        },
        {
          text: r`Vì tự viết được câu trả lời nên chatbot mới là AI tổng quát.`,
          answer: false,
          explain: r`Chatbot mới chỉ làm việc trong phạm vi trò chuyện bằng văn bản. Nó vẫn là AI hẹp. AI tổng quát hiện chưa có.`,
        },
        {
          text: r`Chatbot mới trả lời được cả những câu hỏi mà cửa hàng chưa soạn sẵn câu trả lời.`,
          answer: true,
          explain: r`Xử lí được tình huống chưa có trong kịch bản là điểm khác nhau giữa hệ thống có AI và tự động hoá thông thường. Tuy vậy câu trả lời của nó vẫn có thể sai, nên cửa hàng cần kiểm tra.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ứng dụng bản đồ trên điện thoại xem tình hình xe cộ lúc đó rồi chọn cho bạn đường đến trường nhanh nhất, tránh đoạn đang tắc. Việc này thể hiện rõ nhất đặc trưng nào của AI?`,
      options: [r`Khả năng hiểu ngôn ngữ`, r`Khả năng tạo ra hình ảnh mới`, r`Khả năng giải quyết vấn đề`, r`Khả năng làm theo kịch bản cố định`],
      answer: 2,
      steps: [
        r`Mục tiêu đặt ra: đến trường nhanh nhất trong tình hình giao thông lúc đó.`,
        r`Ứng dụng phải cân nhắc nhiều đường đi và chọn ra một đường tốt. Tìm cách đạt mục tiêu trong tình huống cụ thể là giải quyết vấn đề.`,
        r`Ứng dụng không xử lí câu văn nào (loại hiểu ngôn ngữ), không tạo ảnh mới, và đường đi thay đổi theo tình hình nên không phải kịch bản cố định.`,
        r`Đáp án: khả năng giải quyết vấn đề.`,
      ],
    },
  ],
};

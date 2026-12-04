// Lịch sử 12, chủ đề 3: Cách mạng tháng Tám năm 1945 (bối cảnh, diễn biến, nguyên nhân thắng lợi, ý nghĩa, bài học).
export default {
  title: "Cách mạng tháng Tám năm 1945",
  goals: [
    "Trình bày được bối cảnh và diễn biến chính của Cách mạng tháng Tám năm 1945.",
    "Giải thích được vì sao nói thời cơ tháng 8-1945 là thời cơ “ngàn năm có một”.",
    "Nêu được nguyên nhân thắng lợi, phân tích được ý nghĩa lịch sử và bài học kinh nghiệm của Cách mạng tháng Tám.",
  ],
  blocks: [
    { type: "heading", text: "Bối cảnh: vì sao tháng 8-1945 là lúc phải hành động?" },
    {
      type: "text",
      text: "Một cuộc khởi nghĩa chỉ thắng khi có đủ hai thứ: lực lượng của mình đã sẵn sàng và kẻ thù đã suy yếu đến cùng cực. Tháng 8-1945, cả hai điều kiện ấy cùng xuất hiện ở Việt Nam.",
    },
    {
      type: "list",
      items: [
        "Thế giới: tháng 5-1945, phát xít Đức đầu hàng. Tháng 8-1945, Mỹ ném bom nguyên tử xuống Hi-rô-si-ma và Na-ga-xa-ki, Liên Xô tuyên chiến và đánh tan đạo quân Quan Đông của Nhật. Ngày 15-8-1945, Nhật hoàng tuyên bố đầu hàng Đồng minh không điều kiện.",
        "Ở Đông Dương: ngày 9-3-1945, Nhật đảo chính Pháp, độc chiếm Đông Dương. Từ đó phát xít Nhật là kẻ thù chính của nhân dân Việt Nam. Khi Nhật đầu hàng, quân Nhật ở Đông Dương rệu rã, chính phủ Trần Trọng Kim thân Nhật hoang mang.",
        "Lực lượng cách mạng: Mặt trận Việt Minh (thành lập ngày 19-5-1941) đã tập hợp đông đảo quần chúng. Đội Việt Nam Tuyên truyền Giải phóng quân ra đời ngày 22-12-1944. Từ tháng 3-1945, cao trào kháng Nhật cứu nước lan rộng. Tháng 6-1945, Khu giải phóng Việt Bắc được thành lập.",
      ],
    },
    {
      type: "key",
      title: "Thời cơ “ngàn năm có một”",
      text: "Thời cơ của Tổng khởi nghĩa kéo dài từ khi Nhật đầu hàng Đồng minh (giữa tháng 8-1945) đến trước khi quân Đồng minh vào Đông Dương giải giáp quân Nhật. Lúc này kẻ thù cũ đã gục, kẻ thù mới chưa kịp đến. Thời cơ rất ngắn, nếu chậm trễ sẽ trôi qua.",
    },
    { type: "heading", text: "Lệnh Tổng khởi nghĩa" },
    {
      type: "text",
      text: "Ngay khi biết tin Nhật sắp đầu hàng, Đảng và Mặt trận Việt Minh đã hành động rất nhanh. Ba sự kiện liên tiếp ở Tân Trào (Tuyên Quang) biến quyết tâm thành mệnh lệnh cho cả nước.",
    },
    {
      type: "table",
      table: {
        head: ["Thời gian", "Sự kiện", "Nội dung chính"],
        rows: [
          ["13-8-1945", "Lập Uỷ ban Khởi nghĩa toàn quốc", "Ban bố Quân lệnh số 1, chính thức phát lệnh Tổng khởi nghĩa trong cả nước."],
          ["14 và 15-8-1945", "Hội nghị toàn quốc của Đảng", "Thông qua kế hoạch lãnh đạo toàn dân Tổng khởi nghĩa."],
          ["16 và 17-8-1945", "Đại hội Quốc dân", "Tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh, cử ra Uỷ ban Dân tộc giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch."],
        ],
      },
    },
    { type: "heading", text: "Diễn biến Tổng khởi nghĩa" },
    {
      type: "text",
      text: "Khởi nghĩa nổ ra ở cả nông thôn và thành thị, lan nhanh từ Bắc vào Nam. Thắng lợi ở ba thành phố Hà Nội, Huế, Sài Gòn có ý nghĩa quyết định vì đây là ba trung tâm chính trị lớn nhất của cả nước.",
    },
    {
      type: "table",
      table: {
        head: ["Thời gian", "Sự kiện"],
        rows: [
          ["16-8-1945", "Một đơn vị Giải phóng quân do Võ Nguyên Giáp chỉ huy từ Tân Trào tiến về giải phóng thị xã Thái Nguyên."],
          ["18-8-1945", "Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam là bốn tỉnh giành chính quyền ở tỉnh lị sớm nhất."],
          ["19-8-1945", "Khởi nghĩa thắng lợi ở Hà Nội."],
          ["23-8-1945", "Khởi nghĩa thắng lợi ở Huế."],
          ["25-8-1945", "Khởi nghĩa thắng lợi ở Sài Gòn."],
          ["28-8-1945", "Tổng khởi nghĩa thắng lợi trong cả nước."],
          ["30-8-1945", "Vua Bảo Đại tuyên bố thoái vị, chế độ quân chủ ở Việt Nam sụp đổ."],
          ["2-9-1945", "Tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hoà."],
        ],
      },
    },
    {
      type: "key",
      title: "Mốc phải nhớ",
      text: "Hà Nội 19-8, Huế 23-8, Sài Gòn 25-8, cả nước 28-8, Bảo Đại thoái vị 30-8, Tuyên ngôn Độc lập 2-9-1945. Tổng khởi nghĩa diễn ra nhanh, chỉ trong khoảng nửa tháng, và ít đổ máu.",
    },
    { type: "heading", text: "Vì sao thắng lợi?" },
    {
      type: "text",
      text: "Có hai nhóm nguyên nhân. Nguyên nhân chủ quan (bên trong) giữ vai trò quyết định. Nguyên nhân khách quan (bên ngoài) tạo ra thời cơ thuận lợi.",
    },
    {
      type: "table",
      table: {
        head: ["Nguyên nhân", "Nội dung"],
        rows: [
          ["Chủ quan", "Dân tộc Việt Nam có truyền thống yêu nước nồng nàn. Đảng Cộng sản Đông Dương và Hồ Chí Minh lãnh đạo đúng đắn, sáng tạo. Lực lượng được chuẩn bị suốt 15 năm (1930 - 1945), nhất là từ năm 1941. Toàn dân đoàn kết trong Mặt trận Việt Minh và chớp đúng thời cơ."],
          ["Khách quan", "Quân Đồng minh đánh thắng chủ nghĩa phát xít, trực tiếp là Liên Xô và Mỹ đánh bại Nhật Bản. Kẻ thù của cách mạng Việt Nam suy sụp, tạo thời cơ để nhân dân vùng lên."],
        ],
      },
    },
    { type: "heading", text: "Ý nghĩa lịch sử và bài học kinh nghiệm" },
    {
      type: "list",
      items: [
        "Với Việt Nam: phá tan ách thống trị của thực dân Pháp (hơn 80 năm) và phát xít Nhật (gần 5 năm), lật đổ chế độ quân chủ đã tồn tại hàng nghìn năm, lập nên nước Việt Nam Dân chủ Cộng hoà.",
        "Mở ra kỉ nguyên mới của dân tộc: kỉ nguyên độc lập, tự do. Nhân dân từ thân phận nô lệ trở thành người làm chủ đất nước.",
        "Đảng Cộng sản Đông Dương trở thành đảng cầm quyền, tạo điều kiện cho những thắng lợi tiếp theo của cách mạng.",
        "Với thế giới: góp phần vào chiến thắng chủ nghĩa phát xít, cổ vũ mạnh mẽ phong trào giải phóng dân tộc ở các nước thuộc địa, trực tiếp là Lào và Cam-pu-chia.",
      ],
    },
    {
      type: "list",
      items: [
        "Bài học 1: đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, giương cao ngọn cờ độc lập dân tộc.",
        "Bài học 2: tập hợp mọi lực lượng yêu nước trong một mặt trận dân tộc thống nhất.",
        "Bài học 3: kết hợp đấu tranh chính trị với đấu tranh vũ trang, đi từ khởi nghĩa từng phần lên tổng khởi nghĩa.",
        "Bài học 4: chuẩn bị lực lượng chu đáo, dự đoán và chớp đúng thời cơ.",
      ],
    },
    {
      type: "example",
      q: "Yếu tố nào quyết định thắng lợi của Cách mạng tháng Tám năm 1945? A. Phát xít Nhật đầu hàng Đồng minh. B. Sự lãnh đạo đúng đắn của Đảng và sự chuẩn bị lực lượng lâu dài. C. Chính phủ Trần Trọng Kim hoang mang, tan rã. D. Quân Đồng minh chưa kịp vào Đông Dương.",
      steps: [
        "Câu hỏi dùng từ “quyết định”, nghĩa là hỏi nguyên nhân chủ quan (bên trong), không hỏi điều kiện bên ngoài.",
        "Xếp nhóm các phương án: A, C, D đều nói về kẻ thù hoặc tình hình bên ngoài, tức là điều kiện khách quan, là thời cơ.",
        "Thời cơ đến với cả Đông Nam Á, nhưng chỉ nơi nào có lực lượng chuẩn bị sẵn mới giành được chính quyền. Vậy thời cơ là cần nhưng chưa đủ.",
        "Chỉ phương án B nói về yếu tố bên trong: Đảng lãnh đạo đúng và lực lượng đã được chuẩn bị 15 năm.",
        "Đáp án: B.",
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ nhanh",
      text: "Nhật đầu hàng Đồng minh ngày 15-8-1945 tạo ra thời cơ. Đảng và Việt Minh phát lệnh Tổng khởi nghĩa từ ngày 13-8-1945. Chính quyền về tay nhân dân ở Hà Nội (19-8), Huế (23-8), Sài Gòn (25-8), cả nước (28-8). Ngày 2-9-1945, nước Việt Nam Dân chủ Cộng hoà ra đời. Thắng lợi do nguyên nhân chủ quan quyết định, mở ra kỉ nguyên độc lập, tự do.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Ngày 13-8-1945, Uỷ ban Khởi nghĩa toàn quốc đã ban bố văn bản nào?",
      options: ["Tuyên ngôn Độc lập", "Quân lệnh số 1", "10 chính sách của Việt Minh", "Chỉ thị “Nhật - Pháp bắn nhau và hành động của chúng ta”"],
      answer: 1,
      explain: "Uỷ ban Khởi nghĩa toàn quốc ra Quân lệnh số 1, phát lệnh Tổng khởi nghĩa. 10 chính sách của Việt Minh được Đại hội Quốc dân thông qua, còn Tuyên ngôn Độc lập được đọc ngày 2-9-1945.",
    },
    {
      kind: "choice",
      q: "Trong Tổng khởi nghĩa tháng Tám năm 1945, thứ tự giành chính quyền ở ba thành phố lớn là",
      options: ["Huế, Hà Nội, Sài Gòn.", "Sài Gòn, Huế, Hà Nội.", "Hà Nội, Sài Gòn, Huế.", "Hà Nội, Huế, Sài Gòn."],
      answer: 3,
      explain: "Hà Nội giành chính quyền ngày 19-8, Huế ngày 23-8, Sài Gòn ngày 25-8-1945.",
    },
    {
      kind: "choice",
      q: "Sự kiện nào đánh dấu chế độ quân chủ ở Việt Nam sụp đổ?",
      options: [
        "Vua Bảo Đại tuyên bố thoái vị (30-8-1945).",
        "Nhật đảo chính Pháp (9-3-1945).",
        "Khởi nghĩa thắng lợi ở Hà Nội (19-8-1945).",
        "Đại hội Quốc dân họp ở Tân Trào (8-1945).",
      ],
      answer: 0,
      explain: "Bảo Đại là vua cuối cùng của triều Nguyễn. Khi ông thoái vị ngày 30-8-1945, chế độ quân chủ ở Việt Nam chấm dứt. Thắng lợi ở Hà Nội rất quan trọng nhưng khi đó vua vẫn còn tại vị ở Huế.",
    },
    {
      kind: "choice",
      q: "Ý nào dưới đây KHÔNG phải là ý nghĩa của Cách mạng tháng Tám năm 1945?",
      options: [
        "Mở ra kỉ nguyên độc lập, tự do cho dân tộc Việt Nam.",
        "Cổ vũ phong trào giải phóng dân tộc ở các nước thuộc địa.",
        "Hoàn thành thống nhất đất nước về mặt nhà nước.",
        "Đưa nhân dân từ thân phận nô lệ lên làm chủ đất nước.",
      ],
      answer: 2,
      explain: "Thống nhất đất nước về mặt nhà nước được hoàn thành năm 1976, sau kháng chiến chống Mỹ. Ba ý còn lại đều là ý nghĩa của Cách mạng tháng Tám.",
    },
    {
      kind: "tf",
      q: "Đọc đoạn tư liệu sau: “Giữa tháng 8-1945, phát xít Nhật đầu hàng Đồng minh. Quân Nhật ở Đông Dương mất tinh thần, chính phủ thân Nhật hoang mang. Trong khi đó, quân Đồng minh chưa kịp vào Đông Dương để giải giáp quân Nhật. Ngay từ khi được tin Nhật sắp đầu hàng, Trung ương Đảng và Tổng bộ Việt Minh đã thành lập Uỷ ban Khởi nghĩa toàn quốc và phát lệnh Tổng khởi nghĩa. Lực lượng cách mạng đã được chuẩn bị từ nhiều năm trước, nên khi lệnh ban ra, nhân dân cả nước nhất tề nổi dậy. Chỉ trong khoảng nửa tháng, chính quyền đã về tay nhân dân, trước khi quân Đồng minh đặt chân tới.” (Tư liệu do StudyBuddy biên soạn)",
      statements: [
        {
          text: "Theo đoạn tư liệu, khi Tổng khởi nghĩa nổ ra, quân Đồng minh đã có mặt ở Đông Dương để giải giáp quân Nhật.",
          answer: false,
          explain: "Tư liệu nói rõ quân Đồng minh chưa kịp vào Đông Dương, và chính quyền về tay nhân dân trước khi họ tới.",
        },
        {
          text: "Uỷ ban Khởi nghĩa toàn quốc nhắc đến trong tư liệu được thành lập ngày 13-8-1945 và đã ban bố Quân lệnh số 1.",
          answer: true,
          explain: "Ngày 13-8-1945, Trung ương Đảng và Tổng bộ Việt Minh lập Uỷ ban Khởi nghĩa toàn quốc. Uỷ ban ra Quân lệnh số 1, phát lệnh Tổng khởi nghĩa.",
        },
        {
          text: "Đoạn tư liệu cho thấy thắng lợi của Tổng khởi nghĩa hoàn toàn do hoàn cảnh bên ngoài thuận lợi mang lại.",
          answer: false,
          explain: "Tư liệu nhấn mạnh lực lượng cách mạng đã được chuẩn bị từ nhiều năm trước và Đảng đã hành động kịp thời. Đó là nguyên nhân chủ quan, giữ vai trò quyết định.",
        },
        {
          text: "Nếu khởi nghĩa nổ ra sau khi quân Đồng minh đã vào Đông Dương, cách mạng Việt Nam sẽ khó giành chính quyền hơn vì phải đối phó thêm với các thế lực mới.",
          answer: true,
          explain: "Thời cơ chỉ tồn tại từ khi Nhật đầu hàng đến trước khi quân Đồng minh vào. Khi các lực lượng này vào, họ có thể dựng lại chính quyền tay sai hoặc giúp Pháp quay lại, nên cách mạng sẽ gặp khó khăn hơn nhiều.",
        },
      ],
    },
  ],
};

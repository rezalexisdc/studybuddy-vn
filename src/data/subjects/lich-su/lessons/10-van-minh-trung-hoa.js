// Lịch sử 10: Văn minh Trung Hoa cổ - trung đại (cơ sở hình thành, thành tựu tiêu biểu, ý nghĩa).
// Khái niệm văn minh nằm ở bài 10-khai-niem-van-minh. Phật giáo được trình bày kĩ ở bài 10-van-minh-an-do.
export default {
  title: "Văn minh Trung Hoa cổ - trung đại",
  goals: [
    "Nêu được cơ sở tự nhiên, kinh tế, xã hội và chính trị của văn minh Trung Hoa cổ - trung đại.",
    "Trình bày được các thành tựu tiêu biểu về chữ viết, văn học, sử học, tư tưởng, khoa học, kĩ thuật và kiến trúc.",
    "Giải thích được vai trò của Nho giáo và ý nghĩa của bốn phát minh kĩ thuật lớn.",
    "Nêu được ảnh hưởng của văn minh Trung Hoa đối với các nước láng giềng và thế giới.",
  ],
  blocks: [
    { type: "heading", text: "Cơ sở hình thành" },
    {
      type: "text",
      text: "Văn minh Trung Hoa bắt đầu ở lưu vực Hoàng Hà, sau mở rộng xuống lưu vực Trường Giang. Hai con sông bồi nên những đồng bằng rộng, đất tốt, hợp với nghề trồng kê, lúa mì ở phía bắc và lúa nước ở phía nam. Hoàng Hà cũng hay gây lũ lớn, buộc cư dân phải hợp sức trị thuỷ từ rất sớm.",
    },
    {
      type: "list",
      items: [
        "Cư dân: người Hoa Hạ sống ở lưu vực Hoàng Hà là nòng cốt, về sau gọi là người Hán.",
        "Kinh tế: nông nghiệp là gốc. Thủ công nghiệp (dệt lụa, làm gốm sứ, đúc đồng, luyện sắt) và thương nghiệp cũng phát triển, tơ lụa và đồ sứ được bán đi rất xa.",
        "Xã hội: thời cổ đại có quý tộc, nông dân công xã, nô lệ. Từ thời Tần, hai giai cấp chính là địa chủ và nông dân.",
        "Chính trị: chế độ quân chủ chuyên chế, quyền lực tập trung vào tay hoàng đế.",
      ],
    },
    {
      type: "table",
      table: {
        head: ["Thời gian", "Sự kiện"],
        rows: [
          ["Khoảng thế kỉ XXI TCN", "Nhà Hạ, nhà nước đầu tiên, ra đời. Tiếp theo là nhà Thương và nhà Chu"],
          ["Năm 221 TCN", "Tần Thuỷ Hoàng thống nhất Trung Quốc, lập chế độ quân chủ chuyên chế trung ương tập quyền"],
          ["Sau thời Tần đến năm 1911", "Các triều đại nối tiếp nhau: Hán, Đường, Tống, Nguyên, Minh, Thanh..."],
        ],
      },
    },
    { type: "heading", text: "Chữ viết, văn học và sử học" },
    {
      type: "text",
      text: "Chữ viết xuất hiện từ thời nhà Thương. Chữ cổ nhất là chữ giáp cốt, khắc trên mai rùa và xương thú. Tiếp đó là kim văn, chữ đúc và khắc trên đồ đồng. Thời Tần, chữ viết được thống nhất trong cả nước. Qua nhiều lần cải tiến, chữ ngày càng gọn nét và thành chữ Hán. Người Việt, người Triều Tiên và người Nhật từng dùng chữ Hán trong thời gian dài.",
    },
    {
      type: "table",
      table: {
        head: ["Thể loại", "Thời kì nổi bật", "Tiêu biểu"],
        rows: [
          ["Thơ ca dân gian", "Tây Chu - Xuân Thu", "Kinh Thi, tập thơ cổ nhất"],
          ["Thơ", "Đường", "Lý Bạch, Đỗ Phủ, Bạch Cư Dị"],
          ["Tiểu thuyết", "Minh - Thanh", "Tam quốc diễn nghĩa, Thuỷ hử, Tây du kí, Hồng lâu mộng"],
        ],
      },
    },
    {
      type: "text",
      text: "Về sử học, người Trung Hoa rất coi trọng việc chép sử. Bộ Sử kí của Tư Mã Thiên (thời Hán) ghi lại lịch sử khoảng 3000 năm và đặt nền móng cho sử học Trung Quốc. Các triều đại sau đều lập cơ quan chép sử của triều đình.",
    },
    { type: "heading", text: "Tư tưởng và tôn giáo" },
    {
      type: "text",
      text: "Thời Xuân Thu - Chiến Quốc, đất nước loạn lạc, nhiều nhà tư tưởng đưa ra cách trị nước và ổn định xã hội khác nhau. Bốn trường phái lớn là Nho gia, Đạo gia, Pháp gia và Mặc gia.",
    },
    {
      type: "table",
      table: {
        head: ["Trường phái", "Người tiêu biểu", "Chủ trương chính"],
        rows: [
          ["Nho gia", "Khổng Tử, Mạnh Tử", "Trị nước bằng đạo đức và lễ nghĩa, mỗi người giữ đúng bổn phận của mình"],
          ["Đạo gia", "Lão Tử, Trang Tử", "Sống thuận theo tự nhiên, không can thiệp vào lẽ tự nhiên"],
          ["Pháp gia", "Hàn Phi Tử", "Trị nước bằng pháp luật nghiêm khắc"],
          ["Mặc gia", "Mặc Tử", "Mọi người thương yêu nhau, phản đối chiến tranh"],
        ],
      },
    },
    {
      type: "key",
      title: "Nho giáo",
      text: "Nho giáo do Khổng Tử sáng lập. Từ thời Hán Vũ Đế, Nho giáo trở thành hệ tư tưởng chính thống của chế độ quân chủ Trung Hoa, vì nó đề cao trật tự vua - tôi, cha - con và lòng trung thành với nhà vua. Nho giáo ảnh hưởng sâu rộng tới Việt Nam, Triều Tiên, Nhật Bản.",
    },
    {
      type: "text",
      text: "Về tôn giáo, Đạo giáo hình thành ở Trung Quốc trên cơ sở tư tưởng Đạo gia và tín ngưỡng dân gian. Phật giáo từ Ấn Độ truyền vào, phát triển mạnh nhất dưới thời Đường, rồi từ Trung Quốc lan sang các nước láng giềng.",
    },
    { type: "heading", text: "Khoa học, kĩ thuật và nghệ thuật" },
    {
      type: "list",
      items: [
        "Toán học: sách Cửu chương toán thuật (thời Hán) tổng hợp tri thức toán học. Thế kỉ V, Tổ Xung Chi tính được số pi nằm giữa 3,1415926 và 3,1415927.",
        "Thiên văn và lịch: ghi chép sớm về nhật thực, nguyệt thực. Làm ra nông lịch, chia năm thành các tiết để làm ruộng. Trương Hành (thời Hán) chế ra dụng cụ phát hiện động đất (địa động nghi).",
        "Y học: bộ Hoàng đế nội kinh, danh y Hoa Đà giỏi phẫu thuật, Lý Thời Trân (thời Minh) soạn Bản thảo cương mục về các vị thuốc.",
        "Kiến trúc: Vạn Lí Trường Thành, lăng Tần Thuỷ Hoàng, Tử Cấm Thành ở Bắc Kinh. Hội hoạ và thư pháp (nghệ thuật viết chữ) cũng rất phát triển.",
      ],
    },
    {
      type: "table",
      table: {
        head: ["Phát minh", "Tác dụng đối với thế giới"],
        rows: [
          ["Kĩ thuật làm giấy", "Có vật liệu viết rẻ và nhẹ, thay cho thẻ tre, lụa"],
          ["Kĩ thuật in", "Sách được in nhanh và nhiều, tri thức phổ biến rộng"],
          ["Thuốc súng", "Làm thay đổi vũ khí và cách đánh trận, còn dùng trong khai mỏ"],
          ["La bàn", "Xác định phương hướng trên biển, mở đường cho các chuyến đi biển xa"],
        ],
      },
    },
    {
      type: "key",
      title: "Bốn phát minh kĩ thuật lớn",
      text: "Kĩ thuật làm giấy, kĩ thuật in, thuốc súng và la bàn. Giấy được Thái Luân cải tiến vào thời Đông Hán (đầu thế kỉ II). Bốn phát minh này truyền sang phương Tây và góp phần làm thay đổi văn hoá, quân sự và hàng hải của thế giới.",
    },
    { type: "heading", text: "Ý nghĩa" },
    {
      type: "list",
      items: [
        "Là một trong những nền văn minh lớn của phương Đông, phát triển liên tục và lâu dài, thể hiện sức sáng tạo của nhân dân Trung Hoa.",
        "Ảnh hưởng sâu sắc tới các nước láng giềng như Việt Nam, Triều Tiên, Nhật Bản về chữ viết, Nho giáo, cách tổ chức nhà nước, văn học, kiến trúc.",
        "Đóng góp lớn cho văn minh nhân loại, nổi bật là bốn phát minh kĩ thuật được truyền sang phương Tây.",
      ],
    },
    {
      type: "example",
      q: "Vì sao từ thời Hán, các triều đại quân chủ Trung Hoa chọn Nho giáo làm hệ tư tưởng chính thống? A. Vì Nho giáo chủ trương trị nước bằng pháp luật nghiêm khắc. B. Vì Nho giáo khuyên con người sống thuận theo tự nhiên, xa lánh việc đời. C. Vì Nho giáo đề cao trật tự trên dưới và lòng trung thành với nhà vua, giúp củng cố chế độ quân chủ. D. Vì Nho giáo phản đối mọi sự phân biệt giữa vua và dân.",
      steps: [
        "Câu hỏi về nguyên nhân: tìm điểm trong Nho giáo có lợi cho việc cai trị của nhà vua.",
        "Nhớ lại: Nho giáo chủ trương trị nước bằng đạo đức, lễ nghĩa, mỗi người giữ đúng bổn phận trong các quan hệ vua - tôi, cha - con.",
        "Loại A vì đó là chủ trương của Pháp gia. Loại B vì đó là chủ trương của Đạo gia.",
        "Loại D vì Nho giáo không xoá bỏ mà còn đề cao trật tự trên dưới.",
        "Chọn C: trật tự và lòng trung thành mà Nho giáo đề cao chính là thứ nhà vua cần để giữ vững quyền lực.",
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ nhanh",
      text: "Văn minh Trung Hoa hình thành ở lưu vực Hoàng Hà và Trường Giang, dựa trên nông nghiệp và chế độ quân chủ chuyên chế. Chữ viết đi từ giáp cốt văn, kim văn đến chữ Hán. Văn học nổi bật với Kinh Thi, thơ Đường, tiểu thuyết Minh - Thanh. Sử học có Sử kí của Tư Mã Thiên. Nho giáo là hệ tư tưởng chính thống từ thời Hán. Bốn phát minh lớn: giấy, kĩ thuật in, thuốc súng, la bàn.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Loại chữ viết cổ nhất của người Trung Hoa được khắc trên mai rùa và xương thú gọi là",
      options: ["kim văn", "chữ tượng hình trên giấy pa-pi-rút", "chữ giáp cốt", "chữ Phạn"],
      answer: 2,
      explain: "Chữ giáp cốt (giáp là mai rùa, cốt là xương) có từ thời nhà Thương. Kim văn là chữ trên đồ đồng, xuất hiện sau. Giấy pa-pi-rút là của Ai Cập, chữ Phạn là của Ấn Độ.",
    },
    {
      kind: "choice",
      q: "Tác phẩm nào sau đây đặt nền móng cho sử học Trung Quốc?",
      options: [
        "Sử kí của Tư Mã Thiên",
        "Kinh Thi",
        "Tây du kí của Ngô Thừa Ân",
        "Bản thảo cương mục của Lý Thời Trân",
      ],
      answer: 0,
      explain: "Sử kí của Tư Mã Thiên (thời Hán) là bộ sử lớn, đặt nền móng cho sử học Trung Quốc. Kinh Thi là tập thơ, Tây du kí là tiểu thuyết, Bản thảo cương mục là sách thuốc.",
    },
    {
      kind: "choice",
      q: "Nhà tư tưởng nào sau đây chủ trương trị nước bằng pháp luật nghiêm khắc?",
      options: ["Khổng Tử", "Lão Tử", "Mặc Tử", "Hàn Phi Tử"],
      answer: 3,
      explain: "Hàn Phi Tử là đại diện của Pháp gia, chủ trương dùng pháp luật nghiêm khắc để trị nước. Khổng Tử đề cao đạo đức và lễ nghĩa, Lão Tử chủ trương thuận theo tự nhiên, Mặc Tử kêu gọi mọi người thương yêu nhau.",
    },
    {
      kind: "choice",
      q: "Phát minh nào của người Trung Hoa có tác dụng trực tiếp thúc đẩy ngành hàng hải thế giới phát triển?",
      options: ["Thuốc súng", "La bàn", "Kĩ thuật làm giấy", "Kĩ thuật in"],
      answer: 1,
      explain: "La bàn giúp xác định phương hướng khi đi biển xa bờ, nên thúc đẩy hàng hải. Thuốc súng tác động đến quân sự, giấy và kĩ thuật in tác động đến việc phổ biến tri thức.",
    },
    {
      kind: "tf",
      q: "Đọc đoạn tư liệu sau: “Trước khi có giấy, người Trung Hoa viết trên thẻ tre hoặc trên lụa. Thẻ tre thì nặng và cồng kềnh, lụa thì đắt. Đến thời Đông Hán, Thái Luân cải tiến cách làm giấy từ vỏ cây, giẻ rách và lưới cũ, nhờ đó giấy trở nên rẻ và được dùng rộng rãi. Mấy thế kỉ sau, kĩ thuật in bằng bản khắc gỗ ra đời, rồi đến lối in bằng chữ rời. Sách không còn phải chép tay từng bản. Nghề làm giấy và nghề in sau đó được truyền dần sang phía tây, qua người Ả Rập rồi đến châu Âu.” (Tư liệu do StudyBuddy biên soạn)",
      statements: [
        {
          text: "Theo tư liệu, trước khi có giấy, người Trung Hoa viết trên thẻ tre hoặc lụa.",
          answer: true,
          explain: "Câu đầu của tư liệu nêu rõ điều này.",
        },
        {
          text: "Theo tư liệu, Thái Luân là người phát minh ra kĩ thuật in bằng chữ rời.",
          answer: false,
          explain: "Tư liệu cho biết Thái Luân cải tiến cách làm giấy vào thời Đông Hán. Kĩ thuật in ra đời mấy thế kỉ sau đó.",
        },
        {
          text: "Giấy và kĩ thuật in nằm trong bốn phát minh kĩ thuật lớn của Trung Hoa, cùng với thuốc súng và la bàn.",
          answer: true,
          explain: "Bốn phát minh lớn gồm kĩ thuật làm giấy, kĩ thuật in, thuốc súng và la bàn.",
        },
        {
          text: "Tư liệu cho thấy giấy và kĩ thuật in chỉ có tác dụng trong phạm vi Trung Quốc.",
          answer: false,
          explain: "Tư liệu nêu hai nghề này được truyền sang phía tây, qua người Ả Rập rồi đến châu Âu. Chúng giúp sách vở, tri thức được phổ biến rộng trên thế giới.",
        },
      ],
    },
  ],
};

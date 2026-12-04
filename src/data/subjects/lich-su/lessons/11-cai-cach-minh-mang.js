// Lịch sử 11: Cuộc cải cách của Minh Mạng (nửa đầu thế kỉ XIX).
// Trọng tâm: cải cách hành chính ở trung ương và địa phương, kết quả và ý nghĩa.
// Cải cách thời Hồ nằm ở 11-cai-cach-ho-quy-ly, thời Lê Thánh Tông ở 11-cai-cach-le-thanh-tong.
export default {
  title: "Cuộc cải cách của Minh Mạng (nửa đầu thế kỉ XIX)",
  goals: [
    "Trình bày được bối cảnh dẫn đến cuộc cải cách của Minh Mạng.",
    "Nêu được nội dung cải cách ở trung ương (Nội các, Đô sát viện, Cơ mật viện) và ở địa phương (bỏ Bắc Thành, Gia Định Thành, chia tỉnh).",
    "Đánh giá được kết quả, ý nghĩa của cuộc cải cách và nêu được di sản còn lại đến ngày nay.",
  ],
  blocks: [
    { type: "heading", text: "Vì sao Minh Mạng cải cách?" },
    {
      type: "text",
      text: "Năm 1802, triều Nguyễn được thành lập. Lần đầu tiên một triều đại quản lí lãnh thổ thống nhất, trải dài từ Bắc vào Nam. Lãnh thổ rộng nhưng cách quản lí thời vua Gia Long lại chưa thống nhất.",
    },
    {
      type: "list",
      items: [
        "Triều đình chỉ trực tiếp quản lí miền Trung. Miền Bắc giao cho Bắc Thành, miền Nam giao cho Gia Định Thành.",
        "Đứng đầu Bắc Thành và Gia Định Thành là Tổng trấn. Tổng trấn được quyết định nhiều việc lớn trong vùng, nên quyền lực của vua bị hạn chế và có nguy cơ địa phương lấn át trung ương.",
        "Mỗi vùng quản lí một kiểu, bộ máy thiếu thống nhất và kém hiệu quả.",
      ],
    },
    {
      type: "text",
      text: "Năm 1820, vua Minh Mạng lên ngôi (ở ngôi đến năm 1841). Ông tiến hành cải cách hành chính với hai mục tiêu: thống nhất cách quản lí trong cả nước và tập trung quyền lực vào tay vua.",
    },
    { type: "heading", text: "Cải cách ở trung ương" },
    {
      type: "text",
      text: "Sáu bộ (Lại, Hộ, Lễ, Binh, Hình, Công) vẫn là cơ quan thực thi chính và được quy định nhiệm vụ rõ hơn. Bên cạnh đó, Minh Mạng lập thêm ba cơ quan mới giúp vua nắm chắc mọi việc.",
    },
    {
      type: "table",
      table: {
        head: ["Cơ quan", "Năm lập", "Nhiệm vụ"],
        rows: [
          ["Nội các", "1829", "Giúp vua về giấy tờ: tiếp nhận, soạn thảo và lưu giữ văn bản. Lập trên cơ sở Văn thư phòng."],
          ["Đô sát viện", "1832", "Giám sát quan lại các cấp, can gián nhà vua."],
          ["Cơ mật viện", "1834", "Tham mưu cho vua về những việc hệ trọng của đất nước, nhất là quân sự."],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Các cơ quan giám sát, kiểm tra lẫn nhau, không cơ quan nào được nắm quá nhiều quyền.",
        "Mở rộng chế độ hồi tỵ: quan lại không được làm quan ở quê mình; người thân thích không được làm việc cùng một nơi. Mục đích là ngăn quan lại kết bè phái và bao che cho nhau.",
        "Năm 1838, Minh Mạng đổi quốc hiệu từ Việt Nam thành Đại Nam.",
      ],
    },
    { type: "heading", text: "Cải cách ở địa phương" },
    {
      type: "key",
      title: "Mốc 1831 - 1832",
      text: "Minh Mạng bãi bỏ Bắc Thành và Gia Định Thành, bỏ chức Tổng trấn. Cả nước được chia thành 30 tỉnh và 1 phủ Thừa Thiên (nơi có kinh đô Huế). Các tỉnh trực thuộc thẳng triều đình.",
    },
    {
      type: "table",
      table: {
        head: ["Nội dung", "Trước cải cách", "Sau cải cách"],
        rows: [
          ["Cấp trên cùng", "Bắc Thành, Gia Định Thành và vùng triều đình trực tiếp quản lí", "30 tỉnh và phủ Thừa Thiên"],
          ["Người đứng đầu", "Tổng trấn (ở Bắc Thành, Gia Định Thành)", "Tổng đốc, Tuần phủ"],
          ["Quan hệ với triều đình", "Tổng trấn thay mặt vua quyết định nhiều việc", "Tỉnh chịu sự điều hành trực tiếp của vua và triều đình"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Tổng đốc đứng đầu một tỉnh lớn và kiêm quản thêm tỉnh bên cạnh; Tuần phủ đứng đầu một tỉnh. Giúp việc có Bố chánh (thuế khoá, hộ khẩu), Án sát (xét xử, trật tự) và Lãnh binh (quân sự).",
        "Dưới tỉnh là phủ, huyện (miền núi là châu), tổng và xã.",
        "Ở vùng dân tộc thiểu số, triều đình bãi bỏ quyền cai trị cha truyền con nối của các tù trưởng địa phương và cử quan lại của triều đình đến cai trị (gọi là lưu quan).",
      ],
    },
    {
      type: "text",
      text: "So với thời Lê Thánh Tông, đơn vị hành chính cao nhất ở địa phương đổi từ đạo thừa tuyên sang tỉnh. Điểm giống nhau là cùng chia nhỏ quyền lực ở địa phương và đặt địa phương dưới sự kiểm soát trực tiếp của triều đình.",
    },
    { type: "heading", text: "Kết quả và ý nghĩa" },
    {
      type: "list",
      items: [
        "Lần đầu tiên cả nước có một hệ thống đơn vị hành chính thống nhất từ Bắc vào Nam.",
        "Bộ máy nhà nước chặt chẽ, phân công rõ ràng hơn. Quyền lực tập trung vào tay vua, chế độ quân chủ tập quyền được củng cố ở mức cao.",
        "Tình trạng phân quyền, nguy cơ cát cứ ở địa phương bị xoá bỏ; triều đình quản lí được toàn bộ lãnh thổ.",
        "Để lại di sản lâu dài: cách chia đất nước thành các tỉnh là nền tảng của hệ thống đơn vị hành chính ở Việt Nam ngày nay. Nhiều kinh nghiệm như giám sát quan lại, chế độ hồi tỵ vẫn có giá trị tham khảo cho cải cách hành chính hiện nay.",
      ],
    },
    {
      type: "key",
      title: "Ý nghĩa cần nhớ",
      text: "Cải cách của Minh Mạng chủ yếu là cải cách hành chính. Thành quả lớn nhất là thống nhất đất nước về mặt hành chính và xây dựng được bộ máy tập quyền chặt chẽ, với đơn vị tỉnh còn tồn tại đến ngày nay.",
    },
    {
      type: "example",
      q: "Vì sao trong những năm 1831 - 1832, vua Minh Mạng quyết định bãi bỏ Bắc Thành và Gia Định Thành? A. Vì hai vùng này quá nghèo, không nộp đủ thuế. B. Vì muốn chuyển kinh đô từ Huế ra Hà Nội. C. Vì muốn xoá tình trạng phân quyền, thống nhất quản lí và tập trung quyền lực vào triều đình. D. Vì muốn trao quyền tự trị rộng hơn cho các địa phương.",
      steps: [
        "Câu hỏi về nguyên nhân, nên cần nhớ lại bối cảnh trước cải cách.",
        "Thời Gia Long, Tổng trấn Bắc Thành và Gia Định Thành có quyền rất lớn, triều đình chỉ trực tiếp quản lí miền Trung. Quyền lực của vua vì thế bị hạn chế.",
        "Loại A và B vì không đúng sự thật: lí do không phải là thuế và kinh đô vẫn ở Huế. Loại D vì trái với mục tiêu tập quyền của Minh Mạng.",
        "Chọn C: bỏ hai thành và chia tỉnh giúp triều đình trực tiếp điều hành mọi địa phương.",
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ nhanh",
      text: "Minh Mạng (ở ngôi 1820 - 1841) cải cách hành chính để thống nhất quản lí và tập trung quyền lực. Trung ương: lập Nội các (1829), Đô sát viện (1832), Cơ mật viện (1834). Địa phương: năm 1831 - 1832 bỏ Bắc Thành, Gia Định Thành, chia cả nước thành 30 tỉnh và phủ Thừa Thiên, đứng đầu tỉnh là Tổng đốc, Tuần phủ. Năm 1838 đổi quốc hiệu thành Đại Nam. Đơn vị tỉnh là di sản còn đến ngày nay.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Sau cuộc cải cách của Minh Mạng (1831 - 1832), cả nước được chia thành",
      options: [
        "13 đạo thừa tuyên",
        "Bắc Thành, Gia Định Thành và các trấn",
        "5 đạo và phủ Trung Đô",
        "30 tỉnh và phủ Thừa Thiên",
      ],
      answer: 3,
      explain: "Minh Mạng bỏ Bắc Thành, Gia Định Thành và chia cả nước thành 30 tỉnh và phủ Thừa Thiên. 13 đạo thừa tuyên là cách chia thời Lê Thánh Tông; Bắc Thành, Gia Định Thành là cách tổ chức thời Gia Long.",
    },
    {
      kind: "choice",
      q: "Cơ quan nào được Minh Mạng lập năm 1832 để giám sát quan lại các cấp?",
      options: ["Nội các", "Đô sát viện", "Cơ mật viện", "Văn thư phòng"],
      answer: 1,
      explain: "Đô sát viện (1832) lo việc giám sát quan lại. Nội các (1829) lo giấy tờ, văn bản; Cơ mật viện (1834) tham mưu việc hệ trọng. Văn thư phòng là cơ quan có trước, được đổi thành Nội các.",
    },
    {
      kind: "choice",
      q: "Chế độ hồi tỵ được mở rộng dưới thời Minh Mạng nhằm mục đích chủ yếu nào?",
      options: [
        "Khuyến khích quan lại về làm việc tại quê nhà",
        "Tăng thêm số lượng quan lại ở các tỉnh",
        "Ngăn quan lại dựa vào quan hệ họ hàng, quê quán để kết bè phái, bao che cho nhau",
        "Cho phép con cháu quan lại được nối chức của cha ông",
      ],
      answer: 2,
      explain: "Hồi tỵ quy định quan lại không làm quan ở quê mình và người thân thích không làm cùng một nơi, để tránh kết bè phái, thiên vị. Các phương án còn lại trái với nội dung của chế độ này.",
    },
    {
      kind: "choice",
      q: "Di sản nào của cuộc cải cách Minh Mạng còn được kế thừa trong hệ thống hành chính Việt Nam ngày nay?",
      options: [
        "Đơn vị hành chính cấp tỉnh",
        "Chức Tổng trấn đứng đầu mỗi vùng",
        "Đơn vị đạo thừa tuyên",
        "Quốc hiệu Đại Nam",
      ],
      answer: 0,
      explain: "Việc chia cả nước thành các tỉnh là nền tảng của hệ thống đơn vị hành chính hiện nay. Chức Tổng trấn đã bị chính Minh Mạng bãi bỏ, đạo thừa tuyên là đơn vị thời Lê sơ, còn quốc hiệu Đại Nam nay không còn dùng.",
    },
    {
      kind: "tf",
      q: "Đọc đoạn tư liệu sau: “Dưới thời Gia Long, triều đình Huế chỉ trực tiếp cai quản miền Trung. Miền Bắc thuộc Bắc Thành, miền Nam thuộc Gia Định Thành; đứng đầu mỗi thành là một Tổng trấn có quyền quyết định nhiều việc quan trọng trong vùng. Trong hai năm 1831 và 1832, vua Minh Mạng lần lượt bãi bỏ hai thành, chia cả nước thành 30 tỉnh và phủ Thừa Thiên. Đứng đầu tỉnh là Tổng đốc hoặc Tuần phủ do vua bổ nhiệm và chịu trách nhiệm trước triều đình. Từ đó, mệnh lệnh của nhà vua được chuyển thẳng tới các tỉnh mà không phải qua một cấp trung gian nào.” (Tư liệu do StudyBuddy biên soạn)",
      statements: [
        {
          text: "Dưới thời Gia Long, đứng đầu Bắc Thành và Gia Định Thành là Tổng trấn.",
          answer: true,
          explain: "Tư liệu nêu rõ: đứng đầu mỗi thành là một Tổng trấn có quyền quyết định nhiều việc quan trọng.",
        },
        {
          text: "Sau cải cách, Tổng đốc và Tuần phủ do Tổng trấn lựa chọn và bổ nhiệm.",
          answer: false,
          explain: "Chức Tổng trấn bị bãi bỏ cùng với hai thành. Tổng đốc, Tuần phủ do vua bổ nhiệm và chịu trách nhiệm trước triều đình.",
        },
        {
          text: "Việc bãi bỏ Bắc Thành và Gia Định Thành làm tăng quyền lực của nhà vua đối với các địa phương.",
          answer: true,
          explain: "Cấp trung gian có quyền lớn bị xoá bỏ, các tỉnh trực thuộc thẳng triều đình, nên vua nắm địa phương chặt hơn.",
        },
        {
          text: "Cuộc cải cách cho thấy Minh Mạng tiếp tục xu hướng tập trung quyền lực vào trung ương mà Lê Thánh Tông đã thực hiện ở thế kỉ XV.",
          answer: true,
          explain: "Lê Thánh Tông chia nhỏ các đạo và đặt ba ty để triều đình kiểm soát địa phương. Minh Mạng bỏ cấp thành, chia tỉnh trực thuộc triều đình. Cả hai đều nhằm tập trung quyền lực vào vua.",
        },
      ],
    },
  ],
};

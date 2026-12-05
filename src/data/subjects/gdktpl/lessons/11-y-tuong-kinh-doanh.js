// GDKTPL 11, Ý tưởng, cơ hội kinh doanh và các năng lực cần thiết của người kinh doanh.
const r = String.raw;

export default {
  title: "Ý tưởng, cơ hội kinh doanh và các năng lực cần thiết của người kinh doanh",
  goals: [
    r`Nêu được khái niệm ý tưởng kinh doanh, cơ hội kinh doanh và các nguồn tạo ý tưởng (nội lực, ngoại lực).`,
    r`Kể được các năng lực cần thiết của người kinh doanh và nhận ra từng năng lực trong tình huống.`,
    r`Đánh giá được một ý tưởng, một cơ hội kinh doanh đơn giản ở địa phương.`,
  ],
  blocks: [
    { type: "heading", text: "Ý tưởng kinh doanh" },
    {
      type: "key",
      title: "Ý tưởng kinh doanh",
      text: r`Ý tưởng kinh doanh là những suy nghĩ, ý tưởng sáng tạo, có tính khả thi và có thể đem lại lợi nhuận khi đưa vào kinh doanh.`,
    },
    {
      type: "list",
      items: [
        r`Mới mẻ, độc đáo: khác với cái đã có, hoặc làm cái cũ theo cách tốt hơn.`,
        r`Có lợi thế cạnh tranh: có điểm mạnh mà đối thủ khó bắt chước.`,
        r`Khả thi: làm được với vốn, nhân lực, công nghệ mình có hoặc huy động được.`,
        r`Đem lại lợi nhuận: khách hàng sẵn sàng trả tiền, thu đủ bù chi và còn lãi.`,
      ],
    },
    { type: "heading", text: "Ý tưởng đến từ đâu?" },
    {
      type: "table",
      table: {
        head: ["Nguồn", "Gồm những gì", "Ví dụ"],
        rows: [
          [r`Nội lực (từ bên trong bản thân)`, r`Đam mê, hiểu biết, kiến thức chuyên môn, kĩ năng; khả năng huy động vốn, nhân lực`, r`Mê vẽ và vẽ đẹp, mở dịch vụ vẽ tranh tường`],
          [r`Ngoại lực (từ bên ngoài)`, r`Nhu cầu của thị trường; chính sách của Nhà nước; sự khan hiếm, thiếu hụt hàng hoá, dịch vụ; sự chuyển giao công nghệ, học hỏi từ mô hình khác`, r`Khu dân cư mới chưa có tiệm giặt là, mở tiệm giặt là`],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo phân biệt nội lực và ngoại lực",
      text: r`Hỏi "điều này nằm trong con người, trong nguồn lực của chính mình?" là nội lực. Hỏi "điều này đến từ thị trường, xã hội, Nhà nước?" là ngoại lực.`,
    },
    {
      type: "text",
      text: r`Để tạo ý tưởng, người kinh doanh nên tận dụng lợi thế của bản thân, phân tích môi trường bên ngoài (khách hàng cần gì, đối thủ làm gì, chính sách có gì thuận lợi), rồi chọn ý tưởng vừa hợp với mình vừa hợp với thị trường.`,
    },
    { type: "heading", text: "Cơ hội kinh doanh" },
    {
      type: "key",
      title: "Cơ hội kinh doanh",
      text: r`Cơ hội kinh doanh là những điều kiện, hoàn cảnh thuận lợi để người kinh doanh thực hiện được mục tiêu kinh doanh của mình.`,
    },
    {
      type: "text",
      text: r`Một cơ hội tốt thường hấp dẫn (có nhiều khách, có lãi), ổn định và lâu bền (không chỉ có trong vài ngày), đến đúng thời điểm và phù hợp với năng lực, nguồn lực của người kinh doanh. Có ý tưởng mà không có cơ hội thì khó thành công; có cơ hội mà không kịp nắm bắt thì cơ hội sẽ qua đi.`,
    },
    { type: "heading", text: "Các năng lực cần thiết của người kinh doanh" },
    {
      type: "table",
      table: {
        head: ["Năng lực", "Biểu hiện"],
        rows: [
          [r`Thực hiện trách nhiệm xã hội`, r`Tuân thủ pháp luật, bảo vệ môi trường, quan tâm đến người lao động, khách hàng, cộng đồng`],
          [r`Định hướng chiến lược`, r`Xác định mục tiêu lâu dài, đề ra kế hoạch và con đường để đạt mục tiêu`],
          [r`Nắm bắt cơ hội`, r`Nhạy bén, phát hiện nhu cầu mới, ra quyết định kịp thời trước người khác`],
          [r`Lãnh đạo (tổ chức, lãnh đạo)`, r`Phân công, điều hành, truyền cảm hứng, giải quyết vấn đề trong tập thể`],
          [r`Thiết lập quan hệ`, r`Xây dựng, giữ mối quan hệ tốt với khách hàng, đối tác, nhà cung cấp, cơ quan quản lí`],
          [r`Học tập`, r`Không ngừng học hỏi kiến thức, kinh nghiệm mới, học từ thất bại`],
          [r`Phân tích và sáng tạo`, r`Phân tích thông tin, thị trường; tìm ra cách làm mới, sản phẩm mới`],
          [r`Kĩ năng chuyên môn`, r`Hiểu biết sâu, thành thạo nghề mình kinh doanh`],
        ],
      },
    },
    {
      type: "example",
      q: r`Chị V biết làm bánh từ nhỏ và rất mê làm bánh. Chị nhận thấy ở phường nơi chị sống, nhiều người ăn kiêng, người bệnh tiểu đường muốn mua bánh ít đường nhưng không có tiệm nào bán. Tỉnh lại đang có chương trình cho thanh niên vay vốn ưu đãi để khởi nghiệp. Chị V nên làm gì và ý tưởng của chị dựa trên những nguồn nào?`,
      steps: [
        r`Nội lực của chị V: đam mê làm bánh, kĩ năng làm bánh có sẵn.`,
        r`Ngoại lực: nhu cầu bánh ít đường chưa được đáp ứng ở phường; chính sách cho thanh niên vay vốn ưu đãi.`,
        r`Nhu cầu chưa được đáp ứng cộng với chính sách hỗ trợ tạo nên điều kiện thuận lợi: đó là cơ hội kinh doanh, và nó phù hợp với năng lực của chị V.`,
        r`Kết luận: chị V nên nhanh chóng nắm bắt cơ hội, mở tiệm bánh ít đường, dựa trên cả nội lực và ngoại lực; trước khi mở cần tìm hiểu kĩ khách hàng và lập kế hoạch vốn.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Chính sách hỗ trợ của Nhà nước, nhu cầu thị trường là ngoại lực, không phải nội lực.`,
        r`Ý tưởng hay nhưng không khả thi (không đủ vốn, không làm được) thì chưa phải ý tưởng kinh doanh tốt.`,
        r`"Định hướng chiến lược" nói về mục tiêu dài hạn; "nắm bắt cơ hội" nói về việc nhanh nhạy trước thời cơ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nguồn ý tưởng kinh doanh nào sau đây đến từ nội lực của người kinh doanh?`,
      options: [
        r`Chính sách ưu đãi của Nhà nước cho doanh nghiệp mới thành lập.`,
        r`Nhu cầu ngày càng tăng của thị trường về thực phẩm sạch.`,
        r`Đam mê và hiểu biết chuyên môn của chính người kinh doanh.`,
        r`Sự thiếu hụt một loại hàng hoá trên thị trường.`,
      ],
      answer: 2,
      explain: r`Nội lực là những gì nằm trong bản thân người kinh doanh: đam mê, hiểu biết, kĩ năng, khả năng huy động nguồn lực. Chính sách của Nhà nước, nhu cầu thị trường, sự thiếu hụt hàng hoá đều đến từ bên ngoài, là ngoại lực.`,
    },
    {
      kind: "choice",
      q: r`Ngay khi mở công ty du lịch nhỏ, anh K đã xác định mục tiêu trong 10 năm trở thành công ty du lịch sinh thái hàng đầu của tỉnh. Anh chia mục tiêu đó thành các chặng 3 năm, mỗi chặng có kế hoạch cụ thể về sản phẩm, nhân lực và thị trường. Anh K thể hiện rõ năng lực nào của người kinh doanh?`,
      options: [
        r`Năng lực định hướng chiến lược.`,
        r`Năng lực thiết lập quan hệ.`,
        r`Năng lực thực hiện trách nhiệm xã hội.`,
        r`Kĩ năng chuyên môn.`,
      ],
      answer: 0,
      steps: [
        r`Anh K đặt mục tiêu dài hạn (10 năm) cho công ty.`,
        r`Anh chia mục tiêu thành từng chặng và lập kế hoạch cụ thể để đạt được.`,
        r`Xác định mục tiêu lâu dài và con đường để đạt mục tiêu là biểu hiện của năng lực định hướng chiến lược.`,
        r`Đáp án: năng lực định hướng chiến lược.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chị M biết tin một khu công nghiệp lớn sắp đi vào hoạt động gần nhà, sẽ có hàng nghìn công nhân nhưng xung quanh chưa có quán ăn nào. Chị lập tức thuê mặt bằng, mở bếp ăn công nghiệp và kí hợp đồng nấu suất ăn cho hai nhà máy trước khi khu công nghiệp khai trương. Việc làm của chị M thể hiện rõ nhất năng lực nào?`,
      options: [
        r`Năng lực học tập.`,
        r`Năng lực thực hiện trách nhiệm xã hội.`,
        r`Năng lực lãnh đạo.`,
        r`Năng lực nắm bắt cơ hội.`,
      ],
      answer: 3,
      steps: [
        r`Hoàn cảnh: sắp có hàng nghìn công nhân cần chỗ ăn, chưa ai đáp ứng. Đó là một cơ hội kinh doanh.`,
        r`Chị M nhanh chóng phát hiện cơ hội và hành động trước khi người khác kịp làm.`,
        r`Nhạy bén, ra quyết định kịp thời trước thời cơ là năng lực nắm bắt cơ hội.`,
        r`Đáp án: năng lực nắm bắt cơ hội.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Bạn P, 22 tuổi, mê làm gốm từ nhỏ và đã theo học nghề với nghệ nhân trong làng gốm truyền thống ở quê. Thấy khách du lịch đến làng ngày càng đông và muốn tự tay làm gốm, P mở lớp trải nghiệm làm gốm và cửa hàng bán gốm trên mạng. P tham gia hội chợ, chủ động kết nối với các công ty du lịch và các nghệ nhân trong làng để cùng đón khách. Đoàn Thanh niên xã giúp P vay vốn từ chương trình hỗ trợ thanh niên khởi nghiệp.`,
      statements: [
        {
          text: r`Niềm đam mê và tay nghề làm gốm của P là nguồn ý tưởng từ nội lực.`,
          answer: true,
          explain: r`Đam mê và kĩ năng là những gì có trong bản thân P, nên thuộc nội lực.`,
        },
        {
          text: r`Chương trình hỗ trợ thanh niên khởi nghiệp là nguồn ý tưởng từ nội lực của P.`,
          answer: false,
          explain: r`Chương trình hỗ trợ đến từ bên ngoài (chính sách, tổ chức xã hội), nên là ngoại lực, không phải nội lực.`,
        },
        {
          text: r`Việc P chủ động kết nối với công ty du lịch và các nghệ nhân thể hiện năng lực thiết lập quan hệ.`,
          answer: true,
          explain: r`Xây dựng mối quan hệ với đối tác (công ty du lịch, nghệ nhân) để cùng kinh doanh là biểu hiện của năng lực thiết lập quan hệ.`,
        },
        {
          text: r`Lượng khách du lịch muốn trải nghiệm làm gốm tăng lên không phải là cơ hội kinh doanh.`,
          answer: false,
          steps: [
            r`Cơ hội kinh doanh là điều kiện, hoàn cảnh thuận lợi để thực hiện mục tiêu kinh doanh.`,
            r`Khách đến đông và có nhu cầu trải nghiệm làm gốm là hoàn cảnh thuận lợi, lại phù hợp với tay nghề của P.`,
            r`Vậy đó chính là cơ hội kinh doanh. Nhận định sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Những điều kiện, hoàn cảnh thuận lợi để người kinh doanh thực hiện được mục tiêu kinh doanh được gọi là`,
      options: [r`ý tưởng kinh doanh.`, r`cơ hội kinh doanh.`, r`kế hoạch kinh doanh.`, r`năng lực kinh doanh.`],
      answer: 1,
      explain: r`Đây là khái niệm cơ hội kinh doanh. Ý tưởng kinh doanh là suy nghĩ sáng tạo, khả thi, đem lại lợi nhuận; năng lực là khả năng của người kinh doanh; kế hoạch là bản dự kiến các bước thực hiện.`,
    },
  ],
};

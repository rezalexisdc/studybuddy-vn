// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 9: Công nghệ sinh học trong phòng, trị bệnh thuỷ sản.
const r = String.raw;

export default {
  title: "Công nghệ sinh học trong phòng, trị bệnh thuỷ sản",
  goals: [
    r`Nêu được cách công nghệ sinh học giúp phát hiện sớm bệnh thuỷ sản: KIT chẩn đoán nhanh và kĩ thuật PCR.`,
    r`Trình bày được vai trò của vaccine, chế phẩm vi sinh và thảo dược trong phòng, trị bệnh.`,
    r`Giải thích được vì sao các giải pháp này giúp giảm dùng kháng sinh.`,
  ],
  blocks: [
    { type: "heading", text: "Hai việc công nghệ sinh học làm được" },
    {
      type: "text",
      text: r`Thứ nhất là phát hiện bệnh sớm và chính xác, ngay cả khi cá, tôm chưa có biểu hiện gì. Thứ hai là phòng và trị bệnh mà ít phải dùng kháng sinh, hoá chất. Cả hai đều hướng tới sản phẩm an toàn và nghề nuôi bền vững.`,
    },
    { type: "heading", text: "Phát hiện sớm mầm bệnh" },
    {
      type: "list",
      items: [
        r`KIT chẩn đoán nhanh: bộ dụng cụ thử gọn nhẹ, thường là que thử. Nó dựa trên phản ứng đặc hiệu giữa kháng nguyên của mầm bệnh và kháng thể gắn sẵn trên que. Người nuôi nghiền mẫu, nhỏ lên que và đọc vạch màu sau ít phút, ngay tại ao.`,
        r`Kĩ thuật PCR: nhân một đoạn vật chất di truyền đặc trưng của mầm bệnh lên rất nhiều lần để phát hiện nó. PCR rất nhạy: tìm ra mầm bệnh khi lượng còn rất ít, lúc vật nuôi chưa có dấu hiệu bệnh. PCR cần máy móc và người có chuyên môn nên làm ở phòng xét nghiệm.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "KIT chẩn đoán nhanh", "PCR"],
        rows: [
          ["Phát hiện dựa trên", "Kháng nguyên – kháng thể", "Vật chất di truyền của mầm bệnh"],
          ["Nơi làm", "Ngay tại ao, trại", "Phòng xét nghiệm"],
          ["Thời gian", "Ít phút", "Lâu hơn, thường vài giờ"],
          ["Độ nhạy", "Thấp hơn PCR", "Rất cao, phát hiện rất sớm"],
        ],
      },
    },
    {
      type: "key",
      title: "PCR dùng nhiều nhất ở đâu?",
      text: r`Xét nghiệm con giống trước khi thả (ví dụ tôm giống với virus đốm trắng), sàng lọc cá, tôm bố mẹ, và theo dõi ao nuôi định kì. Phát hiện mầm bệnh sớm thì kịp loại bỏ lô giống nhiễm hoặc xử lí trước khi dịch bùng phát.`,
    },
    { type: "heading", text: "Vaccine" },
    {
      type: "text",
      text: r`Vaccine là chế phẩm chứa mầm bệnh đã bị làm chết, làm yếu, hoặc chỉ chứa một phần của mầm bệnh. Đưa vào cơ thể cá, nó không gây bệnh mà kích thích cá tạo miễn dịch đặc hiệu: khi gặp đúng mầm bệnh đó, cá chống lại được. Công nghệ sinh học tạo ra các loại vaccine mới an toàn hơn như vaccine tái tổ hợp, vaccine DNA. Có ba cách dùng: tiêm (bảo hộ tốt nhất nhưng tốn công), ngâm (hợp với cá giống nhỏ), trộn vào thức ăn. Vaccine dùng để phòng, không chữa được cá đã mắc bệnh, và hiện chủ yếu dùng cho cá.`,
    },
    { type: "heading", text: "Chế phẩm vi sinh, thảo dược và chất kích thích miễn dịch" },
    {
      type: "list",
      items: [
        r`Chế phẩm vi sinh (probiotics): vi sinh vật có lợi được trộn vào thức ăn hoặc đưa xuống ao. Chúng lấn át vi khuẩn gây bệnh, hỗ trợ tiêu hoá, phân huỷ chất thải hữu cơ làm sạch nước.`,
        r`Thảo dược: các hoạt chất chiết từ cây như tỏi, diệp hạ châu, lá ổi có tính kháng khuẩn và tăng sức đề kháng. Ưu điểm là ít gây tồn dư trong sản phẩm, ít gây kháng thuốc.`,
        r`Chất kích thích miễn dịch: ví dụ beta-glucan lấy từ thành tế bào nấm men, giúp tăng sức đề kháng không đặc hiệu. Nhóm này quan trọng với tôm.`,
      ],
    },
    {
      type: "key",
      title: "Vì sao phải giảm dùng kháng sinh?",
      text: r`Lạm dụng kháng sinh tạo ra vi khuẩn kháng thuốc, để lại tồn dư trong thịt cá, tôm (hại người ăn, sản phẩm bị trả về khi xuất khẩu) và làm hại vi sinh vật có lợi trong ao. Vaccine, chế phẩm vi sinh và thảo dược là các giải pháp thay thế.`,
    },
    {
      type: "example",
      q: r`Một trại nuôi tôm chuẩn bị nhập một lô tôm giống. Tôm trông khoẻ, bơi nhanh, không có dấu hiệu lạ. Chủ trại có cần xét nghiệm không, và nên chọn KIT nhanh hay PCR?`,
      steps: [
        r`Tôm có thể mang virus đốm trắng mà chưa biểu hiện bệnh. Nhìn bằng mắt không biết được.`,
        r`Nếu thả lô giống nhiễm virus, bệnh có thể bùng phát sau đó và không có thuốc trị. Vì vậy cần xét nghiệm trước khi thả.`,
        r`Lúc này lượng virus trong tôm (nếu có) còn ít, nên cần phương pháp có độ nhạy cao: PCR.`,
        r`KIT nhanh tiện để kiểm tra tại ao khi tôm đã có dấu hiệu nghi ngờ, nhưng độ nhạy thấp hơn nên có thể bỏ sót ở giai đoạn sớm.`,
        r`Kết luận: cần xét nghiệm, và nên gửi mẫu làm PCR. Chỉ thả lô giống có kết quả âm tính.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kĩ thuật PCR phát hiện mầm bệnh dựa trên nguyên tắc nào?`,
      options: [
        r`Quan sát hình dạng mầm bệnh bằng mắt thường ngay trên thân cá, tôm bị bệnh.`,
        r`Nhân lên một đoạn vật chất di truyền đặc trưng của mầm bệnh.`,
        r`Đo nhiệt độ cơ thể của cá, tôm.`,
        r`Nuôi cá, tôm trong nước sạch rồi theo dõi.`,
      ],
      answer: 1,
      explain: r`PCR khuếch đại đoạn vật chất di truyền riêng của mầm bệnh nên phát hiện được cả khi mầm bệnh còn rất ít. Các cách còn lại không phải là PCR.`,
    },
    {
      kind: "choice",
      q: r`Ưu điểm nổi bật của KIT chẩn đoán nhanh so với PCR là`,
      options: [
        r`độ nhạy cao hơn.`,
        r`phát hiện được mọi loại mầm bệnh trong cùng một lần thử.`,
        r`dùng được ngay tại ao, cho kết quả sau ít phút.`,
        r`chữa được bệnh cho cá, tôm.`,
      ],
      answer: 2,
      explain: r`KIT nhanh gọn nhẹ, dễ dùng tại chỗ và nhanh có kết quả. Độ nhạy của nó thấp hơn PCR; mỗi KIT chỉ dùng cho một mầm bệnh; KIT chỉ để chẩn đoán, không chữa bệnh.`,
    },
    {
      kind: "choice",
      q: r`Vaccine giúp cá phòng bệnh bằng cách nào?`,
      options: [
        r`Kích thích cơ thể cá tạo miễn dịch đặc hiệu với mầm bệnh.`,
        r`Diệt trực tiếp mầm bệnh trong nước ao.`,
        r`Cung cấp thêm protein cho cá lớn nhanh.`,
        r`Làm tăng lượng oxygen hoà tan trong nước ao, giúp cá khoẻ hơn.`,
      ],
      answer: 0,
      explain: r`Vaccine chứa mầm bệnh đã chết, đã yếu hoặc một phần của nó, giúp cơ thể cá tạo miễn dịch đặc hiệu. Nó không diệt mầm bệnh trong nước và không phải thức ăn.`,
    },
    {
      kind: "choice",
      q: r`Một hộ nuôi cá muốn giảm dùng kháng sinh nhưng vẫn hạn chế được bệnh do vi khuẩn. Giải pháp nào sau đây KHÔNG phù hợp?`,
      options: [
        r`Tiêm vaccine cho cá giống trước khi thả.`,
        r`Trộn chế phẩm vi sinh vào thức ăn.`,
        r`Bổ sung chế phẩm thảo dược có tính kháng khuẩn.`,
        r`Tăng gấp đôi liều kháng sinh để rút ngắn số ngày dùng thuốc.`,
      ],
      answer: 3,
      explain: r`Tăng liều kháng sinh là dùng sai liều, dễ gây tồn dư và kháng thuốc. Vaccine, chế phẩm vi sinh và thảo dược đều là giải pháp thay thế kháng sinh.`,
    },
    {
      kind: "tf",
      q: r`Một công ti nuôi cá rô phi lồng bè áp dụng các biện pháp sau: tiêm vaccine phòng bệnh do liên cầu khuẩn cho cá giống, trộn chế phẩm vi sinh vào thức ăn, định kì lấy mẫu cá gửi xét nghiệm PCR.`,
      statements: [
        { text: r`Tiêm vaccine cho cá giống là biện pháp phòng bệnh, không phải trị bệnh.`, answer: true, explain: r`Vaccine tạo miễn dịch trước khi cá gặp mầm bệnh; nó không chữa được cá đã bệnh.` },
        { text: r`Cá đã tiêm vaccine phòng liên cầu khuẩn thì cũng được bảo vệ trước mọi bệnh khác.`, answer: false, explain: r`Miễn dịch do vaccine tạo ra là đặc hiệu: chỉ chống đúng mầm bệnh có trong vaccine.` },
        { text: r`Xét nghiệm PCR định kì giúp phát hiện mầm bệnh trước khi cá có dấu hiệu bệnh.`, answer: true, explain: r`PCR rất nhạy nên phát hiện được mầm bệnh ở lượng rất nhỏ, khi cá chưa biểu hiện bệnh.` },
        { text: r`Chế phẩm vi sinh trộn vào thức ăn diệt vi khuẩn gây bệnh theo cùng một cách với kháng sinh nên cũng gây tồn dư trong thịt cá.`, answer: false, explain: r`Chế phẩm vi sinh là vi sinh vật có lợi, lấn át vi khuẩn có hại bằng cạnh tranh, không để lại tồn dư như kháng sinh.` },
      ],
    },
  ],
};

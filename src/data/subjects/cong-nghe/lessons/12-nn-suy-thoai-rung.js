// Công nghệ 12 (Nông nghiệp), chương 1: Nguyên nhân làm suy thoái tài nguyên rừng và cách khắc phục.
const r = String.raw;

export default {
  title: "Nguyên nhân làm suy thoái tài nguyên rừng và cách khắc phục",
  goals: [
    r`Hiểu thế nào là mất rừng và suy thoái rừng.`,
    r`Nêu được các nguyên nhân chính làm rừng suy thoái, phân biệt nguyên nhân do con người và do tự nhiên.`,
    r`Đề xuất được biện pháp khắc phục phù hợp với từng nguyên nhân.`,
  ],
  blocks: [
    { type: "heading", text: "Mất rừng và suy thoái rừng" },
    {
      type: "text",
      text: r`Mất rừng là khi diện tích rừng biến mất: rừng bị chặt hết, bị cháy hết hoặc bị chuyển sang làm việc khác như trồng cây công nghiệp, làm đường, làm hồ thuỷ điện. Suy thoái rừng là khi rừng vẫn còn nhưng chất lượng giảm: ít cây to, trữ lượng gỗ giảm, nhiều loài cây và loài vật biến mất, rừng giàu thành rừng nghèo.`,
    },
    {
      type: "key",
      title: "Hậu quả khi rừng suy thoái",
      text: r`Đất bị xói mòn, bạc màu; lũ quét và sạt lở nhiều hơn; mùa khô thiếu nước; mất nơi sống của nhiều loài, có loài bị tuyệt chủng; khí hậu khắc nghiệt hơn; người dân sống nhờ rừng mất nguồn thu nhập.`,
    },

    { type: "heading", text: "Nguyên nhân do con người" },
    {
      type: "table",
      table: {
        head: ["Nguyên nhân", "Ví dụ"],
        rows: [
          ["Chuyển rừng sang mục đích khác", "Phá rừng làm nương rẫy, trồng cây công nghiệp, đào ao nuôi tôm ở rừng ngập mặn, xây thuỷ điện, làm đường, khai khoáng"],
          ["Khai thác quá mức, trái phép", "Chặt gỗ quý, lấy củi, khai thác lâm sản ngoài gỗ nhiều hơn khả năng rừng tự phục hồi"],
          ["Cháy rừng", "Đốt nương, đốt ong, dùng lửa bất cẩn khi vào rừng trong mùa khô"],
          ["Săn bắt động vật hoang dã", "Rừng còn cây nhưng mất các loài vật phát tán hạt, thụ phấn, làm hệ sinh thái nghèo đi"],
          ["Quản lí còn yếu", "Rừng chưa có chủ cụ thể, lực lượng bảo vệ mỏng, xử lí vi phạm chưa nghiêm"],
        ],
      },
    },
    {
      type: "text",
      text: r`Phía sau các việc trên thường là đời sống khó khăn của một số người dân sống gần rừng, tập quán du canh du cư, nhu cầu đất sản xuất và giá cao của gỗ quý, động vật hoang dã trên thị trường.`,
    },

    { type: "heading", text: "Nguyên nhân do tự nhiên" },
    {
      type: "list",
      items: [
        r`Thời tiết cực đoan: hạn hán kéo dài làm cây chết, dễ cháy rừng; bão làm đổ gãy cây.`,
        r`Sâu bệnh hại rừng phát thành dịch, nhất là ở rừng trồng chỉ có một loài cây.`,
        r`Biến đổi khí hậu làm các hiện tượng trên xảy ra thường xuyên và mạnh hơn.`,
      ],
    },
    {
      type: "key",
      title: "Nguyên nhân chính",
      text: r`Rừng suy thoái chủ yếu do con người: chuyển đổi mục đích sử dụng đất rừng, khai thác quá mức và trái phép, gây cháy rừng. Tự nhiên (hạn hán, bão, sâu bệnh) làm tình hình nặng thêm.`,
    },

    { type: "heading", text: "Cách khắc phục" },
    {
      type: "table",
      table: {
        head: ["Nhóm biện pháp", "Việc làm cụ thể"],
        rows: [
          ["Pháp luật, quản lí", "Thực hiện nghiêm Luật Lâm nghiệp; hạn chế chuyển rừng tự nhiên sang mục đích khác; giao rừng cho hộ gia đình, cộng đồng; xử lí nghiêm vi phạm"],
          ["Đời sống người dân", "Hỗ trợ sinh kế cho người dân sống gần rừng (nhận khoán bảo vệ rừng, trồng dược liệu dưới tán, chăn nuôi, du lịch cộng đồng); định canh định cư"],
          ["Phát triển rừng", "Trồng rừng mới, trồng lại sau khai thác, khoanh nuôi tái sinh, làm giàu rừng; trồng nhiều loài thay vì một loài"],
          ["Bảo vệ rừng", "Phòng cháy chữa cháy rừng, phòng trừ sâu bệnh, tuần tra ngăn chặn chặt phá và săn bắt"],
          ["Tuyên truyền, giáo dục", "Giúp mọi người hiểu vai trò của rừng, không mua bán gỗ lậu, động vật hoang dã"],
        ],
      },
    },

    {
      type: "example",
      q: r`Ở xã X, mỗi mùa khô lại có vài vụ cháy rừng do người dân đốt nương làm rẫy để lửa lan vào rừng. Nhiều hộ ở đây nghèo, sống chủ yếu nhờ làm nương. Hãy chỉ ra nguyên nhân và đề xuất cách khắc phục.`,
      steps: [
        r`Nguyên nhân trực tiếp: đốt nương không kiểm soát trong mùa khô, lửa lan vào rừng (nguyên nhân do con người).`,
        r`Nguyên nhân sâu xa: người dân nghèo, sống dựa vào canh tác nương rẫy nên vẫn phải đốt nương.`,
        r`Khắc phục trước mắt: hướng dẫn đốt nương đúng cách (phát đường băng, đốt khi lặng gió, có người canh), làm đường băng cản lửa quanh rừng, tổ chức canh lửa trong mùa khô.`,
        r`Khắc phục lâu dài: hỗ trợ sinh kế khác (nhận khoán bảo vệ rừng, trồng cây ăn quả, chăn nuôi), giúp người dân định canh, giảm dần phụ thuộc vào nương rẫy.`,
        r`Kết luận: phải xử lí cả nguyên nhân trực tiếp (cách dùng lửa) lẫn nguyên nhân sâu xa (đời sống người dân) thì rừng mới được giữ lâu dài.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trường hợp nào sau đây là suy thoái rừng (chứ không phải mất rừng)?`,
      options: [
        r`Một khu rừng bị chặt hết để làm hồ thuỷ điện.`,
        r`Một khu rừng bị cháy trụi hoàn toàn.`,
        r`Một khu rừng vẫn còn cây nhưng gỗ quý và cây to đã bị chặt gần hết.`,
        r`Một khu rừng ngập mặn bị phá để đào ao nuôi tôm.`,
      ],
      answer: 2,
      explain: r`Suy thoái là rừng còn nhưng chất lượng giảm. Ba trường hợp còn lại rừng bị mất hẳn, tức là mất rừng.`,
    },
    {
      kind: "choice",
      q: r`Nguyên nhân nào sau đây do tự nhiên gây ra?`,
      options: [
        r`Sâu róm phát thành dịch, ăn trụi lá một khu rừng thông.`,
        r`Phá rừng để trồng cà phê.`,
        r`Săn bắt chim, thú để bán.`,
        r`Đốt ong lấy mật làm cháy rừng.`,
      ],
      answer: 0,
      explain: r`Dịch sâu hại là nguyên nhân tự nhiên. Phá rừng trồng cà phê, săn bắt và đốt ong đều do con người.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào giải quyết được nguyên nhân sâu xa khiến người dân vào rừng chặt gỗ trái phép để bán?`,
      options: [
        r`Chỉ tăng số người tuần tra rừng.`,
        r`Hỗ trợ người dân có nghề, có thu nhập ổn định từ việc nhận khoán bảo vệ rừng, trồng rừng, chăn nuôi.`,
        r`Cấm người dân vào rừng trong mọi trường hợp.`,
        r`Chặt hết gỗ quý trước để người khác không chặt được.`,
      ],
      answer: 1,
      explain: r`Người dân chặt gỗ trái phép thường vì cần thu nhập. Tuần tra chỉ ngăn được trước mắt. Có sinh kế ổn định, và có lợi từ việc giữ rừng, thì người dân mới tự bảo vệ rừng.`,
    },
    {
      kind: "tf",
      q: r`Trong buổi thảo luận về rừng ở địa phương, các bạn đưa ra những nhận định sau.`,
      statements: [
        {
          text: r`Rừng trồng chỉ một loài cây dễ bị sâu bệnh phá hại trên diện rộng hơn rừng có nhiều loài.`,
          answer: true,
          explain: r`Khi chỉ có một loài, sâu bệnh hại loài đó lây lan rất nhanh. Rừng nhiều loài có các loài không bị hại xen giữa, làm chậm sự lây lan.`,
        },
        {
          text: r`Mất rừng đầu nguồn có thể làm lũ quét, sạt lở ở vùng hạ du xảy ra nhiều hơn.`,
          answer: true,
          explain: r`Rừng giữ nước và giữ đất. Mất rừng thì nước mưa chảy tràn nhanh, cuốn theo đất đá.`,
        },
        {
          text: r`Nguyên nhân chủ yếu làm rừng nước ta suy thoái là do bão.`,
          answer: false,
          explain: r`Bão chỉ là nguyên nhân tự nhiên, làm tình hình nặng thêm. Nguyên nhân chủ yếu là do con người: chuyển đổi mục đích sử dụng, khai thác quá mức, cháy rừng.`,
        },
        {
          text: r`Mua đồ gỗ không rõ nguồn gốc không liên quan gì đến việc phá rừng.`,
          answer: false,
          explain: r`Còn người mua gỗ không rõ nguồn gốc thì còn người khai thác gỗ trái phép để bán. Chọn gỗ hợp pháp là góp phần bảo vệ rừng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Để khắc phục việc lửa từ nương rẫy lan vào rừng trong mùa khô, biện pháp phù hợp nhất là`,
      options: [
        r`trồng thêm rừng ở nơi khác.`,
        r`tăng khai thác gỗ để bán lấy tiền.`,
        r`săn bắt động vật để giảm vật liệu cháy.`,
        r`làm đường băng cản lửa, đốt nương khi lặng gió và có người canh.`,
      ],
      answer: 3,
      explain: r`Biện pháp phải nhắm đúng nguyên nhân: lửa lan từ nương. Đường băng cản lửa và đốt có kiểm soát chặn lửa ngay tại chỗ. Trồng rừng nơi khác không ngăn được cháy ở đây.`,
    },
  ],
};

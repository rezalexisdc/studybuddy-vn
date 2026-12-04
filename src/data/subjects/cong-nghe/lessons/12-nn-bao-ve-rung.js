// Công nghệ 12 (Nông nghiệp), chương 3: Ý nghĩa, nhiệm vụ và biện pháp bảo vệ tài nguyên rừng.
const r = String.raw;

export default {
  title: "Ý nghĩa, nhiệm vụ và biện pháp bảo vệ tài nguyên rừng",
  goals: [
    r`Nêu được ý nghĩa và nhiệm vụ của bảo vệ tài nguyên rừng.`,
    r`Trình bày được các biện pháp bảo vệ rừng, nhất là phòng cháy chữa cháy rừng và phòng trừ sâu bệnh hại rừng.`,
    r`Vận dụng được các biện pháp vào một tình huống cụ thể ở địa phương.`,
  ],
  blocks: [
    { type: "heading", text: "Ý nghĩa của bảo vệ rừng" },
    {
      type: "list",
      items: [
        r`Giữ được diện tích và chất lượng rừng hiện có. Giữ rừng đang có rẻ và nhanh hơn rất nhiều so với trồng lại rừng đã mất.`,
        r`Giữ các vai trò của rừng: điều hoà khí hậu, giữ nước, chống xói mòn, giảm lũ quét, sạt lở, chắn gió cát và sóng.`,
        r`Bảo tồn đa dạng sinh học, các loài động vật, thực vật quý hiếm và nguồn gen.`,
        r`Giữ nguồn lâm sản và sinh kế lâu dài cho người dân, góp phần giữ an ninh quốc phòng ở vùng biên giới.`,
      ],
    },

    { type: "heading", text: "Nhiệm vụ của bảo vệ rừng" },
    {
      type: "list",
      items: [
        r`Bảo vệ toàn bộ diện tích rừng và đất quy hoạch cho lâm nghiệp, không để bị lấn chiếm, chuyển đổi trái phép.`,
        r`Bảo vệ hệ sinh thái rừng, các loài thực vật, động vật rừng, nhất là loài nguy cấp, quý hiếm.`,
        r`Phòng cháy, chữa cháy rừng; phòng trừ sâu bệnh hại rừng.`,
        r`Ngăn chặn chặt phá, khai thác lâm sản, săn bắt, mua bán, vận chuyển lâm sản trái phép.`,
      ],
    },
    {
      type: "key",
      title: "Ai bảo vệ rừng?",
      text: r`Chủ rừng (tổ chức, hộ gia đình, cộng đồng được giao rừng) chịu trách nhiệm trực tiếp. Lực lượng kiểm lâm kiểm tra, xử lí vi phạm. Chính quyền các cấp và mọi người dân đều có trách nhiệm tham gia bảo vệ rừng.`,
    },

    { type: "heading", text: "Biện pháp bảo vệ rừng" },
    {
      type: "table",
      table: {
        head: ["Nhóm biện pháp", "Việc làm"],
        rows: [
          ["Tuyên truyền, giáo dục", "Giúp người dân hiểu vai trò của rừng và quy định của pháp luật; vận động không đốt rừng, không săn bắt, không mua bán gỗ lậu"],
          ["Quản lí, pháp luật", "Giao rừng có chủ cụ thể; tuần tra, kiểm tra; xử lí nghiêm hành vi vi phạm; kiểm soát nguồn gốc lâm sản"],
          ["Kinh tế - xã hội", "Khoán bảo vệ rừng có trả tiền; chi trả dịch vụ môi trường rừng; hỗ trợ sinh kế cho người dân sống gần rừng"],
          ["Kĩ thuật", "Phòng cháy chữa cháy rừng; phòng trừ sâu bệnh hại; trồng rừng nhiều loài; theo dõi rừng bằng ảnh vệ tinh, thiết bị bay không người lái"],
        ],
      },
    },

    { type: "heading", text: "Phòng cháy, chữa cháy rừng" },
    {
      type: "text",
      text: r`Đám cháy chỉ xảy ra khi có đủ ba thứ: vật liệu cháy (cỏ khô, lá khô, cành khô), oxygen trong không khí và nguồn nhiệt (lửa). Bỏ đi một trong ba thứ là đám cháy không xảy ra hoặc tắt.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M160 30 L270 180 L50 180 Z"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="160" y="140" font-weight="bold">CHÁY</text><text x="160" y="205">Vật liệu cháy (cỏ, lá, cành khô)</text><text x="70" y="98">Nguồn nhiệt</text><text x="70" y="114">(lửa)</text><text x="258" y="98">Oxygen</text><text x="258" y="114">(không khí)</text></g></svg>`,
      caption: "Tam giác cháy: thiếu một cạnh thì không cháy. Đường băng cản lửa bỏ đi vật liệu cháy, cấm dùng lửa trong rừng bỏ đi nguồn nhiệt",
    },
    {
      type: "list",
      items: [
        r`Làm đường băng cản lửa: dải đất được phát dọn sạch vật liệu cháy, chia rừng thành từng khu để đám cháy không lan rộng.`,
        r`Phát dọn, thu gom cỏ khô, cành khô dưới tán trước và trong mùa khô.`,
        r`Xây chòi canh lửa, cắm biển cấm lửa; theo dõi bản tin cấp dự báo cháy rừng (cấp càng cao càng dễ cháy) để tăng cường canh gác.`,
        r`Quản lí chặt việc dùng lửa gần rừng: đốt nương, đốt ong, nấu ăn, hút thuốc.`,
        r`Khi có cháy, chữa cháy theo phương châm "bốn tại chỗ": chỉ huy tại chỗ, lực lượng tại chỗ, phương tiện tại chỗ, hậu cần tại chỗ. Phát hiện sớm, dập tắt khi đám cháy còn nhỏ.`,
      ],
    },

    { type: "heading", text: "Phòng trừ sâu bệnh hại rừng" },
    {
      type: "list",
      items: [
        r`Chọn giống khoẻ, chống chịu sâu bệnh; trồng hỗn giao nhiều loài thay cho một loài.`,
        r`Chăm sóc, tỉa cành, tỉa thưa cho rừng thông thoáng; dọn bỏ cây, cành bị bệnh.`,
        r`Điều tra, phát hiện sâu bệnh sớm để xử lí trên diện hẹp.`,
        r`Ưu tiên biện pháp sinh học (bảo vệ chim, côn trùng có ích, dùng chế phẩm vi sinh); chỉ dùng thuốc hoá học khi cần và đúng quy định.`,
      ],
    },

    {
      type: "example",
      q: r`Bản tin dự báo cháy rừng ở huyện Y đang ở cấp rất cao. Thời tiết hanh khô kéo dài, dưới tán một khu rừng thông có lớp lá thông khô dày. Gần đó, người dân sắp đốt nương. Chủ rừng và chính quyền xã nên làm gì?`,
      steps: [
        r`Nhận định: đủ vật liệu cháy (lá thông khô dày), thời tiết khô hanh, có nguồn lửa gần rừng (đốt nương), nên nguy cơ cháy rất cao.`,
        r`Bỏ vật liệu cháy: phát dọn, thu gom lá khô, kiểm tra và làm sạch đường băng cản lửa.`,
        r`Bỏ nguồn lửa: tạm dừng hoặc hướng dẫn đốt nương có kiểm soát, cấm dùng lửa trong rừng, cắm biển cảnh báo.`,
        r`Sẵn sàng chữa cháy: bố trí người canh ở chòi canh, chuẩn bị lực lượng, dụng cụ tại chỗ theo phương châm bốn tại chỗ.`,
        r`Kết luận: giảm vật liệu cháy, kiểm soát nguồn lửa và tổ chức canh lửa, chữa cháy tại chỗ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đường băng cản lửa ngăn đám cháy lan rộng vì`,
      options: [
        r`nó làm tăng lượng oxygen trong rừng.`,
        r`nó bỏ đi vật liệu cháy trên một dải đất, lửa không có gì để cháy tiếp.`,
        r`nó làm nhiệt độ không khí giảm xuống.`,
        r`nó có nước chảy liên tục.`,
      ],
      answer: 1,
      explain: r`Theo tam giác cháy, thiếu vật liệu cháy thì lửa không cháy được. Đường băng là dải đất được dọn sạch cỏ, cây, cành khô nên lửa dừng lại ở đó.`,
    },
    {
      kind: "choice",
      q: r`Phương châm "bốn tại chỗ" trong chữa cháy rừng gồm`,
      options: [
        r`chỉ huy, lực lượng, phương tiện, hậu cần tại chỗ.`,
        r`gỗ, củi, lá, cỏ tại chỗ.`,
        r`trồng, chăm sóc, bảo vệ, khai thác tại chỗ.`,
        r`nước, cát, đất, vôi tại chỗ.`,
      ],
      answer: 0,
      explain: r`Bốn tại chỗ là chỉ huy tại chỗ, lực lượng tại chỗ, phương tiện tại chỗ, hậu cần tại chỗ, để dập lửa ngay khi đám cháy còn nhỏ.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào sau đây là biện pháp kinh tế - xã hội trong bảo vệ rừng?`,
      options: [
        r`Làm đường băng cản lửa.`,
        r`Phun chế phẩm vi sinh trừ sâu róm.`,
        r`Xây chòi canh lửa.`,
        r`Trả tiền cho hộ gia đình nhận khoán bảo vệ rừng.`,
      ],
      answer: 3,
      explain: r`Trả tiền khoán bảo vệ rừng tạo thu nhập cho người dân, gắn quyền lợi của họ với rừng, nên là biện pháp kinh tế - xã hội. Ba biện pháp còn lại là biện pháp kĩ thuật.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh tìm hiểu cách bảo vệ một khu rừng thông trồng thuần loài ở địa phương.`,
      statements: [
        {
          text: r`Thu gom lá thông khô dưới tán trong mùa khô giúp giảm nguy cơ cháy rừng.`,
          answer: true,
          explain: r`Lá thông khô chứa nhựa, rất dễ cháy. Thu gom là bỏ bớt vật liệu cháy.`,
        },
        {
          text: r`Rừng thông trồng thuần loài ít bị sâu bệnh lan rộng hơn rừng hỗn giao.`,
          answer: false,
          explain: r`Ngược lại: rừng thuần loài dễ bị sâu bệnh lan rộng vì toàn là cây chủ của cùng một loài sâu bệnh.`,
        },
        {
          text: r`Bảo vệ chim ăn sâu trong rừng là một biện pháp sinh học phòng trừ sâu hại.`,
          answer: true,
          explain: r`Chim ăn sâu là thiên địch, giúp giữ số lượng sâu hại ở mức thấp mà không cần dùng thuốc hoá học.`,
        },
        {
          text: r`Bảo vệ rừng chỉ là việc của lực lượng kiểm lâm.`,
          answer: false,
          explain: r`Chủ rừng chịu trách nhiệm trực tiếp, chính quyền và mọi người dân đều có trách nhiệm. Kiểm lâm là lực lượng chuyên trách kiểm tra, xử lí vi phạm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao nói giữ rừng đang có quan trọng hơn để rừng mất rồi trồng lại?`,
      options: [
        r`Vì rừng trồng không bao giờ sống được.`,
        r`Vì trồng rừng bị pháp luật cấm.`,
        r`Vì rừng tự nhiên cần rất lâu mới hình thành, rừng trồng lại khó có ngay các chức năng và sự đa dạng như rừng cũ.`,
        r`Vì rừng đang có không cần chăm sóc gì.`,
      ],
      answer: 2,
      explain: r`Rừng tự nhiên cần hàng chục, hàng trăm năm để hình thành với nhiều tầng cây và nhiều loài. Trồng lại tốn kém, mất nhiều năm và khó khôi phục đủ sự đa dạng ban đầu.`,
    },
  ],
};

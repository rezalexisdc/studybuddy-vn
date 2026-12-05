// Công nghệ 11 (Nông nghiệp), chương 5: Bảo quản và chế biến sản phẩm chăn nuôi.
const r = String.raw;

export default {
  title: "Bảo quản và chế biến sản phẩm chăn nuôi",
  goals: [
    r`Nêu được vai trò của bảo quản, chế biến sản phẩm chăn nuôi.`,
    r`Mô tả được một số phương pháp bảo quản thịt, trứng, sữa: làm lạnh, cấp đông, thanh trùng, tiệt trùng.`,
    r`Nêu được một số sản phẩm chế biến từ thịt và sữa.`,
  ],
  blocks: [
    { type: "heading", text: "1. Vì sao phải bảo quản, chế biến?" },
    {
      type: "text",
      text: r`Thịt, trứng, sữa giàu dinh dưỡng nên vi sinh vật cũng rất thích. Ở nhiệt độ thường, thịt và sữa tươi hỏng chỉ sau vài giờ đến một ngày. Bảo quản giúp giữ chất lượng, kéo dài thời gian sử dụng. Chế biến tạo ra sản phẩm đa dạng, tiện dùng, tăng giá trị và tiêu thụ được sản phẩm lúc dư thừa.`,
    },
    {
      type: "key",
      title: "Nguyên lí chung",
      text: r`Mọi phương pháp bảo quản đều nhằm ức chế hoặc tiêu diệt vi sinh vật và làm chậm các phản ứng làm hỏng sản phẩm: dùng nhiệt độ thấp, nhiệt độ cao, làm khô, muối, hun khói, đóng gói kín hoặc lên men có kiểm soát.`,
    },

    { type: "heading", text: "2. Bảo quản thịt" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Thời gian giữ"],
        rows: [
          ["Làm lạnh (thịt mát)", "Giữ thịt ở khoảng 0 đến 4 °C ngay sau giết mổ, trong suốt quá trình vận chuyển và bày bán", "Vài ngày"],
          ["Cấp đông", "Làm đông nhanh rồi trữ ở khoảng −18 °C hoặc thấp hơn", "Nhiều tháng"],
          ["Làm khô, ướp muối, hun khói", "Giảm nước, tăng muối, tạo lớp khói trên bề mặt", "Lâu hơn thịt tươi; tạo hương vị riêng"],
          ["Đóng gói hút chân không", "Rút không khí khỏi bao gói", "Kéo dài thời gian giữ khi kết hợp làm lạnh"],
        ],
      },
    },
    {
      type: "text",
      text: r`Thịt cấp đông nên rã đông từ từ trong ngăn mát tủ lạnh, không rã đông rồi lại cấp đông nhiều lần vì vi sinh vật phát triển trong lúc rã đông và chất lượng thịt giảm.`,
    },

    { type: "heading", text: "3. Bảo quản và chế biến sữa" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Đặc điểm"],
        rows: [
          ["Làm lạnh sữa tươi", "Làm lạnh nhanh sữa vừa vắt xuống khoảng 4 °C", "Làm chậm vi sinh vật phát triển trước khi chế biến"],
          ["Thanh trùng (pasteur hoá)", "Đun sữa ở nhiệt độ dưới 100 °C trong thời gian ngắn, ví dụ khoảng 72 °C trong 15 giây, rồi làm lạnh nhanh", "Diệt phần lớn vi sinh vật gây bệnh, giữ được nhiều hương vị; phải bảo quản lạnh, hạn dùng ngắn"],
          ["Tiệt trùng (UHT)", "Đun sữa ở nhiệt độ rất cao, trên 135 °C, trong vài giây rồi đóng hộp vô trùng", "Diệt gần như toàn bộ vi sinh vật; để được ở nhiệt độ thường khi chưa mở, hạn dùng dài"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Sữa chua: sữa được lên men nhờ vi khuẩn lactic, đường lactose chuyển thành acid lactic làm sữa đông lại, có vị chua.`,
        r`Phô mai: làm đông sữa bằng enzyme và vi khuẩn lactic, tách nước, ép khối, ủ chín.`,
        r`Sữa bột: cô đặc rồi sấy khô sữa, giữ được lâu, dễ vận chuyển.`,
      ],
    },

    { type: "heading", text: "4. Chế biến thịt và bảo quản trứng" },
    {
      type: "list",
      items: [
        r`Sản phẩm chế biến từ thịt: xúc xích, giăm bông, lạp xưởng, thịt hun khói, ruốc (chà bông), thịt hộp, giò chả.`,
        r`Xúc xích: thịt xay nhỏ, trộn gia vị, nhồi vào vỏ bọc, rồi hấp, luộc hoặc hun khói.`,
        r`Bảo quản trứng: chọn trứng sạch, không nứt; giữ nơi mát hoặc trong tủ lạnh; có thể phủ một lớp màng (như parafin) lên vỏ để bít lỗ khí. Không rửa trứng rồi để ở nhiệt độ thường vì làm mất lớp màng bảo vệ tự nhiên trên vỏ.`,
      ],
    },

    {
      type: "example",
      q: r`Một cửa hàng nhận 2 loại sữa: sữa tươi thanh trùng và sữa tiệt trùng (UHT). Hãy nêu cách bảo quản phù hợp cho mỗi loại và giải thích vì sao khác nhau.`,
      steps: [
        r`Sữa thanh trùng chỉ được đun dưới 100 °C nên vẫn còn một số vi sinh vật (chủ yếu không gây bệnh) sống sót.`,
        r`Vì vậy sữa thanh trùng phải để trong tủ mát (khoảng 4 °C) và dùng trong hạn ngắn ghi trên bao bì.`,
        r`Sữa UHT được đun trên 135 °C rồi đóng hộp vô trùng nên gần như không còn vi sinh vật.`,
        r`Vì vậy hộp UHT chưa mở để được ở nhiệt độ thường, hạn dùng dài; sau khi mở phải để tủ lạnh và dùng sớm.`,
        r`Kết luận: sữa thanh trùng để tủ mát, dùng nhanh; sữa UHT chưa mở để nơi khô mát, đã mở thì để tủ lạnh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thanh trùng sữa (pasteur hoá) là`,
      options: [
        r`đun sữa ở nhiệt độ dưới 100 °C trong thời gian ngắn rồi làm lạnh nhanh.`,
        r`đun sữa trên 135 °C trong vài giây rồi đóng hộp vô trùng.`,
        r`cho vi khuẩn lactic lên men sữa.`,
        r`sấy khô sữa thành bột.`,
      ],
      answer: 0,
      explain: r`Thanh trùng dùng nhiệt độ dưới 100 °C. Đun trên 135 °C là tiệt trùng UHT; lên men lactic là làm sữa chua; sấy khô là làm sữa bột.`,
    },
    {
      kind: "choice",
      q: r`Thịt cấp đông được trữ ở nhiệt độ khoảng`,
      options: [r`25 °C.`, r`10 °C.`, r`−18 °C hoặc thấp hơn.`, r`4 °C.`],
      answer: 2,
      explain: r`Cấp đông trữ ở khoảng −18 °C trở xuống, giữ được nhiều tháng. Khoảng 0 đến 4 °C là làm lạnh (thịt mát), chỉ giữ vài ngày.`,
    },
    {
      kind: "tf",
      q: r`Về bảo quản và chế biến sản phẩm chăn nuôi:`,
      statements: [
        {
          text: r`Sữa tiệt trùng UHT chưa mở hộp có thể để ở nhiệt độ thường.`,
          answer: true,
          explain: r`Sữa UHT gần như không còn vi sinh vật và được đóng hộp vô trùng nên để được ở nhiệt độ thường khi chưa mở.`,
        },
        {
          text: r`Sữa chua được tạo ra nhờ vi khuẩn lactic lên men đường lactose.`,
          answer: true,
          explain: r`Acid lactic tạo ra làm sữa đông lại và có vị chua.`,
        },
        {
          text: r`Nên rã đông thịt rồi cấp đông lại nhiều lần để thịt tươi hơn.`,
          answer: false,
          explain: r`Rã đông rồi cấp đông lại nhiều lần tạo điều kiện cho vi sinh vật phát triển và làm giảm chất lượng thịt.`,
        },
        {
          text: r`Sữa thanh trùng có hạn dùng dài hơn sữa tiệt trùng.`,
          answer: false,
          explain: r`Sữa thanh trùng còn một số vi sinh vật, phải để lạnh và có hạn dùng ngắn hơn sữa tiệt trùng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Sản phẩm nào sau đây được chế biến từ thịt?`,
      options: [r`Phô mai.`, r`Sữa chua.`, r`Sữa bột.`, r`Xúc xích.`],
      answer: 3,
      explain: r`Xúc xích làm từ thịt xay trộn gia vị, nhồi vỏ. Phô mai, sữa chua, sữa bột đều là sản phẩm từ sữa.`,
    },
    {
      kind: "choice",
      q: r`Mục đích chung của các phương pháp bảo quản thịt, trứng, sữa là`,
      options: [
        r`làm tăng lượng protein của sản phẩm.`,
        r`ức chế hoặc tiêu diệt vi sinh vật, làm chậm quá trình hư hỏng.`,
        r`làm sản phẩm nặng hơn để bán được nhiều tiền.`,
        r`thay đổi màu sắc sản phẩm cho đẹp.`,
      ],
      answer: 1,
      explain: r`Vi sinh vật là nguyên nhân chính làm hỏng sản phẩm; bảo quản nhằm ức chế hoặc tiêu diệt chúng và làm chậm các phản ứng gây hỏng.`,
    },
  ],
};

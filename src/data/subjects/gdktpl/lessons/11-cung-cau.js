// GDKTPL 11, Cạnh tranh, cung, cầu trong kinh tế thị trường: Cung, cầu trong nền kinh tế thị trường.
const r = String.raw;

export default {
  title: "Cung, cầu trong nền kinh tế thị trường",
  goals: [
    r`Nêu được khái niệm cung, cầu và các nhân tố ảnh hưởng đến cung, cầu.`,
    r`Giải thích được mối quan hệ giữa cung, cầu và giá cả thị trường.`,
    r`Vận dụng được quan hệ cung - cầu để nhận xét cách ứng xử của Nhà nước, người sản xuất và người tiêu dùng.`,
  ],
  blocks: [
    { type: "heading", text: "Cầu" },
    {
      type: "key",
      title: "Cầu",
      text: r`Cầu là lượng hàng hoá, dịch vụ mà người tiêu dùng muốn mua và có khả năng mua (có tiền để trả) ở các mức giá khác nhau trong một thời gian nhất định.`,
    },
    {
      type: "text",
      text: r`Chỉ muốn mua mà không có tiền thì chưa thành cầu. Có tiền mà không muốn mua cũng không phải cầu. Cầu phải có đủ cả hai: mong muốn và khả năng thanh toán.`,
    },
    { type: "text", text: r`Các nhân tố chính ảnh hưởng đến cầu:` },
    {
      type: "list",
      items: [
        r`Giá cả của chính hàng hoá đó: giá tăng thì lượng cầu giảm, giá giảm thì lượng cầu tăng.`,
        r`Thu nhập của người tiêu dùng: thu nhập tăng thì cầu về đa số hàng hoá tăng.`,
        r`Giá của hàng hoá liên quan: hàng thay thế (thịt lợn và thịt gà) và hàng bổ sung (xe máy và xăng).`,
        r`Thị hiếu, sở thích, thói quen tiêu dùng.`,
        r`Kì vọng của người mua về giá, thu nhập trong tương lai.`,
        r`Quy mô dân số, số lượng người mua.`,
      ],
    },
    { type: "heading", text: "Cung" },
    {
      type: "key",
      title: "Cung",
      text: r`Cung là lượng hàng hoá, dịch vụ mà người sản xuất, người bán có khả năng và sẵn sàng bán ở các mức giá khác nhau trong một thời gian nhất định.`,
    },
    { type: "text", text: r`Các nhân tố chính ảnh hưởng đến cung:` },
    {
      type: "list",
      items: [
        r`Giá cả của chính hàng hoá đó: giá tăng thì người bán muốn bán nhiều hơn, giá giảm thì bán ít đi.`,
        r`Giá các yếu tố đầu vào (nguyên liệu, tiền công, điện, xăng dầu): đầu vào đắt lên thì cung giảm.`,
        r`Trình độ công nghệ: công nghệ mới làm giảm chi phí, tăng năng suất, nên cung tăng.`,
        r`Số lượng người sản xuất, người bán trên thị trường.`,
        r`Kì vọng của người bán về giá cả sắp tới.`,
        r`Chính sách của Nhà nước (thuế, trợ cấp), điều kiện tự nhiên như thời tiết, dịch bệnh.`,
      ],
    },
    { type: "heading", text: "Quan hệ cung - cầu và giá cả" },
    {
      type: "table",
      table: {
        head: ["Tình huống", "Giá cả thị trường", "Ví dụ"],
        rows: [
          [r`Cung lớn hơn cầu`, r`Có xu hướng giảm`, r`Vải thiều được mùa, hàng ùn ứ, giá rẻ`],
          [r`Cung nhỏ hơn cầu`, r`Có xu hướng tăng`, r`Gần Tết, hoa đào bán chạy, giá lên cao`],
          [r`Cung bằng cầu`, r`Ổn định ở mức cân bằng`, r`Rau xanh ngày thường, giá ít thay đổi`],
        ],
      },
    },
    {
      type: "key",
      title: "Hai chiều tác động",
      text: r`Cung, cầu tác động đến giá: cung lớn hơn cầu thì giá giảm, cung nhỏ hơn cầu thì giá tăng. Giá cả lại tác động trở lại cung, cầu: giá tăng thì cung tăng, cầu giảm; giá giảm thì cung giảm, cầu tăng.`,
    },
    {
      type: "text",
      text: r`Nhờ hai chiều tác động này, thị trường tự điều chỉnh. Giá cao kéo thêm người sản xuất vào ngành, đến khi hàng nhiều lên thì giá hạ xuống. Giá thấp khiến một số người chuyển sang làm việc khác, hàng ít đi thì giá lại nhích lên.`,
    },
    { type: "heading", text: "Vai trò và vận dụng" },
    {
      type: "table",
      table: {
        head: ["Chủ thể", "Vận dụng quan hệ cung - cầu"],
        rows: [
          [r`Nhà nước`, r`Dự báo cung, cầu để điều tiết thị trường: dự trữ hàng, bình ổn giá, điều chỉnh thuế, khuyến khích nhập khẩu hoặc xuất khẩu khi cung, cầu mất cân đối`],
          [r`Người sản xuất, kinh doanh`, r`Mở rộng sản xuất khi cầu lớn, giá cao; thu hẹp hoặc chuyển hướng khi cầu nhỏ, giá thấp; đa dạng sản phẩm theo nhu cầu`],
          [r`Người tiêu dùng`, r`Mua nhiều hơn khi giá thấp, mua ít đi khi giá cao; chọn hàng thay thế khi một mặt hàng tăng giá mạnh`],
        ],
      },
    },
    {
      type: "example",
      q: r`Đầu năm, giá chanh dây tăng cao vì cầu xuất khẩu lớn. Nhiều nông dân ở xã V phá vườn cà phê để trồng chanh dây. Hai năm sau, chanh dây cho thu hoạch đồng loạt, trong khi cầu không tăng thêm. Giá chanh dây sẽ ra sao và nông dân nên rút ra bài học gì?`,
      steps: [
        r`Lúc đầu cung nhỏ hơn cầu, nên giá chanh dây cao. Giá cao kéo nhiều người vào trồng (giá tăng thì cung tăng).`,
        r`Hai năm sau, lượng chanh dây đưa ra thị trường tăng mạnh, cầu không tăng, nên cung lớn hơn cầu.`,
        r`Theo quan hệ cung - cầu, khi cung lớn hơn cầu thì giá có xu hướng giảm.`,
        r`Kết luận: giá chanh dây giảm, nông dân có thể thua lỗ. Bài học: tìm hiểu, dự báo cung, cầu trước khi chuyển đổi cây trồng, không chạy theo giá trước mắt.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cầu không phải là mong muốn đơn thuần. Phải có khả năng thanh toán mới là cầu.`,
        r`Giá tăng làm người bán muốn bán nhiều hơn (cung tăng) nhưng người mua muốn mua ít đi (cầu giảm). Đừng nhầm chiều.`,
        r`Giá đầu vào tăng làm cung giảm, không phải làm cầu giảm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Lượng hàng hoá, dịch vụ mà người tiêu dùng muốn mua và có khả năng mua ở các mức giá khác nhau trong một thời gian nhất định được gọi là`,
      options: [r`cung.`, r`cầu.`, r`giá cả.`, r`thị trường.`],
      answer: 1,
      explain: r`Đây là khái niệm cầu: phải có cả mong muốn mua và khả năng thanh toán. Cung là lượng hàng người bán sẵn sàng bán; giá cả là số tiền trả cho một đơn vị hàng hoá.`,
    },
    {
      kind: "choice",
      q: r`Giá thịt lợn tăng mạnh trong nhiều tháng, nên nhiều gia đình chuyển sang mua thịt gà. Cầu về thịt gà tăng chủ yếu do nhân tố nào?`,
      options: [
        r`Thu nhập của người tiêu dùng giảm.`,
        r`Công nghệ chăn nuôi gà được cải tiến.`,
        r`Số người bán thịt gà giảm đi.`,
        r`Giá của hàng hoá thay thế tăng lên.`,
      ],
      answer: 3,
      steps: [
        r`Thịt lợn và thịt gà có thể dùng thay cho nhau, nên là hai hàng hoá thay thế.`,
        r`Thịt lợn đắt lên, người mua chuyển sang thịt gà, nên cầu về thịt gà tăng.`,
        r`Công nghệ chăn nuôi và số người bán là nhân tố ảnh hưởng đến cung, không phải cầu; tình huống cũng không nói thu nhập giảm.`,
        r`Đáp án: giá của hàng hoá thay thế tăng lên.`,
      ],
    },
    {
      kind: "choice",
      q: r`Khi lượng cung một mặt hàng trên thị trường lớn hơn lượng cầu, giá cả của mặt hàng đó thường`,
      options: [r`có xu hướng giảm.`, r`có xu hướng tăng.`, r`đứng yên ở mức cũ.`, r`bằng không.`],
      answer: 0,
      explain: r`Hàng nhiều mà người mua ít thì người bán phải hạ giá để bán được hàng. Vì vậy cung lớn hơn cầu thì giá có xu hướng giảm.`,
    },
    {
      kind: "choice",
      q: r`Một công nghệ mới giúp các nhà máy giảm mạnh chi phí sản xuất tấm pin mặt trời. Nếu các yếu tố khác không đổi, điều gì có khả năng xảy ra trên thị trường tấm pin mặt trời?`,
      options: [
        r`Cung giảm, giá có xu hướng tăng.`,
        r`Cầu giảm, giá có xu hướng giảm.`,
        r`Cung tăng, giá có xu hướng giảm.`,
        r`Cung và cầu đều không thay đổi.`,
      ],
      answer: 2,
      steps: [
        r`Trình độ công nghệ là nhân tố ảnh hưởng đến cung.`,
        r`Chi phí giảm, nhà sản xuất có thể và muốn làm ra nhiều hơn, nên cung tăng.`,
        r`Cầu không đổi mà cung tăng thì cung lớn hơn cầu ở mức giá cũ, nên giá có xu hướng giảm.`,
        r`Đáp án: cung tăng, giá có xu hướng giảm.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Khoảng một tháng trước Tết, cầu về bánh chưng, mứt và hoa tăng mạnh, giá các mặt hàng này đều tăng. Nhiều cơ sở làm thêm ca, thuê thêm người để tăng sản lượng. Để tránh giá tăng quá cao, Nhà nước chỉ đạo các doanh nghiệp tham gia chương trình bình ổn giá chuẩn bị nguồn hàng dự trữ đưa ra thị trường. Sau Tết, cầu giảm đột ngột, nhiều cửa hàng phải hạ giá để bán hết hàng tồn.`,
      statements: [
        {
          text: r`Trước Tết, giá các mặt hàng trên tăng vì cầu lớn hơn cung.`,
          answer: true,
          explain: r`Cầu tăng mạnh trong khi lượng hàng chưa kịp tăng theo, nên cung nhỏ hơn cầu và giá có xu hướng tăng.`,
        },
        {
          text: r`Các cơ sở làm thêm ca khi giá tăng cho thấy giá cả không tác động gì đến cung.`,
          answer: false,
          explain: r`Ngược lại: giá tăng khiến người sản xuất mở rộng sản xuất, tức là cung tăng. Đây chính là tác động của giá cả đến cung.`,
        },
        {
          text: r`Chuẩn bị hàng dự trữ để bình ổn giá là cách Nhà nước vận dụng quan hệ cung - cầu.`,
          answer: true,
          steps: [
            r`Giá tăng cao vì cung nhỏ hơn cầu.`,
            r`Đưa thêm hàng dự trữ ra thị trường làm cung tăng, thu hẹp khoảng chênh với cầu.`,
            r`Nhờ đó giá không tăng quá cao. Đây là cách Nhà nước điều tiết dựa trên quan hệ cung - cầu. Nhận định đúng.`,
          ],
        },
        {
          text: r`Sau Tết, cửa hàng hạ giá vì lượng cung nhỏ hơn lượng cầu.`,
          answer: false,
          explain: r`Sau Tết cầu giảm đột ngột, hàng tồn nhiều, tức là cung lớn hơn cầu. Vì vậy giá phải hạ. Nhận định đã nói ngược chiều.`,
        },
      ],
    },
  ],
};

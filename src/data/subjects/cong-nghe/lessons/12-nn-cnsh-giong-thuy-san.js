// Công nghệ 12 (Nông nghiệp), chương 6: Công nghệ sinh học trong chọn và nhân giống thuỷ sản.
const r = String.raw;

export default {
  title: "Công nghệ sinh học trong chọn và nhân giống thuỷ sản",
  goals: [
    r`Giải thích được cách dùng chỉ thị phân tử để chọn giống thuỷ sản.`,
    r`Trình bày được nguyên lí đơn tính hoá cá rô phi, bảo quản lạnh tinh trùng và tạo tôm giống sạch bệnh (SPF).`,
    r`Tính được tỉ lệ cá đực của một lô giống đơn tính và ước số cá cái còn lẫn trong lô.`,
  ],
  blocks: [
    { type: "heading", text: "Công nghệ sinh học giúp gì cho việc làm giống?" },
    {
      type: "text",
      text: r`Chọn giống theo cách truyền thống là nuôi lớn rồi chọn con to, khoẻ làm bố mẹ. Cách này chậm và hay nhầm, vì con to có thể chỉ do được nuôi ở chỗ tốt. Công nghệ sinh học giúp chọn đúng con mang gene tốt ngay khi còn nhỏ, điều khiển giới tính của đàn cá, giữ tinh trùng quý được lâu dài và tạo đàn tôm bố mẹ sạch bệnh.`,
    },

    { type: "heading", text: "1. Chọn giống nhờ chỉ thị phân tử" },
    {
      type: "text",
      text: r`Chỉ thị phân tử là một đoạn DNA đặc trưng, nằm gần hoặc nằm trong gene quy định một tính trạng như lớn nhanh, kháng một bệnh, hay giới tính. Con nào mang đoạn DNA này thì nhiều khả năng mang tính trạng đó.`,
    },
    {
      type: "list",
      items: [
        r`Cách làm: lấy một mẫu mô rất nhỏ (một mẩu vây, một đoạn râu), tách DNA, kiểm tra xem có chỉ thị cần tìm hay không, rồi giữ lại những con mang chỉ thị tốt làm bố mẹ.`,
        r`Ưu điểm: chọn được ngay từ khi con giống còn nhỏ, không phải chờ lớn; chính xác hơn vì nhìn vào DNA chứ không chỉ nhìn bề ngoài; rút ngắn thời gian tạo giống mới.`,
        r`Ứng dụng thêm: kiểm tra quan hệ họ hàng giữa các con bố mẹ để tránh cho cận huyết giao phối, quản lí phả hệ và truy xuất nguồn gốc con giống.`,
      ],
    },

    { type: "heading", text: "2. Đơn tính hoá cá rô phi" },
    {
      type: "text",
      text: r`Cá rô phi đực lớn nhanh hơn cá cái. Đàn lẫn đực cái thì cá đẻ liên tục trong ao, ao đầy cá con, cá không lớn đều. Vì thế người nuôi muốn đàn toàn đực.`,
    },
    {
      type: "key",
      title: "Nguyên lí đơn tính hoá bằng hormone",
      text: r`Lúc mới nở, tuyến sinh dục của cá rô phi chưa phân hoá thành đực hay cái. Nếu trong khoảng 3 đến 4 tuần đầu cho cá bột ăn thức ăn có trộn hormone sinh dục đực (17α-methyltestosterone), hầu hết cá sẽ phát triển thành cá đực. Hormone chỉ dùng ở giai đoạn đầu, đúng liều và đúng quy định; cá còn được nuôi nhiều tháng sau mới đến cỡ thương phẩm.`,
    },
    {
      type: "text",
      text: r`Ngoài dùng hormone, người ta còn tạo đàn toàn đực bằng cách lai giữa một số loài rô phi với nhau, hoặc tạo cá đực đặc biệt mang hai nhiễm sắc thể Y (cá "siêu đực" YY). Cá YY giao phối với cá cái XX bình thường cho đời con đều là XY, tức toàn đực, mà không cần cho cá con ăn hormone.`,
    },

    { type: "heading", text: "3. Bảo quản lạnh tinh trùng" },
    {
      type: "list",
      items: [
        r`Cách làm: tinh dịch của cá đực tốt được trộn với dung dịch bảo quản có chất bảo vệ tế bào khi đông lạnh, hạ nhiệt độ từ từ, rồi giữ trong nitrogen lỏng ở khoảng −196 °C. Ở nhiệt độ này tinh trùng ngừng hoạt động và giữ được nhiều năm.`,
        r`Khi cần: rã đông đúng cách rồi dùng để thụ tinh nhân tạo cho trứng.`,
        r`Lợi ích: chủ động cho thụ tinh khi cá đực và cá cái không thành thục cùng lúc; vận chuyển tinh trùng đi xa thay vì chở cá bố mẹ; lưu giữ nguồn gene quý của các dòng chọn lọc và các loài cần bảo tồn; giảm số cá đực phải nuôi giữ.`,
      ],
    },

    { type: "heading", text: "4. Tôm giống sạch bệnh (SPF)" },
    {
      type: "text",
      text: r`SPF (Specific Pathogen Free) nghĩa là sạch một số mầm bệnh cụ thể. Đàn tôm bố mẹ SPF được nuôi qua nhiều thế hệ trong khu cách li an toàn sinh học, được xét nghiệm định kì (thường bằng PCR) để chắc chắn không mang các mầm bệnh đã định, ví dụ virus gây bệnh đốm trắng. Tôm giống sinh ra từ đàn bố mẹ này có khởi đầu sạch bệnh và thường lớn nhanh, đều cỡ.`,
    },
    {
      type: "key",
      title: "SPF không có nghĩa là không bao giờ bị bệnh",
      text: r`Tôm SPF chỉ được bảo đảm không mang các mầm bệnh đã kiểm tra lúc xuất trại. Tôm SPF không phải là tôm kháng bệnh: nếu thả vào ao có mầm bệnh, môi trường xấu, tôm vẫn có thể nhiễm bệnh. Vì vậy nuôi tôm SPF vẫn phải xử lí nước, giữ an toàn sinh học và kiểm tra tôm giống trước khi thả.`,
    },

    {
      type: "example",
      q: r`Một trại giống bán lô cá rô phi đơn tính 20 000 con. Người mua bắt ngẫu nhiên 250 con để kiểm tra giới tính và đếm được 240 con đực. Tính tỉ lệ cá đực của mẫu và ước số cá cái còn lẫn trong cả lô.`,
      steps: [
        r`Tỉ lệ cá đực trong mẫu: $240 : 250 \times 100 = 96\%$.`,
        r`Tỉ lệ cá cái trong mẫu: $100\% - 96\% = 4\%$.`,
        r`Coi mẫu đại diện cho cả lô, số cá cái ước tính: $20\,000 \times 4\% = 800$ con.`,
        r`Kết luận: lô cá có khoảng 96% cá đực, còn lẫn khoảng 800 cá cái.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ưu điểm nổi bật của chọn giống nhờ chỉ thị phân tử so với chọn giống truyền thống là`,
      options: [
        r`không cần lấy mẫu từ con vật.`,
        r`làm con vật lớn nhanh hơn ngay sau khi chọn.`,
        r`chọn được con mang gene tốt ngay khi còn nhỏ và chính xác hơn.`,
        r`thay thế hoàn toàn việc nuôi vỗ cá bố mẹ.`,
      ],
      answer: 2,
      explain: r`Kiểm tra DNA từ một mẩu vây nhỏ cho biết con nào mang chỉ thị tốt mà không cần chờ nó lớn. Chỉ thị phân tử giúp chọn, chứ không tự làm con vật lớn nhanh và không thay việc nuôi vỗ bố mẹ.`,
    },
    {
      kind: "choice",
      q: r`Để đơn tính hoá cá rô phi bằng hormone, phải cho cá ăn thức ăn trộn hormone vào giai đoạn nào?`,
      options: [
        r`Ngay giai đoạn cá bột, khi tuyến sinh dục chưa phân hoá.`,
        r`Khi cá đã thành thục và bắt đầu đẻ.`,
        r`Khi cá đạt cỡ thương phẩm.`,
        r`Vào bất cứ lúc nào trong vụ nuôi.`,
      ],
      answer: 0,
      explain: r`Hormone chỉ quyết định giới tính khi tuyến sinh dục chưa phân hoá, tức vài tuần đầu sau khi nở. Khi cá đã thành đực hay cái thì cho ăn hormone không đổi được giới tính nữa.`,
    },
    {
      kind: "choice",
      q: r`Tinh trùng cá được bảo quản lâu dài ở nhiệt độ nào?`,
      options: [r`Khoảng 4 °C trong tủ lạnh.`, r`Khoảng 0 °C trong nước đá.`, r`Khoảng −20 °C trong tủ đông gia đình.`, r`Khoảng −196 °C trong nitrogen lỏng.`],
      answer: 3,
      explain: r`Nitrogen lỏng giữ mẫu ở khoảng −196 °C, khi đó tinh trùng ngừng hoạt động và giữ được nhiều năm. Ở tủ lạnh, nước đá hay tủ đông gia đình, tinh trùng chỉ giữ được thời gian ngắn hoặc bị hỏng.`,
    },
    {
      kind: "tf",
      q: r`Anh Tuấn mua tôm thẻ chân trắng giống từ một trại sản xuất bằng tôm bố mẹ SPF. Anh nhận định như sau. Mỗi ý đúng hay sai?`,
      statements: [
        {
          text: r`Tôm bố mẹ SPF đã được xét nghiệm không mang một số mầm bệnh cụ thể.`,
          answer: true,
          explain: r`SPF là sạch các mầm bệnh cụ thể đã được kiểm tra qua nhiều thế hệ.`,
        },
        {
          text: r`Vì là tôm SPF nên ao nuôi không cần xử lí nước và không cần rào chắn chim, cua.`,
          answer: false,
          explain: r`Tôm SPF không kháng bệnh. Nếu nước và vật trung gian mang mầm bệnh vào ao thì tôm vẫn có thể nhiễm.`,
        },
        {
          text: r`Tôm SPF và tôm kháng bệnh là một khái niệm.`,
          answer: false,
          explain: r`SPF nói về việc không mang mầm bệnh lúc xuất trại. Kháng bệnh là khả năng chống chịu khi gặp mầm bệnh. Hai khái niệm khác nhau.`,
        },
        {
          text: r`Anh vẫn nên kiểm tra mẫu tôm giống (ví dụ bằng PCR) trước khi thả.`,
          answer: true,
          explain: r`Tôm có thể nhiễm bệnh trong lúc ương hoặc vận chuyển. Kiểm tra trước khi thả giúp tránh đưa mầm bệnh vào ao.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Kiểm tra ngẫu nhiên 200 con trong một lô cá rô phi đơn tính, thấy có 6 con cái. Tỉ lệ cá đực của mẫu là bao nhiêu phần trăm?`,
      answer: "97",
      steps: [
        r`Số cá đực: $200 - 6 = 194$ con.`,
        r`Tỉ lệ cá đực: $194 : 200 \times 100 = 97\%$.`,
      ],
    },
  ],
};

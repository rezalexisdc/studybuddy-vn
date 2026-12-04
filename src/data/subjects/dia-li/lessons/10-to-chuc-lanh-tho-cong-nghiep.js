// Địa lí 10, chương 11: Tổ chức lãnh thổ công nghiệp và định hướng phát triển. Số liệu trong bài là số liệu giả định.
export default {
  title: "Tổ chức lãnh thổ công nghiệp và định hướng phát triển",
  goals: [
    "Trình bày được vai trò và đặc điểm của các hình thức tổ chức lãnh thổ công nghiệp: điểm công nghiệp, khu công nghiệp, trung tâm công nghiệp, vùng công nghiệp.",
    "Nêu được định hướng phát triển công nghiệp trong tương lai.",
    "Tính được tỉ lệ lấp đầy và giá trị sản xuất trên một héc-ta của khu công nghiệp.",
  ],
  blocks: [
    { type: "heading", text: "Vai trò" },
    {
      type: "text",
      text: "Tổ chức lãnh thổ công nghiệp là sự sắp xếp, phối hợp các cơ sở công nghiệp trên một lãnh thổ để dùng hợp lí tài nguyên, lao động, cơ sở hạ tầng, đạt hiệu quả kinh tế cao và hạn chế ô nhiễm. Nó góp phần thực hiện công nghiệp hoá, hiện đại hoá.",
    },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Đặc điểm chính"],
        rows: [
          ["Điểm công nghiệp", "Hình thức đơn giản nhất: một hoặc vài xí nghiệp ở gần nguồn nguyên liệu, nhiên liệu; giữa các xí nghiệp không có mối liên hệ sản xuất."],
          ["Khu công nghiệp", "Có ranh giới rõ ràng, tập trung nhiều xí nghiệp, dùng chung cơ sở hạ tầng; có thể có xí nghiệp dịch vụ hỗ trợ; được hưởng chính sách ưu đãi riêng."],
          ["Trung tâm công nghiệp", "Gắn với đô thị vừa và lớn, gồm nhiều khu công nghiệp, điểm công nghiệp có mối liên hệ chặt chẽ về sản xuất, kĩ thuật; có ngành chuyên môn hoá chủ đạo."],
          ["Vùng công nghiệp", "Hình thức cao nhất, lãnh thổ rộng lớn, gồm nhiều điểm, khu, trung tâm công nghiệp có mối liên hệ với nhau, có một vài ngành chủ yếu tạo nên hướng chuyên môn hoá."],
        ],
      },
    },
    {
      type: "key",
      title: "Ghi nhớ thứ tự",
      text: "Từ thấp đến cao: điểm công nghiệp → khu công nghiệp → trung tâm công nghiệp → vùng công nghiệp. Càng lên cao, phạm vi càng rộng và mối liên hệ sản xuất giữa các cơ sở càng chặt chẽ.",
    },
    {
      type: "key",
      title: "Hai chỉ số của khu công nghiệp",
      text: "Tỉ lệ lấp đầy (%) = diện tích đất công nghiệp đã cho thuê : tổng diện tích đất công nghiệp có thể cho thuê × 100. Giá trị sản xuất trên 1 ha = giá trị sản xuất : diện tích đã sử dụng.",
    },
    {
      type: "example",
      q: "Khu công nghiệp P có 425 ha đất công nghiệp có thể cho thuê, đã cho thuê 340 ha. Năm 2023 các doanh nghiệp trong khu đạt giá trị sản xuất 51 000 tỉ đồng (số liệu giả định). Tính tỉ lệ lấp đầy và giá trị sản xuất trên 1 ha đã cho thuê.",
      steps: [
        "Tỉ lệ lấp đầy = 340 : 425 × 100 = 80%.",
        "Giá trị sản xuất trên 1 ha = 51 000 : 340 = 150 tỉ đồng/ha.",
        "Nhận xét: khu P đã lấp đầy phần lớn diện tích và sử dụng đất hiệu quả; còn 85 ha để thu hút thêm nhà đầu tư.",
      ],
    },
    { type: "heading", text: "Định hướng phát triển công nghiệp" },
    {
      type: "list",
      items: [
        "Công nghiệp xanh: dùng công nghệ sạch, tiết kiệm năng lượng, xử lí chất thải, tăng dùng năng lượng tái tạo.",
        "Ứng dụng công nghệ của cách mạng công nghiệp lần thứ tư: tự động hoá, rô-bốt, trí tuệ nhân tạo, Internet vạn vật.",
        "Phát triển khu công nghiệp sinh thái: các doanh nghiệp dùng lại chất thải, nhiệt thừa của nhau, giảm ô nhiễm.",
        "Phát triển công nghiệp hỗ trợ, tham gia sâu hơn vào chuỗi giá trị toàn cầu.",
      ],
    },
    {
      type: "example",
      q: "Vì sao nhiều nước đang phát triển xây dựng các khu công nghiệp tập trung?",
      steps: [
        "Các xí nghiệp dùng chung điện, nước, đường giao thông, hệ thống xử lí nước thải nên tiết kiệm chi phí đầu tư.",
        "Ưu đãi về thuế, thủ tục giúp thu hút vốn và công nghệ nước ngoài.",
        "Chất thải được thu gom, xử lí tập trung, dễ kiểm soát ô nhiễm hơn so với nhà máy nằm rải rác.",
        "Kết luận: khu công nghiệp giúp công nghiệp hoá nhanh và hiệu quả hơn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hình thức tổ chức lãnh thổ công nghiệp đơn giản nhất là",
      options: ["vùng công nghiệp.", "trung tâm công nghiệp.", "điểm công nghiệp.", "khu công nghiệp."],
      answer: 2,
      explain: "Điểm công nghiệp chỉ gồm một vài xí nghiệp đơn lẻ, giữa chúng không có mối liên hệ sản xuất, nên là hình thức đơn giản nhất.",
    },
    {
      kind: "choice",
      q: "Đặc điểm nào sau đây là của khu công nghiệp?",
      options: [
        "Có ranh giới rõ ràng, tập trung nhiều xí nghiệp dùng chung cơ sở hạ tầng.",
        "Chỉ gồm một xí nghiệp nằm gần mỏ nguyên liệu.",
        "Là lãnh thổ rộng lớn gồm nhiều trung tâm công nghiệp.",
        "Không có ranh giới, phân bố rải rác ở nông thôn.",
      ],
      answer: 0,
      explain: "Khu công nghiệp có ranh giới xác định, nhiều xí nghiệp cùng dùng đường, điện, nước, hệ thống xử lí chất thải và được hưởng ưu đãi chung.",
    },
    {
      kind: "short",
      q: "Một khu công nghiệp có 360 ha đất có thể cho thuê, đã cho thuê 247 ha (số liệu giả định). Tỉ lệ lấp đầy của khu là bao nhiêu %? (Làm tròn đến hàng đơn vị.)",
      answer: "69",
      steps: ["Tỉ lệ lấp đầy = 247 : 360 × 100.", "247 : 360 ≈ 0,686, tức khoảng 68,6%.", "Làm tròn đến hàng đơn vị: 69%."],
    },
    {
      kind: "short",
      q: "Một khu công nghiệp sử dụng 250 ha, giá trị sản xuất năm 2023 là 30 000 tỉ đồng (số liệu giả định). Giá trị sản xuất trên 1 ha là bao nhiêu tỉ đồng? (Làm tròn đến hàng đơn vị.)",
      answer: "120",
      steps: ["Giá trị trên 1 ha = 30 000 : 250.", "30 000 : 250 = 120.", "Đáp số: 120 tỉ đồng/ha."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về tổ chức lãnh thổ công nghiệp.",
      statements: [
        {
          text: "Giữa các xí nghiệp trong một điểm công nghiệp có mối liên hệ sản xuất rất chặt chẽ.",
          answer: false,
          explain: "Ở điểm công nghiệp, các xí nghiệp hầu như không có mối liên hệ sản xuất với nhau. Liên hệ chặt chẽ là đặc điểm của trung tâm và vùng công nghiệp.",
        },
        {
          text: "Trung tâm công nghiệp thường gắn với các đô thị vừa và lớn.",
          answer: true,
          explain: "Trung tâm công nghiệp cần lao động, thị trường, cơ sở hạ tầng tốt, nên thường hình thành ở đô thị vừa và lớn.",
        },
        {
          text: "Khu công nghiệp sinh thái khuyến khích mỗi doanh nghiệp tự xả thải riêng, không dùng chung hạ tầng xử lí.",
          answer: false,
          explain: "Khu công nghiệp sinh thái làm ngược lại: các doanh nghiệp dùng lại chất thải, năng lượng thừa của nhau và xử lí chất thải tập trung để giảm ô nhiễm.",
        },
        {
          text: "Vùng công nghiệp là hình thức tổ chức lãnh thổ công nghiệp có quy mô lớn nhất.",
          answer: true,
          explain: "Vùng công nghiệp bao gồm nhiều điểm, khu, trung tâm công nghiệp trên một lãnh thổ rộng lớn.",
        },
      ],
    },
  ],
};

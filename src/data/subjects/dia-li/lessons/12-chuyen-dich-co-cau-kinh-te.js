// Địa lí 12, chương 3: Chuyển dịch cơ cấu kinh tế.
export default {
  title: "Chuyển dịch cơ cấu kinh tế",
  goals: [
    "Trình bày được xu hướng chuyển dịch cơ cấu kinh tế nước ta theo ngành, theo thành phần kinh tế và theo lãnh thổ.",
    "Giải thích được ý nghĩa của sự chuyển dịch đó với công nghiệp hoá, hiện đại hoá.",
    "Tính được tỉ trọng và nhận xét được bảng số liệu cơ cấu GDP.",
  ],
  blocks: [
    { type: "heading", text: "Cơ cấu kinh tế và ba cách nhìn" },
    {
      type: "text",
      text: "Cơ cấu kinh tế cho biết nền kinh tế gồm những bộ phận nào và mỗi bộ phận chiếm bao nhiêu phần. Có ba cách chia: theo ngành (nông, lâm, thuỷ sản; công nghiệp - xây dựng; dịch vụ), theo thành phần kinh tế (Nhà nước; ngoài Nhà nước; có vốn đầu tư nước ngoài) và theo lãnh thổ (các vùng, khu kinh tế...). Chuyển dịch cơ cấu là sự thay đổi tỉ trọng giữa các bộ phận đó theo thời gian.",
    },
    { type: "heading", text: "Chuyển dịch cơ cấu ngành" },
    {
      type: "table",
      table: {
        head: ["Khu vực", "Năm 2010 (%)", "Năm 2023 (%)"],
        rows: [
          ["Nông, lâm, thuỷ sản", "15,4", "12,0"],
          ["Công nghiệp - xây dựng", "33,0", "37,1"],
          ["Dịch vụ", "40,6", "42,5"],
          ["Thuế sản phẩm trừ trợ cấp sản phẩm", "11,0", "8,4"],
        ],
      },
    },
    {
      type: "text",
      text: "Bảng cơ cấu GDP (số liệu làm tròn) cho thấy: tỉ trọng nông, lâm, thuỷ sản giảm; tỉ trọng công nghiệp - xây dựng và dịch vụ tăng. Lưu ý: tỉ trọng nông nghiệp giảm nhưng giá trị sản xuất nông nghiệp vẫn tăng, chỉ là tăng chậm hơn hai khu vực kia.",
    },
    {
      type: "list",
      items: [
        "Nông, lâm, thuỷ sản: giảm tỉ trọng trồng trọt, tăng tỉ trọng chăn nuôi và thuỷ sản; phát triển nông nghiệp hàng hoá, ứng dụng công nghệ cao.",
        "Công nghiệp: giảm tỉ trọng công nghiệp khai khoáng, tăng tỉ trọng công nghiệp chế biến, chế tạo; tăng các ngành có hàm lượng công nghệ cao.",
        "Dịch vụ: phát triển các ngành dịch vụ hiện đại như tài chính, ngân hàng, viễn thông, logistics, thương mại điện tử, du lịch.",
      ],
    },
    {
      type: "key",
      title: "Hướng chuyển dịch chung",
      text: "Cơ cấu ngành chuyển dịch theo hướng công nghiệp hoá, hiện đại hoá: giảm tỉ trọng nông, lâm, thuỷ sản; tăng tỉ trọng công nghiệp - xây dựng và dịch vụ. Trong từng ngành, tăng phần có giá trị gia tăng và hàm lượng công nghệ cao.",
    },
    { type: "heading", text: "Chuyển dịch cơ cấu thành phần kinh tế" },
    {
      type: "list",
      items: [
        "Kinh tế Nhà nước: tỉ trọng giảm nhưng vẫn giữ vai trò chủ đạo, nắm các ngành và lĩnh vực then chốt.",
        "Kinh tế ngoài Nhà nước: chiếm tỉ trọng lớn nhất trong GDP (khoảng một nửa); kinh tế tư nhân được xác định là một động lực quan trọng của nền kinh tế.",
        "Khu vực có vốn đầu tư nước ngoài: tỉ trọng tăng nhanh, đóng góp lớn vào xuất khẩu và công nghiệp chế biến, chế tạo.",
      ],
    },
    {
      type: "key",
      title: "Đừng nhầm \"chủ đạo\" với \"tỉ trọng lớn nhất\"",
      text: "Thành phần giữ vai trò chủ đạo là kinh tế Nhà nước. Thành phần có tỉ trọng lớn nhất trong GDP là kinh tế ngoài Nhà nước. Thành phần tăng tỉ trọng nhanh là khu vực có vốn đầu tư nước ngoài.",
    },
    { type: "heading", text: "Chuyển dịch cơ cấu lãnh thổ" },
    {
      type: "list",
      items: [
        "Hình thành các vùng động lực phát triển, các hành lang kinh tế, cực tăng trưởng (quanh Hà Nội, Thành phố Hồ Chí Minh, Đà Nẵng, Cần Thơ...).",
        "Hình thành các vùng chuyên canh nông nghiệp quy mô lớn, các khu công nghiệp, khu chế xuất, khu công nghệ cao.",
        "Phát triển các khu kinh tế ven biển, khu kinh tế cửa khẩu; đẩy mạnh kinh tế biển.",
        "Mỗi vùng phát huy thế mạnh riêng, đồng thời tăng liên kết giữa các vùng.",
      ],
    },
    {
      type: "key",
      title: "Ý nghĩa",
      text: "Chuyển dịch cơ cấu kinh tế giúp khai thác tốt hơn các nguồn lực, tăng năng suất lao động, đẩy nhanh tăng trưởng, tạo việc làm, và giúp nước ta hội nhập sâu hơn vào kinh tế thế giới.",
    },
    {
      type: "example",
      q: "Dựa vào bảng cơ cấu GDP ở trên, cho biết từ năm 2010 đến năm 2023 tỉ trọng khu vực nào tăng nhiều nhất, tăng bao nhiêu điểm phần trăm?",
      steps: [
        "Nông, lâm, thuỷ sản: 12,0 − 15,4 = −3,4, tức giảm 3,4 điểm phần trăm.",
        "Công nghiệp - xây dựng: 37,1 − 33,0 = 4,1, tức tăng 4,1 điểm phần trăm.",
        "Dịch vụ: 42,5 − 40,6 = 1,9, tức tăng 1,9 điểm phần trăm.",
        "So sánh: 4,1 lớn hơn 1,9.",
        "Kết luận: công nghiệp - xây dựng tăng tỉ trọng nhiều nhất, tăng 4,1 điểm phần trăm; dịch vụ vẫn là khu vực có tỉ trọng lớn nhất.",
      ],
    },
    {
      type: "example",
      q: "Một tỉnh (số liệu giả định) có GRDP 250 nghìn tỉ đồng, trong đó công nghiệp - xây dựng đạt 95 nghìn tỉ đồng. Tính tỉ trọng công nghiệp - xây dựng trong GRDP của tỉnh.",
      steps: [
        "Tỉ trọng = giá trị của bộ phận : tổng giá trị × 100.",
        "95 : 250 × 100 = 38.",
        "Đáp số: công nghiệp - xây dựng chiếm 38% GRDP của tỉnh.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Cơ cấu ngành kinh tế nước ta đang chuyển dịch theo hướng",
      options: [
        "tăng tỉ trọng nông, lâm, thuỷ sản.",
        "giảm tỉ trọng dịch vụ.",
        "giảm tỉ trọng công nghiệp - xây dựng.",
        "giảm tỉ trọng nông, lâm, thuỷ sản; tăng tỉ trọng công nghiệp - xây dựng và dịch vụ.",
      ],
      answer: 3,
      explain: "Đây là hướng chuyển dịch phù hợp với công nghiệp hoá, hiện đại hoá.",
    },
    {
      kind: "choice",
      q: "Thành phần kinh tế giữ vai trò chủ đạo trong nền kinh tế nước ta là",
      options: ["kinh tế Nhà nước.", "kinh tế tư nhân.", "kinh tế có vốn đầu tư nước ngoài.", "kinh tế hộ gia đình."],
      answer: 0,
      explain: "Kinh tế Nhà nước giữ vai trò chủ đạo dù tỉ trọng trong GDP không phải lớn nhất.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về chuyển dịch cơ cấu kinh tế nước ta.",
      statements: [
        { text: "Tỉ trọng nông, lâm, thuỷ sản trong GDP giảm nghĩa là sản lượng nông nghiệp giảm.", answer: false, explain: "Giá trị nông nghiệp vẫn tăng, chỉ tăng chậm hơn công nghiệp và dịch vụ nên tỉ trọng giảm." },
        { text: "Trong công nghiệp, tỉ trọng công nghiệp chế biến, chế tạo tăng.", answer: true, explain: "Công nghiệp chế biến, chế tạo tăng tỉ trọng, công nghiệp khai khoáng giảm." },
        { text: "Kinh tế ngoài Nhà nước chiếm tỉ trọng lớn nhất trong GDP.", answer: true, explain: "Khu vực ngoài Nhà nước đóng góp khoảng một nửa GDP." },
        { text: "Các khu kinh tế ven biển là một biểu hiện của chuyển dịch cơ cấu lãnh thổ.", answer: true, explain: "Sự hình thành khu kinh tế ven biển, khu công nghiệp, vùng chuyên canh thuộc chuyển dịch theo lãnh thổ." },
      ],
    },
    {
      kind: "choice",
      q: "Trong nội bộ khu vực nông, lâm, thuỷ sản, xu hướng chuyển dịch là",
      options: [
        "tăng tỉ trọng trồng trọt, giảm tỉ trọng thuỷ sản.",
        "giảm tỉ trọng chăn nuôi và thuỷ sản.",
        "giảm tỉ trọng trồng trọt, tăng tỉ trọng chăn nuôi và thuỷ sản.",
        "chỉ phát triển cây lương thực.",
      ],
      answer: 2,
      explain: "Chăn nuôi và thuỷ sản có giá trị cao, nhu cầu thị trường lớn nên tăng tỉ trọng; trồng trọt giảm tỉ trọng.",
    },
    {
      kind: "short",
      q: "Một tỉnh (số liệu giả định) có GRDP 180 nghìn tỉ đồng; nông, lâm, thuỷ sản đạt 27 nghìn tỉ đồng, công nghiệp - xây dựng đạt 72 nghìn tỉ đồng, còn lại là dịch vụ (bỏ qua thuế sản phẩm). Tỉ trọng dịch vụ là bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)",
      answer: "45",
      steps: [
        "Giá trị dịch vụ = 180 − 27 − 72 = 81 nghìn tỉ đồng.",
        "Tỉ trọng dịch vụ = 81 : 180 × 100.",
        "81 : 180 × 100 = 45.",
        "Đáp số: 45%.",
      ],
    },
  ],
};

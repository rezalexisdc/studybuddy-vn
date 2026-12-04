// Địa lí 10, chương 9: Các nguồn lực phát triển kinh tế. Số liệu tỉnh trong bài là số liệu giả định.
export default {
  title: "Các nguồn lực phát triển kinh tế",
  goals: [
    "Trình bày được khái niệm nguồn lực và phân loại nguồn lực theo nguồn gốc và theo phạm vi lãnh thổ.",
    "Phân tích được vai trò của từng loại nguồn lực đối với phát triển kinh tế.",
    "Tính được tỉ trọng của một loại nguồn vốn và nhận xét.",
  ],
  blocks: [
    { type: "heading", text: "Nguồn lực là gì?" },
    {
      type: "text",
      text: "Nguồn lực là tổng thể vị trí địa lí, các nguồn tài nguyên thiên nhiên, hệ thống tài sản quốc gia, nguồn nhân lực, đường lối chính sách, vốn và thị trường... ở cả trong và ngoài nước, có thể khai thác để phát triển kinh tế của một lãnh thổ.",
    },
    {
      type: "table",
      table: {
        head: ["Cách phân loại", "Các loại nguồn lực"],
        rows: [
          ["Theo nguồn gốc", "Vị trí địa lí; tự nhiên (đất, khí hậu, nước, sinh vật, khoáng sản, biển); kinh tế - xã hội (dân cư và nguồn lao động, vốn, thị trường, khoa học - công nghệ, chính sách)"],
          ["Theo phạm vi lãnh thổ", "Trong nước (nội lực) và ngoài nước (ngoại lực: vốn, khoa học - công nghệ, kinh nghiệm quản lí, thị trường từ bên ngoài)"],
        ],
      },
    },
    { type: "heading", text: "Vai trò của từng nguồn lực" },
    {
      type: "list",
      items: [
        "Vị trí địa lí: tạo thuận lợi hay khó khăn cho việc giao lưu, trao đổi, hội nhập với các nước. Một nước ven biển, nằm trên đường hàng hải quốc tế có lợi thế phát triển cảng biển, thương mại.",
        "Nguồn lực tự nhiên: là cơ sở tự nhiên của quá trình sản xuất. Ví dụ đất và khí hậu cho nông nghiệp, khoáng sản cho công nghiệp, biển cho thuỷ sản và du lịch.",
        "Nguồn lực kinh tế - xã hội: có vai trò quyết định. Con người, vốn, khoa học - công nghệ và chính sách đúng giúp khai thác hiệu quả các nguồn lực khác.",
        "Nguồn lực trong nước giữ vai trò quyết định; nguồn lực ngoài nước rất quan trọng, bổ sung vốn, công nghệ và thị trường.",
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: "Tự nhiên là cơ sở, kinh tế - xã hội là quyết định, vị trí địa lí tạo thuận lợi hay khó khăn. Nhiều nước nghèo tài nguyên (như Nhật Bản, Xin-ga-po) vẫn giàu nhờ nguồn lực con người và vốn.",
    },
    {
      type: "example",
      q: "Năm 2023, tổng vốn đầu tư phát triển của tỉnh E là 180 nghìn tỉ đồng, trong đó vốn khu vực có vốn đầu tư nước ngoài là 54 nghìn tỉ đồng (số liệu giả định). Tính tỉ trọng vốn nước ngoài và cho biết đây là nguồn lực loại nào.",
      steps: [
        "Tỉ trọng = 54 : 180 × 100 = 30%.",
        "Phần còn lại 70% là vốn trong nước (nhà nước và ngoài nhà nước).",
        "Vốn nước ngoài là nguồn lực ngoài nước, thuộc nhóm nguồn lực kinh tế - xã hội.",
        "Nhận xét: vốn trong nước vẫn chiếm phần lớn, giữ vai trò quyết định; vốn nước ngoài bổ sung đáng kể và thường đi kèm công nghệ, thị trường.",
      ],
    },
    {
      type: "example",
      q: "Một tỉnh ven biển có cảng nước sâu, nhiều bãi biển đẹp, dân số trẻ nhưng tay nghề lao động còn thấp. Hãy chỉ ra nguồn lực thuận lợi và hạn chế.",
      steps: [
        "Vị trí địa lí: ven biển, có cảng nước sâu, thuận lợi giao thương với nước ngoài.",
        "Tự nhiên: bãi biển đẹp, là cơ sở phát triển du lịch và kinh tế biển.",
        "Kinh tế - xã hội: dân số trẻ, nguồn lao động dồi dào là thế mạnh.",
        "Hạn chế: tay nghề thấp, cần đầu tư đào tạo để khai thác tốt các nguồn lực trên.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nguồn lực có vai trò quyết định đối với sự phát triển kinh tế của một quốc gia là",
      options: ["vị trí địa lí.", "tài nguyên khoáng sản.", "kinh tế - xã hội.", "khí hậu và đất đai."],
      answer: 2,
      explain: "Nguồn lực kinh tế - xã hội (con người, vốn, khoa học - công nghệ, chính sách) quyết định việc khai thác và sử dụng hiệu quả các nguồn lực còn lại.",
    },
    {
      kind: "choice",
      q: "Nhóm nào sau đây đều thuộc nguồn lực ngoài nước?",
      options: [
        "Vốn đầu tư nước ngoài, khoa học - công nghệ, kinh nghiệm quản lí từ bên ngoài.",
        "Đất đai, khí hậu, nguồn nước.",
        "Dân cư, nguồn lao động, đường lối chính sách.",
        "Khoáng sản, sinh vật, tài nguyên biển.",
      ],
      answer: 0,
      explain: "Đất đai, khí hậu, khoáng sản, dân cư, chính sách đều là nguồn lực trong nước. Vốn, công nghệ, kinh nghiệm quản lí và thị trường đến từ các nước khác là nguồn lực ngoài nước.",
    },
    {
      kind: "short",
      q: "Một tỉnh có tổng vốn đầu tư 250 nghìn tỉ đồng, trong đó vốn nhà nước 60 nghìn tỉ đồng (số liệu giả định). Vốn nhà nước chiếm bao nhiêu % tổng vốn đầu tư? (Làm tròn đến hàng đơn vị.)",
      answer: "24",
      steps: ["Tỉ trọng = 60 : 250 × 100.", "60 : 250 = 0,24.", "Đáp số: 24%."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về nguồn lực phát triển kinh tế.",
      statements: [
        {
          text: "Vị trí địa lí tạo thuận lợi hoặc khó khăn cho việc trao đổi, hội nhập của một quốc gia với thế giới.",
          answer: true,
          explain: "Vị trí gần đường giao thông quốc tế, ven biển giúp giao lưu dễ; vị trí nằm sâu trong lục địa thường gây khó khăn cho xuất nhập khẩu.",
        },
        {
          text: "Một nước nghèo tài nguyên khoáng sản thì không thể trở thành nước phát triển.",
          answer: false,
          explain: "Nhật Bản và Xin-ga-po nghèo khoáng sản nhưng vẫn phát triển cao nhờ con người, vốn, khoa học - công nghệ và chính sách phù hợp.",
        },
        {
          text: "Nguồn lực ngoài nước giữ vai trò quyết định, còn nguồn lực trong nước chỉ có vai trò bổ sung.",
          answer: false,
          explain: "Ngược lại: nguồn lực trong nước giữ vai trò quyết định; nguồn lực ngoài nước quan trọng nhưng mang tính bổ sung.",
        },
        {
          text: "Nguồn lực tự nhiên là cơ sở tự nhiên của quá trình sản xuất.",
          answer: true,
          explain: "Đất, nước, khí hậu, khoáng sản, sinh vật là nền tảng vật chất để sản xuất nông nghiệp, công nghiệp và nhiều ngành dịch vụ.",
        },
      ],
    },
  ],
};

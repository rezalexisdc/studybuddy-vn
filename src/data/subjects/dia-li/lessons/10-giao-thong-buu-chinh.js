// Địa lí 10, chương 12: Giao thông vận tải và bưu chính viễn thông. Số liệu trong bài là số liệu giả định.
export default {
  title: "Giao thông vận tải và bưu chính viễn thông",
  goals: [
    "Trình bày được vai trò, đặc điểm và các nhân tố ảnh hưởng đến giao thông vận tải.",
    "Nêu được ưu, nhược điểm của các loại hình vận tải và vai trò của bưu chính viễn thông.",
    "Tính được cự li vận chuyển trung bình từ khối lượng vận chuyển và khối lượng luân chuyển.",
  ],
  blocks: [
    { type: "heading", text: "Giao thông vận tải" },
    {
      type: "text",
      text: "Giao thông vận tải giúp sản xuất diễn ra liên tục, nối các vùng với nhau và với thế giới, phục vụ đi lại của người dân và góp phần bảo đảm quốc phòng. Sản phẩm của ngành là sự chuyên chở người và hàng hoá.",
    },
    {
      type: "key",
      title: "Ba tiêu chí đánh giá",
      text: "Khối lượng vận chuyển (số tấn hàng, số lượt hành khách). Khối lượng luân chuyển (tấn.km hoặc người.km). Cự li vận chuyển trung bình (km) = khối lượng luân chuyển : khối lượng vận chuyển.",
    },
    {
      type: "list",
      items: [
        "Nhân tố tự nhiên (vị trí, địa hình, khí hậu, sông ngòi) ảnh hưởng đến sự có mặt và cách thiết kế từng loại hình vận tải. Ví dụ vùng núi khó làm đường sắt, sông nhiều thác ghềnh khó đi tàu.",
        "Nhân tố kinh tế - xã hội có ý nghĩa quyết định: sự phát triển và phân bố các ngành kinh tế quyết định hướng và cường độ vận chuyển; khoa học - công nghệ, vốn, dân cư cũng rất quan trọng.",
      ],
    },
    {
      type: "table",
      table: {
        head: ["Loại hình", "Ưu điểm", "Hạn chế"],
        rows: [
          ["Đường ô tô", "Cơ động, đi tới mọi nơi, phối hợp tốt với loại hình khác", "Tốn nhiên liệu, gây ô nhiễm, ùn tắc, tai nạn"],
          ["Đường sắt", "Chở hàng nặng, đi xa, ổn định, giá rẻ", "Chỉ chạy trên tuyến cố định, đầu tư lớn"],
          ["Đường sông", "Rẻ, chở hàng cồng kềnh", "Chậm, phụ thuộc sông ngòi và thời tiết"],
          ["Đường biển", "Chủ yếu vận tải quốc tế, khối lượng luân chuyển lớn nhất", "Dễ gây ô nhiễm biển (dầu tràn)"],
          ["Đường hàng không", "Nhanh nhất, nối các nước xa", "Cước phí cao, trọng tải nhỏ"],
          ["Đường ống", "Chở dầu, khí liên tục, ít hao hụt", "Chỉ chở chất lỏng, chất khí; đầu tư lớn"],
        ],
      },
    },
    {
      type: "example",
      q: "Năm 2023, nước V có số liệu vận tải hàng hoá như bảng (số liệu giả định). Tính cự li vận chuyển trung bình của từng loại hình và giải thích.",
      table: {
        head: ["Loại hình", "Vận chuyển (triệu tấn)", "Luân chuyển (triệu tấn.km)"],
        rows: [
          ["Đường ô tô", "1 200", "90 000"],
          ["Đường sắt", "5", "3 500"],
          ["Đường biển", "80", "160 000"],
        ],
      },
      steps: [
        "Đường ô tô: 90 000 : 1 200 = 75 km.",
        "Đường sắt: 3 500 : 5 = 700 km.",
        "Đường biển: 160 000 : 80 = 2 000 km.",
        "Đường biển có cự li dài nhất vì chủ yếu chở hàng xuất nhập khẩu giữa các nước. Ô tô ngắn nhất vì chủ yếu chở hàng trong phạm vi ngắn nhưng khối lượng vận chuyển lại lớn nhất.",
      ],
    },
    { type: "heading", text: "Bưu chính viễn thông" },
    {
      type: "list",
      items: [
        "Bưu chính: chuyển thư, bưu phẩm, bưu kiện, chuyển tiền; ngày nay gắn chặt với thương mại điện tử (giao hàng).",
        "Viễn thông: truyền tin tức nhanh qua điện thoại, Internet, truyền hình, vệ tinh. Viễn thông phát triển rất nhanh nhờ công nghệ số, cáp quang và mạng di động thế hệ mới.",
        "Vai trò: rút ngắn khoảng cách, phục vụ sản xuất, quản lí, học tập trực tuyến, ngân hàng số; là nền tảng của kinh tế số.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Loại hình vận tải có cước phí cao nhất nhưng tốc độ nhanh nhất là",
      options: ["đường hàng không.", "đường sắt.", "đường biển.", "đường sông."],
      answer: 0,
      explain: "Máy bay đi nhanh nhất, nhưng tốn nhiều nhiên liệu và trọng tải nhỏ, nên cước phí cao. Thường chở khách và hàng nhẹ, có giá trị cao hoặc cần gấp.",
    },
    {
      kind: "choice",
      q: "Loại hình vận tải đảm nhận phần lớn khối lượng hàng hoá xuất nhập khẩu giữa các châu lục là",
      options: ["đường ô tô.", "đường ống.", "đường hàng không.", "đường biển."],
      answer: 3,
      explain: "Tàu biển chở được khối lượng rất lớn, đi xa với cước phí rẻ, nên đảm nhận phần lớn hàng hoá buôn bán quốc tế.",
    },
    {
      kind: "short",
      q: "Một hãng tàu biển vận chuyển 18 triệu tấn hàng, khối lượng luân chuyển là 27 000 triệu tấn.km (số liệu giả định). Cự li vận chuyển trung bình là bao nhiêu km? (Làm tròn đến hàng đơn vị.)",
      answer: "1500",
      steps: ["Cự li trung bình = luân chuyển : vận chuyển.", "27 000 : 18 = 1 500.", "Đáp số: 1 500 km."],
    },
    {
      kind: "short",
      q: "Một tuyến đường sắt vận chuyển 6,4 triệu tấn hàng với cự li trung bình 450 km (số liệu giả định). Khối lượng luân chuyển là bao nhiêu nghìn triệu tấn.km? (Làm tròn đến một chữ số thập phân.)",
      answer: "2,9",
      steps: [
        "Luân chuyển = vận chuyển × cự li trung bình.",
        "6,4 triệu tấn × 450 km = 2 880 triệu tấn.km.",
        "Đổi: 2 880 triệu = 2,88 nghìn triệu tấn.km.",
        "Làm tròn đến một chữ số thập phân: 2,9.",
      ],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về giao thông vận tải và bưu chính viễn thông.",
      statements: [
        {
          text: "Nhân tố tự nhiên có ý nghĩa quyết định đối với sự phát triển và phân bố giao thông vận tải.",
          answer: false,
          explain: "Nhân tố tự nhiên chỉ ảnh hưởng đến sự có mặt và việc xây dựng tuyến đường. Nhân tố kinh tế - xã hội, nhất là sự phát triển và phân bố các ngành kinh tế, mới có ý nghĩa quyết định.",
        },
        {
          text: "Đường ô tô có ưu điểm cơ động, có thể phối hợp với các loại hình vận tải khác.",
          answer: true,
          explain: "Ô tô đi được tới tận nơi, đưa hàng đến ga, cảng, sân bay, nên phối hợp tốt với các loại hình khác.",
        },
        {
          text: "Đường ống thích hợp để vận chuyển dầu mỏ và khí đốt.",
          answer: true,
          explain: "Đường ống chở chất lỏng, chất khí liên tục, ít hao hụt, nên dùng nhiều để chở dầu, khí.",
        },
        {
          text: "Trong ví dụ của nước V, đường ô tô có cự li vận chuyển trung bình dài nhất.",
          answer: false,
          explain: "Đường ô tô có cự li ngắn nhất (75 km). Dài nhất là đường biển với 2 000 km.",
        },
      ],
    },
  ],
};

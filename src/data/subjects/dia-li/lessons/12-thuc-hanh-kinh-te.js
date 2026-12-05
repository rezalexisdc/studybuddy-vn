// Địa lí 12, chương 3: Thực hành tính toán với số liệu kinh tế và chọn biểu đồ.
export default {
  title: "Thực hành: tính toán với số liệu kinh tế và chọn biểu đồ",
  goals: [
    "Thuộc và dùng đúng các công thức: tỉ trọng, tốc độ tăng trưởng, số lần tăng, cán cân xuất nhập khẩu, năng suất, bình quân đầu người.",
    "Đổi đúng đơn vị và làm tròn đúng yêu cầu của câu trả lời ngắn.",
    "Chọn được dạng biểu đồ thích hợp dựa vào từ khoá của đề bài.",
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải học bài này?" },
    {
      type: "text",
      text: "Phần III của đề thi có 6 câu trả lời ngắn, hầu hết là tính toán từ số liệu cho sẵn. Nhiều ý đúng/sai ở phần II cũng cần bấm máy. Công thức đều đơn giản, điểm mất thường do nhầm đơn vị hoặc làm tròn sai. Hãy làm theo ba bước: viết công thức, thay số kèm đơn vị, làm tròn theo yêu cầu.",
    },
    { type: "heading", text: "Bảng công thức" },
    {
      type: "table",
      table: {
        head: ["Đại lượng", "Công thức", "Đơn vị"],
        rows: [
          ["Tỉ trọng (cơ cấu)", "Giá trị bộ phận : tổng × 100", "%"],
          ["Tốc độ tăng trưởng", "Giá trị năm sau : giá trị năm gốc × 100", "% (năm gốc = 100%)"],
          ["Số lần tăng", "Giá trị năm sau : giá trị năm gốc", "lần"],
          ["Cán cân xuất nhập khẩu", "Xuất khẩu - nhập khẩu", "tỉ USD"],
          ["Tổng kim ngạch", "Xuất khẩu + nhập khẩu", "tỉ USD"],
          ["Tỉ lệ xuất khẩu so với nhập khẩu", "Xuất khẩu : nhập khẩu × 100", "%"],
          ["Năng suất", "Sản lượng : diện tích", "tấn/ha hoặc tạ/ha"],
          ["Bình quân đầu người", "Tổng sản lượng (hoặc GDP) : số dân", "kg/người, USD/người"],
          ["Giá trị trung bình", "Tổng giá trị : số đối tượng", "tuỳ đề"],
        ],
      },
    },
    {
      type: "key",
      title: "Ba lỗi hay gặp",
      text: "Một: quên đổi đơn vị (1 tấn = 10 tạ = 1 000 kg; 1 tỉ USD = 1 000 triệu USD). Hai: nhầm tốc độ tăng trưởng với phần tăng thêm (175% nghĩa là tăng thêm 75%). Ba: làm tròn sai chỗ; đề yêu cầu một chữ số thập phân thì 12,35 ghi là 12,4.",
    },
    { type: "heading", text: "Tỉ trọng" },
    {
      type: "example",
      q: "Năm 2023, tổng sản phẩm của một tỉnh là 800,0 nghìn tỉ đồng, gồm: nông, lâm, thuỷ sản 98,6; công nghiệp, xây dựng 310,2; dịch vụ 391,2 nghìn tỉ đồng (số liệu giả định). Tính cơ cấu tổng sản phẩm theo ba khu vực, làm tròn đến một chữ số thập phân.",
      steps: [
        "Công thức: tỉ trọng = giá trị bộ phận : tổng × 100.",
        "Nông, lâm, thuỷ sản: 98,6 : 800,0 × 100 ≈ 12,3%.",
        "Công nghiệp, xây dựng: 310,2 : 800,0 × 100 ≈ 38,8%.",
        "Dịch vụ: 391,2 : 800,0 × 100 = 48,9%.",
        "Kiểm tra: 12,3 + 38,8 + 48,9 = 100,0. Dịch vụ chiếm tỉ trọng lớn nhất.",
      ],
    },
    { type: "heading", text: "Tốc độ tăng trưởng và số lần tăng" },
    {
      type: "example",
      q: "Sản lượng thuỷ sản của một quốc gia qua các năm (số liệu giả định): năm 2010 là 5,2 triệu tấn; năm 2015 là 6,6 triệu tấn; năm 2023 là 9,1 triệu tấn. Lấy năm 2010 = 100%, tính tốc độ tăng trưởng các năm, làm tròn đến một chữ số thập phân.",
      steps: [
        "Công thức: tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100. Năm gốc 2010 = 100%.",
        "Năm 2015: 6,6 : 5,2 × 100 ≈ 126,9%.",
        "Năm 2023: 9,1 : 5,2 × 100 = 175,0%.",
        "Đọc kết quả: so với năm 2010, sản lượng năm 2023 tăng thêm 75,0%, tức là gấp 1,75 lần.",
      ],
    },
    { type: "heading", text: "Cán cân xuất nhập khẩu" },
    {
      type: "key",
      title: "Dấu của cán cân",
      text: "Cán cân dương (xuất khẩu lớn hơn nhập khẩu) là xuất siêu. Cán cân âm là nhập siêu, khi điền đáp án phải ghi cả dấu trừ, ví dụ -8,2.",
    },
    { type: "heading", text: "Năng suất và bình quân đầu người" },
    {
      type: "example",
      q: "Năm 2023, diện tích gieo trồng lúa của nước ta khoảng 7,12 triệu ha, sản lượng lúa khoảng 43,5 triệu tấn. Tính năng suất lúa theo tạ/ha, làm tròn đến một chữ số thập phân.",
      steps: [
        "Công thức: năng suất = sản lượng : diện tích.",
        "Thay số: 43,5 triệu tấn : 7,12 triệu ha ≈ 6,11 tấn/ha.",
        "Đổi đơn vị: 1 tấn = 10 tạ nên 6,11 tấn/ha = 61,1 tạ/ha.",
        "Vậy năng suất lúa khoảng 61,1 tạ/ha.",
      ],
    },
    {
      type: "example",
      q: "Một quốc gia có sản lượng lương thực 47,9 triệu tấn và số dân 100,3 triệu người (số liệu giả định). Tính sản lượng lương thực bình quân đầu người theo kg/người, làm tròn đến hàng đơn vị.",
      steps: [
        "Công thức: bình quân đầu người = sản lượng : số dân.",
        "Thay số: 47,9 triệu tấn : 100,3 triệu người ≈ 0,4776 tấn/người.",
        "Đổi đơn vị: 1 tấn = 1 000 kg nên 0,4776 tấn = 477,6 kg.",
        "Làm tròn đến hàng đơn vị: 478 kg/người.",
      ],
    },
    { type: "heading", text: "Chọn dạng biểu đồ" },
    {
      type: "table",
      table: {
        head: ["Từ khoá trong đề", "Biểu đồ thích hợp nhất"],
        rows: [
          ["Cơ cấu, tỉ trọng; 1 đến 3 năm", "Tròn"],
          ["Quy mô và cơ cấu; 2 đến 3 năm", "Tròn có bán kính khác nhau"],
          ["Chuyển dịch cơ cấu, thay đổi cơ cấu; từ 4 năm trở lên", "Miền"],
          ["Tốc độ tăng trưởng của nhiều đối tượng qua nhiều năm", "Đường"],
          ["Quy mô, sản lượng, giá trị, so sánh; tình hình phát triển", "Cột"],
          ["Hai đối tượng khác đơn vị (ví dụ diện tích và sản lượng)", "Kết hợp cột và đường"],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo chọn biểu đồ",
      text: "Đọc kĩ động từ trong câu hỏi. 'Cơ cấu' ít năm là tròn, nhiều năm là miền. 'Tốc độ tăng trưởng' là đường. 'Quy mô, giá trị, sản lượng' là cột. Có hai đơn vị khác nhau là kết hợp.",
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Một quốc gia có giá trị xuất khẩu 71,6 tỉ USD và nhập khẩu 79,8 tỉ USD (số liệu giả định). Cán cân xuất nhập khẩu của quốc gia này là bao nhiêu tỉ USD? (Làm tròn đến một chữ số thập phân.)",
      answer: "-8,2",
      steps: [
        "Cán cân = xuất khẩu - nhập khẩu.",
        "Thay số: 71,6 - 79,8 = -8,2.",
        "Kết quả âm nên quốc gia này nhập siêu. Đáp án: -8,2 tỉ USD.",
      ],
    },
    {
      kind: "short",
      q: "Doanh thu du lịch của một tỉnh năm 2015 là 355 tỉ đồng, năm 2023 là 678 tỉ đồng (số liệu giả định). Lấy năm 2015 = 100%, tốc độ tăng trưởng doanh thu du lịch năm 2023 là bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)",
      answer: "191",
      steps: [
        "Tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100.",
        "Thay số: 678 : 355 × 100 ≈ 190,99.",
        "Làm tròn đến hàng đơn vị: 191%.",
      ],
    },
    {
      kind: "short",
      q: "Năm 2023, một tỉnh có diện tích trồng lúa 152,4 nghìn ha, sản lượng lúa 925,7 nghìn tấn (số liệu giả định). Năng suất lúa của tỉnh là bao nhiêu tạ/ha? (Làm tròn đến một chữ số thập phân.)",
      answer: "60,7",
      steps: [
        "Năng suất = sản lượng : diện tích = 925,7 : 152,4 ≈ 6,074 tấn/ha.",
        "Đổi sang tạ: 6,074 × 10 = 60,74 tạ/ha.",
        "Làm tròn đến một chữ số thập phân: 60,7 tạ/ha.",
      ],
    },
    {
      kind: "choice",
      q: "Cho bảng số liệu cơ cấu giá trị sản xuất công nghiệp theo thành phần kinh tế của nước ta trong 6 năm khác nhau. Để thể hiện sự chuyển dịch cơ cấu, dạng biểu đồ nào thích hợp nhất?",
      options: ["Tròn.", "Cột.", "Miền.", "Đường."],
      answer: 2,
      explain: "Từ khoá là 'chuyển dịch cơ cấu' và số năm nhiều (từ 4 năm trở lên) nên chọn biểu đồ miền.",
    },
    {
      kind: "choice",
      q: "Cho bảng số liệu diện tích (nghìn ha) và sản lượng (nghìn tấn) cà phê của một vùng qua 5 năm. Để thể hiện diện tích và sản lượng cà phê, dạng biểu đồ nào thích hợp nhất?",
      options: ["Kết hợp cột và đường.", "Tròn.", "Miền.", "Cột chồng."],
      answer: 0,
      explain: "Hai đối tượng có đơn vị khác nhau (nghìn ha và nghìn tấn) qua nhiều năm nên dùng biểu đồ kết hợp: cột cho diện tích, đường cho sản lượng.",
    },
    {
      kind: "tf",
      q: "Cho bảng số liệu giá trị xuất khẩu và nhập khẩu hàng hoá của nước ta (số liệu làm tròn).",
      table: {
        head: ["Năm", "2015", "2020", "2023"],
        rows: [
          ["Xuất khẩu (tỉ USD)", "162,0", "282,6", "354,7"],
          ["Nhập khẩu (tỉ USD)", "165,8", "262,7", "326,4"],
        ],
      },
      statements: [
        {
          text: "Năm 2015 nước ta nhập siêu 3,8 tỉ USD.",
          answer: true,
          steps: ["Cán cân = xuất khẩu - nhập khẩu = 162,0 - 165,8 = -3,8 tỉ USD.", "Cán cân âm nên nước ta nhập siêu 3,8 tỉ USD. Ý này đúng."],
        },
        {
          text: "Tổng kim ngạch xuất nhập khẩu năm 2023 gấp hơn 2 lần năm 2015.",
          answer: true,
          steps: ["Tổng kim ngạch năm 2015: 162,0 + 165,8 = 327,8 tỉ USD.", "Tổng kim ngạch năm 2023: 354,7 + 326,4 = 681,1 tỉ USD.", "681,1 : 327,8 ≈ 2,08 lần, lớn hơn 2. Ý này đúng."],
        },
        {
          text: "Giai đoạn 2015 - 2023, nhập khẩu tăng nhanh hơn xuất khẩu.",
          answer: false,
          steps: ["Xuất khẩu: 354,7 : 162,0 ≈ 2,19 lần.", "Nhập khẩu: 326,4 : 165,8 ≈ 1,97 lần.", "Xuất khẩu tăng nhanh hơn nhập khẩu. Ý này sai."],
        },
        {
          text: "Biểu đồ tròn là dạng thích hợp nhất để thể hiện giá trị xuất khẩu và nhập khẩu qua ba năm trên.",
          answer: false,
          explain: "Thể hiện giá trị (quy mô) của hai đối tượng qua các năm thì dùng biểu đồ cột. Biểu đồ tròn dùng cho cơ cấu.",
        },
      ],
    },
  ],
};

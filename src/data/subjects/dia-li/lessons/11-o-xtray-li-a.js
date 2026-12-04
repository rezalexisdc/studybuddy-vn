// Địa lí 11: Thực hành, kinh tế Ô-xtrây-li-a qua bảng số liệu. Mọi bảng số liệu trong bài là số liệu giả định.
import { barChart, pieChart } from "../charts.js";

export default {
  title: "Thực hành: kinh tế Ô-xtrây-li-a qua bảng số liệu",
  goals: [
    "Nêu được những nét chính về kinh tế Ô-xtrây-li-a để làm cơ sở nhận xét số liệu.",
    "Tính được GDP bình quân đầu người, cán cân xuất nhập khẩu, tốc độ tăng trưởng và cơ cấu xuất khẩu.",
    "Chọn được dạng biểu đồ thích hợp và rút ra nhận xét từ kết quả tính.",
  ],
  blocks: [
    { type: "heading", text: "Vài nét về kinh tế Ô-xtrây-li-a" },
    {
      type: "list",
      items: [
        "Ô-xtrây-li-a là quốc gia chiếm trọn một lục địa, diện tích khoảng 7,7 triệu km² nhưng dân số chỉ khoảng 27 triệu người (số liệu làm tròn). Dân cư tập trung ở ven biển phía đông và đông nam (Xít-ni, Men-bơn).",
        "Đây là nước có nền kinh tế phát triển, GDP bình quân đầu người cao. Dịch vụ chiếm tỉ trọng lớn nhất trong GDP (tài chính, giáo dục, du lịch...).",
        "Giàu khoáng sản: quặng sắt, than, khí tự nhiên, vàng, bô-xít. Ô-xtrây-li-a là nước xuất khẩu quặng sắt hàng đầu thế giới.",
        "Nông nghiệp hiện đại, quy mô lớn, hướng ra xuất khẩu: lúa mì, thịt bò, len cừu, sữa.",
        "Bạn hàng chủ yếu là các nước châu Á - Thái Bình Dương.",
      ],
    },
    {
      type: "key",
      title: "Bốn công thức dùng trong bài",
      text: "GDP bình quân đầu người = GDP : số dân. Cán cân xuất nhập khẩu = xuất khẩu − nhập khẩu (dương: xuất siêu, âm: nhập siêu). Tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100 (%). Tỉ trọng = giá trị thành phần : tổng × 100 (%).",
    },
    { type: "heading", text: "Bảng số liệu dùng cho cả bài" },
    {
      type: "table",
      table: {
        head: ["Năm", "2010", "2015", "2020", "2023"],
        rows: [
          ["GDP (tỉ USD)", "1 150", "1 250", "1 360", "1 720"],
          ["Dân số (triệu người)", "22,0", "23,8", "25,6", "26,6"],
          ["Xuất khẩu (tỉ USD)", "210", "190", "250", "370"],
          ["Nhập khẩu (tỉ USD)", "200", "210", "220", "290"],
        ],
      },
    },
    {
      type: "text",
      text: "Bảng trên là số liệu giả định về kinh tế Ô-xtrây-li-a, chỉ dùng để luyện kĩ năng tính toán và nhận xét.",
    },
    {
      type: "example",
      q: "Tính GDP bình quân đầu người năm 2010 và năm 2023 (đơn vị nghìn USD/người, làm tròn đến một chữ số thập phân). Tính tốc độ tăng GDP năm 2023 so với 2010.",
      steps: [
        "Tỉ USD chia triệu người ra nghìn USD/người, nên chia thẳng.",
        "Năm 2010: 1 150 : 22,0 ≈ 52,27, làm tròn 52,3 nghìn USD/người.",
        "Năm 2023: 1 720 : 26,6 ≈ 64,66, làm tròn 64,7 nghìn USD/người.",
        "Tốc độ tăng GDP: 1 720 : 1 150 × 100 ≈ 149,6%, tức là GDP tăng khoảng 49,6%.",
        "Nhận xét: GDP tăng nhanh hơn dân số nên GDP bình quân đầu người tăng; mức sống người dân cao.",
      ],
    },
    {
      type: "example",
      q: "Tính cán cân xuất nhập khẩu từng năm. Năm nào nhập siêu? Vẽ biểu đồ phù hợp để so sánh xuất khẩu và nhập khẩu.",
      steps: [
        "2010: 210 − 200 = 10 tỉ USD (xuất siêu).",
        "2015: 190 − 210 = −20 tỉ USD (nhập siêu).",
        "2020: 250 − 220 = 30 tỉ USD; 2023: 370 − 290 = 80 tỉ USD (xuất siêu).",
        {
          text: "Để so sánh hai đại lượng cùng đơn vị qua các năm, dùng biểu đồ cột ghép. Chỉ năm 2015 cột nhập khẩu cao hơn cột xuất khẩu.",
          figure: barChart({
            unit: "Tỉ USD",
            labels: ["2010", "2015", "2020", "2023"],
            series: [
              { name: "Xuất khẩu", values: [210, 190, 250, 370] },
              { name: "Nhập khẩu", values: [200, 210, 220, 290] },
            ],
            max: 400,
            step: 100,
          }),
        },
        "Nhận xét: xuất khẩu tăng mạnh nhất giai đoạn 2020 - 2023, phần lớn nhờ khoáng sản. Năm 2015 nhập siêu có thể do giá khoáng sản thế giới giảm.",
      ],
    },
    {
      type: "example",
      q: "Năm 2023, cơ cấu giá trị xuất khẩu (370 tỉ USD) gồm: quặng sắt 92,5; than và khí tự nhiên 129,5; nông sản 59,2; hàng khác 88,8 tỉ USD. Tính tỉ trọng từng nhóm hàng.",
      table: {
        head: ["Nhóm hàng", "Giá trị (tỉ USD)"],
        rows: [
          ["Quặng sắt", "92,5"],
          ["Than và khí tự nhiên", "129,5"],
          ["Nông sản", "59,2"],
          ["Hàng khác", "88,8"],
        ],
      },
      steps: [
        "Quặng sắt: 92,5 : 370 × 100 = 25%.",
        "Than và khí tự nhiên: 129,5 : 370 × 100 = 35%.",
        "Nông sản: 59,2 : 370 × 100 = 16%; hàng khác: 88,8 : 370 × 100 = 24%.",
        {
          text: "Kiểm tra: 25 + 35 + 16 + 24 = 100%. Thể hiện cơ cấu một năm nên dùng biểu đồ tròn.",
          figure: pieChart({
            title: "Xuất khẩu 2023 (%)",
            parts: [
              { name: "Than, khí", value: 35 },
              { name: "Quặng sắt", value: 25 },
              { name: "Hàng khác", value: 24 },
              { name: "Nông sản", value: 16 },
            ],
          }),
        },
        "Nhận xét: khoáng sản (quặng sắt, than, khí) chiếm 60% giá trị xuất khẩu. Kinh tế Ô-xtrây-li-a phụ thuộc nhiều vào giá khoáng sản thế giới.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Dựa vào bảng số liệu của bài, GDP bình quân đầu người của Ô-xtrây-li-a năm 2020 là bao nhiêu nghìn USD/người? (Làm tròn đến một chữ số thập phân.)",
      answer: "53,1",
      steps: [
        "GDP bình quân đầu người = GDP : số dân.",
        "Năm 2020: 1 360 tỉ USD : 25,6 triệu người.",
        "1 360 : 25,6 = 53,125.",
        "Làm tròn: 53,1 nghìn USD/người.",
      ],
    },
    {
      kind: "short",
      q: "Dựa vào bảng số liệu của bài, giá trị xuất khẩu năm 2023 tăng bao nhiêu phần trăm so với năm 2015? (Làm tròn đến một chữ số thập phân.)",
      answer: "94,7",
      steps: [
        "Mức tăng = 370 − 190 = 180 tỉ USD.",
        "Tỉ lệ tăng = 180 : 190 × 100 ≈ 94,74.",
        "Làm tròn: tăng 94,7%.",
      ],
    },
    {
      kind: "tf",
      q: "Dựa vào bảng số liệu của bài và kết quả tính cơ cấu xuất khẩu năm 2023, xét các nhận định sau.",
      statements: [
        {
          text: "Năm 2015, Ô-xtrây-li-a nhập siêu 20 tỉ USD.",
          answer: true,
          steps: ["Cán cân năm 2015 = 190 − 210 = −20 tỉ USD.", "Âm nghĩa là nhập siêu 20 tỉ USD. Nhận định đúng."],
        },
        {
          text: "Năm 2023, khoáng sản (quặng sắt, than, khí tự nhiên) chiếm 60% giá trị xuất khẩu.",
          answer: true,
          steps: ["Quặng sắt 25%, than và khí tự nhiên 35%.", "25 + 35 = 60%. Nhận định đúng."],
        },
        {
          text: "GDP năm 2023 gấp 1,6 lần năm 2010.",
          answer: false,
          steps: ["1 720 : 1 150 ≈ 1,50.", "GDP chỉ gấp khoảng 1,5 lần. Nhận định sai."],
        },
        {
          text: "Từ năm 2010 đến năm 2023, dân số tăng hơn 25%.",
          answer: false,
          steps: ["Mức tăng = 26,6 − 22,0 = 4,6 triệu người.", "4,6 : 22,0 × 100 ≈ 20,9%.", "Dân số tăng khoảng 20,9%, chưa tới 25%. Nhận định sai."],
        },
      ],
    },
    {
      kind: "choice",
      q: "Để thể hiện cơ cấu giá trị xuất khẩu của Ô-xtrây-li-a năm 2023, biểu đồ thích hợp nhất là",
      options: ["biểu đồ đường", "biểu đồ tròn", "biểu đồ miền", "biểu đồ cột ghép"],
      answer: 1,
      explain: "Cơ cấu (tỉ trọng các thành phần trong một tổng) của một năm nên dùng biểu đồ tròn. Biểu đồ miền dùng cho cơ cấu qua nhiều năm (thường từ 4 năm trở lên).",
    },
    {
      kind: "choice",
      q: "Để thể hiện GDP và dân số của Ô-xtrây-li-a giai đoạn 2010 - 2023, biểu đồ thích hợp nhất là",
      options: ["biểu đồ tròn", "biểu đồ miền", "biểu đồ cột chồng", "biểu đồ kết hợp cột và đường"],
      answer: 3,
      explain: "GDP (tỉ USD) và dân số (triệu người) là hai đại lượng khác đơn vị, thể hiện qua nhiều năm, nên dùng biểu đồ kết hợp: cột cho một đại lượng, đường cho đại lượng kia, mỗi đại lượng một trục.",
    },
    {
      kind: "choice",
      q: "Mặt hàng xuất khẩu mà Ô-xtrây-li-a thuộc nhóm dẫn đầu thế giới là",
      options: ["quặng sắt", "lúa gạo", "cà phê", "ô tô"],
      answer: 0,
      explain: "Ô-xtrây-li-a có trữ lượng quặng sắt lớn, là nước xuất khẩu quặng sắt hàng đầu thế giới, chủ yếu sang các nước châu Á.",
    },
  ],
};

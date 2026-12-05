// Địa lí 10, chương 9: Cơ cấu kinh tế, GDP và GNI. Số liệu các nước trong bài là số liệu giả định.
import { pieChart } from "../charts.js";

export default {
  title: "Cơ cấu kinh tế, GDP và GNI",
  goals: [
    "Trình bày được khái niệm cơ cấu kinh tế và ba loại cơ cấu: theo ngành, theo thành phần, theo lãnh thổ.",
    "Phân biệt được GDP và GNI.",
    "Tính được GDP, GNI bình quân đầu người và cơ cấu GDP theo ngành.",
  ],
  blocks: [
    { type: "heading", text: "Cơ cấu kinh tế" },
    {
      type: "text",
      text: "Cơ cấu kinh tế là tổng thể các ngành, các lĩnh vực, các bộ phận kinh tế có quan hệ hữu cơ với nhau. Người ta thường xét ba loại cơ cấu.",
    },
    {
      type: "list",
      items: [
        "Cơ cấu ngành: gồm ba khu vực là nông - lâm - thuỷ sản (khu vực I), công nghiệp - xây dựng (khu vực II) và dịch vụ (khu vực III). Đây là loại quan trọng nhất, phản ánh trình độ phát triển.",
        "Cơ cấu thành phần kinh tế: kinh tế nhà nước, kinh tế ngoài nhà nước, khu vực có vốn đầu tư nước ngoài.",
        "Cơ cấu lãnh thổ: sự phân bố sản xuất theo vùng, gắn với thế mạnh của từng nơi.",
        "Nước phát triển: dịch vụ chiếm tỉ trọng cao nhất, nông nghiệp rất thấp. Nước đang phát triển đang chuyển dịch theo hướng giảm khu vực I, tăng khu vực II và III.",
      ],
    },
    { type: "heading", text: "GDP và GNI" },
    {
      type: "key",
      title: "Hai thước đo",
      text: "GDP (tổng sản phẩm trong nước) là tổng giá trị sản phẩm và dịch vụ cuối cùng được tạo ra bên trong lãnh thổ một nước trong một năm, bất kể ai làm ra. GNI (tổng thu nhập quốc gia) = GDP + thu nhập của công dân nước đó từ nước ngoài chuyển về − thu nhập của người nước ngoài chuyển ra khỏi nước đó.",
    },
    {
      type: "list",
      items: [
        "GDP phản ánh quy mô nền kinh tế trong lãnh thổ. GNI phản ánh thu nhập thực của người dân một nước.",
        "Nước thu hút nhiều vốn nước ngoài thường có GNI nhỏ hơn GDP, vì lợi nhuận của nhà đầu tư nước ngoài được chuyển về nước họ.",
        "Nước đầu tư ra nước ngoài nhiều thường có GNI lớn hơn GDP.",
        "GDP bình quân đầu người = GDP : số dân. GNI bình quân đầu người = GNI : số dân. Hai chỉ số này dùng để so sánh mức sống giữa các nước.",
      ],
    },
    {
      type: "example",
      q: "Năm 2023, nước X có GDP 450 tỉ USD, số dân 90 triệu người. Thu nhập thuần từ nước ngoài là −18 tỉ USD (số liệu giả định). Tính GDP và GNI bình quân đầu người.",
      steps: [
        "GDP bình quân đầu người = 450 tỉ USD : 90 triệu người = 450 000 triệu : 90 triệu = 5 000 USD/người.",
        "GNI = 450 + (−18) = 432 tỉ USD.",
        "GNI bình quân đầu người = 432 000 triệu : 90 triệu = 4 800 USD/người.",
        "GNI nhỏ hơn GDP: nước X có nhiều vốn nước ngoài, lợi nhuận chuyển ra nhiều hơn thu nhập chuyển về.",
      ],
    },
    {
      type: "example",
      q: "GDP của nước Y là 600 tỉ USD, gồm: nông - lâm - thuỷ sản 84 tỉ, công nghiệp - xây dựng 228 tỉ, dịch vụ 288 tỉ (số liệu giả định). Tính cơ cấu GDP theo ngành.",
      steps: [
        "Nông - lâm - thuỷ sản: 84 : 600 × 100 = 14%.",
        "Công nghiệp - xây dựng: 228 : 600 × 100 = 38%.",
        "Dịch vụ: 288 : 600 × 100 = 48%.",
        "Kiểm tra: 14 + 38 + 48 = 100%. Dịch vụ lớn nhất, nông nghiệp còn khá cao: đây là cơ cấu của một nước đang phát triển.",
        {
          text: "Biểu đồ tròn là dạng phù hợp nhất để thể hiện cơ cấu một năm.",
          figure: pieChart({
            title: "Cơ cấu GDP nước Y",
            parts: [
              { name: "Nông - lâm - thuỷ sản", value: 14 },
              { name: "Công nghiệp - xây dựng", value: 38 },
              { name: "Dịch vụ", value: 48 },
            ],
          }),
        },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Một nước có GNI lớn hơn GDP thường là nước",
      options: [
        "có nhiều lao động sang nước ngoài làm việc nhưng không gửi tiền về.",
        "có nhiều vốn đầu tư ra nước ngoài, thu lợi nhuận chuyển về.",
        "nhận rất nhiều vốn đầu tư trực tiếp từ nước ngoài.",
        "có tỉ trọng nông nghiệp trong GDP cao.",
      ],
      answer: 1,
      explain: "GNI = GDP + thu nhập thuần từ nước ngoài. Nước đầu tư ra ngoài nhiều sẽ nhận lợi nhuận chuyển về, nên thu nhập thuần dương và GNI lớn hơn GDP.",
    },
    {
      kind: "short",
      q: "Một nước có GDP 360 tỉ USD và số dân 75 triệu người (số liệu giả định). GDP bình quân đầu người là bao nhiêu USD/người? (Làm tròn đến hàng đơn vị.)",
      answer: "4800",
      steps: ["Đổi: 360 tỉ USD = 360 000 triệu USD.", "GDP bình quân = 360 000 : 75 = 4 800.", "Đáp số: 4 800 USD/người."],
    },
    {
      kind: "short",
      q: "GDP của một nước là 450 tỉ USD, trong đó nông - lâm - thuỷ sản đóng góp 54 tỉ USD (số liệu giả định). Tỉ trọng nông - lâm - thuỷ sản trong GDP là bao nhiêu %? (Làm tròn đến hàng đơn vị.)",
      answer: "12",
      steps: ["Tỉ trọng = 54 : 450 × 100.", "54 : 450 = 0,12.", "Đáp số: 12%."],
    },
    {
      kind: "choice",
      q: "Xu hướng chuyển dịch cơ cấu ngành kinh tế ở các nước đang phát triển hiện nay là",
      options: [
        "tăng tỉ trọng khu vực I, giảm khu vực II và III.",
        "giảm tỉ trọng khu vực II, tăng khu vực I.",
        "giữ nguyên tỉ trọng của cả ba khu vực.",
        "giảm tỉ trọng khu vực I, tăng tỉ trọng khu vực II và III.",
      ],
      answer: 3,
      explain: "Quá trình công nghiệp hoá, hiện đại hoá làm nông - lâm - thuỷ sản giảm tỉ trọng, còn công nghiệp - xây dựng và dịch vụ tăng.",
    },
    {
      kind: "tf",
      q: "Nước Z có GDP 240 tỉ USD, GNI 252 tỉ USD, số dân 30 triệu người (số liệu giả định). Xét các nhận định sau.",
      statements: [
        {
          text: "GNI bình quân đầu người của nước Z thấp hơn GDP bình quân đầu người.",
          answer: false,
          steps: ["GNI bình quân = 252 000 : 30 = 8 400 USD/người.", "8 400 lớn hơn 8 000.", "Nhận định sai."],
        },
        {
          text: "GDP bình quân đầu người của nước Z là 8 000 USD/người.",
          answer: true,
          steps: ["240 tỉ USD = 240 000 triệu USD.", "240 000 : 30 = 8 000 USD/người.", "Nhận định đúng."],
        },
        {
          text: "GDP tính cả giá trị do công dân nước Z tạo ra khi làm việc ở nước ngoài.",
          answer: false,
          explain: "GDP chỉ tính giá trị tạo ra trong lãnh thổ nước Z. Thu nhập của công dân nước Z ở nước ngoài được tính vào GNI.",
        },
        {
          text: "Thu nhập thuần từ nước ngoài của nước Z là 12 tỉ USD.",
          answer: true,
          steps: ["Thu nhập thuần = GNI − GDP.", "252 − 240 = 12 tỉ USD.", "Nhận định đúng."],
        },
      ],
    },
  ],
};

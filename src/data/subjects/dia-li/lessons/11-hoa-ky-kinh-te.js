// Địa lí 11: Hoa Kỳ, kinh tế.
import { pieChart } from "../charts.js";

export default {
  title: "Hoa Kỳ: kinh tế",
  goals: [
    "Chứng minh được Hoa Kỳ là nền kinh tế lớn hàng đầu thế giới và giải thích nguyên nhân.",
    "Trình bày được đặc điểm các ngành dịch vụ, công nghiệp, nông nghiệp và sự phân bố của chúng.",
    "Tính được cơ cấu GDP, cán cân thương mại, GDP bình quân đầu người từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Quy mô và đặc điểm chung" },
    {
      type: "list",
      items: [
        "Hoa Kỳ có GDP lớn nhất thế giới trong nhiều thập kỉ, chiếm khoảng một phần tư GDP toàn cầu (số liệu làm tròn).",
        "Kinh tế thị trường điển hình, mức độ cạnh tranh cao; nhiều công ty xuyên quốc gia lớn nhất thế giới có trụ sở ở Hoa Kỳ.",
        "Đồng đô la Mỹ (USD) được dùng rộng rãi trong thanh toán và dự trữ quốc tế.",
        "Dịch vụ chiếm khoảng 80% GDP; nông nghiệp chỉ chiếm khoảng 1% nhưng vẫn rất hiện đại và sản lượng lớn.",
      ],
    },
    {
      type: "key",
      title: "Vì sao kinh tế Hoa Kỳ phát triển mạnh?",
      text: "Lãnh thổ rộng, tài nguyên phong phú; lao động dồi dào, nhiều người nhập cư có trình độ; đầu tư lớn cho khoa học, công nghệ và giáo dục; thị trường trong nước rộng lớn; ít bị chiến tranh tàn phá trên lãnh thổ chính.",
    },
    { type: "heading", text: "Các ngành kinh tế" },
    {
      type: "table",
      table: {
        head: ["Ngành", "Đặc điểm nổi bật"],
        rows: [
          ["Dịch vụ", "Tài chính - ngân hàng, bảo hiểm, thương mại, giao thông vận tải, thông tin liên lạc, du lịch đều rất phát triển. Hoa Kỳ là một trong những nước có giá trị ngoại thương lớn nhất thế giới, thường nhập siêu"],
          ["Công nghiệp", "Đứng hàng đầu thế giới về công nghiệp hàng không - vũ trụ, điện tử, công nghệ thông tin, hoá dầu, ô tô. Tỉ trọng công nghiệp trong GDP giảm dần"],
          ["Nông nghiệp", "Sản xuất quy mô lớn, cơ giới hoá và công nghệ cao. Hình thức tổ chức chủ yếu là trang trại. Hoa Kỳ là nước xuất khẩu nông sản hàng đầu (ngô, đậu tương, lúa mì, thịt)"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Phân bố công nghiệp: trước đây tập trung ở Đông Bắc và vùng Ngũ Hồ với các ngành truyền thống (luyện kim, đóng tàu, dệt). Nay mở rộng xuống phía Nam và ven Thái Bình Dương với các ngành hiện đại (hàng không - vũ trụ, điện tử, công nghệ thông tin).",
        "Phân bố nông nghiệp: trước đây theo các \"vành đai\" chuyên canh; nay đa canh hơn, hình thành các vùng sản xuất nhiều loại nông sản. Lúa mì, chăn nuôi bò ở các đồng bằng phía bắc vùng Trung tâm; ngô, đậu tương ở phía nam vùng Ngũ Hồ; bông, lúa gạo, cây ăn quả cận nhiệt ở phía nam.",
      ],
    },
    {
      type: "example",
      q: "Năm 2023, GDP của một quốc gia là 25 nghìn tỉ USD: nông - lâm - thuỷ sản 0,25; công nghiệp - xây dựng 4,75; dịch vụ 20,0 nghìn tỉ USD (số liệu giả định). Tính cơ cấu GDP và nhận xét.",
      table: {
        head: ["Khu vực", "Giá trị (nghìn tỉ USD)"],
        rows: [
          ["Nông - lâm - thuỷ sản", "0,25"],
          ["Công nghiệp - xây dựng", "4,75"],
          ["Dịch vụ", "20,0"],
          ["Tổng", "25,0"],
        ],
      },
      steps: [
        "Tỉ trọng mỗi khu vực = giá trị khu vực : tổng GDP × 100.",
        "Nông - lâm - thuỷ sản: 0,25 : 25 × 100 = 1%.",
        "Công nghiệp - xây dựng: 4,75 : 25 × 100 = 19%.",
        "Dịch vụ: 20 : 25 × 100 = 80%. Kiểm tra: 1 + 19 + 80 = 100%.",
        {
          text: "Vẽ biểu đồ tròn. Nhận xét: dịch vụ chiếm phần lớn, nông nghiệp rất nhỏ. Đây là cơ cấu của nền kinh tế phát triển cao, giống Hoa Kỳ.",
          figure: pieChart({
            title: "Cơ cấu GDP (%)",
            parts: [
              { name: "Dịch vụ", value: 80 },
              { name: "Công nghiệp - xây dựng", value: 19 },
              { name: "Nông - lâm - thuỷ sản", value: 1 },
            ],
          }),
        },
      ],
    },
    {
      type: "example",
      q: "Năm 2023, một quốc gia có giá trị xuất khẩu 2 050 tỉ USD và nhập khẩu 3 150 tỉ USD (số liệu giả định). Tính cán cân thương mại và tổng giá trị xuất nhập khẩu.",
      steps: [
        "Cán cân thương mại = xuất khẩu − nhập khẩu = 2 050 − 3 150 = −1 100 tỉ USD.",
        "Cán cân âm nên quốc gia nhập siêu 1 100 tỉ USD.",
        "Tổng giá trị xuất nhập khẩu = 2 050 + 3 150 = 5 200 tỉ USD.",
        "Ghi nhớ: Hoa Kỳ có ngoại thương rất lớn và nhiều năm liền nhập siêu, vì nhu cầu tiêu dùng trong nước rất cao.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Khu vực kinh tế chiếm tỉ trọng lớn nhất trong GDP của Hoa Kỳ là",
      options: ["nông nghiệp", "công nghiệp khai khoáng", "dịch vụ", "xây dựng"],
      answer: 2,
      explain: "Dịch vụ chiếm khoảng 80% GDP của Hoa Kỳ, phản ánh trình độ phát triển rất cao.",
    },
    {
      kind: "choice",
      q: "Trong những thập kỉ gần đây, sản xuất công nghiệp Hoa Kỳ mở rộng mạnh xuống",
      options: ["phía Nam và ven Thái Bình Dương", "vùng Đông Bắc", "quanh vùng Ngũ Hồ", "bán đảo A-lát-xca"],
      answer: 0,
      explain: "Các ngành hiện đại như hàng không - vũ trụ, điện tử, công nghệ thông tin phát triển mạnh ở phía Nam và ven Thái Bình Dương.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về kinh tế Hoa Kỳ.",
      statements: [
        { text: "Hình thức tổ chức sản xuất nông nghiệp chủ yếu của Hoa Kỳ là trang trại.", answer: true, explain: "Trang trại quy mô lớn, cơ giới hoá cao là hình thức chủ yếu." },
        { text: "Nông nghiệp chiếm tỉ trọng nhỏ trong GDP nên Hoa Kỳ phải nhập khẩu phần lớn lương thực.", answer: false, explain: "Dù chỉ chiếm khoảng 1% GDP, nông nghiệp Hoa Kỳ năng suất rất cao; Hoa Kỳ là nước xuất khẩu nông sản hàng đầu." },
        { text: "Các ngành công nghiệp truyền thống như luyện kim, dệt tập trung nhiều ở Đông Bắc và vùng Ngũ Hồ.", answer: true, explain: "Đây là vùng công nghiệp hình thành sớm nhất, gần nguồn than, sắt và các cảng." },
        { text: "Hoa Kỳ luôn xuất siêu trong nhiều năm gần đây.", answer: false, explain: "Hoa Kỳ nhiều năm liền nhập siêu do nhu cầu tiêu dùng trong nước rất lớn." },
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có GDP 27,4 nghìn tỉ USD và dân số 335 triệu người (số liệu giả định). GDP bình quân đầu người là bao nhiêu nghìn USD/người? (Làm tròn đến hàng đơn vị.)",
      answer: "82",
      steps: [
        "GDP bình quân đầu người = GDP : số dân.",
        "Đổi đơn vị: 27,4 nghìn tỉ USD = 27 400 tỉ USD = 27 400 000 triệu USD.",
        "27 400 000 : 335 ≈ 81 791 USD/người.",
        "Đổi sang nghìn USD và làm tròn: khoảng 82 nghìn USD/người.",
      ],
    },
    {
      kind: "short",
      q: "Năm 2023, sản lượng ngô của một quốc gia là 380 triệu tấn, sản lượng ngô thế giới là 1 200 triệu tấn (số liệu giả định). Quốc gia đó chiếm bao nhiêu phần trăm sản lượng ngô thế giới? (Làm tròn đến một chữ số thập phân.)",
      answer: "31,7",
      steps: [
        "Tỉ trọng = sản lượng của quốc gia : sản lượng thế giới × 100.",
        "380 : 1 200 × 100 ≈ 31,67.",
        "Làm tròn đến một chữ số thập phân: 31,7%.",
      ],
    },
  ],
};

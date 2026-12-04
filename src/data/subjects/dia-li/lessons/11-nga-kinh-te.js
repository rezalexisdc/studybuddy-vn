// Địa lí 11: Liên bang Nga, kinh tế.
import { barChart } from "../charts.js";

export default {
  title: "Liên bang Nga: kinh tế",
  goals: [
    "Trình bày được quá trình phát triển kinh tế của Liên bang Nga từ sau năm 1991.",
    "Nêu được đặc điểm và sự phân bố các ngành công nghiệp, nông nghiệp, dịch vụ.",
    "Tính được tỉ trọng, cán cân xuất nhập khẩu và tốc độ tăng trưởng từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Quá trình phát triển" },
    {
      type: "list",
      items: [
        "Trong thập niên 1990, sau khi Liên Xô tan rã, kinh tế Nga khủng hoảng: sản lượng giảm mạnh, lạm phát cao, đời sống khó khăn.",
        "Từ đầu những năm 2000, kinh tế phục hồi và tăng trưởng nhờ chính sách ổn định kinh tế và giá dầu khí tăng.",
        "Nga là nước có tiềm lực lớn về tài nguyên, công nghiệp quốc phòng, hàng không - vũ trụ và khoa học cơ bản.",
        "Hạn chế: kinh tế phụ thuộc nhiều vào xuất khẩu năng lượng, nguyên liệu; nhiều cơ sở công nghiệp cần đổi mới công nghệ; chịu tác động của các lệnh trừng phạt kinh tế.",
      ],
    },
    {
      type: "key",
      title: "Điểm mạnh và điểm yếu",
      text: "Điểm mạnh: tài nguyên năng lượng, khoáng sản, rừng, đất đai rất lớn; công nghiệp nặng và quốc phòng phát triển. Điểm yếu: phụ thuộc vào xuất khẩu dầu khí nên kinh tế dễ bị ảnh hưởng khi giá năng lượng thế giới thay đổi.",
    },
    { type: "heading", text: "Các ngành kinh tế" },
    {
      type: "table",
      table: {
        head: ["Ngành", "Đặc điểm nổi bật"],
        rows: [
          ["Công nghiệp", "Khai thác dầu mỏ, khí tự nhiên là ngành mũi nhọn, Nga thuộc nhóm nước khai thác và xuất khẩu dầu khí hàng đầu thế giới. Ngoài ra: điện, luyện kim, cơ khí, hoá chất, khai thác gỗ, công nghiệp quốc phòng, hàng không - vũ trụ"],
          ["Nông nghiệp", "Trồng lúa mì, củ cải đường, hướng dương; chăn nuôi bò, lợn, cừu. Nga là một trong những nước xuất khẩu lúa mì lớn nhất thế giới. Vùng trồng trọt chính ở đồng bằng Đông Âu, phía nam Tây Xi-bia (vùng đất đen)"],
          ["Dịch vụ", "Giao thông vận tải có đủ các loại hình; đường sắt xuyên Xi-bia nối phần châu Âu với Viễn Đông. Ngoại thương chủ yếu xuất khẩu năng lượng, kim loại, gỗ, lúa mì, vũ khí; nhập khẩu máy móc, hàng tiêu dùng"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Các trung tâm công nghiệp lớn tập trung ở đồng bằng Đông Âu (Mát-xcơ-va, Xanh Pê-téc-bua), vùng U-ran và dọc đường sắt xuyên Xi-bia.",
        "Nga đang khai thác vùng Viễn Đông và Bắc Cực, mở tuyến hàng hải phương Bắc để tăng giao thương với châu Á - Thái Bình Dương.",
      ],
    },
    {
      type: "example",
      q: "Năm 2023, một quốc gia có giá trị xuất khẩu 420 tỉ USD, trong đó dầu mỏ và khí tự nhiên đạt 252 tỉ USD; giá trị nhập khẩu 280 tỉ USD (số liệu giả định). Tính tỉ trọng dầu khí trong xuất khẩu và cán cân xuất nhập khẩu.",
      table: {
        head: ["Chỉ tiêu", "Giá trị (tỉ USD)"],
        rows: [
          ["Xuất khẩu", "420"],
          ["Trong đó: dầu mỏ, khí tự nhiên", "252"],
          ["Nhập khẩu", "280"],
        ],
      },
      steps: [
        "Tỉ trọng dầu khí = 252 : 420 × 100 = 60%.",
        "Cán cân xuất nhập khẩu = 420 − 280 = 140 tỉ USD.",
        "Cán cân dương: quốc gia xuất siêu 140 tỉ USD.",
        "Nhận xét: xuất siêu lớn nhưng hơn một nửa giá trị xuất khẩu đến từ dầu khí. Giá dầu khí giảm thì nguồn thu giảm mạnh.",
      ],
    },
    {
      type: "example",
      q: "Sản lượng lúa mì của một quốc gia năm 2015 là 61,0 triệu tấn, năm 2022 là 91,5 triệu tấn (số liệu giả định). Tính tốc độ tăng trưởng năm 2022 so với năm 2015 (lấy năm 2015 = 100%).",
      steps: [
        "Tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100.",
        "91,5 : 61,0 × 100 = 150%.",
        "Vậy sản lượng năm 2022 bằng 150% năm 2015, tức là tăng 50%.",
        {
          text: "Biểu đồ cột cho thấy sản lượng tăng rõ rệt. Đất đen màu mỡ và kĩ thuật canh tác tốt giúp lúa mì trở thành mặt hàng xuất khẩu quan trọng.",
          figure: barChart({ unit: "Triệu tấn", labels: ["2015", "2022"], series: [{ name: "Lúa mì", values: [61, 91.5] }], max: 100, step: 20 }),
        },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Tuyến đường sắt quan trọng nhất nối phần châu Âu với vùng Viễn Đông của Liên bang Nga là",
      options: ["đường sắt Bắc - Nam", "đường sắt xuyên Ca-na-đa", "đường sắt xuyên Xi-bia", "đường sắt ven Địa Trung Hải"],
      answer: 2,
      explain: "Đường sắt xuyên Xi-bia chạy từ phần châu Âu tới bờ Thái Bình Dương, là trục giao thông quan trọng nhất của Nga.",
    },
    {
      kind: "choice",
      q: "Nông sản nào sau đây Liên bang Nga thuộc nhóm nước xuất khẩu lớn nhất thế giới?",
      options: ["Lúa gạo", "Lúa mì", "Cà phê", "Cao su"],
      answer: 1,
      explain: "Vùng đất đen ở đồng bằng Đông Âu và nam Tây Xi-bia rất hợp với lúa mì. Lúa gạo, cà phê, cao su là cây nhiệt đới, không hợp khí hậu Nga.",
    },
    {
      kind: "choice",
      q: "Ngành công nghiệp mũi nhọn, mang lại nguồn ngoại tệ lớn nhất cho Liên bang Nga là",
      options: ["dệt may", "điện tử - tin học", "chế biến thực phẩm", "khai thác dầu mỏ và khí tự nhiên"],
      answer: 3,
      explain: "Nga có trữ lượng dầu khí rất lớn; dầu khí chiếm tỉ trọng cao trong giá trị xuất khẩu.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về kinh tế Liên bang Nga.",
      statements: [
        { text: "Trong thập niên 1990, kinh tế Nga lâm vào khủng hoảng.", answer: true, explain: "Sau khi Liên Xô tan rã, sản lượng giảm mạnh, lạm phát cao." },
        { text: "Kinh tế Nga hầu như không chịu ảnh hưởng khi giá dầu thế giới thay đổi.", answer: false, explain: "Dầu khí chiếm tỉ trọng lớn trong xuất khẩu nên giá dầu thay đổi ảnh hưởng mạnh đến kinh tế Nga." },
        { text: "Các trung tâm công nghiệp lớn tập trung ở đồng bằng Đông Âu và vùng U-ran.", answer: true, explain: "Đây là nơi đông dân, có lịch sử công nghiệp lâu đời và giàu khoáng sản (U-ran)." },
        { text: "Nga nhập khẩu chủ yếu là dầu mỏ và khí tự nhiên.", answer: false, explain: "Nga xuất khẩu dầu khí; nhập khẩu chủ yếu máy móc, thiết bị, hàng tiêu dùng." },
      ],
    },
    {
      kind: "short",
      q: "Năm 2022, một quốc gia xuất khẩu 480 tỉ USD hàng hoá, trong đó năng lượng chiếm 230,4 tỉ USD (số liệu giả định). Năng lượng chiếm bao nhiêu phần trăm giá trị xuất khẩu? (Làm tròn đến hàng đơn vị.)",
      answer: "48",
      steps: [
        "Tỉ trọng = giá trị năng lượng : tổng xuất khẩu × 100.",
        "230,4 : 480 = 0,48.",
        "0,48 × 100 = 48.",
        "Đáp số: 48%.",
      ],
    },
  ],
};

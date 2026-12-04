// Địa lí 11, chương 1: Sự khác biệt về trình độ phát triển của các nhóm nước. Bảng số liệu trong bài là số liệu giả định.
import { pieChart } from "../charts.js";

export default {
  title: "Sự khác biệt về trình độ phát triển của các nhóm nước",
  goals: [
    "Biết các chỉ tiêu dùng để phân biệt nước phát triển và nước đang phát triển: GNI bình quân đầu người, cơ cấu kinh tế, HDI.",
    "So sánh được sự khác biệt về kinh tế và xã hội giữa hai nhóm nước.",
    "Tính được thu nhập bình quân đầu người và tỉ trọng các ngành trong GDP.",
  ],
  blocks: [
    { type: "heading", text: "Hai nhóm nước" },
    {
      type: "text",
      text: "Thế giới có hơn 200 quốc gia và vùng lãnh thổ. Chúng khác nhau rất nhiều về trình độ phát triển. Người ta chia thành hai nhóm lớn: các nước phát triển và các nước đang phát triển.",
    },
    {
      type: "list",
      items: [
        "GNI bình quân đầu người (tổng thu nhập quốc gia chia cho số dân): cho biết mức thu nhập của người dân. Ngân hàng Thế giới dựa vào chỉ tiêu này để chia các nước thành 4 mức: thu nhập cao, trung bình cao, trung bình thấp và thấp.",
        "Cơ cấu kinh tế: tỉ trọng của nông nghiệp, công nghiệp và dịch vụ trong GDP.",
        "Chỉ số phát triển con người (HDI): gộp ba mặt là sức khoẻ (tuổi thọ), giáo dục (số năm đi học) và thu nhập. HDI có giá trị từ 0 đến 1, càng gần 1 càng tốt.",
      ],
    },
    {
      type: "key",
      title: "Các mức HDI",
      text: "Rất cao: từ 0,800 trở lên. Cao: từ 0,700 đến dưới 0,800. Trung bình: từ 0,550 đến dưới 0,700. Thấp: dưới 0,550. Các nước phát triển đều có HDI rất cao.",
    },
    { type: "heading", text: "Khác biệt về kinh tế" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Nước phát triển", "Nước đang phát triển"],
        rows: [
          ["GNI bình quân đầu người", "Cao", "Từ thấp đến trung bình cao"],
          ["Cơ cấu kinh tế", "Dịch vụ chiếm tỉ trọng rất lớn, nông nghiệp rất nhỏ", "Nông nghiệp còn khá lớn, đang tăng dần công nghiệp và dịch vụ"],
          ["Tốc độ tăng trưởng", "Thường chậm nhưng ổn định", "Thường nhanh hơn nhưng dễ biến động"],
          ["Khoa học, công nghệ", "Trình độ cao, đầu tư lớn cho nghiên cứu", "Còn hạn chế, phụ thuộc vào công nghệ nhập khẩu"],
        ],
      },
    },
    { type: "heading", text: "Khác biệt về xã hội" },
    {
      type: "list",
      items: [
        "Nước phát triển: dân số tăng chậm, nhiều nước già hoá dân số và thiếu lao động; tuổi thọ cao; giáo dục, y tế tốt.",
        "Nước đang phát triển: nhiều nước còn tăng dân số khá nhanh, cơ cấu dân số trẻ; tuổi thọ thấp hơn; còn nhiều vấn đề về việc làm, đói nghèo, y tế, giáo dục.",
        "Khoảng cách giữa hai nhóm đang thu hẹp ở một số nước, nhưng vẫn còn rất lớn ở các nước nghèo nhất.",
      ],
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: "Nước phát triển: thu nhập cao, dịch vụ chiếm ưu thế, HDI rất cao, dân số già. Nước đang phát triển: thu nhập thấp hơn, nông nghiệp còn quan trọng, HDI thấp hơn, dân số trẻ hơn. Việt Nam thuộc nhóm nước đang phát triển.",
    },
    {
      type: "example",
      q: "Dựa vào bảng số liệu (số liệu giả định), tính GDP bình quân đầu người của ba nước và cho biết nước nào có thu nhập cao nhất.",
      table: {
        head: ["Nước", "GDP (tỉ USD)", "Số dân (triệu người)"],
        rows: [
          ["A", "1 950", "60"],
          ["B", "480", "96"],
          ["C", "36", "24"],
        ],
      },
      steps: [
        "GDP bình quân đầu người = GDP : số dân. Tỉ USD chia triệu người thì được nghìn USD/người.",
        "Nước A: 1 950 : 60 = 32,5 nghìn USD, tức 32 500 USD/người.",
        "Nước B: 480 : 96 = 5 nghìn USD, tức 5 000 USD/người.",
        "Nước C: 36 : 24 = 1,5 nghìn USD, tức 1 500 USD/người.",
        "Nước A cao nhất, gấp 6,5 lần nước B và gần 22 lần nước C. A mang đặc điểm của nước phát triển.",
      ],
    },
    {
      type: "example",
      q: "GDP của nước A (1 950 tỉ USD) gồm: nông nghiệp 39 tỉ USD, công nghiệp 468 tỉ USD, dịch vụ 1 443 tỉ USD. Tính cơ cấu GDP của nước A và nhận xét.",
      steps: [
        "Tỉ trọng một ngành = giá trị của ngành : tổng GDP × 100.",
        "Nông nghiệp: 39 : 1 950 × 100 = 2%.",
        "Công nghiệp: 468 : 1 950 × 100 = 24%.",
        "Dịch vụ: 1 443 : 1 950 × 100 = 74%. Kiểm tra: 2 + 24 + 74 = 100%.",
        {
          text: "Nhận xét: dịch vụ chiếm gần ba phần tư, nông nghiệp chỉ 2%. Đây là cơ cấu kinh tế điển hình của nước phát triển.",
          figure: pieChart({
            title: "Cơ cấu GDP nước A",
            parts: [
              { name: "Nông nghiệp", value: 2 },
              { name: "Công nghiệp", value: 24 },
              { name: "Dịch vụ", value: 74 },
            ],
          }),
        },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Chỉ số phát triển con người (HDI) được tính dựa trên ba mặt nào?",
      options: [
        "Dân số, diện tích và tài nguyên",
        "Sức khoẻ (tuổi thọ), giáo dục và thu nhập",
        "Công nghiệp, nông nghiệp và dịch vụ",
        "Xuất khẩu, nhập khẩu và đầu tư",
      ],
      answer: 1,
      explain: "HDI gộp tuổi thọ trung bình (sức khoẻ), số năm đi học (giáo dục) và thu nhập bình quân đầu người.",
    },
    {
      kind: "choice",
      q: "Đặc điểm nổi bật trong cơ cấu kinh tế của các nước phát triển là",
      options: [
        "nông nghiệp chiếm tỉ trọng lớn nhất",
        "công nghiệp khai khoáng chiếm ưu thế",
        "ba ngành có tỉ trọng gần bằng nhau",
        "dịch vụ chiếm tỉ trọng rất lớn",
      ],
      answer: 3,
      explain: "Ở nước phát triển, dịch vụ thường chiếm khoảng ba phần tư GDP, còn nông nghiệp chỉ vài phần trăm.",
    },
    {
      kind: "choice",
      q: "Vấn đề dân số nổi bật ở nhiều nước phát triển hiện nay là",
      options: ["già hoá dân số", "bùng nổ dân số", "tỉ suất sinh rất cao", "cơ cấu dân số rất trẻ"],
      answer: 0,
      explain: "Tỉ suất sinh thấp và tuổi thọ cao làm tỉ lệ người già tăng, gây thiếu lao động và tăng chi phí phúc lợi.",
    },
    {
      kind: "tf",
      q: "Cho bảng số liệu về hai nước X và Y (số liệu giả định). Xét các nhận định sau.",
      table: {
        head: ["Chỉ tiêu", "Nước X", "Nước Y"],
        rows: [
          ["GNI bình quân đầu người (USD)", "52 000", "2 100"],
          ["HDI", "0,93", "0,58"],
          ["Tỉ trọng nông nghiệp trong GDP (%)", "1,5", "24"],
          ["Tuổi thọ trung bình (năm)", "82", "66"],
        ],
      },
      statements: [
        { text: "Nước X mang các đặc điểm của nước phát triển.", answer: true, explain: "Thu nhập cao, HDI rất cao (0,93), nông nghiệp chỉ 1,5% GDP, tuổi thọ cao." },
        { text: "HDI của nước Y thuộc mức trung bình.", answer: true, explain: "0,58 nằm trong khoảng từ 0,550 đến dưới 0,700, là mức trung bình." },
        {
          text: "GNI bình quân đầu người của X gấp khoảng 15 lần của Y.",
          answer: false,
          steps: ["52 000 : 2 100 ≈ 24,8.", "X gấp khoảng 25 lần Y, không phải 15 lần. Nhận định sai."],
        },
        { text: "Tuổi thọ trung bình của Y cao hơn của X.", answer: false, explain: "Y là 66 năm, X là 82 năm, nên Y thấp hơn X 16 năm." },
      ],
    },
    {
      kind: "short",
      q: "Một nước có GDP 1 296 tỉ USD và số dân 32 triệu người (số liệu giả định). GDP bình quân đầu người là bao nhiêu nghìn USD/người? (Làm tròn đến một chữ số thập phân.)",
      answer: "40,5",
      steps: ["GDP bình quân đầu người = GDP : số dân.", "Tỉ USD chia triệu người cho kết quả bằng nghìn USD/người.", "1 296 : 32 = 40,5.", "Đáp số: 40,5 nghìn USD/người."],
    },
    {
      kind: "short",
      q: "Một nước có GDP 450 tỉ USD, trong đó nông nghiệp đóng góp 27,9 tỉ USD (số liệu giả định). Tỉ trọng nông nghiệp trong GDP là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "6,2",
      steps: ["Tỉ trọng = giá trị nông nghiệp : GDP × 100.", "27,9 : 450 × 100 = 6,2.", "Đáp số: 6,2%."],
    },
  ],
};

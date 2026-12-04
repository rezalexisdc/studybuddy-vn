// Địa lí 10, chương 12: Dịch vụ: vai trò, đặc điểm, cơ cấu và các nhân tố ảnh hưởng.
// Số liệu các nước trong bài là số liệu giả định.
import { barChart } from "../charts.js";

export default {
  title: "Vai trò, đặc điểm, cơ cấu và các nhân tố ảnh hưởng",
  goals: [
    "Trình bày được vai trò, đặc điểm và cơ cấu của ngành dịch vụ.",
    "Phân tích được các nhân tố ảnh hưởng đến sự phát triển và phân bố dịch vụ.",
    "Tính được tỉ trọng dịch vụ trong GDP và trong lao động, rồi so sánh giữa các nước.",
  ],
  blocks: [
    { type: "heading", text: "Vai trò và đặc điểm" },
    {
      type: "list",
      items: [
        "Thúc đẩy sản xuất vật chất: giao thông, thương mại, ngân hàng giúp nông nghiệp và công nghiệp vận hành và tiêu thụ sản phẩm.",
        "Sử dụng tốt hơn nguồn lao động, tạo nhiều việc làm.",
        "Khai thác tốt tài nguyên thiên nhiên, di sản văn hoá, lịch sử (du lịch).",
        "Nâng cao chất lượng cuộc sống (giáo dục, y tế, văn hoá, giải trí).",
      ],
    },
    {
      type: "key",
      title: "Đặc điểm của sản phẩm dịch vụ",
      text: "Sản phẩm dịch vụ phần lớn là vô hình (không cầm nắm được). Quá trình sản xuất và tiêu dùng thường diễn ra cùng lúc, nên khó lưu trữ. Dịch vụ có tính linh hoạt và phát triển rất nhanh nhờ công nghệ số.",
    },
    { type: "heading", text: "Cơ cấu ngành dịch vụ" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Ví dụ"],
        rows: [
          ["Dịch vụ kinh doanh", "Giao thông vận tải, bưu chính viễn thông, tài chính, ngân hàng, bảo hiểm, bất động sản, tư vấn"],
          ["Dịch vụ tiêu dùng", "Bán buôn, bán lẻ, du lịch, khách sạn, nhà hàng, các dịch vụ cá nhân (y tế, giáo dục, thể dục thể thao...)"],
          ["Dịch vụ công", "Hành chính công (cấp giấy tờ, thủ tục), các hoạt động đoàn thể, bảo đảm trật tự an ninh xã hội"],
        ],
      },
    },
    { type: "heading", text: "Các nhân tố ảnh hưởng" },
    {
      type: "list",
      items: [
        "Trình độ phát triển kinh tế và năng suất lao động xã hội: quyết định đầu tư, quy mô và trình độ của dịch vụ.",
        "Quy mô, cơ cấu dân số: ảnh hưởng đến nhịp độ phát triển và cơ cấu dịch vụ (nước dân số già cần nhiều dịch vụ y tế, chăm sóc người cao tuổi).",
        "Phân bố dân cư và mạng lưới quần cư: ảnh hưởng đến mạng lưới dịch vụ (đô thị lớn có nhiều trung tâm thương mại, bệnh viện).",
        "Truyền thống văn hoá, phong tục: ảnh hưởng đến cách tổ chức dịch vụ.",
        "Mức sống và thu nhập: ảnh hưởng đến sức mua và nhu cầu dịch vụ.",
        "Tài nguyên thiên nhiên, di sản văn hoá, cơ sở hạ tầng du lịch: ảnh hưởng đến phát triển du lịch.",
      ],
    },
    {
      type: "example",
      q: "Biểu đồ cho biết tỉ trọng dịch vụ trong GDP của ba nước (số liệu giả định). Năm 2023, nước Q có GDP 2 500 tỉ USD, trong đó dịch vụ đóng góp 1 900 tỉ USD. Kiểm tra số liệu của nước Q và nhận xét.",
      figure: barChart({
        unit: "%",
        labels: ["Nước Q", "Nước R", "Nước S"],
        series: [{ name: "Dịch vụ", values: [76, 52, 38] }],
        max: 100,
        step: 20,
      }),
      steps: [
        "Tỉ trọng dịch vụ của nước Q = 1 900 : 2 500 × 100 = 76%, khớp với biểu đồ.",
        "Nước Q có tỉ trọng dịch vụ rất cao, thường là đặc điểm của nước phát triển.",
        "Nước S chỉ 38%, nhiều khả năng nông nghiệp hoặc công nghiệp còn chiếm tỉ trọng lớn, là nước đang phát triển.",
        "Kết luận: trình độ phát triển kinh tế càng cao thì tỉ trọng dịch vụ trong GDP càng lớn.",
      ],
    },
    {
      type: "example",
      q: "Tỉnh T có 1 600 nghìn lao động, trong đó 560 nghìn người làm dịch vụ (số liệu giả định). Tính tỉ trọng lao động dịch vụ.",
      steps: ["Tỉ trọng = 560 : 1 600 × 100.", "560 : 1 600 = 0,35.", "Đáp số: 35% lao động làm việc trong ngành dịch vụ."],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nhóm ngành nào sau đây thuộc dịch vụ công?",
      options: [
        "Tài chính, ngân hàng, bảo hiểm.",
        "Bán lẻ, khách sạn, nhà hàng.",
        "Giao thông vận tải, bưu chính viễn thông.",
        "Hành chính công và các hoạt động đoàn thể.",
      ],
      answer: 3,
      explain: "Dịch vụ công phục vụ lợi ích chung của xã hội, như hành chính công, hoạt động đoàn thể. Tài chính, giao thông thuộc dịch vụ kinh doanh; bán lẻ, khách sạn thuộc dịch vụ tiêu dùng.",
    },
    {
      kind: "choice",
      q: "Nhân tố ảnh hưởng đến sức mua và nhu cầu dịch vụ của người dân là",
      options: [
        "mức sống và thu nhập.",
        "địa hình và khí hậu.",
        "trữ lượng khoáng sản.",
        "mạng lưới sông ngòi.",
      ],
      answer: 0,
      explain: "Thu nhập càng cao, người dân càng chi nhiều cho dịch vụ như du lịch, giải trí, giáo dục, y tế chất lượng cao.",
    },
    {
      kind: "short",
      q: "Năm 2023, một nước có GDP 820 tỉ USD, trong đó dịch vụ đóng góp 369 tỉ USD (số liệu giả định). Dịch vụ chiếm bao nhiêu % GDP? (Làm tròn đến hàng đơn vị.)",
      answer: "45",
      steps: ["Tỉ trọng = 369 : 820 × 100.", "369 : 820 = 0,45.", "Đáp số: 45%."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về ngành dịch vụ.",
      statements: [
        {
          text: "Phần lớn sản phẩm dịch vụ là vô hình, khó lưu trữ.",
          answer: true,
          explain: "Một buổi học, một chuyến xe, một lần khám bệnh không cầm nắm hay cất vào kho được; sản xuất và tiêu dùng diễn ra cùng lúc.",
        },
        {
          text: "Ở các nước phát triển, dịch vụ thường chiếm tỉ trọng thấp nhất trong GDP.",
          answer: false,
          explain: "Ở các nước phát triển, dịch vụ thường chiếm tỉ trọng cao nhất, nhiều nước trên 70% GDP.",
        },
        {
          text: "Ngân hàng và bảo hiểm thuộc nhóm dịch vụ tiêu dùng.",
          answer: false,
          explain: "Ngân hàng, bảo hiểm thuộc nhóm dịch vụ kinh doanh. Dịch vụ tiêu dùng gồm bán buôn, bán lẻ, du lịch, khách sạn, nhà hàng, các dịch vụ cá nhân.",
        },
        {
          text: "Nước có dân số già có nhu cầu lớn về dịch vụ y tế và chăm sóc người cao tuổi.",
          answer: true,
          explain: "Cơ cấu dân số ảnh hưởng đến cơ cấu dịch vụ: nhiều người già thì cần nhiều dịch vụ y tế, điều dưỡng.",
        },
      ],
    },
  ],
};

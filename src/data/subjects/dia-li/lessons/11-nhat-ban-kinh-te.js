// Địa lí 11: Nhật Bản, kinh tế.
import { lineChart } from "../charts.js";

export default {
  title: "Nhật Bản: kinh tế",
  goals: [
    "Trình bày được các giai đoạn phát triển kinh tế của Nhật Bản và nguyên nhân tăng trưởng nhanh.",
    "Nêu được đặc điểm và sự phân bố các ngành công nghiệp, dịch vụ, nông nghiệp.",
    "Giải thích được vì sao một nước nghèo tài nguyên lại có công nghiệp phát triển cao.",
    "Tính được tốc độ tăng trưởng, cán cân thương mại, tỉ trọng từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Các giai đoạn phát triển" },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Tình hình kinh tế"],
        rows: [
          ["Sau năm 1945", "Kinh tế bị chiến tranh tàn phá nặng nề; đến đầu những năm 1950 khôi phục được mức trước chiến tranh"],
          ["1955 - 1973", "Phát triển thần kì: tốc độ tăng trưởng GDP rất cao, nhiều năm trên 10%"],
          ["Sau 1973", "Khủng hoảng dầu mỏ làm tăng trưởng chậm lại; Nhật Bản điều chỉnh chiến lược, chuyển sang các ngành ít tốn năng lượng, kĩ thuật cao"],
          ["Từ đầu những năm 1990 đến nay", "Tăng trưởng thấp, có năm suy thoái; nhưng Nhật Bản vẫn là một trong những nền kinh tế lớn nhất thế giới"],
        ],
      },
    },
    {
      type: "key",
      title: "Nguyên nhân phát triển thần kì (1955 - 1973)",
      text: "Chú trọng hiện đại hoá công nghiệp, áp dụng kĩ thuật mới; tập trung vào các ngành then chốt theo từng giai đoạn; duy trì cơ cấu kinh tế hai tầng (vừa có xí nghiệp lớn, vừa có cơ sở nhỏ, thủ công); con người cần cù, kỉ luật, được đào tạo tốt.",
    },
    { type: "heading", text: "Các ngành kinh tế" },
    {
      type: "list",
      items: [
        "Công nghiệp: giá trị sản lượng đứng hàng đầu thế giới. Ngành nổi bật: chế tạo (ô tô, tàu biển, máy móc), điện tử (rô-bốt, vi mạch, thiết bị viễn thông), hoá chất, xây dựng. Nhiều sản phẩm có thương hiệu nổi tiếng toàn cầu.",
        "Phân bố công nghiệp: tập trung chủ yếu ở phía nam đảo Hôn-su và phía bắc Kiu-xiu, ven Thái Bình Dương. Các trung tâm lớn: Tô-ky-ô, Ô-xa-ca, Na-gôi-a, Cô-bê.",
        "Dịch vụ: chiếm tỉ trọng lớn nhất trong GDP. Thương mại, tài chính rất phát triển; Nhật Bản đầu tư ra nước ngoài nhiều và là nước viện trợ phát triển (ODA) lớn. Giao thông vận tải biển giữ vai trò quan trọng.",
        "Nông nghiệp: chỉ chiếm khoảng 1% GDP. Phát triển theo hướng thâm canh, ứng dụng công nghệ cao. Lúa gạo là cây trồng chính; ngoài ra có chè, rau, cây ăn quả, dâu tằm. Đánh bắt và nuôi trồng hải sản rất phát triển.",
      ],
    },
    {
      type: "example",
      q: "Vì sao Nhật Bản nghèo khoáng sản nhưng vẫn có nền công nghiệp phát triển hàng đầu thế giới?",
      steps: [
        "Nhập khẩu nguyên liệu, nhiên liệu bằng đường biển; nhờ có nhiều cảng tốt nên chi phí vận chuyển thấp.",
        "Lao động cần cù, kỉ luật, có trình độ kĩ thuật cao.",
        "Đầu tư lớn cho nghiên cứu khoa học, công nghệ; ưu tiên các ngành ít tốn nguyên liệu, giá trị gia tăng cao như điện tử, rô-bốt.",
        "Có thị trường trong nước lớn và mạng lưới xuất khẩu toàn cầu.",
        "Kết luận: con người, công nghệ và vị trí biển bù lại sự thiếu hụt tài nguyên.",
      ],
    },
    {
      type: "example",
      q: "Cho bảng GDP của một quốc gia (số liệu giả định). Tính tốc độ tăng trưởng GDP năm 2020 so với năm 1990 (lấy năm 1990 = 100%, làm tròn đến một chữ số thập phân) và nhận xét.",
      table: {
        head: ["Năm", "1990", "2000", "2010", "2020"],
        rows: [["GDP (nghìn tỉ USD)", "3,1", "4,9", "5,7", "5,0"]],
      },
      steps: [
        "Tốc độ tăng trưởng = GDP năm 2020 : GDP năm 1990 × 100.",
        "5,0 : 3,1 × 100 ≈ 161,29.",
        "Làm tròn: 161,3%, tức là tăng khoảng 61,3% sau 30 năm.",
        {
          text: "Nhận xét: GDP tăng nhanh trong những năm 1990 - 2010, sau đó giảm (2010 - 2020). Tăng trưởng không ổn định, giống kinh tế Nhật Bản từ những năm 1990.",
          figure: lineChart({ unit: "Nghìn tỉ USD", labels: ["1990", "2000", "2010", "2020"], series: [{ name: "GDP", values: [3.1, 4.9, 5.7, 5.0] }], max: 7, step: 1 }),
        },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Giai đoạn kinh tế Nhật Bản phát triển \"thần kì\", tốc độ tăng trưởng GDP rất cao, là",
      options: ["1945 - 1952", "1955 - 1973", "1991 - 2000", "2011 - 2020"],
      answer: 1,
      explain: "Từ 1955 đến 1973, kinh tế Nhật Bản tăng trưởng rất nhanh, nhiều năm trên 10%.",
    },
    {
      kind: "choice",
      q: "Phần lớn các trung tâm công nghiệp lớn của Nhật Bản tập trung ở đảo",
      options: ["Hô-cai-đô", "Xi-cô-cư", "Hôn-su", "Ô-ki-na-oa"],
      answer: 2,
      explain: "Phía nam đảo Hôn-su có nhiều đồng bằng ven biển, cảng tốt, dân đông, tập trung Tô-ky-ô, Ô-xa-ca, Na-gôi-a.",
    },
    {
      kind: "choice",
      q: "Nông nghiệp Nhật Bản phát triển theo hướng thâm canh chủ yếu vì",
      options: ["khí hậu khô hạn", "lao động nông nghiệp quá đông", "đất đai màu mỡ, rộng lớn", "diện tích đất nông nghiệp ít"],
      answer: 3,
      explain: "Đồi núi chiếm phần lớn diện tích, đồng bằng nhỏ hẹp nên phải thâm canh để tăng năng suất trên diện tích ít ỏi.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về kinh tế Nhật Bản.",
      statements: [
        { text: "Khủng hoảng dầu mỏ năm 1973 làm tốc độ tăng trưởng của Nhật Bản chậm lại.", answer: true, explain: "Nhật Bản phải nhập gần hết dầu mỏ nên chịu tác động mạnh, sau đó chuyển sang các ngành ít tốn năng lượng." },
        { text: "Nông nghiệp chiếm tỉ trọng lớn nhất trong GDP Nhật Bản.", answer: false, explain: "Nông nghiệp chỉ khoảng 1% GDP; dịch vụ chiếm tỉ trọng lớn nhất." },
        { text: "Rô-bốt và vi mạch là những sản phẩm nổi bật của công nghiệp điện tử Nhật Bản.", answer: true, explain: "Nhật Bản đứng hàng đầu thế giới về sản xuất và sử dụng rô-bốt công nghiệp." },
        { text: "Giao thông vận tải biển ít quan trọng vì Nhật Bản tự túc được nguyên liệu.", answer: false, explain: "Nhật Bản nghèo khoáng sản, phải nhập nguyên liệu và xuất khẩu hàng hoá bằng đường biển, nên vận tải biển rất quan trọng." },
      ],
    },
    {
      kind: "short",
      q: "Năm 2023, một quốc gia có giá trị xuất khẩu 756 tỉ USD, nhập khẩu 698 tỉ USD (số liệu giả định). Cán cân xuất nhập khẩu là bao nhiêu tỉ USD?",
      answer: "58",
      steps: [
        "Cán cân xuất nhập khẩu = xuất khẩu − nhập khẩu.",
        "756 − 698 = 58.",
        "Đáp số: 58 tỉ USD (dương, tức là xuất siêu).",
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có GDP 4 600 tỉ USD, trong đó khu vực dịch vụ đạt 3 450 tỉ USD (số liệu giả định). Dịch vụ chiếm bao nhiêu phần trăm GDP? (Làm tròn đến hàng đơn vị.)",
      answer: "75",
      steps: [
        "Tỉ trọng = giá trị dịch vụ : GDP × 100.",
        "3 450 : 4 600 = 0,75.",
        "0,75 × 100 = 75. Đáp số: 75%.",
      ],
    },
  ],
};

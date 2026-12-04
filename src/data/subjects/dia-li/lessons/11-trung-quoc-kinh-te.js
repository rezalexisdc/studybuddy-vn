// Địa lí 11: Trung Quốc, kinh tế.
import { barChart } from "../charts.js";

export default {
  title: "Trung Quốc: kinh tế",
  goals: [
    "Trình bày được thành tựu và nguyên nhân phát triển kinh tế Trung Quốc từ khi cải cách, mở cửa (1978).",
    "Nêu được đặc điểm và sự phân bố các ngành công nghiệp, nông nghiệp, dịch vụ.",
    "Tính được tốc độ tăng trưởng, cán cân thương mại, GDP bình quân đầu người từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Khái quát" },
    {
      type: "list",
      items: [
        "Từ năm 1978, Trung Quốc tiến hành cải cách, mở cửa: phát triển kinh tế thị trường, thu hút vốn và công nghệ nước ngoài.",
        "Kinh tế tăng trưởng rất nhanh trong nhiều thập kỉ. Hiện nay Trung Quốc có GDP lớn thứ hai thế giới, sau Hoa Kỳ.",
        "Trung Quốc là nước có giá trị sản xuất công nghiệp chế biến, chế tạo lớn nhất và giá trị xuất khẩu hàng hoá lớn nhất thế giới.",
        "Cơ cấu kinh tế chuyển dịch theo hướng giảm tỉ trọng nông nghiệp, tăng tỉ trọng dịch vụ.",
        "Đời sống người dân được cải thiện rõ rệt; tuy vậy còn chênh lệch lớn giữa thành thị và nông thôn, giữa miền Đông và miền Tây, và ô nhiễm môi trường.",
      ],
    },
    {
      type: "key",
      title: "Vì sao kinh tế Trung Quốc tăng trưởng nhanh?",
      text: "Đường lối cải cách, mở cửa; nguồn lao động rất đông, giá rẻ; thị trường trong nước khổng lồ; tài nguyên phong phú; thu hút mạnh vốn, công nghệ nước ngoài; đầu tư lớn cho cơ sở hạ tầng, khoa học và công nghệ.",
    },
    { type: "heading", text: "Các ngành kinh tế" },
    {
      type: "table",
      table: {
        head: ["Ngành", "Đặc điểm và phân bố"],
        rows: [
          ["Công nghiệp", "Cơ cấu đa dạng: khai khoáng, luyện kim, cơ khí, dệt may, điện tử, ô tô, hàng không - vũ trụ, năng lượng tái tạo... Tập trung chủ yếu ở miền Đông, nhất là ven biển. Công nghiệp nông thôn (sản xuất hàng tiêu dùng) giúp tận dụng lao động tại chỗ"],
          ["Nông nghiệp", "Dùng ít đất canh tác so với số dân nhưng nuôi được dân số rất đông. Sản lượng lương thực, thịt lợn, chè... thuộc nhóm hàng đầu thế giới. Đồng bằng phía bắc (Đông Bắc, Hoa Bắc) trồng lúa mì, ngô, củ cải đường; đồng bằng phía nam (Hoa Trung, Hoa Nam) trồng lúa gạo, chè, mía"],
          ["Dịch vụ", "Thương mại lớn hàng đầu thế giới; du lịch, tài chính, thương mại điện tử phát triển nhanh. Mạng lưới đường sắt cao tốc, đường bộ cao tốc, cảng biển hiện đại (Thượng Hải là một trong những cảng lớn nhất thế giới)"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Các đặc khu kinh tế đầu tiên (như Thâm Quyến) được lập từ năm 1980 ở vùng ven biển phía nam, làm \"cửa sổ\" thu hút vốn và công nghệ.",
        "Miền Tây chủ yếu chăn nuôi (cừu, ngựa, bò) và khai thác khoáng sản; nhà nước đang đầu tư khai phát miền Tây để giảm chênh lệch vùng.",
      ],
    },
    {
      type: "example",
      q: "Cho bảng GDP của một quốc gia (số liệu giả định). GDP năm 2023 gấp bao nhiêu lần năm 2000 (làm tròn đến một chữ số thập phân)? Nhận xét.",
      table: {
        head: ["Năm", "2000", "2010", "2020", "2023"],
        rows: [["GDP (nghìn tỉ USD)", "1,2", "6,1", "14,7", "17,8"]],
      },
      steps: [
        "Số lần tăng = GDP năm 2023 : GDP năm 2000.",
        "17,8 : 1,2 ≈ 14,83.",
        "Làm tròn: GDP năm 2023 gấp khoảng 14,8 lần năm 2000.",
        {
          text: "Nhận xét: GDP tăng liên tục và rất nhanh, nhất là từ năm 2000 đến 2020. Biểu đồ cột thể hiện rõ quy mô tăng qua các năm.",
          figure: barChart({ unit: "Nghìn tỉ USD", labels: ["2000", "2010", "2020", "2023"], series: [{ name: "GDP", values: [1.2, 6.1, 14.7, 17.8] }], max: 20, step: 5 }),
        },
      ],
    },
    {
      type: "example",
      q: "Năm 2023, một quốc gia có giá trị xuất khẩu 3 380 tỉ USD và nhập khẩu 2 560 tỉ USD (số liệu giả định). Tính cán cân thương mại và tỉ lệ xuất khẩu so với nhập khẩu.",
      steps: [
        "Cán cân thương mại = 3 380 − 2 560 = 820 tỉ USD (dương: xuất siêu).",
        "Tỉ lệ xuất khẩu so với nhập khẩu = 3 380 : 2 560 × 100 ≈ 132,0%.",
        "Nghĩa là giá trị xuất khẩu lớn hơn nhập khẩu khoảng 32%.",
        "Ghi nhớ: Trung Quốc nhiều năm liền xuất siêu lớn nhờ là \"công xưởng của thế giới\".",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trung Quốc bắt đầu tiến hành công cuộc cải cách, mở cửa từ năm",
      options: ["1949", "1997", "2001", "1978"],
      answer: 3,
      explain: "Năm 1978 Trung Quốc bắt đầu cải cách, mở cửa; từ đó kinh tế tăng trưởng rất nhanh.",
    },
    {
      kind: "choice",
      q: "Các đặc khu kinh tế đầu tiên của Trung Quốc được thành lập chủ yếu ở",
      options: ["vùng ven biển phía nam", "sơn nguyên Tây Tạng", "bồn địa Ta-rim", "vùng biên giới phía bắc"],
      answer: 0,
      explain: "Vùng ven biển phía nam gần Hồng Công, Ma Cao, thuận lợi giao lưu quốc tế nên được chọn lập đặc khu (Thâm Quyến, Chu Hải...).",
    },
    {
      kind: "choice",
      q: "Lúa gạo của Trung Quốc được trồng chủ yếu ở",
      options: ["đồng bằng Đông Bắc", "các bồn địa miền Tây", "đồng bằng Hoa Trung và Hoa Nam", "đồng bằng Hoa Bắc"],
      answer: 2,
      explain: "Hoa Trung, Hoa Nam có khí hậu cận nhiệt gió mùa, mưa nhiều, hợp với lúa gạo. Phía bắc lạnh và khô hơn nên trồng lúa mì, ngô.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về kinh tế Trung Quốc.",
      statements: [
        { text: "Công nghiệp Trung Quốc tập trung chủ yếu ở miền Đông.", answer: true, explain: "Miền Đông đông dân, giao thông thuận lợi, gần biển nên tập trung phần lớn các trung tâm công nghiệp." },
        { text: "Trung Quốc có GDP lớn nhất thế giới.", answer: false, explain: "GDP của Trung Quốc lớn thứ hai thế giới, sau Hoa Kỳ." },
        { text: "Miền Tây Trung Quốc chủ yếu phát triển chăn nuôi gia súc và khai thác khoáng sản.", answer: true, explain: "Miền Tây khô hạn, nhiều đồng cỏ và khoáng sản, ít đất trồng trọt." },
        { text: "Kinh tế phát triển nhanh đã xoá bỏ hoàn toàn chênh lệch giữa miền Đông và miền Tây.", answer: false, explain: "Chênh lệch giữa hai miền vẫn còn lớn; nhà nước đang đầu tư khai phát miền Tây để thu hẹp khoảng cách." },
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có GDP 17 800 tỉ USD và dân số 1 410 triệu người (số liệu giả định). GDP bình quân đầu người là bao nhiêu nghìn USD/người? (Làm tròn đến một chữ số thập phân.)",
      answer: "12,6",
      steps: [
        "GDP bình quân đầu người = GDP : số dân.",
        "Đổi: 17 800 tỉ USD = 17 800 000 triệu USD.",
        "17 800 000 : 1 410 ≈ 12 624 USD/người.",
        "Đổi sang nghìn USD và làm tròn: 12,6 nghìn USD/người.",
      ],
    },
  ],
};

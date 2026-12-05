// Địa lí 11, chương 3: Vị thế của EU và công nghiệp Cộng hoà Liên bang Đức. Bảng số liệu trong bài là số liệu giả định.
import { barChart } from "../charts.js";

export default {
  title: "Vị thế của EU và công nghiệp Cộng hoà Liên bang Đức",
  goals: [
    "Chứng minh được EU là một trung tâm kinh tế lớn của thế giới.",
    "Trình bày được quan hệ hợp tác giữa EU và Việt Nam.",
    "Trình bày được đặc điểm công nghiệp của Cộng hoà Liên bang Đức; tính được tỉ trọng, tỉ lệ xuất khẩu từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "EU là một trung tâm kinh tế lớn" },
    {
      type: "list",
      items: [
        "EU là một trong ba trung tâm kinh tế lớn nhất thế giới, cùng với Hoa Kỳ và Trung Quốc.",
        "EU là trung tâm thương mại hàng đầu thế giới. Phần lớn thương mại của các nước EU diễn ra giữa các nước trong khối.",
        "EU dẫn đầu về nhiều ngành: ô tô, máy bay (tập đoàn Airbus do nhiều nước cùng hợp tác), hoá chất, dược phẩm, cơ khí chính xác, thời trang.",
        "Đồng euro là một trong những đồng tiền quan trọng nhất trong thanh toán và dự trữ quốc tế.",
        "EU đi đầu về bảo vệ môi trường, năng lượng tái tạo và giảm phát thải khí nhà kính.",
      ],
    },
    {
      type: "key",
      title: "EU và Việt Nam",
      text: "EU là một trong những đối tác thương mại và nhà đầu tư lớn nhất của Việt Nam. Hiệp định Thương mại tự do Việt Nam - EU (EVFTA) có hiệu lực từ năm 2020, giúp xoá bỏ phần lớn thuế quan. Việt Nam xuất sang EU điện thoại, máy tính, dệt may, giày dép, cà phê, thuỷ sản; nhập từ EU máy móc, dược phẩm, hoá chất.",
    },
    { type: "heading", text: "Cộng hoà Liên bang Đức" },
    {
      type: "text",
      text: "Đức nằm ở trung tâm châu Âu, thủ đô là Béc-lin. Đức đông dân nhất EU (hơn 80 triệu người, số liệu làm tròn) và có nền kinh tế lớn nhất EU. Công nghiệp là thế mạnh nổi bật, nổi tiếng thế giới về chất lượng và công nghệ.",
    },
    {
      type: "table",
      table: {
        head: ["Ngành công nghiệp", "Đặc điểm", "Trung tâm tiêu biểu"],
        rows: [
          ["Ô tô", "Ngành mũi nhọn, nhiều hãng nổi tiếng thế giới, phần lớn xe để xuất khẩu", "Vôn-xbuốc, Stút-gát, Muy-ních"],
          ["Cơ khí chế tạo", "Máy công cụ, máy móc thiết bị chính xác cao", "Nhiều trung tâm trên cả nước"],
          ["Hoá chất, dược phẩm", "Một trong những nước dẫn đầu thế giới", "Dọc sông Rai-nơ"],
          ["Điện, điện tử", "Thiết bị điện, tự động hoá, công nghệ cao", "Muy-ních, Béc-lin"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Vùng Rua từng là một trong những vùng công nghiệp than, thép lớn nhất châu Âu; nay đã chuyển sang công nghiệp hiện đại, dịch vụ, ít gây ô nhiễm hơn.",
        "Đức đi đầu trong cách mạng công nghiệp lần thứ tư (khái niệm Công nghiệp 4.0 được nêu ra ở Đức), đầu tư mạnh cho nghiên cứu và năng lượng tái tạo.",
        "Đức là một trong những nước xuất khẩu hàng đầu thế giới, chủ yếu là máy móc, ô tô, hoá chất.",
      ],
    },
    {
      type: "key",
      title: "Vì sao công nghiệp Đức mạnh?",
      text: "Lao động có tay nghề cao nhờ hệ thống đào tạo nghề tốt; đầu tư lớn cho nghiên cứu và phát triển; truyền thống công nghiệp lâu đời; vị trí trung tâm châu Âu, giao thông thuận lợi (sông Rai-nơ, đường cao tốc); là thành viên EU nên có thị trường rộng lớn.",
    },
    {
      type: "example",
      q: "Năm 2023, Đức sản xuất 4,1 triệu ô tô, trong đó 3,1 triệu chiếc được xuất khẩu (số liệu giả định). Tính tỉ lệ ô tô xuất khẩu và nhận xét.",
      steps: [
        "Tỉ lệ xuất khẩu = số xe xuất khẩu : số xe sản xuất × 100.",
        "3,1 : 4,1 × 100 ≈ 75,6%.",
        "Khoảng ba phần tư số xe sản xuất ra được bán ra nước ngoài.",
        "Nhận xét: công nghiệp ô tô của Đức hướng mạnh ra xuất khẩu, nên phụ thuộc nhiều vào thị trường thế giới.",
      ],
    },
    {
      type: "example",
      q: "Cho giá trị xuất khẩu của một nước EU theo nhóm hàng năm 2023 (số liệu giả định): máy móc, thiết bị 520 tỉ USD; ô tô và phụ tùng 340 tỉ USD; hoá chất, dược phẩm 260 tỉ USD; hàng khác 480 tỉ USD. Tính tỉ trọng nhóm máy móc, thiết bị.",
      steps: [
        "Tổng xuất khẩu = 520 + 340 + 260 + 480 = 1 600 tỉ USD.",
        "Tỉ trọng máy móc, thiết bị = 520 : 1 600 × 100 = 32,5%.",
        "Tương tự: ô tô 340 : 1 600 × 100 = 21,25%; hoá chất 260 : 1 600 × 100 = 16,25%.",
        {
          text: "Ba nhóm hàng công nghiệp chiếm 70% xuất khẩu. Nước này có thế mạnh lớn về công nghiệp chế tạo.",
          figure: barChart({
            unit: "tỉ USD",
            labels: ["Máy móc", "Ô tô", "Hoá chất", "Khác"],
            series: [{ name: "Xuất khẩu", values: [520, 340, 260, 480] }],
            max: 600,
            step: 100,
          }),
        },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Ngành công nghiệp mũi nhọn, nổi tiếng nhất thế giới của Cộng hoà Liên bang Đức là",
      options: ["khai thác dầu khí", "sản xuất ô tô", "dệt may", "chế biến thuỷ sản"],
      answer: 1,
      explain: "Đức có nhiều hãng ô tô nổi tiếng thế giới, phần lớn xe được xuất khẩu.",
    },
    {
      kind: "choice",
      q: "Thủ đô của Cộng hoà Liên bang Đức là",
      options: ["Muy-ních", "Hăm-buốc", "Phran-phuốc", "Béc-lin"],
      answer: 3,
      explain: "Thủ đô là Béc-lin. Muy-ních, Hăm-buốc, Phran-phuốc là các thành phố lớn khác.",
    },
    {
      kind: "choice",
      q: "Vùng Rua của Đức trước đây nổi tiếng với ngành công nghiệp",
      options: ["than, thép", "điện tử", "dệt may", "đóng tàu"],
      answer: 0,
      explain: "Rua là vùng than, thép truyền thống, từng thuộc loại lớn nhất châu Âu; nay đã chuyển đổi sang công nghiệp hiện đại và dịch vụ.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về EU và Cộng hoà Liên bang Đức.",
      statements: [
        { text: "EU là một trong ba trung tâm kinh tế lớn nhất thế giới.", answer: true, explain: "EU cùng Hoa Kỳ và Trung Quốc là ba trung tâm kinh tế lớn nhất thế giới." },
        { text: "Hiệp định EVFTA giữa Việt Nam và EU có hiệu lực từ năm 2020.", answer: true, explain: "EVFTA có hiệu lực năm 2020, xoá bỏ phần lớn thuế quan giữa hai bên." },
        { text: "Đức là nước có nền kinh tế nhỏ nhất EU.", answer: false, explain: "Đức có nền kinh tế lớn nhất EU." },
        { text: "Thế mạnh công nghiệp của Đức chủ yếu dựa vào lao động giá rẻ.", answer: false, explain: "Công nghiệp Đức mạnh nhờ lao động tay nghề cao, công nghệ hiện đại, đầu tư lớn cho nghiên cứu." },
      ],
    },
    {
      kind: "short",
      q: "Năm 2023, GDP của một nước là 4 400 tỉ USD, tổng GDP của khối mà nước đó là thành viên là 18 000 tỉ USD (số liệu giả định). GDP của nước đó chiếm bao nhiêu phần trăm GDP của khối? (Làm tròn đến một chữ số thập phân.)",
      answer: "24,4",
      steps: ["Tỉ trọng = 4 400 : 18 000 × 100.", "4 400 : 18 000 ≈ 0,2444.", "0,2444 × 100 ≈ 24,44.", "Làm tròn: 24,4%."],
    },
    {
      kind: "short",
      q: "Một nước xuất khẩu tổng cộng 1 600 tỉ USD, trong đó máy công cụ và thiết bị chính xác là 336 tỉ USD (số liệu giả định). Nhóm hàng này chiếm bao nhiêu phần trăm giá trị xuất khẩu? (Làm tròn đến hàng đơn vị.)",
      answer: "21",
      steps: ["Tỉ trọng = 336 : 1 600 × 100.", "336 : 1 600 = 0,21.", "Đáp số: 21%."],
    },
  ],
};

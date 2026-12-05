// Địa lí 10, chương 11: Công nghiệp: vai trò, đặc điểm, cơ cấu và các nhân tố ảnh hưởng.
// Số liệu tỉnh trong bài là số liệu giả định.
import { pieChart } from "../charts.js";

export default {
  title: "Vai trò, đặc điểm, cơ cấu và các nhân tố ảnh hưởng",
  goals: [
    "Trình bày được vai trò và đặc điểm của sản xuất công nghiệp.",
    "Nêu được cơ cấu ngành công nghiệp và phân tích các nhân tố ảnh hưởng đến phát triển, phân bố công nghiệp.",
    "Tính được cơ cấu giá trị sản xuất công nghiệp.",
  ],
  blocks: [
    { type: "heading", text: "Vai trò" },
    {
      type: "list",
      items: [
        "Sản xuất ra khối lượng của cải vật chất rất lớn, đóng góp tỉ trọng cao trong GDP của nhiều nước.",
        "Cung cấp máy móc, thiết bị cho mọi ngành kinh tế, nên là \"chủ đạo\" của nền kinh tế quốc dân.",
        "Thúc đẩy nông nghiệp và dịch vụ phát triển, góp phần chuyển dịch cơ cấu kinh tế.",
        "Tạo việc làm, tăng thu nhập, thúc đẩy đô thị hoá và khai thác hiệu quả tài nguyên.",
      ],
    },
    { type: "heading", text: "Đặc điểm" },
    {
      type: "list",
      items: [
        "Sản xuất gồm nhiều ngành phức tạp, được phân công tỉ mỉ và phối hợp chặt chẽ để tạo ra sản phẩm cuối cùng.",
        "Có mức độ tập trung hoá, chuyên môn hoá và hợp tác hoá cao.",
        "Ít phụ thuộc vào điều kiện tự nhiên hơn nông nghiệp, sản xuất liên tục quanh năm, không có tính mùa vụ.",
        "Sử dụng nhiều nguyên liệu, nhiên liệu, năng lượng; dễ gây ô nhiễm nếu không được kiểm soát.",
        "Ngày càng ứng dụng mạnh khoa học - công nghệ, tự động hoá, trí tuệ nhân tạo.",
      ],
    },
    { type: "heading", text: "Cơ cấu ngành công nghiệp" },
    {
      type: "text",
      text: "Theo cách phân loại hiện nay ở nước ta, công nghiệp gồm bốn nhóm: khai khoáng; chế biến, chế tạo; sản xuất và phân phối điện, khí đốt, nước nóng, hơi nước và điều hoà không khí; cung cấp nước, quản lí và xử lí rác thải, nước thải. Trong đó chế biến, chế tạo thường chiếm tỉ trọng lớn nhất.",
    },
    {
      type: "example",
      q: "Giá trị sản xuất công nghiệp của tỉnh K năm 2023 là 2 000 nghìn tỉ đồng, gồm: khai khoáng 120; chế biến, chế tạo 1 560; điện, khí đốt 240; nước, rác thải 80 (nghìn tỉ đồng, số liệu giả định). Tính cơ cấu.",
      steps: [
        "Khai khoáng: 120 : 2 000 × 100 = 6%.",
        "Chế biến, chế tạo: 1 560 : 2 000 × 100 = 78%.",
        "Điện, khí đốt: 240 : 2 000 × 100 = 12%. Nước, rác thải: 80 : 2 000 × 100 = 4%.",
        "Kiểm tra: 6 + 78 + 12 + 4 = 100%. Chế biến, chế tạo chiếm hơn ba phần tư, đúng xu hướng của một nền công nghiệp đang hiện đại hoá.",
        {
          text: "Thể hiện bằng biểu đồ tròn:",
          figure: pieChart({
            title: "Cơ cấu công nghiệp tỉnh K",
            parts: [
              { name: "Khai khoáng", value: 6 },
              { name: "Chế biến, chế tạo", value: 78 },
              { name: "Điện, khí đốt", value: 12 },
              { name: "Nước, rác thải", value: 4 },
            ],
          }),
        },
      ],
    },
    { type: "heading", text: "Các nhân tố ảnh hưởng" },
    {
      type: "table",
      table: {
        head: ["Nhân tố", "Ảnh hưởng"],
        rows: [
          ["Vị trí địa lí", "Ảnh hưởng đến việc chọn địa điểm xây nhà máy, khu công nghiệp (gần cảng, gần đường giao thông, gần đô thị)."],
          ["Tự nhiên", "Khoáng sản quyết định ngành khai thác; nguồn nước, đất, khí hậu ảnh hưởng đến việc đặt nhà máy và nguyên liệu nông sản cho chế biến."],
          ["Dân cư, lao động", "Ngành cần nhiều lao động (dệt may, da giày) đặt ở nơi đông dân; ngành kĩ thuật cao cần lao động có tay nghề."],
          ["Thị trường, vốn, khoa học - công nghệ, chính sách", "Quyết định quy mô, hướng chuyên môn hoá, trình độ hiện đại và sự phân bố công nghiệp."],
        ],
      },
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: "Công nghiệp ít phụ thuộc tự nhiên hơn nông nghiệp. Nhân tố kinh tế - xã hội (thị trường, vốn, công nghệ, lao động, chính sách) có ảnh hưởng lớn nhất đến sự phát triển và phân bố công nghiệp hiện nay.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm nào sau đây khác biệt rõ nhất giữa sản xuất công nghiệp và sản xuất nông nghiệp?",
      options: [
        "Công nghiệp ít phụ thuộc vào điều kiện tự nhiên và không có tính mùa vụ.",
        "Công nghiệp cần nhiều đất làm tư liệu sản xuất chủ yếu.",
        "Đối tượng sản xuất công nghiệp là cây trồng, vật nuôi.",
        "Công nghiệp chỉ phân bố ở vùng nông thôn.",
      ],
      answer: 0,
      explain: "Nhà máy có thể sản xuất liên tục quanh năm, ít chịu ảnh hưởng của thời tiết, khác với nông nghiệp phụ thuộc mùa vụ và tự nhiên.",
    },
    {
      kind: "choice",
      q: "Ngành công nghiệp dệt may, da giày thường được phân bố ở nơi",
      options: [
        "có nhiều mỏ khoáng sản kim loại.",
        "có nhiều thác ghềnh, giàu tiềm năng thuỷ điện.",
        "có nguồn lao động dồi dào.",
        "xa khu dân cư, ít người qua lại.",
      ],
      answer: 2,
      explain: "Dệt may, da giày cần rất nhiều lao động, nên thường đặt ở vùng đông dân, nhiều lao động như các nước đang phát triển ở châu Á.",
    },
    {
      kind: "short",
      q: "Giá trị sản xuất công nghiệp của một tỉnh là 640 nghìn tỉ đồng, trong đó ngành khai khoáng là 48 nghìn tỉ đồng (số liệu giả định). Ngành khai khoáng chiếm bao nhiêu %? (Làm tròn đến một chữ số thập phân.)",
      answer: "7,5",
      steps: ["Tỉ trọng = 48 : 640 × 100.", "48 : 640 = 0,075.", "Đáp số: 7,5%."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về công nghiệp.",
      statements: [
        {
          text: "Sản xuất công nghiệp có mức độ tập trung hoá và chuyên môn hoá thấp.",
          answer: false,
          explain: "Ngược lại, công nghiệp có mức độ tập trung hoá, chuyên môn hoá và hợp tác hoá rất cao.",
        },
        {
          text: "Công nghiệp cung cấp máy móc, thiết bị cho tất cả các ngành kinh tế.",
          answer: true,
          explain: "Máy cày, tàu thuyền, máy tính, thiết bị y tế... đều do công nghiệp làm ra, nên công nghiệp giữ vai trò chủ đạo.",
        },
        {
          text: "Khoáng sản là nhân tố quyết định sự phân bố của ngành công nghiệp khai thác.",
          answer: true,
          explain: "Mỏ ở đâu thì khai thác ở đó, nên ngành khai thác phân bố gắn chặt với nơi có khoáng sản.",
        },
        {
          text: "Trong cơ cấu công nghiệp của tỉnh K ở ví dụ trên, ngành điện, khí đốt chiếm tỉ trọng lớn nhất.",
          answer: false,
          explain: "Ngành chế biến, chế tạo chiếm 78%, lớn nhất. Ngành điện, khí đốt chỉ chiếm 12%.",
        },
      ],
    },
  ],
};

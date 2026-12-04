// Địa lí 10, chương 10: Nông nghiệp, lâm nghiệp, thuỷ sản: vai trò, đặc điểm và các nhân tố ảnh hưởng.
// Số liệu các tỉnh trong bài là số liệu giả định.
export default {
  title: "Vai trò, đặc điểm và các nhân tố ảnh hưởng",
  goals: [
    "Trình bày được vai trò và đặc điểm của nông nghiệp, lâm nghiệp, thuỷ sản.",
    "Phân tích được các nhân tố tự nhiên và kinh tế - xã hội ảnh hưởng đến sự phát triển và phân bố nông nghiệp.",
    "Tính được năng suất cây trồng và đổi đơn vị tấn, tạ, ha.",
  ],
  blocks: [
    { type: "heading", text: "Vai trò" },
    {
      type: "list",
      items: [
        "Cung cấp lương thực, thực phẩm, bảo đảm sự tồn tại và phát triển của con người. Đây là vai trò không ngành nào thay thế được.",
        "Cung cấp nguyên liệu cho công nghiệp chế biến (đường, chè, cà phê, sữa, gỗ, giấy...).",
        "Tạo việc làm cho nhiều lao động, nhất là ở các nước đang phát triển.",
        "Sản xuất mặt hàng xuất khẩu, thu ngoại tệ.",
        "Lâm nghiệp còn giữ đất, giữ nước, điều hoà khí hậu, bảo vệ đa dạng sinh học.",
      ],
    },
    { type: "heading", text: "Đặc điểm" },
    {
      type: "list",
      items: [
        "Đất trồng (với thuỷ sản là mặt nước) là tư liệu sản xuất chủ yếu và không thể thay thế.",
        "Đối tượng sản xuất là cây trồng, vật nuôi, tức là cơ thể sống, phát triển theo quy luật sinh học.",
        "Sản xuất có tính mùa vụ, vì mỗi loài cây con có thời gian sinh trưởng riêng và phụ thuộc thời tiết.",
        "Phụ thuộc nhiều vào điều kiện tự nhiên (đất, khí hậu, nước), nên dễ chịu rủi ro thiên tai.",
        "Ngày càng ứng dụng nhiều khoa học - công nghệ, liên kết sản xuất và hướng ra thị trường (sản xuất hàng hoá).",
      ],
    },
    {
      type: "key",
      title: "Đặc điểm quan trọng nhất",
      text: "Đất trồng là tư liệu sản xuất chủ yếu và không thể thay thế. Vì vậy phải dùng đất hợp lí, tiết kiệm, vừa khai thác vừa bồi bổ để giữ độ phì.",
    },
    { type: "heading", text: "Các nhân tố ảnh hưởng" },
    {
      type: "table",
      table: {
        head: ["Nhóm nhân tố", "Ảnh hưởng chính"],
        rows: [
          ["Đất", "Quy mô, năng suất và sự phân bố cây trồng (đất phù sa hợp cây lúa, đất badan hợp cây công nghiệp lâu năm)."],
          ["Khí hậu, nước", "Cơ cấu cây trồng vật nuôi, thời vụ, số vụ trong năm, khả năng xen canh, tăng vụ."],
          ["Sinh vật", "Cơ sở thuần dưỡng, lai tạo giống; đồng cỏ là cơ sở thức ăn cho chăn nuôi."],
          ["Dân cư, lao động", "Vừa là lực lượng sản xuất vừa là nơi tiêu thụ nông sản."],
          ["Thị trường", "Điều tiết quy mô và hướng chuyên môn hoá sản xuất."],
          ["Khoa học - công nghệ, vốn, chính sách", "Tăng năng suất, chất lượng; mở rộng sản xuất; định hướng phát triển."],
        ],
      },
    },
    {
      type: "key",
      title: "Năng suất cây trồng",
      text: "Năng suất = sản lượng : diện tích. Nếu sản lượng tính bằng tấn và diện tích bằng ha thì kết quả là tấn/ha; nhân với 10 để đổi sang tạ/ha (1 tấn = 10 tạ).",
    },
    {
      type: "example",
      q: "Năm 2023, tỉnh F thu hoạch 5,6 triệu tấn lúa trên diện tích 1,12 triệu ha (số liệu giả định). Tính năng suất lúa của tỉnh theo tạ/ha.",
      steps: [
        "Năng suất = 5,6 triệu tấn : 1,12 triệu ha = 5 tấn/ha.",
        "Đổi đơn vị: 5 tấn = 50 tạ.",
        "Đáp số: 50 tạ/ha.",
      ],
    },
    {
      type: "example",
      q: "Vì sao ở nước ta, việc gieo trồng lúa phải tuân theo lịch thời vụ chặt chẽ?",
      steps: [
        "Cây lúa là cơ thể sống, mỗi giai đoạn (gieo mạ, đẻ nhánh, trổ bông) cần nhiệt độ, nước khác nhau.",
        "Thời tiết thay đổi theo mùa: có mùa rét, mùa bão, mùa lũ.",
        "Gieo đúng lịch giúp lúa trổ bông khi thời tiết thuận lợi và thu hoạch trước khi bão lũ đến.",
        "Đây chính là biểu hiện của tính mùa vụ và sự phụ thuộc vào tự nhiên của nông nghiệp.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm quan trọng nhất của sản xuất nông nghiệp là",
      options: [
        "sản xuất có tính mùa vụ.",
        "phụ thuộc nhiều vào điều kiện tự nhiên.",
        "ngày càng ứng dụng nhiều khoa học - công nghệ.",
        "đất trồng là tư liệu sản xuất chủ yếu và không thể thay thế.",
      ],
      answer: 3,
      explain: "Không có đất thì không thể trồng trọt, và không có gì thay thế được đất. Các đặc điểm còn lại đều đúng nhưng không phải là quan trọng nhất.",
    },
    {
      kind: "choice",
      q: "Tính mùa vụ trong sản xuất nông nghiệp chủ yếu là do",
      options: [
        "nhu cầu của thị trường thay đổi theo mùa.",
        "thời gian sinh trưởng của cây trồng, vật nuôi và sự thay đổi thời tiết theo mùa.",
        "thiếu lao động vào một số thời điểm trong năm.",
        "chính sách phát triển nông nghiệp của nhà nước.",
      ],
      answer: 1,
      explain: "Cây trồng, vật nuôi phát triển theo quy luật sinh học, cần điều kiện thời tiết phù hợp từng giai đoạn, nên sản xuất phải theo mùa.",
    },
    {
      kind: "short",
      q: "Một tỉnh thu hoạch 2 340 nghìn tấn lúa trên diện tích 450 nghìn ha (số liệu giả định). Năng suất lúa là bao nhiêu tạ/ha? (Làm tròn đến hàng đơn vị.)",
      answer: "52",
      steps: ["Năng suất = 2 340 : 450 = 5,2 tấn/ha.", "Đổi: 5,2 tấn = 52 tạ.", "Đáp số: 52 tạ/ha."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về các nhân tố ảnh hưởng đến nông nghiệp.",
      statements: [
        {
          text: "Khí hậu và nguồn nước ảnh hưởng đến thời vụ và số vụ gieo trồng trong năm.",
          answer: true,
          explain: "Nơi nóng quanh năm, đủ nước có thể trồng nhiều vụ; nơi có mùa đông lạnh hoặc mùa khô thiếu nước thì số vụ ít hơn.",
        },
        {
          text: "Thị trường tiêu thụ ảnh hưởng đến giá cả nông sản và hướng chuyên môn hoá sản xuất.",
          answer: true,
          explain: "Nông dân trồng, nuôi những gì bán được giá; thị trường mở rộng thì vùng chuyên canh phát triển.",
        },
        {
          text: "Nhờ khoa học - công nghệ, nông nghiệp hiện đại không còn phụ thuộc vào điều kiện tự nhiên.",
          answer: false,
          explain: "Khoa học - công nghệ giúp giảm bớt sự phụ thuộc (nhà kính, tưới tiêu, giống chịu hạn) nhưng nông nghiệp vẫn chịu ảnh hưởng lớn của đất, khí hậu, thiên tai.",
        },
        {
          text: "Một tỉnh có sản lượng ngô 180 nghìn tấn trên 40 nghìn ha thì năng suất ngô là 4,5 tạ/ha (số liệu giả định).",
          answer: false,
          steps: ["Năng suất = 180 : 40 = 4,5 tấn/ha.", "Đổi sang tạ: 4,5 × 10 = 45 tạ/ha.", "Năng suất là 45 tạ/ha, không phải 4,5 tạ/ha. Nhận định sai."],
        },
      ],
    },
  ],
};

// Địa lí 12, chương 3: Tổ chức lãnh thổ nông nghiệp.
export default {
  title: "Tổ chức lãnh thổ nông nghiệp",
  goals: [
    "Nêu được các hình thức tổ chức lãnh thổ nông nghiệp chính ở nước ta: trang trại, vùng chuyên canh, khu nông nghiệp ứng dụng công nghệ cao, vùng nông nghiệp.",
    "Trình bày được hướng chuyên môn hoá sản xuất của các vùng nông nghiệp.",
    "Giải thích được vì sao cần tổ chức lãnh thổ nông nghiệp hợp lí.",
  ],
  blocks: [
    { type: "heading", text: "Tổ chức lãnh thổ nông nghiệp là gì?" },
    {
      type: "text",
      text: "Đó là cách sắp xếp sản xuất nông nghiệp trên lãnh thổ sao cho hợp với điều kiện tự nhiên, kinh tế - xã hội của từng nơi, nhằm đạt hiệu quả cao nhất về kinh tế, xã hội và môi trường. Nói đơn giản: đất nào cây ấy, nơi nào thế mạnh ấy, và làm ở quy mô đủ lớn để ra hàng hoá.",
    },
    { type: "heading", text: "Các hình thức chính" },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Đặc điểm", "Ví dụ"],
        rows: [
          ["Trang trại", "Cơ sở sản xuất hàng hoá của hộ gia đình hoặc doanh nghiệp, quy mô đất đai và vốn khá lớn, có thuê lao động, áp dụng kĩ thuật", "Trang trại chăn nuôi lợn, gà; trang trại cây ăn quả; trang trại nuôi tôm"],
          ["Vùng chuyên canh", "Vùng tập trung trồng một vài loại cây (hoặc nuôi một vài loại con) trên diện tích lớn, gắn với cơ sở chế biến", "Vùng chuyên canh cà phê ở Tây Nguyên, cao su ở Đông Nam Bộ, lúa ở Đồng bằng sông Cửu Long, chè ở Trung du và miền núi phía Bắc"],
          ["Khu nông nghiệp ứng dụng công nghệ cao", "Khu tập trung nghiên cứu, thử nghiệm, sản xuất giống và nông sản bằng công nghệ cao (nhà kính, tưới tự động, công nghệ sinh học)", "Các khu sản xuất rau, hoa công nghệ cao ở Lâm Đồng; khu nông nghiệp công nghệ cao ở Thành phố Hồ Chí Minh"],
          ["Vùng nông nghiệp", "Lãnh thổ rộng, có điều kiện sinh thái, kinh tế - xã hội và hướng chuyên môn hoá tương đối giống nhau", "Các vùng nông nghiệp ứng với các vùng kinh tế - xã hội"],
        ],
      },
    },
    {
      type: "key",
      title: "Trang trại: bước chuyển sang sản xuất hàng hoá",
      text: "Kinh tế trang trại phát triển từ kinh tế hộ gia đình, nhưng sản xuất chủ yếu để bán. Trang trại giúp tích tụ đất đai, đầu tư máy móc, áp dụng kĩ thuật, tạo ra lượng nông sản lớn và đồng đều hơn.",
    },
    {
      type: "key",
      title: "Vùng chuyên canh gắn với công nghiệp chế biến",
      text: "Nông sản chuyên canh có khối lượng lớn nên cần nhà máy chế biến ngay tại vùng nguyên liệu. Làm vậy sẽ giảm hao hụt, giảm chi phí vận chuyển, nâng giá trị nông sản và tạo thêm việc làm. Đây là lí do các nhà máy chế biến cà phê, cao su, chè, mía đường, thuỷ sản thường đặt gần vùng nguyên liệu.",
    },
    { type: "heading", text: "Hướng chuyên môn hoá của các vùng nông nghiệp" },
    {
      type: "table",
      table: {
        head: ["Vùng", "Sản phẩm chuyên môn hoá chính"],
        rows: [
          ["Trung du và miền núi phía Bắc", "Chè; cây ăn quả cận nhiệt và ôn đới; cây dược liệu; trâu, bò, lợn"],
          ["Đồng bằng sông Hồng", "Lúa chất lượng cao; rau vụ đông; lợn, gia cầm; thuỷ sản"],
          ["Bắc Trung Bộ", "Cây công nghiệp hàng năm (lạc, mía); cây ăn quả có múi; trâu, bò; thuỷ sản; trồng rừng"],
          ["Nam Trung Bộ", "Ven biển: thuỷ sản, bò, cây công nghiệp hàng năm. Tây Nguyên: cà phê, cao su, hồ tiêu, chè, rau và hoa ôn đới, bò"],
          ["Đông Nam Bộ", "Cao su, điều, hồ tiêu; cây ăn quả; bò sữa, lợn, gia cầm"],
          ["Đồng bằng sông Cửu Long", "Lúa; cây ăn quả nhiệt đới; thuỷ sản (tôm, cá tra); vịt"],
        ],
      },
    },
    {
      type: "text",
      text: "Sự khác nhau về chuyên môn hoá bắt nguồn từ khác nhau về đất, khí hậu, nguồn nước, cũng như tập quán sản xuất, cơ sở hạ tầng và thị trường của mỗi vùng. Ví dụ: Trung du và miền núi phía Bắc có mùa đông lạnh nên trồng được chè và cây cận nhiệt; Tây Nguyên có đất badan và mùa khô rõ nên hợp cà phê.",
    },
    {
      type: "key",
      title: "Xu hướng hiện nay",
      text: "Tăng cường chuyên môn hoá ở những nơi có điều kiện tốt nhất; đồng thời đa dạng hoá sản phẩm để giảm rủi ro thị trường và thiên tai; liên kết nông dân với doanh nghiệp theo chuỗi giá trị; mở rộng nông nghiệp công nghệ cao, nông nghiệp hữu cơ và kinh tế trang trại.",
    },
    {
      type: "example",
      q: "Vì sao Đồng bằng sông Cửu Long chuyên môn hoá sản xuất lúa và thuỷ sản, còn Tây Nguyên chuyên môn hoá cây công nghiệp lâu năm?",
      steps: [
        "Xét Đồng bằng sông Cửu Long: địa hình thấp, bằng phẳng; đất phù sa diện tích lớn; nguồn nước dồi dào, kênh rạch chằng chịt; có bãi triều, rừng ngập mặn ven biển.",
        "Các điều kiện đó hợp với cây lúa nước và nuôi trồng thuỷ sản (tôm, cá tra).",
        "Xét Tây Nguyên: các cao nguyên xếp tầng, mặt bằng rộng; đất badan màu mỡ, tầng dày; khí hậu cận xích đạo có một mùa khô kéo dài, thuận lợi phơi sấy.",
        "Các điều kiện đó hợp với cây công nghiệp lâu năm như cà phê, cao su, hồ tiêu; nơi cao mát trồng được chè.",
        "Kết luận: hướng chuyên môn hoá của mỗi vùng dựa trên thế mạnh tự nhiên riêng, kết hợp với kinh nghiệm sản xuất và thị trường.",
      ],
    },
    {
      type: "example",
      q: "Một vùng chuyên canh (số liệu giả định) có 640 nghìn ha cà phê, trong khi cả nước có 800 nghìn ha. Tính tỉ trọng diện tích cà phê của vùng so với cả nước.",
      steps: [
        "Tỉ trọng = diện tích của vùng : diện tích cả nước × 100.",
        "640 : 800 × 100 = 80.",
        "Đáp số: vùng chiếm 80% diện tích cà phê cả nước, tức mức độ tập trung rất cao.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hình thức tổ chức lãnh thổ nông nghiệp tập trung trồng một vài loại cây trên diện tích lớn, gắn với cơ sở chế biến là",
      options: ["kinh tế hộ gia đình.", "khu nông nghiệp ứng dụng công nghệ cao.", "vùng chuyên canh.", "hợp tác xã tín dụng."],
      answer: 2,
      explain: "Vùng chuyên canh tập trung một vài loại cây, con trên quy mô lớn và gắn với công nghiệp chế biến.",
    },
    {
      kind: "choice",
      q: "Sản phẩm chuyên môn hoá nào sau đây tiêu biểu cho Trung du và miền núi phía Bắc?",
      options: ["Cao su, điều.", "Chè, cây ăn quả cận nhiệt, trâu.", "Lúa, cá tra.", "Dừa, tôm."],
      answer: 1,
      explain: "Vùng có mùa đông lạnh, địa hình đồi núi, hợp với chè, cây cận nhiệt và chăn nuôi trâu.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về tổ chức lãnh thổ nông nghiệp ở nước ta.",
      statements: [
        { text: "Kinh tế trang trại góp phần đưa nông nghiệp lên sản xuất hàng hoá.", answer: true, explain: "Trang trại sản xuất chủ yếu để bán, quy mô lớn hơn hộ gia đình, áp dụng kĩ thuật." },
        { text: "Đặt nhà máy chế biến gần vùng chuyên canh làm tăng chi phí vận chuyển nguyên liệu.", answer: false, explain: "Ngược lại: chế biến tại chỗ giúp giảm chi phí vận chuyển và hao hụt nông sản." },
        { text: "Đông Nam Bộ là vùng chuyên canh cao su và điều lớn của cả nước.", answer: true, explain: "Đất xám, đất badan và khí hậu cận xích đạo của vùng rất hợp cao su, điều." },
        { text: "Mỗi vùng nông nghiệp chỉ nên sản xuất duy nhất một loại nông sản.", answer: false, explain: "Chuyên môn hoá cần kết hợp đa dạng hoá để giảm rủi ro thị trường và thiên tai." },
      ],
    },
    {
      kind: "choice",
      q: "Lợi ích chính của khu nông nghiệp ứng dụng công nghệ cao là",
      options: [
        "tạo ra giống và nông sản có năng suất, chất lượng cao, đồng thời chuyển giao kĩ thuật cho nông dân.",
        "thay thế hoàn toàn các vùng chuyên canh.",
        "chỉ để phục vụ du lịch.",
        "làm tăng diện tích đất bỏ hoang.",
      ],
      answer: 0,
      explain: "Khu công nghệ cao là nơi nghiên cứu, thử nghiệm, sản xuất giống và nông sản chất lượng cao, rồi lan toả kĩ thuật ra vùng sản xuất.",
    },
    {
      kind: "choice",
      q: "Nguyên nhân chủ yếu làm hướng chuyên môn hoá nông nghiệp khác nhau giữa các vùng là sự khác nhau về",
      options: [
        "số lượng trường đại học.",
        "diện tích lãnh thổ.",
        "số thành phố trực thuộc Trung ương.",
        "điều kiện sinh thái nông nghiệp (đất, khí hậu, nước) và điều kiện kinh tế - xã hội.",
      ],
      answer: 3,
      explain: "Đất, khí hậu, nguồn nước cùng tập quán, hạ tầng, thị trường quyết định mỗi vùng mạnh về cây, con nào.",
    },
    {
      kind: "short",
      q: "Một trang trại (số liệu giả định) trồng 12 ha thanh long, năng suất 25 tấn/ha, bán với giá 14 triệu đồng/tấn. Doanh thu của trang trại là bao nhiêu triệu đồng?",
      answer: "4200",
      steps: [
        "Sản lượng = diện tích × năng suất = 12 × 25 = 300 tấn.",
        "Doanh thu = sản lượng × giá bán = 300 × 14 = 4 200 triệu đồng.",
        "Đáp số: 4 200 triệu đồng.",
      ],
    },
  ],
};

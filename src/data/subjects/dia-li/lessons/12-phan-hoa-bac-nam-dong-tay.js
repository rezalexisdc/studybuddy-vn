// Địa lí 12, chương 1: Thiên nhiên phân hoá theo Bắc - Nam và Đông - Tây.
export default {
  title: "Thiên nhiên phân hoá theo Bắc - Nam và Đông - Tây",
  goals: [
    "So sánh được thiên nhiên phần lãnh thổ phía Bắc và phần lãnh thổ phía Nam.",
    "Trình bày được sự phân hoá thiên nhiên theo chiều Đông - Tây.",
    "Giải thích được nguyên nhân của các sự phân hoá đó.",
  ],
  blocks: [
    { type: "heading", text: "Phân hoá theo chiều Bắc - Nam" },
    {
      type: "text",
      text: "Nguyên nhân: lãnh thổ kéo dài trên khoảng 15 vĩ độ nên góc nhập xạ và lượng bức xạ tăng dần từ Bắc vào Nam. Thêm vào đó, gió mùa Đông Bắc chỉ ảnh hưởng mạnh ở phía Bắc và yếu dần khi xuống phía Nam. Ranh giới giữa hai phần lãnh thổ là dãy Bạch Mã (khoảng vĩ tuyến 16°B).",
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Phần lãnh thổ phía Bắc", "Phần lãnh thổ phía Nam"],
        rows: [
          ["Phạm vi", "Từ dãy Bạch Mã trở ra", "Từ dãy Bạch Mã trở vào"],
          ["Kiểu khí hậu", "Nhiệt đới ẩm gió mùa có mùa đông lạnh", "Cận xích đạo gió mùa, nóng quanh năm"],
          ["Nhiệt độ trung bình năm", "Trên 20°C", "Trên 25°C"],
          ["Mùa lạnh", "Có 2 đến 3 tháng nhiệt độ dưới 18°C", "Không có tháng nào dưới 20°C"],
          ["Biên độ nhiệt năm", "Lớn", "Nhỏ"],
          ["Phân mùa", "Mùa đông và mùa hạ", "Mùa mưa và mùa khô"],
          ["Cảnh quan tiêu biểu", "Đới rừng nhiệt đới gió mùa", "Đới rừng cận xích đạo gió mùa"],
          ["Sinh vật", "Loài nhiệt đới chiếm ưu thế; có cả loài cận nhiệt, ôn đới (dẻ, re, sa mu, pơ mu), thú lông dày", "Loài nhiệt đới, xích đạo; cây họ Dầu; có rừng thưa nhiệt đới khô ở Tây Nguyên; thú lớn như voi, hổ, báo, bò rừng"],
        ],
      },
    },
    {
      type: "key",
      title: "Hai quy luật theo vĩ độ",
      text: "Đi từ Bắc vào Nam: nhiệt độ trung bình năm tăng dần, biên độ nhiệt năm giảm dần. Nguyên nhân chính của biên độ nhiệt lớn ở miền Bắc là mùa đông lạnh do gió mùa Đông Bắc.",
    },
    { type: "heading", text: "Phân hoá theo chiều Đông - Tây" },
    {
      type: "text",
      text: "Từ đông sang tây, thiên nhiên nước ta chia thành ba dải rõ rệt.",
    },
    {
      type: "list",
      items: [
        "Vùng biển và thềm lục địa: rộng gấp khoảng ba lần diện tích đất liền. Thềm lục địa phía Bắc và phía Nam nông, rộng; thềm lục địa Nam Trung Bộ hẹp, sâu. Thiên nhiên vùng biển đa dạng, giàu có, tiêu biểu cho vùng biển nhiệt đới gió mùa.",
        "Vùng đồng bằng ven biển: đồng bằng Bắc Bộ và Nam Bộ rộng, bãi triều thấp phẳng, thềm lục địa nông. Dải đồng bằng ven biển Trung Bộ hẹp ngang, bị các nhánh núi chia cắt, bờ biển khúc khuỷu, có nhiều cồn cát, đầm phá, vịnh nước sâu.",
        "Vùng đồi núi: phân hoá phức tạp do tác động của gió mùa kết hợp với hướng các dãy núi.",
      ],
    },
    { type: "heading", text: "Hai cặp đối lập ở vùng đồi núi" },
    {
      type: "list",
      items: [
        "Đông Bắc và Tây Bắc: vùng núi Đông Bắc có các cánh cung mở ra phía bắc, đón gió mùa Đông Bắc trực tiếp nên mùa đông đến sớm, lạnh nhất nước, cảnh quan mang sắc thái cận nhiệt. Tây Bắc được dãy Hoàng Liên Sơn che chắn nên vùng núi thấp phía nam có mùa đông ấm hơn, ngắn hơn; còn vùng núi cao Tây Bắc thì lạnh do độ cao.",
        "Đông Trường Sơn và Tây Nguyên: khi ven biển Trung Bộ mưa vào thu đông (đón gió hướng đông bắc từ biển) thì Tây Nguyên là mùa khô. Khi Tây Nguyên vào mùa mưa (đón gió Tây Nam đầu mùa hạ) thì ven biển Trung Bộ chịu gió phơn khô nóng.",
      ],
    },
    {
      type: "key",
      title: "Nguyên nhân phân hoá Đông - Tây",
      text: "Do khoảng cách đến biển và do các dãy núi chắn gió. Sườn đón gió mưa nhiều, sườn khuất gió khô. Hướng núi kết hợp với hướng gió mùa quyết định nơi nào mưa, mùa nào mưa.",
    },
    {
      type: "example",
      q: "Cho bảng số liệu nhiệt độ của ba địa điểm. Tính biên độ nhiệt năm của từng địa điểm và rút ra nhận xét.",
      table: {
        head: ["Địa điểm", "Tháng lạnh nhất (°C)", "Tháng nóng nhất (°C)", "Trung bình năm (°C)"],
        rows: [
          ["Hà Nội", "16,4", "28,9", "23,5"],
          ["Huế", "19,7", "29,4", "25,1"],
          ["TP. Hồ Chí Minh", "25,7", "28,9", "27,1"],
        ],
      },
      steps: [
        "Biên độ nhiệt năm = nhiệt độ tháng nóng nhất - nhiệt độ tháng lạnh nhất.",
        "Hà Nội: 28,9 - 16,4 = 12,5°C.",
        "Huế: 29,4 - 19,7 = 9,7°C.",
        "TP. Hồ Chí Minh: 28,9 - 25,7 = 3,2°C.",
        "Nhận xét: từ Bắc vào Nam, nhiệt độ trung bình năm tăng dần (23,5; 25,1; 27,1°C), biên độ nhiệt năm giảm dần (12,5; 9,7; 3,2°C).",
        "Giải thích: nhiệt độ tháng nóng nhất gần như nhau, khác nhau chủ yếu ở tháng lạnh nhất. Càng vào Nam càng gần Xích đạo và ảnh hưởng của gió mùa Đông Bắc càng yếu.",
      ],
    },
    {
      type: "example",
      q: "Vì sao vào tháng 10, tháng 11 ven biển Trung Bộ mưa rất lớn trong khi Tây Nguyên đã bước vào mùa khô?",
      steps: [
        "Thời gian này gió có hướng đông bắc (Tín phong bán cầu Bắc, gió mùa Đông Bắc) thổi từ biển vào.",
        "Ven biển Trung Bộ nằm ở sườn đông dãy Trường Sơn, là sườn đón gió, lại chịu thêm bão và dải hội tụ nhiệt đới nên mưa lớn.",
        "Tây Nguyên nằm ở sườn tây, khuất gió nên ít mưa, bắt đầu mùa khô.",
        "Kết luận: dãy Trường Sơn chắn gió tạo ra sự đối lập mùa mưa, mùa khô giữa hai sườn. Đây là biểu hiện của sự phân hoá Đông - Tây.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Thiên nhiên phần lãnh thổ phía Nam nước ta mang sắc thái của vùng khí hậu",
      options: ["cận xích đạo gió mùa.", "nhiệt đới ẩm có mùa đông lạnh.", "cận nhiệt đới gió mùa.", "nhiệt đới khô."],
      answer: 0,
      explain: "Từ dãy Bạch Mã trở vào, khí hậu nóng quanh năm, nhiệt độ trung bình năm trên 25°C, có mùa mưa và mùa khô: khí hậu cận xích đạo gió mùa.",
    },
    {
      kind: "choice",
      q: "Nguyên nhân chủ yếu làm biên độ nhiệt năm ở phía Bắc lớn hơn ở phía Nam là do phía Bắc",
      options: [
        "có mùa hạ nóng hơn nhiều so với phía Nam.",
        "có địa hình núi cao hơn.",
        "nằm xa biển hơn.",
        "chịu ảnh hưởng mạnh của gió mùa Đông Bắc.",
      ],
      answer: 3,
      explain: "Gió mùa Đông Bắc làm nhiệt độ mùa đông ở phía Bắc hạ thấp, trong khi nhiệt độ mùa hạ hai miền gần như nhau. Vì thế chênh lệch giữa tháng nóng nhất và lạnh nhất ở phía Bắc lớn.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về sự phân hoá thiên nhiên theo chiều Đông - Tây.",
      statements: [
        { text: "Thềm lục địa ở Nam Trung Bộ hẹp và sâu hơn thềm lục địa ở Bắc Bộ và Nam Bộ.", answer: true, explain: "Ở Nam Trung Bộ núi ăn lan ra sát biển, thềm lục địa thu hẹp, tiếp giáp vùng biển nước sâu." },
        { text: "Vùng núi Đông Bắc có mùa đông đến muộn và kết thúc sớm hơn vùng núi thấp Tây Bắc.", answer: false, explain: "Đông Bắc đón gió mùa Đông Bắc trực tiếp nên mùa đông đến sớm và kết thúc muộn. Tây Bắc được dãy Hoàng Liên Sơn che chắn." },
        { text: "Khi Tây Nguyên mưa lớn vào đầu mùa hạ thì ven biển Trung Bộ có gió phơn khô nóng.", answer: true, explain: "Gió Tây Nam gây mưa ở sườn tây (Tây Nguyên), vượt dãy Trường Sơn trở nên khô nóng ở sườn đông." },
        { text: "Sự phân hoá Đông - Tây ở vùng đồi núi chủ yếu do sự khác nhau về vĩ độ.", answer: false, explain: "Nguyên nhân chủ yếu là tác động của gió mùa kết hợp với hướng các dãy núi. Vĩ độ giải thích phân hoá Bắc - Nam." },
      ],
    },
    {
      kind: "short",
      q: "Một địa điểm ở miền Bắc có nhiệt độ trung bình tháng 1 là 13,3°C và tháng 7 là 27,0°C. Biên độ nhiệt năm của địa điểm này là bao nhiêu °C?",
      answer: "13,7",
      steps: ["Biên độ nhiệt năm = nhiệt độ tháng nóng nhất - nhiệt độ tháng lạnh nhất.", "27,0 - 13,3 = 13,7°C."],
    },
    {
      kind: "choice",
      q: "Loài cây nào sau đây tiêu biểu cho thiên nhiên phần lãnh thổ phía Nam?",
      options: ["Sa mu.", "Pơ mu.", "Cây họ Dầu.", "Dẻ."],
      answer: 2,
      explain: "Cây họ Dầu là loài nhiệt đới, đặc trưng cho rừng cận xích đạo gió mùa phía Nam. Sa mu, pơ mu, dẻ là các loài cận nhiệt và ôn đới, gặp ở phía Bắc.",
    },
  ],
};

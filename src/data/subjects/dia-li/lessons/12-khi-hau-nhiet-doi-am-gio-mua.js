// Địa lí 12, chương 1: Thiên nhiên nhiệt đới ẩm gió mùa - khí hậu.
export default {
  title: "Thiên nhiên nhiệt đới ẩm gió mùa: khí hậu",
  goals: [
    "Trình bày được ba tính chất của khí hậu nước ta: nhiệt đới, ẩm, gió mùa.",
    "Phân biệt được nguồn gốc, hướng, thời gian, phạm vi và kiểu thời tiết của từng loại gió.",
    "Giải thích được một số hiện tượng thời tiết: mưa phùn, gió phơn khô nóng, mùa khô ở Nam Bộ và Tây Nguyên.",
  ],
  blocks: [
    { type: "heading", text: "Tính chất nhiệt đới" },
    {
      type: "list",
      items: [
        "Nguyên nhân: nước ta nằm trong vùng nội chí tuyến, mọi nơi trong năm đều có hai lần Mặt Trời lên thiên đỉnh.",
        "Biểu hiện: tổng bức xạ lớn, cân bằng bức xạ dương quanh năm.",
        "Nhiệt độ trung bình năm cả nước đều trên 20°C (trừ vùng núi cao).",
        "Nhiều nắng: tổng số giờ nắng từ 1 400 đến 3 000 giờ mỗi năm tuỳ nơi.",
      ],
    },
    { type: "heading", text: "Lượng mưa, độ ẩm lớn" },
    {
      type: "list",
      items: [
        "Nguyên nhân: các khối khí đi qua biển mang nhiều hơi nước vào đất liền.",
        "Lượng mưa trung bình năm từ 1 500 đến 2 000 mm. Ở sườn núi đón gió biển và các khối núi cao có thể đến 3 500 - 4 000 mm.",
        "Độ ẩm không khí cao, trên 80%. Cân bằng ẩm luôn dương (mưa nhiều hơn bốc hơi).",
      ],
    },
    { type: "heading", text: "Gió mùa" },
    {
      type: "text",
      text: "Nước ta nằm trong vùng nội chí tuyến bán cầu Bắc nên có Tín phong bán cầu Bắc thổi quanh năm. Nhưng khí hậu chịu ảnh hưởng mạnh của các khối khí hoạt động theo mùa, tạo ra hai mùa gió chính. Tín phong chỉ mạnh lên vào thời kì chuyển tiếp giữa hai mùa và khi gió mùa suy yếu.",
    },
    {
      type: "table",
      table: {
        head: ["Loại gió", "Thời gian", "Nguồn gốc, hướng", "Phạm vi và thời tiết"],
        rows: [
          ["Gió mùa Đông Bắc", "Tháng 11 đến tháng 4", "Khối khí lạnh phương Bắc, hướng đông bắc", "Miền Bắc (từ dãy Bạch Mã trở ra). Nửa đầu mùa đông lạnh khô, nửa sau lạnh ẩm, có mưa phùn ở ven biển và đồng bằng Bắc Bộ, Bắc Trung Bộ"],
          ["Tín phong bán cầu Bắc", "Mùa đông, rõ ở phía nam", "Áp cao cận chí tuyến Bắc bán cầu, hướng đông bắc", "Gây mưa cho ven biển Trung Bộ; gây mùa khô cho Nam Bộ và Tây Nguyên"],
          ["Gió Tây Nam đầu mùa hạ", "Tháng 5 đến tháng 7", "Khối khí nhiệt đới ẩm từ Bắc Ấn Độ Dương, hướng tây nam", "Mưa lớn cho Nam Bộ và Tây Nguyên. Vượt dãy Trường Sơn và các dãy núi biên giới Việt - Lào gây gió phơn khô nóng ở ven biển Trung Bộ và phía nam Tây Bắc"],
          ["Gió mùa Tây Nam giữa và cuối mùa hạ", "Tháng 6 đến tháng 10", "Tín phong bán cầu Nam vượt Xích đạo, hướng tây nam", "Cùng dải hội tụ nhiệt đới gây mưa cho cả nước. Ở Bắc Bộ gió đổi hướng thành đông nam do áp thấp Bắc Bộ hút vào"],
        ],
      },
    },
    {
      type: "key",
      title: "Hệ quả của gió mùa: sự phân mùa khí hậu",
      text: "Miền Bắc: mùa đông lạnh, ít mưa; mùa hạ nóng ẩm, mưa nhiều. Miền Nam: mùa mưa và mùa khô rõ rệt. Giữa Tây Nguyên và đồng bằng ven biển Trung Trung Bộ, Nam Trung Bộ có sự đối lập về mùa mưa, mùa khô.",
    },
    {
      type: "key",
      title: "Cặp nguyên nhân - hiện tượng hay hỏi",
      text: "Mưa phùn cuối đông ở Bắc Bộ: gió mùa Đông Bắc đi lệch qua biển nên ẩm. Gió phơn (gió Lào) khô nóng: gió Tây Nam vượt núi. Mùa khô sâu sắc ở Nam Bộ, Tây Nguyên: Tín phong bán cầu Bắc. Mưa thu đông ở ven biển Trung Bộ: Tín phong, gió hướng đông bắc gặp núi cùng với bão, dải hội tụ.",
    },
    { type: "heading", text: "Vì sao gió vượt núi lại khô nóng?" },
    {
      type: "text",
      text: "Không khí ẩm bị đẩy lên cao ở sườn đón gió, lạnh đi và gây mưa. Sang sườn bên kia, không khí đã mất hơi nước, đi xuống và nóng lên nhanh (trung bình cứ xuống 100 m tăng khoảng 1°C). Vì vậy sườn khuất gió khô và nóng.",
    },
    {
      type: "example",
      q: "Vì sao cùng trong mùa đông, Hà Nội có thời tiết lạnh còn Thành phố Hồ Chí Minh vẫn nóng và khô?",
      steps: [
        "Mùa đông, khối khí lạnh phương Bắc tràn xuống nước ta theo hướng đông bắc, tạo nên gió mùa Đông Bắc.",
        "Hà Nội ở miền Bắc, đón gió mùa Đông Bắc trực tiếp nên có mùa đông lạnh.",
        "Càng xuống phía nam, khối khí lạnh càng bị biến tính, suy yếu và gần như bị chặn lại ở dãy Bạch Mã.",
        "Thành phố Hồ Chí Minh nằm xa về phía nam, gần Xích đạo hơn nên nền nhiệt cao quanh năm.",
        "Lúc này ở phía nam Tín phong bán cầu Bắc chiếm ưu thế. Gió này khô, ổn định nên Nam Bộ có mùa khô.",
        "Kết luận: Hà Nội lạnh vì gió mùa Đông Bắc; Thành phố Hồ Chí Minh nóng, khô vì không chịu ảnh hưởng của gió mùa Đông Bắc và chịu tác động của Tín phong bán cầu Bắc.",
      ],
    },
    {
      type: "example",
      q: "Gió Tây Nam ẩm thổi lên một dãy núi. Ở chân sườn đón gió (độ cao 0 m) nhiệt độ là 26°C. Đỉnh núi cao 2 000 m. Lên cao, nhiệt độ giảm 0,6°C mỗi 100 m; xuống sườn khuất gió, nhiệt độ tăng 1°C mỗi 100 m. Tính nhiệt độ ở chân sườn khuất gió (độ cao 0 m).",
      steps: [
        "Lên đỉnh, nhiệt độ giảm: 2 000 : 100 × 0,6 = 12°C.",
        "Nhiệt độ tại đỉnh: 26 - 12 = 14°C.",
        "Xuống chân sườn khuất gió, nhiệt độ tăng: 2 000 : 100 × 1 = 20°C.",
        "Nhiệt độ ở chân sườn khuất gió: 14 + 20 = 34°C.",
        "Nhận xét: cùng độ cao nhưng sườn khuất gió nóng hơn sườn đón gió 8°C. Đó là hiệu ứng phơn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Kiểu thời tiết lạnh ẩm, có mưa phùn vào nửa sau mùa đông ở đồng bằng Bắc Bộ là do gió mùa Đông Bắc",
      options: [
        "đi qua lục địa phương Bắc rộng lớn.",
        "di chuyển lệch về phía đông, qua biển.",
        "gặp dãy Bạch Mã chắn lại.",
        "kết hợp với gió Tây Nam từ Ấn Độ Dương.",
      ],
      answer: 1,
      explain: "Nửa sau mùa đông, khối khí lạnh di chuyển lệch về phía đông, đi qua biển nên được tăng ẩm, gây thời tiết lạnh ẩm, mưa phùn cho ven biển và đồng bằng Bắc Bộ, Bắc Trung Bộ.",
    },
    {
      kind: "choice",
      q: "Loại gió gây ra mùa khô cho Nam Bộ và Tây Nguyên là",
      options: ["gió mùa Đông Bắc.", "gió mùa Tây Nam.", "gió phơn Tây Nam.", "Tín phong bán cầu Bắc."],
      answer: 3,
      explain: "Vào mùa đông, phía nam dãy Bạch Mã chịu tác động chủ yếu của Tín phong bán cầu Bắc hướng đông bắc. Gió này khô, ổn định nên Nam Bộ và Tây Nguyên có mùa khô. Gió mùa Đông Bắc hầu như không xuống tới đây.",
    },
    {
      kind: "tf",
      q: "Cho thông tin: Vào đầu mùa hạ, khối khí nhiệt đới ẩm từ Bắc Ấn Độ Dương di chuyển theo hướng tây nam vào nước ta.",
      statements: [
        { text: "Khối khí này gây mưa lớn cho Nam Bộ và Tây Nguyên.", answer: true, explain: "Nam Bộ và Tây Nguyên đón gió trực tiếp nên có mưa lớn vào đầu mùa hạ." },
        { text: "Khi vượt dãy Trường Sơn, khối khí này gây mưa lớn cho đồng bằng ven biển Trung Bộ.", answer: false, explain: "Vượt núi, khối khí trở nên khô nóng, gây gió phơn (gió Lào) cho ven biển Trung Bộ và phía nam Tây Bắc." },
        { text: "Đây là nguyên nhân làm cho mùa mưa ở ven biển Trung Bộ đến muộn, lệch về thu đông.", answer: true, explain: "Đầu mùa hạ ven biển Trung Bộ khuất gió, khô nóng. Mưa ở đây tập trung vào thu đông khi có gió hướng đông bắc từ biển, bão và dải hội tụ." },
        { text: "Khối khí này có nguồn gốc từ áp cao cận chí tuyến bán cầu Nam.", answer: false, explain: "Khối khí đầu mùa hạ xuất phát từ Bắc Ấn Độ Dương. Tín phong bán cầu Nam vượt Xích đạo mới là gió mùa Tây Nam giữa và cuối mùa hạ." },
      ],
    },
    {
      kind: "choice",
      q: "Biểu hiện nào sau đây thể hiện tính chất nhiệt đới của khí hậu nước ta?",
      options: [
        "Cân bằng bức xạ dương quanh năm.",
        "Độ ẩm không khí trên 80%.",
        "Cân bằng ẩm luôn dương.",
        "Trong năm có hai mùa gió.",
      ],
      answer: 0,
      explain: "Tính nhiệt đới thể hiện ở tổng bức xạ lớn, cân bằng bức xạ dương quanh năm, nhiệt độ trung bình năm trên 20°C. Độ ẩm và cân bằng ẩm thể hiện tính ẩm; hai mùa gió thể hiện tính gió mùa.",
    },
    {
      kind: "short",
      q: "Gió ẩm thổi lên một dãy núi cao 1 500 m. Ở chân sườn đón gió (0 m) nhiệt độ là 27°C. Lên cao nhiệt độ giảm 0,6°C mỗi 100 m; xuống sườn khuất gió nhiệt độ tăng 1°C mỗi 100 m. Nhiệt độ ở chân sườn khuất gió (0 m) là bao nhiêu °C?",
      answer: "33",
      steps: [
        "Lên đỉnh, nhiệt độ giảm: 1 500 : 100 × 0,6 = 9°C. Tại đỉnh: 27 - 9 = 18°C.",
        "Xuống núi, nhiệt độ tăng: 1 500 : 100 × 1 = 15°C.",
        "Nhiệt độ ở chân sườn khuất gió: 18 + 15 = 33°C.",
      ],
    },
  ],
};

// Địa lí 10, chương 4: Mưa và sự phân bố mưa. Mọi bảng số liệu trong bài là số liệu giả định.
const MONTHS = ["Tháng", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

export default {
  title: "Mưa và sự phân bố mưa",
  goals: [
    "Trình bày được các nhân tố ảnh hưởng đến lượng mưa: khí áp, frông, gió, dòng biển, địa hình.",
    "Trình bày được sự phân bố mưa trên Trái Đất theo vĩ độ và theo lục địa - đại dương.",
    "Tính được tổng lượng mưa, tỉ lệ mưa mùa mưa và cân bằng ẩm.",
  ],
  blocks: [
    {
      type: "text",
      text: "Mưa xảy ra khi không khí ẩm bốc lên cao, lạnh đi, hơi nước ngưng tụ thành hạt đủ lớn và rơi xuống. Nơi nào không khí dễ bốc lên và có nhiều hơi ẩm thì mưa nhiều.",
    },
    { type: "heading", text: "Các nhân tố ảnh hưởng đến lượng mưa" },
    {
      type: "list",
      items: [
        "Khí áp: vùng áp thấp hút gió và đẩy không khí bốc lên nên mưa nhiều. Vùng áp cao không khí đi xuống, khó tạo mây, nên mưa ít.",
        "Frông: nơi hai khối khí khác nhau gặp nhau, không khí nóng bị đẩy lên cao, gây mưa. Dải hội tụ nhiệt đới đi qua thường kèm mưa lớn.",
        "Gió: Tín phong khô nên ít mưa. Gió Tây ôn đới và gió mùa thổi từ biển vào mang nhiều hơi ẩm, gây mưa nhiều.",
        "Dòng biển: ven bờ có dòng biển nóng thì không khí ẩm, mưa nhiều. Ven bờ có dòng biển lạnh thì không khí lạnh, khó bốc lên, mưa ít; nhiều hoang mạc nằm ở đây.",
        "Địa hình: sườn đón gió mưa nhiều, sườn khuất gió mưa ít. Lên cao mưa tăng dần, nhưng chỉ tới một độ cao nhất định rồi giảm.",
      ],
    },
    { type: "heading", text: "Mưa phân bố thế nào trên Trái Đất?" },
    {
      type: "list",
      items: [
        "Theo vĩ độ: mưa nhiều nhất ở vùng xích đạo; tương đối ít ở hai vùng chí tuyến; mưa nhiều ở hai vùng ôn đới; mưa ít nhất ở hai vùng cực.",
        "Theo lục địa và đại dương: càng xa đại dương, mưa càng ít. Cùng một vĩ độ, bờ đông và bờ tây của lục địa có lượng mưa khác nhau do gió và dòng biển khác nhau.",
      ],
    },
    {
      type: "key",
      title: "Ba công thức với bảng lượng mưa",
      text: "Tổng lượng mưa năm = cộng lượng mưa 12 tháng. Tháng mưa là tháng có lượng mưa từ 100 mm trở lên; mùa mưa gồm các tháng mưa liên tiếp. Cân bằng ẩm = lượng mưa − lượng bốc hơi (dương là thừa ẩm, âm là thiếu ẩm).",
    },
    {
      type: "example",
      q: "Dựa vào bảng lượng mưa của trạm Y, tính tổng lượng mưa năm, xác định mùa mưa và tính tỉ lệ lượng mưa mùa mưa so với cả năm (làm tròn đến một chữ số thập phân).",
      table: { head: MONTHS, rows: [["Lượng mưa (mm)", "20", "25", "45", "90", "190", "240", "310", "330", "280", "150", "60", "25"]] },
      steps: [
        "Tổng lượng mưa: 20 + 25 + 45 + 90 + 190 + 240 + 310 + 330 + 280 + 150 + 60 + 25 = 1 765 mm.",
        "Các tháng có lượng mưa từ 100 mm trở lên: tháng 5 đến tháng 10. Đó là mùa mưa.",
        "Lượng mưa mùa mưa: 190 + 240 + 310 + 330 + 280 + 150 = 1 500 mm.",
        "Tỉ lệ: 1 500 : 1 765 × 100 ≈ 84,99, làm tròn được 85,0%.",
      ],
    },
    {
      type: "example",
      q: "Trạm Y có tổng lượng mưa năm 1 765 mm và lượng bốc hơi 920 mm. Tính cân bằng ẩm và cho biết trạm thừa hay thiếu ẩm.",
      steps: [
        "Cân bằng ẩm = lượng mưa − lượng bốc hơi.",
        "1 765 − 920 = 845 mm.",
        "Kết quả dương nên trạm Y thừa ẩm, cân bằng ẩm là +845 mm.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Một trạm có lượng mưa năm 2 340 mm và lượng bốc hơi 1 180 mm. Cân bằng ẩm của trạm là bao nhiêu mm?",
      answer: "1160",
      steps: ["Cân bằng ẩm = 2 340 − 1 180.", "= 1 160 mm.", "Đáp số: 1 160 (thừa ẩm)."],
    },
    {
      kind: "short",
      q: "Một trạm có tổng lượng mưa năm 1 600 mm, trong đó mùa mưa có 1 280 mm. Lượng mưa mùa mưa chiếm bao nhiêu phần trăm cả năm?",
      answer: "80",
      steps: ["Tỉ lệ = 1 280 : 1 600 × 100.", "= 80%.", "Đáp số: 80."],
    },
    {
      kind: "choice",
      q: "Vì sao nhiều hoang mạc lớn nằm ở ven bờ tây các lục địa, gần chí tuyến?",
      options: [
        "Do có dòng biển lạnh chảy ven bờ và áp cao cận chí tuyến, không khí khó bốc lên.",
        "Do gió Tây ôn đới thổi quanh năm mang nhiều hơi ẩm.",
        "Do nằm ở vùng áp thấp xích đạo.",
        "Do có dòng biển nóng chảy ven bờ.",
      ],
      answer: 0,
      explain: "Vùng gần chí tuyến chịu áp cao, không khí đi xuống. Thêm dòng biển lạnh ven bờ tây làm không khí lạnh ở dưới, khó bốc lên tạo mưa, nên hình thành hoang mạc.",
    },
    {
      kind: "choice",
      q: "Theo vĩ độ, khu vực nào có lượng mưa nhiều nhất trên Trái Đất?",
      options: ["Vùng chí tuyến.", "Vùng xích đạo.", "Vùng cực.", "Vùng cận cực."],
      answer: 1,
      explain: "Vùng xích đạo có áp thấp, nhiệt độ cao, nhiều đại dương và rừng, không khí ẩm bốc lên mạnh nên mưa nhiều nhất.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về mưa.",
      statements: [
        {
          text: "Vùng áp cao thường có mưa nhiều.",
          answer: false,
          explain: "Ở vùng áp cao không khí đi xuống, khó ngưng tụ thành mây, nên ít mưa.",
        },
        {
          text: "Sườn núi đón gió ẩm thường mưa nhiều hơn sườn khuất gió.",
          answer: true,
          explain: "Gió ẩm gặp núi bị đẩy lên cao, lạnh đi, hơi nước ngưng tụ gây mưa ở sườn đón gió.",
        },
        {
          text: "Lượng mưa luôn tăng mãi theo độ cao, núi càng cao đỉnh càng mưa nhiều.",
          answer: false,
          explain: "Mưa chỉ tăng tới một độ cao nhất định. Lên cao hơn nữa, không khí đã mất phần lớn hơi ẩm nên mưa giảm.",
        },
        {
          text: "Hai vùng cực là nơi có lượng mưa ít nhất.",
          answer: true,
          explain: "Vùng cực rất lạnh, có áp cao, không khí chứa rất ít hơi nước nên mưa (tuyết) rất ít.",
        },
      ],
    },
  ],
};

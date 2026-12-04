// Địa lí 10, chương 4: Khí áp và gió. Số liệu nhiệt độ trong các bài tính là số liệu giả định.
export default {
  title: "Khí áp và gió",
  goals: [
    "Nêu được nguyên nhân làm thay đổi khí áp và sự phân bố các đai khí áp trên Trái Đất.",
    "Trình bày được các loại gió chính: Tín phong, gió Tây ôn đới, gió Đông cực, gió mùa và một số gió địa phương.",
    "Tính được nhiệt độ hai bên sườn núi khi có gió phơn.",
  ],
  blocks: [
    { type: "heading", text: "Khí áp" },
    {
      type: "text",
      text: "Khí áp là sức nén của không khí lên bề mặt Trái Đất. Khí áp thay đổi theo ba nhân tố:",
    },
    {
      type: "list",
      items: [
        "Theo độ cao: càng lên cao, không khí càng loãng, khí áp càng giảm.",
        "Theo nhiệt độ: không khí nóng nở ra, nhẹ đi nên khí áp giảm; không khí lạnh co lại nên khí áp tăng.",
        "Theo độ ẩm: không khí chứa nhiều hơi nước thì nhẹ hơn, khí áp giảm.",
      ],
    },
    {
      type: "text",
      text: "Trên Trái Đất có 7 đai khí áp xen kẽ nhau và đối xứng qua đai áp thấp xích đạo. Gió luôn thổi từ nơi khí áp cao về nơi khí áp thấp.",
    },
    {
      type: "table",
      table: {
        head: ["Vĩ độ (gần đúng)", "Đai khí áp", "Gió thổi tới đai bên cạnh"],
        rows: [
          ["Hai cực", "Áp cao cực", "Gió Đông cực thổi về áp thấp ôn đới"],
          ["Khoảng 60° B và N", "Áp thấp ôn đới", "Nơi đón gió Tây ôn đới và gió Đông cực"],
          ["Khoảng 30° B và N", "Áp cao cận chí tuyến", "Tín phong thổi về xích đạo; gió Tây ôn đới thổi về 60°"],
          ["Xích đạo", "Áp thấp xích đạo", "Nơi đón Tín phong của hai bán cầu"],
        ],
      },
    },
    { type: "heading", text: "Các loại gió chính" },
    {
      type: "list",
      items: [
        "Tín phong (gió Mậu dịch): thổi từ áp cao cận chí tuyến về áp thấp xích đạo, quanh năm, khá đều. Ở bán cầu Bắc có hướng đông bắc, ở bán cầu Nam hướng đông nam. Tính chất khô, ít gây mưa.",
        "Gió Tây ôn đới: thổi từ áp cao cận chí tuyến về áp thấp ôn đới, quanh năm, hướng tây là chủ yếu (tây nam ở bán cầu Bắc, tây bắc ở bán cầu Nam). Mang hơi ẩm từ biển nên gây mưa nhiều.",
        "Gió Đông cực: thổi từ áp cao cực về áp thấp ôn đới, hướng đông là chủ yếu, lạnh và khô.",
        "Gió mùa: thổi theo mùa, hướng mùa hạ và mùa đông gần như ngược nhau. Nguyên nhân chính là lục địa và đại dương nóng lên, nguội đi khác nhau theo mùa, làm khí áp thay đổi.",
        "Gió đất, gió biển: ban ngày đất nóng nhanh hơn biển, gió thổi từ biển vào (gió biển); ban đêm đất nguội nhanh hơn, gió thổi từ đất ra biển (gió đất).",
      ],
    },
    {
      type: "key",
      title: "Gió phơn",
      text: "Gió phơn là gió khô và nóng ở sườn khuất gió. Ở sườn đón gió, không khí ẩm bốc lên, lạnh đi, hơi nước ngưng tụ gây mưa; nhiệt độ giảm khoảng 0,6°C mỗi 100 m. Sang sườn bên kia, không khí đã khô đi xuống, nóng lên khoảng 1°C mỗi 100 m. Ví dụ ở nước ta: gió Tây khô nóng ở Bắc Trung Bộ đầu mùa hạ.",
    },
    {
      type: "example",
      q: "Một khối khí ẩm có nhiệt độ 25°C ở chân sườn đón gió (độ cao 0 m), vượt qua dãy núi cao 2 000 m rồi xuống chân sườn khuất gió (độ cao 0 m). Tính nhiệt độ ở đỉnh núi và ở chân sườn khuất gió.",
      steps: [
        "Sườn đón gió: lên cao 2 000 m, mỗi 100 m giảm 0,6°C. Nhiệt độ giảm 2 000 : 100 × 0,6 = 12°C.",
        "Nhiệt độ ở đỉnh: 25 − 12 = 13°C.",
        "Sườn khuất gió: xuống 2 000 m, mỗi 100 m tăng 1°C. Nhiệt độ tăng 2 000 : 100 × 1 = 20°C.",
        "Nhiệt độ ở chân sườn khuất gió: 13 + 20 = 33°C.",
        "Nhận xét: cùng độ cao 0 m nhưng sườn khuất gió nóng hơn sườn đón gió 8°C, lại khô vì hơi nước đã mưa hết ở sườn bên kia.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Gió ẩm thổi tới chân sườn đón gió ở độ cao 200 m với nhiệt độ 22°C, vượt qua đỉnh núi cao 2 400 m rồi xuống chân sườn khuất gió ở độ cao 400 m. Tính nhiệt độ ở chân sườn khuất gió (°C). Sườn đón gió giảm 0,6°C/100 m, sườn khuất gió tăng 1°C/100 m.",
      answer: "28,8",
      steps: [
        "Sườn đón gió: lên 2 400 − 200 = 2 200 m, nhiệt độ giảm 2 200 : 100 × 0,6 = 13,2°C.",
        "Nhiệt độ ở đỉnh: 22 − 13,2 = 8,8°C.",
        "Sườn khuất gió: xuống 2 400 − 400 = 2 000 m, nhiệt độ tăng 2 000 : 100 × 1 = 20°C.",
        "Nhiệt độ ở chân sườn khuất gió: 8,8 + 20 = 28,8°C.",
      ],
    },
    {
      kind: "choice",
      q: "Ở bán cầu Bắc, Tín phong có hướng chủ yếu là",
      options: ["tây nam.", "tây bắc.", "đông bắc.", "đông nam."],
      answer: 2,
      explain: "Tín phong thổi từ áp cao cận chí tuyến về xích đạo, bị lệch về bên phải ở bán cầu Bắc nên có hướng đông bắc. Ở bán cầu Nam là hướng đông nam.",
    },
    {
      kind: "choice",
      q: "Vào buổi trưa nắng ở vùng ven biển, gió thường thổi theo hướng nào? Vì sao?",
      options: [
        "Từ đất ra biển, vì đất có khí áp cao hơn biển.",
        "Gió lặng hoàn toàn, vì đất và biển nóng như nhau.",
        "Theo hướng Tín phong, vì đây là gió quanh năm.",
        "Từ biển vào đất, vì đất nóng nhanh hơn nên khí áp thấp hơn biển.",
      ],
      answer: 3,
      explain: "Ban ngày đất nóng nhanh hơn biển, không khí trên đất nở ra, khí áp giảm. Gió thổi từ biển (áp cao hơn) vào đất (áp thấp hơn): đó là gió biển.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về khí áp và gió.",
      statements: [
        {
          text: "Khi nhiệt độ không khí tăng thì khí áp tăng.",
          answer: false,
          explain: "Không khí nóng nở ra, nhẹ đi, nên khí áp giảm.",
        },
        {
          text: "Gió Tây ôn đới thổi từ áp cao cận chí tuyến về áp thấp ôn đới.",
          answer: true,
          explain: "Đây là đúng nguồn và đích của gió Tây ôn đới, thổi quanh năm ở khoảng vĩ độ 30° - 60°.",
        },
        {
          text: "Gió Tây ôn đới thường mang theo nhiều hơi ẩm và gây mưa.",
          answer: true,
          explain: "Gió Tây ôn đới thổi từ đại dương vào bờ tây các lục địa ở vùng ôn đới, mang hơi ẩm nên gây mưa nhiều.",
        },
        {
          text: "Gió phơn ở sườn khuất gió có tính chất lạnh và ẩm.",
          answer: false,
          explain: "Gió phơn khô và nóng, vì hơi nước đã ngưng tụ thành mưa ở sườn đón gió, còn khi xuống dốc không khí nóng lên nhanh.",
        },
      ],
    },
  ],
};

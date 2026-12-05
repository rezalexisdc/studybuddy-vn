// Địa lí 10, chương 13: Phát triển bền vững và tăng trưởng xanh. Số liệu tỉnh, nước trong bài là số liệu giả định.
import { lineChart } from "../charts.js";

export default {
  title: "Phát triển bền vững và tăng trưởng xanh",
  goals: [
    "Trình bày được khái niệm và các trụ cột của phát triển bền vững.",
    "Trình bày được khái niệm, biểu hiện của tăng trưởng xanh và liên hệ với Việt Nam.",
    "Tính được mức giảm phát thải và tỉ trọng năng lượng tái tạo.",
  ],
  blocks: [
    { type: "heading", text: "Phát triển bền vững" },
    {
      type: "text",
      text: "Phát triển bền vững là sự phát triển đáp ứng được nhu cầu của thế hệ hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai. Khái niệm này được nêu trong báo cáo \"Tương lai chung của chúng ta\" của Liên hợp quốc năm 1987.",
    },
    {
      type: "key",
      title: "Ba trụ cột",
      text: "Phát triển bền vững phải kết hợp hài hoà ba mặt: bền vững về kinh tế (tăng trưởng ổn định, hiệu quả), bền vững về xã hội (công bằng, xoá đói giảm nghèo, giáo dục, y tế cho mọi người) và bền vững về môi trường (sử dụng hợp lí tài nguyên, bảo vệ môi trường, ứng phó biến đổi khí hậu).",
    },
    {
      type: "list",
      items: [
        "Năm 2015, Liên hợp quốc thông qua Chương trình nghị sự 2030 với 17 mục tiêu phát triển bền vững, như xoá nghèo, không còn nạn đói, giáo dục có chất lượng, năng lượng sạch, hành động vì khí hậu.",
        "Nếu chỉ chạy theo tăng trưởng kinh tế mà phá rừng, xả thải bừa bãi thì tài nguyên cạn kiệt, môi trường ô nhiễm, thế hệ sau phải gánh hậu quả.",
      ],
    },
    { type: "heading", text: "Tăng trưởng xanh" },
    {
      type: "text",
      text: "Tăng trưởng xanh là cách tăng trưởng kinh tế dựa trên việc dùng hiệu quả tài nguyên, giảm phát thải khí nhà kính và ô nhiễm, bảo vệ môi trường. Đây là con đường để đạt được phát triển bền vững.",
    },
    {
      type: "list",
      items: [
        "Giảm cường độ phát thải khí nhà kính, tăng dùng năng lượng tái tạo (gió, mặt trời, sinh khối).",
        "Xanh hoá sản xuất: công nghệ sạch, tiết kiệm năng lượng, kinh tế tuần hoàn (tái chế, tái sử dụng chất thải).",
        "Xanh hoá lối sống và tiêu dùng bền vững: dùng phương tiện công cộng, hạn chế đồ nhựa dùng một lần, tiết kiệm điện, nước.",
        "Việt Nam đã ban hành Chiến lược quốc gia về tăng trưởng xanh giai đoạn 2021 - 2030, tầm nhìn 2050, và cam kết đưa phát thải ròng về 0 vào năm 2050 (tại COP26, năm 2021).",
      ],
    },
    {
      type: "key",
      title: "Mức giảm phát thải",
      text: "Mức giảm (%) = (lượng năm gốc − lượng năm sau) : lượng năm gốc × 100. Luôn chia cho năm gốc, không chia cho năm sau.",
    },
    {
      type: "example",
      q: "Biểu đồ cho biết lượng phát thải khí nhà kính của tỉnh Z (số liệu giả định). Tỉnh đặt mục tiêu năm 2030 phát thải 102 triệu tấn CO₂ tương đương. Số liệu năm 2030 trên biểu đồ là mục tiêu. So với năm 2020, mục tiêu này giảm bao nhiêu %?",
      figure: lineChart({
        unit: "Triệu tấn CO₂ tương đương",
        labels: ["2010", "2015", "2020", "2030"],
        series: [{ name: "Phát thải", values: [90, 108, 120, 102] }],
        max: 140,
        step: 20,
      }),
      steps: [
        "Năm gốc là 2020 với 120 triệu tấn; năm 2030 là 102 triệu tấn.",
        "Lượng giảm: 120 − 102 = 18 triệu tấn.",
        "Mức giảm: 18 : 120 × 100 = 15%.",
        "Kết luận: tỉnh Z đặt mục tiêu giảm 15% phát thải so với năm 2020, đảo ngược xu hướng tăng của giai đoạn 2010 - 2020.",
      ],
    },
    {
      type: "example",
      q: "Một xí nghiệp dệt dùng nước thải đã xử lí để tưới cây, bán vải vụn cho cơ sở tái chế và lắp pin mặt trời trên mái. Những việc này thể hiện gì?",
      steps: [
        "Dùng lại nước, bán vải vụn để tái chế: giảm chất thải, là biểu hiện của kinh tế tuần hoàn.",
        "Lắp pin mặt trời: tăng năng lượng tái tạo, giảm phát thải khí nhà kính.",
        "Xí nghiệp vừa giảm chi phí (lợi ích kinh tế) vừa bảo vệ môi trường.",
        "Kết luận: đây là các biểu hiện của xanh hoá sản xuất, góp phần tăng trưởng xanh.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Ba trụ cột của phát triển bền vững là",
      options: [
        "kinh tế, xã hội và môi trường.",
        "công nghiệp, nông nghiệp và dịch vụ.",
        "dân số, lao động và việc làm.",
        "vốn, công nghệ và thị trường.",
      ],
      answer: 0,
      explain: "Phát triển bền vững đòi hỏi kết hợp hài hoà tăng trưởng kinh tế, tiến bộ và công bằng xã hội, bảo vệ môi trường.",
    },
    {
      kind: "choice",
      q: "Hoạt động nào sau đây là biểu hiện của xanh hoá lối sống và tiêu dùng bền vững?",
      options: [
        "Mở thêm nhà máy nhiệt điện than.",
        "Đi xe buýt, hạn chế dùng túi ni lông và đồ nhựa dùng một lần.",
        "Khai thác tối đa khoáng sản để xuất khẩu.",
        "Chặt rừng ngập mặn để mở rộng đầm nuôi tôm.",
      ],
      answer: 1,
      explain: "Đi phương tiện công cộng, giảm đồ nhựa dùng một lần giúp giảm phát thải và rác thải. Ba phương án còn lại làm tăng ô nhiễm hoặc cạn kiệt tài nguyên.",
    },
    {
      kind: "short",
      q: "Một nước phát thải 480 triệu tấn CO₂ tương đương năm 2020 và đặt mục tiêu 408 triệu tấn vào năm 2030 (số liệu giả định). Mục tiêu này giảm bao nhiêu % so với năm 2020? (Làm tròn đến hàng đơn vị.)",
      answer: "15",
      steps: ["Lượng giảm: 480 − 408 = 72 triệu tấn.", "Mức giảm = 72 : 480 × 100.", "72 : 480 = 0,15. Đáp số: 15%."],
    },
    {
      kind: "short",
      q: "Năm 2023, một tỉnh tiêu thụ 25 tỉ kWh điện, trong đó 7 tỉ kWh từ năng lượng tái tạo (số liệu giả định). Năng lượng tái tạo chiếm bao nhiêu %? (Làm tròn đến hàng đơn vị.)",
      answer: "28",
      steps: ["Tỉ trọng = 7 : 25 × 100.", "7 : 25 = 0,28.", "Đáp số: 28%."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về phát triển bền vững và tăng trưởng xanh.",
      statements: [
        {
          text: "Phát triển bền vững là đáp ứng nhu cầu hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai.",
          answer: true,
          explain: "Đây chính là khái niệm phát triển bền vững được Liên hợp quốc nêu năm 1987 và được dùng rộng rãi đến nay.",
        },
        {
          text: "Trong ví dụ của tỉnh Z, lượng phát thải năm 2020 tăng 30% so với năm 2010.",
          answer: false,
          steps: ["Mức tăng: 120 − 90 = 30 triệu tấn.", "30 : 90 × 100 ≈ 33,3%.", "Phát thải tăng khoảng 33,3%, không phải 30%. Nhận định sai."],
        },
        {
          text: "Tăng trưởng xanh nghĩa là ngừng tăng trưởng kinh tế để bảo vệ môi trường.",
          answer: false,
          explain: "Tăng trưởng xanh vẫn tăng trưởng kinh tế, nhưng bằng cách dùng tài nguyên hiệu quả và giảm phát thải, chứ không dừng phát triển.",
        },
        {
          text: "Chương trình nghị sự 2030 của Liên hợp quốc có 17 mục tiêu phát triển bền vững.",
          answer: true,
          explain: "Chương trình được thông qua năm 2015, gồm 17 mục tiêu phát triển bền vững (SDGs).",
        },
      ],
    },
  ],
};

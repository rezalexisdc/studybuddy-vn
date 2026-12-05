// Địa lí 12, chương 1: Vị trí địa lí và phạm vi lãnh thổ.
export default {
  title: "Vị trí địa lí và phạm vi lãnh thổ",
  goals: [
    "Nêu được đặc điểm vị trí địa lí và các bộ phận của lãnh thổ nước ta.",
    "Phân biệt được nội thuỷ, lãnh hải, vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế và thềm lục địa.",
    "Giải thích được ảnh hưởng của vị trí địa lí đến tự nhiên, kinh tế - xã hội và quốc phòng an ninh.",
  ],
  blocks: [
    { type: "heading", text: "Nước ta nằm ở đâu?" },
    {
      type: "list",
      items: [
        "Nằm ở rìa phía đông của bán đảo Đông Dương, gần trung tâm khu vực Đông Nam Á.",
        "Trên đất liền giáp Trung Quốc, Lào, Cam-pu-chia; phía đông và nam giáp Biển Đông.",
        "Phần đất liền kéo dài từ khoảng 8°34'B đến 23°23'B và từ 102°09'Đ đến 109°28'Đ.",
        "Nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc, trong khu vực hoạt động của gió mùa châu Á.",
        "Đại bộ phận lãnh thổ nằm trong múi giờ số 7.",
      ],
    },
    {
      type: "key",
      title: "Ba ý cần nhớ về vị trí",
      text: "Nội chí tuyến bán cầu Bắc (nên nóng), giáp Biển Đông (nên ẩm), nằm trong khu vực gió mùa châu Á (nên khí hậu có hai mùa rõ rệt). Gần như mọi câu hỏi \"vì sao thiên nhiên nước ta...\" đều quay về ba ý này.",
    },
    { type: "heading", text: "Phạm vi lãnh thổ" },
    {
      type: "text",
      text: "Lãnh thổ Việt Nam là một khối thống nhất và toàn vẹn, gồm vùng đất, vùng biển và vùng trời.",
    },
    {
      type: "list",
      items: [
        "Vùng đất: toàn bộ phần đất liền và các hải đảo, diện tích hơn 331 nghìn km². Đường bờ biển dài 3 260 km. Nước ta có hàng nghìn đảo lớn nhỏ, trong đó có hai quần đảo xa bờ là Hoàng Sa và Trường Sa.",
        "Vùng biển: rộng khoảng 1 triệu km² ở Biển Đông, gồm nội thuỷ, lãnh hải, vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế và thềm lục địa.",
        "Vùng trời: khoảng không gian bao trùm lên vùng đất, nội thuỷ, lãnh hải và không gian của các đảo.",
      ],
    },
    { type: "heading", text: "Năm bộ phận của vùng biển" },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Phạm vi", "Điểm cần nhớ"],
        rows: [
          ["Nội thuỷ", "Vùng nước phía trong đường cơ sở", "Được coi như một bộ phận lãnh thổ trên đất liền"],
          ["Lãnh hải", "Rộng 12 hải lí tính từ đường cơ sở", "Ranh giới ngoài của lãnh hải là đường biên giới quốc gia trên biển"],
          ["Vùng tiếp giáp lãnh hải", "Rộng 12 hải lí tiếp liền phía ngoài lãnh hải", "Nhà nước kiểm soát thuế quan, y tế, môi trường, nhập cư"],
          ["Vùng đặc quyền kinh tế", "Rộng 200 hải lí tính từ đường cơ sở", "Nước ta có chủ quyền hoàn toàn về kinh tế; nước khác được tự do hàng hải, hàng không, đặt ống dẫn dầu và cáp ngầm"],
          ["Thềm lục địa", "Đáy biển và lòng đất dưới đáy biển, kéo dài tự nhiên đến bờ ngoài của rìa lục địa", "Nước ta có quyền thăm dò, khai thác, bảo vệ và quản lí tài nguyên"],
        ],
      },
    },
    {
      type: "figure",
      svg: "<svg viewBox='0 0 320 150' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif' font-size='11' fill='currentColor' stroke='currentColor'><line x1='10' y1='60' x2='310' y2='60' stroke-width='1.5'/><line x1='60' y1='30' x2='60' y2='90' stroke-dasharray='4 3'/><line x1='110' y1='45' x2='110' y2='75'/><line x1='160' y1='45' x2='160' y2='75'/><line x1='300' y1='45' x2='300' y2='75'/><text x='12' y='52' stroke='none'>Nội thuỷ</text><text x='64' y='52' stroke='none'>Lãnh hải</text><text x='113' y='52' stroke='none'>Tiếp giáp</text><text x='180' y='52' stroke='none'>Đặc quyền kinh tế</text><text x='22' y='24' stroke='none'>Đường cơ sở</text><text x='70' y='78' stroke='none'>12</text><text x='128' y='78' stroke='none'>12</text><line x1='60' y1='110' x2='300' y2='110'/><line x1='60' y1='105' x2='60' y2='115'/><line x1='300' y1='105' x2='300' y2='115'/><text x='110' y='128' stroke='none'>200 hải lí tính từ đường cơ sở</text></svg>",
      caption: "Các vùng biển tính từ đường cơ sở ra khơi (đơn vị: hải lí, không theo tỉ lệ). 1 hải lí = 1 852 m.",
    },
    {
      type: "key",
      title: "Dễ nhầm",
      text: "Vùng đặc quyền kinh tế rộng 200 hải lí tính từ đường cơ sở, không phải tính từ mép ngoài lãnh hải. Biên giới quốc gia trên biển là ranh giới ngoài của lãnh hải, không phải ranh giới ngoài của vùng đặc quyền kinh tế.",
    },
    { type: "heading", text: "Ảnh hưởng của vị trí địa lí và phạm vi lãnh thổ" },
    {
      type: "list",
      items: [
        "Tự nhiên: quy định thiên nhiên mang tính nhiệt đới ẩm gió mùa. Nhờ giáp biển và có gió mùa, nước ta không khô hạn như nhiều nơi cùng vĩ độ ở Tây Nam Á và Bắc Phi.",
        "Tự nhiên: nằm trên đường di cư của nhiều loài, liền kề các vành đai sinh khoáng nên sinh vật và khoáng sản phong phú. Lãnh thổ kéo dài, hẹp ngang làm thiên nhiên phân hoá đa dạng.",
        "Tự nhiên: nằm trong vùng có nhiều thiên tai như bão, lũ lụt, hạn hán.",
        "Kinh tế: nằm trên ngã tư đường hàng hải, hàng không quốc tế, là cửa ngõ ra biển của Lào, đông bắc Thái Lan, Cam-pu-chia, tây nam Trung Quốc. Thuận lợi giao lưu, phát triển kinh tế mở, thu hút đầu tư.",
        "Văn hoá - xã hội: gần gũi về văn hoá, lịch sử với các nước láng giềng, thuận lợi chung sống hoà bình, hợp tác.",
        "Quốc phòng an ninh: vị trí đặc biệt quan trọng ở Đông Nam Á; Biển Đông có ý nghĩa chiến lược trong xây dựng, phát triển kinh tế và bảo vệ đất nước.",
      ],
    },
    {
      type: "example",
      q: "Một tàu cá đang ở cách đường cơ sở của nước ta 150 hải lí. Tàu đang ở vùng biển nào? Khoảng cách đó bằng bao nhiêu km (làm tròn đến hàng đơn vị)?",
      steps: [
        "Nhớ các mốc tính từ đường cơ sở: lãnh hải đến 12 hải lí, vùng tiếp giáp lãnh hải đến 24 hải lí, vùng đặc quyền kinh tế đến 200 hải lí.",
        "150 hải lí lớn hơn 24 và nhỏ hơn 200, nên tàu ở trong vùng đặc quyền kinh tế.",
        "Đổi ra km: 1 hải lí = 1,852 km, nên 150 × 1,852 = 277,8 km.",
        "Kết luận: tàu ở trong vùng đặc quyền kinh tế, cách đường cơ sở khoảng 278 km.",
      ],
    },
    {
      type: "example",
      q: "Vì sao nước ta cùng vĩ độ với nhiều vùng hoang mạc ở Tây Nam Á và Bắc Phi nhưng thiên nhiên lại xanh tốt quanh năm?",
      steps: [
        "Các vùng cùng vĩ độ đều nhận lượng nhiệt lớn, nên khác nhau chủ yếu ở lượng ẩm.",
        "Nước ta giáp Biển Đông, một vùng biển rộng, ấm và kín, cung cấp nhiều hơi nước.",
        "Nước ta nằm trong khu vực gió mùa châu Á: các khối khí đi qua biển mang ẩm vào đất liền, gây mưa nhiều.",
        "Lãnh thổ hẹp ngang nên ảnh hưởng của biển vào sâu trong đất liền.",
        "Kết luận: nhờ giáp Biển Đông và có gió mùa, nước ta mưa nhiều, độ ẩm cao nên không bị khô hạn như các nơi cùng vĩ độ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Vùng biển mà ranh giới phía ngoài được coi là đường biên giới quốc gia trên biển của nước ta là",
      options: ["nội thuỷ.", "vùng tiếp giáp lãnh hải.", "lãnh hải.", "vùng đặc quyền kinh tế."],
      answer: 2,
      explain: "Lãnh hải rộng 12 hải lí tính từ đường cơ sở, thuộc chủ quyền quốc gia trên biển. Ranh giới ngoài của lãnh hải là đường biên giới quốc gia trên biển.",
    },
    {
      kind: "choice",
      q: "Nguyên nhân chủ yếu làm cho thiên nhiên nước ta mang tính nhiệt đới là do",
      options: [
        "nằm trong vùng nội chí tuyến.",
        "giáp Biển Đông rộng lớn.",
        "lãnh thổ kéo dài, hẹp ngang.",
        "chịu tác động của gió mùa Đông Bắc.",
      ],
      answer: 0,
      explain: "Nằm trong vùng nội chí tuyến nên mọi nơi trong năm đều có hai lần Mặt Trời lên thiên đỉnh, nhận lượng bức xạ lớn, nền nhiệt cao. Giáp biển giải thích tính ẩm, không phải tính nhiệt đới.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về vùng biển của nước ta.",
      statements: [
        { text: "Nội thuỷ là vùng nước nằm phía trong đường cơ sở.", answer: true, explain: "Đúng theo định nghĩa: nội thuỷ tiếp giáp đất liền, ở phía trong đường cơ sở." },
        { text: "Vùng đặc quyền kinh tế rộng 200 hải lí tính từ ranh giới ngoài của lãnh hải.", answer: false, explain: "200 hải lí được tính từ đường cơ sở, không phải từ ranh giới ngoài của lãnh hải." },
        { text: "Trong vùng đặc quyền kinh tế, tàu thuyền nước ngoài được tự do hàng hải theo luật biển quốc tế.", answer: true, explain: "Nước ta có chủ quyền hoàn toàn về kinh tế, nhưng các nước khác vẫn được tự do hàng hải, hàng không, đặt ống dẫn dầu và cáp ngầm." },
        { text: "Vùng tiếp giáp lãnh hải có chiều rộng 24 hải lí.", answer: false, explain: "Vùng tiếp giáp lãnh hải rộng 12 hải lí, nằm tiếp liền phía ngoài lãnh hải. Mép ngoài của nó cách đường cơ sở 24 hải lí." },
      ],
    },
    {
      kind: "choice",
      q: "Vị trí địa lí tạo thuận lợi lớn nhất nào sau đây cho nước ta phát triển nền kinh tế mở?",
      options: [
        "Nằm trong vùng có nhiều thiên tai.",
        "Nằm liền kề các vành đai sinh khoáng.",
        "Nằm trong vùng nội chí tuyến bán cầu Bắc.",
        "Nằm trên ngã tư đường hàng hải, hàng không quốc tế.",
      ],
      answer: 3,
      explain: "Nằm trên các tuyến hàng hải, hàng không quốc tế quan trọng giúp nước ta dễ dàng giao lưu, buôn bán với các nước, thu hút đầu tư. Các ý còn lại nói về tự nhiên.",
    },
    {
      kind: "short",
      q: "Lãnh hải nước ta rộng 12 hải lí. Biết 1 hải lí = 1 852 m, chiều rộng lãnh hải bằng bao nhiêu km? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "22,2",
      steps: ["Đổi đơn vị: 1 hải lí = 1,852 km.", "12 × 1,852 = 22,224 km.", "Làm tròn đến một chữ số thập phân: 22,2 km."],
    },
  ],
};

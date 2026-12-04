// Địa lí 12, chương 4: Phát triển kinh tế và bảo đảm quốc phòng an ninh ở Biển Đông và các đảo, quần đảo.
export default {
  title: "Phát triển kinh tế và bảo đảm quốc phòng an ninh ở Biển Đông và các đảo, quần đảo",
  goals: [
    "Nêu được các bộ phận của vùng biển Việt Nam và các nguồn tài nguyên biển đảo.",
    "Giải thích được vì sao phải khai thác tổng hợp kinh tế biển và trình bày được các ngành kinh tế biển.",
    "Nêu được ý nghĩa của các đảo, quần đảo và hướng hợp tác, bảo vệ chủ quyền ở Biển Đông.",
  ],
  blocks: [
    { type: "heading", text: "Vùng biển và các đảo, quần đảo của Việt Nam" },
    {
      type: "text",
      text: "Biển Đông là một biển lớn của Thái Bình Dương, tương đối kín, nằm trong vùng nhiệt đới gió mùa. Vùng biển thuộc chủ quyền, quyền chủ quyền và quyền tài phán của Việt Nam rộng khoảng 1 triệu km², gấp khoảng ba lần diện tích đất liền. Đường bờ biển nước ta dài 3 260 km.",
    },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Phạm vi", "Ý nghĩa"],
        rows: [
          ["Nội thuỷ", "Vùng nước phía trong đường cơ sở", "Được coi như lãnh thổ trên đất liền"],
          ["Lãnh hải", "Rộng 12 hải lí tính từ đường cơ sở", "Ranh giới ngoài là biên giới quốc gia trên biển"],
          ["Vùng tiếp giáp lãnh hải", "Rộng 12 hải lí tiếp liền phía ngoài lãnh hải", "Nhà nước kiểm soát thuế quan, y tế, nhập cư, an ninh"],
          ["Vùng đặc quyền kinh tế", "Rộng 200 hải lí tính từ đường cơ sở", "Việt Nam có quyền chủ quyền về kinh tế; nước khác được tự do hàng hải, hàng không"],
          ["Thềm lục địa", "Đáy biển và lòng đất dưới đáy biển kéo dài tự nhiên từ đất liền", "Việt Nam có quyền thăm dò, khai thác tài nguyên"],
        ],
      },
    },
    {
      type: "text",
      text: "Nước ta có hàng nghìn đảo lớn nhỏ. Phần lớn là đảo ven bờ. Hai quần đảo xa bờ là Hoàng Sa (thuộc thành phố Đà Nẵng) và Trường Sa (thuộc tỉnh Khánh Hoà). Các đảo lớn, đông dân gồm Phú Quốc, Cát Bà, Côn Đảo, Lý Sơn, Phú Quý. Từ năm 2025, các huyện đảo được tổ chức thành các đặc khu, ví dụ đặc khu Phú Quốc, Côn Đảo, Lý Sơn, Hoàng Sa, Trường Sa.",
    },
    {
      type: "key",
      title: "Con số cần nhớ",
      text: "Lãnh hải rộng 12 hải lí; vùng tiếp giáp lãnh hải rộng thêm 12 hải lí; vùng đặc quyền kinh tế rộng 200 hải lí tính từ đường cơ sở. 1 hải lí = 1 852 m.",
    },
    { type: "heading", text: "Tài nguyên biển đảo" },
    {
      type: "list",
      items: [
        "Sinh vật: nhiều loài cá, tôm, mực có giá trị; các ngư trường lớn như Hải Phòng - Quảng Ninh, Hoàng Sa - Trường Sa, cực Nam Trung Bộ, Cà Mau - Kiên Giang.",
        "Khoáng sản: dầu khí ở thềm lục địa (các bể Cửu Long, Nam Côn Sơn có trữ lượng lớn nhất); ti-tan, cát trắng ven biển; muối.",
        "Giao thông: nằm trên đường hàng hải quốc tế; nhiều vũng vịnh kín, nước sâu để xây cảng.",
        "Du lịch: nhiều bãi tắm đẹp, đảo, vịnh nổi tiếng như Hạ Long, Nha Trang, Phú Quốc.",
        "Năng lượng: gió, thuỷ triều, sóng biển.",
      ],
    },
    { type: "heading", text: "Khai thác tổng hợp kinh tế biển" },
    {
      type: "key",
      title: "Vì sao phải khai thác tổng hợp?",
      text: "Hoạt động kinh tế biển rất đa dạng và liên quan chặt chẽ với nhau: một ngành làm ô nhiễm sẽ gây hại cho các ngành khác. Môi trường biển không thể chia cắt, một vùng bị ô nhiễm sẽ lan sang vùng khác. Môi trường đảo rất nhạy cảm vì đảo nhỏ và biệt lập. Chỉ khai thác tổng hợp mới đem lại hiệu quả kinh tế cao và bảo vệ được môi trường.",
    },
    {
      type: "table",
      table: {
        head: ["Ngành", "Hướng phát triển"],
        rows: [
          ["Khai thác tài nguyên sinh vật", "Đẩy mạnh đánh bắt xa bờ, phát triển nuôi trồng trên biển; tránh khai thác quá mức ven bờ; cấm đánh bắt huỷ diệt"],
          ["Khai thác khoáng sản", "Thăm dò, khai thác dầu khí gắn với lọc hoá dầu, sản xuất điện, đạm; làm muối; tránh sự cố tràn dầu"],
          ["Giao thông vận tải biển", "Xây dựng cảng nước sâu, cảng trung chuyển quốc tế; phát triển đội tàu và dịch vụ logistics"],
          ["Du lịch biển đảo", "Nâng cấp các trung tâm du lịch biển; phát triển du lịch đảo; bảo vệ cảnh quan, rạn san hô"],
        ],
      },
    },
    { type: "heading", text: "Ý nghĩa của các đảo và quần đảo" },
    {
      type: "list",
      items: [
        "Kinh tế: là căn cứ để tiến ra khai thác biển và đại dương; phát triển nghề cá, du lịch, dịch vụ hàng hải.",
        "Quốc phòng an ninh: là hệ thống tiền tiêu bảo vệ đất liền.",
        "Chủ quyền: việc khẳng định chủ quyền đối với các đảo, quần đảo là cơ sở để khẳng định chủ quyền của nước ta đối với vùng biển và thềm lục địa quanh đảo.",
        "Xã hội: phát triển kinh tế đảo giúp dân cư yên tâm bám biển, bám đảo.",
      ],
    },
    { type: "heading", text: "Hợp tác và bảo vệ chủ quyền ở Biển Đông" },
    {
      type: "list",
      items: [
        "Biển Đông là biển chung của nhiều nước, có tuyến hàng hải quan trọng của thế giới nên cần hợp tác để giữ hoà bình, ổn định.",
        "Việt Nam giải quyết các vấn đề trên biển bằng biện pháp hoà bình, trên cơ sở luật pháp quốc tế, nhất là Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS).",
        "Việt Nam cùng các nước ASEAN và Trung Quốc thực hiện Tuyên bố về ứng xử của các bên ở Biển Đông (DOC), hướng tới Bộ quy tắc ứng xử (COC).",
        "Mỗi công dân có trách nhiệm bảo vệ chủ quyền biển đảo và môi trường biển.",
      ],
    },
    {
      type: "example",
      q: "Vùng đặc quyền kinh tế rộng 200 hải lí tính từ đường cơ sở. Khoảng cách đó bằng bao nhiêu ki-lô-mét? Biết 1 hải lí = 1 852 m; làm tròn đến một chữ số thập phân.",
      steps: [
        "Đổi 1 hải lí ra ki-lô-mét: 1 852 m = 1,852 km.",
        "200 hải lí = 200 × 1,852 km.",
        "200 × 1,852 = 370,4.",
        "Đáp số: 370,4 km.",
      ],
    },
    {
      type: "example",
      q: "Vì sao đánh bắt xa bờ vừa có ý nghĩa kinh tế, vừa có ý nghĩa về chủ quyền?",
      steps: [
        "Nguồn lợi hải sản ven bờ đã bị khai thác nhiều và đang suy giảm.",
        "Vùng biển xa bờ còn nhiều tiềm năng, cho sản lượng và giá trị cao hơn.",
        "Đánh bắt xa bờ giúp bảo vệ nguồn lợi ven bờ, cho hải sản có thời gian phục hồi.",
        "Ngư dân có mặt thường xuyên trên các ngư trường xa như Hoàng Sa, Trường Sa.",
        "Kết luận: sự hiện diện đó góp phần khẳng định và bảo vệ chủ quyền biển đảo, đồng thời nâng cao hiệu quả kinh tế.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Vùng biển được coi như một bộ phận lãnh thổ trên đất liền của nước ta là",
      options: ["lãnh hải", "vùng đặc quyền kinh tế", "nội thuỷ", "vùng tiếp giáp lãnh hải"],
      answer: 2,
      explain: "Nội thuỷ là vùng nước phía trong đường cơ sở, được xem như lãnh thổ trên đất liền.",
    },
    {
      kind: "choice",
      q: "Hai bể dầu khí có trữ lượng lớn nhất ở thềm lục địa nước ta là",
      options: [
        "Sông Hồng và Phú Khánh",
        "Cửu Long và Nam Côn Sơn",
        "Sông Hồng và Cửu Long",
        "Phú Khánh và Nam Côn Sơn",
      ],
      answer: 1,
      explain: "Bể Cửu Long và bể Nam Côn Sơn ở thềm lục địa phía Nam có trữ lượng lớn nhất và đang được khai thác nhiều nhất.",
    },
    {
      kind: "choice",
      q: "Lí do chính phải khai thác tổng hợp kinh tế biển là",
      options: [
        "vùng biển nước ta nhỏ hẹp",
        "nước ta thiếu lao động làm nghề biển",
        "tài nguyên biển đã cạn kiệt",
        "các hoạt động kinh tế biển đa dạng, liên quan chặt chẽ với nhau và môi trường biển không chia cắt được",
      ],
      answer: 3,
      explain: "Kinh tế biển gồm nhiều ngành có quan hệ chặt chẽ; môi trường biển liền một khối nên ô nhiễm dễ lan rộng.",
    },
    {
      kind: "choice",
      q: "Quần đảo Trường Sa thuộc tỉnh, thành phố nào?",
      options: ["Khánh Hoà", "Đà Nẵng", "Quảng Ngãi", "Thành phố Hồ Chí Minh"],
      answer: 0,
      explain: "Trường Sa thuộc tỉnh Khánh Hoà; Hoàng Sa thuộc thành phố Đà Nẵng.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về vùng biển và đảo của Việt Nam.",
      statements: [
        { text: "Lãnh hải nước ta rộng 12 hải lí tính từ đường cơ sở.", answer: true, explain: "Lãnh hải rộng 12 hải lí; ranh giới ngoài của lãnh hải là biên giới quốc gia trên biển." },
        { text: "Trong vùng đặc quyền kinh tế, tàu thuyền nước ngoài không được phép đi lại.", answer: false, explain: "Nước khác vẫn được tự do hàng hải, hàng không theo Công ước Luật Biển 1982." },
        { text: "Các đảo và quần đảo là hệ thống tiền tiêu bảo vệ đất liền.", answer: true, explain: "Đảo là căn cứ tiến ra biển và là tuyến bảo vệ từ xa cho đất liền." },
        { text: "Việt Nam chủ trương giải quyết tranh chấp trên Biển Đông bằng biện pháp hoà bình.", answer: true, explain: "Việt Nam dựa trên luật pháp quốc tế, nhất là UNCLOS 1982, và các thoả thuận như DOC." },
      ],
    },
    {
      kind: "short",
      q: "Lãnh hải rộng 12 hải lí. Khoảng cách đó bằng bao nhiêu ki-lô-mét? Biết 1 hải lí = 1 852 m; làm tròn đến một chữ số thập phân.",
      answer: "22,2",
      steps: [
        "1 hải lí = 1,852 km.",
        "12 hải lí = 12 × 1,852 km.",
        "12 × 1,852 = 22,224.",
        "Làm tròn đến một chữ số thập phân: 22,2 km.",
      ],
    },
  ],
};

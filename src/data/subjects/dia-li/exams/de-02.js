// Đề luyện thi tốt nghiệp THPT môn Địa lí, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
import { lineChart } from "../charts.js";

export default {
  part1: [
    {
      q: "Nước ta nằm ở rìa phía đông của bán đảo Đông Dương, gần trung tâm của khu vực",
      options: ["Đông Á.", "Nam Á.", "Đông Nam Á.", "Tây Nam Á."],
      answer: 2,
      explain: "Việt Nam nằm gần trung tâm khu vực Đông Nam Á, vừa gắn với lục địa Á - Âu vừa thông ra Thái Bình Dương qua Biển Đông.",
    },
    {
      q: "Khí hậu nước ta có tính chất nhiệt đới chủ yếu do",
      options: [
        "lãnh thổ nằm trong vùng nội chí tuyến.",
        "lãnh thổ giáp Biển Đông rộng lớn.",
        "địa hình chủ yếu là đồi núi thấp.",
        "chịu ảnh hưởng của gió mùa Đông Bắc.",
      ],
      answer: 0,
      explain: "Nằm trong vùng nội chí tuyến nên mọi nơi một năm có hai lần Mặt Trời lên thiên đỉnh, nhận lượng bức xạ lớn, nhiệt độ trung bình năm cao. Biển Đông làm cho khí hậu ẩm, còn gió mùa tạo nên tính phân mùa.",
    },
    {
      q: "Vào đầu mùa hạ, loại gió gây mưa lớn cho Nam Bộ và Tây Nguyên là",
      options: [
        "Tín phong bán cầu Bắc.",
        "gió mùa Đông Bắc.",
        "gió phơn Tây Nam khô nóng.",
        "gió tây nam từ Bắc Ấn Độ Dương.",
      ],
      answer: 3,
      explain: "Đầu mùa hạ, khối khí nhiệt đới ẩm từ Bắc Ấn Độ Dương thổi theo hướng tây nam vào nước ta, gây mưa lớn cho Nam Bộ và Tây Nguyên. Khi vượt dãy Trường Sơn, gió này trở nên khô nóng ở ven biển Trung Bộ (gió phơn).",
    },
    {
      q: "Phát biểu nào sau đây đúng với sông ngòi nước ta?",
      options: [
        "Phần lớn là sông dài, lưu vực rộng.",
        "Mạng lưới dày đặc, nhiều nước, giàu phù sa.",
        "Chế độ nước điều hoà quanh năm.",
        "Hầu hết chảy theo hướng bắc - nam.",
      ],
      answer: 1,
      explain: "Mưa nhiều trên địa hình đồi núi bị cắt xẻ tạo nên mạng lưới sông dày đặc, tổng lượng nước lớn, nhiều phù sa. Sông chủ yếu ngắn, dốc, chế độ nước theo mùa, hướng chính là tây bắc - đông nam và vòng cung.",
    },
    {
      q: "Thiên nhiên phần lãnh thổ phía Nam (từ dãy Bạch Mã trở vào) mang sắc thái của vùng khí hậu",
      options: [
        "nhiệt đới ẩm gió mùa có mùa đông lạnh.",
        "cận xích đạo gió mùa.",
        "cận nhiệt đới gió mùa trên núi.",
        "ôn đới gió mùa trên núi.",
      ],
      answer: 1,
      explain: "Phần lãnh thổ phía Nam nóng quanh năm, biên độ nhiệt nhỏ, có hai mùa mưa và khô rõ rệt: đó là khí hậu cận xích đạo gió mùa. Mùa đông lạnh là đặc điểm của phần lãnh thổ phía Bắc.",
    },
    {
      q: "Rừng ngập mặn ở nước ta có diện tích lớn nhất ở khu vực nào sau đây?",
      options: ["Ven biển Bắc Trung Bộ.", "Ven vịnh Bắc Bộ.", "Ven biển Nam Trung Bộ.", "Ven biển Nam Bộ."],
      answer: 3,
      explain: "Ven biển Nam Bộ, nhất là bán đảo Cà Mau, có bãi triều rộng, nhiều phù sa nên rừng ngập mặn (đước, mắm...) phát triển mạnh nhất cả nước.",
    },
    {
      q: "Cơ cấu lao động theo ngành kinh tế của nước ta đang chuyển dịch theo hướng",
      options: [
        "giảm tỉ trọng lao động nông, lâm, thuỷ sản.",
        "giảm tỉ trọng lao động dịch vụ.",
        "giảm tỉ trọng lao động công nghiệp, xây dựng.",
        "tăng tỉ trọng lao động nông, lâm, thuỷ sản.",
      ],
      answer: 0,
      explain: "Cùng với công nghiệp hoá, lao động chuyển dần từ nông, lâm, thuỷ sản sang công nghiệp, xây dựng và dịch vụ.",
    },
    {
      q: "Hai đô thị loại đặc biệt của nước ta là",
      options: [
        "Hà Nội và Hải Phòng.",
        "Đà Nẵng và Thành phố Hồ Chí Minh.",
        "Hà Nội và Thành phố Hồ Chí Minh.",
        "Hải Phòng và Cần Thơ.",
      ],
      answer: 2,
      explain: "Hà Nội và Thành phố Hồ Chí Minh là hai đô thị loại đặc biệt, cũng là hai trung tâm kinh tế lớn nhất cả nước.",
    },
    {
      q: "Trong cơ cấu thành phần kinh tế của nước ta, thành phần giữ vai trò chủ đạo là",
      options: [
        "kinh tế Nhà nước.",
        "kinh tế ngoài Nhà nước.",
        "kinh tế có vốn đầu tư nước ngoài.",
        "kinh tế cá thể.",
      ],
      answer: 0,
      explain: "Kinh tế Nhà nước nắm các ngành và lĩnh vực then chốt nên giữ vai trò chủ đạo, dù tỉ trọng của kinh tế ngoài Nhà nước lớn nhất và khu vực có vốn đầu tư nước ngoài tăng nhanh.",
    },
    {
      q: "Vùng sản xuất lương thực lớn nhất nước ta là",
      options: [
        "Đồng bằng sông Hồng.",
        "Đồng bằng sông Cửu Long.",
        "Bắc Trung Bộ.",
        "Trung du và miền núi phía Bắc.",
      ],
      answer: 1,
      explain: "Đồng bằng sông Cửu Long có diện tích đất phù sa rộng nhất, chiếm hơn một nửa sản lượng lúa cả nước và là vùng xuất khẩu gạo chính.",
    },
    {
      q: "Các vườn quốc gia và khu bảo tồn thiên nhiên của nước ta thuộc loại rừng nào sau đây?",
      options: ["Rừng sản xuất.", "Rừng phòng hộ.", "Rừng trồng lấy gỗ.", "Rừng đặc dụng."],
      answer: 3,
      explain: "Rừng đặc dụng gồm vườn quốc gia, khu bảo tồn thiên nhiên, khu rừng văn hoá - lịch sử, dùng để bảo vệ hệ sinh thái và nguồn gen. Rừng phòng hộ giữ đất, giữ nước, chắn sóng; rừng sản xuất cung cấp gỗ và lâm sản.",
    },
    {
      q: "Dầu khí của nước ta hiện được khai thác chủ yếu ở",
      options: [
        "vùng trũng Đồng bằng sông Hồng.",
        "thềm lục địa Bắc Trung Bộ.",
        "thềm lục địa phía Nam.",
        "các cao nguyên badan.",
      ],
      answer: 2,
      explain: "Các bể trầm tích Cửu Long và Nam Côn Sơn ở thềm lục địa phía Nam có trữ lượng lớn nhất và đang được khai thác nhiều nhất.",
    },
    {
      q: "Hình thức tổ chức lãnh thổ công nghiệp nào sau đây có ranh giới địa lí xác định, chuyên sản xuất hàng công nghiệp và không có dân cư sinh sống?",
      options: ["Trung tâm công nghiệp.", "Khu công nghiệp.", "Điểm công nghiệp.", "Vùng công nghiệp."],
      answer: 1,
      explain: "Khu công nghiệp do Nhà nước quyết định thành lập, có ranh giới rõ ràng, tập trung các xí nghiệp và dùng chung hạ tầng, không có dân cư sinh sống bên trong.",
    },
    {
      q: "Cảng hàng không quốc tế lớn nhất ở miền Bắc nước ta là",
      options: ["Nội Bài.", "Cát Bi.", "Vân Đồn.", "Thọ Xuân."],
      answer: 0,
      explain: "Nội Bài (Hà Nội) là cảng hàng không quốc tế lớn nhất miền Bắc, cùng với Tân Sơn Nhất và Đà Nẵng là ba đầu mối hàng không chính của cả nước.",
    },
    {
      q: "Địa danh nào sau đây là di sản thiên nhiên thế giới?",
      options: ["Cố đô Huế.", "Phố cổ Hội An.", "Thánh địa Mỹ Sơn.", "Vịnh Hạ Long."],
      answer: 3,
      explain: "Vịnh Hạ Long là di sản thiên nhiên thế giới. Cố đô Huế, phố cổ Hội An và thánh địa Mỹ Sơn là di sản văn hoá thế giới.",
    },
    {
      q: "Hạn chế chủ yếu trong phát triển kinh tế - xã hội ở Đồng bằng sông Hồng là",
      options: [
        "thiếu lao động có trình độ.",
        "cơ sở hạ tầng yếu kém nhất cả nước.",
        "dân số đông, mật độ dân số cao gây sức ép lớn.",
        "khí hậu khô hạn quanh năm.",
      ],
      answer: 2,
      explain: "Đồng bằng sông Hồng có mật độ dân số cao nhất cả nước, gây sức ép lên việc làm, nhà ở, môi trường và đất nông nghiệp. Lao động có trình độ và hạ tầng lại là thế mạnh của vùng.",
    },
    {
      q: "Biểu hiện nào sau đây là của toàn cầu hoá kinh tế?",
      options: [
        "Thương mại thế giới phát triển mạnh.",
        "Các nước hạn chế nhận đầu tư nước ngoài.",
        "Vai trò của các công ty đa quốc gia giảm dần.",
        "Thị trường tài chính quốc tế thu hẹp.",
      ],
      answer: 0,
      explain: "Toàn cầu hoá kinh tế thể hiện ở thương mại thế giới phát triển mạnh, đầu tư nước ngoài tăng nhanh, thị trường tài chính quốc tế mở rộng và vai trò ngày càng lớn của các công ty đa quốc gia.",
    },
    {
      q: "Gió Mậu dịch (Tín phong) là loại gió thổi từ",
      options: [
        "áp cao cực về áp thấp ôn đới.",
        "áp cao cận chí tuyến về áp thấp xích đạo.",
        "áp cao cận chí tuyến về áp thấp ôn đới.",
        "áp thấp xích đạo về áp cao cận chí tuyến.",
      ],
      answer: 1,
      explain: "Gió luôn thổi từ nơi áp cao về nơi áp thấp. Mậu dịch thổi từ áp cao cận chí tuyến về áp thấp xích đạo; gió Tây ôn đới thổi từ áp cao cận chí tuyến về áp thấp ôn đới.",
    },
  ],

  part2: [
    {
      q: "Cho bảng số liệu lượng mưa và lượng bốc hơi trung bình năm (mm) tại ba địa điểm:",
      table: {
        head: ["Địa điểm", "Lượng mưa", "Lượng bốc hơi"],
        rows: [
          ["Hà Nội", "1 676", "989"],
          ["Huế", "2 868", "1 000"],
          ["TP. Hồ Chí Minh", "1 931", "1 686"],
        ],
      },
      statements: [
        {
          text: "Huế có cân bằng ẩm lớn nhất trong ba địa điểm.",
          answer: true,
          steps: [
            "Cân bằng ẩm = lượng mưa − lượng bốc hơi.",
            "Hà Nội: 1 676 − 989 = 687 mm.",
            "Huế: 2 868 − 1 000 = 1 868 mm.",
            "TP. Hồ Chí Minh: 1 931 − 1 686 = 245 mm.",
            "Huế lớn nhất. Phát biểu đúng.",
          ],
        },
        {
          text: "Cân bằng ẩm của Hà Nội là 687 mm.",
          answer: true,
          explain: "1 676 − 989 = 687 (mm).",
        },
        {
          text: "TP. Hồ Chí Minh có cân bằng ẩm thấp nhất vì đây là nơi có lượng mưa thấp nhất.",
          answer: false,
          explain: "Nơi mưa ít nhất là Hà Nội (1 676 mm). TP. Hồ Chí Minh có cân bằng ẩm thấp nhất (245 mm) vì nhiệt độ cao quanh năm, mùa khô kéo dài nên lượng bốc hơi rất lớn (1 686 mm).",
        },
        {
          text: "Huế mưa nhiều chủ yếu do gió mùa Tây Nam thổi vào mùa hạ.",
          answer: false,
          explain: "Vào mùa hạ, gió tây nam vượt Trường Sơn gây hiệu ứng phơn khô nóng cho Huế. Huế mưa nhiều vào thu đông, khi gió hướng đông bắc từ biển thổi vào gặp bức chắn Trường Sơn và dãy Bạch Mã, cùng với bão, dải hội tụ nhiệt đới.",
        },
      ],
    },
    {
      q: "Cho bảng số liệu cơ cấu GDP của nước ta phân theo khu vực kinh tế (%; số liệu làm tròn):",
      table: {
        head: ["Khu vực", "2010", "2023"],
        rows: [
          ["Nông, lâm nghiệp và thuỷ sản", "15,4", "12,0"],
          ["Công nghiệp và xây dựng", "33,0", "37,1"],
          ["Dịch vụ", "40,6", "42,5"],
          ["Thuế sản phẩm trừ trợ cấp sản phẩm", "11,0", "8,4"],
        ],
      },
      statements: [
        {
          text: "Từ năm 2010 đến năm 2023, tỉ trọng nông, lâm nghiệp và thuỷ sản giảm 3,4 điểm phần trăm.",
          answer: true,
          steps: ["Lấy tỉ trọng năm 2010 trừ tỉ trọng năm 2023.", "15,4 − 12,0 = 3,4 (điểm phần trăm).", "Phát biểu đúng."],
        },
        {
          text: "Năm 2023, công nghiệp và xây dựng là khu vực có tỉ trọng lớn nhất.",
          answer: false,
          explain: "Năm 2023 dịch vụ có tỉ trọng lớn nhất (42,5%), công nghiệp và xây dựng đứng thứ hai (37,1%).",
        },
        {
          text: "Tỉ trọng công nghiệp và xây dựng tăng nhiều hơn tỉ trọng dịch vụ.",
          answer: true,
          steps: [
            "Công nghiệp và xây dựng: 37,1 − 33,0 = 4,1 điểm phần trăm.",
            "Dịch vụ: 42,5 − 40,6 = 1,9 điểm phần trăm.",
            "4,1 > 1,9 nên phát biểu đúng.",
          ],
        },
        {
          text: "Để thể hiện cơ cấu GDP của hai năm trên, biểu đồ đường là dạng thích hợp nhất.",
          answer: false,
          explain: "Thể hiện cơ cấu (các phần của một tổng 100%) trong một, hai hoặc ba năm thì dùng biểu đồ tròn. Biểu đồ đường dùng cho tốc độ tăng trưởng qua nhiều năm.",
        },
      ],
    },
    {
      q: "Cho thông tin: Đồng bằng sông Cửu Long là vùng chịu tác động nặng nề của biến đổi khí hậu. Mùa khô, nước mặn theo các cửa sông lấn sâu vào nội đồng; nhiều nơi bị sạt lở bờ sông, bờ biển và sụt lún đất. Vùng đang chuyển sang hướng phát triển “thuận thiên”: chủ động sống chung với lũ, với mặn, chuyển đổi cơ cấu cây trồng, vật nuôi cho phù hợp với từng tiểu vùng sinh thái.",
      statements: [
        {
          text: "Xâm nhập mặn ở Đồng bằng sông Cửu Long diễn ra chủ yếu vào mùa khô.",
          answer: true,
          explain: "Mùa khô, lượng nước sông Mê Công về đồng bằng giảm mạnh, triều đẩy nước mặn vào sâu trong sông rạch.",
        },
        {
          text: "Phát triển “thuận thiên” nghĩa là tìm mọi cách ngăn hoàn toàn lũ và nước mặn vào đồng bằng.",
          answer: false,
          explain: "“Thuận thiên” là tôn trọng quy luật tự nhiên, chủ động thích ứng và tận dụng lũ, nước lợ, nước mặn như một nguồn tài nguyên, không phải ngăn chặn hoàn toàn.",
        },
        {
          text: "Chuyển một phần đất lúa kém hiệu quả ở vùng ven biển sang mô hình lúa - tôm là cách thích ứng với xâm nhập mặn.",
          answer: true,
          explain: "Mùa mưa có nước ngọt thì trồng lúa, mùa khô nước lợ thì nuôi tôm. Mô hình này phù hợp với tiểu vùng ven biển bị mặn theo mùa.",
        },
        {
          text: "Nước ngọt là vấn đề quan trọng hàng đầu vào mùa khô ở Đồng bằng sông Cửu Long.",
          answer: true,
          explain: "Cần nước ngọt để thau chua, rửa mặn cho đất phèn, đất mặn và để sản xuất, sinh hoạt trong mùa khô.",
        },
      ],
    },
    {
      q: "Cho biểu đồ tốc độ tăng trưởng sản lượng điện và than của một quốc gia (năm 2015 = 100%; số liệu giả định):",
      figure: lineChart({
        unit: "%",
        labels: ["2015", "2018", "2021", "2023"],
        series: [
          { name: "Than", values: [100, 101.2, 116, 112], below: true },
          { name: "Điện", values: [100, 133, 155, 178.5] },
        ],
        max: 200,
        step: 50,
      }),
      statements: [
        {
          text: "Sản lượng điện tăng liên tục trong giai đoạn 2015 - 2023.",
          answer: true,
          explain: "Đường biểu diễn của điện đi lên liên tục: 100% → 133% → 155% → 178,5%.",
        },
        {
          text: "Sản lượng than năm 2023 thấp hơn năm 2021.",
          answer: true,
          explain: "Tốc độ tăng trưởng của than giảm từ 116% (năm 2021) xuống 112% (năm 2023), cùng so với năm gốc 2015, nên sản lượng năm 2023 thấp hơn năm 2021.",
        },
        {
          text: "Nếu sản lượng điện năm 2015 là 160 tỉ kWh thì sản lượng điện năm 2023 là 278,5 tỉ kWh.",
          answer: false,
          steps: [
            "Năm 2023 sản lượng điện bằng 178,5% năm 2015.",
            "160 × 178,5 : 100 = 285,6 tỉ kWh.",
            "285,6 khác 278,5 nên phát biểu sai.",
          ],
        },
        {
          text: "Sản lượng than năm 2023 thấp hơn năm 2015.",
          answer: false,
          explain: "Năm 2023 sản lượng than bằng 112% năm 2015, tức là cao hơn 12%.",
        },
      ],
    },
  ],

  part3: [
    {
      q: "Tại chân núi ở độ cao 200 m, nhiệt độ không khí là 25,0°C. Biết rằng cứ lên cao 100 m thì nhiệt độ giảm 0,6°C. Nhiệt độ ở đỉnh núi cao 2 200 m lúc đó là bao nhiêu °C?",
      answer: "13",
      steps: [
        "Chênh lệch độ cao: 2 200 − 200 = 2 000 m.",
        "Nhiệt độ giảm: 2 000 : 100 × 0,6 = 12°C.",
        "Nhiệt độ ở đỉnh núi: 25,0 − 12 = 13°C.",
        "Đáp số: 13.",
      ],
    },
    {
      q: "Một tỉnh có diện tích tự nhiên 965 nghìn ha, trong đó diện tích rừng là 412,6 nghìn ha (số liệu giả định). Tỉ lệ che phủ rừng của tỉnh là bao nhiêu %? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "42,8",
      steps: [
        "Tỉ lệ che phủ rừng = diện tích rừng : diện tích tự nhiên × 100.",
        "412,6 : 965 × 100 ≈ 42,76.",
        "Làm tròn đến một chữ số thập phân: 42,8 (%).",
      ],
    },
    {
      q: "Một quốc gia có 50,0 triệu nam và 50,3 triệu nữ (số liệu giả định). Tỉ số giới tính của quốc gia đó là bao nhiêu nam trên 100 nữ? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "99,4",
      steps: [
        "Tỉ số giới tính = số nam : số nữ × 100.",
        "50,0 : 50,3 × 100 ≈ 99,40.",
        "Đáp số: 99,4 (nam/100 nữ).",
      ],
    },
    {
      q: "Sản lượng thuỷ sản của nước ta năm 2015 khoảng 6,6 triệu tấn, năm 2023 khoảng 9,3 triệu tấn. Lấy năm 2015 = 100%, tốc độ tăng trưởng sản lượng thuỷ sản năm 2023 là bao nhiêu %? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "141",
      steps: [
        "Tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100.",
        "9,3 : 6,6 × 100 ≈ 140,9.",
        "Làm tròn đến hàng đơn vị: 141 (%).",
      ],
    },
    {
      q: "Năm 2023, sản lượng lương thực có hạt của nước ta khoảng 47,9 triệu tấn, số dân khoảng 100,3 triệu người. Bình quân lương thực có hạt theo đầu người năm 2023 là bao nhiêu kg/người? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "478",
      steps: [
        "Bình quân đầu người = sản lượng : số dân.",
        "Đổi 47,9 triệu tấn = 47 900 triệu kg.",
        "47 900 : 100,3 ≈ 477,6.",
        "Làm tròn đến hàng đơn vị: 478 (kg/người).",
      ],
    },
    {
      q: "Năm 2023, sản lượng lúa của cả nước khoảng 43,5 triệu tấn, trong đó Đồng bằng sông Cửu Long khoảng 24,2 triệu tấn. Đồng bằng sông Cửu Long chiếm bao nhiêu % sản lượng lúa cả nước? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "55,6",
      steps: [
        "Tỉ trọng = giá trị của vùng : giá trị cả nước × 100.",
        "24,2 : 43,5 × 100 ≈ 55,63.",
        "Làm tròn đến một chữ số thập phân: 55,6 (%).",
      ],
    },
  ],
};

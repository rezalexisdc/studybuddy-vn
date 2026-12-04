// Đề luyện thi tốt nghiệp THPT môn Địa lí, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
import { barChart } from "../charts.js";

export default {
  part1: [
    {
      q: "Nước ta có nguồn tài nguyên khoáng sản phong phú chủ yếu do vị trí địa lí",
      options: [
        "nằm hoàn toàn trong vùng nội chí tuyến.",
        "tiếp giáp với Biển Đông.",
        "nằm trong khu vực châu Á gió mùa.",
        "liền kề các vành đai sinh khoáng lớn.",
      ],
      answer: 3,
      explain: "Nước ta nằm liền kề vành đai sinh khoáng Thái Bình Dương và vành đai sinh khoáng Địa Trung Hải nên có nhiều loại khoáng sản.",
    },
    {
      q: "Gió phơn Tây Nam khô nóng hoạt động mạnh nhất ở khu vực nào sau đây?",
      options: ["Đồng bằng sông Cửu Long.", "Đồng bằng ven biển Bắc Trung Bộ.", "Đông Nam Bộ.", "Vùng núi Đông Bắc."],
      answer: 1,
      explain: "Gió tây nam vượt dãy Trường Sơn, trút mưa ở sườn tây rồi tràn xuống đồng bằng ven biển Trung Bộ (nhất là Bắc Trung Bộ) và phần nam Tây Bắc, trở nên khô nóng.",
    },
    {
      q: "Đặc điểm nào sau đây đúng với địa hình nước ta?",
      options: [
        "Đồi núi chiếm phần lớn diện tích nhưng chủ yếu là đồi núi thấp.",
        "Đồng bằng chiếm phần lớn diện tích lãnh thổ.",
        "Núi cao trên 2 000 m chiếm phần lớn diện tích.",
        "Địa hình thấp dần từ đông nam lên tây bắc.",
      ],
      answer: 0,
      explain: "Đồi núi chiếm khoảng 3/4 diện tích đất liền, nhưng địa hình dưới 1 000 m chiếm tới khoảng 85%; núi cao trên 2 000 m chỉ khoảng 1%. Địa hình thấp dần từ tây bắc xuống đông nam.",
    },
    {
      q: "Đặc điểm tự nhiên nổi bật của miền Bắc và Đông Bắc Bắc Bộ là",
      options: [
        "khí hậu cận xích đạo, nóng quanh năm.",
        "địa hình núi cao đồ sộ nhất cả nước.",
        "có mùa đông lạnh nhất cả nước, đồi núi thấp với các cánh cung.",
        "có các cao nguyên badan xếp tầng.",
      ],
      answer: 2,
      explain: "Miền Bắc và Đông Bắc Bắc Bộ đón gió mùa Đông Bắc sớm và mạnh nhất nhờ các cánh cung mở ra phía bắc, nên có mùa đông lạnh nhất nước. Núi cao đồ sộ thuộc miền Tây Bắc và Bắc Trung Bộ; cao nguyên badan thuộc miền Nam Trung Bộ và Nam Bộ.",
    },
    {
      q: "Nguyên nhân chủ yếu làm suy giảm đa dạng sinh học ở nước ta là",
      options: [
        "khai thác quá mức và làm mất nơi sống của sinh vật.",
        "khí hậu phân hoá theo mùa.",
        "địa hình bị chia cắt mạnh.",
        "lãnh thổ kéo dài theo chiều bắc - nam.",
      ],
      answer: 0,
      explain: "Phá rừng, săn bắt và đánh bắt quá mức, ô nhiễm môi trường làm mất nơi cư trú và giảm số lượng loài. Các yếu tố tự nhiên còn lại là nguyên nhân làm sinh vật nước ta đa dạng.",
    },
    {
      q: "Dân cư nước ta phân bố",
      options: [
        "đồng đều giữa các vùng.",
        "chủ yếu ở miền núi và cao nguyên.",
        "tập trung ở đồng bằng, ven biển và thưa thớt ở miền núi.",
        "chủ yếu ở các đô thị lớn.",
      ],
      answer: 2,
      explain: "Đồng bằng và ven biển có điều kiện sống, sản xuất thuận lợi nên dân cư đông đúc; miền núi thưa dân. Phần lớn dân cư vẫn sống ở nông thôn.",
    },
    {
      q: "Hướng nào sau đây góp phần giải quyết việc làm ở nước ta?",
      options: [
        "Hạn chế phát triển các ngành dịch vụ.",
        "Đa dạng hoá hoạt động sản xuất, đẩy mạnh đào tạo nghề.",
        "Tập trung toàn bộ lao động vào nông nghiệp.",
        "Giảm thu hút vốn đầu tư nước ngoài.",
      ],
      answer: 1,
      explain: "Đa dạng hoá sản xuất tạo thêm chỗ làm; đào tạo nghề giúp người lao động đáp ứng yêu cầu công việc. Cùng với đó là thu hút đầu tư, phân bố lại lao động và đưa lao động đi làm việc ở nước ngoài.",
    },
    {
      q: "Tác động tích cực của đô thị hoá đối với kinh tế nước ta là",
      options: [
        "làm tăng ô nhiễm môi trường.",
        "gây quá tải hạ tầng giao thông.",
        "làm tăng tỉ lệ thất nghiệp ở thành thị.",
        "thúc đẩy chuyển dịch cơ cấu kinh tế.",
      ],
      answer: 3,
      explain: "Đô thị là nơi tập trung công nghiệp, dịch vụ, là thị trường lớn và hút vốn đầu tư, nên thúc đẩy tăng trưởng và chuyển dịch cơ cấu kinh tế. Ba phương án còn lại là mặt tiêu cực.",
    },
    {
      q: "Mục đích chủ yếu của việc phát triển nông nghiệp công nghệ cao, nông nghiệp hữu cơ ở nước ta là",
      options: [
        "mở rộng diện tích đất trồng lúa.",
        "sử dụng nhiều lao động phổ thông hơn.",
        "nâng cao chất lượng và giá trị nông sản.",
        "giảm sự phụ thuộc vào thị trường.",
      ],
      answer: 2,
      explain: "Nông nghiệp công nghệ cao, hữu cơ tạo ra nông sản an toàn, chất lượng cao, đáp ứng thị trường khó tính, nhờ đó tăng giá trị trên một đơn vị diện tích.",
    },
    {
      q: "Vùng nuôi trồng thuỷ sản lớn nhất nước ta là",
      options: ["Đồng bằng sông Hồng.", "Bắc Trung Bộ.", "Đông Nam Bộ.", "Đồng bằng sông Cửu Long."],
      answer: 3,
      explain: "Đồng bằng sông Cửu Long có diện tích mặt nước lớn nhất (sông rạch, bãi triều, rừng ngập mặn), dẫn đầu cả nước về nuôi tôm và cá tra.",
    },
    {
      q: "Các nhà máy nhiệt điện khí ở Phú Mỹ và Cà Mau hoạt động dựa vào nguồn nhiên liệu chủ yếu nào sau đây?",
      options: [
        "Khí tự nhiên khai thác ở thềm lục địa phía Nam.",
        "Than đá khai thác ở Quảng Ninh.",
        "Than nâu ở Đồng bằng sông Hồng.",
        "Dầu thô nhập khẩu.",
      ],
      answer: 0,
      explain: "Khí từ các bể trầm tích Cửu Long, Nam Côn Sơn và Mã Lai - Thổ Chu được dẫn vào bờ, cung cấp cho các nhà máy điện khí Phú Mỹ, Cà Mau.",
    },
    {
      q: "Cơ cấu công nghiệp theo ngành của nước ta đang chuyển dịch theo hướng",
      options: [
        "tăng tỉ trọng công nghiệp khai khoáng.",
        "tăng tỉ trọng công nghiệp chế biến, chế tạo.",
        "giảm tỉ trọng các ngành công nghệ cao.",
        "chỉ tập trung vào các ngành truyền thống.",
      ],
      answer: 1,
      explain: "Tỉ trọng công nghiệp chế biến, chế tạo tăng, tỉ trọng khai khoáng giảm; các ngành công nghệ cao như điện tử, máy vi tính phát triển nhanh.",
    },
    {
      q: "Loại hình vận tải có khối lượng hàng hoá vận chuyển lớn nhất ở nước ta là",
      options: ["đường sắt.", "đường hàng không.", "đường biển.", "đường bộ."],
      answer: 3,
      explain: "Đường bộ (ô tô) cơ động, phủ khắp cả nước nên chiếm phần lớn khối lượng hàng hoá vận chuyển. Đường biển lại dẫn đầu về khối lượng luân chuyển vì quãng đường chở rất dài.",
    },
    {
      q: "Những năm gần đây, thị trường xuất khẩu hàng hoá lớn nhất của nước ta là",
      options: ["Hoa Kỳ.", "Nhật Bản.", "Hàn Quốc.", "Liên bang Nga."],
      answer: 0,
      explain: "Hoa Kỳ là thị trường xuất khẩu lớn nhất của Việt Nam; còn Trung Quốc là thị trường nhập khẩu lớn nhất.",
    },
    {
      q: "Bắc Trung Bộ có điều kiện hình thành cơ cấu kinh tế nông - lâm - ngư nghiệp chủ yếu do",
      options: [
        "có nhiều khoáng sản trữ lượng lớn.",
        "lãnh thổ hẹp ngang, từ tây sang đông lần lượt có đồi núi, đồng bằng, biển.",
        "khí hậu có mùa đông lạnh kéo dài.",
        "dân cư tập trung chủ yếu ở miền núi.",
      ],
      answer: 1,
      explain: "Tỉnh nào ở Bắc Trung Bộ cũng có vùng đồi núi phía tây (lâm nghiệp, cây công nghiệp, chăn nuôi gia súc lớn), dải đồng bằng ở giữa (cây lương thực, cây hàng năm) và vùng biển phía đông (thuỷ sản).",
    },
    {
      q: "Ngành công nghiệp nào sau đây của Đông Nam Bộ phát triển dựa trên tài nguyên của vùng thềm lục địa?",
      options: ["Dệt, may.", "Chế biến cao su.", "Khai thác dầu khí.", "Sản xuất điện tử."],
      answer: 2,
      explain: "Thềm lục địa Đông Nam Bộ có các mỏ dầu khí lớn; khai thác dầu khí kéo theo lọc hoá dầu, điện khí, sản xuất phân đạm và dịch vụ dầu khí.",
    },
    {
      q: "Đặc điểm nổi bật của dân cư Nhật Bản là",
      options: [
        "cơ cấu dân số trẻ.",
        "cơ cấu dân số già, tỉ lệ người cao tuổi cao.",
        "tỉ lệ gia tăng tự nhiên rất cao.",
        "phân bố đều giữa các đảo.",
      ],
      answer: 1,
      explain: "Nhật Bản có tỉ lệ người từ 65 tuổi trở lên thuộc loại cao nhất thế giới, gia tăng tự nhiên âm, gây thiếu lao động và tăng chi phí phúc lợi xã hội.",
    },
    {
      q: "Nguồn lực nào sau đây có vai trò quyết định đối với sự phát triển kinh tế của một quốc gia?",
      options: [
        "Nguồn lực trong nước.",
        "Nguồn lực ngoài nước.",
        "Vốn vay nước ngoài.",
        "Thị trường thế giới.",
      ],
      answer: 0,
      explain: "Nguồn lực trong nước (vị trí, tài nguyên, dân cư và lao động, vốn, chính sách...) có vai trò quyết định; nguồn lực ngoài nước có vai trò quan trọng, bổ sung cho nguồn lực trong nước.",
    },
  ],

  part2: [
    {
      q: "Cho bảng số liệu lưu lượng nước trung bình các tháng của sông A (số liệu giả định). Mùa lũ gồm các tháng liên tiếp có lưu lượng lớn hơn hoặc bằng lưu lượng trung bình năm.",
      table: {
        head: ["Tháng", "Lưu lượng (m³/s)"],
        rows: [
          ["1", "1 040"],
          ["2", "885"],
          ["3", "765"],
          ["4", "889"],
          ["5", "1 480"],
          ["6", "3 510"],
          ["7", "5 590"],
          ["8", "6 660"],
          ["9", "4 990"],
          ["10", "3 100"],
          ["11", "2 190"],
          ["12", "1 370"],
        ],
      },
      statements: [
        {
          text: "Tháng 8 là tháng đỉnh lũ của sông A.",
          answer: true,
          explain: "Tháng 8 có lưu lượng lớn nhất: 6 660 m³/s.",
        },
        {
          text: "Lưu lượng nước trung bình năm của sông A khoảng 3 100 m³/s.",
          answer: false,
          steps: [
            "Cộng lưu lượng 12 tháng: 32 469 m³/s.",
            "Chia cho 12: 32 469 : 12 ≈ 2 706 m³/s.",
            "2 706 khác 3 100 nên phát biểu sai.",
          ],
        },
        {
          text: "Mùa lũ của sông A kéo dài 5 tháng, từ tháng 6 đến tháng 10.",
          answer: true,
          steps: [
            "Lưu lượng trung bình năm khoảng 2 706 m³/s.",
            "Các tháng có lưu lượng từ 2 706 m³/s trở lên: 6, 7, 8, 9, 10.",
            "Tháng 5 (1 480) và tháng 11 (2 190) đều thấp hơn mức trung bình.",
            "Vậy mùa lũ dài 5 tháng, từ tháng 6 đến tháng 10. Phát biểu đúng.",
          ],
        },
        {
          text: "Tổng lưu lượng các tháng mùa lũ chiếm chưa tới 60% tổng lưu lượng cả năm.",
          answer: false,
          steps: [
            "Tổng 5 tháng mùa lũ: 3 510 + 5 590 + 6 660 + 4 990 + 3 100 = 23 850.",
            "Tổng cả năm: 32 469.",
            "23 850 : 32 469 × 100 ≈ 73,5%.",
            "73,5% lớn hơn 60% nên phát biểu sai.",
          ],
        },
      ],
    },
    {
      q: "Cho bảng số liệu cơ cấu lao động có việc làm của nước ta phân theo khu vực kinh tế (%; số liệu làm tròn):",
      table: {
        head: ["Khu vực", "2010", "2023"],
        rows: [
          ["Nông, lâm nghiệp và thuỷ sản", "49,5", "26,9"],
          ["Công nghiệp và xây dựng", "20,9", "33,5"],
          ["Dịch vụ", "29,6", "39,6"],
        ],
      },
      statements: [
        {
          text: "Tỉ trọng lao động nông, lâm nghiệp và thuỷ sản năm 2023 giảm 22,6 điểm phần trăm so với năm 2010.",
          answer: true,
          steps: ["Lấy tỉ trọng năm 2010 trừ tỉ trọng năm 2023.", "49,5 − 26,9 = 22,6 (điểm phần trăm).", "Phát biểu đúng."],
        },
        {
          text: "Nếu năm 2023 cả nước có 51,3 triệu lao động có việc làm thì số lao động công nghiệp và xây dựng khoảng 17,2 triệu người.",
          answer: true,
          steps: ["Số lao động của khu vực = tổng số lao động × tỉ trọng : 100.", "51,3 × 33,5 : 100 ≈ 17,19 triệu người.", "Làm tròn được 17,2 triệu người. Phát biểu đúng."],
        },
        {
          text: "Năm 2023, nông, lâm nghiệp và thuỷ sản vẫn là khu vực có tỉ trọng lao động lớn nhất.",
          answer: false,
          explain: "Năm 2023 dịch vụ có tỉ trọng lao động lớn nhất (39,6%), nông, lâm nghiệp và thuỷ sản thấp nhất (26,9%).",
        },
        {
          text: "Số liệu trên chứng tỏ nước ta đã hoàn thành công nghiệp hoá.",
          answer: false,
          explain: "Cơ cấu lao động chuyển dịch tích cực nhưng hơn một phần tư lao động vẫn làm nông, lâm, thuỷ sản và năng suất lao động còn thấp. Nước ta vẫn đang trong quá trình công nghiệp hoá, hiện đại hoá.",
        },
      ],
    },
    {
      q: "Cho thông tin: Ven biển Nam Trung Bộ có đường bờ biển dài, nhiều vũng vịnh kín gió và nước sâu, nhiều bãi tắm đẹp, nắng nhiều quanh năm, ít sông lớn đổ ra biển. Ngoài khơi có các ngư trường lớn và hai quần đảo Hoàng Sa, Trường Sa. Vùng đang phát triển tổng hợp kinh tế biển: du lịch, cảng biển, khai thác và nuôi trồng thuỷ sản, làm muối, điện gió và điện mặt trời.",
      statements: [
        {
          text: "Các vũng vịnh kín gió, nước sâu là điều kiện thuận lợi để xây dựng cảng nước sâu.",
          answer: true,
          explain: "Vịnh sâu, kín gió cho tàu trọng tải lớn ra vào và neo đậu an toàn, ví dụ vịnh Vân Phong, Cam Ranh, Dung Quất.",
        },
        {
          text: "Nắng nhiều, ít sông lớn đổ ra biển làm cho nghề muối ở đây kém phát triển.",
          answer: false,
          explain: "Ngược lại: nắng nhiều, nhiệt độ cao, ít sông đổ ra biển nên nước biển mặn, bốc hơi nhanh, rất thuận lợi để làm muối (Sa Huỳnh, Cà Ná).",
        },
        {
          text: "Phát triển tổng hợp kinh tế biển giúp khai thác hiệu quả tài nguyên và hạn chế việc các ngành cản trở lẫn nhau.",
          answer: true,
          explain: "Các ngành kinh tế biển liên quan chặt chẽ với nhau và cùng dùng chung môi trường biển; phát triển tổng hợp mới đem lại hiệu quả cao và bảo vệ được môi trường.",
        },
        {
          text: "Đẩy mạnh đánh bắt xa bờ vừa tăng sản lượng thuỷ sản, vừa góp phần khẳng định chủ quyền biển đảo.",
          answer: true,
          explain: "Nguồn lợi ven bờ đã suy giảm; đánh bắt xa bờ khai thác tốt hơn nguồn lợi ngoài khơi, đồng thời sự hiện diện của ngư dân góp phần bảo vệ chủ quyền vùng biển, đảo.",
        },
      ],
    },
    {
      q: "Cho biểu đồ trị giá xuất khẩu và nhập khẩu hàng hoá của nước ta (số liệu làm tròn):",
      figure: barChart({
        unit: "Tỉ USD",
        labels: ["2015", "2019", "2023"],
        series: [
          { name: "Xuất khẩu", values: [162.0, 264.3, 354.7] },
          { name: "Nhập khẩu", values: [165.8, 253.4, 326.4] },
        ],
        max: 400,
        step: 100,
      }),
      statements: [
        {
          text: "Năm 2015 nước ta nhập siêu.",
          answer: true,
          steps: ["Cán cân = xuất khẩu − nhập khẩu.", "162,0 − 165,8 = −3,8 tỉ USD.", "Cán cân âm nghĩa là nhập siêu. Phát biểu đúng."],
        },
        {
          text: "Tổng trị giá xuất nhập khẩu năm 2023 là 681,1 tỉ USD.",
          answer: true,
          explain: "354,7 + 326,4 = 681,1 (tỉ USD).",
        },
        {
          text: "Trị giá xuất khẩu năm 2023 gấp hơn 2,5 lần năm 2015.",
          answer: false,
          steps: ["Lấy trị giá năm 2023 chia cho năm 2015.", "354,7 : 162,0 ≈ 2,19 lần.", "2,19 nhỏ hơn 2,5 nên phát biểu sai."],
        },
        {
          text: "Giá trị xuất siêu năm 2023 lớn hơn năm 2019.",
          answer: true,
          steps: ["Năm 2019: 264,3 − 253,4 = 10,9 tỉ USD.", "Năm 2023: 354,7 − 326,4 = 28,3 tỉ USD.", "28,3 > 10,9 nên phát biểu đúng."],
        },
      ],
    },
  ],

  part3: [
    {
      q: "Một trận bóng đá diễn ra tại Luân Đôn (múi giờ số 0) lúc 19 giờ ngày 5 tháng 3. Việt Nam ở múi giờ số 7. Khi đó ở Việt Nam là mấy giờ của ngày 6 tháng 3?",
      answer: "2",
      steps: [
        "Việt Nam ở phía đông Luân Đôn và cách 7 múi giờ, nên giờ Việt Nam sớm hơn 7 giờ.",
        "19 + 7 = 26 giờ.",
        "26 − 24 = 2, tức là 2 giờ sáng ngày hôm sau (6 tháng 3).",
        "Đáp số: 2.",
      ],
    },
    {
      q: "Tại trạm B, tổng lượng mưa cả năm là 1 800 mm, trong đó lượng mưa của mùa mưa (tháng 5 đến tháng 10) là 1 450 mm. Lượng mưa mùa mưa chiếm bao nhiêu % lượng mưa cả năm? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "80,6",
      steps: ["Tỉ lệ = lượng mưa mùa mưa : lượng mưa cả năm × 100.", "1 450 : 1 800 × 100 ≈ 80,56.", "Làm tròn đến một chữ số thập phân: 80,6 (%)."],
    },
    {
      q: "Năm 2023, số dân nước ta khoảng 100,3 triệu người. Giả sử tỉ lệ tăng dân số là 0,84% một năm thì sau một năm, số dân tăng thêm bao nhiêu nghìn người? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "843",
      steps: [
        "Số dân tăng thêm = số dân × tỉ lệ tăng.",
        "100,3 × 0,84 : 100 ≈ 0,8425 triệu người.",
        "Đổi ra nghìn người: 0,8425 × 1 000 = 842,5 nghìn người.",
        "Làm tròn đến hàng đơn vị: 843 (nghìn người).",
      ],
    },
    {
      q: "Một quốc gia có lực lượng lao động 52,4 triệu người, trong đó 1,07 triệu người thất nghiệp (số liệu giả định). Tỉ lệ thất nghiệp của quốc gia đó là bao nhiêu %? (Làm tròn kết quả đến hai chữ số thập phân.)",
      answer: "2,04",
      steps: ["Tỉ lệ thất nghiệp = số người thất nghiệp : lực lượng lao động × 100.", "1,07 : 52,4 × 100 ≈ 2,042.", "Làm tròn đến hai chữ số thập phân: 2,04 (%)."],
    },
    {
      q: "Một vùng có diện tích cà phê cho thu hoạch là 650 nghìn ha, sản lượng cà phê nhân đạt 1 820 nghìn tấn (số liệu giả định). Năng suất cà phê của vùng là bao nhiêu tạ/ha?",
      answer: "28",
      steps: [
        "Năng suất = sản lượng : diện tích.",
        "1 820 : 650 = 2,8 tấn/ha.",
        "Đổi ra tạ: 2,8 × 10 = 28 tạ/ha.",
        "Đáp số: 28.",
      ],
    },
    {
      q: "Năm 2024, trị giá xuất khẩu hàng hoá của nước ta khoảng 405,5 tỉ USD, trị giá nhập khẩu khoảng 380,8 tỉ USD. Xuất khẩu chiếm bao nhiêu % tổng trị giá xuất nhập khẩu? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "51,6",
      steps: [
        "Tổng trị giá xuất nhập khẩu: 405,5 + 380,8 = 786,3 tỉ USD.",
        "Tỉ trọng xuất khẩu: 405,5 : 786,3 × 100 ≈ 51,57.",
        "Làm tròn đến một chữ số thập phân: 51,6 (%).",
      ],
    },
  ],
};

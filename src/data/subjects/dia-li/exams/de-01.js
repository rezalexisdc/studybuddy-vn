// Đề luyện thi tốt nghiệp THPT môn Địa lí, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Mức độ: làm quen, nhẹ hơn đề thi thật một chút.
import { barChart } from "../charts.js";

export default {
  part1: [
    {
      q: "Vùng biển rộng 12 hải lí tính từ đường cơ sở, được coi là biên giới quốc gia trên biển ở ranh giới phía ngoài, là",
      options: ["nội thuỷ.", "lãnh hải.", "vùng tiếp giáp lãnh hải.", "vùng đặc quyền kinh tế."],
      answer: 1,
      explain: "Lãnh hải rộng 12 hải lí tính từ đường cơ sở; ranh giới ngoài của lãnh hải là đường biên giới quốc gia trên biển. Nội thuỷ nằm phía trong đường cơ sở.",
    },
    {
      q: "Vào mùa đông, gió mùa Đông Bắc ảnh hưởng rõ rệt nhất tới khu vực nào sau đây của nước ta?",
      options: ["Nam Bộ.", "Tây Nguyên.", "Ven biển cực Nam Trung Bộ.", "Đông Bắc và đồng bằng Bắc Bộ."],
      answer: 3,
      explain: "Gió mùa Đông Bắc thổi từ áp cao Xi-bia, tác động mạnh nhất ở Đông Bắc và đồng bằng Bắc Bộ, yếu dần khi vào Nam và hầu như bị chặn lại ở dãy Bạch Mã.",
    },
    {
      q: "Nhóm đất chiếm diện tích lớn nhất ở vùng đồi núi nước ta là",
      options: ["đất feralit.", "đất phù sa.", "đất mặn.", "đất cát biển."],
      answer: 0,
      explain: "Trong điều kiện nhiệt đới ẩm, quá trình feralit là quá trình hình thành đất chủ yếu ở vùng đồi núi, nên đất feralit chiếm diện tích lớn nhất.",
    },
    {
      q: "Ở miền Bắc nước ta, đai nhiệt đới gió mùa có giới hạn độ cao trung bình dưới",
      options: ["300 - 400 m.", "900 - 1 000 m.", "600 - 700 m.", "1 600 - 1 700 m."],
      answer: 2,
      explain: "Đai nhiệt đới gió mùa ở miền Bắc lên tới 600 - 700 m, ở miền Nam lên tới 900 - 1 000 m vì miền Nam nóng hơn.",
    },
    {
      q: "Biện pháp nào sau đây dùng để hạn chế xói mòn đất ở vùng đồi núi?",
      options: [
        "Thau chua, rửa mặn.",
        "Đắp đê ngăn lũ ven sông.",
        "Làm ruộng bậc thang, trồng cây theo băng.",
        "Bón vôi để khử phèn.",
      ],
      answer: 2,
      explain: "Ruộng bậc thang và trồng cây theo băng làm giảm tốc độ dòng chảy trên sườn dốc nên giữ được đất. Thau chua, rửa mặn, khử phèn là biện pháp cải tạo đất ở đồng bằng.",
    },
    {
      q: "Phát biểu nào sau đây đúng với dân số nước ta hiện nay?",
      options: [
        "Quy mô lớn và đang có xu hướng già hoá.",
        "Phân bố đồng đều giữa đồng bằng và miền núi.",
        "Tỉ lệ gia tăng tự nhiên ngày càng tăng.",
        "Số dân thành thị nhiều hơn số dân nông thôn.",
      ],
      answer: 0,
      explain: "Nước ta có hơn 100 triệu dân (năm 2023), tỉ lệ người cao tuổi đang tăng nên dân số già hoá. Dân cư phân bố không đều, gia tăng tự nhiên giảm, dân nông thôn vẫn chiếm phần lớn.",
    },
    {
      q: "Phát biểu nào sau đây đúng với nguồn lao động nước ta?",
      options: [
        "Tập trung chủ yếu ở khu vực thành thị.",
        "Phần lớn đã có bằng cấp, chứng chỉ chuyên môn.",
        "Làm việc chủ yếu ở khu vực có vốn đầu tư nước ngoài.",
        "Chất lượng ngày càng được nâng lên.",
      ],
      answer: 3,
      explain: "Nhờ thành tựu giáo dục, y tế và đào tạo nghề, chất lượng lao động tăng dần. Tuy vậy lao động vẫn ở nông thôn là chính và lao động có bằng cấp, chứng chỉ còn chiếm tỉ lệ thấp.",
    },
    {
      q: "Quá trình đô thị hoá ở nước ta hiện nay có đặc điểm nào sau đây?",
      options: [
        "Trình độ đô thị hoá đã ở mức rất cao.",
        "Tỉ lệ dân thành thị tăng.",
        "Các đô thị phân bố đều giữa các vùng.",
        "Số đô thị giảm nhanh.",
      ],
      answer: 1,
      explain: "Tỉ lệ dân thành thị tăng liên tục (khoảng 38% năm 2023) nhưng vẫn thấp hơn mức trung bình của thế giới; đô thị phân bố không đều giữa các vùng.",
    },
    {
      q: "Xu hướng chuyển dịch cơ cấu ngành kinh tế của nước ta là",
      options: [
        "giảm tỉ trọng nông, lâm, thuỷ sản; tăng tỉ trọng công nghiệp, xây dựng và dịch vụ.",
        "tăng tỉ trọng nông, lâm, thuỷ sản; giảm tỉ trọng dịch vụ.",
        "giảm tỉ trọng công nghiệp, xây dựng; tăng tỉ trọng nông, lâm, thuỷ sản.",
        "giữ nguyên tỉ trọng của cả ba khu vực kinh tế.",
      ],
      answer: 0,
      explain: "Theo hướng công nghiệp hoá, hiện đại hoá, tỉ trọng khu vực nông, lâm, thuỷ sản giảm, tỉ trọng công nghiệp, xây dựng và dịch vụ tăng.",
    },
    {
      q: "Cây công nghiệp lâu năm có diện tích lớn nhất ở khu vực Tây Nguyên là",
      options: ["chè.", "điều.", "cà phê.", "dừa."],
      answer: 2,
      explain: "Đất badan màu mỡ, khí hậu cận xích đạo có mùa khô để phơi sấy rất hợp với cà phê. Tây Nguyên là vùng trồng cà phê lớn nhất cả nước.",
    },
    {
      q: "Điều kiện thuận lợi nhất để nước ta nuôi trồng thuỷ sản nước lợ là có",
      options: [
        "nhiều sông suối, ao hồ ở miền núi.",
        "nhiều bãi triều, đầm phá, rừng ngập mặn ven biển.",
        "các ngư trường lớn ngoài khơi xa.",
        "nhiều hồ thuỷ điện, thuỷ lợi.",
      ],
      answer: 1,
      explain: "Nước lợ có ở cửa sông, ven biển. Bãi triều, đầm phá và các cánh rừng ngập mặn là nơi nuôi tôm, cua, cá nước lợ. Sông, hồ là nơi nuôi thuỷ sản nước ngọt; ngư trường dùng cho khai thác.",
    },
    {
      q: "Nhà máy thuỷ điện nào sau đây có công suất lớn nhất nước ta?",
      options: ["Hoà Bình.", "Ialy.", "Trị An.", "Sơn La."],
      answer: 3,
      explain: "Thuỷ điện Sơn La trên sông Đà có công suất 2 400 MW, lớn nhất nước ta; Hoà Bình (cũng trên sông Đà) đứng sau với 1 920 MW trước khi mở rộng.",
    },
    {
      q: "Ngành công nghiệp nào sau đây của nước ta phát triển chủ yếu dựa vào nguồn lao động dồi dào và thị trường xuất khẩu rộng lớn?",
      options: ["Dệt, may và giày, dép.", "Khai thác dầu khí.", "Sản xuất điện.", "Khai thác than."],
      answer: 0,
      explain: "Dệt, may và giày, dép cần nhiều lao động, vốn đầu tư không quá lớn và phần lớn sản phẩm dùng để xuất khẩu.",
    },
    {
      q: "Tuyến đường sắt dài nhất nước ta nối",
      options: [
        "Hà Nội với Hải Phòng.",
        "Hà Nội với Lào Cai.",
        "Hà Nội với Đồng Đăng.",
        "Hà Nội với Thành phố Hồ Chí Minh.",
      ],
      answer: 3,
      explain: "Đường sắt Thống Nhất (Hà Nội - Thành phố Hồ Chí Minh) dài khoảng 1 726 km, chạy dọc đất nước, là tuyến dài và quan trọng nhất.",
    },
    {
      q: "Thế mạnh nổi bật về công nghiệp của Trung du và miền núi phía Bắc là",
      options: [
        "khai thác dầu khí và lọc hoá dầu.",
        "chế biến thuỷ sản xuất khẩu.",
        "khai thác khoáng sản và thuỷ điện.",
        "sản xuất muối và điện gió ngoài khơi.",
      ],
      answer: 2,
      explain: "Vùng giàu khoáng sản bậc nhất cả nước (than, sắt, thiếc, apatit, đồng...) và có trữ năng thuỷ điện lớn nhất, tập trung trên hệ thống sông Hồng, nhất là sông Đà.",
    },
    {
      q: "Khó khăn lớn nhất về tự nhiên trong mùa khô ở Đồng bằng sông Cửu Long là",
      options: [
        "rét đậm, rét hại kéo dài.",
        "thiếu nước ngọt, xâm nhập mặn.",
        "lũ quét và sạt lở đất ở sườn núi.",
        "gió phơn Tây Nam khô nóng.",
      ],
      answer: 1,
      explain: "Mùa khô kéo dài, mực nước sông hạ thấp nên nước mặn lấn sâu vào đất liền, gây thiếu nước ngọt cho sản xuất và sinh hoạt, làm tăng diện tích đất phèn, đất mặn.",
    },
    {
      q: "Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập vào năm",
      options: ["1967.", "1984.", "1995.", "1999."],
      answer: 0,
      explain: "ASEAN thành lập ngày 8/8/1967 tại Băng Cốc (Thái Lan) với 5 nước sáng lập. Việt Nam gia nhập năm 1995.",
    },
    {
      q: "Tỉ suất gia tăng dân số tự nhiên được tính bằng",
      options: [
        "tổng của tỉ suất sinh thô và tỉ suất tử thô.",
        "hiệu của số người nhập cư và số người xuất cư.",
        "hiệu của tỉ suất sinh thô và tỉ suất tử thô.",
        "tổng của gia tăng tự nhiên và gia tăng cơ học.",
      ],
      answer: 2,
      explain: "Gia tăng tự nhiên = tỉ suất sinh thô − tỉ suất tử thô. Hiệu số nhập cư và xuất cư là gia tăng cơ học; tổng của hai loại là gia tăng dân số thực tế.",
    },
  ],

  part2: [
    {
      q: "Cho bảng số liệu nhiệt độ trung bình (°C) tại ba địa điểm của nước ta:",
      table: {
        head: ["Địa điểm", "Tháng 1", "Tháng 7", "Cả năm"],
        rows: [
          ["Hà Nội", "16,4", "28,9", "23,5"],
          ["Huế", "19,7", "29,4", "25,1"],
          ["TP. Hồ Chí Minh", "25,8", "27,1", "27,1"],
        ],
      },
      statements: [
        {
          text: "Nhiệt độ trung bình năm tăng dần từ Bắc vào Nam.",
          answer: true,
          explain: "23,5°C (Hà Nội) < 25,1°C (Huế) < 27,1°C (TP. Hồ Chí Minh).",
        },
        {
          text: "Chênh lệch nhiệt độ giữa tháng 7 và tháng 1 ở Hà Nội là 12,5°C.",
          answer: true,
          steps: ["Lấy nhiệt độ tháng 7 trừ nhiệt độ tháng 1 của Hà Nội.", "28,9 − 16,4 = 12,5 (°C).", "Vậy phát biểu đúng."],
        },
        {
          text: "TP. Hồ Chí Minh có chênh lệch nhiệt độ giữa tháng 7 và tháng 1 lớn nhất trong ba địa điểm.",
          answer: false,
          steps: [
            "Hà Nội: 28,9 − 16,4 = 12,5°C.",
            "Huế: 29,4 − 19,7 = 9,7°C.",
            "TP. Hồ Chí Minh: 27,1 − 25,8 = 1,3°C.",
            "TP. Hồ Chí Minh có chênh lệch nhỏ nhất, nên phát biểu sai.",
          ],
        },
        {
          text: "Nhiệt độ tháng 1 ở Hà Nội thấp chủ yếu do chịu ảnh hưởng của gió mùa Đông Bắc.",
          answer: true,
          explain: "Hà Nội nằm trong khu vực gió mùa Đông Bắc hoạt động mạnh nên mùa đông lạnh; càng vào Nam gió này càng yếu và nhiệt độ tháng 1 càng cao.",
        },
      ],
    },
    {
      q: "Cho bảng số liệu về dân số nước ta (số liệu làm tròn):",
      table: {
        head: ["Năm", "Tổng số dân (triệu người)", "Dân thành thị (triệu người)"],
        rows: [
          ["2010", "86,9", "26,5"],
          ["2023", "100,3", "38,2"],
        ],
      },
      statements: [
        {
          text: "Năm 2023, tỉ lệ dân thành thị của nước ta khoảng 38,1%.",
          answer: true,
          steps: ["Tỉ lệ dân thành thị = dân thành thị : tổng số dân × 100.", "38,2 : 100,3 × 100 ≈ 38,1%.", "Vậy phát biểu đúng."],
        },
        {
          text: "Số dân nông thôn năm 2023 ít hơn năm 2010.",
          answer: false,
          steps: [
            "Dân nông thôn = tổng số dân − dân thành thị.",
            "Năm 2010: 86,9 − 26,5 = 60,4 triệu người.",
            "Năm 2023: 100,3 − 38,2 = 62,1 triệu người.",
            "62,1 > 60,4 nên dân nông thôn vẫn tăng. Phát biểu sai.",
          ],
        },
        {
          text: "Trong giai đoạn 2010 - 2023, số dân thành thị tăng nhanh hơn tổng số dân.",
          answer: true,
          steps: [
            "Dân thành thị: 38,2 : 26,5 ≈ 1,44 lần (tăng khoảng 44%).",
            "Tổng số dân: 100,3 : 86,9 ≈ 1,15 lần (tăng khoảng 15%).",
            "Dân thành thị tăng nhanh hơn, nên tỉ lệ dân thành thị tăng. Phát biểu đúng.",
          ],
        },
        {
          text: "Tỉ lệ dân thành thị của nước ta năm 2023 đã cao hơn mức trung bình của thế giới.",
          answer: false,
          explain: "Hơn một nửa dân số thế giới sống ở đô thị (khoảng 57%), trong khi nước ta mới khoảng 38%. Trình độ đô thị hoá của nước ta còn thấp.",
        },
      ],
    },
    {
      q: "Cho thông tin: Khu vực Tây Nguyên có các cao nguyên xếp tầng rộng lớn, đất badan màu mỡ, khí hậu cận xích đạo với một mùa mưa và một mùa khô kéo dài. Đây là vùng chuyên canh cà phê lớn nhất nước ta. Những năm gần đây, nhiều nơi chuyển sang trồng cà phê theo tiêu chuẩn chứng nhận, tưới tiết kiệm nước và đẩy mạnh chế biến sâu.",
      statements: [
        {
          text: "Đất badan và khí hậu cận xích đạo là điều kiện tự nhiên thuận lợi để trồng cà phê ở Tây Nguyên.",
          answer: true,
          explain: "Đất badan tầng dày, giàu dinh dưỡng, phân bố trên mặt bằng rộng; khí hậu nóng quanh năm hợp với cây cà phê.",
        },
        {
          text: "Mùa khô kéo dài hoàn toàn không gây khó khăn gì cho việc trồng cà phê.",
          answer: false,
          explain: "Mùa khô thuận lợi cho phơi sấy nhưng gây thiếu nước tưới nghiêm trọng, mực nước ngầm hạ thấp. Vì vậy mới cần tưới tiết kiệm nước.",
        },
        {
          text: "Đẩy mạnh chế biến sâu giúp nâng cao giá trị của sản phẩm cà phê.",
          answer: true,
          explain: "Cà phê rang xay, hoà tan có giá trị cao hơn nhiều so với xuất khẩu cà phê nhân thô.",
        },
        {
          text: "Giải pháp chủ yếu để phát triển bền vững cây cà phê ở Tây Nguyên là phá rừng để mở rộng thật nhanh diện tích.",
          answer: false,
          explain: "Mở rộng diện tích bằng phá rừng làm mất rừng, hạ mực nước ngầm, tăng xói mòn. Hướng bền vững là ổn định diện tích theo quy hoạch, thâm canh, dùng giống tốt và chế biến sâu.",
        },
      ],
    },
    {
      q: "Cho biểu đồ sản lượng thuỷ sản của một tỉnh ven biển (số liệu giả định):",
      figure: barChart({
        unit: "Nghìn tấn",
        labels: ["2015", "2019", "2023"],
        series: [
          { name: "Khai thác", values: [120, 135, 142] },
          { name: "Nuôi trồng", values: [80, 125, 198] },
        ],
        max: 200,
        step: 50,
      }),
      statements: [
        {
          text: "Năm 2023, sản lượng nuôi trồng lớn hơn sản lượng khai thác.",
          answer: true,
          explain: "Năm 2023: nuôi trồng 198 nghìn tấn, khai thác 142 nghìn tấn.",
        },
        {
          text: "Tổng sản lượng thuỷ sản năm 2023 gấp 1,7 lần năm 2015.",
          answer: true,
          steps: [
            "Tổng năm 2015: 120 + 80 = 200 nghìn tấn.",
            "Tổng năm 2023: 142 + 198 = 340 nghìn tấn.",
            "340 : 200 = 1,7 lần. Phát biểu đúng.",
          ],
        },
        {
          text: "Năm 2023, sản lượng khai thác chiếm 45% tổng sản lượng thuỷ sản.",
          answer: false,
          steps: ["Tổng năm 2023: 142 + 198 = 340 nghìn tấn.", "Tỉ trọng khai thác: 142 : 340 × 100 ≈ 41,8%.", "41,8% khác 45%, nên phát biểu sai."],
        },
        {
          text: "Giai đoạn 2015 - 2023, sản lượng khai thác tăng nhanh hơn sản lượng nuôi trồng.",
          answer: false,
          steps: [
            "Khai thác: 142 : 120 × 100 ≈ 118,3% (tăng 18,3%).",
            "Nuôi trồng: 198 : 80 × 100 = 247,5% (tăng 147,5%).",
            "Nuôi trồng tăng nhanh hơn nhiều, nên phát biểu sai.",
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: "Tại trạm khí tượng A, nhiệt độ trung bình tháng thấp nhất là 16,6°C và tháng cao nhất là 29,4°C. Biên độ nhiệt độ năm tại trạm A là bao nhiêu °C? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "12,8",
      steps: [
        "Biên độ nhiệt độ năm = nhiệt độ tháng cao nhất − nhiệt độ tháng thấp nhất.",
        "29,4 − 16,6 = 12,8.",
        "Đáp số: 12,8 (°C).",
      ],
    },
    {
      q: "Một địa điểm có tổng lượng mưa năm là 1 868 mm và lượng bốc hơi năm là 1 024 mm. Cân bằng ẩm của địa điểm đó là bao nhiêu mm?",
      answer: "844",
      steps: ["Cân bằng ẩm = lượng mưa − lượng bốc hơi.", "1 868 − 1 024 = 844.", "Đáp số: 844 (mm)."],
    },
    {
      q: "Một tỉnh có số dân 1 284,5 nghìn người và diện tích 5 152 km² (số liệu giả định). Mật độ dân số của tỉnh là bao nhiêu người/km²? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "249",
      steps: [
        "Mật độ dân số = số dân : diện tích.",
        "Đổi 1 284,5 nghìn người = 1 284 500 người.",
        "1 284 500 : 5 152 ≈ 249,3.",
        "Làm tròn đến hàng đơn vị: 249 (người/km²).",
      ],
    },
    {
      q: "Năm 2023, một tỉnh có tỉ suất sinh thô là 15,2‰ và tỉ suất tử thô là 6,1‰ (số liệu giả định). Tỉ lệ gia tăng dân số tự nhiên của tỉnh là bao nhiêu %? (Làm tròn kết quả đến hai chữ số thập phân.)",
      answer: "0,91",
      steps: [
        "Gia tăng tự nhiên = tỉ suất sinh thô − tỉ suất tử thô.",
        "15,2 − 6,1 = 9,1‰.",
        "Đổi ra phần trăm: chia cho 10, được 0,91%.",
        "Đáp số: 0,91.",
      ],
    },
    {
      q: "Năm 2023, trị giá xuất khẩu hàng hoá của nước ta khoảng 354,7 tỉ USD và trị giá nhập khẩu khoảng 326,4 tỉ USD. Cán cân xuất nhập khẩu hàng hoá năm 2023 là bao nhiêu tỉ USD? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "28,3",
      steps: [
        "Cán cân xuất nhập khẩu = trị giá xuất khẩu − trị giá nhập khẩu.",
        "354,7 − 326,4 = 28,3.",
        "Kết quả dương nghĩa là xuất siêu. Đáp số: 28,3 (tỉ USD).",
      ],
    },
    {
      q: "Năm 2023, diện tích gieo trồng lúa của nước ta khoảng 7,12 triệu ha, sản lượng lúa khoảng 43,5 triệu tấn. Năng suất lúa năm 2023 là bao nhiêu tạ/ha? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "61,1",
      steps: [
        "Năng suất = sản lượng : diện tích.",
        "43,5 : 7,12 ≈ 6,11 tấn/ha.",
        "Đổi ra tạ: 1 tấn = 10 tạ, nên 6,11 tấn/ha ≈ 61,1 tạ/ha.",
        "Đáp số: 61,1.",
      ],
    },
  ],
};

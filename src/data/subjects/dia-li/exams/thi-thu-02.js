// Đề thi thử tốt nghiệp THPT môn Địa lí, số 2 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc và độ khó
// của đề thi từ năm 2025. Cách viết một đề: xem src/data/README.md.
import { lineChart } from "../charts.js";

export default {
  part1: [
    {
      q: "Nước ta không có khí hậu khô hạn như một số nước cùng vĩ độ ở Tây Nam Á và Bắc Phi chủ yếu do",
      options: [
        "nằm hoàn toàn trong vùng nội chí tuyến.",
        "giáp Biển Đông và chịu ảnh hưởng của gió mùa.",
        "địa hình chủ yếu là đồi núi thấp.",
        "lãnh thổ kéo dài theo chiều bắc - nam.",
      ],
      answer: 1,
      explain: "Biển Đông cung cấp lượng ẩm dồi dào, gió mùa đưa ẩm vào đất liền gây mưa lớn. Vì thế cùng vĩ độ nhưng nước ta không bị hoang mạc hoá như Tây Nam Á, Bắc Phi.",
    },
    {
      q: "Tây Nguyên và Nam Bộ có mùa khô sâu sắc chủ yếu do",
      options: [
        "gió mùa Đông Bắc mang không khí lạnh khô tràn xuống.",
        "gió phơn Tây Nam hoạt động liên tục.",
        "nằm xa Biển Đông.",
        "Tín phong bán cầu Bắc khô, ổn định chiếm ưu thế.",
      ],
      answer: 3,
      explain: "Vào mùa đông, từ Đà Nẵng trở vào Tín phong bán cầu Bắc (hướng đông bắc) chiếm ưu thế. Gió này gây mưa cho ven biển Trung Bộ, còn Nam Bộ và Tây Nguyên là mùa khô, thời tiết ổn định, nắng nóng.",
    },
    {
      q: "Quá trình feralit diễn ra mạnh ở vùng đồi núi thấp nước ta chủ yếu do",
      options: [
        "nhiệt độ thấp, lượng mưa nhỏ.",
        "địa hình bằng phẳng, ngập nước quanh năm.",
        "nhiệt ẩm cao, mưa nhiều làm rửa trôi các chất bazơ dễ tan và tích tụ ô-xít sắt, nhôm.",
        "con người bón nhiều phân hoá học.",
      ],
      answer: 2,
      explain: "Khí hậu nhiệt đới ẩm làm đá phong hoá mạnh; mưa nhiều rửa trôi các chất bazơ dễ tan (Ca, Mg, K) nên đất chua, đồng thời tích tụ ô-xít sắt và nhôm tạo màu đỏ vàng.",
    },
    {
      q: "Sự đối lập về mùa mưa và mùa khô giữa Tây Nguyên và ven biển Nam Trung Bộ chủ yếu do",
      options: [
        "tác động của gió mùa kết hợp với bức chắn của dãy Trường Sơn.",
        "sự khác nhau về vĩ độ.",
        "ảnh hưởng của các dòng biển.",
        "sự khác nhau về loại đất.",
      ],
      answer: 0,
      explain: "Mùa hạ, Tây Nguyên đón gió tây nam nên mưa, ven biển khuất gió nên khô nóng. Thu đông, ven biển đón gió từ biển thổi vào nên mưa, Tây Nguyên khuất gió bước vào mùa khô.",
    },
    {
      q: "Miền Tây Bắc và Bắc Trung Bộ là miền duy nhất ở nước ta có đầy đủ ba đai cao chủ yếu do",
      options: [
        "nằm gần biển nhất.",
        "có nhiều cao nguyên badan.",
        "có địa hình núi cao nhất cả nước.",
        "chịu ảnh hưởng mạnh nhất của gió mùa Đông Bắc.",
      ],
      answer: 2,
      explain: "Đai ôn đới gió mùa trên núi chỉ có ở độ cao từ khoảng 2 600 m trở lên. Chỉ dãy Hoàng Liên Sơn thuộc miền này mới đạt độ cao đó.",
    },
    {
      q: "Biện pháp lâu dài và quan trọng nhất để giảm thiệt hại do lũ quét ở miền núi nước ta là",
      options: [
        "bảo vệ, trồng rừng đầu nguồn và quy hoạch hợp lí các điểm dân cư.",
        "xây đê biển kiên cố.",
        "thau chua, rửa mặn.",
        "đẩy mạnh đánh bắt xa bờ.",
      ],
      answer: 0,
      explain: "Rừng đầu nguồn giữ nước, làm chậm dòng chảy; quy hoạch dân cư tránh các khe suối, sườn dốc có nguy cơ cao. Đây là giải pháp căn cơ bên cạnh cảnh báo sớm.",
    },
    {
      q: "Dân cư phân bố chưa hợp lí giữa đồng bằng và miền núi gây khó khăn chủ yếu nào sau đây?",
      options: [
        "Làm giảm tỉ lệ gia tăng dân số tự nhiên.",
        "Làm cơ cấu dân số già đi nhanh.",
        "Làm giảm tỉ lệ dân thành thị.",
        "Gây trở ngại cho việc sử dụng lao động và khai thác tài nguyên của mỗi vùng.",
      ],
      answer: 3,
      explain: "Đồng bằng đất chật người đông, thừa lao động; miền núi giàu tài nguyên lại thiếu lao động, nhất là lao động có kĩ thuật. Vì vậy cần phân bố lại dân cư và lao động.",
    },
    {
      q: "Năng suất lao động của nước ta còn thấp so với nhiều nước trong khu vực chủ yếu do",
      options: [
        "số lượng lao động quá ít.",
        "trình độ của người lao động và trình độ công nghệ còn hạn chế.",
        "người lao động thiếu cần cù.",
        "thời gian làm việc quá ngắn.",
      ],
      answer: 1,
      explain: "Tỉ lệ lao động qua đào tạo có bằng cấp, chứng chỉ còn thấp; nhiều lao động làm ở khu vực phi chính thức, công nghệ lạc hậu, giá trị gia tăng thấp nên năng suất lao động chưa cao.",
    },
    {
      q: "Đô thị hoá ở nước ta cần gắn liền với công nghiệp hoá chủ yếu nhằm",
      options: [
        "tăng nhanh số lượng đô thị nhỏ.",
        "giảm số dân thành thị.",
        "hạn chế phát triển dịch vụ.",
        "tạo việc làm, nâng cao chất lượng sống và hạn chế các mặt trái của đô thị hoá tự phát.",
      ],
      answer: 3,
      explain: "Nếu dân đổ về đô thị mà công nghiệp, dịch vụ không đủ việc làm thì sẽ sinh ra thất nghiệp, quá tải hạ tầng, ô nhiễm. Gắn với công nghiệp hoá thì đô thị mới phát triển bền vững.",
    },
    {
      q: "Biểu hiện của chuyển dịch cơ cấu kinh tế theo lãnh thổ ở nước ta là",
      options: [
        "tỉ trọng khu vực nông, lâm, thuỷ sản giảm.",
        "tỉ trọng kinh tế có vốn đầu tư nước ngoài tăng.",
        "hình thành các vùng động lực, khu công nghiệp tập trung, vùng chuyên canh quy mô lớn.",
        "tỉ trọng công nghiệp chế biến, chế tạo tăng.",
      ],
      answer: 2,
      explain: "Phương án A và D là chuyển dịch theo ngành; phương án B là chuyển dịch theo thành phần kinh tế. Chuyển dịch theo lãnh thổ là sự hình thành các vùng động lực, khu công nghiệp, khu kinh tế, vùng chuyên canh.",
    },
    {
      q: "Điều kiện tự nhiên nào sau đây cho phép nước ta trồng trọt quanh năm, thực hiện xen canh, tăng vụ?",
      options: [
        "Nền nhiệt cao quanh năm, lượng ẩm dồi dào.",
        "Địa hình chủ yếu là đồi núi.",
        "Khoáng sản phong phú.",
        "Bờ biển dài, nhiều vũng vịnh.",
      ],
      answer: 0,
      explain: "Khí hậu nhiệt đới ẩm gió mùa có tổng nhiệt lớn, mưa nhiều, cây trồng sinh trưởng quanh năm, nên có thể trồng 2 - 3 vụ lúa, xen canh, gối vụ.",
    },
    {
      q: "Hoạt động khai thác hải sản xa bờ ở nước ta được đẩy mạnh chủ yếu nhờ",
      options: [
        "nguồn lợi ven bờ ngày càng phong phú.",
        "tàu thuyền công suất lớn, trang bị hiện đại và dịch vụ hậu cần nghề cá phát triển.",
        "số ngày có bão tăng lên.",
        "nhu cầu thuỷ sản trong nước giảm.",
      ],
      answer: 1,
      explain: "Đánh bắt xa bờ cần tàu lớn, máy móc dò tìm, thông tin liên lạc, cảng cá và dịch vụ hậu cần. Đầu tư vào những yếu tố này cho phép ngư dân bám biển dài ngày.",
    },
    {
      q: "Công nghiệp chế biến lương thực, thực phẩm ở nước ta phân bố rộng khắp chủ yếu do",
      options: [
        "nguồn nguyên liệu tại chỗ phong phú và thị trường tiêu thụ rộng lớn.",
        "đòi hỏi công nghệ rất cao.",
        "cần nguồn năng lượng rất lớn.",
        "chỉ phục vụ xuất khẩu.",
      ],
      answer: 0,
      explain: "Nguyên liệu từ trồng trọt, chăn nuôi, thuỷ sản có ở khắp nơi; hơn 100 triệu dân là thị trường lớn. Vì vậy ngành này có mặt ở hầu hết các địa phương.",
    },
    {
      q: "Các khu công nghiệp của nước ta tập trung nhiều nhất ở vùng nào sau đây?",
      options: ["Trung du và miền núi phía Bắc.", "Bắc Trung Bộ.", "Đông Nam Bộ.", "Đồng bằng sông Cửu Long."],
      answer: 2,
      explain: "Đông Nam Bộ có vị trí thuận lợi, hạ tầng tốt, thu hút đầu tư nước ngoài mạnh nhất nên tập trung nhiều khu công nghiệp nhất; tiếp theo là Đồng bằng sông Hồng.",
    },
    {
      q: "Tài nguyên nào sau đây thuộc nhóm tài nguyên du lịch văn hoá (nhân văn)?",
      options: [
        "Hang động các-xtơ, bãi biển.",
        "Di tích lịch sử - văn hoá, lễ hội, làng nghề.",
        "Vườn quốc gia, khu dự trữ sinh quyển.",
        "Nguồn nước khoáng, nước nóng.",
      ],
      answer: 1,
      explain: "Tài nguyên du lịch văn hoá do con người tạo ra: di tích, lễ hội, làng nghề, ẩm thực, văn hoá các dân tộc. Ba phương án còn lại là tài nguyên du lịch tự nhiên.",
    },
    {
      q: "Định hướng chuyển dịch cơ cấu kinh tế ở Đồng bằng sông Hồng là",
      options: [
        "tăng tỉ trọng nông, lâm nghiệp và thuỷ sản.",
        "giảm tỉ trọng dịch vụ.",
        "chỉ phát triển các ngành dùng nhiều tài nguyên.",
        "phát triển công nghiệp công nghệ cao, dịch vụ hiện đại, nông nghiệp hàng hoá chất lượng cao.",
      ],
      answer: 3,
      explain: "Vùng có lao động trình độ cao, hạ tầng tốt, thủ đô Hà Nội và cụm cảng Hải Phòng - Quảng Ninh, nên hướng tới công nghiệp công nghệ cao, dịch vụ hiện đại, kinh tế số, nông nghiệp hàng hoá.",
    },
    {
      q: "Bốn mặt tự do lưu thông trong thị trường chung của Liên minh châu Âu (EU) là",
      options: [
        "hàng hoá, tiền vốn, công nghệ, thông tin.",
        "con người, công nghệ, dịch vụ, năng lượng.",
        "hàng hoá, con người, dịch vụ, tiền vốn.",
        "hàng hoá, dịch vụ, năng lượng, thông tin.",
      ],
      answer: 2,
      explain: "EU thiết lập thị trường chung, trong đó hàng hoá, con người, dịch vụ và tiền vốn được tự do lưu thông giữa các nước thành viên.",
    },
    {
      q: "Đặc điểm nào sau đây đúng với sản xuất công nghiệp?",
      options: [
        "Phụ thuộc chặt chẽ vào thời tiết và mùa vụ.",
        "Có tính tập trung cao độ và gắn liền với máy móc.",
        "Đất trồng là tư liệu sản xuất chủ yếu.",
        "Đối tượng lao động là cây trồng và vật nuôi.",
      ],
      answer: 1,
      explain: "Công nghiệp tập trung cao về tư liệu sản xuất, nhân công và sản phẩm, sản xuất bằng máy móc, có tính chuyên môn hoá và hợp tác hoá. Ba phương án còn lại là đặc điểm của nông nghiệp.",
    },
  ],

  part2: [
    {
      q: "Cho bảng số liệu diện tích rừng của nước ta (triệu ha; số liệu làm tròn):",
      table: {
        head: ["Năm", "Rừng tự nhiên", "Rừng trồng"],
        rows: [
          ["1943", "14,3", "0,0"],
          ["1983", "6,8", "0,4"],
          ["2023", "10,1", "4,7"],
        ],
      },
      statements: [
        {
          text: "Tổng diện tích rừng năm 2023 lớn hơn năm 1943.",
          answer: true,
          steps: ["Năm 1943: 14,3 + 0,0 = 14,3 triệu ha.", "Năm 2023: 10,1 + 4,7 = 14,8 triệu ha.", "14,8 > 14,3 nên phát biểu đúng."],
        },
        {
          text: "Diện tích rừng tự nhiên năm 2023 đã phục hồi bằng mức của năm 1943.",
          answer: false,
          explain: "Rừng tự nhiên năm 2023 là 10,1 triệu ha, vẫn ít hơn năm 1943 tới 4,2 triệu ha. Tổng diện tích rừng tăng nhưng chất lượng rừng chưa phục hồi.",
        },
        {
          text: "Năm 2023, rừng trồng chiếm khoảng 31,8% tổng diện tích rừng.",
          answer: true,
          steps: ["Tổng diện tích rừng năm 2023: 10,1 + 4,7 = 14,8 triệu ha.", "4,7 : 14,8 × 100 ≈ 31,8%.", "Phát biểu đúng."],
        },
        {
          text: "Trong giai đoạn 1943 - 1983, diện tích rừng tự nhiên giảm chưa tới một nửa.",
          answer: false,
          steps: ["Mức giảm: 14,3 − 6,8 = 7,5 triệu ha.", "7,5 : 14,3 × 100 ≈ 52,4%.", "Rừng tự nhiên giảm hơn một nửa, nên phát biểu sai."],
        },
      ],
    },
    {
      q: "Cho bảng số liệu về sản xuất lúa của nước ta (số liệu làm tròn):",
      table: {
        head: ["Năm", "Diện tích (triệu ha)", "Sản lượng (triệu tấn)"],
        rows: [
          ["2010", "7,49", "40,0"],
          ["2015", "7,83", "45,1"],
          ["2020", "7,28", "42,8"],
          ["2023", "7,12", "43,5"],
        ],
      },
      statements: [
        {
          text: "Diện tích lúa giảm liên tục trong giai đoạn 2010 - 2023.",
          answer: false,
          explain: "Diện tích tăng từ 7,49 lên 7,83 triệu ha trong giai đoạn 2010 - 2015, sau đó mới giảm.",
        },
        {
          text: "Năng suất lúa năm 2023 cao hơn năm 2010.",
          answer: true,
          steps: [
            "Năng suất = sản lượng : diện tích.",
            "Năm 2010: 40,0 : 7,49 ≈ 5,34 tấn/ha = 53,4 tạ/ha.",
            "Năm 2023: 43,5 : 7,12 ≈ 6,11 tấn/ha = 61,1 tạ/ha.",
            "61,1 > 53,4 nên phát biểu đúng.",
          ],
        },
        {
          text: "Lấy năm 2010 = 100%, sản lượng lúa năm 2023 đạt khoảng 108,8%.",
          answer: true,
          steps: ["Tốc độ tăng trưởng = giá trị năm 2023 : giá trị năm 2010 × 100.", "43,5 : 40,0 × 100 = 108,75%.", "Làm tròn được 108,8%. Phát biểu đúng."],
        },
        {
          text: "Sản lượng lúa năm 2023 cao hơn năm 2010 chủ yếu do mở rộng diện tích.",
          answer: false,
          explain: "Diện tích năm 2023 (7,12 triệu ha) còn nhỏ hơn năm 2010 (7,49 triệu ha). Sản lượng tăng là nhờ năng suất tăng, tức là nhờ thâm canh và giống mới.",
        },
      ],
    },
    {
      q: "Cho thông tin: Trung du và miền núi phía Bắc có trữ năng thuỷ điện lớn nhất cả nước. Trên sông Đà đã xây dựng các nhà máy thuỷ điện lớn như Sơn La (2 400 MW), Hoà Bình, Lai Châu (1 200 MW). Các hồ chứa còn được dùng để điều tiết lũ, cấp nước cho hạ du, nuôi thuỷ sản và phát triển du lịch. Việc xây dựng các công trình lớn cũng làm ngập đất rừng, đất canh tác và phải di dời nhiều hộ dân.",
      statements: [
        {
          text: "Trữ năng thuỷ điện của vùng tập trung chủ yếu trên hệ thống sông Hồng, trong đó lớn nhất là sông Đà.",
          answer: true,
          explain: "Hệ thống sông Hồng chiếm hơn 1/3 trữ năng thuỷ điện cả nước, riêng sông Đà chiếm phần lớn nhất nhờ lưu lượng lớn và độ dốc cao.",
        },
        {
          text: "Công suất của nhà máy thuỷ điện Sơn La gấp hai lần nhà máy thuỷ điện Lai Châu.",
          answer: true,
          explain: "2 400 : 1 200 = 2 lần.",
        },
        {
          text: "Các hồ thuỷ điện ở vùng này chỉ có giá trị về phát điện.",
          answer: false,
          explain: "Theo thông tin đã cho, hồ chứa còn điều tiết lũ, cấp nước cho hạ du, nuôi thuỷ sản và phát triển du lịch.",
        },
        {
          text: "Khi phát triển thuỷ điện cần chú ý đến những thay đổi về môi trường và đời sống của người dân tái định cư.",
          answer: true,
          explain: "Hồ chứa làm ngập rừng, đất canh tác, thay đổi dòng chảy và buộc phải di dân; vì vậy phải tính toán kĩ về môi trường và ổn định sinh kế cho người dân.",
        },
      ],
    },
    {
      q: "Cho biểu đồ số lượt khách quốc tế đến nước ta (số liệu làm tròn):",
      figure: lineChart({
        unit: "Triệu lượt",
        labels: ["2015", "2019", "2021", "2023", "2024"],
        series: [{ name: "Khách quốc tế", values: [7.9, 18.0, 0.2, 12.6, 17.6] }],
        max: 20,
        step: 5,
      }),
      statements: [
        {
          text: "Trong các năm trên biểu đồ, năm 2019 có số lượt khách quốc tế cao nhất.",
          answer: true,
          explain: "Năm 2019 đạt 18,0 triệu lượt, cao hơn năm 2024 (17,6 triệu lượt) và các năm còn lại.",
        },
        {
          text: "Số lượt khách năm 2019 gấp khoảng 2,3 lần năm 2015.",
          answer: true,
          steps: ["Lấy số lượt khách năm 2019 chia cho năm 2015.", "18,0 : 7,9 ≈ 2,28 lần.", "Làm tròn được 2,3 lần. Phát biểu đúng."],
        },
        {
          text: "Số lượt khách giảm mạnh vào năm 2021 chủ yếu do bão, lũ.",
          answer: false,
          explain: "Năm 2021 lượng khách gần như bằng 0 vì đại dịch COVID-19: các nước đóng cửa biên giới, dừng các chuyến bay quốc tế.",
        },
        {
          text: "Đến năm 2024, số lượt khách quốc tế đã vượt mức của năm 2019.",
          answer: false,
          explain: "Năm 2024 đạt 17,6 triệu lượt, phục hồi mạnh nhưng vẫn thấp hơn mức 18,0 triệu lượt của năm 2019.",
        },
      ],
    },
  ],

  part3: [
    {
      q: "Tính góc nhập xạ (góc tới của tia sáng mặt trời) lúc giữa trưa ngày 22 tháng 12 tại địa điểm có vĩ độ 16°B. Lấy vĩ độ của chí tuyến là 23,5°. Kết quả tính bằng độ.",
      answer: "50,5",
      steps: [
        "Ngày 22 tháng 12, Mặt Trời lên thiên đỉnh ở chí tuyến Nam (23,5°N).",
        "Khoảng cách vĩ độ từ địa điểm đến nơi Mặt Trời lên thiên đỉnh: 16 + 23,5 = 39,5°.",
        "Góc nhập xạ = 90° − khoảng cách vĩ độ = 90 − 39,5 = 50,5°.",
        "Đáp số: 50,5.",
      ],
    },
    {
      q: "Nhiệt độ trung bình 12 tháng (từ tháng 1 đến tháng 12) tại trạm B lần lượt là: 16,5; 17,5; 20,5; 24,0; 27,5; 29,0; 29,5; 28,5; 27,5; 25,0; 21,5; 17,5 (°C; số liệu giả định). Nhiệt độ trung bình năm tại trạm B là bao nhiêu °C? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "23,7",
      steps: [
        "Nhiệt độ trung bình năm = tổng nhiệt độ 12 tháng : 12.",
        "Tổng nhiệt độ 12 tháng: 284,5.",
        "284,5 : 12 ≈ 23,71.",
        "Làm tròn đến một chữ số thập phân: 23,7 (°C).",
      ],
    },
    {
      q: "Một vùng có số dân 23,7 triệu người và diện tích 21,3 nghìn km² (số liệu giả định). Mật độ dân số của vùng là bao nhiêu người/km²? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "1113",
      steps: [
        "Đổi đơn vị: 23,7 triệu người = 23 700 000 người; 21,3 nghìn km² = 21 300 km².",
        "Mật độ dân số = số dân : diện tích.",
        "23 700 000 : 21 300 ≈ 1 112,7.",
        "Làm tròn đến hàng đơn vị: 1113 (người/km²).",
      ],
    },
    {
      q: "Năm 2010, nước ta có khoảng 86,9 triệu dân, trong đó dân thành thị 26,5 triệu người. Năm 2023, nước ta có khoảng 100,3 triệu dân, trong đó dân thành thị 38,2 triệu người. Tỉ lệ dân thành thị năm 2023 tăng bao nhiêu điểm phần trăm so với năm 2010? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "7,6",
      steps: [
        "Tỉ lệ dân thành thị năm 2010: 26,5 : 86,9 × 100 ≈ 30,49%.",
        "Tỉ lệ dân thành thị năm 2023: 38,2 : 100,3 × 100 ≈ 38,09%.",
        "Mức tăng: 38,09 − 30,49 ≈ 7,59 điểm phần trăm.",
        "Làm tròn đến một chữ số thập phân: 7,6.",
      ],
    },
    {
      q: "Năm 2023, GDP của nước ta (giá hiện hành) khoảng 10 222 nghìn tỉ đồng, số lao động có việc làm khoảng 51,3 triệu người. Năng suất lao động bình quân năm 2023 là bao nhiêu triệu đồng/lao động? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "199",
      steps: [
        "Năng suất lao động = GDP : số lao động có việc làm.",
        "Đổi 10 222 nghìn tỉ đồng = 10 222 000 000 triệu đồng; 51,3 triệu người = 51 300 000 người.",
        "10 222 000 000 : 51 300 000 ≈ 199,3.",
        "Làm tròn đến hàng đơn vị: 199 (triệu đồng/lao động).",
      ],
    },
    {
      q: "Một quốc gia có tổng trị giá xuất nhập khẩu hàng hoá là 640 tỉ USD và cán cân xuất nhập khẩu là +24 tỉ USD (số liệu giả định). Trị giá xuất khẩu của quốc gia đó là bao nhiêu tỉ USD?",
      answer: "332",
      steps: [
        "Gọi X là xuất khẩu, N là nhập khẩu. Ta có X + N = 640 và X − N = 24.",
        "Cộng hai đẳng thức: 2X = 640 + 24 = 664.",
        "X = 664 : 2 = 332.",
        "Kiểm tra: N = 640 − 332 = 308; 332 − 308 = 24. Đáp số: 332 (tỉ USD).",
      ],
    },
  ],
};

// Đề thi thử tốt nghiệp THPT môn Địa lí, số 3 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc và độ khó
// của đề thi từ năm 2025. Cách viết một đề: xem src/data/README.md.
import { barChart } from "../charts.js";

export default {
  part1: [
    {
      q: "Theo Luật Biển Việt Nam, vùng nước nằm phía trong đường cơ sở, tiếp giáp với bờ biển là",
      options: ["lãnh hải.", "vùng tiếp giáp lãnh hải.", "nội thuỷ.", "vùng đặc quyền kinh tế."],
      answer: 2,
      explain: "Nội thuỷ là vùng nước phía trong đường cơ sở, nhà nước có chủ quyền hoàn toàn như trên đất liền. Lãnh hải mới là dải 12 hải lí tính từ đường cơ sở ra phía biển.",
    },
    {
      q: "Mùa bão ở nước ta có đặc điểm nào sau đây?",
      options: [
        "Chậm dần từ Bắc vào Nam.",
        "Bắt đầu sớm nhất ở Nam Bộ.",
        "Diễn ra đều đặn quanh năm.",
        "Chỉ ảnh hưởng đến vùng núi.",
      ],
      answer: 0,
      explain: "Mùa bão từ khoảng tháng 6 đến tháng 12 và chậm dần từ Bắc vào Nam: các tháng đầu bão hay đổ bộ vào Bắc Bộ, cuối mùa mới vào Trung Bộ và Nam Trung Bộ. Nam Bộ ít chịu ảnh hưởng của bão.",
    },
    {
      q: "Địa hình cac-xtơ (hang động, núi đá vôi) phát triển mạnh ở nhiều vùng núi nước ta chủ yếu do",
      options: [
        "nội lực nâng đá lên cao.",
        "gió thổi mòn đá.",
        "băng hà bào mòn.",
        "nước mưa hoà tan đá vôi trong điều kiện nhiệt ẩm cao.",
      ],
      answer: 3,
      explain: "Đá vôi phân bố rộng; khí hậu nóng, mưa nhiều nên nước mưa có hoà tan khí CO₂ dễ hoà tan đá vôi, tạo hang động, suối ngầm, núi đá vôi lởm chởm.",
    },
    {
      q: "Đặc điểm nào sau đây đúng với phần đất trong đê ở Đồng bằng sông Hồng?",
      options: [
        "Được bồi đắp phù sa hằng năm.",
        "Không được bồi đắp phù sa thường xuyên, có nhiều ô trũng.",
        "Bị nhiễm mặn nặng quanh năm.",
        "Là đất feralit trên đá badan.",
      ],
      answer: 1,
      explain: "Hệ thống đê ngăn lũ nên vùng trong đê không còn được phù sa bồi đắp hằng năm, đất dần bạc màu và có nhiều ô trũng ngập nước. Chỉ bãi bồi ngoài đê mới được bồi đắp thường xuyên.",
    },
    {
      q: "Hạn chế lớn nhất của tài nguyên nước mặt ở nước ta là",
      options: [
        "phân bố không đều trong năm, mùa mưa thừa nước gây lũ, mùa khô thiếu nước.",
        "tổng lượng nước rất nhỏ.",
        "sông ngòi ít phù sa.",
        "phần lớn sông chảy theo hướng đông - tây.",
      ],
      answer: 0,
      explain: "Nước ta có lượng nước dồi dào, nhưng chế độ nước theo mùa: mùa lũ chiếm phần lớn tổng lượng nước năm gây ngập lụt, mùa cạn lại thiếu nước cho sản xuất và sinh hoạt.",
    },
    {
      q: "Chất lượng nguồn lao động nước ta ngày càng được nâng lên chủ yếu nhờ",
      options: [
        "số dân tăng nhanh.",
        "di dân từ thành thị về nông thôn.",
        "những thành tựu trong phát triển giáo dục, văn hoá và y tế.",
        "tỉ lệ lao động trong nông nghiệp còn cao.",
      ],
      answer: 2,
      explain: "Giáo dục, đào tạo nghề, y tế và văn hoá phát triển giúp người lao động có sức khoẻ tốt hơn, trình độ chuyên môn kĩ thuật cao hơn.",
    },
    {
      q: "Tỉ lệ dân thành thị của nước ta còn thấp hơn mức trung bình của thế giới chủ yếu do",
      options: [
        "diện tích đồi núi lớn.",
        "thiên tai xảy ra thường xuyên.",
        "nước ta có ít sông lớn.",
        "trình độ công nghiệp hoá chưa cao, kinh tế nông thôn vẫn giữ vai trò lớn.",
      ],
      answer: 3,
      explain: "Đô thị hoá đi cùng công nghiệp hoá. Công nghiệp và dịch vụ chưa đủ mạnh để thu hút phần lớn dân cư, nên nhiều người vẫn sống ở nông thôn và làm nông nghiệp.",
    },
    {
      q: "Ngành chăn nuôi của nước ta hiện nay đang phát triển theo xu hướng nào sau đây?",
      options: [
        "Chủ yếu chăn thả tự nhiên, nhỏ lẻ.",
        "Sản xuất hàng hoá, mở rộng chăn nuôi trang trại và theo hình thức công nghiệp.",
        "Giảm mạnh chăn nuôi gia cầm.",
        "Chỉ phục vụ nhu cầu sức kéo.",
      ],
      answer: 1,
      explain: "Chăn nuôi đang chuyển sang sản xuất hàng hoá, quy mô trang trại, áp dụng công nghệ và chuồng trại khép kín; tỉ trọng sản phẩm như trứng, sữa ngày càng tăng.",
    },
    {
      q: "Vùng trồng cao su lớn nhất nước ta là",
      options: ["Đồng bằng sông Hồng.", "Bắc Trung Bộ.", "Đông Nam Bộ.", "Đồng bằng sông Cửu Long."],
      answer: 2,
      explain: "Đông Nam Bộ có đất badan và đất xám phù sa cổ, khí hậu cận xích đạo ít bão, cùng cơ sở chế biến và cảng xuất khẩu, nên là vùng chuyên canh cao su lớn nhất.",
    },
    {
      q: "Than antraxit của nước ta tập trung chủ yếu ở",
      options: ["Quảng Ninh.", "Tây Nguyên.", "Đồng bằng sông Cửu Long.", "ven biển Nam Trung Bộ."],
      answer: 0,
      explain: "Bể than Đông Bắc ở Quảng Ninh có trữ lượng than antraxit lớn nhất, chất lượng tốt, nhiệt lượng cao.",
    },
    {
      q: "Đặc điểm nổi bật của ngành viễn thông nước ta những năm gần đây là",
      options: [
        "chủ yếu dùng thiết bị cũ, lạc hậu.",
        "phát triển nhanh, đi thẳng vào công nghệ hiện đại.",
        "chỉ phục vụ các đô thị lớn.",
        "chưa kết nối được với mạng quốc tế.",
      ],
      answer: 1,
      explain: "Viễn thông có tốc độ tăng trưởng cao, đón đầu các công nghệ mới (cáp quang, di động thế hệ mới, Internet tốc độ cao) và phủ sóng rộng khắp cả nông thôn, miền núi.",
    },
    {
      q: "Cụm cảng nước sâu Cái Mép - Thị Vải, nơi tàu container rất lớn có thể cập bến, thuộc vùng",
      options: ["Đồng bằng sông Hồng.", "Bắc Trung Bộ.", "Đồng bằng sông Cửu Long.", "Đông Nam Bộ."],
      answer: 3,
      explain: "Cái Mép - Thị Vải nằm ở cửa sông Thị Vải thuộc Đông Nam Bộ, là cửa ngõ xuất nhập khẩu chính của các tỉnh phía Nam.",
    },
    {
      q: "Việc trồng rừng phòng hộ ven biển ở Bắc Trung Bộ có tác dụng chủ yếu là",
      options: [
        "chắn gió, bão và ngăn cát bay, cát chảy lấn ruộng đồng.",
        "cung cấp gỗ quý cho xuất khẩu.",
        "mở rộng diện tích nuôi tôm.",
        "tăng lượng mưa cho vùng.",
      ],
      answer: 0,
      explain: "Ven biển Bắc Trung Bộ có nhiều cồn cát, hay có bão và gió mạnh. Dải rừng phi lao, rừng phòng hộ giữ cát, chắn gió, bảo vệ đồng ruộng và làng mạc.",
    },
    {
      q: "Các nhà máy thuỷ điện Y-a-ly, Sê San 3, Sê San 4 ở khu vực Tây Nguyên được xây dựng trên sông",
      options: ["Đồng Nai.", "Xrê Pốk.", "Đà.", "Xê Xan."],
      answer: 3,
      explain: "Y-a-ly và các nhà máy Sê San là các bậc thang thuỷ điện trên sông Xê Xan. Sông Xrê Pốk có Buôn Kuốp, Buôn Tua Srah; sông Đà thuộc Trung du và miền núi phía Bắc.",
    },
    {
      q: "Chủ trương \"sống chung với lũ\" ở Đồng bằng sông Cửu Long nhằm chủ yếu",
      options: [
        "ngăn hoàn toàn nước lũ vào đồng bằng.",
        "chuyển toàn bộ dân cư lên vùng cao.",
        "giảm thiệt hại và khai thác lợi ích của lũ (phù sa, nguồn thuỷ sản, vệ sinh đồng ruộng).",
        "phát triển trồng cây công nghiệp lâu năm.",
      ],
      answer: 2,
      explain: "Lũ ở đồng bằng lên chậm, kéo dài và mang lại phù sa, cá tôm. Sống chung với lũ là chủ động làm nhà, đường, lịch thời vụ thích ứng để vừa giảm thiệt hại vừa tận dụng lợi ích của lũ.",
    },
    {
      q: "Nguyên nhân chủ yếu sinh ra hiện tượng thuỷ triều là",
      options: [
        "gió thổi thường xuyên trên mặt biển.",
        "sức hút của Mặt Trăng và Mặt Trời.",
        "động đất dưới đáy biển.",
        "sự chênh lệch nhiệt độ giữa các vùng biển.",
      ],
      answer: 1,
      explain: "Lực hút của Mặt Trăng (lớn nhất) và Mặt Trời cùng với chuyển động của Trái Đất làm nước biển dâng lên, hạ xuống theo chu kì.",
    },
    {
      q: "Trong cơ cấu GDP của Hoa Kỳ, khu vực chiếm tỉ trọng lớn nhất là",
      options: ["nông nghiệp.", "công nghiệp khai khoáng.", "công nghiệp chế biến.", "dịch vụ."],
      answer: 3,
      explain: "Hoa Kỳ là nền kinh tế phát triển cao, dịch vụ (tài chính, thương mại, thông tin, du lịch...) chiếm khoảng bốn phần năm GDP.",
    },
    {
      q: "Miền Đông Trung Quốc tập trung phần lớn dân cư và các trung tâm kinh tế chủ yếu do",
      options: [
        "có nhiều đồng bằng châu thổ màu mỡ, khí hậu gió mùa và giáp biển.",
        "có nhiều hoang mạc và núi cao.",
        "khí hậu ôn đới lục địa khô hạn.",
        "giàu tài nguyên rừng nhất cả nước.",
      ],
      answer: 0,
      explain: "Miền Đông có các đồng bằng lớn (Đông Bắc, Hoa Bắc, Hoa Trung, Hoa Nam), khí hậu gió mùa, nguồn nước dồi dào và giáp biển nên thuận lợi cho nông nghiệp, công nghiệp và giao thương.",
    },
  ],

  part2: [
    {
      q: "Cho bảng số liệu về diện tích và số dân của ba vùng (số liệu giả định):",
      table: {
        head: ["Vùng", "Diện tích (nghìn km²)", "Số dân (triệu người)"],
        rows: [
          ["Vùng A", "95,2", "14,6"],
          ["Vùng B", "23,6", "18,4"],
          ["Vùng C", "40,9", "17,4"],
        ],
      },
      statements: [
        {
          text: "Vùng B có mật độ dân số cao nhất, khoảng 780 người/km².",
          answer: true,
          steps: [
            "Mật độ = số dân : diện tích. Số dân (triệu) : diện tích (nghìn km²) rồi nhân 1 000 để ra người/km².",
            "Vùng A: 14,6 : 95,2 × 1 000 ≈ 153 người/km².",
            "Vùng B: 18,4 : 23,6 × 1 000 ≈ 780 người/km².",
            "Vùng C: 17,4 : 40,9 × 1 000 ≈ 425 người/km².",
            "Vùng B cao nhất, khoảng 780 người/km². Phát biểu đúng.",
          ],
        },
        {
          text: "Mật độ dân số của vùng B gấp hơn 6 lần vùng A.",
          answer: false,
          steps: ["Mật độ vùng B ≈ 779,7; vùng A ≈ 153,4 người/km².", "779,7 : 153,4 ≈ 5,1 lần.", "Chỉ gấp khoảng 5,1 lần, chưa tới 6 lần. Phát biểu sai."],
        },
        {
          text: "Vùng A có diện tích lớn nhất nhưng số dân ít nhất trong ba vùng.",
          answer: true,
          explain: "Vùng A có diện tích 95,2 nghìn km² (lớn nhất) và số dân 14,6 triệu người (ít nhất, so với 18,4 và 17,4 triệu).",
        },
        {
          text: "Biết số dân cả nước là 101,0 triệu người, ba vùng trên chiếm hơn một nửa số dân cả nước.",
          answer: false,
          steps: [
            "Tổng số dân ba vùng: 14,6 + 18,4 + 17,4 = 50,4 triệu người.",
            "Tỉ trọng: 50,4 : 101,0 × 100 ≈ 49,9%.",
            "49,9% chưa tới một nửa. Phát biểu sai.",
          ],
        },
      ],
    },
    {
      q: "Cho thông tin: Đồng bằng sông Hồng là vùng có mật độ dân số cao nhất cả nước. Dân cư đông tạo nguồn lao động dồi dào, có trình độ và thị trường tiêu thụ lớn, nhưng bình quân đất nông nghiệp trên đầu người thuộc loại thấp nhất. Quá trình công nghiệp hoá, đô thị hoá diễn ra nhanh, nhiều khu công nghiệp và khu đô thị mới được xây dựng. Vào mùa đông, vùng thường có những đợt rét đậm, rét hại.",
      statements: [
        {
          text: "Dân số đông vừa là nguồn lao động dồi dào vừa là thị trường tiêu thụ rộng lớn của vùng.",
          answer: true,
          explain: "Thông tin nêu rõ dân cư đông tạo nguồn lao động dồi dào và thị trường tiêu thụ lớn, thu hút đầu tư vào công nghiệp và dịch vụ.",
        },
        {
          text: "Bình quân đất nông nghiệp trên đầu người của vùng thấp chủ yếu do đất đai kém màu mỡ.",
          answer: false,
          explain: "Đất phù sa của vùng khá màu mỡ. Bình quân đất nông nghiệp thấp chủ yếu vì dân số quá đông trên một diện tích đồng bằng không lớn.",
        },
        {
          text: "Đô thị hoá diễn ra nhanh làm diện tích đất nông nghiệp của vùng tăng lên.",
          answer: false,
          explain: "Xây dựng khu công nghiệp, khu đô thị lấy vào đất nông nghiệp, nên đất nông nghiệp bị thu hẹp chứ không tăng.",
        },
        {
          text: "Rét đậm, rét hại vào mùa đông gây khó khăn cho trồng trọt và chăn nuôi của vùng.",
          answer: true,
          explain: "Các đợt rét đậm, rét hại làm chết mạ, chết gia súc, ảnh hưởng thời vụ. Tuy vậy mùa đông lạnh cũng cho phép vùng trồng cây vụ đông.",
        },
      ],
    },
    {
      q: "Cho biểu đồ số dân thành thị và nông thôn của tỉnh X (số liệu giả định):",
      figure: barChart({
        unit: "Triệu người",
        labels: ["2010", "2015", "2020", "2023"],
        series: [
          { name: "Thành thị", values: [0.42, 0.51, 0.63, 0.72] },
          { name: "Nông thôn", values: [1.18, 1.16, 1.12, 1.1] },
        ],
        max: 1.4,
        step: 0.2,
      }),
      statements: [
        {
          text: "Tổng số dân của tỉnh X tăng liên tục trong giai đoạn 2010 - 2023.",
          answer: true,
          steps: [
            "Tổng số dân = thành thị + nông thôn.",
            "2010: 0,42 + 1,18 = 1,60; 2015: 0,51 + 1,16 = 1,67 (triệu người).",
            "2020: 0,63 + 1,12 = 1,75; 2023: 0,72 + 1,10 = 1,82 (triệu người).",
            "1,60 < 1,67 < 1,75 < 1,82: tăng liên tục. Phát biểu đúng.",
          ],
        },
        {
          text: "Tỉ lệ dân thành thị của tỉnh X năm 2023 khoảng 39,6%.",
          answer: true,
          steps: ["Tổng số dân năm 2023: 0,72 + 1,10 = 1,82 triệu người.", "Tỉ lệ dân thành thị: 0,72 : 1,82 × 100 ≈ 39,56%.", "Làm tròn được 39,6%. Phát biểu đúng."],
        },
        {
          text: "Năm 2023, số dân nông thôn chiếm dưới 50% số dân của tỉnh.",
          answer: false,
          steps: ["Tỉ lệ dân nông thôn năm 2023: 1,10 : 1,82 × 100 ≈ 60,4%.", "60,4% lớn hơn 50%. Phát biểu sai."],
        },
        {
          text: "Số dân thành thị năm 2023 gấp hơn 2 lần năm 2010.",
          answer: false,
          steps: ["Lấy số dân thành thị năm 2023 chia cho năm 2010.", "0,72 : 0,42 ≈ 1,71 lần.", "Chưa tới 2 lần. Phát biểu sai."],
        },
      ],
    },
    {
      q: "Cho bảng số liệu về vận tải hàng hoá của một quốc gia trong một năm (số liệu giả định):",
      table: {
        head: ["Loại hình", "Khối lượng vận chuyển (triệu tấn)", "Khối lượng luân chuyển (tỉ tấn.km)"],
        rows: [
          ["Đường bộ", "1 520,0", "92,5"],
          ["Đường thuỷ nội địa", "420,0", "61,6"],
          ["Đường biển", "110,0", "176,0"],
          ["Đường sắt", "5,0", "3,8"],
        ],
      },
      statements: [
        {
          text: "Đường bộ chiếm chưa tới 70% tổng khối lượng hàng hoá vận chuyển.",
          answer: false,
          steps: [
            "Tổng khối lượng vận chuyển: 1 520 + 420 + 110 + 5 = 2 055 triệu tấn.",
            "Tỉ trọng đường bộ: 1 520 : 2 055 × 100 ≈ 74,0%.",
            "74,0% lớn hơn 70%. Phát biểu sai.",
          ],
        },
        {
          text: "Đường biển có cự li vận chuyển trung bình dài nhất trong bốn loại hình.",
          answer: true,
          steps: [
            "Cự li vận chuyển trung bình = khối lượng luân chuyển : khối lượng vận chuyển. Tỉ tấn.km : triệu tấn rồi nhân 1 000 để ra km.",
            "Đường bộ: 92,5 : 1 520 × 1 000 ≈ 61 km. Đường thuỷ nội địa: 61,6 : 420 × 1 000 ≈ 147 km.",
            "Đường biển: 176,0 : 110 × 1 000 = 1 600 km. Đường sắt: 3,8 : 5 × 1 000 = 760 km.",
            "Đường biển dài nhất. Phát biểu đúng.",
          ],
        },
        {
          text: "Cự li vận chuyển trung bình của đường sắt khoảng 760 km.",
          answer: true,
          steps: ["Đổi: 3,8 tỉ tấn.km = 3 800 triệu tấn.km.", "3 800 : 5,0 = 760 km.", "Phát biểu đúng."],
        },
        {
          text: "Đường biển có khối lượng luân chuyển lớn nhất chủ yếu vì chở được nhiều hàng nhất trong các loại hình.",
          answer: false,
          explain: "Đường biển chỉ chở 110 triệu tấn, ít hơn nhiều so với đường bộ (1 520 triệu tấn). Luân chuyển lớn nhất là do cự li rất dài (vận tải quốc tế, tuyến Bắc - Nam), trung bình 1 600 km.",
        },
      ],
    },
  ],

  part3: [
    {
      q: "Trên bản đồ có tỉ lệ 1 : 6 000 000, khoảng cách giữa hai thành phố đo được là 4,7 cm. Khoảng cách thực tế giữa hai thành phố là bao nhiêu km?",
      answer: "282",
      steps: [
        "Tỉ lệ 1 : 6 000 000 nghĩa là 1 cm trên bản đồ ứng với 6 000 000 cm ngoài thực tế, tức 60 km.",
        "Khoảng cách thực tế: 4,7 × 60 = 282 km.",
        "Đáp số: 282.",
      ],
    },
    {
      q: "Một vùng có 790 nghìn ha đất sản xuất nông nghiệp và số dân 23,0 triệu người (số liệu giả định). Bình quân diện tích đất sản xuất nông nghiệp trên đầu người là bao nhiêu m²/người? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "343",
      steps: [
        "Đổi đơn vị: 1 ha = 10 000 m², nên 790 nghìn ha = 790 000 × 10 000 = 7 900 000 000 m².",
        "Số dân: 23,0 triệu = 23 000 000 người.",
        "Bình quân: 7 900 000 000 : 23 000 000 ≈ 343,48.",
        "Làm tròn đến hàng đơn vị: 343 (m²/người).",
      ],
    },
    {
      q: "GDP của tỉnh Y năm 2018 là 62,4 nghìn tỉ đồng, năm 2023 là 91,8 nghìn tỉ đồng (giá so sánh, số liệu giả định). Tốc độ tăng trưởng GDP bình quân mỗi năm của tỉnh Y giai đoạn 2018 - 2023 là bao nhiêu %? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "8,0",
      steps: [
        "Từ 2018 đến 2023 là 5 năm tăng trưởng, nên GDP năm 2023 = GDP năm 2018 × (1 + r)⁵, với r là tốc độ tăng bình quân năm.",
        "Tỉ số: 91,8 : 62,4 ≈ 1,4712.",
        "1 + r = căn bậc 5 của 1,4712 ≈ 1,0803.",
        "r ≈ 0,0803, tức khoảng 8,03%.",
        "Làm tròn đến một chữ số thập phân: 8,0 (%).",
      ],
    },
    {
      q: "Một vùng có diện tích gieo trồng lúa cả năm là 1 520 nghìn ha, năng suất bình quân 61,8 tạ/ha (số liệu giả định). Sản lượng lúa của vùng là bao nhiêu triệu tấn? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "9,4",
      steps: [
        "Sản lượng = diện tích × năng suất.",
        "Đổi năng suất: 61,8 tạ/ha = 6,18 tấn/ha.",
        "Sản lượng: 1 520 000 ha × 6,18 tấn/ha = 9 393 600 tấn ≈ 9,39 triệu tấn.",
        "Làm tròn đến một chữ số thập phân: 9,4 (triệu tấn).",
      ],
    },
    {
      q: "Năm 2023, GDP của tỉnh Z gồm: nông, lâm nghiệp và thuỷ sản 18,6 nghìn tỉ đồng; công nghiệp và xây dựng 52,3 nghìn tỉ đồng; dịch vụ 41,9 nghìn tỉ đồng; thuế sản phẩm trừ trợ cấp sản phẩm 7,2 nghìn tỉ đồng (số liệu giả định). Tỉ trọng của khu vực công nghiệp và xây dựng trong GDP của tỉnh là bao nhiêu %? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "43,6",
      steps: [
        "Tổng GDP: 18,6 + 52,3 + 41,9 + 7,2 = 120,0 nghìn tỉ đồng.",
        "Tỉ trọng công nghiệp và xây dựng = 52,3 : 120,0 × 100.",
        "52,3 : 120,0 × 100 ≈ 43,58%.",
        "Làm tròn đến một chữ số thập phân: 43,6 (%).",
      ],
    },
    {
      q: "Một quốc gia có sản lượng điện 285,6 tỉ kWh và số dân 101,1 triệu người (số liệu giả định). Sản lượng điện bình quân đầu người là bao nhiêu kWh/người? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "2825",
      steps: [
        "Sản lượng điện bình quân đầu người = sản lượng điện : số dân.",
        "Đổi: 285,6 tỉ kWh = 285 600 000 000 kWh; 101,1 triệu người = 101 100 000 người.",
        "285 600 000 000 : 101 100 000 ≈ 2 824,9.",
        "Làm tròn đến hàng đơn vị: 2825 (kWh/người).",
      ],
    },
  ],
};

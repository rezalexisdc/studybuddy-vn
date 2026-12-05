// Đề thi thử tốt nghiệp THPT môn Địa lí, số 1 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc và độ khó
// của đề thi từ năm 2025. Cách viết một đề: xem src/data/README.md.
import { barChart } from "../charts.js";

export default {
  part1: [
    {
      q: "Ở vùng biển nào sau đây, nước ta có quyền chủ quyền hoàn toàn về kinh tế nhưng tàu thuyền, máy bay nước ngoài vẫn được tự do đi lại và các nước khác được đặt ống dẫn dầu, dây cáp ngầm theo luật biển quốc tế?",
      options: ["Vùng đặc quyền kinh tế.", "Nội thuỷ.", "Lãnh hải.", "Vùng tiếp giáp lãnh hải."],
      answer: 0,
      explain: "Vùng đặc quyền kinh tế rộng 200 hải lí tính từ đường cơ sở. Nước ta có quyền chủ quyền về kinh tế ở đây, nhưng các nước khác vẫn được tự do hàng hải, hàng không, đặt ống dẫn dầu và cáp ngầm.",
    },
    {
      q: "Mùa mưa ở dải đồng bằng ven biển Trung Bộ lệch về thu đông chủ yếu do",
      options: [
        "gió mùa Tây Nam thổi mạnh vào cuối năm.",
        "Tín phong bán cầu Nam hoạt động quanh năm.",
        "gió hướng đông bắc từ biển gặp dãy Trường Sơn, cùng với bão và dải hội tụ nhiệt đới.",
        "ảnh hưởng của dòng biển lạnh ven bờ.",
      ],
      answer: 2,
      explain: "Mùa hạ, vùng này nằm ở sườn khuất gió tây nam nên khô nóng. Thu đông, gió hướng đông bắc thổi từ biển vào gặp bức chắn Trường Sơn, kết hợp bão, áp thấp và dải hội tụ nhiệt đới nên mưa rất lớn.",
    },
    {
      q: "Nửa sau mùa đông, đồng bằng Bắc Bộ có thời tiết lạnh ẩm, mưa phùn chủ yếu do",
      options: [
        "gió mùa Tây Nam đến sớm.",
        "khối khí lạnh di chuyển lệch về phía đông, qua biển trước khi vào nước ta.",
        "Tín phong bán cầu Bắc mạnh lên.",
        "bão hoạt động mạnh ở Biển Đông.",
      ],
      answer: 1,
      explain: "Nửa đầu mùa đông, khối khí lạnh đi qua lục địa nên lạnh khô. Nửa sau mùa đông, khối khí lạnh di chuyển lệch đông qua biển, được tăng ẩm, gây mưa phùn cho ven biển và đồng bằng Bắc Bộ.",
    },
    {
      q: "Sông ngòi ở ven biển Nam Trung Bộ thường ngắn, dốc, lũ lên nhanh và rút nhanh chủ yếu do",
      options: [
        "lượng mưa trong năm rất nhỏ.",
        "lớp phủ thực vật dày đặc.",
        "có nhiều hồ chứa lớn ở thượng nguồn.",
        "lãnh thổ hẹp ngang, núi lan sát ra biển.",
      ],
      answer: 3,
      explain: "Lãnh thổ hẹp ngang, dãy Trường Sơn nằm sát biển nên sông ngắn và dốc. Khi mưa lớn tập trung vào thu đông, nước dồn về rất nhanh rồi cũng thoát ra biển nhanh.",
    },
    {
      q: "Nhóm đất đặc trưng của đai cận nhiệt đới gió mùa trên núi ở nước ta là",
      options: ["đất phù sa và đất phèn.", "đất mặn và đất cát.", "đất feralit đỏ vàng điển hình.", "đất feralit có mùn và đất mùn."],
      answer: 3,
      explain: "Lên cao nhiệt độ giảm, quá trình phân giải chất hữu cơ chậm lại, mùn tích tụ nhiều hơn: đất feralit có mùn ở phần thấp của đai, đất mùn ở phần cao hơn.",
    },
    {
      q: "Mục đích chủ yếu của việc thành lập các vườn quốc gia, khu bảo tồn thiên nhiên ở nước ta là",
      options: [
        "mở rộng diện tích rừng sản xuất.",
        "bảo vệ đa dạng sinh học và các hệ sinh thái tiêu biểu.",
        "tăng sản lượng gỗ khai thác.",
        "mở rộng đất nông nghiệp cho người dân.",
      ],
      answer: 1,
      explain: "Vườn quốc gia, khu bảo tồn là rừng đặc dụng, lập ra để bảo vệ nguồn gen, loài quý hiếm và các hệ sinh thái tiêu biểu.",
    },
    {
      q: "Già hoá dân số ở nước ta đặt ra thách thức chủ yếu nào sau đây?",
      options: [
        "Tăng chi phí an sinh xã hội, chăm sóc sức khoẻ người cao tuổi.",
        "Thiếu trường học cho trẻ em.",
        "Tỉ suất sinh tăng nhanh trở lại.",
        "Tỉ lệ dân thành thị giảm mạnh.",
      ],
      answer: 0,
      explain: "Số người cao tuổi tăng nhanh đòi hỏi chi nhiều hơn cho lương hưu, y tế, chăm sóc dài hạn, đồng thời về lâu dài có nguy cơ thiếu hụt lao động.",
    },
    {
      q: "Tình trạng thiếu việc làm ở nông thôn nước ta còn khá phổ biến chủ yếu do",
      options: [
        "lao động nông thôn không muốn làm việc.",
        "đất nông nghiệp bình quân đầu người rất lớn.",
        "sản xuất nông nghiệp có tính mùa vụ, ngành nghề phi nông nghiệp còn hạn chế.",
        "nông thôn tập trung quá nhiều khu công nghiệp.",
      ],
      answer: 2,
      explain: "Nông nghiệp có thời gian nông nhàn giữa các vụ; nếu thiếu ngành nghề phụ, dịch vụ, công nghiệp nông thôn thì người lao động không có việc để làm đủ thời gian.",
    },
    {
      q: "Ý nghĩa chủ yếu của việc hình thành các vùng chuyên canh cây công nghiệp gắn với công nghiệp chế biến ở nước ta là",
      options: [
        "giải quyết triệt để vấn đề thiếu lương thực.",
        "tạo khối lượng nông sản hàng hoá lớn và nâng cao giá trị sản phẩm.",
        "hạn chế việc xuất khẩu nông sản.",
        "giảm diện tích rừng phòng hộ.",
      ],
      answer: 1,
      explain: "Chuyên canh cho sản lượng lớn, chất lượng đồng đều; chế biến tại chỗ giúp giảm hao hụt, tăng giá trị và sức cạnh tranh của nông sản, nhất là hàng xuất khẩu.",
    },
    {
      q: "Chăn nuôi lợn và gia cầm ở nước ta tập trung nhiều ở các đồng bằng lớn chủ yếu do",
      options: [
        "nguồn thức ăn từ lương thực dồi dào và thị trường tiêu thụ lớn.",
        "có nhiều đồng cỏ tự nhiên rộng.",
        "khí hậu lạnh quanh năm.",
        "dân cư thưa thớt, đất rộng.",
      ],
      answer: 0,
      explain: "Lợn và gia cầm ăn chủ yếu thức ăn từ lương thực, phụ phẩm và thức ăn công nghiệp; đồng bằng vừa là vựa lương thực vừa đông dân nên thị trường lớn. Đồng cỏ là cơ sở cho chăn nuôi trâu, bò.",
    },
    {
      q: "Ven biển cực Nam Trung Bộ có điều kiện thuận lợi nhất cả nước để phát triển điện mặt trời và điện gió chủ yếu do",
      options: [
        "có nhiều sông lớn, trữ năng thuỷ điện cao.",
        "nằm gần các mỏ than lớn.",
        "mưa nhiều quanh năm.",
        "số giờ nắng rất cao, gió mạnh và khá ổn định.",
      ],
      answer: 3,
      explain: "Đây là khu vực khô hạn nhất nước, ít mưa, nhiều nắng, lại có gió mạnh quanh năm, nên rất thuận lợi cho điện mặt trời và điện gió.",
    },
    {
      q: "Công nghiệp sản xuất sản phẩm điện tử, máy vi tính ở nước ta phát triển nhanh chủ yếu nhờ",
      options: [
        "nguồn khoáng sản kim loại trong nước rất phong phú.",
        "nhu cầu của thị trường nông thôn rất lớn.",
        "thu hút mạnh vốn đầu tư nước ngoài, lao động dồi dào và có khả năng tiếp thu kĩ thuật.",
        "chỉ cần lao động phổ thông, không cần hạ tầng.",
      ],
      answer: 2,
      explain: "Ngành này gắn với các dự án lớn của các tập đoàn nước ngoài, dựa vào lực lượng lao động trẻ, dồi dào, tiếp thu kĩ thuật nhanh và hạ tầng ngày càng tốt; sản phẩm chủ yếu để xuất khẩu.",
    },
    {
      q: "Vai trò chủ yếu của tuyến đường bộ cao tốc Bắc - Nam phía Đông là",
      options: [
        "thay thế hoàn toàn vận tải đường biển.",
        "chỉ phục vụ du lịch ven biển.",
        "tăng cường kết nối các vùng, thúc đẩy lưu thông hàng hoá và hành khách dọc đất nước.",
        "nối các cửa khẩu phía tây với Lào.",
      ],
      answer: 2,
      explain: "Tuyến cao tốc chạy dọc đất nước, nối các trung tâm kinh tế, cảng biển, khu công nghiệp, rút ngắn thời gian đi lại và giảm tải cho quốc lộ 1.",
    },
    {
      q: "Thương mại điện tử ở nước ta phát triển nhanh trong những năm gần đây chủ yếu nhờ",
      options: [
        "số chợ truyền thống tăng nhanh.",
        "dân số tăng chậm lại.",
        "giá hàng hoá nhập khẩu giảm mạnh.",
        "internet và thiết bị di động phổ biến, thanh toán điện tử và dịch vụ giao hàng phát triển.",
      ],
      answer: 3,
      explain: "Hạ tầng số (internet, điện thoại thông minh), thanh toán không dùng tiền mặt và dịch vụ giao nhận phát triển là nền tảng để mua bán trực tuyến mở rộng nhanh.",
    },
    {
      q: "Ý nghĩa chủ yếu của việc phát triển cây dược liệu, rau quả cận nhiệt và ôn đới ở Trung du và miền núi phía Bắc là",
      options: [
        "khai thác thế mạnh khí hậu có mùa đông lạnh và phân hoá theo độ cao, tạo sản phẩm hàng hoá đặc trưng.",
        "thay thế hoàn toàn cây lương thực.",
        "hạn chế phát triển du lịch.",
        "giảm diện tích rừng trồng.",
      ],
      answer: 0,
      explain: "Khí hậu có mùa đông lạnh, lại phân hoá theo độ cao là lợi thế riêng của vùng để trồng cây cận nhiệt, ôn đới và dược liệu quý, tạo hàng hoá giá trị cao và tăng thu nhập cho người dân.",
    },
    {
      q: "Khai thác lãnh thổ theo chiều sâu ở Đông Nam Bộ là",
      options: [
        "mở rộng thật nhanh diện tích đất sản xuất.",
        "nâng cao hiệu quả khai thác lãnh thổ nhờ đầu tư vốn, khoa học - công nghệ, gắn với bảo vệ môi trường.",
        "chỉ tập trung phát triển nông nghiệp.",
        "giảm quy mô các ngành dịch vụ.",
      ],
      answer: 1,
      explain: "Khai thác theo chiều sâu là tăng hiệu quả trên cùng một lãnh thổ bằng vốn, công nghệ, lao động chất lượng cao, đồng thời giải quyết tốt các vấn đề xã hội và môi trường.",
    },
    {
      q: "Đông Nam Á có ngành trồng lúa nước phát triển chủ yếu do",
      options: [
        "khí hậu ôn đới mát mẻ.",
        "có nhiều hoang mạc rộng lớn.",
        "dân cư thưa thớt, ít lao động.",
        "khí hậu nóng ẩm, đất phù sa màu mỡ, nguồn nước dồi dào.",
      ],
      answer: 3,
      explain: "Các đồng bằng châu thổ rộng với đất phù sa, khí hậu nhiệt đới gió mùa và xích đạo nóng ẩm, mưa nhiều, cùng nguồn lao động đông và giàu kinh nghiệm là điều kiện để trồng lúa nước.",
    },
    {
      q: "Nguyên nhân sâu xa tạo nên quy luật địa đới là",
      options: [
        "Trái Đất có dạng cầu nên góc chiếu của tia sáng mặt trời thay đổi từ xích đạo về cực.",
        "sự phân bố xen kẽ giữa lục địa và đại dương.",
        "độ cao của các dãy núi.",
        "hoạt động của các dòng biển.",
      ],
      answer: 0,
      explain: "Do Trái Đất hình cầu, góc chiếu sáng và lượng bức xạ mặt trời giảm dần từ xích đạo về hai cực, kéo theo sự thay đổi có quy luật của các thành phần tự nhiên theo vĩ độ. Ba phương án còn lại gắn với quy luật phi địa đới.",
    },
  ],

  part2: [
    {
      q: "Cho bảng số liệu nhiệt độ và lượng mưa trung bình tháng tại trạm A (số liệu giả định):",
      table: {
        head: ["Tháng", "Nhiệt độ (°C)", "Lượng mưa (mm)"],
        rows: [
          ["1", "20,0", "150"],
          ["2", "21,0", "60"],
          ["3", "23,0", "45"],
          ["4", "26,0", "55"],
          ["5", "28,5", "110"],
          ["6", "29,5", "115"],
          ["7", "29,5", "90"],
          ["8", "29,0", "140"],
          ["9", "27,0", "470"],
          ["10", "25,0", "790"],
          ["11", "23,0", "590"],
          ["12", "20,5", "360"],
        ],
      },
      statements: [
        {
          text: "Biên độ nhiệt độ năm của trạm A là 9,5°C.",
          answer: true,
          steps: ["Tháng nóng nhất: 29,5°C (tháng 6, 7). Tháng lạnh nhất: 20,0°C (tháng 1).", "Biên độ nhiệt năm: 29,5 − 20,0 = 9,5°C.", "Phát biểu đúng."],
        },
        {
          text: "Tổng lượng mưa năm của trạm A là 2 975 mm.",
          answer: true,
          steps: [
            "Tám tháng đầu năm: 150 + 60 + 45 + 55 + 110 + 115 + 90 + 140 = 765 mm.",
            "Bốn tháng cuối năm: 470 + 790 + 590 + 360 = 2 210 mm.",
            "Cả năm: 765 + 2 210 = 2 975 mm. Phát biểu đúng.",
          ],
        },
        {
          text: "Lượng mưa của trạm A tập trung chủ yếu vào các tháng 5 đến 8.",
          answer: false,
          steps: [
            "Tháng 5 đến tháng 8: 110 + 115 + 90 + 140 = 455 mm.",
            "Tháng 9 đến tháng 12: 2 210 mm, chiếm 2 210 : 2 975 × 100 ≈ 74,3% cả năm.",
            "Mưa tập trung vào thu đông (tháng 9 đến 12), nên phát biểu sai.",
          ],
        },
        {
          text: "Chế độ mưa của trạm A phù hợp với đặc điểm khí hậu của dải ven biển Trung Bộ nước ta.",
          answer: true,
          explain: "Mưa lệch về thu đông, mùa hạ ít mưa (do hiệu ứng phơn) là nét riêng của ven biển Trung Bộ. Bắc Bộ, Tây Nguyên và Nam Bộ đều mưa nhiều vào mùa hạ.",
        },
      ],
    },
    {
      q: "Cho biểu đồ sản lượng điện phân theo nguồn của một quốc gia (số liệu giả định):",
      figure: barChart({
        unit: "Tỉ kWh",
        labels: ["Thuỷ điện", "Điện than", "Điện khí", "Gió, mặt trời"],
        series: [
          { name: "Năm 2015", values: [56, 55, 46, 1] },
          { name: "Năm 2023", values: [80, 130, 27, 38] },
        ],
        max: 150,
        step: 50,
      }),
      statements: [
        {
          text: "Tổng sản lượng điện năm 2023 gấp khoảng 1,74 lần năm 2015.",
          answer: true,
          steps: [
            "Tổng năm 2015: 56 + 55 + 46 + 1 = 158 tỉ kWh.",
            "Tổng năm 2023: 80 + 130 + 27 + 38 = 275 tỉ kWh.",
            "275 : 158 ≈ 1,74 lần. Phát biểu đúng.",
          ],
        },
        {
          text: "Tỉ trọng của thuỷ điện trong tổng sản lượng điện năm 2023 cao hơn năm 2015.",
          answer: false,
          steps: [
            "Năm 2015: 56 : 158 × 100 ≈ 35,4%.",
            "Năm 2023: 80 : 275 × 100 ≈ 29,1%.",
            "Sản lượng thuỷ điện tăng nhưng tỉ trọng giảm, nên phát biểu sai.",
          ],
        },
        {
          text: "Năm 2023, điện gió và điện mặt trời chiếm khoảng 16% tổng sản lượng điện.",
          answer: false,
          steps: ["Tổng năm 2023: 275 tỉ kWh.", "38 : 275 × 100 ≈ 13,8%.", "13,8% khác 16% nên phát biểu sai."],
        },
        {
          text: "Trong giai đoạn 2015 - 2023, điện than là nguồn có sản lượng tăng thêm nhiều nhất.",
          answer: true,
          steps: [
            "Thuỷ điện: 80 − 56 = 24 tỉ kWh.",
            "Điện than: 130 − 55 = 75 tỉ kWh.",
            "Điện khí: 27 − 46 = −19 tỉ kWh (giảm).",
            "Gió, mặt trời: 38 − 1 = 37 tỉ kWh.",
            "Điện than tăng thêm nhiều nhất (75 tỉ kWh). Phát biểu đúng.",
          ],
        },
      ],
    },
    {
      q: "Cho thông tin: Nước ta bước vào thời kì cơ cấu dân số vàng từ năm 2007. Chỉ ít năm sau, từ năm 2011, nước ta cũng bắt đầu giai đoạn già hoá dân số, với tốc độ già hoá thuộc loại nhanh trên thế giới. Như vậy nước ta vừa phải tận dụng cơ hội dân số vàng, vừa phải chuẩn bị cho một xã hội có nhiều người cao tuổi.",
      statements: [
        {
          text: "Trong thời kì cơ cấu dân số vàng, số người trong độ tuổi lao động nhiều gấp khoảng hai lần số người phụ thuộc trở lên.",
          answer: true,
          explain: "Cơ cấu dân số vàng là khi cứ hai người trong độ tuổi lao động (hoặc hơn) mới có một người phụ thuộc, tức là tỉ số phụ thuộc dưới 50%.",
        },
        {
          text: "Cơ cấu dân số vàng tự động đem lại tăng trưởng kinh tế cao, không cần thêm điều kiện nào.",
          answer: false,
          explain: "Dân số vàng chỉ là cơ hội. Muốn biến thành tăng trưởng thì phải tạo đủ việc làm và nâng cao chất lượng lao động; nếu không sẽ thành gánh nặng thất nghiệp.",
        },
        {
          text: "Già hoá dân số đòi hỏi phát triển hệ thống an sinh xã hội và chăm sóc sức khoẻ cho người cao tuổi.",
          answer: true,
          explain: "Người cao tuổi tăng nhanh làm tăng nhu cầu về lương hưu, bảo hiểm y tế, dịch vụ chăm sóc.",
        },
        {
          text: "Vì dân số đang già hoá nên nước ta hiện không còn lợi thế về lực lượng lao động.",
          answer: false,
          explain: "Hai quá trình diễn ra song song: nước ta vẫn đang trong thời kì dân số vàng với lực lượng lao động dồi dào (hơn 52 triệu người năm 2023), đồng thời tỉ lệ người cao tuổi tăng dần.",
        },
      ],
    },
    {
      q: "Cho bảng số liệu về sản xuất lúa của hai vùng A và B trong cùng một năm (số liệu giả định):",
      table: {
        head: ["Vùng", "Diện tích (nghìn ha)", "Sản lượng (nghìn tấn)"],
        rows: [
          ["A", "970", "5 960"],
          ["B", "3 840", "24 200"],
        ],
      },
      statements: [
        {
          text: "Năng suất lúa của vùng B cao hơn vùng A.",
          answer: true,
          steps: [
            "Năng suất = sản lượng : diện tích.",
            "Vùng A: 5 960 : 970 ≈ 6,14 tấn/ha = 61,4 tạ/ha.",
            "Vùng B: 24 200 : 3 840 ≈ 6,30 tấn/ha = 63,0 tạ/ha.",
            "63,0 > 61,4 nên phát biểu đúng.",
          ],
        },
        {
          text: "Diện tích lúa của vùng B gấp gần 4 lần vùng A.",
          answer: true,
          explain: "3 840 : 970 ≈ 3,96 lần, tức là gần 4 lần.",
        },
        {
          text: "Năng suất lúa của vùng A khoảng 6,14 tạ/ha.",
          answer: false,
          explain: "5 960 : 970 ≈ 6,14 là tính theo tấn/ha. Đổi ra tạ phải nhân 10: khoảng 61,4 tạ/ha. Đây là lỗi đơn vị rất hay gặp.",
        },
        {
          text: "Sản lượng lúa của vùng B lớn hơn vùng A chủ yếu do năng suất cao hơn hẳn.",
          answer: false,
          explain: "Năng suất hai vùng gần bằng nhau (63,0 và 61,4 tạ/ha), trong khi diện tích vùng B gấp gần 4 lần. Sản lượng lớn hơn chủ yếu do diện tích lớn hơn.",
        },
      ],
    },
  ],

  part3: [
    {
      q: "Gió thổi vượt qua một dãy núi cao 2 100 m. Ở chân núi bên sườn đón gió (độ cao 100 m), nhiệt độ không khí là 28°C. Biết ở sườn đón gió, cứ lên cao 100 m nhiệt độ giảm 0,6°C; ở sườn khuất gió, cứ xuống thấp 100 m nhiệt độ tăng 1°C. Nhiệt độ ở chân núi bên sườn khuất gió (độ cao 100 m) là bao nhiêu °C?",
      answer: "36",
      steps: [
        "Chênh lệch độ cao giữa chân núi và đỉnh núi: 2 100 − 100 = 2 000 m.",
        "Sườn đón gió: nhiệt độ giảm 2 000 : 100 × 0,6 = 12°C, nên ở đỉnh là 28 − 12 = 16°C.",
        "Sườn khuất gió: nhiệt độ tăng 2 000 : 100 × 1 = 20°C.",
        "Nhiệt độ ở chân núi bên khuất gió: 16 + 20 = 36°C.",
        "Đáp số: 36. Đây chính là hiệu ứng phơn.",
      ],
    },
    {
      q: "Một con sông có lưu lượng nước trung bình năm là 2 500 m³/s. Tổng lượng nước sông chảy qua trong một năm (365 ngày) là bao nhiêu tỉ m³? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "78,8",
      steps: [
        "Số giây trong một năm: 365 × 24 × 3 600 = 31 536 000 giây.",
        "Tổng lượng nước: 2 500 × 31 536 000 = 78 840 000 000 m³.",
        "Đổi ra tỉ m³: 78,84 tỉ m³.",
        "Làm tròn đến một chữ số thập phân: 78,8.",
      ],
    },
    {
      q: "Năm 2023, một tỉnh có số dân trung bình 1 850 nghìn người; trong năm có 27 010 trẻ em sinh ra và 11 470 người chết (số liệu giả định). Tỉ lệ gia tăng dân số tự nhiên của tỉnh là bao nhiêu %? (Làm tròn kết quả đến hai chữ số thập phân.)",
      answer: "0,84",
      steps: [
        "Số dân tăng tự nhiên trong năm: 27 010 − 11 470 = 15 540 người.",
        "Số dân trung bình: 1 850 nghìn người = 1 850 000 người.",
        "Tỉ lệ gia tăng tự nhiên: 15 540 : 1 850 000 × 100 = 0,84%.",
        "Đáp số: 0,84.",
      ],
    },
    {
      q: "Một quốc gia có 24,0 triệu người dưới 15 tuổi, 67,5 triệu người từ 15 đến 64 tuổi và 8,8 triệu người từ 65 tuổi trở lên (số liệu giả định). Tỉ số phụ thuộc chung (số người dưới 15 tuổi và từ 65 tuổi trở lên tính trên 100 người từ 15 đến 64 tuổi) là bao nhiêu? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "48,6",
      steps: [
        "Số người phụ thuộc: 24,0 + 8,8 = 32,8 triệu người.",
        "Tỉ số phụ thuộc = số người phụ thuộc : số người 15 - 64 tuổi × 100.",
        "32,8 : 67,5 × 100 ≈ 48,59.",
        "Làm tròn đến một chữ số thập phân: 48,6.",
      ],
    },
    {
      q: "Năm 2023, GDP của nước ta khoảng 430 tỉ USD, số dân khoảng 100,3 triệu người. GDP bình quân đầu người năm 2023 là bao nhiêu USD/người? (Làm tròn kết quả đến hàng đơn vị.)",
      answer: "4287",
      steps: [
        "GDP bình quân đầu người = GDP : số dân.",
        "Đổi 430 tỉ USD = 430 000 triệu USD.",
        "430 000 : 100,3 ≈ 4 287,1.",
        "Làm tròn đến hàng đơn vị: 4287 (USD/người).",
      ],
    },
    {
      q: "Số lượt khách quốc tế đến nước ta năm 2023 khoảng 12,6 triệu lượt, năm 2024 khoảng 17,6 triệu lượt. So với năm 2023, số lượt khách quốc tế năm 2024 tăng bao nhiêu %? (Làm tròn kết quả đến một chữ số thập phân.)",
      answer: "39,7",
      steps: [
        "Mức tăng: 17,6 − 12,6 = 5,0 triệu lượt.",
        "Tỉ lệ tăng = mức tăng : giá trị năm trước × 100.",
        "5,0 : 12,6 × 100 ≈ 39,68.",
        "Làm tròn đến một chữ số thập phân: 39,7 (%).",
      ],
    },
  ],
};

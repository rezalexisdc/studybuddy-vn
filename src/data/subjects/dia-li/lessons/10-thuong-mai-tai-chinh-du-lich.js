// Địa lí 10, chương 12: Thương mại, tài chính ngân hàng và du lịch. Số liệu trong bài là số liệu giả định.
import { barChart } from "../charts.js";

export default {
  title: "Thương mại, tài chính ngân hàng và du lịch",
  goals: [
    "Trình bày được vai trò, đặc điểm của thương mại, tài chính ngân hàng và du lịch, cùng các nhân tố ảnh hưởng.",
    "Tính được tổng kim ngạch xuất nhập khẩu, cán cân thương mại và tỉ trọng xuất khẩu.",
    "Tính được doanh thu hoặc chi tiêu bình quân của một lượt khách du lịch.",
  ],
  blocks: [
    { type: "heading", text: "Thương mại" },
    {
      type: "text",
      text: "Thương mại là khâu nối sản xuất với tiêu dùng. Nội thương là buôn bán trong nước; ngoại thương là buôn bán với nước ngoài, giúp một nước khai thác lợi thế của mình và tham gia phân công lao động quốc tế.",
    },
    {
      type: "key",
      title: "Cán cân thương mại",
      text: "Tổng kim ngạch xuất nhập khẩu = giá trị xuất khẩu + giá trị nhập khẩu. Cán cân thương mại = giá trị xuất khẩu − giá trị nhập khẩu. Dương là xuất siêu, âm là nhập siêu.",
    },
    {
      type: "example",
      q: "Biểu đồ cho biết giá trị xuất khẩu và nhập khẩu của nước W (số liệu giả định). Tính tổng kim ngạch, cán cân thương mại và tỉ trọng xuất khẩu năm 2023.",
      figure: barChart({
        unit: "Tỉ USD",
        labels: ["2015", "2019", "2023"],
        series: [
          { name: "Xuất khẩu", values: [160, 260, 380] },
          { name: "Nhập khẩu", values: [170, 250, 360] },
        ],
        max: 400,
        step: 100,
      }),
      steps: [
        "Tổng kim ngạch năm 2023: 380 + 360 = 740 tỉ USD.",
        "Cán cân thương mại: 380 − 360 = 20 tỉ USD, tức xuất siêu 20 tỉ USD.",
        "Tỉ trọng xuất khẩu: 380 : 740 × 100 ≈ 51,4%.",
        "Năm 2015: 160 − 170 = −10 tỉ USD, tức nhập siêu. Nước W đã chuyển từ nhập siêu sang xuất siêu.",
      ],
    },
    {
      type: "list",
      items: [
        "Nhân tố ảnh hưởng đến thương mại: trình độ phát triển kinh tế, quy mô dân số và sức mua, chính sách mở cửa hội nhập, cơ sở hạ tầng, khoa học - công nghệ.",
        "Thương mại điện tử phát triển rất nhanh: mua bán qua sàn trực tuyến, thanh toán không dùng tiền mặt.",
      ],
    },
    { type: "heading", text: "Tài chính ngân hàng" },
    {
      type: "list",
      items: [
        "Huy động vốn nhàn rỗi trong xã hội và cho vay để sản xuất, kinh doanh.",
        "Thực hiện thanh toán, chuyển tiền trong nước và quốc tế; ngày nay chủ yếu qua ngân hàng số.",
        "Góp phần ổn định tiền tệ, kiểm soát lạm phát, thúc đẩy đầu tư và thương mại.",
        "Các trung tâm tài chính lớn thường là các đô thị lớn của các nước phát triển, như Niu Oóc, Luân Đôn, Tô-ki-ô.",
      ],
    },
    { type: "heading", text: "Du lịch" },
    {
      type: "list",
      items: [
        "Vai trò: tạo nguồn thu lớn, tạo nhiều việc làm, quảng bá hình ảnh đất nước, góp phần bảo tồn thiên nhiên và văn hoá.",
        "Tài nguyên du lịch gồm tài nguyên tự nhiên (bãi biển, hang động, rừng, khí hậu) và tài nguyên văn hoá (di tích, lễ hội, làng nghề, ẩm thực).",
        "Du lịch có tính mùa vụ: khách tập trung vào mùa hè, dịp lễ, Tết.",
        "Nhân tố ảnh hưởng: tài nguyên du lịch, cơ sở hạ tầng và cơ sở vật chất kĩ thuật, mức sống và thời gian rảnh của người dân, chính sách, an ninh.",
      ],
    },
    {
      type: "example",
      q: "Năm 2023, tỉnh X đón 4,2 triệu lượt khách quốc tế, tổng chi tiêu của nhóm khách này là 5,46 tỉ USD (số liệu giả định). Tính chi tiêu bình quân của một lượt khách.",
      steps: [
        "Đổi: 5,46 tỉ USD = 5 460 triệu USD.",
        "Chi tiêu bình quân = 5 460 triệu USD : 4,2 triệu lượt = 1 300 USD/lượt khách.",
        "Đáp số: 1 300 USD mỗi lượt khách.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Một nước có giá trị nhập khẩu lớn hơn giá trị xuất khẩu thì nước đó",
      options: ["xuất siêu.", "nhập siêu.", "cân bằng thương mại.", "có tổng kim ngạch bằng 0."],
      answer: 1,
      explain: "Cán cân thương mại = xuất khẩu − nhập khẩu. Nhập lớn hơn xuất thì cán cân âm, gọi là nhập siêu.",
    },
    {
      kind: "short",
      q: "Một nước có giá trị xuất khẩu 245 tỉ USD và nhập khẩu 268 tỉ USD (số liệu giả định). Cán cân thương mại của nước này là bao nhiêu tỉ USD? (Ghi cả dấu nếu âm.)",
      answer: "-23",
      steps: ["Cán cân = xuất khẩu − nhập khẩu.", "245 − 268 = −23.", "Đáp số: −23 tỉ USD, tức nhập siêu 23 tỉ USD."],
    },
    {
      kind: "short",
      q: "Năm 2023, một tỉnh đón 2,5 triệu lượt khách du lịch, doanh thu du lịch là 9 500 tỉ đồng (số liệu giả định). Doanh thu bình quân từ một lượt khách là bao nhiêu triệu đồng? (Làm tròn đến một chữ số thập phân.)",
      answer: "3,8",
      steps: ["Đổi: 9 500 tỉ đồng = 9 500 000 triệu đồng.", "Bình quân = 9 500 000 : 2 500 000 = 3,8 triệu đồng/lượt.", "Đáp số: 3,8."],
    },
    {
      kind: "choice",
      q: "Vai trò chủ yếu của ngân hàng đối với nền kinh tế là",
      options: [
        "trực tiếp sản xuất ra lương thực, thực phẩm.",
        "khai thác và chế biến khoáng sản.",
        "huy động vốn nhàn rỗi và cho vay để sản xuất, kinh doanh.",
        "chuyên chở hàng hoá giữa các vùng.",
      ],
      answer: 2,
      explain: "Ngân hàng nhận tiền gửi từ người dân, doanh nghiệp rồi cho người cần vốn vay, đồng thời làm dịch vụ thanh toán, chuyển tiền.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về thương mại và du lịch, dựa vào biểu đồ của nước W trong bài.",
      statements: [
        {
          text: "Năm 2019, nước W xuất siêu 10 tỉ USD.",
          answer: true,
          steps: ["Cán cân năm 2019 = 260 − 250 = 10 tỉ USD.", "Số dương nên là xuất siêu.", "Nhận định đúng."],
        },
        {
          text: "Tổng kim ngạch xuất nhập khẩu năm 2023 gấp hơn 3 lần năm 2015.",
          answer: false,
          steps: ["Năm 2015: 160 + 170 = 330 tỉ USD. Năm 2023: 740 tỉ USD.", "740 : 330 ≈ 2,24 lần.", "Chưa đến 3 lần. Nhận định sai."],
        },
        {
          text: "Lễ hội, di tích lịch sử và làng nghề là tài nguyên du lịch văn hoá.",
          answer: true,
          explain: "Tài nguyên du lịch văn hoá do con người tạo ra: di tích, lễ hội, làng nghề, ẩm thực, nghệ thuật truyền thống.",
        },
        {
          text: "Hoạt động du lịch diễn ra đều đặn quanh năm, không có tính mùa vụ.",
          answer: false,
          explain: "Du lịch có tính mùa vụ rõ: khách đông vào mùa hè, dịp lễ, Tết và ít hơn vào các thời điểm khác.",
        },
      ],
    },
  ],
};

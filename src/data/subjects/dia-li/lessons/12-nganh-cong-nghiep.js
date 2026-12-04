// Địa lí 12, chương 3: Một số ngành công nghiệp.
export default {
  title: "Một số ngành công nghiệp",
  goals: [
    "Trình bày được đặc điểm phát triển và phân bố của các ngành: khai thác than, dầu khí; sản xuất điện; sản xuất sản phẩm điện tử, máy vi tính; chế biến lương thực, thực phẩm; dệt may, giày dép.",
    "Giải thích được sự phân bố của từng ngành dựa vào nguyên liệu, lao động, thị trường.",
    "Tính được số lần tăng và tốc độ tăng trưởng của sản lượng công nghiệp.",
  ],
  blocks: [
    { type: "heading", text: "Khai thác than, dầu khí" },
    {
      type: "list",
      items: [
        "Than: than antraxit tập trung chủ yếu ở bể than Quảng Ninh, chất lượng tốt. Than nâu có ở Đồng bằng sông Hồng, than bùn có nhiều ở Đồng bằng sông Cửu Long. Than chủ yếu dùng cho nhiệt điện. Nhu cầu lớn nên nước ta phải nhập khẩu thêm than.",
        "Dầu khí: tập trung ở thềm lục địa phía Nam, lớn nhất là bể Cửu Long và bể Nam Côn Sơn. Nước ta bắt đầu khai thác dầu từ năm 1986 ở mỏ Bạch Hổ. Sản lượng dầu thô những năm gần đây giảm do các mỏ lớn đã khai thác lâu.",
        "Khí tự nhiên được đưa vào bờ để sản xuất điện và phân đạm. Dầu thô được chế biến ở các nhà máy lọc hoá dầu Dung Quất (Quảng Ngãi) và Nghi Sơn (Thanh Hoá).",
      ],
    },
    { type: "heading", text: "Sản xuất điện" },
    {
      type: "text",
      text: "Sản lượng điện tăng rất nhanh để đáp ứng sản xuất và đời sống. Cơ cấu nguồn điện ngày càng đa dạng.",
    },
    {
      type: "table",
      table: {
        head: ["Nguồn điện", "Cơ sở phát triển", "Phân bố tiêu biểu"],
        rows: [
          ["Thuỷ điện", "Sông dốc, nhiều nước", "Sơn La, Hoà Bình, Lai Châu (sông Đà); Ialy (sông Sê San); Trị An (sông Đồng Nai)"],
          ["Nhiệt điện than", "Than Quảng Ninh và than nhập khẩu", "Quảng Ninh, Phả Lại ở phía Bắc; Vĩnh Tân, Duyên Hải ở phía Nam"],
          ["Nhiệt điện khí", "Khí từ thềm lục địa phía Nam", "Phú Mỹ, Cà Mau"],
          ["Điện gió, điện mặt trời", "Nắng nhiều, gió mạnh", "Ven biển Nam Trung Bộ, Tây Nguyên, ven biển Đồng bằng sông Cửu Long"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ về ngành điện",
      text: "Thuỷ điện Sơn La trên sông Đà là nhà máy thuỷ điện lớn nhất nước ta. Thuỷ điện phụ thuộc mùa nước; nhiệt điện phát thải nhiều. Vì vậy nước ta đẩy mạnh điện gió, điện mặt trời. Đường dây 500 kV Bắc - Nam nối lưới điện cả nước.",
    },
    { type: "heading", text: "Sản xuất sản phẩm điện tử, máy vi tính" },
    {
      type: "list",
      items: [
        "Là ngành trẻ nhưng phát triển rất nhanh, dùng công nghệ cao, thu hút nhiều vốn đầu tư nước ngoài.",
        "Sản phẩm chính: điện thoại, máy vi tính, ti vi, linh kiện điện tử. Đây là nhóm hàng xuất khẩu có giá trị lớn nhất của nước ta.",
        "Phân bố chủ yếu ở nơi có lao động trẻ, có kĩ thuật và hạ tầng tốt: các tỉnh, thành phố ở Đồng bằng sông Hồng và vùng phụ cận (Bắc Ninh, Thái Nguyên, Hải Phòng, Hà Nội), Đông Nam Bộ (Thành phố Hồ Chí Minh, Đồng Nai), Đà Nẵng.",
      ],
    },
    { type: "heading", text: "Chế biến lương thực, thực phẩm" },
    {
      type: "list",
      items: [
        "Thế mạnh: nguyên liệu tại chỗ phong phú từ trồng trọt, chăn nuôi, thuỷ sản; thị trường trong nước đông dân và xuất khẩu rộng.",
        "Sản phẩm đa dạng: gạo xay xát, đường, chè, cà phê, sữa, thịt, thuỷ sản đông lạnh, đồ hộp, nước giải khát.",
        "Phân bố rộng khắp cả nước, gắn với vùng nguyên liệu (ví dụ chế biến thuỷ sản, xay xát gạo ở Đồng bằng sông Cửu Long; cà phê ở Tây Nguyên) hoặc gắn với thị trường tiêu thụ là các thành phố lớn.",
      ],
    },
    { type: "heading", text: "Dệt may, giày dép" },
    {
      type: "list",
      items: [
        "Thế mạnh: lao động dồi dào, khéo tay; thị trường lớn; thu hút nhiều vốn đầu tư.",
        "Là ngành xuất khẩu chủ lực, tạo rất nhiều việc làm, nhất là cho lao động nữ.",
        "Hạn chế: phần lớn là gia công, còn phụ thuộc nguyên phụ liệu nhập khẩu, giá trị gia tăng chưa cao.",
        "Phân bố tập trung ở Đông Nam Bộ và Đồng bằng sông Hồng, đang mở rộng về các tỉnh đông lao động.",
      ],
    },
    {
      type: "key",
      title: "Mẹo nhớ nhân tố phân bố",
      text: "Khai thác than, dầu khí gắn với mỏ. Thuỷ điện gắn với sông lớn ở miền núi. Chế biến thực phẩm gắn với vùng nguyên liệu và thị trường. Dệt may, giày dép gắn với nơi đông lao động. Điện tử gắn với lao động có kĩ thuật, hạ tầng tốt và vốn đầu tư nước ngoài.",
    },
    {
      type: "example",
      q: "Sản lượng điện của nước ta năm 2010 khoảng 91,7 tỉ kWh, năm 2021 khoảng 244,9 tỉ kWh. Sản lượng điện năm 2021 gấp bao nhiêu lần năm 2010 và tốc độ tăng trưởng là bao nhiêu phần trăm (lấy năm 2010 = 100%)? Làm tròn đến một chữ số thập phân.",
      steps: [
        "Số lần tăng = giá trị năm sau : giá trị năm gốc.",
        "Thay số: 244,9 : 91,7 ≈ 2,67. Sản lượng điện năm 2021 gấp khoảng 2,7 lần năm 2010.",
        "Tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100.",
        "Thay số: 244,9 : 91,7 × 100 ≈ 267,1%.",
        "Kết luận: gấp khoảng 2,7 lần; tốc độ tăng trưởng khoảng 267,1%, tức là tăng thêm 167,1% so với năm 2010.",
      ],
    },
    {
      type: "example",
      q: "Vì sao công nghiệp dệt may, giày dép phân bố tập trung ở Đông Nam Bộ và Đồng bằng sông Hồng?",
      steps: [
        "Xác định nhân tố quan trọng nhất của ngành: cần rất nhiều lao động và hướng ra xuất khẩu.",
        "Hai vùng này đông dân, nguồn lao động dồi dào, có kinh nghiệm, lại thu hút lao động từ nơi khác đến.",
        "Hai vùng có thị trường tiêu thụ lớn, có cảng biển và sân bay lớn nên thuận lợi nhập nguyên phụ liệu và xuất hàng.",
        "Hạ tầng khu công nghiệp tốt, thu hút nhiều vốn đầu tư trong và ngoài nước.",
        "Kết luận: lao động, thị trường, hạ tầng và vốn đầu tư là các lí do làm ngành tập trung ở hai vùng này.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Than antraxit của nước ta tập trung chủ yếu ở",
      options: ["Đồng bằng sông Cửu Long.", "bể than Quảng Ninh.", "Tây Nguyên.", "thềm lục địa phía Nam."],
      answer: 1,
      explain: "Bể than Quảng Ninh là vùng than antraxit lớn nhất nước ta. Đồng bằng sông Cửu Long có than bùn, thềm lục địa phía Nam có dầu khí.",
    },
    {
      kind: "choice",
      q: "Nhà máy thuỷ điện lớn nhất nước ta hiện nay là",
      options: ["Trị An.", "Ialy.", "Hoà Bình.", "Sơn La."],
      answer: 3,
      explain: "Thuỷ điện Sơn La trên sông Đà có công suất lớn nhất, sau đó là Hoà Bình và Lai Châu cũng trên sông Đà.",
    },
    {
      kind: "tf",
      q: "Xét các ngành công nghiệp của nước ta.",
      statements: [
        { text: "Dầu khí của nước ta tập trung chủ yếu ở các bể trầm tích trên thềm lục địa phía Nam.", answer: true, explain: "Hai bể lớn nhất là Cửu Long và Nam Côn Sơn." },
        { text: "Công nghiệp sản xuất sản phẩm điện tử, máy vi tính phát triển chậm và ít thu hút vốn đầu tư nước ngoài.", answer: false, explain: "Đây là ngành phát triển rất nhanh và thu hút nhiều vốn đầu tư nước ngoài." },
        { text: "Công nghiệp chế biến lương thực, thực phẩm phân bố rộng khắp cả nước.", answer: true, explain: "Ngành gắn với vùng nguyên liệu và với thị trường tiêu thụ nên có mặt ở hầu hết các địa phương." },
        { text: "Ngành dệt may nước ta đã chủ động hoàn toàn về nguyên phụ liệu.", answer: false, explain: "Ngành còn phụ thuộc nhiều vào nguyên phụ liệu nhập khẩu." },
      ],
    },
    {
      kind: "choice",
      q: "Điện gió và điện mặt trời phát triển mạnh ở ven biển Nam Trung Bộ chủ yếu do",
      options: [
        "số giờ nắng nhiều, gió mạnh và ổn định.",
        "có nhiều sông lớn, lưu lượng nước dồi dào.",
        "gần các mỏ than lớn.",
        "có trữ lượng dầu khí lớn nhất cả nước.",
      ],
      answer: 0,
      explain: "Ven biển Nam Trung Bộ khô, nhiều nắng và có gió mạnh quanh năm nên thuận lợi cho điện mặt trời và điện gió.",
    },
    {
      kind: "short",
      q: "Một tỉnh sản xuất 12,4 triệu đôi giày năm 2015 và 21,7 triệu đôi năm 2023 (số liệu giả định). Lấy năm 2015 = 100%, tốc độ tăng trưởng sản lượng giày năm 2023 là bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)",
      answer: "175",
      steps: [
        "Tốc độ tăng trưởng = giá trị năm sau : giá trị năm gốc × 100.",
        "Thay số: 21,7 : 12,4 × 100 = 175.",
        "Vậy tốc độ tăng trưởng là 175%.",
      ],
    },
  ],
};

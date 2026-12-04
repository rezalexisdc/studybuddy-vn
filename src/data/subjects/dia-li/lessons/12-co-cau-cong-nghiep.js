// Địa lí 12, chương 3: Chuyển dịch cơ cấu ngành công nghiệp.
export default {
  title: "Chuyển dịch cơ cấu ngành công nghiệp",
  goals: [
    "Trình bày được sự chuyển dịch cơ cấu công nghiệp theo ngành, theo thành phần kinh tế và theo lãnh thổ.",
    "Giải thích được vì sao cơ cấu công nghiệp nước ta chuyển dịch như vậy.",
    "Đọc được bảng cơ cấu giá trị sản xuất công nghiệp và rút ra nhận xét.",
  ],
  blocks: [
    { type: "heading", text: "Cơ cấu công nghiệp là gì?" },
    {
      type: "text",
      text: "Cơ cấu công nghiệp cho biết mỗi bộ phận chiếm bao nhiêu phần trăm trong toàn ngành. Người ta xét ba mặt: theo ngành (sản xuất cái gì), theo thành phần kinh tế (ai sản xuất) và theo lãnh thổ (sản xuất ở đâu). Chuyển dịch cơ cấu là sự thay đổi tỉ trọng của các bộ phận đó theo thời gian.",
    },
    { type: "heading", text: "Chuyển dịch theo ngành" },
    {
      type: "text",
      text: "Công nghiệp nước ta có cơ cấu ngành khá đa dạng, chia thành bốn nhóm: khai khoáng; chế biến, chế tạo; sản xuất và phân phối điện, khí đốt, nước nóng, hơi nước; cung cấp nước và xử lí rác thải, nước thải.",
    },
    {
      type: "list",
      items: [
        "Tỉ trọng công nghiệp khai khoáng giảm. Tài nguyên có hạn, khai thác nhiều gây hại môi trường, giá trị gia tăng thấp.",
        "Tỉ trọng công nghiệp chế biến, chế tạo tăng và chiếm phần lớn nhất. Đây là nhóm tạo nhiều việc làm, nhiều hàng xuất khẩu.",
        "Trong từng nhóm, các ngành dùng công nghệ cao, tạo giá trị gia tăng lớn (điện tử, máy vi tính, ô tô, hoá dược...) tăng tỉ trọng. Các ngành dùng nhiều tài nguyên, nhiều lao động giản đơn giảm dần tỉ trọng.",
        "Sản xuất điện chuyển dần sang năng lượng tái tạo như điện gió, điện mặt trời.",
      ],
    },
    {
      type: "key",
      title: "Hướng chuyển dịch theo ngành",
      text: "Giảm tỉ trọng khai khoáng, tăng tỉ trọng chế biến, chế tạo. Ưu tiên ngành công nghệ cao, ít phát thải, phù hợp với công nghiệp hoá, hiện đại hoá và tăng trưởng xanh.",
    },
    { type: "heading", text: "Chuyển dịch theo thành phần kinh tế" },
    {
      type: "list",
      items: [
        "Khu vực kinh tế Nhà nước: tỉ trọng giảm, nhưng vẫn giữ các ngành then chốt như điện, dầu khí, than.",
        "Khu vực kinh tế ngoài Nhà nước: tỉ trọng tăng, số doanh nghiệp tư nhân ngày càng nhiều.",
        "Khu vực có vốn đầu tư nước ngoài (FDI): tăng nhanh và chiếm tỉ trọng lớn nhất trong giá trị sản xuất công nghiệp, nhất là ở các ngành điện tử, dệt may, giày dép.",
      ],
    },
    {
      type: "text",
      text: "Nguyên nhân: nước ta phát triển nền kinh tế thị trường nhiều thành phần, mở cửa và hội nhập, có chính sách thu hút vốn, công nghệ từ nước ngoài.",
    },
    { type: "heading", text: "Chuyển dịch theo lãnh thổ" },
    {
      type: "list",
      items: [
        "Công nghiệp phân bố không đều. Đông Nam Bộ và Đồng bằng sông Hồng là hai vùng có giá trị sản xuất công nghiệp lớn nhất cả nước.",
        "Công nghiệp đang lan toả ra các tỉnh ven biển miền Trung và nhiều tỉnh trung du, nhờ các khu công nghiệp, khu kinh tế ven biển, cảng biển và đường cao tốc.",
        "Hình thành các khu vực công nghiệp chuyên môn hoá, ví dụ điện tử ở các tỉnh quanh Hà Nội, lọc hoá dầu ở ven biển miền Trung.",
      ],
    },
    {
      type: "key",
      title: "Vì sao công nghiệp tập trung ở một số vùng?",
      text: "Nơi tập trung công nghiệp thường có vị trí thuận lợi, hạ tầng giao thông và điện tốt, lao động đông và có tay nghề, thị trường lớn, thu hút được nhiều vốn đầu tư. Miền núi thiếu các điều kiện này nên công nghiệp còn thưa.",
    },
    {
      type: "example",
      q: "Một tỉnh có cơ cấu giá trị sản xuất công nghiệp theo thành phần kinh tế như bảng dưới (số liệu giả định). Nhận xét sự chuyển dịch cơ cấu từ năm 2010 đến năm 2023.",
      table: {
        head: ["Thành phần kinh tế", "Năm 2010 (%)", "Năm 2023 (%)"],
        rows: [
          ["Nhà nước", "24,5", "8,2"],
          ["Ngoài Nhà nước", "32,1", "35,4"],
          ["Có vốn đầu tư nước ngoài", "43,4", "56,4"],
        ],
      },
      steps: [
        "Kiểm tra bảng: mỗi năm tổng ba thành phần đều bằng 100%. Đây là bảng cơ cấu nên ta so sánh tỉ trọng.",
        "Khu vực Nhà nước: 8,2 - 24,5 = -16,3. Tỉ trọng giảm 16,3 điểm phần trăm.",
        "Khu vực ngoài Nhà nước: 35,4 - 32,1 = 3,3. Tỉ trọng tăng 3,3 điểm phần trăm.",
        "Khu vực có vốn đầu tư nước ngoài: 56,4 - 43,4 = 13,0. Tỉ trọng tăng 13,0 điểm phần trăm, tăng nhiều nhất.",
        "Kết luận: cơ cấu chuyển dịch theo hướng giảm tỉ trọng khu vực Nhà nước, tăng tỉ trọng khu vực ngoài Nhà nước và khu vực có vốn đầu tư nước ngoài. Khu vực có vốn đầu tư nước ngoài luôn chiếm tỉ trọng lớn nhất.",
      ],
    },
    {
      type: "key",
      title: "Lưu ý khi đọc bảng cơ cấu",
      text: "Tỉ trọng giảm không có nghĩa là giá trị sản xuất giảm. Giá trị của khu vực Nhà nước vẫn có thể tăng, chỉ là tăng chậm hơn các khu vực khác nên tỉ trọng nhỏ đi.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Cơ cấu công nghiệp theo ngành của nước ta đang chuyển dịch theo hướng nào sau đây?",
      options: [
        "Tăng tỉ trọng khai khoáng, giảm tỉ trọng chế biến, chế tạo.",
        "Giảm tỉ trọng các ngành công nghệ cao.",
        "Giảm tỉ trọng khai khoáng, tăng tỉ trọng chế biến, chế tạo.",
        "Chỉ phát triển các ngành dùng nhiều lao động.",
      ],
      answer: 2,
      explain: "Công nghiệp khai khoáng giảm tỉ trọng do tài nguyên hạn chế và giá trị gia tăng thấp; chế biến, chế tạo tăng tỉ trọng và chiếm phần lớn nhất.",
    },
    {
      kind: "choice",
      q: "Thành phần kinh tế nào hiện chiếm tỉ trọng lớn nhất trong giá trị sản xuất công nghiệp của nước ta?",
      options: ["Khu vực có vốn đầu tư nước ngoài.", "Kinh tế Nhà nước.", "Kinh tế tập thể.", "Kinh tế cá thể."],
      answer: 0,
      explain: "Nhờ chính sách mở cửa và thu hút đầu tư, khu vực có vốn đầu tư nước ngoài tăng nhanh và chiếm tỉ trọng lớn nhất, nổi bật ở các ngành điện tử, dệt may, giày dép.",
    },
    {
      kind: "tf",
      q: "Xét sự chuyển dịch cơ cấu công nghiệp của nước ta hiện nay.",
      statements: [
        { text: "Tỉ trọng của khu vực kinh tế Nhà nước có xu hướng giảm.", answer: true, explain: "Khu vực Nhà nước giảm tỉ trọng nhưng vẫn nắm các ngành then chốt." },
        { text: "Đông Nam Bộ và Đồng bằng sông Hồng là hai vùng có giá trị sản xuất công nghiệp lớn nhất.", answer: true, explain: "Hai vùng này có vị trí, hạ tầng, lao động và thị trường thuận lợi nhất." },
        { text: "Tỉ trọng của một ngành giảm nghĩa là giá trị sản xuất của ngành đó chắc chắn giảm.", answer: false, explain: "Giá trị có thể vẫn tăng nhưng tăng chậm hơn mức chung nên tỉ trọng giảm." },
        { text: "Công nghiệp nước ta chỉ phân bố ở đồng bằng, không có ở ven biển miền Trung.", answer: false, explain: "Công nghiệp đang lan toả ra ven biển miền Trung nhờ các khu kinh tế ven biển, cảng biển, lọc hoá dầu." },
      ],
    },
    {
      kind: "choice",
      q: "Nguyên nhân chủ yếu làm tỉ trọng công nghiệp khai khoáng của nước ta giảm là",
      options: [
        "nước ta không còn khoáng sản.",
        "thiếu lao động khai thác.",
        "nhu cầu năng lượng trong nước giảm mạnh.",
        "tài nguyên hạn chế, giá trị gia tăng thấp và cần bảo vệ môi trường.",
      ],
      answer: 3,
      explain: "Khoáng sản là tài nguyên không tái tạo, khai thác nhiều gây ô nhiễm, trong khi chế biến, chế tạo tạo ra giá trị cao hơn nên được ưu tiên.",
    },
    {
      kind: "short",
      q: "Năm 2023, giá trị sản xuất công nghiệp của một tỉnh là 250 nghìn tỉ đồng, trong đó công nghiệp chế biến, chế tạo đạt 208,4 nghìn tỉ đồng (số liệu giả định). Tỉ trọng của công nghiệp chế biến, chế tạo là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "83,4",
      steps: [
        "Tỉ trọng = giá trị bộ phận : tổng giá trị × 100.",
        "Thay số: 208,4 : 250 × 100 = 83,36.",
        "Làm tròn đến một chữ số thập phân: 83,4%.",
      ],
    },
  ],
};

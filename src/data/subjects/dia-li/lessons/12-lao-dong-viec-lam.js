// Địa lí 12, chương 2: Lao động và việc làm.
export default {
  title: "Lao động và việc làm",
  goals: [
    "Trình bày được đặc điểm nguồn lao động nước ta: số lượng, chất lượng, phân bố.",
    "Phân tích được xu hướng chuyển dịch cơ cấu lao động theo ngành, thành phần kinh tế, thành thị và nông thôn.",
    "Nêu được vấn đề việc làm và các hướng giải quyết.",
  ],
  blocks: [
    { type: "heading", text: "Nguồn lao động dồi dào" },
    {
      type: "text",
      text: "Năm 2023, lực lượng lao động từ 15 tuổi trở lên của nước ta khoảng 52,4 triệu người, hơn một nửa dân số. Mỗi năm có thêm khoảng nửa triệu người bước vào tuổi lao động.",
    },
    {
      type: "list",
      items: [
        "Thế mạnh: người lao động cần cù, khéo tay, sáng tạo, có nhiều kinh nghiệm trong sản xuất nông nghiệp và tiểu thủ công nghiệp, tiếp thu khoa học kĩ thuật nhanh.",
        "Chất lượng đang tăng: tỉ lệ lao động đã qua đào tạo ngày càng cao nhờ thành tựu giáo dục, y tế.",
        "Hạn chế: lao động có trình độ cao còn ít so với nhu cầu, thiếu công nhân kĩ thuật lành nghề; tác phong công nghiệp và kỉ luật lao động chưa cao; năng suất lao động còn thấp so với nhiều nước trong khu vực.",
        "Phân bố không đều: lao động, nhất là lao động có trình độ, tập trung ở đồng bằng và các đô thị lớn; miền núi thiếu lao động có kĩ thuật.",
      ],
    },
    {
      type: "key",
      title: "Đông nhưng chưa mạnh",
      text: "Nguồn lao động nước ta dồi dào, giá nhân công còn tương đối thấp nên hấp dẫn đầu tư. Điểm yếu lớn nhất là chất lượng: phần lớn lao động chưa có bằng cấp, chứng chỉ chuyên môn. Nâng cao chất lượng lao động là việc quan trọng hàng đầu.",
    },
    { type: "heading", text: "Cơ cấu lao động đang chuyển dịch" },
    {
      type: "table",
      table: {
        head: ["Chuyển dịch", "Xu hướng"],
        rows: [
          ["Theo ngành", "Giảm tỉ trọng lao động nông, lâm, thuỷ sản; tăng tỉ trọng công nghiệp - xây dựng và dịch vụ"],
          ["Theo thành phần kinh tế", "Lao động khu vực ngoài Nhà nước chiếm phần lớn; khu vực có vốn đầu tư nước ngoài tăng; khu vực Nhà nước giảm"],
          ["Theo thành thị, nông thôn", "Tỉ trọng lao động thành thị tăng, nông thôn giảm nhưng vẫn chiếm phần lớn"],
        ],
      },
    },
    {
      type: "text",
      text: "Năm 2023, lao động nông, lâm, thuỷ sản chỉ còn chiếm khoảng 27% lao động đang làm việc, công nghiệp - xây dựng khoảng 33,5%, dịch vụ khoảng 39,5%. Sự chuyển dịch này là kết quả của công nghiệp hoá, hiện đại hoá và đô thị hoá.",
    },
    {
      type: "key",
      title: "Chuyển dịch theo hướng tích cực",
      text: "Lao động rời nông nghiệp sang công nghiệp và dịch vụ, từ khu vực năng suất thấp sang khu vực năng suất cao hơn. Sự chuyển dịch này phù hợp với chuyển dịch cơ cấu kinh tế.",
    },
    { type: "heading", text: "Vấn đề việc làm" },
    {
      type: "text",
      text: "Việc làm vẫn là vấn đề kinh tế - xã hội lớn. Tỉ lệ thất nghiệp của nước ta thấp (khoảng hơn 2%), nhưng chất lượng việc làm chưa cao: nhiều người làm việc phi chính thức, thu nhập thấp, thiếu ổn định.",
    },
    {
      type: "list",
      items: [
        "Thất nghiệp: người trong lực lượng lao động muốn làm việc nhưng không tìm được việc. Tỉ lệ thất nghiệp ở thành thị thường cao hơn nông thôn.",
        "Thiếu việc làm: có việc nhưng làm ít giờ hơn mong muốn. Tỉ lệ thiếu việc làm ở nông thôn thường cao hơn thành thị, do sản xuất nông nghiệp có tính mùa vụ.",
      ],
    },
    {
      type: "key",
      title: "Hướng giải quyết việc làm",
      text: "Phân bố lại dân cư và lao động; đa dạng hoá hoạt động sản xuất, chú ý dịch vụ và kinh tế nông thôn; thu hút đầu tư, mở rộng sản xuất hàng xuất khẩu; đa dạng hoá các loại hình đào tạo để nâng cao tay nghề; đẩy mạnh xuất khẩu lao động; phát triển thị trường lao động và ứng dụng chuyển đổi số trong kết nối việc làm.",
    },
    {
      type: "example",
      q: "Một địa phương (số liệu giả định) có 800 nghìn lao động đang làm việc, trong đó nông, lâm, thuỷ sản 232 nghìn, công nghiệp - xây dựng 264 nghìn, còn lại là dịch vụ. Tính tỉ trọng lao động của từng khu vực.",
      steps: [
        "Lao động dịch vụ = 800 − 232 − 264 = 304 nghìn người.",
        "Tỉ trọng = số lao động của khu vực : tổng số lao động × 100.",
        "Nông, lâm, thuỷ sản: 232 : 800 × 100 = 29%.",
        "Công nghiệp - xây dựng: 264 : 800 × 100 = 33%.",
        "Dịch vụ: 304 : 800 × 100 = 38%.",
        "Kiểm tra: 29 + 33 + 38 = 100%. Dịch vụ là khu vực có tỉ trọng lao động lớn nhất.",
      ],
    },
    {
      type: "example",
      q: "Vì sao tỉ lệ thiếu việc làm ở nông thôn nước ta thường cao hơn ở thành thị?",
      steps: [
        "Hoạt động chính ở nông thôn là nông nghiệp, mà nông nghiệp có tính mùa vụ: có lúc bận rộn, có lúc nông nhàn.",
        "Ngành nghề phi nông nghiệp ở nhiều vùng nông thôn còn ít, nên lúc nông nhàn người lao động không có việc khác để làm.",
        "Ở thành thị, công nghiệp và dịch vụ hoạt động quanh năm nên người có việc thường làm đủ giờ.",
        "Kết luận: tính mùa vụ của nông nghiệp và sự kém đa dạng ngành nghề làm tỉ lệ thiếu việc làm ở nông thôn cao hơn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Hạn chế lớn nhất của nguồn lao động nước ta hiện nay là",
      options: [
        "số lượng quá ít.",
        "không có kinh nghiệm sản xuất nông nghiệp.",
        "trình độ chuyên môn kĩ thuật và tác phong công nghiệp còn hạn chế.",
        "tập trung toàn bộ ở miền núi.",
      ],
      answer: 2,
      explain: "Lao động nước ta dồi dào nhưng tỉ lệ có bằng cấp, chứng chỉ còn thấp, thiếu lao động lành nghề và tác phong công nghiệp.",
    },
    {
      kind: "choice",
      q: "Cơ cấu lao động theo ngành của nước ta đang chuyển dịch theo hướng",
      options: [
        "giảm tỉ trọng nông, lâm, thuỷ sản; tăng tỉ trọng công nghiệp - xây dựng và dịch vụ.",
        "tăng tỉ trọng nông, lâm, thuỷ sản; giảm tỉ trọng dịch vụ.",
        "giảm tỉ trọng cả ba khu vực.",
        "tăng tỉ trọng nông, lâm, thuỷ sản; giảm tỉ trọng công nghiệp - xây dựng.",
      ],
      answer: 0,
      explain: "Quá trình công nghiệp hoá, hiện đại hoá kéo lao động từ nông nghiệp sang công nghiệp - xây dựng và dịch vụ.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về lao động và việc làm ở nước ta.",
      statements: [
        { text: "Lao động khu vực ngoài Nhà nước chiếm tỉ trọng lớn nhất.", answer: true, explain: "Phần lớn người lao động làm việc trong kinh tế hộ, kinh tế tư nhân, tức khu vực ngoài Nhà nước." },
        { text: "Tỉ lệ thất nghiệp ở nông thôn thường cao hơn ở thành thị.", answer: false, explain: "Ngược lại: thất nghiệp ở thành thị thường cao hơn; nông thôn thì cao về thiếu việc làm." },
        { text: "Xuất khẩu lao động là một hướng giải quyết việc làm.", answer: true, explain: "Đưa người lao động đi làm việc ở nước ngoài theo hợp đồng giúp tạo việc làm và nâng cao tay nghề." },
        { text: "Lao động có trình độ cao phân bố đồng đều giữa các vùng.", answer: false, explain: "Lao động có trình độ tập trung ở các đô thị lớn và đồng bằng; miền núi còn thiếu." },
      ],
    },
    {
      kind: "short",
      q: "Một tỉnh (số liệu giả định) có lực lượng lao động 960 nghìn người, trong đó 24 nghìn người thất nghiệp. Tỉ lệ thất nghiệp của tỉnh là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "2,5",
      steps: [
        "Tỉ lệ thất nghiệp = số người thất nghiệp : lực lượng lao động × 100.",
        "24 : 960 × 100 = 2,5.",
        "Đáp số: 2,5%.",
      ],
    },
    {
      kind: "short",
      q: "Năm 2015 một địa phương (số liệu giả định) có 45,0% lao động làm nông, lâm, thuỷ sản; năm 2023 còn 31,5%. Tỉ trọng lao động nông, lâm, thuỷ sản đã giảm bao nhiêu điểm phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "13,5",
      steps: [
        "So sánh hai tỉ trọng thì lấy hiệu của chúng, đơn vị là điểm phần trăm.",
        "45,0 − 31,5 = 13,5.",
        "Đáp số: giảm 13,5 điểm phần trăm.",
      ],
    },
  ],
};

// Địa lí 11, chương 3: EU, một liên kết kinh tế khu vực lớn. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "EU: một liên kết kinh tế khu vực lớn",
  goals: [
    "Trình bày được quá trình hình thành, phát triển và mục tiêu của Liên minh châu Âu (EU).",
    "Hiểu được thị trường chung châu Âu, đồng tiền chung euro và các cơ quan chính của EU.",
    "Tính được số lần tăng, tỉ trọng thương mại nội khối và thu nhập bình quân đầu người.",
  ],
  blocks: [
    { type: "heading", text: "Quá trình hình thành và phát triển" },
    {
      type: "table",
      table: {
        head: ["Năm", "Sự kiện"],
        rows: [
          ["1951", "Thành lập Cộng đồng Than và Thép châu Âu"],
          ["1957", "Hiệp ước Rô-ma lập Cộng đồng Kinh tế châu Âu, gồm 6 nước: Pháp, Cộng hoà Liên bang Đức, I-ta-li-a, Bỉ, Hà Lan, Lúc-xem-bua"],
          ["1967", "Hợp nhất các cộng đồng thành Cộng đồng châu Âu (EC)"],
          ["1993", "Hiệp ước Ma-xtrích có hiệu lực, EC đổi tên thành Liên minh châu Âu (EU)"],
          ["1999", "Đồng euro ra đời (năm 2002 đưa tiền mặt euro vào lưu thông)"],
          ["2004", "Đợt mở rộng lớn nhất: kết nạp thêm 10 nước, chủ yếu ở Trung và Đông Âu"],
          ["2013", "Crô-a-ti-a gia nhập, EU có 28 thành viên"],
          ["2020", "Vương quốc Anh rời EU ngày 31/1/2020, EU còn 27 thành viên"],
        ],
      },
    },
    {
      type: "key",
      title: "Con số cần nhớ",
      text: "Từ 6 nước sáng lập (1957), EU mở rộng qua nhiều đợt, nay có 27 thành viên. Trụ sở các cơ quan chính đặt ở Brúc-xen (Bỉ).",
    },
    { type: "heading", text: "Mục tiêu và các cơ quan" },
    {
      type: "list",
      items: [
        "Mục tiêu: xây dựng khu vực tự do lưu thông hàng hoá, dịch vụ, con người và tiền vốn; tăng hợp tác về kinh tế, luật pháp, nội vụ, an ninh, đối ngoại; giữ hoà bình và thịnh vượng.",
        "Hội đồng châu Âu: gồm người đứng đầu các nước, định hướng lớn cho EU.",
        "Nghị viện châu Âu: do dân các nước bầu ra, cùng thông qua luật và ngân sách.",
        "Hội đồng EU (Hội đồng Bộ trưởng) và Uỷ ban châu Âu: ban hành và thực thi chính sách.",
        "Toà án châu Âu (ở Lúc-xem-bua) và Ngân hàng Trung ương châu Âu (ở Phran-phuốc, Đức).",
      ],
    },
    { type: "heading", text: "Thị trường chung và đồng euro" },
    {
      type: "list",
      items: [
        "Thị trường chung châu Âu ra đời từ năm 1993, bảo đảm bốn mặt tự do lưu thông: con người, hàng hoá, dịch vụ, tiền vốn.",
        "Ví dụ: người dân được tự do đi lại, cư trú, làm việc ở các nước; hàng hoá bán khắp EU không phải chịu thuế quan; ngân hàng, bảo hiểm được hoạt động ở nước khác.",
        "Hiệp ước Sen-gen bỏ kiểm soát hộ chiếu ở biên giới giữa phần lớn các nước thành viên.",
        "Đồng euro được hơn 20 nước thành viên sử dụng. Một số nước như Đan Mạch, Thuỵ Điển, Ba Lan vẫn dùng đồng tiền riêng.",
      ],
    },
    {
      type: "key",
      title: "Lợi ích của đồng tiền chung",
      text: "Đồng euro giúp tăng sức cạnh tranh của thị trường chung, xoá bỏ rủi ro khi đổi tiền, giảm chi phí chuyển tiền, làm buôn bán và đầu tư giữa các nước dễ dàng hơn.",
    },
    {
      type: "example",
      q: "Năm 2023, nước X trong EU xuất khẩu hàng hoá trị giá 1 600 tỉ euro, trong đó 960 tỉ euro là xuất sang các nước EU khác (số liệu giả định). Tính tỉ trọng xuất khẩu nội khối và giải thích.",
      steps: [
        "Tỉ trọng = xuất khẩu sang EU : tổng xuất khẩu × 100.",
        "960 : 1 600 × 100 = 60%.",
        "Hơn một nửa hàng xuất khẩu của nước X bán trong chính EU.",
        "Lí do: thị trường chung không có thuế quan, cùng dùng đồng euro, các nước lại gần nhau về địa lí.",
      ],
    },
    {
      type: "example",
      q: "Năm 1957 có 6 nước sáng lập, sau năm 2004 EU có 25 thành viên. Năm 2004 số thành viên gấp bao nhiêu lần năm 1957? Từ năm 2004 đến khi Crô-a-ti-a gia nhập (2013), EU kết nạp thêm bao nhiêu nước?",
      steps: [
        "Năm 2004: 25 : 6 ≈ 4,17 lần năm 1957.",
        "Năm 2013, sau khi Crô-a-ti-a gia nhập, EU có 28 thành viên.",
        "Số nước kết nạp thêm từ sau đợt 2004: 28 − 25 = 3 nước (Bun-ga-ri, Ru-ma-ni năm 2007 và Crô-a-ti-a năm 2013).",
        "Sau khi Anh rời đi, EU còn 28 − 1 = 27 thành viên.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Sự kiện nào đánh dấu Cộng đồng châu Âu (EC) đổi tên thành Liên minh châu Âu (EU)?",
      options: [
        "Hiệp ước Rô-ma có hiệu lực",
        "Hiệp ước Ma-xtrích có hiệu lực năm 1993",
        "Đồng euro ra đời năm 1999",
        "Vương quốc Anh rời EU năm 2020",
      ],
      answer: 1,
      explain: "Hiệp ước Ma-xtrích có hiệu lực năm 1993 đã biến EC thành EU, mở rộng hợp tác sang cả đối ngoại, an ninh, tư pháp.",
    },
    {
      kind: "choice",
      q: "Thị trường chung châu Âu bảo đảm tự do lưu thông bốn mặt là",
      options: [
        "con người, đất đai, hàng hoá, tiền vốn",
        "hàng hoá, dịch vụ, vũ khí, tiền vốn",
        "con người, hàng hoá, dịch vụ, tiền vốn",
        "con người, hàng hoá, dịch vụ, tài nguyên",
      ],
      answer: 2,
      explain: "Bốn mặt tự do lưu thông của thị trường chung: con người, hàng hoá, dịch vụ và tiền vốn.",
    },
    {
      kind: "choice",
      q: "Ngân hàng Trung ương châu Âu đặt trụ sở tại",
      options: ["Phran-phuốc (Đức)", "Pa-ri (Pháp)", "Brúc-xen (Bỉ)", "Rô-ma (I-ta-li-a)"],
      answer: 0,
      explain: "Ngân hàng Trung ương châu Âu, nơi quản lí đồng euro, đặt ở Phran-phuốc (Đức). Brúc-xen là nơi đặt nhiều cơ quan chính khác của EU.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về Liên minh châu Âu.",
      statements: [
        { text: "EU được hình thành từ 6 nước sáng lập ở Tây Âu.", answer: true, explain: "Sáu nước: Pháp, Cộng hoà Liên bang Đức, I-ta-li-a, Bỉ, Hà Lan, Lúc-xem-bua." },
        { text: "Vương quốc Anh chính thức rời EU ngày 31/1/2020.", answer: true, explain: "Sau sự kiện này (Brexit), EU còn 27 thành viên." },
        { text: "Tất cả các nước thành viên EU đều dùng đồng euro.", answer: false, explain: "Đồng euro được hơn 20 nước dùng; một số nước như Đan Mạch, Thuỵ Điển, Ba Lan vẫn dùng đồng tiền riêng." },
        { text: "Các cơ quan chính của EU đặt trụ sở chủ yếu ở Pa-ri.", answer: false, explain: "Trụ sở các cơ quan chính đặt chủ yếu ở Brúc-xen (Bỉ)." },
      ],
    },
    {
      kind: "short",
      q: "EU có 6 nước sáng lập và hiện có 27 thành viên. Số thành viên hiện nay gấp bao nhiêu lần số nước sáng lập? (Làm tròn đến một chữ số thập phân.)",
      answer: "4,5",
      steps: ["Số lần = 27 : 6.", "27 : 6 = 4,5.", "Đáp số: 4,5 lần."],
    },
    {
      kind: "short",
      q: "Một liên kết kinh tế có tổng GDP 16 830 tỉ USD và số dân 450 triệu người (số liệu giả định). GDP bình quân đầu người là bao nhiêu nghìn USD/người? (Làm tròn đến một chữ số thập phân.)",
      answer: "37,4",
      steps: ["GDP bình quân đầu người = GDP : số dân.", "Tỉ USD chia triệu người thì được nghìn USD/người.", "16 830 : 450 = 37,4.", "Đáp số: 37,4 nghìn USD/người."],
    },
  ],
};

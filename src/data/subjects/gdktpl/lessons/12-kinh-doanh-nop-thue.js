// GDKTPL 12, chủ đề 7: Quyền và nghĩa vụ của công dân về kinh doanh và nộp thuế.
// Căn cứ: Hiến pháp 2013 (Điều 33, 47), Luật Doanh nghiệp 2020 (sửa đổi 2025), Luật Đầu tư 2025, Luật Quản lí thuế 2025.
const r = String.raw;

export default {
  title: "Quyền và nghĩa vụ của công dân về kinh doanh và nộp thuế",
  goals: [
    r`Nêu được các quyền và nghĩa vụ cơ bản của công dân về kinh doanh và về nộp thuế.`,
    r`Phân biệt được việc thực hiện quyền với hành vi vi phạm trong một tình huống kinh doanh, nộp thuế.`,
    r`Nêu được hậu quả của hành vi vi phạm pháp luật về kinh doanh và nộp thuế.`,
  ],
  blocks: [
    { type: "heading", text: "Hai điều của Hiến pháp cần thuộc" },
    {
      type: "key",
      title: "Hiến pháp năm 2013",
      text: r`Điều 33: Mọi người có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm.
Điều 47: Mọi người có nghĩa vụ nộp thuế theo luật định.`,
    },
    {
      type: "text",
      text: r`Tự do kinh doanh không có nghĩa là muốn kinh doanh gì cũng được. Có ngành nghề bị cấm (ví dụ: ma tuý, pháo nổ, mua bán người). Có ngành nghề chỉ được làm khi đủ điều kiện mà pháp luật yêu cầu (ví dụ: bán thuốc chữa bệnh). Các ngành nghề còn lại, công dân được tự do lựa chọn.`,
    },
    { type: "heading", text: "Quyền và nghĩa vụ của công dân về kinh doanh" },
    {
      type: "table",
      table: {
        head: ["Quyền", "Nghĩa vụ"],
        rows: [
          ["Tự do kinh doanh ngành nghề mà pháp luật không cấm", "Chỉ kinh doanh ngành nghề không bị cấm; đủ điều kiện mới được kinh doanh ngành nghề có điều kiện"],
          ["Tự chủ kinh doanh: chọn hình thức (hộ kinh doanh, công ty, hợp tác xã...), ngành nghề, địa bàn, quy mô", "Đăng kí kinh doanh trung thực, đầy đủ; kinh doanh đúng nội dung đã đăng kí"],
          ["Chủ động huy động và sử dụng vốn; tìm thị trường, khách hàng; kí kết hợp đồng", "Tổ chức công tác kế toán; nộp thuế và làm các nghĩa vụ tài chính khác"],
          ["Tuyển dụng, thuê và sử dụng lao động theo quy định của pháp luật về lao động", "Bảo đảm quyền, lợi ích hợp pháp của người lao động"],
          ["Bình đẳng trước pháp luật trong kinh doanh; khiếu nại, tham gia tố tụng để bảo vệ quyền của mình", "Bảo đảm chất lượng hàng hoá, quyền lợi người tiêu dùng; bảo vệ môi trường; tôn trọng trật tự, an toàn xã hội"],
        ],
      },
    },
    {
      type: "text",
      text: r`Luật Doanh nghiệp cũng quy định một số người không được thành lập và quản lí doanh nghiệp, ví dụ người chưa thành niên. Vì vậy học sinh dưới 18 tuổi chưa thể tự đứng tên lập công ty.`,
    },
    { type: "heading", text: "Quyền và nghĩa vụ của công dân về nộp thuế" },
    {
      type: "text",
      text: r`Thuế là nguồn thu chính của ngân sách nhà nước, dùng để xây trường học, bệnh viện, đường sá, bảo đảm quốc phòng, an ninh. Vì vậy nộp thuế vừa là nghĩa vụ, vừa là cách công dân góp phần xây dựng đất nước. Người nộp thuế gồm cả cá nhân, hộ kinh doanh và doanh nghiệp.`,
    },
    {
      type: "table",
      table: {
        head: ["Quyền của người nộp thuế", "Nghĩa vụ của người nộp thuế"],
        rows: [
          ["Được cơ quan thuế hỗ trợ, hướng dẫn; được cung cấp thông tin về nghĩa vụ và quyền lợi về thuế của mình", "Đăng kí thuế, sử dụng mã số thuế theo quy định"],
          ["Được giữ bí mật thông tin theo quy định của pháp luật", "Khai thuế chính xác, trung thực, đầy đủ; nộp hồ sơ thuế đúng thời hạn"],
          ["Được hưởng ưu đãi, miễn, giảm, hoàn thuế theo quy định của pháp luật về thuế", "Nộp tiền thuế đầy đủ, đúng thời hạn"],
          ["Khiếu nại, khởi kiện quyết định hành chính, hành vi hành chính về thuế xâm phạm quyền, lợi ích hợp pháp của mình", "Chấp hành chế độ kế toán, hoá đơn, chứng từ"],
          ["Tố cáo hành vi vi phạm pháp luật của công chức thuế và của người khác", "Cung cấp thông tin, tài liệu trung thực; chấp hành quyết định của cơ quan thuế"],
        ],
      },
    },
    {
      type: "key",
      title: "Quyền đi liền với nghĩa vụ",
      text: r`Trong kinh doanh và nộp thuế, quyền và nghĩa vụ không tách rời nhau. Được tự do kinh doanh thì phải kinh doanh đúng pháp luật và nộp thuế. Người vi phạm vẫn giữ các quyền mà pháp luật cho mình, ví dụ quyền khiếu nại quyết định xử phạt.`,
    },
    { type: "heading", text: "Hậu quả của hành vi vi phạm" },
    {
      type: "list",
      items: [
        r`Với xã hội: thất thu ngân sách; cạnh tranh không công bằng với người làm ăn đúng luật; gây hại cho người tiêu dùng, người lao động, môi trường.`,
        r`Với người vi phạm: tuỳ tính chất, mức độ có thể bị xử phạt vi phạm hành chính (phạt tiền, tịch thu hàng hoá, đình chỉ hoạt động...), bị thu hồi giấy chứng nhận đăng kí, phải bồi thường thiệt hại, hoặc bị truy cứu trách nhiệm hình sự (ví dụ tội trốn thuế, tội buôn bán hàng cấm).`,
        r`Riêng về thuế: ngoài tiền phạt, người vi phạm vẫn phải nộp đủ số thuế còn thiếu và tiền chậm nộp.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Tự do kinh doanh" là tự do trong khuôn khổ pháp luật: ngành nghề không bị cấm, đủ điều kiện nếu luật yêu cầu.`,
        r`Đã đăng kí doanh nghiệp không có nghĩa là được bán mọi thứ. Ngành nghề bị cấm thì không ai được kinh doanh.`,
        r`Nghĩa vụ thuế không chỉ là nộp tiền. Đăng kí thuế, khai thuế trung thực, lập hoá đơn cũng là nghĩa vụ. Khai sai để giảm số thuế phải nộp là vi phạm dù vẫn nộp một phần.`,
        r`Nộp thuế là nghĩa vụ của mọi người có thu nhập, tài sản, hoạt động chịu thuế, không riêng doanh nghiệp.`,
      ],
    },
    {
      type: "example",
      q: r`Chị N đăng kí hộ kinh doanh bán tạp hoá ở phường P. Thấy nhiều người hỏi mua, chị nhập thêm thuốc kháng sinh về bán, dù chị không có chuyên môn về dược và cửa hàng không có giấy chứng nhận đủ điều kiện kinh doanh dược. Chị nói: "Tôi có quyền tự do kinh doanh, bán gì là việc của tôi." Chị N nói đúng hay sai?`,
      steps: [
        r`Chị N đã đăng kí kinh doanh tạp hoá, rồi tự ý bán thêm thuốc chữa bệnh.`,
        r`Hiến pháp 2013 cho mọi người quyền tự do kinh doanh trong ngành nghề pháp luật không cấm. Nhưng bán lẻ thuốc là ngành nghề kinh doanh có điều kiện: theo Luật Dược, cơ sở bán thuốc phải có giấy chứng nhận đủ điều kiện kinh doanh dược.`,
        r`Cửa hàng của chị N không có giấy chứng nhận này, và thuốc cũng không nằm trong nội dung chị đã đăng kí.`,
        r`Vậy chị N nói sai. Chị đã vi phạm nghĩa vụ của người kinh doanh và có thể bị xử phạt vi phạm hành chính, tịch thu số thuốc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp năm 2013, mọi người có quyền tự do kinh doanh`,
      options: [
        r`trong tất cả các ngành nghề mà mình muốn.`,
        r`trong những ngành nghề được cơ quan nhà nước giao.`,
        r`trong những ngành nghề mà pháp luật không cấm.`,
        r`trong những ngành nghề có lợi nhuận cao.`,
      ],
      answer: 2,
      explain: r`Điều 33 Hiến pháp 2013: "Mọi người có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm." Giới hạn của quyền này là điều pháp luật cấm, không phải ý muốn của mỗi người hay sự phân công của cơ quan nhà nước.`,
    },
    {
      kind: "choice",
      q: r`Anh H là giám đốc một công ty đã đăng kí doanh nghiệp, ngành nghề là bán vật liệu xây dựng. Gần Tết, anh H bí mật nhập pháo nổ về bán để kiếm lời. Nhận định nào dưới đây đúng?`,
      options: [
        r`Anh H vi phạm, vì pháo nổ thuộc ngành nghề pháp luật cấm kinh doanh.`,
        r`Anh H không vi phạm, vì công ty đã đăng kí doanh nghiệp nên được bán mọi mặt hàng.`,
        r`Anh H không vi phạm nếu nộp thuế đầy đủ cho số pháo bán ra.`,
        r`Anh H chỉ sai ở chỗ chưa ghi thêm pháo nổ vào ngành nghề đã đăng kí.`,
      ],
      answer: 0,
      steps: [
        r`Anh H kinh doanh pháo nổ.`,
        r`Quyền tự do kinh doanh chỉ có trong những ngành nghề pháp luật không cấm (Điều 33 Hiến pháp 2013). Luật Đầu tư xếp kinh doanh pháo nổ vào ngành nghề cấm đầu tư kinh doanh.`,
        r`Ngành nghề bị cấm thì không ai được kinh doanh, nên không thể đăng kí bổ sung, và nộp thuế cũng không làm cho việc này thành hợp pháp.`,
        r`Vậy anh H vi phạm pháp luật vì kinh doanh ngành nghề bị cấm.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chị M là chủ một cửa hàng điện máy đã đăng kí kinh doanh. Khi khách không đòi, chị không lập hoá đơn; đến kì khai thuế, chị khai doanh thu thấp hơn nhiều so với thực tế để giảm số thuế phải nộp. Chị M đã không thực hiện nghĩa vụ nào dưới đây?`,
      options: [
        r`Đăng kí kinh doanh.`,
        r`Bảo vệ môi trường.`,
        r`Bảo đảm quyền lợi của người lao động.`,
        r`Khai thuế trung thực, chính xác và nộp thuế đầy đủ.`,
      ],
      answer: 3,
      steps: [
        r`Chị M bán hàng không lập hoá đơn và khai doanh thu thấp hơn thực tế.`,
        r`Người nộp thuế có nghĩa vụ khai thuế chính xác, trung thực, đầy đủ, nộp đủ tiền thuế và chấp hành quy định về hoá đơn, chứng từ (Luật Quản lí thuế).`,
        r`Khai thấp doanh thu làm số thuế nộp ít hơn số phải nộp. Tình huống không nói gì đến môi trường hay người lao động, và chị M đã đăng kí kinh doanh.`,
        r`Vậy chị M vi phạm nghĩa vụ khai thuế trung thực, chính xác và nộp thuế đầy đủ.`,
      ],
    },
    {
      kind: "tf",
      q: r`Ông T thành lập công ty X chuyên sản xuất đồ gỗ, đã đăng kí doanh nghiệp. Năm thứ hai, công ty tự quyết định mở thêm một xưởng ở tỉnh khác và tuyển 30 lao động. Trong hai năm, theo chỉ đạo của ông T, kế toán lập hai bộ sổ sách để khai doanh thu thấp hơn thực tế. Cơ quan thuế kiểm tra, phát hiện và ra quyết định buộc công ty nộp đủ số thuế còn thiếu, đồng thời xử phạt. Cho rằng số tiền phạt bị tính sai, công ty X làm đơn khiếu nại.`,
      statements: [
        {
          text: r`Việc mở thêm xưởng và tuyển 30 lao động là công ty X thực hiện quyền tự chủ kinh doanh.`,
          answer: true,
          explain: r`Doanh nghiệp được chủ động lựa chọn địa bàn, điều chỉnh quy mô kinh doanh và tuyển dụng lao động theo yêu cầu kinh doanh.`,
        },
        {
          text: r`Lập hai bộ sổ sách để khai doanh thu thấp hơn thực tế là vi phạm nghĩa vụ của người nộp thuế.`,
          answer: true,
          explain: r`Người nộp thuế phải khai thuế chính xác, trung thực, đầy đủ và chấp hành chế độ kế toán. Lập hai bộ sổ để giấu doanh thu là hành vi gian lận về thuế.`,
        },
        {
          text: r`Vì đã vi phạm pháp luật về thuế, công ty X không còn quyền khiếu nại quyết định xử phạt.`,
          answer: false,
          explain: r`Khiếu nại quyết định hành chính về thuế là quyền của người nộp thuế. Người vi phạm vẫn có quyền này nếu cho rằng quyết định xử phạt chưa đúng; cơ quan có thẩm quyền sẽ xem xét và trả lời.`,
        },
        {
          text: r`Ngoài việc nộp đủ số thuế còn thiếu, công ty X còn phải chịu thêm chế tài do hành vi vi phạm của mình.`,
          answer: true,
          explain: r`Tình huống cho biết cơ quan thuế vừa buộc nộp đủ thuế vừa xử phạt. Gian lận thuế còn có thể bị tính tiền chậm nộp và, nếu nghiêm trọng, bị truy cứu trách nhiệm hình sự về tội trốn thuế.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nội dung nào dưới đây là quyền của người nộp thuế?`,
      options: [
        r`Tự quyết định mức thuế mình phải nộp.`,
        r`Được cơ quan thuế hướng dẫn việc nộp thuế và được khiếu nại quyết định về thuế xâm phạm quyền, lợi ích hợp pháp của mình.`,
        r`Được hoãn nộp thuế vô thời hạn khi kinh doanh thua lỗ.`,
        r`Được từ chối nộp thuế nếu không đồng ý với cách sử dụng ngân sách nhà nước.`,
      ],
      answer: 1,
      explain: r`Người nộp thuế có quyền được hỗ trợ, hướng dẫn và quyền khiếu nại, khởi kiện về thuế. Mức thuế do luật định chứ không do người nộp tự quyết; nộp thuế là nghĩa vụ theo Điều 47 Hiến pháp nên không thể tự ý hoãn vô thời hạn hay từ chối.`,
    },
  ],
};

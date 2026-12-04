// GDKTPL 12, Hội nhập kinh tế quốc tế: Hội nhập kinh tế quốc tế.
const r = String.raw;

export default {
  title: "Hội nhập kinh tế quốc tế",
  goals: [
    r`Nêu được khái niệm hội nhập kinh tế quốc tế và giải thích vì sao hội nhập là cần thiết.`,
    r`Phân biệt được ba cấp độ hội nhập: song phương, khu vực, toàn cầu.`,
    r`Nhận ra được ba hình thức hội nhập: thương mại quốc tế, đầu tư quốc tế, dịch vụ thu ngoại tệ.`,
    r`Nêu được đường lối, chính sách hội nhập của Việt Nam và trách nhiệm của công dân.`,
  ],
  blocks: [
    { type: "heading", text: "Hội nhập kinh tế quốc tế là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Hội nhập kinh tế quốc tế là quá trình một quốc gia gắn kết nền kinh tế của mình với nền kinh tế của các quốc gia khác và với kinh tế thế giới, trên cơ sở cùng có lợi và tuân thủ các quy định chung.`,
    },
    {
      type: "text",
      text: r`Hai ý phải có: cùng có lợi (không bên nào chỉ cho hoặc chỉ nhận) và tuân thủ luật chơi chung (các cam kết, hiệp định đã kí).`,
    },
    { type: "heading", text: "Vì sao cần hội nhập?" },
    {
      type: "list",
      items: [
        r`Đây là xu thế tất yếu trong thời đại toàn cầu hoá: không nước nào tự làm ra được mọi thứ với chi phí thấp nhất.`,
        r`Mở rộng thị trường cho hàng hoá, dịch vụ; thu hút vốn, công nghệ, kinh nghiệm quản lí từ bên ngoài.`,
        r`Tạo việc làm, nâng thu nhập; thúc đẩy doanh nghiệp trong nước đổi mới để cạnh tranh.`,
        r`Với nước đang phát triển như Việt Nam, đây là con đường để rút ngắn khoảng cách với các nước đi trước.`,
      ],
    },
    {
      type: "text",
      text: r`Hội nhập cũng có mặt trái: cạnh tranh gay gắt hơn với hàng ngoại, nguy cơ phụ thuộc vào bên ngoài, dễ chịu tác động khi kinh tế thế giới biến động. Vì thế hội nhập phải đi cùng với xây dựng nền kinh tế độc lập, tự chủ.`,
    },
    { type: "heading", text: "Ba cấp độ hội nhập" },
    {
      type: "table",
      table: {
        head: ["Cấp độ", "Ai tham gia", "Ví dụ"],
        rows: [
          [r`Song phương`, r`Hai quốc gia kí kết với nhau`, r`Hiệp định thương mại tự do Việt Nam - Hàn Quốc; Hiệp định đối tác kinh tế Việt Nam - Nhật Bản`],
          [r`Khu vực`, r`Các quốc gia trong một khu vực, thường gần nhau về địa lí`, r`Việt Nam gia nhập ASEAN (năm 1995), tham gia Cộng đồng Kinh tế ASEAN; Liên minh châu Âu (EU)`],
          [r`Toàn cầu`, r`Hầu hết các quốc gia trên thế giới, qua các tổ chức kinh tế toàn cầu`, r`Việt Nam gia nhập Tổ chức Thương mại Thế giới WTO (năm 2007); Quỹ Tiền tệ Quốc tế (IMF), Ngân hàng Thế giới (WB)`],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo nhận cấp độ",
      text: r`Đếm và nhìn phạm vi: hai nước là song phương; một nhóm nước trong cùng khu vực là khu vực; tổ chức mở cho cả thế giới là toàn cầu.`,
    },
    { type: "heading", text: "Ba hình thức hội nhập" },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Nội dung", "Ví dụ"],
        rows: [
          [r`Thương mại quốc tế`, r`Mua bán hàng hoá, dịch vụ giữa các nước: xuất khẩu và nhập khẩu`, r`Công ty A bán gạo sang nước B; nhập máy móc từ nước C`],
          [r`Đầu tư quốc tế`, r`Đưa vốn từ nước này sang nước khác để sinh lời. Đầu tư trực tiếp: nhà đầu tư bỏ vốn và trực tiếp quản lí. Đầu tư gián tiếp: bỏ vốn nhưng không trực tiếp quản lí (mua cổ phiếu, trái phiếu, cho vay)`, r`Tập đoàn nước D xây nhà máy tại Việt Nam; doanh nghiệp Việt Nam mở trang trại ở nước ngoài`],
          [r`Dịch vụ thu ngoại tệ`, r`Các dịch vụ mang ngoại tệ về cho đất nước`, r`Du lịch quốc tế, đưa người lao động đi làm việc ở nước ngoài, vận tải quốc tế, kiều hối`],
        ],
      },
    },
    {
      type: "example",
      q: r`Công ty X (Việt Nam) xuất khẩu 500 tấn cà phê sang nước D. Cùng năm đó, tập đoàn Z của nước D bỏ vốn xây một nhà máy chế biến cà phê tại tỉnh M và cử người sang điều hành. Mỗi hoạt động thuộc hình thức hội nhập nào?`,
      steps: [
        r`Hoạt động 1: công ty X bán cà phê cho khách hàng ở nước D. Hàng hoá đi qua biên giới để đổi lấy tiền.`,
        r`Mua bán hàng hoá giữa các nước là thương mại quốc tế (ở đây là xuất khẩu).`,
        r`Hoạt động 2: tập đoàn Z đưa vốn từ nước D vào Việt Nam để xây nhà máy và tự điều hành.`,
        r`Đưa vốn sang nước khác để kinh doanh là đầu tư quốc tế. Nhà đầu tư trực tiếp quản lí nên đây là đầu tư trực tiếp.`,
        r`Kết luận: hoạt động 1 là thương mại quốc tế, hoạt động 2 là đầu tư quốc tế (trực tiếp).`,
      ],
    },
    { type: "heading", text: "Đường lối, chính sách hội nhập của Việt Nam" },
    {
      type: "key",
      title: "Chủ động, tích cực hội nhập",
      text: r`Việt Nam chủ động và tích cực hội nhập kinh tế quốc tế toàn diện, sâu rộng; đa phương hoá, đa dạng hoá quan hệ kinh tế; hội nhập gắn với xây dựng nền kinh tế độc lập, tự chủ, giữ vững độc lập, chủ quyền và lợi ích quốc gia, dân tộc.`,
    },
    {
      type: "list",
      items: [
        r`Mở rộng quan hệ kinh tế với nhiều đối tác, nhiều thị trường, tránh lệ thuộc vào một thị trường.`,
        r`Tham gia và thực hiện nghiêm các cam kết quốc tế, các hiệp định thương mại tự do (ví dụ CPTPP, EVFTA, RCEP).`,
        r`Hoàn thiện pháp luật, cải thiện môi trường đầu tư, kinh doanh cho phù hợp với cam kết.`,
        r`Nâng cao sức cạnh tranh của nền kinh tế, của doanh nghiệp và sản phẩm Việt Nam; đào tạo nguồn nhân lực chất lượng cao.`,
      ],
    },
    { type: "heading", text: "Trách nhiệm của công dân" },
    {
      type: "list",
      items: [
        r`Tìm hiểu, tin tưởng và chấp hành đường lối, chính sách hội nhập của Đảng và Nhà nước.`,
        r`Học tập, rèn luyện ngoại ngữ, kĩ năng số, tay nghề để làm việc được trong môi trường quốc tế.`,
        r`Ủng hộ hàng Việt Nam có chất lượng; khi kinh doanh thì giữ chữ tín, tuân thủ tiêu chuẩn và cam kết.`,
        r`Giữ gìn bản sắc văn hoá dân tộc; phê phán việc làm trái pháp luật gây hại cho uy tín và lợi ích quốc gia (buôn lậu, gian lận xuất xứ hàng hoá...).`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cấp độ trả lời câu hỏi "hội nhập với ai, phạm vi nào". Hình thức trả lời câu hỏi "hội nhập bằng hoạt động gì". Đề thi hay trộn hai nhóm này trong cùng một câu.`,
        r`Xuất khẩu hàng hoá là thương mại quốc tế. Đưa người lao động đi làm việc ở nước ngoài, đón khách du lịch quốc tế là dịch vụ thu ngoại tệ.`,
        r`Đầu tư trực tiếp khác đầu tư gián tiếp ở chỗ nhà đầu tư có trực tiếp quản lí hay không.`,
        r`Hội nhập không có nghĩa là mở cửa bằng mọi giá: luôn gắn với độc lập, tự chủ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc một quốc gia gia nhập Tổ chức Thương mại Thế giới (WTO) là hội nhập kinh tế quốc tế ở cấp độ nào?`,
      options: [r`Song phương.`, r`Khu vực.`, r`Toàn cầu.`, r`Địa phương.`],
      answer: 2,
      explain: r`WTO là tổ chức kinh tế mở cho các quốc gia trên toàn thế giới, nên gia nhập WTO là hội nhập cấp độ toàn cầu. Song phương là giữa hai nước, khu vực là giữa các nước trong một khu vực; không có cấp độ "địa phương" trong hội nhập kinh tế quốc tế.`,
    },
    {
      kind: "choice",
      q: r`Anh T là hướng dẫn viên ở tỉnh Q. Năm 2025, công ty của anh đón 2 000 lượt khách nước ngoài đến tham quan. Khách trả tiền phòng, ăn uống và vé tham quan bằng ngoại tệ đổi tại địa phương. Hoạt động của công ty anh T thuộc hình thức hội nhập kinh tế quốc tế nào?`,
      options: [
        r`Dịch vụ thu ngoại tệ.`,
        r`Đầu tư quốc tế trực tiếp.`,
        r`Đầu tư quốc tế gián tiếp.`,
        r`Hội nhập song phương.`,
      ],
      answer: 0,
      steps: [
        r`Công ty anh T phục vụ khách du lịch nước ngoài tại Việt Nam và thu về ngoại tệ.`,
        r`Du lịch quốc tế là một dịch vụ thu ngoại tệ.`,
        r`Không có ai đưa vốn sang nước khác để kinh doanh, nên không phải đầu tư quốc tế. "Song phương" là cấp độ, không phải hình thức.`,
        r`Vậy đây là dịch vụ thu ngoại tệ.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Quốc gia V và quốc gia N kí với nhau một hiệp định thương mại tự do, chỉ có hai nước này là thành viên. Theo hiệp định, thuế nhập khẩu với hầu hết hàng hoá của nhau giảm dần về 0%. Ba năm sau, xuất khẩu thuỷ sản của V sang N tăng gấp đôi. Trong khi đó, một số doanh nghiệp sữa của V mất thị phần vì sữa nhập từ N rẻ hơn. Vài lô trái cây của V bị N trả về vì không đạt tiêu chuẩn an toàn thực phẩm.`,
      statements: [
        {
          text: r`Hiệp định giữa V và N là hội nhập kinh tế quốc tế ở cấp độ khu vực.`,
          answer: false,
          explain: r`Hiệp định chỉ có hai quốc gia V và N tham gia, nên là cấp độ song phương, không phải khu vực.`,
        },
        {
          text: r`Việc V bán thuỷ sản sang N là hình thức thương mại quốc tế.`,
          answer: true,
          explain: r`Mua bán hàng hoá giữa hai nước (ở đây là V xuất khẩu thuỷ sản) chính là thương mại quốc tế.`,
        },
        {
          text: r`Thông tin trên cho thấy hội nhập chỉ đem lại cơ hội, không gây khó khăn gì cho doanh nghiệp trong nước.`,
          answer: false,
          steps: [
            r`Cơ hội: thuế giảm, xuất khẩu thuỷ sản của V tăng gấp đôi.`,
            r`Khó khăn: doanh nghiệp sữa của V mất thị phần vì hàng nhập rẻ hơn; trái cây bị trả về vì không đạt tiêu chuẩn.`,
            r`Hội nhập có cả cơ hội và thách thức. Nhận định sai.`,
          ],
        },
        {
          text: r`Để tận dụng hiệp định, doanh nghiệp của V cần nâng chất lượng sản phẩm và đáp ứng tiêu chuẩn của thị trường N.`,
          answer: true,
          explain: r`Thuế giảm chỉ có ích khi hàng vào được thị trường. Các lô trái cây bị trả về cho thấy doanh nghiệp phải đạt tiêu chuẩn của nước nhập khẩu và nâng sức cạnh tranh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Quỹ đầu tư R của nước ngoài mua 3% cổ phiếu của công ty sữa S (Việt Nam) trên sàn chứng khoán để hưởng cổ tức. Quỹ R không cử người tham gia điều hành công ty S. Hoạt động của quỹ R là`,
      options: [
        r`thương mại quốc tế.`,
        r`đầu tư quốc tế trực tiếp.`,
        r`dịch vụ thu ngoại tệ.`,
        r`đầu tư quốc tế gián tiếp.`,
      ],
      answer: 3,
      steps: [
        r`Quỹ R đưa vốn từ nước ngoài vào Việt Nam bằng cách mua cổ phiếu để sinh lời: đây là đầu tư quốc tế.`,
        r`Quỹ R chỉ nắm 3% cổ phiếu để hưởng cổ tức và không tham gia điều hành công ty S.`,
        r`Bỏ vốn nhưng không trực tiếp quản lí là đầu tư gián tiếp.`,
        r`Vậy đây là đầu tư quốc tế gián tiếp.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nội dung nào đúng với đường lối hội nhập kinh tế quốc tế của Việt Nam?`,
      options: [
        r`Chỉ quan hệ kinh tế với các nước láng giềng để dễ kiểm soát.`,
        r`Chủ động, tích cực hội nhập, gắn với xây dựng nền kinh tế độc lập, tự chủ.`,
        r`Mở cửa hoàn toàn, chấp nhận phụ thuộc vào một thị trường lớn để tăng trưởng nhanh.`,
        r`Tạm dừng hội nhập cho đến khi doanh nghiệp trong nước đủ mạnh.`,
      ],
      answer: 1,
      explain: r`Việt Nam chủ trương chủ động, tích cực hội nhập toàn diện, sâu rộng, đa phương hoá, đa dạng hoá quan hệ, đồng thời xây dựng nền kinh tế độc lập, tự chủ. Chỉ quan hệ với láng giềng hay phụ thuộc một thị trường là trái với đa phương hoá, đa dạng hoá; dừng hội nhập là trái với "chủ động, tích cực".`,
    },
  ],
};

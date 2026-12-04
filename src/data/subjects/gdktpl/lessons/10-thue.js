// GDKTPL 10, Ngân sách nhà nước và thuế: Thuế.
const r = String.raw;

export default {
  title: "Thuế",
  goals: [
    r`Nêu được khái niệm thuế và vai trò của thuế.`,
    r`Phân biệt được thuế trực thu và thuế gián thu; kể được một số loại thuế phổ biến ở Việt Nam.`,
    r`Nêu được quyền và nghĩa vụ của người nộp thuế; nhận xét được hành vi đúng, sai trong việc nộp thuế.`,
  ],
  blocks: [
    { type: "heading", text: "Thuế là gì?" },
    {
      type: "text",
      text: r`Mỗi lần em mua một hộp sữa, một phần trong số tiền em trả là thuế. Bố mẹ đi làm có thu nhập cao thì nộp thuế thu nhập. Công ty bán hàng có lãi thì nộp thuế trên phần lãi. Tất cả các khoản đó chảy vào ngân sách nhà nước.`,
    },
    {
      type: "key",
      title: "Thuế",
      text: r`Thuế là một khoản nộp ngân sách nhà nước bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh, cá nhân theo quy định của các luật thuế.`,
    },
    {
      type: "list",
      items: [
        r`Thuế mang tính bắt buộc: ai thuộc diện phải nộp thì phải nộp, không phải tự nguyện.`,
        r`Thuế phải do luật quy định: chỉ Quốc hội mới có quyền đặt ra, sửa đổi hoặc bãi bỏ một loại thuế.`,
        r`Thuế không hoàn trả trực tiếp: người nộp không nhận lại đúng số tiền đã nộp, mà hưởng lợi qua các dịch vụ công.`,
      ],
    },
    { type: "heading", text: "Vai trò của thuế" },
    {
      type: "list",
      items: [
        r`Là nguồn thu chủ yếu của ngân sách nhà nước, để Nhà nước chi cho giáo dục, y tế, quốc phòng, an ninh, cơ sở hạ tầng.`,
        r`Là công cụ để Nhà nước điều tiết nền kinh tế: giảm, miễn thuế để khuyến khích ngành nghề, vùng cần phát triển; đánh thuế cao để hạn chế những hàng hoá cần hạn chế (rượu, bia, thuốc lá...).`,
        r`Góp phần điều tiết thu nhập, thực hiện công bằng xã hội: người thu nhập cao đóng góp nhiều hơn.`,
        r`Góp phần bảo vệ môi trường, bảo hộ sản xuất trong nước ở mức hợp lí.`,
      ],
    },
    { type: "heading", text: "Thuế trực thu và thuế gián thu" },
    {
      type: "key",
      title: "Phân biệt",
      text: r`Thuế trực thu: người nộp thuế đồng thời là người chịu thuế (thuế đánh thẳng vào thu nhập, tài sản). Thuế gián thu: người nộp thuế không phải là người chịu thuế. Thuế được cộng vào giá hàng hoá, dịch vụ; người bán nộp cho Nhà nước, người mua mới là người chịu thuế.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại thuế", "Nhóm", "Đánh vào"],
        rows: [
          [r`Thuế giá trị gia tăng (GTGT)`, r`Gián thu`, r`Phần giá trị tăng thêm của hàng hoá, dịch vụ khi lưu thông đến người tiêu dùng`],
          [r`Thuế tiêu thụ đặc biệt (TTĐB)`, r`Gián thu`, r`Một số hàng hoá, dịch vụ cần hạn chế tiêu dùng: rượu, bia, thuốc lá, ô tô...`],
          [r`Thuế xuất khẩu, thuế nhập khẩu (XNK)`, r`Gián thu`, r`Hàng hoá được đưa qua biên giới, cửa khẩu`],
          [r`Thuế bảo vệ môi trường`, r`Gián thu`, r`Sản phẩm gây tác động xấu đến môi trường: xăng dầu, túi ni lông khó phân huỷ...`],
          [r`Thuế thu nhập doanh nghiệp (TNDN)`, r`Trực thu`, r`Thu nhập chịu thuế của doanh nghiệp, tổ chức kinh doanh`],
          [r`Thuế thu nhập cá nhân (TNCN)`, r`Trực thu`, r`Thu nhập chịu thuế của cá nhân (tiền lương, tiền công, kinh doanh...)`],
          [r`Thuế sử dụng đất nông nghiệp, phi nông nghiệp`, r`Trực thu`, r`Người được giao, được thuê, đang sử dụng đất`],
        ],
      },
    },
    {
      type: "text",
      text: r`Mức thuế (thuế suất) và các ngưỡng phải nộp do từng luật thuế quy định và được thay đổi theo thời gian, nên bài học này không ghi con số cụ thể.`,
    },
    { type: "heading", text: "Quyền và nghĩa vụ của người nộp thuế" },
    {
      type: "table",
      table: {
        head: ["Quyền", "Nghĩa vụ"],
        rows: [
          [r`Được hướng dẫn, hỗ trợ, cung cấp thông tin để thực hiện nghĩa vụ thuế`, r`Đăng kí thuế, sử dụng mã số thuế theo quy định`],
          [r`Được giữ bí mật thông tin theo quy định của pháp luật`, r`Khai thuế chính xác, trung thực, đầy đủ, đúng thời hạn`],
          [r`Được hưởng miễn thuế, giảm thuế, hoàn thuế khi đủ điều kiện`, r`Nộp tiền thuế đầy đủ, đúng thời hạn, đúng địa điểm`],
          [r`Được khiếu nại, khởi kiện quyết định sai của cơ quan thuế; tố cáo hành vi vi phạm`, r`Thực hiện chế độ kế toán, hoá đơn, chứng từ; chấp hành kiểm tra, thanh tra thuế`],
        ],
      },
    },
    {
      type: "example",
      q: r`Chị V mua một chiếc quạt ở cửa hàng điện máy. Hoá đơn ghi: giá chưa thuế 600 000 đồng, thuế GTGT 60 000 đồng (số liệu giả định). Chị V trả bao nhiêu tiền? Ai là người nộp thuế, ai là người chịu thuế?`,
      steps: [
        r`Số tiền chị V trả: 600 000 + 60 000 = 660 000 đồng.`,
        r`Khoản thuế 60 000 đồng đã nằm trong số tiền chị V trả: chị V là người chịu thuế.`,
        r`Cửa hàng thu khoản đó rồi kê khai, nộp vào ngân sách: cửa hàng là người nộp thuế.`,
        r`Người nộp và người chịu thuế khác nhau, nên thuế GTGT là thuế gián thu.`,
      ],
    },
    {
      type: "example",
      q: r`Gia đình anh D có các khoản sau trong năm: anh D nộp thuế thu nhập từ tiền lương; công ty của vợ anh nộp thuế trên phần lãi; cả nhà đổ xăng, mua bia dịp Tết. Khoản thuế nào gia đình anh nộp trực tiếp, khoản nào chịu qua giá hàng hoá?`,
      steps: [
        r`Thuế trên tiền lương của anh D là thuế thu nhập cá nhân: anh vừa nộp vừa chịu, là thuế trực thu.`,
        r`Thuế trên phần lãi của công ty là thuế thu nhập doanh nghiệp, do công ty nộp và chịu: thuế trực thu.`,
        r`Khi đổ xăng, mua bia, gia đình trả giá đã gồm thuế GTGT; xăng còn có thuế bảo vệ môi trường, bia có thuế tiêu thụ đặc biệt. Người bán, nhà sản xuất hoặc nhà nhập khẩu nộp, gia đình chịu: thuế gián thu.`,
        r`Kết luận: ai cũng góp vào ngân sách, kể cả khi không trực tiếp đi nộp thuế.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Loại thuế nào dưới đây là thuế trực thu?`,
      options: [
        r`Thuế giá trị gia tăng.`,
        r`Thuế tiêu thụ đặc biệt.`,
        r`Thuế thu nhập doanh nghiệp.`,
        r`Thuế bảo vệ môi trường.`,
      ],
      answer: 2,
      explain: r`Thuế thu nhập doanh nghiệp đánh vào thu nhập của doanh nghiệp; doanh nghiệp vừa nộp vừa chịu thuế. Ba loại còn lại được cộng vào giá bán, người mua chịu: thuế gián thu.`,
    },
    {
      kind: "choice",
      q: r`Hoá đơn tiền ăn của nhóm bạn K ghi: tiền món ăn chưa thuế 840 000 đồng, thuế GTGT 67 200 đồng (số liệu giả định). Nhóm có 6 bạn chia đều. Mỗi bạn trả bao nhiêu và mỗi bạn đã chịu bao nhiêu tiền thuế?`,
      options: [
        r`140 000 đồng; chịu 11 200 đồng thuế.`,
        r`151 200 đồng; chịu 11 200 đồng thuế.`,
        r`151 200 đồng; không chịu đồng thuế nào vì quán là người nộp.`,
        r`907 200 đồng; chịu 67 200 đồng thuế.`,
      ],
      answer: 1,
      steps: [
        r`Tổng hoá đơn: 840 000 + 67 200 = 907 200 đồng.`,
        r`Mỗi bạn trả: 907 200 : 6 = 151 200 đồng.`,
        r`Tiền thuế mỗi bạn chịu: 67 200 : 6 = 11 200 đồng. Quán nộp thuế, nhưng người ăn mới là người chịu thuế.`,
        r`Đáp án: mỗi bạn trả 151 200 đồng, chịu 11 200 đồng thuế.`,
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào dưới đây là thực hiện quyền của người nộp thuế?`,
      options: [
        r`Đăng kí mã số thuế khi bắt đầu kinh doanh.`,
        r`Nộp tờ khai thuế đúng thời hạn.`,
        r`Lưu giữ hoá đơn, chứng từ theo quy định.`,
        r`Khiếu nại khi cho rằng quyết định của cơ quan thuế là sai.`,
      ],
      answer: 3,
      explain: r`Khiếu nại quyết định của cơ quan thuế là quyền của người nộp thuế. Đăng kí thuế, khai thuế đúng hạn, lưu giữ hoá đơn, chứng từ là nghĩa vụ.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Để hạn chế tác hại của đồ uống có đường, nhiều quốc gia đánh thuế tiêu thụ đặc biệt lên loại hàng này. Ở Việt Nam, anh H mở cửa hàng bán đồ uống. Anh thường hỏi khách "lấy hoá đơn không?" và chỉ ghi vào sổ sách những đơn có xuất hoá đơn, để giảm số thuế phải nộp. Chị M, một nhân viên văn phòng, nhờ ứng dụng thuế điện tử mà biết mình đủ điều kiện được hoàn lại khoản thuế thu nhập cá nhân nộp thừa, nên làm hồ sơ đề nghị hoàn thuế.`,
      statements: [
        {
          text: r`Đánh thuế tiêu thụ đặc biệt lên đồ uống có đường cho thấy thuế là công cụ để Nhà nước điều tiết tiêu dùng.`,
          answer: true,
          explain: r`Thuế làm giá hàng tăng, giúp hạn chế tiêu dùng những hàng hoá có hại cho sức khoẻ: đó là vai trò điều tiết của thuế.`,
        },
        {
          text: r`Thuế thu nhập cá nhân mà chị M nộp là thuế gián thu.`,
          answer: false,
          explain: r`Chị M vừa là người nộp vừa là người chịu thuế thu nhập cá nhân: đây là thuế trực thu.`,
        },
        {
          text: r`Anh H chỉ ghi sổ những đơn có hoá đơn là cách tiết kiệm chi phí hợp pháp.`,
          answer: false,
          explain: r`Anh H khai thiếu doanh thu để nộp ít thuế, vi phạm nghĩa vụ khai thuế trung thực, đầy đủ và chế độ hoá đơn, chứng từ.`,
        },
        {
          text: r`Chị M làm hồ sơ đề nghị hoàn thuế là thực hiện quyền của người nộp thuế.`,
          answer: true,
          explain: r`Người nộp thuế được hoàn thuế khi đủ điều kiện theo quy định. Chị M làm đúng quyền của mình.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nhà nước miễn, giảm thuế cho các dự án đầu tư vào vùng có điều kiện kinh tế - xã hội đặc biệt khó khăn. Việc này thể hiện vai trò nào của thuế?`,
      options: [
        r`Là công cụ điều tiết, khuyến khích phát triển kinh tế.`,
        r`Là nguồn thu duy nhất của ngân sách nhà nước.`,
        r`Bảo đảm người nộp thuế được hoàn trả trực tiếp.`,
        r`Hạn chế hoạt động kinh doanh của doanh nghiệp.`,
      ],
      answer: 0,
      explain: r`Miễn, giảm thuế giúp doanh nghiệp có thêm lợi nhuận khi đầu tư vào nơi khó khăn: thuế là công cụ điều tiết, khuyến khích phát triển. Thuế là nguồn thu chủ yếu, không phải duy nhất, của ngân sách.`,
    },
  ],
};

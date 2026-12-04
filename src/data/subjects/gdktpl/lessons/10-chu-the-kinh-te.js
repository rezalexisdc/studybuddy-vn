// GDKTPL 10, Nền kinh tế và các chủ thể của nền kinh tế: Các chủ thể của nền kinh tế.
const r = String.raw;

export default {
  title: "Các chủ thể của nền kinh tế",
  goals: [
    r`Nêu được các chủ thể của nền kinh tế: chủ thể sản xuất, chủ thể tiêu dùng, chủ thể trung gian và Nhà nước.`,
    r`Giải thích được vai trò và trách nhiệm xã hội của từng chủ thể.`,
    r`Nhận ra một người, một tổ chức đang đóng vai chủ thể nào trong một tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Ai tham gia vào nền kinh tế?" },
    {
      type: "text",
      text: r`Nền kinh tế không tự vận hành. Nó có những người làm ra hàng hoá, những người mua và dùng hàng hoá, những người làm cầu nối ở giữa, và Nhà nước quản lí chung. Mỗi nhóm như vậy là một chủ thể của nền kinh tế. Các chủ thể có vai trò, lợi ích và trách nhiệm khác nhau.`,
    },
    {
      type: "key",
      title: "Bốn chủ thể của nền kinh tế",
      text: r`Chủ thể sản xuất, chủ thể tiêu dùng, chủ thể trung gian và Nhà nước. Các chủ thể liên hệ chặt chẽ với nhau; thiếu một chủ thể thì nền kinh tế không vận hành bình thường được.`,
    },
    { type: "heading", text: "Chủ thể sản xuất" },
    {
      type: "list",
      items: [
        r`Là những người làm ra hàng hoá, dịch vụ: nhà đầu tư, doanh nghiệp, hợp tác xã, hộ kinh doanh, người nông dân...`,
        r`Vai trò: sử dụng các yếu tố sản xuất (đất đai, vốn, sức lao động...) để tạo ra hàng hoá, dịch vụ cung cấp cho thị trường, đáp ứng nhu cầu của xã hội.`,
        r`Trách nhiệm: làm ra hàng hoá có ích; không làm hàng giả, hàng kém chất lượng, không gây hại cho sức khoẻ con người, cho môi trường và xã hội; tuân thủ pháp luật.`,
      ],
    },
    { type: "heading", text: "Chủ thể tiêu dùng" },
    {
      type: "list",
      items: [
        r`Là những người mua hàng hoá, dịch vụ để thoả mãn nhu cầu tiêu dùng. Mỗi người dân, mỗi gia đình đều là chủ thể tiêu dùng.`,
        r`Vai trò: nhu cầu của người tiêu dùng định hướng, tạo động lực cho sản xuất phát triển. Người tiêu dùng chọn mua gì thì người sản xuất sẽ làm cái đó.`,
        r`Trách nhiệm: tiêu dùng có trách nhiệm, tiết kiệm; ưu tiên sản phẩm có lợi cho sức khoẻ, thân thiện với môi trường; không mua hàng giả, hàng lậu, hàng cấm.`,
      ],
    },
    { type: "heading", text: "Chủ thể trung gian" },
    {
      type: "list",
      items: [
        r`Là những cá nhân, tổ chức làm cầu nối giữa người sản xuất và người tiêu dùng, giữa các chủ thể với nhau.`,
        r`Ví dụ: thương nhân bán buôn, bán lẻ; ngân hàng; công ty môi giới việc làm, môi giới nhà đất; sàn thương mại điện tử; công ty vận chuyển, giao hàng.`,
        r`Vai trò: kết nối, cung cấp thông tin trong quan hệ mua bán, giúp hàng hoá đến tay người cần nhanh hơn, làm nền kinh tế linh hoạt, hiệu quả hơn.`,
        r`Trách nhiệm: trung thực, không làm thông tin sai lệch, không ép giá, không gây rối loạn thị trường.`,
      ],
    },
    { type: "heading", text: "Nhà nước" },
    {
      type: "list",
      items: [
        r`Nhà nước quản lí nền kinh tế bằng pháp luật, chính sách, kế hoạch.`,
        r`Vai trò: tạo môi trường pháp lí thuận lợi cho các chủ thể kinh tế; xây dựng cơ sở hạ tầng; điều tiết, khắc phục những khuyết tật của thị trường (ô nhiễm, độc quyền, chênh lệch giàu nghèo); bảo đảm an sinh xã hội.`,
        r`Nhà nước cũng trực tiếp tham gia kinh tế qua doanh nghiệp nhà nước và các khoản chi ngân sách.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Chủ thể", "Ví dụ", "Vai trò chính"],
        rows: [
          [r`Sản xuất`, r`Doanh nghiệp, hợp tác xã, hộ kinh doanh, nông dân`, r`Tạo ra hàng hoá, dịch vụ cho xã hội`],
          [r`Tiêu dùng`, r`Người dân, gia đình mua hàng để dùng`, r`Định hướng, tạo động lực cho sản xuất`],
          [r`Trung gian`, r`Ngân hàng, thương nhân, môi giới, sàn thương mại điện tử`, r`Kết nối, cung cấp thông tin giữa các chủ thể`],
          [r`Nhà nước`, r`Quốc hội, Chính phủ, các cơ quan quản lí`, r`Quản lí, điều tiết, khắc phục khuyết tật của thị trường`],
        ],
      },
    },
    {
      type: "key",
      title: "Một người, nhiều vai",
      text: r`Cùng một người có thể là chủ thể khác nhau trong những việc khác nhau. Bác nông dân bán lúa là chủ thể sản xuất; khi bác mua tivi cho gia đình thì là chủ thể tiêu dùng. Xem người đó đang làm gì để xác định vai.`,
    },
    {
      type: "example",
      q: r`Anh M nuôi tôm. Anh vay vốn ngân hàng để mua thức ăn, máy sục khí. Tôm thu hoạch được anh bán cho một công ty thu mua, công ty này đóng gói rồi đưa tôm lên các siêu thị. Chị L mua tôm ở siêu thị về nấu cho gia đình. Cơ quan quản lí nhà nước kiểm tra chất lượng nước thải của các ao nuôi. Xác định các chủ thể kinh tế trong tình huống.`,
      steps: [
        r`Anh M dùng ao, vốn, sức lao động để làm ra tôm: chủ thể sản xuất.`,
        r`Ngân hàng cho vay vốn, công ty thu mua và siêu thị đưa tôm từ người nuôi đến người mua: chủ thể trung gian.`,
        r`Chị L mua tôm để gia đình dùng: chủ thể tiêu dùng.`,
        r`Cơ quan nhà nước kiểm tra nước thải để bảo vệ môi trường: Nhà nước thực hiện vai trò quản lí, khắc phục khuyết tật của thị trường.`,
        r`Kết luận: tình huống có đủ bốn chủ thể, mỗi chủ thể giữ một vai trò riêng và cần nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chủ thể nào dưới đây đóng vai trò cầu nối giữa người sản xuất và người tiêu dùng?`,
      options: [r`Chủ thể sản xuất.`, r`Chủ thể tiêu dùng.`, r`Chủ thể trung gian.`, r`Người lao động trong nhà máy.`],
      answer: 2,
      explain: r`Chủ thể trung gian (thương nhân, ngân hàng, môi giới, sàn thương mại điện tử...) kết nối và cung cấp thông tin giữa các chủ thể, giúp hàng hoá đến tay người tiêu dùng.`,
    },
    {
      kind: "choice",
      q: r`Ông T có xưởng làm nước mắm. Để giảm chi phí, ông pha thêm phẩm màu không rõ nguồn gốc vào sản phẩm. Ông T đã vi phạm trách nhiệm của chủ thể nào?`,
      options: [r`Chủ thể sản xuất.`, r`Chủ thể tiêu dùng.`, r`Chủ thể trung gian.`, r`Nhà nước.`],
      answer: 0,
      steps: [
        r`Ông T đang làm ra nước mắm để bán: ông là chủ thể sản xuất.`,
        r`Chủ thể sản xuất có trách nhiệm làm hàng hoá có ích, không gây hại cho sức khoẻ người dùng.`,
        r`Pha phẩm màu không rõ nguồn gốc có thể gây hại cho người dùng.`,
        r`Đáp án: ông T vi phạm trách nhiệm của chủ thể sản xuất.`,
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào dưới đây thể hiện trách nhiệm của chủ thể tiêu dùng?`,
      options: [
        r`Mua hàng giả vì giá rẻ hơn hàng thật.`,
        r`Mua hàng lậu không có hoá đơn để tiết kiệm.`,
        r`Mua nhiều đồ dùng một lần cho tiện rồi vứt bỏ.`,
        r`Chọn mua sản phẩm có nguồn gốc rõ ràng, thân thiện với môi trường.`,
      ],
      answer: 3,
      explain: r`Người tiêu dùng có trách nhiệm chọn sản phẩm an toàn, rõ nguồn gốc, thân thiện với môi trường; tiêu dùng tiết kiệm. Mua hàng giả, hàng lậu hay lạm dụng đồ dùng một lần là thiếu trách nhiệm.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Chị H mở một cửa hàng trên sàn thương mại điện tử, chuyên lấy hàng mĩ phẩm từ các nhà máy trong nước rồi bán lẻ cho khách. Để bán chạy hơn, chị H tự ghi thêm công dụng "trị mụn cấp tốc" mà nhà sản xuất không công bố. Sau nhiều phản ánh của người mua, cơ quan quản lí thị trường đã kiểm tra, xử phạt cửa hàng của chị. Một số khách hàng đã viết đánh giá trung thực để cảnh báo người khác.`,
      statements: [
        {
          text: r`Trong tình huống, chị H là chủ thể sản xuất vì chị trực tiếp làm ra mĩ phẩm.`,
          answer: false,
          explain: r`Chị H không làm ra mĩ phẩm mà lấy hàng của nhà máy rồi bán lại: chị là chủ thể trung gian.`,
        },
        {
          text: r`Việc chị H ghi thêm công dụng không được công bố là làm thông tin trên thị trường bị sai lệch.`,
          answer: true,
          explain: r`Chủ thể trung gian có trách nhiệm cung cấp thông tin trung thực. Ghi thêm công dụng không có thật làm người mua hiểu sai về sản phẩm.`,
        },
        {
          text: r`Cơ quan quản lí thị trường kiểm tra, xử phạt là thể hiện vai trò quản lí của Nhà nước.`,
          answer: true,
          explain: r`Nhà nước quản lí nền kinh tế bằng pháp luật, xử lí vi phạm để bảo vệ người tiêu dùng và giữ thị trường lành mạnh.`,
        },
        {
          text: r`Khách hàng viết đánh giá trung thực về sản phẩm là việc làm không liên quan đến trách nhiệm của người tiêu dùng.`,
          answer: false,
          explain: r`Đánh giá trung thực giúp người khác chọn đúng hàng và buộc người bán phải làm ăn tử tế: đó là biểu hiện của tiêu dùng có trách nhiệm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nhà nước ban hành quy định buộc các nhà máy phải xử lí nước thải trước khi xả ra sông. Việc này thể hiện vai trò nào của Nhà nước trong nền kinh tế?`,
      options: [
        r`Trực tiếp sản xuất hàng hoá thay doanh nghiệp.`,
        r`Khắc phục những khuyết tật của thị trường.`,
        r`Làm cầu nối giữa người mua và người bán.`,
        r`Định hướng tiêu dùng thay người dân.`,
      ],
      answer: 1,
      steps: [
        r`Nếu chỉ chạy theo lợi nhuận, nhà máy có thể xả thải bừa bãi để tiết kiệm chi phí: đó là một khuyết tật của thị trường.`,
        r`Nhà nước dùng pháp luật buộc nhà máy xử lí nước thải để bảo vệ môi trường.`,
        r`Nhà nước không sản xuất thay, không làm trung gian mua bán trong tình huống này.`,
        r`Đáp án: khắc phục những khuyết tật của thị trường.`,
      ],
    },
  ],
};

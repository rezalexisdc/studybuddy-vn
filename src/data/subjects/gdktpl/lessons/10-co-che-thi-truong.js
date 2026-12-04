// GDKTPL 10, Thị trường và cơ chế thị trường: Cơ chế thị trường và giá cả thị trường.
const r = String.raw;

export default {
  title: "Cơ chế thị trường và giá cả thị trường",
  goals: [
    r`Nêu được khái niệm cơ chế thị trường, các ưu điểm và khuyết tật của nó.`,
    r`Nêu được khái niệm giá cả thị trường và các chức năng của giá cả.`,
    r`Nhận xét được hành vi của các chủ thể kinh tế khi giá cả thay đổi.`,
  ],
  blocks: [
    { type: "heading", text: "Cơ chế thị trường là gì?" },
    {
      type: "text",
      text: r`Không ai ra lệnh cho các tiệm bánh mì sáng nay phải nướng bao nhiêu ổ, bán giá bao nhiêu. Thế mà phố nào cũng có bánh mì, giá cả cũng tương đối giống nhau. Điều đó xảy ra nhờ cơ chế thị trường: người bán, người mua tự điều chỉnh theo cung - cầu, cạnh tranh và giá cả.`,
    },
    {
      type: "key",
      title: "Cơ chế thị trường",
      text: r`Cơ chế thị trường là hệ thống các quan hệ kinh tế mang tính tự điều chỉnh, tuân theo yêu cầu của các quy luật kinh tế như quy luật cung - cầu, quy luật cạnh tranh, quy luật giá trị, quy luật lưu thông tiền tệ.`,
    },
    { type: "heading", text: "Ưu điểm và khuyết tật" },
    {
      type: "table",
      table: {
        head: ["Ưu điểm", "Khuyết tật"],
        rows: [
          [r`Kích thích các chủ thể năng động, sáng tạo để có lợi nhuận`, r`Tiềm ẩn rủi ro khủng hoảng, suy thoái, lạm phát, thất nghiệp`],
          [r`Huy động tối đa các nguồn lực vào sản xuất, sử dụng tiết kiệm, hiệu quả`, r`Phân hoá giàu nghèo, bất bình đẳng trong xã hội`],
          [r`Thúc đẩy cải tiến kĩ thuật, tăng năng suất lao động, nâng chất lượng hàng hoá`, r`Chạy theo lợi nhuận dẫn đến gian lận, hàng giả, cạnh tranh không lành mạnh`],
          [r`Thoả mãn ngày càng tốt hơn nhu cầu đa dạng của con người`, r`Khai thác cạn kiệt tài nguyên, gây ô nhiễm môi trường`],
        ],
      },
    },
    {
      type: "text",
      text: r`Thị trường cũng không tự cung cấp đủ những thứ ít lợi nhuận mà xã hội cần, như đường giao thông nông thôn, chiếu sáng công cộng, quốc phòng. Vì cơ chế thị trường có khuyết tật, Nhà nước phải dùng pháp luật, chính sách để điều tiết, hạn chế mặt tiêu cực và phát huy mặt tích cực của nó.`,
    },
    { type: "heading", text: "Giá cả thị trường" },
    {
      type: "key",
      title: "Giá cả thị trường",
      text: r`Giá cả thị trường là giá bán thực tế của hàng hoá, dịch vụ trên thị trường, tức là số tiền người mua phải trả cho người bán, được hình thành qua sự thoả thuận giữa hai bên.`,
    },
    {
      type: "list",
      items: [
        r`Giá cả chịu tác động của nhiều yếu tố: giá trị của hàng hoá (hao phí lao động để làm ra nó), quan hệ cung - cầu, cạnh tranh, giá trị của đồng tiền, chính sách của Nhà nước.`,
        r`Khi cung lớn hơn cầu, giá thường giảm; khi cung nhỏ hơn cầu, giá thường tăng.`,
        r`Cùng một mặt hàng, giá có thể khác nhau theo thời điểm, theo nơi bán.`,
      ],
    },
    {
      type: "key",
      title: "Chức năng của giá cả thị trường",
      text: r`Một là cung cấp thông tin, giúp người sản xuất và người tiêu dùng ra quyết định. Hai là phân bổ các nguồn lực: nguồn lực chảy về nơi giá cao, lợi nhuận cao. Ba là công cụ để Nhà nước quản lí, điều tiết, kích thích nền kinh tế.`,
    },
    {
      type: "example",
      q: r`Bác K có 2 sào ruộng. Năm ngoái, bác trồng lúa: mỗi sào thu 300 kg, bán 8 000 đồng/kg, chi phí 1 000 000 đồng/sào. Năm nay, giá dưa lưới tăng, bác tính trồng dưa lưới: mỗi sào dự kiến thu 1 200 kg, bán 15 000 đồng/kg, chi phí 9 000 000 đồng/sào. Nếu đúng như dự kiến, chuyển sang dưa lưới có lợi hơn không? Giá cả đã thực hiện chức năng nào?`,
      steps: [
        r`Lúa, mỗi sào: doanh thu 300 × 8 000 = 2 400 000 đồng; lãi 2 400 000 − 1 000 000 = 1 400 000 đồng.`,
        r`Dưa lưới, mỗi sào: doanh thu 1 200 × 15 000 = 18 000 000 đồng; lãi 18 000 000 − 9 000 000 = 9 000 000 đồng.`,
        r`Với 2 sào: lúa lãi 2 800 000 đồng, dưa lưới lãi 18 000 000 đồng. Nếu đúng như dự kiến, dưa lưới có lợi hơn.`,
        r`Giá dưa lưới cao báo tin cho bác K (chức năng thông tin) và kéo đất, vốn, công sức của bác sang dưa lưới (chức năng phân bổ nguồn lực).`,
        r`Lưu ý: nếu quá nhiều người cùng chuyển sang dưa lưới, cung tăng mạnh thì giá có thể giảm. Đó là rủi ro của cơ chế thị trường.`,
      ],
    },
    {
      type: "example",
      q: r`Giá điện của các hộ gia đình được tính theo bậc: dùng càng nhiều thì mỗi số điện ở bậc cao càng đắt. Cách tính giá này thể hiện chức năng nào của giá cả?`,
      steps: [
        r`Cách tính giá điện theo bậc thang do Nhà nước quy định, không hoàn toàn do người mua, người bán tự thoả thuận.`,
        r`Mục đích: khuyến khích người dân dùng điện tiết kiệm, hạn chế lãng phí.`,
        r`Nhà nước dùng giá để điều tiết hành vi tiêu dùng.`,
        r`Kết luận: giá cả ở đây là công cụ để Nhà nước quản lí, điều tiết nền kinh tế.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hệ thống các quan hệ kinh tế mang tính tự điều chỉnh, tuân theo yêu cầu của các quy luật kinh tế như cung - cầu, cạnh tranh, giá trị được gọi là`,
      options: [r`cơ chế thị trường.`, r`giá cả thị trường.`, r`chức năng của thị trường.`, r`quản lí nhà nước về kinh tế.`],
      answer: 0,
      explain: r`Đó là khái niệm cơ chế thị trường. Giá cả thị trường là giá bán thực tế của hàng hoá; chức năng của thị trường là thừa nhận, thông tin, điều tiết.`,
    },
    {
      kind: "choice",
      q: r`Biểu hiện nào dưới đây là khuyết tật của cơ chế thị trường?`,
      options: [
        r`Doanh nghiệp đổi mới công nghệ để giảm giá thành.`,
        r`Hàng hoá ngày càng đa dạng, nhiều mẫu mã.`,
        r`Một số cơ sở trộn hàng giả vào hàng thật để thu lợi.`,
        r`Người lao động chủ động học thêm kĩ năng để có thu nhập cao hơn.`,
      ],
      answer: 2,
      explain: r`Chạy theo lợi nhuận bằng gian lận, làm hàng giả là khuyết tật của cơ chế thị trường. Ba biểu hiện còn lại là ưu điểm: kích thích đổi mới, đáp ứng nhu cầu đa dạng, phát huy tính năng động.`,
    },
    {
      kind: "choice",
      q: r`Cuối vụ, nhiều vùng cùng thu hoạch thanh long, lượng thanh long đưa ra chợ đầu mối tăng gấp ba trong khi sức mua gần như không đổi. Giá thanh long nhiều khả năng sẽ`,
      options: [r`tăng mạnh.`, r`giảm.`, r`không thay đổi.`, r`do người bán tự quyết định, không phụ thuộc cung - cầu.`],
      answer: 1,
      steps: [
        r`Lượng hàng đưa ra chợ (cung) tăng gấp ba.`,
        r`Sức mua (cầu) gần như không đổi.`,
        r`Cung lớn hơn cầu thì người bán phải hạ giá mới bán được.`,
        r`Đáp án: giá thanh long giảm.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Thị trấn M có nhiều quán cà phê. Năm nay, giá cà phê nguyên liệu tăng, một số quán nâng giá bán, một số quán giữ giá nhưng đổi sang hạt rẻ hơn mà vẫn ghi là hạt loại một. Quán của chị N đầu tư máy rang mới, tự rang hạt nên giảm được chi phí và vẫn giữ giá. Một nhà máy chế biến cà phê ở gần đó xả nước thải chưa xử lí ra suối để tiết kiệm chi phí.`,
      statements: [
        {
          text: r`Giá cà phê nguyên liệu tăng không ảnh hưởng gì đến quyết định của các quán.`,
          answer: false,
          explain: r`Giá nguyên liệu tăng là thông tin khiến các quán phải chọn: tăng giá bán, đổi nguyên liệu hay đổi công nghệ. Giá cả có chức năng cung cấp thông tin để các chủ thể ra quyết định.`,
        },
        {
          text: r`Việc chị N đầu tư máy rang để giảm chi phí thể hiện ưu điểm của cơ chế thị trường.`,
          answer: true,
          explain: r`Cạnh tranh buộc người kinh doanh đổi mới kĩ thuật, giảm chi phí: đó là ưu điểm của cơ chế thị trường.`,
        },
        {
          text: r`Các quán dùng hạt rẻ hơn nhưng vẫn ghi là hạt loại một là biểu hiện khuyết tật của cơ chế thị trường.`,
          answer: true,
          explain: r`Đây là gian lận, lừa dối người tiêu dùng vì chạy theo lợi nhuận: một khuyết tật của cơ chế thị trường.`,
        },
        {
          text: r`Cơ chế thị trường tự khắc phục được việc nhà máy xả nước thải, nên Nhà nước không cần can thiệp.`,
          answer: false,
          explain: r`Ô nhiễm môi trường là khuyết tật mà thị trường không tự khắc phục được. Nhà nước phải dùng pháp luật để buộc nhà máy xử lí nước thải và xử phạt vi phạm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn T muốn mua tai nghe. Mẫu X giá 900 000 đồng, mẫu Y giá 600 000 đồng. T dự định dùng 2 năm; mẫu X bền, dùng đủ 2 năm, còn mẫu Y theo đánh giá của người dùng thường hỏng sau 1 năm nên phải mua lại một chiếc Y nữa. Tính theo tổng số tiền bỏ ra trong 2 năm, nhận định nào đúng?`,
      options: [
        r`Mua mẫu Y tiết kiệm hơn 300 000 đồng.`,
        r`Hai cách tốn bằng nhau.`,
        r`Mua mẫu Y tiết kiệm hơn 600 000 đồng.`,
        r`Mua mẫu X tiết kiệm hơn 300 000 đồng.`,
      ],
      answer: 3,
      steps: [
        r`Mẫu X: mua một lần, dùng đủ 2 năm, tốn 900 000 đồng.`,
        r`Mẫu Y: phải mua 2 chiếc, tốn 2 × 600 000 = 1 200 000 đồng.`,
        r`Chênh lệch: 1 200 000 − 900 000 = 300 000 đồng.`,
        r`Thông tin về giá và chất lượng giúp người mua lựa chọn: mua mẫu X tiết kiệm hơn 300 000 đồng.`,
      ],
    },
  ],
};

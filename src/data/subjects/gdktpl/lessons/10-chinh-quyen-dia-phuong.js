// GDKTPL 10, Chủ đề 9. Hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam: Chính quyền địa phương: Hội đồng nhân dân và Uỷ ban nhân dân.
const r = String.raw;

export default {
  title: "Chính quyền địa phương: Hội đồng nhân dân và Uỷ ban nhân dân",
  goals: [
    r`Nêu được các đơn vị hành chính và hai cấp chính quyền địa phương hiện nay: cấp tỉnh và cấp xã.`,
    r`Nêu được vị trí, chức năng, nhiệm vụ chính của Hội đồng nhân dân và Uỷ ban nhân dân, và quan hệ giữa hai cơ quan này.`,
    r`Xác định được việc nào do Hội đồng nhân dân, việc nào do Uỷ ban nhân dân thực hiện trong tình huống ở địa phương.`,
  ],
  blocks: [
    { type: "heading", text: "Chính quyền hai cấp" },
    {
      type: "text",
      text: r`Từ ngày 1/7/2025, theo Hiến pháp sửa đổi năm 2025 và Luật Tổ chức chính quyền địa phương 2025, nước ta tổ chức chính quyền địa phương ở hai cấp. Cấp huyện (quận, huyện, thị xã, thành phố thuộc tỉnh) kết thúc hoạt động. Sách in trước năm 2025 còn mô tả ba cấp: tỉnh, huyện, xã; nay không còn đúng.`,
    },
    {
      type: "table",
      table: {
        head: ["Cấp", "Đơn vị hành chính", "Số lượng (từ 2025)"],
        rows: [
          ["Cấp tỉnh", "Tỉnh, thành phố trực thuộc trung ương", "34 (28 tỉnh và 6 thành phố)"],
          ["Cấp xã", "Xã, phường, đặc khu thuộc tỉnh, thành phố", "3.321"],
        ],
      },
    },
    {
      type: "key",
      title: "Cấp chính quyền địa phương",
      text: r`Ở mỗi cấp, chính quyền địa phương gồm Hội đồng nhân dân và Uỷ ban nhân dân, được tổ chức phù hợp với đặc điểm nông thôn, đô thị, hải đảo, đơn vị hành chính - kinh tế đặc biệt theo luật định (luật có quy định riêng cho một vài đặc khu rất ít dân).`,
    },
    { type: "heading", text: "Hội đồng nhân dân" },
    {
      type: "key",
      title: "Vị trí",
      text: r`Hội đồng nhân dân là cơ quan quyền lực nhà nước ở địa phương, đại diện cho ý chí, nguyện vọng và quyền làm chủ của Nhân dân, do Nhân dân địa phương bầu ra, chịu trách nhiệm trước Nhân dân địa phương và cơ quan nhà nước cấp trên.`,
    },
    {
      type: "list",
      items: [
        r`Quyết định các vấn đề quan trọng của địa phương: dự toán ngân sách địa phương, kế hoạch phát triển kinh tế - xã hội, các biện pháp bảo đảm trật tự, an toàn ở địa phương. Hội đồng nhân dân ban hành nghị quyết.`,
        r`Giám sát việc tuân theo Hiến pháp, pháp luật ở địa phương và việc thực hiện nghị quyết của Hội đồng nhân dân; đại biểu chất vấn Chủ tịch Uỷ ban nhân dân và các thành viên khác.`,
        r`Bầu, miễn nhiệm, bãi nhiệm Chủ tịch, Phó Chủ tịch và Uỷ viên Uỷ ban nhân dân cùng cấp.`,
        r`Nhiệm kì 5 năm. Đại biểu Hội đồng nhân dân cấp tỉnh, cấp xã nhiệm kì 2026 - 2031 được bầu ngày 15/3/2026.`,
      ],
    },
    { type: "heading", text: "Uỷ ban nhân dân" },
    {
      type: "key",
      title: "Vị trí",
      text: r`Uỷ ban nhân dân do Hội đồng nhân dân cùng cấp bầu, là cơ quan chấp hành của Hội đồng nhân dân, cơ quan hành chính nhà nước ở địa phương. Uỷ ban nhân dân chịu trách nhiệm trước Nhân dân địa phương, Hội đồng nhân dân cùng cấp và cơ quan hành chính nhà nước cấp trên.`,
    },
    {
      type: "list",
      items: [
        r`Tổ chức thi hành Hiến pháp, pháp luật ở địa phương.`,
        r`Tổ chức thực hiện nghị quyết của Hội đồng nhân dân cùng cấp.`,
        r`Thực hiện nhiệm vụ do cơ quan nhà nước cấp trên giao; quản lí hằng ngày mọi mặt đời sống ở địa phương (hộ tịch, đất đai, trường học, trạm y tế, trật tự xây dựng...). Uỷ ban nhân dân ban hành quyết định.`,
        r`Uỷ ban nhân dân gồm Chủ tịch, các Phó Chủ tịch và các Uỷ viên; Chủ tịch lãnh đạo, điều hành hoạt động của Uỷ ban.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Hội đồng nhân dân", "Uỷ ban nhân dân"],
        rows: [
          ["Vị trí", "Cơ quan quyền lực nhà nước ở địa phương", "Cơ quan chấp hành của Hội đồng nhân dân, cơ quan hành chính nhà nước ở địa phương"],
          ["Ai lập ra", "Nhân dân địa phương bầu", "Hội đồng nhân dân cùng cấp bầu"],
          ["Việc chính", "Quyết định, giám sát", "Tổ chức thực hiện, quản lí hằng ngày"],
          ["Văn bản quy phạm", "Nghị quyết", "Quyết định"],
          ["Ở trung ương tương ứng với", "Quốc hội", "Chính phủ"],
        ],
      },
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Người dân không trực tiếp bầu Chủ tịch Uỷ ban nhân dân. Người dân bầu đại biểu Hội đồng nhân dân; Hội đồng nhân dân bầu Uỷ ban nhân dân.`,
        r`Uỷ ban nhân dân xã chịu sự chỉ đạo trực tiếp của Uỷ ban nhân dân tỉnh, không qua cấp trung gian nào.`,
        r`Đặc khu là đơn vị hành chính cấp xã (thường là huyện đảo cũ), không phải một cấp riêng.`,
      ],
    },
    {
      type: "example",
      q: r`Tại kì họp cuối năm, Hội đồng nhân dân phường K thông qua nghị quyết về dự toán ngân sách phường năm sau, trong đó có khoản sửa chữa hai trường tiểu học. Sáu tháng sau, đại biểu Hội đồng nhân dân phát hiện việc sửa chữa chậm và chất vấn Chủ tịch Uỷ ban nhân dân phường. Hãy chỉ ra vai trò của từng cơ quan.`,
      steps: [
        r`Hội đồng nhân dân phường thông qua dự toán ngân sách: quyết định vấn đề quan trọng của địa phương, với tư cách cơ quan quyền lực nhà nước ở địa phương.`,
        r`Uỷ ban nhân dân phường phải tổ chức thực hiện nghị quyết đó: là cơ quan chấp hành của Hội đồng nhân dân, cơ quan hành chính nhà nước ở địa phương.`,
        r`Đại biểu chất vấn Chủ tịch Uỷ ban nhân dân: Hội đồng nhân dân giám sát Uỷ ban nhân dân; Uỷ ban chịu trách nhiệm trước Hội đồng nhân dân cùng cấp.`,
        r`Kết luận: Hội đồng nhân dân quyết định và giám sát; Uỷ ban nhân dân tổ chức thực hiện và chịu trách nhiệm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, Hội đồng nhân dân là`,
      options: [
        r`cơ quan hành chính nhà nước ở địa phương.`,
        r`cơ quan quyền lực nhà nước ở địa phương.`,
        r`cơ quan xét xử ở địa phương.`,
        r`tổ chức chính trị - xã hội ở địa phương.`,
      ],
      answer: 1,
      explain: r`Hội đồng nhân dân là cơ quan quyền lực nhà nước ở địa phương, do Nhân dân địa phương bầu ra. Cơ quan hành chính nhà nước ở địa phương là Uỷ ban nhân dân.`,
    },
    {
      kind: "choice",
      q: r`Sau cuộc bầu cử ngày 15/3/2026, Hội đồng nhân dân xã M họp kì đầu tiên và bầu ra Chủ tịch, các Phó Chủ tịch, Uỷ viên Uỷ ban nhân dân xã. Theo pháp luật, Uỷ ban nhân dân xã do ai bầu?`,
      options: [
        r`Cử tri trong xã bầu trực tiếp.`,
        r`Uỷ ban nhân dân tỉnh bầu.`,
        r`Quốc hội bầu.`,
        r`Hội đồng nhân dân xã bầu.`,
      ],
      answer: 3,
      steps: [
        r`Cử tri bầu đại biểu Hội đồng nhân dân xã.`,
        r`Hội đồng nhân dân xã bầu Uỷ ban nhân dân cùng cấp.`,
        r`Uỷ ban nhân dân tỉnh chỉ đạo Uỷ ban nhân dân xã nhưng không bầu ra nó; Quốc hội không bầu chính quyền địa phương.`,
        r`Đáp án: Hội đồng nhân dân xã bầu.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Năm 2026, Hội đồng nhân dân tỉnh P ban hành nghị quyết hỗ trợ tiền ăn trưa cho học sinh vùng khó khăn. Uỷ ban nhân dân tỉnh ban hành quyết định hướng dẫn và giao các xã lập danh sách. Uỷ ban nhân dân xã Q trực tiếp nhận chỉ đạo từ Uỷ ban nhân dân tỉnh. Một phụ huynh cho rằng: "Hội đồng nhân dân tỉnh là cơ quan cấp dưới của Uỷ ban nhân dân tỉnh, chỉ làm theo Uỷ ban".`,
      statements: [
        {
          text: r`Chỉ đạo của tỉnh phải đi qua Uỷ ban nhân dân huyện rồi mới đến xã Q.`,
          answer: false,
          explain: r`Từ 1/7/2025 không còn cấp huyện. Uỷ ban nhân dân cấp tỉnh chỉ đạo trực tiếp Uỷ ban nhân dân cấp xã.`,
        },
        {
          text: r`Hội đồng nhân dân tỉnh ban hành nghị quyết hỗ trợ là quyết định vấn đề quan trọng của địa phương.`,
          answer: true,
          explain: r`Hội đồng nhân dân là cơ quan quyền lực nhà nước ở địa phương, quyết định các vấn đề quan trọng của địa phương bằng nghị quyết.`,
        },
        {
          text: r`Uỷ ban nhân dân tỉnh ban hành quyết định hướng dẫn là tổ chức thực hiện nghị quyết của Hội đồng nhân dân cùng cấp.`,
          answer: true,
          explain: r`Uỷ ban nhân dân là cơ quan chấp hành của Hội đồng nhân dân, có nhiệm vụ tổ chức thực hiện nghị quyết của Hội đồng nhân dân cùng cấp.`,
        },
        {
          text: r`Ý kiến của phụ huynh là đúng.`,
          answer: false,
          steps: [
            r`Hội đồng nhân dân tỉnh là cơ quan quyền lực nhà nước ở địa phương và bầu ra Uỷ ban nhân dân tỉnh.`,
            r`Uỷ ban nhân dân tỉnh là cơ quan chấp hành của Hội đồng nhân dân, chịu trách nhiệm trước Hội đồng nhân dân cùng cấp.`,
            r`Vậy Uỷ ban làm theo nghị quyết của Hội đồng, không phải ngược lại. Nhận định sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Sau khi sắp xếp đơn vị hành chính năm 2025, cả nước có bao nhiêu đơn vị hành chính cấp tỉnh?`,
      options: [r`63.`, r`54.`, r`34.`, r`28.`],
      answer: 2,
      explain: r`Theo Nghị quyết 202/2025/QH15 về sắp xếp đơn vị hành chính cấp tỉnh, cả nước có 34 đơn vị hành chính cấp tỉnh, gồm 28 tỉnh và 6 thành phố trực thuộc trung ương. Con số 63 là trước khi sắp xếp; 28 chỉ là số tỉnh.`,
    },
    {
      kind: "choice",
      q: r`Tại kì họp Hội đồng nhân dân phường, đại biểu chất vấn Chủ tịch Uỷ ban nhân dân phường về việc chậm cấp giấy phép xây dựng cho người dân. Việc này thể hiện điều gì?`,
      options: [
        r`Uỷ ban nhân dân chịu trách nhiệm trước Hội đồng nhân dân cùng cấp và chịu sự giám sát của Hội đồng nhân dân.`,
        r`Hội đồng nhân dân là cơ quan cấp dưới của Uỷ ban nhân dân.`,
        r`Hội đồng nhân dân trực tiếp cấp giấy phép xây dựng thay Uỷ ban nhân dân.`,
        r`Uỷ ban nhân dân chỉ chịu trách nhiệm trước Chính phủ.`,
      ],
      answer: 0,
      steps: [
        r`Chất vấn là một hình thức giám sát của Hội đồng nhân dân.`,
        r`Người bị chất vấn là Chủ tịch Uỷ ban nhân dân, cơ quan do Hội đồng nhân dân bầu ra.`,
        r`Uỷ ban nhân dân chịu trách nhiệm trước Nhân dân địa phương, Hội đồng nhân dân cùng cấp và cơ quan hành chính cấp trên; Hội đồng nhân dân không làm thay việc quản lí hằng ngày.`,
        r`Đáp án: Uỷ ban nhân dân chịu trách nhiệm trước Hội đồng nhân dân cùng cấp và chịu sự giám sát của Hội đồng nhân dân.`,
      ],
    },
  ],
};

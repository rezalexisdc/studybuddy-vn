// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 10: Khai thác nguồn lợi thuỷ sản.
const r = String.raw;

export default {
  title: "Khai thác nguồn lợi thuỷ sản",
  goals: [
    r`Nêu được ý nghĩa và nhiệm vụ của khai thác nguồn lợi thuỷ sản.`,
    r`Phân biệt được bốn phương pháp khai thác phổ biến: lưới kéo, lưới vây, lưới rê, câu.`,
    r`Giải thích được thế nào là khai thác bền vững.`,
  ],
  blocks: [
    { type: "heading", text: "Ý nghĩa và nhiệm vụ" },
    {
      type: "text",
      text: r`Khai thác thuỷ sản là đánh bắt cá, tôm, mực... sống tự nhiên ở biển, sông, hồ. Nghề này cung cấp thực phẩm giàu protein cho người dân, nguyên liệu cho chế biến và xuất khẩu, thức ăn cho chăn nuôi; tạo việc làm và thu nhập cho ngư dân. Tàu cá hoạt động trên biển còn góp phần khẳng định và bảo vệ chủ quyền biển đảo.`,
    },
    {
      type: "list",
      items: [
        r`Khai thác hợp lí: sản lượng đánh bắt không vượt quá khả năng phục hồi của nguồn lợi.`,
        r`Tuân thủ pháp luật: có giấy phép, đúng vùng biển, đúng nghề, đúng mùa, đúng kích cỡ; ghi nhật kí khai thác.`,
        r`Khai thác đi đôi với bảo vệ nguồn lợi và môi trường; bảo quản tốt sản phẩm sau khi đánh bắt.`,
      ],
    },
    { type: "heading", text: "Bốn phương pháp khai thác phổ biến" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách đánh bắt", "Đối tượng chính"],
        rows: [
          ["Lưới kéo", "Tàu kéo một tấm lưới hình túi đi trong nước, lùa mọi thứ gặp trên đường vào túi", "Cá, tôm, mực sống ở tầng đáy và gần đáy"],
          ["Lưới vây", "Tìm đàn cá, thả lưới bao quanh thành vòng rồi rút khép đáy lưới lại; thường dùng ánh sáng để gom cá", "Cá nổi đi theo đàn: cá nục, cá ngừ, cá trích, cá cơm"],
          ["Lưới rê", "Thả tấm lưới dựng đứng như bức tường chắn ngang đường cá bơi; cá mắc vào mắt lưới", "Cá thu, cá ngừ, cá chim, ghẹ"],
          ["Câu", "Dùng lưỡi câu có mồi: câu tay, câu vàng (một dây chính mang rất nhiều lưỡi câu)", "Cá ngừ đại dương, mực, cá đáy lớn"],
        ],
      },
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 214" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 50h330"/><path d="M5 188h330"/><path d="M22 40h46l-8 10H30z"/><path d="M40 40v-10h14v10"/><path d="M60 50L150 150M60 50L150 180"/><path d="M150 150L150 180L222 168Z"/><path d="M168 153v24M186 157v17M204 162v9"/><rect x="250" y="60" width="72" height="40"/><path d="M262 60v40M274 60v40M286 60v40M298 60v40M310 60v40M250 70h72M250 80h72M250 90h72"/><circle cx="250" cy="56" r="3"/><circle cx="274" cy="56" r="3"/><circle cx="298" cy="56" r="3"/><circle cx="322" cy="56" r="3"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="170" y="38">Mặt nước</text><text x="170" y="206">Đáy biển</text><text x="186" y="140">Lưới kéo</text><text x="286" y="120">Lưới rê</text></g></svg>`,
      caption: "Lưới kéo là chiếc túi được tàu kéo đi sát đáy. Lưới rê là bức tường lưới có phao giữ, thả chờ cá mắc vào.",
    },
    {
      type: "key",
      title: "Chủ động hay thụ động, chọn lọc hay không",
      text: r`Lưới kéo và lưới vây là nghề chủ động: tàu đi tìm, đuổi và vây bắt. Lưới rê và câu là nghề thụ động: đặt ngư cụ rồi chờ cá đến. Lưới kéo kém chọn lọc nhất vì bắt lẫn cả con non và cào xới nền đáy. Câu chọn lọc cao nhất, sản phẩm tươi, chất lượng tốt nhưng sản lượng thấp hơn. Lưới rê chọn lọc theo cỡ mắt lưới: cá nhỏ chui lọt, cá vừa cỡ thì mắc lại.`,
    },
    { type: "heading", text: "Khai thác bền vững" },
    {
      type: "text",
      text: r`Khai thác bền vững là đánh bắt hôm nay mà không làm mất phần của ngày mai. Vùng biển ven bờ là nơi sinh sản và nơi con non lớn lên, lại đang bị khai thác quá mức. Vì vậy Nhà nước chia biển thành vùng ven bờ, vùng lộng và vùng khơi, quy định tàu lớn phải đánh bắt xa bờ, và không cho nghề lưới kéo hoạt động ở vùng ven bờ.`,
    },
    {
      type: "list",
      items: [
        r`Giảm khai thác ven bờ, phát triển khai thác xa bờ; chuyển từ nghề kém chọn lọc sang nghề chọn lọc hơn.`,
        r`Dùng mắt lưới đúng quy định, không khai thác ở vùng cấm, mùa cấm, không bắt loài quý hiếm.`,
        r`Chống khai thác bất hợp pháp, không báo cáo và không theo quy định (viết tắt tiếng Anh là IUU): tàu có giấy phép, bật thiết bị giám sát hành trình, ghi nhật kí, không đánh bắt trái phép ở vùng biển nước ngoài.`,
        r`Ứng dụng công nghệ: máy dò cá, định vị vệ tinh, hầm bảo quản lạnh để giảm hao hụt sau khi đánh bắt.`,
      ],
    },
    {
      type: "key",
      title: "Ba điều kiện của khai thác bền vững",
      text: r`Lượng đánh bắt không vượt quá sức tái tạo của nguồn lợi; ngư cụ và cách đánh không hại con non, không phá môi trường sống; tuân thủ đúng quy định của pháp luật.`,
    },
    {
      type: "example",
      q: r`Một ngư dân có tàu nhỏ làm nghề lưới kéo sát bờ. Mỗi mẻ lưới lẫn rất nhiều cá con, tôm con không bán được. Anh muốn đổi sang nghề khác để vẫn sống được bằng nghề biển mà ít hại nguồn lợi hơn. Nên chọn hướng nào?`,
      steps: [
        r`Lưới kéo quét sát đáy, bắt cả con non và làm xáo trộn nền đáy. Vùng ven bờ lại là nơi con non sinh sống, nên nghề này hại nguồn lợi nhất và không được phép hoạt động ở đây.`,
        r`Lưới vây cần tàu lớn, nhiều người và đánh đàn cá nổi ở xa hơn, khó hợp với tàu nhỏ.`,
        r`Câu và lưới rê là nghề thụ động, ít tốn nhiên liệu, hợp với tàu nhỏ.`,
        r`Câu chọn lọc cao, sản phẩm tươi nên bán được giá. Lưới rê với mắt lưới đúng quy định để cá nhỏ lọt qua.`,
        r`Kết luận: nên chuyển sang nghề câu hoặc lưới rê có mắt lưới đúng quy định. Đó là các nghề chọn lọc, phù hợp với khai thác bền vững.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phương pháp khai thác nào dùng lưới bao quanh đàn cá nổi rồi rút khép đáy lưới lại?`,
      options: [r`Lưới kéo`, r`Lưới rê`, r`Câu vàng`, r`Lưới vây`],
      answer: 3,
      explain: r`Lưới vây bao quanh đàn cá rồi khép đáy. Lưới kéo là túi lưới được tàu kéo đi; lưới rê là tấm lưới chắn chờ cá mắc vào.`,
    },
    {
      kind: "choice",
      q: r`Lưới rê bắt được cá nhờ`,
      options: [
        r`tàu kéo lưới đi sát đáy biển để lùa cá vào túi.`,
        r`cá bơi tới và mắc vào mắt lưới.`,
        r`cá cắn mồi móc ở lưỡi câu.`,
        r`lưới khép đáy nhốt cả đàn cá.`,
      ],
      answer: 1,
      explain: r`Lưới rê là bức tường lưới thả chắn đường cá bơi, cá đâm vào và mắc lại ở mắt lưới. Kéo sát đáy là lưới kéo; khép đáy là lưới vây.`,
    },
    {
      kind: "choice",
      q: r`Phương pháp nào kém chọn lọc và gây hại cho nền đáy nhiều nhất?`,
      options: [r`Lưới kéo`, r`Câu tay`, r`Lưới rê`, r`Câu vàng`],
      answer: 0,
      explain: r`Lưới kéo lùa mọi thứ trên đường đi vào túi, kể cả con non, và cào xới nền đáy. Câu chọn lọc cao; lưới rê chọn lọc theo cỡ mắt lưới.`,
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây KHÔNG phù hợp với khai thác bền vững?`,
      options: [
        r`Ghi nhật kí khai thác đầy đủ, trung thực sau mỗi chuyến biển.`,
        r`Dùng lưới có kích thước mắt lưới đúng quy định.`,
        r`Tắt thiết bị giám sát hành trình để đánh bắt ở vùng cấm.`,
        r`Đầu tư hầm lạnh để giữ sản phẩm tươi lâu.`,
      ],
      answer: 2,
      explain: r`Tắt thiết bị giám sát và vào vùng cấm là khai thác bất hợp pháp. Ba việc còn lại đều là yêu cầu hoặc giải pháp của khai thác bền vững.`,
    },
    {
      kind: "tf",
      q: r`Một tàu cá xa bờ làm nghề câu cá ngừ đại dương. Tàu có giấy phép, lắp thiết bị giám sát hành trình, thuyền trưởng ghi nhật kí từng chuyến. Cá câu lên được đưa ngay vào hầm lạnh.`,
      statements: [
        { text: r`Câu là phương pháp khai thác có tính chọn lọc cao.`, answer: true, explain: r`Câu bắt từng con, đúng loài và cỡ mong muốn, gần như không bắt nhầm con non.` },
        { text: r`Nghề câu của tàu này làm xáo trộn nền đáy biển nhiều hơn nghề lưới kéo.`, answer: false, explain: r`Câu không quét qua nền đáy. Lưới kéo mới là nghề cào xới đáy biển.` },
        { text: r`Có giấy phép, bật thiết bị giám sát và ghi nhật kí là những việc giúp chống khai thác bất hợp pháp (IUU).`, answer: true, explain: r`Đây là các yêu cầu để truy xuất được nguồn gốc sản phẩm và chứng minh tàu khai thác hợp pháp.` },
        { text: r`Đưa cá vào hầm lạnh ngay không liên quan gì đến hiệu quả khai thác.`, answer: false, explain: r`Bảo quản tốt giúp giảm hao hụt, giữ chất lượng và giá bán, nên cùng một lượng cá đánh bắt thu được giá trị cao hơn.` },
      ],
    },
  ],
};

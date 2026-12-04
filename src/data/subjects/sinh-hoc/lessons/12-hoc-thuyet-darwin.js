// Sinh học 12, chương 5 (Tiến hoá): Quan niệm của Darwin về chọn lọc tự nhiên và hình thành loài.
const r = String.raw;

const lifeTree = `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="2">
<line x1="180" y1="200" x2="180" y2="160"/>
<line x1="100" y1="160" x2="260" y2="160"/>
<line x1="100" y1="160" x2="100" y2="100"/>
<line x1="55" y1="100" x2="145" y2="100"/>
<line x1="55" y1="100" x2="55" y2="40"/><line x1="145" y1="100" x2="145" y2="40"/>
<line x1="260" y1="160" x2="260" y2="120"/>
<line x1="215" y1="120" x2="305" y2="120"/>
<line x1="215" y1="120" x2="215" y2="80"/><line x1="305" y1="120" x2="305" y2="40"/>
<line x1="208" y1="73" x2="222" y2="87"/><line x1="222" y1="73" x2="208" y2="87"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="55" y="30">Loài A</text><text x="145" y="30">Loài B</text><text x="305" y="30">Loài C</text>
<text x="215" y="62" font-size="11">Đã tuyệt chủng</text>
<text x="180" y="218">Tổ tiên chung</text>
</g>
<g stroke="none" font-size="11"><text x="8" y="44">Hiện nay</text><text x="8" y="204">Quá khứ</text></g>
</svg>`;

export default {
  title: "Quan niệm của Darwin về chọn lọc tự nhiên và hình thành loài",
  goals: [
    r`Trình bày được các quan sát và suy luận đã dẫn Darwin tới khái niệm chọn lọc tự nhiên.`,
    r`Giải thích được một đặc điểm thích nghi hoặc sự hình thành loài mới theo quan niệm của Darwin.`,
    r`Phân biệt được chọn lọc tự nhiên với chọn lọc nhân tạo.`,
  ],
  blocks: [
    { type: "heading", text: "Darwin đã quan sát và suy luận như thế nào?" },
    {
      type: "text",
      text: r`Charles Darwin đi vòng quanh thế giới trên tàu Beagle và thu thập rất nhiều mẫu sinh vật, hoá thạch. Ông nhận thấy các loài trên những hòn đảo gần nhau vừa giống nhau, vừa có những khác biệt nhỏ phù hợp với điều kiện sống ở từng đảo. Năm 1859, ông công bố cuốn "Nguồn gốc các loài". Lập luận của ông đi từ các quan sát đến các suy luận.`,
    },
    {
      type: "table",
      table: {
        head: ["Bước", "Nội dung"],
        rows: [
          ["Quan sát 1", "Các loài đều có khả năng sinh ra số con nhiều hơn rất nhiều so với số con sống sót được đến tuổi sinh sản."],
          ["Quan sát 2", "Nguồn sống (thức ăn, nơi ở...) có hạn, nên số lượng cá thể của quần thể thường khá ổn định, trừ khi môi trường thay đổi đột ngột."],
          ["Suy luận 1", "Các cá thể phải đấu tranh sinh tồn: cạnh tranh với nhau và chống chọi với môi trường để sống sót và sinh sản."],
          ["Quan sát 3", "Các cá thể cùng bố mẹ vẫn khác nhau ở nhiều đặc điểm (biến dị cá thể), và nhiều biến dị được truyền lại cho đời con."],
          ["Suy luận 2", "Cá thể mang biến dị có lợi sẽ sống sót và sinh sản nhiều hơn cá thể khác. Đó là chọn lọc tự nhiên."],
          ["Suy luận 3", "Qua nhiều thế hệ, biến dị có lợi được tích luỹ, quần thể dần có các đặc điểm thích nghi. Lâu dài có thể hình thành loài mới."],
        ],
      },
    },
    {
      type: "key",
      title: "Biến dị cá thể",
      text: r`Biến dị cá thể là những sai khác giữa các cá thể cùng loài, phát sinh trong quá trình sinh sản. Chúng xuất hiện riêng lẻ ở từng cá thể, không theo một hướng xác định, và có thể di truyền. Theo Darwin, đây là nguyên liệu chủ yếu của chọn lọc tự nhiên và của chọn giống.`,
    },
    { type: "heading", text: "Chọn lọc tự nhiên theo Darwin" },
    {
      type: "text",
      text: r`Môi trường không "dạy" sinh vật thay đổi. Trong quần thể vốn đã có sẵn các cá thể khác nhau. Điều kiện sống chỉ làm một việc: cá thể nào mang biến dị phù hợp thì sống sót và để lại nhiều con hơn, cá thể kém phù hợp thì chết sớm hoặc sinh sản ít.`,
    },
    {
      type: "list",
      items: [
        r`Động lực: đấu tranh sinh tồn.`,
        r`Nguyên liệu: biến dị cá thể di truyền được.`,
        r`Thực chất: sự phân hoá về khả năng sống sót và khả năng sinh sản giữa các cá thể trong quần thể.`,
        r`Kết quả: hình thành các đặc điểm thích nghi của sinh vật với môi trường, và từ đó hình thành loài mới.`,
      ],
    },
    {
      type: "key",
      title: "Chọn lọc tự nhiên (theo Darwin)",
      text: r`Chọn lọc tự nhiên là quá trình gồm hai mặt diễn ra song song: giữ lại và tích luỹ các biến dị có lợi cho sinh vật, đào thải các biến dị có hại. Biến dị có trước, chọn lọc đến sau. Chọn lọc không tạo ra biến dị, chỉ sàng lọc biến dị đã có.`,
    },
    { type: "heading", text: "Chọn lọc nhân tạo" },
    {
      type: "text",
      text: r`Darwin hiểu chọn lọc tự nhiên một phần nhờ quan sát việc chọn giống. Từ một loài cải dại, con người đã chọn ra bắp cải (giữ cây có lá cuộn chặt), súp lơ (giữ cây có cụm hoa lớn), su hào (giữ cây có thân phình to). Ở đây con người đóng vai trò mà môi trường đóng trong tự nhiên.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Chọn lọc tự nhiên", "Chọn lọc nhân tạo"],
        rows: [
          ["Tác nhân chọn lọc", "Điều kiện môi trường sống", "Con người"],
          ["Biến dị được giữ lại", "Biến dị có lợi cho chính sinh vật", "Biến dị phù hợp với nhu cầu, thị hiếu của con người"],
          ["Động lực", "Đấu tranh sinh tồn", "Nhu cầu của con người"],
          ["Kết quả", "Sinh vật thích nghi với môi trường, hình thành loài mới", "Nhiều giống vật nuôi, cây trồng khác nhau từ một loài ban đầu"],
        ],
      },
    },
    { type: "heading", text: "Nguồn gốc chung và sự hình thành loài" },
    {
      type: "text",
      text: r`Khi các quần thể của một loài sống trong những điều kiện khác nhau, chọn lọc tự nhiên giữ lại các biến dị khác nhau ở mỗi nơi. Sai khác tích luỹ dần qua rất nhiều thế hệ (phân li tính trạng), các dạng trung gian kém thích nghi bị đào thải. Từ một loài ban đầu có thể hình thành nhiều loài mới.`,
    },
    {
      type: "text",
      text: r`Suy ngược lại, các loài giống nhau là vì chúng có chung tổ tiên. Darwin hình dung lịch sử sự sống như một cái cây: gốc là tổ tiên chung, mỗi chỗ chẻ nhánh là một lần loài cũ tách thành các loài mới, ngọn cành là các loài đang sống, những cành cụt là các loài đã tuyệt chủng.`,
    },
    {
      type: "figure",
      svg: lifeTree,
      caption: r`Cây sự sống: các loài A, B, C đang sống đều bắt nguồn từ một tổ tiên chung. A và B tách nhau muộn hơn nên giống nhau hơn so với C.`,
    },
    {
      type: "key",
      title: "Hai ý lớn trong học thuyết Darwin",
      text: r`Một: các loài sinh vật có chung nguồn gốc và biến đổi dần theo thời gian. Hai: cơ chế chính tạo nên sự thích nghi và hình thành loài mới là chọn lọc tự nhiên. Darwin chưa giải thích được nguyên nhân phát sinh biến dị và cơ chế di truyền biến dị, vì di truyền học khi đó chưa ra đời.`,
    },
    {
      type: "example",
      q: r`Trên một hòn đảo nhỏ quanh năm gió mạnh, phần lớn cá thể của một loài bọ cánh cứng có cánh rất ngắn, không bay được. Ở đất liền, loài bọ có họ hàng gần lại có cánh dài và bay tốt. Hãy giải thích sự hình thành đặc điểm cánh ngắn của bọ trên đảo theo quan niệm của Darwin.`,
      steps: [
        r`Điểm xuất phát: trong quần thể bọ ban đầu trên đảo đã có biến dị cá thể về độ dài cánh. Có con cánh dài, có con cánh ngắn, và đặc điểm này di truyền được.`,
        r`Bọ sinh ra nhiều con hơn số có thể sống sót, nên luôn có đấu tranh sinh tồn.`,
        r`Trên đảo gió mạnh, con cánh dài bay lên dễ bị gió cuốn ra biển và chết. Con cánh ngắn bò dưới đất nên sống sót nhiều hơn.`,
        r`Con cánh ngắn sống sót sẽ sinh sản và truyền đặc điểm cánh ngắn cho đời con.`,
        r`Qua nhiều thế hệ, biến dị cánh ngắn được tích luỹ, số bọ cánh ngắn ngày càng chiếm ưu thế.`,
        r`Kết luận: gió không làm cánh bọ ngắn lại. Gió chỉ là tác nhân chọn lọc, giữ lại các cá thể vốn mang biến dị cánh ngắn có lợi trong điều kiện đó.`,
      ],
    },
    {
      type: "example",
      q: r`Một trại gà bắt đầu từ một đàn gà gồm nhiều con khác nhau về tầm vóc và số trứng đẻ mỗi năm. Qua nhiều thế hệ, người nuôi chỉ giữ lại những con mái đẻ nhiều trứng nhất để làm giống. Sau vài chục năm, đàn gà đẻ nhiều trứng hơn hẳn đàn ban đầu, nhưng thả ra ngoài tự nhiên thì khó sống sót. Quá trình này là chọn lọc gì? Vì sao gà của trại lại khó sống ngoài tự nhiên?`,
      steps: [
        r`Tác nhân chọn lọc ở đây là con người, không phải môi trường tự nhiên. Vậy đây là chọn lọc nhân tạo.`,
        r`Nguyên liệu vẫn là biến dị cá thể có sẵn trong đàn: các con mái khác nhau về số trứng đẻ.`,
        r`Tiêu chí giữ lại là lợi ích của con người (nhiều trứng), không phải lợi ích của con gà.`,
        r`Vì thế các đặc điểm giúp gà tự sống sót (tìm mồi, trốn kẻ thù, ấp trứng...) không được chọn lọc, có thể kém đi.`,
        r`Kết luận: đây là chọn lọc nhân tạo. Nó tạo ra giống phù hợp với nhu cầu con người, nhưng giống đó không nhất thiết thích nghi với môi trường tự nhiên.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Môi trường làm sinh vật biến đổi để thích nghi" không phải quan niệm của Darwin. Theo Darwin, biến dị có sẵn và không định hướng, môi trường chỉ chọn lọc.`,
        r`Theo Darwin, đối tượng chịu tác động của chọn lọc tự nhiên là cá thể. Khái niệm quần thể, allele, tần số kiểu gene thuộc về thuyết tiến hoá tổng hợp hiện đại (xem bài "Thuyết tiến hoá tổng hợp hiện đại: tiến hoá nhỏ và các nhân tố tiến hoá").`,
        r`Darwin dùng thuật ngữ "biến dị cá thể", không dùng "đột biến" hay "biến dị tổ hợp".`,
        r`Chọn lọc nhân tạo giữ biến dị có lợi cho con người, có thể bất lợi cho chính sinh vật.`,
        r`Đề thi tốt nghiệp thường cho một tình huống rồi hỏi phát biểu nào đúng với quan niệm của Darwin. Hãy kiểm tra ba ý: biến dị có trước, đấu tranh sinh tồn, cá thể có lợi thế sinh sản nhiều hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Darwin, nguyên liệu chủ yếu của chọn lọc tự nhiên là`,
      options: [
        r`những biến đổi đồng loạt của sinh vật dưới tác động trực tiếp của ngoại cảnh.`,
        r`biến dị cá thể.`,
        r`những thay đổi do tập quán hoạt động của động vật.`,
        r`thường biến.`,
      ],
      answer: 1,
      explain: r`Darwin cho rằng biến dị cá thể (sai khác riêng lẻ, không định hướng, phát sinh trong sinh sản và di truyền được) mới là nguyên liệu chủ yếu của chọn lọc. Những biến đổi đồng loạt do ngoại cảnh hay do tập quán hoạt động ít có ý nghĩa đối với tiến hoá và chọn giống.`,
    },
    {
      kind: "choice",
      q: r`Từ loài cải dại, con người đã tạo ra bắp cải, súp lơ, su hào. Đây là kết quả của`,
      options: [
        r`chọn lọc tự nhiên.`,
        r`đấu tranh sinh tồn giữa các cây cải.`,
        r`sự thay đổi của khí hậu.`,
        r`chọn lọc nhân tạo.`,
      ],
      answer: 3,
      explain: r`Con người chủ động giữ lại và nhân giống những cây có đặc điểm mình cần (lá cuộn, cụm hoa lớn, thân phình), nên đây là chọn lọc nhân tạo. Tác nhân chọn lọc là con người chứ không phải môi trường.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về quan niệm của Darwin.`,
      statements: [
        {
          text: r`Các loài có khả năng sinh ra nhiều con hơn số con có thể sống sót đến tuổi sinh sản.`,
          answer: true,
          explain: r`Đây là một trong các quan sát mà Darwin dựa vào để suy ra đấu tranh sinh tồn.`,
        },
        {
          text: r`Chọn lọc tự nhiên là sự phân hoá về khả năng sống sót và sinh sản giữa các cá thể.`,
          answer: true,
          explain: r`Cá thể mang biến dị có lợi sống sót và để lại nhiều con hơn, cá thể mang biến dị bất lợi bị đào thải.`,
        },
        {
          text: r`Darwin đã giải thích được nguyên nhân phát sinh và cơ chế di truyền của biến dị.`,
          answer: false,
          explain: r`Thời Darwin chưa có di truyền học. Ông chưa biết biến dị phát sinh do đâu và được truyền lại theo cơ chế nào.`,
        },
        {
          text: r`Theo Darwin, tất cả các loài sinh vật hiện nay được sinh ra độc lập với nhau, không có quan hệ họ hàng.`,
          answer: false,
          explain: r`Darwin cho rằng các loài bắt nguồn từ tổ tiên chung và phân nhánh dần như một cái cây.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Ở một con suối trong rừng, cá đực của một loài cá nhỏ có nhiều kiểu màu: có con sặc sỡ, có con màu xám nhạt, và màu sắc là đặc điểm di truyền. Ở đoạn suối phía trên thác không có cá săn mồi, hầu hết cá đực có màu sặc sỡ. Ở đoạn suối phía dưới thác có nhiều cá săn mồi, hầu hết cá đực có màu xám nhạt. Giải thích theo quan niệm của Darwin, mỗi phát biểu sau đúng hay sai?`,
      statements: [
        {
          text: r`Sự khác nhau về màu sắc giữa các cá đực là biến dị cá thể, nguyên liệu của chọn lọc tự nhiên.`,
          answer: true,
          explain: r`Đây là sai khác giữa các cá thể cùng loài và di truyền được, đúng với khái niệm biến dị cá thể của Darwin.`,
        },
        {
          text: r`Ở đoạn dưới thác, cá săn mồi là tác nhân chọn lọc: cá đực sặc sỡ dễ bị phát hiện nên bị ăn thịt nhiều hơn.`,
          answer: true,
          explain: r`Cá xám nhạt khó bị nhìn thấy nên sống sót và sinh sản nhiều hơn, vì thế chiếm đa số ở nơi có cá săn mồi.`,
        },
        {
          text: r`Cá đực ở đoạn dưới thác tự chuyển sang màu xám nhạt để tránh kẻ thù rồi truyền màu đó cho con.`,
          answer: false,
          explain: r`Theo Darwin, biến dị màu sắc có sẵn từ trước. Kẻ thù không làm cá đổi màu, chỉ đào thải những con dễ bị phát hiện.`,
        },
        {
          text: r`Màu sặc sỡ là đặc điểm bất lợi cho cá đực trong mọi môi trường.`,
          answer: false,
          explain: r`Ở đoạn trên thác không có cá săn mồi, cá sặc sỡ vẫn chiếm đa số, tức là ở đó màu sặc sỡ không bị đào thải. Một đặc điểm có lợi hay có hại tuỳ vào môi trường cụ thể.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một loài cây sống một năm, mỗi cây tạo ra 20 hạt rồi chết. Giả sử mọi hạt đều nảy mầm, sống sót và mỗi cây con lại tạo ra 20 hạt. Bắt đầu từ 1 cây, sau 3 thế hệ sẽ có bao nhiêu cây con ở thế hệ thứ ba?`,
      answer: "8000",
      steps: [
        r`Thế hệ thứ nhất: $1 \cdot 20 = 20$ cây.`,
        r`Thế hệ thứ hai: $20 \cdot 20 = 400$ cây.`,
        r`Thế hệ thứ ba: $400 \cdot 20 = 8\,000$ cây.`,
        r`Đáp số: 8000. Thực tế không quần thể nào tăng mãi như vậy vì nguồn sống có hạn. Đây chính là lí do Darwin suy ra phải có đấu tranh sinh tồn.`,
      ],
    },
  ],
};

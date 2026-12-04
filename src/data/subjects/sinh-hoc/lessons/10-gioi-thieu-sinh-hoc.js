// Sinh học 10, chương 1 (Mở đầu): Giới thiệu chương trình môn Sinh học và các ngành nghề liên quan.
const r = String.raw;

const gtshNganh = `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3">
<ellipse cx="200" cy="125" rx="56" ry="30"/>
<rect x="4" y="10" width="134" height="44" rx="6"/><rect x="4" y="103" width="134" height="44" rx="6"/><rect x="4" y="196" width="134" height="44" rx="6"/>
<rect x="262" y="10" width="134" height="44" rx="6"/><rect x="262" y="103" width="134" height="44" rx="6"/><rect x="262" y="196" width="134" height="44" rx="6"/>
</g>
<g stroke-width="1.1">
<line x1="138" y1="40" x2="160" y2="105"/><line x1="138" y1="125" x2="144" y2="125"/><line x1="138" y1="210" x2="160" y2="145"/>
<line x1="262" y1="40" x2="240" y2="105"/><line x1="262" y1="125" x2="256" y2="125"/><line x1="262" y1="210" x2="240" y2="145"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="200" y="130" font-size="14" font-weight="bold">Sinh học</text>
<text x="71" y="28" font-weight="bold">Y học, dược học</text><text x="71" y="45" font-size="10.5">chẩn đoán, thuốc, vaccine</text>
<text x="71" y="121" font-weight="bold">Nông, lâm, thuỷ sản</text><text x="71" y="138" font-size="10.5">chọn giống, chăn nuôi</text>
<text x="71" y="214" font-weight="bold">Pháp y</text><text x="71" y="231" font-size="10.5">giám định DNA</text>
<text x="329" y="28" font-weight="bold">Công nghệ sinh học</text><text x="329" y="45" font-size="10.5">enzyme, chế phẩm vi sinh</text>
<text x="329" y="121" font-weight="bold">Môi trường</text><text x="329" y="138" font-size="10.5">xử lí ô nhiễm, bảo tồn</text>
<text x="329" y="214" font-weight="bold">Thực phẩm</text><text x="329" y="231" font-size="10.5">lên men, bảo quản</text>
</g>
</svg>`;

export default {
  title: "Giới thiệu chương trình môn Sinh học và các ngành nghề liên quan",
  goals: [
    r`Nêu được đối tượng, các lĩnh vực nghiên cứu của sinh học và mục tiêu của môn Sinh học ở THPT.`,
    r`Kể được các ngành nghề liên quan đến sinh học và triển vọng của chúng.`,
    r`Giải thích được vai trò của sinh học với phát triển bền vững và nêu được một số vấn đề đạo đức sinh học.`,
  ],
  blocks: [
    { type: "heading", text: "Sinh học nghiên cứu gì?" },
    {
      type: "text",
      text: r`Sinh học là khoa học nghiên cứu về sự sống: sinh vật được cấu tạo thế nào, hoạt động ra sao, sinh sản và tiến hoá như thế nào, quan hệ với nhau và với môi trường ra sao. Đối tượng của sinh học trải rộng từ các phân tử trong tế bào đến cả sinh quyển.`,
    },
    {
      type: "table",
      table: {
        head: ["Lĩnh vực", "Nghiên cứu gì", "Ví dụ câu hỏi"],
        rows: [
          ["Sinh học phân tử", "Các phân tử sinh học như DNA, RNA, protein", "Gene điều khiển tổng hợp protein thế nào?"],
          ["Sinh học tế bào", "Cấu trúc và hoạt động của tế bào", "Tế bào phân chia ra sao?"],
          ["Di truyền học", "Tính di truyền và biến dị", "Vì sao con giống bố mẹ nhưng không giống hệt?"],
          ["Vi sinh vật học", "Vi khuẩn, nấm men, tảo đơn bào, virus", "Vi khuẩn nào làm sữa chua?"],
          ["Sinh lí học", "Hoạt động của cơ quan, cơ thể", "Tim tự đập nhịp nhàng nhờ đâu?"],
          ["Sinh thái học", "Quan hệ giữa sinh vật và môi trường", "Vì sao mất rừng làm lũ lụt nặng hơn?"],
          ["Tiến hoá", "Nguồn gốc và sự phát triển của sinh giới", "Loài mới hình thành thế nào?"],
        ],
      },
    },
    {
      type: "text",
      text: r`Sinh học hiện đại gắn chặt với các môn khác. Hoá sinh dùng hoá học để hiểu phản ứng trong tế bào. Tin sinh học dùng toán và máy tính để phân tích lượng dữ liệu khổng lồ như trình tự DNA. Kĩ thuật y sinh kết hợp sinh học với vật lí, cơ khí, điện tử.`,
    },
    { type: "heading", text: "Môn Sinh học ở THPT học gì?" },
    {
      type: "list",
      items: [
        r`Lớp 10: sinh học tế bào (thành phần hoá học, cấu trúc, trao đổi chất, phân bào), vi sinh vật và virus.`,
        r`Lớp 11: sinh học cơ thể (trao đổi chất và chuyển hoá năng lượng, cảm ứng, sinh trưởng và phát triển, sinh sản ở thực vật và động vật).`,
        r`Lớp 12: di truyền học, tiến hoá, sinh thái học và môi trường. Đây là phần chiếm phần lớn đề thi tốt nghiệp THPT.`,
      ],
    },
    {
      type: "key",
      title: "Mục tiêu của môn Sinh học",
      text: r`Hình thành và phát triển năng lực sinh học, gồm ba thành phần: nhận thức sinh học (hiểu kiến thức), tìm hiểu thế giới sống (quan sát, đặt câu hỏi, làm thí nghiệm) và vận dụng kiến thức, kĩ năng đã học vào cuộc sống.`,
    },
    {
      type: "text",
      text: r`Kiến thức lớp 10 là nền móng: muốn hiểu di truyền ở lớp 12, cần nắm chắc cấu trúc DNA, protein và sự phân chia tế bào học ở lớp 10.`,
    },
    { type: "heading", text: "Các ngành nghề liên quan đến sinh học" },
    {
      type: "figure",
      svg: gtshNganh,
      caption: r`Một số nhóm ngành nghề dùng kiến thức sinh học. Nhiều nghề khác như giáo viên, nhà nghiên cứu, kĩ sư tin sinh học cũng cần sinh học.`,
    },
    {
      type: "list",
      items: [
        r`Y học, dược học: bác sĩ, dược sĩ, kĩ thuật viên xét nghiệm, nghiên cứu vaccine và thuốc mới.`,
        r`Nông nghiệp, lâm nghiệp, thuỷ sản, thú y: tạo giống cây trồng, vật nuôi năng suất cao, phòng trừ sâu bệnh, nuôi trồng thuỷ sản.`,
        r`Công nghệ sinh học: dùng tế bào, vi sinh vật, enzyme để sản xuất thuốc, thực phẩm, phân bón vi sinh.`,
        r`Môi trường và bảo tồn: xử lí chất thải bằng vi sinh vật, quản lí rừng và khu bảo tồn, theo dõi đa dạng sinh học.`,
        r`Pháp y: giám định DNA để xác định danh tính, quan hệ huyết thống.`,
      ],
    },
    {
      type: "text",
      text: r`Triển vọng: công nghệ sinh học được nhiều nước, trong đó có Việt Nam, xác định là ngành mũi nhọn. Nhu cầu nhân lực tăng ở y tế, nông nghiệp công nghệ cao, công nghiệp thực phẩm và xử lí môi trường.`,
    },
    {
      type: "example",
      q: r`Một tỉnh ven biển gặp ba vấn đề: (1) nước thải ao nuôi tôm gây ô nhiễm; (2) dịch bệnh làm chết nhiều tôm; (3) cần giống lúa chịu mặn cho vùng bị nước biển xâm nhập. Mỗi vấn đề cần kiến thức của lĩnh vực sinh học nào?`,
      steps: [
        r`Vấn đề (1): cần biết vi sinh vật nào phân giải chất thải hữu cơ, sống được trong điều kiện ao nuôi. Đó là vi sinh vật học, ứng dụng trong xử lí môi trường.`,
        r`Vấn đề (2): cần tìm tác nhân gây bệnh (vi khuẩn hay virus) và cách phòng. Đó là vi sinh vật học kết hợp thú y thuỷ sản.`,
        r`Vấn đề (3): cần tìm gene chịu mặn và lai tạo giống mang gene đó. Đó là di truyền học và chọn giống.`,
        r`Vậy cả ba vấn đề đều cần sinh học: vi sinh vật học cho (1) và (2), di truyền học và chọn giống cho (3).`,
      ],
    },
    { type: "heading", text: "Sinh học và phát triển bền vững" },
    {
      type: "key",
      title: "Phát triển bền vững",
      text: r`Là sự phát triển đáp ứng được nhu cầu của thế hệ hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai. Muốn vậy phải kết hợp hài hoà giữa tăng trưởng kinh tế, bảo đảm công bằng xã hội và bảo vệ môi trường.`,
    },
    {
      type: "list",
      items: [
        r`Tạo giống cây trồng, vật nuôi năng suất cao, chống chịu sâu bệnh, giúp bảo đảm lương thực mà ít phải mở rộng diện tích đất canh tác.`,
        r`Dùng chế phẩm sinh học thay một phần thuốc hoá học, giảm ô nhiễm đất và nước.`,
        r`Xử lí rác thải, nước thải bằng vi sinh vật; sản xuất năng lượng sinh học (biogas).`,
        r`Bảo tồn đa dạng sinh học, phục hồi rừng và hệ sinh thái bị suy thoái.`,
      ],
    },
    {
      type: "example",
      q: r`Một hợp tác xã thử một giống lúa mới. Trên cùng loại đất, giống cũ cho $5{,}0$ tấn/ha, giống mới cho $6{,}2$ tấn/ha. Năng suất giống mới tăng bao nhiêu phần trăm so với giống cũ?`,
      steps: [
        r`Phần tăng thêm: $6{,}2 - 5{,}0 = 1{,}2$ tấn/ha.`,
        r`So với giống cũ: $\dfrac{1{,}2}{5{,}0} = 0{,}24$.`,
        r`Vậy năng suất tăng $24\%$. Đây là ví dụ sinh học (chọn giống) giúp tăng sản lượng mà không cần thêm đất.`,
      ],
    },
    { type: "heading", text: "Đạo đức sinh học" },
    {
      type: "text",
      text: r`Nghiên cứu và ứng dụng sinh học phải tôn trọng con người và sự sống. Một số nguyên tắc: không được sinh sản vô tính (nhân bản) người; thông tin di truyền của mỗi người phải được giữ bí mật; người tham gia thử nghiệm thuốc phải được giải thích rõ và tự nguyện đồng ý; sinh vật biến đổi gene phải được đánh giá an toàn trước khi đưa ra môi trường.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Sinh học không chỉ là "học thuộc". Môn học coi trọng tìm hiểu thế giới sống: quan sát, đặt câu hỏi, làm thí nghiệm, xử lí số liệu.`,
        r`Phát triển bền vững không có nghĩa là ngừng khai thác tài nguyên, mà là khai thác hợp lí để thế hệ sau vẫn còn dùng được.`,
        r`Di truyền học và tiến hoá học ở lớp 12; lớp 11 học về cơ thể thực vật và động vật.`,
        r`Một ứng dụng hữu ích vẫn có thể vi phạm đạo đức sinh học, ví dụ thử thuốc trên người khi chưa có sự đồng ý của họ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nghiên cứu cách vi khuẩn phân giải chất thải hữu cơ trong hầm biogas thuộc lĩnh vực nào của sinh học?`,
      options: [r`Sinh thái học.`, r`Vi sinh vật học.`, r`Di truyền học.`, r`Giải phẫu học.`],
      answer: 1,
      explain: r`Đối tượng nghiên cứu là vi khuẩn, một nhóm vi sinh vật, và hoạt động phân giải của chúng. Vì vậy đây là vi sinh vật học (ứng dụng vào năng lượng sinh học và xử lí chất thải).`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về phát triển bền vững?`,
      options: [
        r`Là ngừng mọi hoạt động khai thác tài nguyên thiên nhiên.`,
        r`Là tăng trưởng kinh tế nhanh nhất có thể trong thời gian ngắn.`,
        r`Là chỉ bảo vệ môi trường, không quan tâm đến kinh tế.`,
        r`Là đáp ứng nhu cầu hiện tại mà không làm tổn hại khả năng đáp ứng nhu cầu của thế hệ tương lai.`,
      ],
      answer: 3,
      explain: r`Phát triển bền vững kết hợp hài hoà kinh tế, xã hội và môi trường, để thế hệ sau vẫn đáp ứng được nhu cầu của mình. Nó không cấm khai thác, cũng không đặt kinh tế lên trên tất cả.`,
    },
    {
      kind: "tf",
      q: r`Xét các nhận định về môn Sinh học và ứng dụng của sinh học.`,
      statements: [
        {
          text: r`Tin sinh học dùng toán học và máy tính để phân tích dữ liệu sinh học như trình tự DNA.`,
          answer: true,
          explain: r`Đúng. Lượng dữ liệu trình tự DNA rất lớn nên phải dùng máy tính và thuật toán để lưu trữ, so sánh, phân tích.`,
        },
        {
          text: r`Chương trình Sinh học lớp 11 tập trung vào di truyền học và tiến hoá.`,
          answer: false,
          explain: r`Sai. Lớp 11 học sinh học cơ thể; di truyền học, tiến hoá và sinh thái học ở lớp 12.`,
        },
        {
          text: r`Dùng vi sinh vật để xử lí nước thải là một đóng góp của sinh học cho phát triển bền vững.`,
          answer: true,
          explain: r`Đúng. Vi sinh vật phân giải chất ô nhiễm, giúp bảo vệ môi trường nước mà không cần nhiều hoá chất.`,
        },
        {
          text: r`Một nghiên cứu trên người được phép tiến hành mà không cần sự đồng ý của người tham gia, nếu kết quả giúp chữa bệnh.`,
          answer: false,
          explain: r`Sai. Theo đạo đức sinh học, người tham gia phải được thông tin đầy đủ và tự nguyện đồng ý, dù mục đích tốt đến đâu.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong một vụ tai nạn, cơ quan chức năng cần xác định danh tính nạn nhân bằng cách so sánh DNA với người thân. Công việc này thuộc ngành nào?`,
      options: [r`Thú y.`, r`Công nghệ thực phẩm.`, r`Pháp y.`, r`Lâm nghiệp.`],
      answer: 2,
      explain: r`Giám định DNA để xác định danh tính và quan hệ huyết thống là công việc của pháp y, dựa trên kiến thức di truyền học và sinh học phân tử.`,
    },
    {
      kind: "short",
      q: r`Một trang trại rau chuyển sang dùng chế phẩm sinh học. Lượng thuốc trừ sâu hoá học dùng mỗi vụ giảm từ 40 lít xuống 26 lít. Lượng thuốc giảm bao nhiêu phần trăm? (Viết số nguyên.)`,
      answer: "35",
      steps: [
        r`Lượng giảm: $40 - 26 = 14$ lít.`,
        r`Tỉ lệ giảm so với ban đầu: $\dfrac{14}{40} = 0{,}35$.`,
        r`Vậy lượng thuốc giảm $35\%$. Đáp số: $35$.`,
      ],
    },
  ],
};

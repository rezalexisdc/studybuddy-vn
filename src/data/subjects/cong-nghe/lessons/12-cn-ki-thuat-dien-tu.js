// Công nghệ 12 (Công nghiệp), chương 5: Khái quát về kĩ thuật điện tử.
const r = String.raw;

const BLOCKS = r`<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="12" text-anchor="middle">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="6" y="20" width="90" height="44" rx="4"/><rect x="125" y="20" width="90" height="44" rx="4"/><rect x="244" y="20" width="90" height="44" rx="4"/>
<rect x="125" y="100" width="90" height="40" rx="4"/>
<path d="M96 42H121M215 42H240"/><path d="M117 38l4 4-4 4M236 38l4 4-4 4"/>
<path d="M170 100V68M166 72l4-4 4 4"/>
<path d="M125 120H51V68M47 72l4-4 4 4M215 120H289V68M285 72l4-4 4 4"/>
</g>
<g fill="currentColor"><text x="51" y="39">Khối vào</text><text x="51" y="55">(cảm biến, nút)</text>
<text x="170" y="39">Khối xử lí,</text><text x="170" y="55">điều khiển</text>
<text x="289" y="39">Khối ra</text><text x="289" y="55">(loa, đèn...)</text>
<text x="170" y="125">Khối nguồn</text></g>
</svg>`;

export default {
  title: "Khái quát về kĩ thuật điện tử",
  goals: [
    r`Nêu được kĩ thuật điện tử là gì và nó làm những việc gì.`,
    r`Kể được vai trò của kĩ thuật điện tử trong sản xuất và đời sống.`,
    r`Đọc được sơ đồ khối đơn giản của một thiết bị điện tử và nêu được triển vọng của ngành.`,
  ],
  blocks: [
    { type: "heading", text: "Kĩ thuật điện tử là gì?" },
    {
      type: "text",
      text: r`Chiếc điện thoại, cái tivi, máy tính bỏ túi hay đèn đường tự bật lúc trời tối đều có bên trong những mạch điện tử. Kĩ thuật điện tử là ngành kĩ thuật nghiên cứu, thiết kế, chế tạo và ứng dụng các linh kiện, mạch và thiết bị điện tử.`,
    },
    {
      type: "text",
      text: r`Kĩ thuật điện chủ yếu lo việc sản xuất, truyền tải và dùng điện năng để chạy máy, thắp sáng, sưởi ấm. Kĩ thuật điện tử thì dùng dòng điện nhỏ để thu nhận, xử lí, lưu trữ và truyền đi thông tin (âm thanh, hình ảnh, số liệu), và để điều khiển các máy móc khác.`,
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Kĩ thuật điện tử = linh kiện điện tử (điện trở, tụ điện, diode, transistor, IC...) ghép thành mạch điện tử, mạch ghép thành thiết bị điện tử. Nhiệm vụ chính: xử lí tín hiệu (thông tin) và điều khiển.`,
    },
    {
      type: "text",
      text: r`Theo dạng tín hiệu xử lí, người ta chia thành điện tử tương tự (tín hiệu thay đổi liên tục, như tiếng nói qua micro) và điện tử số (tín hiệu chỉ có hai mức 0 và 1, như trong máy tính). Hai phần này được học ở các chương sau.`,
    },

    { type: "heading", text: "Vai trò của kĩ thuật điện tử" },
    {
      type: "list",
      items: [
        r`Trong sản xuất: điều khiển và tự động hoá dây chuyền, robot công nghiệp, máy công cụ điều khiển số (CNC); đo lường, kiểm tra sản phẩm chính xác và nhanh.`,
        r`Trong thông tin liên lạc: điện thoại, Internet, phát thanh, truyền hình, vệ tinh đều cần mạch điện tử để thu, xử lí và phát tín hiệu.`,
        r`Trong y tế: máy siêu âm, máy đo điện tim, máy đo huyết áp điện tử, máy chụp cắt lớp giúp chẩn đoán và chữa bệnh.`,
        r`Trong đời sống: tivi, máy giặt, điều hoà, nồi cơm điện tử, đồ chơi, khoá cửa vân tay... giúp cuộc sống tiện nghi và an toàn hơn.`,
        r`Trong giao thông: đèn tín hiệu, hệ thống định vị, các bộ điều khiển trên ô tô, tàu, máy bay.`,
      ],
    },

    { type: "heading", text: "Sơ đồ khối của một thiết bị điện tử" },
    {
      type: "text",
      text: r`Phần lớn thiết bị điện tử có thể vẽ thành bốn khối. Khối vào nhận thông tin (từ cảm biến, nút bấm, micro, ăng ten). Khối xử lí, điều khiển biến đổi thông tin đó và ra quyết định. Khối ra thực hiện kết quả (loa kêu, đèn sáng, motor quay, màn hình hiện chữ). Khối nguồn cấp điện cho cả ba khối kia.`,
    },
    { type: "figure", svg: BLOCKS, caption: "Sơ đồ khối chung của một thiết bị điện tử." },
    {
      type: "example",
      q: r`Đèn đường tự động bật khi trời tối và tắt khi trời sáng. Hãy chia thiết bị này theo sơ đồ khối và nói mỗi khối làm gì.`,
      steps: [
        r`Khối vào: một cảm biến ánh sáng (ví dụ quang điện trở) đo độ sáng của trời và đổi nó thành tín hiệu điện.`,
        r`Khối xử lí, điều khiển: mạch điện tử so sánh tín hiệu đó với một mức đặt trước để biết trời đã tối hay chưa.`,
        r`Khối ra: khi trời tối, mạch đóng rơ le (hoặc khoá điện tử) để bật đèn; khi trời sáng thì ngắt đèn.`,
        r`Khối nguồn: lấy điện từ lưới, biến đổi thành điện áp nhỏ phù hợp để nuôi mạch điện tử.`,
        r`Kết luận: cảm biến ánh sáng là khối vào, mạch so sánh là khối xử lí, rơ le và đèn là khối ra, bộ nguồn là khối nguồn.`,
      ],
    },

    { type: "heading", text: "Triển vọng của kĩ thuật điện tử" },
    {
      type: "list",
      items: [
        r`Linh kiện ngày càng nhỏ, nhanh và tốn ít điện hơn. Một con chip nhỏ có thể chứa hàng tỉ transistor.`,
        r`Thiết bị ngày càng thông minh và kết nối với nhau qua Internet (Internet vạn vật, IoT): nhà thông minh, nông nghiệp thông minh, thành phố thông minh.`,
        r`Điện tử kết hợp với trí tuệ nhân tạo (AI) trong robot, xe tự lái, nhận dạng giọng nói và khuôn mặt.`,
        r`Điện tử công suất giúp dùng điện tiết kiệm hơn, điều khiển động cơ xe điện, biến đổi điện từ pin mặt trời.`,
        r`Thiết kế và chế tạo vi mạch bán dẫn là lĩnh vực đang được nhiều nước, trong đó có Việt Nam, quan tâm phát triển và cần nhiều nhân lực.`,
      ],
    },
    {
      type: "example",
      q: r`Một chiếc máy đo nhiệt độ cơ thể điện tử (nhiệt kế điện tử) hiện số đo trên màn hình và kêu "bíp" khi đo xong. Hãy chỉ ra khối vào, khối xử lí và khối ra.`,
      steps: [
        r`Khối vào: cảm biến nhiệt độ ở đầu nhiệt kế, đổi nhiệt độ thành tín hiệu điện.`,
        r`Khối xử lí: con chip bên trong đổi tín hiệu đó thành con số nhiệt độ và biết khi nào số đo đã ổn định.`,
        r`Khối ra: màn hình hiện số đo và chiếc còi nhỏ kêu "bíp".`,
        r`Khối nguồn là viên pin. Vậy: cảm biến là khối vào, chip là khối xử lí, màn hình và còi là khối ra.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhiệm vụ chính của kĩ thuật điện tử là gì?`,
      options: [
        r`Sản xuất điện năng ở các nhà máy điện.`,
        r`Thu nhận, xử lí, lưu trữ, truyền tín hiệu và điều khiển thiết bị.`,
        r`Truyền tải điện năng đi xa bằng đường dây cao áp.`,
        r`Chế tạo dây dẫn và cột điện.`,
      ],
      answer: 1,
      explain: r`Sản xuất và truyền tải điện năng là việc của kĩ thuật điện. Kĩ thuật điện tử dùng linh kiện và mạch điện tử để xử lí tín hiệu (thông tin) và điều khiển.`,
    },
    {
      kind: "choice",
      q: r`Trong một chiếc loa thông minh nghe lệnh bằng giọng nói, micro thuộc khối nào?`,
      options: [r`Khối nguồn.`, r`Khối ra.`, r`Khối xử lí.`, r`Khối vào.`],
      answer: 3,
      explain: r`Micro nhận âm thanh và đổi thành tín hiệu điện, tức là đưa thông tin vào thiết bị. Vậy micro thuộc khối vào. Cái loa phát tiếng mới là khối ra.`,
    },
    {
      kind: "choice",
      q: r`Ứng dụng nào sau đây là ứng dụng của kĩ thuật điện tử trong y tế?`,
      options: [r`Máy siêu âm.`, r`Máy biến áp ở trạm điện.`, r`Dây chuyền đóng chai nước.`, r`Đèn tín hiệu giao thông.`],
      answer: 0,
      explain: r`Máy siêu âm dùng mạch điện tử để phát, thu và xử lí sóng siêu âm thành hình ảnh, giúp bác sĩ chẩn đoán. Dây chuyền đóng chai là sản xuất, đèn tín hiệu là giao thông, máy biến áp thuộc kĩ thuật điện.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về kĩ thuật điện tử.`,
      statements: [
        {
          text: r`Một thiết bị điện tử thường gồm khối vào, khối xử lí, khối ra và khối nguồn.`,
          answer: true,
          explain: r`Đây là sơ đồ khối chung của phần lớn thiết bị điện tử.`,
        },
        {
          text: r`Kĩ thuật điện tử chỉ dùng trong đời sống, không dùng trong sản xuất công nghiệp.`,
          answer: false,
          explain: r`Kĩ thuật điện tử có mặt khắp nơi trong sản xuất: điều khiển dây chuyền, robot, máy CNC, đo lường kiểm tra sản phẩm.`,
        },
        {
          text: r`Internet vạn vật (IoT) là một hướng phát triển của kĩ thuật điện tử, trong đó các thiết bị kết nối và trao đổi dữ liệu với nhau.`,
          answer: true,
          explain: r`IoT nối các thiết bị (cảm biến, đồ gia dụng, máy móc) qua mạng để đo, theo dõi và điều khiển từ xa.`,
        },
        {
          text: r`Xu hướng của linh kiện điện tử là ngày càng to và tốn nhiều điện hơn để mạnh hơn.`,
          answer: false,
          explain: r`Ngược lại: linh kiện ngày càng nhỏ gọn, nhanh hơn và tiết kiệm điện hơn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ở máy giặt tự động, bộ phận nào thuộc khối ra?`,
      options: [r`Cảm biến mực nước.`, r`Các nút chọn chương trình giặt.`, r`Động cơ quay lồng giặt.`, r`Bo mạch điều khiển.`],
      answer: 2,
      explain: r`Động cơ quay lồng giặt thực hiện lệnh do bo mạch đưa ra, nên thuộc khối ra. Cảm biến và nút bấm thuộc khối vào, bo mạch điều khiển là khối xử lí.`,
    },
  ],
};

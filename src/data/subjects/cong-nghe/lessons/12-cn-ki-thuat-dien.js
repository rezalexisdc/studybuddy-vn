// Công nghệ 12 (Công nghiệp), chương 1: Khái quát về kĩ thuật điện.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const CHAIN = r`<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ktd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="30" width="76" height="50" rx="8"/><rect x="96" y="30" width="76" height="50" rx="8"/><rect x="188" y="30" width="76" height="50" rx="8"/><rect x="280" y="30" width="76" height="50" rx="8"/><path d="M80 55 H93" marker-end="url(#ktd-arrow)"/><path d="M172 55 H185" marker-end="url(#ktd-arrow)"/><path d="M264 55 H277" marker-end="url(#ktd-arrow)"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="42" y="52">Sản xuất</text><text x="42" y="67" font-size="10">nhà máy điện</text><text x="134" y="52">Truyền tải</text><text x="134" y="67" font-size="10">đường dây cao áp</text><text x="226" y="52">Phân phối</text><text x="226" y="67" font-size="10">trạm, lưới khu vực</text><text x="318" y="52">Sử dụng</text><text x="318" y="67" font-size="10">máy, đèn, quạt</text><text x="180" y="108" font-size="11">Đo lường, điều khiển, bảo vệ ở mọi khâu</text></g></svg>`;

export default {
  title: "Khái quát về kĩ thuật điện",
  goals: [
    r`Nêu được kĩ thuật điện là gì và các khâu chính của nó.`,
    r`Trình bày được vai trò của kĩ thuật điện trong sản xuất và đời sống.`,
    r`Nêu được một số hướng phát triển của kĩ thuật điện.`,
  ],
  blocks: [
    { type: "heading", text: "Kĩ thuật điện là gì?" },
    {
      type: "text",
      text: r`Điện năng là dạng năng lượng dễ biến đổi nhất: một sợi dây có thể đưa nó đi rất xa, rồi động cơ biến nó thành cơ năng, bóng đèn biến nó thành quang năng, bàn là biến nó thành nhiệt năng. Muốn có điện năng và dùng nó an toàn, hiệu quả, con người cần cả một ngành kĩ thuật riêng.`,
    },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Kĩ thuật điện là lĩnh vực kĩ thuật nghiên cứu và ứng dụng các quá trình sản xuất, truyền tải, phân phối và sử dụng điện năng, cùng các thiết bị đo lường, điều khiển và bảo vệ đi kèm.`,
    },
    { type: "figure", svg: CHAIN, caption: "Đường đi của điện năng, từ nhà máy đến nơi sử dụng." },
    { type: "heading", text: "Các khâu chính" },
    {
      type: "list",
      items: [
        r`Sản xuất điện: nhà máy điện biến các dạng năng lượng khác (nhiệt năng, thế năng của nước, năng lượng gió, năng lượng mặt trời...) thành điện năng.`,
        r`Truyền tải điện: đưa điện năng đi xa bằng đường dây điện áp cao để giảm hao phí.`,
        r`Phân phối điện: hạ điện áp xuống và chia điện đến từng khu vực, từng nhà máy, từng khu dân cư.`,
        r`Sử dụng điện: các thiết bị biến điện năng thành dạng năng lượng cần dùng.`,
        r`Đo lường, điều khiển, bảo vệ: đồng hồ đo, rơ le, aptomat, hệ thống tự động giúp mọi khâu chạy đúng và an toàn.`,
      ],
    },
    { type: "heading", text: "Vai trò của kĩ thuật điện" },
    {
      type: "table",
      table: {
        head: ["Lĩnh vực", "Kĩ thuật điện mang lại gì?"],
        rows: [
          ["Sản xuất", "Nguồn động lực cho máy móc, dây chuyền; là nền tảng của cơ khí hoá, tự động hoá; giúp tăng năng suất, giảm sức lao động."],
          ["Đời sống", "Chiếu sáng, nấu ăn, làm mát, giữ lạnh thực phẩm; cấp điện cho điện thoại, máy tính, mạng internet."],
          ["Dịch vụ xã hội", "Bệnh viện, trường học, giao thông (đèn tín hiệu, tàu điện), thông tin liên lạc đều cần điện liên tục."],
        ],
      },
    },
    {
      type: "text",
      text: r`Vì gần như mọi ngành đều cần điện, nên khi mất điện trên diện rộng, sản xuất bị ngừng và đời sống bị đảo lộn. Đó là lí do ngành điện phải được phát triển đi trước một bước so với các ngành khác.`,
    },
    { type: "heading", text: "Triển vọng phát triển" },
    {
      type: "list",
      items: [
        r`Tăng tỉ lệ điện từ nguồn năng lượng tái tạo (gió, mặt trời), giảm phụ thuộc vào nhiên liệu hoá thạch và giảm phát thải carbon dioxide.`,
        r`Lưới điện thông minh: dùng cảm biến, công nghệ số để theo dõi và điều khiển lưới điện tự động, phát hiện sự cố nhanh.`,
        r`Thiết bị điện hiệu suất cao, tiêu thụ ít điện hơn cho cùng một công việc.`,
        r`Điện hoá giao thông: xe máy điện, ô tô điện, trạm sạc; kèm theo đó là các hệ thống lưu trữ điện (pin, ắc quy cỡ lớn).`,
      ],
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Bốn khâu: sản xuất, truyền tải, phân phối, sử dụng. Đi kèm mọi khâu là đo lường, điều khiển và bảo vệ. Hướng phát triển: năng lượng tái tạo, lưới điện thông minh, thiết bị tiết kiệm điện, điện hoá giao thông.`,
    },
    {
      type: "example",
      q: r`Một chiếc quạt điện trong lớp học đang chạy. Hãy lần ngược lại các khâu của kĩ thuật điện đã tham gia để chiếc quạt quay được.`,
      steps: [
        r`Khâu sử dụng: động cơ trong quạt biến điện năng thành cơ năng làm cánh quạt quay.`,
        r`Khâu phân phối: điện đến trường từ lưới hạ áp 380/220 V, sau khi trạm biến áp khu vực đã hạ điện áp xuống.`,
        r`Khâu truyền tải: trước đó, điện đi xa trên đường dây điện áp cao từ nhà máy về khu vực.`,
        r`Khâu sản xuất: nhà máy điện (ví dụ thuỷ điện) biến thế năng của nước thành điện năng.`,
        r`Ở mọi khâu đều có thiết bị đo lường, bảo vệ, ví dụ aptomat trong phòng học. Vậy chiếc quạt cần đủ cả bốn khâu và các thiết bị đi kèm.`,
      ],
    },
    {
      type: "example",
      q: r`Một chiếc bàn là có công suất 1 000 W, mỗi tuần dùng 3 giờ. Điện năng nó dùng trong một tuần là bao nhiêu kWh? Điện năng ấy được biến thành dạng năng lượng nào?`,
      steps: [
        r`Đổi công suất: $1\,000$ W $= 1$ kW.`,
        r`Điện năng: $A = P\,t = 1 \times 3 = 3$ kWh.`,
        r`Bàn là dùng dây đốt nóng nên điện năng chủ yếu biến thành nhiệt năng.`,
        r`Kết luận: 3 kWh mỗi tuần, biến thành nhiệt năng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kĩ thuật điện nghiên cứu và ứng dụng những quá trình nào?`,
      options: [
        r`Chỉ quá trình sản xuất điện ở nhà máy.`,
        r`Sản xuất, truyền tải, phân phối và sử dụng điện năng.`,
        r`Chỉ quá trình sử dụng điện trong gia đình.`,
        r`Khai thác than, dầu và khí đốt.`,
      ],
      answer: 1,
      explain: r`Kĩ thuật điện bao trùm cả chuỗi: sản xuất, truyền tải, phân phối và sử dụng điện năng, kèm đo lường, điều khiển, bảo vệ. Khai thác nhiên liệu thuộc ngành mỏ, không phải kĩ thuật điện.`,
    },
    {
      kind: "choice",
      q: r`Đâu là một hướng phát triển của kĩ thuật điện hiện nay?`,
      options: [
        r`Tăng xây nhà máy nhiệt điện than để bỏ hẳn điện mặt trời.`,
        r`Bỏ các thiết bị tự động để tránh lỗi.`,
        r`Truyền tải điện ở điện áp thấp hơn để an toàn.`,
        r`Phát triển lưới điện thông minh và nguồn điện tái tạo.`,
      ],
      answer: 3,
      explain: r`Lưới điện thông minh và nguồn tái tạo (gió, mặt trời) là hướng phát triển chính. Truyền tải ở điện áp thấp làm hao phí tăng mạnh nên không phải hướng phát triển.`,
    },
    {
      kind: "choice",
      q: r`Một bếp từ công suất 2 000 W dùng mỗi ngày 1,5 giờ. Điện năng bếp dùng trong một ngày là`,
      options: [r`3 kWh.`, r`30 kWh.`, r`3 000 kWh.`, r`1,33 kWh.`],
      answer: 0,
      steps: [
        r`Đổi: $2\,000$ W $= 2$ kW.`,
        r`$A = P\,t = 2 \times 1{,}5 = 3$ kWh.`,
        r`Vậy bếp dùng 3 kWh mỗi ngày.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét vai trò của kĩ thuật điện trong sản xuất và đời sống.`,
      statements: [
        {
          text: r`Điện năng là nguồn động lực cho phần lớn máy móc trong nhà máy hiện đại.`,
          answer: true,
          explain: r`Các động cơ điện kéo máy công cụ, băng tải, máy bơm... nên điện là nguồn động lực chính của sản xuất.`,
        },
        {
          text: r`Tự động hoá sản xuất có thể thực hiện mà không cần đến điện.`,
          answer: false,
          explain: r`Cảm biến, bộ điều khiển, động cơ chấp hành của hệ thống tự động đều dùng điện. Không có điện thì không có tự động hoá hiện đại.`,
        },
        {
          text: r`Đo lường, điều khiển và bảo vệ là những phần đi kèm mọi khâu của kĩ thuật điện.`,
          answer: true,
          explain: r`Từ nhà máy, trạm biến áp đến tủ điện gia đình đều có đồng hồ đo, rơ le, aptomat để vận hành đúng và an toàn.`,
        },
        {
          text: r`Mất điện trên diện rộng chỉ ảnh hưởng đến chiếu sáng, không ảnh hưởng đến sản xuất.`,
          answer: false,
          explain: r`Mất điện làm máy móc dừng, dây chuyền ngừng, bệnh viện và giao thông bị ảnh hưởng. Tác hại lớn hơn nhiều so với chỉ thiếu ánh sáng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thiết bị nào sau đây biến điện năng chủ yếu thành cơ năng?`,
      options: [r`Bóng đèn LED.`, r`Ấm điện.`, r`Máy bơm nước.`, r`Nồi cơm điện.`],
      answer: 2,
      explain: r`Máy bơm có động cơ điện, biến điện năng thành cơ năng để đẩy nước. Đèn LED tạo ánh sáng; ấm điện và nồi cơm điện tạo nhiệt.`,
    },
  ],
};

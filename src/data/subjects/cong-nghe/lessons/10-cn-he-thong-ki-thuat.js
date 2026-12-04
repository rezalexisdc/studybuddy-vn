// Công nghệ 10 (Công nghiệp), chương 1: Hệ thống kĩ thuật (đầu vào, xử lí, đầu ra; hệ thống mở và kín).
const r = String.raw;

const BLOCK = r`<svg viewBox="0 0 370 132" xmlns="http://www.w3.org/2000/svg" font-size="12">
<rect x="10" y="30" width="90" height="40" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="55" y="54" fill="currentColor" text-anchor="middle">Đầu vào</text>
<rect x="140" y="30" width="90" height="40" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="185" y="54" fill="currentColor" text-anchor="middle">Xử lí</text>
<rect x="270" y="30" width="90" height="40" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="315" y="54" fill="currentColor" text-anchor="middle">Đầu ra</text>
<line x1="100" y1="50" x2="138" y2="50" stroke="currentColor" stroke-width="1.5"/><polygon points="140,50 133.0,52.5 133.0,47.5" fill="currentColor"/>
<line x1="230" y1="50" x2="268" y2="50" stroke="currentColor" stroke-width="1.5"/><polygon points="270,50 263.0,52.5 263.0,47.5" fill="currentColor"/>
<polyline points="315,70 315,105 185,105 185,72" stroke="currentColor" fill="none" stroke-width="1.5" stroke-dasharray="6 4"/>
<polygon points="185,70 187.5,77.0 182.5,77.0" fill="currentColor"/>
<text x="250" y="122" fill="currentColor" text-anchor="middle">tín hiệu phản hồi (chỉ có ở hệ thống kín)</text>
</svg>`;

export default {
  title: "Hệ thống kĩ thuật",
  goals: [
    r`Nêu được khái niệm và cấu trúc chung của một hệ thống kĩ thuật: đầu vào, xử lí, đầu ra.`,
    r`Phân biệt được hệ thống kĩ thuật mở và hệ thống kĩ thuật kín (có tín hiệu phản hồi).`,
    r`Phân tích được cấu trúc của một số hệ thống kĩ thuật quen thuộc.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ thống kĩ thuật là gì?" },
    {
      type: "text",
      text: r`Hệ thống kĩ thuật là một tập hợp các phần tử có liên kết với nhau, cùng phối hợp để thực hiện một nhiệm vụ nhất định. Chiếc xe đạp, cái quạt điện, máy giặt hay cả một nhà máy điện đều là hệ thống kĩ thuật. Một phần tử riêng lẻ, chẳng hạn một con ốc, chưa làm được nhiệm vụ gì khi đứng một mình.`,
    },
    {
      type: "key",
      title: "Cấu trúc chung",
      text: r`Mỗi hệ thống kĩ thuật gồm ba phần. Đầu vào: những gì đưa vào hệ thống (năng lượng, vật liệu, thông tin, tín hiệu điều khiển). Bộ phận xử lí: biến đổi đầu vào theo nhiệm vụ của hệ thống. Đầu ra: kết quả hệ thống tạo ra (chuyển động, nhiệt, ánh sáng, sản phẩm, thông tin).`,
    },
    { type: "figure", svg: BLOCK, caption: "Sơ đồ khối của một hệ thống kĩ thuật. Đường nét đứt là tín hiệu phản hồi, chỉ có ở hệ thống kín." },
    {
      type: "table",
      table: {
        head: ["Hệ thống", "Đầu vào", "Xử lí", "Đầu ra"],
        rows: [
          ["Xe đạp", "Lực đạp của người", "Đùi, đĩa, xích, líp truyền chuyển động", "Bánh sau quay, xe chạy"],
          ["Quạt điện", "Điện năng, lệnh bấm nút", "Động cơ điện biến điện năng thành cơ năng", "Cánh quạt quay tạo gió"],
          ["Máy sấy tóc", "Điện năng", "Dây đốt nóng và quạt nhỏ", "Luồng gió nóng"],
        ],
      },
    },

    { type: "heading", text: "Hệ thống mở và hệ thống kín" },
    {
      type: "text",
      text: r`Nhiều hệ thống có thêm phần điều khiển: nó quyết định hệ thống chạy thế nào. Dựa vào việc có đo lại kết quả đầu ra hay không, người ta chia hệ thống kĩ thuật thành hai loại.`,
    },
    {
      type: "list",
      items: [
        r`Hệ thống mở (điều khiển không phản hồi): đầu ra không được đo lại để điều chỉnh việc xử lí. Ví dụ quạt điện bấm số: quạt cứ quay ở tốc độ đã chọn, dù phòng nóng hay mát.`,
        r`Hệ thống kín (điều khiển có phản hồi): có bộ phận đo đầu ra (thường là cảm biến), đưa tín hiệu phản hồi về để so sánh với giá trị mong muốn rồi tự điều chỉnh. Ví dụ máy điều hoà: cảm biến đo nhiệt độ phòng, khi phòng đã đủ mát thì máy nén giảm hoặc ngừng chạy.`,
      ],
    },
    {
      type: "key",
      title: "Cách nhận ra hệ thống kín",
      text: r`Hỏi: hệ thống có tự đo kết quả của chính nó và tự sửa không? Có, đó là hệ thống kín (bàn là có rơ le nhiệt, bình nóng lạnh tự ngắt khi nước đủ nóng, tủ lạnh). Không, đó là hệ thống mở (quạt bấm số, đèn bàn bật tắt bằng công tắc, máy xay sinh tố).`,
    },
    {
      type: "text",
      text: r`Hệ thống kín giữ kết quả ổn định hơn và tiết kiệm năng lượng hơn, nhưng cấu tạo phức tạp và đắt hơn vì cần thêm cảm biến và bộ so sánh. Hệ thống mở đơn giản, rẻ, phù hợp khi không cần kết quả quá chính xác.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Bàn là điện có núm chỉnh nhiệt độ. Khi mặt bàn là đủ nóng thì đèn tắt, khi nguội bớt đèn lại sáng. Hãy phân tích cấu trúc hệ thống này và cho biết đây là hệ thống mở hay kín.`,
      steps: [
        r`Đầu vào: điện năng từ ổ cắm và nhiệt độ mong muốn người dùng chọn bằng núm vặn.`,
        r`Xử lí: dây đốt nóng biến điện năng thành nhiệt năng, làm nóng đế bàn là.`,
        r`Đầu ra: đế bàn là có nhiệt độ phù hợp với loại vải.`,
        r`Phản hồi: rơ le nhiệt (thanh lưỡng kim) cảm nhận nhiệt độ đế. Đủ nóng thì nó ngắt điện dây đốt nóng, nguội bớt thì đóng điện lại. Đèn báo tắt, sáng theo rơ le.`,
        r`Kết luận: có đo đầu ra và tự điều chỉnh, nên bàn là có rơ le nhiệt là hệ thống kĩ thuật kín.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ thống kĩ thuật của chiếc xe đạp, bộ phận nào làm nhiệm vụ xử lí (truyền và biến đổi chuyển động)?`,
      options: [r`Lực đạp của người.`, r`Bánh sau quay.`, r`Đùi, đĩa, xích và líp.`, r`Yên xe.`],
      answer: 2,
      explain: r`Lực đạp là đầu vào, bánh sau quay là đầu ra. Đùi, đĩa, xích, líp nhận lực đạp và truyền chuyển động tới bánh sau nên là bộ phận xử lí. Yên xe không tham gia truyền chuyển động.`,
    },
    {
      kind: "choice",
      q: r`Hệ thống nào sau đây là hệ thống kĩ thuật kín?`,
      options: [
        r`Đèn bàn bật tắt bằng công tắc.`,
        r`Bình nóng lạnh tự ngắt điện khi nước đạt nhiệt độ đã đặt.`,
        r`Quạt điện chạy ở số 2.`,
        r`Máy xay sinh tố bấm nút giữ.`,
      ],
      answer: 1,
      explain: r`Bình nóng lạnh có bộ phận cảm nhận nhiệt độ nước (đầu ra) và tự ngắt, đóng điện, tức là có phản hồi. Ba thiết bị còn lại chạy theo lệnh người dùng mà không đo lại kết quả.`,
    },
    {
      kind: "choice",
      q: r`Điểm khác nhau cơ bản giữa hệ thống kín và hệ thống mở là`,
      options: [
        r`hệ thống kín có tín hiệu phản hồi từ đầu ra về để điều chỉnh, hệ thống mở thì không.`,
        r`hệ thống kín luôn dùng điện, hệ thống mở dùng sức người.`,
        r`hệ thống kín không có đầu vào.`,
        r`hệ thống mở không có đầu ra.`,
      ],
      answer: 0,
      explain: r`Cả hai loại đều có đầu vào, xử lí, đầu ra và đều có thể dùng điện. Chỉ có hệ thống kín đo lại đầu ra và dùng tín hiệu đó để tự điều chỉnh.`,
    },
    {
      kind: "tf",
      q: r`Máy điều hoà nhiệt độ được đặt ở 26 °C. Máy có cảm biến đo nhiệt độ không khí trong phòng.`,
      statements: [
        {
          text: r`Nhiệt độ 26 °C người dùng chọn là một phần của đầu vào.`,
          answer: true,
          explain: r`Giá trị đặt là thông tin đưa vào hệ thống để bộ điều khiển so sánh với nhiệt độ đo được.`,
        },
        {
          text: r`Cảm biến nhiệt độ giúp tạo ra tín hiệu phản hồi.`,
          answer: true,
          explain: r`Cảm biến đo nhiệt độ phòng (kết quả đầu ra) và gửi về bộ điều khiển. Đó chính là tín hiệu phản hồi.`,
        },
        {
          text: r`Máy điều hoà này là hệ thống kĩ thuật mở.`,
          answer: false,
          explain: r`Máy tự đo nhiệt độ phòng và điều chỉnh máy nén nên là hệ thống kín.`,
        },
        {
          text: r`Khi phòng đã mát hơn 26 °C, máy vẫn chạy hết công suất như lúc đầu.`,
          answer: false,
          explain: r`Khi nhiệt độ đo được đã đạt giá trị đặt, bộ điều khiển giảm hoặc ngừng máy nén. Nhờ vậy máy tiết kiệm điện.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Muốn biến chiếc quạt điện thông thường thành hệ thống kín để tự giữ phòng ở nhiệt độ dễ chịu, cần thêm`,
      options: [
        r`một cánh quạt to hơn.`,
        r`một dây điện dài hơn.`,
        r`một nút bấm có nhiều số hơn.`,
        r`một cảm biến nhiệt độ và mạch so sánh để tự chỉnh tốc độ quạt.`,
      ],
      answer: 3,
      explain: r`Hệ thống kín cần đo kết quả (nhiệt độ phòng) và tự điều chỉnh. Cảm biến nhiệt độ cùng mạch so sánh làm được việc đó. Các thay đổi còn lại không tạo ra phản hồi.`,
    },
  ],
};

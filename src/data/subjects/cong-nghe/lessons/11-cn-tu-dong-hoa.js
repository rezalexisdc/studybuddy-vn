// Công nghệ 11 (Công nghiệp), chương 4: Tự động hoá sản xuất, robot công nghiệp và cách mạng công nghiệp 4.0.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const ROBOT = r`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="40" y="150" width="70" height="16"/>
<rect x="60" y="120" width="30" height="30"/>
<circle cx="75" cy="115" r="8"/>
<path d="M75 115L130 55"/><circle cx="130" cy="55" r="7"/>
<path d="M130 55L200 75"/><circle cx="200" cy="75" r="6"/>
<path d="M200 75L210 100M204 100H216M204 100V112M216 100V112"/>
</g>
<g fill="currentColor">
<text x="116" y="170">đế (gắn cố định)</text>
<text x="2" y="112">khớp</text><text x="138" y="46">khớp</text>
<text x="222" y="110">tay kẹp</text><text x="222" y="124">(cơ cấu chấp hành)</text>
<text x="168" y="58">khâu</text><text x="66" y="80">khâu</text>
</g>
</svg>`;

export default {
  title: "Tự động hoá sản xuất: dây chuyền, robot và cách mạng công nghiệp 4.0",
  goals: [
    r`Nêu được khái niệm tự động hoá sản xuất và lợi ích của nó.`,
    r`Mô tả được cấu tạo chung và ứng dụng của robot công nghiệp, máy CNC, hệ thống sản xuất linh hoạt.`,
    r`Nêu được những thay đổi của sản xuất cơ khí trong cách mạng công nghiệp 4.0.`,
  ],
  blocks: [
    { type: "heading", text: "Tự động hoá là gì?" },
    {
      type: "text",
      text: r`Tự động hoá sản xuất là dùng máy móc, thiết bị điều khiển và máy tính để thay con người thực hiện và điều khiển quá trình sản xuất. Con người chuyển sang việc lập trình, giám sát và bảo trì máy.`,
    },
    {
      type: "list",
      items: [
        r`Năng suất cao: máy làm nhanh, làm liên tục nhiều ca không nghỉ.`,
        r`Chất lượng đồng đều: mỗi sản phẩm làm giống hệt nhau, ít lỗi.`,
        r`An toàn: robot làm thay người ở nơi nóng, độc, nguy hiểm, nặng nhọc.`,
        r`Hạn chế: chi phí đầu tư lớn, cần người có trình độ cao để vận hành, bảo trì; một số công việc giản đơn bị thay thế.`,
      ],
    },

    { type: "heading", text: "Dây chuyền tự động" },
    {
      type: "text",
      text: r`Dây chuyền sản xuất tự động gồm nhiều máy đặt theo thứ tự các nguyên công, nối với nhau bằng băng tải hoặc robot chuyển phôi. Phôi đi vào đầu dây chuyền, sản phẩm ra ở cuối mà gần như không cần người chạm tay vào. Dây chuyền lắp ráp ô tô, dây chuyền đóng chai là các ví dụ quen thuộc.`,
    },

    { type: "heading", text: "Robot công nghiệp" },
    { type: "figure", svg: ROBOT, caption: "Sơ đồ một tay máy robot: các khâu nối với nhau bằng khớp, đầu cuối gắn cơ cấu chấp hành." },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Nhiệm vụ"],
        rows: [
          ["Tay máy", "Gồm các khâu nối với nhau bằng khớp quay hoặc khớp tịnh tiến, đưa đầu robot tới vị trí cần làm việc"],
          ["Cơ cấu chấp hành (bàn kẹp, mỏ hàn, súng sơn...)", "Gắn ở đầu tay máy, trực tiếp làm việc"],
          ["Hệ thống dẫn động", "Động cơ điện, xi lanh khí nén hoặc thuỷ lực làm các khớp chuyển động"],
          ["Cảm biến", "Đo vị trí, lực, hình ảnh..., gửi thông tin về bộ điều khiển"],
          ["Bộ điều khiển", "Máy tính chứa chương trình, điều khiển mọi chuyển động của robot"],
        ],
      },
    },
    {
      type: "text",
      text: r`Robot công nghiệp được dùng để hàn, sơn, lắp ráp, bốc xếp, cấp phôi cho máy. Viết lại chương trình là robot làm được việc khác, nên robot linh hoạt hơn máy chuyên dùng.`,
    },

    { type: "heading", text: "Máy CNC và sản xuất linh hoạt" },
    {
      type: "list",
      items: [
        r`Máy CNC (điều khiển số bằng máy tính): máy tiện, phay... tự di chuyển dao theo chương trình số. Gia công chính xác, lặp lại giống hệt, làm được hình dạng phức tạp; đổi chi tiết chỉ cần đổi chương trình.`,
        r`Hệ thống sản xuất linh hoạt: nhiều máy CNC, robot, băng tải và kho tự động do máy tính trung tâm điều khiển. Có thể chuyển nhanh từ sản phẩm này sang sản phẩm khác, hợp với sản xuất hàng loạt nhỏ và vừa.`,
      ],
    },

    { type: "heading", text: "Các cuộc cách mạng công nghiệp" },
    {
      type: "table",
      table: {
        head: ["Cuộc cách mạng", "Dấu hiệu chính"],
        rows: [
          ["Lần thứ nhất (cuối thế kỉ XVIII)", "Máy hơi nước, cơ khí hoá thay lao động thủ công"],
          ["Lần thứ hai (cuối thế kỉ XIX, đầu thế kỉ XX)", "Điện năng, dây chuyền sản xuất hàng loạt"],
          ["Lần thứ ba (nửa sau thế kỉ XX)", "Điện tử, máy tính, tự động hoá"],
          ["Lần thứ tư (đầu thế kỉ XXI)", "Kết nối số: Internet vạn vật (IoT), trí tuệ nhân tạo (AI), dữ liệu lớn, in 3D"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhà máy thông minh",
      text: r`Trong cách mạng công nghiệp 4.0, máy móc gắn cảm biến và kết nối Internet, gửi dữ liệu về hệ thống phân tích. Nhà máy tự phát hiện máy sắp hỏng để bảo trì trước, tự điều chỉnh sản xuất theo đơn hàng; khách hàng có thể đặt sản phẩm theo ý mình.`,
    },
    {
      type: "example",
      q: r`Một xưởng định mua robot hàn giá 1,2 tỉ đồng. Robot thay được 2 thợ hàn, mỗi người lương và chi phí khoảng 180 triệu đồng/năm; chi phí điện và bảo trì robot khoảng 40 triệu đồng/năm. Sau bao lâu thì tiền tiết kiệm được bù lại tiền mua robot?`,
      steps: [
        r`Tiền trả cho 2 thợ mỗi năm: $2 \times 180 = 360$ triệu đồng.`,
        r`Tiền tiết kiệm mỗi năm: $360 - 40 = 320$ triệu đồng.`,
        r`Đổi 1,2 tỉ đồng $= 1\,200$ triệu đồng.`,
        r`Thời gian hoàn vốn: $1\,200 : 320 = 3{,}75$ năm.`,
        r`Kết luận: sau khoảng 3,75 năm (3 năm 9 tháng) thì hoàn vốn. Ngoài tiền, robot còn cho mối hàn đều và giúp thợ tránh khói hàn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bộ phận nào của robot công nghiệp trực tiếp thực hiện công việc như kẹp phôi, hàn, phun sơn?`,
      options: [r`Bộ điều khiển.`, r`Cảm biến.`, r`Cơ cấu chấp hành gắn ở đầu tay máy.`, r`Đế robot.`],
      answer: 2,
      explain: r`Cơ cấu chấp hành (bàn kẹp, mỏ hàn, súng sơn) gắn ở đầu tay máy là bộ phận làm việc. Bộ điều khiển ra lệnh, cảm biến thu thông tin, đế giữ robot cố định.`,
    },
    {
      kind: "choice",
      q: r`Ưu điểm chính của máy CNC so với máy công cụ điều khiển bằng tay là`,
      options: [
        r`không cần điện.`,
        r`gia công chính xác, lặp lại giống hệt và đổi chi tiết chỉ cần đổi chương trình.`,
        r`giá mua rẻ hơn rất nhiều.`,
        r`không cần người lập trình.`,
      ],
      answer: 1,
      explain: r`Máy CNC chạy theo chương trình số nên chính xác và đồng đều. Bù lại, máy đắt và cần người lập trình, vận hành có trình độ.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về tự động hoá và cách mạng công nghiệp.`,
      statements: [
        {
          text: r`Cách mạng công nghiệp lần thứ nhất gắn với máy hơi nước.`,
          answer: true,
          explain: r`Máy hơi nước (cuối thế kỉ XVIII) mở đầu cơ khí hoá sản xuất.`,
        },
        {
          text: r`Internet vạn vật và trí tuệ nhân tạo là dấu hiệu của cách mạng công nghiệp lần thứ hai.`,
          answer: false,
          explain: r`Lần thứ hai gắn với điện năng và dây chuyền sản xuất hàng loạt. IoT và AI là dấu hiệu của lần thứ tư.`,
        },
        {
          text: r`Hệ thống sản xuất linh hoạt có thể chuyển nhanh từ sản phẩm này sang sản phẩm khác.`,
          answer: true,
          explain: r`Các máy CNC và robot chỉ cần nạp chương trình mới, nên hệ thống đổi sản phẩm nhanh.`,
        },
        {
          text: r`Tự động hoá giúp loại bỏ hoàn toàn nhu cầu về con người trong nhà máy.`,
          answer: false,
          explain: r`Vẫn cần người thiết kế, lập trình, giám sát, bảo trì. Tự động hoá làm thay đổi loại việc chứ không bỏ hết con người.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một dây chuyền đầu tư thêm thiết bị tự động hết 900 triệu đồng, mỗi năm tiết kiệm được 300 triệu đồng. Thời gian hoàn vốn là`,
      options: [r`0,33 năm.`, r`1 200 năm.`, r`6 năm.`, r`3 năm.`],
      answer: 3,
      steps: [r`Thời gian hoàn vốn = vốn đầu tư : tiền tiết kiệm mỗi năm.`, r`$900 : 300 = 3$ năm.`],
    },
    {
      kind: "choice",
      q: r`Công việc nào sau đây phù hợp nhất để giao cho robot công nghiệp?`,
      options: [
        r`Phun sơn vỏ ô tô trong buồng sơn có hơi dung môi độc.`,
        r`Thương lượng giá với khách hàng.`,
        r`Thiết kế mẫu xe mới.`,
        r`Tuyển dụng công nhân.`,
      ],
      answer: 0,
      explain: r`Robot hợp với việc lặp lại, cần đều tay và ở môi trường độc hại. Thương lượng, thiết kế, tuyển dụng cần suy xét của con người.`,
    },
  ],
};

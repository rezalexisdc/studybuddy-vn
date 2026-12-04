// Địa lí 10, chương 1: Các phương pháp biểu hiện đối tượng địa lí trên bản đồ. Số liệu trong bài là số liệu giả định.
const DOTS =
  '<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="12" fill="currentColor">' +
  '<path d="M10 20 L150 12 L160 130 L20 138 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
  '<path d="M170 14 L310 22 L300 136 L176 130 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
  [[40, 40], [60, 55], [85, 45], [110, 60], [50, 80], [75, 90], [100, 85], [125, 100], [45, 110], [90, 115], [130, 40], [70, 120]]
    .map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4"/>')
    .join("") +
  [[200, 50], [250, 80], [280, 110], [220, 105], [270, 45]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4"/>').join("") +
  '<text x="85" y="148" text-anchor="middle">Huyện A</text><text x="240" y="148" text-anchor="middle">Huyện B</text>' +
  "</svg>";

export default {
  title: "Các phương pháp biểu hiện đối tượng địa lí trên bản đồ",
  goals: [
    "Phân biệt được năm phương pháp: kí hiệu, kí hiệu đường chuyển động, chấm điểm, khoanh vùng, bản đồ - biểu đồ.",
    "Biết mỗi phương pháp dùng cho loại đối tượng nào và thể hiện được những gì.",
    "Đọc được số lượng từ bản đồ chấm điểm.",
  ],
  blocks: [
    {
      type: "text",
      text: "Bản đồ không vẽ lại mọi thứ như ảnh chụp. Người làm bản đồ chọn cách thể hiện phù hợp với từng loại đối tượng: đối tượng nằm ở một điểm, chạy theo một đường, rải rác khắp nơi hay chiếm cả một vùng.",
    },
    { type: "heading", text: "Năm phương pháp thường gặp" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Dùng cho đối tượng", "Ví dụ"],
        rows: [
          ["Kí hiệu", "Phân bố theo điểm cụ thể", "Mỏ khoáng sản, nhà máy điện, thủ đô"],
          ["Kí hiệu đường chuyển động", "Di chuyển trong không gian", "Hướng gió, dòng biển, luồng di dân, đường xuất khẩu hàng hoá"],
          ["Chấm điểm", "Phân bố phân tán, lẻ tẻ", "Dân cư nông thôn, đàn gia súc"],
          ["Khoanh vùng", "Chỉ có ở một số vùng nhất định", "Vùng trồng cà phê, vùng cư trú của một dân tộc"],
          ["Bản đồ - biểu đồ", "Giá trị tổng cộng của từng đơn vị lãnh thổ", "Diện tích và sản lượng lúa của từng tỉnh"],
        ],
      },
    },
    {
      type: "list",
      items: [
        "Kí hiệu có ba dạng: hình học (vuông, tròn, tam giác), chữ (Fe là sắt, Au là vàng) và tượng hình (hình cái máy bay, cái cây). Kí hiệu to nhỏ khác nhau cho biết số lượng; màu khác nhau cho biết chất lượng.",
        "Kí hiệu đường chuyển động dùng mũi tên. Hướng mũi tên cho biết hướng đi; mũi tên to hay dày cho biết khối lượng hoặc tốc độ lớn.",
        "Chấm điểm: mỗi chấm có cùng một giá trị. Chỗ nhiều chấm là nơi tập trung, chỗ ít chấm là nơi thưa.",
        "Khoanh vùng: vẽ đường viền hoặc tô màu, kẻ vạch cả vùng có đối tượng.",
        "Bản đồ - biểu đồ: đặt một biểu đồ (cột, tròn) vào mỗi đơn vị hành chính để so sánh các đơn vị.",
      ],
    },
    {
      type: "key",
      title: "Cách chọn nhanh",
      text: "Ở một điểm: kí hiệu. Đang di chuyển: đường chuyển động. Rải rác: chấm điểm. Chiếm một vùng: khoanh vùng. Số liệu theo tỉnh, theo nước: bản đồ - biểu đồ.",
    },
    { type: "heading", text: "Đọc bản đồ chấm điểm" },
    {
      type: "example",
      q: "Trên bản đồ phân bố dân cư nông thôn, mỗi chấm ứng với 2 000 người (số liệu giả định). Huyện A có 12 chấm, huyện B có 5 chấm (xem hình). Tính số dân nông thôn mỗi huyện và cho biết huyện nào đông dân hơn.",
      figure: DOTS,
      steps: [
        "Mỗi chấm có cùng giá trị: 2 000 người.",
        "Huyện A: 12 × 2 000 = 24 000 người.",
        "Huyện B: 5 × 2 000 = 10 000 người.",
        "Huyện A có nhiều dân nông thôn hơn, gấp 24 000 : 10 000 = 2,4 lần huyện B.",
      ],
    },
    {
      type: "example",
      q: "Cần thể hiện trên cùng một bản đồ: (1) các nhà máy thuỷ điện, (2) hướng gió mùa mùa đông, (3) vùng trồng chè. Chọn phương pháp cho từng đối tượng.",
      steps: [
        "Nhà máy thuỷ điện nằm ở những điểm cụ thể, nên dùng phương pháp kí hiệu.",
        "Gió là đối tượng di chuyển, nên dùng kí hiệu đường chuyển động (mũi tên).",
        "Chè chỉ trồng ở một số vùng, nên dùng phương pháp khoanh vùng.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Để thể hiện các luồng di cư từ nông thôn ra thành phố, nên dùng phương pháp nào?",
      options: ["Chấm điểm.", "Khoanh vùng.", "Bản đồ - biểu đồ.", "Kí hiệu đường chuyển động."],
      answer: 3,
      explain: "Luồng di cư là sự di chuyển của người từ nơi này tới nơi khác, nên dùng mũi tên của phương pháp kí hiệu đường chuyển động.",
    },
    {
      kind: "choice",
      q: "Trên bản đồ, kí hiệu hình tròn của các nhà máy nhiệt điện có kích thước khác nhau. Kích thước đó cho biết điều gì?",
      options: [
        "Công suất (quy mô) của nhà máy.",
        "Năm xây dựng nhà máy.",
        "Loại nhiên liệu nhà máy dùng.",
        "Hướng truyền tải điện.",
      ],
      answer: 0,
      explain: "Kí hiệu to nhỏ khác nhau thể hiện số lượng, quy mô của đối tượng. Loại nhiên liệu (chất lượng) thường thể hiện bằng màu hoặc hình dạng.",
    },
    {
      kind: "short",
      q: "Trên một bản đồ chấm điểm, mỗi chấm ứng với 500 con bò (số liệu giả định). Một xã có 46 chấm. Xã đó có bao nhiêu nghìn con bò? (Ghi số nghìn con.)",
      answer: "23",
      steps: ["Số bò = số chấm × giá trị một chấm.", "46 × 500 = 23 000 con.", "Đổi ra nghìn con: 23."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về các phương pháp biểu hiện trên bản đồ.",
      statements: [
        {
          text: "Phương pháp chấm điểm thích hợp để thể hiện vị trí các mỏ than.",
          answer: false,
          explain: "Mỏ than nằm ở những điểm cụ thể, nên dùng phương pháp kí hiệu. Chấm điểm dành cho đối tượng phân bố rải rác như dân cư nông thôn.",
        },
        {
          text: "Phương pháp bản đồ - biểu đồ dùng để so sánh giá trị tổng cộng giữa các đơn vị lãnh thổ.",
          answer: true,
          explain: "Mỗi tỉnh hoặc mỗi nước được đặt một biểu đồ, nên dễ so sánh giữa các đơn vị.",
        },
        {
          text: "Phương pháp khoanh vùng có thể dùng để thể hiện vùng phân bố của một loài cây trồng.",
          answer: true,
          explain: "Loài cây trồng chỉ có ở một số vùng nhất định, nên khoanh vùng là phù hợp.",
        },
        {
          text: "Trong phương pháp kí hiệu đường chuyển động, mũi tên càng mảnh thì khối lượng di chuyển càng lớn.",
          answer: false,
          explain: "Ngược lại: mũi tên càng to, càng dày thì khối lượng hoặc tốc độ di chuyển càng lớn.",
        },
      ],
    },
  ],
};

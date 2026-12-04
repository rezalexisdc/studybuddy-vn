// Địa lí 10, chương 1: Sử dụng bản đồ, GPS và bản đồ số. Số liệu trong bài là số liệu giả định.
export default {
  title: "Sử dụng bản đồ, GPS và bản đồ số",
  goals: [
    "Nêu được các bước sử dụng bản đồ trong học tập và đời sống.",
    "Tính được khoảng cách thực tế từ khoảng cách trên bản đồ và ngược lại, dựa vào tỉ lệ bản đồ.",
    "Trình bày được nguyên lí cơ bản của GPS và những tiện ích của bản đồ số.",
  ],
  blocks: [
    { type: "heading", text: "Các bước đọc một bản đồ" },
    {
      type: "list",
      items: [
        "Chọn bản đồ phù hợp với mục đích. Muốn tìm hiểu khí hậu thì mở bản đồ khí hậu, không mở bản đồ hành chính.",
        "Đọc tên bản đồ và bảng chú giải để biết mỗi kí hiệu, mỗi màu có nghĩa gì.",
        "Xem tỉ lệ bản đồ để biết bản đồ thu nhỏ bao nhiêu lần so với thực tế.",
        "Xác định phương hướng: nếu bản đồ có lưới kinh, vĩ tuyến thì dựa vào lưới; nếu không thì quy ước phía trên là hướng bắc.",
        "Tìm mối liên hệ giữa các đối tượng, ví dụ vì sao thành phố lớn hay nằm ven sông, ven biển.",
      ],
    },
    {
      type: "key",
      title: "Tỉ lệ bản đồ",
      text: "Tỉ lệ 1 : 100 000 nghĩa là 1 cm trên bản đồ ứng với 100 000 cm = 1 km ngoài thực tế. Khoảng cách thực tế = khoảng cách trên bản đồ × mẫu số tỉ lệ. Mẫu số càng nhỏ thì tỉ lệ càng lớn và bản đồ càng chi tiết.",
    },
    {
      type: "example",
      q: "Trên bản đồ tỉ lệ 1 : 50 000, khoảng cách giữa trường học và nhà bạn Nam đo được 6,4 cm. Tính khoảng cách thực tế bằng km.",
      steps: [
        "Khoảng cách thực tế = 6,4 × 50 000 = 320 000 cm.",
        "Đổi đơn vị: 1 km = 100 000 cm.",
        "320 000 : 100 000 = 3,2 km.",
        "Đáp số: 3,2 km.",
      ],
    },
    {
      type: "example",
      q: "Hai thị trấn cách nhau 15 km ngoài thực tế. Trên bản đồ tỉ lệ 1 : 200 000, khoảng cách đó dài bao nhiêu cm?",
      steps: [
        "Đổi 15 km = 15 × 100 000 = 1 500 000 cm.",
        "Khoảng cách trên bản đồ = khoảng cách thực tế : mẫu số tỉ lệ.",
        "1 500 000 : 200 000 = 7,5 cm.",
        "Đáp số: 7,5 cm.",
      ],
    },
    { type: "heading", text: "GPS: hệ thống định vị toàn cầu" },
    {
      type: "text",
      text: "GPS gồm ba phần: các vệ tinh bay quanh Trái Đất, các trạm điều khiển dưới mặt đất và thiết bị thu (điện thoại, máy định vị). Thiết bị thu nhận tín hiệu từ nhiều vệ tinh cùng lúc, đo khoảng cách tới từng vệ tinh rồi tính ra vị trí của mình: kinh độ, vĩ độ và độ cao.",
    },
    {
      type: "list",
      items: [
        "Cần tín hiệu từ ít nhất bốn vệ tinh để xác định vị trí chính xác. Trong hầm, nhà kín, giữa các toà nhà cao, tín hiệu yếu nên định vị dễ sai.",
        "Ứng dụng: dẫn đường cho người và xe, theo dõi xe chở hàng, gọi xe công nghệ, cứu hộ, đo đạc, nghiên cứu chuyển động của vỏ Trái Đất.",
      ],
    },
    { type: "heading", text: "Bản đồ số" },
    {
      type: "text",
      text: "Bản đồ số là bản đồ lưu dưới dạng dữ liệu số, xem trên máy tính hoặc điện thoại. Có thể phóng to, thu nhỏ, bật tắt từng lớp thông tin, tìm đường, xem tình trạng giao thông và cập nhật liên tục. Kết hợp với GPS, bản đồ số cho biết ta đang ở đâu và nên đi đường nào.",
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: "GPS trả lời câu hỏi \"tôi đang ở đâu\". Bản đồ số trả lời \"xung quanh có gì, đi đường nào\". Hai thứ dùng cùng nhau trong các ứng dụng dẫn đường.",
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Trên bản đồ tỉ lệ 1 : 250 000, khoảng cách giữa hai thành phố là 4,8 cm. Khoảng cách thực tế là bao nhiêu km?",
      answer: "12",
      steps: ["Khoảng cách thực tế = 4,8 × 250 000 = 1 200 000 cm.", "Đổi: 1 200 000 : 100 000 = 12 km.", "Đáp số: 12 km."],
    },
    {
      kind: "short",
      q: "Hai điểm cách nhau 85 km ngoài thực tế. Trên bản đồ tỉ lệ 1 : 1 000 000, khoảng cách đó dài bao nhiêu cm? (Ghi số thập phân với dấu phẩy.)",
      answer: "8,5",
      steps: ["Đổi 85 km = 8 500 000 cm.", "Khoảng cách trên bản đồ = 8 500 000 : 1 000 000 = 8,5 cm.", "Đáp số: 8,5 cm."],
    },
    {
      kind: "choice",
      q: "Bản đồ nào sau đây có tỉ lệ lớn nhất (thể hiện chi tiết nhất)?",
      options: ["1 : 1 000 000", "1 : 250 000", "1 : 10 000", "1 : 500 000"],
      answer: 2,
      explain: "Mẫu số càng nhỏ thì tỉ lệ càng lớn. 1 : 10 000 có mẫu số nhỏ nhất: 1 cm chỉ ứng với 100 m ngoài thực tế, nên vẽ được nhiều chi tiết nhất.",
    },
    {
      kind: "choice",
      q: "Thiết bị GPS xác định được vị trí của mình là nhờ",
      options: [
        "đo khoảng cách tới các trạm phát sóng truyền hình.",
        "nhận tín hiệu từ nhiều vệ tinh và tính khoảng cách tới chúng.",
        "dùng la bàn để xác định hướng bắc.",
        "đo độ cao của Mặt Trời lúc giữa trưa.",
      ],
      answer: 1,
      explain: "Thiết bị thu nhận tín hiệu từ ít nhất bốn vệ tinh, đo khoảng cách tới từng vệ tinh rồi tính ra kinh độ, vĩ độ, độ cao của mình.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về bản đồ, GPS và bản đồ số.",
      statements: [
        {
          text: "Trên bản đồ tỉ lệ 1 : 20 000, 1 cm trên bản đồ ứng với 200 m ngoài thực tế.",
          answer: true,
          steps: ["1 cm × 20 000 = 20 000 cm.", "20 000 cm = 200 m.", "Nhận định đúng."],
        },
        {
          text: "Nếu bản đồ không có lưới kinh, vĩ tuyến thì quy ước phía trên bản đồ là hướng nam.",
          answer: false,
          explain: "Quy ước phía trên bản đồ là hướng bắc, phía dưới là hướng nam.",
        },
        {
          text: "Bản đồ số có thể cập nhật thông tin giao thông gần như tức thời.",
          answer: true,
          explain: "Bản đồ số là dữ liệu số, nhận thông tin mới qua mạng nên cập nhật được liên tục.",
        },
        {
          text: "Khi đi trong đường hầm dài, GPS trên điện thoại luôn định vị chính xác như ngoài trời.",
          answer: false,
          explain: "Trong hầm, tín hiệu vệ tinh bị che chắn, nên định vị dễ mất hoặc sai.",
        },
      ],
    },
  ],
};

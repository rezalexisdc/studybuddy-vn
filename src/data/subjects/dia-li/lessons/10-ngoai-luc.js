// Địa lí 10, chương 3: Ngoại lực và tác động đến địa hình. Số liệu tốc độ trong bài là số liệu giả định.
export default {
  title: "Ngoại lực và tác động đến địa hình",
  goals: [
    "Nêu được khái niệm và nguồn năng lượng của ngoại lực.",
    "Trình bày được bốn quá trình ngoại lực: phong hoá, bóc mòn, vận chuyển, bồi tụ.",
    "Nhận ra được các dạng địa hình do từng quá trình tạo ra.",
  ],
  blocks: [
    { type: "heading", text: "Ngoại lực là gì?" },
    {
      type: "text",
      text: "Ngoại lực là lực sinh ra ở bên ngoài, trên bề mặt Trái Đất. Nguồn năng lượng chủ yếu của nó là bức xạ Mặt Trời. Các tác nhân ngoại lực gồm: sự thay đổi nhiệt độ, nước chảy, gió, sóng biển, băng hà, sinh vật và con người.",
    },
    {
      type: "key",
      title: "Nội lực và ngoại lực",
      text: "Nội lực làm bề mặt Trái Đất gồ ghề hơn. Ngoại lực phá huỷ chỗ cao, đem vật liệu lấp chỗ trũng, nên có xu hướng san bằng địa hình. Mọi dạng địa hình đều là kết quả của cả hai lực cùng tác động.",
    },
    { type: "heading", text: "Phong hoá: đá bị phá huỷ tại chỗ" },
    {
      type: "list",
      items: [
        "Phong hoá lí học: đá bị vỡ vụn nhưng không đổi thành phần hoá học. Nguyên nhân: nhiệt độ thay đổi đột ngột làm đá co giãn, nước đóng băng trong khe nứt, rễ cây chèn vào. Mạnh nhất ở hoang mạc và vùng lạnh.",
        "Phong hoá hoá học: thành phần hoá học của đá bị thay đổi do nước, khí và chất hoà tan. Ví dụ nước hoà tan đá vôi tạo ra hang động, địa hình cac-xtơ. Mạnh nhất ở vùng nóng ẩm.",
        "Phong hoá sinh học: do sinh vật làm đá vỡ vụn hoặc biến đổi thành phần (rễ cây, vi khuẩn, nấm).",
      ],
    },
    { type: "heading", text: "Bóc mòn, vận chuyển, bồi tụ" },
    {
      type: "table",
      table: {
        head: ["Quá trình", "Hoạt động", "Địa hình tạo ra"],
        rows: [
          ["Bóc mòn", "Nước chảy, gió, sóng, băng hà cuốn vật liệu khỏi vị trí ban đầu", "Rãnh xói, khe, thung lũng sông (xâm thực); nấm đá, hố trũng (thổi mòn); hàm ếch sóng vỗ, vách biển (mài mòn)"],
          ["Vận chuyển", "Mang vật liệu đi xa", "Vật nhẹ đi xa, vật nặng lăn trên mặt đất hoặc đáy sông"],
          ["Bồi tụ", "Vật liệu tích tụ lại khi lực vận chuyển yếu đi", "Đồng bằng phù sa, châu thổ (do sông); cồn cát (do gió); bãi biển (do sóng)"],
        ],
      },
    },
    {
      type: "example",
      q: "Một châu thổ được phù sa bồi đắp và tiến ra biển trung bình 60 m mỗi năm. Sau 50 năm, châu thổ lấn ra biển thêm bao nhiêu km?",
      steps: [
        "Quãng đường lấn ra = 60 × 50 = 3 000 m.",
        "Đổi đơn vị: 3 000 m = 3 km.",
        "Đáp số: 3 km. Đây là kết quả của quá trình bồi tụ do sông.",
      ],
    },
    {
      type: "example",
      q: "Ở vùng núi đá vôi Hà Giang, Ninh Bình có nhiều hang động. Hãy giải thích hang động được hình thành như thế nào.",
      steps: [
        "Nước mưa hoà tan một ít khí các-bô-níc (CO₂) trong không khí và trong đất, trở thành nước có tính axit yếu.",
        "Nước này thấm qua khe nứt của đá vôi và hoà tan đá vôi. Đây là phong hoá hoá học.",
        "Qua thời gian rất dài, khe nứt mở rộng dần thành hang, thành sông ngầm.",
        "Nước nhỏ giọt từ trần hang để lại đá vôi kết tủa, tạo thạch nhũ và măng đá.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nguồn năng lượng chủ yếu sinh ra ngoại lực là",
      options: [
        "sự phân huỷ chất phóng xạ.",
        "các phản ứng hoá học trong lòng đất.",
        "năng lượng bức xạ Mặt Trời.",
        "sự dịch chuyển vật chất trong manti.",
      ],
      answer: 2,
      explain: "Bức xạ Mặt Trời làm không khí nóng lên sinh ra gió, làm nước bốc hơi rồi mưa xuống tạo dòng chảy. Ba phương án còn lại là nguồn năng lượng của nội lực.",
    },
    {
      kind: "choice",
      q: "Dạng địa hình nào sau đây là kết quả của quá trình bồi tụ?",
      options: ["Hàm ếch sóng vỗ.", "Nấm đá.", "Rãnh xói trên sườn đồi.", "Đồng bằng châu thổ."],
      answer: 3,
      explain: "Châu thổ hình thành khi sông chảy ra biển, tốc độ dòng chảy giảm, phù sa lắng đọng lại. Ba dạng còn lại do bóc mòn.",
    },
    {
      kind: "short",
      q: "Một bãi bồi ở cửa sông tiến ra biển trung bình 80 m mỗi năm. Sau 25 năm, bãi bồi tiến ra biển thêm bao nhiêu km?",
      answer: "2",
      steps: ["Quãng đường = 80 × 25 = 2 000 m.", "Đổi: 2 000 m = 2 km.", "Đáp số: 2 km."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về ngoại lực.",
      statements: [
        {
          text: "Phong hoá lí học làm đá vỡ vụn nhưng không làm thay đổi thành phần hoá học của đá.",
          answer: true,
          explain: "Đá chỉ bị nứt vỡ thành mảnh nhỏ, thành phần khoáng vật vẫn như cũ.",
        },
        {
          text: "Phong hoá hoá học diễn ra mạnh nhất ở vùng khô và lạnh.",
          answer: false,
          explain: "Phong hoá hoá học cần nhiều nước và nhiệt độ cao, nên mạnh nhất ở vùng nóng ẩm như vùng nhiệt đới.",
        },
        {
          text: "Gió là tác nhân chính tạo ra cồn cát ở hoang mạc và ven biển.",
          answer: true,
          explain: "Gió thổi cát đi rồi tích tụ lại khi gặp vật cản hoặc khi gió yếu đi, tạo cồn cát.",
        },
        {
          text: "Ngoại lực có xu hướng làm địa hình ngày càng cao và dốc hơn.",
          answer: false,
          explain: "Ngoại lực phá huỷ chỗ cao, lấp đầy chỗ trũng, nên có xu hướng san bằng địa hình.",
        },
      ],
    },
  ],
};

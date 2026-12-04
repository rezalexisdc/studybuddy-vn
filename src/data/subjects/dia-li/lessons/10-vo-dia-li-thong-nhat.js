// Địa lí 10, chương 7: Vỏ địa lí, quy luật thống nhất và hoàn chỉnh. Số liệu trong các bài tính là số liệu giả định.
export default {
  title: "Vỏ địa lí, quy luật thống nhất và hoàn chỉnh",
  goals: [
    "Nêu được khái niệm, giới hạn của vỏ địa lí và phân biệt được vỏ địa lí với vỏ Trái Đất.",
    "Trình bày được khái niệm, biểu hiện và ý nghĩa của quy luật thống nhất và hoàn chỉnh.",
    "Vận dụng được quy luật để giải thích hậu quả của một tác động vào tự nhiên.",
  ],
  blocks: [
    { type: "heading", text: "Vỏ địa lí" },
    {
      type: "text",
      text: "Vỏ địa lí (còn gọi là vỏ cảnh quan) là lớp vỏ của Trái Đất, nơi các quyển gặp nhau, xâm nhập vào nhau và tác động lẫn nhau: phần dưới của khí quyển, thuỷ quyển, phần trên của thạch quyển, thổ nhưỡng quyển và sinh quyển.",
    },
    {
      type: "list",
      items: [
        "Giới hạn phía trên: phía dưới lớp ô-dôn của khí quyển.",
        "Giới hạn phía dưới: ở đại dương tới đáy vực thẳm đại dương; ở lục địa xuống hết lớp vỏ phong hoá.",
        "Chiều dày khoảng 30 - 35 km.",
      ],
    },
    {
      type: "key",
      title: "Vỏ địa lí khác vỏ Trái Đất",
      text: "Vỏ Trái Đất chỉ là lớp đá rắn ngoài cùng (dày 5 - 70 km). Vỏ địa lí gồm cả không khí, nước, đất, sinh vật và phần trên của lớp đá, nơi chúng cùng tác động lẫn nhau.",
    },
    { type: "heading", text: "Quy luật thống nhất và hoàn chỉnh" },
    {
      type: "text",
      text: "Quy luật thống nhất và hoàn chỉnh là quy luật về mối quan hệ quy định lẫn nhau giữa các thành phần của vỏ địa lí. Các thành phần (địa hình, khí hậu, nước, đất, sinh vật) không tồn tại riêng lẻ mà luôn gắn bó với nhau. Nguyên nhân là chúng cùng chịu tác động của nội lực và ngoại lực, và luôn trao đổi vật chất, năng lượng với nhau.",
    },
    {
      type: "key",
      title: "Biểu hiện",
      text: "Khi một thành phần thay đổi thì các thành phần khác cũng thay đổi theo, và cả lãnh thổ thay đổi. Ví dụ khí hậu trở nên khô hơn thì sông ít nước, thực vật thưa đi, đất bị xói mòn và thoái hoá.",
    },
    {
      type: "example",
      q: "Một vùng thượng nguồn bị chặt phá gần hết rừng. Dùng quy luật thống nhất và hoàn chỉnh, hãy chỉ ra các thành phần tự nhiên khác thay đổi ra sao.",
      steps: [
        "Thành phần thay đổi đầu tiên: sinh vật (mất lớp phủ thực vật).",
        "Đất: không còn tán và rễ cây che chắn, mưa xối thẳng xuống làm đất bị xói mòn, bạc màu.",
        "Nước: nước mưa chảy tràn nhanh, ít thấm xuống, nên mùa mưa lũ lên nhanh và lớn, mùa khô sông cạn kiệt, nước ngầm hạ thấp.",
        "Khí hậu tại chỗ: không còn rừng điều hoà, nhiệt độ ngày đêm chênh lệch lớn hơn, không khí khô hơn.",
        "Địa hình: sườn núi bị xói lở, sạt lở; phù sa bồi lấp lòng sông, hồ ở hạ lưu.",
        "Kết luận: chỉ tác động vào một thành phần nhưng cả vùng tự nhiên thay đổi. Vì vậy trước khi khai thác cần nghiên cứu kĩ toàn bộ lãnh thổ.",
      ],
    },
    {
      type: "example",
      q: "Một tỉnh có diện tích tự nhiên 1 500 nghìn ha. Năm 2000 có 600 nghìn ha rừng; sau khi phá rừng làm nương rẫy, năm 2020 còn 450 nghìn ha. Tính độ che phủ rừng hai năm và cho biết giảm bao nhiêu điểm phần trăm.",
      steps: [
        "Độ che phủ rừng = diện tích rừng : diện tích tự nhiên × 100.",
        "Năm 2000: 600 : 1 500 × 100 = 40%.",
        "Năm 2020: 450 : 1 500 × 100 = 30%.",
        "Độ che phủ giảm 40 − 30 = 10 điểm phần trăm.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Một huyện có diện tích tự nhiên 1 200 nghìn ha, trong đó rừng là 540 nghìn ha. Độ che phủ rừng của huyện là bao nhiêu phần trăm?",
      answer: "45",
      steps: ["Độ che phủ = 540 : 1 200 × 100.", "= 45%.", "Đáp số: 45."],
    },
    {
      kind: "choice",
      q: "Chiều dày của vỏ địa lí vào khoảng",
      options: ["5 - 10 km.", "100 km.", "30 - 35 km.", "2 900 km."],
      answer: 2,
      explain: "Vỏ địa lí dày khoảng 30 - 35 km, từ phía dưới lớp ô-dôn tới đáy vực thẳm đại dương (ở lục địa tới hết lớp vỏ phong hoá).",
    },
    {
      kind: "choice",
      q: "Hiện tượng nào sau đây thể hiện rõ nhất quy luật thống nhất và hoàn chỉnh của vỏ địa lí?",
      options: [
        "Nhiệt độ giảm dần từ xích đạo về hai cực.",
        "Ngày và đêm luân phiên nhau.",
        "Càng lên núi cao không khí càng loãng.",
        "Phá rừng đầu nguồn làm đất xói mòn, lũ ở hạ lưu tăng.",
      ],
      answer: 3,
      explain: "Một thành phần (sinh vật) thay đổi kéo theo đất, nước, địa hình thay đổi. Phương án đầu là biểu hiện của quy luật địa đới, hai phương án giữa không nói về mối quan hệ giữa các thành phần.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về vỏ địa lí và quy luật thống nhất, hoàn chỉnh.",
      statements: [
        {
          text: "Vỏ địa lí và vỏ Trái Đất là một.",
          answer: false,
          explain: "Vỏ Trái Đất chỉ là lớp đá rắn. Vỏ địa lí gồm cả khí quyển phần dưới, thuỷ quyển, thổ nhưỡng quyển, sinh quyển và phần trên của thạch quyển.",
        },
        {
          text: "Ở lục địa, giới hạn dưới của vỏ địa lí là đáy của lớp vỏ phong hoá.",
          answer: true,
          explain: "Dưới lớp vỏ phong hoá, đá không còn tác động qua lại với không khí, nước và sinh vật.",
        },
        {
          text: "Khi khí hậu một vùng khô hạn hơn, sông ngòi, đất và sinh vật vùng đó cũng thay đổi theo.",
          answer: true,
          explain: "Đây chính là biểu hiện của quy luật: một thành phần đổi, các thành phần khác đổi theo.",
        },
        {
          text: "Theo quy luật này, có thể khai thác một thành phần tự nhiên mà không cần quan tâm đến các thành phần khác.",
          answer: false,
          explain: "Ngược lại: vì các thành phần gắn bó với nhau, trước khi tác động vào một thành phần phải nghiên cứu kĩ ảnh hưởng tới cả lãnh thổ.",
        },
      ],
    },
  ],
};

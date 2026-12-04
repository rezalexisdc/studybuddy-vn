// Địa lí 10, chương 5: Nước biển và đại dương. Số liệu trong các bài tính là số liệu giả định.
export default {
  title: "Nước biển và đại dương",
  goals: [
    "Trình bày được sự thay đổi nhiệt độ và độ muối của nước biển.",
    "Giải thích được nguyên nhân của sóng biển và thuỷ triều; biết khi nào có triều cường, triều kém.",
    "Trình bày được quy luật chung của các dòng biển nóng, lạnh và vai trò của biển với đời sống.",
  ],
  blocks: [
    { type: "heading", text: "Nhiệt độ và độ muối" },
    {
      type: "list",
      items: [
        "Nhiệt độ nước biển trên bề mặt giảm dần từ xích đạo về hai cực. Càng xuống sâu, nhiệt độ càng giảm; ở đáy đại dương sâu nước rất lạnh.",
        "Độ muối là lượng muối hoà tan trong 1 kg nước biển, tính bằng phần nghìn (‰). Độ muối trung bình của đại dương khoảng 35‰.",
        "Độ muối cao nhất ở vùng chí tuyến: nắng nóng, bốc hơi mạnh mà mưa ít. Vùng xích đạo mưa nhiều nên độ muối thấp hơn một chút. Vùng cực có băng tan nên độ muối thấp nhất.",
        "Biển kín, nóng, ít sông đổ vào (như Biển Đỏ) có độ muối rất cao. Nơi nhiều sông lớn đổ vào thì độ muối thấp.",
      ],
    },
    {
      type: "example",
      q: "Một hồ nuôi chứa 2 tấn nước biển có độ muối 36‰. Nếu cho nước bốc hơi hết, thu được bao nhiêu kg muối?",
      steps: [
        "Độ muối 36‰ nghĩa là trong 1 000 g nước biển có 36 g muối, tức 1 kg nước biển có 36 g muối.",
        "Đổi 2 tấn = 2 000 kg.",
        "Lượng muối: 2 000 × 36 = 72 000 g.",
        "Đổi ra kg: 72 kg.",
      ],
    },
    { type: "heading", text: "Sóng biển" },
    {
      type: "text",
      text: "Sóng biển là sự dao động của nước biển theo chiều thẳng đứng: các hạt nước chủ yếu chuyển động lên xuống tại chỗ, chỉ có hình dạng sóng chạy đi. Nguyên nhân chủ yếu là gió; gió càng mạnh sóng càng lớn. Sóng thần là sóng rất lớn, chủ yếu do động đất, núi lửa phun ngầm dưới đáy biển gây ra.",
    },
    { type: "heading", text: "Thuỷ triều" },
    {
      type: "text",
      text: "Thuỷ triều là hiện tượng nước biển dâng lên, hạ xuống theo chu kì, do sức hút của Mặt Trăng và Mặt Trời. Mặt Trăng ở gần Trái Đất hơn nhiều nên sức hút của nó gây thuỷ triều mạnh hơn Mặt Trời.",
    },
    {
      type: "key",
      title: "Triều cường và triều kém",
      text: "Mặt Trăng, Mặt Trời và Trái Đất thẳng hàng (ngày trăng tròn và ngày không trăng, khoảng ngày 15 và ngày 1 âm lịch): hai sức hút cộng lại, thuỷ triều lớn nhất (triều cường). Ba thiên thể vuông góc với nhau (trăng thượng huyền và hạ huyền, khoảng ngày 7 - 8 và 22 - 23 âm lịch): thuỷ triều nhỏ nhất (triều kém).",
    },
    { type: "heading", text: "Dòng biển" },
    {
      type: "list",
      items: [
        "Dòng biển là những dòng nước chảy trong biển và đại dương như những dòng sông. Nguyên nhân chính là các loại gió thổi thường xuyên (Tín phong, gió Tây ôn đới).",
        "Dòng biển nóng thường bắt nguồn từ hai bên xích đạo, chảy về hướng tây, gặp lục địa thì chuyển hướng chảy về phía cực.",
        "Dòng biển lạnh thường bắt nguồn từ khoảng vĩ độ 30° - 40°, chảy về phía xích đạo, dọc theo bờ tây các lục địa.",
        "Ở vùng vĩ độ thấp, các dòng biển tạo thành vòng hoàn lưu: bán cầu Bắc chảy theo chiều kim đồng hồ, bán cầu Nam ngược chiều kim đồng hồ.",
        "Ở vùng có gió mùa (như bắc Ấn Độ Dương), dòng biển đổi chiều theo mùa.",
        "Dòng biển nóng làm khí hậu ven bờ ấm và ẩm hơn; dòng biển lạnh làm ven bờ lạnh và khô hơn.",
      ],
    },
    {
      type: "example",
      q: "Ven bờ tây Nam Mỹ (khu vực Pê-ru, Chi-lê) có dòng biển lạnh chảy qua. Hãy giải thích vì sao nơi đây có hoang mạc ngay sát biển.",
      steps: [
        "Dòng biển lạnh làm lớp không khí sát mặt biển lạnh và nặng.",
        "Không khí lạnh ở dưới, ấm ở trên nên khó bốc lên cao để tạo mây, mưa.",
        "Vùng này lại nằm gần áp cao cận chí tuyến, không khí đi xuống nên càng ít mưa.",
        "Kết quả: ven biển rất khô, hình thành hoang mạc dù nằm sát đại dương.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Lấy 250 g nước biển đem làm bay hơi hết thì thu được 8,75 g muối. Độ muối của mẫu nước biển này là bao nhiêu ‰?",
      answer: "35",
      steps: [
        "Độ muối = lượng muối : lượng nước biển × 1 000 (‰).",
        "8,75 : 250 × 1 000 = 35.",
        "Đáp số: 35‰.",
      ],
    },
    {
      kind: "short",
      q: "Một ruộng muối chứa 3 tấn nước biển có độ muối 33‰. Khi nước bốc hơi hết thì thu được bao nhiêu kg muối?",
      answer: "99",
      steps: ["Đổi 3 tấn = 3 000 kg.", "Mỗi kg nước biển có 33 g muối, nên lượng muối là 3 000 × 33 = 99 000 g.", "Đổi ra kg: 99 kg."],
    },
    {
      kind: "choice",
      q: "Triều cường thường xảy ra vào những ngày nào trong tháng âm lịch?",
      options: [
        "Ngày 7 - 8 và ngày 22 - 23.",
        "Chỉ vào ngày 10 và ngày 20.",
        "Ngày 1 và ngày 15.",
        "Bất kì ngày nào có gió mạnh.",
      ],
      answer: 2,
      explain: "Ngày 1 (không trăng) và ngày 15 (trăng tròn), Mặt Trăng, Mặt Trời và Trái Đất nằm thẳng hàng, sức hút cộng lại nên thuỷ triều lớn nhất.",
    },
    {
      kind: "choice",
      q: "Vùng biển nào thường có độ muối bề mặt cao nhất trong các vùng sau?",
      options: ["Vùng gần cực.", "Vùng xích đạo.", "Vùng cửa các sông lớn.", "Vùng chí tuyến."],
      answer: 3,
      explain: "Vùng chí tuyến ít mưa, nắng nóng, bốc hơi mạnh nên độ muối cao nhất. Xích đạo mưa nhiều, gần cực và cửa sông có nhiều nước ngọt nên độ muối thấp hơn.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về nước biển và đại dương.",
      statements: [
        {
          text: "Nguyên nhân chủ yếu sinh ra sóng biển là gió.",
          answer: true,
          explain: "Gió thổi trên mặt biển làm nước dao động; gió càng mạnh, sóng càng lớn.",
        },
        {
          text: "Sức hút của Mặt Trời gây thuỷ triều mạnh hơn sức hút của Mặt Trăng.",
          answer: false,
          explain: "Mặt Trăng ở gần Trái Đất hơn nhiều, nên tuy nhỏ hơn Mặt Trời, sức hút gây thuỷ triều của Mặt Trăng vẫn lớn hơn.",
        },
        {
          text: "Dòng biển lạnh thường chảy dọc bờ tây các lục địa, về phía xích đạo.",
          answer: true,
          explain: "Các dòng biển lạnh bắt nguồn ở khoảng vĩ độ 30° - 40°, chảy dọc bờ tây các lục địa về phía xích đạo.",
        },
        {
          text: "Ven bờ có dòng biển nóng chảy qua thường có khí hậu khô hạn, ít mưa.",
          answer: false,
          explain: "Dòng biển nóng làm không khí ven bờ ấm và ẩm, dễ bốc lên, nên thường mưa nhiều.",
        },
      ],
    },
  ],
};

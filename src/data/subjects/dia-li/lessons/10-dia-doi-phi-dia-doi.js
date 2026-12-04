// Địa lí 10, chương 7: Quy luật địa đới và phi địa đới. Số liệu nhiệt độ trong các bài tính là số liệu giả định.
export default {
  title: "Quy luật địa đới và phi địa đới",
  goals: [
    "Nêu được khái niệm, nguyên nhân và các biểu hiện của quy luật địa đới.",
    "Nêu được khái niệm, nguyên nhân và các biểu hiện của quy luật phi địa đới: quy luật đai cao và quy luật địa ô.",
    "Vận dụng được hai quy luật để giải thích sự khác nhau của tự nhiên giữa các nơi.",
  ],
  blocks: [
    { type: "heading", text: "Quy luật địa đới" },
    {
      type: "text",
      text: "Quy luật địa đới là sự thay đổi có quy luật của các thành phần tự nhiên và cảnh quan theo vĩ độ, từ xích đạo về hai cực. Nguyên nhân: Trái Đất hình cầu nên góc chiếu của tia sáng Mặt Trời (góc nhập xạ) giảm dần từ xích đạo về cực, làm lượng bức xạ Mặt Trời nhận được cũng giảm dần.",
    },
    {
      type: "list",
      items: [
        "Vòng đai nhiệt: có 7 vòng đai. Một vòng đai nóng ở giữa (hai bên xích đạo), hai vòng đai ôn hoà, hai vòng đai lạnh và hai vòng đai băng giá vĩnh cửu quanh hai cực.",
        "Đai khí áp và đới gió: 7 đai khí áp xen kẽ (áp thấp xích đạo, hai đai áp cao cận chí tuyến, hai đai áp thấp ôn đới, hai đai áp cao cực) và 6 đới gió (Tín phong, gió Tây ôn đới, gió Đông cực ở mỗi bán cầu).",
        "Đới khí hậu: mỗi bán cầu có 7 đới khí hậu, từ xích đạo tới cực.",
        "Nhóm đất và thảm thực vật: thay đổi theo vĩ độ, ví dụ rừng nhiệt đới ẩm với đất đỏ vàng ở gần xích đạo, rừng lá kim với đất pốt-dôn ở ôn đới lạnh, đài nguyên ở cận cực.",
      ],
    },
    { type: "heading", text: "Quy luật phi địa đới" },
    {
      type: "text",
      text: "Quy luật phi địa đới là sự thay đổi của các thành phần tự nhiên không theo vĩ độ. Nguyên nhân là nguồn năng lượng bên trong Trái Đất (nội lực): nó chia bề mặt Trái Đất thành lục địa và đại dương, tạo nên núi cao, đồng bằng. Quy luật có hai biểu hiện chính:",
    },
    {
      type: "list",
      items: [
        "Quy luật đai cao: các thành phần tự nhiên thay đổi theo độ cao địa hình. Càng lên cao nhiệt độ càng giảm, độ ẩm và lượng mưa thay đổi, nên thực vật và đất thay đổi theo từng vành đai.",
        "Quy luật địa ô: các thành phần tự nhiên và cảnh quan thay đổi theo kinh độ, tức từ bờ đại dương vào sâu trong lục địa. Nguyên nhân là sự phân bố lục địa, đại dương và các dãy núi chạy theo hướng kinh tuyến làm khí hậu (nhất là lượng mưa) thay đổi. Ví dụ ở ôn đới Bắc Mỹ, đi từ bờ biển vào sâu nội địa gặp rừng, rồi thảo nguyên, rồi bán hoang mạc.",
      ],
    },
    {
      type: "key",
      title: "Phân biệt nhanh",
      text: "Địa đới: thay đổi theo vĩ độ, do Trái Đất hình cầu và bức xạ Mặt Trời. Phi địa đới: không theo vĩ độ, do nội lực; gồm đai cao (theo độ cao) và địa ô (theo kinh độ). Hai quy luật diễn ra cùng lúc, đan xen nhau.",
    },
    {
      type: "example",
      q: "Một ngọn núi ở vùng nhiệt đới có chân núi ở độ cao 0 m, nhiệt độ trung bình năm 27°C. Tính nhiệt độ trung bình năm ở độ cao 1 600 m (giảm 0,6°C mỗi 100 m) và cho biết vì sao ở đó có rừng khác hẳn chân núi.",
      steps: [
        "Nhiệt độ giảm: 1 600 : 100 × 0,6 = 9,6°C.",
        "Nhiệt độ ở 1 600 m: 27 − 9,6 = 17,4°C.",
        "Ở chân núi nóng quanh năm, hợp với rừng nhiệt đới. Ở 1 600 m mát hơn gần 10°C, giống khí hậu cận nhiệt.",
        "Vì vậy ở độ cao này mọc rừng cận nhiệt trên núi. Đây là biểu hiện của quy luật đai cao.",
      ],
    },
    {
      type: "example",
      q: "Hà Nội và một thành phố ven biển ở bờ tây châu Phi nằm gần cùng vĩ độ. Vì sao Hà Nội có rừng nhiệt đới ẩm, còn vùng kia lại là hoang mạc?",
      steps: [
        "Cùng vĩ độ nên nếu chỉ theo quy luật địa đới, hai nơi phải có tự nhiên giống nhau.",
        "Hà Nội nằm ở bờ đông lục địa Á - Âu, chịu gió mùa mùa hạ thổi từ biển vào, mưa nhiều.",
        "Vùng bờ tây châu Phi chịu áp cao cận chí tuyến và dòng biển lạnh ven bờ, rất ít mưa.",
        "Sự khác nhau do vị trí so với đại dương, gió và dòng biển, tức là do quy luật phi địa đới (địa ô) chi phối.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Chân núi ở độ cao 500 m có nhiệt độ trung bình năm 23°C. Đỉnh núi cao 3 000 m có nhiệt độ trung bình năm bao nhiêu °C? (Giảm 0,6°C khi lên cao 100 m.)",
      answer: "8",
      steps: ["Chênh lệch độ cao: 3 000 − 500 = 2 500 m.", "Nhiệt độ giảm: 2 500 : 100 × 0,6 = 15°C.", "Nhiệt độ ở đỉnh: 23 − 15 = 8°C."],
    },
    {
      kind: "choice",
      q: "Nguyên nhân sinh ra quy luật địa đới là",
      options: [
        "Trái Đất hình cầu và lượng bức xạ Mặt Trời giảm dần từ xích đạo về cực.",
        "năng lượng bên trong Trái Đất.",
        "sự phân bố lục địa và đại dương.",
        "độ cao của địa hình.",
      ],
      answer: 0,
      explain: "Trái Đất hình cầu làm góc nhập xạ giảm dần từ xích đạo về cực, nên lượng nhiệt nhận được giảm dần. Ba phương án còn lại liên quan tới quy luật phi địa đới.",
    },
    {
      kind: "choice",
      q: "Ở vùng ôn đới, đi từ bờ đại dương vào sâu trong lục địa, thảm thực vật thay đổi từ rừng sang thảo nguyên rồi bán hoang mạc. Đây là biểu hiện của quy luật nào?",
      options: ["Quy luật địa đới.", "Quy luật đai cao.", "Quy luật địa ô.", "Quy luật thống nhất và hoàn chỉnh."],
      answer: 2,
      explain: "Thay đổi theo khoảng cách tới đại dương, tức theo kinh độ, là biểu hiện của quy luật địa ô.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về quy luật địa đới và phi địa đới.",
      statements: [
        {
          text: "Trên Trái Đất có 7 vòng đai nhiệt.",
          answer: true,
          explain: "Gồm 1 vòng đai nóng, 2 vòng đai ôn hoà, 2 vòng đai lạnh và 2 vòng đai băng giá vĩnh cửu.",
        },
        {
          text: "Trên Trái Đất có 7 đới gió chính.",
          answer: false,
          explain: "Có 7 đai khí áp nhưng chỉ có 6 đới gió: Tín phong, gió Tây ôn đới và gió Đông cực ở mỗi bán cầu.",
        },
        {
          text: "Nguyên nhân của quy luật phi địa đới là nguồn năng lượng bên trong Trái Đất.",
          answer: true,
          explain: "Nội lực chia bề mặt thành lục địa, đại dương và tạo núi cao, từ đó sinh ra quy luật đai cao và quy luật địa ô.",
        },
        {
          text: "Quy luật đai cao là sự thay đổi của tự nhiên theo kinh độ.",
          answer: false,
          explain: "Quy luật đai cao là thay đổi theo độ cao địa hình. Thay đổi theo kinh độ là quy luật địa ô.",
        },
      ],
    },
  ],
};

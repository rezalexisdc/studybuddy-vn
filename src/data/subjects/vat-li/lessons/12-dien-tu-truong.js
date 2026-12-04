// Vật lí 12, chương 3: Điện từ trường. Mô hình sóng điện từ.
const r = String.raw;

export default {
  title: "Điện từ trường. Mô hình sóng điện từ",
  goals: [
    r`Nêu được: từ trường biến thiên sinh ra điện trường xoáy, điện trường biến thiên sinh ra từ trường.`,
    r`Nêu được khái niệm điện từ trường.`,
    r`Mô tả được sóng điện từ: $\vec{E}$ và $\vec{B}$ vuông góc với nhau và với phương truyền, dao động cùng pha.`,
    r`Tính được bước sóng, tần số của sóng điện từ bằng $\lambda = \dfrac{c}{f}$.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Điện thoại của em nhận sóng từ trạm phát cách hàng cây số, không cần dây nối. Thứ truyền đi là sóng điện từ: một điện trường và một từ trường liên tục sinh ra nhau và lan đi trong không gian. Bài này giải thích vì sao điều đó xảy ra.`,
    },
    { type: "heading", text: "Từ trường biến thiên sinh ra điện trường xoáy" },
    {
      type: "text",
      text: r`Ở bài cảm ứng điện từ, khi từ thông qua một vòng dây kín biến thiên thì trong vòng dây có dòng điện cảm ứng. Muốn các electron tự do chuyển động có hướng, phải có điện trường. Maxwell cho rằng điện trường này có mặt ngay cả khi không có vòng dây: vòng dây chỉ giúp ta "thấy" nó.`,
    },
    {
      type: "key",
      title: "Điện trường xoáy",
      text: r`Khi từ trường biến thiên theo thời gian, trong không gian xung quanh xuất hiện một điện trường có các đường sức là những đường cong khép kín, gọi là điện trường xoáy. Khác với điện trường tĩnh của điện tích đứng yên (đường sức đi ra từ điện tích dương, kết thúc ở điện tích âm), đường sức của điện trường xoáy không có điểm đầu và điểm cuối.`,
    },
    { type: "heading", text: "Điện trường biến thiên sinh ra từ trường" },
    {
      type: "text",
      text: r`Ngược lại, khi điện trường biến thiên theo thời gian, nó cũng sinh ra một từ trường có đường sức khép kín. Ví dụ: khi tụ điện đang tích điện, giữa hai bản tụ không có dòng điện dẫn nhưng điện trường giữa hai bản tăng dần, và xung quanh vùng đó có từ trường giống như quanh một dây dẫn có dòng điện.`,
    },
    {
      type: "key",
      title: "Điện từ trường",
      text: r`Điện trường biến thiên và từ trường biến thiên luôn liên quan mật thiết với nhau, cái này sinh ra cái kia. Chúng là hai thành phần của một trường thống nhất gọi là điện từ trường.`,
    },
    { type: "heading", text: "Sóng điện từ" },
    {
      type: "text",
      text: r`Một điện tích dao động tạo ra điện trường biến thiên, điện trường này sinh ra từ trường biến thiên, từ trường lại sinh ra điện trường biến thiên ở xa hơn... Cứ thế, điện từ trường lan truyền trong không gian. Điện từ trường lan truyền trong không gian gọi là sóng điện từ.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="50" y1="95" x2="325" y2="95"/><line x1="50" y1="95" x2="50" y2="35"/><line x1="50" y1="95" x2="18" y2="135"/><polyline stroke="#38b6ff" stroke-width="2.2" points="50,95 57,82 64,71 70,61 77,54 84,51 90,50 97,54 104,60 111,70 118,81 124,94 131,106 138,118 144,128 151,135 158,139 165,140 172,137 178,131 185,121 192,110 198,98 205,85 212,73 219,63 226,56 232,51 239,50 246,53 252,59 259,67 266,78 273,91 280,103 286,115 293,126 300,134 306,139 313,140 320,138"/><polyline stroke-width="2" stroke-dasharray="5 3" points="50,95 51,103 52,110 54,116 57,120 62,123 69,123 77,121 87,117 98,111 111,104 124,96 136,88 149,81 161,75 171,70 180,67 187,67 192,69 196,73 198,79 199,86 200,93 200,101 201,108 203,115 206,120 211,122 217,123 225,121 235,118 246,112 258,105 271,98 284,90 296,82 308,76 319,71 328,68 335,67 341,68"/><g fill="currentColor" stroke="none"><path d="M333 95 l-10 -4.500 v9 z"/><path d="M50 27 l-4.500 10 h9 z"/><text x="60" y="34" font-size="13">E</text><text x="12" y="150" font-size="13">B</text><text x="325" y="118" font-size="12" text-anchor="end">phương truyền</text><text x="170" y="192" font-size="12" text-anchor="middle">E vẽ trong mặt phẳng thẳng đứng, B trong mặt phẳng nằm ngang</text></g></svg>`,
      caption: r`Mô hình sóng điện từ tại một thời điểm: vectơ E (nét liền, dao động theo phương thẳng đứng) và vectơ B (nét đứt, dao động theo phương nằm ngang, vẽ nghiêng) vuông góc với nhau và với phương truyền. Chúng đạt cực đại và bằng 0 tại cùng những điểm, cùng lúc.`,
    },
    {
      type: "key",
      title: "Đặc điểm của sóng điện từ",
      text: r`Sóng điện từ là sóng ngang: tại mỗi điểm, $\vec{E}$, $\vec{B}$ và phương truyền đôi một vuông góc. $\vec{E}$ và $\vec{B}$ dao động cùng tần số và cùng pha. Sóng điện từ truyền được cả trong chân không, với tốc độ $c \approx 3 \cdot 10^8\ \mathrm{m/s}$; trong các môi trường khác tốc độ nhỏ hơn $c$. Sóng điện từ mang năng lượng, có thể phản xạ, khúc xạ, giao thoa. Bước sóng: $\lambda = \dfrac{c}{f} = cT$.`,
    },
    {
      type: "example",
      q: r`Một đài phát thanh FM phát sóng có tần số $100\ \mathrm{MHz}$. Tính bước sóng của sóng này trong không khí (coi tốc độ bằng $3 \cdot 10^8\ \mathrm{m/s}$).`,
      steps: [
        r`Đổi $f = 100\ \mathrm{MHz} = 10^8\ \mathrm{Hz}$.`,
        r`$\lambda = \dfrac{c}{f} = \dfrac{3 \cdot 10^8}{10^8}$.`,
        r`$\lambda = 3\ \mathrm{m}$.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Loại sóng", "Bước sóng trong chân không (cỡ)", "Ví dụ ứng dụng"],
        rows: [
          ["Sóng vô tuyến", "từ vài mm đến hàng km", "phát thanh, truyền hình, điện thoại"],
          ["Tia hồng ngoại", "từ 760 nm đến cỡ 1 mm", "điều khiển từ xa, sưởi, chụp ảnh nhiệt"],
          ["Ánh sáng nhìn thấy", "từ 380 nm đến 760 nm", "chiếu sáng, quang hợp"],
          ["Tia tử ngoại", "từ cỡ 10 nm đến 380 nm", "khử trùng, phát hiện tiền giả"],
          ["Tia X", "từ cỡ 0,01 nm đến 10 nm", "chụp X quang, kiểm tra hành lí"],
          ["Tia gamma", "nhỏ hơn cỡ 0,01 nm", "xạ trị, khử trùng dụng cụ y tế"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ranh giới giữa các vùng chỉ là gần đúng, các tài liệu khác nhau có thể ghi hơi khác. Điều cần nhớ là thứ tự: theo chiều bước sóng giảm dần (tần số tăng dần) là sóng vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X, tia gamma.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Từ trường biến thiên sinh ra điện trường xoáy (đường sức khép kín); điện trường biến thiên sinh ra từ trường. Hai trường là hai mặt của điện từ trường. Sóng điện từ: sóng ngang, $\vec{E} \perp \vec{B} \perp$ phương truyền, $\vec{E}$ và $\vec{B}$ cùng pha, truyền được trong chân không với tốc độ $c = 3 \cdot 10^8\ \mathrm{m/s}$, $\lambda = \dfrac{c}{f}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ sóng điện từ cần môi trường để truyền như sóng âm. Sóng điện từ truyền tốt nhất trong chân không.`,
        r`Lỗi hay gặp: cho rằng $\vec{E}$ và $\vec{B}$ lệch pha $90^\circ$ vì chúng vuông góc. Vuông góc là về phương, còn về thời gian thì chúng dao động cùng pha.`,
        r`Lỗi hay gặp: quên đổi MHz ($10^6$ Hz), GHz ($10^9$ Hz) khi tính bước sóng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đường sức của điện trường xoáy là`,
      options: [
        r`những đường thẳng song song cách đều nhau.`,
        r`những đường cong khép kín.`,
        r`những đường đi ra từ điện tích dương và kết thúc ở điện tích âm.`,
        r`những đường tròn đồng tâm có tâm là một điện tích.`,
      ],
      answer: 1,
      explain: r`Điện trường xoáy do từ trường biến thiên sinh ra, không gắn với điện tích nào, nên đường sức là những đường cong khép kín.`,
    },
    {
      kind: "choice",
      q: r`Một sóng điện từ có tần số $2{,}4\ \mathrm{GHz}$ (sóng wifi) truyền trong không khí với tốc độ $3 \cdot 10^8\ \mathrm{m/s}$. Bước sóng của nó là`,
      options: [r`$12{,}5\ \mathrm{m}$.`, r`$1{,}25\ \mathrm{m}$.`, r`$0{,}8\ \mathrm{m}$.`, r`$12{,}5\ \mathrm{cm}$.`],
      answer: 3,
      steps: [
        r`Đổi $f = 2{,}4\ \mathrm{GHz} = 2{,}4 \cdot 10^9\ \mathrm{Hz}$.`,
        r`$\lambda = \dfrac{c}{f} = \dfrac{3 \cdot 10^8}{2{,}4 \cdot 10^9} = 0{,}125\ \mathrm{m}$.`,
        r`$\lambda = 12{,}5\ \mathrm{cm}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét một sóng điện từ đang lan truyền trong chân không.`,
      statements: [
        { text: r`Tại mỗi điểm, vectơ cường độ điện trường và vectơ cảm ứng từ luôn vuông góc với nhau.`, answer: true, explain: r`$\vec{E}$, $\vec{B}$ và phương truyền đôi một vuông góc.` },
        { text: r`Sóng điện từ là sóng dọc.`, answer: false, explain: r`$\vec{E}$ và $\vec{B}$ đều vuông góc với phương truyền nên sóng điện từ là sóng ngang.` },
        { text: r`Tại một điểm, khi cường độ điện trường đạt cực đại thì cảm ứng từ bằng 0.`, answer: false, explain: r`$\vec{E}$ và $\vec{B}$ dao động cùng pha: khi $E$ cực đại thì $B$ cũng cực đại.` },
        { text: r`Sóng điện từ có tần số càng lớn thì bước sóng trong chân không càng nhỏ.`, answer: true, explain: r`Trong chân không $\lambda = \dfrac{c}{f}$ với $c$ không đổi, nên $\lambda$ tỉ lệ nghịch với $f$.` },
      ],
    },
    {
      kind: "short",
      q: r`Một đài phát thanh phát sóng có bước sóng $300\ \mathrm{m}$ trong không khí. Lấy tốc độ sóng là $3 \cdot 10^8\ \mathrm{m/s}$. Tần số của sóng bằng bao nhiêu kHz?`,
      answer: "1000",
      steps: [
        r`$f = \dfrac{c}{\lambda} = \dfrac{3 \cdot 10^8}{300} = 10^6\ \mathrm{Hz}$.`,
        r`Đổi: $10^6\ \mathrm{Hz} = 1\,000\ \mathrm{kHz}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một sóng điện từ có tần số $5 \cdot 10^{14}\ \mathrm{Hz}$ truyền trong chân không với tốc độ $3 \cdot 10^8\ \mathrm{m/s}$. Bước sóng của nó bằng bao nhiêu nanômét?`,
      answer: "600",
      steps: [
        r`$\lambda = \dfrac{c}{f} = \dfrac{3 \cdot 10^8}{5 \cdot 10^{14}} = 6 \cdot 10^{-7}\ \mathrm{m}$.`,
        r`Đổi: $6 \cdot 10^{-7}\ \mathrm{m} = 600\ \mathrm{nm}$ (thuộc vùng ánh sáng nhìn thấy).`,
      ],
    },
  ],
};

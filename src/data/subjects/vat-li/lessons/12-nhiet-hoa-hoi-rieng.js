// Vật lí 12, chương 1: Nhiệt hoá hơi riêng.
const r = String.raw;

export default {
  title: "Nhiệt hoá hơi riêng",
  goals: [
    r`Nêu được định nghĩa và đơn vị của nhiệt hoá hơi riêng.`,
    r`Tính được nhiệt lượng làm hoá hơi một lượng chất lỏng bằng công thức $Q = Lm$.`,
    r`Mô tả được thí nghiệm đo nhiệt hoá hơi riêng của nước và xử lí được số liệu của thí nghiệm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Nồi nước đang sôi trên bếp. Lửa vẫn cháy, nhưng nhiệt kế cắm trong nồi cứ chỉ $100\ ^\circ\mathrm{C}$, chỉ có nước cạn dần. Nhiệt lượng bếp cấp cho nước lúc này đã đi đâu?`,
    },
    { type: "heading", text: "Nhiệt lượng làm hoá hơi" },
    {
      type: "text",
      text: r`Trong lúc sôi, nhiệt độ của chất lỏng không đổi. Nhiệt lượng nhận được dùng để tách các phân tử ra khỏi chất lỏng, thắng lực liên kết giữa chúng, biến chất lỏng thành hơi. Lượng chất lỏng hoá hơi càng nhiều thì càng cần nhiều nhiệt lượng.`,
    },
    {
      type: "key",
      title: "Nhiệt hoá hơi riêng",
      text: r`Nhiệt hoá hơi riêng $L$ của một chất lỏng là nhiệt lượng cần cung cấp để $1\ \mathrm{kg}$ chất lỏng đó hoá hơi hoàn toàn ở một nhiệt độ xác định (thường là nhiệt độ sôi). Đơn vị: $\mathrm{J/kg}$. Nhiệt lượng để khối lượng $m$ chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi: $Q = Lm$, với $Q$ tính bằng $\mathrm{J}$, $m$ tính bằng $\mathrm{kg}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Chất lỏng", r`Nhiệt độ sôi ở áp suất tiêu chuẩn ($^\circ\mathrm{C}$)`, r`Nhiệt hoá hơi riêng ($\mathrm{J/kg}$)`],
        rows: [
          ["Nước", r`$100$`, r`$2{,}26 \cdot 10^6$`],
          ["Rượu (ethanol)", r`$78$`, r`$0{,}85 \cdot 10^6$`],
          ["Thuỷ ngân", r`$357$`, r`$0{,}29 \cdot 10^6$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Nhiệt hoá hơi riêng của nước rất lớn: làm bay hơi hết $1\ \mathrm{kg}$ nước đang sôi cần nhiệt lượng gấp hơn 5 lần nhiệt lượng đun chính lượng nước đó từ $0\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$. Khi hơi ngưng tụ thành chất lỏng, nó toả ra đúng nhiệt lượng $Q = Lm$.`,
    },
    {
      type: "list",
      items: [
        r`Mồ hôi bay hơi lấy nhiệt từ da nên cơ thể mát đi.`,
        r`Hơi nước ở $100\ ^\circ\mathrm{C}$ gây bỏng nặng hơn nước sôi ở $100\ ^\circ\mathrm{C}$: khi ngưng tụ trên da, hơi toả thêm một nhiệt lượng rất lớn.`,
        r`Nồi hấp, xửng hấp làm chín thức ăn nhờ nhiệt lượng hơi nước toả ra khi ngưng tụ.`,
      ],
    },
    { type: "heading", text: "Thí nghiệm đo nhiệt hoá hơi riêng của nước" },
    {
      type: "text",
      text: r`Ý tưởng: đun cho nước sôi bằng dây nung có công suất đo được, rồi dùng cân để biết trong một khoảng thời gian có bao nhiêu nước đã hoá hơi.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><rect x="90" y="162" width="160" height="30" rx="4"/><rect x="100" y="154" width="140" height="6"/><path d="M125,75 V154 M215,75 V154"/><path d="M125,100 H215" stroke-dasharray="6 4"/><path d="M145,135 l5,-8 l5,16 l5,-16 l5,16 l5,-16 l5,16 l5,-16 l5,16 l5,-16 l5,8"/><path d="M145,135 V35 H265"/><path d="M195,135 V45 H265"/><rect x="265" y="25" width="60" height="30" rx="3"/><path d="M158,68 q-6,-7 0,-14 q6,-7 0,-14 M172,70 q-6,-7 0,-14 q6,-7 0,-14 M184,68 q-6,-7 0,-14"/><path d="M88,116 H125 M88,60 H152"/></g><text x="295" y="44" text-anchor="middle">Oát kế</text><text x="295" y="72" text-anchor="middle">tới nguồn</text><text x="170" y="182" text-anchor="middle">Cân điện tử</text><text x="84" y="120" text-anchor="end">Nước sôi</text><text x="84" y="64" text-anchor="end">Hơi nước</text><text x="84" y="140" text-anchor="end">Dây nung</text></svg>`,
      caption: r`Bình nước có dây nung đặt trên cân điện tử, để hở miệng cho hơi thoát ra. Oát kế đo công suất của dây nung. Cần thêm đồng hồ bấm giây.`,
    },
    {
      type: "list",
      items: [
        r`Đổ nước vào bình sao cho dây nung ngập hoàn toàn, đặt bình lên cân, nối dây nung với oát kế và nguồn điện.`,
        r`Bật nguồn, đun đến khi nước sôi đều. Đọc công suất $\mathcal{P}$ trên oát kế.`,
        r`Khi nước đang sôi, đọc số chỉ $m_1$ của cân và bấm đồng hồ.`,
        r`Sau thời gian $\tau$, đọc số chỉ $m_2$ của cân. Khối lượng nước đã hoá hơi là $\Delta m = m_1 - m_2$.`,
        r`Tính $L$ từ số liệu đo.`,
      ],
    },
    {
      type: "key",
      title: "Công thức xử lí số liệu",
      text: r`Coi toàn bộ nhiệt lượng dây nung toả ra trong thời gian $\tau$ đều dùng để làm nước hoá hơi: $\mathcal{P}\tau = L\Delta m$, suy ra $L = \dfrac{\mathcal{P}\tau}{\Delta m}$, với $\mathcal{P}$ tính bằng $\mathrm{W}$, $\tau$ tính bằng $\mathrm{s}$, $\Delta m$ tính bằng $\mathrm{kg}$.`,
    },
    {
      type: "text",
      text: r`Chỉ bắt đầu đo khi nước đã sôi, vì trước đó nhiệt lượng còn dùng để làm nóng nước. Thực tế, một phần nhiệt lượng toả ra không khí qua thành bình, nên nước hoá hơi ít hơn và giá trị $L$ tính theo công thức trên thường lớn hơn giá trị đúng. Bọc cách nhiệt quanh bình giúp giảm sai số này.`,
    },
    {
      type: "example",
      q: r`Tính nhiệt lượng cần cung cấp để $0{,}1\ \mathrm{kg}$ nước ở $100\ ^\circ\mathrm{C}$ hoá hơi hoàn toàn ở nhiệt độ đó. Biết nhiệt hoá hơi riêng của nước là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$.`,
      steps: [
        r`Nước đã ở nhiệt độ sôi nên chỉ cần tính nhiệt lượng hoá hơi.`,
        r`$Q = Lm = 2{,}26 \cdot 10^6 \cdot 0{,}1$.`,
        r`$Q = 226\,000\ \mathrm{J} = 226\ \mathrm{kJ}$.`,
      ],
    },
    {
      type: "example",
      q: r`Trong thí nghiệm đo nhiệt hoá hơi riêng của nước, oát kế chỉ $1\,000\ \mathrm{W}$. Khi nước đang sôi, số chỉ của cân giảm từ $350\ \mathrm{g}$ xuống $310\ \mathrm{g}$ trong $92\ \mathrm{s}$. Bỏ qua nhiệt lượng toả ra môi trường. Tính nhiệt hoá hơi riêng của nước theo số liệu này.`,
      steps: [
        r`Khối lượng nước đã hoá hơi: $\Delta m = 350 - 310 = 40\ \mathrm{g} = 0{,}04\ \mathrm{kg}$.`,
        r`Nhiệt lượng dây nung toả ra: $Q = \mathcal{P}\tau = 1\,000 \cdot 92 = 92\,000\ \mathrm{J}$.`,
        r`$L = \dfrac{Q}{\Delta m} = \dfrac{92\,000}{0{,}04}$.`,
        r`$L = 2\,300\,000\ \mathrm{J/kg} = 2{,}3 \cdot 10^6\ \mathrm{J/kg}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Nhiệt hoá hơi riêng $L$ là nhiệt lượng cần để $1\ \mathrm{kg}$ chất lỏng hoá hơi hoàn toàn ở nhiệt độ xác định, đơn vị $\mathrm{J/kg}$. Nhiệt lượng hoá hơi: $Q = Lm$; khi ngưng tụ, hơi toả ra đúng nhiệt lượng đó. Trong lúc sôi, nhiệt độ không đổi. Với nước ở $100\ ^\circ\mathrm{C}$, $L = 2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Đo $L$ bằng dây nung và cân: $L = \dfrac{\mathcal{P}\tau}{\Delta m}$.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Lấy cả khối lượng nước trong bình làm $m$. Trong $Q = Lm$, $m$ chỉ là khối lượng phần nước đã hoá hơi.`,
        r`Nhầm $L$ với $\lambda$. $L$ dùng cho hoá hơi, $\lambda$ dùng cho nóng chảy; với nước, $L$ lớn hơn $\lambda$ gần 7 lần.`,
        r`Quên giai đoạn đun nước đến $100\ ^\circ\mathrm{C}$ khi nước ban đầu chưa sôi.`,
        r`Tính sai số mũ: $2{,}26 \cdot 10^6\ \mathrm{J/kg}$ là $2\,260\ \mathrm{kJ/kg}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao bị bỏng do hơi nước ở $100\ ^\circ\mathrm{C}$ thường nặng hơn bị bỏng do cùng một khối lượng nước sôi ở $100\ ^\circ\mathrm{C}$?`,
      options: [
        r`Vì hơi nước luôn có nhiệt độ cao hơn nước sôi.`,
        r`Vì hơi nước có nhiệt dung riêng lớn hơn nước lỏng nhiều lần.`,
        r`Vì hơi nước có khối lượng riêng lớn hơn nước lỏng.`,
        r`Vì khi ngưng tụ trên da, hơi nước toả thêm nhiệt lượng hoá hơi rất lớn.`,
      ],
      answer: 3,
      explain: r`Hơi nước ở $100\ ^\circ\mathrm{C}$ khi gặp da sẽ ngưng tụ, toả ra nhiệt lượng $Q = Lm$ rất lớn, rồi phần nước vừa ngưng tụ mới nguội dần như nước sôi. Vì thế da nhận nhiều nhiệt lượng hơn.`,
    },
    {
      kind: "choice",
      q: r`Nhiệt lượng cần cung cấp để $200\ \mathrm{g}$ nước ở $100\ ^\circ\mathrm{C}$ hoá hơi hoàn toàn ở nhiệt độ đó là bao nhiêu? Biết nhiệt hoá hơi riêng của nước là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$.`,
      options: [r`$452\ \mathrm{kJ}$.`, r`$45{,}2\ \mathrm{kJ}$.`, r`$4\,520\ \mathrm{kJ}$.`, r`$11\,300\ \mathrm{kJ}$.`],
      answer: 0,
      steps: [
        r`Đổi $m = 200\ \mathrm{g} = 0{,}2\ \mathrm{kg}$.`,
        r`$Q = Lm = 2{,}26 \cdot 10^6 \cdot 0{,}2 = 452\,000\ \mathrm{J}$.`,
        r`$Q = 452\ \mathrm{kJ}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh đo nhiệt hoá hơi riêng của nước bằng một bình có dây nung đặt trên cân điện tử. Khi nước đang sôi đều, oát kế chỉ công suất không đổi $500\ \mathrm{W}$. Trong $180\ \mathrm{s}$, số chỉ của cân giảm từ $412\ \mathrm{g}$ xuống $374\ \mathrm{g}$. Khi tính toán, nhóm coi toàn bộ nhiệt lượng dây nung toả ra đều dùng để làm nước hoá hơi.`,
      statements: [
        {
          text: r`Khối lượng nước đã hoá hơi trong $180\ \mathrm{s}$ là $38\ \mathrm{g}$.`,
          answer: true,
          explain: r`$\Delta m = 412 - 374 = 38\ \mathrm{g}$.`,
        },
        {
          text: r`Nhiệt lượng dây nung toả ra trong $180\ \mathrm{s}$ là $90\ \mathrm{kJ}$.`,
          answer: true,
          explain: r`$Q = \mathcal{P}\tau = 500 \cdot 180 = 90\,000\ \mathrm{J} = 90\ \mathrm{kJ}$.`,
        },
        {
          text: r`Nhiệt hoá hơi riêng của nước mà nhóm tính được lớn hơn $2{,}3 \cdot 10^6\ \mathrm{J/kg}$.`,
          answer: true,
          steps: [
            r`$\Delta m = 38\ \mathrm{g} = 0{,}038\ \mathrm{kg}$.`,
            r`$Q = \mathcal{P}\tau = 500 \cdot 180 = 90\,000\ \mathrm{J}$.`,
            r`$L = \dfrac{Q}{\Delta m} = \dfrac{90\,000}{0{,}038} \approx 2{,}37 \cdot 10^6\ \mathrm{J/kg}$.`,
            r`$2{,}37 \cdot 10^6 > 2{,}3 \cdot 10^6$ nên phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu thực tế có một phần nhiệt lượng toả ra môi trường thì giá trị nhiệt hoá hơi riêng tính theo cách trên nhỏ hơn giá trị đúng.`,
          answer: false,
          explain: r`Khi có nhiệt lượng toả ra môi trường, nhiệt lượng thật sự làm nước hoá hơi nhỏ hơn $\mathcal{P}\tau$, nhưng nhóm vẫn lấy cả $\mathcal{P}\tau$ chia cho $\Delta m$. Vì vậy giá trị tính được lớn hơn giá trị đúng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ấm điện có công suất $2\,000\ \mathrm{W}$ đang đun nước sôi thì người dùng quên tắt trong 3 phút. Coi toàn bộ điện năng trong thời gian này dùng để làm nước hoá hơi ở $100\ ^\circ\mathrm{C}$. Biết nhiệt hoá hơi riêng của nước là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Có bao nhiêu gam nước đã hoá hơi? Làm tròn kết quả đến hàng đơn vị.`,
      answer: "159",
      steps: [
        r`Đổi $\tau = 3$ phút $= 180\ \mathrm{s}$.`,
        r`Nhiệt lượng ấm cung cấp: $Q = \mathcal{P}\tau = 2\,000 \cdot 180 = 360\,000\ \mathrm{J}$.`,
        r`$m = \dfrac{Q}{L} = \dfrac{360\,000}{2{,}26 \cdot 10^6} \approx 0{,}1593\ \mathrm{kg}$.`,
        r`$m \approx 159\ \mathrm{g}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính nhiệt lượng cần cung cấp để $0{,}3\ \mathrm{kg}$ nước ở $20\ ^\circ\mathrm{C}$ hoá hơi hoàn toàn ở $100\ ^\circ\mathrm{C}$, theo đơn vị $\mathrm{kJ}$. Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, nhiệt hoá hơi riêng của nước là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Làm tròn kết quả đến hàng đơn vị.`,
      answer: "779",
      steps: [
        r`Đun nước từ $20\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$: $Q_1 = mc\Delta T = 0{,}3 \cdot 4\,200 \cdot 80 = 100\,800\ \mathrm{J}$.`,
        r`Hoá hơi ở $100\ ^\circ\mathrm{C}$: $Q_2 = Lm = 2{,}26 \cdot 10^6 \cdot 0{,}3 = 678\,000\ \mathrm{J}$.`,
        r`$Q = Q_1 + Q_2 = 778\,800\ \mathrm{J} = 778{,}8\ \mathrm{kJ}$.`,
        r`Làm tròn: $Q \approx 779\ \mathrm{kJ}$.`,
      ],
    },
  ],
};

// Vật lí 12, chương 1: Nhiệt nóng chảy riêng.
const r = String.raw;

export default {
  title: "Nhiệt nóng chảy riêng",
  goals: [
    r`Nêu được định nghĩa và đơn vị của nhiệt nóng chảy riêng.`,
    r`Tính được nhiệt lượng làm nóng chảy một vật bằng công thức $Q = \lambda m$.`,
    r`Mô tả được thí nghiệm đo nhiệt nóng chảy riêng của nước đá và xử lí được số liệu của thí nghiệm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Thả vài viên đá vào ly nước chanh. Đá tan dần, ly nước lạnh đi rõ rệt, vậy mà chừng nào còn đá thì hỗn hợp nước và đá vẫn ở gần $0\ ^\circ\mathrm{C}$. Viên đá đã lấy nhiệt của nước để làm gì, khi chính nó không nóng lên?`,
    },
    { type: "heading", text: "Nhiệt lượng làm nóng chảy" },
    {
      type: "text",
      text: r`Chất rắn kết tinh nóng chảy ở một nhiệt độ xác định. Trong suốt lúc nóng chảy, vật vẫn phải nhận nhiệt nhưng nhiệt độ không tăng: năng lượng nhận được dùng để phá vỡ liên kết giữa các phân tử trong mạng tinh thể. Vật càng nặng thì càng cần nhiều nhiệt lượng để nóng chảy hết, và mỗi chất cần một lượng khác nhau.`,
    },
    {
      type: "key",
      title: "Nhiệt nóng chảy riêng",
      text: r`Nhiệt nóng chảy riêng $\lambda$ của một chất là nhiệt lượng cần cung cấp để $1\ \mathrm{kg}$ chất đó chuyển hoàn toàn từ thể rắn sang thể lỏng ở nhiệt độ nóng chảy. Đơn vị: $\mathrm{J/kg}$. Nhiệt lượng để làm nóng chảy hoàn toàn một vật khối lượng $m$ đang ở nhiệt độ nóng chảy: $Q = \lambda m$, với $Q$ tính bằng $\mathrm{J}$, $m$ tính bằng $\mathrm{kg}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Chất", r`Nhiệt độ nóng chảy ($^\circ\mathrm{C}$)`, r`Nhiệt nóng chảy riêng ($\mathrm{J/kg}$)`],
        rows: [
          ["Nước đá", r`$0$`, r`$3{,}34 \cdot 10^5$`],
          ["Thiếc", r`$232$`, r`$0{,}59 \cdot 10^5$`],
          ["Chì", r`$327$`, r`$0{,}25 \cdot 10^5$`],
          ["Nhôm", r`$660$`, r`$3{,}97 \cdot 10^5$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Khi đông đặc, chất lỏng toả ra đúng nhiệt lượng mà nó đã nhận lúc nóng chảy: $Q = \lambda m$. Nhiệt nóng chảy riêng của nước đá rất lớn: làm tan $1\ \mathrm{kg}$ nước đá cần nhiệt lượng bằng với đun $1\ \mathrm{kg}$ nước nóng thêm khoảng $80\ ^\circ\mathrm{C}$. Vì thế đá giữ lạnh rất tốt.`,
    },
    {
      type: "list",
      items: [
        r`$Q = \lambda m$ chỉ tính phần nhiệt lượng trong lúc nóng chảy, khi nhiệt độ không đổi.`,
        r`Nếu vật chưa đến nhiệt độ nóng chảy, phải tính thêm nhiệt lượng $mc\Delta T$ để đưa vật lên nhiệt độ đó.`,
        r`Nếu chỉ một phần vật nóng chảy thì $m$ là khối lượng phần đã nóng chảy.`,
      ],
    },
    { type: "heading", text: "Thí nghiệm đo nhiệt nóng chảy riêng của nước đá" },
    {
      type: "text",
      text: r`Dụng cụ giống thí nghiệm đo nhiệt dung riêng: bình nhiệt lượng kế có dây nung và que khuấy, oát kế, nguồn điện, nhiệt kế, cân, đồng hồ bấm giây. Ý tưởng: dây nung cấp nhiệt lượng $\mathcal{P}\tau$ để làm tan hết khối lượng $m$ nước đá.`,
    },
    {
      type: "list",
      items: [
        r`Cân lấy khối lượng $m$ nước đá đang tan (ở $0\ ^\circ\mathrm{C}$), cho vào bình nhiệt lượng kế cùng một ít nước lạnh để dây nung ngập hoàn toàn.`,
        r`Khuấy đều, kiểm tra nhiệt kế chỉ $0\ ^\circ\mathrm{C}$.`,
        r`Bật nguồn và bấm đồng hồ. Đọc công suất $\mathcal{P}$ trên oát kế. Khuấy liên tục và ghi nhiệt độ sau mỗi phút.`,
        r`Vẽ đồ thị nhiệt độ theo thời gian. Thời điểm nhiệt độ bắt đầu tăng lên khỏi $0\ ^\circ\mathrm{C}$ là lúc nước đá vừa tan hết: đọc được thời gian nóng chảy $\tau$.`,
        r`Tính $\lambda$ từ số liệu đo.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1.5"><path d="M88.3,169 v6"/><path d="M130.7,169 v6"/><path d="M173,169 v6"/><path d="M215.3,169 v6"/><path d="M257.7,169 v6"/><path d="M300,169 v6"/><path d="M43,136.5 h6"/><path d="M43,101 h6"/><path d="M43,65.5 h6"/><path d="M43,30 h6"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M46,65.5 H300 V172"/></g><g text-anchor="middle"><text x="46" y="188">0</text><text x="88.3" y="188">2</text><text x="130.7" y="188">4</text><text x="173" y="188">6</text><text x="215.3" y="188">8</text><text x="257.7" y="188">10</text><text x="300" y="188">12</text></g><g text-anchor="end"><text x="39" y="140.5">2</text><text x="39" y="105">4</text><text x="39" y="69.5">6</text><text x="39" y="34">8</text></g><text x="330" y="204" text-anchor="end">t (phút)</text><text x="56" y="18">T (°C)</text><polyline points="46,172 215.3,172 300,65.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="172" r="3"/><circle cx="215.3" cy="172" r="3"/><circle cx="300" cy="65.5" r="3"/><text x="130.7" y="161.4" text-anchor="middle">nước đá đang tan</text></svg>`,
      caption: r`Một kết quả thí nghiệm: nhiệt độ giữ ở 0 °C trong 8 phút đầu (nước đá đang tan), sau đó mới tăng. Thời gian nóng chảy là 8 phút.`,
    },
    {
      type: "key",
      title: "Công thức xử lí số liệu",
      text: r`Coi toàn bộ nhiệt lượng dây nung toả ra trong thời gian $\tau$ đều dùng để làm tan nước đá: $\mathcal{P}\tau = \lambda m$, suy ra $\lambda = \dfrac{\mathcal{P}\tau}{m}$, với $\mathcal{P}$ đọc trên oát kế ($\mathrm{W}$), $\tau$ là thời gian nóng chảy ($\mathrm{s}$), $m$ là khối lượng nước đá ($\mathrm{kg}$).`,
    },
    {
      type: "text",
      text: r`Nước đá lạnh hơn không khí trong phòng nên còn nhận thêm nhiệt từ môi trường, làm kết quả bị lệch. Để giảm sai số, cần dùng bình cách nhiệt tốt, đậy nắp, khuấy đều và dùng nước đá đã bắt đầu tan để chắc chắn nó ở $0\ ^\circ\mathrm{C}$.`,
    },
    {
      type: "example",
      q: r`Tính nhiệt lượng cần cung cấp để làm nóng chảy hoàn toàn $0{,}2\ \mathrm{kg}$ nước đá ở $0\ ^\circ\mathrm{C}$. Biết nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$.`,
      steps: [
        r`Nước đá đã ở nhiệt độ nóng chảy nên chỉ cần tính nhiệt lượng nóng chảy.`,
        r`$Q = \lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}2$.`,
        r`$Q = 66\,800\ \mathrm{J} = 66{,}8\ \mathrm{kJ}$.`,
      ],
    },
    {
      type: "example",
      q: r`Lấy $0{,}5\ \mathrm{kg}$ nước đá ở $-10\ ^\circ\mathrm{C}$ ra khỏi tủ đông. Tính nhiệt lượng nước đá cần nhận để tan hoàn toàn thành nước ở $0\ ^\circ\mathrm{C}$. Biết nhiệt dung riêng của nước đá là $2\,100\ \mathrm{J/(kg \cdot K)}$, nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$.`,
      steps: [
        r`Có hai giai đoạn: nước đá nóng lên từ $-10\ ^\circ\mathrm{C}$ đến $0\ ^\circ\mathrm{C}$, rồi nóng chảy ở $0\ ^\circ\mathrm{C}$.`,
        r`Giai đoạn 1: $Q_1 = mc\Delta T = 0{,}5 \cdot 2\,100 \cdot 10 = 10\,500\ \mathrm{J}$.`,
        r`Giai đoạn 2: $Q_2 = \lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}5 = 167\,000\ \mathrm{J}$.`,
        r`Tổng: $Q = Q_1 + Q_2 = 10\,500 + 167\,000 = 177\,500\ \mathrm{J}$.`,
        r`Vậy cần $177{,}5\ \mathrm{kJ}$. Phần nóng chảy chiếm gần hết nhiệt lượng này.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Nhiệt nóng chảy riêng $\lambda$ là nhiệt lượng cần để $1\ \mathrm{kg}$ chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy, đơn vị $\mathrm{J/kg}$. Nhiệt lượng nóng chảy: $Q = \lambda m$; khi đông đặc, vật toả ra đúng nhiệt lượng đó. Trong lúc nóng chảy, nhiệt độ không đổi. Đo $\lambda$ của nước đá bằng dây nung: $\lambda = \dfrac{\mathcal{P}\tau}{m}$, với $\tau$ là thời gian nóng chảy đọc từ đồ thị nhiệt độ theo thời gian.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Nhân thêm độ tăng nhiệt độ vào $Q = \lambda m$. Công thức này không có $\Delta T$.`,
        r`Quên giai đoạn làm nóng vật đến nhiệt độ nóng chảy khi vật ban đầu lạnh hơn nhiệt độ đó.`,
        r`Dùng nhiệt dung riêng của nước ($4\,200$) cho nước đá ($2\,100\ \mathrm{J/(kg \cdot K)}$).`,
        r`Quên đổi gam sang kilôgam.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhiệt nóng chảy riêng của chì là $0{,}25 \cdot 10^5\ \mathrm{J/kg}$. Điều này có nghĩa là`,
      options: [
        r`cần $0{,}25 \cdot 10^5\ \mathrm{J}$ để $1\ \mathrm{kg}$ chì rắn nóng thêm $1\ \mathrm{K}$.`,
        r`$1\ \mathrm{kg}$ chì toả ra $0{,}25 \cdot 10^5\ \mathrm{J}$ khi được nung đến nhiệt độ nóng chảy.`,
        r`cần $0{,}25 \cdot 10^5\ \mathrm{J}$ để $1\ \mathrm{kg}$ chì nóng chảy hoàn toàn ở nhiệt độ nóng chảy.`,
        r`cần $0{,}25 \cdot 10^5\ \mathrm{J}$ để $1\ \mathrm{kg}$ chì ở nhiệt độ phòng nóng chảy hoàn toàn.`,
      ],
      answer: 2,
      explain: r`Theo định nghĩa, nhiệt nóng chảy riêng là nhiệt lượng cần để $1\ \mathrm{kg}$ chất chuyển hoàn toàn từ thể rắn sang thể lỏng ở nhiệt độ nóng chảy. Nó không tính phần nhiệt lượng đưa chì từ nhiệt độ phòng lên nhiệt độ nóng chảy.`,
    },
    {
      kind: "choice",
      q: r`Nhiệt lượng cần cung cấp để làm nóng chảy hoàn toàn $250\ \mathrm{g}$ nước đá ở $0\ ^\circ\mathrm{C}$ là bao nhiêu? Biết nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$.`,
      options: [r`$1\,336\ \mathrm{kJ}$.`, r`$83{,}5\ \mathrm{kJ}$.`, r`$8{,}35\ \mathrm{kJ}$.`, r`$835\ \mathrm{kJ}$.`],
      answer: 1,
      steps: [
        r`Đổi $m = 250\ \mathrm{g} = 0{,}25\ \mathrm{kg}$.`,
        r`$Q = \lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}25 = 83\,500\ \mathrm{J}$.`,
        r`$Q = 83{,}5\ \mathrm{kJ}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Để đo nhiệt nóng chảy riêng của nước đá, một nhóm học sinh cho $0{,}05\ \mathrm{kg}$ nước đá vụn ở $0\ ^\circ\mathrm{C}$ vào bình nhiệt lượng kế có dây nung. Oát kế chỉ công suất không đổi $24\ \mathrm{W}$. Đồ thị nhiệt độ trong bình theo thời gian như hình. Bỏ qua sự trao đổi nhiệt với bình và môi trường.`,
      figure: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1.5"><path d="M74.2,169 v6"/><path d="M102.4,169 v6"/><path d="M130.7,169 v6"/><path d="M158.9,169 v6"/><path d="M187.1,169 v6"/><path d="M215.3,169 v6"/><path d="M243.6,169 v6"/><path d="M271.8,169 v6"/><path d="M300,169 v6"/><path d="M43,143.6 h6"/><path d="M43,115.2 h6"/><path d="M43,86.8 h6"/><path d="M43,58.4 h6"/><path d="M43,30 h6"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"></g><g text-anchor="middle"><text x="46" y="188">0</text><text x="74.2" y="188">100</text><text x="102.4" y="188">200</text><text x="130.7" y="188">300</text><text x="158.9" y="188">400</text><text x="187.1" y="188">500</text><text x="215.3" y="188">600</text><text x="243.6" y="188">700</text><text x="271.8" y="188">800</text><text x="300" y="188">900</text></g><g text-anchor="end"><text x="39" y="147.6">5</text><text x="39" y="119.2">10</text><text x="39" y="90.8">15</text><text x="39" y="62.4">20</text><text x="39" y="34">25</text></g><text x="330" y="204" text-anchor="end">t (s)</text><text x="56" y="18">T (°C)</text><polyline points="46,172 243.6,172 300,41.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="172" r="3"/><circle cx="243.6" cy="172" r="3"/><circle cx="300" cy="41.9" r="3"/></svg>`,
      statements: [
        {
          text: r`Nước đá tan hết ở thời điểm $700\ \mathrm{s}$.`,
          answer: true,
          explain: r`Đến $700\ \mathrm{s}$ nhiệt độ mới bắt đầu tăng lên khỏi $0\ ^\circ\mathrm{C}$: đó là lúc nước đá vừa tan hết.`,
        },
        {
          text: r`Trong $700\ \mathrm{s}$ đầu, nước đá không nhận nhiệt lượng vì nhiệt độ của nó không đổi.`,
          answer: false,
          explain: r`Nước đá vẫn nhận nhiệt lượng $\mathcal{P}\tau$ từ dây nung. Nhiệt lượng này dùng để làm nóng chảy nước đá nên nhiệt độ không tăng.`,
        },
        {
          text: r`Nhiệt nóng chảy riêng của nước đá tính được từ thí nghiệm là $3{,}36 \cdot 10^5\ \mathrm{J/kg}$.`,
          answer: true,
          steps: [
            r`Thời gian nóng chảy: $\tau = 700\ \mathrm{s}$.`,
            r`Nhiệt lượng dây nung toả ra: $Q = \mathcal{P}\tau = 24 \cdot 700 = 16\,800\ \mathrm{J}$.`,
            r`$\lambda = \dfrac{Q}{m} = \dfrac{16\,800}{0{,}05} = 336\,000\ \mathrm{J/kg} = 3{,}36 \cdot 10^5\ \mathrm{J/kg}$.`,
          ],
        },
        {
          text: r`Nếu dùng $0{,}1\ \mathrm{kg}$ nước đá ở $0\ ^\circ\mathrm{C}$ với cùng công suất thì nước đá vẫn tan hết sau $700\ \mathrm{s}$.`,
          answer: false,
          explain: r`Nhiệt lượng cần là $Q = \lambda m$, tỉ lệ với khối lượng. Khối lượng gấp đôi, công suất như cũ thì thời gian tan hết gấp đôi: $1\,400\ \mathrm{s}$.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính nhiệt lượng cần cung cấp để $0{,}5\ \mathrm{kg}$ nước đá ở $-20\ ^\circ\mathrm{C}$ tan hoàn toàn thành nước ở $0\ ^\circ\mathrm{C}$, theo đơn vị $\mathrm{kJ}$. Biết nhiệt dung riêng của nước đá là $2\,100\ \mathrm{J/(kg \cdot K)}$, nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$.`,
      answer: "188",
      steps: [
        r`Làm nóng nước đá từ $-20\ ^\circ\mathrm{C}$ đến $0\ ^\circ\mathrm{C}$: $Q_1 = mc\Delta T = 0{,}5 \cdot 2\,100 \cdot 20 = 21\,000\ \mathrm{J}$.`,
        r`Làm nóng chảy ở $0\ ^\circ\mathrm{C}$: $Q_2 = \lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}5 = 167\,000\ \mathrm{J}$.`,
        r`$Q = Q_1 + Q_2 = 188\,000\ \mathrm{J}$.`,
        r`$Q = 188\ \mathrm{kJ}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một khối chì có khối lượng $0{,}8\ \mathrm{kg}$ đang ở đúng nhiệt độ nóng chảy $327\ ^\circ\mathrm{C}$. Lò nung cấp nhiệt cho khối chì với công suất $500\ \mathrm{W}$, coi toàn bộ nhiệt lượng này được chì hấp thụ. Biết nhiệt nóng chảy riêng của chì là $0{,}25 \cdot 10^5\ \mathrm{J/kg}$. Sau bao nhiêu giây thì chì nóng chảy hết?`,
      answer: "40",
      steps: [
        r`Nhiệt lượng cần để chì nóng chảy hết: $Q = \lambda m = 0{,}25 \cdot 10^5 \cdot 0{,}8 = 20\,000\ \mathrm{J}$.`,
        r`Lò cấp nhiệt lượng $Q = \mathcal{P}\tau$ nên $\tau = \dfrac{Q}{\mathcal{P}} = \dfrac{20\,000}{500}$.`,
        r`$\tau = 40\ \mathrm{s}$.`,
      ],
    },
  ],
};

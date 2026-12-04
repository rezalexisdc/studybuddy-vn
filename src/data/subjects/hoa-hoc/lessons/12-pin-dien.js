// Hóa học 12, chương 5: Pin Galvani và các nguồn điện hóa học.
const r = String.raw;

const pinZnCu = `<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="12" fill="currentColor" stroke="none">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M30 110 V220 H130 V110"/>
<path d="M210 110 V220 H310 V110"/>
<path d="M30 135 H130 M210 135 H310" stroke-dasharray="4 3" stroke-width="1"/>
<rect x="55" y="80" width="16" height="120"/>
<rect x="269" y="80" width="16" height="120"/>
<path d="M63 80 V40 H156 M184 40 H277 V80"/>
<circle cx="170" cy="40" r="14"/>
<path d="M105 190 V95 Q105 75 125 75 H215 Q235 75 235 95 V190"/>
<path d="M119 190 V100 Q119 89 130 89 H210 Q221 89 221 100 V190"/>
<path d="M82 28 H128"/>
</g>
<path d="M128 24 L136 28 L128 32 Z"/>
<text x="170" y="44" text-anchor="middle">V</text>
<text x="108" y="20" text-anchor="middle">electron</text>
<text x="170" y="106" text-anchor="middle">cầu muối</text>
<text x="80" y="214" text-anchor="middle">dd ZnSO<tspan baseline-shift="sub" font-size="9">4</tspan></text>
<text x="260" y="214" text-anchor="middle">dd CuSO<tspan baseline-shift="sub" font-size="9">4</tspan></text>
<text x="80" y="240" text-anchor="middle">Zn: anode, cực âm</text>
<text x="260" y="240" text-anchor="middle">Cu: cathode, cực dương</text>
</svg>`;

export default {
  title: "Pin Galvani và các nguồn điện hóa học",
  goals: [
    r`Mô tả được cấu tạo và hoạt động của pin Galvani Zn–Cu: điện cực, cầu muối, chiều electron.`,
    r`Tính được sức điện động chuẩn của pin từ thế điện cực chuẩn.`,
    r`Nêu được ưu, nhược điểm của một số nguồn điện thường gặp: pin khô, acquy chì, pin lithium-ion, pin nhiên liệu, pin mặt trời.`,
  ],
  blocks: [
    { type: "heading", text: "Từ phản ứng oxi hóa – khử đến dòng điện" },
    {
      type: "text",
      text: r`Nhúng lá kẽm vào dung dịch $\mathrm{CuSO_4}$, phản ứng $\mathrm{Zn + Cu^{2+} \to Zn^{2+} + Cu}$ xảy ra ngay trên mặt lá kẽm. Electron chuyển thẳng từ Zn sang $\mathrm{Cu^{2+}}$, năng lượng tỏa ra dưới dạng nhiệt. Nếu tách hai chất ra hai cốc và nối bằng dây dẫn, electron buộc phải đi qua dây. Khi đó ta có dòng điện: hóa năng đã chuyển thành điện năng. Thiết bị như vậy gọi là pin Galvani (pin điện hóa).`,
    },
    { type: "heading", text: "Cấu tạo và hoạt động của pin Zn–Cu" },
    {
      type: "figure",
      svg: pinZnCu,
      caption: r`Pin Galvani Zn–Cu: electron đi trong dây dẫn từ điện cực kẽm sang điện cực đồng.`,
    },
    {
      type: "list",
      items: [
        r`Điện cực kẽm nhúng trong dung dịch $\mathrm{ZnSO_4}$. Kẽm có tính khử mạnh hơn nên bị oxi hóa: $\mathrm{Zn \to Zn^{2+} + 2e}$. Lá kẽm mòn dần.`,
        r`Điện cực đồng nhúng trong dung dịch $\mathrm{CuSO_4}$. Ion $\mathrm{Cu^{2+}}$ nhận electron đi tới: $\mathrm{Cu^{2+} + 2e \to Cu}$. Đồng bám thêm vào lá đồng.`,
        r`Ở mạch ngoài, electron đi từ kẽm sang đồng. Chiều dòng điện quy ước thì ngược lại: từ đồng sang kẽm.`,
        r`Phản ứng chung của pin: $\mathrm{Zn + Cu^{2+} \to Zn^{2+} + Cu}$.`,
      ],
    },
    {
      type: "key",
      title: "Anode và cathode của pin",
      text: r`Anode là điện cực xảy ra quá trình oxi hóa. Trong pin, anode là cực âm (kim loại có tính khử mạnh hơn, $E^\circ$ nhỏ hơn). Cathode là điện cực xảy ra quá trình khử. Trong pin, cathode là cực dương ($E^\circ$ lớn hơn). Electron ở mạch ngoài luôn đi từ anode sang cathode.`,
    },
    {
      type: "text",
      text: r`Cầu muối để làm gì? Khi pin chạy, cốc kẽm có thêm ion $\mathrm{Zn^{2+}}$ nên thừa điện tích dương, cốc đồng mất bớt $\mathrm{Cu^{2+}}$ nên thừa điện tích âm. Nếu để vậy, pin sẽ ngừng rất nhanh. Cầu muối chứa dung dịch chất điện li (ví dụ $\mathrm{KCl}$ hoặc $\mathrm{KNO_3}$): anion đi về phía cốc kẽm, cation đi về phía cốc đồng. Nhờ đó hai dung dịch luôn trung hòa điện và mạch điện được khép kín.`,
    },
    { type: "heading", text: "Sức điện động chuẩn của pin" },
    {
      type: "key",
      title: "Công thức",
      text: r`$E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$. Cathode là cặp có $E^\circ$ lớn hơn nên $E^\circ_{\text{pin}}$ luôn dương. Hai cặp có $E^\circ$ càng cách xa nhau thì sức điện động chuẩn của pin càng lớn.`,
    },
    {
      type: "example",
      q: r`Tính sức điện động chuẩn của pin Zn–Cu. Cho $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V.`,
      steps: [
        r`Cặp $\mathrm{Cu^{2+}/Cu}$ có $E^\circ$ lớn hơn nên đồng là cathode, kẽm là anode.`,
        r`Áp dụng: $E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$.`,
        r`$E^\circ_{\text{pin}} = 0{,}34 - (-0{,}76) = 1{,}10$ V.`,
        r`Vậy sức điện động chuẩn của pin Zn–Cu là 1,10 V.`,
      ],
    },
    {
      type: "example",
      q: r`Một pin Galvani được ghép từ hai cặp $\mathrm{Ni^{2+}/Ni}$ ($E^\circ = -0{,}26$ V) và $\mathrm{Ag^+/Ag}$ ($E^\circ = +0{,}80$ V). Xác định anode, cathode, viết phản ứng của pin và tính $E^\circ_{\text{pin}}$.`,
      steps: [
        r`So sánh: $-0{,}26 < +0{,}80$. Nickel có tính khử mạnh hơn bạc.`,
        r`Anode (cực âm) là Ni: $\mathrm{Ni \to Ni^{2+} + 2e}$.`,
        r`Cathode (cực dương) là Ag: $\mathrm{Ag^+ + e \to Ag}$.`,
        r`Phản ứng của pin: $\mathrm{Ni + 2Ag^+ \to Ni^{2+} + 2Ag}$.`,
        r`$E^\circ_{\text{pin}} = 0{,}80 - (-0{,}26) = 1{,}06$ V.`,
      ],
    },
    { type: "heading", text: "Một số nguồn điện thường gặp" },
    {
      type: "table",
      table: {
        head: ["Nguồn điện", "Ưu điểm", "Nhược điểm"],
        rows: [
          ["Pin khô (kẽm – carbon)", "Rẻ, gọn, dùng cho điều khiển, đồng hồ, đèn pin.", "Dùng một lần, không sạc lại được; pin cũ có thể chảy nước làm hỏng thiết bị."],
          ["Acquy chì", "Sạc lại được nhiều lần, cho dòng điện lớn để khởi động xe, giá vừa phải.", "Nặng; chứa chì và sulfuric acid nên độc hại nếu thải bỏ bừa bãi."],
          ["Pin lithium-ion", "Sạc lại được, nhẹ, tích được nhiều năng lượng; dùng cho điện thoại, máy tính, xe điện.", "Giá cao; có thể cháy nổ khi bị va đập mạnh, quá nóng hoặc sạc sai cách."],
          ["Pin nhiên liệu hydrogen", "Chạy liên tục khi còn được cấp nhiên liệu; sản phẩm là nước nên sạch.", "Giá cao; khó lưu trữ và vận chuyển hydrogen."],
          ["Pin mặt trời", "Dùng ánh sáng mặt trời, không thải khí khi chạy.", "Phụ thuộc thời tiết, ngày đêm; cần diện tích lắp đặt lớn."],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Pin khô: vỏ kẽm là anode (cực âm), lõi than chì ở giữa là cực dương.`,
        r`Acquy chì: cực âm là chì, cực dương là $\mathrm{PbO_2}$, dung dịch điện li là $\mathrm{H_2SO_4}$. Khi sạc, các phản ứng xảy ra theo chiều ngược lại với lúc phóng điện.`,
        r`Pin nhiên liệu hydrogen: $\mathrm{H_2}$ bị oxi hóa ở anode, $\mathrm{O_2}$ bị khử ở cathode. Phản ứng chung: $\mathrm{2H_2 + O_2 \to 2H_2O}$.`,
        r`Pin mặt trời biến trực tiếp năng lượng ánh sáng thành điện năng. Nó không dựa vào phản ứng oxi hóa – khử nên không phải là pin điện hóa.`,
      ],
    },
    {
      type: "key",
      title: "Dùng pin an toàn",
      text: r`Pin và acquy chứa kim loại nặng và hóa chất độc hại. Không vứt pin cũ chung với rác sinh hoạt, hãy bỏ vào điểm thu gom pin. Không đốt, không đục thủng pin lithium-ion.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi pin Galvani Zn–Cu hoạt động, phát biểu nào sau đây đúng?`,
      options: [
        r`Điện cực đồng là anode và bị mòn dần.`,
        r`Electron đi trong dây dẫn từ điện cực kẽm sang điện cực đồng.`,
        r`Ở điện cực kẽm xảy ra quá trình khử ion $\mathrm{Zn^{2+}}$.`,
        r`Electron đi qua cầu muối từ cốc này sang cốc kia.`,
      ],
      answer: 1,
      explain: r`Kẽm có tính khử mạnh hơn nên là anode, bị oxi hóa: $\mathrm{Zn \to Zn^{2+} + 2e}$. Electron theo dây dẫn sang điện cực đồng, ở đó $\mathrm{Cu^{2+}}$ bị khử. Trong cầu muối chỉ có ion di chuyển, không có electron.`,
    },
    {
      kind: "choice",
      q: r`Cho $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V và $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V. Sức điện động chuẩn của pin Galvani Fe–Cu là`,
      options: [r`0,10 V.`, r`1,10 V.`, r`0,44 V.`, r`0,78 V.`],
      answer: 3,
      steps: [
        r`Cặp $\mathrm{Cu^{2+}/Cu}$ có $E^\circ$ lớn hơn nên Cu là cathode, Fe là anode.`,
        r`$E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 0{,}34 - (-0{,}44)$.`,
        r`$E^\circ_{\text{pin}} = 0{,}78$ V.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một học sinh lắp pin Galvani từ lá kẽm nhúng trong dung dịch $\mathrm{Zn(NO_3)_2}$ 1 M và lá bạc nhúng trong dung dịch $\mathrm{AgNO_3}$ 1 M, hai cốc nối với nhau bằng cầu muối $\mathrm{KNO_3}$. Cho $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V; $E^\circ_{\mathrm{Ag^+/Ag}} = +0{,}80$ V.`,
      statements: [
        {
          text: r`Lá kẽm là anode (cực âm) của pin.`,
          answer: true,
          explain: r`Cặp $\mathrm{Zn^{2+}/Zn}$ có $E^\circ$ nhỏ hơn nên Zn bị oxi hóa: $\mathrm{Zn \to Zn^{2+} + 2e}$. Điện cực xảy ra sự oxi hóa là anode, trong pin đó là cực âm.`,
        },
        {
          text: r`Sức điện động chuẩn của pin là 1,56 V.`,
          answer: true,
          steps: [
            r`Cathode là Ag ($E^\circ = +0{,}80$ V), anode là Zn ($E^\circ = -0{,}76$ V).`,
            r`$E^\circ_{\text{pin}} = 0{,}80 - (-0{,}76) = 1{,}56$ V.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Ở mạch ngoài, electron đi từ lá bạc sang lá kẽm.`,
          answer: false,
          explain: r`Electron sinh ra ở anode (kẽm) và đi theo dây dẫn sang cathode (bạc), tức là từ lá kẽm sang lá bạc.`,
        },
        {
          text: r`Khi pin hoạt động, khối lượng lá bạc giảm dần.`,
          answer: false,
          explain: r`Ở lá bạc xảy ra quá trình khử $\mathrm{Ag^+ + e \to Ag}$. Bạc sinh ra bám vào điện cực nên khối lượng lá bạc tăng. Lá kẽm mới là điện cực bị mòn.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Một cửa hàng xe điện giới thiệu các loại nguồn điện: acquy chì cho xe đạp điện đời cũ, pin lithium-ion cho xe máy điện đời mới, pin nhiên liệu hydrogen cho xe buýt thử nghiệm và tấm pin mặt trời lắp trên mái trạm sạc.`,
      statements: [
        {
          text: r`Acquy chì là nguồn điện có thể sạc lại nhiều lần.`,
          answer: true,
          explain: r`Khi sạc, các phản ứng ở hai điện cực của acquy chì xảy ra theo chiều ngược lại với lúc phóng điện, nên acquy dùng lại được nhiều lần.`,
        },
        {
          text: r`Khi hoạt động, pin nhiên liệu hydrogen thải ra chủ yếu là khí $\mathrm{CO_2}$.`,
          answer: false,
          explain: r`Phản ứng chung trong pin là $\mathrm{2H_2 + O_2 \to 2H_2O}$. Sản phẩm là nước, không có $\mathrm{CO_2}$.`,
        },
        {
          text: r`Tấm pin mặt trời tạo ra dòng điện nhờ phản ứng oxi hóa – khử giữa hai điện cực kim loại.`,
          answer: false,
          explain: r`Pin mặt trời biến trực tiếp năng lượng ánh sáng thành điện năng, không dựa vào phản ứng oxi hóa – khử. Nó không phải pin điện hóa.`,
        },
        {
          text: r`So với acquy chì, pin lithium-ion nhẹ hơn khi tích cùng một lượng điện năng.`,
          answer: true,
          explain: r`Pin lithium-ion tích được nhiều năng lượng trên mỗi kilôgam hơn hẳn acquy chì. Vì vậy nó được dùng cho điện thoại, máy tính xách tay và xe điện.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một pin Galvani Zn–Cu hoạt động một thời gian thì khối lượng điện cực kẽm giảm 1,30 g. Giả sử toàn bộ đồng sinh ra bám vào điện cực đồng. Khối lượng điện cực đồng tăng bao nhiêu gam? (Làm tròn kết quả đến hàng phần trăm.) Cho nguyên tử khối: Cu = 64; Zn = 65.`,
      answer: "1,28",
      steps: [
        r`Phản ứng của pin: $\mathrm{Zn + Cu^{2+} \to Zn^{2+} + Cu}$.`,
        r`Số mol Zn đã tan: $1{,}30 : 65 = 0{,}02$ mol.`,
        r`Theo phương trình, số mol Cu sinh ra bằng số mol Zn tan: $0{,}02$ mol.`,
        r`Khối lượng điện cực đồng tăng: $0{,}02 \cdot 64 = 1{,}28$ g.`,
      ],
    },
  ],
};

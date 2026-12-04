// Sinh học 11, chương 1 (Trao đổi chất và chuyển hoá năng lượng ở thực vật): Hô hấp ở thực vật.
const r = String.raw;

const overview = `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="hh-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="150" y="8" width="100" height="28" rx="6"/><rect x="140" y="80" width="120" height="28" rx="6"/>
<rect x="10" y="150" width="180" height="48" rx="6"/><rect x="220" y="150" width="170" height="48" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="200" y="27">Glucose</text><text x="200" y="99">2 pyruvic acid</text>
<text x="100" y="169" font-weight="bold">Hô hấp hiếu khí</text><text x="100" y="187" font-size="11">ty thể: Krebs + chuỗi truyền e⁻</text>
<text x="305" y="169" font-weight="bold">Lên men</text><text x="305" y="187" font-size="11">ethanol + CO₂ hoặc lactic acid</text>
<text x="100" y="218" font-size="11">CO₂, H₂O và nhiều ATP</text><text x="305" y="218" font-size="11">chỉ 2 ATP (từ đường phân)</text></g>
<g stroke-width="1.4" marker-end="url(#hh-arr)"><line x1="200" y1="38" x2="200" y2="76"/><line x1="180" y1="110" x2="110" y2="146"/><line x1="220" y1="110" x2="295" y2="146"/></g>
<g stroke="none" font-size="11"><text x="208" y="61">Đường phân (tế bào chất): 2 ATP</text><text x="132" y="126" text-anchor="end">có O₂</text><text x="268" y="126">thiếu O₂</text></g>
</svg>`;

export default {
  title: "Hô hấp ở thực vật",
  goals: [
    r`Viết được phương trình tổng quát, nêu được vai trò của hô hấp và nơi diễn ra các giai đoạn: đường phân, chu trình Krebs, chuỗi truyền electron.`,
    r`Phân biệt được hô hấp hiếu khí, lên men và hô hấp sáng; tính và dùng được hệ số hô hấp (RQ) để suy ra nguyên liệu hô hấp.`,
    r`Giải thích được ảnh hưởng của nhiệt độ, độ ẩm, $\mathrm{O_2}$, $\mathrm{CO_2}$ đến hô hấp và ứng dụng vào bảo quản nông sản.`,
  ],
  blocks: [
    { type: "heading", text: "Hô hấp là gì?" },
    {
      type: "text",
      text: r`Hô hấp ở thực vật là quá trình phân giải chất hữu cơ (chủ yếu là glucose) thành $\mathrm{CO_2}$ và $\mathrm{H_2O}$, giải phóng năng lượng. Một phần năng lượng được tích vào ATP, phần còn lại toả ra dưới dạng nhiệt. Mọi tế bào sống của cây đều hô hấp, cả ngày lẫn đêm; nơi hô hấp mạnh là hạt đang nảy mầm, hoa, quả đang lớn, đỉnh sinh trưởng.`,
    },
    {
      type: "key",
      title: "Phương trình tổng quát",
      text: r`$\mathrm{C_6H_{12}O_6 + 6O_2 \to 6CO_2 + 6H_2O}$ $+$ năng lượng (ATP và nhiệt).`,
    },
    {
      type: "list",
      items: [
        r`Tạo ATP cho các hoạt động sống: hút khoáng chủ động, vận chuyển, tổng hợp chất, sinh trưởng.`,
        r`Toả nhiệt giữ nhiệt độ thuận lợi cho các phản ứng (ví dụ hạt nảy mầm ấm lên).`,
        r`Tạo các sản phẩm trung gian (như keto acid) làm nguyên liệu tổng hợp amino acid, lipid và các chất khác.`,
      ],
    },
    { type: "heading", text: "Các con đường hô hấp" },
    {
      type: "figure",
      svg: overview,
      caption: r`Đường phân là chung. Có oxygen thì pyruvic acid vào ty thể và bị phân giải hoàn toàn; thiếu oxygen thì cây lên men.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Nơi diễn ra", "Kết quả chính (tính cho 1 glucose)"],
        rows: [
          ["Đường phân", "Tế bào chất", "Glucose thành 2 pyruvic acid; thu 2 ATP và 2 NADH"],
          ["Chu trình Krebs", "Chất nền ty thể", r`Pyruvic acid bị phân giải hoàn toàn thành $\mathrm{CO_2}$; tạo NADH, $\mathrm{FADH_2}$ và một ít ATP`],
          ["Chuỗi truyền electron", "Màng trong ty thể", r`Electron từ NADH, $\mathrm{FADH_2}$ đến $\mathrm{O_2}$ tạo $\mathrm{H_2O}$; tạo phần lớn ATP`],
        ],
      },
    },
    {
      type: "text",
      text: r`Hô hấp hiếu khí thu được khoảng $30 - 32$ ATP từ một glucose (một số tài liệu cũ ghi $36 - 38$ ATP). Lên men chỉ có đường phân tạo ATP, nên chỉ thu $2$ ATP. Lên men xảy ra khi rễ bị ngập úng hoặc hạt ngâm trong nước lâu; sản phẩm như ethanol tích luỹ gây độc cho tế bào.`,
    },
    {
      type: "key",
      title: "Hô hấp sáng",
      text: r`Xảy ra ở thực vật C3 khi ánh sáng mạnh, nắng nóng, $\mathrm{O_2}$ trong lá cao và $\mathrm{CO_2}$ thấp (khí khổng đóng). Khi đó Rubisco gắn $\mathrm{O_2}$ vào RuBP thay cho $\mathrm{CO_2}$. Quá trình đi qua ba bào quan: lục lạp, peroxisome, ty thể, thải $\mathrm{CO_2}$ nhưng không tạo ATP. Hô hấp sáng làm hao hụt sản phẩm quang hợp, nên làm giảm năng suất cây C3.`,
    },
    { type: "heading", text: "Hệ số hô hấp (RQ)" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Hệ số hô hấp là tỉ số giữa số phân tử $\mathrm{CO_2}$ thải ra và số phân tử $\mathrm{O_2}$ hấp thụ: $RQ = \dfrac{\mathrm{CO_2}}{\mathrm{O_2}}$. Nguyên liệu là carbohydrate: $RQ = 1$. Lipid (ít oxygen trong phân tử): $RQ < 1$, khoảng $0{,}7$. Organic acid (nhiều oxygen): $RQ > 1$.`,
    },
    {
      type: "example",
      q: r`Malic acid ($\mathrm{C_4H_6O_5}$) bị oxi hoá hoàn toàn: $\mathrm{C_4H_6O_5 + 3O_2 \to 4CO_2 + 3H_2O}$. Tính RQ và cho biết RQ lớn hơn hay nhỏ hơn 1.`,
      steps: [
        r`Kiểm tra cân bằng: C: $4 = 4$; H: $6 = 3 \cdot 2$; O: $5 + 6 = 11 = 8 + 3$. Phương trình đúng.`,
        r`Số $\mathrm{CO_2}$ thải ra: $4$; số $\mathrm{O_2}$ hấp thụ: $3$.`,
        r`$RQ = \dfrac{4}{3} \approx 1{,}33$.`,
        r`$RQ > 1$, đúng với nguyên liệu là organic acid (giàu oxygen).`,
      ],
    },
    {
      type: "example",
      q: r`Đo khí của hạt đang nảy mầm trong 1 giờ: hạt hấp thụ $25$ mL $\mathrm{O_2}$ và thải $17{,}5$ mL $\mathrm{CO_2}$ (cùng điều kiện nhiệt độ, áp suất). Hạt này đang dùng chủ yếu nguyên liệu gì để hô hấp?`,
      steps: [
        r`Ở cùng điều kiện, tỉ lệ thể tích khí bằng tỉ lệ số phân tử.`,
        r`$RQ = \dfrac{17{,}5}{25} = 0{,}7$.`,
        r`$RQ \approx 0{,}7 < 1$ là đặc trưng của lipid.`,
        r`Vậy hạt đang hô hấp chủ yếu bằng lipid, như hạt lạc, hạt hướng dương.`,
      ],
    },
    { type: "heading", text: "Yếu tố ảnh hưởng và bảo quản nông sản" },
    {
      type: "list",
      items: [
        r`Nhiệt độ: hô hấp tăng theo nhiệt độ đến mức tối ưu (khoảng $30 - 35$ °C) rồi giảm vì enzyme bị bất hoạt.`,
        r`Nước: hàm lượng nước càng cao, hô hấp càng mạnh. Hạt khô hô hấp rất yếu.`,
        r`$\mathrm{O_2}$: thiếu oxygen, cây chuyển sang lên men, ít ATP và tích chất độc.`,
        r`$\mathrm{CO_2}$: nồng độ $\mathrm{CO_2}$ cao ức chế hô hấp.`,
      ],
    },
    {
      type: "text",
      text: r`Bảo quản nông sản là giảm hô hấp đến mức tối thiểu (nhưng không làm chết hạt giống, rau quả): bảo quản khô (phơi hạt thật khô), bảo quản lạnh (rau quả trong ngăn mát), bảo quản trong khí quyển có nồng độ $\mathrm{CO_2}$ cao. Hô hấp mạnh khi bảo quản làm hao hụt chất hữu cơ, tăng nhiệt độ và độ ẩm, khiến nông sản nhanh hỏng.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cây hô hấp cả ngày lẫn đêm, không chỉ ban đêm.`,
        r`Đường phân diễn ra ở tế bào chất, không phải ở ty thể. Chu trình Krebs ở chất nền ty thể; chuỗi truyền electron ở màng trong ty thể.`,
        r`Hô hấp sáng không tạo ATP, chỉ gặp ở C3, và cần ánh sáng mạnh; đừng nhầm với hô hấp ty thể bình thường.`,
        r`RQ là $\mathrm{CO_2}$ chia $\mathrm{O_2}$, không phải ngược lại.`,
        r`Bảo quản không có nghĩa là dừng hẳn hô hấp: hạt giống chết sẽ không nảy mầm được.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Giai đoạn đường phân diễn ra ở`,
      options: [r`chất nền ty thể.`, r`màng trong ty thể.`, r`tế bào chất.`, r`lục lạp.`],
      answer: 2,
      explain: r`Đường phân diễn ra ở tế bào chất, cả khi có hay không có oxygen. Chu trình Krebs ở chất nền ty thể, chuỗi truyền electron ở màng trong ty thể.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào giúp bảo quản hạt giống lâu nhất mà hạt vẫn nảy mầm được?`,
      options: [
        r`Phơi thật khô rồi cất nơi khô, mát.`,
        r`Ngâm hạt trong nước để giữ ẩm.`,
        r`Cất hạt nơi nóng, ẩm, kín gió.`,
        r`Tăng nồng độ $\mathrm{O_2}$ trong kho để hạt không bị lên men.`,
      ],
      answer: 0,
      explain: r`Hạt khô và nhiệt độ thấp làm hô hấp rất yếu, ít hao chất dự trữ, hạt vẫn sống. Ngâm nước, nóng ẩm hay nhiều $\mathrm{O_2}$ đều làm hô hấp mạnh lên.`,
    },
    {
      kind: "choice",
      q: r`Hạt đang nảy mầm hấp thụ $30$ mL $\mathrm{O_2}$ và thải $21$ mL $\mathrm{CO_2}$ trong cùng thời gian, cùng điều kiện. Hạt này nhiều khả năng là`,
      options: [
        r`hạt lúa, nguyên liệu hô hấp chủ yếu là tinh bột.`,
        r`hạt lạc, nguyên liệu hô hấp chủ yếu là lipid.`,
        r`hạt ngô, nguyên liệu hô hấp chủ yếu là carbohydrate.`,
        r`một hạt đang dùng chủ yếu organic acid để hô hấp.`,
      ],
      answer: 1,
      explain: r`$RQ = \dfrac{21}{30} = 0{,}7 < 1$, đặc trưng cho lipid. Tinh bột, carbohydrate cho $RQ = 1$; organic acid cho $RQ > 1$.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về hô hấp sáng?`,
      options: [
        r`Xảy ra chủ yếu ở thực vật C4 và tạo nhiều ATP.`,
        r`Xảy ra ở mọi tế bào trong điều kiện tối.`,
        r`Xảy ra ở thực vật CAM vào ban đêm khi khí khổng mở.`,
        r`Xảy ra ở thực vật C3 khi ánh sáng mạnh, $\mathrm{O_2}$ cao, $\mathrm{CO_2}$ thấp; liên quan đến lục lạp, peroxisome và ty thể.`,
      ],
      answer: 3,
      explain: r`Hô hấp sáng do Rubisco gắn $\mathrm{O_2}$ thay $\mathrm{CO_2}$, gặp ở C3 khi nắng nóng, khí khổng đóng. Nó đi qua lục lạp, peroxisome, ty thể và không tạo ATP.`,
    },
    {
      kind: "tf",
      q: r`Ba bình kín cách nhiệt, mỗi bình chứa $500$ g hạt đậu: bình 1 hạt đang nảy mầm; bình 2 hạt khô; bình 3 hạt nảy mầm đã luộc chín. Mỗi bình có một cốc nước vôi trong và một nhiệt kế. Sau 24 giờ, nhiệt độ tăng: bình 1 tăng $3{,}5$ °C, bình 2 tăng $0{,}3$ °C, bình 3 không đổi.`,
      statements: [
        {
          text: r`Nước vôi trong ở bình 1 vẩn đục nhiều nhất vì hạt nảy mầm thải nhiều $\mathrm{CO_2}$.`,
          answer: true,
          explain: r`Hạt nảy mầm hô hấp mạnh, thải nhiều $\mathrm{CO_2}$; $\mathrm{CO_2}$ làm nước vôi trong vẩn đục.`,
        },
        {
          text: r`Hạt khô hô hấp rất yếu vì hàm lượng nước trong hạt thấp.`,
          answer: true,
          explain: r`Hô hấp phụ thuộc vào lượng nước trong tế bào. Hạt khô ít nước nên hô hấp yếu, toả nhiệt rất ít.`,
        },
        {
          text: r`Nhiệt độ bình 3 không tăng vì hạt luộc chín chuyển sang lên men, không toả nhiệt.`,
          answer: false,
          explain: r`Hạt luộc chín đã chết, enzyme bị phá huỷ nên không có cả hô hấp lẫn lên men. Bình 3 là đối chứng cho thấy nhiệt ở bình 1 do hạt sống tạo ra.`,
        },
        {
          text: r`Toàn bộ năng lượng giải phóng từ hô hấp của hạt ở bình 1 được tích luỹ trong ATP.`,
          answer: false,
          explain: r`Chỉ một phần năng lượng được tích vào ATP; phần còn lại toả ra dưới dạng nhiệt, chính là lí do nhiệt độ bình 1 tăng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Palmitic acid bị oxi hoá hoàn toàn theo phương trình $\mathrm{C_{16}H_{32}O_2 + 23O_2 \to 16CO_2 + 16H_2O}$. Tính hệ số hô hấp RQ. (Làm tròn đến hàng phần trăm.)`,
      answer: "0,70",
      steps: [
        r`Số $\mathrm{CO_2}$ thải ra: $16$; số $\mathrm{O_2}$ hấp thụ: $23$.`,
        r`$RQ = \dfrac{16}{23} \approx 0{,}6957$.`,
        r`Làm tròn: $0{,}70$. Giá trị nhỏ hơn 1, đúng với nguyên liệu là lipid.`,
      ],
    },
  ],
};

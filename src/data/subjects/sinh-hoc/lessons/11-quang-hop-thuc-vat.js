// Sinh học 11, chương 1 (Trao đổi chất và chuyển hoá năng lượng ở thực vật): Quang hợp ở thực vật, pha sáng và pha tối.
const r = String.raw;

const overview = `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="qh-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="10" y="50" width="150" height="110" rx="10"/><rect x="240" y="50" width="150" height="110" rx="10"/></g>
<g stroke="none" text-anchor="middle"><text x="85" y="100" font-weight="bold">Pha sáng</text><text x="85" y="117" font-size="11">màng thylakoid</text>
<text x="315" y="96" font-weight="bold">Pha tối</text><text x="315" y="113" font-size="11">chu trình Calvin</text><text x="315" y="128" font-size="11">chất nền lục lạp</text>
<text x="55" y="14" font-size="11">Ánh sáng</text><text x="125" y="14" font-size="11">H₂O</text><text x="315" y="14" font-size="11">CO₂</text>
<text x="85" y="214" font-size="11">O₂</text><text x="315" y="214" font-size="11">đường (C₆H₁₂O₆)</text>
<text x="200" y="77" font-size="11">ATP, NADPH</text><text x="200" y="150" font-size="11">ADP, Pi, NADP⁺</text></g>
<g stroke-width="1.4" marker-end="url(#qh-arr)"><line x1="55" y1="20" x2="55" y2="46"/><line x1="125" y1="20" x2="125" y2="46"/><line x1="315" y1="20" x2="315" y2="46"/>
<line x1="85" y1="162" x2="85" y2="198"/><line x1="315" y1="162" x2="315" y2="198"/>
<line x1="162" y1="86" x2="236" y2="86"/><line x1="238" y1="130" x2="164" y2="130"/></g>
</svg>`;

const calvin = `<svg viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="qh-cv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="50" y="36" width="80" height="26" rx="6"/><rect x="226" y="36" width="88" height="26" rx="6"/><rect x="140" y="156" width="80" height="26" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="90" y="54">RuBP (5C)</text><text x="270" y="54">3-PGA (3C)</text><text x="180" y="174">G3P (3C)</text>
<text x="178" y="26" font-size="11">+ CO₂ (enzyme Rubisco)</text><text x="178" y="76" font-size="11">1. Cố định CO₂</text></g>
<g stroke="none" font-size="11"><text x="250" y="112">2. Khử</text><text x="250" y="127">(ATP, NADPH)</text>
<text x="112" y="112" text-anchor="end">3. Tái sinh</text><text x="112" y="127" text-anchor="end">(ATP)</text>
<text x="268" y="166">glucose,</text><text x="268" y="181">tinh bột...</text></g>
<g fill="none" stroke-width="1.4" marker-end="url(#qh-cv)"><line x1="132" y1="49" x2="222" y2="49"/><line x1="262" y1="64" x2="204" y2="152"/><line x1="158" y1="154" x2="98" y2="66"/><line x1="222" y1="169" x2="262" y2="169"/></g>
</svg>`;

export default {
  title: "Quang hợp ở thực vật: pha sáng và pha tối",
  goals: [
    r`Viết được phương trình tổng quát của quang hợp, nêu được vai trò của quang hợp và vai trò của các sắc tố quang hợp.`,
    r`Trình bày được diễn biến, nơi xảy ra, nguyên liệu và sản phẩm của pha sáng và pha tối (chu trình Calvin).`,
    r`Tính được số ATP, NADPH và $\mathrm{CO_2}$ cần cho tổng hợp chất hữu cơ, và giải thích được thí nghiệm về nguồn gốc oxygen.`,
  ],
  blocks: [
    { type: "heading", text: "Quang hợp là gì?" },
    {
      type: "text",
      text: r`Quang hợp là quá trình lục lạp dùng năng lượng ánh sáng để tổng hợp chất hữu cơ (đường) từ $\mathrm{CO_2}$ và nước, đồng thời giải phóng oxygen.`,
    },
    {
      type: "key",
      title: "Phương trình tổng quát",
      text: r`$\mathrm{6CO_2 + 12H_2O \to C_6H_{12}O_6 + 6O_2 + 6H_2O}$ (cần ánh sáng và diệp lục). Toàn bộ oxygen giải phóng đến từ nước, không đến từ $\mathrm{CO_2}$.`,
    },
    {
      type: "list",
      items: [
        r`Tạo chất hữu cơ: nguồn thức ăn cho gần như mọi sinh vật, nguyên liệu cho công nghiệp, dược liệu.`,
        r`Chuyển quang năng thành hoá năng trong chất hữu cơ: nguồn năng lượng cho sinh giới.`,
        r`Điều hoà không khí: hấp thụ $\mathrm{CO_2}$, giải phóng $\mathrm{O_2}$.`,
      ],
    },
    { type: "heading", text: "Lá, lục lạp và sắc tố" },
    {
      type: "text",
      text: r`Lá là cơ quan quang hợp chính: phiến lá mỏng, rộng; có nhiều khí khổng để $\mathrm{CO_2}$ đi vào; có hệ gân dẫn nước đến và đưa sản phẩm đi. Mô giậu chứa nhiều lục lạp. Trong lục lạp, các túi dẹt thylakoid xếp chồng thành grana; xung quanh là chất nền (stroma).`,
    },
    {
      type: "table",
      table: {
        head: ["Sắc tố", "Vai trò"],
        rows: [
          ["Diệp lục a", "Hấp thụ ánh sáng; diệp lục a ở trung tâm phản ứng trực tiếp chuyển quang năng thành hoá năng"],
          ["Diệp lục b", "Hấp thụ ánh sáng rồi truyền năng lượng cho diệp lục a"],
          ["Carotenoid (carotene, xanthophyll)", "Hấp thụ ánh sáng, truyền năng lượng cho diệp lục; bảo vệ diệp lục khỏi ánh sáng quá mạnh"],
        ],
      },
    },
    {
      type: "text",
      text: r`Năng lượng được truyền theo chiều: carotenoid $\to$ diệp lục b $\to$ diệp lục a $\to$ diệp lục a ở trung tâm phản ứng. Diệp lục hấp thụ mạnh ánh sáng đỏ và xanh tím, hấp thụ rất ít ánh sáng lục (phản xạ lại), nên lá có màu xanh lục.`,
    },
    { type: "heading", text: "Hai pha của quang hợp" },
    {
      type: "figure",
      svg: overview,
      caption: r`Pha sáng tạo ATP và NADPH cho pha tối; pha tối trả lại ADP, Pi và $\mathrm{NADP^+}$ cho pha sáng.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Pha sáng", "Pha tối (chu trình Calvin)"],
        rows: [
          ["Nơi xảy ra", "Màng thylakoid", "Chất nền lục lạp"],
          ["Nguyên liệu", r`Ánh sáng, $\mathrm{H_2O}$, ADP, Pi, $\mathrm{NADP^+}$`, r`$\mathrm{CO_2}$, ATP, NADPH`],
          ["Sản phẩm", r`ATP, NADPH, $\mathrm{O_2}$`, r`Đường (G3P rồi glucose, tinh bột...), ADP, Pi, $\mathrm{NADP^+}$`],
          ["Cần ánh sáng?", "Cần trực tiếp", "Không cần trực tiếp, nhưng cần ATP và NADPH từ pha sáng"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Pha sáng: sắc tố hấp thụ ánh sáng, diệp lục a ở trung tâm phản ứng bị kích thích và mất electron. Electron đi qua chuỗi truyền electron trên màng thylakoid, tạo ATP và khử $\mathrm{NADP^+}$ thành NADPH.`,
        r`Quang phân li nước bù electron cho diệp lục: $\mathrm{2H_2O \to 4H^+ + 4e^- + O_2}$. Oxygen sinh ra ở đây và thoát ra ngoài.`,
      ],
    },
    {
      type: "figure",
      svg: calvin,
      caption: r`Ba giai đoạn của chu trình Calvin: cố định $\mathrm{CO_2}$, khử 3-PGA thành G3P, tái sinh RuBP.`,
    },
    {
      type: "list",
      items: [
        r`Cố định: $\mathrm{CO_2}$ gắn vào chất nhận RuBP (ribulose-1,5-bisphosphate, 5C) nhờ enzyme Rubisco, tạo 3-PGA (3-phosphoglycerate, 3C). Đây là sản phẩm ổn định đầu tiên, nên các cây chỉ có chu trình này gọi là thực vật C3.`,
        r`Khử: 3-PGA được khử thành G3P (glyceraldehyde-3-phosphate) nhờ ATP và NADPH.`,
        r`Tái sinh: phần lớn G3P được dùng để tạo lại RuBP, tốn thêm ATP. Phần G3P còn lại đi ra tổng hợp glucose, tinh bột, sucrose và các chất khác.`,
      ],
    },
    {
      type: "key",
      title: "Số liệu cần nhớ của chu trình Calvin",
      text: r`Mỗi phân tử $\mathrm{CO_2}$ được cố định tốn $3$ ATP và $2$ NADPH. Tổng hợp $1$ glucose cần $6$ $\mathrm{CO_2}$, tức $18$ ATP và $12$ NADPH.`,
    },
    {
      type: "example",
      q: r`Tính số ATP và NADPH mà pha sáng phải cung cấp để chu trình Calvin cố định $12$ phân tử $\mathrm{CO_2}$. Từ đó cho biết lượng chất này đủ tổng hợp bao nhiêu glucose.`,
      steps: [
        r`Mỗi $\mathrm{CO_2}$ cần $3$ ATP và $2$ NADPH.`,
        r`ATP: $12 \cdot 3 = 36$. NADPH: $12 \cdot 2 = 24$.`,
        r`Mỗi glucose có $6$ C, cần $6$ $\mathrm{CO_2}$, nên $12$ $\mathrm{CO_2}$ tạo $12 : 6 = 2$ glucose.`,
        r`Vậy cần $36$ ATP và $24$ NADPH, đủ tổng hợp $2$ phân tử glucose.`,
      ],
    },
    {
      type: "example",
      q: r`Thí nghiệm: cho tảo quang hợp trong nước có oxygen được đánh dấu là đồng vị nặng $^{18}\mathrm{O}$ ($\mathrm{H_2^{18}O}$), còn $\mathrm{CO_2}$ bình thường. Khí $\mathrm{O_2}$ thoát ra chứa $^{18}\mathrm{O}$. Làm ngược lại, đánh dấu oxygen trong $\mathrm{CO_2}$, thì $\mathrm{O_2}$ thoát ra không có $^{18}\mathrm{O}$. Kết luận gì?`,
      steps: [
        r`Khi chỉ nước được đánh dấu, $\mathrm{O_2}$ mang dấu: oxygen của $\mathrm{O_2}$ đến từ nước.`,
        r`Khi chỉ $\mathrm{CO_2}$ được đánh dấu, $\mathrm{O_2}$ không mang dấu: oxygen của $\mathrm{CO_2}$ không đi vào $\mathrm{O_2}$ (nó đi vào đường và nước tạo mới).`,
        r`Điều này khớp với quang phân li nước ở pha sáng.`,
        r`Kết luận: $\mathrm{O_2}$ do quang hợp giải phóng có nguồn gốc từ nước.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`$\mathrm{O_2}$ đến từ $\mathrm{H_2O}$, không đến từ $\mathrm{CO_2}$.`,
        r`"Pha tối" không có nghĩa là xảy ra ban đêm. Nó diễn ra ban ngày, cùng lúc với pha sáng, vì cần ATP và NADPH do pha sáng liên tục cung cấp.`,
        r`Chất nhận $\mathrm{CO_2}$ là RuBP (5C); sản phẩm ổn định đầu tiên là 3-PGA (3C). Đừng nhầm hai chất này.`,
        r`Pha sáng tạo NADPH (dùng cho khử), không tạo NADH; NADH là của hô hấp.`,
        r`Lá xanh vì diệp lục phản xạ ánh sáng lục, không phải vì hấp thụ ánh sáng lục.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Oxygen giải phóng trong quang hợp có nguồn gốc từ`,
      options: [r`$\mathrm{CO_2}$.`, r`$\mathrm{H_2O}$.`, r`glucose.`, r`RuBP.`],
      answer: 1,
      explain: r`Oxygen sinh ra từ quang phân li nước ở pha sáng: $\mathrm{2H_2O \to 4H^+ + 4e^- + O_2}$.`,
    },
    {
      kind: "choice",
      q: r`Trong chu trình Calvin, chất nhận $\mathrm{CO_2}$ là`,
      options: [r`3-PGA.`, r`G3P.`, r`RuBP.`, r`PEP.`],
      answer: 2,
      explain: r`RuBP (5C) nhận $\mathrm{CO_2}$ nhờ Rubisco, tạo 3-PGA. G3P là sản phẩm của giai đoạn khử; PEP là chất nhận $\mathrm{CO_2}$ ở thực vật C4 và CAM.`,
    },
    {
      kind: "choice",
      q: r`Sắc tố nào trực tiếp chuyển hoá năng lượng ánh sáng thành năng lượng hoá học ở trung tâm phản ứng?`,
      options: [r`Diệp lục a.`, r`Diệp lục b.`, r`Carotene.`, r`Xanthophyll.`],
      answer: 0,
      explain: r`Chỉ diệp lục a ở trung tâm phản ứng mới trực tiếp chuyển quang năng thành hoá năng. Diệp lục b và carotenoid là sắc tố phụ, hấp thụ ánh sáng rồi truyền năng lượng cho diệp lục a.`,
    },
    {
      kind: "tf",
      q: r`Tảo đang quang hợp ổn định dưới ánh sáng, được cung cấp đủ $\mathrm{CO_2}$. Người ta đột ngột tắt đèn và đo hàm lượng hai chất trong lục lạp: hàm lượng 3-PGA tăng lên, còn hàm lượng RuBP giảm xuống.`,
      statements: [
        {
          text: r`3-PGA tăng vì tắt đèn thì không còn ATP và NADPH để khử 3-PGA thành G3P.`,
          answer: true,
          explain: r`Pha sáng dừng, ATP và NADPH cạn dần nên 3-PGA không được khử và tích lại.`,
        },
        {
          text: r`RuBP giảm vì vẫn bị dùng để cố định $\mathrm{CO_2}$ nhưng không được tái sinh.`,
          answer: true,
          explain: r`Cố định $\mathrm{CO_2}$ không cần ATP nên vẫn tiêu thụ RuBP; tái sinh RuBP cần ATP nên bị dừng.`,
        },
        {
          text: r`Pha tối không cần ánh sáng nên chu trình Calvin tiếp tục bình thường trong tối kéo dài.`,
          answer: false,
          explain: r`Chu trình Calvin cần ATP và NADPH từ pha sáng; trong tối lâu, nó dừng lại.`,
        },
        {
          text: r`Nếu vẫn giữ ánh sáng nhưng ngừng cung cấp $\mathrm{CO_2}$, thì 3-PGA tăng và RuBP giảm.`,
          answer: false,
          explain: r`Ngừng $\mathrm{CO_2}$ thì RuBP không được dùng để cố định nên tích lại, còn 3-PGA vẫn bị khử tiếp mà không được tạo mới nên giảm. Kết quả ngược lại: RuBP tăng, 3-PGA giảm.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Để tổng hợp $3$ phân tử glucose, chu trình Calvin cần pha sáng cung cấp bao nhiêu phân tử ATP?`,
      answer: "54",
      steps: [
        r`$1$ glucose cần $6$ $\mathrm{CO_2}$; $3$ glucose cần $18$ $\mathrm{CO_2}$.`,
        r`Mỗi $\mathrm{CO_2}$ cần $3$ ATP.`,
        r`Số ATP: $18 \cdot 3 = 54$.`,
      ],
    },
    {
      kind: "short",
      q: r`Mỗi phân tử NADPH được tạo ra nhận $2$ electron, và các electron này đến từ quang phân li nước ($\mathrm{2H_2O \to 4H^+ + 4e^- + O_2}$). Khi pha sáng tạo đủ NADPH để chu trình Calvin tổng hợp $2$ phân tử glucose, có bao nhiêu phân tử $\mathrm{O_2}$ được giải phóng?`,
      answer: "12",
      steps: [
        r`$2$ glucose cần $2 \cdot 12 = 24$ NADPH.`,
        r`Số electron cần: $24 \cdot 2 = 48$.`,
        r`Mỗi $\mathrm{O_2}$ giải phóng đi kèm $4$ electron, nên số $\mathrm{O_2}$ là $48 : 4 = 12$.`,
        r`Kết quả khớp với phương trình tổng quát: mỗi glucose ứng với $6$ $\mathrm{O_2}$. Đáp số: $12$.`,
      ],
    },
  ],
};

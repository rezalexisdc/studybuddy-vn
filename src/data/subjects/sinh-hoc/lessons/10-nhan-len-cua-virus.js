// Sinh học 10, chương 7 (Virus và ứng dụng): Quá trình nhân lên của virus trong tế bào chủ.
const r = String.raw;

const nlStages = `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<line x1="10" y1="72" x2="120" y2="72" stroke-width="3"/>
<text x="65" y="88" text-anchor="middle" font-size="10.5" stroke="none">thành tế bào chủ</text>
<g transform="translate(65 70) rotate(0) scale(1.6)" fill="none" stroke-width="0.87"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(200 70) rotate(0) scale(1.6)" fill="none" stroke-width="0.87"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<line x1="145" y1="72" x2="255" y2="72" stroke-width="3"/><path d="M200 74 q-6 4 0 8 t0 8" fill="none" stroke-width="1.8"/>
<path d="M200 62 v12" stroke-width="1" stroke-dasharray="2 2"/>
<rect x="280" y="12" width="110" height="78" rx="18" fill="none" stroke-width="1.4"/>
<path d="M292 34 q3 -6 6 0 t6 0 t6 0" fill="none" stroke-width="1.6"/>
<path d="M330 28 q3 -6 6 0 t6 0 t6 0" fill="none" stroke-width="1.6"/>
<path d="M350 70 q3 -6 6 0 t6 0 t6 0" fill="none" stroke-width="1.6"/>
<path d="M296 66 q3 -6 6 0 t6 0 t6 0" fill="none" stroke-width="1.6"/>
<polygon points="318,44 324.9,48 324.9,56 318,60 311.1,56 311.1,48" fill="none" stroke-width="1.4"/>
<polygon points="372,26 378.9,30 378.9,38 372,42 365.1,38 365.1,30" fill="none" stroke-width="1.4"/>
<polygon points="332,68 338.9,72 338.9,80 332,84 325.1,80 325.1,72" fill="none" stroke-width="1.4"/>
<g stroke-width="2"><line x1="300" y1="48" x2="300" y2="56"/><line x1="356" y1="48" x2="356" y2="56"/><line x1="376" y1="62" x2="376" y2="70"/></g>
<rect x="72" y="138" width="110" height="78" rx="18" fill="none" stroke-width="1.4"/>
<g transform="translate(95 178) rotate(0) scale(0.9)" fill="none" stroke-width="1.56"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(127 170) rotate(0) scale(0.9)" fill="none" stroke-width="1.56"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(159 178) rotate(0) scale(0.9)" fill="none" stroke-width="1.56"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(110 210) rotate(0) scale(0.9)" fill="none" stroke-width="1.56"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(146 210) rotate(0) scale(0.9)" fill="none" stroke-width="1.56"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<path d="M232 146 q-18 4 -20 26 M212 186 q2 26 22 30 M246 216 h30 M300 216 q18 -4 20 -26 M322 176 q-2 -26 -22 -30 M286 138 h-26" fill="none" stroke-width="1.4"/>
<g transform="translate(246 178) rotate(0) scale(0.85)" fill="none" stroke-width="1.65"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(290 180) rotate(0) scale(0.85)" fill="none" stroke-width="1.65"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(268 212) rotate(0) scale(0.85)" fill="none" stroke-width="1.65"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(354 172) rotate(20) scale(0.85)" fill="none" stroke-width="1.65"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(352 214) rotate(-15) scale(0.85)" fill="none" stroke-width="1.65"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(205 168) rotate(-15) scale(0.85)" fill="none" stroke-width="1.65"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="65" y="108">1. Hấp phụ</text><text x="200" y="108">2. Xâm nhập</text><text x="335" y="108">3. Tổng hợp</text><text x="127" y="240">4. Lắp ráp</text><text x="267" y="240">5. Giải phóng</text></g>
</svg>`;

const nlCycles = `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="nl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<ellipse cx="55" cy="130" rx="42" ry="28" fill="none" stroke-width="1.4"/>
<circle cx="45" cy="134" r="11" fill="none" stroke-width="1.4"/>
<g transform="translate(62 103) rotate(0) scale(1.0)" fill="none" stroke-width="1.4"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<path d="M62 106 q-5 4 0 8 t0 8" fill="none" stroke-width="1.6"/>
<text x="55" y="178" text-anchor="middle" font-size="11" stroke="none">phage bơm DNA</text>
<g stroke-width="1.4" fill="none" marker-end="url(#nl-arrow)"><line x1="92" y1="112" x2="146" y2="66"/><line x1="92" y1="150" x2="146" y2="196"/><line x1="244" y1="52" x2="282" y2="52"/><line x1="244" y1="208" x2="282" y2="208"/></g>
<ellipse cx="200" cy="52" rx="42" ry="28" fill="none" stroke-width="1.4"/>
<polygon points="180,36 186.9,40 186.9,48 180,52 173.1,48 173.1,40" fill="none" stroke-width="1.4"/>
<polygon points="200,54 206.9,58 206.9,66 200,70 193.1,66 193.1,58" fill="none" stroke-width="1.4"/>
<polygon points="220,36 226.9,40 226.9,48 220,52 213.1,48 213.1,40" fill="none" stroke-width="1.4"/>
<polygon points="200,28 206.9,32 206.9,40 200,44 193.1,40 193.1,32" fill="none" stroke-width="1.4"/>
<polygon points="184,56 190.9,60 190.9,68 184,72 177.1,68 177.1,60" fill="none" stroke-width="1.4"/>
<polygon points="218,56 224.9,60 224.9,68 218,72 211.1,68 211.1,60" fill="none" stroke-width="1.4"/>
<path d="M318 30 q-20 6 -22 22 M298 64 q6 14 22 16 M338 80 q20 -4 24 -22 M362 46 q-4 -14 -22 -18" fill="none" stroke-width="1.4"/>
<g transform="translate(330 62) rotate(0) scale(0.75)" fill="none" stroke-width="1.87"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(310 40) rotate(-25) scale(0.75)" fill="none" stroke-width="1.87"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(374 44) rotate(25) scale(0.75)" fill="none" stroke-width="1.87"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(384 88) rotate(30) scale(0.75)" fill="none" stroke-width="1.87"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<g transform="translate(300 102) rotate(-20) scale(0.75)" fill="none" stroke-width="1.87"><polygon points="0,-30 6.9,-26 6.9,-18 0,-14 -6.9,-18 -6.9,-26"/><rect x="-2" y="-14" width="4" height="10"/><line x1="-6" y1="-4" x2="6" y2="-4"/><line x1="-5" y1="-4" x2="-9" y2="2"/><line x1="5" y1="-4" x2="9" y2="2"/></g>
<ellipse cx="200" cy="208" rx="42" ry="28" fill="none" stroke-width="1.4"/>
<circle cx="200" cy="208" r="13" fill="none" stroke-width="1.4"/><path d="M206.5 196.7 A13 13 0 0 1 212.8 210.3" fill="none" stroke-width="4.5"/>
<ellipse cx="335" cy="190" rx="34" ry="20" fill="none" stroke-width="1.4"/><circle cx="335" cy="190" r="9" fill="none" stroke-width="1.4"/><path d="M339.5 182.2 A9 9 0 0 1 343.9 191.6" fill="none" stroke-width="4.5"/>
<ellipse cx="335" cy="234" rx="34" ry="20" fill="none" stroke-width="1.4"/><circle cx="335" cy="234" r="9" fill="none" stroke-width="1.4"/><path d="M339.5 226.2 A9 9 0 0 1 343.9 235.6" fill="none" stroke-width="4.5"/>
<line x1="164" y1="248" x2="193" y2="216" stroke-width="0.8"/>
<line x1="200" y1="178" x2="200" y2="84" stroke-width="1.3" stroke-dasharray="5 3" marker-end="url(#nl-arrow)"/>
<g stroke="none" font-size="11"><text x="207" y="124">tác nhân kích thích</text><text x="207" y="138">(tia UV, hoá chất)</text><text x="150" y="256" text-anchor="middle">prophage</text><text x="263" y="196" text-anchor="middle">phân chia</text></g>
<g stroke="none" font-weight="bold" text-anchor="middle"><text x="110" y="24">Chu trình tan</text><text x="86" y="228">Chu trình</text><text x="86" y="243">tiềm tan</text></g>
</svg>`;

export default {
  title: "Quá trình nhân lên của virus trong tế bào chủ",
  goals: [
    r`Trình bày được năm giai đoạn nhân lên của virus trong tế bào chủ: hấp phụ, xâm nhập, tổng hợp, lắp ráp, giải phóng.`,
    r`Phân biệt được chu trình tan và chu trình tiềm tan ở phage; nêu được điểm đặc biệt trong sự nhân lên của HIV.`,
    r`Giải thích được tính đặc hiệu vật chủ của virus và tính được số virus tạo ra từ số liệu thí nghiệm.`,
  ],
  blocks: [
    { type: "heading", text: "Năm giai đoạn nhân lên" },
    {
      type: "text",
      text: r`Virus không phân đôi như vi khuẩn. Một hạt virus đi vào tế bào, "ra lệnh" cho tế bào sản xuất các bộ phận của virus, rồi các bộ phận được lắp lại thành hàng trăm virus mới. Quá trình này gồm năm giai đoạn; phage (virus kí sinh vi khuẩn) là ví dụ dễ hình dung nhất.`,
    },
    {
      type: "figure",
      svg: nlStages,
      caption: r`Năm giai đoạn nhân lên của phage trong tế bào vi khuẩn. Chỉ có nucleic acid của phage đi vào tế bào; vỏ capsid ở lại bên ngoài.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Diễn biến"],
        rows: [
          ["1. Hấp phụ", "Protein bề mặt (gai glycoprotein hoặc protein đuôi) của virus liên kết đặc hiệu với thụ thể trên bề mặt tế bào chủ"],
          ["2. Xâm nhập", "Phage: enzyme ở đuôi phá thành tế bào, bơm nucleic acid vào trong, vỏ ở ngoài. Virus động vật: cả nucleocapsid vào tế bào (nhập bào hoặc dung hợp màng), sau đó cởi vỏ, giải phóng nucleic acid"],
          ["3. Tổng hợp", "Virus dùng nguyên liệu, enzyme, ribosome và năng lượng của tế bào chủ để tổng hợp nucleic acid và protein của mình"],
          ["4. Lắp ráp", "Nucleic acid và vỏ capsid lắp ráp thành các virus mới"],
          ["5. Giải phóng", "Virus phá vỡ tế bào để ra ngoài (phage, nhiều virus trần), hoặc ra từ từ bằng cách nảy chồi, mang theo màng tế bào làm vỏ ngoài (virus có vỏ ngoài)"],
        ],
      },
    },
    {
      type: "key",
      title: "Tính đặc hiệu của virus",
      text: r`Ở giai đoạn hấp phụ, virus chỉ bám được vào tế bào có thụ thể phù hợp với protein bề mặt của nó, như chìa khoá khớp ổ khoá. Vì vậy mỗi loại virus chỉ xâm nhiễm một số loài, thậm chí một số loại tế bào nhất định. Ví dụ HIV bám vào thụ thể CD4, nên tấn công chủ yếu tế bào lympho T hỗ trợ.`,
    },
    {
      type: "example",
      q: r`Virus dại gây bệnh cho chó, mèo và người, nhưng không gây bệnh cho cây trồng; phage T4 chỉ nhiễm vi khuẩn E. coli. Giải thích bằng giai đoạn nhân lên của virus.`,
      steps: [
        r`Muốn nhân lên, virus phải bám được vào tế bào chủ ở giai đoạn hấp phụ.`,
        r`Bám được hay không phụ thuộc vào sự khớp giữa protein bề mặt virus và thụ thể trên màng tế bào chủ.`,
        r`Tế bào của chó, mèo, người có thụ thể phù hợp với virus dại; tế bào thực vật không có (và còn có thành cellulose dày).`,
        r`Tương tự, chỉ E. coli có thụ thể khớp với protein đuôi của phage T4. Vậy phạm vi vật chủ do tính đặc hiệu của giai đoạn hấp phụ quyết định.`,
      ],
    },
    { type: "heading", text: "Chu trình tan và chu trình tiềm tan" },
    {
      type: "figure",
      svg: nlCycles,
      caption: r`Sau khi phage bơm DNA vào, có hai khả năng: nhân lên ngay và làm tan tế bào (chu trình tan), hoặc gắn DNA vào hệ gene vi khuẩn thành prophage và nhân lên cùng tế bào (chu trình tiềm tan).`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Chu trình tan", "Chu trình tiềm tan"],
        rows: [
          ["Hệ gene virus", "Không gắn vào hệ gene tế bào chủ, điều khiển tổng hợp virus ngay", "Gắn vào hệ gene tế bào chủ (prophage), tạm thời không hoạt động"],
          ["Tế bào chủ", "Bị phá vỡ, chết", "Vẫn sống, phân chia bình thường, truyền prophage cho tế bào con"],
          ["Loại virus", "Virus độc", "Virus ôn hoà"],
        ],
      },
    },
    {
      type: "text",
      text: r`Virus ôn hoà không ở yên mãi. Khi tế bào gặp tác nhân bất lợi (tia UV, một số hoá chất), prophage có thể tách ra khỏi hệ gene vi khuẩn và chuyển sang chu trình tan.`,
    },
    { type: "heading", text: "Trường hợp đặc biệt: HIV" },
    {
      type: "text",
      text: r`HIV là virus có hệ gene RNA và mang theo enzyme phiên mã ngược. Sau khi vào tế bào lympho T, enzyme này dùng RNA của virus làm khuôn để tổng hợp DNA. DNA của virus được enzyme integrase gắn vào DNA của tế bào chủ, nằm đó lâu dài và được phiên mã để tạo virus mới. Virus mới rời tế bào bằng cách nảy chồi.`,
    },
    {
      type: "key",
      title: "Vì sao khó loại bỏ HIV khỏi cơ thể?",
      text: r`DNA của HIV đã gắn vào hệ gene tế bào chủ, giống prophage. Thuốc kháng virus (ARV) ngăn virus nhân lên, nhưng không gỡ được đoạn DNA này ra, nên người nhiễm HIV phải điều trị suốt đời.`,
    },
    {
      type: "example",
      q: r`Cho phage nhiễm vào 200 tế bào vi khuẩn, mỗi tế bào nhiễm một phage và đều đi theo chu trình tan. Mỗi tế bào giải phóng 150 phage mới. Tính tổng số phage mới được giải phóng.`,
      steps: [
        r`Mỗi tế bào bị nhiễm cho 150 phage.`,
        r`200 tế bào cho $200 \cdot 150 = 30\,000$ phage.`,
        r`Vậy có $3 \cdot 10^4$ phage mới. Từ 200 phage ban đầu, số phage tăng 150 lần chỉ sau một vòng nhân lên (khoảng nửa giờ).`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Ở phage, chỉ nucleic acid đi vào tế bào; ở virus động vật, cả nucleocapsid đi vào rồi mới cởi vỏ.`,
        r`Ở giai đoạn tổng hợp, virus dùng ribosome, nguyên liệu và ATP của tế bào chủ; virus không có ribosome riêng.`,
        r`Nảy chồi không làm tế bào chết ngay; phá vỡ tế bào thì làm tế bào chết.`,
        r`Virus ôn hoà khác virus độc ở việc gắn hệ gene vào tế bào chủ, không phải ở chỗ "ít nguy hiểm" mãi mãi.`,
        r`Phiên mã ngược là RNA làm khuôn tổng hợp DNA, ngược với phiên mã bình thường (DNA làm khuôn tổng hợp RNA).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`HIV xâm nhiễm chủ yếu vào tế bào lympho T hỗ trợ mà không xâm nhiễm tế bào hồng cầu. Nguyên nhân là ở giai đoạn`,
      options: [
        r`lắp ráp, vì hồng cầu không có protein vỏ.`,
        r`giải phóng, vì hồng cầu không nảy chồi được.`,
        r`tổng hợp, vì hồng cầu có quá nhiều ribosome.`,
        r`hấp phụ, vì chỉ tế bào T hỗ trợ có thụ thể CD4 phù hợp với gai của HIV.`,
      ],
      answer: 3,
      explain: r`Gai glycoprotein của HIV chỉ liên kết đặc hiệu với thụ thể CD4 (cùng một số thụ thể phụ) có trên tế bào T hỗ trợ. Hồng cầu không có các thụ thể này nên HIV không bám và không xâm nhập được.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm của chu trình tiềm tan ở phage là`,
      options: [
        r`hệ gene của phage gắn vào hệ gene vi khuẩn và được nhân lên cùng tế bào chủ.`,
        r`phage nhân lên ngay và phá vỡ tế bào vi khuẩn.`,
        r`phage không bơm nucleic acid vào tế bào vi khuẩn.`,
        r`tế bào vi khuẩn chết ngay sau khi bị nhiễm.`,
      ],
      answer: 0,
      explain: r`Trong chu trình tiềm tan, DNA phage gắn vào hệ gene vi khuẩn thành prophage; vi khuẩn vẫn sống và truyền prophage cho tế bào con. Các đặc điểm còn lại thuộc chu trình tan hoặc sai.`,
    },
    {
      kind: "choice",
      q: r`Enzyme phiên mã ngược của HIV có vai trò`,
      options: [
        r`cắt thành tế bào chủ để virus chui vào.`,
        r`lắp ráp vỏ capsid quanh RNA.`,
        r`tổng hợp DNA dựa trên khuôn RNA của virus.`,
        r`phân giải protein của tế bào chủ thành amino acid.`,
      ],
      answer: 2,
      explain: r`Phiên mã ngược dùng RNA làm khuôn để tạo DNA. DNA này sau đó được gắn vào hệ gene tế bào chủ nhờ integrase.`,
    },
    {
      kind: "tf",
      q: r`Cho phage nhiễm vào $10^5$ tế bào vi khuẩn (mỗi tế bào nhiễm đúng một phage), rồi loại bỏ hết phage tự do chưa bám. Đếm số phage tự do trong dịch nuôi theo thời gian: 0 - 20 phút: gần như không có; 30 phút: $4 \cdot 10^6$; 40 phút: $10^7$; 50 phút: $10^7$. Biết ở 40 phút toàn bộ vi khuẩn bị nhiễm đã tan.`,
      statements: [
        {
          text: r`Trong 20 phút đầu, bên trong tế bào vi khuẩn đang diễn ra các giai đoạn tổng hợp và lắp ráp phage.`,
          answer: true,
          explain: r`Chưa có phage tự do vì phage mới chưa được giải phóng; trong thời gian này DNA và protein phage đang được tổng hợp rồi lắp ráp.`,
        },
        {
          text: r`Khoảng từ 20 đến 40 phút, các tế bào vi khuẩn bị phá vỡ và giải phóng phage.`,
          answer: true,
          explain: r`Số phage tự do tăng vọt từ gần 0 lên $10^7$ trong khoảng này, đúng lúc các tế bào bị nhiễm tan ra.`,
        },
        {
          text: r`Trung bình mỗi tế bào vi khuẩn giải phóng 1000 phage.`,
          answer: false,
          steps: [r`Số phage mỗi tế bào $= \dfrac{10^7}{10^5} = 100$.`, r`Vậy trung bình mỗi tế bào giải phóng 100 phage, không phải 1000.`],
        },
        {
          text: r`Phage trong thí nghiệm là virus ôn hoà vì đã gắn hệ gene vào vi khuẩn.`,
          answer: false,
          explain: r`Toàn bộ vi khuẩn bị nhiễm đều tan và giải phóng phage sau khoảng 40 phút: đây là chu trình tan của virus độc.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Có 25 tế bào vi khuẩn, mỗi tế bào bị nhiễm một phage và đi theo chu trình tan; mỗi tế bào giải phóng 120 phage mới. Tổng số phage mới được giải phóng là bao nhiêu?`,
      answer: "3000",
      steps: [
        r`Mỗi tế bào giải phóng 120 phage.`,
        r`25 tế bào: $25 \cdot 120 = 3000$ phage.`,
      ],
    },
    {
      kind: "short",
      q: r`Một phage nhiễm vào một tế bào vi khuẩn và giải phóng 50 phage con. Mỗi phage con lại nhiễm vào một tế bào vi khuẩn khác và mỗi tế bào cũng giải phóng 50 phage. Sau hai vòng nhân lên như vậy, có bao nhiêu phage được giải phóng ở vòng thứ hai?`,
      answer: "2500",
      steps: [
        r`Vòng 1: 1 tế bào giải phóng 50 phage.`,
        r`Vòng 2: 50 phage nhiễm 50 tế bào, mỗi tế bào giải phóng 50 phage.`,
        r`Số phage vòng 2 $= 50 \cdot 50 = 50^2 = 2500$.`,
      ],
    },
  ],
};

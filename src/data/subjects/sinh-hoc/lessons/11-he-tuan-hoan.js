// Sinh học 11, chương 2 (Trao đổi chất và chuyển hoá năng lượng ở động vật): Hệ tuần hoàn ở động vật.
const r = String.raw;

const loops = `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="htdv-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="85" y="16">Cá: tuần hoàn đơn</text><text x="285" y="16">Thú: tuần hoàn kép</text></g>
<line x1="180" y1="26" x2="180" y2="236" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.6"/>
<g fill="none" stroke-width="1.3">
<rect x="40" y="30" width="90" height="32" rx="6"/><rect x="40" y="100" width="90" height="32" rx="6"/><rect x="40" y="170" width="90" height="32" rx="6"/>
<rect x="230" y="30" width="110" height="32" rx="6"/><rect x="230" y="100" width="110" height="32" rx="6"/><rect x="230" y="170" width="110" height="32" rx="6"/>
<line x1="285" y1="100" x2="285" y2="132"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="85" y="50">Mang</text><text x="85" y="120">Các cơ quan</text><text x="85" y="183" font-size="10">Tim</text><text x="85" y="196" font-size="10">1 nhĩ, 1 thất</text>
<text x="285" y="50">Phổi</text><text x="257" y="120" font-size="10">Tim phải</text><text x="313" y="120" font-size="10">Tim trái</text><text x="285" y="190">Các cơ quan</text>
</g>
<g fill="none" stroke-width="1.4" marker-end="url(#htdv-a)">
<path d="M40 186 H20 V46 H37"/>
<line x1="85" y1="64" x2="85" y2="97"/>
<line x1="85" y1="134" x2="85" y2="167"/>
<line x1="257" y1="98" x2="257" y2="65"/>
<line x1="313" y1="64" x2="313" y2="97"/>
<path d="M340 116 H362 V186 H343"/>
<path d="M230 186 H208 V116 H227"/>
</g>
<g stroke="none" text-anchor="middle" font-size="10">
<text x="285" y="85">vòng phổi</text><text x="285" y="218">vòng cơ thể</text>
<text x="85" y="226">Máu qua tim 1 lần</text><text x="285" y="236">Máu qua tim 2 lần</text>
</g>
</svg>`;

export default {
  title: "Hệ tuần hoàn ở động vật",
  goals: [
    r`Nêu được cấu tạo chung và chức năng của hệ tuần hoàn.`,
    r`Phân biệt được hệ tuần hoàn hở với hệ tuần hoàn kín, tuần hoàn đơn với tuần hoàn kép, và lấy được ví dụ.`,
    r`Giải thích được ưu thế của hệ tuần hoàn kín và tuần hoàn kép, và lần theo được đường đi của máu trong cơ thể thú.`,
  ],
  blocks: [
    { type: "heading", text: "Cấu tạo và chức năng của hệ tuần hoàn" },
    {
      type: "text",
      text: r`Ở động vật đơn bào và động vật đa bào rất nhỏ, dẹp, các chất đi qua bề mặt cơ thể là đủ. Động vật lớn hơn cần một hệ thống vận chuyển: hệ tuần hoàn. Nó đưa oxygen và chất dinh dưỡng đến tế bào, mang carbon dioxide và chất thải đến cơ quan bài tiết, và chở hormone, kháng thể đi khắp cơ thể.`,
    },
    {
      type: "key",
      title: "Ba bộ phận của hệ tuần hoàn",
      text: r`(1) Dịch tuần hoàn: máu, hoặc hỗn hợp máu và dịch mô. (2) Tim: bơm hút và đẩy máu đi. (3) Hệ thống mạch máu: động mạch dẫn máu từ tim đi, tĩnh mạch dẫn máu về tim, mao mạch nối giữa động mạch và tĩnh mạch (ở hệ tuần hoàn kín).`,
    },
    { type: "heading", text: "Hệ tuần hoàn hở và hệ tuần hoàn kín" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Hệ tuần hoàn hở", "Hệ tuần hoàn kín"],
        rows: [
          ["Đại diện", "Phần lớn thân mềm (ốc, trai), chân khớp (tôm, cua, côn trùng)", "Mực ống, bạch tuộc, giun đốt (giun đất), động vật có xương sống"],
          ["Đường đi của máu", "Máu ra khỏi động mạch, tràn vào khoang cơ thể, trộn với dịch mô, rồi về tim", "Máu luôn chảy trong mạch kín; trao đổi chất với tế bào qua thành mao mạch"],
          ["Áp lực máu", "Thấp", "Cao hoặc trung bình"],
          ["Tốc độ máu", "Chậm", "Nhanh, máu đi được xa"],
          ["Điều hoà, phân phối máu", "Kém", "Nhanh, đưa máu đến cơ quan đang cần nhiều"],
        ],
      },
    },
    {
      type: "text",
      text: r`Hệ tuần hoàn kín đáp ứng được nhu cầu trao đổi chất cao. Mực ống và bạch tuộc là thân mềm nhưng bơi nhanh, săn mồi tích cực, nên có hệ tuần hoàn kín. Côn trùng hoạt động mạnh mà vẫn dùng hệ tuần hoàn hở được, vì khí đã đi bằng hệ thống ống khí, máu không phải chở oxygen.`,
    },
    { type: "heading", text: "Tuần hoàn đơn và tuần hoàn kép" },
    {
      type: "figure",
      svg: loops,
      caption: r`Ở cá, máu từ tim lên mang lấy oxygen rồi đi thẳng đến các cơ quan: chỉ một vòng tuần hoàn. Ở thú, máu đi vòng phổi rồi quay về tim, được tim bơm tiếp đi vòng cơ thể: hai vòng tuần hoàn.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Tim", "Vòng tuần hoàn", "Máu đi nuôi cơ thể"],
        rows: [
          ["Cá", "2 ngăn (1 nhĩ, 1 thất)", "Đơn", "Giàu oxygen, nhưng áp lực thấp"],
          ["Lưỡng cư", "3 ngăn (2 nhĩ, 1 thất)", "Kép", "Máu pha nhiều"],
          ["Bò sát (trừ cá sấu)", "3 ngăn, tâm thất có vách ngăn chưa hoàn toàn", "Kép", "Máu ít pha hơn"],
          ["Chim, thú, cá sấu", "4 ngăn", "Kép", "Giàu oxygen, không pha"],
        ],
      },
    },
    {
      type: "key",
      title: "Ưu thế của tuần hoàn kép",
      text: r`Ở tuần hoàn đơn, máu chảy qua mạng mao mạch mang rất hẹp nên mất nhiều áp lực, rồi mới đi nuôi cơ thể. Ở tuần hoàn kép, máu từ phổi quay về tim và được bơm lại, nên máu đến các cơ quan với áp lực cao, chảy nhanh. Với tim 4 ngăn, máu giàu oxygen và máu nghèo oxygen không trộn lẫn, đáp ứng nhu cầu năng lượng lớn của chim và thú hằng nhiệt.`,
    },
    {
      type: "example",
      q: r`Một hồng cầu ở tĩnh mạch chân của một người cần đi đến não. Hãy lần theo đường đi ngắn nhất của nó và cho biết nó đi qua tim mấy lần.`,
      steps: [
        r`Từ tĩnh mạch chân, máu theo tĩnh mạch chủ dưới về tâm nhĩ phải, xuống tâm thất phải (qua tim lần 1).`,
        r`Tâm thất phải bơm máu vào động mạch phổi, đến mao mạch phổi: máu nhả $\mathrm{CO_2}$, nhận $\mathrm{O_2}$.`,
        r`Máu giàu oxygen theo tĩnh mạch phổi về tâm nhĩ trái, xuống tâm thất trái (qua tim lần 2).`,
        r`Tâm thất trái bơm máu vào động mạch chủ, rồi theo động mạch cảnh lên não.`,
        r`Vậy hồng cầu đi qua tim 2 lần: đặc trưng của tuần hoàn kép.`,
      ],
    },
    {
      type: "example",
      q: r`Ở ếch, tim có 3 ngăn. Vì sao máu đi nuôi cơ thể ếch là máu pha, và vì sao ếch vẫn sống được với máu pha?`,
      steps: [
        r`Tâm nhĩ phải nhận máu nghèo oxygen từ cơ thể, tâm nhĩ trái nhận máu giàu oxygen từ phổi.`,
        r`Cả hai đổ chung vào một tâm thất không có vách ngăn, nên hai loại máu trộn lẫn.`,
        r`Ếch là động vật biến nhiệt, nhu cầu năng lượng thấp hơn chim, thú nhiều.`,
        r`Ngoài phổi, ếch còn trao đổi khí qua da ẩm; máu từ da về tim cũng mang oxygen.`,
        r`Vậy máu pha vẫn đủ đáp ứng nhu cầu của ếch.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Mực ống, bạch tuộc là thân mềm nhưng có hệ tuần hoàn kín; giun đất cũng có hệ tuần hoàn kín.`,
        r`"Động mạch" là mạch đi từ tim, không phải mạch chứa máu giàu oxygen. Động mạch phổi chứa máu nghèo oxygen; tĩnh mạch phổi chứa máu giàu oxygen.`,
        r`Ở cá, máu qua tim là máu nghèo oxygen; tim cá chỉ chứa máu nghèo oxygen.`,
        r`Ở hệ tuần hoàn hở, dịch tuần hoàn là hỗn hợp máu và dịch mô, tiếp xúc trực tiếp với tế bào; không có mao mạch nối động mạch với tĩnh mạch.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhóm động vật nào sau đây đều có hệ tuần hoàn hở?`,
      options: [r`Mực ống, bạch tuộc.`, r`Giun đất, cá chép.`, r`Châu chấu, ốc sên, trai.`, r`Ếch, thằn lằn.`],
      answer: 2,
      explain: r`Châu chấu (chân khớp), ốc sên và trai (thân mềm) có hệ tuần hoàn hở. Mực ống, bạch tuộc, giun đất và động vật có xương sống có hệ tuần hoàn kín.`,
    },
    {
      kind: "choice",
      q: r`Máu đi nuôi cơ thể ếch là`,
      options: [
        r`máu giàu oxygen hoàn toàn.`,
        r`máu pha giữa máu giàu oxygen và máu nghèo oxygen.`,
        r`máu nghèo oxygen hoàn toàn.`,
        r`hỗn hợp máu và dịch mô chảy trong khoang cơ thể.`,
      ],
      answer: 1,
      explain: r`Tim ếch có 2 tâm nhĩ nhưng chỉ 1 tâm thất, nên máu giàu oxygen từ phổi và máu nghèo oxygen từ cơ thể trộn lẫn trong tâm thất trước khi đi nuôi cơ thể.`,
    },
    {
      kind: "choice",
      q: r`Ưu điểm của hệ tuần hoàn kín so với hệ tuần hoàn hở là`,
      options: [
        r`máu chảy với áp lực cao hoặc trung bình, tốc độ nhanh, đi được xa và phân phối nhanh đến các cơ quan.`,
        r`máu tiếp xúc trực tiếp với các tế bào của cơ thể.`,
        r`tim hoạt động ít tốn năng lượng hơn.`,
        r`máu chảy trong khoang cơ thể nên trao đổi chất chậm và đều.`,
      ],
      answer: 0,
      explain: r`Máu chảy trong mạch kín giữ được áp lực, nên chảy nhanh, đi xa và được điều hoà phân phối nhanh. Tiếp xúc trực tiếp với tế bào là đặc điểm của hệ tuần hoàn hở.`,
    },
    {
      kind: "tf",
      q: r`Bảng sau mô tả tim và hệ tuần hoàn của bốn loài động vật có xương sống X, Y, Z, T.`,
      table: {
        head: ["Loài", "Số tâm nhĩ", "Số tâm thất", "Cơ quan trao đổi khí chính"],
        rows: [
          ["X", "1", "1", "Mang"],
          ["Y", "2", "1 (không có vách ngăn)", "Phổi và da"],
          ["Z", "2", "1 (vách ngăn chưa hoàn toàn)", "Phổi"],
          ["T", "2", "2", "Phổi"],
        ],
      },
      statements: [
        {
          text: r`Loài X có tuần hoàn đơn.`,
          answer: true,
          explain: r`Tim 2 ngăn, trao đổi khí bằng mang: đây là cá, có một vòng tuần hoàn.`,
        },
        {
          text: r`Máu đi nuôi cơ thể loài Y pha nhiều hơn máu đi nuôi cơ thể loài Z.`,
          answer: true,
          explain: r`Y (lưỡng cư) có tâm thất không có vách ngăn nên máu pha nhiều. Z (bò sát) có vách ngăn chưa hoàn toàn nên máu ít pha hơn.`,
        },
        {
          text: r`Loài T có thể là cá sấu hoặc thằn lằn.`,
          answer: false,
          explain: r`Tim 4 ngăn có ở chim, thú và cá sấu. Thằn lằn là bò sát có tim 3 ngăn, giống loài Z.`,
        },
        {
          text: r`Cả bốn loài đều có hệ tuần hoàn kép.`,
          answer: false,
          explain: r`Loài X (cá) có tuần hoàn đơn. Chỉ Y, Z, T có tuần hoàn kép.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho các động vật: ốc sên, tôm, mực ống, giun đất, châu chấu, cá chép, chim bồ câu. Có bao nhiêu loài có hệ tuần hoàn hở?`,
      answer: "3",
      steps: [
        r`Hệ tuần hoàn hở có ở phần lớn thân mềm và chân khớp.`,
        r`Ốc sên (thân mềm), tôm và châu chấu (chân khớp): hở.`,
        r`Mực ống (thân mềm chân đầu), giun đất (giun đốt), cá chép và chim bồ câu (có xương sống): kín.`,
        r`Vậy có 3 loài có hệ tuần hoàn hở.`,
      ],
    },
  ],
};

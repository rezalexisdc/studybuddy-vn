// Sinh học 10, chương 4 (Trao đổi chất và chuyển hoá năng lượng ở tế bào): Thông tin giữa các tế bào.
const r = String.raw;

const ttSignal = `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="tt-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3">
<line x1="10" y1="56" x2="390" y2="56"/><line x1="10" y1="64" x2="390" y2="64"/>
<rect x="80" y="40" width="20" height="42" rx="3" stroke-width="1.6"/>
<circle cx="90" cy="120" r="12"/><circle cx="170" cy="120" r="12"/><circle cx="250" cy="120" r="12"/>
<rect x="288" y="92" width="104" height="80" rx="8"/>
<path d="M50 190 V196 H130 V190"/><path d="M150 190 V196 H270 V190"/><path d="M288 190 V196 H392 V190"/>
</g>
<circle cx="90" cy="32" r="7" stroke="none"/>
<g stroke-width="1.4" marker-end="url(#tt-arr)"><line x1="90" y1="84" x2="90" y2="104"/><line x1="103" y1="120" x2="154" y2="120"/><line x1="183" y1="120" x2="234" y2="120"/><line x1="263" y1="120" x2="284" y2="120"/></g>
<g stroke="none" font-size="11">
<text x="104" y="30">Phân tử tín hiệu</text><text x="76" y="76" text-anchor="end">Thụ thể</text>
<text x="390" y="50" text-anchor="end">Màng sinh chất</text>
<text x="170" y="150" text-anchor="middle">các phân tử truyền tin</text>
<text x="298" y="110" font-weight="bold">Đáp ứng</text><text x="298" y="127">hoạt hoá enzyme,</text><text x="298" y="143">mở kênh ion,</text><text x="298" y="159">bật, tắt gene...</text>
</g>
<g stroke="none" font-size="11" font-style="italic"><text x="12" y="30">Ngoài tế bào</text><text x="12" y="100">Trong tế bào</text></g>
<g stroke="none" text-anchor="middle"><text x="90" y="214">1. Tiếp nhận</text><text x="210" y="214">2. Truyền tin nội bào</text><text x="340" y="214">3. Đáp ứng</text></g>
</svg>`;

export default {
  title: "Thông tin giữa các tế bào",
  goals: [
    r`Nêu được khái niệm truyền tin tế bào và phân biệt được các kiểu truyền tin: tiếp xúc trực tiếp, cục bộ, khoảng cách xa.`,
    r`Trình bày được ba giai đoạn: tiếp nhận, truyền tin nội bào, đáp ứng; phân biệt được thụ thể trên màng và thụ thể trong tế bào.`,
    r`Giải thích được tính đặc hiệu và sự khuếch đại tín hiệu; phân tích được thí nghiệm về con đường truyền tin.`,
  ],
  blocks: [
    { type: "heading", text: "Tế bào \"nói chuyện\" với nhau thế nào?" },
    {
      type: "text",
      text: r`Trong cơ thể đa bào, các tế bào phải phối hợp với nhau. Truyền tin tế bào là quá trình một tế bào phát ra tín hiệu (thường là phân tử hoá học như hormone, chất dẫn truyền thần kinh, yếu tố sinh trưởng), tế bào đích tiếp nhận tín hiệu và thay đổi hoạt động của mình.`,
    },
    {
      type: "table",
      table: {
        head: ["Kiểu truyền tin", "Cách truyền", "Ví dụ"],
        rows: [
          ["Tiếp xúc trực tiếp", "Qua kênh nối giữa hai tế bào liền nhau, hoặc qua phân tử trên bề mặt hai tế bào chạm nhau", "Cầu sinh chất giữa các tế bào thực vật; kênh nối giữa tế bào cơ tim; tế bào miễn dịch nhận diện nhau"],
          ["Cục bộ", "Tín hiệu tiết ra, khuếch tán tác động lên tế bào ở gần", "Yếu tố sinh trưởng; chất dẫn truyền thần kinh qua synapse"],
          ["Khoảng cách xa", "Tín hiệu (hormone) theo máu hoặc mạch dẫn đến tế bào ở xa", "Insulin từ tuyến tuỵ đến tế bào gan, cơ; hormone thực vật theo mạch dẫn"],
        ],
      },
    },
    { type: "heading", text: "Ba giai đoạn của truyền tin" },
    {
      type: "figure",
      svg: ttSignal,
      caption: r`Tín hiệu gắn vào thụ thể đặc hiệu, làm thụ thể thay đổi hình dạng; tín hiệu được chuyển qua một chuỗi phân tử bên trong tế bào và dẫn tới đáp ứng.`,
    },
    {
      type: "list",
      items: [
        r`Tiếp nhận: phân tử tín hiệu gắn vào thụ thể đặc hiệu (thường là protein) của tế bào đích. Tế bào nào không có thụ thể thì không đáp ứng với tín hiệu đó.`,
        r`Truyền tin nội bào: thụ thể bị biến đổi, kích hoạt một chuỗi phân tử bên trong tế bào, thường có các chất truyền tin thứ hai như cAMP, ion $\mathrm{Ca^{2+}}$. Mỗi bước có thể hoạt hoá nhiều phân tử ở bước sau, nên tín hiệu được khuếch đại.`,
        r`Đáp ứng: tế bào thay đổi hoạt động, ví dụ hoạt hoá một enzyme, mở kênh ion, bật hoặc tắt gene, phân chia tế bào.`,
      ],
    },
    {
      type: "key",
      title: "Thụ thể trên màng và thụ thể trong tế bào",
      text: r`Tín hiệu ưa nước hoặc phân tử lớn (insulin, adrenaline) không qua được lớp phospholipid, nên gắn vào thụ thể trên màng sinh chất. Tín hiệu nhỏ, kị nước (hormone steroid như testosterone, estrogen, cortisol) đi thẳng qua màng và gắn vào thụ thể trong tế bào chất hoặc trong nhân; phức hợp này thường điều hoà trực tiếp biểu hiện gene.`,
    },
    {
      type: "example",
      q: r`Khi bị hoảng sợ, tuyến trên thận tiết adrenaline vào máu. Ở tế bào gan, adrenaline làm glycogen bị phân giải thành glucose đưa vào máu. Hãy chỉ ra ba giai đoạn truyền tin trong ví dụ này.`,
      steps: [
        r`Kiểu truyền tin: khoảng cách xa, adrenaline đi theo máu đến gan.`,
        r`Tiếp nhận: adrenaline (ưa nước) gắn vào thụ thể trên màng tế bào gan.`,
        r`Truyền tin nội bào: thụ thể hoạt hoá chuỗi phân tử bên trong, tạo nhiều cAMP, cAMP hoạt hoá tiếp các enzyme.`,
        r`Đáp ứng: enzyme phân giải glycogen được hoạt hoá, glycogen thành glucose, đường huyết tăng, cơ thể có năng lượng để phản ứng.`,
      ],
    },
    {
      type: "example",
      q: r`Trong một con đường truyền tin, mỗi thụ thể được hoạt hoá kích hoạt $10$ phân tử enzyme A; mỗi enzyme A tạo ra $100$ phân tử cAMP; mỗi phân tử cAMP cuối cùng dẫn đến việc giải phóng $10$ phân tử glucose. Một phân tử tín hiệu gắn vào một thụ thể dẫn đến giải phóng bao nhiêu glucose?`,
      steps: [
        r`Bước 1: $1 \cdot 10 = 10$ enzyme A.`,
        r`Bước 2: $10 \cdot 100 = 1000$ cAMP.`,
        r`Bước 3: $1000 \cdot 10 = 10\,000$ glucose.`,
        r`Vậy một phân tử tín hiệu dẫn tới $10^4$ phân tử glucose: tín hiệu được khuếch đại rất mạnh.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Tín hiệu chỉ tác động lên tế bào có thụ thể đặc hiệu với nó; hormone theo máu đi khắp cơ thể nhưng chỉ tế bào đích đáp ứng.`,
        r`Cùng một tín hiệu có thể gây đáp ứng khác nhau ở các tế bào khác nhau (adrenaline làm tế bào gan phân giải glycogen, làm tim đập nhanh hơn), vì chúng có thụ thể hoặc con đường truyền tin khác nhau.`,
        r`Phân tử tín hiệu thường không đi vào tế bào (trừ hormone steroid); thông tin được chuyển vào trong qua thụ thể và chuỗi truyền tin.`,
        r`Truyền tin qua synapse là truyền tin cục bộ, dù neuron có thể rất dài.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Insulin do tuyến tuỵ tiết ra theo máu đến tế bào cơ và tế bào gan. Đây là kiểu truyền tin`,
      options: [r`khoảng cách xa.`, r`tiếp xúc trực tiếp qua kênh nối.`, r`cục bộ qua synapse.`, r`qua cầu sinh chất.`],
      answer: 0,
      explain: r`Hormone được vận chuyển theo máu đến tế bào đích ở xa nơi tiết: truyền tin khoảng cách xa (nội tiết).`,
    },
    {
      kind: "choice",
      q: r`Thụ thể của testosterone (một hormone steroid) nằm chủ yếu ở`,
      options: [r`mặt ngoài màng sinh chất.`, r`thành tế bào.`, r`trong tế bào chất hoặc trong nhân.`, r`chất nền ngoại bào.`],
      answer: 2,
      explain: r`Testosterone nhỏ và kị nước nên đi qua lớp phospholipid; nó gắn với thụ thể bên trong tế bào, rồi phức hợp hormone - thụ thể điều hoà biểu hiện gene.`,
    },
    {
      kind: "choice",
      q: r`Adrenaline có trong máu đi đến mọi cơ quan nhưng chỉ một số loại tế bào đáp ứng. Nguyên nhân chủ yếu là`,
      options: [
        r`adrenaline bị phân huỷ trước khi đến các tế bào khác.`,
        r`các tế bào khác không có màng sinh chất.`,
        r`các tế bào khác không tạo được ATP.`,
        r`chỉ các tế bào đó có thụ thể đặc hiệu với adrenaline.`,
      ],
      answer: 3,
      explain: r`Tín hiệu chỉ được tiếp nhận ở tế bào có thụ thể phù hợp. Tế bào không có thụ thể adrenaline thì không có giai đoạn tiếp nhận, nên không đáp ứng.`,
    },
    {
      kind: "tf",
      q: r`Nghiền tế bào gan rồi tách thành hai phần: phần màng (chứa thụ thể) và phần dịch bào tương (chứa enzyme phân giải glycogen và glycogen). Kết quả: (1) bào tương $+$ adrenaline: glycogen không bị phân giải; (2) bào tương $+$ phần màng $+$ adrenaline: glycogen bị phân giải; (3) bào tương $+$ cAMP (không có adrenaline, không có màng): glycogen bị phân giải.`,
      statements: [
        {
          text: r`Kết quả (1) và (2) cho thấy adrenaline cần thụ thể trên màng để gây tác dụng.`,
          answer: true,
          explain: r`Chỉ khi có phần màng (chứa thụ thể) thì adrenaline mới gây phân giải glycogen.`,
        },
        {
          text: r`Adrenaline đi vào bào tương và trực tiếp hoạt hoá enzyme phân giải glycogen.`,
          answer: false,
          explain: r`Nếu vậy thì (1) phải có phân giải glycogen. Thực tế adrenaline tác động qua thụ thể màng, không trực tiếp hoạt hoá enzyme.`,
        },
        {
          text: r`Kết quả (3) cho thấy cAMP là phân tử truyền tin nằm sau thụ thể trong con đường này.`,
          answer: true,
          explain: r`cAMP thay được cho cả adrenaline lẫn thụ thể, chứng tỏ nó là chất truyền tin thứ hai, hoạt động ở bước sau thụ thể.`,
        },
        {
          text: r`Phân giải glycogen thành glucose là giai đoạn tiếp nhận tín hiệu.`,
          answer: false,
          explain: r`Đó là đáp ứng của tế bào. Tiếp nhận là bước adrenaline gắn vào thụ thể trên màng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong một con đường truyền tin, một thụ thể được hoạt hoá kích hoạt $5$ phân tử protein truyền tin; mỗi protein truyền tin hoạt hoá $20$ phân tử enzyme; mỗi enzyme tạo ra $10$ phân tử sản phẩm. Một phân tử tín hiệu gắn vào một thụ thể tạo ra bao nhiêu phân tử sản phẩm?`,
      answer: "1000",
      steps: [
        r`Protein truyền tin: $1 \cdot 5 = 5$.`,
        r`Enzyme: $5 \cdot 20 = 100$.`,
        r`Sản phẩm: $100 \cdot 10 = 1000$ phân tử.`,
      ],
    },
  ],
};

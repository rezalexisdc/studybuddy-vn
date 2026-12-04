// Công nghệ 10 (Công nghiệp), chương 2: Biểu diễn ren (ren ngoài, ren trong, kí hiệu ren).
// Mọi con số trong bài đã được tính lại bằng script riêng. Hình vẽ: ren d = 20, đường chân ren vẽ ở 0,85d.
const r = String.raw;

const THREAD = r`<svg viewBox="0 0 380 288" xmlns="http://www.w3.org/2000/svg" font-size="12">
<line x1="20" y1="30" x2="140" y2="30" stroke="currentColor" stroke-width="2"/>
<line x1="20" y1="90" x2="140" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="20" y1="30" x2="20" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="140" y1="30" x2="140" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="20" y1="34.5" x2="110" y2="34.5" stroke="currentColor" stroke-width="1"/>
<line x1="20" y1="85.5" x2="110" y2="85.5" stroke="currentColor" stroke-width="1"/>
<line x1="110" y1="30" x2="110" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="14" y1="60" x2="146" y2="60" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<circle cx="190" cy="60" r="30" stroke="currentColor" fill="none" stroke-width="2"/>
<path d="M215.5 60 A25.5 25.5 0 1 1 190 34.5" stroke="currentColor" fill="none" stroke-width="1"/>
<line x1="155" y1="60" x2="225" y2="60" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<line x1="190" y1="25" x2="190" y2="95" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<text x="100" y="110" fill="currentColor" text-anchor="middle">a) Ren ngoài (ren trục)</text>
<line x1="230" y1="27" x2="237" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="34" x2="244" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="41" x2="251" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="48" x2="258" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="55" x2="264.5" y2="20.5" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="62" x2="264.5" y2="27.5" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="69" x2="264.5" y2="34.5" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="76" x2="264.5" y2="41.5" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="83" x2="264.5" y2="48.5" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="90" x2="264.5" y2="55.5" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="97" x2="264.5" y2="62.5" stroke="currentColor" stroke-width="0.8"/><line x1="230" y1="104" x2="264.5" y2="69.5" stroke="currentColor" stroke-width="0.8"/><line x1="231" y1="110" x2="264.5" y2="76.5" stroke="currentColor" stroke-width="0.8"/><line x1="238" y1="110" x2="264.5" y2="83.5" stroke="currentColor" stroke-width="0.8"/><line x1="245" y1="110" x2="264.5" y2="90.5" stroke="currentColor" stroke-width="0.8"/><line x1="252" y1="110" x2="264.5" y2="97.5" stroke="currentColor" stroke-width="0.8"/><line x1="259" y1="110" x2="264.5" y2="104.5" stroke="currentColor" stroke-width="0.8"/>
<line x1="315.5" y1="27" x2="322.5" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="34" x2="329.5" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="41" x2="336.5" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="48" x2="343.5" y2="20" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="55" x2="350" y2="20.5" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="62" x2="350" y2="27.5" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="69" x2="350" y2="34.5" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="76" x2="350" y2="41.5" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="83" x2="350" y2="48.5" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="90" x2="350" y2="55.5" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="97" x2="350" y2="62.5" stroke="currentColor" stroke-width="0.8"/><line x1="315.5" y1="104" x2="350" y2="69.5" stroke="currentColor" stroke-width="0.8"/><line x1="316.5" y1="110" x2="350" y2="76.5" stroke="currentColor" stroke-width="0.8"/><line x1="323.5" y1="110" x2="350" y2="83.5" stroke="currentColor" stroke-width="0.8"/><line x1="330.5" y1="110" x2="350" y2="90.5" stroke="currentColor" stroke-width="0.8"/><line x1="337.5" y1="110" x2="350" y2="97.5" stroke="currentColor" stroke-width="0.8"/><line x1="344.5" y1="110" x2="350" y2="104.5" stroke="currentColor" stroke-width="0.8"/>
<polygon points="230,20 350,20 350,110 230,110" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<line x1="264.5" y1="20" x2="264.5" y2="110" stroke="currentColor" stroke-width="2"/>
<line x1="315.5" y1="20" x2="315.5" y2="110" stroke="currentColor" stroke-width="2"/>
<line x1="260" y1="20" x2="260" y2="110" stroke="currentColor" stroke-width="1"/>
<line x1="320" y1="20" x2="320" y2="110" stroke="currentColor" stroke-width="1"/>
<line x1="290" y1="14" x2="290" y2="116" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<rect x="230" y="140" width="120" height="120" stroke="currentColor" fill="none" stroke-width="2"/>
<circle cx="290.0" cy="200" r="25.5" stroke="currentColor" fill="none" stroke-width="2"/>
<path d="M320 200 A30 30 0 1 1 290 170" stroke="currentColor" fill="none" stroke-width="1"/>
<line x1="254" y1="200" x2="326" y2="200" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<line x1="290" y1="164" x2="290" y2="236" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<text x="290" y="278" fill="currentColor" text-anchor="middle">b) Ren trong (ren lỗ)</text>
</svg>`;

export default {
  title: "Biểu diễn ren",
  goals: [
    r`Phân biệt được ren ngoài và ren trong; nêu được các thông số cơ bản của ren.`,
    r`Vẽ và đọc được ren theo quy ước: đường đỉnh ren, đường chân ren, đường giới hạn ren, vòng chân ren.`,
    r`Đọc được kí hiệu ren hệ mét như M20 × 1,5 và tính được quãng đường đai ốc tiến khi vặn.`,
  ],
  blocks: [
    { type: "heading", text: "Ren dùng để làm gì?" },
    {
      type: "text",
      text: r`Ren là đường xoắn ốc tạo trên mặt trụ hay mặt côn. Bu lông, đai ốc, vít, nắp chai, đầu vòi nước đều có ren. Ren dùng để lắp ghép các chi tiết lại với nhau (có thể tháo ra được) hoặc để truyền chuyển động, ví dụ vít me trong máy tiện, ê tô.`,
    },
    {
      type: "list",
      items: [
        r`Ren ngoài (ren trục): ren được tạo ở mặt ngoài của chi tiết, ví dụ thân bu lông.`,
        r`Ren trong (ren lỗ): ren được tạo ở mặt trong của lỗ, ví dụ lỗ đai ốc.`,
      ],
    },
    {
      type: "key",
      title: "Các thông số của ren",
      text: r`Đường kính đỉnh ren và đường kính chân ren. Với ren ngoài, đỉnh ren ở ngoài (đường kính lớn); với ren trong, đỉnh ren ở trong (đường kính nhỏ). Bước ren $P$: khoảng cách giữa hai đỉnh ren kề nhau, đo dọc theo trục. Hướng xoắn: xoắn phải (vặn theo chiều kim đồng hồ thì tiến vào) hoặc xoắn trái. Profin ren: hình dạng mặt cắt răng ren, thường là tam giác (ren hệ mét), hình thang hoặc hình vuông.`,
    },

    { type: "heading", text: "Vẽ ren theo quy ước" },
    {
      type: "text",
      text: r`Vẽ đúng từng vòng xoắn của ren rất mất công, nên TCVN quy định một cách vẽ đơn giản. Quy tắc chung: đường nào nhìn thấy ở "đỉnh" ren thì vẽ nét liền đậm, đường "chân" ren vẽ nét liền mảnh.`,
    },
    { type: "figure", svg: THREAD, caption: "a) Ren ngoài trên một trục và hình chiếu từ đầu trục. b) Ren trong vẽ ở hình cắt và hình chiếu từ đầu lỗ. Vòng chân ren chỉ vẽ khoảng 3/4 vòng." },
    {
      type: "table",
      table: {
        head: ["Đường", "Ren ngoài", "Ren trong (vẽ ở hình cắt)"],
        rows: [
          ["Đường đỉnh ren", "Nét liền đậm (ở ngoài)", "Nét liền đậm (ở trong)"],
          ["Đường chân ren", "Nét liền mảnh (ở trong)", "Nét liền mảnh (ở ngoài)"],
          ["Đường giới hạn ren", "Nét liền đậm", "Nét liền đậm"],
          ["Vòng đỉnh ren (hình chiếu đầu)", "Vẽ kín, nét liền đậm", "Vẽ kín, nét liền đậm"],
          ["Vòng chân ren (hình chiếu đầu)", "Khoảng 3/4 vòng, nét liền mảnh", "Khoảng 3/4 vòng, nét liền mảnh"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Ở hình cắt của ren trong, đường gạch gạch được kẻ đến đường đỉnh ren (nét liền đậm).`,
        r`Ren bị che khuất (không cắt) thì các đường đỉnh ren, chân ren, giới hạn ren đều vẽ bằng nét đứt mảnh.`,
      ],
    },

    { type: "heading", text: "Kí hiệu ren" },
    {
      type: "text",
      text: r`Hình vẽ quy ước không cho biết loại ren và bước ren, nên phải ghi kí hiệu ren trên đường kích thước của đường kính đỉnh ren ngoài (hoặc đường kính chân ren trong).`,
    },
    {
      type: "list",
      items: [
        r`M: ren hệ mét (profin tam giác). M20 là ren hệ mét đường kính 20 mm, bước lớn (bước lớn thì không ghi bước).`,
        r`M20 × 1,5: ren hệ mét, đường kính 20 mm, bước nhỏ $P = 1{,}5$ mm.`,
        r`Tr: ren hình thang, thường dùng truyền chuyển động, ví dụ Tr40 × 7.`,
        r`LH: ren xoắn trái, ví dụ M20 × 1,5 LH. Không ghi gì là ren xoắn phải.`,
      ],
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Giải thích kí hiệu M24 × 2 LH. Với ren một đầu mối, vặn đai ốc 15 vòng thì đai ốc tiến dọc trục bao nhiêu milimét?`,
      steps: [
        r`M: ren hệ mét, profin tam giác.`,
        r`24: đường kính danh nghĩa (đường kính đỉnh ren ngoài) là 24 mm. "× 2": bước ren $P = 2$ mm.`,
        r`LH: ren xoắn trái, muốn vặn vào phải quay ngược chiều kim đồng hồ.`,
        r`Ren một đầu mối: mỗi vòng quay, đai ốc tiến đúng một bước ren. 15 vòng tiến $15 \times 2 = 30$ mm.`,
        r`Kết luận: ren hệ mét, đường kính 24 mm, bước 2 mm, xoắn trái; đai ốc tiến 30 mm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo quy ước vẽ ren ngoài, đường chân ren được vẽ bằng`,
      options: [r`nét liền đậm.`, r`nét liền mảnh.`, r`nét đứt mảnh.`, r`nét gạch chấm mảnh.`],
      answer: 1,
      explain: r`Đường đỉnh ren vẽ nét liền đậm, đường chân ren vẽ nét liền mảnh. Nét đứt chỉ dùng khi ren bị che khuất.`,
    },
    {
      kind: "choice",
      q: r`Trên hình chiếu nhìn từ đầu trục có ren ngoài, vòng tròn chân ren được vẽ`,
      options: [
        r`kín cả vòng, nét liền đậm.`,
        r`kín cả vòng, nét đứt mảnh.`,
        r`nửa vòng, nét gạch chấm mảnh.`,
        r`khoảng 3/4 vòng, nét liền mảnh.`,
      ],
      answer: 3,
      explain: r`Vòng chân ren chỉ vẽ khoảng 3/4 vòng bằng nét liền mảnh, để phân biệt với vòng đỉnh ren vẽ kín bằng nét liền đậm.`,
    },
    {
      kind: "choice",
      q: r`Kí hiệu M16 × 1,5 cho biết`,
      options: [
        r`ren hệ mét, đường kính 16 mm, bước ren 1,5 mm.`,
        r`ren hình thang, đường kính 16 mm, dài 1,5 mm.`,
        r`ren hệ mét, đường kính 1,5 mm, dài 16 mm.`,
        r`ren xoắn trái, đường kính 16 mm.`,
      ],
      answer: 0,
      explain: r`M là ren hệ mét, số đứng sau M là đường kính danh nghĩa, số sau dấu × là bước ren. Không có LH nên là ren xoắn phải.`,
    },
    {
      kind: "tf",
      q: r`Một tấm thép có lỗ ren M10, được vẽ ở hình cắt đi qua trục lỗ.`,
      statements: [
        {
          text: r`Đây là ren trong.`,
          answer: true,
          explain: r`Ren tạo ở mặt trong của lỗ là ren trong (ren lỗ).`,
        },
        {
          text: r`Trên hình cắt, đường đỉnh ren (đường kính nhỏ) vẽ bằng nét liền đậm.`,
          answer: true,
          explain: r`Với ren trong, đỉnh ren nằm phía trong, là đường kính nhỏ, vẽ nét liền đậm.`,
        },
        {
          text: r`Đường gạch gạch được kẻ tới đường chân ren (nét liền mảnh).`,
          answer: false,
          explain: r`Đường gạch gạch phải kẻ tới đường đỉnh ren, tức là đến nét liền đậm.`,
        },
        {
          text: r`Nếu lỗ ren này không được cắt mà bị che khuất, các đường ren vẫn vẽ nét liền.`,
          answer: false,
          explain: r`Ren bị che khuất thì mọi đường của ren đều vẽ bằng nét đứt mảnh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một vít me có ren một đầu mối, bước ren 4 mm. Quay vít 25 vòng thì đai ốc trên vít di chuyển được`,
      options: [r`29 mm.`, r`6,25 mm.`, r`100 mm.`, r`50 mm.`],
      answer: 2,
      steps: [
        r`Ren một đầu mối: mỗi vòng quay đai ốc tiến một bước ren.`,
        r`Quãng đường $= 25 \times 4 = 100$ mm.`,
      ],
    },
  ],
};

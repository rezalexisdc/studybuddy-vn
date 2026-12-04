// Sinh học 10, chương 4 (Trao đổi chất và chuyển hoá năng lượng ở tế bào): Năng lượng và ATP trong tế bào.
const r = String.raw;

const atpModel = `<svg viewBox="0 0 400 255" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="atp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.4">
<rect x="20" y="42" width="80" height="34" rx="4"/>
<path d="M150 46 L173 63 L164 89 L136 89 L127 63 Z"/>
<circle cx="215" cy="62" r="16"/><circle cx="265" cy="62" r="16"/><circle cx="315" cy="62" r="16"/>
<line x1="100" y1="62" x2="127" y2="63"/><line x1="173" y1="63" x2="199" y2="62"/>
<path d="M231 62 q4.5 -6 9 0 t9 0" stroke-width="2"/><path d="M281 62 q4.5 -6 9 0 t9 0" stroke-width="2"/>
<line x1="262" y1="28" x2="242" y2="54"/><line x1="296" y1="28" x2="290" y2="54"/>
<path d="M20 92 V98 H231 V92"/><path d="M20 105 V111 H281 V105"/><path d="M20 118 V124 H331 V118"/>
<rect x="40" y="180" width="80" height="30" rx="6"/><rect x="270" y="180" width="100" height="30" rx="6"/>
</g>
<g fill="none" stroke-width="1.4" marker-end="url(#atp-arr)"><path d="M120 186 Q200 150 268 186"/><path d="M270 205 Q200 242 122 205"/></g>
<g stroke="none" text-anchor="middle">
<text x="60" y="64">Adenine</text><text x="150" y="74" font-size="11">Ribose</text>
<text x="215" y="66">P</text><text x="265" y="66">P</text><text x="315" y="66">P</text>
<text x="280" y="22" font-size="11">liên kết cao năng</text>
<text x="80" y="200" font-weight="bold">ATP</text><text x="320" y="200" font-weight="bold">ADP + Pi</text>
<text x="195" y="158" font-size="11">thuỷ phân: giải phóng năng lượng</text>
<text x="195" y="245" font-size="11">tổng hợp: nhận năng lượng từ hô hấp, quang hợp</text>
</g>
<g stroke="none" font-size="11"><text x="236" y="102">AMP</text><text x="286" y="115">ADP</text><text x="336" y="128">ATP</text></g>
</svg>`;

export default {
  title: "Năng lượng và ATP trong tế bào",
  goals: [
    r`Phân biệt được động năng, thế năng và các dạng năng lượng trong tế bào; phân biệt đồng hoá với dị hoá.`,
    r`Mô tả được cấu tạo của ATP và giải thích được vì sao ATP là "đồng tiền năng lượng" của tế bào.`,
    r`Tính được hiệu suất tích luỹ năng lượng vào ATP khi phân giải glucose.`,
  ],
  blocks: [
    { type: "heading", text: "Năng lượng và chuyển hoá vật chất" },
    {
      type: "text",
      text: r`Năng lượng là khả năng sinh công. Năng lượng tồn tại ở hai trạng thái: động năng (đang sinh công, ví dụ nhiệt, chuyển động) và thế năng (dự trữ, có tiềm năng sinh công, ví dụ năng lượng trong liên kết hoá học). Trong tế bào, năng lượng chủ yếu ở dạng hoá năng, tích trong liên kết của các phân tử hữu cơ; ngoài ra có nhiệt năng, điện năng (chênh lệch điện thế hai bên màng)...`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Đồng hoá", "Dị hoá"],
        rows: [
          ["Bản chất", "Tổng hợp chất phức tạp từ chất đơn giản", "Phân giải chất phức tạp thành chất đơn giản"],
          ["Năng lượng", "Tiêu tốn (tích luỹ vào liên kết hoá học)", "Giải phóng (một phần tích vào ATP)"],
          ["Ví dụ", "Tổng hợp protein từ amino acid; quang hợp", "Phân giải glucose trong hô hấp; tiêu hoá tinh bột"],
        ],
      },
    },
    {
      type: "text",
      text: r`Đồng hoá và dị hoá luôn đi kèm nhau: dị hoá cung cấp năng lượng (qua ATP) và nguyên liệu cho đồng hoá; đồng hoá tạo ra chất cho dị hoá phân giải. Tổng hai quá trình này là chuyển hoá vật chất và năng lượng của tế bào.`,
    },
    { type: "heading", text: "ATP: đồng tiền năng lượng" },
    {
      type: "figure",
      svg: atpModel,
      caption: r`Trên: ATP gồm adenine, đường ribose và ba nhóm phosphate; hai liên kết giữa các nhóm phosphate là liên kết cao năng. Dưới: chu trình ATP - ADP diễn ra liên tục trong tế bào.`,
    },
    {
      type: "key",
      title: "Cấu tạo và vai trò của ATP",
      text: r`ATP (adenosine triphosphate) gồm adenine, đường ribose và 3 nhóm phosphate. Liên kết giữa các nhóm phosphate dễ bị phá vỡ: $\mathrm{ATP \to ADP + P_i}$ giải phóng khoảng $7{,}3$ kcal/mol (khoảng $30{,}5$ kJ/mol). ATP không dự trữ lâu mà được dùng và tái tạo liên tục, nên gọi là "đồng tiền năng lượng".`,
    },
    {
      type: "list",
      items: [
        r`Tổng hợp các chất: protein, nucleic acid, polysaccharide...`,
        r`Vận chuyển chủ động các chất qua màng, ví dụ bơm sodium - potassium.`,
        r`Sinh công cơ học: co cơ, vận động của roi, lông, di chuyển nhiễm sắc thể khi phân bào.`,
      ],
    },
    {
      type: "text",
      text: r`Lượng ATP có sẵn trong tế bào rất ít. Tuy vậy mỗi ngày cơ thể người tạo ra và dùng hết lượng ATP có khối lượng cỡ khối lượng cơ thể, nhờ chu trình ATP - ADP quay vòng rất nhanh.`,
    },
    {
      type: "example",
      q: r`Phân giải hoàn toàn $1$ mol glucose giải phóng khoảng $686$ kcal. Giả sử tế bào thu được $32$ ATP từ mỗi glucose, mỗi mol ATP tích $7{,}3$ kcal. Tính hiệu suất tích luỹ năng lượng vào ATP. Phần còn lại đi đâu?`,
      steps: [
        r`Năng lượng tích vào ATP: $32 \cdot 7{,}3 = 233{,}6$ kcal.`,
        r`Hiệu suất: $\dfrac{233{,}6}{686} \cdot 100\% \approx 34{,}1\%$.`,
        r`Phần còn lại, khoảng $66\%$, toả ra dưới dạng nhiệt.`,
        r`Vậy hiệu suất khoảng $34\%$; nhiệt toả ra giúp động vật hằng nhiệt giữ thân nhiệt.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đường trong ATP là ribose, không phải deoxyribose. ATP mất 2 nhóm phosphate thành AMP, chính là một nucleotide của RNA.`,
        r`ATP có 3 nhóm phosphate nhưng chỉ có 2 liên kết cao năng (giữa các nhóm phosphate với nhau).`,
        r`ATP không phải chất dự trữ năng lượng lâu dài; dự trữ lâu dài là tinh bột, glycogen, lipid.`,
        r`Không phải toàn bộ năng lượng của glucose được tích vào ATP; phần lớn toả ra dưới dạng nhiệt.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một phân tử ATP gồm các thành phần nào?`,
      options: [
        r`Adenine, đường ribose và 3 nhóm phosphate.`,
        r`Adenine, đường deoxyribose và 3 nhóm phosphate.`,
        r`Adenine, đường glucose và 2 nhóm phosphate.`,
        r`Adenine, đường ribose và 1 nhóm phosphate.`,
      ],
      answer: 0,
      explain: r`ATP = adenine + ribose + 3 nhóm phosphate. Có 1 nhóm phosphate là AMP; deoxyribose có trong nucleotide của DNA.`,
    },
    {
      kind: "choice",
      q: r`Hoạt động nào sau đây của tế bào KHÔNG tiêu tốn ATP?`,
      options: [
        r`Bơm sodium - potassium đưa ion qua màng.`,
        r`Tổng hợp protein ở ribosome.`,
        r`$\mathrm{CO_2}$ khuếch tán từ tế bào ra máu.`,
        r`Co cơ.`,
      ],
      answer: 2,
      explain: r`Khuếch tán $\mathrm{CO_2}$ theo gradient nồng độ là vận chuyển thụ động, không cần ATP. Ba hoạt động kia đều dùng ATP.`,
    },
    {
      kind: "tf",
      q: r`Xét các nhận định về năng lượng và ATP trong tế bào.`,
      statements: [
        {
          text: r`Năng lượng tích trong liên kết hoá học của glucose là thế năng.`,
          answer: true,
          explain: r`Đó là năng lượng dự trữ, có tiềm năng sinh công khi liên kết bị phá vỡ, nên là thế năng (dạng hoá năng).`,
        },
        {
          text: r`Quá trình tổng hợp tinh bột từ glucose ở lục lạp là dị hoá.`,
          answer: false,
          explain: r`Tạo chất phức tạp (tinh bột) từ chất đơn giản (glucose) là đồng hoá, cần năng lượng.`,
        },
        {
          text: r`Khi ATP bị thuỷ phân thành ADP và Pi, năng lượng được giải phóng.`,
          answer: true,
          explain: r`Phá vỡ liên kết cao năng ngoài cùng giải phóng khoảng $7{,}3$ kcal/mol, dùng cho các hoạt động sống.`,
        },
        {
          text: r`Tế bào dự trữ năng lượng lâu dài chủ yếu dưới dạng ATP.`,
          answer: false,
          explain: r`ATP được dùng và tái tạo liên tục, chỉ có lượng rất nhỏ trong tế bào. Năng lượng dự trữ lâu dài ở tinh bột, glycogen, lipid.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về mối quan hệ giữa đồng hoá và dị hoá?`,
      options: [
        r`Hai quá trình diễn ra ở hai loại tế bào khác nhau.`,
        r`Đồng hoá giải phóng năng lượng, dị hoá tích luỹ năng lượng.`,
        r`Dị hoá chỉ diễn ra khi tế bào ngừng đồng hoá.`,
        r`Dị hoá cung cấp năng lượng (qua ATP) và nguyên liệu cho đồng hoá.`,
      ],
      answer: 3,
      explain: r`Hai quá trình diễn ra đồng thời trong cùng tế bào và gắn bó với nhau: dị hoá giải phóng năng lượng, tích vào ATP, rồi ATP cấp năng lượng cho đồng hoá.`,
    },
    {
      kind: "short",
      q: r`Khi lên men, tế bào chỉ thu được $2$ ATP từ $1$ glucose. Biết phân giải hoàn toàn $1$ mol glucose giải phóng $686$ kcal và mỗi mol ATP tích $7{,}3$ kcal. Hiệu suất tích luỹ năng lượng vào ATP khi lên men là bao nhiêu phần trăm? (Làm tròn đến hàng phần mười.)`,
      answer: "2,1",
      steps: [
        r`Năng lượng tích vào ATP: $2 \cdot 7{,}3 = 14{,}6$ kcal.`,
        r`Hiệu suất: $\dfrac{14{,}6}{686} \cdot 100\% \approx 2{,}13\%$.`,
        r`Làm tròn: $2{,}1$. (Phần lớn năng lượng còn nằm trong sản phẩm lên men như ethanol, lactic acid.)`,
      ],
    },
  ],
};

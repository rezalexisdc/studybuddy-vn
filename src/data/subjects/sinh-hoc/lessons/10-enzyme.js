// Sinh học 10, chương 4 (Trao đổi chất và chuyển hoá năng lượng ở tế bào): Enzyme.
const r = String.raw;

const enzGraphs = `<svg viewBox="0 0 400 165" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="enz-ax" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke-width="1.2" marker-end="url(#enz-ax)">
<line x1="30" y1="130" x2="135" y2="130"/><line x1="30" y1="130" x2="30" y2="18"/>
<line x1="160" y1="130" x2="265" y2="130"/><line x1="160" y1="130" x2="160" y2="18"/>
<line x1="290" y1="130" x2="395" y2="130"/><line x1="290" y1="130" x2="290" y2="18"/>
</g>
<g fill="none" stroke-width="2">
<path d="M32 125 C60 118 85 50 100 34 C108 26 115 90 124 128"/>
<path d="M168 128 C173 5 187 5 193 128"/><path d="M212 128 C217 5 233 5 238 128"/>
<path d="M291 128 C300 70 322 42 390 38"/>
</g>
<g fill="none" stroke-width="1" stroke-dasharray="3 3"><line x1="101" y1="34" x2="101" y2="130"/><line x1="292" y1="37" x2="390" y2="37"/></g>
<g stroke="none" text-anchor="middle" font-size="10">
<text x="101" y="26">tối ưu</text><text x="180" y="28">pepsin</text><text x="226" y="28">trypsin</text><text x="345" y="30">enzyme bão hoà</text>
<text x="180" y="141">2</text><text x="225" y="141">8</text>
</g>
<g stroke="none" text-anchor="middle" font-size="11">
<text x="82" y="156">Nhiệt độ</text><text x="212" y="156">pH</text><text x="342" y="156">Nồng độ cơ chất</text>
<text transform="rotate(-90 14 75)" x="14" y="75">Tốc độ phản ứng</text>
</g>
</svg>`;

const enzInhibit = `<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="100" y="18">Ức chế cạnh tranh</text><text x="300" y="18">Ức chế không cạnh tranh</text></g>
<g fill="none" stroke-width="1.4">
<path d="M50 140 V90 H88 L100 104 L112 90 H150 V140 Z"/>
<path d="M70 50 L94 50 L82 64 Z"/>
<path d="M250 140 V90 H286 L292 98 L298 92 L304 98 L314 90 H350 V108 A8 8 0 0 0 350 124 V140 Z"/>
<path d="M288 56 L312 56 L300 70 Z"/>
</g>
<g stroke="none"><path d="M89 91 L111 91 L100 103 Z"/><circle cx="350" cy="116" r="7"/></g>
<g fill="none" stroke-width="1"><line x1="158" y1="72" x2="108" y2="95"/><line x1="362" y1="146" x2="354" y2="123"/></g>
<g stroke="none" text-anchor="middle"><text x="100" y="128">Enzyme</text><text x="300" y="128">Enzyme</text></g>
<g stroke="none" font-size="11">
<text x="66" y="46" text-anchor="end">Cơ chất</text><text x="160" y="70">Chất ức chế</text>
<text x="282" y="54" text-anchor="end">Cơ chất</text><text x="362" y="160" text-anchor="middle">Chất ức chế</text>
</g>
</svg>`;

export default {
  title: "Enzyme",
  goals: [
    r`Nêu được khái niệm, cấu trúc của enzyme và giải thích được cơ chế tác động qua trung tâm hoạt động.`,
    r`Giải thích được ảnh hưởng của nhiệt độ, pH, nồng độ cơ chất, nồng độ enzyme và chất ức chế đến hoạt tính enzyme.`,
    r`Đọc được bảng số liệu, đồ thị về hoạt tính enzyme; phân biệt ức chế cạnh tranh với không cạnh tranh và nêu được cơ chế ức chế ngược.`,
  ],
  blocks: [
    { type: "heading", text: "Enzyme là gì?" },
    {
      type: "text",
      text: r`Enzyme là chất xúc tác sinh học: làm tăng tốc độ phản ứng hoá học trong tế bào mà không bị biến đổi sau phản ứng. Hầu hết enzyme là protein (một số ít là RNA). Mỗi enzyme có một vùng đặc biệt gọi là trung tâm hoạt động, có hình dạng khớp với cơ chất (chất chịu tác động của enzyme). Một số enzyme cần thêm cofactor (ion kim loại như $\mathrm{Mg^{2+}}$, $\mathrm{Zn^{2+}}$) hoặc coenzyme (nhiều chất có nguồn gốc từ vitamin) mới hoạt động được.`,
    },
    {
      type: "key",
      title: "Cơ chế tác động",
      text: r`Cơ chất gắn vào trung tâm hoạt động tạo phức hợp enzyme - cơ chất; phản ứng xảy ra; sản phẩm được giải phóng, enzyme trở lại như cũ và dùng tiếp được: $\mathrm{E + S \to ES \to E + P}$. Enzyme làm giảm năng lượng hoạt hoá của phản ứng nên phản ứng xảy ra nhanh ở nhiệt độ cơ thể. Mỗi enzyme thường chỉ xúc tác cho một hoặc một nhóm phản ứng nhất định (tính đặc hiệu).`,
    },
    { type: "heading", text: "Các yếu tố ảnh hưởng đến hoạt tính enzyme" },
    {
      type: "figure",
      svg: enzGraphs,
      caption: r`Trái: hoạt tính tăng theo nhiệt độ đến mức tối ưu rồi giảm nhanh. Giữa: mỗi enzyme có pH tối ưu riêng. Phải: tăng cơ chất thì tốc độ tăng đến khi mọi enzyme đều bận (bão hoà).`,
    },
    {
      type: "list",
      items: [
        r`Nhiệt độ: mỗi enzyme có nhiệt độ tối ưu (enzyme người khoảng $35 - 40$ °C). Quá nóng, enzyme (protein) bị biến tính, mất hoạt tính và thường không phục hồi. Lạnh làm enzyme hoạt động yếu nhưng chưa bị hỏng.`,
        r`pH: pepsin ở dạ dày hoạt động tốt ở pH khoảng $2$; trypsin ở ruột non tốt ở pH khoảng $8$; amylase nước bọt tốt ở pH gần trung tính.`,
        r`Nồng độ cơ chất: tốc độ tăng theo nồng độ cơ chất, đến khi mọi enzyme đều bận thì không tăng nữa.`,
        r`Nồng độ enzyme: khi cơ chất dư, tốc độ tăng tỉ lệ thuận với lượng enzyme.`,
        r`Chất ức chế làm giảm, chất hoạt hoá làm tăng hoạt tính enzyme. Nhiều chất độc, thuốc trừ sâu, kim loại nặng là chất ức chế enzyme.`,
      ],
    },
    {
      type: "example",
      q: r`Trộn dung dịch tinh bột với amylase ở các nhiệt độ khác nhau; cứ 1 phút thử bằng iodine, ghi thời gian đến khi iodine không còn chuyển xanh tím (tinh bột đã bị phân giải hết). Xác định khoảng nhiệt độ tối ưu và giải thích kết quả ở $70$ °C.`,
      table: {
        head: ["Nhiệt độ (°C)", "10", "25", "37", "50", "70"],
        rows: [["Thời gian (phút)", "12", "6", "2", "5", "quá 20"]],
      },
      steps: [
        r`Thời gian càng ngắn thì phản ứng càng nhanh, hoạt tính enzyme càng cao.`,
        r`Thời gian ngắn nhất ($2$ phút) ở $37$ °C, nên nhiệt độ tối ưu ở gần $37$ °C (trong khoảng $25 - 50$ °C).`,
        r`Từ $10$ đến $37$ °C, tốc độ tăng dần; trên $37$ °C tốc độ giảm.`,
        r`Ở $70$ °C sau hơn 20 phút tinh bột vẫn còn: amylase đã bị biến tính do nhiệt, trung tâm hoạt động mất hình dạng nên không gắn được tinh bột.`,
      ],
    },
    { type: "heading", text: "Chất ức chế và điều hoà hoạt tính enzyme" },
    {
      type: "figure",
      svg: enzInhibit,
      caption: r`Ức chế cạnh tranh: chất ức chế giống cơ chất, chiếm trung tâm hoạt động. Ức chế không cạnh tranh: chất ức chế gắn vào vị trí khác, làm trung tâm hoạt động biến dạng.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Ức chế cạnh tranh", "Ức chế không cạnh tranh"],
        rows: [
          ["Vị trí gắn", "Trung tâm hoạt động", "Vị trí khác trên enzyme"],
          ["Hình dạng chất ức chế", "Giống cơ chất", "Không cần giống cơ chất"],
          ["Tăng nồng độ cơ chất", "Giảm được tác dụng ức chế", "Không giảm được tác dụng ức chế"],
        ],
      },
    },
    {
      type: "key",
      title: "Ức chế ngược",
      text: r`Trong một chuỗi phản ứng $\mathrm{A \to B \to C \to D}$, khi sản phẩm cuối D tích luỹ nhiều, D gắn vào enzyme xúc tác phản ứng đầu tiên và ức chế nó. Chuỗi phản ứng chậm lại, tế bào không tạo thừa D. Khi D được dùng bớt, enzyme hoạt động trở lại.`,
    },
    {
      type: "example",
      q: r`Đo tốc độ phản ứng của một enzyme (đơn vị tuỳ ý) ở hai nồng độ cơ chất, khi không có chất ức chế, khi có chất X và khi có chất Y (số liệu giả định). X và Y là loại chất ức chế nào?`,
      table: {
        head: ["Nồng độ cơ chất", "Không ức chế", "Có X", "Có Y"],
        rows: [
          ["Thấp", "40", "15", "20"],
          ["Rất cao", "100", "95", "50"],
        ],
      },
      steps: [
        r`Ở nồng độ cơ chất thấp, cả X và Y đều làm giảm tốc độ: cả hai đều là chất ức chế.`,
        r`Với X, khi tăng cơ chất rất cao, tốc độ gần trở lại bình thường ($95$ so với $100$): cơ chất nhiều đã "thắng" X trong việc chiếm trung tâm hoạt động.`,
        r`Với Y, tăng cơ chất tốc độ vẫn chỉ bằng một nửa ($50$ so với $100$): Y không tranh chỗ với cơ chất.`,
        r`Vậy X là chất ức chế cạnh tranh, Y là chất ức chế không cạnh tranh.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Enzyme không bị tiêu hao trong phản ứng; một phân tử enzyme dùng được nhiều lần.`,
        r`Enzyme làm giảm năng lượng hoạt hoá, không làm thay đổi năng lượng của chất tham gia hay sản phẩm.`,
        r`Nhiệt độ thấp làm giảm hoạt tính nhưng không làm biến tính enzyme; nhiệt độ quá cao mới làm biến tính.`,
        r`Nhiệt độ tối ưu không phải nhiệt độ cao nhất: vượt quá nó, hoạt tính giảm nhanh.`,
        r`Khi enzyme đã bão hoà, thêm cơ chất không làm phản ứng nhanh hơn; muốn nhanh hơn phải thêm enzyme.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Enzyme làm tăng tốc độ phản ứng chủ yếu nhờ`,
      options: [
        r`làm tăng nhiệt độ của tế bào.`,
        r`làm giảm năng lượng hoạt hoá của phản ứng.`,
        r`cung cấp ATP cho phản ứng.`,
        r`bị biến đổi thành sản phẩm của phản ứng.`,
      ],
      answer: 1,
      explain: r`Enzyme tạo phức hợp với cơ chất, giúp phản ứng đi theo con đường cần ít năng lượng hoạt hoá hơn. Enzyme không làm nóng tế bào và không bị biến đổi sau phản ứng.`,
    },
    {
      kind: "choice",
      q: r`Pepsin phân giải protein trong dạ dày. Khi thức ăn xuống ruột non (pH khoảng 8), pepsin gần như ngừng hoạt động. Điều này cho thấy pH tối ưu của pepsin là khoảng`,
      options: [r`2.`, r`7.`, r`8.`, r`12.`],
      answer: 0,
      explain: r`Dạ dày rất acid (pH khoảng 2) và pepsin hoạt động tốt ở đó. Ở pH khoảng 8 của ruột non, pepsin mất hoạt tính; ở đó trypsin (pH tối ưu khoảng 8) tiếp tục phân giải protein.`,
    },
    {
      kind: "tf",
      q: r`Nhỏ cùng một lượng $\mathrm{H_2O_2}$ vào dịch nghiền khoai tây (chứa enzyme catalase phân giải $\mathrm{H_2O_2}$ thành nước và $\mathrm{O_2}$) ở các nhiệt độ khác nhau, đo thể tích $\mathrm{O_2}$ thu được trong 2 phút: $0$ °C: $2$ mL; $20$ °C: $9$ mL; $35$ °C: $15$ mL; $50$ °C: $8$ mL; dịch nghiền đã đun sôi: $0$ mL.`,
      statements: [
        {
          text: r`Trong khoảng nhiệt độ đã thử, catalase hoạt động mạnh nhất ở $35$ °C.`,
          answer: true,
          explain: r`Ở $35$ °C thu được nhiều $\mathrm{O_2}$ nhất ($15$ mL), nên hoạt tính cao nhất trong các nhiệt độ đã thử.`,
        },
        {
          text: r`Tốc độ tạo $\mathrm{O_2}$ ở $35$ °C gấp 3 lần ở $20$ °C.`,
          answer: false,
          explain: r`$15 : 9 \approx 1{,}7$ lần, không phải 3 lần.`,
        },
        {
          text: r`Ở mẫu đun sôi không có $\mathrm{O_2}$ vì catalase đã bị biến tính.`,
          answer: true,
          explain: r`Đun sôi làm protein enzyme biến tính, mất hình dạng trung tâm hoạt động, nên không phân giải $\mathrm{H_2O_2}$ được.`,
        },
        {
          text: r`Nếu đưa mẫu ở $0$ °C về $35$ °C thì enzyme không thể hoạt động lại vì đã bị biến tính do lạnh.`,
          answer: false,
          explain: r`Nhiệt độ thấp chỉ làm enzyme hoạt động yếu, không làm biến tính. Ấm lên, enzyme hoạt động trở lại bình thường.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong chuỗi phản ứng $\mathrm{A \to B \to C \to D}$ do các enzyme 1, 2, 3 xúc tác, chất D ức chế enzyme 1. Khi D tích luỹ quá nhiều trong tế bào thì`,
      options: [
        r`enzyme 3 bị ức chế, chất C tích luỹ.`,
        r`tốc độ tạo D tăng lên.`,
        r`chất A bị phân giải nhanh hơn.`,
        r`enzyme 1 bị ức chế, chuỗi phản ứng chậm lại, D được tạo ra ít hơn.`,
      ],
      answer: 3,
      explain: r`Đây là ức chế ngược: sản phẩm cuối D ức chế enzyme đầu chuỗi. A không được biến đổi thành B, cả chuỗi chậm lại, nên D ngừng tạo thêm cho đến khi được dùng bớt.`,
    },
    {
      kind: "short",
      q: r`Một enzyme tạo ra $24$ μmol sản phẩm trong 4 phút ở $37$ °C, và $9$ μmol sản phẩm trong 4 phút ở $20$ °C (cùng lượng enzyme và cơ chất). Tốc độ phản ứng ở $37$ °C gấp bao nhiêu lần ở $20$ °C? (Làm tròn đến hàng phần mười.)`,
      answer: "2,7",
      steps: [
        r`Tốc độ ở $37$ °C: $24 : 4 = 6$ μmol/phút.`,
        r`Tốc độ ở $20$ °C: $9 : 4 = 2{,}25$ μmol/phút.`,
        r`Tỉ số: $6 : 2{,}25 \approx 2{,}67$, làm tròn $2{,}7$ lần.`,
      ],
    },
  ],
};

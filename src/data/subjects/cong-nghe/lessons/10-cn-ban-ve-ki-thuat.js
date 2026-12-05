// Công nghệ 10 (Công nghiệp), chương 2: Bản vẽ kĩ thuật và tiêu chuẩn trình bày (khổ giấy, tỉ lệ, nét vẽ, chữ viết, ghi kích thước).
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const PAPER = r`<svg viewBox="0 0 258 188" xmlns="http://www.w3.org/2000/svg" font-size="12">
<rect x="10" y="10" width="237.8" height="168.2" stroke="currentColor" fill="none" stroke-width="2"/>
<line x1="128.9" y1="10" x2="128.9" y2="178.2" stroke="currentColor" stroke-width="1.2"/>
<line x1="10" y1="94.1" x2="128.9" y2="94.1" stroke="currentColor" stroke-width="1.2"/>
<line x1="69.45" y1="10" x2="69.45" y2="94.1" stroke="currentColor" stroke-width="1.2"/>
<line x1="10" y1="52.05" x2="69.45" y2="52.05" stroke="currentColor" stroke-width="1.2"/>
<text x="188.35" y="99.1" fill="currentColor" text-anchor="middle" font-size="20">A1</text>
<text x="69.45" y="141.15" fill="currentColor" text-anchor="middle" font-size="17">A2</text>
<text x="99.175" y="57.05" fill="currentColor" text-anchor="middle" font-size="14">A3</text>
<text x="39.725" y="78.075" fill="currentColor" text-anchor="middle" font-size="11">A4</text>
<text x="39.725" y="35.025" fill="currentColor" text-anchor="middle" font-size="9">A4</text>
</svg>`;

const LINES = r`<svg viewBox="0 0 380 188" xmlns="http://www.w3.org/2000/svg" font-size="12">
<line x1="12" y1="22" x2="112" y2="22" stroke="currentColor" stroke-width="2"/>
<text x="124" y="19" fill="currentColor" font-weight="bold">Nét liền đậm</text>
<text x="124" y="33" fill="currentColor">đường bao thấy, cạnh thấy</text>
<line x1="12" y1="58" x2="112" y2="58" stroke="currentColor" stroke-width="1"/>
<text x="124" y="55" fill="currentColor" font-weight="bold">Nét liền mảnh</text>
<text x="124" y="69" fill="currentColor">đường kích thước, đường gióng, gạch gạch</text>
<line x1="12" y1="94" x2="112" y2="94" stroke="currentColor" stroke-width="1" stroke-dasharray="6 3"/>
<text x="124" y="91" fill="currentColor" font-weight="bold">Nét đứt mảnh</text>
<text x="124" y="105" fill="currentColor">đường bao khuất, cạnh khuất</text>
<line x1="12" y1="130" x2="112" y2="130" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<text x="124" y="127" fill="currentColor" font-weight="bold">Nét gạch chấm mảnh</text>
<text x="124" y="141" fill="currentColor">đường tâm, trục đối xứng</text>
<polyline points="12,166 14,168.351 16,169.804 18,169.804 20,168.351 22,166 24,163.649 26,162.196 28,162.196 30,163.649 32,166 34,168.351 36,169.804 38,169.804 40,168.351 42,166 44,163.649 46,162.196 48,162.196 50,163.649 52,166 54,168.351 56,169.804 58,169.804 60,168.351 62,166 64,163.649 66,162.196 68,162.196 70,163.649 72,166 74,168.351 76,169.804 78,169.804 80,168.351 82,166 84,163.649 86,162.196 88,162.196 90,163.649 92,166 94,168.351 96,169.804 98,169.804 100,168.351 102,166 104,163.649 106,162.196 108,162.196 110,163.649 112,166" stroke="currentColor" stroke-width="1" fill="none" stroke-linejoin="round"/>
<text x="124" y="163" fill="currentColor" font-weight="bold">Nét lượn sóng</text>
<text x="124" y="177" fill="currentColor">giới hạn hình cắt cục bộ</text>
</svg>`;

const DIM = r`<svg viewBox="0 0 350 182" xmlns="http://www.w3.org/2000/svg" font-size="12">
<rect x="50" y="40" width="160" height="100" stroke="currentColor" fill="none" stroke-width="2"/>
<circle cx="130" cy="90" r="20" stroke="currentColor" fill="none" stroke-width="2"/>
<line x1="102" y1="90" x2="158" y2="90" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<line x1="130" y1="62" x2="130" y2="118" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<line x1="50" y1="144" x2="50" y2="167" stroke="currentColor" stroke-width="1"/>
<line x1="210" y1="144" x2="210" y2="167" stroke="currentColor" stroke-width="1"/>
<line x1="50" y1="162" x2="210" y2="162" stroke="currentColor" stroke-width="1"/><polygon points="50,162 57.0,159.5 57.0,164.5" fill="currentColor"/><polygon points="210,162 203.0,164.5 203.0,159.5" fill="currentColor"/><text x="130" y="158" fill="currentColor" text-anchor="middle">80</text>
<line x1="46" y1="40" x2="23" y2="40" stroke="currentColor" stroke-width="1"/>
<line x1="46" y1="140" x2="23" y2="140" stroke="currentColor" stroke-width="1"/>
<line x1="28" y1="40" x2="28" y2="140" stroke="currentColor" stroke-width="1"/><polygon points="28,40 30.5,47.0 25.5,47.0" fill="currentColor"/><polygon points="28,140 25.5,133.0 30.5,133.0" fill="currentColor"/><text x="24" y="90" fill="currentColor" text-anchor="middle" transform="rotate(-90 24 90)">50</text>
<line x1="115.858" y1="104.142" x2="162.142" y2="57.8579" stroke="currentColor" stroke-width="1"/>
<polygon points="115.858,104.142 119.0,97.4 122.6,101.0" fill="currentColor"/>
<polygon points="144.142,75.8579 141.0,82.6 137.4,79.0" fill="currentColor"/>
<line x1="162.142" y1="57.8579" x2="188.142" y2="57.8579" stroke="currentColor" stroke-width="1"/>
<text x="165.142" y="53.8579" fill="currentColor">Ø20</text>
<text x="240" y="166" fill="currentColor">đường kích thước</text>
<text x="240" y="152" fill="currentColor">đường gióng</text>
<line x1="238" y1="149" x2="213" y2="149" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2 2"/>
<line x1="238" y1="162" x2="190" y2="162" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2 2"/>
</svg>`;

export default {
  title: "Bản vẽ kĩ thuật và tiêu chuẩn trình bày",
  goals: [
    r`Nêu được vai trò của bản vẽ kĩ thuật và vì sao phải có tiêu chuẩn trình bày.`,
    r`Nhớ được các khổ giấy A0 đến A4, các loại tỉ lệ, các loại nét vẽ và công dụng của chúng.`,
    r`Tính được kích thước thật từ kích thước trên bản vẽ theo tỉ lệ, và ghi kích thước đúng quy ước.`,
  ],
  blocks: [
    { type: "heading", text: "Bản vẽ kĩ thuật là ngôn ngữ chung" },
    {
      type: "text",
      text: r`Bản vẽ kĩ thuật trình bày hình dạng, kích thước và yêu cầu kĩ thuật của sản phẩm bằng hình vẽ và kí hiệu theo những quy tắc thống nhất. Người thiết kế, người chế tạo, người lắp ráp và người kiểm tra đều đọc cùng một bản vẽ. Muốn ai cũng hiểu giống nhau thì mọi người phải vẽ theo cùng tiêu chuẩn. Ở nước ta đó là Tiêu chuẩn Việt Nam (TCVN), phần lớn tương đương tiêu chuẩn quốc tế ISO.`,
    },

    { type: "heading", text: "1. Khổ giấy" },
    {
      type: "table",
      table: {
        head: ["Khổ giấy", "A0", "A1", "A2", "A3", "A4"],
        rows: [["Kích thước (mm)", "1189 × 841", "841 × 594", "594 × 420", "420 × 297", "297 × 210"]],
      },
    },
    { type: "figure", svg: PAPER, caption: "Chia đôi khổ A0 được A1, chia đôi A1 được A2, cứ thế đến A4." },
    {
      type: "key",
      title: "Quy luật khổ giấy",
      text: r`Khổ A0 có diện tích khoảng 1 m². Mỗi khổ nhỏ hơn bằng một nửa khổ lớn liền trước: cạnh dài của khổ nhỏ bằng cạnh ngắn của khổ lớn. Trên mỗi tờ giấy vẽ có khung vẽ (cách mép trái 20 mm để đóng ghim, các mép khác 10 mm) và khung tên đặt ở góc phải phía dưới.`,
    },

    { type: "heading", text: "2. Tỉ lệ" },
    {
      type: "text",
      text: r`Tỉ lệ là tỉ số giữa kích thước đo trên hình vẽ và kích thước thật tương ứng của vật. Vật lớn thì vẽ thu nhỏ, vật nhỏ thì vẽ phóng to.`,
    },
    {
      type: "list",
      items: [
        r`Tỉ lệ thu nhỏ: 1 : 2, 1 : 5, 1 : 10, 1 : 20, 1 : 50, 1 : 100... (hình vẽ nhỏ hơn vật thật).`,
        r`Tỉ lệ nguyên hình: 1 : 1.`,
        r`Tỉ lệ phóng to: 2 : 1, 5 : 1, 10 : 1, 20 : 1, 50 : 1 (hình vẽ lớn hơn vật thật).`,
      ],
    },
    {
      type: "key",
      title: "Công thức đổi tỉ lệ",
      text: r`Kích thước trên bản vẽ = kích thước thật × tỉ lệ. Kích thước thật = kích thước trên bản vẽ ÷ tỉ lệ. Ví dụ tỉ lệ 1 : 2 là nhân với $\dfrac{1}{2}$, tỉ lệ 2 : 1 là nhân với 2.`,
    },

    { type: "heading", text: "3. Nét vẽ" },
    { type: "figure", svg: LINES, caption: "Các loại nét vẽ thường dùng và công dụng." },
    {
      type: "text",
      text: r`Chiều rộng nét đậm thường chọn 0,5 mm hoặc 0,7 mm; nét mảnh rộng bằng một nửa nét đậm. Trên cùng một bản vẽ, mỗi loại nét giữ cùng một chiều rộng.`,
    },

    { type: "heading", text: "4. Chữ viết" },
    {
      type: "text",
      text: r`Chữ trên bản vẽ phải rõ, đều, dễ đọc. Khổ chữ $h$ là chiều cao chữ hoa tính bằng milimét, chọn trong dãy 1,8; 2,5; 3,5; 5; 7; 10; 14; 20. Chiều rộng nét chữ thường bằng $\dfrac{1}{10}h$. Có thể viết chữ đứng hoặc chữ nghiêng $75^\circ$.`,
    },

    { type: "heading", text: "5. Ghi kích thước" },
    { type: "figure", svg: DIM, caption: "Một tấm phẳng có lỗ tròn được ghi kích thước: dài 80, cao 50, lỗ đường kính 20." },
    {
      type: "list",
      items: [
        r`Đường kích thước: nét liền mảnh, song song với đoạn được ghi, hai đầu có mũi tên.`,
        r`Đường gióng: nét liền mảnh, kẻ vuông góc với đường kích thước và vượt quá nó khoảng 2 đến 4 mm.`,
        r`Chữ số kích thước: ghi trên đường kích thước. Với đường kích thước thẳng đứng, chữ số viết dọc, đặt bên trái đường kích thước.`,
        r`Kí hiệu Ø đặt trước số đo đường kính, R đặt trước số đo bán kính.`,
      ],
    },
    {
      type: "key",
      title: "Quy tắc quan trọng nhất",
      text: r`Chữ số kích thước luôn là kích thước thật của vật, không phụ thuộc tỉ lệ bản vẽ. Đơn vị là milimét và không ghi chữ "mm" sau con số.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một trục dài 240 mm được vẽ theo tỉ lệ 1 : 2. Trên bản vẽ, đoạn biểu diễn chiều dài trục dài bao nhiêu milimét, và con số kích thước ghi là bao nhiêu?`,
      steps: [
        r`Kích thước trên bản vẽ = kích thước thật × tỉ lệ.`,
        r`$240 \times \dfrac{1}{2} = 120$ mm. Đoạn thẳng vẽ ra dài 120 mm.`,
        r`Con số kích thước luôn là kích thước thật, nên vẫn ghi 240.`,
        r`Kết luận: vẽ dài 120 mm, ghi kích thước 240.`,
      ],
    },
    {
      type: "example",
      q: r`Trên bản vẽ tỉ lệ 2 : 1 của một chi tiết đồng hồ, đo được một cạnh dài 36 mm. Cạnh đó dài thật bao nhiêu?`,
      steps: [
        r`Tỉ lệ 2 : 1 là vẽ phóng to 2 lần.`,
        r`Kích thước thật = kích thước trên bản vẽ ÷ tỉ lệ $= 36 : 2$.`,
        r`Kích thước thật là 18 mm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khổ giấy A3 có kích thước là`,
      options: [r`297 × 210 mm.`, r`594 × 420 mm.`, r`420 × 297 mm.`, r`841 × 594 mm.`],
      answer: 2,
      steps: [
        r`A3 gấp đôi A4 (297 × 210 mm).`,
        r`Gấp đôi cạnh ngắn 210 được $2 \times 210 = 420$; cạnh 297 trở thành cạnh ngắn.`,
        r`Vậy A3 có kích thước 420 × 297 mm.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trên bản vẽ tỉ lệ 1 : 5, một đoạn đo được 30 mm. Kích thước thật tương ứng là`,
      options: [r`6 mm.`, r`150 mm.`, r`35 mm.`, r`300 mm.`],
      answer: 1,
      steps: [
        r`Kích thước thật = kích thước trên bản vẽ ÷ tỉ lệ.`,
        r`$30 : \dfrac{1}{5} = 30 \times 5 = 150$ mm.`,
        r`Đáp án 150 mm. Con số 6 mm là do chia nhầm cho 5.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đường bao khuất và cạnh khuất được vẽ bằng`,
      options: [r`nét đứt mảnh.`, r`nét liền đậm.`, r`nét gạch chấm mảnh.`, r`nét liền mảnh.`],
      answer: 0,
      explain: r`Nét đứt mảnh dùng cho những đường bị che khuất. Nét liền đậm vẽ đường bao thấy, nét gạch chấm mảnh vẽ đường tâm và trục đối xứng, nét liền mảnh vẽ đường kích thước, đường gióng.`,
    },
    {
      kind: "tf",
      q: r`Một chi tiết hình hộp được vẽ trên khổ A4 theo tỉ lệ 1 : 2. Trên hình vẽ, cạnh dài nhất đo được 45 mm.`,
      statements: [
        {
          text: r`Cạnh dài nhất của chi tiết thật dài 90 mm.`,
          answer: true,
          steps: [r`Kích thước thật $= 45 : \dfrac{1}{2} = 45 \times 2 = 90$ mm.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Con số kích thước ghi cho cạnh này trên bản vẽ là 45.`,
          answer: false,
          explain: r`Con số kích thước luôn là kích thước thật, nên phải ghi 90.`,
        },
        {
          text: r`Khung tên được đặt ở góc phải phía dưới của bản vẽ.`,
          answer: true,
          explain: r`Đây là vị trí quy định của khung tên trên mọi bản vẽ kĩ thuật.`,
        },
        {
          text: r`Nếu dùng khổ chữ 5, chiều rộng nét chữ thường là 0,05 mm.`,
          answer: false,
          steps: [
            r`Chiều rộng nét chữ thường bằng $\dfrac{1}{10}h$.`,
            r`$5 : 10 = 0{,}5$ mm, không phải 0,05 mm.`,
            r`Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sai về ghi kích thước?`,
      options: [
        r`Đường kích thước và đường gióng đều vẽ bằng nét liền mảnh.`,
        r`Kí hiệu Ø đặt trước số đo đường kính.`,
        r`Đơn vị kích thước là milimét.`,
        r`Sau mỗi chữ số kích thước phải ghi thêm "mm".`,
      ],
      answer: 3,
      explain: r`Trên bản vẽ kĩ thuật, kích thước tính bằng milimét nhưng không ghi đơn vị sau con số. Ba phát biểu còn lại đều đúng.`,
    },
  ],
};

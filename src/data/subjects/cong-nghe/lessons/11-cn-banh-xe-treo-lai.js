// Công nghệ 11 (Công nghiệp), chương 7: Bánh xe, hệ thống treo và hệ thống lái.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const TYRE = r`<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="90" cy="85" r="75"/><circle cx="90" cy="85" r="48"/><circle cx="90" cy="85" r="10"/>
<path d="M175 10V160M170 10H180M170 160H180" stroke-width="1"/>
<path d="M200 37V133M195 37H205M195 133H205" stroke-width="1"/>
<path d="M225 10V37M220 10H230M220 37H230" stroke-width="1"/>
<path d="M90 10H175M90 160H175M90 37H230M90 133H205" stroke-dasharray="3 3" stroke-width="0.8"/>
</g>
<g fill="currentColor">
<text x="76" y="66">vành</text><text x="40" y="22">lốp</text>
<text x="179" y="90">1</text><text x="204" y="90">2</text><text x="229" y="28">3</text>
<text x="246" y="70">1: đường kính ngoài</text><text x="246" y="90">2: đường kính vành</text><text x="246" y="110">3: chiều cao thành lốp</text>
</g>
</svg>`;

export default {
  title: "Bánh xe, hệ thống treo và hệ thống lái",
  goals: [
    r`Nêu được nhiệm vụ, cấu tạo của bánh xe và đọc được kí hiệu cỡ lốp.`,
    r`Nêu được nhiệm vụ, các bộ phận chính của hệ thống treo; phân biệt treo phụ thuộc và treo độc lập.`,
    r`Nêu được nhiệm vụ, các bộ phận chính của hệ thống lái.`,
  ],
  blocks: [
    { type: "heading", text: "1. Bánh xe" },
    {
      type: "text",
      text: r`Bánh xe đỡ toàn bộ trọng lượng xe, là nơi duy nhất xe tiếp xúc với mặt đường. Lực kéo, lực phanh và lực giữ cho xe đi đúng hướng đều truyền qua chỗ lốp tiếp xúc với đường. Lốp đàn hồi còn giúp giảm bớt chấn động.`,
    },
    {
      type: "list",
      items: [
        r`Vành (la-zăng): bằng thép hoặc hợp kim nhôm, bắt vào moay ơ bằng bulông.`,
        r`Lốp: bằng cao su có lớp sợi bố gia cường; mặt lốp có hoa lốp để bám đường và thoát nước. Lốp có săm (ruột) bên trong hoặc lốp không săm.`,
        r`Bánh xe chủ động nhận mô men để kéo xe; bánh xe dẫn hướng (thường ở cầu trước) quay theo vô lăng để đổi hướng.`,
      ],
    },
    { type: "figure", svg: TYRE, caption: "Các kích thước của bánh xe: đường kính vành, chiều cao thành lốp, đường kính ngoài." },
    {
      type: "key",
      title: "Đọc kí hiệu lốp, ví dụ 205/55R16",
      text: r`205: bề rộng lốp 205 mm. 55: chiều cao thành lốp bằng 55% bề rộng. R: lốp bố tròn (radial). 16: đường kính vành 16 inch (1 inch $= 25{,}4$ mm). Đường kính ngoài của bánh = đường kính vành + 2 × chiều cao thành lốp.`,
    },
    {
      type: "example",
      q: r`Tính chiều cao thành lốp và đường kính ngoài của bánh xe có lốp 205/55R16.`,
      steps: [
        r`Chiều cao thành lốp: $205 \times 55\% = 112{,}75$ mm.`,
        r`Đường kính vành: $16 \times 25{,}4 = 406{,}4$ mm.`,
        r`Đường kính ngoài: $406{,}4 + 2 \times 112{,}75 = 406{,}4 + 225{,}5 = 631{,}9$ mm.`,
        r`Kết luận: thành lốp cao 112,75 mm, đường kính ngoài khoảng 632 mm. Thay lốp khác cỡ làm đổi đường kính ngoài, đồng hồ tốc độ sẽ báo sai.`,
      ],
    },

    { type: "heading", text: "2. Hệ thống treo" },
    {
      type: "key",
      title: "Nhiệm vụ",
      text: r`Hệ thống treo nối đàn hồi khung (hoặc thân vỏ) xe với cầu xe, bánh xe; làm giảm và dập tắt rung động khi xe chạy trên đường không bằng phẳng, giúp xe êm, giữ bánh xe bám đường.`,
    },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Ví dụ", "Nhiệm vụ"],
        rows: [
          ["Bộ phận đàn hồi", "Nhíp lá, lò xo trụ, thanh xoắn, túi khí nén", "Đỡ thân xe, hấp thụ va đập từ mặt đường"],
          ["Bộ phận giảm chấn", "Giảm chấn thuỷ lực (giảm xóc)", "Dập tắt nhanh dao động, không để thân xe nhún mãi"],
          ["Bộ phận dẫn hướng", "Các đòn, thanh giằng", "Giữ bánh xe chuyển động đúng hướng, truyền lực kéo, lực phanh lên khung"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Treo phụ thuộc: hai bánh trên cùng một dầm cầu liền. Một bánh vấp ổ gà thì bánh kia cũng bị nghiêng theo. Đơn giản, bền, chịu tải tốt; hay dùng ở cầu sau xe tải.`,
        r`Treo độc lập: mỗi bánh dao động riêng, không ảnh hưởng bánh kia. Êm, bám đường tốt nhưng phức tạp hơn; hay dùng ở xe con.`,
      ],
    },

    { type: "heading", text: "3. Hệ thống lái" },
    {
      type: "key",
      title: "Nhiệm vụ",
      text: r`Hệ thống lái dùng để thay đổi hướng chuyển động của xe và giữ cho xe đi đúng hướng người lái muốn.`,
    },
    {
      type: "list",
      items: [
        r`Vô lăng và trục lái: người lái quay vô lăng, trục lái truyền chuyển động xuống cơ cấu lái.`,
        r`Cơ cấu lái: biến chuyển động quay của trục lái thành chuyển động của các thanh dẫn động, đồng thời giảm tốc để người lái đỡ tốn sức. Ở xe con hay dùng loại bánh răng và thanh răng.`,
        r`Dẫn động lái: các thanh kéo, đòn quay, khớp nối truyền chuyển động tới các bánh xe dẫn hướng, làm chúng quay quanh trụ đứng.`,
        r`Trợ lực lái (thuỷ lực hoặc điện): giúp quay vô lăng nhẹ, nhất là khi xe chạy chậm hoặc đỗ xe.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Lốp có kí hiệu 195/65R15. Chiều cao thành lốp là`,
      options: [r`65 mm.`, r`126,75 mm.`, r`195 mm.`, r`30 mm.`],
      answer: 1,
      steps: [r`Chiều cao thành lốp bằng 65% bề rộng 195 mm.`, r`$195 \times 65\% = 126{,}75$ mm.`],
    },
    {
      kind: "choice",
      q: r`Bộ phận nào của hệ thống treo dập tắt nhanh dao động của thân xe?`,
      options: [r`Nhíp lá.`, r`Lò xo trụ.`, r`Giảm chấn (giảm xóc).`, r`Vô lăng.`],
      answer: 2,
      explain: r`Nhíp, lò xo là bộ phận đàn hồi: hấp thụ va đập nhưng tự chúng sẽ nhún mãi. Giảm chấn biến năng lượng dao động thành nhiệt, làm dao động tắt nhanh. Vô lăng thuộc hệ thống lái.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về bánh xe, hệ thống treo và hệ thống lái.`,
      statements: [
        {
          text: r`Ở hệ thống treo độc lập, khi một bánh vấp ổ gà thì bánh bên kia không bị ảnh hưởng trực tiếp.`,
          answer: true,
          explain: r`Mỗi bánh có cơ cấu treo riêng, dao động riêng.`,
        },
        {
          text: r`Bánh xe có lốp 185/60R14 có đường kính ngoài khoảng 577,6 mm.`,
          answer: true,
          steps: [
            r`Chiều cao thành lốp: $185 \times 60\% = 111$ mm. Đường kính vành: $14 \times 25{,}4 = 355{,}6$ mm.`,
            r`Đường kính ngoài: $355{,}6 + 2 \times 111 = 577{,}6$ mm. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trợ lực lái giúp xe phanh nhanh hơn.`,
          answer: false,
          explain: r`Trợ lực lái chỉ giúp quay vô lăng nhẹ hơn. Phanh là việc của hệ thống phanh.`,
        },
        {
          text: r`Chữ R trong kí hiệu lốp 205/55R16 cho biết bán kính vành.`,
          answer: false,
          explain: r`R chỉ cấu trúc lốp bố tròn (radial). Số 16 mới là đường kính vành, tính bằng inch.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nhiệm vụ của hệ thống lái là`,
      options: [
        r`thay đổi và giữ hướng chuyển động của xe.`,
        r`giảm tốc độ, dừng xe.`,
        r`truyền mô men tới bánh xe chủ động.`,
        r`giảm rung động cho thân xe.`,
      ],
      answer: 0,
      explain: r`Hệ thống lái điều khiển hướng đi của xe. Dừng xe là hệ thống phanh, truyền mô men là hệ thống truyền lực, giảm rung là hệ thống treo.`,
    },
    {
      kind: "choice",
      q: r`Vì sao cầu sau xe tải thường dùng hệ thống treo phụ thuộc với nhíp lá?`,
      options: [
        r`Vì êm nhất cho hành khách.`,
        r`Vì nhẹ nhất trong các loại treo.`,
        r`Vì giúp xe quay vòng hẹp hơn.`,
        r`Vì đơn giản, bền và chịu được tải trọng lớn.`,
      ],
      answer: 3,
      explain: r`Xe tải cần chở nặng, đi đường xấu: treo phụ thuộc với nhíp lá đơn giản, chắc chắn, dễ sửa. Độ êm không phải ưu tiên hàng đầu như ở xe con.`,
    },
  ],
};

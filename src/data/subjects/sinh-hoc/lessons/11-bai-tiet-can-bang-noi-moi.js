// Sinh học 11, chương 2 (Trao đổi chất và chuyển hoá năng lượng ở động vật): Bài tiết và cân bằng nội môi.
const r = String.raw;

const nephron = `<svg viewBox="0 0 380 262" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="btnm-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<path fill="none" stroke-width="1.6" d="M84 48 A 28 28 0 1 0 84 72"/>
<g fill="none" stroke-width="1.1"><circle cx="58" cy="52" r="7"/><circle cx="68" cy="62" r="7"/><circle cx="54" cy="67" r="7"/></g>
<g fill="none" stroke-width="1.3" marker-end="url(#btnm-a)"><line x1="12" y1="54" x2="44" y2="56"/></g>
<path fill="none" stroke-width="3" d="M84 72 C 100 92, 112 40, 128 60 S 156 86, 176 60 L176 196 Q 190 232 206 196 L206 96 C 206 72, 226 62, 242 78 S 272 94, 296 76"/>
<line x1="304" y1="24" x2="304" y2="228" stroke-width="5"/>
<path fill="none" stroke-width="3" d="M296 76 H302"/>
<g fill="none" stroke-width="1.3" marker-end="url(#btnm-a)"><line x1="304" y1="230" x2="304" y2="252"/></g>
<g stroke="none">
<text x="14" y="46" font-size="10">máu đến</text>
<text x="56" y="104" text-anchor="middle">Cầu thận</text>
<text x="56" y="117" text-anchor="middle" font-size="10">(trong nang Bowman)</text>
<text x="128" y="30" text-anchor="middle">Ống lượn gần</text>
<text x="191" y="252" text-anchor="middle">Quai Henle</text>
<text x="250" y="52" text-anchor="middle">Ống lượn xa</text>
<text x="312" y="140">Ống góp</text>
<text x="312" y="252" font-size="10">nước tiểu</text>
</g>
</svg>`;

const loop = `<svg viewBox="0 0 390 232" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="btnm-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3">
<rect x="10" y="20" width="175" height="58" rx="8"/><rect x="205" y="20" width="175" height="58" rx="8"/>
<rect x="205" y="140" width="175" height="58" rx="8"/><rect x="10" y="140" width="175" height="58" rx="8"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="97" y="44" font-weight="bold">Kích thích</text><text x="97" y="62" font-size="10">điều kiện nội môi thay đổi</text>
<text x="292" y="44" font-weight="bold">Bộ phận tiếp nhận</text><text x="292" y="62" font-size="10">thụ thể, cơ quan thụ cảm</text>
<text x="292" y="160" font-weight="bold">Bộ phận điều khiển</text><text x="292" y="176" font-size="10">trung ương thần kinh,</text><text x="292" y="189" font-size="10">tuyến nội tiết</text>
<text x="97" y="164" font-weight="bold">Bộ phận thực hiện</text><text x="97" y="182" font-size="10">thận, gan, phổi, tim, mạch máu</text>
</g>
<g stroke-width="1.4" fill="none" marker-end="url(#btnm-b)">
<line x1="186" y1="49" x2="203" y2="49"/>
<line x1="292" y1="80" x2="292" y2="137"/>
<line x1="204" y1="169" x2="188" y2="169"/>
</g>
<line x1="97" y1="138" x2="97" y2="82" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#btnm-b)"/>
<g stroke="none" font-size="10"><text x="103" y="114">liên hệ ngược</text><text x="286" y="114" text-anchor="end">tín hiệu thần kinh</text></g>
<g stroke="none" font-size="10" text-anchor="middle"><text x="195" y="220">Kết quả của bộ phận thực hiện quay lại làm giảm kích thích ban đầu</text></g>
</svg>`;

export default {
  title: "Bài tiết và cân bằng nội môi",
  goals: [
    r`Nêu được khái niệm bài tiết, các cơ quan bài tiết, và mô tả được cấu tạo của nephron cùng ba giai đoạn tạo nước tiểu.`,
    r`Trình bày được khái niệm cân bằng nội môi và sơ đồ chung của cơ chế duy trì cân bằng nội môi.`,
    r`Giải thích được vai trò của thận, gan, insulin, glucagon và ADH trong điều hoà nội môi; xử lí được số liệu về lọc và tái hấp thu.`,
  ],
  blocks: [
    { type: "heading", text: "Bài tiết" },
    {
      type: "text",
      text: r`Bài tiết là quá trình thải ra môi trường các chất thải của chuyển hoá (như carbon dioxide, urea, uric acid), các chất dư thừa (nước, muối khoáng thừa) và các chất độc hại đưa vào cơ thể (như thuốc, chất phụ gia). Nếu các chất này tích tụ lại, chúng làm thay đổi môi trường trong và gây hại cho tế bào.`,
    },
    {
      type: "table",
      table: {
        head: ["Cơ quan", "Chất bài tiết chủ yếu"],
        rows: [
          ["Phổi", r`$\mathrm{CO_2}$, hơi nước`],
          ["Thận", "Nước tiểu: nước, urea, uric acid, creatinine, muối khoáng thừa, chất độc"],
          ["Da", "Mồ hôi: nước, muối khoáng, một ít urea"],
          ["Gan", "Sắc tố mật (bilirubin) theo mật xuống ruột; gan còn biến ammonia độc thành urea"],
        ],
      },
    },
    { type: "heading", text: "Thận và nephron" },
    {
      type: "text",
      text: r`Mỗi quả thận người có khoảng một triệu nephron. Nephron là đơn vị cấu tạo và chức năng của thận, gồm cầu thận (búi mao mạch nằm trong nang Bowman) và ống thận (ống lượn gần, quai Henle, ống lượn xa). Nhiều nephron đổ chung vào một ống góp.`,
    },
    {
      type: "figure",
      svg: nephron,
      caption: r`Sơ đồ một nephron (đã đơn giản hoá). Máu được lọc ở cầu thận; dịch lọc đi qua ống lượn gần, quai Henle, ống lượn xa rồi vào ống góp và trở thành nước tiểu.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Nơi diễn ra", "Diễn biến"],
        rows: [
          ["Lọc", "Cầu thận", "Nhờ huyết áp, nước và các chất hoà tan nhỏ đi từ máu vào nang Bowman, tạo dịch lọc. Tế bào máu và protein lớn bị giữ lại"],
          ["Tái hấp thu", "Ống thận (nhiều nhất ở ống lượn gần), ống góp", "Hầu hết nước, toàn bộ glucose và amino acid (khi nồng độ bình thường), phần lớn ion được trả lại máu"],
          ["Tiết", "Ống thận", r`Tế bào ống thận đưa thêm từ máu vào dịch ống các chất như $\mathrm{H^+}$, $\mathrm{K^+}$, creatinine, thuốc`],
        ],
      },
    },
    {
      type: "key",
      title: "Lọc nhiều, tái hấp thu gần hết",
      text: r`Hai thận người lọc khoảng 125 mL dịch mỗi phút, tức khoảng 180 L mỗi ngày. Nhưng mỗi ngày chỉ thải khoảng $1 - 1{,}5$ L nước tiểu: hơn $99\%$ lượng nước trong dịch lọc đã được tái hấp thu.`,
    },
    {
      type: "example",
      q: r`Thận của một người lọc 125 mL dịch mỗi phút và người này thải $1{,}5$ L nước tiểu mỗi ngày. Tính lượng dịch lọc mỗi ngày và tỉ lệ nước được tái hấp thu (coi gần đúng thể tích dịch lọc và nước tiểu là thể tích nước).`,
      steps: [
        r`Một ngày có $24 \cdot 60 = 1440$ phút.`,
        r`Dịch lọc mỗi ngày: $125 \cdot 1440 = 180\,000$ mL $= 180$ L.`,
        r`Nước được tái hấp thu: $180 - 1{,}5 = 178{,}5$ L.`,
        r`Tỉ lệ tái hấp thu: $\dfrac{178{,}5}{180} \cdot 100\% \approx 99{,}2\%$.`,
      ],
    },
    { type: "heading", text: "Cân bằng nội môi" },
    {
      type: "text",
      text: r`Môi trường trong (nội môi) là môi trường bao quanh tế bào: máu, bạch huyết và dịch mô. Cân bằng nội môi là duy trì sự ổn định của các điều kiện lí hoá trong môi trường đó, như nồng độ glucose, áp suất thẩm thấu, pH, nhiệt độ, huyết áp. Tế bào chỉ hoạt động bình thường khi các điều kiện này dao động trong giới hạn hẹp.`,
    },
    {
      type: "figure",
      svg: loop,
      caption: r`Sơ đồ chung của cơ chế duy trì cân bằng nội môi. Liên hệ ngược giúp hệ thống tự điều chỉnh: khi chỉ số trở về bình thường, tín hiệu kích thích yếu đi và phản ứng dừng lại.`,
    },
    {
      type: "key",
      title: "Điều hoà glucose máu",
      text: r`Sau bữa ăn, glucose máu tăng: tế bào $\beta$ của tuỵ tiết insulin, làm tế bào nhận glucose và gan chuyển glucose thành glycogen, nên glucose máu giảm. Lúc đói, glucose máu giảm: tế bào $\alpha$ của tuỵ tiết glucagon, làm gan phân giải glycogen thành glucose đưa vào máu, nên glucose máu tăng. Ở người khoẻ, glucose máu lúc đói được giữ ở khoảng $4 - 6$ mmol/L.`,
    },
    {
      type: "list",
      items: [
        r`Áp suất thẩm thấu: khi cơ thể mất nước hoặc ăn mặn, áp suất thẩm thấu máu tăng. Vùng dưới đồi kích thích cảm giác khát và làm tăng giải phóng ADH từ thuỳ sau tuyến yên. ADH tăng tái hấp thu nước ở ống lượn xa và ống góp, nước tiểu ít và đặc.`,
        r`Huyết áp và lượng $\mathrm{Na^+}$: khi huyết áp hoặc $\mathrm{Na^+}$ máu giảm, thận tiết renin, cuối cùng làm vỏ tuyến trên thận tiết aldosterone; aldosterone tăng tái hấp thu $\mathrm{Na^+}$ (kéo theo nước) ở ống thận.`,
        r`pH máu (khoảng $7{,}35 - 7{,}45$): được giữ ổn định nhờ các hệ đệm trong máu (bicarbonate, phosphate, protein), phổi thải $\mathrm{CO_2}$ và thận tiết $\mathrm{H^+}$, tái hấp thu $\mathrm{HCO_3^-}$.`,
        r`Gan: điều hoà glucose máu, tổng hợp protein huyết tương, khử độc và chuyển ammonia thành urea.`,
      ],
    },
    {
      type: "example",
      q: r`Một người bị bệnh đái tháo đường type 1 (tế bào $\beta$ của tuỵ bị phá huỷ). Nồng độ glucose máu của người này sau bữa ăn lên tới 15 mmol/L, trong khi ống thận chỉ tái hấp thu hết được glucose khi nồng độ trong máu dưới khoảng 10 mmol/L. Giải thích vì sao nước tiểu người này có glucose và người bệnh hay khát, đi tiểu nhiều.`,
      steps: [
        r`Thiếu insulin nên tế bào ít nhận glucose, gan không chuyển glucose thành glycogen: glucose máu tăng cao.`,
        r`Dịch lọc ở cầu thận có nồng độ glucose gần bằng trong máu, tức 15 mmol/L.`,
        r`Ống thận chỉ tái hấp thu hết glucose đến khoảng 10 mmol/L; phần vượt quá ở lại trong nước tiểu.`,
        r`Glucose trong ống thận giữ nước lại theo thẩm thấu, nên nước tiểu nhiều; cơ thể mất nước, áp suất thẩm thấu máu tăng, gây khát.`,
        r`Vậy: glucose niệu, đi tiểu nhiều và khát nhiều đều bắt nguồn từ thiếu insulin.`,
      ],
    },
    {
      type: "text",
      text: r`Để bảo vệ thận và giữ nội môi ổn định: uống đủ nước, không nhịn tiểu lâu; hạn chế ăn mặn, đồ ngọt, thức ăn nhiều đạm động vật; không lạm dụng thuốc; khám sức khoẻ định kì để phát hiện sớm sỏi thận, tiểu đường, cao huyết áp.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`ADH được tổng hợp ở vùng dưới đồi và giải phóng từ thuỳ sau tuyến yên, không phải do thận hay tuyến tuỵ tiết.`,
        r`Insulin làm giảm glucose máu, glucagon làm tăng glucose máu. Cả hai đều do tuyến tuỵ tiết nhưng từ hai loại tế bào khác nhau.`,
        r`Bài tiết khác thải phân: phân chủ yếu là chất cặn bã chưa từng được hấp thụ vào máu, nên thải phân không phải là bài tiết (trừ sắc tố mật đi kèm).`,
        r`Đái tháo đường (thiếu insulin hoặc tế bào kém đáp ứng insulin) có glucose trong nước tiểu; đái tháo nhạt (thiếu ADH) cho rất nhiều nước tiểu loãng nhưng không có glucose.`,
        r`Bình thường nước tiểu không có protein và glucose; có protein thường là do cầu thận bị tổn thương.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở người, hormone nào sau đây làm giảm nồng độ glucose trong máu?`,
      options: [r`Glucagon.`, r`Insulin.`, r`ADH.`, r`Adrenaline.`],
      answer: 1,
      explain: r`Insulin (tế bào $\beta$ của tuỵ) làm tế bào tăng nhận glucose và gan tổng hợp glycogen, nên glucose máu giảm. Glucagon và adrenaline làm tăng glucose máu; ADH điều hoà tái hấp thu nước.`,
    },
    {
      kind: "choice",
      q: r`Bảng sau ghi nồng độ glucose máu và hai hormone X, Y (đơn vị tương đối) ở một người khoẻ sau khi uống dung dịch glucose. Nhận định nào đúng?`,
      table: {
        head: ["Thời điểm (phút)", "0", "30", "60", "120"],
        rows: [
          ["Glucose (mmol/L)", "5,0", "8,4", "6,9", "5,1"],
          ["Hormone X", "10", "62", "44", "12"],
          ["Hormone Y", "80", "38", "52", "78"],
        ],
      },
      options: [
        r`X là glucagon, Y là insulin.`,
        r`X và Y đều làm tăng glucose máu.`,
        r`X là insulin, Y là glucagon; lượng X tăng là nguyên nhân làm glucose máu trở về mức ban đầu.`,
        r`Đến phút 120, glucose máu đã thấp hơn mức ban đầu nên Y giảm xuống.`,
      ],
      answer: 2,
      steps: [
        r`Glucose máu tăng (phút 30) thì X tăng mạnh, Y giảm: X đáp ứng khi glucose cao, Y đáp ứng khi glucose thấp.`,
        r`Hormone tiết ra khi glucose cao là insulin; khi glucose thấp là glucagon. Vậy X là insulin, Y là glucagon.`,
        r`Insulin tăng làm tế bào nhận glucose và gan dự trữ glycogen, nên glucose giảm dần về $5{,}1$ ở phút 120.`,
        r`Ở phút 120, glucose ($5{,}1$) không thấp hơn ban đầu ($5{,}0$), và Y tăng trở lại chứ không giảm. Vậy nhận định đúng là X là insulin, Y là glucagon.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một bệnh nhân bị tổn thương vùng dưới đồi, cơ thể gần như không còn ADH. Lượng nước tiểu của người này là 12 L/ngày, rất loãng; xét nghiệm không có glucose trong nước tiểu. Người khoẻ thải khoảng $1{,}5$ L/ngày.`,
      statements: [
        {
          text: r`Thiếu ADH làm giảm tái hấp thu nước ở ống lượn xa và ống góp.`,
          answer: true,
          explain: r`ADH làm tăng tái hấp thu nước ở ống lượn xa và ống góp. Không có ADH thì nước đi thẳng ra nước tiểu, nên nước tiểu nhiều và loãng.`,
        },
        {
          text: r`Người này mắc bệnh đái tháo đường do thiếu insulin.`,
          answer: false,
          explain: r`Nước tiểu không có glucose, và nguyên nhân là thiếu ADH. Đây là bệnh đái tháo nhạt, khác với đái tháo đường.`,
        },
        {
          text: r`Ở người khoẻ, khi uống nhiều nước, áp suất thẩm thấu máu giảm nên lượng ADH giải phóng giảm.`,
          answer: true,
          explain: r`Uống nhiều nước làm máu loãng ra, áp suất thẩm thấu giảm. Vùng dưới đồi giảm kích thích giải phóng ADH, thận thải nhiều nước tiểu loãng: liên hệ ngược âm.`,
        },
        {
          text: r`Lượng nước tiểu của bệnh nhân gấp 10 lần người khoẻ.`,
          answer: false,
          steps: [r`$12 : 1{,}5 = 8$.`, r`Lượng nước tiểu gấp 8 lần, không phải 10 lần.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Thận của một người lọc 120 mL dịch mỗi phút. Nồng độ glucose trong huyết tương và trong dịch lọc đều là $0{,}9$ g/L. Mỗi ngày (24 giờ) có bao nhiêu gam glucose đi vào dịch lọc? (Làm tròn đến hàng đơn vị.)`,
      answer: "156",
      steps: [
        r`Thời gian một ngày: $24 \cdot 60 = 1440$ phút.`,
        r`Dịch lọc mỗi ngày: $120 \cdot 1440 = 172\,800$ mL $= 172{,}8$ L.`,
        r`Glucose đi vào dịch lọc: $172{,}8 \cdot 0{,}9 = 155{,}52$ g.`,
        r`Làm tròn: $156$ g. (Bình thường toàn bộ lượng này được tái hấp thu.)`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một ngày, thận của một người tạo ra 180 L dịch lọc và thải ra 2 L nước tiểu. Coi thể tích dịch lọc và nước tiểu là thể tích nước. Bao nhiêu phần trăm lượng nước trong dịch lọc đã được tái hấp thu? (Làm tròn đến hàng phần mười.)`,
      answer: "98,9",
      steps: [
        r`Nước được tái hấp thu: $180 - 2 = 178$ L.`,
        r`Tỉ lệ: $\dfrac{178}{180} \cdot 100\% \approx 98{,}888\ldots\%$.`,
        r`Làm tròn đến hàng phần mười: $98{,}9$.`,
      ],
    },
  ],
};

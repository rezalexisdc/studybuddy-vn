// Sinh học 11, chương 5 (Sinh sản ở sinh vật): Điều hoà sinh sản và sinh đẻ có kế hoạch ở người.
const r = String.raw;

const dhssFeedback = `<svg viewBox="0 0 380 272" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="dhss-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3"><rect x="20" y="8" width="170" height="36" rx="6"/><rect x="20" y="80" width="170" height="36" rx="6"/><rect x="20" y="152" width="170" height="50" rx="6"/><rect x="20" y="236" width="170" height="32" rx="6"/></g>
<g stroke="none" text-anchor="middle"><text x="105" y="30">Vùng dưới đồi</text><text x="105" y="102">Tuyến yên</text>
<text x="105" y="172">Buồng trứng</text><text x="105" y="190" font-size="10">nang trứng, thể vàng</text><text x="105" y="256" font-size="10">Niêm mạc tử cung dày lên</text></g>
<g stroke-width="1.4" fill="none" marker-end="url(#dhss-arrow)"><line x1="105" y1="46" x2="105" y2="78"/><line x1="105" y1="118" x2="105" y2="150"/><line x1="105" y1="204" x2="105" y2="234"/></g>
<g stroke="none" font-size="10"><text x="113" y="66">GnRH</text><text x="113" y="138">FSH, LH</text><text x="113" y="224">estrogen, progesterone</text></g>
<g stroke-width="1.3" fill="none" stroke-dasharray="5 3"><path d="M190 177 H256 V26 H198"/><path d="M256 98 H198"/></g>
<g stroke-width="1.3" fill="none" marker-end="url(#dhss-arrow)"><line x1="200" y1="26" x2="192" y2="26"/><line x1="200" y1="98" x2="192" y2="98"/></g>
<g stroke="none" font-size="12" font-weight="bold"><text x="218" y="20">−</text><text x="218" y="92">−</text></g>
<g stroke="none" font-size="10"><text x="264" y="118">ức chế ngược</text><text x="264" y="131">khi estrogen và</text><text x="264" y="144">progesterone cao</text></g>
</svg>`;

const dhssChuKi = `<svg viewBox="0 0 390 268" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke="none" font-weight="bold" font-size="11"><text x="48" y="16">Hormone tuyến yên</text><text x="48" y="136">Hormone buồng trứng</text></g>
<g fill="none" stroke-width="1"><path d="M44 22 V108 H372"/><path d="M44 142 V228 H372"/></g>
<g stroke-width="0.8" stroke-dasharray="2 3" opacity="0.7"><line x1="208.0" y1="22" x2="208.0" y2="228"/></g>
<rect x="44.0" y="232" width="58.6" height="6" stroke="none"/>
<g fill="none" stroke-width="1.8"><polyline points="44.0,100 114.3,99 161.1,97 184.6,92 193.9,70 202.1,32 210.3,50 219.7,86 231.4,97 278.3,100 372.0,101"/><polyline points="44.0,218 90.9,215 137.7,202 172.9,172 190.4,150 202.1,168 213.9,200 231.4,206 266.6,186 290.0,180 325.1,192 354.4,212 372.0,218"/></g>
<g fill="none" stroke-width="1.8" stroke-dasharray="6 4"><polyline points="44.0,84 79.1,79 114.3,86 161.1,94 190.4,88 202.1,72 211.5,82 231.4,96 301.7,101 348.6,96 372.0,86"/><polyline points="44.0,222 196.3,222 213.9,219 231.4,205 260.7,170 290.0,152 313.4,162 342.7,196 372.0,222"/></g>
<g stroke="none" font-size="10">
<text x="212.7" y="36">LH</text><text x="67.4" y="72">FSH</text>
<text x="184.6" y="148" text-anchor="end">estrogen</text><text x="297.0" y="150">progesterone</text>
<text x="208.0" y="252" text-anchor="middle">rụng trứng</text>
<text x="44.0" y="252">kinh nguyệt</text>
<text x="372" y="252" text-anchor="end">ngày</text>
</g>
<g stroke="none" font-size="10" text-anchor="middle"><text x="55.7" y="266">1</text><text x="126.0" y="266">7</text><text x="290.0" y="266">21</text><text x="372.0" y="266">28</text>
<text x="156" y="242">pha nang trứng</text><text x="319.3" y="242">pha thể vàng</text></g>
<g stroke="none" font-size="9" text-anchor="end"><text x="40" y="30">cao</text><text x="40" y="106">thấp</text><text x="40" y="150">cao</text><text x="40" y="226">thấp</text></g>
</svg>`;

export default {
  title: "Điều hoà sinh sản và sinh đẻ có kế hoạch ở người",
  goals: [
    r`Trình bày được cơ chế điều hoà sinh tinh và sinh trứng bằng hormone (GnRH, FSH, LH, testosterone, estrogen, progesterone) và cơ chế điều hoà ngược.`,
    r`Đọc được đồ thị nồng độ hormone trong chu kì kinh nguyệt 28 ngày và giải thích được sự rụng trứng, kinh nguyệt.`,
    r`Giải thích được cơ chế của các biện pháp tránh thai và hiểu ý nghĩa của sinh đẻ có kế hoạch.`,
  ],
  blocks: [
    { type: "heading", text: "Điều hoà sinh tinh" },
    {
      type: "text",
      text: r`Quá trình sinh tinh chịu sự điều khiển của vùng dưới đồi, tuyến yên và tinh hoàn. Vùng dưới đồi tiết GnRH, kích thích tuyến yên tiết hai hormone FSH và LH.`,
    },
    {
      type: "list",
      items: [
        r`FSH kích thích ống sinh tinh sản sinh tinh trùng.`,
        r`LH kích thích tế bào kẽ (tế bào Leydig) trong tinh hoàn tiết testosterone.`,
        r`Testosterone kích thích ống sinh tinh phát triển và sản sinh tinh trùng, đồng thời làm xuất hiện đặc điểm sinh dục phụ ở nam.`,
        r`Khi nồng độ testosterone trong máu tăng cao, nó ức chế ngược vùng dưới đồi và tuyến yên, làm giảm tiết GnRH, FSH, LH. Nhờ vậy nồng độ testosterone và quá trình sinh tinh được giữ ổn định.`,
      ],
    },
    { type: "heading", text: "Điều hoà sinh trứng" },
    {
      type: "table",
      table: {
        head: ["Hormone", "Nơi tiết", "Tác dụng chính"],
        rows: [
          ["GnRH", "Vùng dưới đồi", "Kích thích tuyến yên tiết FSH và LH"],
          ["FSH", "Tuyến yên", "Kích thích nang trứng phát triển và tiết estrogen"],
          ["LH", "Tuyến yên", "Làm trứng chín và rụng, biến nang trứng đã rụng trứng thành thể vàng"],
          ["Estrogen", "Nang trứng (và thể vàng)", "Làm niêm mạc tử cung phát triển, dày lên"],
          ["Progesterone", "Thể vàng", "Làm niêm mạc tử cung dày thêm, xốp, nhiều mạch máu, chuẩn bị cho phôi làm tổ"],
        ],
      },
    },
    {
      type: "figure",
      svg: dhssFeedback,
      caption: r`Trục vùng dưới đồi, tuyến yên, buồng trứng. Mũi tên nét đứt là điều hoà ngược âm tính: estrogen và progesterone cao làm giảm tiết GnRH, FSH, LH.`,
    },
    {
      type: "key",
      title: "Điều hoà ngược",
      text: r`Nồng độ progesterone và estrogen cao (sau rụng trứng) ức chế vùng dưới đồi và tuyến yên, nên FSH, LH giảm và không có nang trứng mới chín. Ngược lại, ngay trước rụng trứng, estrogen tăng rất cao lại kích thích tuyến yên tiết mạnh LH; đỉnh LH này gây rụng trứng.`,
    },
    { type: "heading", text: "Chu kì kinh nguyệt 28 ngày" },
    {
      type: "figure",
      svg: dhssChuKi,
      caption: r`Biến đổi nồng độ hormone trong một chu kì 28 ngày (sơ đồ, không theo tỉ lệ). Nét liền: LH và estrogen; nét đứt: FSH và progesterone. Ngày 1 là ngày đầu tiên có kinh; trứng rụng vào khoảng ngày 14.`,
    },
    {
      type: "list",
      items: [
        r`Ngày 1 đến khoảng ngày 5: niêm mạc tử cung bong ra gây chảy máu (kinh nguyệt).`,
        r`Pha nang trứng: FSH kích thích nang trứng lớn lên và tiết estrogen. Estrogen tăng dần, niêm mạc tử cung dày lên.`,
        r`Khoảng ngày 14: estrogen đạt đỉnh, tuyến yên tiết mạnh LH, trứng rụng.`,
        r`Pha thể vàng: nang trứng sau khi rụng trứng thành thể vàng, tiết progesterone và estrogen. Hai hormone này ức chế ngược nên FSH, LH ở mức thấp.`,
        r`Nếu trứng không được thụ tinh: thể vàng thoái hoá, progesterone và estrogen giảm mạnh, niêm mạc bong ra (chu kì mới bắt đầu); tuyến yên hết bị ức chế nên tăng tiết FSH, LH trở lại.`,
        r`Nếu có thai: nhau thai tiết HCG duy trì thể vàng, progesterone luôn cao, nên không có kinh nguyệt và không có trứng rụng trong thời gian mang thai.`,
      ],
    },
    {
      type: "example",
      q: r`Một con chuột cái trưởng thành bị cắt bỏ hai buồng trứng. Nồng độ FSH và LH trong máu của nó sẽ thay đổi thế nào? Giải thích.`,
      steps: [
        r`Buồng trứng là nơi tiết estrogen và progesterone. Cắt bỏ buồng trứng thì hai hormone này giảm mạnh.`,
        r`Estrogen và progesterone vốn ức chế ngược vùng dưới đồi và tuyến yên.`,
        r`Mất ức chế ngược: vùng dưới đồi tăng tiết GnRH, tuyến yên tăng tiết FSH và LH.`,
        r`Vậy nồng độ FSH và LH tăng lên, dù không còn buồng trứng để chúng tác động.`,
      ],
    },
    {
      type: "text",
      text: r`Căng thẳng thần kinh kéo dài, sợ hãi, thiếu dinh dưỡng, rượu, thuốc lá, ma tuý đều có thể làm rối loạn tiết hormone sinh dục, gây rối loạn kinh nguyệt hoặc giảm số lượng, chất lượng tinh trùng.`,
    },
    { type: "heading", text: "Sinh đẻ có kế hoạch" },
    {
      type: "text",
      text: r`Sinh đẻ có kế hoạch là điều chỉnh số con, thời điểm sinh con và khoảng cách giữa các lần sinh sao cho phù hợp với sức khoẻ, điều kiện học tập, công tác và kinh tế của gia đình. Với tuổi vị thành niên, tránh mang thai ngoài ý muốn giúp bảo vệ sức khoẻ và việc học: nạo phá thai không phải là biện pháp tránh thai và có nhiều nguy cơ (băng huyết, nhiễm trùng, vô sinh về sau).`,
    },
    {
      type: "table",
      table: {
        head: ["Biện pháp", "Cơ chế"],
        rows: [
          ["Bao cao su", "Ngăn tinh trùng gặp trứng; đồng thời giúp phòng các bệnh lây qua đường tình dục"],
          ["Thuốc tránh thai hằng ngày", "Chứa estrogen và progesterone (hoặc chỉ progesterone) làm nồng độ hormone trong máu cao, ức chế ngược vùng dưới đồi và tuyến yên, giảm FSH và LH nên trứng không chín, không rụng"],
          ["Dụng cụ tử cung (vòng tránh thai)", "Gây phản ứng ở niêm mạc tử cung, ngăn tinh trùng và cản trở phôi làm tổ"],
          ["Triệt sản (thắt ống dẫn tinh, thắt ống dẫn trứng)", "Ngăn tinh trùng hoặc trứng đi qua; không làm mất khả năng tiết hormone sinh dục"],
          ["Tính ngày rụng trứng", "Tránh giao hợp vào những ngày dễ thụ thai; kém tin cậy vì chu kì có thể thay đổi"],
          ["Thuốc tránh thai khẩn cấp", "Liều hormone cao, chỉ dùng khi bất khả kháng, không dùng thường xuyên"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một phụ nữ có chu kì kinh nguyệt đều 30 ngày. Biết pha thể vàng (từ rụng trứng đến ngày có kinh tiếp theo) khá ổn định, khoảng 14 ngày; trứng sống khoảng 1 ngày sau khi rụng; tinh trùng sống được khoảng 3 ngày trong đường sinh dục nữ. Ước tính ngày rụng trứng và các ngày dễ thụ thai.`,
      steps: [
        r`Ngày rụng trứng $\approx 30 - 14 = 16$, tức ngày thứ 16 tính từ ngày đầu có kinh.`,
        r`Tinh trùng sống khoảng 3 ngày: giao hợp từ ngày 13 thì tinh trùng còn sống đến lúc trứng rụng.`,
        r`Trứng sống khoảng 1 ngày: giao hợp đến ngày 17 vẫn có thể thụ thai.`,
        r`Vậy những ngày dễ thụ thai là khoảng ngày 13 đến ngày 17. Đây chỉ là ước tính, nên tính ngày là biện pháp kém tin cậy.`,
      ],
    },
    {
      type: "text",
      text: r`Khi một cặp vợ chồng khó có con (vô sinh), y học có thể hỗ trợ: dùng hormone kích thích rụng trứng, thụ tinh nhân tạo (đưa tinh trùng vào tử cung), hoặc thụ tinh trong ống nghiệm: lấy trứng và tinh trùng cho thụ tinh bên ngoài cơ thể rồi đưa phôi vào tử cung người mẹ.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`FSH và LH đều do tuyến yên tiết, không phải do buồng trứng hay tinh hoàn. GnRH do vùng dưới đồi tiết.`,
        r`Ở nam, LH tác động lên tế bào kẽ (tiết testosterone), không trực tiếp lên ống sinh tinh.`,
        r`Progesterone do thể vàng tiết, nên cao nhất ở pha thể vàng (sau rụng trứng), không phải trước rụng trứng.`,
        r`Thuốc tránh thai hằng ngày làm tăng (không phải giảm) estrogen và progesterone trong máu; chính nồng độ cao đó ức chế rụng trứng.`,
        r`Thắt ống dẫn tinh không làm giảm testosterone hay ảnh hưởng đặc điểm sinh dục nam.`,
        r`Kinh nguyệt xảy ra do progesterone và estrogen giảm khi thể vàng thoái hoá.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở nam giới, hormone nào kích thích tế bào kẽ trong tinh hoàn tiết testosterone?`,
      options: [r`LH.`, r`FSH.`, r`GnRH.`, r`Progesterone.`],
      answer: 0,
      explain: r`LH của tuyến yên tác động lên tế bào kẽ làm tiết testosterone. FSH kích thích ống sinh tinh; GnRH tác động lên tuyến yên; progesterone là hormone của thể vàng ở nữ.`,
    },
    {
      kind: "choice",
      q: r`Trong chu kì kinh nguyệt, nếu trứng không được thụ tinh thì thể vàng thoái hoá. Hệ quả tiếp theo là`,
      options: [
        r`progesterone và estrogen giảm, niêm mạc tử cung bong ra, tuyến yên tăng tiết FSH và LH trở lại.`,
        r`progesterone tăng mạnh, niêm mạc tử cung dày thêm.`,
        r`LH tăng vọt và trứng rụng ngay.`,
        r`estrogen tăng, ức chế mạnh tuyến yên nên FSH giảm.`,
      ],
      answer: 0,
      explain: r`Thể vàng là nơi tiết progesterone (và estrogen). Thể vàng thoái hoá thì hai hormone này giảm: niêm mạc mất chỗ dựa nên bong ra (kinh nguyệt), và tuyến yên hết bị ức chế ngược nên FSH, LH tăng lại, bắt đầu chu kì mới.`,
    },
    {
      kind: "tf",
      q: r`Đồ thị sau cho thấy nồng độ một số hormone trong chu kì kinh nguyệt 28 ngày của một phụ nữ (nét liền: LH và estrogen; nét đứt: FSH và progesterone).`,
      figure: dhssChuKi,
      statements: [
        {
          text: r`LH đạt đỉnh ngay trước thời điểm rụng trứng.`,
          answer: true,
          explain: r`Đỉnh LH (khoảng ngày 13 đến 14) gây ra sự rụng trứng.`,
        },
        {
          text: r`Progesterone đạt nồng độ cao nhất trong pha nang trứng.`,
          answer: false,
          explain: r`Progesterone do thể vàng tiết, cao nhất khoảng ngày 21, trong pha thể vàng.`,
        },
        {
          text: r`Cuối chu kì, progesterone và estrogen cùng giảm, dẫn đến kinh nguyệt của chu kì sau.`,
          answer: true,
          explain: r`Thể vàng thoái hoá, hai hormone giảm, niêm mạc tử cung bong ra.`,
        },
        {
          text: r`Đỉnh LH được gây ra bởi nồng độ progesterone rất cao trước rụng trứng.`,
          answer: false,
          explain: r`Trước rụng trứng progesterone còn thấp. Đỉnh LH do estrogen tăng rất cao (từ nang trứng đang chín) kích thích tuyến yên.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Về cơ chế của các biện pháp tránh thai:`,
      statements: [
        {
          text: r`Bao cao su ngăn tinh trùng gặp trứng và còn giúp phòng bệnh lây qua đường tình dục.`,
          answer: true,
          explain: r`Đây là biện pháp duy nhất trong các biện pháp thường gặp có thêm tác dụng phòng bệnh lây qua đường tình dục.`,
        },
        {
          text: r`Dụng cụ tử cung (vòng tránh thai) tránh thai chủ yếu bằng cách ngăn trứng rụng.`,
          answer: false,
          explain: r`Vòng tránh thai không ngăn rụng trứng; nó gây phản ứng ở niêm mạc tử cung, cản trở tinh trùng và ngăn phôi làm tổ.`,
        },
        {
          text: r`Thắt ống dẫn tinh làm tinh hoàn ngừng tiết testosterone.`,
          answer: false,
          explain: r`Thắt ống dẫn tinh chỉ chặn đường đi của tinh trùng. Tế bào kẽ vẫn tiết testosterone bình thường.`,
        },
        {
          text: r`Thuốc tránh thai hằng ngày làm nồng độ estrogen và progesterone trong máu cao, ức chế tuyến yên tiết FSH, LH nên trứng không chín và không rụng.`,
          answer: true,
          explain: r`Thuốc tận dụng cơ chế điều hoà ngược âm tính của estrogen và progesterone.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một phụ nữ có chu kì kinh nguyệt đều 32 ngày. Giả sử pha thể vàng luôn kéo dài 14 ngày. Trứng rụng vào khoảng ngày thứ bao nhiêu của chu kì (ngày đầu có kinh là ngày 1)?`,
      answer: "18",
      steps: [
        r`Pha thể vàng là khoảng thời gian từ rụng trứng đến khi bắt đầu chu kì sau.`,
        r`Ngày rụng trứng $= 32 - 14 = 18$.`,
        r`Đáp số: ngày thứ 18.`,
      ],
    },
  ],
};

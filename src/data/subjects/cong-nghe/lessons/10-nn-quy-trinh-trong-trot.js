// Công nghệ 10 (Nông nghiệp), chương 6: Quy trình trồng trọt.
const r = String.raw;

export default {
  title: "Quy trình trồng trọt",
  goals: [
    r`Kể được các bước của quy trình trồng trọt: làm đất, gieo trồng, chăm sóc, thu hoạch, và mục đích của từng bước.`,
    r`Giải thích được luân canh, xen canh, tăng vụ.`,
    r`Tính được mật độ trồng, số cây, số hạt giống từ khoảng cách hàng và khoảng cách cây.`,
  ],
  blocks: [
    { type: "heading", text: "Bốn bước của quy trình trồng trọt" },
    {
      type: "table",
      table: {
        head: ["Bước", "Công việc", "Mục đích"],
        rows: [
          ["1. Làm đất", "Cày, bừa (hoặc xới, đập nhỏ đất), làm sạch cỏ dại, lên luống, bón lót", "Đất tơi xốp, thoáng khí, bằng phẳng; diệt cỏ, vùi tàn dư và mầm sâu bệnh; có sẵn chất dinh dưỡng cho cây"],
          ["2. Gieo trồng", "Chọn thời vụ; chuẩn bị giống (chọn, xử lí hạt, ngâm ủ, ươm cây con); gieo hạt hoặc trồng cây con đúng mật độ, khoảng cách", "Cây mọc đều, khoẻ, tận dụng tốt đất và ánh sáng, tránh thời tiết xấu và sâu bệnh"],
          ["3. Chăm sóc", "Tỉa bớt cây yếu, dặm chỗ thiếu; làm cỏ, vun xới; tưới và tiêu nước; bón thúc; phòng trừ sâu bệnh", "Cây đủ nước, đủ chất, ít cạnh tranh với cỏ, ít sâu bệnh để sinh trưởng tốt"],
          ["4. Thu hoạch", "Thu đúng độ chín, đúng lúc thời tiết thuận lợi, đúng cách, nhẹ tay", "Sản phẩm đạt năng suất và chất lượng cao nhất, ít hao hụt"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở mọi bước, người trồng cần ghi chép nhật kí sản xuất (ngày làm, loại phân, loại thuốc, lượng dùng). Đây là yêu cầu bắt buộc khi sản xuất theo tiêu chuẩn VietGAP và giúp truy xuất nguồn gốc nông sản.`,
    },

    { type: "heading", text: "Luân canh, xen canh, tăng vụ" },
    {
      type: "list",
      items: [
        r`Luân canh: thay đổi loại cây trồng trên cùng một mảnh đất theo vụ hoặc theo năm (ví dụ lúa xuân, lúa mùa rồi ngô đông). Giúp đất được bồi dưỡng, cắt đứt nguồn thức ăn của sâu bệnh chuyên hại một loại cây.`,
        r`Xen canh: trồng hai loại cây trên cùng một diện tích, cùng lúc hoặc cách nhau không lâu (ví dụ ngô xen đậu tương). Tận dụng đất, ánh sáng; cây họ đậu còn làm giàu đạm cho đất.`,
        r`Tăng vụ: tăng số vụ gieo trồng trong một năm trên một diện tích, nhờ giống ngắn ngày và chủ động tưới tiêu.`,
      ],
    },

    { type: "heading", text: "Mật độ và khoảng cách trồng" },
    {
      type: "key",
      title: "Công thức",
      text: r`Diện tích mỗi cây (hốc) chiếm = khoảng cách hàng × khoảng cách cây (đổi ra mét). Mật độ (cây/m²) = 1 : diện tích mỗi cây. Số cây trên ruộng = mật độ × diện tích ruộng. Nhớ 1 ha = 10 000 m², 1 m = 100 cm.`,
    },
    {
      type: "text",
      text: r`Trồng quá dày thì cây tranh nhau ánh sáng, chất dinh dưỡng, ruộng ẩm thấp, nhiều sâu bệnh. Trồng quá thưa thì lãng phí đất, năng suất trên cả ruộng thấp. Mật độ hợp lí tuỳ giống, đất, mùa vụ và mức đầu tư phân bón.`,
    },
    {
      type: "example",
      q: r`Một ruộng ngô rộng 3 000 m², trồng hàng cách hàng 80 cm, cây cách cây 25 cm, mỗi hốc một cây. Tính mật độ trồng (cây/m² và cây/ha) và số cây trên ruộng.`,
      steps: [
        r`Đổi: 80 cm $= 0{,}8$ m; 25 cm $= 0{,}25$ m.`,
        r`Diện tích mỗi cây chiếm: $0{,}8 \times 0{,}25 = 0{,}2$ m².`,
        r`Mật độ: $1 : 0{,}2 = 5$ cây/m², tức $5 \times 10\,000 = 50\,000$ cây/ha.`,
        r`Số cây trên ruộng: $5 \times 3\,000 = 15\,000$ cây.`,
        r`Kết luận: mật độ 5 cây/m² (50 000 cây/ha); ruộng có 15 000 cây.`,
      ],
    },
    {
      type: "example",
      q: r`Gieo lạc trên một mảnh rộng 1 000 m², hàng cách hàng 25 cm, hốc cách hốc 20 cm, mỗi hốc 2 hạt. Biết 100 hạt lạc nặng khoảng 50 g. Cần bao nhiêu kg hạt giống (chưa tính hao hụt)?`,
      steps: [
        r`Diện tích mỗi hốc: $0{,}25 \times 0{,}2 = 0{,}05$ m².`,
        r`Số hốc: $1\,000 : 0{,}05 = 20\,000$ hốc.`,
        r`Số hạt: $20\,000 \times 2 = 40\,000$ hạt.`,
        r`Khối lượng: $40\,000 : 100 \times 50 = 20\,000$ g $= 20$ kg.`,
        r`Kết luận: cần khoảng 20 kg hạt lạc giống.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mục đích chính của việc cày, bừa trong bước làm đất là`,
      options: [
        r`làm đất tơi xốp, thoáng khí, diệt cỏ dại và vùi tàn dư cây trồng.`,
        r`cung cấp đạm cho cây.`,
        r`tiêu diệt toàn bộ vi sinh vật trong đất.`,
        r`làm đất chua hơn.`,
      ],
      answer: 0,
      explain: r`Cày bừa thay đổi kết cấu đất cho rễ dễ phát triển, đồng thời diệt cỏ và vùi tàn dư mang mầm sâu bệnh. Cày bừa không cung cấp đạm và không diệt hết vi sinh vật có ích.`,
    },
    {
      kind: "choice",
      q: r`Trồng cà chua hàng cách hàng 70 cm, cây cách cây 50 cm. Mật độ trồng gần nhất với`,
      options: [r`0,35 cây/m².`, r`1,2 cây/m².`, r`2,9 cây/m².`, r`35 cây/m².`],
      answer: 2,
      steps: [
        r`Diện tích mỗi cây: $0{,}7 \times 0{,}5 = 0{,}35$ m².`,
        r`Mật độ: $1 : 0{,}35 \approx 2{,}86$ cây/m².`,
        r`Gần nhất là 2,9 cây/m². Con số 0,35 là diện tích mỗi cây, không phải mật độ.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trồng ngô xen đậu tương trên cùng một ruộng là hình thức`,
      options: [r`luân canh.`, r`tăng vụ.`, r`độc canh.`, r`xen canh.`],
      answer: 3,
      explain: r`Hai cây trồng cùng lúc trên một diện tích là xen canh. Luân canh là thay đổi cây trồng theo thời gian trên cùng mảnh đất.`,
    },
    {
      kind: "tf",
      q: r`Một hộ muốn trồng sắn với mật độ 10 000 cây/ha, hàng cách hàng 1 m.`,
      statements: [
        {
          text: r`Mỗi cây sắn chiếm 1 m² đất.`,
          answer: true,
          steps: [r`Diện tích mỗi cây $= 10\,000$ m² $: 10\,000$ cây $= 1$ m². Phát biểu đúng.`],
        },
        {
          text: r`Khoảng cách cây cách cây trên hàng là 50 cm.`,
          answer: false,
          steps: [r`Khoảng cách cây $= 1$ m² $: 1$ m $= 1$ m $= 100$ cm.`, r`Không phải 50 cm. Phát biểu sai.`],
        },
        {
          text: r`Trên mảnh 2 500 m², hộ này cần khoảng 2 500 hom sắn (mỗi cây một hom).`,
          answer: true,
          steps: [r`Mật độ 1 cây/m², nên số cây $= 1 \times 2\,500 = 2\,500$ cây.`, r`Cần 2 500 hom. Phát biểu đúng.`],
        },
        {
          text: r`Trồng dày gấp đôi mật độ khuyến cáo luôn cho năng suất gấp đôi.`,
          answer: false,
          explain: r`Trồng quá dày làm cây tranh ánh sáng, dinh dưỡng, nhiều sâu bệnh; năng suất có thể còn giảm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Lợi ích của luân canh lúa với cây họ đậu là`,
      options: [
        r`làm đất mặn hơn.`,
        r`bồi dưỡng đất (tăng đạm) và cắt đứt nguồn thức ăn của sâu bệnh chuyên hại lúa.`,
        r`không cần bón phân nữa.`,
        r`làm tăng cỏ dại.`,
      ],
      answer: 1,
      explain: r`Cây họ đậu có vi khuẩn nốt sần cố định đạm, làm đất giàu đạm. Thay cây trồng khiến sâu bệnh chuyên hại lúa thiếu thức ăn. Dù vậy vẫn cần bón phân hợp lí.`,
    },
  ],
};

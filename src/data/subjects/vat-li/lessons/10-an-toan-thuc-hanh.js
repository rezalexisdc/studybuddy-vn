// Vật lí 10, chương 1: An toàn trong phòng thực hành Vật lí.
const r = String.raw;

export default {
  title: "An toàn trong phòng thực hành Vật lí",
  goals: [
    r`Nhận biết được các loại biển báo: biển cấm, biển cảnh báo, biển chỉ dẫn.`,
    r`Đọc được các kí hiệu thường gặp trên thiết bị: dòng điện một chiều, xoay chiều, cực dương, cực âm, dây nối đất.`,
    r`Nêu được các nguy cơ mất an toàn khi làm thí nghiệm và cách phòng tránh.`,
    r`Biết cách xử lí ban đầu khi có sự cố trong phòng thực hành.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Phòng thực hành Vật lí có nguồn điện, đèn cồn, bình thuỷ tinh, nam châm mạnh, có khi cả đèn laser. Mỗi thứ đều có ích nhưng cũng có thể gây bỏng, điện giật hay hỏng mắt nếu dùng sai. Bài này giúp em đọc đúng biển báo, kí hiệu và làm thí nghiệm an toàn.`,
    },
    { type: "heading", text: "Biển báo trong phòng thực hành" },
    {
      type: "list",
      items: [
        r`Biển cấm: hình tròn, viền đỏ, nền trắng, hình vẽ màu đen, thường có gạch chéo đỏ. Ví dụ: cấm lửa, cấm ăn uống, cấm sờ tay.`,
        r`Biển cảnh báo (nguy hiểm): hình tam giác đều, viền đen hoặc đỏ, nền vàng. Ví dụ: nguy hiểm về điện, chất dễ cháy, bề mặt nóng, tia laser, từ trường mạnh.`,
        r`Biển chỉ dẫn: hình vuông hoặc hình chữ nhật, nền xanh hoặc đỏ. Ví dụ: lối thoát hiểm, nơi đặt bình chữa cháy, tủ thuốc sơ cứu.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 150" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="55" cy="60" r="38" fill="#ffffff" stroke="#cf3047" stroke-width="6"/><line x1="28" y1="33" x2="82" y2="87" stroke="#cf3047" stroke-width="6"/><path d="M165 20 l42 74 h-84 z" fill="#fbd33d" stroke="#151323" stroke-width="4" stroke-linejoin="round"/><path d="M168 42 l-10 22 h10 l-6 20 l16 -26 h-10 l6 -16 z" fill="#151323" stroke="none"/><rect x="238" y="24" width="72" height="72" rx="4" fill="#2e9e5b" stroke="none"/><path d="M258 54 h24 v-12 l14 18 l-14 18 v-12 h-24 z" fill="#ffffff" stroke="none"/><g fill="currentColor" stroke="none"><text x="55" y="128" font-size="13" text-anchor="middle">biển cấm</text><text x="165" y="128" font-size="13" text-anchor="middle">biển cảnh báo</text><text x="274" y="128" font-size="13" text-anchor="middle">biển chỉ dẫn</text></g></svg>`,
      caption: r`Ba loại biển báo theo hình dạng: hình tròn viền đỏ là biển cấm, tam giác nền vàng là biển cảnh báo (ở đây: nguy hiểm về điện), hình vuông nền xanh là biển chỉ dẫn (ở đây: lối thoát).`,
    },
    { type: "heading", text: "Kí hiệu trên thiết bị" },
    {
      type: "table",
      table: {
        head: ["Kí hiệu", "Ý nghĩa"],
        rows: [
          ["DC hoặc dấu —", "Dòng điện một chiều (pin, acquy, bộ nguồn một chiều)"],
          ["AC hoặc dấu ~", "Dòng điện xoay chiều (điện lưới 220 V)"],
          ["+ (đỏ) và − (đen hoặc xanh)", "Cực dương và cực âm"],
          ["Input / Output", "Điện vào thiết bị / điện thiết bị cấp ra"],
          ["Kí hiệu nối đất (ba vạch ngang ngắn dần)", "Dây nối đất, giúp tránh điện giật khi vỏ máy bị rò điện"],
          ["Biển tam giác có tia sét", "Cảnh báo điện áp nguy hiểm"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một bộ sạc điện thoại ghi: "Input: 100–240 V ~ 50/60 Hz; Output: 5 V — 2 A". Em hãy giải thích các thông số này. Có thể cắm bộ sạc vào ổ điện $220\ \mathrm{V}$ ở nhà không?`,
      steps: [
        r`"Input" là điện đi vào bộ sạc. Dấu "~" cho biết đó là dòng điện xoay chiều, hiệu điện thế từ $100\ \mathrm{V}$ đến $240\ \mathrm{V}$, tần số $50\ \mathrm{Hz}$ hoặc $60\ \mathrm{Hz}$.`,
        r`"Output" là điện bộ sạc cấp ra cho điện thoại. Dấu "—" cho biết đó là dòng điện một chiều, hiệu điện thế $5\ \mathrm{V}$, dòng điện tối đa $2\ \mathrm{A}$.`,
        r`Điện lưới ở Việt Nam là điện xoay chiều $220\ \mathrm{V}$, $50\ \mathrm{Hz}$, nằm trong khoảng $100$ đến $240\ \mathrm{V}$ và đúng tần số.`,
        r`Vậy có thể cắm bộ sạc vào ổ điện $220\ \mathrm{V}$ ở nhà một cách an toàn.`,
      ],
    },
    { type: "heading", text: "Nguy cơ và quy tắc an toàn" },
    {
      type: "list",
      items: [
        r`Điện giật, chập điện: không chạm tay ướt vào thiết bị điện; tắt nguồn trước khi lắp hoặc tháo mạch; không để dây điện hở; không cắm thiết bị vào nguồn có hiệu điện thế lớn hơn mức ghi trên thiết bị.`,
        r`Bỏng: đèn cồn, bếp điện, bóng đèn, điện trở đang có dòng điện chạy qua đều có thể rất nóng. Không chạm tay vào khi chưa nguội; tắt đèn cồn bằng nắp, không thổi.`,
        r`Vật sắc, vỡ: dụng cụ thuỷ tinh có thể vỡ. Không dùng tay nhặt mảnh vỡ, báo giáo viên để thu dọn.`,
        r`Tia laser: không chiếu vào mắt mình hay người khác, kể cả qua gương.`,
        r`Nguyên tắc chung: chỉ làm thí nghiệm khi có giáo viên hướng dẫn; đọc kĩ hướng dẫn và kiểm tra dụng cụ trước khi dùng; giữ bàn gọn gàng; làm xong thì tắt nguồn, xếp dụng cụ về chỗ cũ.`,
      ],
    },
    {
      type: "example",
      q: r`Em cần đo hiệu điện thế giữa hai cực một viên pin bằng đồng hồ đo điện đa năng, nhưng chưa biết hiệu điện thế đó cỡ bao nhiêu. Hãy nêu cách làm an toàn, không làm hỏng đồng hồ.`,
      steps: [
        r`Kiểm tra đồng hồ và dây đo còn tốt, que đo không bị hở lớp cách điện.`,
        r`Vặn núm chọn sang chế độ đo hiệu điện thế một chiều (DCV hoặc V —), vì pin cho dòng điện một chiều.`,
        r`Chọn thang đo lớn nhất trước, vì chưa biết giá trị cần đo. Chọn thang quá nhỏ có thể làm hỏng đồng hồ.`,
        r`Mắc que đo song song với pin: que đỏ vào cực dương, que đen vào cực âm.`,
        r`Đọc số chỉ. Nếu số quá nhỏ thì chuyển dần sang thang nhỏ hơn (nhưng vẫn lớn hơn giá trị đo) để đọc chính xác hơn.`,
      ],
    },
    {
      type: "key",
      title: "Khi có sự cố",
      text: r`Có người bị điện giật, dây điện bốc khói hay có mùi khét: việc đầu tiên là ngắt nguồn điện (tắt công tắc, rút phích cắm, ngắt aptomat). Không dùng tay kéo người đang bị điện giật. Sau đó báo ngay cho giáo viên. Bị bỏng nhẹ thì xả vùng bỏng dưới vòi nước mát.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Biển cấm hình tròn viền đỏ; biển cảnh báo tam giác nền vàng; biển chỉ dẫn hình vuông hoặc chữ nhật nền xanh hoặc đỏ. "~" hay AC là xoay chiều, "—" hay DC là một chiều. Tắt nguồn trước khi lắp mạch, chọn thang đo lớn nhất trước khi đo, có sự cố về điện thì ngắt nguồn trước tiên.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nhầm dấu "~" (xoay chiều) với dấu "—" (một chiều), cắm thiết bị một chiều vào điện lưới.`,
        r`Lỗi hay gặp: lắp hoặc sửa mạch khi nguồn vẫn đang bật.`,
        r`Lỗi hay gặp: chọn thang đo nhỏ khi chưa biết giá trị cần đo, làm hỏng đồng hồ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Biển báo có dạng hình tam giác đều, nền vàng, viền đen là loại biển báo nào?`,
      options: [r`Biển cấm.`, r`Biển chỉ dẫn.`, r`Biển cảnh báo nguy hiểm.`, r`Biển thông tin lối thoát hiểm.`],
      answer: 2,
      explain: r`Hình tam giác nền vàng là biển cảnh báo. Biển cấm có hình tròn viền đỏ; biển chỉ dẫn (ví dụ lối thoát hiểm) có hình vuông hoặc chữ nhật nền xanh hoặc đỏ.`,
    },
    {
      kind: "choice",
      q: r`Trên một thiết bị có ghi "220 V ~". Kí hiệu "~" cho biết thiết bị dùng`,
      options: [r`dòng điện xoay chiều.`, r`dòng điện một chiều.`, r`pin hoặc acquy.`, r`dây nối đất.`],
      answer: 0,
      explain: r`Dấu "~" (hoặc chữ AC) là kí hiệu dòng điện xoay chiều, như điện lưới. Dòng điện một chiều kí hiệu bằng dấu "—" hoặc chữ DC.`,
    },
    {
      kind: "choice",
      q: r`Trong giờ thực hành, em thấy một dây nối trong mạch điện bốc khói. Việc đầu tiên em cần làm là`,
      options: [
        r`dùng tay rút ngay sợi dây đó ra khỏi mạch.`,
        r`đổ nước vào chỗ bốc khói.`,
        r`chạy ra ngoài, không báo cho ai.`,
        r`ngắt nguồn điện, rồi báo giáo viên.`,
      ],
      answer: 3,
      explain: r`Với sự cố về điện, phải ngắt nguồn trước tiên. Chạm tay vào dây có thể bị điện giật hoặc bỏng; nước dẫn điện nên không được đổ nước vào mạch đang có điện. Sau đó báo ngay cho giáo viên.`,
    },
    {
      kind: "tf",
      q: r`Xét các việc làm sau trong phòng thực hành Vật lí.`,
      statements: [
        { text: r`Tắt nguồn điện trước khi tháo các dây nối trong mạch.`, answer: true, explain: r`Tháo mạch khi còn điện dễ bị điện giật hoặc gây chập. Luôn tắt nguồn trước.` },
        { text: r`Tắt đèn cồn bằng cách thổi mạnh vào ngọn lửa.`, answer: false, explain: r`Thổi có thể làm lửa bùng ra hoặc cồn bắn ra. Tắt đèn cồn bằng cách đậy nắp.` },
        { text: r`Chiếu tia laser vào gương để xem tia phản xạ đi vào mắt bạn bên cạnh.`, answer: false, explain: r`Tia laser, kể cả sau khi phản xạ, có thể làm hỏng mắt. Không bao giờ để tia laser chiếu vào mắt.` },
        { text: r`Cắm một thiết bị ghi "Input: 12 V —" thẳng vào ổ điện lưới $220\ \mathrm{V}$ là không được phép.`, answer: true, explain: r`Thiết bị cần điện một chiều $12\ \mathrm{V}$, còn ổ điện lưới là xoay chiều $220\ \mathrm{V}$. Cắm thẳng vào sẽ làm cháy thiết bị và có thể gây cháy nổ.` },
      ],
    },
    {
      kind: "choice",
      q: r`Dùng đồng hồ đa năng đo một hiệu điện thế chưa biết giá trị, em nên chọn thang đo như thế nào lúc đầu?`,
      options: [r`Thang đo nhỏ nhất.`, r`Thang đo lớn nhất.`, r`Thang đo bất kì.`, r`Thang đo cường độ dòng điện.`],
      answer: 1,
      explain: r`Nếu giá trị cần đo lớn hơn thang đo, đồng hồ có thể bị hỏng. Vì vậy chọn thang lớn nhất trước, sau đó giảm dần để đọc chính xác hơn. Đo hiệu điện thế thì phải chọn chế độ đo hiệu điện thế, không chọn thang đo dòng điện.`,
    },
  ],
};

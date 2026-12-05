// Sinh học 11, chương 1 (Trao đổi chất và chuyển hoá năng lượng ở thực vật): Vận chuyển các chất trong cây và thoát hơi nước.
const r = String.raw;

const stomata = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.4">
<path d="M90 30 C40 30 40 140 90 140 C66 118 66 52 90 30 Z"/><path d="M90 30 C140 30 140 140 90 140 C114 118 114 52 90 30 Z"/>
<path d="M270 30 C224 30 224 140 268 140 L268 30 Z"/><path d="M272 30 C316 30 316 140 272 140 L272 30 Z"/></g>
<g fill="none" stroke-width="4"><path d="M90 30 C66 52 66 118 90 140"/><path d="M90 30 C114 52 114 118 90 140"/><path d="M268 34 L268 136"/><path d="M272 34 L272 136"/></g>
<g stroke="none" text-anchor="middle"><text x="90" y="89" font-size="10">khe</text>
<text x="90" y="166" font-weight="bold">Khí khổng mở</text><text x="90" y="183" font-size="11">tế bào hạt đậu trương nước</text>
<text x="270" y="166" font-weight="bold">Khí khổng đóng</text><text x="270" y="183" font-size="11">tế bào hạt đậu mất nước</text>
<text x="180" y="16" font-size="11">Nét đậm: thành phía khe dày; thành phía ngoài mỏng</text></g>
</svg>`;

export default {
  title: "Vận chuyển các chất trong cây và thoát hơi nước",
  goals: [
    r`So sánh được dòng mạch gỗ và dòng mạch rây về cấu tạo, thành phần dịch và động lực.`,
    r`Trình bày được vai trò của thoát hơi nước, hai con đường thoát hơi nước và cơ chế đóng mở khí khổng.`,
    r`Tính được cường độ thoát hơi nước từ số liệu cân và giải thích cơ sở của việc tưới nước hợp lí.`,
  ],
  blocks: [
    { type: "heading", text: "Hai dòng vận chuyển trong cây" },
    {
      type: "text",
      text: r`Trong thân cây có hai hệ ống dẫn. Mạch gỗ (xylem) đưa nước và khoáng từ rễ lên lá. Mạch rây (phloem) đưa chất hữu cơ từ lá (nơi tạo ra) đến nơi cần dùng hoặc dự trữ như rễ, củ, quả, hạt, chồi non.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Dòng mạch gỗ", "Dòng mạch rây"],
        rows: [
          ["Cấu tạo", "Quản bào và mạch ống: tế bào chết, thành dày có lignin, nối thành ống rỗng", "Ống rây và tế bào kèm: tế bào sống"],
          ["Thành phần dịch", "Chủ yếu nước và ion khoáng; một ít chất hữu cơ (amino acid, hormone...)", "Chủ yếu sucrose; amino acid, hormone, một số ion như $\\mathrm{K^+}$"],
          ["Chiều đi", "Một chiều: từ rễ lên lá", "Từ cơ quan nguồn (lá) đến cơ quan chứa; có thể lên hoặc xuống"],
          ["Động lực", "Áp suất rễ (đẩy), lực hút do thoát hơi nước (kéo), lực liên kết giữa các phân tử nước và lực bám vào thành mạch", "Chênh lệch áp suất thẩm thấu giữa cơ quan nguồn và cơ quan chứa"],
        ],
      },
    },
    {
      type: "key",
      title: "Lá là động cơ phía trên",
      text: r`Lá thoát hơi nước tạo lực hút kéo cột nước liên tục trong mạch gỗ đi lên. Cột nước không bị đứt nhờ các phân tử nước liên kết với nhau và bám vào thành mạch. Áp suất rễ chỉ đẩy nước lên được một đoạn ngắn; với cây cao, thoát hơi nước là động lực chính.`,
    },
    { type: "heading", text: "Thoát hơi nước" },
    {
      type: "text",
      text: r`Phần lớn nước cây hút vào (khoảng $98\%$) thoát ra ngoài dưới dạng hơi qua lá, chỉ một phần rất nhỏ được dùng cho quang hợp và cấu tạo tế bào. Đây không phải là lãng phí, vì thoát hơi nước có ba vai trò:`,
    },
    {
      type: "list",
      items: [
        r`Tạo động lực phía trên kéo nước và khoáng từ rễ lên lá.`,
        r`Làm giảm nhiệt độ bề mặt lá, giúp lá không bị nóng quá khi nắng gắt.`,
        r`Khi khí khổng mở để thoát hơi nước, $\mathrm{CO_2}$ đi vào lá cho quang hợp.`,
      ],
    },
    {
      type: "key",
      title: "Hai con đường thoát hơi nước",
      text: r`Qua khí khổng: vận tốc lớn, được điều chỉnh bằng việc đóng mở khí khổng; đây là con đường chính ở lá trưởng thành. Qua lớp cutin trên biểu bì: vận tốc nhỏ, không được điều chỉnh; lớp cutin càng dày thì thoát hơi càng ít (lá non cutin mỏng nên thoát hơi qua cutin khá mạnh).`,
    },
    {
      type: "figure",
      svg: stomata,
      caption: r`Mỗi khí khổng có hai tế bào hạt đậu. Khi trương nước, thành mỏng phía ngoài giãn nhiều hơn thành dày phía khe, tế bào cong lại và khe mở. Khi mất nước, tế bào duỗi thẳng và khe đóng.`,
    },
    {
      type: "list",
      items: [
        r`Ánh sáng là tác nhân chính gây mở khí khổng: khí khổng thường mở ban ngày, đóng ban đêm (trừ thực vật CAM).`,
        r`Khi cây thiếu nước, hàm lượng abscisic acid trong lá tăng, khí khổng đóng lại để giữ nước.`,
        r`Nhiệt độ, gió, độ ẩm không khí và ion khoáng cũng ảnh hưởng đến tốc độ thoát hơi nước.`,
      ],
    },
    {
      type: "example",
      q: r`Để đo thoát hơi nước, một bạn bọc kín chậu đất bằng túi nilon (chỉ để hở phần thân lá) rồi cân cả chậu. Lúc 8 giờ chậu nặng $1250{,}0$ g; lúc 10 giờ nặng $1232{,}0$ g. Tổng diện tích lá là $6$ dm². Tính cường độ thoát hơi nước theo g/dm²/giờ.`,
      steps: [
        r`Bọc kín chậu đất để nước không bốc hơi từ mặt đất, nên khối lượng mất đi là do lá thoát hơi nước.`,
        r`Lượng nước thoát: $1250{,}0 - 1232{,}0 = 18{,}0$ g.`,
        r`Thời gian: $10 - 8 = 2$ giờ.`,
        r`Cường độ: $\dfrac{18}{6 \cdot 2} = 1{,}5$ g/dm²/giờ.`,
      ],
    },
    { type: "heading", text: "Cân bằng nước và tưới nước hợp lí" },
    {
      type: "text",
      text: r`Cây cân bằng nước khi lượng nước hút vào bằng lượng nước thoát ra. Nếu thoát ra nhiều hơn hút vào trong thời gian dài, cây héo. Tưới hợp lí là tưới đủ lượng, đúng lúc (khi cây có dấu hiệu thiếu nước, tránh tưới lúc trưa nắng gắt), đúng cách (tưới vào gốc, rãnh), dựa vào nhu cầu từng loại cây, từng giai đoạn sinh trưởng, loại đất và thời tiết.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Mạch gỗ gồm tế bào chết, mạch rây gồm tế bào sống. Không đảo ngược hai điều này.`,
        r`Dòng mạch rây không nhất thiết đi xuống: chất hữu cơ có thể đi lên nuôi chồi, hoa, quả non.`,
        r`Khí khổng mở khi tế bào hạt đậu trương nước, đóng khi mất nước (không phải ngược lại).`,
        r`Abscisic acid làm khí khổng đóng, không làm mở.`,
        r`Khi đo thoát hơi nước bằng cân, phải chặn nước bốc hơi từ đất; nếu không, kết quả sẽ lớn hơn thực tế.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Động lực chính đưa nước lên đến ngọn ở các cây gỗ cao là`,
      options: [
        r`áp suất rễ.`,
        r`lực hút do thoát hơi nước ở lá.`,
        r`chênh lệch áp suất thẩm thấu giữa lá và rễ trong mạch rây.`,
        r`sự co bóp của các tế bào mạch gỗ.`,
      ],
      answer: 1,
      explain: r`Áp suất rễ chỉ đẩy nước lên được một đoạn ngắn. Ở cây cao, lực hút do lá thoát hơi nước kéo cột nước liên tục lên ngọn. Mạch gỗ là tế bào chết nên không co bóp.`,
    },
    {
      kind: "choice",
      q: r`Khi cây bị thiếu nước, hormone nào tăng lên trong lá và làm khí khổng đóng?`,
      options: [r`Auxin.`, r`Gibberellin.`, r`Abscisic acid.`, r`Cytokinin.`],
      answer: 2,
      explain: r`Abscisic acid tăng khi thiếu nước, làm tế bào hạt đậu mất nước và khí khổng đóng, giảm mất nước.`,
    },
    {
      kind: "choice",
      q: r`Dịch mạch rây chủ yếu gồm`,
      options: [
        r`nước và ion khoáng hấp thụ từ đất.`,
        r`$\mathrm{CO_2}$ và $\mathrm{O_2}$.`,
        r`chỉ có hormone thực vật.`,
        r`sucrose, amino acid, hormone và một số ion.`,
      ],
      answer: 3,
      explain: r`Mạch rây chuyên chở sản phẩm quang hợp, chủ yếu là sucrose, cùng amino acid, hormone và một số ion như $\mathrm{K^+}$. Nước và khoáng là thành phần chính của dịch mạch gỗ.`,
    },
    {
      kind: "tf",
      q: r`Đếm khí khổng trên lá của hai loài: loài A có $0$ khí khổng/mm² ở mặt trên và $320$/mm² ở mặt dưới; loài B có $45$/mm² ở mặt trên và $190$/mm² ở mặt dưới. Khi bôi lớp vaseline (không thấm nước) kín mặt dưới lá loài A, lượng hơi nước thoát ra giảm mạnh.`,
      statements: [
        {
          text: r`Ở loài A, hơi nước thoát ra chủ yếu qua khí khổng.`,
          answer: true,
          explain: r`Bịt mặt dưới (nơi có toàn bộ khí khổng) làm thoát hơi nước giảm mạnh, nên phần lớn hơi nước đi qua khí khổng.`,
        },
        {
          text: r`Nếu chỉ bôi vaseline mặt trên lá loài A, lượng thoát hơi nước giảm rất ít.`,
          answer: true,
          explain: r`Mặt trên loài A không có khí khổng, chỉ thoát hơi qua cutin với tốc độ nhỏ, nên bịt mặt trên chỉ giảm một chút.`,
        },
        {
          text: r`Khí khổng của loài B mở khi tế bào hạt đậu mất nước.`,
          answer: false,
          explain: r`Khí khổng mở khi tế bào hạt đậu trương nước và đóng khi chúng mất nước.`,
        },
        {
          text: r`Lá non của cả hai loài thoát hơi nước qua cutin yếu hơn lá già vì cutin của lá non dày hơn.`,
          answer: false,
          explain: r`Lá non có lớp cutin mỏng nên thoát hơi nước qua cutin mạnh hơn lá già.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cành lá có tổng diện tích lá $250$ cm² được cắm vào cốc nước có phủ một lớp dầu trên mặt nước. Sau $3$ giờ, khối lượng cả cốc và cành giảm $4{,}5$ g. Tính cường độ thoát hơi nước theo g/dm²/giờ. (Viết số thập phân, làm tròn đến hàng phần mười.)`,
      answer: "0,6",
      steps: [
        r`Lớp dầu ngăn nước bốc hơi từ mặt cốc, nên $4{,}5$ g mất đi là do lá thoát hơi nước.`,
        r`Đổi diện tích: $250$ cm² $= 2{,}5$ dm².`,
        r`Cường độ: $\dfrac{4{,}5}{2{,}5 \cdot 3} = \dfrac{4{,}5}{7{,}5} = 0{,}6$ g/dm²/giờ.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một ngày, một cây hút $500$ g nước và thoát ra $492$ g hơi nước. Lượng nước được giữ lại trong cây chiếm bao nhiêu phần trăm lượng nước hút vào? (Làm tròn đến hàng phần mười.)`,
      answer: "1,6",
      steps: [
        r`Nước giữ lại: $500 - 492 = 8$ g.`,
        r`Tỉ lệ: $\dfrac{8}{500} \cdot 100\% = 1{,}6\%$.`,
        r`Đáp số: $1{,}6$. Phần lớn nước hút vào đã thoát ra ngoài.`,
      ],
    },
  ],
};

// Sinh học 11, chương 3 (Cảm ứng ở sinh vật): Phản xạ và cung phản xạ.
const r = String.raw;

const pxArc = `<svg viewBox="0 0 400 224" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="pxArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<rect x="290" y="34" width="84" height="132" rx="34" fill="none" stroke-width="1.4"/>
<g stroke="none" fill-opacity="0.15"><ellipse cx="316" cy="100" rx="11" ry="42"/><ellipse cx="348" cy="100" rx="11" ry="42"/><rect x="316" y="94" width="32" height="12"/></g>
<line x1="10" y1="70" x2="110" y2="70" stroke-width="1" opacity="0.6"/>
<g fill="none" stroke-width="1.6">
<path d="M44 58 Q140 50 247 56"/><path d="M259 56 Q296 58 318 80"/>
<path d="M321 83 Q328 100 326 118"/>
<path d="M323 128 Q260 150 200 150 H106"/>
</g>
<g stroke-width="1.6" marker-end="url(#pxArr)" fill="none">
<path d="M135 54 L150 53.5"/><path d="M326 104 L326 112"/><path d="M268 143 L252 145.5"/><path d="M160 150 L144 150"/>
</g>
<g stroke="none">
<circle cx="253" cy="56" r="6"/><circle cx="330" cy="126" r="7"/><circle cx="320" cy="81" r="3"/>
<circle cx="30" cy="58" r="3"/><circle cx="38" cy="51" r="3"/><circle cx="40" cy="62" r="3"/>
</g>
<ellipse cx="72" cy="150" rx="34" ry="15" fill="currentColor" fill-opacity="0.18" stroke-width="1.3"/>
<g stroke="none">
<text x="332" y="26" text-anchor="middle">tuỷ sống</text>
<text x="10" y="86">da (thụ thể)</text>
<text x="143" y="40" text-anchor="middle">neuron cảm giác</text>
<text x="253" y="42" text-anchor="middle">hạch</text>
<text x="284" y="104" text-anchor="end">neuron trung gian</text>
<text x="190" y="170" text-anchor="middle">neuron vận động</text>
<text x="20" y="184">cơ (bộ phận thực hiện)</text>
<text x="200" y="214" text-anchor="middle">thụ thể → neuron cảm giác → tuỷ sống → neuron vận động → cơ</text>
</g>
</svg>`;

export default {
  title: "Phản xạ và cung phản xạ",
  goals: [
    r`Nêu được khái niệm phản xạ và năm bộ phận của một cung phản xạ.`,
    r`Phân biệt được phản xạ không điều kiện và phản xạ có điều kiện, kèm ví dụ.`,
    r`Phân tích được thí nghiệm trên ếch tuỷ và tính được thời gian của một phản xạ từ tốc độ dẫn truyền và thời gian qua synapse.`,
  ],
  blocks: [
    { type: "heading", text: "Phản xạ là gì" },
    {
      type: "key",
      title: "Phản xạ",
      text: r`Phản xạ là phản ứng của cơ thể trả lời kích thích từ môi trường trong hoặc ngoài, được thực hiện nhờ hệ thần kinh. Phản xạ là hình thức cảm ứng của động vật có hệ thần kinh, rõ nhất ở động vật có hệ thần kinh dạng ống.`,
    },
    {
      type: "text",
      text: r`Ví dụ: tay chạm vào ấm nước nóng thì rụt lại; ánh sáng mạnh chiếu vào mắt thì đồng tử co lại; thức ăn chạm lưỡi thì tuyến nước bọt tiết. Mỗi phản xạ đi theo một con đường cố định gọi là cung phản xạ.`,
    },
    { type: "heading", text: "Cung phản xạ" },
    {
      type: "figure",
      svg: pxArc,
      caption: r`Cung phản xạ rụt tay khi chạm vật nóng. Thân của neuron cảm giác nằm trong hạch ở rễ lưng tuỷ sống; neuron trung gian và thân neuron vận động nằm trong chất xám của tuỷ sống.`,
    },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Chức năng", "Ví dụ (rụt tay)"],
        rows: [
          ["1. Bộ phận tiếp nhận (thụ thể)", "Tiếp nhận kích thích, biến thành xung thần kinh", "Thụ thể nhiệt và đau ở da tay"],
          ["2. Đường dẫn truyền vào", "Dẫn xung về trung ương", "Neuron cảm giác"],
          ["3. Bộ phận phân tích, tổng hợp", "Xử lí thông tin, ra lệnh trả lời", "Tuỷ sống (neuron trung gian)"],
          ["4. Đường dẫn truyền ra", "Dẫn lệnh từ trung ương ra", "Neuron vận động"],
          ["5. Bộ phận thực hiện", "Trả lời kích thích", "Cơ co để rụt tay"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chỉ cần một bộ phận bị hỏng thì phản xạ không xảy ra. Thụ thể có nhiều loại: thụ thể cơ học (đụng chạm, áp lực, âm thanh), thụ thể hoá học (vị, mùi), thụ thể nhiệt, thụ thể ánh sáng ở mắt và thụ thể đau.`,
    },
    {
      type: "example",
      q: r`Thí nghiệm trên ếch đã huỷ não (ếch tuỷ), treo thẳng đứng. Lần 1: nhúng chân trái vào dung dịch acid loãng, chân trái co lại. Lần 2: cắt dây thần kinh đi tới chân trái ở đoạn gần tuỷ sống rồi nhúng lại chân trái vào acid, chân trái không co. Lần 3: huỷ tuỷ sống rồi nhúng chân phải vào acid, chân phải không co. Rút ra kết luận gì?`,
      steps: [
        r`Lần 1: não đã bị huỷ mà chân vẫn co, nên trung ương của phản xạ này nằm ở tuỷ sống.`,
        r`Lần 2: dây thần kinh chứa cả sợi cảm giác lẫn sợi vận động. Cắt dây thì xung không về tuỷ hoặc lệnh không ra cơ, cung phản xạ bị đứt.`,
        r`Lần 3: chân phải còn nguyên dây thần kinh nhưng tuỷ sống bị huỷ, nên không có bộ phận xử lí.`,
        r`Kết luận: phản xạ co chân là phản xạ không điều kiện có trung ương ở tuỷ sống, và cần đủ các bộ phận của cung phản xạ mới xảy ra.`,
      ],
    },
    { type: "heading", text: "Phản xạ không điều kiện và có điều kiện" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Phản xạ không điều kiện", "Phản xạ có điều kiện"],
        rows: [
          ["Nguồn gốc", "Bẩm sinh, di truyền", "Hình thành trong đời sống, qua học tập, rèn luyện"],
          ["Tính chất", "Đặc trưng cho loài, bền vững", "Riêng của từng cá thể, dễ mất nếu không được củng cố"],
          ["Số lượng", "Có hạn", "Không hạn chế"],
          ["Trung ương", "Chủ yếu ở tuỷ sống và trụ não", "Cần có vỏ não tham gia"],
          ["Ví dụ", "Rụt tay khi chạm vật nóng; tiết nước bọt khi thức ăn chạm lưỡi; đồng tử co khi gặp sáng mạnh", "Tiết nước bọt khi nhìn thấy quả chanh; dừng xe khi gặp đèn đỏ"],
        ],
      },
    },
    {
      type: "key",
      title: "Cách hình thành phản xạ có điều kiện",
      text: r`Lặp lại nhiều lần một kích thích có điều kiện (vốn không gây phản ứng, như ánh đèn) đi trước một chút so với kích thích không điều kiện (như thức ăn). Dần dần, chỉ kích thích có điều kiện cũng đủ gây phản ứng. Nếu sau đó không củng cố bằng kích thích không điều kiện, phản xạ có điều kiện sẽ mất dần.`,
    },
    { type: "heading", text: "Thời gian của một phản xạ" },
    {
      type: "text",
      text: r`Thời gian từ lúc kích thích đến lúc phản ứng phụ thuộc vào quãng đường xung phải đi, tốc độ dẫn truyền trên các sợi, và số synapse trên cung phản xạ (mỗi synapse làm chậm khoảng $0{,}5\ \mathrm{ms}$). Phản xạ càng qua nhiều neuron trung gian thì càng chậm.`,
    },
    {
      type: "example",
      q: r`Trong một phản xạ rụt tay, xung đi trên neuron cảm giác dài $0{,}8\ \mathrm{m}$ với tốc độ $80\ \mathrm{m/s}$, qua 2 synapse trong tuỷ sống (mỗi synapse chậm $0{,}5\ \mathrm{ms}$), rồi đi trên neuron vận động dài $0{,}8\ \mathrm{m}$ với tốc độ $100\ \mathrm{m/s}$. Bỏ qua thời gian ở thụ thể và ở cơ, tính thời gian của phản xạ.`,
      steps: [
        r`Neuron cảm giác: $\dfrac{0{,}8}{80} = 0{,}01\ \mathrm{s} = 10\ \mathrm{ms}$.`,
        r`Hai synapse: $2 \cdot 0{,}5 = 1\ \mathrm{ms}$.`,
        r`Neuron vận động: $\dfrac{0{,}8}{100} = 0{,}008\ \mathrm{s} = 8\ \mathrm{ms}$.`,
        r`Tổng: $10 + 1 + 8 = 19\ \mathrm{ms}$.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Dây thần kinh tuỷ là dây pha: có cả sợi cảm giác (qua rễ lưng) và sợi vận động (qua rễ bụng). Cắt cả dây thì mất cả cảm giác lẫn vận động của vùng đó.`,
        r`Phản xạ có điều kiện vẫn được xây dựng trên nền một phản xạ không điều kiện.`,
        r`"Bẩm sinh" không có nghĩa là phải có ngay khi sinh ra: một số phản xạ không điều kiện chỉ xuất hiện khi cơ thể đủ trưởng thành, nhưng vẫn do di truyền quy định.`,
        r`Phản ứng của trùng giày, cây trinh nữ không phải phản xạ, vì chúng không có hệ thần kinh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong cung phản xạ rụt tay khi chạm vật nóng, bộ phận nào làm nhiệm vụ phân tích, tổng hợp thông tin?`,
      options: [r`Thụ thể ở da.`, r`Neuron cảm giác.`, r`Neuron vận động.`, r`Tuỷ sống.`],
      answer: 3,
      explain: r`Tuỷ sống là trung ương thần kinh của phản xạ này: neuron trung gian trong tuỷ nhận tin từ neuron cảm giác và chuyển lệnh sang neuron vận động.`,
    },
    {
      kind: "choice",
      q: r`Phản xạ nào sau đây là phản xạ có điều kiện?`,
      options: [
        r`Em bé mới sinh bú khi núm vú chạm vào môi.`,
        r`Chảy nước bọt khi nghe người khác nói "chanh chua".`,
        r`Hắt hơi khi bụi bay vào mũi.`,
        r`Đồng tử co lại khi bị chiếu đèn pin vào mắt.`,
      ],
      answer: 1,
      explain: r`Tiết nước bọt khi chỉ nghe nói tới chanh là do đã học được mối liên hệ giữa từ "chanh" và vị chua, nên là phản xạ có điều kiện. Ba phản xạ còn lại là bẩm sinh.`,
    },
    {
      kind: "tf",
      q: r`Một học sinh làm thí nghiệm trên ếch tuỷ (đã huỷ não). Kích thích bằng acid loãng ở bàn chân sau thì chân co lại. Sau đó học sinh cắt rễ lưng (rễ chứa sợi cảm giác) của dây thần kinh tuỷ đi tới chân trái, giữ nguyên rễ bụng (rễ chứa sợi vận động).`,
      statements: [
        {
          text: r`Trước khi cắt, phản xạ co chân xảy ra được chứng tỏ trung ương của phản xạ nằm ở tuỷ sống.`,
          answer: true,
          explain: r`Ếch đã bị huỷ não nhưng vẫn co chân, nên trung ương xử lí của phản xạ này là tuỷ sống.`,
        },
        {
          text: r`Sau khi cắt rễ lưng, kích thích acid vào chân trái thì chân trái vẫn co.`,
          answer: false,
          explain: r`Rễ lưng chứa sợi cảm giác. Cắt nó thì xung từ chân trái không về được tuỷ, nên không có lệnh co cơ, dù đường vận động còn nguyên.`,
        },
        {
          text: r`Sau khi cắt rễ lưng, nếu kích thích điện trực tiếp vào rễ bụng phía chân trái thì cơ chân trái vẫn co.`,
          answer: true,
          explain: r`Rễ bụng và neuron vận động còn nguyên, nên kích thích trực tiếp vào rễ bụng vẫn truyền được xung tới cơ.`,
        },
        {
          text: r`Phản xạ co chân trong thí nghiệm này là phản xạ có điều kiện.`,
          answer: false,
          explain: r`Phản xạ có điều kiện cần vỏ não tham gia; ếch đã bị huỷ não mà vẫn co chân, đây là phản xạ không điều kiện có trung ương ở tuỷ sống.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Ở một người cao, xung của một phản xạ đi trên neuron cảm giác dài $1{,}05\ \mathrm{m}$ với tốc độ $70\ \mathrm{m/s}$, qua 3 synapse (mỗi synapse chậm $0{,}6\ \mathrm{ms}$), rồi đi trên neuron vận động dài $1{,}05\ \mathrm{m}$ với tốc độ $105\ \mathrm{m/s}$. Bỏ qua thời gian ở thụ thể và ở cơ. Thời gian của phản xạ là bao nhiêu mili giây? (Làm tròn đến một chữ số thập phân.)`,
      answer: "26,8",
      steps: [
        r`Neuron cảm giác: $\dfrac{1{,}05}{70} = 0{,}015\ \mathrm{s} = 15\ \mathrm{ms}$.`,
        r`Ba synapse: $3 \cdot 0{,}6 = 1{,}8\ \mathrm{ms}$.`,
        r`Neuron vận động: $\dfrac{1{,}05}{105} = 0{,}01\ \mathrm{s} = 10\ \mathrm{ms}$.`,
        r`Tổng: $15 + 1{,}8 + 10 = 26{,}8\ \mathrm{ms}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bạn An giật mình khi nghe tiếng còi xe sau lưng và vội tránh sang bên đường. Nếu bạn ấy bị tổn thương neuron vận động đi tới cơ chân nhưng thụ thể ở tai, neuron cảm giác và não còn nguyên, thì`,
      options: [
        r`bạn ấy nghe được tiếng còi nhưng chân không cử động để tránh được.`,
        r`bạn ấy không nghe được tiếng còi.`,
        r`bạn ấy vẫn tránh được vì phản xạ có điều kiện không cần neuron vận động.`,
        r`bạn ấy không nghe được tiếng còi và chân vẫn cử động bình thường.`,
      ],
      answer: 0,
      explain: r`Thụ thể, đường vào và trung ương còn nguyên nên bạn vẫn nghe và nhận biết được nguy hiểm. Nhưng đường dẫn truyền ra bị hỏng, lệnh không tới được cơ chân, nên phản ứng tránh xe không xảy ra.`,
    },
  ],
};

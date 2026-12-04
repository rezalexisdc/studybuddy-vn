// Sinh học 11, chương 3 (Cảm ứng ở sinh vật): Hệ thần kinh và các hình thức cảm ứng ở động vật.
const r = String.raw;

const htkTypes = `<svg viewBox="0 0 400 224" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.3">
<path d="M40 60 Q40 168 65 176 Q90 168 90 60 Z"/>
<path d="M45 60 Q38 40 28 26"/><path d="M57 60 Q55 38 50 20"/><path d="M73 60 Q75 38 80 20"/><path d="M85 60 Q92 40 102 26"/>
<ellipse cx="200" cy="106" rx="30" ry="80"/>
<ellipse cx="330" cy="50" rx="34" ry="24"/>
<path d="M325 73 V172 Q330 178 335 172 V73"/>
</g>
<g fill="none" stroke-width="1" opacity="0.8">
<path d="M52 80 L78 80 L65 100 Z"/><path d="M65 100 L50 120 L80 120 Z"/><path d="M50 120 L65 140 L80 120"/><path d="M65 140 L56 160 L74 160 Z"/>
<path d="M52 80 L50 120 L56 160"/><path d="M78 80 L80 120 L74 160"/>
</g>
<g stroke="none">
<circle cx="52" cy="80" r="3"/><circle cx="78" cy="80" r="3"/><circle cx="65" cy="100" r="3"/><circle cx="50" cy="120" r="3"/>
<circle cx="80" cy="120" r="3"/><circle cx="65" cy="140" r="3"/><circle cx="56" cy="160" r="3"/><circle cx="74" cy="160" r="3"/>
</g>
<g stroke-width="1.2" fill="none">
<path d="M192 45 L200 75 L208 45"/><line x1="200" y1="75" x2="200" y2="170"/>
<path d="M182 75 H218 M182 100 H218 M182 125 H218 M184 150 H216 M188 170 H212"/>
</g>
<g stroke="none">
<circle cx="192" cy="45" r="5.5"/><circle cx="208" cy="45" r="5.5"/>
<circle cx="200" cy="75" r="4.5"/><circle cx="200" cy="100" r="4.5"/><circle cx="200" cy="125" r="4.5"/><circle cx="200" cy="150" r="4.5"/><circle cx="200" cy="170" r="4"/>
</g>
<g stroke-width="1.1" fill="none">
<path d="M325 90 L302 100 M325 110 L302 120 M325 130 L302 140 M325 150 L302 160"/>
<path d="M335 90 L358 100 M335 110 L358 120 M335 130 L358 140 M335 150 L358 160"/>
</g>
<g stroke-width="0.8" opacity="0.7"><line x1="157" y1="45" x2="185" y2="45"/><line x1="157" y1="125" x2="194" y2="125"/></g>
<g stroke="none" font-size="11">
<text x="154" y="49" text-anchor="end">hạch não</text>
<text x="154" y="122" text-anchor="end">chuỗi</text><text x="154" y="135" text-anchor="end">hạch</text>
<text x="368" y="54">não</text><text x="342" y="180">tuỷ sống</text>
</g>
<g stroke="none" text-anchor="middle">
<text x="65" y="200" font-weight="bold">Dạng lưới</text><text x="65" y="216" font-size="11">thuỷ tức, sứa</text>
<text x="200" y="200" font-weight="bold">Dạng chuỗi hạch</text><text x="200" y="216" font-size="11">giun, côn trùng, tôm</text>
<text x="330" y="200" font-weight="bold">Dạng ống</text><text x="330" y="216" font-size="10.5">động vật có xương sống</text>
</g>
</svg>`;

export default {
  title: "Hệ thần kinh và các hình thức cảm ứng ở động vật",
  goals: [
    r`Phân biệt được ba dạng hệ thần kinh (dạng lưới, dạng chuỗi hạch, dạng ống) và nêu được đại diện của mỗi dạng.`,
    r`Giải thích được vì sao cách phản ứng của động vật thay đổi theo mức tiến hoá của hệ thần kinh.`,
    r`Kể được các bộ phận của hệ thần kinh dạng ống ở người và đọc được kết quả thí nghiệm kích thích ở các nhóm động vật.`,
  ],
  blocks: [
    { type: "heading", text: "Cảm ứng ở động vật" },
    {
      type: "text",
      text: r`Cảm ứng ở động vật là khả năng tiếp nhận kích thích và trả lời kích thích. So với thực vật, động vật phản ứng nhanh hơn nhiều và dễ thấy hơn, vì phần lớn động vật có hệ thần kinh và hệ cơ.`,
    },
    {
      type: "text",
      text: r`Ở động vật đơn bào (trùng giày, trùng biến hình) chưa có hệ thần kinh. Chúng trả lời kích thích bằng chuyển động của cả cơ thể, ví dụ trùng giày bơi tránh giọt muối và bơi về phía có thức ăn. Phản ứng này do chất nguyên sinh của tế bào đảm nhận.`,
    },
    {
      type: "key",
      title: "Hệ thần kinh",
      text: r`Hệ thần kinh được cấu tạo từ các tế bào thần kinh (neuron). Nó tiếp nhận kích thích, xử lí thông tin và điều khiển các cơ quan trả lời. Càng tiến hoá, các neuron càng tập trung lại thành hạch hoặc thành ống, nên phản ứng càng chính xác và tiết kiệm năng lượng.`,
    },
    { type: "heading", text: "Ba dạng hệ thần kinh" },
    {
      type: "figure",
      svg: htkTypes,
      caption: r`Ba dạng hệ thần kinh. Từ trái sang phải, các neuron ngày càng tập trung: rải rác thành mạng, gom thành các hạch nối với nhau, rồi thành một ống ở phía lưng với não ở đầu.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Dạng lưới", "Dạng chuỗi hạch", "Dạng ống"],
        rows: [
          ["Đại diện", "Ruột khoang: thuỷ tức, sứa, hải quỳ", "Giun dẹp, giun tròn, giun đốt, chân khớp (tôm, côn trùng)", "Động vật có xương sống: cá, lưỡng cư, bò sát, chim, thú"],
          ["Cấu tạo", "Các neuron nằm rải rác khắp cơ thể, nối với nhau bằng sợi thần kinh thành mạng lưới", "Neuron tập trung thành các hạch; các hạch nối với nhau thành chuỗi, có hạch não ở đầu", "Neuron tập trung thành ống ở phía lưng: não bộ và tuỷ sống, cùng các dây thần kinh và hạch thần kinh"],
          ["Cách phản ứng", "Kích thích ở một điểm làm cả cơ thể co lại", "Phản ứng tại vùng bị kích thích (phản ứng định khu)", "Phản xạ chính xác, phối hợp; có thêm nhiều phản xạ có điều kiện"],
          ["Ưu, nhược", "Phản ứng chậm, kém chính xác, tốn năng lượng", "Chính xác hơn, ít tốn năng lượng hơn dạng lưới", "Nhanh, chính xác, tiết kiệm năng lượng, học tập được"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở hệ thần kinh dạng chuỗi hạch, mỗi hạch điều khiển một vùng nhất định của cơ thể. Côn trùng còn có hạch não phát triển, nhận tin từ mắt và râu, nên đã có nhiều tập tính phức tạp.`,
    },
    { type: "heading", text: "Hệ thần kinh dạng ống ở người" },
    {
      type: "list",
      items: [
        r`Thần kinh trung ương: não bộ (nằm trong hộp sọ) và tuỷ sống (nằm trong ống xương sống). Đây là nơi xử lí thông tin.`,
        r`Thần kinh ngoại biên: các dây thần kinh và hạch thần kinh, nối thần kinh trung ương với các cơ quan.`,
        r`Theo chức năng, có phần điều khiển cơ xương (hoạt động theo ý muốn) và hệ thần kinh sinh dưỡng điều khiển nội quan như tim, ruột, tuyến (không theo ý muốn). Hệ sinh dưỡng gồm phân hệ giao cảm và đối giao cảm, thường có tác dụng ngược nhau.`,
      ],
    },
    {
      type: "key",
      title: "Hình thức cảm ứng theo mức tiến hoá",
      text: r`Chưa có hệ thần kinh: chuyển động cả cơ thể. Dạng lưới: co toàn thân. Dạng chuỗi hạch: phản ứng định khu. Dạng ống: phản xạ (không điều kiện và có điều kiện), do não bộ và tuỷ sống điều khiển.`,
    },
    {
      type: "example",
      q: r`Dùng một kim nhọn chạm nhẹ vào ba con vật. Con A: toàn thân co rút lại. Con B: chỉ chân bị chạm co lại, các phần khác vẫn hoạt động bình thường. Con C: nhanh chóng rụt chân và quay đầu nhìn về chỗ bị chạm. Ba con vật là thuỷ tức, châu chấu và ếch. Hãy ghép tên và giải thích.`,
      steps: [
        r`Co toàn thân khi chỉ bị chạm một điểm: xung thần kinh lan khắp mạng lưới. Đó là hệ thần kinh dạng lưới, con A là thuỷ tức.`,
        r`Chỉ vùng bị chạm phản ứng: hạch thần kinh phụ trách vùng đó tự xử lí. Đó là dạng chuỗi hạch, con B là châu chấu.`,
        r`Phản ứng phối hợp nhiều cơ quan (chân, đầu, mắt): cần một trung ương lớn là não và tuỷ sống. Đó là dạng ống, con C là ếch.`,
        r`Vậy A là thuỷ tức, B là châu chấu, C là ếch.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Sứa, thuỷ tức có hệ thần kinh dạng lưới; giun, tôm, côn trùng có dạng chuỗi hạch. Hệ thần kinh dạng ống là đặc điểm của động vật có xương sống.`,
        r`Ở dạng chuỗi hạch, chuỗi hạch nằm ở phía bụng; ở dạng ống, ống thần kinh nằm ở phía lưng.`,
        r`"Phản ứng định khu" không có nghĩa là chỉ có một hạch: cả chuỗi vẫn nối với nhau, nhưng mỗi hạch điều khiển chủ yếu một đốt hoặc một vùng.`,
        r`Thần kinh trung ương gồm não và tuỷ sống. Dây thần kinh và hạch thần kinh thuộc thần kinh ngoại biên.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Động vật nào sau đây có hệ thần kinh dạng lưới?`,
      options: [r`Thuỷ tức.`, r`Giun đất.`, r`Châu chấu.`, r`Cá chép.`],
      answer: 0,
      explain: r`Thuỷ tức thuộc ruột khoang, có hệ thần kinh dạng lưới. Giun đất và châu chấu có dạng chuỗi hạch; cá chép là động vật có xương sống, có dạng ống.`,
    },
    {
      kind: "choice",
      q: r`Vì sao động vật có hệ thần kinh dạng chuỗi hạch phản ứng chính xác và tiết kiệm năng lượng hơn động vật có hệ thần kinh dạng lưới?`,
      options: [
        r`Vì số lượng neuron của chúng ít hơn.`,
        r`Vì neuron tập trung thành hạch, mỗi hạch điều khiển một vùng nên chỉ vùng bị kích thích phản ứng.`,
        r`Vì chúng không cần thụ thể để nhận kích thích.`,
        r`Vì chúng có não bộ và tuỷ sống nằm trong ống xương.`,
      ],
      answer: 1,
      explain: r`Khi neuron gom thành hạch, kích thích ở một vùng chỉ cần hạch của vùng đó xử lí, nên phản ứng định khu, chính xác và ít tốn năng lượng. Não bộ và tuỷ sống là đặc điểm của dạng ống.`,
    },
    {
      kind: "tf",
      q: r`Nói về hệ thần kinh và cảm ứng ở động vật:`,
      statements: [
        {
          text: r`Trùng giày bơi tránh giọt muối là một phản xạ.`,
          answer: false,
          explain: r`Phản xạ cần hệ thần kinh. Trùng giày là động vật đơn bào, chưa có hệ thần kinh; đây là phản ứng chuyển động của cả cơ thể.`,
        },
        {
          text: r`Ở người, tuỷ sống thuộc thần kinh trung ương.`,
          answer: true,
          explain: r`Thần kinh trung ương gồm não bộ và tuỷ sống.`,
        },
        {
          text: r`Ở côn trùng, chuỗi hạch thần kinh nằm ở mặt lưng của cơ thể.`,
          answer: false,
          explain: r`Ở côn trùng và các động vật có dạng chuỗi hạch, chuỗi hạch nằm ở phía bụng. Ống thần kinh ở phía lưng là đặc điểm của động vật có xương sống.`,
        },
        {
          text: r`Hệ thần kinh dạng ống cho phép hình thành nhiều phản xạ có điều kiện.`,
          answer: true,
          explain: r`Não bộ phát triển, nhất là vỏ não ở thú, là nơi hình thành phản xạ có điều kiện, giúp động vật học tập và thích nghi với môi trường thay đổi.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho các động vật: thuỷ tức, giun đất, châu chấu, ếch, sứa, tôm, cá chép, sán lông, chim bồ câu. Có bao nhiêu động vật có hệ thần kinh dạng chuỗi hạch?`,
      answer: "4",
      steps: [
        r`Dạng lưới (ruột khoang): thuỷ tức, sứa.`,
        r`Dạng ống (có xương sống): ếch, cá chép, chim bồ câu.`,
        r`Dạng chuỗi hạch (giun dẹp, giun đốt, chân khớp): giun đất, châu chấu, tôm, sán lông.`,
        r`Đáp số: $4$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một nhà sinh học cắt đôi cơ thể một con giun đất, chia chuỗi hạch thành hai phần. Kích thích vào đốt ở nửa sau thì đốt đó vẫn co lại. Kết quả này cho thấy`,
      options: [
        r`giun đất có hệ thần kinh dạng lưới.`,
        r`mọi phản ứng của giun đất đều do hạch não điều khiển.`,
        r`giun đất không có hệ thần kinh.`,
        r`hạch thần kinh ở mỗi đốt tự điều khiển được phản ứng của vùng mình phụ trách.`,
      ],
      answer: 3,
      explain: r`Nửa sau không còn hạch não nhưng vẫn phản ứng, nên hạch ở các đốt tự xử lí được kích thích của vùng mình. Đó là phản ứng định khu của hệ thần kinh dạng chuỗi hạch.`,
    },
  ],
};

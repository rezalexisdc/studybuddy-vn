// Hóa học 11, chương 3: Phương pháp tách và tinh chế hợp chất hữu cơ (chưng cất, chiết, kết tinh, sắc kí cột).
const r = String.raw;

const distillation = `<svg viewBox="0 0 320 220" font-family="sans-serif" font-size="11"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="60" cy="140" r="28"/><line x1="54" y1="113" x2="54" y2="70"/><line x1="66" y1="113" x2="66" y2="70"/><line x1="52" y1="70" x2="68" y2="70"/><line x1="66" y1="80" x2="246" y2="153"/><g transform="rotate(22.07 156 116.5)"><rect x="91" y="107.5" width="130" height="18" rx="3"/><line x1="210" y1="125.5" x2="210" y2="140"/><line x1="102" y1="107.5" x2="102" y2="93"/></g><polyline points="240,155 240,168 224,195 268,195 252,168 252,155"/><line x1="60" y1="40" x2="60" y2="80"/></g><g fill="currentColor"><circle cx="60" cy="82" r="3"/><path d="M33.2 148 A28 28 0 0 0 86.8 148 Z" opacity="0.35"/><polygon points="230,186 262,186 268,195 224,195" opacity="0.35"/><path d="M50 196 Q60 172 70 196 Z"/><text x="68" y="44">nhiệt kế</text><text x="60" y="212" text-anchor="middle">đun nóng</text><text x="148" y="94">ống sinh hàn</text><text x="120" y="68">nước ra</text><text x="176" y="176">nước vào</text><text x="246" y="212" text-anchor="middle">bình hứng</text></g></svg>`;

export default {
  title: "Phương pháp tách và tinh chế hợp chất hữu cơ",
  goals: [
    r`Nêu được nguyên tắc của chưng cất, chiết, kết tinh và sắc kí cột.`,
    r`Chọn được phương pháp phù hợp để tách một chất ra khỏi hỗn hợp trong thực tế.`,
    r`Tính được khối lượng tinh thể thu được khi làm lạnh dung dịch bão hòa.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Chất hữu cơ lấy từ thiên nhiên hay điều chế trong phòng thí nghiệm hầu như luôn lẫn tạp chất. Muốn nghiên cứu hay sử dụng, ta phải tách và tinh chế chúng. Mỗi phương pháp dựa trên một sự khác nhau về tính chất vật lí giữa các chất.`,
    },
    { type: "heading", text: "Chưng cất" },
    {
      type: "key",
      title: "Nguyên tắc",
      text: r`Chưng cất dùng để tách các chất lỏng có nhiệt độ sôi khác nhau. Khi đun hỗn hợp, chất sôi thấp hơn bay hơi trước. Hơi đi qua ống sinh hàn, ngưng tụ lại và chảy vào bình hứng.`,
    },
    { type: "figure", svg: distillation, caption: "Bộ dụng cụ chưng cất đơn giản." },
    {
      type: "list",
      items: [
        r`Chưng cất thường: khi các chất có nhiệt độ sôi khác nhau nhiều, ví dụ nấu rượu để lấy ethanol (sôi ở 78 °C) ra khỏi nước.`,
        r`Chưng cất phân đoạn: khi có nhiều chất sôi ở nhiệt độ gần nhau, ví dụ tách dầu mỏ thành xăng, dầu hỏa, dầu diesel...`,
        r`Chưng cất lôi cuốn hơi nước: hơi nước kéo theo các chất ít tan trong nước, dùng để lấy tinh dầu sả, tinh dầu tràm, tinh dầu bưởi.`,
      ],
    },
    {
      type: "text",
      text: r`Lưu ý: trong ống sinh hàn, nước lạnh đi vào ở đầu thấp và ra ở đầu cao, ngược chiều với hơi, để ống luôn đầy nước và làm lạnh tốt nhất.`,
    },
    { type: "heading", text: "Chiết" },
    {
      type: "list",
      items: [
        r`Chiết lỏng – lỏng: dùng phễu chiết để tách hai chất lỏng không tan vào nhau, ví dụ dầu ăn và nước. Chất lỏng nặng hơn ở lớp dưới, được mở khóa cho chảy ra trước.`,
        r`Có thể thêm một dung môi hòa tan chất cần lấy tốt hơn dung môi ban đầu và không tan trong dung môi ban đầu, để kéo chất đó sang lớp dung môi mới.`,
        r`Chiết lỏng – rắn: dùng dung môi hòa tan chất cần lấy ra khỏi chất rắn, ví dụ pha trà, ngâm rượu thuốc.`,
      ],
    },
    { type: "heading", text: "Kết tinh" },
    {
      type: "key",
      title: "Nguyên tắc",
      text: r`Kết tinh dựa vào độ tan của chất rắn thay đổi theo nhiệt độ. Hòa tan chất rắn trong dung môi nóng đến bão hòa, lọc nóng bỏ chất không tan, rồi để nguội: chất cần lấy kết tinh lại, tạp chất (lượng nhỏ) vẫn tan trong dung dịch.`,
    },
    {
      type: "text",
      text: r`Ví dụ: làm đường kính từ nước mía, làm muối ăn bằng cách cho nước biển bay hơi. Độ tan S là số gam chất tan trong 100 g nước để tạo dung dịch bão hòa ở một nhiệt độ.`,
    },
    {
      type: "example",
      q: r`Độ tan của chất X trong nước là 60 g ở 80 °C và 20 g ở 20 °C. Làm lạnh 240 g dung dịch X bão hòa từ 80 °C xuống 20 °C. Tính khối lượng tinh thể X tách ra (X kết tinh không ngậm nước).`,
      steps: [
        r`Ở 80 °C, cứ 100 g nước hòa tan 60 g X tạo 160 g dung dịch bão hòa.`,
        r`240 g dung dịch chứa $240 \cdot \dfrac{100}{160} = 150$ g nước và $240 - 150 = 90$ g X.`,
        r`Ở 20 °C, 150 g nước chỉ hòa tan được $150 \cdot \dfrac{20}{100} = 30$ g X.`,
        r`Khối lượng tinh thể tách ra: $90 - 30 = 60$ g.`,
      ],
    },
    { type: "heading", text: "Sắc kí cột" },
    {
      type: "text",
      text: r`Cột thủy tinh được nhồi chất hấp phụ dạng bột (pha tĩnh), ví dụ silica gel hoặc aluminium oxide. Cho hỗn hợp lên đầu cột rồi cho dung môi (pha động) chảy liên tục qua cột. Chất nào bị hấp phụ yếu hơn thì đi nhanh hơn, ra khỏi cột trước. Hứng riêng từng phần, ta tách được các chất.`,
    },
    {
      type: "key",
      title: "Chọn phương pháp",
      text: r`Hai chất lỏng tan vào nhau, sôi khác nhau: chưng cất. Hai chất lỏng không tan vào nhau, hoặc lấy chất từ dung dịch hay chất rắn bằng dung môi: chiết. Chất rắn có độ tan đổi nhiều theo nhiệt độ: kết tinh. Hỗn hợp nhiều chất giống nhau, lượng nhỏ: sắc kí.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Để lấy tinh dầu sả từ lá sả, người ta thường dùng phương pháp nào?`,
      options: ["Kết tinh", "Chưng cất lôi cuốn hơi nước", "Sắc kí cột", "Lọc"],
      answer: 1,
      explain: r`Tinh dầu ít tan trong nước và dễ bay hơi. Hơi nước đi qua lá sả kéo theo hơi tinh dầu; khi ngưng tụ, tinh dầu tách thành lớp riêng với nước.`,
    },
    {
      kind: "choice",
      q: r`Hỗn hợp gồm benzene (sôi ở 80 °C) và nước, hai chất không tan vào nhau. Cách đơn giản nhất để tách benzene là`,
      options: ["kết tinh", "sắc kí cột", "chưng cất phân đoạn", "chiết bằng phễu chiết"],
      answer: 3,
      explain: r`Hai chất lỏng không tan vào nhau tạo thành hai lớp riêng. Dùng phễu chiết, mở khóa cho lớp dưới chảy ra, ta tách được hai lớp.`,
    },
    {
      kind: "tf",
      q: r`Một bạn làm thí nghiệm chưng cất để tách ethanol (sôi ở 78 °C) ra khỏi dung dịch ethanol trong nước.`,
      statements: [
        {
          text: r`Phần hơi bay ra đầu tiên giàu ethanol hơn hỗn hợp ban đầu.`,
          answer: true,
          explain: r`Ethanol sôi thấp hơn nước (100 °C) nên bay hơi nhiều hơn ở giai đoạn đầu; phần cất được giàu ethanol.`,
        },
        {
          text: r`Bầu nhiệt kế đặt ngang chỗ nhánh dẫn hơi để đo nhiệt độ của hơi đi sang ống sinh hàn.`,
          answer: true,
          explain: r`Đặt như vậy, nhiệt kế cho biết nhiệt độ của hơi đang được cất, nhờ đó biết đang thu chất nào.`,
        },
        {
          text: r`Nước làm lạnh được cho vào ống sinh hàn ở đầu cao và ra ở đầu thấp.`,
          answer: false,
          explain: r`Nước đi vào ở đầu thấp và ra ở đầu cao, ngược chiều với dòng hơi, để ống sinh hàn luôn đầy nước.`,
        },
        {
          text: r`Chưng cất cũng là cách tốt nhất để tách muối ăn ra khỏi nước muối.`,
          answer: false,
          explain: r`Muối ăn là chất rắn không bay hơi. Muốn lấy muối, ta cho nước bay hơi để muối kết tinh, không cần thu hơi nước.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong sắc kí cột, chất nào trong hỗn hợp ra khỏi cột trước?`,
      options: [
        "Chất có phân tử khối lớn nhất",
        "Chất bị pha tĩnh hấp phụ mạnh nhất",
        "Chất bị pha tĩnh hấp phụ yếu nhất",
        "Chất có nhiệt độ sôi cao nhất",
      ],
      answer: 2,
      explain: r`Chất bị giữ lại yếu trên chất hấp phụ sẽ đi theo dung môi nhanh hơn nên ra khỏi cột trước.`,
    },
    {
      kind: "short",
      q: r`Độ tan của chất Y trong nước là 50 g ở 90 °C và 15 g ở 10 °C. Một dung dịch Y bão hòa ở 90 °C chứa 70 g nước. Làm lạnh dung dịch này xuống 10 °C thì tách ra bao nhiêu gam tinh thể Y (Y kết tinh không ngậm nước)? Làm tròn kết quả đến hàng phần mười.`,
      answer: "24,5",
      steps: [
        r`Ở 90 °C, 70 g nước hòa tan $70 \cdot \dfrac{50}{100} = 35$ g Y.`,
        r`Ở 10 °C, 70 g nước chỉ hòa tan $70 \cdot \dfrac{15}{100} = 10{,}5$ g Y.`,
        r`Khối lượng tinh thể tách ra: $35 - 10{,}5 = 24{,}5$ g.`,
      ],
    },
  ],
};

// Sinh học 10, chương 1 (Mở đầu): Các phương pháp nghiên cứu và học tập môn Sinh học.
const r = String.raw;

const ppnTienTrinh = `<svg viewBox="0 0 360 312" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="ppn-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3">
<rect x="70" y="8" width="240" height="34" rx="6"/><rect x="70" y="60" width="240" height="34" rx="6"/><rect x="70" y="112" width="240" height="34" rx="6"/>
<rect x="70" y="164" width="240" height="34" rx="6"/><rect x="70" y="216" width="240" height="34" rx="6"/><rect x="70" y="268" width="240" height="34" rx="6"/>
</g>
<g stroke-width="1.3" marker-end="url(#ppn-arr)">
<line x1="190" y1="42" x2="190" y2="58"/><line x1="190" y1="94" x2="190" y2="110"/><line x1="190" y1="146" x2="190" y2="162"/>
<line x1="190" y1="198" x2="190" y2="214"/><line x1="190" y1="250" x2="190" y2="266"/>
<path d="M70 233 H40 V129 H66" fill="none"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="190" y="30">1. Quan sát</text>
<text x="190" y="82">2. Đặt câu hỏi, xác định vấn đề</text>
<text x="190" y="134" font-weight="bold">3. Hình thành giả thuyết</text>
<text x="190" y="186">4. Thiết kế, tiến hành thí nghiệm</text>
<text x="190" y="238">5. Phân tích kết quả</text>
<text x="190" y="290">6. Kết luận, báo cáo</text>
<text x="0" y="0" font-size="11" transform="translate(26 181) rotate(-90)">giả thuyết bị bác bỏ</text>
</g>
</svg>`;

export default {
  title: "Các phương pháp nghiên cứu và học tập môn Sinh học",
  goals: [
    r`Trình bày được các phương pháp nghiên cứu sinh học: quan sát, làm việc trong phòng thí nghiệm và thực nghiệm khoa học.`,
    r`Nêu được các bước của tiến trình nghiên cứu khoa học; chỉ ra được biến độc lập, biến phụ thuộc và lô đối chứng của một thí nghiệm.`,
    r`Tính được độ phóng đại của kính hiển vi và kích thước thật của mẫu vật.`,
  ],
  blocks: [
    { type: "heading", text: "Các phương pháp nghiên cứu sinh học" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Ví dụ"],
        rows: [
          ["Quan sát", "Dùng giác quan và dụng cụ (kính lúp, kính hiển vi) để thu thập thông tin về đối tượng", "Quan sát tế bào biểu bì vảy hành dưới kính hiển vi"],
          ["Làm việc trong phòng thí nghiệm", "Dùng dụng cụ, thiết bị, hoá chất theo đúng quy trình và quy tắc an toàn", "Tách chiết DNA từ quả chuối hoặc gan gà"],
          ["Thực nghiệm khoa học", "Chủ động tạo ra các điều kiện khác nhau để kiểm chứng một giả thuyết, so sánh với lô đối chứng", "Trồng cây ở các mức ánh sáng khác nhau để xem ánh sáng ảnh hưởng thế nào đến sinh trưởng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra, sinh học hiện đại còn dùng tin sinh học: dùng máy tính để lưu trữ và phân tích dữ liệu sinh học (trình tự DNA, cấu trúc protein), xây dựng mô hình dự đoán.`,
    },
    {
      type: "list",
      items: [
        r`An toàn phòng thí nghiệm: đeo kính, găng tay, áo blouse khi cần; không ăn uống, không ngửi hay nếm hoá chất.`,
        r`Làm đúng hướng dẫn, dán nhãn mọi lọ hoá chất; báo ngay cho giáo viên khi có sự cố (đổ hoá chất, vỡ dụng cụ).`,
        r`Xử lí chất thải và mẫu sinh vật đúng nơi quy định; rửa tay sau khi làm xong.`,
      ],
    },
    { type: "heading", text: "Tiến trình nghiên cứu khoa học" },
    {
      type: "figure",
      svg: ppnTienTrinh,
      caption: r`Các bước của tiến trình nghiên cứu. Nếu kết quả không ủng hộ giả thuyết, ta sửa giả thuyết hoặc đưa ra giả thuyết mới rồi kiểm chứng lại.`,
    },
    {
      type: "key",
      title: "Giả thuyết",
      text: r`Giả thuyết là một câu trả lời giả định cho câu hỏi nghiên cứu. Một giả thuyết khoa học phải kiểm chứng được bằng quan sát hoặc thí nghiệm. Ví dụ: "Nếu tăng cường độ ánh sáng thì cây rong quang hợp mạnh hơn, thải ra nhiều bọt khí hơn."`,
    },
    {
      type: "key",
      title: "Ba loại biến và lô đối chứng",
      text: r`Biến độc lập: yếu tố người làm thí nghiệm chủ động thay đổi. Biến phụ thuộc: yếu tố được đo để xem nó thay đổi theo biến độc lập thế nào. Biến kiểm soát: các yếu tố được giữ giống nhau ở mọi lô. Lô đối chứng: lô không được xử lí (hoặc ở điều kiện bình thường), để so sánh với lô thí nghiệm.`,
    },
    {
      type: "example",
      q: r`Bạn Minh muốn biết nhiệt độ ảnh hưởng thế nào đến sự nảy mầm của hạt đậu xanh. Bạn đặt 4 đĩa, mỗi đĩa 50 hạt cùng giống, tưới cùng lượng nước, để ở 4 nhiệt độ khác nhau. Sau 3 ngày, bạn đếm số hạt nảy mầm. Hãy chỉ ra các biến, tính tỉ lệ nảy mầm và rút ra kết luận.`,
      table: {
        head: ["Nhiệt độ", "10 °C", "20 °C", "30 °C", "40 °C"],
        rows: [["Số hạt nảy mầm", "6", "38", "46", "21"]],
      },
      steps: [
        r`Biến độc lập: nhiệt độ. Biến phụ thuộc: số hạt nảy mầm sau 3 ngày.`,
        r`Biến kiểm soát: số hạt, giống đậu, lượng nước, thời gian theo dõi.`,
        r`Tỉ lệ nảy mầm bằng số hạt nảy mầm chia cho 50: lần lượt $\dfrac{6}{50} = 12\%$, $\dfrac{38}{50} = 76\%$, $\dfrac{46}{50} = 92\%$, $\dfrac{21}{50} = 42\%$.`,
        r`Tỉ lệ tăng từ 10 °C đến 30 °C rồi giảm mạnh ở 40 °C.`,
        r`Kết luận: trong các mức đã thử, 30 °C thuận lợi nhất cho hạt đậu xanh nảy mầm (92%); nhiệt độ quá thấp hoặc quá cao đều làm giảm nảy mầm.`,
      ],
    },
    { type: "heading", text: "Kính hiển vi và độ phóng đại" },
    {
      type: "text",
      text: r`Phần lớn tế bào nhỏ hơn $0{,}1$ mm nên mắt thường không thấy được. Kính hiển vi quang học dùng ánh sáng và hai hệ thấu kính (thị kính gần mắt, vật kính gần mẫu), phóng đại thường đến khoảng $1000$ lần, đủ để thấy tế bào, nhân, lục lạp. Kính hiển vi điện tử phóng đại hàng trăm nghìn lần, thấy được các cấu trúc rất nhỏ như ribosome, virus.`,
    },
    {
      type: "key",
      title: "Công thức",
      text: r`Độ phóng đại của kính $=$ độ phóng đại thị kính $\times$ độ phóng đại vật kính. Kích thước ảnh $=$ kích thước thật $\times$ độ phóng đại, nên kích thước thật bằng kích thước ảnh chia cho độ phóng đại. Nhớ đổi đơn vị: $1$ mm $= 1000$ µm.`,
    },
    {
      type: "example",
      q: r`Một học sinh dùng thị kính $10\times$ và vật kính $40\times$. Trên ảnh chụp ở đúng độ phóng đại này, một tế bào biểu bì hành dài $24$ mm. Tính độ phóng đại và chiều dài thật của tế bào (µm).`,
      steps: [
        r`Độ phóng đại $= 10 \times 40 = 400$ lần.`,
        r`Đổi kích thước ảnh: $24$ mm $= 24\,000$ µm.`,
        r`Kích thước thật $= \dfrac{24\,000}{400} = 60$ µm.`,
        r`Vậy kính phóng đại 400 lần và tế bào dài thật $60$ µm.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Biến độc lập là cái ta thay đổi, biến phụ thuộc là cái ta đo. Đừng đảo ngược hai loại này.`,
        r`Mỗi thí nghiệm chỉ nên thay đổi một biến độc lập. Nếu thay đổi cùng lúc ánh sáng và nhiệt độ thì không biết kết quả do yếu tố nào.`,
        r`Kết quả không ủng hộ giả thuyết không phải là thí nghiệm "hỏng"; đó vẫn là một kết luận có giá trị.`,
        r`Độ phóng đại là tích (nhân), không phải tổng của thị kính và vật kính: $10\times$ và $40\times$ cho $400$ lần, không phải $50$ lần.`,
        r`Khi tính kích thước thật, đổi mm sang µm trước khi chia.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một nhóm học sinh tưới cho 4 chậu cây cùng loại các lượng nước khác nhau mỗi ngày (50, 100, 150, 200 mL) rồi đo chiều cao cây sau 3 tuần. Biến phụ thuộc trong thí nghiệm là`,
      options: [r`lượng nước tưới mỗi ngày.`, r`loại cây được trồng.`, r`chiều cao cây sau 3 tuần.`, r`số chậu cây.`],
      answer: 2,
      explain: r`Biến phụ thuộc là cái được đo để xem nó thay đổi theo biến độc lập. Ở đây ta đo chiều cao cây; lượng nước tưới là biến độc lập; loại cây là biến kiểm soát.`,
    },
    {
      kind: "choice",
      q: r`Trong tiến trình nghiên cứu khoa học, bước nào diễn ra ngay sau khi hình thành giả thuyết?`,
      options: [r`Thiết kế và tiến hành thí nghiệm để kiểm chứng giả thuyết.`, r`Đặt câu hỏi nghiên cứu.`, r`Viết báo cáo kết luận.`, r`Quan sát hiện tượng lần đầu.`],
      answer: 0,
      explain: r`Thứ tự là: quan sát, đặt câu hỏi, hình thành giả thuyết, thiết kế và tiến hành thí nghiệm, phân tích kết quả, kết luận. Có giả thuyết rồi mới thiết kế thí nghiệm để kiểm chứng nó.`,
    },
    {
      kind: "tf",
      q: r`Để tìm hiểu ảnh hưởng của cường độ ánh sáng đến quang hợp, một học sinh đặt cành rong đuôi chó trong ống nghiệm chứa nước, chiếu đèn ở các khoảng cách khác nhau và đếm số bọt khí (oxygen) thoát ra trong 1 phút. Kết quả trong bảng.`,
      table: {
        head: ["Khoảng cách đèn (cm)", "10", "20", "30", "40"],
        rows: [["Số bọt khí/phút", "42", "25", "14", "8"]],
      },
      statements: [
        {
          text: r`Biến độc lập là khoảng cách từ đèn đến cành rong, tức là cường độ ánh sáng.`,
          answer: true,
          explain: r`Đúng. Học sinh chủ động thay đổi khoảng cách đèn, làm thay đổi cường độ ánh sáng chiếu tới cành rong.`,
        },
        {
          text: r`Số bọt khí thoát ra mỗi phút là biến phụ thuộc.`,
          answer: true,
          explain: r`Đúng. Đây là đại lượng được đo, phản ánh tốc độ quang hợp.`,
        },
        {
          text: r`Nhiệt độ nước có thể để thay đổi tuỳ ý giữa các lần đo mà không ảnh hưởng đến kết luận.`,
          answer: false,
          explain: r`Sai. Nhiệt độ cũng ảnh hưởng đến quang hợp nên phải là biến kiểm soát. Đèn đặt gần còn làm nước nóng lên, nên cần giữ nhiệt độ nước ổn định.`,
        },
        {
          text: r`Khi khoảng cách tăng từ 10 cm lên 20 cm, số bọt khí giảm đúng một nửa.`,
          answer: false,
          explain: r`Sai. Một nửa của 42 là 21, nhưng số đo là 25 bọt khí. Số bọt khí giảm nhưng không giảm đúng một nửa.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một kính hiển vi có thị kính $15\times$ và vật kính $40\times$. Độ phóng đại của kính là bao nhiêu lần?`,
      answer: "600",
      steps: [
        r`Độ phóng đại $=$ thị kính $\times$ vật kính.`,
        r`$15 \times 40 = 600$.`,
        r`Đáp số: $600$ lần.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở độ phóng đại $600$ lần, ảnh của một tế bào hồng cầu ếch dài $13{,}8$ mm. Chiều dài thật của tế bào là bao nhiêu µm? (Viết số nguyên.)`,
      answer: "23",
      steps: [
        r`Đổi: $13{,}8$ mm $= 13\,800$ µm.`,
        r`Kích thước thật $= \dfrac{13\,800}{600} = 23$ µm.`,
        r`Đáp số: $23$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Muốn quan sát hình dạng ribosome trong tế bào, cần dùng dụng cụ nào?`,
      options: [r`Kính lúp cầm tay.`, r`Kính hiển vi quang học với vật kính $10\times$.`, r`Mắt thường với nguồn sáng mạnh.`, r`Kính hiển vi điện tử.`],
      answer: 3,
      explain: r`Ribosome chỉ khoảng 20 – 30 nm, nhỏ hơn nhiều so với giới hạn nhìn rõ của kính hiển vi quang học (khoảng 0,2 µm). Chỉ kính hiển vi điện tử mới thấy được hình dạng của nó.`,
    },
  ],
};

// Sinh học 12, chương 5 (Tiến hoá): Hình thành đặc điểm thích nghi.
const r = String.raw;

const flowFigure = `<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.5">
<rect x="30" y="10" width="300" height="50" rx="6"/>
<rect x="30" y="88" width="300" height="50" rx="6"/>
<rect x="30" y="166" width="300" height="50" rx="6"/>
<rect x="30" y="244" width="300" height="50" rx="6"/>
<line x1="180" y1="60" x2="180" y2="80"/><line x1="180" y1="138" x2="180" y2="158"/><line x1="180" y1="216" x2="180" y2="236"/>
</g>
<g stroke="none"><polygon points="174,78 186,78 180,88"/><polygon points="174,156 186,156 180,166"/><polygon points="174,234 186,234 180,244"/></g>
<g stroke="none" text-anchor="middle">
<text x="180" y="31" font-weight="bold">1. Đột biến</text><text x="180" y="49">tạo ra allele mới, ngẫu nhiên</text>
<text x="180" y="109" font-weight="bold">2. Giao phối</text><text x="180" y="127">phát tán allele, tạo nhiều tổ hợp gene</text>
<text x="180" y="187" font-weight="bold">3. Chọn lọc tự nhiên</text><text x="180" y="205">kiểu hình có lợi sống sót, sinh sản nhiều hơn</text>
<text x="180" y="265" font-weight="bold">4. Sau nhiều thế hệ</text><text x="180" y="283">đặc điểm thích nghi phổ biến trong quần thể</text>
</g>
</svg>`;

export default {
  title: "Hình thành đặc điểm thích nghi",
  goals: [
    r`Giải thích được quá trình hình thành một đặc điểm thích nghi bằng ba yếu tố: đột biến, giao phối và chọn lọc tự nhiên.`,
    r`Phân tích được các ví dụ kinh điển: vi khuẩn kháng thuốc kháng sinh, sâu bọ kháng thuốc trừ sâu, bướm sẫm màu ở vùng công nghiệp.`,
    r`Giải thích được vì sao đặc điểm thích nghi chỉ hợp lí tương đối.`,
  ],
  blocks: [
    { type: "heading", text: "Đặc điểm thích nghi là gì?" },
    {
      type: "text",
      text: r`Sâu ăn lá có màu xanh lẫn vào lá. Xương rồng có lá biến thành gai để giảm mất nước. Vi khuẩn sống được trong môi trường có thuốc kháng sinh. Đó đều là đặc điểm thích nghi.`,
    },
    {
      type: "key",
      title: "Đặc điểm thích nghi",
      text: r`Đặc điểm thích nghi là đặc điểm di truyền (về hình thái, sinh lí hoặc tập tính) giúp sinh vật tăng khả năng sống sót và sinh sản trong một môi trường nhất định.`,
    },
    {
      type: "text",
      text: r`Câu hỏi của bài này: những đặc điểm "khéo" như vậy từ đâu mà có? Câu trả lời của thuyết tiến hoá hiện đại là: không ai thiết kế và sinh vật cũng không tự "cố gắng" mà có. Chúng là kết quả của chọn lọc tự nhiên tác động lên các biến dị di truyền có sẵn trong quần thể, lặp lại qua rất nhiều thế hệ.`,
    },
    { type: "heading", text: "Cơ chế hình thành đặc điểm thích nghi" },
    {
      type: "figure",
      svg: flowFigure,
      caption: r`Ba yếu tố tham gia hình thành đặc điểm thích nghi: đột biến và giao phối tạo nguyên liệu, chọn lọc tự nhiên sàng lọc.`,
    },
    {
      type: "list",
      items: [
        r`Đột biến xảy ra ngẫu nhiên, tạo ra các allele mới. Một allele mới có lợi, có hại hay trung tính là tuỳ vào môi trường. Đột biến xuất hiện trước, không phải do sinh vật "cần" mà có.`,
        r`Giao phối làm allele đột biến lan ra trong quần thể và tổ hợp với các allele khác, tạo ra vô số kiểu gene, kiểu hình khác nhau (biến dị tổ hợp).`,
        r`Chọn lọc tự nhiên: trong một môi trường cụ thể, cá thể có kiểu hình phù hợp sống sót và sinh sản nhiều hơn. Allele quy định kiểu hình đó được truyền cho nhiều con hơn.`,
        r`Lặp lại qua nhiều thế hệ, tần số allele có lợi tăng dần, số cá thể mang kiểu hình thích nghi ngày càng nhiều. Các allele có lợi ở những gene khác nhau cũng dần được tích luỹ trong cùng một kiểu gene.`,
      ],
    },
    {
      type: "key",
      title: "Vai trò của chọn lọc tự nhiên",
      text: r`Chọn lọc tự nhiên không tạo ra allele hay kiểu gene thích nghi. Nó chỉ sàng lọc: giữ lại và làm tăng dần số cá thể có kiểu hình thích nghi vốn đã xuất hiện nhờ đột biến và giao phối. Vì vậy quá trình hình thành đặc điểm thích nghi là quá trình tích luỹ các allele quy định kiểu hình thích nghi trong quần thể.`,
    },
    {
      type: "text",
      text: r`Quần thể thích nghi nhanh hay chậm tuỳ vào ba điều: đột biến phát sinh và tích luỹ nhanh hay chậm, loài sinh sản nhanh hay chậm (thời gian một thế hệ ngắn hay dài), và áp lực chọn lọc mạnh hay yếu. Vi khuẩn thích nghi rất nhanh vì chúng sinh sản cực nhanh, và vì hệ gene đơn bội nên allele đột biến biểu hiện ngay ra kiểu hình.`,
    },
    { type: "heading", text: "Hai ví dụ kinh điển" },
    {
      type: "text",
      text: r`Vi khuẩn kháng thuốc kháng sinh. Trong một quần thể vi khuẩn rất lớn, do đột biến ngẫu nhiên đã có sẵn một số rất ít tế bào mang gene kháng thuốc, ngay cả khi chưa gặp thuốc. Khi dùng kháng sinh, tế bào mẫn cảm chết, tế bào kháng thuốc sống sót và sinh sản. Sau vài lần dùng thuốc, gần như cả quần thể là vi khuẩn kháng thuốc. Gene kháng thuốc còn có thể được truyền từ vi khuẩn này sang vi khuẩn khác, nên tính kháng lan càng nhanh.`,
    },
    {
      type: "text",
      text: r`Bướm sẫm màu ở vùng công nghiệp. Loài bướm sâu đo bạch dương ở nước Anh có hai dạng: cánh trắng đốm và cánh sẫm màu (do đột biến). Trước khi có công nghiệp, thân cây phủ địa y sáng màu, bướm trắng đậu trên đó khó bị chim nhìn thấy nên chiếm đa số. Khi khói bụi công nghiệp làm địa y chết và thân cây đen lại, bướm trắng lộ rõ và bị chim ăn nhiều hơn, bướm sẫm màu sống sót nhiều hơn. Sau nhiều thế hệ, ở vùng công nghiệp dạng sẫm màu chiếm đa số.`,
    },
    {
      type: "key",
      title: "Điểm chung của hai ví dụ",
      text: r`Thuốc kháng sinh không tạo ra gene kháng thuốc. Bụi than không nhuộm đen cánh bướm. Biến dị di truyền có từ trước, môi trường mới chỉ đóng vai trò tác nhân chọn lọc, làm đổi tỉ lệ các kiểu hình trong quần thể.`,
    },
    { type: "heading", text: "Vì sao đặc điểm thích nghi chỉ hợp lí tương đối?" },
    {
      type: "list",
      items: [
        r`Một đặc điểm chỉ có lợi trong một môi trường nhất định. Khi môi trường đổi, nó có thể trở nên vô ích hoặc có hại. Ví dụ: khi không khí sạch trở lại và thân cây sáng màu như trước, bướm sẫm màu lại dễ bị chim bắt hơn.`,
        r`Ngay trong môi trường quen thuộc, đặc điểm thích nghi cũng không bảo vệ tuyệt đối. Sâu màu xanh lá vẫn bị những loài chim tinh mắt phát hiện.`,
        r`Một đặc điểm có lợi về mặt này có thể bất lợi về mặt khác. Ví dụ: đuôi dài, sặc sỡ giúp chim công đực hấp dẫn con cái nhưng làm nó dễ bị kẻ thù phát hiện.`,
        r`Đột biến và chọn lọc không ngừng diễn ra, nên trong cùng môi trường vẫn có thể xuất hiện kiểu hình thích nghi hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Ở một vùng trồng rau, người ta dùng liên tục một loại thuốc trừ sâu với cùng liều lượng. Mỗi năm, người ta lấy mẫu sâu tơ ngoài ruộng, phun thuốc và ghi lại tỉ lệ sâu sống sót như bảng. Hãy giải thích kết quả và cho biết việc tăng liều thuốc có giải quyết được vấn đề lâu dài không.`,
      table: {
        head: ["Năm sử dụng thuốc", "1", "2", "3", "4", "5"],
        rows: [["Tỉ lệ sâu sống sót sau phun", "$2\\%$", "$8\\%$", "$25\\%$", "$60\\%$", "$85\\%$"]],
      },
      steps: [
        r`Năm đầu đã có $2\%$ sâu sống sót. Vậy trong quần thể sâu ban đầu đã có sẵn một số ít cá thể mang allele kháng thuốc, phát sinh do đột biến từ trước khi phun.`,
        r`Mỗi lần phun, sâu mẫn cảm chết gần hết, sâu kháng thuốc sống sót. Thuốc trừ sâu là tác nhân chọn lọc.`,
        r`Sâu sống sót giao phối với nhau, truyền allele kháng thuốc cho đời con. Giao phối còn gom các allele kháng thuốc khác nhau vào cùng một kiểu gene, làm tính kháng mạnh thêm.`,
        r`Sâu tơ sinh sản nhanh, mỗi năm nhiều thế hệ, áp lực chọn lọc lại rất mạnh, nên tần số allele kháng thuốc tăng nhanh: tỉ lệ sống sót tăng từ $2\%$ lên $85\%$ chỉ sau 5 năm.`,
        r`Tăng liều chỉ làm áp lực chọn lọc mạnh hơn: những cá thể kháng mạnh nhất vẫn sống sót và quần thể tiếp tục được chọn lọc theo hướng kháng thuốc.`,
        r`Kết luận: sâu không "quen thuốc". Quần thể sâu trở nên kháng thuốc do chọn lọc tự nhiên tích luỹ các allele kháng thuốc có sẵn. Tăng liều không giải quyết được lâu dài; nên luân phiên các loại thuốc và kết hợp biện pháp sinh học.`,
      ],
    },
    {
      type: "example",
      q: r`Một loài thỏ sống ở vùng có mùa đông phủ tuyết. Về mùa đông, lông thỏ chuyển sang màu trắng. Những năm gần đây tuyết tan sớm hơn nhiều tuần, trong khi thời điểm thỏ thay lông không đổi. Người ta thấy vào đầu mùa xuân, thỏ lông trắng bị thú ăn thịt bắt nhiều hơn hẳn trước kia. Tình huống này minh hoạ điều gì về đặc điểm thích nghi?`,
      steps: [
        r`Khi mặt đất phủ tuyết, lông trắng giúp thỏ lẫn vào nền tuyết, khó bị kẻ thù phát hiện. Đây là đặc điểm thích nghi, được chọn lọc tự nhiên giữ lại qua nhiều thế hệ.`,
        r`Khi tuyết tan sớm, nền đất có màu nâu. Thỏ vẫn còn lông trắng nên nổi bật trên nền đất, dễ bị bắt.`,
        r`Cùng một đặc điểm (lông trắng vào thời điểm đó), từ có lợi đã thành có hại chỉ vì môi trường thay đổi.`,
        r`Kết luận: đặc điểm thích nghi chỉ hợp lí tương đối, nó chỉ có lợi trong điều kiện môi trường mà nó đã được chọn lọc. Nếu trong quần thể có biến dị di truyền về thời điểm thay lông, chọn lọc tự nhiên sẽ dần ưu tiên những con thay lông sớm hơn.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Vi khuẩn tiếp xúc với thuốc nên sinh ra đột biến kháng thuốc": sai. Đột biến kháng thuốc phát sinh ngẫu nhiên, có từ trước, thuốc chỉ chọn lọc.`,
        r`"Từng con sâu quen dần với thuốc": sai. Thứ thay đổi là tỉ lệ các kiểu gene trong quần thể qua các thế hệ, không phải từng cá thể.`,
        r`"Chọn lọc tự nhiên tạo ra kiểu gene thích nghi": sai. Đột biến và giao phối tạo ra, chọn lọc tự nhiên sàng lọc và làm chúng phổ biến.`,
        r`"Đặc điểm thích nghi là hoàn hảo": sai. Nó chỉ hợp lí tương đối.`,
        r`Đề thi tốt nghiệp thường đưa một tình huống kháng thuốc hoặc nguỵ trang kèm số liệu, rồi hỏi vai trò của đột biến, của chọn lọc và của môi trường. Hãy luôn tách bạch: cái gì tạo ra biến dị, cái gì chọn lọc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong sự hình thành quần thể vi khuẩn kháng thuốc, thuốc kháng sinh đóng vai trò`,
      options: [
        r`gây ra đột biến kháng thuốc ở vi khuẩn.`,
        r`giúp từng tế bào vi khuẩn quen dần với thuốc.`,
        r`tạo ra các tổ hợp gene kháng thuốc.`,
        r`là tác nhân chọn lọc, giữ lại các tế bào vốn mang gene kháng thuốc.`,
      ],
      answer: 3,
      explain: r`Gene kháng thuốc phát sinh do đột biến ngẫu nhiên, có trước khi dùng thuốc. Kháng sinh chỉ diệt tế bào mẫn cảm, để lại tế bào kháng thuốc sinh sản, nên nó là tác nhân chọn lọc.`,
    },
    {
      kind: "choice",
      q: r`Quần thể vi khuẩn thường hình thành đặc điểm thích nghi nhanh hơn nhiều so với quần thể động vật có vú. Lí do nào sau đây giải thích đúng điều đó?`,
      options: [
        r`Vi khuẩn không chịu tác động của chọn lọc tự nhiên.`,
        r`Vi khuẩn sinh sản rất nhanh và có hệ gene đơn bội nên đột biến biểu hiện ngay ra kiểu hình.`,
        r`Vi khuẩn chủ động tạo ra đột biến có lợi khi môi trường thay đổi.`,
        r`Vi khuẩn có kích thước cơ thể nhỏ nên ít cần thức ăn.`,
      ],
      answer: 1,
      explain: r`Thời gian thế hệ ngắn giúp allele có lợi tăng tần số nhanh. Hệ gene đơn bội làm allele đột biến, kể cả allele lặn, biểu hiện ngay và chịu chọn lọc ngay. Đột biến vẫn là ngẫu nhiên, vi khuẩn không chủ động tạo ra.`,
    },
    {
      kind: "tf",
      q: r`Ở một khu rừng gần khu công nghiệp, người ta đếm tỉ lệ hai dạng màu cánh của một loài bướm đêm qua các giai đoạn như bảng. Màu cánh do gene quy định. Thân cây trong rừng sáng màu khi không khí sạch và đen lại khi không khí nhiều bụi than.`,
      table: {
        head: ["Giai đoạn", "Không khí", "Bướm sáng màu", "Bướm sẫm màu"],
        rows: [
          ["1", "Sạch", "$95\\%$", "$5\\%$"],
          ["2", "Nhiều bụi than", "$20\\%$", "$80\\%$"],
          ["3", "Sạch trở lại", "$85\\%$", "$15\\%$"],
        ],
      },
      statements: [
        {
          text: r`Allele quy định cánh sẫm màu đã có trong quần thể từ trước khi không khí bị ô nhiễm.`,
          answer: true,
          explain: r`Ở giai đoạn 1 không khí còn sạch nhưng đã có $5\%$ bướm sẫm màu. Biến dị có trước, môi trường thay đổi sau.`,
        },
        {
          text: r`Ở giai đoạn 2, bụi than bám vào cánh làm bướm sáng màu chuyển thành bướm sẫm màu.`,
          answer: false,
          explain: r`Màu cánh do gene quy định. Tỉ lệ bướm sẫm màu tăng vì trên thân cây đen, bướm sáng màu bị chim bắt nhiều hơn, bướm sẫm màu sống sót và sinh sản nhiều hơn.`,
        },
        {
          text: r`Sự thay đổi tỉ lệ hai dạng bướm qua ba giai đoạn chủ yếu là do đột biến liên tục biến dạng này thành dạng kia.`,
          answer: false,
          explain: r`Tần số đột biến rất thấp, không thể làm tỉ lệ kiểu hình đổi nhiều và nhanh như vậy. Nhân tố chính là chọn lọc tự nhiên (chim ăn bướm) đổi chiều khi màu thân cây thay đổi.`,
        },
        {
          text: r`Số liệu ở giai đoạn 3 cho thấy cánh sẫm màu không phải lúc nào cũng là đặc điểm có lợi.`,
          answer: true,
          explain: r`Khi không khí sạch trở lại, thân cây sáng màu, bướm sẫm màu lại dễ bị phát hiện nên tỉ lệ giảm từ $80\%$ còn $15\%$. Đặc điểm thích nghi chỉ hợp lí tương đối.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về sự hình thành đặc điểm thích nghi.`,
      statements: [
        {
          text: r`Chọn lọc tự nhiên trực tiếp tạo ra các kiểu gene quy định kiểu hình thích nghi.`,
          answer: false,
          explain: r`Kiểu gene mới do đột biến và giao phối tạo ra. Chọn lọc tự nhiên chỉ sàng lọc và làm tăng số cá thể có kiểu hình thích nghi.`,
        },
        {
          text: r`Giao phối góp phần tạo ra các tổ hợp gene thích nghi và phát tán allele đột biến trong quần thể.`,
          answer: true,
          explain: r`Giao phối tạo biến dị tổ hợp, đưa các allele có lợi ở những gene khác nhau về cùng một kiểu gene.`,
        },
        {
          text: r`Áp lực chọn lọc càng mạnh thì đặc điểm thích nghi càng hình thành chậm.`,
          answer: false,
          explain: r`Áp lực chọn lọc mạnh làm tần số allele có lợi tăng nhanh, nên đặc điểm thích nghi hình thành nhanh hơn.`,
        },
        {
          text: r`Một đặc điểm thích nghi trong môi trường này có thể trở thành bất lợi trong môi trường khác.`,
          answer: true,
          explain: r`Đây chính là tính hợp lí tương đối của đặc điểm thích nghi: giá trị của một đặc điểm phụ thuộc vào môi trường cụ thể.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quần thể bướm đêm ở khu rừng bị ô nhiễm có $1\,000$ con, gồm 900 con cánh sáng màu và 100 con cánh sẫm màu. Trong một mùa, chim ăn mất $60\%$ số bướm sáng màu và $20\%$ số bướm sẫm màu. Trong số bướm còn sống, bướm sẫm màu chiếm bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)`,
      answer: "18,2",
      steps: [
        r`Bướm sáng màu còn sống: $900 \cdot (1 - 0{,}6) = 360$ con.`,
        r`Bướm sẫm màu còn sống: $100 \cdot (1 - 0{,}2) = 80$ con.`,
        r`Tổng số bướm còn sống: $360 + 80 = 440$ con.`,
        r`Tỉ lệ bướm sẫm màu: $\dfrac{80}{440} \approx 0{,}1818 = 18{,}18\%$, làm tròn là $18{,}2\%$.`,
        r`Đáp số: 18,2. Chỉ sau một mùa chọn lọc, tỉ lệ bướm sẫm màu đã tăng từ $10\%$ lên khoảng $18{,}2\%$.`,
      ],
    },
    {
      kind: "short",
      q: r`Sau một đợt dùng kháng sinh, trong ổ nhiễm khuẩn chỉ còn sống 1 tế bào vi khuẩn kháng thuốc. Giả sử điều kiện thuận lợi, cứ 30 phút mỗi tế bào phân đôi một lần và không có tế bào nào chết. Sau 4 giờ, từ tế bào này có bao nhiêu tế bào vi khuẩn kháng thuốc?`,
      answer: "256",
      steps: [
        r`Số lần phân đôi trong 4 giờ: $\dfrac{4 \cdot 60}{30} = 8$ lần.`,
        r`Mỗi lần phân đôi, số tế bào tăng gấp đôi, nên số tế bào là $2^8 = 256$.`,
        r`Đáp số: 256. Vì vi khuẩn sinh sản nhanh như vậy, chỉ cần sót vài tế bào kháng thuốc là quần thể kháng thuốc hình thành rất nhanh.`,
      ],
    },
  ],
};

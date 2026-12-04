// Vật lí 10, chương 1: Làm quen với Vật lí.
const r = String.raw;

export default {
  title: "Làm quen với Vật lí",
  goals: [
    r`Nêu được đối tượng nghiên cứu và mục tiêu của môn Vật lí.`,
    r`Mô tả được hai phương pháp nghiên cứu chính của Vật lí: phương pháp thực nghiệm và phương pháp lí thuyết.`,
    r`Kể được các bước của một quá trình tìm hiểu khoa học và áp dụng chúng vào một câu hỏi cụ thể.`,
    r`Nêu được ví dụ về ảnh hưởng của Vật lí tới đời sống, kĩ thuật và các cuộc cách mạng công nghiệp.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Chiếc điện thoại trong tay em có màn hình cảm ứng, pin sạc, camera và sóng wifi. Mỗi bộ phận ấy ra đời từ một phát hiện của Vật lí. Trước khi học các công thức, hãy xem Vật lí nghiên cứu cái gì, các nhà vật lí làm việc ra sao, và vì sao môn học này quan trọng.`,
    },
    { type: "heading", text: "Vật lí nghiên cứu gì?" },
    {
      type: "key",
      title: "Đối tượng và mục tiêu của Vật lí",
      text: r`Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất và năng lượng, từ hạt nhỏ hơn nguyên tử đến các thiên hà. Mục tiêu của Vật lí là khám phá ra quy luật tổng quát nhất chi phối sự vận động của vật chất và năng lượng, cùng tương tác giữa chúng ở mọi cấp độ.`,
    },
    {
      type: "list",
      items: [
        r`Cơ học: chuyển động của vật và lực, ví dụ vì sao xe phanh gấp thì người chúi về phía trước.`,
        r`Nhiệt học: nhiệt độ, sự nóng chảy, sự bay hơi, động cơ nhiệt.`,
        r`Điện và từ: dòng điện, nam châm, sóng điện từ dùng trong điện thoại, wifi.`,
        r`Quang học: ánh sáng, gương, thấu kính, máy ảnh.`,
        r`Vật lí hạt nhân và nguyên tử: cấu tạo của chất, năng lượng hạt nhân, tia X trong y học.`,
      ],
    },
    {
      type: "text",
      text: r`Học Vật lí, em có thêm kiến thức và kĩ năng để hiểu thế giới quanh mình, giải thích được hiện tượng tự nhiên, dùng đồ vật an toàn và hiệu quả hơn. Em cũng rèn được cách suy nghĩ của nhà khoa học: quan sát kĩ, đặt câu hỏi và kiểm tra bằng bằng chứng.`,
    },
    { type: "heading", text: "Hai phương pháp nghiên cứu" },
    {
      type: "list",
      items: [
        r`Phương pháp thực nghiệm: dùng thí nghiệm để phát hiện kết quả mới hoặc kiểm tra một giả thuyết. Kết quả thí nghiệm được xử lí, có khi được viết thành định luật. Ví dụ: Galileo thả các vật và đo thời gian chúng lăn trên máng nghiêng để tìm quy luật rơi.`,
        r`Phương pháp lí thuyết: dùng ngôn ngữ toán học và các mô hình để suy luận, giải thích hiện tượng đã biết và dự đoán hiện tượng mới. Ví dụ: từ lí thuyết, người ta dự đoán có sóng điện từ, sau đó thí nghiệm mới tạo ra và đo được nó.`,
      ],
    },
    {
      type: "text",
      text: r`Hai phương pháp này hỗ trợ nhau. Lí thuyết phải được thí nghiệm kiểm chứng. Kết quả thí nghiệm lại cần lí thuyết để giải thích. Khi học, em sẽ gặp nhiều mô hình: chất điểm (coi vật như một điểm), tia sáng, mô hình nguyên tử. Mô hình là cách đơn giản hoá sự vật để dễ nghiên cứu, nó chỉ đúng trong một phạm vi nhất định.`,
    },
    {
      type: "key",
      title: "Các bước tìm hiểu khoa học",
      text: r`Bước 1: xác định vấn đề cần nghiên cứu (đặt câu hỏi). Bước 2: quan sát, thu thập thông tin. Bước 3: đưa ra dự đoán (giả thuyết). Bước 4: làm thí nghiệm để kiểm tra dự đoán. Bước 5: rút ra kết luận. Nếu thí nghiệm không ủng hộ dự đoán, ta quay lại bước 3 và đưa ra dự đoán mới.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 230" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="95" y="10" width="150" height="30" rx="6"/><rect x="95" y="55" width="150" height="30" rx="6"/><rect x="95" y="100" width="150" height="30" rx="6" stroke="#38b6ff" stroke-width="2.2"/><rect x="95" y="145" width="150" height="30" rx="6"/><rect x="95" y="190" width="150" height="30" rx="6"/><line x1="170" y1="40" x2="170" y2="50"/><line x1="170" y1="85" x2="170" y2="95"/><line x1="170" y1="130" x2="170" y2="140"/><line x1="170" y1="175" x2="170" y2="185"/><polyline points="245,160 290,160 290,115 255,115" stroke-dasharray="4 3"/><g fill="currentColor" stroke="none"><path d="M170 55 l-4.500 -8 h9 z"/><path d="M170 100 l-4.500 -8 h9 z"/><path d="M170 145 l-4.500 -8 h9 z"/><path d="M170 190 l-4.500 -8 h9 z"/><path d="M247 115 l8 -4.500 v9 z"/><text x="170" y="30" font-size="13" text-anchor="middle">Đặt câu hỏi</text><text x="170" y="75" font-size="13" text-anchor="middle">Quan sát, thu thập</text><text x="170" y="120" font-size="13" text-anchor="middle">Đưa ra dự đoán</text><text x="170" y="165" font-size="13" text-anchor="middle">Thí nghiệm kiểm tra</text><text x="170" y="210" font-size="13" text-anchor="middle">Kết luận</text><text x="296" y="142" font-size="12">sai</text></g></svg>`,
      caption: r`Các bước tìm hiểu khoa học. Nếu thí nghiệm cho thấy dự đoán sai, ta quay lại đưa ra dự đoán mới.`,
    },
    {
      type: "example",
      q: r`Bạn Minh thấy nước đá trong cốc để ngoài trời tan nhanh hơn trong cốc để trong phòng điều hoà. Hãy áp dụng các bước tìm hiểu khoa học để trả lời câu hỏi: nhiệt độ không khí có ảnh hưởng đến thời gian tan của nước đá không?`,
      steps: [
        r`Vấn đề: thời gian tan của viên đá có phụ thuộc vào nhiệt độ không khí xung quanh không?`,
        r`Quan sát, thu thập: ghi lại nhiệt độ ngoài trời và trong phòng, tìm hiểu xem nhiệt truyền từ không khí sang đá như thế nào.`,
        r`Dự đoán: không khí càng nóng thì viên đá tan càng nhanh.`,
        r`Thí nghiệm: lấy hai viên đá giống hệt nhau, hai cốc giống nhau, đặt ở hai nơi có nhiệt độ khác nhau, đo thời gian tan. Chỉ để nhiệt độ khác nhau, các yếu tố khác giữ như nhau.`,
        r`Kết luận: nếu viên đá ở chỗ nóng tan nhanh hơn thì dự đoán được ủng hộ; nếu không, ta đưa ra dự đoán mới và kiểm tra lại.`,
      ],
    },
    { type: "heading", text: "Vật lí với đời sống và kĩ thuật" },
    {
      type: "list",
      items: [
        r`Cách mạng công nghiệp lần thứ nhất (cuối thế kỉ XVIII): máy hơi nước, dựa trên hiểu biết về nhiệt, thay sức người và sức động vật.`,
        r`Cách mạng công nghiệp lần thứ hai (cuối thế kỉ XIX): điện năng, động cơ điện, dây chuyền sản xuất hàng loạt.`,
        r`Cách mạng công nghiệp lần thứ ba (từ khoảng những năm 1970): chất bán dẫn, máy tính, tự động hoá sản xuất.`,
        r`Cách mạng công nghiệp lần thứ tư (đầu thế kỉ XXI): trí tuệ nhân tạo, Internet vạn vật, dữ liệu lớn, dựa trên công nghệ điện tử và vật liệu mới.`,
        r`Trong y tế có chụp X-quang, siêu âm, chụp cộng hưởng từ; trong nông nghiệp có máy móc, cảm biến đo độ ẩm, đèn chiếu sáng nhà kính.`,
      ],
    },
    {
      type: "text",
      text: r`Vật lí cũng có mặt trái nếu dùng không đúng: vũ khí hạt nhân, ô nhiễm do động cơ, rác thải điện tử. Hiểu Vật lí giúp em dùng công nghệ một cách có trách nhiệm.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng. Hai phương pháp chính: thực nghiệm (thí nghiệm) và lí thuyết (toán học, mô hình); chúng bổ sung cho nhau. Tìm hiểu khoa học theo các bước: đặt câu hỏi, quan sát, dự đoán, thí nghiệm, kết luận. Vật lí là nền tảng của các cuộc cách mạng công nghiệp.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ Vật lí chỉ là công thức. Công thức chỉ là cách viết gọn các quy luật được rút ra từ quan sát và thí nghiệm.`,
        r`Lỗi hay gặp: coi một dự đoán là kết luận. Dự đoán chỉ thành kết luận khi đã được thí nghiệm kiểm chứng.`,
        r`Lỗi hay gặp: thay đổi nhiều yếu tố cùng lúc khi làm thí nghiệm. Muốn biết một yếu tố có ảnh hưởng không, chỉ thay đổi yếu tố đó, giữ các yếu tố khác như nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đối tượng nghiên cứu của Vật lí là`,
      options: [
        r`các chất và sự biến đổi của chất thành chất khác.`,
        r`các dạng vận động của vật chất và năng lượng.`,
        r`cấu tạo và hoạt động của cơ thể sống.`,
        r`các con số, hình học và phép tính.`,
      ],
      answer: 1,
      explain: r`Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng. Sự biến đổi chất là đối tượng của Hoá học, cơ thể sống là của Sinh học, con số và hình là của Toán học.`,
    },
    {
      kind: "choice",
      q: r`Trong các bước tìm hiểu khoa học, bước nào ngay sau bước "đưa ra dự đoán"?`,
      options: [r`Xác định vấn đề cần nghiên cứu.`, r`Quan sát, thu thập thông tin.`, r`Rút ra kết luận.`, r`Làm thí nghiệm kiểm tra dự đoán.`],
      answer: 3,
      explain: r`Thứ tự là: đặt câu hỏi, quan sát và thu thập thông tin, đưa ra dự đoán, thí nghiệm kiểm tra dự đoán, rút ra kết luận. Dự đoán phải được kiểm tra bằng thí nghiệm trước khi kết luận.`,
    },
    {
      kind: "choice",
      q: r`Phát minh nào sau đây gắn với cuộc cách mạng công nghiệp lần thứ nhất?`,
      options: [r`Máy hơi nước.`, r`Máy tính cá nhân.`, r`Trí tuệ nhân tạo.`, r`Động cơ điện.`],
      answer: 0,
      explain: r`Cách mạng công nghiệp lần thứ nhất (cuối thế kỉ XVIII) gắn với máy hơi nước. Động cơ điện thuộc lần thứ hai, máy tính thuộc lần thứ ba, trí tuệ nhân tạo thuộc lần thứ tư.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh muốn biết chiều dài dây treo có ảnh hưởng đến thời gian một con lắc đơn đi hết một lần dao động không. Xét các phát biểu sau về cách các bạn tìm hiểu.`,
      statements: [
        { text: r`"Dây càng dài thì con lắc dao động càng chậm" là một dự đoán, chưa phải kết luận.`, answer: true, explain: r`Đây là điều các bạn đoán trước khi làm thí nghiệm. Chỉ khi thí nghiệm ủng hộ thì nó mới thành kết luận.` },
        { text: r`Để kiểm tra, các bạn nên thay đổi đồng thời chiều dài dây và khối lượng quả nặng.`, answer: false, explain: r`Nếu thay đổi hai yếu tố cùng lúc, ta không biết kết quả là do yếu tố nào. Chỉ thay đổi chiều dài dây, giữ nguyên quả nặng và góc thả.` },
        { text: r`Làm thí nghiệm rồi đo thời gian dao động là cách làm của phương pháp thực nghiệm.`, answer: true, explain: r`Phương pháp thực nghiệm dùng thí nghiệm và phép đo để tìm ra hoặc kiểm tra quy luật.` },
        { text: r`Nếu kết quả đo không khớp với dự đoán thì thí nghiệm đó là vô ích.`, answer: false, explain: r`Kết quả không khớp cho biết dự đoán sai. Đó vẫn là thông tin có ích: ta đưa ra dự đoán mới và kiểm tra lại.` },
      ],
    },
    {
      kind: "choice",
      q: r`Khi nghiên cứu chuyển động của một ô tô trên quãng đường dài $100\ \mathrm{km}$, người ta coi ô tô như một điểm. Cách làm này là`,
      options: [
        r`một phép đo trực tiếp.`,
        r`một sai lầm vì ô tô có kích thước.`,
        r`dùng mô hình chất điểm, một cách làm của phương pháp lí thuyết.`,
        r`một bước kết luận của thí nghiệm.`,
      ],
      answer: 2,
      explain: r`Ô tô dài vài mét, rất nhỏ so với $100\ \mathrm{km}$, nên có thể coi là một chất điểm. Đơn giản hoá vật thật thành mô hình là cách làm của phương pháp lí thuyết; mô hình này chỉ dùng được khi kích thước vật rất nhỏ so với quãng đường.`,
    },
  ],
};

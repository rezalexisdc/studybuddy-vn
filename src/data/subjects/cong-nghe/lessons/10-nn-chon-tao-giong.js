// Công nghệ 10 (Nông nghiệp), chương 4: Các phương pháp chọn, tạo giống cây trồng.
const r = String.raw;

export default {
  title: "Các phương pháp chọn, tạo giống cây trồng",
  goals: [
    r`Phân biệt được chọn lọc giống với tạo giống mới.`,
    r`Trình bày được nguyên lí, ưu điểm và hạn chế của các phương pháp: chọn lọc, lai, gây đột biến, công nghệ gene.`,
    r`Chọn được phương pháp phù hợp cho một mục tiêu chọn tạo giống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Chọn giống và tạo giống" },
    {
      type: "text",
      text: r`Chọn giống là tìm trong một quần thể cây có sẵn những cây mang đặc điểm tốt rồi giữ lại làm giống. Tạo giống là làm xuất hiện những tổ hợp gene hoặc gene mới (bằng lai, gây đột biến, công nghệ gene) rồi chọn lọc để có giống mới. Dù tạo giống bằng cách nào, bước cuối vẫn là chọn lọc và khảo nghiệm qua nhiều vụ.`,
    },

    { type: "heading", text: "1. Chọn lọc" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Đặc điểm"],
        rows: [
          ["Chọn lọc hỗn hợp", "Chọn nhiều cây tốt, thu hạt chung để gieo vụ sau", "Đơn giản, nhanh, ít tốn kém; nhưng không biết từng cây có di truyền tốt hay không, hiệu quả chậm"],
          ["Chọn lọc cá thể", "Chọn từng cây tốt, thu và gieo hạt riêng từng cây, so sánh đời con của từng cây rồi giữ dòng tốt nhất", "Chính xác, tạo được dòng thuần; nhưng tốn công, tốn thời gian"],
        ],
      },
    },

    { type: "heading", text: "2. Lai giống" },
    {
      type: "text",
      text: r`Lai giống là cho hai giống (hoặc dòng) có đặc điểm tốt khác nhau thụ phấn với nhau để đời con mang tổ hợp đặc điểm tốt của cả bố và mẹ. Ví dụ: lai giống lúa năng suất cao với giống lúa thơm, chọn trong đời con những cây vừa năng suất cao vừa thơm.`,
    },
    {
      type: "key",
      title: "Ưu thế lai",
      text: r`Con lai F1 của hai dòng thuần khác nhau thường sinh trưởng mạnh, năng suất và sức chống chịu cao hơn cả bố và mẹ. Đó là ưu thế lai, dùng để làm giống ngô lai, lúa lai. Ưu thế lai cao nhất ở F1 rồi giảm dần ở các đời sau, nên không giữ hạt thu từ ruộng F1 để làm giống cho vụ sau mà phải mua hạt F1 mới.`,
    },

    { type: "heading", text: "3. Gây đột biến" },
    {
      type: "list",
      items: [
        r`Dùng tác nhân vật lí (tia phóng xạ như tia gamma, tia tử ngoại) hoặc tác nhân hoá học (như colchicine, các hoá chất gây đột biến) xử lí hạt, mầm, mô cây để làm thay đổi vật chất di truyền.`,
        r`Phần lớn đột biến có hại; người chọn giống phải sàng lọc rất nhiều cây để tìm ra số ít đột biến có lợi, rồi chọn lọc tiếp cho ổn định.`,
        r`Colchicine thường dùng để tạo cây đa bội (bộ nhiễm sắc thể tăng lên), cho cơ quan sinh dưỡng to hơn hoặc quả không hạt.`,
        r`Ưu điểm: tạo được đặc điểm mới mà lai không tạo được. Hạn chế: kết quả khó đoán trước, cần nhiều thời gian sàng lọc; người làm phải tuân thủ an toàn với phóng xạ, hoá chất.`,
      ],
    },

    { type: "heading", text: "4. Công nghệ gene và công nghệ sinh học" },
    {
      type: "list",
      items: [
        r`Chuyển gene: đưa một gene có ích từ loài khác vào cây trồng. Ví dụ đưa gene của vi khuẩn Bacillus thuringiensis vào cây ngô, cây bông để cây tự tạo protein diệt sâu (ngô Bt, bông Bt).`,
        r`Chọn giống nhờ chỉ thị phân tử: kiểm tra ADN của cây con để biết cây có mang gene mong muốn (như gene kháng bệnh, chịu mặn) hay không, ngay từ khi cây còn nhỏ, rút ngắn thời gian chọn giống.`,
        r`Chỉnh sửa gene: sửa chính xác một đoạn gene sẵn có của cây để thay đổi một đặc điểm.`,
        r`Ưu điểm: nhanh, chính xác, vượt được giới hạn loài. Hạn chế: cần phòng thí nghiệm hiện đại, chi phí cao; cây chuyển gene phải được đánh giá an toàn và cấp phép trước khi trồng.`,
      ],
    },

    {
      type: "example",
      q: r`Một viện nghiên cứu có giống lúa A năng suất cao nhưng dễ nhiễm bệnh bạc lá, và giống lúa B năng suất thấp nhưng kháng bạc lá. Họ muốn tạo giống mới vừa năng suất cao vừa kháng bạc lá. Nên làm thế nào?`,
      steps: [
        r`Hai đặc điểm cần có đã nằm sẵn ở hai giống khác nhau, nên dùng phương pháp lai: lai A với B.`,
        r`Gieo các đời con của phép lai, quan sát và chọn những cây vừa năng suất cao vừa kháng bệnh.`,
        r`Rút ngắn thời gian: dùng chỉ thị phân tử để kiểm tra ADN cây con, chỉ giữ cây mang gene kháng bạc lá.`,
        r`Tiếp tục chọn lọc qua nhiều thế hệ cho đến khi dòng đồng nhất, ổn định, rồi khảo nghiệm ở nhiều vùng.`,
        r`Kết luận: lai giống kết hợp chọn lọc (có thể nhờ chỉ thị phân tử) là cách phù hợp nhất.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chọn từng cây tốt, gieo hạt riêng của từng cây và so sánh đời con để giữ dòng tốt nhất là phương pháp`,
      options: [r`chọn lọc hỗn hợp.`, r`gây đột biến.`, r`chọn lọc cá thể.`, r`chuyển gene.`],
      answer: 2,
      explain: r`Đánh giá riêng đời con của từng cây là đặc trưng của chọn lọc cá thể. Chọn lọc hỗn hợp thì thu hạt chung của nhiều cây.`,
    },
    {
      kind: "choice",
      q: r`Vì sao nông dân trồng ngô lai F1 không nên giữ hạt thu hoạch để làm giống cho vụ sau?`,
      options: [
        r`Vì hạt ngô lai không nảy mầm được.`,
        r`Vì ưu thế lai giảm ở các đời sau, cây con không đều, năng suất giảm.`,
        r`Vì hạt ngô lai có chứa chất độc.`,
        r`Vì pháp luật cấm gieo lại mọi loại hạt.`,
      ],
      answer: 1,
      explain: r`Ưu thế lai cao nhất ở F1. Gieo hạt thu từ ruộng F1 thì đời sau phân li, cây không đồng đều, năng suất giảm rõ rệt. Hạt vẫn nảy mầm bình thường.`,
    },
    {
      kind: "choice",
      q: r`Đưa gene tạo protein diệt sâu của vi khuẩn Bacillus thuringiensis vào cây ngô là phương pháp`,
      options: [r`lai khác loài.`, r`chọn lọc hỗn hợp.`, r`gây đột biến bằng hoá chất.`, r`chuyển gene (công nghệ gene).`],
      answer: 3,
      explain: r`Gene được lấy từ vi khuẩn và đưa vào cây ngô, vượt qua giới hạn loài. Đó là chuyển gene; lai không thể kết hợp vi khuẩn với cây.`,
    },
    {
      kind: "tf",
      q: r`Đọc các phát biểu về gây đột biến trong chọn tạo giống.`,
      statements: [
        {
          text: r`Tia gamma và colchicine đều là tác nhân có thể gây đột biến.`,
          answer: true,
          explain: r`Tia gamma là tác nhân vật lí, colchicine là tác nhân hoá học.`,
        },
        {
          text: r`Phần lớn đột biến tạo ra đều có lợi cho người trồng.`,
          answer: false,
          explain: r`Phần lớn đột biến có hại hoặc không có ích; phải sàng lọc rất nhiều mới tìm được đột biến có lợi.`,
        },
        {
          text: r`Colchicine thường được dùng để tạo cây đa bội.`,
          answer: true,
          explain: r`Colchicine ngăn sự phân li nhiễm sắc thể khi tế bào phân chia, làm bộ nhiễm sắc thể tăng lên.`,
        },
        {
          text: r`Sau khi gây đột biến, cây đột biến có lợi dùng ngay làm giống mà không cần chọn lọc thêm.`,
          answer: false,
          explain: r`Phải chọn lọc qua nhiều thế hệ để đặc điểm mới ổn định và khảo nghiệm trước khi công nhận giống.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ưu điểm chính của chọn giống nhờ chỉ thị phân tử là`,
      options: [
        r`biết được cây con có mang gene mong muốn hay không ngay khi còn nhỏ, rút ngắn thời gian chọn giống.`,
        r`không cần phòng thí nghiệm.`,
        r`tạo ra gene hoàn toàn mới chưa từng có.`,
        r`làm cho mọi cây con đều giống hệt nhau.`,
      ],
      answer: 0,
      explain: r`Chỉ thị phân tử là kiểm tra ADN, cần phòng thí nghiệm. Nó giúp nhận biết gene có sẵn chứ không tạo ra gene mới.`,
    },
  ],
};

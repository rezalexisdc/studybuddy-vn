// Tin học 12, chủ đề 7 (Khoa học máy tính): Làm quen với học máy.
const r = String.raw;

export default {
  title: "Làm quen với học máy",
  goals: [
    r`Hiểu học máy là gì và khác lập trình thông thường ở chỗ nào.`,
    r`Phân biệt học có giám sát và học không giám sát qua ví dụ.`,
    r`Nêu được các bước xây dựng một mô hình học máy và cách đánh giá độ chính xác.`,
  ],
  blocks: [
    { type: "heading", text: "Học máy là gì?" },
    {
      type: "text",
      text: r`Trong lập trình thông thường, con người viết sẵn quy tắc: "nếu thư có chữ X thì là thư rác". Trong học máy, con người đưa cho máy tính rất nhiều ví dụ, máy tính tự tìm ra quy luật từ dữ liệu, rồi dùng quy luật đó cho dữ liệu mới. Kết quả của quá trình học gọi là mô hình. Học máy là một nhánh quan trọng của trí tuệ nhân tạo.`,
    },
    {
      type: "key",
      title: "Hai kiểu học cơ bản",
      text: r`Học có giám sát: dữ liệu huấn luyện đã có nhãn (đáp án đúng), ví dụ ảnh đã ghi "mèo" hay "chó"; máy học cách đoán nhãn cho dữ liệu mới. Học không giám sát: dữ liệu không có nhãn; máy tự chia dữ liệu thành các nhóm giống nhau (phân cụm), ví dụ chia khách hàng theo thói quen mua sắm.`,
    },
    {
      type: "table",
      table: {
        head: ["Bài toán", "Kiểu học", "Vì sao"],
        rows: [
          ["Lọc thư rác", "Có giám sát", "Học từ thư đã được đánh dấu rác / không rác"],
          ["Dự đoán giá nhà theo diện tích, vị trí", "Có giám sát", "Học từ các căn nhà đã biết giá bán"],
          ["Chia học sinh thành nhóm có cách học giống nhau", "Không giám sát", "Không có nhãn sẵn, máy tự tìm nhóm"],
          ["Nhận dạng chữ viết tay", "Có giám sát", "Học từ ảnh chữ đã biết là chữ gì"],
        ],
      },
    },
    { type: "heading", text: "Các bước xây dựng mô hình" },
    {
      type: "list",
      items: [
        r`Thu thập và làm sạch dữ liệu: càng nhiều, càng đúng, càng đa dạng thì mô hình càng tốt.`,
        r`Chia dữ liệu: phần lớn để huấn luyện, phần còn lại để kiểm tra. Dữ liệu kiểm tra phải là dữ liệu mô hình chưa từng thấy.`,
        r`Huấn luyện: máy tìm quy luật trên dữ liệu huấn luyện.`,
        r`Đánh giá: cho mô hình đoán trên dữ liệu kiểm tra, so với nhãn đúng. Độ chính xác = số lần đoán đúng chia cho tổng số lần đoán.`,
        r`Sử dụng và cập nhật: đưa mô hình vào dùng, thu thêm dữ liệu mới để huấn luyện lại khi cần.`,
      ],
    },
    {
      type: "example",
      q: r`Một mô hình lọc thư rác được kiểm tra trên 200 thư chưa từng thấy. Mô hình đoán đúng 184 thư. Tính độ chính xác.`,
      steps: [
        r`Độ chính xác = số lần đoán đúng : tổng số lần đoán.`,
        r`$184 : 200 = 0{,}92$.`,
        r`Đổi ra phần trăm: $0{,}92 = 92\%$.`,
        r`Mô hình còn sai 16 thư (8%): có thể thư thật bị đưa vào thư rác, nên người dùng vẫn nên xem lại thư mục thư rác.`,
      ],
    },
    {
      type: "example",
      q: r`Một nhóm huấn luyện mô hình nhận dạng lá cây bệnh chỉ bằng ảnh chụp ban ngày, nắng đẹp. Khi đem ra vườn lúc chiều tối, mô hình đoán sai nhiều. Vì sao, và nên sửa thế nào?`,
      steps: [
        r`Mô hình chỉ học được những gì có trong dữ liệu huấn luyện.`,
        r`Dữ liệu chỉ có ảnh ban ngày, nên mô hình chưa từng "thấy" lá cây trong ánh sáng yếu.`,
        r`Ảnh chiều tối khác xa dữ liệu đã học, nên mô hình đoán sai.`,
        r`Cách sửa: thu thêm ảnh trong nhiều điều kiện ánh sáng, góc chụp khác nhau, gán nhãn đúng rồi huấn luyện lại.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Điểm khác cơ bản giữa học máy và lập trình thông thường là gì?`,
      options: [
        r`Học máy không cần dữ liệu`,
        r`Học máy luôn cho kết quả đúng 100%`,
        r`Trong học máy, máy tính tự tìm quy luật từ dữ liệu thay vì được viết sẵn mọi quy tắc`,
        r`Học máy chỉ chạy được trên điện thoại`,
      ],
      answer: 2,
      explain: r`Học máy dựa vào dữ liệu để máy tự rút ra quy luật. Mô hình học máy vẫn có thể sai, nhất là khi gặp dữ liệu khác xa dữ liệu huấn luyện.`,
    },
    {
      kind: "choice",
      q: r`Bài toán nào sau đây là học không giám sát?`,
      options: [
        r`Chia các bài báo thành nhóm theo chủ đề mà không biết trước có những chủ đề nào`,
        r`Đoán điểm thi từ số giờ tự học, dựa trên dữ liệu điểm của các khoá trước`,
        r`Nhận ra ảnh là mèo hay chó, học từ ảnh đã ghi tên con vật`,
        r`Phát hiện thư rác, học từ thư đã được đánh dấu`,
      ],
      answer: 0,
      explain: r`Chia nhóm khi chưa có nhãn là phân cụm, một bài toán học không giám sát. Ba bài toán còn lại đều học từ dữ liệu đã có đáp án đúng nên là học có giám sát.`,
    },
    {
      kind: "short",
      q: r`Mô hình nhận dạng chữ số viết tay được kiểm tra trên 500 ảnh, đoán sai 35 ảnh. Độ chính xác bằng bao nhiêu phần trăm?`,
      answer: "93",
      steps: [
        r`Số ảnh đoán đúng: $500 - 35 = 465$.`,
        r`Độ chính xác: $465 : 500 = 0{,}93 = 93\%$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một cửa hàng muốn dùng học máy để dự đoán tuần tới bán được bao nhiêu cốc trà sữa, dựa trên số liệu bán hàng hai năm qua kèm thời tiết và ngày lễ.`,
      statements: [
        {
          text: r`Đây là bài toán học có giám sát vì dữ liệu cũ đã có số cốc bán được thật (nhãn).`,
          answer: true,
          explain: r`Mỗi tuần trong quá khứ có đủ thông tin đầu vào (thời tiết, ngày lễ) và kết quả thật (số cốc bán). Máy học mối liên hệ đó để dự đoán: học có giám sát.`,
        },
        {
          text: r`Nên dùng toàn bộ dữ liệu để huấn luyện rồi đánh giá mô hình trên chính dữ liệu đó cho chính xác.`,
          answer: false,
          explain: r`Đánh giá trên dữ liệu đã dùng để học sẽ cho kết quả đẹp hơn thực tế. Phải để riêng một phần dữ liệu mô hình chưa thấy để kiểm tra.`,
        },
        {
          text: r`Nếu năm nay có một sự kiện chưa từng xảy ra trong hai năm qua, dự đoán có thể sai nhiều.`,
          answer: true,
          explain: r`Mô hình chỉ biết những gì có trong dữ liệu đã học. Tình huống mới lạ nằm ngoài dữ liệu đó nên mô hình dễ đoán sai.`,
        },
        {
          text: r`Sau khi huấn luyện xong một lần, mô hình không bao giờ cần cập nhật.`,
          answer: false,
          explain: r`Thói quen khách hàng, giá cả, thời tiết thay đổi theo thời gian. Cần thu thêm dữ liệu mới và huấn luyện lại để mô hình không lỗi thời.`,
        },
      ],
    },
  ],
};

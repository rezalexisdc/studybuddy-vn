// Ôn thi tốt nghiệp, chặng 4: viết bài so sánh hai đoạn trích, hai tác phẩm. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài so sánh hai đoạn trích, hai tác phẩm",
  goals: [
    "Tìm được điểm giống và điểm khác giữa hai văn bản theo những tiêu chí rõ ràng.",
    "Chọn được cách tổ chức bài so sánh phù hợp với 600 chữ.",
    "Lí giải được vì sao có sự giống và khác nhau.",
  ],
  blocks: [
    { type: "heading", text: "Bài so sánh khác bài phân tích ở đâu?" },
    {
      type: "text",
      text: "Bài so sánh không phải là hai bài phân tích đặt cạnh nhau. Mục đích là đặt hai văn bản trong cùng một câu hỏi để thấy rõ nét riêng của mỗi bên. Vì vậy cần một điểm chung để so sánh (cùng đề tài, cùng hình ảnh, cùng kiểu nhân vật) và những tiêu chí cụ thể.",
    },
    {
      type: "list",
      items: [
        "Tiêu chí nội dung: đề tài, cảm xúc, thái độ, thông điệp.",
        "Tiêu chí nghệ thuật: thể thơ, hình ảnh, ngôn từ, giọng điệu, biện pháp tu từ; với truyện là người kể, điểm nhìn, tình huống, chi tiết.",
        "Lí giải: vì sao giống (cùng truyền thống văn hoá, cùng đề tài) và vì sao khác (hoàn cảnh sáng tác, thời đại, phong cách tác giả).",
      ],
    },
    {
      type: "key",
      title: "Hai cách tổ chức thân bài",
      text: "Cách 1, lần lượt: phân tích văn bản A, rồi văn bản B, rồi một đoạn so sánh giống – khác. Dễ viết, nhưng dễ thành hai bài rời.\nCách 2, song song (nên dùng): mỗi đoạn là một tiêu chí, trong đoạn đặt A và B cạnh nhau. Ví dụ đoạn 1 so sánh hình ảnh, đoạn 2 so sánh cảm xúc, đoạn 3 so sánh nghệ thuật, đoạn 4 lí giải. Với bài 600 chữ, cách 2 gọn và sâu hơn.",
    },
    { type: "heading", text: "Từ nối cho bài so sánh" },
    {
      type: "list",
      items: [
        "Giống: cũng, tương tự, cùng chung, gặp nhau ở chỗ, đều.",
        "Khác: trong khi, ngược lại, còn, nếu như A… thì B…, khác với.",
        "Lí giải: sở dĩ, điều này bắt nguồn từ, có lẽ vì.",
      ],
    },
    {
      type: "example",
      q: "Đề: so sánh hình ảnh mùa thu trong “Thu vịnh” của Nguyễn Khuyến (thơ Nôm Đường luật, cảnh thu làng quê Bắc Bộ: trời xanh ngắt, cần trúc lơ phơ, song thưa bóng trăng) với mùa thu trong một bài thơ hiện đại do đề in kèm. Lập dàn ý theo cách song song.",
      steps: [
        "Tìm điểm chung để đặt cạnh nhau: cả hai viết về mùa thu, đều tả cảnh để gửi tâm trạng.",
        "Đoạn 1, hình ảnh: Nguyễn Khuyến chọn những hình ảnh tĩnh, thanh, quen thuộc của làng quê; bài thơ hiện đại chọn hình ảnh nào? So sánh từng cặp.",
        "Đoạn 2, cảm xúc: thu của Nguyễn Khuyến buồn, tĩnh lặng, kín đáo, khép lại bằng nỗi “thẹn” của một nhà nho; cảm xúc trong bài hiện đại là gì, bộc lộ trực tiếp hay gián tiếp?",
        "Đoạn 3, nghệ thuật: thất ngôn bát cú, ngôn ngữ hàm súc, lấy tĩnh tả động; đối với thể thơ, ngôn ngữ, cách gieo vần của bài hiện đại.",
        "Đoạn 4, lí giải: Nguyễn Khuyến là nhà nho cáo quan về quê, viết theo thi pháp trung đại; nhà thơ hiện đại sống ở thời khác, có cái tôi cá nhân bộc lộ rõ hơn.",
        "Kết bài: mỗi bài thơ là một vẻ đẹp riêng của mùa thu; sự khác biệt cho thấy thơ ca luôn đổi mới.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Với bài so sánh khoảng 600 chữ, cách tổ chức thân bài nào thường hiệu quả hơn?",
      options: [
        "Phân tích thật dài văn bản A, chỉ nhắc tên văn bản B ở kết bài",
        "Song song: mỗi đoạn một tiêu chí, đặt hai văn bản cạnh nhau",
        "Chỉ liệt kê điểm giống, không nêu điểm khác",
        "Kể lại cả hai văn bản",
      ],
      answer: 1,
      explain: "Cách song song giữ bài văn luôn ở thế so sánh và tiết kiệm chữ.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài văn so sánh.",
      statements: [
        { text: "Cần có điểm chung để đặt hai văn bản cạnh nhau.", answer: true, explain: "Không có điểm chung thì phép so sánh không có ý nghĩa." },
        { text: "Chỉ cần nêu giống và khác, không cần lí giải.", answer: false, explain: "Lí giải vì sao giống, vì sao khác là phần cho thấy chiều sâu, thường có điểm trong hướng dẫn chấm." },
        { text: "Hoàn cảnh sáng tác và phong cách tác giả có thể giải thích sự khác nhau giữa hai văn bản.", answer: true, explain: "Đó là hai nguồn lí giải thường dùng." },
        { text: "Nên khẳng định văn bản này hay hơn hẳn văn bản kia.", answer: false, explain: "Mục đích là thấy nét riêng của mỗi văn bản. Chê một bên để khen bên kia thường thiếu căn cứ." },
      ],
    },
    {
      kind: "choice",
      q: "Câu văn nào thể hiện đúng tinh thần so sánh?",
      options: [
        "Bài thơ thứ nhất rất hay. Bài thơ thứ hai cũng rất hay.",
        "Nếu như mùa thu của Nguyễn Khuyến hiện lên tĩnh lặng qua những hình ảnh làng quê quen thuộc, thì mùa thu trong bài thơ thứ hai lại rộn ràng, sôi nổi hơn qua cảm xúc bộc lộ trực tiếp.",
        "Nguyễn Khuyến sinh năm 1835.",
        "Mùa thu là mùa của lá vàng.",
      ],
      answer: 1,
      explain: "Câu dùng cặp từ “nếu như… thì…” để đặt hai đối tượng cạnh nhau theo cùng một tiêu chí.",
    },
  ],
};

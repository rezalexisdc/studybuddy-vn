// Lớp 11, chương 8: ngôn ngữ nói và ngôn ngữ viết. Định dạng bài học: src/data/README.md.
export default {
  title: "Ngôn ngữ nói và ngôn ngữ viết",
  goals: [
    "Phân biệt ngôn ngữ nói và ngôn ngữ viết về phương tiện, hoàn cảnh, từ ngữ và câu.",
    "Nhận ra lỗi “viết như nói” trong bài văn và sửa được.",
    "Hiểu vì sao lời nhân vật trong truyện mang nhiều đặc điểm của ngôn ngữ nói.",
  ],
  blocks: [
    { type: "heading", text: "Hai dạng của ngôn ngữ" },
    {
      type: "list",
      items: [
        "Phương tiện: ngôn ngữ nói dùng âm thanh, kèm ngữ điệu, nét mặt, cử chỉ. Ngôn ngữ viết dùng chữ viết, kèm dấu câu, cách trình bày, có khi có hình ảnh, sơ đồ.",
        "Hoàn cảnh: khi nói, người nói và người nghe thường ở cùng lúc, có thể hỏi lại, ngắt lời; lời nói ra khó sửa. Khi viết, người viết có thời gian suy nghĩ, gọt giũa; người đọc đọc lúc khác, không hỏi lại được.",
        "Từ ngữ: nói dùng nhiều khẩu ngữ, từ địa phương, từ đệm, từ tình thái (à, ừ, nhỉ, nhé, thì, là, mà). Viết chọn từ chuẩn mực, chính xác hơn.",
        "Câu: nói hay dùng câu tỉnh lược (bỏ bớt thành phần), câu lặp, câu đứt quãng. Viết dùng câu đầy đủ thành phần, chặt chẽ, có liên kết rõ.",
      ],
    },
    {
      type: "key",
      title: "Nhớ một câu",
      text: "Nói dựa vào hoàn cảnh để hiểu nhau, nên được phép gọn và tự nhiên. Viết không có hoàn cảnh chung đó, nên câu chữ phải tự đủ nghĩa.",
    },
    {
      type: "text",
      text: "Một bài làm văn mắc lỗi “viết như nói” (viết cho bài học này):\n“Thì bài thơ này nó hay lắm luôn á. Kiểu tác giả tả cảnh quê mình đẹp ơi là đẹp, đọc xong thấy nhớ nhà ghê.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra các dấu hiệu ngôn ngữ nói trong đoạn trên và viết lại cho phù hợp với bài văn.”",
      steps: [
        "Từ đệm, từ tình thái của lời nói: “thì”, “nó”, “luôn á”, “kiểu”, “ơi là”, “ghê”.",
        "Câu thiếu chặt chẽ: “Thì bài thơ này nó hay lắm luôn á” vừa có từ đệm vừa thừa chủ ngữ “nó”; nhận xét chung chung, không chỉ ra hay ở đâu.",
        "Viết lại: “Bài thơ để lại nhiều ấn tượng. Bằng những hình ảnh bình dị, tác giả đã vẽ nên vẻ đẹp thân thuộc của làng quê, khơi dậy trong lòng người đọc nỗi nhớ nhà da diết.”",
        "Kiểm tra: không còn từ đệm khẩu ngữ, câu đủ thành phần, nhận xét cụ thể hơn.",
      ],
    },
    { type: "heading", text: "Ngôn ngữ nói trong văn bản viết" },
    {
      type: "text",
      text: "Trong truyện, kịch, lời nhân vật thường được viết theo đặc điểm của ngôn ngữ nói (câu ngắn, khẩu ngữ, từ tình thái) để nhân vật sống động, đúng tính cách. Ngược lại, một bài phát biểu được viết ra trước nhưng để nói: nó cần câu rõ, có lời chào, lời hô ứng với người nghe. Hai dạng ngôn ngữ luôn đan vào nhau.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đặc điểm nào thuộc về ngôn ngữ nói?",
      options: [
        "Người viết có nhiều thời gian gọt giũa câu chữ",
        "Dùng dấu câu để tổ chức câu",
        "Có ngữ điệu, nét mặt, cử chỉ hỗ trợ; người nghe có thể hỏi lại ngay",
        "Câu luôn đầy đủ thành phần, chặt chẽ",
      ],
      answer: 2,
      explain: "Ngữ điệu, cử chỉ và sự có mặt cùng lúc của người nói, người nghe là đặc trưng của ngôn ngữ nói.",
    },
    {
      kind: "choice",
      q: "Câu nào phù hợp với bài văn nghị luận?",
      options: [
        "Nói chung là nhân vật này tốt bụng cực kì luôn.",
        "Nhân vật hiện lên là một người giàu lòng nhân hậu, luôn sẵn sàng giúp đỡ người khác.",
        "Thì nhân vật nó tốt, ai cũng quý, vậy đó.",
        "Ờ, nhân vật này hay giúp người ta lắm nha.",
      ],
      answer: 1,
      explain: "Câu B dùng từ chuẩn mực, đủ thành phần, không có từ đệm khẩu ngữ (“luôn”, “thì”, “ờ”, “nha”).",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về ngôn ngữ nói và ngôn ngữ viết.",
      statements: [
        { text: "Lời thoại nhân vật trong truyện thường mang đặc điểm của ngôn ngữ nói.", answer: true, explain: "Như vậy nhân vật mới tự nhiên, sống động, đúng tính cách." },
        { text: "Ngôn ngữ nói hay dùng câu tỉnh lược vì người nghe dựa vào hoàn cảnh để hiểu.", answer: true, explain: "Ví dụ hỏi “Đi đâu đấy?” đáp “Đi chợ.”: lược chủ ngữ mà vẫn hiểu." },
        { text: "Bài phát biểu viết sẵn rồi đọc trước đám đông thì hoàn toàn không cần tính đến người nghe.", answer: false, explain: "Bài viết để nói cần câu rõ ràng, có lời chào, hô ứng với người nghe." },
        { text: "Dùng “thì”, “mà”, “là” làm từ đệm ở đầu câu là cách viết chuẩn của văn nghị luận.", answer: false, explain: "Đó là dấu hiệu của khẩu ngữ, làm bài văn thiếu trang trọng." },
      ],
    },
    {
      kind: "choice",
      q: "Vì sao ngôn ngữ viết phải chặt chẽ, đầy đủ hơn ngôn ngữ nói?",
      options: [
        "Vì người đọc không có mặt cùng người viết, không thể hỏi lại, nên câu chữ phải tự đủ nghĩa",
        "Vì chữ viết khó đọc hơn âm thanh",
        "Vì viết thì được nhiều điểm hơn",
        "Vì ngôn ngữ viết không được dùng dấu câu",
      ],
      answer: 0,
      explain: "Thiếu hoàn cảnh chung và không có ngữ điệu, cử chỉ hỗ trợ, người viết phải để câu chữ tự nói đủ ý.",
    },
  ],
};

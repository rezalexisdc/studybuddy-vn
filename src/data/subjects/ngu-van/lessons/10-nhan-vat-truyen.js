// Ngữ văn 10, chương 2: phân tích nhân vật trong truyện. Định dạng bài học: src/data/README.md.
export default {
  title: "Phân tích nhân vật trong truyện",
  goals: [
    "Tìm được các phương diện thể hiện nhân vật: ngoại hình, hành động, lời nói, nội tâm, quan hệ với nhân vật khác.",
    "Rút ra được đặc điểm, tính cách của nhân vật từ những chi tiết ấy.",
  ],
  blocks: [
    { type: "heading", text: "Nhân vật hiện lên qua đâu?" },
    {
      type: "list",
      items: [
        "Ngoại hình: dáng vẻ, trang phục, khuôn mặt, đôi mắt, bàn tay.",
        "Hành động: nhân vật làm gì, nhất là trong tình huống khó.",
        "Lời nói: nói gì, nói thế nào (giọng, cách xưng hô).",
        "Nội tâm: suy nghĩ, cảm xúc, giằng xé bên trong.",
        "Quan hệ và cái nhìn của người khác: nhân vật khác nghĩ, nói gì về họ.",
      ],
    },
    {
      type: "key",
      title: "Công thức phân tích nhân vật",
      text: "Chi tiết (trích dẫn) → điều chi tiết cho thấy về nhân vật → nhận xét về nghệ thuật xây dựng nhân vật. Kết lại bằng ý nghĩa: nhân vật ấy nói lên điều gì về con người, về cuộc đời.",
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau (viết cho bài học này):\n“Bà Hai bán xôi ở đầu chợ đã ba mươi năm. Đôi tay bà đen sạm, các ngón tay khô và cứng như rễ cây. Hôm mưa lũ, chợ vắng, bà vẫn ngồi đó. Thấy thằng bé đánh giày co ro trước hiên, bà xúc đầy một gói xôi, dúi vào tay nó: “Ăn đi con, xôi nguội rồi, bán chẳng ai mua.” Thằng bé biết xôi còn nóng hổi.”",
    },
    {
      type: "example",
      q: "Phân tích nhân vật bà Hai qua đoạn văn.",
      steps: [
        "Ngoại hình: “đôi tay đen sạm”, ngón tay “khô và cứng như rễ cây”: một người lao động vất vả, lam lũ suốt đời.",
        "Hành động: chợ vắng vẫn ngồi bán (chịu thương chịu khó); “xúc đầy một gói xôi, dúi vào tay” thằng bé (tấm lòng thương người).",
        "Lời nói: “xôi nguội rồi, bán chẳng ai mua”: cái cớ để thằng bé nhận mà không ngại. Bà cho mà giữ thể diện cho người nhận.",
        "Chi tiết cuối “thằng bé biết xôi còn nóng hổi” xác nhận lời nói dối thương người của bà, làm người đọc xúc động.",
        "Nhận xét: nhân vật được khắc hoạ qua chi tiết nhỏ, chọn lọc; vẻ ngoài thô ráp đối lập với tấm lòng ấm áp, tế nhị.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Chi tiết “các ngón tay khô và cứng như rễ cây” thuộc phương diện nào của nhân vật?",
      options: ["Ngoại hình", "Lời nói", "Nội tâm", "Hành động"],
      answer: 0,
      explain: "Đây là chi tiết tả hình dáng bên ngoài (đôi tay) của nhân vật.",
    },
    {
      kind: "choice",
      q: "Lời nói “xôi nguội rồi, bán chẳng ai mua” cho thấy điều gì ở bà Hai?",
      options: [
        "Bà bán hàng kém",
        "Bà muốn đuổi thằng bé đi",
        "Bà khéo léo, tế nhị, giúp người mà không làm người nhận thấy mình mang ơn",
        "Bà không thích ăn xôi",
      ],
      answer: 2,
      explain: "Xôi còn nóng; bà nói nguội để thằng bé nhận cho tự nhiên. Đó là lòng tốt tế nhị.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về cách phân tích nhân vật.",
      statements: [
        { text: "Chỉ cần kể lại những gì nhân vật làm là đã phân tích nhân vật.", answer: false, explain: "Phải nói chi tiết ấy cho thấy phẩm chất, tính cách gì; kể lại thì chưa phải phân tích." },
        { text: "Cái nhìn của nhân vật khác cũng giúp làm rõ nhân vật được phân tích.", answer: true, explain: "Ví dụ: “thằng bé biết xôi còn nóng hổi” giúp người đọc hiểu lời nói của bà Hai." },
        { text: "Hành động trong tình huống khó thường bộc lộ rõ tính cách nhân vật.", answer: true, explain: "Ngày mưa lũ, chợ vắng là lúc lòng tốt của bà Hai hiện rõ." },
        { text: "Không cần nhận xét về nghệ thuật xây dựng nhân vật.", answer: false, explain: "Một câu nhận xét về nghệ thuật (chọn chi tiết, đối lập…) giúp bài phân tích trọn vẹn." },
      ],
    },
  ],
};

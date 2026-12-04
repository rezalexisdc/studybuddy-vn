// Lớp 12, chương 2: truyện ngắn và tiểu thuyết hiện đại. Định dạng bài học: src/data/README.md.
export default {
  title: "Truyện ngắn và tiểu thuyết hiện đại: ngôn ngữ, diễn biến tâm lí, hành động nhân vật",
  goals: [
    "Phân biệt truyện ngắn và tiểu thuyết hiện đại.",
    "Phân tích nhân vật qua ngôn ngữ, diễn biến tâm lí và hành động.",
    "Nhận ra lời người kể chuyện và lời nhân vật, kể cả lời nửa trực tiếp.",
  ],
  blocks: [
    { type: "heading", text: "Truyện ngắn và tiểu thuyết" },
    {
      type: "list",
      items: [
        "Truyện ngắn: dung lượng nhỏ, ít nhân vật, thường xoay quanh một tình huống. Nó chọn một lát cắt của đời sống để làm bật ra một điều.",
        "Tiểu thuyết: dung lượng lớn, nhiều nhân vật, nhiều tuyến sự kiện, kể cả một quãng đời dài. Nó cho thấy nhân vật thay đổi qua thời gian và hoàn cảnh.",
        "Ví dụ: “Chí Phèo” của Nam Cao là truyện ngắn; “Số đỏ” của Vũ Trọng Phụng là tiểu thuyết.",
      ],
    },
    {
      type: "key",
      title: "Nhân vật hiện đại được khắc hoạ qua ba thứ",
      text: "1. Ngôn ngữ: lời nói của nhân vật (đối thoại, độc thoại) cho thấy tính cách, tầng lớp, tâm trạng.\n2. Diễn biến tâm lí: suy nghĩ, cảm xúc thay đổi ra sao, vì sao thay đổi. Truyện hiện đại đi rất sâu vào phần này.\n3. Hành động: việc nhân vật làm, nhất là ở lúc quyết định, bộc lộ con người thật của họ.",
    },
    { type: "heading", text: "Lời người kể và lời nhân vật" },
    {
      type: "text",
      text: "Lời người kể chuyện là phần kể, tả. Lời nhân vật là lời nói được dẫn ra, thường sau dấu gạch đầu dòng hoặc trong ngoặc kép. Truyện hiện đại hay dùng lời nửa trực tiếp: câu văn là lời người kể nhưng mang giọng, cách nghĩ của nhân vật. Nhờ đó ta “nghe thấy” nhân vật nghĩ mà không cần dấu ngoặc.",
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau, viết cho bài học này:\n“Bà Tư dọn hàng sớm hơn mọi hôm. Chợ chiều vắng, rổ rau còn gần đầy. Bà ngồi đếm lại mấy tờ tiền lẻ, đếm hai lần vẫn thiếu. Thằng cháu đòi đóng tiền học từ tuần trước. Mai phải đóng rồi, lấy đâu ra bây giờ? Bà đứng dậy, nhìn quanh, rồi rẽ vào hàng bánh, mua một chiếc bánh rán còn nóng. Cháu nó thích bánh rán. Tiền học thì để mai tính.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Phân tích diễn biến tâm lí của bà Tư trong đoạn văn.”",
      steps: [
        "Mở đầu: dọn hàng sớm, rau ế, đếm tiền hai lần vẫn thiếu. Tâm trạng lo lắng, buồn.",
        "Chỗ dồn nén: “Mai phải đóng rồi, lấy đâu ra bây giờ?” Đây là lời nửa trực tiếp: người kể nói nhưng bằng giọng lo âu của bà.",
        "Bước ngoặt: bà “nhìn quanh”, rồi rẽ vào mua bánh rán. Một hành động nhỏ mà bất ngờ.",
        "Kết: “Cháu nó thích bánh rán. Tiền học thì để mai tính.” Nỗi lo chưa hết, nhưng tình thương cháu lấn át tất cả.",
        "Nhận xét: tâm lí đi từ lo âu đến dịu lại vì thương cháu; người kể không gọi tên cảm xúc mà để hành động nói thay.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Hành động mua bánh rán cho thấy điều gì về nhân vật?”",
      steps: [
        "Đặt hành động vào hoàn cảnh: đang thiếu tiền học của cháu mà vẫn tiêu tiền mua bánh.",
        "Hiểu đúng: không phải bà hoang phí, mà vì muốn cháu có một niềm vui nhỏ giữa lúc khó khăn.",
        "Kết luận: bà là người nghèo, tần tảo, thương cháu vô cùng. Hành động nhỏ làm nổi bật tấm lòng lớn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu “Mai phải đóng rồi, lấy đâu ra bây giờ?” trong đoạn văn về bà Tư là kiểu lời nào?",
      options: [
        "Lời đối thoại của nhân vật",
        "Lời nửa trực tiếp: lời người kể mang giọng, suy nghĩ của nhân vật",
        "Lời của thằng cháu",
        "Lời bình luận của tác giả về xã hội",
      ],
      answer: 1,
      explain: "Câu không có dấu gạch đầu dòng hay ngoặc kép, nhưng là suy nghĩ lo âu của bà Tư được hoà vào lời kể.",
    },
    {
      kind: "choice",
      q: "Điểm khác biệt cơ bản giữa tiểu thuyết và truyện ngắn là gì?",
      options: [
        "Tiểu thuyết luôn có kết thúc có hậu",
        "Truyện ngắn không có nhân vật",
        "Tiểu thuyết có dung lượng lớn, nhiều nhân vật, nhiều tuyến sự kiện, phản ánh một quãng đời dài",
        "Truyện ngắn bắt buộc phải kể ở ngôi thứ nhất",
      ],
      answer: 2,
      explain: "Khác biệt nằm ở dung lượng và phạm vi phản ánh. Truyện ngắn thường xoay quanh một tình huống.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về cách khắc hoạ nhân vật trong truyện hiện đại.",
      statements: [
        { text: "Truyện hiện đại chú trọng miêu tả đời sống nội tâm, diễn biến tâm lí nhân vật.", answer: true, explain: "Đây là điểm mạnh nổi bật của truyện hiện đại so với truyện trung đại." },
        { text: "Hành động của nhân vật không giúp gì cho việc hiểu tính cách.", answer: false, explain: "Hành động, nhất là ở lúc quyết định, bộc lộ rõ con người thật của nhân vật." },
        { text: "“Số đỏ” của Vũ Trọng Phụng là một tiểu thuyết.", answer: true, explain: "“Số đỏ” là tiểu thuyết trào phúng nổi tiếng của Vũ Trọng Phụng." },
        { text: "Khi phân tích tâm lí, chỉ cần nêu tên cảm xúc, không cần chỉ ra chi tiết.", answer: false, explain: "Phải chỉ ra chi tiết (lời nói, hành động, suy nghĩ) làm bằng chứng cho từng trạng thái tâm lí." },
      ],
    },
    {
      kind: "choice",
      q: "Trong đoạn văn, người kể chuyện không viết “bà rất thương cháu” mà để bà mua bánh rán. Cách kể này có tác dụng gì?",
      options: [
        "Để tình cảm hiện ra qua hành động, tự nhiên và gây xúc động hơn",
        "Làm đoạn văn dài hơn",
        "Cho thấy bà không thương cháu",
        "Giúp người đọc biết giá bánh rán",
      ],
      answer: 0,
      explain: "Truyện hiện đại hay “cho thấy” thay vì “nói ra”: người đọc tự cảm nhận tình thương qua việc bà làm.",
    },
  ],
};

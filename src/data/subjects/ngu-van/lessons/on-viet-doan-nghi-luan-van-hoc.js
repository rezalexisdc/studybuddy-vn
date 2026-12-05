// Ôn thi tốt nghiệp, chặng 3: viết đoạn văn nghị luận văn học khoảng 200 chữ. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết đoạn nghị luận văn học",
  goals: [
    "Viết một đoạn khoảng 200 chữ phân tích một khía cạnh của văn bản văn học trong đề.",
    "Biết dẫn thơ, dẫn văn làm bằng chứng và phân tích chứ không kể lại.",
  ],
  blocks: [
    { type: "heading", text: "Đề thường hỏi gì?" },
    {
      type: "list",
      items: [
        "Phân tích tâm trạng, tình cảm của nhân vật trữ tình trong một bài, một khổ thơ.",
        "Phân tích một hình ảnh, một chi tiết, một nhân vật trong đoạn truyện.",
        "Phân tích nét đặc sắc nghệ thuật (hình ảnh, ngôn từ, biện pháp tu từ, giọng điệu) của văn bản.",
        "Cảm nhận về đoạn kết, về nhan đề.",
      ],
    },
    {
      type: "key",
      title: "Khung đoạn văn nghị luận văn học",
      text: "1. Câu mở đoạn: giới thiệu tác giả, tác phẩm và nêu nhận xét chung về đối tượng (1 – 2 câu).\n2. Phân tích ý 1: một nhận xét + trích dẫn ngắn + giải thích từ ngữ, hình ảnh (3 – 4 câu).\n3. Phân tích ý 2: như trên (3 – 4 câu).\n4. Nghệ thuật: thể thơ, hình ảnh, biện pháp tu từ góp phần thể hiện nội dung ra sao (1 – 2 câu).\n5. Câu kết đoạn: đánh giá, ý nghĩa (1 câu).",
    },
    { type: "heading", text: "Phân tích, không kể lại" },
    {
      type: "text",
      text: "Lỗi hay gặp nhất là diễn xuôi: “Tác giả nói mẹ ngồi vá áo, kim đi chậm, nắng chiếu vào vai mẹ…”. Như thế giám khảo chỉ thấy bạn đọc lại bài thơ. Phân tích là chỉ ra từ ngữ nào, hình ảnh nào làm nên ý nghĩa gì: “Chữ “chậm” cho thấy đôi tay mẹ đã không còn nhanh nhẹn; cùng với “vai gầy”, nó gợi một người mẹ đã già, khiến người con xót xa.”",
    },
    {
      type: "key",
      title: "Công thức một câu phân tích",
      text: "Nhận xét + bằng chứng (trích dẫn) + giải thích vì sao từ ngữ, hình ảnh ấy tạo ra ý nghĩa đó.",
    },
    {
      type: "example",
      q: "Đề: “Viết đoạn văn (khoảng 200 chữ) phân tích hình ảnh người mẹ trong khổ thơ: Mẹ ngồi vá áo bên thềm / Kim đi chậm, nắng nghiêng mềm vai gầy / Con đi qua mấy chân mây / Về nhìn mũi chỉ còn đầy thương xưa.” (khổ thơ viết cho bài học). Lập ý theo khung.",
      steps: [
        "Câu mở đoạn: Khổ thơ khắc hoạ hình ảnh người mẹ tảo tần, lặng lẽ và tình thương con vẹn nguyên qua năm tháng.",
        "Ý 1, hình ảnh mẹ già: “ngồi vá áo bên thềm” là công việc nhỏ, quen thuộc; “kim đi chậm”, “vai gầy” cho thấy mẹ đã già, sức đã yếu. Nắng “nghiêng mềm” như cũng thương mẹ.",
        "Ý 2, tình mẹ: con đã đi “qua mấy chân mây”, tức đi rất xa, rất lâu, mà về vẫn thấy “mũi chỉ còn đầy thương xưa”. Mỗi mũi chỉ chứa tình thương không vơi.",
        "Nghệ thuật: thể lục bát nhẹ nhàng; hình ảnh đời thường; phép nhân hoá “nắng nghiêng mềm”; đối lập giữa con đi xa và tình mẹ không đổi.",
        "Câu kết: hình ảnh người mẹ hiện lên giản dị mà thiêng liêng, khơi trong người đọc lòng biết ơn và yêu thương mẹ.",
        "Soát: có trích dẫn ở mỗi ý, không diễn xuôi, đủ khoảng 200 chữ, chỉ một đoạn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào là câu phân tích, không phải câu diễn xuôi?",
      options: [
        "Nhà thơ kể rằng mẹ ngồi vá áo bên thềm và nắng chiếu lên vai mẹ.",
        "Bài thơ có bốn dòng.",
        "Từ “chậm” trong “kim đi chậm” cho thấy đôi tay mẹ không còn nhanh nhẹn, gợi tuổi già của mẹ.",
        "Em rất thích khổ thơ này vì nó hay.",
      ],
      answer: 2,
      explain: "Câu phân tích chỉ ra từ ngữ cụ thể (“chậm”) và nói rõ nó tạo ra ý nghĩa gì.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đoạn văn nghị luận văn học khoảng 200 chữ.",
      statements: [
        { text: "Đề hỏi tâm trạng nhân vật thì chỉ phân tích tâm trạng, không phân tích lan sang mọi thứ trong bài.", answer: true, explain: "Bám đúng đối tượng đề hỏi là tiêu chí “xác định đúng vấn đề”." },
        { text: "Mỗi nhận xét nên đi kèm một trích dẫn ngắn từ văn bản.", answer: true, explain: "Trích dẫn là bằng chứng của đoạn nghị luận văn học." },
        { text: "Không cần nói gì về nghệ thuật vì đề chỉ hỏi nội dung.", answer: false, explain: "Nên có ít nhất một câu nói nghệ thuật góp phần thể hiện nội dung thế nào; hướng dẫn chấm thường có ý này." },
        { text: "Có thể chép nguyên cả bài thơ vào đoạn văn để làm bằng chứng.", answer: false, explain: "Chỉ trích từ ngữ, hình ảnh cần phân tích. Chép cả bài làm đoạn văn dài mà không thêm ý." },
      ],
    },
    {
      kind: "choice",
      q: "Câu mở đoạn nào phù hợp nhất cho đề “Phân tích tâm trạng nhân vật trữ tình trong bài thơ Chân quê (Nguyễn Bính)”?",
      options: [
        "Nguyễn Bính là một nhà thơ.",
        "Trong bài thơ “Chân quê”, Nguyễn Bính đã diễn tả tinh tế tâm trạng vừa hụt hẫng, tiếc nuối vừa tha thiết của chàng trai quê trước sự đổi thay của người yêu.",
        "Bài thơ “Chân quê” có bốn khổ, viết theo thể lục bát.",
        "Ngày nay nhiều bạn trẻ thích mặc quần áo theo mốt.",
      ],
      answer: 1,
      explain: "Câu mở đoạn tốt có tác giả, tác phẩm và nhận xét khái quát đúng đối tượng đề hỏi (tâm trạng).",
    },
    {
      kind: "choice",
      q: "Câu kết đoạn nào tốt nhất?",
      options: [
        "Tóm lại, bài thơ rất hay.",
        "Đó là tất cả những gì em muốn nói.",
        "Qua khổ thơ, hình ảnh người mẹ hiện lên giản dị mà thiêng liêng, nhắc mỗi người con trân trọng tình mẹ khi còn có thể.",
        "Em sẽ học tập thật tốt.",
      ],
      answer: 2,
      explain: "Câu kết tốt đánh giá lại đối tượng và nêu ý nghĩa, gắn với nội dung vừa phân tích.",
    },
  ],
};

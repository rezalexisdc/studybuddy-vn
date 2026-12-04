// Ôn thi tốt nghiệp, chặng 2: đọc hiểu văn bản thơ. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc hiểu văn bản thơ",
  goals: [
    "Biết năm thứ cần nhìn ra khi gặp một bài thơ lạ: thể thơ, chủ thể trữ tình, hình ảnh, biện pháp tu từ, mạch cảm xúc.",
    "Trả lời được các câu hỏi đọc hiểu thơ hay gặp trong đề thi.",
  ],
  blocks: [
    { type: "heading", text: "Năm thứ cần nhìn ra" },
    {
      type: "list",
      items: [
        "Thể thơ: đếm chữ mỗi dòng và xem cách gieo vần. Sáu tám xen nhau là lục bát; mỗi dòng 5, 7, 8 chữ là thơ năm chữ, bảy chữ, tám chữ; số chữ không đều là thơ tự do; 8 câu 7 chữ có niêm luật chặt là thất ngôn bát cú Đường luật.",
        "Chủ thể trữ tình (nhân vật trữ tình): ai đang bày tỏ cảm xúc? Có thể xuất hiện trực tiếp (tôi, anh, em, ta) hoặc ẩn đi sau cảnh vật.",
        "Đối tượng trữ tình: cảm xúc hướng về ai, về cái gì (quê hương, người mẹ, mùa thu, tình yêu…).",
        "Hình ảnh và biện pháp tu từ: hình ảnh nào nổi bật, lặp lại? Biện pháp nào làm nên nó?",
        "Mạch cảm xúc: cảm xúc mở đầu thế nào, chuyển ra sao, kết lại ở đâu. Thường thì mỗi khổ một chặng.",
      ],
    },
    {
      type: "key",
      title: "Thơ nói bằng hình ảnh",
      text: "Khi đề hỏi ý nghĩa một hình ảnh, hãy trả lời hai tầng: hình ảnh ấy tả cái gì (nghĩa thực), và nó gợi điều gì về tình cảm, suy nghĩ của chủ thể trữ tình (nghĩa biểu tượng).",
    },
    { type: "heading", text: "Các câu hỏi hay gặp" },
    {
      type: "list",
      items: [
        "Xác định thể thơ; xác định nhân vật trữ tình; chỉ ra những hình ảnh, từ ngữ miêu tả…",
        "Nêu tác dụng của biện pháp tu từ trong một dòng thơ, một khổ thơ.",
        "Anh/Chị hiểu thế nào về một hai dòng thơ, một hình ảnh.",
        "Nhận xét về mạch cảm xúc, về tình cảm của nhân vật trữ tình, về giọng điệu.",
        "Thông điệp nào có ý nghĩa nhất với anh/chị; bài học rút ra.",
      ],
    },
    {
      type: "text",
      text: "Đọc khổ thơ sau, viết cho bài học này:\n“Mẹ ngồi vá áo bên thềm\nKim đi chậm, nắng nghiêng mềm vai gầy\nCon đi qua mấy chân mây\nVề nhìn mũi chỉ còn đầy thương xưa.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Xác định thể thơ và nhân vật trữ tình của khổ thơ trên.”",
      steps: [
        "Đếm chữ: dòng 1 có 6 chữ, dòng 2 có 8 chữ, dòng 3 có 6 chữ, dòng 4 có 8 chữ. Vần: “thềm” – “mềm”, “gầy” – “mây”. Đó là thể lục bát.",
        "Ai đang bày tỏ cảm xúc? Người xưng “con”, đi xa trở về nhìn mẹ. Nhân vật trữ tình là người con.",
        "Trả lời gọn: “Thể thơ lục bát. Nhân vật trữ tình là người con (xưng “con”).”",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Anh/Chị hiểu thế nào về hình ảnh “mũi chỉ còn đầy thương xưa”?”",
      steps: [
        "Nghĩa thực: những đường kim mũi chỉ mẹ vá trên áo, vẫn như ngày xưa.",
        "Nghĩa biểu tượng: mỗi mũi chỉ chứa tình thương của mẹ. Chữ “còn đầy” cho thấy tình thương ấy không vơi đi dù con đã đi xa, đã lớn.",
        "Cảm xúc của người con: xúc động, biết ơn khi nhận ra tình mẹ vẫn vẹn nguyên.",
        "Viết thành 3 câu, đi từ nghĩa thực sang nghĩa biểu tượng rồi đến cảm xúc.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Một bài thơ có 8 câu, mỗi câu 7 chữ, có luật bằng trắc, niêm, đối chặt chẽ. Đó là thể thơ nào?",
      options: ["Thơ bảy chữ hiện đại", "Thất ngôn bát cú Đường luật", "Song thất lục bát", "Thất ngôn tứ tuyệt"],
      answer: 1,
      explain: "Thất ngôn (7 chữ) bát cú (8 câu), có niêm luật Đường: thất ngôn bát cú Đường luật. Tứ tuyệt chỉ có 4 câu.",
    },
    {
      kind: "choice",
      q: "Trong khổ thơ “Mẹ ngồi vá áo bên thềm / Kim đi chậm, nắng nghiêng mềm vai gầy…”, hình ảnh “vai gầy” gợi điều gì?",
      options: [
        "Mẹ còn trẻ, khoẻ mạnh",
        "Thời tiết đang lạnh",
        "Mẹ đã già, vất vả; người con xót thương mẹ",
        "Chiếc áo mẹ vá bị rách ở vai",
      ],
      answer: 2,
      explain: "“Vai gầy” là nét tả hình dáng mẹ, gợi tuổi già và sự tảo tần; cách người con nhìn thấy nó cho thấy lòng xót thương.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về cách đọc hiểu thơ.",
      statements: [
        { text: "Nhân vật trữ tình luôn xưng “tôi”.", answer: false, explain: "Nhân vật trữ tình có thể xưng anh, em, ta, con… hoặc không xuất hiện trực tiếp mà ẩn sau cảnh vật." },
        { text: "Khi được hỏi ý nghĩa một hình ảnh, nên nói cả nghĩa thực và nghĩa biểu tượng.", answer: true, explain: "Hai tầng nghĩa giúp câu trả lời đủ ý cho câu thông hiểu." },
        { text: "Mạch cảm xúc là trình tự cảm xúc vận động từ đầu đến cuối bài thơ.", answer: true, explain: "Theo dõi từng khổ để thấy cảm xúc mở đầu, chuyển và kết lại ra sao." },
        { text: "Bài thơ có các dòng dài ngắn khác nhau, không theo số chữ cố định, là thơ lục bát.", answer: false, explain: "Đó là thơ tự do. Lục bát luân phiên dòng 6 chữ và dòng 8 chữ." },
      ],
    },
    {
      kind: "choice",
      q: "Đâu là cách trả lời tốt nhất cho câu “Nhận xét về tình cảm của nhân vật trữ tình dành cho mẹ”?",
      options: [
        "Nhân vật trữ tình yêu mẹ.",
        "Đó là tình yêu thương, lòng biết ơn và nỗi xót xa khi thấy mẹ già đi; tình cảm sâu lắng, thể hiện qua cách người con lặng lẽ quan sát từng mũi kim, bờ vai mẹ.",
        "Bài thơ viết theo thể lục bát nên rất hay.",
        "Mẹ là người vá áo giỏi nhất.",
      ],
      answer: 1,
      explain: "Câu nhận xét cần gọi đúng các sắc thái tình cảm và chỉ ra chúng được thể hiện qua chi tiết nào trong thơ.",
    },
  ],
};

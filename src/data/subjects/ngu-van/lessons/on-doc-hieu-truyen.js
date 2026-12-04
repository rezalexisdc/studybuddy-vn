// Ôn thi tốt nghiệp, chặng 2: đọc hiểu văn bản truyện. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc hiểu văn bản truyện",
  goals: [
    "Xác định được người kể chuyện, ngôi kể, điểm nhìn trong một đoạn truyện lạ.",
    "Nêu được ý nghĩa của chi tiết, của hành động và lời nói nhân vật.",
    "Rút ra được chủ đề, thông điệp của đoạn truyện.",
  ],
  blocks: [
    { type: "heading", text: "Những thứ cần nhìn ra trong một đoạn truyện" },
    {
      type: "list",
      items: [
        "Người kể chuyện và ngôi kể: người kể xưng “tôi” (ngôi thứ nhất) hay giấu mình, gọi nhân vật bằng tên (ngôi thứ ba)?",
        "Điểm nhìn: câu chuyện được nhìn qua mắt ai? Người kể ngôi thứ ba vẫn có thể nhìn qua mắt một nhân vật (điểm nhìn bên trong).",
        "Tình huống truyện: sự việc đặc biệt làm nhân vật bộc lộ mình.",
        "Nhân vật: ngoại hình, hành động, lời nói, suy nghĩ. Câu hỏi thường hỏi một trong bốn thứ này nói gì về nhân vật.",
        "Chi tiết đặc sắc: chi tiết lặp lại, chi tiết bất ngờ, chi tiết mang tính biểu tượng.",
        "Chủ đề, thông điệp: câu chuyện muốn nói gì về con người, cuộc đời.",
      ],
    },
    {
      type: "key",
      title: "Ngôi kể và điểm nhìn khác nhau",
      text: "Ngôi kể trả lời câu hỏi “ai kể?”. Điểm nhìn trả lời câu hỏi “nhìn qua mắt ai?”. Truyện kể ở ngôi thứ ba nhưng mọi thứ hiện ra qua cảm nhận của một nhân vật là ngôi thứ ba, điểm nhìn bên trong nhân vật đó.",
    },
    {
      type: "text",
      text: "Đọc đoạn truyện sau, viết cho bài học này:\n“Chiều nào ông cũng ra đầu ngõ đứng. Ông bảo đứng cho giãn gân cốt, nhưng Lan biết ông đợi tiếng xe buýt chuyến cuối từ thành phố về. Bố Lan đi làm xa đã ba năm. Hôm ấy xe đến, người xuống xe lạ hoắc. Ông vẫn đứng thêm một lúc rồi mới chống gậy quay vào, vừa đi vừa nói to như để ai đó nghe thấy: “Mai nó về.” Lan cúi xuống nhặt chiếc lá bàng rơi trên ngõ, không dám nhìn ông.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Xác định ngôi kể và điểm nhìn trong đoạn truyện.”",
      steps: [
        "Người kể không xưng “tôi”, gọi nhân vật là “ông”, “Lan”: ngôi thứ ba.",
        "Những điều được kể (“Lan biết ông đợi…”, Lan “không dám nhìn ông”) là điều Lan thấy và nghĩ: điểm nhìn bên trong nhân vật Lan.",
        "Trả lời: ngôi thứ ba; điểm nhìn chủ yếu đặt vào nhân vật Lan.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Nêu ý nghĩa của chi tiết ông “nói to như để ai đó nghe thấy: Mai nó về”.”",
      steps: [
        "Chi tiết là một lời nói. Nhìn hoàn cảnh: ông vừa chờ hụt, người con chưa về.",
        "Lời ấy không nói với ai cụ thể. Ông tự trấn an mình, cũng là để cháu đỡ buồn.",
        "Ý nghĩa: cho thấy nỗi mong con khắc khoải, niềm hi vọng không tắt và sự cố gắng giấu nỗi buồn của người cha già.",
        "Thêm tác dụng nghệ thuật: chi tiết nhỏ mà gợi nhiều, làm nhân vật hiện lên chân thực, khiến người đọc xúc động.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trong đoạn truyện về ông và Lan, tình huống truyện là gì?",
      options: [
        "Lan đi học về muộn",
        "Ông ngày nào cũng ra đầu ngõ đợi người con đi làm xa trở về, và lại chờ hụt",
        "Ông bị ốm phải chống gậy",
        "Xe buýt bị hỏng giữa đường",
      ],
      answer: 1,
      explain: "Tình huống là sự việc làm nhân vật bộc lộ mình: chờ hụt chuyến xe cuối cho thấy tình thương và nỗi mong con của ông.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đoạn truyện về ông và Lan.",
      statements: [
        { text: "Đoạn truyện kể theo ngôi thứ nhất vì có nhân vật Lan.", answer: false, explain: "Người kể không xưng “tôi”; Lan được gọi bằng tên. Đó là ngôi thứ ba." },
        { text: "Lời ông “đứng cho giãn gân cốt” là cái cớ để giấu việc đợi con.", answer: true, explain: "Lan biết ông thật ra đợi xe buýt chuyến cuối, nên lời ấy là cái cớ, cho thấy ông ngại bộc lộ nỗi nhớ." },
        { text: "Chi tiết Lan “không dám nhìn ông” cho thấy Lan giận ông.", answer: false, explain: "Lan hiểu và thương ông, không dám nhìn vì sợ thấy nỗi buồn của ông, sợ chính mình xúc động." },
        { text: "Chi tiết “ông vẫn đứng thêm một lúc” cho thấy niềm hi vọng của ông chưa tắt ngay cả khi xe đã đến.", answer: true, explain: "Đứng thêm dù người xuống xe là người lạ: ông vẫn chờ một điều gần như không thể." },
      ],
    },
    {
      kind: "choice",
      q: "Thông điệp phù hợp nhất với đoạn truyện về ông và Lan là gì?",
      options: [
        "Người già nên tập thể dục mỗi chiều.",
        "Đi làm xa là điều không nên.",
        "Tình thương và nỗi mong chờ lặng lẽ của người thân ở nhà; hãy biết trở về và quan tâm đến họ.",
        "Xe buýt cần chạy đúng giờ hơn.",
      ],
      answer: 2,
      explain: "Thông điệp rút ra từ nhân vật và tình huống: nỗi mong con của người cha già khiến người đọc nghĩ về gia đình, về sự trở về.",
    },
    {
      kind: "choice",
      q: "Đề hỏi: “Nhận xét về cách thể hiện tâm trạng nhân vật ông.” Ý nào nói đúng cách tác giả thể hiện?",
      options: [
        "Tác giả tả trực tiếp suy nghĩ của ông bằng những đoạn độc thoại dài.",
        "Tác giả để ông tự kể chuyện của mình.",
        "Tác giả không nói thẳng tâm trạng mà để nó hiện qua hành động (ra ngõ đứng, đứng thêm, chống gậy quay vào) và lời nói ngắn; người đọc tự cảm nhận.",
        "Tác giả dùng nhiều câu hỏi tu từ để ông bày tỏ nỗi nhớ.",
      ],
      answer: 2,
      explain: "Đoạn truyện không có câu nào tả thẳng ông buồn hay nhớ con; tâm trạng được gợi qua hành động và lời nói. Đó là cách thể hiện kín đáo, giàu sức gợi.",
    },
  ],
};

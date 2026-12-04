// Lớp 11, chương 2: lời người kể chuyện, lời nhân vật và lời nửa trực tiếp. Định dạng bài học: src/data/README.md.
export default {
  title: "Lời người kể chuyện, lời nhân vật và lời nửa trực tiếp",
  goals: [
    "Phân biệt lời người kể chuyện, lời nhân vật (đối thoại, độc thoại) và lời nửa trực tiếp.",
    "Nhận ra lời nửa trực tiếp trong một đoạn truyện và nêu được tác dụng của nó.",
  ],
  blocks: [
    { type: "heading", text: "Ba loại lời trong truyện" },
    {
      type: "list",
      items: [
        "Lời người kể chuyện: phần kể, tả, giới thiệu, bình luận. Đây là phần lớn nhất của văn bản truyện.",
        "Lời nhân vật: lời nhân vật nói ra (đối thoại với người khác, độc thoại một mình) hoặc nghĩ thành lời. Thường đặt sau dấu hai chấm, trong ngoặc kép hoặc sau gạch đầu dòng; có thể kèm từ dẫn như “nói”, “nghĩ”, “bảo”.",
        "Lời nửa trực tiếp: lời của người kể, nhưng mang giọng điệu, cách nghĩ, cách nói của nhân vật. Không có dấu ngoặc kép, không có từ dẫn, nằm lẫn trong lời kể.",
      ],
    },
    {
      type: "key",
      title: "Mẹo nhận ra lời nửa trực tiếp",
      text: "Câu không có ngoặc kép, vẫn gọi nhân vật bằng ngôi thứ ba (hắn, chị, anh ta), nhưng đọc lên lại thấy giọng của nhân vật: câu hỏi tự vấn, câu cảm thán, từ ngữ suồng sã hoặc ý nghĩ riêng mà người kể khách quan sẽ không nói.",
    },
    {
      type: "text",
      text: "Đọc đoạn truyện sau, viết cho bài học này:\n“Chị Hoà bưng thúng rau ra chợ từ lúc gà gáy. Đến trưa vẫn còn già nửa thúng. Chị ngồi nhìn dòng người qua lại. Rau tươi thế này mà chẳng ai mua. Mai thằng Tí đóng tiền học rồi, biết lấy đâu ra? Một bà mặc áo dài tím dừng lại, hỏi: “Rau bao nhiêu một mớ hả chị?””",
    },
    {
      type: "example",
      q: "Câu hỏi: “Xác định lời người kể, lời nhân vật và lời nửa trực tiếp trong đoạn truyện.”",
      steps: [
        "Ba câu đầu kể việc chị Hoà làm, giọng khách quan: lời người kể chuyện.",
        "“Rau tươi thế này mà chẳng ai mua. Mai thằng Tí đóng tiền học rồi, biết lấy đâu ra?”: không có ngoặc kép, không có “chị nghĩ”, nhưng cách gọi “thằng Tí”, câu hỏi lo âu là của chị Hoà. Đó là lời nửa trực tiếp.",
        "“Rau bao nhiêu một mớ hả chị?” đặt trong ngoặc kép, sau từ “hỏi”: lời nhân vật (lời đối thoại của bà mặc áo dài tím).",
        "Trả lời theo ba ý, mỗi ý dẫn đúng câu văn.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Nêu tác dụng của lời nửa trực tiếp trong đoạn truyện trên.”",
      steps: [
        "Lời nửa trực tiếp đưa người đọc vào thẳng trong đầu chị Hoà mà không cắt mạch kể.",
        "Người đọc nghe được nỗi lo cụ thể của chị (rau ế, tiền học của con), thấy chị như một người thật.",
        "Giọng người kể và giọng nhân vật hoà vào nhau, cho thấy người kể thấu hiểu, đồng cảm với nhân vật.",
        "Trả lời gọn: lời nửa trực tiếp giúp khắc hoạ nội tâm chị Hoà chân thực, gần gũi, đồng thời thể hiện sự cảm thông của người kể.",
      ],
    },
    {
      type: "text",
      text: "Nhiều nhà văn hiện đại dùng lời nửa trực tiếp rất tài, tiêu biểu là Nam Cao: người đọc thường không biết đâu là lời người kể, đâu là ý nghĩ của nhân vật, vì hai giọng ấy đan vào nhau.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Lời nửa trực tiếp là gì?",
      options: [
        "Lời nhân vật đặt trong ngoặc kép",
        "Lời của người kể nhưng mang giọng điệu, suy nghĩ của nhân vật",
        "Lời tác giả viết ở lời tựa cuốn sách",
        "Lời hai nhân vật nói với nhau",
      ],
      answer: 1,
      explain: "Lời nửa trực tiếp vẫn là lời người kể (không ngoặc kép, không từ dẫn) nhưng nhuốm giọng và cách nghĩ của nhân vật.",
    },
    {
      kind: "choice",
      q: "Câu nào là lời nửa trực tiếp?",
      options: [
        "Anh Tư nói: “Năm nay lúa được mùa rồi.”",
        "Anh Tư ra đồng từ sáng sớm.",
        "Anh Tư nhìn ruộng lúa. Chà, năm nay mà không được mùa thì còn trông vào đâu nữa!",
        "– Năm nay được mùa, anh nhỉ?",
      ],
      answer: 2,
      explain: "Câu “Chà, năm nay mà không được mùa…” không có ngoặc kép, không có từ dẫn, nhưng là giọng cảm thán của anh Tư: lời nửa trực tiếp.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về lời trong truyện.",
      statements: [
        { text: "Lời nhân vật có thể là đối thoại hoặc độc thoại.", answer: true, explain: "Nhân vật nói với người khác (đối thoại) hoặc nói với chính mình (độc thoại)." },
        { text: "Lời nửa trực tiếp luôn được đặt trong dấu ngoặc kép.", answer: false, explain: "Chính vì không có ngoặc kép, không có từ dẫn nên nó mới là “nửa” trực tiếp." },
        { text: "Lời nửa trực tiếp giúp người đọc đi vào nội tâm nhân vật mà không làm đứt mạch kể.", answer: true, explain: "Ý nghĩ nhân vật được lồng vào lời kể một cách tự nhiên." },
        { text: "Câu “Chị Hoà bưng thúng rau ra chợ từ lúc gà gáy.” là lời nửa trực tiếp.", answer: false, explain: "Đó là lời người kể khách quan, kể việc chị làm, không mang giọng riêng của chị." },
      ],
    },
    {
      kind: "choice",
      q: "Vì sao truyện hiện đại hay dùng lời nửa trực tiếp?",
      options: [
        "Để thể hiện nội tâm nhân vật sâu sắc và cho thấy sự đồng cảm của người kể với nhân vật",
        "Để tiết kiệm dấu câu",
        "Để người đọc không biết ai là nhân vật chính",
        "Vì truyện hiện đại không được có đối thoại",
      ],
      answer: 0,
      explain: "Lời nửa trực tiếp hoà giọng người kể với giọng nhân vật, mở ra thế giới bên trong nhân vật một cách tự nhiên.",
    },
  ],
};

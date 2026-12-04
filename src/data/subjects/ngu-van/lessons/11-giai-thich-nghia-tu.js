// Lớp 11, chương 8: các cách giải thích nghĩa của từ. Định dạng bài học: src/data/README.md.
export default {
  title: "Các cách giải thích nghĩa của từ",
  goals: [
    "Biết bốn cách giải thích nghĩa của từ và chọn được cách phù hợp.",
    "Giải thích được nghĩa của một từ Hán Việt bằng cách tách nghĩa từng yếu tố.",
    "Giải thích được nghĩa của từ trong ngữ cảnh của văn bản.",
  ],
  blocks: [
    { type: "heading", text: "Bốn cách giải thích nghĩa của từ" },
    {
      type: "list",
      items: [
        "Nêu nội dung khái niệm mà từ biểu thị. Ví dụ: “ao” là chỗ đào sâu xuống đất để giữ nước, thường ở gần nhà.",
        "Dùng từ đồng nghĩa hoặc trái nghĩa. Ví dụ: “cần mẫn” là chăm chỉ, siêng năng; “cẩu thả” là trái với cẩn thận.",
        "Phân tích nghĩa của từng yếu tố tạo nên từ, nhất là với từ Hán Việt. Ví dụ: “đoạn trường” gồm “đoạn” (cắt đứt) và “trường” (ruột): đứt ruột, chỉ nỗi đau đớn tột cùng.",
        "Dựa vào ngữ cảnh: đặt từ vào câu, đoạn văn để tìm nghĩa cụ thể của nó trong văn bản (nghĩa này có thể khác nghĩa trong từ điển).",
      ],
    },
    {
      type: "key",
      title: "Câu hỏi đọc hiểu “giải thích nghĩa của từ”",
      text: "Đề hỏi “Giải thích nghĩa của từ X trong câu…” thì đừng chỉ chép nghĩa từ điển. Hãy nói nghĩa gốc (nếu cần, tách từng yếu tố), rồi nói nghĩa của từ trong câu ấy, cuối cùng nói từ ấy gợi thêm điều gì (sắc thái, cảm xúc).",
    },
    {
      type: "example",
      q: "Câu hỏi: “Giải thích nghĩa của từ “bạc mệnh” trong cụm “người tài hoa bạc mệnh”.”",
      steps: [
        "Đây là từ Hán Việt, tách từng yếu tố: “bạc” là mỏng, “mệnh” là số phận.",
        "Ghép lại: số phận mỏng manh, không may, thường chịu nhiều đau khổ hoặc chết sớm.",
        "Trong cụm “người tài hoa bạc mệnh”: người có tài năng, nhan sắc mà cuộc đời bất hạnh.",
        "Sắc thái: từ mang giọng thương cảm, gợi sự trớ trêu giữa tài năng và số phận.",
      ],
    },
    {
      type: "text",
      text: "Đọc câu văn sau, viết cho bài học này:\n“Bao năm xa quê, mỗi lần nghe ai nói giọng miền Trung, lòng tôi lại chùng xuống.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Giải thích nghĩa của từ “chùng xuống” trong câu văn trên.”",
      steps: [
        "Nghĩa gốc: “chùng” là không căng (dây chùng), “chùng xuống” là trùng xuống, không còn căng.",
        "Trong câu, từ được dùng cho “lòng”: lòng không căng mà trùng xuống, tức là cảm xúc lắng lại, buồn và bồi hồi.",
        "Ngữ cảnh: người xa quê nghe giọng quê. Vậy “chùng xuống” là nỗi nhớ quê dâng lên, khiến lòng lặng đi, xúc động.",
        "Trả lời: “chùng xuống” chỉ trạng thái lòng lắng lại, bồi hồi, buồn nhớ khi nghe giọng nói gợi quê hương.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Giải thích “dũng cảm là gan dạ, can đảm” là dùng cách nào?",
      options: [
        "Phân tích nghĩa từng yếu tố",
        "Dùng từ trái nghĩa",
        "Dựa vào ngữ cảnh",
        "Dùng từ đồng nghĩa",
      ],
      answer: 3,
      explain: "“Gan dạ”, “can đảm” là những từ đồng nghĩa với “dũng cảm”.",
    },
    {
      kind: "choice",
      q: "Từ Hán Việt “thiên nhiên” nên giải thích theo cách tách yếu tố như thế nào?",
      options: [
        "“thiên” là trời, “nhiên” là như thế: cái vốn có sẵn, tự nhiên như trời đất sinh ra, không do con người tạo nên",
        "“thiên” là nghìn, “nhiên” là năm: nghìn năm",
        "“thiên” là thiên thần, “nhiên” là đốt cháy",
        "Không thể tách nghĩa từ này",
      ],
      answer: 0,
      explain: "“Thiên” (trời) và “nhiên” (như vậy) ghép lại chỉ những gì vốn có, tự nhiên mà có, không do con người làm ra.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về cách giải thích nghĩa của từ.",
      statements: [
        { text: "Nghĩa của từ trong một văn bản cụ thể có thể khác với nghĩa ghi trong từ điển.", answer: true, explain: "Ngữ cảnh có thể làm từ mang nghĩa chuyển, nghĩa bóng hoặc sắc thái riêng." },
        { text: "“Đoạn trường” nghĩa là con đường dài.", answer: false, explain: "“Đoạn” là cắt đứt, “trường” là ruột: đứt ruột, đau đớn tột cùng." },
        { text: "Giải thích “trung thực” là “trái với gian dối” là cách dùng từ trái nghĩa.", answer: true, explain: "Nêu từ có nghĩa ngược lại để làm rõ nghĩa của từ cần giải thích." },
        { text: "Khi đề hỏi nghĩa của từ trong câu, chỉ cần chép nguyên nghĩa từ điển là đủ.", answer: false, explain: "Cần nói nghĩa của từ trong câu ấy và sắc thái nó gợi ra." },
      ],
    },
    {
      kind: "choice",
      q: "Trong câu (viết cho bài học này) “Cả lớp im phăng phắc khi cô bước vào.”, từ “phăng phắc” có nghĩa là gì?",
      options: [
        "Ồn ào, náo nhiệt",
        "Hơi ồn một chút",
        "Hoàn toàn im lặng, không một tiếng động",
        "Vui vẻ, hớn hở",
      ],
      answer: 2,
      explain: "“Phăng phắc” đi với “im”, chỉ sự im lặng tuyệt đối; trong câu, nó cho thấy cả lớp đang chú ý, nghiêm túc.",
    },
  ],
};

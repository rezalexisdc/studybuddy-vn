// Lớp 11, chương 7: văn bản nghị luận, cấu trúc lập luận và các yếu tố bổ trợ. Định dạng bài học: src/data/README.md.
export default {
  title: "Văn bản nghị luận: cấu trúc lập luận và các yếu tố bổ trợ",
  goals: [
    "Vẽ lại được cấu trúc lập luận của một văn bản nghị luận: luận đề, luận điểm, lí lẽ, bằng chứng.",
    "Nhận ra các yếu tố bổ trợ (tự sự, miêu tả, biểu cảm) và nêu được tác dụng của chúng.",
    "Xác định mục đích, quan điểm của người viết.",
  ],
  blocks: [
    { type: "heading", text: "Cấu trúc lập luận" },
    {
      type: "text",
      text: "Mỗi văn bản nghị luận được xây như một cái cây. Gốc là luận đề (vấn đề chính, ý kiến bao trùm). Các cành lớn là luận điểm (những ý kiến bộ phận làm sáng tỏ luận đề). Lá trên mỗi cành là lí lẽ (giải thích, suy luận) và bằng chứng (số liệu, sự việc, ví dụ, trích dẫn).",
    },
    {
      type: "key",
      title: "Cách vẽ sơ đồ lập luận",
      text: "1. Tìm luận đề: thường ở nhan đề, mở bài hoặc câu kết.\n2. Tìm các luận điểm: thường là câu chủ đề của mỗi đoạn.\n3. Dưới mỗi luận điểm, tách riêng lí lẽ (câu giải thích, suy luận) và bằng chứng (sự việc, con số cụ thể).\n4. Xem các luận điểm nối nhau thế nào: song song, tăng tiến, nhân quả, hay đối lập (nêu ý kiến trái chiều rồi phản bác).",
    },
    { type: "heading", text: "Các yếu tố bổ trợ" },
    {
      type: "list",
      items: [
        "Tự sự: kể một câu chuyện, một sự việc làm bằng chứng, giúp lí lẽ gần gũi, dễ tin.",
        "Miêu tả: vẽ ra một cảnh, một hình ảnh cụ thể để người đọc hình dung rõ vấn đề.",
        "Biểu cảm: bày tỏ cảm xúc của người viết (lo lắng, phẫn nộ, tin tưởng), tác động vào tình cảm người đọc.",
        "Các yếu tố này phục vụ lập luận, không thay thế lập luận. Văn bản vẫn là nghị luận vì mục đích chính là thuyết phục.",
      ],
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau, viết cho bài học này:\n“(1) Đọc sách giấy vẫn cần thiết trong thời đại số. (2) Màn hình khiến ta đọc lướt, mắt nhảy từ dòng này sang dòng khác, còn trang giấy giữ ta lại với từng câu chữ. (3) Nhiều khảo sát về thói quen đọc cho thấy người đọc trên giấy thường nhớ nội dung lâu hơn người đọc trên màn hình. (4) Tôi vẫn nhớ tối mùa đông năm lớp 6, ngồi dưới ánh đèn bàn đọc hết cuốn truyện mượn của thư viện, nghe tiếng gió lùa qua khe cửa mà không muốn dừng. (5) Có lẽ chẳng thiết bị nào thay được cảm giác lật trang ấy.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra luận điểm, lí lẽ, bằng chứng và yếu tố bổ trợ trong đoạn văn.”",
      steps: [
        "Luận điểm: câu (1), “Đọc sách giấy vẫn cần thiết trong thời đại số.”",
        "Lí lẽ: câu (2), giải thích sự khác nhau giữa đọc trên màn hình và trên giấy.",
        "Bằng chứng: câu (3), kết quả khảo sát về khả năng ghi nhớ.",
        "Yếu tố bổ trợ: câu (4) kể một kỉ niệm (tự sự) có tả cảnh “ánh đèn bàn”, “gió lùa qua khe cửa” (miêu tả); câu (5) bày tỏ cảm xúc (biểu cảm).",
        "Tác dụng của yếu tố bổ trợ: làm lập luận gần gũi, có hơi ấm trải nghiệm cá nhân, dễ chạm vào cảm xúc người đọc hơn là chỉ có lí lẽ.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Bằng chứng ở câu (3) đã đủ sức thuyết phục chưa? Vì sao?”",
      steps: [
        "Bằng chứng tốt phải cụ thể, có nguồn, liên quan trực tiếp tới luận điểm.",
        "Câu (3) liên quan đến luận điểm, nhưng chỉ nói chung “nhiều khảo sát”, không nêu khảo sát nào, ở đâu, kết quả bao nhiêu.",
        "Đánh giá: bằng chứng phù hợp nhưng còn chung chung; nếu nêu cụ thể nguồn và số liệu thì sức thuyết phục sẽ mạnh hơn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trong văn bản nghị luận, ý kiến bao trùm, vấn đề chính được bàn luận gọi là gì?",
      options: ["Luận điểm", "Bằng chứng", "Lí lẽ", "Luận đề"],
      answer: 3,
      explain: "Luận đề là vấn đề chính của cả văn bản; luận điểm là các ý kiến bộ phận làm sáng tỏ luận đề.",
    },
    {
      kind: "choice",
      q: "Trong đoạn văn về đọc sách giấy, câu (4) kể kỉ niệm năm lớp 6 đóng vai trò gì?",
      options: [
        "Là luận đề của đoạn văn",
        "Là yếu tố tự sự, miêu tả bổ trợ, làm lập luận gần gũi và giàu cảm xúc",
        "Là câu lạc đề, nên bỏ đi",
        "Là bằng chứng bằng số liệu",
      ],
      answer: 1,
      explain: "Câu (4) kể và tả một trải nghiệm riêng, bổ trợ cho lập luận chứ không phải luận đề hay số liệu.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về văn bản nghị luận.",
      statements: [
        { text: "Có yếu tố tự sự thì văn bản không còn là văn bản nghị luận.", answer: false, explain: "Tự sự chỉ là yếu tố bổ trợ; mục đích chính vẫn là thuyết phục nên văn bản vẫn là nghị luận." },
        { text: "Lí lẽ là những câu giải thích, suy luận để làm rõ luận điểm.", answer: true, explain: "Lí lẽ trả lời câu hỏi “vì sao”, còn bằng chứng là sự việc, số liệu cụ thể." },
        { text: "Bằng chứng càng cụ thể, có nguồn rõ ràng thì càng có sức thuyết phục.", answer: true, explain: "Người đọc có thể kiểm chứng, nên tin hơn." },
        { text: "Luận điểm của mỗi đoạn thường nằm ở câu chủ đề.", answer: true, explain: "Câu chủ đề (thường ở đầu hoặc cuối đoạn) nêu ý chính của đoạn, tức là luận điểm." },
      ],
    },
    {
      kind: "choice",
      q: "Câu “Có lẽ chẳng thiết bị nào thay được cảm giác lật trang ấy.” thể hiện điều gì về người viết?",
      options: [
        "Tình cảm gắn bó, trân trọng với sách giấy",
        "Sự ghét bỏ mọi thiết bị điện tử",
        "Mong muốn bán sách giấy",
        "Sự nghi ngờ chính luận điểm của mình",
      ],
      answer: 0,
      explain: "Đây là câu biểu cảm, cho thấy thái độ yêu quý sách giấy; chữ “có lẽ” làm giọng văn mềm, không cực đoan.",
    },
  ],
};

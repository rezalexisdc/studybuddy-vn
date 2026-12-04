// Ôn thi tốt nghiệp, chặng 2: đọc hiểu văn bản nghị luận. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc hiểu văn bản nghị luận",
  goals: [
    "Tìm ra luận đề, luận điểm, lí lẽ, bằng chứng của một văn bản nghị luận.",
    "Nhận xét được cách lập luận và thái độ của người viết.",
    "Nêu và bảo vệ được ý kiến riêng khi được hỏi có đồng tình hay không.",
  ],
  blocks: [
    { type: "heading", text: "Bộ khung của văn bản nghị luận" },
    {
      type: "list",
      items: [
        "Luận đề: vấn đề chính cả văn bản bàn tới. Thường nằm ở nhan đề, câu mở đầu hoặc câu kết.",
        "Luận điểm: các ý lớn triển khai luận đề. Thường là câu đầu mỗi đoạn.",
        "Lí lẽ: những lời giải thích, phân tích vì sao luận điểm đúng.",
        "Bằng chứng (dẫn chứng): sự việc, con người, số liệu, câu nói cụ thể dùng để chứng minh.",
      ],
    },
    {
      type: "key",
      title: "Mẹo tìm luận đề",
      text: "Thử tóm cả văn bản trong một câu: “Văn bản bàn về… và cho rằng…”. Vế “bàn về” là vấn đề; vế “cho rằng” là quan điểm của người viết.",
    },
    { type: "heading", text: "Các câu hỏi hay gặp" },
    {
      type: "list",
      items: [
        "Xác định luận đề, luận điểm của một đoạn; chỉ ra một bằng chứng.",
        "Mối quan hệ giữa luận đề, luận điểm, lí lẽ, bằng chứng.",
        "Nêu tác dụng của một bằng chứng hay của một biện pháp tu từ trong văn nghị luận (thường là để tăng sức thuyết phục).",
        "Nhận xét về thái độ, quan điểm người viết; cách mở đầu, kết thúc vấn đề.",
        "Anh/Chị có đồng tình với ý kiến… không? Vì sao?",
      ],
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau, viết cho bài học này:\n“Người ta hay nói thất bại là mẹ thành công. Nhưng thất bại chỉ sinh ra thành công khi ta chịu nhìn thẳng vào nó. Một học sinh thi trượt mà chỉ đổ lỗi cho đề khó sẽ trượt lần nữa; một học sinh ngồi xem lại từng câu sai sẽ biết mình yếu ở đâu. Thất bại không tự dạy ai điều gì. Chính ta phải học từ nó.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Xác định luận điểm của đoạn văn và chỉ ra bằng chứng được dùng.”",
      steps: [
        "Tóm đoạn văn: đoạn bàn về thất bại và cho rằng thất bại chỉ có ích khi ta chịu học từ nó.",
        "Luận điểm nằm ở câu thứ hai: “thất bại chỉ sinh ra thành công khi ta chịu nhìn thẳng vào nó.”",
        "Bằng chứng: hai học sinh thi trượt, một người đổ lỗi cho đề, một người xem lại từng câu sai.",
        "Nhận xét thêm nếu đề hỏi: bằng chứng là một cặp đối lập gần gũi với học sinh, làm luận điểm dễ hiểu, dễ tin.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Anh/Chị có đồng tình với ý kiến “Thất bại không tự dạy ai điều gì” không? Vì sao?”",
      steps: [
        "Chọn thái độ rõ ràng ở câu đầu. Ví dụ: đồng tình.",
        "Lí giải: bài học không nằm sẵn trong thất bại; nếu ta né tránh, đổ lỗi thì lần sau vẫn mắc lại lỗi cũ.",
        "Lí giải thêm hoặc nêu ví dụ của chính mình: một lần làm sai, phải ngồi xem lại mới biết vì sao sai.",
        "Câu kết: vì vậy mỗi lần vấp ngã tôi cần tự hỏi mình đã sai ở đâu, thay vì chỉ buồn hay đổ lỗi.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Luận đề của văn bản nghị luận là gì?",
      options: [
        "Vấn đề chính được bàn luận trong toàn văn bản",
        "Một câu chuyện minh hoạ",
        "Lời kết của văn bản",
        "Một số liệu thống kê",
      ],
      answer: 0,
      explain: "Luận đề là vấn đề trung tâm. Các luận điểm triển khai luận đề; lí lẽ và bằng chứng làm sáng tỏ luận điểm.",
    },
    {
      kind: "choice",
      q: "Trong đoạn văn về thất bại, câu “Người ta hay nói thất bại là mẹ thành công.” có vai trò gì?",
      options: [
        "Là bằng chứng chính của đoạn văn",
        "Dẫn một câu nói quen thuộc để mở vấn đề, rồi người viết nói rõ hơn quan điểm của mình",
        "Là kết luận của đoạn văn",
        "Phản bác hoàn toàn ý của người viết",
      ],
      answer: 1,
      explain: "Câu tục ngữ quen thuộc mở vấn đề; chữ “Nhưng” ở câu sau cho thấy người viết bổ sung, làm rõ: thất bại chỉ có ích khi ta học từ nó.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đoạn văn bàn về thất bại.",
      statements: [
        { text: "Người viết phủ nhận hoàn toàn câu “thất bại là mẹ thành công”.", answer: false, explain: "Người viết không bác bỏ, mà nói thêm điều kiện: phải nhìn thẳng vào thất bại." },
        { text: "Hai học sinh thi trượt là hai bằng chứng đối lập.", answer: true, explain: "Một người đổ lỗi, một người xem lại câu sai; sự đối lập làm luận điểm rõ hơn." },
        { text: "Câu cuối “Chính ta phải học từ nó.” khẳng định vai trò chủ động của con người.", answer: true, explain: "Từ “chính” nhấn mạnh rằng bài học đến từ sự chủ động của ta." },
        { text: "Đoạn văn chủ yếu dùng phương thức miêu tả.", answer: false, explain: "Phương thức chính là nghị luận: nêu ý kiến, lí lẽ, bằng chứng." },
      ],
    },
    {
      kind: "choice",
      q: "Trả lời câu “Anh/Chị có đồng tình với ý kiến của tác giả không?”, cách nào KHÔNG nên làm?",
      options: [
        "Nêu rõ đồng tình, không đồng tình hay đồng tình một phần ngay câu đầu",
        "Lí giải bằng lí lẽ và ví dụ cụ thể",
        "Trả lời “có” rồi chép lại nguyên văn đoạn văn",
        "Liên hệ với bản thân bằng một việc làm cụ thể",
      ],
      answer: 2,
      explain: "Chép lại văn bản không chứng tỏ suy nghĩ của bạn. Câu vận dụng cần ý kiến riêng và lí giải.",
    },
  ],
};

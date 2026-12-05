// Lớp 12, chương 8: tôn trọng quyền sở hữu trí tuệ và tránh đạo văn. Định dạng bài học: src/data/README.md.
export default {
  title: "Tôn trọng quyền sở hữu trí tuệ và tránh đạo văn",
  goals: [
    "Hiểu quyền tác giả và thế nào là đạo văn.",
    "Biết trích dẫn, ghi nguồn, diễn đạt lại bằng lời mình cho đúng cách.",
  ],
  blocks: [
    { type: "heading", text: "Quyền tác giả và đạo văn" },
    {
      type: "text",
      text: "Một bài viết, bài thơ, bức ảnh, bài hát là sản phẩm trí tuệ của người làm ra nó. Người ấy có quyền tác giả, được pháp luật bảo vệ (ở Việt Nam là Luật Sở hữu trí tuệ). Dùng sản phẩm của người khác không phải lúc nào cũng sai, nhưng phải dùng đúng cách và ghi rõ nguồn.",
    },
    {
      type: "key",
      title: "Đạo văn là gì?",
      text: "Đạo văn là lấy câu chữ, ý tưởng, kết quả của người khác rồi trình bày như của mình, không ghi nguồn. Các dạng hay gặp: chép nguyên văn không ghi nguồn; chép rồi đổi vài từ cho khác đi; ghép nhiều đoạn chép từ nhiều nơi; nhờ người khác hoặc công cụ viết hộ rồi nộp như bài mình làm.",
    },
    { type: "heading", text: "Ba cách dùng ý của người khác cho đúng" },
    {
      type: "list",
      items: [
        "Trích dẫn trực tiếp: giữ nguyên văn, đặt trong ngoặc kép, ghi tên tác giả, tên tác phẩm (và năm, trang nếu có). Dùng khi câu chữ gốc thật sự đặc sắc.",
        "Diễn đạt lại (trích dẫn gián tiếp): viết ý của người khác bằng lời của mình, không cần ngoặc kép, nhưng vẫn ghi nguồn. Ví dụ: “Theo tác giả A, …”.",
        "Tóm tắt: rút gọn ý chính của cả một đoạn, một bài; vẫn ghi nguồn.",
        "Cuối bài báo cáo, nghiên cứu: lập danh mục tài liệu tham khảo, ghi đủ tác giả, tên tài liệu, nơi xuất bản hoặc đường dẫn, năm.",
      ],
    },
    {
      type: "text",
      text: "Ví dụ, viết cho bài học này. Câu gốc trong một bài báo của tác giả Trần Văn B (giả định): “Thói quen đọc được hình thành từ rất sớm, khi trẻ được nghe cha mẹ đọc truyện mỗi tối.”",
    },
    {
      type: "example",
      q: "Ba bạn dùng câu trên trong bài viết. Bài nào đúng, bài nào đạo văn?",
      steps: [
        "Bạn 1 viết: “Thói quen đọc được hình thành từ rất sớm, khi trẻ được nghe cha mẹ đọc truyện mỗi tối.” Không ngoặc kép, không nguồn: đạo văn.",
        "Bạn 2 viết: “Thói quen đọc hình thành rất sớm, lúc trẻ được bố mẹ đọc truyện cho nghe hằng tối.” Chỉ đổi vài từ, không nguồn: vẫn là đạo văn.",
        "Bạn 3 viết: “Tác giả Trần Văn B cho rằng trẻ nhỏ được nghe đọc truyện mỗi tối sẽ sớm có thói quen đọc.” Diễn đạt lại bằng lời mình và ghi tên tác giả: đúng.",
        "Rút ra: đổi từ không thay được việc ghi nguồn. Cứ dùng ý của người khác là phải nói rõ của ai.",
      ],
    },
    {
      type: "key",
      title: "Vì sao phải tránh đạo văn?",
      text: "Đạo văn là không trung thực, xâm phạm quyền của người khác, có thể bị xử lí theo quy định. Với chính bạn, đạo văn làm mất cơ hội tự học, tự nghĩ, và làm mất niềm tin của thầy cô, bạn bè. Ghi nguồn rõ ràng còn làm bài viết của bạn đáng tin hơn.",
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trường hợp nào là đạo văn?",
      options: [
        "Chép một đoạn trên mạng vào bài, đổi vài từ rồi nộp như bài của mình",
        "Trích một câu thơ trong ngoặc kép, ghi rõ tác giả và tác phẩm",
        "Tóm tắt ý của một bài báo và ghi “Theo báo X, số ra ngày…”",
        "Lập danh mục tài liệu tham khảo ở cuối bài báo cáo",
      ],
      answer: 0,
      explain: "Đổi vài từ mà không ghi nguồn vẫn là chiếm ý của người khác làm của mình.",
    },
    {
      kind: "choice",
      q: "Khi diễn đạt lại ý của người khác bằng lời của mình, cần làm gì?",
      options: [
        "Đặt cả đoạn trong ngoặc kép",
        "Không cần làm gì vì đã là lời của mình",
        "Vẫn phải ghi rõ nguồn của ý đó",
        "Thêm thật nhiều từ mới cho khác bản gốc",
      ],
      answer: 2,
      explain: "Câu chữ là của bạn nhưng ý là của người khác, nên vẫn phải ghi nguồn.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về quyền sở hữu trí tuệ.",
      statements: [
        { text: "Trích dẫn trực tiếp cần giữ nguyên văn và đặt trong ngoặc kép.", answer: true, explain: "Ngoặc kép cho người đọc biết đó là lời gốc của người khác." },
        { text: "Thông tin đã đăng trên mạng thì ai cũng được dùng tự do, không cần ghi nguồn.", answer: false, explain: "Nội dung trên mạng vẫn có tác giả; dùng phải ghi nguồn." },
        { text: "Nộp bài do người khác viết hộ như bài của mình là hành vi không trung thực.", answer: true, explain: "Đây là một dạng đạo văn: trình bày sản phẩm của người khác như của mình." },
        { text: "Ghi nguồn làm bài viết kém giá trị vì cho thấy mình không tự nghĩ ra.", answer: false, explain: "Ngược lại, ghi nguồn làm bài viết đáng tin hơn và thể hiện sự trung thực." },
      ],
    },
    {
      kind: "choice",
      q: "Danh mục tài liệu tham khảo ở cuối bài báo cáo nên ghi những gì cho mỗi tài liệu?",
      options: [
        "Chỉ cần ghi “trên mạng”",
        "Chỉ ghi tên người đã gửi tài liệu cho mình",
        "Ghi cảm nghĩ về tài liệu",
        "Tác giả, tên tài liệu, nơi xuất bản hoặc đường dẫn, năm",
      ],
      answer: 3,
      explain: "Đủ các thông tin này thì người đọc mới tìm lại và kiểm chứng được tài liệu.",
    },
  ],
};

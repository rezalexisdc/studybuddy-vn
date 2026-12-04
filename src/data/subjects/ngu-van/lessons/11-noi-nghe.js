// Lớp 11, chương 10: giới thiệu tác phẩm, tranh luận và nghe để đánh giá. Định dạng bài học: src/data/README.md.
export default {
  title: "Giới thiệu tác phẩm, tranh luận và nghe để đánh giá",
  goals: [
    "Giới thiệu được một tác phẩm văn học hoặc nghệ thuật trước lớp một cách rõ ràng, hấp dẫn.",
    "Tham gia tranh luận: nêu ý kiến có lí lẽ, bằng chứng và phản bác một cách tôn trọng.",
    "Nghe và đánh giá được nội dung, cách lập luận, cách trình bày của người nói.",
  ],
  blocks: [
    { type: "heading", text: "Giới thiệu một tác phẩm" },
    {
      type: "key",
      title: "Khung bài nói 3 phút",
      text: "Mở đầu: chào, nêu tên tác phẩm, tác giả, và một câu “móc” gây tò mò.\nNội dung chính: tác phẩm nói về điều gì (tóm tắt ngắn); một hai điểm đặc sắc nhất, mỗi điểm có ví dụ cụ thể (một câu thơ, một cảnh phim).\nKết thúc: vì sao bạn muốn mọi người đọc/xem; cảm ơn và mời đặt câu hỏi.",
    },
    {
      type: "list",
      items: [
        "Nói, đừng đọc: chuẩn bị ý chính trên giấy nhỏ, nhìn người nghe.",
        "Giọng rõ, tốc độ vừa phải, ngừng ngắt sau ý quan trọng.",
        "Có thể dùng phương tiện hỗ trợ: ảnh bìa sách, một đoạn nhạc ngắn, trang chiếu có ít chữ.",
      ],
    },
    { type: "heading", text: "Tranh luận" },
    {
      type: "list",
      items: [
        "Nêu rõ quan điểm của mình ngay đầu lượt nói.",
        "Mỗi ý có lí lẽ và bằng chứng; tránh nói “ai cũng biết”, “chắc chắn là”.",
        "Khi phản bác, nhắc lại chính xác ý của bạn trước (“Bạn Minh cho rằng…”), rồi chỉ ra chỗ chưa thuyết phục. Phản bác ý kiến, không chê người.",
        "Biết thừa nhận điểm đúng của đối phương; điều đó làm bạn đáng tin hơn.",
      ],
    },
    {
      type: "key",
      title: "Nghe để đánh giá",
      text: "Nghe nội dung: ý chính là gì, có đủ lí lẽ, bằng chứng không, bằng chứng có đáng tin không.\nNghe lập luận: các ý có liên kết không, có chỗ nào khái quát vội vàng hay lạc đề không.\nNghe cách nói: giọng, tốc độ, ánh mắt, cử chỉ, cách dùng phương tiện hỗ trợ.\nGhi chép ngắn để góp ý: một điểm mạnh, một điểm cần cải thiện, kèm ví dụ.",
    },
    {
      type: "example",
      q: "Tình huống (viết cho bài học này): trong buổi tranh luận “Có nên chuyển tác phẩm văn học thành phim?”, bạn An nói: “Chuyển thành phim là phá hỏng tác phẩm, vì phim nào cũng làm người ta lười đọc sách.” Hãy phản bác một cách tôn trọng.",
      steps: [
        "Nhắc lại ý của bạn: “An cho rằng chuyển thể làm hỏng tác phẩm và khiến người ta lười đọc.”",
        "Thừa nhận phần đúng: có những bộ phim chuyển thể cắt bớt nhiều, làm mất chiều sâu của nguyên tác.",
        "Chỉ ra chỗ chưa thuyết phục: “phim nào cũng” là khái quát vội vàng. Nhiều người xem phim xong mới tìm đọc tác phẩm gốc.",
        "Nêu quan điểm của mình: phim và sách là hai loại hình khác nhau; một bộ phim tốt có thể đưa tác phẩm đến với nhiều người hơn.",
        "Kết lại nhẹ nhàng: “Mình nghĩ vấn đề không phải là có nên chuyển thể, mà là chuyển thể thế nào cho xứng với tác phẩm.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Khi phản bác ý kiến của bạn trong tranh luận, cách nào phù hợp nhất?",
      options: [
        "Ngắt lời bạn và nói to hơn",
        "Chê bạn không đọc sách nên không hiểu",
        "Nhắc lại chính xác ý của bạn, thừa nhận phần đúng, rồi chỉ ra chỗ chưa thuyết phục bằng lí lẽ, bằng chứng",
        "Im lặng rồi nói chuyện khác",
      ],
      answer: 2,
      explain: "Phản bác ý kiến chứ không công kích con người; nhắc lại đúng ý bạn cho thấy bạn đã lắng nghe.",
    },
    {
      kind: "choice",
      q: "Câu nói “Phim nào cũng làm người ta lười đọc sách” mắc lỗi lập luận gì?",
      options: ["Lạc đề hoàn toàn", "Không có lỗi", "Dùng quá nhiều số liệu", "Khái quát vội vàng"],
      answer: 3,
      explain: "Từ “phim nào cũng” biến một số trường hợp thành quy luật chung mà không có bằng chứng.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài nói giới thiệu tác phẩm.",
      statements: [
        { text: "Nên cầm giấy đọc nguyên văn bài đã viết để không bị quên.", answer: false, explain: "Đọc nguyên văn làm mất giao tiếp với người nghe; chỉ nên ghi ý chính." },
        { text: "Mỗi điểm đặc sắc nên có một ví dụ cụ thể từ tác phẩm.", answer: true, explain: "Ví dụ cụ thể làm nhận xét có căn cứ và dễ nhớ." },
        { text: "Trang chiếu hỗ trợ nên có thật nhiều chữ để người nghe đọc theo.", answer: false, explain: "Trang chiếu nhiều chữ làm người nghe đọc thay vì nghe; nên ít chữ, nhiều hình." },
        { text: "Mời người nghe đặt câu hỏi ở cuối bài nói là cách kết thúc phù hợp.", answer: true, explain: "Tạo sự tương tác và cho người nói cơ hội làm rõ thêm." },
      ],
    },
    {
      kind: "choice",
      q: "Khi nghe để góp ý cho bạn, ghi chép thế nào là hữu ích nhất?",
      options: [
        "Một điểm mạnh và một điểm cần cải thiện, mỗi điểm kèm ví dụ cụ thể",
        "Chỉ ghi “bài nói hay”",
        "Ghi lại toàn bộ lời bạn nói",
        "Không cần ghi, nghe xong là nhớ",
      ],
      answer: 0,
      explain: "Góp ý cụ thể, cân bằng giúp người nói biết mình nên giữ gì và sửa gì.",
    },
  ],
};

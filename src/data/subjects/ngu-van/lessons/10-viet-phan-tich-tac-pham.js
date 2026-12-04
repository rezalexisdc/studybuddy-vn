// Ngữ văn 10, chương 8: viết bài phân tích, đánh giá một tác phẩm văn học. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài phân tích, đánh giá một tác phẩm văn học",
  goals: [
    "Nắm được quy trình bốn bước viết bài phân tích, đánh giá một tác phẩm (truyện hoặc thơ).",
    "Biết kết hợp phân tích (chỉ ra cái hay) với đánh giá (nêu giá trị, ý nghĩa).",
  ],
  blocks: [
    { type: "heading", text: "Phân tích và đánh giá khác nhau thế nào?" },
    {
      type: "text",
      text: "Phân tích là chia tác phẩm thành các phương diện (chủ đề, nhân vật, hình ảnh, ngôn ngữ, kết cấu) và chỉ ra từng phương diện tạo nên ý nghĩa ra sao. Đánh giá là nêu nhận xét về giá trị: tác phẩm hay ở đâu, có gì mới, có ý nghĩa gì với người đọc hôm nay. Bài viết tốt làm cả hai: phân tích làm căn cứ cho đánh giá.",
    },
    {
      type: "key",
      title: "Quy trình bốn bước",
      text: "1. Chuẩn bị: đọc kĩ tác phẩm, xác định đề yêu cầu phân tích phương diện nào.\n2. Tìm ý và lập dàn ý: mở bài (tác giả, tác phẩm, vấn đề), thân bài (các luận điểm theo phương diện, mỗi luận điểm có dẫn chứng), kết bài (đánh giá chung).\n3. Viết bài: mỗi luận điểm một đoạn; trích dẫn chính xác.\n4. Xem lại và chỉnh sửa: đủ ý chưa, có diễn xuôi không, có lỗi chính tả không.",
    },
    {
      type: "list",
      items: [
        "Với truyện: chủ đề, tình huống, nhân vật, chi tiết, người kể và điểm nhìn, ngôn ngữ.",
        "Với thơ: mạch cảm xúc, chủ thể trữ tình, hình ảnh, từ ngữ, biện pháp tu từ, thể thơ, vần nhịp.",
        "Câu đánh giá thường dùng: “… đã góp phần…”, “Điểm đặc sắc của… là…”, “Tác phẩm có ý nghĩa…”.",
      ],
    },
    {
      type: "example",
      q: "Lập dàn ý bài phân tích, đánh giá bài thơ “Bánh trôi nước” của Hồ Xuân Hương.",
      steps: [
        "Mở bài: Hồ Xuân Hương, “Bà chúa thơ Nôm”; “Bánh trôi nước” là bài thơ vịnh vật mà nói người, viết về thân phận và phẩm chất người phụ nữ.",
        "Luận điểm 1, hai câu đầu: vẻ đẹp (“trắng”, “tròn”) và thân phận chìm nổi (“bảy nổi ba chìm”) của chiếc bánh cũng là của người phụ nữ.",
        "Luận điểm 2, hai câu cuối: số phận do người khác định đoạt (“rắn nát mặc dầu tay kẻ nặn”) nhưng vẫn “giữ tấm lòng son”. Từ nối “mà”, “vẫn” thể hiện bản lĩnh.",
        "Luận điểm 3, nghệ thuật: thơ Nôm thất ngôn tứ tuyệt; hình ảnh đa nghĩa; thành ngữ dân gian; giọng tự tin, khẳng định.",
        "Kết bài, đánh giá: bài thơ vừa cảm thông với thân phận vừa ngợi ca phẩm chất người phụ nữ; tiếng nói mạnh mẽ, mới mẻ trong thơ trung đại.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào là câu đánh giá, không chỉ là phân tích?",
      options: [
        "Hai câu đầu có thành ngữ “bảy nổi ba chìm”.",
        "Bài thơ gồm bốn câu, mỗi câu bảy chữ.",
        "Chữ “mà” mở đầu câu cuối.",
        "Bài thơ là tiếng nói mạnh mẽ, mới mẻ của người phụ nữ trong thơ trung đại.",
      ],
      answer: 3,
      explain: "Câu này nêu giá trị, ý nghĩa của tác phẩm: đó là đánh giá.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài phân tích, đánh giá tác phẩm.",
      statements: [
        { text: "Thân bài nên chia thành các luận điểm, mỗi luận điểm một đoạn.", answer: true, explain: "Bài viết rõ ràng, giám khảo dễ thấy từng ý." },
        { text: "Đánh giá cần có căn cứ từ phần phân tích.", answer: true, explain: "Đánh giá không có căn cứ chỉ là lời khen chung chung." },
        { text: "Bước xem lại, chỉnh sửa có thể bỏ qua.", answer: false, explain: "Xem lại giúp phát hiện thiếu ý, lỗi diễn đạt, lỗi chính tả." },
        { text: "Phân tích truyện thì chỉ cần kể lại cốt truyện.", answer: false, explain: "Cần phân tích các phương diện như nhân vật, chi tiết, người kể…" },
      ],
    },
    {
      kind: "choice",
      q: "Khi phân tích một truyện ngắn, phương diện nào thường KHÔNG phải là trọng tâm?",
      options: ["Nhân vật", "Tình huống truyện", "Số trang của cuốn sách in truyện", "Người kể chuyện và điểm nhìn"],
      answer: 2,
      explain: "Số trang không liên quan đến giá trị nghệ thuật, nội dung của truyện.",
    },
  ],
};

// Ngữ văn 10, chương 7: lỗi dùng từ và cách sửa. Định dạng bài học: src/data/README.md.
export default {
  title: "Lỗi dùng từ và cách sửa",
  goals: [
    "Nhận ra các lỗi dùng từ hay gặp: lặp từ, dùng từ sai nghĩa, lẫn lộn từ gần âm, dùng từ không hợp phong cách.",
    "Sửa được các lỗi ấy trong bài viết của mình.",
  ],
  blocks: [
    { type: "heading", text: "Bốn lỗi hay gặp" },
    {
      type: "list",
      items: [
        "Lặp từ không cần thiết: “Bạn Lan là một học sinh giỏi. Bạn Lan rất chăm chỉ. Bạn Lan được cả lớp yêu quý.” Sửa: “Bạn Lan là một học sinh giỏi, chăm chỉ, được cả lớp yêu quý.”",
        "Dùng từ sai nghĩa: “Anh ấy rất bàng quan đến chuyện học của em gái.” (“bàng quan” là thờ ơ, đứng ngoài). Nếu muốn nói quan tâm thì sửa: “Anh ấy rất quan tâm đến…”.",
        "Lẫn lộn từ gần âm: “tham quan” (đi xem) với “thăm quan” (cách nói thường bị coi là không chuẩn); “yếu điểm” (điểm quan trọng) với “điểm yếu”; “bàng quan” với “bàng quang” (một bộ phận cơ thể).",
        "Dùng từ không hợp phong cách: viết bài nghị luận mà dùng “xịn sò”, “chất lừ”, “toang” (từ ngữ khẩu ngữ, mạng xã hội).",
      ],
    },
    {
      type: "key",
      title: "Cách tránh lỗi dùng từ",
      text: "Chỉ dùng từ mình hiểu chắc nghĩa. Gặp từ Hán Việt lạ thì tra từ điển. Đọc lại câu, thấy một từ lặp trong hai câu liền nhau thì thay bằng đại từ, từ đồng nghĩa hoặc gộp câu.",
    },
    {
      type: "example",
      q: "Tìm và sửa lỗi: “Những yếu điểm của em là hay quên và hay nóng vội, em sẽ cố gắng khắc phục những yếu điểm đó.”",
      steps: [
        "“Yếu điểm” nghĩa là điểm quan trọng, chủ yếu. Người viết muốn nói những mặt kém, nên dùng sai nghĩa.",
        "Sửa “yếu điểm” thành “điểm yếu” (hoặc “nhược điểm”).",
        "Từ được lặp lại hai lần: lần sau thay bằng “chúng”.",
        "Câu đã sửa: “Điểm yếu của em là hay quên và hay nóng vội; em sẽ cố gắng khắc phục chúng.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào dùng từ đúng?",
      options: [
        "Lớp em đi tham quan bảo tàng.",
        "Lớp em đi thăm quan bảo tàng.",
        "Cậu ấy rất bàng quang với mọi người.",
        "Yếu điểm của tôi là lười dậy sớm.",
      ],
      answer: 0,
      explain: "“Tham quan” là cách viết chuẩn. “Bàng quang” là bộ phận cơ thể (phải là “bàng quan”); “yếu điểm” là điểm quan trọng, không phải điểm kém.",
    },
    {
      kind: "tf",
      q: "Xét các câu sau có mắc lỗi dùng từ không (Đúng = câu có lỗi).",
      statements: [
        { text: "“Chúng ta phải phát huy những hủ tục lạc hậu.”", answer: true, explain: "“Phát huy” dùng cho cái tốt. Với hủ tục phải “xoá bỏ”." },
        { text: "“Ông nội là người tôi kính trọng nhất.”", answer: false, explain: "Câu dùng từ đúng." },
        { text: "“Bài thơ có nhiều hình ảnh chất lừ.”", answer: true, explain: "“Chất lừ” là từ ngữ mạng xã hội, không hợp văn nghị luận. Sửa: “độc đáo”, “ấn tượng”." },
        { text: "“Nhờ kiên trì, cuối cùng anh ấy đã thành công.”", answer: false, explain: "Câu dùng từ đúng." },
      ],
    },
    {
      kind: "choice",
      q: "Cách sửa nào tốt nhất cho câu: “Hà Nội có nhiều cảnh đẹp. Hà Nội có Hồ Gươm. Hà Nội có phố cổ.”?",
      options: [
        "Hà Nội, Hà Nội, Hà Nội có nhiều cảnh đẹp.",
        "Hà Nội có nhiều cảnh đẹp như Hồ Gươm, phố cổ.",
        "Có nhiều cảnh đẹp. Có Hồ Gươm. Có phố cổ.",
        "Giữ nguyên vì lặp từ giúp nhấn mạnh.",
      ],
      answer: 1,
      explain: "Gộp câu, bỏ lặp từ không cần thiết mà vẫn giữ đủ thông tin.",
    },
  ],
};

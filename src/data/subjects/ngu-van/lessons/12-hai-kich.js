// Lớp 12, chương 4: đọc hài kịch. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc hài kịch: tiếng cười, tình huống, thủ pháp trào phúng",
  goals: [
    "Nắm đặc trưng của hài kịch: xung đột, nhân vật, tình huống gây cười.",
    "Chỉ ra các thủ pháp trào phúng và đối tượng bị phê phán trong một cảnh hài kịch.",
    "Phân biệt lời thoại và chỉ dẫn sân khấu khi đọc kịch bản.",
  ],
  blocks: [
    { type: "heading", text: "Hài kịch là gì?" },
    {
      type: "text",
      text: "Hài kịch là một thể loại kịch dùng tiếng cười để phê phán cái xấu, cái lố bịch trong xã hội: thói khoe khoang, tham lam, giả dối, học đòi. Một ví dụ kinh điển là “Trưởng giả học làm sang” của Mô-li-e (Molière, Pháp): ông Giuốc-đanh giàu có nhưng dốt nát, học đòi làm quý tộc và bị mọi người lợi dụng.",
    },
    {
      type: "key",
      title: "Gốc của tiếng cười: sự vênh lệch",
      text: "Tiếng cười bật ra khi có sự vênh lệch: giữa cái nhân vật tưởng mình là và cái nhân vật thật sự là; giữa lời nói và việc làm; giữa hình thức sang trọng và nội dung rỗng tuếch. Hài kịch phóng đại sự vênh lệch ấy lên cho mọi người cùng thấy.",
    },
    { type: "heading", text: "Năm thứ cần nhìn ra" },
    {
      type: "list",
      items: [
        "Xung đột: giữa cái xấu và cái tốt, hoặc giữa ảo tưởng và thực tế của nhân vật.",
        "Nhân vật hài: mang một thói xấu được phóng đại; thường tự tin một cách lố bịch.",
        "Tình huống gây cười: nhầm lẫn, hiểu lầm, bị lật tẩy, gậy ông đập lưng ông.",
        "Thủ pháp trào phúng: phóng đại, nói mỉa, chơi chữ, lặp lại, đối lập, tự bộc lộ (nhân vật tự nói ra cái dốt của mình).",
        "Chỉ dẫn sân khấu: phần trong ngoặc đơn hoặc in nghiêng, tả hành động, giọng điệu. Nó thường góp phần gây cười.",
      ],
    },
    {
      type: "text",
      text: "Đọc cảnh kịch sau, viết cho bài học này:\nÔNG KHOA (vuốt bộ vest mới, nói to): Từ hôm nay ta là người có văn hoá. Ta đã mua hẳn ba tủ sách!\nTHƯ KÍ: Thưa ông, ông định đọc cuốn nào trước ạ?\nÔNG KHOA (ngạc nhiên): Đọc? Ta mua sách để bày, ai lại đi đọc! Nhà có văn hoá thì sách phải mới tinh.\nTHƯ KÍ (cúi đầu, cố nhịn cười): Dạ, ông nói chí phải.\nÔNG KHOA (đắc ý): Thấy chưa, ta nói câu nào cũng có văn hoá.",
    },
    {
      type: "example",
      q: "Câu hỏi: “Tiếng cười trong cảnh kịch bật ra từ đâu?”",
      steps: [
        "Ông Khoa tự cho mình là “người có văn hoá”. Đó là cái ông tưởng.",
        "Nhưng ông mua sách để bày, cho rằng đọc sách là lạ. Đó là cái ông thật sự là.",
        "Vênh lệch giữa hai điều ấy tạo tiếng cười; ông lại tự nói ra cái dốt của mình mà không biết (thủ pháp tự bộc lộ).",
        "Câu cuối “ta nói câu nào cũng có văn hoá” đẩy sự tự mãn lên cao hơn: tiếng cười càng mạnh.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Nêu tác dụng của chỉ dẫn sân khấu trong cảnh kịch.”",
      steps: [
        "Tìm chỉ dẫn: “vuốt bộ vest mới, nói to”, “ngạc nhiên”, “cúi đầu, cố nhịn cười”, “đắc ý”.",
        "Chỉ dẫn về ông Khoa cho thấy vẻ khoe khoang, tự mãn: hình thức bề ngoài được chăm chút.",
        "Chỉ dẫn về thư kí (“cố nhịn cười”) cho thấy người xung quanh hiểu rõ sự lố bịch, khán giả cười cùng anh ta.",
        "Kết luận: chỉ dẫn sân khấu giúp hình dung cách diễn và góp phần tạo tiếng cười trào phúng.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đối tượng bị phê phán trong cảnh kịch về ông Khoa là gì?",
      options: [
        "Người thư kí ham đọc sách",
        "Thói học đòi, chuộng hình thức mà rỗng tuếch",
        "Những người bán sách",
        "Thói quen đọc sách",
      ],
      answer: 1,
      explain: "Ông Khoa mua sách để khoe, không đọc: hài kịch phê phán thói học đòi, chạy theo vẻ ngoài.",
    },
    {
      kind: "choice",
      q: "Câu “Ta mua sách để bày, ai lại đi đọc!” dùng thủ pháp trào phúng nào là chính?",
      options: ["Ẩn dụ", "Chơi chữ đồng âm", "Liệt kê", "Nhân vật tự bộc lộ sự dốt nát của mình"],
      answer: 3,
      explain: "Nhân vật nói thật lòng mà không biết lời mình lố bịch; người xem cười vì chính lời tự thú ấy.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về hài kịch.",
      statements: [
        { text: "Hài kịch dùng tiếng cười để phê phán cái xấu, cái lố bịch.", answer: true, explain: "Tiếng cười trong hài kịch mang tính phê phán, không chỉ để giải trí." },
        { text: "Phần trong ngoặc đơn trong kịch bản là lời thoại nhân vật nói với khán giả.", answer: false, explain: "Phần trong ngoặc đơn là chỉ dẫn sân khấu, tả hành động, thái độ, giọng nói." },
        { text: "Ông Giuốc-đanh là nhân vật trong “Trưởng giả học làm sang” của Mô-li-e.", answer: true, explain: "Giuốc-đanh là nhân vật trung tâm, một người giàu học đòi làm quý tộc." },
        { text: "Nhân vật hài kịch thường được miêu tả tinh tế, không có nét nào bị phóng đại.", answer: false, explain: "Phóng đại một thói xấu là thủ pháp chủ yếu để tạo nhân vật hài." },
      ],
    },
    {
      kind: "choice",
      q: "Tình huống nào dưới đây có khả năng gây cười kiểu hài kịch nhiều nhất?",
      options: [
        "Một ông quan tự khen mình liêm khiết trong lúc túi áo rơi ra phong bì đút lót",
        "Hai người bạn chia tay nhau ở sân ga",
        "Một em bé được mẹ tặng quà sinh nhật",
        "Một người nông dân gặt lúa ngày mùa",
      ],
      answer: 0,
      explain: "Lời tự khen “liêm khiết” vênh lệch hoàn toàn với chiếc phong bì: sự lật tẩy tạo tiếng cười trào phúng.",
    },
  ],
};

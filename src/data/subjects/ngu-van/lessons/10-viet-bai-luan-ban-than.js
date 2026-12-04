// Ngữ văn 10, chương 8: viết bài luận về bản thân. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài luận về bản thân",
  goals: [
    "Viết được bài luận giới thiệu bản thân qua một trải nghiệm, một phẩm chất hay một ước mơ, có chủ đề rõ ràng.",
    "Biết chọn chi tiết thật, cụ thể để người đọc hiểu mình, thay vì liệt kê thành tích.",
  ],
  blocks: [
    { type: "heading", text: "Bài luận về bản thân để làm gì?" },
    {
      type: "text",
      text: "Bài luận về bản thân thường dùng khi xin học bổng, đăng kí vào một câu lạc bộ, một trường, hay đơn giản là để tự hiểu mình. Người đọc muốn biết bạn là ai, bạn nghĩ gì, bạn đã lớn lên thế nào, chứ không cần một bảng thành tích.",
    },
    {
      type: "key",
      title: "Một chủ đề, một câu chuyện",
      text: "Chọn một ý muốn nói về mình (ví dụ: “tôi là người không bỏ cuộc”), rồi kể một trải nghiệm cụ thể chứng minh điều đó, và cho thấy bạn đã học được gì, thay đổi ra sao. Câu chuyện thật, nhỏ mà cụ thể có sức nặng hơn những lời tự khen.",
    },
    {
      type: "list",
      items: [
        "Mở bài: một hình ảnh, một khoảnh khắc gợi tò mò; nêu điều bạn muốn người đọc biết về mình.",
        "Thân bài: kể trải nghiệm (bối cảnh, khó khăn, bạn đã làm gì); suy ngẫm (điều đó nói gì về bạn, bạn học được gì).",
        "Kết bài: hướng tới tương lai: điều bạn mang theo, điều bạn mong muốn.",
        "Giọng văn: chân thành, tự nhiên, dùng ngôi thứ nhất; không khoe khoang, không tự ti.",
      ],
    },
    {
      type: "example",
      q: "Một bạn muốn viết bài luận cho thấy mình là người kiên trì. Chọn trải nghiệm và lập dàn ý.",
      steps: [
        "Không viết “Tôi là người rất kiên trì, luôn cố gắng”. Hãy chọn một chuyện cụ thể: ba tháng tập bơi vì sợ nước từ nhỏ.",
        "Mở bài: “Mùa hè năm lớp chín, tôi đứng ở mép bể bơi suốt mười phút mà không dám xuống.”",
        "Thân bài, trải nghiệm: nỗi sợ, những buổi đầu chỉ dám bám thành bể, lần đầu bơi được năm mét.",
        "Thân bài, suy ngẫm: tôi học được rằng nỗi sợ nhỏ đi khi mình đối diện nó từng chút một; từ đó tôi áp dụng vào việc học môn mình yếu.",
        "Kết bài: tôi mang theo bài học “từng chút một” vào những thử thách lớn hơn ở lớp mười.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu mở bài nào phù hợp nhất cho bài luận về bản thân?",
      options: [
        "Tôi tên là A, sinh năm…, học lớp 10A, sở thích đọc sách, nghe nhạc, chơi thể thao.",
        "Lần đầu tiên tôi tự nấu cơm cho cả nhà, nồi cơm cháy khét và em gái tôi vẫn ăn hết bát, khen ngon.",
        "Tôi là người hoàn hảo trong mọi việc.",
        "Bài luận này nói về tôi.",
      ],
      answer: 1,
      explain: "Câu mở bằng một khoảnh khắc cụ thể, gợi tò mò, mở ra một câu chuyện về bản thân.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài luận về bản thân.",
      statements: [
        { text: "Nên liệt kê càng nhiều thành tích càng tốt.", answer: false, explain: "Một câu chuyện cụ thể cho thấy con người bạn rõ hơn một danh sách thành tích." },
        { text: "Bài luận cần có phần suy ngẫm: trải nghiệm ấy nói gì về bạn.", answer: true, explain: "Suy ngẫm biến câu chuyện thành lời tự giới thiệu có chiều sâu." },
        { text: "Có thể kể về một thất bại nếu nó cho thấy bạn đã lớn lên.", answer: true, explain: "Thất bại và cách vượt qua thường rất thuyết phục." },
        { text: "Bài luận về bản thân nên viết ở ngôi thứ ba để khách quan.", answer: false, explain: "Dùng ngôi thứ nhất, giọng chân thành, tự nhiên." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào thể hiện phần suy ngẫm tốt?",
      options: [
        "Hôm đó trời nắng.",
        "Tôi đã bơi được năm mét.",
        "Từ ba tháng ấy, tôi hiểu rằng nỗi sợ không biến mất trong một ngày, nhưng nó nhỏ đi mỗi lần mình bước thêm một bước.",
        "Bể bơi có màu xanh.",
      ],
      answer: 2,
      explain: "Câu này rút ra bài học từ trải nghiệm, cho thấy người viết đã thay đổi thế nào.",
    },
  ],
};

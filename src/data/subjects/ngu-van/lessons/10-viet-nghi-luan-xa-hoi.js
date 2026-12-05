// Ngữ văn 10, chương 8: viết bài nghị luận về một vấn đề xã hội. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài nghị luận về một vấn đề xã hội",
  goals: [
    "Xác định được vấn đề xã hội cần bàn và quan điểm của mình.",
    "Xây dựng hệ thống luận điểm với lí lẽ, bằng chứng thuyết phục.",
  ],
  blocks: [
    { type: "heading", text: "Vấn đề xã hội là gì?" },
    {
      type: "text",
      text: "Vấn đề xã hội là điều nhiều người quan tâm, ảnh hưởng đến đời sống chung: ô nhiễm môi trường, an toàn giao thông, áp lực học tập, bạo lực học đường, lối sống ảo, lòng tốt, ý thức cộng đồng… Bài nghị luận cần trình bày rõ quan điểm của người viết về vấn đề đó và thuyết phục người đọc.",
    },
    {
      type: "key",
      title: "Yêu cầu của bài viết",
      text: "Nêu được vấn đề và sự cần thiết phải bàn; thể hiện rõ quan điểm của người viết; luận điểm rõ ràng, lí lẽ chặt chẽ, bằng chứng tin cậy; có xem xét ý kiến khác (phản biện); bố cục ba phần mạch lạc.",
    },
    {
      type: "list",
      items: [
        "Bằng chứng tin cậy: sự việc có thật, số liệu có nguồn, trải nghiệm của chính mình.",
        "Phản biện: nêu một ý kiến trái chiều rồi trả lời nó. Bài viết biết nhìn từ nhiều phía sẽ thuyết phục hơn.",
        "Đừng chỉ phê phán: hãy đề xuất giải pháp cụ thể, khả thi.",
      ],
    },
    {
      type: "example",
      q: "Lập dàn ý bài nghị luận về vấn đề: “Học sinh có nên dùng điện thoại trong giờ ra chơi?”",
      steps: [
        "Xác định quan điểm: có thể dùng nhưng nên hạn chế (hoặc chọn một quan điểm khác, miễn là rõ ràng).",
        "Mở bài: hình ảnh sân trường giờ ra chơi, nhiều bạn cúi xuống màn hình. Nêu vấn đề và quan điểm.",
        "Luận điểm 1: điện thoại có ích (liên lạc gia đình, tra cứu bài) nên cấm hoàn toàn là không hợp lí.",
        "Luận điểm 2: dùng quá nhiều làm mất thời gian nghỉ ngơi, vận động, trò chuyện với bạn bè; dẫn chứng từ chính trải nghiệm ở lớp.",
        "Phản biện: có ý kiến cho rằng giờ ra chơi là thời gian riêng, dùng gì là quyền của học sinh. Trả lời: đúng là quyền, nhưng quyền đi cùng việc biết tự điều chỉnh.",
        "Giải pháp và kết bài: lớp tự đặt quy ước, tổ chức trò chơi giờ ra chơi; mỗi người tự đặt giới hạn cho mình.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Điều gì làm bài nghị luận xã hội thuyết phục hơn?",
      options: [
        "Có phản biện: nêu ý kiến trái chiều và trả lời nó bằng lí lẽ",
        "Chỉ nêu ý kiến của mình, không nhắc đến ý kiến khác",
        "Dùng thật nhiều từ ngữ cảm thán",
        "Viết thật dài phần mở bài",
      ],
      answer: 0,
      explain: "Xem xét và trả lời ý kiến khác cho thấy người viết suy nghĩ thấu đáo.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài nghị luận về một vấn đề xã hội.",
      statements: [
        { text: "Người viết cần thể hiện rõ quan điểm của mình.", answer: true, explain: "Quan điểm rõ ràng là xương sống của bài nghị luận." },
        { text: "Số liệu tự nghĩ ra cũng được, miễn là nghe hợp lí.", answer: false, explain: "Bằng chứng phải có thật, có nguồn; số liệu bịa đặt làm mất lòng tin." },
        { text: "Đề xuất giải pháp cụ thể giúp bài viết có giá trị hơn.", answer: true, explain: "Bài viết không chỉ chỉ ra vấn đề mà còn hướng tới cách giải quyết." },
        { text: "Trải nghiệm của chính người viết không được dùng làm bằng chứng.", answer: false, explain: "Trải nghiệm thật, cụ thể là bằng chứng gần gũi, có sức thuyết phục." },
      ],
    },
    {
      kind: "choice",
      q: "Vấn đề nào là vấn đề xã hội phù hợp để viết bài nghị luận?",
      options: [
        "Cách nấu một nồi canh chua",
        "Màu sắc yêu thích của tôi",
        "Rác thải nhựa ở các bãi biển",
        "Đặc điểm của thể thơ lục bát",
      ],
      answer: 2,
      explain: "Rác thải nhựa ảnh hưởng đến cộng đồng và môi trường, đáng để bàn luận.",
    },
  ],
};

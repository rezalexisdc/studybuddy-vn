// Lớp 12, chương 9: viết bài nghị luận so sánh, đánh giá hai tác phẩm văn học. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài nghị luận so sánh, đánh giá hai tác phẩm văn học",
  goals: [
    "Tìm được điểm tương đồng và khác biệt có ý nghĩa giữa hai tác phẩm.",
    "Lập dàn ý so sánh theo kiểu song song hoặc đan xen.",
    "Lí giải sự khác biệt và đánh giá giá trị của mỗi tác phẩm.",
  ],
  blocks: [
    { type: "heading", text: "So sánh để làm gì?" },
    {
      type: "text",
      text: "So sánh không phải để xem bài nào hay hơn. Đặt hai tác phẩm cạnh nhau giúp ta thấy rõ nét riêng của từng bài: cùng một đề tài mà mỗi tác giả nhìn, cảm, viết khác nhau ra sao, vì sao khác. Vì vậy, hai tác phẩm được so sánh phải có điểm chung để làm “mặt bằng” (cùng đề tài, cùng hình tượng, cùng thể loại…).",
    },
    {
      type: "key",
      title: "Hai cách tổ chức thân bài",
      text: "Song song: phân tích lần lượt tác phẩm A, rồi tác phẩm B, sau đó một đoạn so sánh. Dễ viết, nhưng dễ thành hai bài phân tích rời nhau.\nĐan xen: mỗi đoạn là một tiêu chí (hình ảnh, cảm xúc, nghệ thuật…), trong đoạn đặt A và B cạnh nhau. Khó hơn, nhưng thể hiện rõ năng lực so sánh. Nên chọn cách này khi đã quen.",
    },
    {
      type: "list",
      items: [
        "Tương đồng: đề tài, chủ đề, hình ảnh, cảm hứng, thể thơ… giống nhau ở đâu.",
        "Khác biệt: cách nhìn, giọng điệu, thái độ, nghệ thuật khác nhau ở đâu.",
        "Lí giải: vì sao khác? Do hoàn cảnh sáng tác, thời đại, phong cách, cá tính tác giả.",
        "Đánh giá: mỗi tác phẩm đóng góp điều gì riêng.",
      ],
    },
    {
      type: "text",
      text: "Đọc hai văn bản:\nCa dao: “Thân em như tấm lụa đào\nPhất phơ giữa chợ biết vào tay ai.”\nHồ Xuân Hương, “Bánh trôi nước”: “Thân em vừa trắng lại vừa tròn,\nBảy nổi ba chìm với nước non.\nRắn nát mặc dầu tay kẻ nặn,\nMà em vẫn giữ tấm lòng son.”",
    },
    {
      type: "example",
      q: "Lập dàn ý thân bài so sánh hình ảnh người phụ nữ trong hai văn bản theo kiểu đan xen.",
      steps: [
        "Mặt bằng so sánh: cả hai đều mở bằng “Thân em”, nói về thân phận người phụ nữ trong xã hội xưa.",
        "Tiêu chí 1, vẻ đẹp: ca dao so sánh với “tấm lụa đào” (mềm mại, quý giá); Hồ Xuân Hương mượn hình ảnh bánh trôi “vừa trắng lại vừa tròn” (tươi tắn, đầy đặn). Cả hai đều ý thức mình đẹp.",
        "Tiêu chí 2, thân phận: ca dao “phất phơ giữa chợ”, không biết “vào tay ai”, hoàn toàn bị động; Hồ Xuân Hương “bảy nổi ba chìm”, “rắn nát mặc dầu tay kẻ nặn”, cũng lênh đênh, phụ thuộc.",
        "Tiêu chí 3, thái độ (khác biệt lớn nhất): ca dao dừng ở lời than; Hồ Xuân Hương thêm câu kết “Mà em vẫn giữ tấm lòng son”, khẳng định phẩm chất không đổi, giọng mạnh mẽ, có cá tính.",
        "Lí giải: ca dao là tiếng nói chung của tập thể; thơ Hồ Xuân Hương là tiếng nói cá nhân của một nhà thơ có bản lĩnh.",
        "Đánh giá: ca dao gợi niềm cảm thương; “Bánh trôi nước” vừa cảm thương vừa ngợi ca, phản kháng. Cả hai bổ sung cho nhau trong cái nhìn về người phụ nữ xưa.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Điều kiện cần để hai tác phẩm có thể đem ra so sánh là gì?",
      options: [
        "Phải cùng một tác giả",
        "Phải có một điểm chung làm mặt bằng so sánh (đề tài, hình tượng, thể loại…)",
        "Phải ra đời cùng một năm",
        "Phải có độ dài bằng nhau",
      ],
      answer: 1,
      explain: "Không có điểm chung thì không có cơ sở để so sánh; điểm chung có thể là đề tài, hình tượng, chủ đề, thể loại.",
    },
    {
      kind: "choice",
      q: "Điểm khác biệt nổi bật nhất giữa bài ca dao “Thân em như tấm lụa đào” và bài “Bánh trôi nước” là gì?",
      options: [
        "Một bài nói về người phụ nữ, một bài nói về món ăn",
        "Bài ca dao dùng thể lục bát còn bài “Bánh trôi nước” không có vần",
        "Bài ca dao dừng ở lời than, còn “Bánh trôi nước” khẳng định phẩm chất son sắt",
        "Cả hai không có gì khác nhau",
      ],
      answer: 2,
      explain: "Câu kết “Mà em vẫn giữ tấm lòng son” tạo nên thái độ mạnh mẽ, khác với giọng than thở của ca dao.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài văn so sánh hai tác phẩm.",
      statements: [
        { text: "Cách đan xen tổ chức mỗi đoạn theo một tiêu chí, đặt hai tác phẩm cạnh nhau.", answer: true, explain: "Đây là cách tổ chức thể hiện rõ năng lực so sánh." },
        { text: "Mục đích chính của so sánh là kết luận tác phẩm nào hay hơn.", answer: false, explain: "Mục đích là làm rõ nét riêng và giá trị của mỗi tác phẩm." },
        { text: "Bài so sánh tốt cần lí giải vì sao hai tác phẩm khác nhau.", answer: true, explain: "Lí giải bằng hoàn cảnh, thời đại, phong cách cho thấy chiều sâu của bài viết." },
        { text: "Chỉ cần nêu điểm giống, không cần nêu điểm khác.", answer: false, explain: "Cần cả tương đồng và khác biệt; khác biệt thường là phần quan trọng nhất." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào là câu chuyển ý tốt trong bài so sánh theo kiểu đan xen?",
      options: [
        "Sau đây em sẽ phân tích bài thứ hai.",
        "Bài thơ rất hay.",
        "Tóm lại, cả hai đều hay.",
        "Nếu cùng nói về vẻ đẹp, thì đến thái độ trước số phận, hai văn bản lại rẽ sang hai ngả khác nhau.",
      ],
      answer: 3,
      explain: "Câu chuyển ý vừa khép tiêu chí trước (vẻ đẹp) vừa mở tiêu chí sau (thái độ), giữ mạch so sánh.",
    },
  ],
};

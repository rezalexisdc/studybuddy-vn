// Lớp 11, chương 9: viết bài nghị luận về một tác phẩm văn học hoặc nghệ thuật. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài nghị luận về một tác phẩm văn học hoặc nghệ thuật",
  goals: [
    "Lập được dàn ý bài phân tích, đánh giá chủ đề và nét đặc sắc nghệ thuật của một tác phẩm.",
    "Biết cách bàn về một tác phẩm nghệ thuật khác văn học (bức tranh, bài hát, bộ phim).",
    "Đưa ra được nhận xét, đánh giá có căn cứ, không chỉ khen chung chung.",
  ],
  blocks: [
    { type: "heading", text: "Phân tích và đánh giá" },
    {
      type: "text",
      text: "Bài nghị luận về một tác phẩm làm hai việc. Phân tích: chỉ ra tác phẩm nói gì (chủ đề) và nói bằng cách nào (nghệ thuật). Đánh giá: nhận xét giá trị, cái hay, cái mới, đôi khi cả chỗ còn hạn chế, và lí giải vì sao. Đánh giá phải dựa vào chứng cứ trong tác phẩm.",
    },
    {
      type: "key",
      title: "Dàn ý chung",
      text: "Mở bài: giới thiệu tác phẩm (tác giả, loại hình, hoàn cảnh nếu biết) và nêu nhận định chung của bạn.\nThân bài:\n1. Giới thiệu ngắn nội dung tác phẩm (tóm tắt, mô tả).\n2. Phân tích chủ đề: tác phẩm đặt ra vấn đề gì, thể hiện qua những chi tiết, hình ảnh nào.\n3. Phân tích nét đặc sắc nghệ thuật: những phương tiện riêng của loại hình ấy.\n4. Đánh giá: giá trị, ý nghĩa với người đọc, người xem hôm nay.\nKết bài: khẳng định lại giá trị, cảm nhận riêng.",
    },
    { type: "heading", text: "Mỗi loại hình có “ngôn ngữ” riêng" },
    {
      type: "list",
      items: [
        "Văn học: từ ngữ, hình ảnh, biện pháp tu từ, người kể chuyện, điểm nhìn, cấu tứ.",
        "Hội hoạ: bố cục, màu sắc, đường nét, ánh sáng, chất liệu.",
        "Âm nhạc: giai điệu, tiết tấu, ca từ, cách hoà âm.",
        "Điện ảnh: cốt truyện, khuôn hình, góc máy, âm thanh, diễn xuất, nhịp dựng phim.",
      ],
    },
    {
      type: "text",
      text: "Đừng chỉ viết “bức tranh đẹp”, “bộ phim cảm động”. Hãy nói đẹp nhờ màu gì, bố cục ra sao; cảm động ở cảnh nào, nhờ góc quay hay âm nhạc nào.",
    },
    {
      type: "example",
      q: "Đề (viết cho bài học này): viết bài nghị luận về một bức tranh tưởng tượng tên “Chiều quê”: một đứa trẻ ngồi trên lưng trâu giữa cánh đồng gặt xong, nửa trên là bầu trời cam rực, nửa dưới là gốc rạ vàng sẫm, khói đốt rơm bay ngang tranh. Lập ý thân bài.",
      steps: [
        "Mô tả ngắn: một em bé, một con trâu, cánh đồng sau mùa gặt, bầu trời chiều, làn khói rơm.",
        "Chủ đề: vẻ đẹp bình yên của làng quê và tuổi thơ gắn với đồng ruộng.",
        "Bố cục: tranh chia đôi trời và đất, em bé trên lưng trâu nằm ở điểm giao, thành trung tâm của bức tranh.",
        "Màu sắc và đường nét: gam nóng cam, vàng gợi ấm áp, no đủ sau mùa gặt; làn khói nằm ngang làm mềm ranh giới trời đất, gợi sự êm ả, chậm rãi.",
        "Đánh giá: bức tranh gợi kí ức tuổi thơ, nhắc người xem trân trọng vẻ đẹp làng quê trong thời đô thị hoá. Có thể nêu một ý riêng: hình ảnh em bé hơi nhỏ, nhưng chính sự nhỏ bé ấy làm nổi bật cánh đồng mênh mông.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đâu là một câu đánh giá có căn cứ về một bộ phim?",
      options: [
        "Bộ phim rất hay, ai cũng nên xem.",
        "Cảnh cuối quay chậm, không lời thoại, chỉ có tiếng mưa, khiến nỗi mất mát của nhân vật lặng lẽ mà ám ảnh người xem.",
        "Bộ phim dài hai tiếng.",
        "Em thích diễn viên chính.",
      ],
      answer: 1,
      explain: "Câu B chỉ ra phương tiện riêng của điện ảnh (quay chậm, âm thanh) và hiệu quả của nó: đánh giá có căn cứ.",
    },
    {
      kind: "choice",
      q: "Khi bàn về một bức tranh, yếu tố nào thuộc “ngôn ngữ riêng” của hội hoạ?",
      options: ["Giai điệu và tiết tấu", "Người kể chuyện và điểm nhìn", "Góc máy và nhịp dựng phim", "Bố cục, màu sắc, đường nét, ánh sáng"],
      answer: 3,
      explain: "Giai điệu thuộc âm nhạc, người kể chuyện thuộc văn học, góc máy thuộc điện ảnh.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài nghị luận về một tác phẩm.",
      statements: [
        { text: "Đánh giá tác phẩm chỉ được khen, không được nêu hạn chế.", answer: false, explain: "Có thể nêu hạn chế nếu có căn cứ và thái độ trân trọng." },
        { text: "Phần giới thiệu nội dung tác phẩm nên ngắn, để dành chỗ cho phân tích và đánh giá.", answer: true, explain: "Tóm tắt dài là kể lại, không phải nghị luận." },
        { text: "Phân tích chủ đề cần chỉ ra chủ đề được thể hiện qua những chi tiết, hình ảnh nào.", answer: true, explain: "Chủ đề phải được chứng minh bằng chứng cứ trong tác phẩm." },
        { text: "Có thể dùng cùng một cách phân tích cho mọi loại hình nghệ thuật mà không cần quan tâm phương tiện riêng.", answer: false, explain: "Mỗi loại hình có ngôn ngữ riêng; phân tích đúng phương tiện ấy mới thấy được cái hay." },
      ],
    },
    {
      kind: "choice",
      q: "Trong bức tranh “Chiều quê” (tưởng tượng), gam màu cam, vàng chủ yếu gợi điều gì?",
      options: [
        "Sự ấm áp, no đủ, bình yên của làng quê sau mùa gặt",
        "Không khí lạnh lẽo của mùa đông",
        "Sự ồn ào của thành phố",
        "Nỗi sợ hãi của em bé",
      ],
      answer: 0,
      explain: "Gam nóng thường gợi ấm áp; đặt trong cảnh đồng sau gặt, nó gợi sự no đủ, yên bình.",
    },
  ],
};

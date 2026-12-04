// Lớp 11, chương 9: viết bài nghị luận về một vấn đề xã hội. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài nghị luận về một vấn đề xã hội",
  goals: [
    "Xác định đúng vấn đề và lập được dàn ý bài nghị luận xã hội theo các bước: giải thích, bàn luận, phản biện, giải pháp.",
    "Viết được lí lẽ và bằng chứng thuyết phục, biết phản bác ý kiến trái chiều.",
  ],
  blocks: [
    { type: "heading", text: "Đọc đề và xác định vấn đề" },
    {
      type: "text",
      text: "Vấn đề xã hội có thể là một hiện tượng (nghiện mạng xã hội, bạo lực học đường), một tư tưởng, đạo lí (lòng biết ơn, sự tử tế) hoặc một ý kiến để bàn (“Tuổi trẻ nên dám thất bại”). Gạch chân từ khoá của đề, rồi tự viết lại vấn đề bằng một câu của mình. Nếu viết không được thành một câu, nghĩa là bạn chưa hiểu đề.",
    },
    {
      type: "key",
      title: "Dàn ý bài nghị luận về một vấn đề xã hội",
      text: "Mở bài: dẫn dắt, nêu vấn đề và quan điểm của bạn.\nThân bài:\n1. Giải thích từ khoá, khái niệm (ngắn gọn).\n2. Bàn luận: biểu hiện, thực trạng; nguyên nhân; tác động, ý nghĩa. Mỗi ý có lí lẽ và bằng chứng.\n3. Phản biện: nêu một ý kiến trái chiều hoặc một cách hiểu lệch, rồi phân tích chỗ đúng, chỗ chưa đúng của nó.\n4. Giải pháp, bài học nhận thức và hành động, nhất là cho người trẻ.\nKết bài: khẳng định lại quan điểm, liên hệ bản thân.",
    },
    { type: "heading", text: "Bằng chứng tốt và phản biện tốt" },
    {
      type: "list",
      items: [
        "Bằng chứng phải cụ thể (người nào, việc gì, ở đâu), đúng sự thật và nói đúng vào luận điểm. Đừng bịa số liệu: một con số sai làm cả bài mất tin cậy.",
        "Bằng chứng có thể là trải nghiệm của chính bạn, nếu kể ngắn và thật.",
        "Phản biện là thừa nhận một phần đúng của ý kiến khác, rồi chỉ ra giới hạn của nó. Phản bác ý kiến, không chê bai con người.",
      ],
    },
    {
      type: "example",
      q: "Đề (viết cho bài học này): “Có ý kiến cho rằng: học sinh không cần làm việc nhà vì nhiệm vụ chính là học. Anh/Chị hãy viết bài văn nghị luận trình bày suy nghĩ về ý kiến trên.” Lập dàn ý thân bài.",
      steps: [
        "Xác định vấn đề và quan điểm: có nên để học sinh không làm việc nhà? Quan điểm: không đồng tình hoàn toàn; học là chính nhưng việc nhà vẫn cần.",
        "Giải thích: “việc nhà” là những việc chung trong gia đình (dọn dẹp, nấu ăn, chăm sóc người thân). Ý kiến cho rằng học sinh chỉ nên dồn sức cho học.",
        "Thừa nhận phần đúng: học sinh, nhất là năm cuối cấp, thật sự bận; cha mẹ muốn con dành thời gian cho việc học là có lí.",
        "Bàn luận phần chưa đúng: việc nhà rèn tự lập, trách nhiệm, sự sẻ chia; người không biết tự lo cho mình sẽ gặp khó khi xa nhà đi học, đi làm. Bằng chứng: trải nghiệm một bạn lần đầu ở kí túc xá lúng túng vì chưa từng tự giặt giũ, nấu một bữa ăn.",
        "Giải pháp: sắp xếp thời gian hợp lí, nhận một vài việc cố định mỗi ngày; cha mẹ giao việc vừa sức thay vì làm thay hết.",
        "Bài học: học để sống, không chỉ để thi; làm việc nhà cũng là một cách học.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Phần “phản biện” trong bài nghị luận xã hội là gì?",
      options: [
        "Chép lại đề bài một lần nữa",
        "Kể một câu chuyện cảm động",
        "Liệt kê thật nhiều số liệu",
        "Nêu ý kiến trái chiều hoặc cách hiểu lệch, rồi phân tích chỗ đúng, chỗ chưa đúng của nó",
      ],
      answer: 3,
      explain: "Phản biện cho thấy bạn đã nhìn vấn đề từ nhiều phía, làm quan điểm của mình chắc chắn hơn.",
    },
    {
      kind: "choice",
      q: "Bằng chứng nào phù hợp nhất cho luận điểm “Đọc sách giúp người trẻ hiểu sâu bản thân”?",
      options: [
        "“Sách có nhiều loại, giá cả khác nhau.”",
        "Câu chuyện cụ thể về một bạn học sinh nhờ đọc một cuốn hồi kí mà tìm ra ngành học mình muốn theo đuổi",
        "“Ai cũng biết đọc sách là tốt.”",
        "“Thư viện trường em mở cửa từ 7 giờ sáng.”",
      ],
      answer: 1,
      explain: "Bằng chứng tốt phải cụ thể và nói đúng vào luận điểm. A và D lạc ý, C chỉ là một lời khẳng định chung chung.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài nghị luận xã hội.",
      statements: [
        { text: "Có thể tự nghĩ ra số liệu cho bài văn thêm thuyết phục.", answer: false, explain: "Số liệu bịa đặt làm bài mất tin cậy; chỉ dùng số liệu bạn chắc chắn hoặc dùng bằng chứng khác." },
        { text: "Trải nghiệm thật của bản thân có thể làm bằng chứng nếu kể ngắn và đúng luận điểm.", answer: true, explain: "Trải nghiệm thật làm bài văn gần gũi, chân thành." },
        { text: "Khi phản biện, nên chê bai người có ý kiến khác để bài văn mạnh mẽ.", answer: false, explain: "Phản bác ý kiến chứ không công kích con người; thái độ tôn trọng làm lập luận đáng tin hơn." },
        { text: "Mở bài nên nêu rõ quan điểm của người viết về vấn đề.", answer: true, explain: "Nêu quan điểm ngay từ đầu giúp người chấm theo dõi mạch lập luận." },
      ],
    },
    {
      kind: "choice",
      q: "Với đề về ý kiến “học sinh không cần làm việc nhà”, mở bài nào tốt nhất?",
      options: [
        "Việc nhà là việc làm ở nhà. Em sẽ bàn về việc nhà.",
        "Có rất nhiều vấn đề trong cuộc sống, vấn đề nào cũng quan trọng.",
        "Nhiều cha mẹ nói với con: “Con cứ lo học, việc nhà để bố mẹ làm.” Tình thương ấy đáng quý, nhưng nghĩ kĩ, học sinh không làm việc nhà có thật sự là điều tốt?",
        "Em hoàn toàn đồng ý với ý kiến trên vì em không thích làm việc nhà.",
      ],
      answer: 2,
      explain: "Mở bài C dẫn dắt từ một tình huống gần gũi, nêu đúng vấn đề và gợi quan điểm của người viết.",
    },
  ],
};

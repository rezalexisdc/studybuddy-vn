// Ôn thi tốt nghiệp, chặng 4: viết bài nghị luận văn học về một văn bản chưa học. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết bài nghị luận văn học về một văn bản chưa học",
  goals: [
    "Đọc nhanh và hiểu một văn bản văn học lạ in kèm trong đề.",
    "Lập dàn ý bài phân tích, đánh giá thơ hoặc truyện khoảng 600 chữ.",
    "Viết thân bài kết hợp phân tích nội dung với nghệ thuật.",
  ],
  blocks: [
    { type: "heading", text: "Gặp văn bản lạ, bắt đầu từ đâu?" },
    {
      type: "text",
      text: "Đề tốt nghiệp in kèm một bài thơ hay đoạn truyện bạn chưa học. Đừng hoảng: bạn không cần biết trước gì về nó. Những gì cần viết đều nằm trong văn bản và phần chú thích. Hãy đọc hai lần: lần một để hiểu chuyện gì, cảm xúc gì; lần hai cầm bút gạch chân từ ngữ, hình ảnh, biện pháp nổi bật.",
    },
    {
      type: "list",
      items: [
        "Với thơ, tự hỏi: ai nói, nói với ai, về điều gì? Cảm xúc đi từ đâu đến đâu (chia khổ)? Hình ảnh, từ ngữ nào đắt nhất?",
        "Với truyện, tự hỏi: tình huống là gì? Nhân vật bộc lộ mình qua hành động, lời nói nào? Chi tiết nào đặc sắc? Người kể đứng ở đâu?",
        "Đọc kĩ chú thích: năm sáng tác, hoàn cảnh, đôi nét về tác giả giúp bạn viết mở bài và hiểu đúng văn bản.",
      ],
    },
    {
      type: "key",
      title: "Dàn ý bài phân tích một bài thơ",
      text: "Mở bài: giới thiệu tác giả, tác phẩm (theo chú thích), nêu vấn đề nghị luận.\nThân bài:\n1. Khái quát: hoàn cảnh, nhan đề, mạch cảm xúc (2 – 3 câu).\n2. Phân tích theo mạch: mỗi khổ hoặc mỗi chặng cảm xúc là một đoạn; mỗi đoạn có nhận xét, trích thơ, phân tích từ ngữ, hình ảnh, biện pháp.\n3. Đánh giá nghệ thuật chung: thể thơ, giọng điệu, ngôn ngữ, hình ảnh.\n4. Đánh giá nội dung, giá trị; có thể liên hệ ngắn.\nKết bài: khẳng định giá trị, cảm nghĩ riêng.",
    },
    {
      type: "key",
      title: "Dàn ý bài phân tích một đoạn truyện",
      text: "Mở bài: tác giả, tác phẩm, vấn đề (nhân vật, chủ đề hay nghệ thuật kể).\nThân bài:\n1. Tóm tắt rất ngắn tình huống (2 – 3 câu, không kể lại hết).\n2. Phân tích các luận điểm: nhân vật qua hành động, lời nói, tâm lí; chi tiết đặc sắc; chủ đề.\n3. Nghệ thuật: người kể, điểm nhìn, ngôn ngữ, cách xây dựng tình huống.\n4. Đánh giá chung.\nKết bài: khẳng định giá trị.",
    },
    { type: "heading", text: "Đừng tách rời nội dung và nghệ thuật" },
    {
      type: "text",
      text: "Bài văn yếu thường viết: “Về nội dung… Về nghệ thuật, bài thơ dùng ẩn dụ, so sánh, nhân hoá.” Bài văn tốt phân tích nghệ thuật ngay trong lúc phân tích nội dung: biện pháp ấy làm nổi bật cảm xúc gì. Phần đánh giá nghệ thuật chung ở cuối chỉ là gom lại.",
    },
    {
      type: "example",
      q: "Đề: phân tích bài thơ “Chân quê” của Nguyễn Bính (bốn khổ lục bát, chàng trai trách người yêu đi tỉnh về thay đổi cách ăn mặc). Lập dàn ý thân bài theo mạch cảm xúc.",
      steps: [
        "Khái quát: bài thơ là lời của chàng trai quê với người yêu vừa đi tỉnh về; mạch cảm xúc đi từ ngỡ ngàng, tiếc nuối đến nài nỉ và lo âu.",
        "Khổ 1, ngỡ ngàng: “đợi em ở mãi con đê đầu làng” (mong chờ) đối lập với “khăn nhung quần lĩnh”, “áo cài khuy bấm” và tiếng than “em làm khổ tôi!”.",
        "Khổ 2, tiếc nuối: chuỗi câu hỏi tu từ “nào đâu” cùng phép liệt kê yếm lụa sồi, áo tứ thân, khăn mỏ quạ. Tiếc trang phục mà thật ra là tiếc vẻ đẹp chân quê.",
        "Khổ 3, nài nỉ: “Nói ra sợ mất lòng em / Van em em hãy giữ nguyên quê mùa”, giọng nhỏ nhẹ, tha thiết, rất tế nhị.",
        "Khổ 4, triết lí và lo âu: “Hoa chanh nở giữa vườn chanh” (cái đẹp ở đúng chỗ của nó), câu kết “Hương đồng gió nội bay đi ít nhiều” là tiếng thở dài.",
        "Đánh giá: thể lục bát, giọng điệu gần ca dao, lời thơ như lời nói thường; bài thơ là tiếng nói gìn giữ vẻ đẹp truyền thống của làng quê.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Khi đề in kèm một bài thơ bạn chưa học, việc nên làm đầu tiên là gì?",
      options: [
        "Viết ngay mở bài cho kịp giờ",
        "Đọc hai lần, gạch chân từ ngữ, hình ảnh nổi bật và đọc kĩ chú thích",
        "Nhớ lại một bài văn mẫu về một bài thơ khác rồi chép vào",
        "Bỏ qua câu này vì không học trước",
      ],
      answer: 1,
      explain: "Văn bản và chú thích chứa đủ những gì bạn cần. Đọc kĩ và đánh dấu trước giúp lập dàn ý nhanh, đúng.",
    },
    {
      kind: "choice",
      q: "Cách nào thường được dùng để chia thân bài phân tích một bài thơ trữ tình?",
      options: [
        "Theo số chữ trong từng câu",
        "Theo thứ tự bảng chữ cái của các từ khó",
        "Theo mạch cảm xúc: mỗi khổ hoặc mỗi chặng cảm xúc một đoạn",
        "Mỗi đoạn một biện pháp tu từ, không quan tâm nội dung",
      ],
      answer: 2,
      explain: "Đi theo mạch cảm xúc giúp bài văn liền mạch, không sót ý và bám sát văn bản.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về bài nghị luận văn học.",
      statements: [
        { text: "Nên phân tích nghệ thuật ngay trong lúc phân tích nội dung.", answer: true, explain: "Nghệ thuật là cách tạo ra nội dung; phân tích cùng lúc giúp bài sâu hơn." },
        { text: "Phân tích đoạn truyện chủ yếu là kể lại thật đầy đủ câu chuyện.", answer: false, explain: "Chỉ tóm tắt rất ngắn tình huống; phần lớn bài là phân tích nhân vật, chi tiết, nghệ thuật." },
        { text: "Thông tin trong phần chú thích có thể dùng để viết mở bài.", answer: true, explain: "Tên tác giả, năm sáng tác, hoàn cảnh trong chú thích là thông tin đáng tin cậy nhất bạn có." },
        { text: "Không được nêu cảm nghĩ riêng trong bài nghị luận văn học.", answer: false, explain: "Kết bài và phần đánh giá nên có cảm nghĩ riêng, miễn là có căn cứ từ văn bản." },
      ],
    },
    {
      kind: "choice",
      q: "Câu nào cho thấy người viết phân tích nghệ thuật gắn với nội dung?",
      options: [
        "Bài thơ có dùng biện pháp liệt kê.",
        "Về nghệ thuật, bài thơ có nhiều biện pháp tu từ hay.",
        "Phép liệt kê “yếm lụa sồi”, “áo tứ thân”, “khăn mỏ quạ” gọi tên từng món đồ quê đã vắng bóng, làm nỗi tiếc nuối của chàng trai như dài thêm theo từng câu hỏi.",
        "Nguyễn Bính là nhà thơ của làng quê.",
      ],
      answer: 2,
      explain: "Câu này gọi tên biện pháp, dẫn chứng cụ thể và nói rõ biện pháp làm nổi bật cảm xúc gì.",
    },
  ],
};

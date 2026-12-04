// Ôn thi tốt nghiệp, chặng 1: cấu trúc đề thi Ngữ văn và cách chấm. Định dạng bài học: src/data/README.md.
export default {
  title: "Cấu trúc đề thi và cách chấm điểm",
  goals: [
    "Biết đề thi Ngữ văn tốt nghiệp THPT có những phần nào, mỗi phần bao nhiêu điểm.",
    "Hiểu giám khảo chấm theo từng ý, để biết mỗi câu cần viết gì và viết dài bao nhiêu.",
    "Biết vì sao học thuộc văn mẫu không còn giúp được bạn.",
  ],
  blocks: [
    { type: "heading", text: "Đề thi gồm những gì?" },
    {
      type: "text",
      text: "Từ năm 2025, đề Ngữ văn thi tốt nghiệp THPT làm trong 120 phút, hoàn toàn tự luận, gồm hai phần. Văn bản trong đề là văn bản ngoài sách giáo khoa: bạn sẽ gặp một bài thơ, một đoạn truyện, một bài nghị luận hay một văn bản thông tin mà bạn chưa đọc bao giờ.",
    },
    {
      type: "list",
      items: [
        "I. Đọc hiểu (4 điểm): đọc một văn bản, trả lời 5 câu hỏi ngắn.",
        "II. Viết, câu 1 (2 điểm): viết một đoạn văn nghị luận khoảng 200 chữ.",
        "II. Viết, câu 2 (4 điểm): viết một bài văn nghị luận khoảng 600 chữ.",
      ],
    },
    {
      type: "key",
      title: "Điều quan trọng nhất",
      text: "Đề không hỏi lại bài đã học. Đề kiểm tra kĩ năng: đọc một văn bản lạ và hiểu nó, rồi viết đúng kiểu bài được yêu cầu. Vì vậy ôn thi là luyện đọc và luyện viết, không phải học thuộc.",
    },
    { type: "heading", text: "Phần Đọc hiểu: 5 câu, 3 mức độ" },
    {
      type: "list",
      items: [
        "Câu 1 và 2 (thường 0,5 điểm mỗi câu): nhận biết. Hỏi thể thơ, phương thức biểu đạt, người kể chuyện, một chi tiết có ngay trong văn bản. Trả lời đúng và gọn là đủ điểm.",
        "Câu 3 và 4 (thường 1 điểm mỗi câu): thông hiểu. Hỏi tác dụng của một biện pháp tu từ, ý nghĩa của một hình ảnh, một câu văn, mạch cảm xúc, cách lập luận. Phải giải thích, không chỉ gọi tên.",
        "Câu 5 (thường 1 điểm): vận dụng. Hỏi bài học, quan điểm của bạn, hoặc nhận xét, so sánh. Không có đáp án duy nhất; giám khảo chấm ý kiến có rõ không và lí giải có hợp lí không.",
      ],
    },
    { type: "heading", text: "Phần Viết: đoạn văn và bài văn" },
    {
      type: "text",
      text: "Hai câu viết thường đi theo cặp. Nếu văn bản đọc hiểu là văn bản văn học (thơ, truyện, kí) thì đoạn văn thường là nghị luận văn học về chính văn bản đó, còn bài văn là nghị luận xã hội. Nếu văn bản đọc hiểu là văn bản nghị luận hay thông tin thì đoạn văn thường là nghị luận xã hội, còn bài văn là nghị luận văn học về một văn bản khác in kèm trong đề.",
    },
    {
      type: "text",
      text: "Hướng dẫn chấm chia điểm câu viết thành nhiều phần. Đoạn văn 2 điểm thường được chia: nội dung 1,25 (gồm 0,25 cho việc xác định đúng vấn đề và 1 điểm cho các ý triển khai), kĩ năng lập luận 0,5, hình thức và diễn đạt 0,25. Bài văn 4 điểm thường được chia: nội dung 2,5 (gồm 0,25 cho việc xác định đúng vấn đề và 2,25 cho các ý triển khai), kĩ năng 0,75, hình thức, diễn đạt và sáng tạo 0,75. Mỗi phần nội dung lại tách thành từng ý, mỗi ý một mức điểm.",
    },
    {
      type: "key",
      title: "Giám khảo chấm theo ý",
      text: "Bài văn hay mà thiếu một ý trong hướng dẫn chấm vẫn mất điểm ý đó. Bài viết giản dị nhưng đủ ý, đúng trọng tâm, có dẫn chứng vẫn được điểm cao. Hãy viết để giám khảo nhìn thấy từng ý: mỗi ý một đoạn, câu đầu đoạn nói rõ ý ấy.",
    },
    { type: "heading", text: "Những cách mất điểm hay gặp" },
    {
      type: "list",
      items: [
        "Viết đoạn văn mà xuống dòng nhiều lần: không còn là một đoạn văn, mất điểm hình thức.",
        "Viết quá dài hoặc quá ngắn: đoạn 200 chữ mà viết 80 chữ hay 450 chữ đều bị trừ.",
        "Lạc đề: đề hỏi tâm trạng nhân vật lại phân tích cả bài; đề hỏi một vấn đề xã hội lại kể chuyện bản thân.",
        "Học thuộc một bài mẫu rồi chép vào: giám khảo nhận ra ngay vì bài không bám vào văn bản và đề cụ thể.",
        "Bỏ trống câu: câu nào cũng có điểm từng phần, viết vài dòng đúng hướng vẫn hơn để trắng.",
      ],
    },
    {
      type: "example",
      q: "Một bạn nhận đề: văn bản đọc hiểu là một bài thơ về người mẹ. Câu Viết 1 yêu cầu “phân tích hình ảnh người mẹ trong bài thơ”, câu Viết 2 yêu cầu “bàn về lòng biết ơn của người trẻ”. Bạn ấy nên nhận ra điều gì trước khi viết?",
      steps: [
        "Văn bản đọc hiểu là thơ, tức văn bản văn học. Đúng như thường lệ, đoạn văn là nghị luận văn học, bài văn là nghị luận xã hội.",
        "Câu Viết 1, khoảng 200 chữ, chỉ một đoạn: đối tượng là hình ảnh người mẹ, không phải toàn bộ bài thơ. Phải dẫn thơ làm bằng chứng.",
        "Câu Viết 2, khoảng 600 chữ, đủ mở bài, thân bài, kết bài: vấn đề là lòng biết ơn của người trẻ, có thể mượn bài thơ làm một dẫn chứng nhưng không phân tích lại thơ.",
        "Phân bố điểm cho biết nên dành sức ở đâu: bài văn 4 điểm, gấp đôi đoạn văn, nên cần nhiều thời gian nhất.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Phần Đọc hiểu của đề thi tốt nghiệp môn Ngữ văn chiếm bao nhiêu điểm?",
      options: ["2 điểm", "3 điểm", "4 điểm", "6 điểm"],
      answer: 2,
      explain: "Đọc hiểu 4 điểm (5 câu). Phần Viết 6 điểm: đoạn văn 2 điểm và bài văn 4 điểm.",
    },
    {
      kind: "choice",
      q: "Văn bản đọc hiểu trong đề là một văn bản nghị luận. Câu Viết 2 (bài văn khoảng 600 chữ) nhiều khả năng thuộc kiểu bài nào?",
      options: [
        "Nghị luận xã hội về đúng vấn đề của văn bản đọc hiểu",
        "Nghị luận văn học về một văn bản văn học in kèm trong đề",
        "Thuyết minh về tác giả của văn bản nghị luận",
        "Tự sự kể lại một trải nghiệm của bản thân",
      ],
      answer: 1,
      explain: "Đề thường cân bằng hai kiểu nghị luận. Văn bản đọc hiểu là nghị luận hay thông tin thì đoạn văn thường là nghị luận xã hội, còn bài văn là nghị luận văn học về một văn bản khác in kèm trong đề.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đề thi Ngữ văn tốt nghiệp THPT từ năm 2025.",
      statements: [
        { text: "Văn bản đọc hiểu có thể là một văn bản bạn chưa từng học trong sách giáo khoa.", answer: true, explain: "Đề dùng văn bản ngoài sách giáo khoa để kiểm tra kĩ năng đọc." },
        { text: "Câu 5 phần Đọc hiểu có một đáp án đúng duy nhất, viết khác đáp án là mất điểm.", answer: false, explain: "Câu vận dụng chấm ý kiến có rõ ràng, hợp lí và được lí giải thuyết phục hay không, không có đáp án duy nhất." },
        { text: "Đoạn văn khoảng 200 chữ nên viết thành một đoạn duy nhất, không xuống dòng.", answer: true, explain: "Đề yêu cầu đoạn văn, nên xuống dòng nhiều lần sẽ bị trừ điểm hình thức." },
        { text: "Viết bài văn càng dài thì càng được điểm cao, kể cả khi dài gấp đôi yêu cầu.", answer: false, explain: "Dung lượng là một tiêu chí chấm. Viết quá dài vừa mất thời gian vừa có thể bị trừ điểm hình thức; giám khảo chấm theo ý chứ không theo độ dài." },
      ],
    },
    {
      kind: "choice",
      q: "Trong hướng dẫn chấm, phần nào của bài văn 4 điểm thường có nhiều điểm nhất?",
      options: ["Xác định đúng vấn đề nghị luận", "Nội dung: các ý triển khai vấn đề", "Chính tả, ngữ pháp", "Mở bài và kết bài"],
      answer: 1,
      explain: "Phần nội dung (xác định vấn đề rồi triển khai thành các ý, có lí lẽ và dẫn chứng) thường chiếm khoảng 2,5 trên 4 điểm. Vì vậy đủ ý quan trọng hơn câu chữ bay bổng.",
    },
  ],
};

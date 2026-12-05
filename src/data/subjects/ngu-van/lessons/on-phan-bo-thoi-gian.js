// Ôn thi tốt nghiệp, chặng 1: chia thời gian 120 phút. Định dạng bài học: src/data/README.md.
export default {
  title: "Chia 120 phút làm bài thế nào",
  goals: [
    "Có một kế hoạch thời gian cho từng phần của đề và giữ đúng kế hoạch ấy.",
    "Biết làm gì khi bị chậm giờ để không bỏ trống câu nào.",
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải chia thời gian?" },
    {
      type: "text",
      text: "Đề Ngữ văn có ba phần với số điểm rất khác nhau, nhưng nhiều bạn lại dành quá nhiều thời gian cho Đọc hiểu hoặc cho đoạn văn, đến bài văn 4 điểm thì chỉ còn 30 phút. Kết quả là bài văn thiếu thân bài hoặc không có kết bài. Thời gian nên chia theo số điểm.",
    },
    {
      type: "list",
      items: [
        "Đọc toàn bộ đề: 5 phút. Đọc cả hai câu Viết ngay từ đầu để đầu óc kịp nghĩ.",
        "Đọc hiểu (5 câu, 4 điểm): 25 – 30 phút. Câu 1, 2: 3 phút mỗi câu; câu 3, 4, 5: khoảng 7 phút mỗi câu.",
        "Đoạn văn 200 chữ (2 điểm): 25 phút. 5 phút lập ý, 20 phút viết.",
        "Bài văn 600 chữ (4 điểm): 50 – 55 phút. 5 đến 7 phút lập dàn ý, phần còn lại để viết.",
        "Soát bài: 5 phút. Chính tả, tên tác giả, tác phẩm, dấu câu.",
      ],
    },
    {
      type: "key",
      title: "Quy tắc giữ giờ",
      text: "Đặt mốc trước khi làm: phút thứ 35 phải xong Đọc hiểu, phút thứ 60 phải xong đoạn văn. Đến mốc mà chưa xong thì viết nốt ý đang dở rồi chuyển sang phần sau. Một câu bỏ dở vẫn được điểm từng phần; một câu bỏ trống thì không.",
    },
    { type: "heading", text: "Làm câu nào trước?" },
    {
      type: "list",
      items: [
        "Cách thông thường: làm theo thứ tự đề. Đọc hiểu giúp bạn hiểu văn bản, và đoạn văn nghị luận văn học thường dùng lại chính văn bản ấy.",
        "Nếu bạn hay bị hết giờ: làm Đọc hiểu, rồi làm bài văn 4 điểm, cuối cùng mới làm đoạn văn. Nhớ ghi rõ số câu trên giấy thi.",
        "Đừng đổi qua đổi lại giữa các câu. Mỗi lần đổi, bạn mất vài phút để nhớ lại mình đang viết gì.",
      ],
    },
    { type: "heading", text: "Lập dàn ý nhanh trên giấy nháp" },
    {
      type: "text",
      text: "Dàn ý nháp không cần câu hoàn chỉnh. Chỉ cần vài chữ cho mỗi ý, theo thứ tự sẽ viết, và đánh dấu dẫn chứng đi kèm. Năm phút lập dàn ý giúp bạn viết nhanh hơn và không bị lặp ý, nên không phải là thời gian bị mất.",
    },
    {
      type: "example",
      q: "Đến phút thứ 95, bạn mới viết xong mở bài và hai đoạn thân bài của bài văn 600 chữ. Dàn ý còn hai ý chưa viết và chưa có kết bài. Bạn nên làm gì?",
      steps: [
        "Còn 25 phút, trừ 5 phút soát bài thì còn khoảng 20 phút để viết. Không thể viết hai ý còn lại thật dài.",
        "Viết mỗi ý còn lại thành một đoạn ngắn 3 đến 4 câu: câu nêu ý, một câu lí lẽ, một dẫn chứng gọn.",
        "Dành 3 phút viết kết bài 2 đến 3 câu: khẳng định lại vấn đề và rút ra bài học cho bản thân. Bài có kết bài được trọn điểm cấu trúc.",
        "5 phút cuối soát chính tả, tên riêng. Như vậy bài đủ bố cục và đủ các ý trong hướng dẫn chấm, dù có ý viết ngắn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Theo cách chia thời gian theo điểm số, phần nào nên được dành nhiều thời gian nhất?",
      options: ["Đọc hiểu câu 1 và câu 2", "Đoạn văn nghị luận khoảng 200 chữ", "Bài văn nghị luận khoảng 600 chữ", "Soát lỗi chính tả"],
      answer: 2,
      explain: "Bài văn chiếm 4 trên 10 điểm, nhiều nhất trong đề, nên cần khoảng 50 – 55 phút.",
    },
    {
      kind: "tf",
      q: "Xét các lời khuyên khi làm bài thi Ngữ văn 120 phút.",
      statements: [
        { text: "Nên đọc cả hai câu Viết ngay khi nhận đề.", answer: true, explain: "Đọc sớm giúp bạn nghĩ dần về đề bài trong lúc làm Đọc hiểu, khi bắt đầu viết đã có sẵn ý." },
        { text: "Đến mốc thời gian mà chưa xong một câu thì nên viết tiếp đến khi thật hoàn chỉnh mới chuyển câu.", answer: false, explain: "Nên viết nốt ý đang dở rồi chuyển câu. Câu sau còn nhiều điểm hơn những câu chữ chau chuốt thêm ở câu trước." },
        { text: "Lập dàn ý 5 phút trước khi viết bài văn là lãng phí thời gian.", answer: false, explain: "Dàn ý giúp viết nhanh, không lặp ý, không thiếu ý trong hướng dẫn chấm." },
        { text: "Có thể làm bài văn 4 điểm trước đoạn văn 2 điểm, miễn là ghi rõ số câu.", answer: true, explain: "Thứ tự làm bài là quyền của bạn; chỉ cần ghi đúng số câu để giám khảo chấm." },
      ],
    },
    {
      kind: "choice",
      q: "Còn 10 phút mà bạn chưa viết câu 5 phần Đọc hiểu (1 điểm) và bài văn đã gần xong, chỉ thiếu kết bài. Cách nào hợp lí nhất?",
      options: [
        "Bỏ câu 5, dùng 10 phút chép lại bài văn cho đẹp",
        "Viết kết bài ngắn trong 3 – 4 phút, rồi viết câu 5 khoảng 4 – 5 dòng",
        "Viết thật dài câu 5, bỏ kết bài",
        "Soát chính tả toàn bài, không viết thêm gì",
      ],
      answer: 1,
      explain: "Cả kết bài lẫn câu 5 đều có điểm. Viết gọn cả hai sẽ lấy được nhiều điểm hơn là bỏ một phần.",
    },
  ],
};

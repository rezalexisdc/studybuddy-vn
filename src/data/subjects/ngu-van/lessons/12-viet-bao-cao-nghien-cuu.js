// Lớp 12, chương 9: viết báo cáo kết quả của bài tập dự án. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết báo cáo kết quả của bài tập dự án",
  goals: [
    "Nắm cấu trúc một bản báo cáo kết quả bài tập dự án.",
    "Trình bày quá trình, kết quả và bài học một cách trung thực, rõ ràng, có số liệu và nguồn.",
  ],
  blocks: [
    { type: "heading", text: "Báo cáo dự án khác báo cáo nghiên cứu ở đâu?" },
    {
      type: "text",
      text: "Lớp 10, 11 bạn đã viết báo cáo nghiên cứu một vấn đề. Bài tập dự án thì rộng hơn: một nhóm cùng làm ra một sản phẩm hoặc thực hiện một hoạt động trong một thời gian (một tập san, một buổi triển lãm, một chiến dịch thu gom pin cũ…). Báo cáo dự án kể lại cả quá trình làm, kết quả đạt được và những gì nhóm học được.",
    },
    {
      type: "key",
      title: "Cấu trúc báo cáo",
      text: "1. Tên dự án, nhóm thực hiện, người hướng dẫn, thời gian.\n2. Lí do và mục tiêu: vì sao làm dự án, muốn đạt được gì (mục tiêu đo được).\n3. Quá trình thực hiện: các giai đoạn, phân công, phương pháp (khảo sát, phỏng vấn, đọc tài liệu…).\n4. Kết quả: sản phẩm, số liệu, so với mục tiêu ban đầu.\n5. Đánh giá: điều làm tốt, điều chưa làm được, nguyên nhân.\n6. Bài học và đề xuất cho lần sau.\n7. Tài liệu tham khảo, phụ lục (ảnh, phiếu khảo sát).",
    },
    {
      type: "list",
      items: [
        "Trung thực: báo cáo cả điều chưa làm được. Một báo cáo chỉ toàn thành công khó tin.",
        "Số liệu cụ thể: “thu được 12 kg pin cũ trong 3 tuần” tốt hơn “thu được nhiều pin”.",
        "Văn phong khách quan, câu ngắn; xưng “nhóm chúng em” hoặc “nhóm”.",
        "Dùng phương tiện phi ngôn ngữ (ảnh, biểu đồ, sơ đồ tiến độ) và chú thích rõ.",
        "Ghi nguồn mọi tài liệu, số liệu không phải của nhóm.",
      ],
    },
    {
      type: "example",
      q: "Viết phần “Kết quả” và “Đánh giá” cho dự án “Thu gom pin cũ” (số liệu giả định, viết cho bài học này). Mục tiêu ban đầu: 20 kg pin trong 4 tuần.",
      steps: [
        "Nêu kết quả bằng số liệu: “Sau 4 tuần, nhóm thu được 15 kg pin cũ từ 6 lớp, với 9 thùng thu gom đặt ở hành lang.”",
        "So với mục tiêu: “Kết quả đạt 75% mục tiêu đề ra.” (15 chia 20 bằng 0,75).",
        "Điều làm tốt: “Thùng thu gom có hình minh hoạ dễ hiểu; lớp nào cũng tham gia.”",
        "Điều chưa tốt và nguyên nhân: “Hai tuần đầu lượng pin ít vì nhiều bạn chưa biết chương trình; nhóm truyền thông muộn.”",
        "Bài học, đề xuất: “Lần sau cần thông báo trước một tuần, qua cả buổi chào cờ và nhóm lớp.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Mục tiêu nào được viết tốt nhất cho một bài tập dự án?",
      options: [
        "Làm cho môi trường tốt hơn.",
        "Cố gắng hết sức.",
        "Làm một việc có ích.",
        "Thu gom 20 kg pin cũ trong toàn trường trong 4 tuần.",
      ],
      answer: 3,
      explain: "Mục tiêu tốt cụ thể, đo được, có thời hạn, để cuối dự án so sánh được với kết quả.",
    },
    {
      kind: "choice",
      q: "Vì sao báo cáo dự án nên nói cả những điều chưa làm được?",
      options: [
        "Để báo cáo dài hơn",
        "Để thể hiện sự trung thực và rút ra bài học cho lần sau",
        "Để đổ lỗi cho các thành viên khác",
        "Vì giáo viên bắt buộc phải chấm điểm thấp",
      ],
      answer: 1,
      explain: "Đánh giá trung thực giúp người đọc tin báo cáo và giúp nhóm làm tốt hơn ở dự án sau.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về báo cáo kết quả bài tập dự án.",
      statements: [
        { text: "Báo cáo nên so sánh kết quả đạt được với mục tiêu ban đầu.", answer: true, explain: "So sánh cho thấy dự án thành công đến đâu." },
        { text: "Báo cáo dự án nên dùng giọng văn giàu cảm xúc, nhiều câu cảm thán.", answer: false, explain: "Báo cáo cần văn phong khách quan, rõ ràng." },
        { text: "Ảnh, biểu đồ trong báo cáo cần có chú thích.", answer: true, explain: "Chú thích giúp người đọc hiểu phương tiện phi ngôn ngữ nói gì." },
        { text: "Số liệu lấy từ tài liệu bên ngoài không cần ghi nguồn.", answer: false, explain: "Mọi tài liệu, số liệu không phải của nhóm đều phải ghi nguồn." },
      ],
    },
    {
      kind: "choice",
      q: "Nhóm đặt mục tiêu 40 cuốn sách quyên góp và thu được 50 cuốn. Câu báo cáo nào đúng?",
      options: [
        "Nhóm vượt 25% so với mục tiêu đề ra.",
        "Nhóm đạt 80% mục tiêu đề ra.",
        "Nhóm vượt 10% so với mục tiêu đề ra.",
        "Nhóm chưa đạt mục tiêu.",
      ],
      answer: 0,
      explain: "Thu được hơn mục tiêu 10 cuốn; 10 chia 40 bằng 0,25, tức vượt 25%.",
    },
  ],
};

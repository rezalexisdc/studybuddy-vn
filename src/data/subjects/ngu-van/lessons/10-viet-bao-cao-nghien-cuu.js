// Ngữ văn 10, chương 8: viết báo cáo kết quả nghiên cứu về một vấn đề. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết báo cáo kết quả nghiên cứu về một vấn đề",
  goals: [
    "Nắm được bố cục một báo cáo nghiên cứu: đặt vấn đề, phương pháp, kết quả, kết luận, tài liệu tham khảo.",
    "Biết trình bày kết quả khách quan, có dẫn nguồn, có phương tiện phi ngôn ngữ phù hợp.",
  ],
  blocks: [
    { type: "heading", text: "Báo cáo nghiên cứu là gì?" },
    {
      type: "text",
      text: "Báo cáo nghiên cứu trình bày lại quá trình và kết quả tìm hiểu một vấn đề, ví dụ: “Thói quen đọc sách của học sinh lớp 10 trường em”, “Một số trò chơi dân gian ở quê em”. Báo cáo là văn bản thông tin: khách quan, chính xác, có bằng chứng.",
    },
    {
      type: "key",
      title: "Bố cục báo cáo",
      text: "1. Tên đề tài, người thực hiện.\n2. Đặt vấn đề: lí do chọn đề tài, mục đích, câu hỏi nghiên cứu.\n3. Phương pháp: em đã làm gì để tìm hiểu (khảo sát bằng phiếu hỏi, phỏng vấn, đọc tài liệu, quan sát).\n4. Kết quả: những gì tìm được, có số liệu, bảng, biểu đồ.\n5. Kết luận và đề xuất.\n6. Tài liệu tham khảo.",
    },
    {
      type: "list",
      items: [
        "Phân biệt kết quả (điều tìm thấy) với ý kiến của người viết (đặt ở phần kết luận, đề xuất).",
        "Mọi số liệu nói rõ lấy từ đâu: khảo sát bao nhiêu người, ở đâu, khi nào.",
        "Dẫn nguồn tài liệu đầy đủ; không chép ý người khác mà không ghi nguồn.",
      ],
    },
    {
      type: "example",
      q: "Nhóm em khảo sát 40 bạn lớp 10 về thời gian đọc sách mỗi tuần (số liệu giả định cho bài học). Kết quả: 10 bạn đọc trên 3 giờ, 18 bạn đọc 1 – 3 giờ, 12 bạn đọc dưới 1 giờ. Viết phần kết quả thế nào?",
      steps: [
        "Nêu cách lấy số liệu: “Nhóm phát phiếu hỏi cho 40 học sinh lớp 10 vào tuần thứ hai của tháng…”.",
        "Tính tỉ lệ: 10/40 = 25%; 18/40 = 45%; 12/40 = 30%. Kiểm tra: 25 + 45 + 30 = 100.",
        "Trình bày bằng một biểu đồ cột hoặc biểu đồ tròn ba phần, kèm chú thích.",
        "Viết nhận xét khách quan: “Gần một phần ba số bạn được hỏi đọc dưới 1 giờ mỗi tuần.” Ý kiến và đề xuất (mở thêm góc đọc…) để dành cho phần kết luận.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Phần nào của báo cáo trình bày việc “phát phiếu hỏi cho 40 bạn, phỏng vấn 2 thầy cô”?",
      options: ["Đặt vấn đề", "Kết luận", "Tài liệu tham khảo", "Phương pháp nghiên cứu"],
      answer: 3,
      explain: "Phiếu hỏi, phỏng vấn là cách thu thập thông tin: thuộc phần phương pháp.",
    },
    {
      kind: "choice",
      q: "Khảo sát 50 bạn, có 15 bạn trả lời “có”. Tỉ lệ trả lời “có” là bao nhiêu?",
      options: ["15%", "25%", "30%", "35%"],
      answer: 2,
      explain: "15 : 50 = 0,3, tức 30%.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về báo cáo nghiên cứu.",
      statements: [
        { text: "Báo cáo cần ghi rõ nguồn của số liệu và tài liệu.", answer: true, explain: "Nguồn rõ ràng giúp người đọc tin và kiểm tra được." },
        { text: "Có thể đặt ý kiến riêng lẫn vào phần kết quả cho sinh động.", answer: false, explain: "Kết quả cần khách quan; ý kiến để ở kết luận, đề xuất." },
        { text: "Biểu đồ, bảng giúp trình bày kết quả rõ ràng.", answer: true, explain: "Đó là phương tiện phi ngôn ngữ hữu ích trong báo cáo." },
        { text: "Không cần phần tài liệu tham khảo nếu chỉ khảo sát bạn bè.", answer: false, explain: "Nếu có đọc tài liệu thì phải liệt kê; nếu không, vẫn cần nêu rõ nguồn dữ liệu là cuộc khảo sát." },
      ],
    },
  ],
};

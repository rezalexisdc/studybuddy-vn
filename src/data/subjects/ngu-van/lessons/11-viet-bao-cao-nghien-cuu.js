// Lớp 11, chương 9: viết báo cáo nghiên cứu về một vấn đề tự nhiên, xã hội. Định dạng bài học: src/data/README.md.
export default {
  title: "Viết báo cáo nghiên cứu về một vấn đề tự nhiên, xã hội",
  goals: [
    "Biết các phần của một báo cáo nghiên cứu và viết được từng phần.",
    "Đặt được câu hỏi nghiên cứu rõ ràng và chọn phương pháp thu thập thông tin phù hợp.",
    "Trích dẫn nguồn đúng cách và dùng bảng, biểu đồ để trình bày kết quả.",
  ],
  blocks: [
    { type: "heading", text: "Báo cáo nghiên cứu là gì?" },
    {
      type: "text",
      text: "Báo cáo nghiên cứu trình bày quá trình và kết quả tìm hiểu một vấn đề: bạn hỏi gì, tìm câu trả lời bằng cách nào, tìm được gì, rút ra điều gì. Vấn đề có thể thuộc tự nhiên (chất lượng nước ở con kênh gần trường) hoặc xã hội (thói quen ăn sáng của học sinh). Báo cáo cần khách quan, chính xác, nói rõ nguồn.",
    },
    {
      type: "key",
      title: "Các phần của báo cáo",
      text: "1. Nhan đề: nêu đúng vấn đề nghiên cứu.\n2. Đặt vấn đề: lí do chọn đề tài, mục đích, câu hỏi nghiên cứu, phạm vi.\n3. Phương pháp: khảo sát bằng phiếu hỏi, phỏng vấn, quan sát, đo đạc, đọc tài liệu.\n4. Kết quả: trình bày dữ liệu tìm được, có thể kèm bảng, biểu đồ, ảnh.\n5. Kết luận và đề xuất: trả lời câu hỏi nghiên cứu, nêu hạn chế và kiến nghị.\n6. Tài liệu tham khảo: liệt kê các nguồn đã dùng.",
    },
    { type: "heading", text: "Câu hỏi nghiên cứu tốt" },
    {
      type: "list",
      items: [
        "Cụ thể và trả lời được trong điều kiện của bạn. Chưa tốt: “Học sinh Việt Nam ăn uống thế nào?” Tốt hơn: “Bao nhiêu phần trăm học sinh lớp 11 trường X bỏ bữa sáng, và vì sao?”",
        "Gắn với phạm vi rõ ràng: đối tượng nào, ở đâu, trong thời gian nào.",
        "Phương pháp phải khớp với câu hỏi: hỏi “bao nhiêu phần trăm” thì cần khảo sát số đông; hỏi “vì sao” thì nên phỏng vấn thêm.",
      ],
    },
    {
      type: "list",
      items: [
        "Trích dẫn: lời, số liệu lấy từ người khác phải ghi rõ nguồn (tác giả, tên tài liệu, năm, nơi xuất bản hoặc trang web).",
        "Phân biệt rõ kết quả bạn tìm được với ý kiến của bạn. Kết quả: “68% số bạn được hỏi bỏ bữa sáng ít nhất hai lần một tuần.” Ý kiến: “Theo nhóm, nguyên nhân chính có lẽ là thiếu thời gian.”",
      ],
    },
    {
      type: "example",
      q: "Tình huống (viết cho bài học này): nhóm em khảo sát 120 học sinh lớp 11 về thói quen ăn sáng. Hãy viết phần “Đặt vấn đề” và nêu cách trình bày kết quả.",
      steps: [
        "Lí do: nhiều bạn trong lớp hay mệt, khó tập trung tiết đầu; nhóm nghi ngờ liên quan đến việc bỏ bữa sáng.",
        "Câu hỏi nghiên cứu: “Có bao nhiêu học sinh lớp 11 của trường bỏ bữa sáng, vì sao, và việc đó ảnh hưởng thế nào tới sự tập trung?”",
        "Phạm vi và phương pháp: 120 học sinh khối 11 trong một tháng; phiếu khảo sát cho tất cả, phỏng vấn thêm 10 bạn.",
        "Trình bày kết quả: dùng biểu đồ tròn cho tỉ lệ các mức ăn sáng, biểu đồ cột cho các nguyên nhân; trích vài câu trả lời phỏng vấn tiêu biểu.",
        "Kết luận phải trả lời đúng câu hỏi ban đầu, đồng thời nói rõ hạn chế (chỉ khảo sát một trường, số lượng còn ít).",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu hỏi nghiên cứu nào cụ thể, phù hợp nhất với một nhóm học sinh?",
      options: [
        "Môi trường thế giới đang thay đổi ra sao?",
        "Rác thải là gì?",
        "Mỗi ngày căng tin trường em thải ra bao nhiêu hộp xốp, và có thể thay bằng gì?",
        "Con người có nên bảo vệ môi trường không?",
      ],
      answer: 2,
      explain: "Câu C có đối tượng, phạm vi rõ và có thể trả lời bằng quan sát, đếm, phỏng vấn trong khả năng của học sinh.",
    },
    {
      kind: "choice",
      q: "Phần nào của báo cáo trả lời trực tiếp câu hỏi nghiên cứu và nêu hạn chế, kiến nghị?",
      options: ["Kết luận và đề xuất", "Nhan đề", "Phương pháp", "Tài liệu tham khảo"],
      answer: 0,
      explain: "Kết luận tổng hợp kết quả để trả lời câu hỏi ban đầu, nói rõ hạn chế và đề xuất.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về báo cáo nghiên cứu.",
      statements: [
        { text: "Số liệu lấy từ tài liệu của người khác không cần ghi nguồn nếu đã viết lại bằng lời của mình.", answer: false, explain: "Viết lại bằng lời mình vẫn phải ghi nguồn; không ghi là đạo văn." },
        { text: "Biểu đồ giúp người đọc nắm kết quả nhanh và dễ so sánh hơn.", answer: true, explain: "Biểu đồ tròn hợp với tỉ lệ, biểu đồ cột hợp với so sánh các nhóm." },
        { text: "Câu “Theo nhóm, nguyên nhân có lẽ là thiếu thời gian” là một kết quả khảo sát.", answer: false, explain: "Đó là ý kiến, phỏng đoán của nhóm; kết quả là dữ liệu thu được như tỉ lệ, số lượng, câu trả lời." },
        { text: "Báo cáo nên nói rõ hạn chế của nghiên cứu, như số người được hỏi còn ít.", answer: true, explain: "Nói rõ hạn chế cho thấy sự trung thực và giúp người đọc hiểu đúng kết quả." },
      ],
    },
    {
      kind: "choice",
      q: "Muốn biết “vì sao” học sinh bỏ bữa sáng, phương pháp nào nên thêm vào bên cạnh phiếu khảo sát?",
      options: [
        "Đo nhiệt độ phòng học",
        "Chép kết quả một bài báo bất kì",
        "Đếm số bàn ghế trong căng tin",
        "Phỏng vấn sâu một số bạn để nghe lí do cụ thể",
      ],
      answer: 3,
      explain: "Phiếu khảo sát cho con số; phỏng vấn giúp hiểu nguyên nhân, cảm nghĩ cụ thể.",
    },
  ],
};

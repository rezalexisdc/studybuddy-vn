// Lớp 11, chương 7: văn bản thông tin, bố cục, cách trình bày và thái độ người viết. Định dạng bài học: src/data/README.md.
export default {
  title: "Văn bản thông tin: bố cục, cách trình bày và thái độ người viết",
  goals: [
    "Nhận ra cách tổ chức thông tin của một văn bản: theo thời gian, nhân quả, phân loại, so sánh, mức độ quan trọng.",
    "Nêu được tác dụng của cách trình bày (đề mục, số liệu, phương tiện phi ngôn ngữ).",
    "Nhận ra quan điểm, thái độ của người viết ẩn sau thông tin.",
  ],
  blocks: [
    { type: "heading", text: "Bố cục: thông tin được sắp xếp thế nào?" },
    {
      type: "list",
      items: [
        "Theo trình tự thời gian: các mốc, các bước nối nhau (lịch sử một lễ hội, quy trình làm một việc).",
        "Theo quan hệ nhân quả: nguyên nhân rồi đến kết quả, hoặc ngược lại (vì sao đất bị sạt lở).",
        "Theo phân loại: chia đối tượng thành từng nhóm, mỗi nhóm một đoạn.",
        "Theo so sánh, đối chiếu: đặt hai đối tượng cạnh nhau để thấy giống và khác.",
        "Theo mức độ quan trọng: điều quan trọng nhất trước, chi tiết phụ sau (lối viết tin tức).",
      ],
    },
    {
      type: "key",
      title: "Văn bản thông tin tổng hợp",
      text: "Ở lớp 11, nhiều văn bản thông tin kết hợp nhiều phương thức (thuyết minh xen tự sự, miêu tả, nghị luận) và nhiều phương tiện (chữ, ảnh, sơ đồ, biểu đồ). Khi đọc, hãy hỏi: thông tin chính là gì, được sắp xếp theo cách nào, mỗi phương tiện giúp người đọc hiểu thêm điều gì.",
    },
    { type: "heading", text: "Thái độ của người viết" },
    {
      type: "text",
      text: "Văn bản thông tin có vẻ khách quan, nhưng người viết vẫn để lộ quan điểm qua: việc chọn thông tin nào để đưa, thông tin nào để lên đầu; những từ ngữ đánh giá (đáng lo ngại, đáng mừng, cần thiết); câu kết hoặc lời kêu gọi. Đọc kĩ những chỗ này để biết người viết nghĩ gì.",
    },
    {
      type: "text",
      text: "Đọc văn bản sau, viết cho bài học này (số liệu là giả định, dùng để luyện tập):\n“RÁC NHỰA Ở BÃI BIỂN X\nNăm 2020, nhóm tình nguyện thu gom được 2 tấn rác trên bãi biển X. Năm 2023, con số này tăng lên 5 tấn. Phần lớn là chai nhựa và túi ni lông.\nNguyên nhân chính: lượng khách du lịch tăng nhanh, trong khi bãi biển có quá ít thùng rác; một phần rác do sóng đưa từ nơi khác vào.\nĐiều đáng lo ngại là túi ni lông phải mất hàng trăm năm mới phân huỷ. Nếu không hành động ngay, bãi biển đẹp nhất vùng có thể biến thành bãi rác.\n(Kèm theo: biểu đồ cột lượng rác thu gom qua các năm.)”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Văn bản trên tổ chức thông tin theo cách nào? Biểu đồ có tác dụng gì?”",
      steps: [
        "Đoạn 1 nêu thực trạng (rác tăng từ 2 tấn lên 5 tấn), đoạn 2 nêu nguyên nhân, đoạn 3 nêu hậu quả và lời cảnh báo.",
        "Vậy văn bản đi theo quan hệ nguyên nhân – kết quả (thực trạng, nguyên nhân, hậu quả), có kết hợp trình tự thời gian khi nêu số liệu.",
        "Biểu đồ cột cho người đọc thấy ngay lượng rác tăng qua các năm, dễ so sánh hơn đọc con số trong câu văn.",
        "Trả lời gọn: tổ chức theo quan hệ nhân quả; biểu đồ làm số liệu trực quan, tăng sức thuyết phục.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Người viết thể hiện thái độ gì? Dựa vào đâu?”",
      steps: [
        "Tìm từ ngữ đánh giá: “điều đáng lo ngại”, “nếu không hành động ngay”, “bãi biển đẹp nhất vùng có thể biến thành bãi rác”.",
        "Những từ này cho thấy người viết không chỉ báo tin mà còn lo lắng và muốn kêu gọi.",
        "Trả lời: thái độ lo ngại trước tình trạng rác nhựa, tha thiết kêu gọi mọi người hành động bảo vệ bãi biển.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Một bài viết giới thiệu ba loại đàn dân tộc, mỗi loại một đoạn. Bài viết tổ chức thông tin theo cách nào?",
      options: ["Theo trình tự thời gian", "Theo quan hệ nhân quả", "Theo phân loại đối tượng", "Theo mức độ quan trọng giảm dần"],
      answer: 2,
      explain: "Chia đối tượng (đàn dân tộc) thành từng loại, mỗi loại một đoạn: cách tổ chức theo phân loại.",
    },
    {
      kind: "choice",
      q: "Trong văn bản về rác nhựa ở bãi biển X, câu nào bộc lộ rõ nhất thái độ của người viết?",
      options: [
        "Năm 2020, nhóm tình nguyện thu gom được 2 tấn rác.",
        "Phần lớn là chai nhựa và túi ni lông.",
        "Một phần rác do sóng đưa từ nơi khác vào.",
        "Nếu không hành động ngay, bãi biển đẹp nhất vùng có thể biến thành bãi rác.",
      ],
      answer: 3,
      explain: "Câu này là lời cảnh báo, kêu gọi, cho thấy sự lo lắng của người viết; ba câu còn lại chỉ đưa thông tin.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về văn bản thông tin.",
      statements: [
        { text: "Văn bản thông tin hoàn toàn không thể hiện quan điểm của người viết.", answer: false, explain: "Quan điểm lộ ra qua việc chọn thông tin, từ ngữ đánh giá, câu kết." },
        { text: "Biểu đồ, sơ đồ giúp người đọc nắm thông tin nhanh và trực quan hơn.", answer: true, explain: "Phương tiện phi ngôn ngữ bổ sung, minh hoạ cho phần chữ." },
        { text: "Lối viết tin tức thường đưa thông tin quan trọng nhất lên đầu.", answer: true, explain: "Người đọc chỉ đọc vài câu đầu vẫn nắm được điều chính." },
        { text: "Văn bản thông tin tổng hợp chỉ được dùng một phương thức thuyết minh.", answer: false, explain: "Văn bản thông tin tổng hợp có thể xen tự sự, miêu tả, nghị luận và nhiều phương tiện khác nhau." },
      ],
    },
    {
      kind: "choice",
      q: "Văn bản về rác nhựa nêu “2 tấn” năm 2020 và “5 tấn” năm 2023. Cách dùng số liệu này có tác dụng gì?",
      options: [
        "Cho thấy cụ thể, rõ ràng mức tăng nhanh của rác thải, làm lời cảnh báo có căn cứ",
        "Làm văn bản khó hiểu hơn",
        "Chứng minh khách du lịch không xả rác",
        "Không có tác dụng gì",
      ],
      answer: 0,
      explain: "Con số so sánh qua các năm biến nhận định “rác tăng nhanh” thành điều có thể kiểm chứng, thuyết phục hơn.",
    },
  ],
};

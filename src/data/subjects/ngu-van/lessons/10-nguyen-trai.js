// Ngữ văn 10, chương 5: tác gia Nguyễn Trãi. Định dạng bài học: src/data/README.md.
export default {
  title: "Tác gia Nguyễn Trãi",
  goals: [
    "Nắm được những nét chính về cuộc đời Nguyễn Trãi.",
    "Kể tên các tác phẩm chính và nêu được những nét lớn trong sự nghiệp văn chương của ông.",
    "Hiểu vì sao Nguyễn Trãi là anh hùng dân tộc và danh nhân văn hoá.",
  ],
  blocks: [
    { type: "heading", text: "Cuộc đời" },
    {
      type: "list",
      items: [
        "Nguyễn Trãi (1380 – 1442), hiệu là Ức Trai. Cha là Nguyễn Phi Khanh, mẹ là Trần Thị Thái, con gái của Trần Nguyên Đán.",
        "Năm 1400, ông đỗ Thái học sinh dưới triều Hồ và ra làm quan.",
        "Khi giặc Minh xâm lược, ông tìm theo Lê Lợi, tham gia khởi nghĩa Lam Sơn, là người bày mưu tính kế và soạn thảo nhiều thư từ, văn kiện quan trọng.",
        "Sau chiến thắng, ông hăng hái xây dựng đất nước nhưng bị gièm pha, có lúc lui về ở ẩn ở Côn Sơn.",
        "Năm 1442 ông bị khép oan vào vụ án Lệ Chi Viên và bị tru di tam tộc. Năm 1464, vua Lê Thánh Tông minh oan cho ông.",
        "Năm 1980, nhân kỉ niệm 600 năm ngày sinh, ông được UNESCO vinh danh là danh nhân văn hoá thế giới.",
      ],
    },
    { type: "heading", text: "Sự nghiệp văn chương" },
    {
      type: "list",
      items: [
        "Văn chính luận: “Quân trung từ mệnh tập” (thư từ gửi tướng giặc, viết trong quân), “Bình Ngô đại cáo”. Lập luận sắc bén, lời lẽ khi mềm mỏng khi đanh thép, luôn đứng trên lập trường nhân nghĩa.",
        "Thơ chữ Hán: “Ức Trai thi tập”.",
        "Thơ chữ Nôm: “Quốc âm thi tập”, tập thơ Nôm sớm nhất còn lại đến nay, đặt nền móng cho thơ tiếng Việt; có những câu sáu chữ xen trong bài bảy chữ, đưa nhiều hình ảnh dân dã vào thơ.",
        "Một số tác phẩm khác như “Dư địa chí” (sách địa lí).",
      ],
    },
    {
      type: "key",
      title: "Hai tư tưởng xuyên suốt",
      text: "Tư tưởng nhân nghĩa gắn với yêu nước, thương dân: “Việc nhân nghĩa cốt ở yên dân”. Và tâm hồn yêu thiên nhiên, sống thanh cao, giản dị, thể hiện rõ trong thơ Nôm.",
    },
    {
      type: "example",
      q: "Vì sao có thể nói Nguyễn Trãi vừa là anh hùng dân tộc vừa là nhà văn, nhà thơ lớn?",
      steps: [
        "Anh hùng dân tộc: góp công lớn trong cuộc khởi nghĩa Lam Sơn, giải phóng đất nước khỏi ách đô hộ của nhà Minh.",
        "Nhà văn chính luận kiệt xuất: “Quân trung từ mệnh tập” và “Bình Ngô đại cáo” là những áng văn chính luận mẫu mực.",
        "Nhà thơ lớn: “Ức Trai thi tập” (chữ Hán) và “Quốc âm thi tập” (chữ Nôm), mở đường cho thơ tiếng Việt.",
        "Gắn kết hai mặt ấy là tư tưởng nhân nghĩa, thương dân, và nhân cách thanh cao. Vì vậy ông được vinh danh là danh nhân văn hoá thế giới.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nguyễn Trãi có hiệu là gì?",
      options: ["Tố Như", "Ức Trai", "Bạch Vân", "Tam nguyên Yên Đổ"],
      answer: 1,
      explain: "Nguyễn Trãi hiệu Ức Trai. Tố Như là tự của Nguyễn Du; Bạch Vân cư sĩ là hiệu của Nguyễn Bỉnh Khiêm; Tam nguyên Yên Đổ là cách gọi Nguyễn Khuyến.",
    },
    {
      kind: "choice",
      q: "Tập thơ Nôm của Nguyễn Trãi có tên là gì?",
      options: ["Ức Trai thi tập", "Quân trung từ mệnh tập", "Dư địa chí", "Quốc âm thi tập"],
      answer: 3,
      explain: "“Quốc âm thi tập” là tập thơ chữ Nôm; “Ức Trai thi tập” là thơ chữ Hán.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về Nguyễn Trãi.",
      statements: [
        { text: "Nguyễn Trãi là con của Nguyễn Phi Khanh.", answer: true, explain: "Cha ông là Nguyễn Phi Khanh, mẹ là Trần Thị Thái." },
        { text: "Ông tham gia khởi nghĩa Lam Sơn cùng Lê Lợi.", answer: true, explain: "Ông là mưu thần quan trọng của nghĩa quân Lam Sơn." },
        { text: "Ông mất năm 1442 vì tuổi già, được triều đình an táng trọng thể.", answer: false, explain: "Ông bị khép oan vào vụ án Lệ Chi Viên năm 1442; đến năm 1464 mới được Lê Thánh Tông minh oan." },
        { text: "“Bình Ngô đại cáo” được viết bằng chữ Nôm.", answer: false, explain: "“Bình Ngô đại cáo” viết bằng chữ Hán; bản ta thường đọc là bản dịch." },
      ],
    },
  ],
};

// Ngữ văn 10, chương 5: Bình Ngô đại cáo (Nguyễn Trãi). Định dạng bài học: src/data/README.md.
// Đoạn trích dùng bản dịch của Bùi Kỷ (1888 – 1960), đã thuộc phạm vi công cộng.
export default {
  title: "Bình Ngô đại cáo",
  goals: [
    "Nắm được hoàn cảnh ra đời, thể loại và bố cục của “Bình Ngô đại cáo”.",
    "Phân tích được tư tưởng nhân nghĩa và chân lí về độc lập dân tộc ở phần mở đầu.",
    "Thấy được nghệ thuật lập luận của áng văn chính luận này.",
  ],
  blocks: [
    { type: "heading", text: "Hoàn cảnh và thể loại" },
    {
      type: "text",
      text: "Cuối năm 1427, nghĩa quân Lam Sơn đại thắng, quân Minh phải rút về nước. Đầu năm 1428, Nguyễn Trãi thay lời Lê Lợi viết “Bình Ngô đại cáo” để tuyên bố với toàn dân về việc dẹp yên giặc Ngô (giặc Minh). Tác phẩm viết bằng chữ Hán, theo thể cáo: thể văn nghị luận thời trung đại, thường do vua chúa dùng để trình bày một chủ trương hay công bố một sự kiện; phần nhiều viết bằng văn biền ngẫu (các vế câu sóng đôi).",
    },
    {
      type: "list",
      items: [
        "Phần 1: nêu luận đề chính nghĩa: tư tưởng nhân nghĩa và chân lí về sự tồn tại độc lập của Đại Việt.",
        "Phần 2: tố cáo tội ác của giặc Minh.",
        "Phần 3: tái hiện quá trình khởi nghĩa Lam Sơn, từ những ngày gian khổ đến thắng lợi.",
        "Phần 4: tuyên bố độc lập, khẳng định một kỉ nguyên mới của đất nước.",
      ],
    },
    {
      type: "text",
      text: "Đoạn mở đầu (bản dịch Bùi Kỷ):\n“Từng nghe:\nViệc nhân nghĩa cốt ở yên dân,\nQuân điếu phạt trước lo trừ bạo;\nNhư nước Đại Việt ta từ trước,\nVốn xưng nền văn hiến đã lâu,\nNúi sông bờ cõi đã chia,\nPhong tục Bắc Nam cũng khác;\nTừ Triệu, Đinh, Lý, Trần bao đời gây nền độc lập,\nCùng Hán, Đường, Tống, Nguyên mỗi bên xưng đế một phương;\nTuy mạnh yếu từng lúc khác nhau,\nSong hào kiệt đời nào cũng có.”",
    },
    {
      type: "key",
      title: "Nhân nghĩa là yên dân, trừ bạo",
      text: "Nguyễn Trãi đưa nhân nghĩa (vốn là khái niệm của Nho giáo) gắn với dân và với cuộc chiến chống xâm lược: nhân nghĩa là làm cho dân được yên ổn, và muốn yên dân thì phải trừ kẻ tàn bạo. Như vậy, đánh giặc Minh là việc nhân nghĩa.",
    },
    {
      type: "example",
      q: "Đoạn mở đầu đã khẳng định sự tồn tại độc lập của Đại Việt bằng những yếu tố nào? Nhận xét cách lập luận.",
      steps: [
        "Nền văn hiến lâu đời: “Vốn xưng nền văn hiến đã lâu”.",
        "Lãnh thổ riêng: “Núi sông bờ cõi đã chia”.",
        "Phong tục riêng: “Phong tục Bắc Nam cũng khác”.",
        "Lịch sử, chủ quyền riêng: các triều Triệu, Đinh, Lý, Trần “gây nền độc lập”, ngang hàng với Hán, Đường, Tống, Nguyên “mỗi bên xưng đế một phương”. Thêm nhân tài: “hào kiệt đời nào cũng có”.",
        "Cách lập luận: đi từ nguyên lí chung (nhân nghĩa) đến chân lí cụ thể (Đại Việt độc lập); dùng câu văn biền ngẫu sóng đôi, đặt các triều đại nước ta ngang hàng các triều đại phương Bắc, giọng văn trang trọng, đanh thép, đầy tự hào.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "“Bình Ngô đại cáo” được viết trong hoàn cảnh nào?",
      options: [
        "Khi khởi nghĩa Lam Sơn vừa bùng nổ",
        "Sau khi quân Minh thua trận phải rút về nước, đầu năm 1428",
        "Khi Nguyễn Trãi về ở ẩn ở Côn Sơn",
        "Sau vụ án Lệ Chi Viên",
      ],
      answer: 1,
      explain: "Cuối năm 1427 nghĩa quân thắng lớn; đầu năm 1428 Nguyễn Trãi thay lời Lê Lợi viết bài cáo tuyên bố thắng lợi.",
    },
    {
      kind: "choice",
      q: "Theo Nguyễn Trãi, cốt lõi của “việc nhân nghĩa” là gì?",
      options: ["Mở rộng bờ cõi", "Trọng dụng người tài", "Giữ gìn phong tục", "Yên dân, trừ bạo"],
      answer: 3,
      explain: "“Việc nhân nghĩa cốt ở yên dân, / Quân điếu phạt trước lo trừ bạo”.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về “Bình Ngô đại cáo”.",
      statements: [
        { text: "Tác phẩm viết theo thể cáo, phần lớn bằng văn biền ngẫu.", answer: true, explain: "Cáo là thể văn nghị luận trung đại, thường viết bằng văn biền ngẫu." },
        { text: "Nguyễn Trãi viết bài cáo với danh nghĩa cá nhân mình.", answer: false, explain: "Ông thay lời Lê Lợi để tuyên cáo với toàn dân." },
        { text: "Câu “Từ Triệu, Đinh, Lý, Trần… / Cùng Hán, Đường, Tống, Nguyên…” đặt các triều đại nước ta ngang hàng với phương Bắc.", answer: true, explain: "Hai vế sóng đôi khẳng định Đại Việt có chủ quyền ngang hàng." },
        { text: "Đoạn mở đầu chỉ dùng một yếu tố là lãnh thổ để khẳng định độc lập.", answer: false, explain: "Có nhiều yếu tố: văn hiến, lãnh thổ, phong tục, lịch sử các triều đại, hào kiệt." },
      ],
    },
    {
      kind: "choice",
      q: "Thứ tự bốn phần của bài cáo là gì?",
      options: [
        "Nêu luận đề chính nghĩa → tố cáo tội ác giặc → tái hiện khởi nghĩa Lam Sơn → tuyên bố độc lập",
        "Tố cáo tội giặc → nêu luận đề → tuyên bố độc lập → kể khởi nghĩa",
        "Kể khởi nghĩa → tố cáo tội giặc → nêu luận đề → tuyên bố độc lập",
        "Tuyên bố độc lập → nêu luận đề → kể khởi nghĩa → tố cáo tội giặc",
      ],
      answer: 0,
      explain: "Bài cáo đi từ nguyên lí chính nghĩa, đến thực tiễn tội ác của giặc, cuộc chiến đấu, rồi kết bằng tuyên bố độc lập.",
    },
  ],
};

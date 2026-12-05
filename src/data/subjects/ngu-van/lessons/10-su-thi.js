// Ngữ văn 10, chương 1: đọc sử thi. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc sử thi: người anh hùng và lời kể",
  goals: [
    "Nêu được đặc điểm của sử thi: nhân vật anh hùng, không gian, thời gian, lời kể.",
    "Nhận ra các biện pháp nghệ thuật đặc trưng của sử thi: so sánh phóng đại, lặp lại, miêu tả hoành tráng.",
  ],
  blocks: [
    { type: "heading", text: "Sử thi là gì?" },
    {
      type: "text",
      text: "Sử thi là tác phẩm tự sự dân gian có quy mô lớn, kể về những sự kiện trọng đại của cả cộng đồng thông qua người anh hùng. Sử thi thường được hát, kể trong những dịp lễ hội của cộng đồng. Ở Việt Nam, các dân tộc Tây Nguyên có nhiều sử thi nổi tiếng như “Đăm Săn” (Ê-đê); thế giới có “I-li-át”, “Ô-đi-xê” (Hi Lạp), “Ra-ma-ya-na” (Ấn Độ).",
    },
    {
      type: "list",
      items: [
        "Nhân vật: người anh hùng tiêu biểu cho sức mạnh, phẩm chất và khát vọng của cộng đồng; ngoại hình, sức mạnh, chiến công đều phi thường.",
        "Sự kiện: chiến tranh, chinh phục thiên nhiên, mở mang bờ cõi, việc lớn của cả cộng đồng.",
        "Không gian: rộng lớn, kì vĩ (núi rừng, biển cả, cả cõi trời); thời gian: quá khứ hào hùng.",
        "Lời kể: trang trọng, nhịp nhàng; dùng nhiều so sánh phóng đại, lặp lại từ ngữ, câu, đoạn; có lời người kể hướng về người nghe.",
      ],
    },
    {
      type: "key",
      title: "Vì sao sử thi hay lặp lại?",
      text: "Sử thi được kể, hát trước đông người. Lặp lại giúp người kể dễ nhớ, người nghe dễ theo dõi, và nhấn mạnh vẻ đẹp, sức mạnh của người anh hùng. Phóng đại làm người anh hùng trở nên kì vĩ, xứng với tầm vóc cộng đồng.",
    },
    {
      type: "text",
      text: "Đọc đoạn sau (viết cho bài học này, theo lối kể sử thi):\n“Chàng múa trên cao, gió như bão. Chàng múa dưới thấp, gió như lốc. Ngực chàng rộng như mặt đá bàn, tóc chàng dài như dòng thác đổ. Cả buôn làng đứng xem, ai cũng nói: chàng là con chim đại bàng của núi rừng ta.”",
    },
    {
      type: "example",
      q: "Chỉ ra các biện pháp nghệ thuật sử thi trong đoạn văn và nêu tác dụng.",
      steps: [
        "Lặp cấu trúc: “Chàng múa trên cao… Chàng múa dưới thấp…”; “ngực chàng… tóc chàng…”.",
        "So sánh phóng đại: gió “như bão”, “như lốc”; ngực “như mặt đá bàn”; tóc “như dòng thác đổ”.",
        "Hình ảnh so sánh lấy từ thiên nhiên núi rừng quen thuộc với cộng đồng (đá, thác, đại bàng).",
        "Tác dụng: tô đậm vẻ đẹp và sức mạnh phi thường của người anh hùng; tạo nhịp kể hào hùng; thể hiện niềm tự hào của cả buôn làng.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nhân vật trung tâm của sử thi là ai?",
      options: [
        "Người anh hùng đại diện cho cộng đồng",
        "Một người dân bình thường nghèo khổ",
        "Một con vật thông minh",
        "Một vị quan tham lam",
      ],
      answer: 0,
      explain: "Sử thi kể việc lớn của cộng đồng qua người anh hùng tiêu biểu cho sức mạnh và khát vọng của cộng đồng ấy.",
    },
    {
      kind: "choice",
      q: "“Đăm Săn” là sử thi của dân tộc nào?",
      options: ["Kinh", "Ê-đê", "Mường", "Thái"],
      answer: 1,
      explain: "“Đăm Săn” là sử thi nổi tiếng của người Ê-đê ở Tây Nguyên.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về đặc điểm của sử thi.",
      statements: [
        { text: "Sử thi thường dùng so sánh phóng đại để tả người anh hùng.", answer: true, explain: "Phóng đại làm người anh hùng kì vĩ, phi thường." },
        { text: "Lặp lại trong sử thi là lỗi diễn đạt cần tránh.", answer: false, explain: "Lặp lại là đặc trưng của lối kể sử thi: giúp ghi nhớ, nhấn mạnh, tạo nhịp." },
        { text: "Sử thi thường kể về những việc nhỏ trong đời sống riêng tư của một người.", answer: false, explain: "Sử thi kể về những sự kiện trọng đại của cả cộng đồng." },
        { text: "Sử thi thường được kể, hát trong những dịp sinh hoạt cộng đồng.", answer: true, explain: "Đó là môi trường sống của sử thi, giải thích nhiều đặc điểm lời kể của nó." },
      ],
    },
    {
      kind: "choice",
      q: "Trong đoạn văn viết cho bài học, câu “chàng là con chim đại bàng của núi rừng ta” thể hiện điều gì?",
      options: [
        "Chàng biết bay",
        "Niềm tự hào, ngưỡng mộ của cộng đồng đối với người anh hùng",
        "Cả buôn làng sợ hãi chàng",
        "Chàng đã rời bỏ buôn làng",
      ],
      answer: 1,
      explain: "Lời của cả buôn làng so sánh chàng với đại bàng, loài chim mạnh mẽ của núi rừng: đó là niềm tự hào chung về người anh hùng.",
    },
  ],
};

// Ngữ văn 10, chương 3: thơ tự do và các thể thơ dân tộc. Định dạng bài học: src/data/README.md.
export default {
  title: "Thơ tự do và các thể thơ dân tộc",
  goals: [
    "Nhận biết lục bát, song thất lục bát và thơ tự do.",
    "Nêu được tác dụng của hình thức tự do: dòng thơ dài ngắn, vần và nhịp linh hoạt.",
  ],
  blocks: [
    { type: "heading", text: "Các thể thơ dân tộc" },
    {
      type: "list",
      items: [
        "Lục bát: cặp dòng 6 chữ và 8 chữ luân phiên; chữ 6 dòng sáu vần với chữ 6 dòng tám, chữ 8 dòng tám vần với chữ 6 dòng sáu tiếp theo. Thể thơ của ca dao, của Truyện Kiều.",
        "Song thất lục bát: mỗi khổ bốn dòng gồm hai dòng 7 chữ, một dòng 6 chữ, một dòng 8 chữ. Giọng thơ thích hợp diễn tả nỗi buồn triền miên, thường dùng trong ngâm khúc (như “Chinh phụ ngâm” bản diễn Nôm).",
      ],
    },
    { type: "heading", text: "Thơ tự do" },
    {
      type: "text",
      text: "Thơ tự do không quy định số chữ trong dòng, số dòng trong khổ, cách gieo vần hay nhịp. Dòng thơ có thể rất ngắn hoặc rất dài, có khi không có vần. Hình thức tự do giúp nhà thơ đi sát theo dòng cảm xúc: cảm xúc dồn nén thì dòng ngắn, cảm xúc tuôn trào thì dòng dài.",
    },
    {
      type: "key",
      title: "Khi đọc thơ tự do, hãy nhìn hình thức",
      text: "Dòng thơ đột ngột ngắn lại, một chữ đứng riêng một dòng, một câu ngắt làm hai dòng: đó đều là dụng ý. Hỏi: chỗ ngắt ấy làm nổi bật từ nào, cảm xúc nào?",
    },
    {
      type: "text",
      text: "Đọc đoạn thơ sau (viết cho bài học này):\n“Con đường đến trường\nmười hai năm\ntôi đã đi bằng đôi chân\nbằng chiếc xe đạp cũ của chị\nbằng cả những buổi sáng mẹ đứng ở cổng\nnhìn theo.\nNgày mai\ntôi đi một mình.”",
    },
    {
      type: "example",
      q: "Chỉ ra dấu hiệu thơ tự do và nêu tác dụng của hai dòng “nhìn theo.” và “Ngày mai”.",
      steps: [
        "Số chữ mỗi dòng khác nhau (từ 2 đến 9 chữ), không có vần cố định: thơ tự do.",
        "Điệp từ “bằng” ở ba dòng liền nhau làm các dòng dài dần, như kỉ niệm cứ thế dâng lên.",
        "“nhìn theo.” đứng riêng một dòng, ngắn và có dấu chấm: hình ảnh mẹ được tách ra, đọng lại, gợi tình thương lặng lẽ.",
        "“Ngày mai” cũng đứng riêng, mở ra sự chia tay tuổi học trò; câu cuối ngắn gọn “tôi đi một mình” gợi bâng khuâng, trưởng thành.",
        "Tác dụng chung: hình thức tự do đi sát dòng cảm xúc, chỗ ngắt dòng tạo khoảng lặng cho người đọc.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Một khổ thơ gồm hai dòng 7 chữ, một dòng 6 chữ, một dòng 8 chữ. Đó là thể thơ nào?",
      options: ["Lục bát", "Song thất lục bát", "Thất ngôn tứ tuyệt", "Thơ tự do"],
      answer: 1,
      explain: "Song thất (hai dòng bảy) lục bát (một dòng sáu, một dòng tám).",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về thơ tự do.",
      statements: [
        { text: "Thơ tự do không quy định số chữ trong mỗi dòng.", answer: true, explain: "Dòng thơ dài ngắn tuỳ cảm xúc." },
        { text: "Thơ tự do bắt buộc không được có vần.", answer: false, explain: "Thơ tự do có thể có vần hoặc không; vần không theo quy định cố định." },
        { text: "Một từ đứng riêng một dòng thường được nhà thơ cố ý làm nổi bật.", answer: true, explain: "Cách ngắt dòng là một phương tiện nghệ thuật của thơ tự do." },
        { text: "Thơ tự do dễ viết nên không có giá trị nghệ thuật.", answer: false, explain: "Hình thức tự do đòi hỏi nhà thơ tạo nhịp điệu từ chính cảm xúc; nhiều bài thơ tự do rất giàu nghệ thuật." },
      ],
    },
    {
      kind: "choice",
      q: "Trong đoạn thơ viết cho bài học, phép điệp “bằng… bằng… bằng…” có tác dụng gì?",
      options: [
        "Liệt kê các phương tiện giao thông hiện đại",
        "Gợi những kỉ niệm, những người thân đã cùng “tôi” đi suốt mười hai năm, cảm xúc dâng dần",
        "Thể hiện sự chán nản của người đi học",
        "Làm đoạn thơ có vần",
      ],
      answer: 1,
      explain: "Mỗi “bằng” thêm một kỉ niệm (đôi chân, xe đạp của chị, ánh mắt mẹ), dòng thơ dài dần như cảm xúc dâng lên.",
    },
  ],
};

// Lớp 12, chương 3: đọc thơ trữ tình hiện đại. Định dạng bài học: src/data/README.md.
export default {
  title: "Đọc thơ trữ tình hiện đại: ngôn từ, hình tượng, cảm xúc",
  goals: [
    "Nhận ra cái mới của thơ trữ tình hiện đại so với thơ trung đại.",
    "Phân tích ngôn từ, hình tượng và mạch cảm xúc của một bài thơ hiện đại chưa học.",
  ],
  blocks: [
    { type: "heading", text: "Thơ hiện đại mới ở chỗ nào?" },
    {
      type: "list",
      items: [
        "Thể thơ tự do hơn: thơ tám chữ, thơ tự do, thơ văn xuôi; vần, nhịp linh hoạt, không cần niêm luật.",
        "Cái tôi hiện rõ: nhà thơ nói trực tiếp những cảm xúc rất riêng, kể cả nỗi buồn, nỗi cô đơn.",
        "Ngôn từ gần lời nói hằng ngày, nhưng được chọn lọc để tạo sức gợi; có từ ngữ mới, kết hợp từ lạ.",
        "Hình tượng mang nhiều tầng nghĩa: một hình ảnh có thể vừa thực vừa tượng trưng cho cả một tâm trạng.",
      ],
    },
    {
      type: "key",
      title: "Ba câu hỏi cho mỗi bài thơ",
      text: "1. Ngôn từ: từ nào lạ, đắt, được lặp lại? Câu thơ có gì khác thường (đảo trật tự, câu hỏi, câu cảm)?\n2. Hình tượng: hình ảnh trung tâm là gì? Nó tả cái gì, và gợi điều gì?\n3. Cảm xúc: cảm xúc mở đầu ra sao, biến đổi thế nào qua các khổ, kết lại ở đâu?",
    },
    {
      type: "text",
      text: "Ví dụ, hai câu mở đầu “Đây thôn Vĩ Dạ” của Hàn Mặc Tử:\n“Sao anh không về chơi thôn Vĩ?\nNhìn nắng hàng cau nắng mới lên.”\nCâu hỏi tu từ vừa như lời trách nhẹ, vừa như lời mời; chữ “nắng” lặp lại hai lần làm cảnh tràn ngập ánh sáng. Ngôn từ giản dị mà cảm xúc rất riêng.",
    },
    {
      type: "text",
      text: "Đọc bài thơ sau, viết cho bài học này:\n“Ga xép\nChuyến tàu đêm đi qua\nđể lại sân ga một ngọn đèn vàng\nvà tôi\nđứng mãi\ntrong tiếng còi đã tắt\n\nngười ta bảo ga nhỏ thì tàu không đỗ\nmà sao lòng tôi\ncứ đỗ lại\nmột người.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra nét hiện đại trong hình thức của bài thơ.”",
      steps: [
        "Thể thơ: dòng dài ngắn khác nhau (từ 2 đến 10 chữ), không theo số chữ cố định. Đó là thơ tự do.",
        "Không viết hoa đầu dòng, ngắt dòng ở những chỗ bất ngờ (“và tôi / đứng mãi”). Ngắt dòng tạo khoảng lặng, như nhịp thở của người đứng chờ.",
        "Ngôn từ rất đời thường (“người ta bảo”), không dùng điển cố.",
        "Trả lời: thể thơ tự do, cách ngắt dòng tự do và ngôn ngữ đời thường là những nét hiện đại.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Phân tích hình tượng và cảm xúc trong hai dòng cuối “cứ đỗ lại / một người”.”",
      steps: [
        "Tìm chỗ khác thường: chữ “đỗ” vốn dùng cho tàu, nay dùng cho “lòng tôi”. Đây là cách kết hợp từ lạ.",
        "Đặt cạnh ý trước: ga nhỏ thì tàu không đỗ, tức là chuyến tàu đã đi, người đã đi.",
        "Nghĩa: người đi rồi, nhưng hình bóng người ấy ở lại trong lòng. Lòng tôi như một sân ga nhỏ vẫn giữ một người.",
        "Cảm xúc: nhớ nhung, lưu luyến, có chút cô đơn (“đứng mãi”, “tiếng còi đã tắt”).",
        "Viết gọn: nêu từ ngữ đặc biệt, giải thích nghĩa, gọi tên cảm xúc, nhận xét về cách diễn đạt mới lạ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Bài thơ “Ga xép” được viết theo thể thơ nào?",
      options: ["Lục bát", "Thơ tự do", "Thất ngôn bát cú", "Thơ năm chữ"],
      answer: 1,
      explain: "Các dòng dài ngắn không đều, không theo số chữ cố định nên là thơ tự do.",
    },
    {
      kind: "choice",
      q: "Hình ảnh “ngọn đèn vàng” còn lại trên sân ga gợi điều gì về tâm trạng chủ thể trữ tình?",
      options: [
        "Sự vui vẻ, náo nhiệt",
        "Sự giận dữ vì lỡ tàu",
        "Sự hờ hững với chuyến đi",
        "Sự lẻ loi, vắng lặng sau khi người đi",
      ],
      answer: 3,
      explain: "Tàu đã đi, chỉ còn một ngọn đèn: cảnh vắng, gợi nỗi cô đơn và lưu luyến của người ở lại.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về thơ trữ tình hiện đại.",
      statements: [
        { text: "Thơ trữ tình hiện đại bắt buộc phải tuân theo niêm luật chặt chẽ.", answer: false, explain: "Niêm luật chặt là đặc điểm của thơ Đường luật trung đại; thơ hiện đại tự do hơn." },
        { text: "Cách ngắt dòng có thể góp phần tạo nhịp điệu và cảm xúc.", answer: true, explain: "Ngắt dòng ở chỗ bất ngờ tạo khoảng lặng, nhấn mạnh từ ngữ." },
        { text: "Trong “Đây thôn Vĩ Dạ”, câu “Sao anh không về chơi thôn Vĩ?” là một câu hỏi tu từ.", answer: true, explain: "Câu hỏi không nhằm lấy thông tin mà để bày tỏ cảm xúc: vừa trách, vừa mời." },
        { text: "Khi phân tích hình tượng thơ, chỉ cần nói nghĩa thực của hình ảnh.", answer: false, explain: "Cần nói cả nghĩa biểu tượng, tức điều hình ảnh gợi ra về tâm trạng, suy nghĩ." },
      ],
    },
    {
      kind: "choice",
      q: "Câu trả lời nào phân tích tốt nhất chữ “đỗ” trong “lòng tôi / cứ đỗ lại / một người”?",
      options: [
        "“Đỗ” là thi đỗ, chủ thể trữ tình vừa thi đỗ.",
        "“Đỗ” chỉ việc tàu dừng ở ga.",
        "“Đỗ” vốn dùng cho tàu xe, được dùng cho “lòng tôi”: người đã đi nhưng hình bóng ở lại trong lòng, thể hiện nỗi nhớ sâu đậm.",
        "Đây là từ dùng sai, cần sửa thành “nhớ”.",
      ],
      answer: 2,
      explain: "Cách kết hợp từ lạ chính là chỗ sáng tạo của bài thơ; phân tích cần nói nghĩa gốc, nghĩa mới và cảm xúc.",
    },
  ],
};

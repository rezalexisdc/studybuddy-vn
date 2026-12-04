// Lớp 11, chương 8: biện pháp lặp cấu trúc và đối. Định dạng bài học: src/data/README.md.
export default {
  title: "Biện pháp lặp cấu trúc và đối",
  goals: [
    "Nhận ra biện pháp lặp cấu trúc và biện pháp đối trong thơ, văn.",
    "Phân biệt lặp cấu trúc với đối.",
    "Nêu được tác dụng của hai biện pháp trong một ngữ cảnh cụ thể.",
  ],
  blocks: [
    { type: "heading", text: "Lặp cấu trúc" },
    {
      type: "text",
      text: "Lặp cấu trúc là lặp lại một kiểu sắp xếp từ ngữ (một khuôn câu, một khuôn cụm từ) ở nhiều câu, nhiều dòng liền nhau. Các vị trí trong khuôn được điền những từ khác nhau.",
    },
    {
      type: "text",
      text: "Ví dụ trong Truyện Kiều, đoạn Kiều ở lầu Ngưng Bích:\n“Buồn trông cửa bể chiều hôm, …\nBuồn trông ngọn nước mới sa, …\nBuồn trông nội cỏ rầu rầu, …\nBuồn trông gió cuốn mặt duềnh, …”\nKhuôn “Buồn trông + một cảnh vật” lặp lại bốn lần.",
    },
    {
      type: "key",
      title: "Tác dụng của lặp cấu trúc",
      text: "Tạo nhịp điệu, sự nhịp nhàng cho câu thơ, câu văn.\nNhấn mạnh, khắc sâu một ý, một cảm xúc (mỗi lần lặp là một lần tăng thêm).\nLiên kết các câu, các đoạn với nhau.\nTrong văn nghị luận, tạo giọng hùng hồn, tăng sức thuyết phục.",
    },
    { type: "heading", text: "Đối" },
    {
      type: "text",
      text: "Đối là đặt hai vế (hai dòng, hai cụm từ) cạnh nhau, cân xứng về số tiếng, về từ loại, và về ý nghĩa (tương đồng hoặc tương phản). Thơ Đường luật, câu đối, văn tế, phú dùng rất nhiều phép đối.",
    },
    {
      type: "text",
      text: "Ví dụ trong bài “Tự tình” (bài II) của Hồ Xuân Hương:\n“Xiên ngang mặt đất rêu từng đám,\nĐâm toạc chân mây đá mấy hòn.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra phép đối trong hai câu thơ trên và nêu tác dụng.”",
      steps: [
        "Đặt hai câu thẳng hàng: “Xiên ngang” đối “Đâm toạc” (động từ mạnh); “mặt đất” đối “chân mây”; “rêu từng đám” đối “đá mấy hòn”. Hai câu cân xứng về số tiếng, từ loại và ý.",
        "Nghĩa: rêu, đá vốn nhỏ bé, tĩnh lặng mà như cũng phải “xiên ngang”, “đâm toạc” để vươn lên.",
        "Tác dụng: phép đối (cùng với đảo ngữ, đưa động từ lên đầu câu) làm hai câu thơ cân đối, mạnh mẽ, nhấn mạnh sự phẫn uất và khát vọng vượt lên số phận của nhân vật trữ tình.",
      ],
    },
    {
      type: "text",
      text: "Đọc đoạn văn sau, viết cho bài học này:\n“Ta học để hiểu mình. Ta học để hiểu người. Ta học để không ai có thể lừa mình bằng những điều mình không biết.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Đoạn văn dùng biện pháp gì? Tác dụng?”",
      steps: [
        "Ba câu cùng khuôn “Ta học để + mục đích”: biện pháp lặp cấu trúc.",
        "Câu thứ ba dài hơn, ý mở rộng hơn: mục đích của việc học được đẩy lên dần.",
        "Tác dụng: tạo nhịp văn dồn dập, giọng khẳng định; nhấn mạnh nhiều ý nghĩa của việc học; liên kết ba câu thành một khối chặt chẽ.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Điểm khác nhau chính giữa đối và lặp cấu trúc là gì?",
      options: [
        "Lặp cấu trúc chỉ có trong văn xuôi, đối chỉ có trong thơ",
        "Đối đòi hỏi hai vế cân xứng từng vị trí về số tiếng, từ loại và ý nghĩa; lặp cấu trúc chỉ cần lặp lại một khuôn câu",
        "Đối là lặp lại nguyên văn một từ",
        "Hai biện pháp hoàn toàn giống nhau",
      ],
      answer: 1,
      explain: "Đối là sự sóng đôi cân xứng giữa hai vế; lặp cấu trúc là dùng lại một khuôn câu nhiều lần, các vế không bắt buộc cân xứng từng chữ.",
    },
    {
      kind: "choice",
      q: "Dòng nào (viết cho bài học này) có phép đối?",
      options: [
        "Hôm nay trời nắng đẹp lắm",
        "Em đi học, em đi học, em đi học",
        "Sáng ra đồng gặt lúa, tối về đèn đọc thư",
        "Con mèo nằm ngủ trên hiên nhà",
      ],
      answer: 2,
      explain: "“Sáng ra đồng” đối “tối về đèn”, “gặt lúa” đối “đọc thư”: hai vế cân xứng về số tiếng, từ loại, ý nghĩa.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về hai biện pháp.",
      statements: [
        { text: "Khuôn “Buồn trông + cảnh vật” lặp bốn lần trong đoạn Kiều ở lầu Ngưng Bích là lặp cấu trúc.", answer: true, explain: "Cùng một khuôn, điền những cảnh vật khác nhau." },
        { text: "Lặp cấu trúc chỉ làm câu văn dài thêm, không có tác dụng nghệ thuật.", answer: false, explain: "Nó tạo nhịp điệu, nhấn mạnh và liên kết câu." },
        { text: "Trong hai câu “Xiên ngang mặt đất rêu từng đám, / Đâm toạc chân mây đá mấy hòn”, “mặt đất” đối với “chân mây”.", answer: true, explain: "Hai cụm cùng chỉ không gian, cùng vị trí trong câu: đối nhau." },
        { text: "Phép đối không bao giờ xuất hiện trong văn tế.", answer: false, explain: "Văn tế viết theo lối biền ngẫu, dùng phép đối rất nhiều, như “Súng giặc đất rền; lòng dân trời tỏ.”" },
      ],
    },
    {
      kind: "choice",
      q: "Trong văn nghị luận, lặp cấu trúc thường được dùng để làm gì?",
      options: [
        "Tạo giọng văn hùng hồn, nhấn mạnh ý và tăng sức thuyết phục",
        "Che giấu luận điểm",
        "Thay cho bằng chứng",
        "Làm người đọc bối rối",
      ],
      answer: 0,
      explain: "Những câu cùng khuôn, nối nhau dồn dập, khiến lập luận mạnh mẽ và dễ nhớ.",
    },
  ],
};

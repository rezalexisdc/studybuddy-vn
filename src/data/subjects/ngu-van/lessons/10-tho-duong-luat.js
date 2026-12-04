// Ngữ văn 10, chương 3: thơ Đường luật và thơ Nôm Đường luật. Định dạng bài học: src/data/README.md.
export default {
  title: "Thơ Đường luật và thơ Nôm Đường luật",
  goals: [
    "Nhận biết hai thể thơ Đường luật chính: thất ngôn bát cú và tứ tuyệt (ngũ ngôn, thất ngôn).",
    "Hiểu các khái niệm luật, niêm, vần, đối và bố cục đề – thực – luận – kết.",
    "Thấy được nét riêng của thơ Nôm Đường luật Việt Nam.",
  ],
  blocks: [
    { type: "heading", text: "Thơ Đường luật là gì?" },
    {
      type: "text",
      text: "Thơ Đường luật là thể thơ được định hình chặt chẽ vào đời Đường ở Trung Quốc, rồi được các nhà thơ Việt Nam dùng suốt thời trung đại, viết bằng chữ Hán và cả chữ Nôm. Hai dạng hay gặp: thất ngôn bát cú (8 câu, mỗi câu 7 chữ) và tứ tuyệt (4 câu, mỗi câu 5 hoặc 7 chữ).",
    },
    {
      type: "list",
      items: [
        "Luật: quy định bằng (thanh huyền, ngang) và trắc (sắc, hỏi, ngã, nặng) ở các chữ thứ 2, 4, 6 của mỗi câu.",
        "Niêm: chữ thứ 2 của hai câu “dính” với nhau phải cùng thanh (bằng với bằng, trắc với trắc), giúp bài thơ liền mạch.",
        "Vần: thường là một vần bằng, gieo ở cuối câu 1, 2, 4, 6, 8 (bài bát cú).",
        "Đối: trong bài bát cú, câu 3 đối với câu 4, câu 5 đối với câu 6 (đối về từ loại và ý).",
        "Bố cục bát cú: đề (câu 1 – 2), thực (3 – 4), luận (5 – 6), kết (7 – 8). Cũng có thể đọc theo bốn câu đầu tả cảnh, bốn câu sau tả tình.",
      ],
    },
    {
      type: "key",
      title: "Thơ Nôm Đường luật: nét Việt trong khuôn Đường",
      text: "Các nhà thơ Việt viết thơ Đường luật bằng chữ Nôm, đưa vào đó tiếng nói hằng ngày, thành ngữ, tục ngữ, hình ảnh làng quê. Có khi còn phá cách (như câu sáu chữ xen trong bài bảy chữ ở thơ Nguyễn Trãi). Hồ Xuân Hương, Nguyễn Khuyến, Tú Xương là những tên tuổi tiêu biểu.",
    },
    {
      type: "text",
      text: "Đọc bài thơ “Bánh trôi nước” của Hồ Xuân Hương:\n“Thân em vừa trắng lại vừa tròn\nBảy nổi ba chìm với nước non\nRắn nát mặc dầu tay kẻ nặn\nMà em vẫn giữ tấm lòng son.”",
    },
    {
      type: "example",
      q: "Xác định thể thơ, vần của bài “Bánh trôi nước” và chỉ ra nét Việt trong bài.",
      steps: [
        "Bốn câu, mỗi câu bảy chữ: thất ngôn tứ tuyệt (viết bằng chữ Nôm).",
        "Vần: “tròn” – “non” – “son”, một vần bằng ở cuối câu 1, 2, 4.",
        "Nét Việt: dùng thành ngữ dân gian “bảy nổi ba chìm”; hình ảnh chiếc bánh trôi quen thuộc; cách xưng “thân em” gần với ca dao.",
        "Ý nghĩa: bài thơ vừa tả bánh trôi, vừa nói thân phận người phụ nữ chìm nổi, phụ thuộc, nhưng vẫn giữ “tấm lòng son” thuỷ chung, trong sạch.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Một bài thơ có 4 câu, mỗi câu 7 chữ, theo luật Đường. Đó là thể:",
      options: ["Thất ngôn bát cú", "Ngũ ngôn tứ tuyệt", "Thất ngôn tứ tuyệt", "Song thất lục bát"],
      answer: 2,
      explain: "Thất ngôn (7 chữ), tứ tuyệt (4 câu).",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về thơ thất ngôn bát cú Đường luật.",
      statements: [
        { text: "Câu 3 đối với câu 4, câu 5 đối với câu 6.", answer: true, explain: "Đó là hai cặp câu thực và luận, bắt buộc đối." },
        { text: "Bố cục thường được chia thành đề, thực, luận, kết.", answer: true, explain: "Mỗi phần hai câu." },
        { text: "Thơ Đường luật chỉ được viết bằng chữ Hán.", answer: false, explain: "Các nhà thơ Việt còn viết thơ Đường luật bằng chữ Nôm." },
        { text: "Vần trong bài bát cú thường gieo ở cuối các câu 2, 3, 5, 7.", answer: false, explain: "Vần gieo ở cuối câu 1, 2, 4, 6, 8." },
      ],
    },
    {
      kind: "choice",
      q: "Trong bài “Bánh trôi nước”, thành ngữ “bảy nổi ba chìm” gợi điều gì về thân phận người phụ nữ?",
      options: [
        "Cuộc sống giàu sang, sung sướng",
        "Cuộc đời lênh đênh, chìm nổi, nhiều vất vả",
        "Người phụ nữ giỏi bơi lội",
        "Người phụ nữ thích đi xa",
      ],
      answer: 1,
      explain: "Tả bánh trôi khi luộc lúc nổi lúc chìm, đồng thời gợi cuộc đời long đong, không tự quyết định được của người phụ nữ xưa.",
    },
    {
      kind: "choice",
      q: "Câu thơ nào thể hiện rõ nhất bản lĩnh, phẩm chất của “em” trong bài “Bánh trôi nước”?",
      options: [
        "Thân em vừa trắng lại vừa tròn",
        "Bảy nổi ba chìm với nước non",
        "Rắn nát mặc dầu tay kẻ nặn",
        "Mà em vẫn giữ tấm lòng son",
      ],
      answer: 3,
      explain: "Chữ “mà”, “vẫn” khẳng định: dù số phận do người khác định đoạt, em vẫn giữ tấm lòng thuỷ chung, trong sạch.",
    },
  ],
};

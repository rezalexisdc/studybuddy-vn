// Ngữ văn 10, chương 7: lỗi liên kết, mạch lạc trong đoạn văn và văn bản. Định dạng bài học: src/data/README.md.
export default {
  title: "Lỗi liên kết, mạch lạc trong đoạn văn và văn bản",
  goals: [
    "Hiểu mạch lạc (các câu cùng hướng về một chủ đề, theo trình tự hợp lí) và liên kết (các câu nối với nhau bằng phương tiện ngôn ngữ).",
    "Nhận ra và sửa lỗi lạc chủ đề, lỗi sắp xếp ý, lỗi thiếu hoặc dùng sai phương tiện liên kết.",
  ],
  blocks: [
    { type: "heading", text: "Mạch lạc và liên kết" },
    {
      type: "list",
      items: [
        "Mạch lạc: các câu, các đoạn cùng nói về một chủ đề và được sắp xếp theo một trình tự hợp lí (thời gian, không gian, nguyên nhân – kết quả, từ khái quát đến cụ thể…).",
        "Liên kết: các câu được nối với nhau bằng phép lặp (lặp từ), phép thế (dùng đại từ, từ đồng nghĩa), phép nối (vì vậy, tuy nhiên, ngoài ra…), phép liên tưởng.",
      ],
    },
    {
      type: "key",
      title: "Ba lỗi hay gặp",
      text: "1. Lạc chủ đề: có câu không liên quan tới chủ đề đoạn. 2. Sắp xếp ý lộn xộn: ý sau lẽ ra phải đứng trước. 3. Dùng sai từ nối: dùng “vì vậy” khi hai câu không có quan hệ nhân quả, dùng “tuy nhiên” khi không có ý đối lập.",
    },
    {
      type: "text",
      text: "Đoạn văn có lỗi (viết cho bài học này):\n“Tự học là kĩ năng quan trọng nhất của học sinh. Tuy nhiên, người biết tự học sẽ chủ động tìm kiếm kiến thức. Trường em có một thư viện rất rộng. Vì vậy, họ không phụ thuộc hoàn toàn vào thầy cô.”",
    },
    {
      type: "example",
      q: "Chỉ ra lỗi liên kết, mạch lạc trong đoạn văn trên và sửa lại.",
      steps: [
        "Câu 2 dùng “Tuy nhiên” nhưng không có ý đối lập với câu 1: sai phép nối. Thay bằng “Bởi lẽ” hoặc bỏ từ nối.",
        "Câu 3 nói về thư viện trường: lạc chủ đề (tự học). Bỏ, hoặc viết lại cho gắn với chủ đề.",
        "Câu 4 có “họ” thế cho “người biết tự học” ở câu 2 nhưng bị câu 3 chen vào giữa nên người đọc khó nhận ra.",
        "Đoạn đã sửa: “Tự học là kĩ năng quan trọng nhất của học sinh. Bởi lẽ, người biết tự học sẽ chủ động tìm kiếm kiến thức. Vì vậy, họ không phụ thuộc hoàn toàn vào thầy cô, và có thể tiếp tục học suốt đời.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Trong câu “Lan học rất giỏi. Tuy nhiên, Lan được chọn đi thi học sinh giỏi.”, lỗi là gì?",
      options: [
        "Dùng sai phép nối “Tuy nhiên” (hai câu có quan hệ nhân quả, không đối lập)",
        "Lặp từ “Lan”",
        "Thiếu chủ ngữ",
        "Không có lỗi",
      ],
      answer: 0,
      explain: "Học giỏi nên được chọn: quan hệ nhân quả. Phải dùng “Vì vậy”, “Nhờ đó”.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về liên kết và mạch lạc.",
      statements: [
        { text: "Một đoạn văn có đủ từ nối vẫn có thể thiếu mạch lạc nếu có câu lạc chủ đề.", answer: true, explain: "Liên kết là hình thức; mạch lạc là nội dung thống nhất. Cần cả hai." },
        { text: "Dùng đại từ “ông ấy” thay cho “Nguyễn Trãi” ở câu sau là phép thế.", answer: true, explain: "Phép thế dùng đại từ hoặc từ đồng nghĩa thay cho từ ngữ đã có." },
        { text: "“Vì vậy” dùng để nối hai câu có ý đối lập.", answer: false, explain: "“Vì vậy” chỉ quan hệ nhân quả; ý đối lập dùng “tuy nhiên”, “nhưng”." },
        { text: "Sắp xếp ý theo trình tự hợp lí là một yêu cầu của mạch lạc.", answer: true, explain: "Ý lộn xộn khiến văn bản thiếu mạch lạc dù cùng chủ đề." },
      ],
    },
    {
      kind: "choice",
      q: "Từ nối nào phù hợp để điền vào chỗ trống: “Mạng xã hội giúp ta kết nối với bạn bè. … nó cũng có thể khiến ta xa cách người ngồi ngay bên cạnh.”",
      options: ["Vì vậy,", "Ngoài ra,", "Thế nhưng,", "Do đó,"],
      answer: 2,
      explain: "Hai câu có ý đối lập (kết nối – xa cách), cần từ nối chỉ quan hệ tương phản.",
    },
  ],
};

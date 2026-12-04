// Ngữ văn 10, chương 7: lỗi về trật tự từ và cách sửa. Định dạng bài học: src/data/README.md.
export default {
  title: "Lỗi về trật tự từ và cách sửa",
  goals: [
    "Hiểu rằng trong tiếng Việt, đổi trật tự từ có thể đổi nghĩa của câu.",
    "Nhận ra và sửa lỗi sắp xếp trật tự từ làm câu sai nghĩa, mơ hồ hoặc khó hiểu.",
  ],
  blocks: [
    { type: "heading", text: "Trật tự từ quan trọng thế nào?" },
    {
      type: "text",
      text: "Tiếng Việt không biến đổi hình thức từ; nghĩa của câu phụ thuộc nhiều vào trật tự từ. “Chưa ăn” khác “ăn chưa”; “không rất đẹp” sai, phải là “rất không đẹp” hoặc “không đẹp lắm”. Đặt một từ sai chỗ, câu có thể sai nghĩa, mơ hồ hoặc buồn cười.",
    },
    {
      type: "list",
      items: [
        "Đặt sai vị trí từ bổ nghĩa: “Em đã đọc cuốn sách mà cô giáo tặng hôm qua” (hôm qua đọc hay hôm qua tặng?). Sửa tuỳ ý muốn: “Hôm qua, em đã đọc cuốn sách cô giáo tặng” hoặc “Em đã đọc cuốn sách cô giáo tặng em hôm qua”.",
        "Đặt sai vị trí phó từ: “Trời mưa vẫn đang” là câu sai; phó từ “vẫn đang” phải đứng trước động từ: “Trời vẫn đang mưa”.",
        "Trật tự các vế không hợp logic: “Anh ấy tốt nghiệp đại học và vào lớp một năm 2010.” Nên sắp theo trình tự thời gian.",
      ],
    },
    {
      type: "key",
      title: "Trật tự từ cũng là một cách nhấn mạnh",
      text: "Có khi người viết cố ý đảo trật tự để nhấn mạnh (biện pháp đảo ngữ): “Lom khom dưới núi tiều vài chú” (Bà Huyện Thanh Quan). Đảo ngữ có dụng ý là nghệ thuật; đặt sai vì vô ý là lỗi.",
    },
    {
      type: "example",
      q: "Tìm và sửa lỗi trật tự từ: “Nhà trường vừa khen thưởng các bạn học sinh có thành tích xuất sắc trong buổi lễ.”",
      steps: [
        "Cụm “trong buổi lễ” đặt cuối câu nên có thể hiểu là các bạn có thành tích xuất sắc trong buổi lễ.",
        "Ý người viết là việc khen thưởng diễn ra trong buổi lễ.",
        "Đưa cụm từ lên gần động từ “khen thưởng” hoặc lên đầu câu.",
        "Câu đã sửa: “Trong buổi lễ, nhà trường vừa khen thưởng các bạn học sinh có thành tích xuất sắc.”",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào mắc lỗi trật tự từ?",
      options: [
        "Em đã làm xong bài tập.",
        "Bài tập em đã làm xong.",
        "Em làm xong bài tập rồi.",
        "Em xong đã làm bài tập.",
      ],
      answer: 3,
      explain: "“Xong đã làm” sai trật tự; “đã” phải đứng trước động từ “làm”, “xong” đứng sau.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về trật tự từ.",
      statements: [
        { text: "Trong tiếng Việt, đổi trật tự từ có thể làm thay đổi nghĩa của câu.", answer: true, explain: "Ví dụ “chưa ăn” và “ăn chưa”." },
        { text: "Mọi trường hợp đảo trật tự từ đều là lỗi.", answer: false, explain: "Đảo ngữ có dụng ý là biện pháp nghệ thuật." },
        { text: "“Lom khom dưới núi tiều vài chú” là ví dụ về đảo ngữ.", answer: true, explain: "Từ láy “lom khom” được đưa lên đầu để nhấn mạnh dáng vẻ con người." },
        { text: "Cụm từ chỉ thời gian đặt ở đâu trong câu cũng có nghĩa như nhau.", answer: false, explain: "Đặt sai chỗ có thể làm câu mơ hồ: không rõ thời gian gắn với hành động nào." },
      ],
    },
    {
      kind: "choice",
      q: "Câu “Tôi gặp bạn của mẹ tôi đang đi chợ” mơ hồ vì sao, và sửa thế nào để rõ là tôi đang đi chợ?",
      options: [
        "Không mơ hồ, giữ nguyên.",
        "Mơ hồ vì thiếu chủ ngữ. Sửa: “Gặp bạn của mẹ đang đi chợ.”",
        "Mơ hồ vì không rõ ai đi chợ. Sửa: “Đang đi chợ, tôi gặp bạn của mẹ tôi.”",
        "Mơ hồ vì lặp từ “tôi”. Sửa: “Gặp bạn mẹ đi chợ.”",
      ],
      answer: 2,
      explain: "“Đang đi chợ” có thể gắn với “tôi”, với “bạn” hoặc “mẹ tôi”. Đưa nó lên đầu câu làm rõ người đi chợ là “tôi”.",
    },
  ],
};

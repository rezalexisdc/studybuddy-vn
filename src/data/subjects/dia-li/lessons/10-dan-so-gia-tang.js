// Địa lí 10, chương 8: Dân số và gia tăng dân số. Số liệu tỉnh, nước trong bài là số liệu giả định.
export default {
  title: "Dân số và gia tăng dân số",
  goals: [
    "Trình bày được đặc điểm và tình hình phát triển dân số thế giới.",
    "Phân biệt được gia tăng tự nhiên, gia tăng cơ học và gia tăng dân số thực tế.",
    "Tính được tỉ suất sinh thô, tỉ suất tử thô, tỉ lệ gia tăng tự nhiên, gia tăng cơ học và gia tăng thực tế.",
  ],
  blocks: [
    { type: "heading", text: "Dân số thế giới" },
    {
      type: "text",
      text: "Dân số thế giới tăng rất nhanh trong khoảng 200 năm gần đây. Năm 1950 thế giới có khoảng 2,5 tỉ người. Tháng 11 năm 2022, dân số thế giới vượt mốc 8 tỉ người (số liệu làm tròn).",
    },
    {
      type: "list",
      items: [
        "Thời gian để dân số tăng thêm 1 tỉ người ngày càng ngắn lại: từ 5 tỉ (1987) lên 6 tỉ (1999), 7 tỉ (2011), 8 tỉ (2022) chỉ mất khoảng 11 - 12 năm mỗi lần (số liệu làm tròn).",
        "Tốc độ gia tăng dân số hiện nay đã chậm lại, nhưng mỗi năm thế giới vẫn tăng thêm hàng chục triệu người vì quy mô dân số đã rất lớn.",
        "Dân số phân bố không đều: phần lớn dân số thế giới sống ở các nước đang phát triển, nhất là ở châu Á và châu Phi.",
      ],
    },
    { type: "heading", text: "Gia tăng tự nhiên" },
    {
      type: "text",
      text: "Gia tăng tự nhiên phụ thuộc vào số người sinh ra và số người chết đi. Người ta đo bằng tỉ suất sinh thô và tỉ suất tử thô, tính theo phần nghìn (‰), tức là số người trên 1 000 dân.",
    },
    {
      type: "key",
      title: "Công thức gia tăng tự nhiên",
      text: "Tỉ suất sinh thô (‰) = số trẻ sinh ra còn sống trong năm : dân số trung bình × 1 000. Tỉ suất tử thô (‰) = số người chết trong năm : dân số trung bình × 1 000. Tỉ lệ gia tăng tự nhiên (%) = (tỉ suất sinh thô − tỉ suất tử thô) : 10.",
    },
    {
      type: "list",
      items: [
        "Tỉ suất sinh chịu ảnh hưởng của yếu tố sinh học, phong tục tập quán, tâm lí xã hội, trình độ phát triển kinh tế - xã hội và chính sách dân số.",
        "Tỉ suất tử phụ thuộc vào điều kiện sống, y tế, chiến tranh, thiên tai, dịch bệnh và cơ cấu tuổi của dân số.",
        "Nước có nhiều người già có thể có tỉ suất tử thô khá cao, dù y tế rất tốt. Vì vậy tỉ suất tử thô không luôn thấp ở các nước phát triển.",
        "Gia tăng tự nhiên được coi là động lực phát triển dân số của thế giới.",
      ],
    },
    { type: "heading", text: "Gia tăng cơ học và gia tăng thực tế" },
    {
      type: "text",
      text: "Gia tăng cơ học là chênh lệch giữa số người nhập cư (chuyển đến) và số người xuất cư (chuyển đi). Trên phạm vi toàn thế giới, gia tăng cơ học bằng 0, nhưng với từng nước, từng vùng thì nó có thể rất quan trọng.",
    },
    {
      type: "key",
      title: "Gia tăng thực tế",
      text: "Tỉ suất gia tăng cơ học = tỉ suất nhập cư − tỉ suất xuất cư. Tỉ lệ gia tăng dân số thực tế = tỉ lệ gia tăng tự nhiên + tỉ lệ gia tăng cơ học. Nhớ đổi về cùng một đơn vị (cùng % hoặc cùng ‰) trước khi cộng.",
    },
    {
      type: "example",
      q: "Năm 2023, tỉnh A có dân số trung bình 2 500 nghìn người. Trong năm có 40 000 trẻ sinh ra, 15 000 người chết, 12 500 người chuyển đến và 20 000 người chuyển đi (số liệu giả định). Tính tỉ lệ gia tăng tự nhiên, gia tăng cơ học và gia tăng thực tế (%).",
      steps: [
        "Đổi dân số: 2 500 nghìn = 2 500 000 người.",
        "Tỉ suất sinh thô: 40 000 : 2 500 000 × 1 000 = 16‰. Tỉ suất tử thô: 15 000 : 2 500 000 × 1 000 = 6‰.",
        "Gia tăng tự nhiên: (16 − 6) : 10 = 1,0%.",
        "Tỉ suất nhập cư: 12 500 : 2 500 000 × 1 000 = 5‰. Tỉ suất xuất cư: 20 000 : 2 500 000 × 1 000 = 8‰.",
        "Gia tăng cơ học: 5 − 8 = −3‰ = −0,3%.",
        "Gia tăng thực tế: 1,0 + (−0,3) = 0,7%. Tỉnh A vẫn tăng dân số, nhưng chậm hơn vì có nhiều người chuyển đi.",
      ],
    },
    {
      type: "example",
      q: "Vì sao một nước có tỉ lệ gia tăng tự nhiên thấp nhưng dân số vẫn tăng khá nhanh?",
      steps: [
        "Gia tăng thực tế gồm cả gia tăng tự nhiên và gia tăng cơ học.",
        "Nếu nước đó thu hút nhiều người nhập cư (việc làm tốt, thu nhập cao) thì gia tăng cơ học dương và lớn.",
        "Khi cộng lại, gia tăng thực tế vẫn cao dù số sinh không nhiều.",
        "Kết luận: dân số tăng nhanh chủ yếu nhờ nhập cư.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Tỉ lệ gia tăng dân số thực tế của một quốc gia được tính bằng",
      options: [
        "tỉ suất sinh thô trừ tỉ suất tử thô.",
        "tỉ suất nhập cư trừ tỉ suất xuất cư.",
        "tổng tỉ lệ gia tăng tự nhiên và tỉ lệ gia tăng cơ học.",
        "hiệu của tỉ lệ gia tăng tự nhiên và tỉ lệ gia tăng cơ học.",
      ],
      answer: 2,
      explain: "Dân số thực tế thay đổi do cả sinh, tử (gia tăng tự nhiên) và chuyển đến, chuyển đi (gia tăng cơ học), nên lấy tổng của hai thành phần.",
    },
    {
      kind: "short",
      q: "Một tỉnh có dân số trung bình 1 200 nghìn người, trong năm có 21 600 trẻ sinh ra (số liệu giả định). Tỉ suất sinh thô của tỉnh là bao nhiêu ‰? (Làm tròn đến hàng đơn vị.)",
      answer: "18",
      steps: ["Đổi dân số: 1 200 nghìn = 1 200 000 người.", "Tỉ suất sinh thô = 21 600 : 1 200 000 × 1 000.", "Kết quả: 18‰."],
    },
    {
      kind: "short",
      q: "Một nước có tỉ suất sinh thô 14,5‰, tỉ suất tử thô 7,3‰ và tỉ lệ gia tăng cơ học −0,2% (số liệu giả định). Tỉ lệ gia tăng dân số thực tế là bao nhiêu %? (Làm tròn đến hai chữ số thập phân.)",
      answer: "0,52",
      steps: [
        "Gia tăng tự nhiên: (14,5 − 7,3) : 10 = 0,72%.",
        "Gia tăng thực tế = 0,72 + (−0,2).",
        "Kết quả: 0,52%.",
      ],
    },
    {
      kind: "choice",
      q: "Một vùng có tỉ suất xuất cư lớn hơn tỉ suất nhập cư. Điều nào sau đây chắc chắn đúng?",
      options: [
        "Gia tăng cơ học của vùng mang giá trị âm.",
        "Dân số của vùng chắc chắn giảm.",
        "Gia tăng tự nhiên của vùng mang giá trị âm.",
        "Tỉ suất sinh thô của vùng thấp hơn tỉ suất tử thô.",
      ],
      answer: 0,
      explain: "Gia tăng cơ học = nhập cư − xuất cư, nên âm. Dân số chưa chắc giảm, vì gia tăng tự nhiên có thể dương và lớn hơn phần mất đi do xuất cư.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về dân số và gia tăng dân số.",
      statements: [
        {
          text: "Dân số thế giới đã vượt 8 tỉ người vào năm 2022 (số liệu làm tròn).",
          answer: true,
          explain: "Theo Liên hợp quốc, dân số thế giới đạt mốc 8 tỉ người vào tháng 11 năm 2022.",
        },
        {
          text: "Trên phạm vi toàn thế giới, gia tăng cơ học không làm thay đổi tổng số dân.",
          answer: true,
          explain: "Người chuyển đi từ nước này thì chuyển đến nước khác, nên với cả thế giới, nhập cư và xuất cư bù trừ nhau.",
        },
        {
          text: "Một nước có tỉ suất sinh thô 12‰ và tỉ suất tử thô 9‰ thì tỉ lệ gia tăng tự nhiên là 3%.",
          answer: false,
          steps: ["Hiệu số: 12 − 9 = 3‰.", "Đổi sang %: 3 : 10 = 0,3%.", "Tỉ lệ gia tăng tự nhiên là 0,3%, không phải 3%. Nhận định sai."],
        },
        {
          text: "Các nước phát triển luôn có tỉ suất tử thô thấp hơn các nước đang phát triển.",
          answer: false,
          explain: "Nhiều nước phát triển có dân số già, tỉ lệ người cao tuổi lớn, nên tỉ suất tử thô có thể cao hơn ở các nước đang phát triển có dân số trẻ.",
        },
      ],
    },
  ],
};

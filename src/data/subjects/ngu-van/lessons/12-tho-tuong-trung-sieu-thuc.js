// Lớp 12, chương 3: yếu tố tượng trưng và siêu thực trong thơ. Định dạng bài học: src/data/README.md.
export default {
  title: "Yếu tố tượng trưng và siêu thực trong thơ",
  goals: [
    "Nhận ra dấu hiệu của yếu tố tượng trưng và yếu tố siêu thực trong một bài thơ.",
    "Giải mã được một hình ảnh tượng trưng, siêu thực mà không đọc nó theo nghĩa đen.",
  ],
  blocks: [
    { type: "heading", text: "Hai trào lưu từ phương Tây" },
    {
      type: "text",
      text: "Thơ tượng trưng ra đời ở Pháp cuối thế kỉ XIX. Chủ nghĩa siêu thực ra đời ở Pháp đầu thế kỉ XX. Cả hai ảnh hưởng đến một số nhà thơ Việt Nam từ thời Thơ mới. Đề thi không hỏi lịch sử trào lưu, mà hỏi bạn có nhận ra và hiểu được những hình ảnh “khó” do chúng tạo nên hay không.",
    },
    {
      type: "key",
      title: "Yếu tố tượng trưng",
      text: "Nói bằng biểu tượng: một sự vật cụ thể gợi ra một điều trừu tượng (nỗi buồn, cái chết, khát vọng). Thơ gợi nhiều hơn tả, giàu nhạc tính, hay có sự giao thoa các giác quan: âm thanh có màu, hương có hình, ánh trăng có thể chở, có thể rơi.",
    },
    {
      type: "key",
      title: "Yếu tố siêu thực",
      text: "Đi vào cõi vô thức, giấc mơ, ảo giác. Hình ảnh ghép những thứ không liên quan với nhau một cách bất ngờ, phá vỡ logic thông thường. Nó cho thấy những trạng thái tâm hồn mà lời nói bình thường không diễn tả được.",
    },
    {
      type: "text",
      text: "Ví dụ trong “Đây thôn Vĩ Dạ” của Hàn Mặc Tử:\n“Gió theo lối gió, mây đường mây,\nDòng nước buồn thiu, hoa bắp lay…\nThuyền ai đậu bến sông Trăng đó,\nCó chở trăng về kịp tối nay?”\nGió và mây vốn đi cùng nhau mà ở đây chia lìa: cảnh thành biểu tượng cho sự xa cách. “Sông Trăng”, “thuyền chở trăng” là hình ảnh mộng ảo, nửa thực nửa mơ.",
    },
    { type: "heading", text: "Cách đọc một hình ảnh khó" },
    {
      type: "list",
      items: [
        "Đừng hỏi “có thật không?”. Hãy hỏi “nó gợi cảm giác gì?”.",
        "Tìm những thứ bị ghép bất thường: vật thể với cảm xúc, giác quan này với giác quan kia.",
        "Nối hình ảnh với mạch cảm xúc của cả bài: hình ảnh khó thường là đỉnh điểm của một tâm trạng.",
        "Trả lời bằng chữ “gợi”, “có thể hiểu là”, vì hình ảnh tượng trưng, siêu thực luôn có nhiều cách hiểu.",
      ],
    },
    {
      type: "example",
      q: "Đọc hai dòng thơ viết cho bài học này: “Tôi ngồi đếm từng giọt đêm rơi / Mỗi giọt vỡ ra thành một tiếng gọi.” Chỉ ra và giải thích yếu tố siêu thực.",
      steps: [
        "Tìm chỗ phi logic: “đêm” không phải chất lỏng mà lại “rơi” thành “giọt”; giọt đêm “vỡ ra” thành “tiếng gọi”.",
        "Gọi tên: đó là sự kết hợp bất ngờ giữa thời gian (đêm), vật thể (giọt) và âm thanh (tiếng gọi), một hình ảnh siêu thực.",
        "Nghĩa gợi ra: đêm trôi chậm đến mức người ta “đếm” được; mỗi khoảnh khắc lại khơi lên một nỗi nhớ, một tiếng gọi trong lòng.",
        "Cảm xúc: mất ngủ, cô đơn, khắc khoải nhớ mong.",
      ],
    },
    {
      type: "example",
      q: "Câu hỏi: “Hình ảnh “Thuyền ai đậu bến sông Trăng đó, / Có chở trăng về kịp tối nay?” gợi điều gì?”",
      steps: [
        "Nhận ra yếu tố tượng trưng: “sông Trăng”, “chở trăng” là cảnh mộng, không phải cảnh thật.",
        "Trăng trong thơ thường tượng trưng cho cái đẹp, cho người tri âm, cho niềm hi vọng.",
        "Câu hỏi “có… kịp tối nay?” cho thấy sự chờ đợi gấp gáp, lo âu.",
        "Có thể hiểu: chủ thể trữ tình khao khát được gặp gỡ, được giao cảm, nhưng sợ không còn kịp.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Dấu hiệu nào cho thấy rõ yếu tố siêu thực trong một câu thơ?",
      options: [
        "Hình ảnh ghép những thứ không liên quan, phá vỡ logic thông thường",
        "Câu thơ đúng luật bằng trắc",
        "Câu thơ tả cảnh chính xác như ảnh chụp",
        "Câu thơ dùng nhiều từ Hán Việt",
      ],
      answer: 0,
      explain: "Siêu thực gắn với giấc mơ, vô thức và những kết hợp bất ngờ, phi logic.",
    },
    {
      kind: "choice",
      q: "Câu “Gió theo lối gió, mây đường mây” gợi điều gì?",
      options: [
        "Trời đang có bão",
        "Gió và mây vui vẻ bên nhau",
        "Sự chia lìa, xa cách: những thứ vốn gắn bó nay mỗi thứ một ngả",
        "Cảnh mùa xuân rực rỡ",
      ],
      answer: 2,
      explain: "Gió thổi mây bay vốn đi cùng nhau; tách ra “lối gió”, “đường mây” là biểu tượng cho sự chia lìa.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về yếu tố tượng trưng và siêu thực.",
      statements: [
        { text: "Thơ tượng trưng thường gợi nhiều hơn tả.", answer: true, explain: "Biểu tượng gợi ra điều trừu tượng thay vì tả trực tiếp." },
        { text: "Hình ảnh siêu thực nên được hiểu theo nghĩa đen, như sự việc có thật.", answer: false, explain: "Phải đọc theo cảm giác, tâm trạng mà hình ảnh gợi ra." },
        { text: "Giao thoa giác quan (âm thanh có màu, hương có hình) là một biểu hiện hay gặp trong thơ tượng trưng.", answer: true, explain: "Đây là thủ pháp quen thuộc của thơ tượng trưng." },
        { text: "Một hình ảnh tượng trưng chỉ có duy nhất một cách hiểu đúng.", answer: false, explain: "Hình ảnh tượng trưng mở ra nhiều cách hiểu, miễn là hợp với mạch cảm xúc của bài." },
      ],
    },
    {
      kind: "choice",
      q: "Câu trả lời nào hợp lí nhất cho hình ảnh “Mỗi giọt vỡ ra thành một tiếng gọi”?",
      options: [
        "Trời mưa to nên có tiếng động",
        "Có người gọi cửa lúc nửa đêm",
        "Câu thơ sai logic nên không có nghĩa",
        "Mỗi khoảnh khắc đêm trôi qua lại khơi lên một nỗi nhớ, một tiếng gọi trong lòng",
      ],
      answer: 3,
      explain: "Hình ảnh siêu thực diễn tả trạng thái tâm hồn: đêm dài, thao thức, nỗi nhớ dồn dập.",
    },
  ],
};

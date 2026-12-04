// Ôn thi tốt nghiệp, chặng 2: câu hỏi về biện pháp tu từ. Định dạng bài học: src/data/README.md.
export default {
  title: "Câu hỏi về biện pháp tu từ: gọi tên và nêu tác dụng",
  goals: [
    "Nhận ra nhanh các biện pháp tu từ hay gặp trong đề đọc hiểu.",
    "Trả lời câu hỏi “nêu tác dụng” đủ ba phần: gọi tên, chỉ ra, tác dụng.",
  ],
  blocks: [
    { type: "heading", text: "Bảng nhận diện nhanh" },
    {
      type: "list",
      items: [
        "So sánh. Dấu hiệu: có hai vế, thường có từ: như, tựa, là, bao nhiêu… bấy nhiêu. Tác dụng: làm sự vật cụ thể, dễ hình dung; nhấn mạnh một đặc điểm.",
        "Ẩn dụ. Dấu hiệu: gọi sự vật A bằng tên sự vật B giống nó, không có từ so sánh. Tác dụng: nói kín đáo, hàm súc, giàu hình ảnh.",
        "Hoán dụ. Dấu hiệu: gọi A bằng tên B gần gũi với nó (bộ phận cho toàn thể, vật chứa cho vật bị chứa…). Tác dụng: nói gọn, nhấn mạnh một nét tiêu biểu.",
        "Nhân hoá. Dấu hiệu: vật được gọi, tả hoặc trò chuyện như người. Tác dụng: làm sự vật sống động, gần gũi, có tâm hồn.",
        "Điệp ngữ, điệp cấu trúc. Dấu hiệu: một từ, một kiểu câu lặp lại. Tác dụng: nhấn mạnh, tạo nhịp điệu, tăng cảm xúc.",
        "Liệt kê. Dấu hiệu: nhiều từ, cụm từ cùng loại nối tiếp. Tác dụng: diễn tả đầy đủ, nhiều mặt; tạo nhịp dồn dập.",
        "Đối. Dấu hiệu: hai vế cân nhau về số chữ, từ loại, nghĩa. Tác dụng: tạo sự cân đối, làm nổi bật sự tương phản hoặc tương đồng.",
        "Câu hỏi tu từ. Dấu hiệu: câu hỏi không cần trả lời. Tác dụng: bộc lộ cảm xúc, khẳng định hoặc phủ định một ý.",
        "Nói quá, nói giảm nói tránh. Dấu hiệu: phóng đại; hoặc nói nhẹ đi một điều đau buồn, khó nói. Tác dụng: nhấn mạnh; hoặc thể hiện sự tế nhị.",
        "Đảo ngữ. Dấu hiệu: thay đổi trật tự thông thường trong câu. Tác dụng: nhấn mạnh phần được đưa lên trước.",
      ],
    },
    {
      type: "key",
      title: "Công thức ba phần",
      text: "1. Gọi tên biện pháp. 2. Chỉ ra biểu hiện: những từ ngữ nào. 3. Nêu tác dụng: về nội dung (nhấn mạnh điều gì, bộc lộ tình cảm gì của người viết) và về diễn đạt (gợi hình, gợi cảm, tạo nhịp, giọng điệu). Phần 3 là phần nhiều điểm nhất.",
    },
    { type: "heading", text: "Đừng viết tác dụng chung chung" },
    {
      type: "text",
      text: "Câu “làm cho câu thơ sinh động, hấp dẫn, gợi hình gợi cảm” dùng được cho mọi câu thơ, nên gần như không có điểm. Tác dụng phải gắn với chính câu thơ ấy: biện pháp làm nổi bật cái gì, cho thấy tình cảm gì. Phần “sinh động, gợi cảm” chỉ là câu chốt sau cùng.",
    },
    {
      type: "example",
      q: "Câu ca dao: “Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền.” Nêu tác dụng của biện pháp tu từ.",
      steps: [
        "Gọi tên: ẩn dụ. “Thuyền” và “bến” không phải là thuyền và bến thật.",
        "Chỉ ra: “thuyền” ẩn dụ cho người đi xa (thường là chàng trai), “bến” ẩn dụ cho người ở lại (thường là cô gái), vì thuyền thì đi, bến thì đứng yên một chỗ.",
        "Tác dụng về nội dung: diễn tả nỗi nhớ mong và tấm lòng thuỷ chung son sắt của người ở lại: dù người đi có nhớ hay không, “bến” vẫn “một dạ khăng khăng” chờ đợi.",
        "Tác dụng về diễn đạt: lời bày tỏ tình cảm trở nên kín đáo, tế nhị, giàu hình ảnh, đúng cách nói của người xưa.",
      ],
    },
    {
      type: "example",
      q: "Câu văn: “Cậu ấy học, học nữa, học mãi, học cả trong giấc mơ.” Nêu tác dụng của biện pháp tu từ.",
      steps: [
        "Gọi tên: điệp từ “học” (lặp bốn lần), kết hợp nói quá (“học cả trong giấc mơ”).",
        "Tác dụng về nội dung: nhấn mạnh sự chăm chỉ, miệt mài không ngừng của nhân vật; có thể còn hàm ý lo lắng vì cậu học quá sức.",
        "Tác dụng về diễn đạt: tạo nhịp văn dồn dập, tăng dần, làm câu văn ấn tượng.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu thơ “Áo chàm đưa buổi phân li” (Tố Hữu) dùng hình ảnh “áo chàm” để chỉ người dân Việt Bắc. Đó là biện pháp tu từ nào?",
      options: ["Hoán dụ", "So sánh", "Nhân hoá", "Nói quá"],
      answer: 0,
      explain: "Lấy trang phục quen thuộc (áo nhuộm chàm) để chỉ người mặc nó: hoán dụ, quan hệ giữa dấu hiệu bên ngoài và con người.",
    },
    {
      kind: "choice",
      q: "Trong câu thơ “Mặt trời xuống biển như hòn lửa” (Huy Cận), biện pháp tu từ chính là gì và có tác dụng gì?",
      options: [
        "Nhân hoá; làm mặt trời có tâm hồn như con người",
        "So sánh; làm hình ảnh mặt trời lúc hoàng hôn rực đỏ, cụ thể, dễ hình dung",
        "Ẩn dụ; nói kín đáo về một người",
        "Điệp ngữ; tạo nhịp điệu cho câu thơ",
      ],
      answer: 1,
      explain: "Có từ “như” nối hai vế (mặt trời, hòn lửa): đó là so sánh. Hòn lửa gợi màu đỏ rực và sức nóng của mặt trời lúc lặn.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về hai câu ca dao: “Ai ơi bưng bát cơm đầy / Dẻo thơm một hạt đắng cay muôn phần.”",
      statements: [
        { text: "Câu thơ thứ hai có dùng phép đối: “dẻo thơm một hạt” đối với “đắng cay muôn phần”.", answer: true, explain: "Hai vế cân nhau và tương phản: một hạt dẻo thơm, muôn phần đắng cay." },
        { text: "Khi nêu tác dụng của phép đối ở đây, chỉ cần viết: “làm câu thơ sinh động, hấp dẫn”.", answer: false, explain: "Đó là tác dụng chung chung. Phải nói câu ca dao nhắc người ăn nhớ đến công sức vất vả của người làm ra hạt gạo." },
        { text: "Lời gọi “Ai ơi” cho thấy đây là lời nhắn nhủ chung, hướng tới mọi người.", answer: true, explain: "“Ai” là đại từ phiếm chỉ, không chỉ riêng ai, nên lời nhắn hướng tới tất cả." },
        { text: "Câu ca dao chỉ tả bát cơm, không gửi gắm bài học nào.", answer: false, explain: "Câu ca dao nhắc người ăn nhớ ơn người làm ra hạt gạo: mỗi hạt dẻo thơm chứa muôn phần đắng cay, vất vả." },
      ],
    },
    {
      kind: "choice",
      q: "Câu trả lời nào về tác dụng của phép liệt kê trong câu “Nhà trường dạy em biết đọc, biết viết, biết nghĩ, biết thương người” là tốt nhất?",
      options: [
        "Phép liệt kê làm câu văn hay hơn.",
        "Phép liệt kê làm câu văn dài hơn và có nhiều từ “biết”.",
        "Phép liệt kê kể ra nhiều điều nhà trường dạy, từ kiến thức đến cách nghĩ và tình người, nhấn mạnh công ơn to lớn của nhà trường; nhịp câu dồn dập, tăng dần.",
        "Phép liệt kê thể hiện sự nhàm chán của việc đi học.",
      ],
      answer: 2,
      explain: "Câu trả lời tốt gắn tác dụng với chính nội dung câu văn (những điều được liệt kê đi từ kiến thức đến tình người) rồi mới nói đến nhịp điệu.",
    },
  ],
};

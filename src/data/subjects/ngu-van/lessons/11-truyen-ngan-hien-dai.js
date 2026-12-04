// Lớp 11, chương 2: câu chuyện và truyện kể, điểm nhìn trong truyện hiện đại. Định dạng bài học: src/data/README.md.
export default {
  title: "Câu chuyện và truyện kể, điểm nhìn và sự thay đổi điểm nhìn",
  goals: [
    "Phân biệt câu chuyện (những gì đã xảy ra) với truyện kể (cách nhà văn kể lại).",
    "Nhận ra điểm nhìn của một đoạn truyện và chỗ điểm nhìn thay đổi.",
    "Nêu được tác dụng của cách sắp xếp sự việc và của việc thay đổi điểm nhìn.",
  ],
  blocks: [
    { type: "heading", text: "Câu chuyện và truyện kể" },
    {
      type: "text",
      text: "Câu chuyện là chuỗi sự việc xảy ra theo đúng trình tự thời gian, như ta tóm tắt lại. Truyện kể là câu chuyện ấy được nhà văn kể ra: kể từ đâu, theo thứ tự nào, kể kĩ chỗ nào, lướt qua chỗ nào, kể qua mắt ai. Cùng một câu chuyện có thể có nhiều cách kể rất khác nhau.",
    },
    {
      type: "list",
      items: [
        "Kể theo trình tự thời gian: chuyện gì trước kể trước.",
        "Kể không theo trình tự: bắt đầu từ giữa hoặc từ cuối, rồi quay lại quá khứ (hồi tưởng, xen kẽ).",
        "Kể nhanh và kể chậm: nhiều năm có thể gói trong một câu, một khoảnh khắc có thể kéo dài cả trang.",
      ],
    },
    {
      type: "text",
      text: "Ví dụ: truyện “Chí Phèo” của Nam Cao mở đầu bằng cảnh “Hắn vừa đi vừa chửi.”, khi Chí đã thành kẻ say rượu, rạch mặt ăn vạ. Phải sang các đoạn sau, người kể mới quay lại chuyện Chí bị bỏ rơi từ lúc mới sinh, lớn lên đi ở, rồi vào tù. Câu chuyện bắt đầu từ lúc Chí ra đời, còn truyện kể bắt đầu từ lúc Chí đã bị tha hoá.",
    },
    {
      type: "key",
      title: "Vì sao không kể theo trình tự?",
      text: "Bắt đầu từ một cảnh gây ấn tượng để kéo người đọc vào.\nTạo câu hỏi trong lòng người đọc (vì sao nhân vật ra nông nỗi này?) rồi mới trả lời.\nĐặt quá khứ cạnh hiện tại để thấy sự thay đổi của nhân vật, làm nổi bật chủ đề.",
    },
    { type: "heading", text: "Điểm nhìn và sự thay đổi điểm nhìn" },
    {
      type: "list",
      items: [
        "Điểm nhìn là vị trí người kể đứng để quan sát và kể: nhìn từ bên ngoài hay nhìn qua tâm trí một nhân vật.",
        "Điểm nhìn toàn tri: người kể biết hết mọi chuyện, kể cả suy nghĩ của mọi nhân vật.",
        "Điểm nhìn hạn tri (bên trong một nhân vật): người kể chỉ biết những gì nhân vật ấy thấy, nghĩ.",
        "Truyện hiện đại hay thay đổi điểm nhìn: lúc nhìn từ bên ngoài, lúc nhập vào nhân vật này, lúc chuyển sang nhân vật khác.",
      ],
    },
    {
      type: "text",
      text: "Đọc đoạn truyện sau, viết cho bài học này:\n“Bà cụ Tư bán nước chè ở đầu cầu đã hơn hai mươi năm. Sáng nào bà cũng dọn hàng từ lúc trời còn tối. Hôm nay có một cậu học trò ngồi xuống, gọi cốc trà đá rồi cứ nhìn bà mãi. Cậu nhận ra chiếc ấm sứt vòi ấy. Ngày bé, mẹ cậu vẫn bế cậu ra đây ngồi, và bà cụ vẫn dúi cho cậu cái kẹo lạc. Cậu định nói, rồi lại thôi.”",
    },
    {
      type: "example",
      q: "Câu hỏi: “Chỉ ra sự thay đổi điểm nhìn trong đoạn truyện và nêu tác dụng.”",
      steps: [
        "Ba câu đầu: người kể đứng ngoài, giới thiệu bà cụ Tư như ai cũng thấy. Điểm nhìn bên ngoài.",
        "Từ “Cậu nhận ra chiếc ấm sứt vòi ấy”: người kể nhập vào cậu học trò, kể điều cậu nhận ra và nhớ lại. Điểm nhìn chuyển vào bên trong nhân vật cậu học trò.",
        "Kèm theo là một đoạn hồi tưởng (“Ngày bé…”): truyện kể đi ngược thời gian.",
        "Tác dụng: người đọc biết điều bà cụ không biết, nên chi tiết “định nói, rồi lại thôi” trở nên xúc động; đoạn truyện gợi chủ đề kí ức và sự biết ơn những người bình thường.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Câu nào nói đúng sự khác nhau giữa câu chuyện và truyện kể?",
      options: [
        "Câu chuyện là phần mở đầu, truyện kể là phần kết thúc",
        "Câu chuyện là chuỗi sự việc theo trình tự thời gian; truyện kể là cách nhà văn sắp xếp và kể lại chuỗi sự việc đó",
        "Câu chuyện có thật, truyện kể là bịa",
        "Hai khái niệm giống hệt nhau",
      ],
      answer: 1,
      explain: "Câu chuyện là “cái được kể”, truyện kể là “cách kể”: thứ tự, nhịp nhanh chậm, điểm nhìn.",
    },
    {
      kind: "choice",
      q: "Truyện “Chí Phèo” mở đầu bằng cảnh Chí vừa đi vừa chửi, sau đó mới kể lai lịch của Chí. Cách kể ấy là gì?",
      options: [
        "Kể theo đúng trình tự thời gian",
        "Kể theo ngôi thứ nhất",
        "Không kể theo trình tự thời gian: bắt đầu từ hiện tại rồi quay về quá khứ",
        "Kể bằng thơ lục bát",
      ],
      answer: 2,
      explain: "Truyện kể bắt đầu từ lúc Chí đã tha hoá, rồi mới quay lại quá khứ: sắp xếp không theo trình tự thời gian.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về điểm nhìn.",
      statements: [
        { text: "Truyện kể ở ngôi thứ ba thì điểm nhìn luôn là toàn tri.", answer: false, explain: "Người kể ngôi thứ ba có thể nhập vào một nhân vật và chỉ kể những gì nhân vật ấy thấy, nghĩ (điểm nhìn hạn tri)." },
        { text: "Một truyện ngắn có thể thay đổi điểm nhìn nhiều lần.", answer: true, explain: "Truyện hiện đại thường chuyển điểm nhìn giữa người kể và các nhân vật để soi sự việc từ nhiều phía." },
        { text: "Trong đoạn truyện về bà cụ Tư, câu “Cậu nhận ra chiếc ấm sứt vòi ấy” cho thấy điểm nhìn đã đặt vào cậu học trò.", answer: true, explain: "Câu kể điều cậu nhận ra trong đầu: điểm nhìn bên trong cậu học trò." },
        { text: "Thay đổi điểm nhìn chỉ để câu văn dài hơn, không có tác dụng gì.", answer: false, explain: "Nó giúp nhìn sự việc từ nhiều phía, đi sâu vào nội tâm nhân vật, tạo bất ngờ hoặc xúc động." },
      ],
    },
    {
      kind: "choice",
      q: "Trong đoạn truyện về bà cụ Tư, chi tiết “Cậu định nói, rồi lại thôi” có tác dụng gì?",
      options: [
        "Cho thấy cậu học trò không lịch sự",
        "Cho thấy cậu quên mất bà cụ",
        "Cho thấy cậu muốn trả ít tiền hơn",
        "Gợi cảm xúc dồn nén, ngập ngừng của cậu trước kí ức; để lại khoảng lặng cho người đọc tự cảm nhận",
      ],
      answer: 3,
      explain: "Người đọc biết điều cậu nhớ ra, nên sự ngập ngừng ấy gợi xúc động mà không cần nói thẳng.",
    },
  ],
};

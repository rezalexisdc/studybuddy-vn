// Tin học 10, chủ đề 2 (chung): An toàn trên không gian mạng và phần mềm độc hại.
// Lừa đảo và bắt nạt trên mạng được học kĩ ở 11-an-toan-so; bài này tập trung vào phần mềm độc hại.
const r = String.raw;

export default {
  title: "An toàn trên không gian mạng và phần mềm độc hại",
  goals: [
    r`Kể được các nguy cơ thường gặp khi dùng Internet.`,
    r`Phân biệt được virus, sâu máy tính, Trojan, phần mềm gián điệp và mã độc tống tiền, nhất là cách chúng lây.`,
    r`Biết cách phòng chống: phần mềm diệt virus, cập nhật phần mềm, sao lưu dữ liệu.`,
  ],
  blocks: [
    { type: "heading", text: "Những nguy cơ trên mạng" },
    {
      type: "list",
      items: [
        r`Lộ thông tin cá nhân: số điện thoại, địa chỉ nhà, ảnh căn cước, mật khẩu rơi vào tay người lạ. Kẻ xấu có thể dùng chúng để giả mạo bạn hoặc lừa người thân của bạn.`,
        r`Lừa đảo: tin nhắn trúng thưởng, đường link giả trang ngân hàng, người lạ nhờ chuyển tiền hay đòi mã OTP.`,
        r`Bắt nạt qua mạng: bị chế ảnh, bị nhắn tin đe doạ, bị lập nhóm để nói xấu.`,
        r`Phần mềm độc hại: chương trình lén vào máy để phá dữ liệu, lấy cắp thông tin hoặc đòi tiền.`,
      ],
    },
    {
      type: "text",
      text: r`Ba nguy cơ đầu sẽ được học kĩ ở lớp 11. Bài này đi sâu vào nguy cơ thứ tư: phần mềm độc hại.`,
    },
    { type: "heading", text: "Phần mềm độc hại là gì?" },
    {
      type: "key",
      title: "Phần mềm độc hại (mã độc, malware)",
      text: r`Là chương trình được viết ra để gây hại cho máy tính, điện thoại hoặc người dùng: phá hỏng hay khoá dữ liệu, lấy cắp thông tin, chiếm quyền điều khiển máy. Mã độc thường vào máy mà người dùng không hay biết.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Đặc điểm", "Thường vào máy bằng cách nào"],
        rows: [
          ["Virus", "Bám vào một tệp hay chương trình khác (gọi là vật chủ). Chỉ hoạt động khi tệp đó được mở hoặc chạy, rồi lây sang tệp khác", "Chép, mở tệp bị nhiễm từ USB, tệp đính kèm, phần mềm tải ở nguồn lạ"],
          ["Sâu máy tính (worm)", "Là chương trình độc lập, không cần vật chủ. Tự nhân bản và tự lan sang máy khác qua mạng", "Lợi dụng lỗ hổng của hệ điều hành, phần mềm chưa cập nhật; không cần người dùng mở tệp"],
          ["Trojan (ngựa thành Tơ-roa)", "Đội lốt phần mềm hữu ích nhưng làm việc xấu ở bên trong. Không tự nhân bản", "Người dùng tự tải và cài, ví dụ trò chơi hay phần mềm bẻ khoá"],
          ["Phần mềm gián điệp (spyware)", "Lén theo dõi: ghi lại phím gõ, trang đã xem, mật khẩu rồi gửi cho kẻ xấu", "Đi kèm phần mềm miễn phí không rõ nguồn, hoặc do Trojan cài vào"],
          ["Mã độc tống tiền (ransomware)", "Mã hoá (khoá) các tệp của nạn nhân rồi đòi tiền chuộc mới đưa cách mở khoá", "Tệp đính kèm thư lừa đảo, Trojan, hoặc lây như sâu qua lỗ hổng"],
        ],
      },
    },
    {
      type: "key",
      title: "Phân biệt cách lây",
      text: r`Virus cần vật chủ và cần người dùng mở tệp bị nhiễm. Sâu tự lây qua mạng, không cần vật chủ, không cần ai mở tệp. Trojan không tự lây: nó chờ chính người dùng tự cài nó vào máy.`,
    },
    {
      type: "text",
      text: r`Trả tiền chuộc không chắc lấy lại được dữ liệu, mà còn khuyến khích kẻ xấu tiếp tục. Cách chống mã độc tống tiền hiệu quả nhất là đã có sẵn bản sao lưu.`,
    },
    { type: "heading", text: "Cách phòng chống" },
    {
      type: "list",
      items: [
        r`Dùng phần mềm diệt virus và để nó luôn bật. Windows có sẵn Microsoft Defender. Phần mềm diệt virus nhận ra mã độc đã biết và chặn trước khi nó chạy.`,
        r`Cập nhật hệ điều hành, trình duyệt, ứng dụng ngay khi có bản mới. Bản cập nhật vá các lỗ hổng mà sâu và mã độc tống tiền hay lợi dụng.`,
        r`Chỉ tải phần mềm từ trang chính thức hoặc kho ứng dụng. Không dùng phần mềm bẻ khoá: đó là chỗ Trojan hay ẩn nấp.`,
        r`Không mở tệp đính kèm, đường link lạ, kể cả khi người gửi có tên quen (tài khoản của bạn bè có thể đã bị chiếm).`,
        r`Sao lưu định kì các tệp quan trọng ra một nơi tách riêng: ổ cứng rời chỉ cắm vào lúc sao lưu, hoặc dịch vụ lưu trữ đám mây có giữ các phiên bản cũ.`,
      ],
    },
    {
      type: "example",
      q: r`Năm 2017, mã độc tống tiền WannaCry lây sang hàng trăm nghìn máy tính ở nhiều nước chỉ trong vài ngày. Nó tự lan qua mạng nhờ một lỗ hổng của Windows, dù hãng đã phát hành bản vá lỗ hổng đó từ khoảng hai tháng trước. Từ câu chuyện này, hãy trả lời: WannaCry lây theo kiểu của loại mã độc nào, và vì sao nhiều máy vẫn bị nhiễm?`,
      steps: [
        r`WannaCry khoá tệp rồi đòi tiền chuộc: về mục đích, nó là mã độc tống tiền.`,
        r`Nó tự lan từ máy này sang máy khác qua mạng mà không cần người dùng mở tệp: về cách lây, nó giống sâu máy tính.`,
        r`Lỗ hổng đã có bản vá từ trước. Máy nào đã cập nhật thì lỗ hổng được đóng lại, sâu không lợi dụng được.`,
        r`Những máy bị nhiễm phần lớn là máy chưa cài bản cập nhật.`,
        r`Bài học: một mã độc có thể mang đặc điểm của nhiều loại; và cập nhật phần mềm đúng lúc chặn được cả những mã độc chưa ai biết tên.`,
      ],
    },
    {
      type: "example",
      q: r`Bạn Khoa tải bản "bẻ khoá miễn phí" của một trò chơi đắt tiền từ một trang web lạ. Trò chơi chạy bình thường. Một tuần sau, tài khoản mạng xã hội của Khoa bị đổi mật khẩu. Chuyện gì có thể đã xảy ra?`,
      steps: [
        r`Khoa tự tải và tự cài chương trình, chương trình trông như hữu ích (chạy được trò chơi): đây là dấu hiệu của Trojan.`,
        r`Bên trong, Trojan có thể đã cài thêm phần mềm gián điệp ghi lại các phím Khoa gõ, trong đó có mật khẩu.`,
        r`Kẻ xấu nhận được mật khẩu, đăng nhập và đổi mật khẩu tài khoản của Khoa.`,
        r`Phần mềm diệt virus nên được bật để quét; Khoa cần lấy lại tài khoản, đổi mật khẩu ở mọi nơi dùng chung mật khẩu đó.`,
        r`Bài học: phần mềm bẻ khoá vừa vi phạm bản quyền, vừa là đường vào phổ biến của Trojan.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Loại phần mềm độc hại nào tự nhân bản và tự lan sang các máy khác qua mạng, không cần bám vào tệp nào và không cần người dùng mở tệp?`,
      options: [r`Trojan`, r`Virus`, r`Sâu máy tính (worm)`, r`Phần mềm gián điệp`],
      answer: 2,
      explain: r`Sâu là chương trình độc lập, tự lây qua mạng. Virus cần vật chủ và cần người mở tệp. Trojan và phần mềm gián điệp không tự lây như vậy.`,
    },
    {
      kind: "choice",
      q: r`Một ứng dụng "tăng tốc điện thoại" trên trang web lạ chạy đúng như quảng cáo, nhưng lén gửi danh bạ và tin nhắn của người dùng cho kẻ xấu. Ứng dụng này được tải và cài bởi chính chủ điện thoại. Nó là loại mã độc nào?`,
      options: [r`Trojan`, r`Virus`, r`Sâu máy tính`, r`Mã độc tống tiền`],
      answer: 0,
      explain: r`Đội lốt một ứng dụng hữu ích, do người dùng tự cài, không tự lây sang máy khác: đó là Trojan. Việc lén gửi dữ liệu là hành vi gián điệp mà Trojan mang theo.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào giúp ít mất dữ liệu nhất khi máy tính bị mã độc tống tiền khoá hết các tệp?`,
      options: [
        r`Trả tiền chuộc thật nhanh`,
        r`Đổi mật khẩu đăng nhập máy tính`,
        r`Tắt máy và bật lại nhiều lần`,
        r`Đã sao lưu định kì ra ổ cứng rời, chỉ cắm vào máy lúc sao lưu`,
      ],
      answer: 3,
      explain: r`Có bản sao lưu tách riêng thì xoá sạch máy rồi chép lại tệp từ bản sao. Ổ chỉ cắm lúc sao lưu nên không bị khoá cùng. Trả tiền chuộc không chắc được mở khoá; đổi mật khẩu hay bật tắt máy không mở được tệp đã bị mã hoá.`,
    },
    {
      kind: "tf",
      q: r`Bạn Lan nhận được tin nhắn từ tài khoản của bạn thân: "Xem ảnh cậu trong video này nè", kèm một đường link và một tệp tên $\texttt{anh\_lop.exe}$.`,
      statements: [
        {
          text: r`Vì tin nhắn đến từ tài khoản của bạn thân nên tệp đó chắc chắn an toàn.`,
          answer: false,
          explain: r`Tài khoản của bạn có thể đã bị chiếm, hoặc máy của bạn đã nhiễm mã độc tự gửi tin. Tên quen không làm tệp an toàn hơn.`,
        },
        {
          text: r`Một tệp ảnh thật không có đuôi $\texttt{.exe}$; đuôi này là chương trình chạy được, nên rất đáng nghi.`,
          answer: true,
          explain: r`Ảnh thường có đuôi .jpg, .png. Tệp .exe là chương trình: mở nó là cho nó chạy trên máy, đúng cách mà virus và Trojan hay lừa người dùng.`,
        },
        {
          text: r`Cách làm đúng là hỏi lại bạn thân qua một kênh khác (gọi điện, gặp trực tiếp) trước khi mở.`,
          answer: true,
          explain: r`Hỏi qua kênh khác giúp biết tin nhắn có thật do bạn gửi hay không. Nếu không phải, nên báo cho bạn biết tài khoản đã bị chiếm.`,
        },
        {
          text: r`Nếu máy đã có phần mềm diệt virus thì cứ mở mọi tệp lạ mà không cần lo gì.`,
          answer: false,
          explain: r`Phần mềm diệt virus chủ yếu nhận ra mã độc đã biết. Mã độc mới có thể lọt qua. Cẩn thận của người dùng vẫn là lớp bảo vệ quan trọng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Điểm khác nhau chính giữa virus và sâu máy tính là gì?`,
      options: [
        r`Virus chỉ có trên điện thoại, sâu chỉ có trên máy tính`,
        r`Virus phải bám vào tệp khác và cần tệp đó được chạy; sâu là chương trình độc lập, tự lây qua mạng`,
        r`Virus không gây hại, sâu mới gây hại`,
        r`Sâu chỉ lây qua USB, virus chỉ lây qua mạng`,
      ],
      answer: 1,
      explain: r`Virus cần vật chủ và cần người dùng mở tệp bị nhiễm. Sâu không cần vật chủ và tự lan qua mạng, thường lợi dụng lỗ hổng chưa được vá. Cả hai đều gây hại và có ở nhiều loại thiết bị.`,
    },
  ],
};

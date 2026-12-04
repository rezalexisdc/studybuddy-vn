// Tin học 10, chủ đề 2 (chung): Khai thác tài nguyên và dịch vụ trên Internet.
// Toán tử tìm kiếm và thư điện tử được học kĩ ở 11-tim-kiem-thu-dien-tu.
const r = String.raw;

export default {
  title: "Khai thác tài nguyên và dịch vụ trên Internet",
  goals: [
    r`Biết máy tìm kiếm làm việc ra sao và chọn được từ khoá tốt.`,
    r`Kể được các dịch vụ trực tuyến thông dụng: thư điện tử, học trực tuyến, ngân hàng điện tử, thương mại điện tử, và dùng chúng an toàn.`,
    r`Đánh giá được một nguồn thông tin trên mạng có đáng tin hay không.`,
  ],
  blocks: [
    { type: "heading", text: "Máy tìm kiếm" },
    {
      type: "text",
      text: r`Internet có hàng tỉ trang web. Không ai nhớ hết địa chỉ, nên ta dùng máy tìm kiếm như Google, Bing hay Cốc Cốc. Bạn gõ vài từ, máy tìm kiếm trả về danh sách các trang có liên quan, chỉ trong chưa đầy một giây.`,
    },
    {
      type: "key",
      title: "Máy tìm kiếm làm việc thế nào",
      text: r`1) Các chương trình tự động đi khắp Internet, đọc và thu thập nội dung trang web. 2) Máy tìm kiếm sắp xếp nội dung đó thành một bảng chỉ mục, giống mục lục cuối sách: từ nào xuất hiện ở trang nào. 3) Khi bạn gõ từ khoá, nó tra bảng chỉ mục có sẵn rồi xếp các trang theo mức độ phù hợp. Vì đã chuẩn bị chỉ mục từ trước nên kết quả hiện ra rất nhanh.`,
    },
    {
      type: "list",
      items: [
        r`Chọn từ khoá ngắn gọn, chứa những từ quan trọng nhất. Bỏ các từ thừa như "cho em hỏi", "với ạ".`,
        r`Thêm từ giúp thu hẹp: lớp mấy, năm nào, ở đâu. Ví dụ "lịch thi tốt nghiệp THPT 2026" tốt hơn "lịch thi".`,
        r`Không thấy kết quả hợp thì đổi từ đồng nghĩa hoặc thêm, bớt từ khoá rồi tìm lại.`,
        r`Đọc kĩ địa chỉ trang trước khi bấm. Các kết quả ghi "Được tài trợ" là quảng cáo, không phải kết quả phù hợp nhất.`,
      ],
    },
    { type: "heading", text: "Các dịch vụ trực tuyến thông dụng" },
    {
      type: "table",
      table: {
        head: ["Dịch vụ", "Dùng để làm gì", "Chú ý an toàn"],
        rows: [
          ["Thư điện tử (email)", "Gửi thư, tệp đính kèm; nhận thông báo của trường, của các dịch vụ khác", "Không mở tệp đính kèm, link lạ; đặt mật khẩu mạnh, bật xác thực hai bước"],
          ["Học trực tuyến", "Lớp học qua video, nộp bài, làm bài kiểm tra, xem bài giảng quay sẵn", "Không chia sẻ đường link, mã vào lớp cho người ngoài"],
          ["Ngân hàng điện tử", "Chuyển tiền, xem số dư, thanh toán hoá đơn qua ứng dụng ngân hàng", "Không bao giờ đưa mã OTP hay mật khẩu cho ai, kể cả người xưng là nhân viên ngân hàng"],
          ["Thương mại điện tử", "Mua bán hàng hoá trên các sàn, trang bán hàng trực tuyến", "Mua ở sàn, cửa hàng có uy tín; xem đánh giá; không chuyển khoản trước cho người bán lạ"],
          ["Dịch vụ công trực tuyến", "Làm thủ tục hành chính qua mạng, ví dụ trên Cổng Dịch vụ công quốc gia", "Chỉ vào đúng trang có đuôi .gov.vn"],
        ],
      },
    },
    {
      type: "key",
      title: "Mã OTP",
      text: r`OTP (One-Time Password) là mật khẩu dùng một lần, ngân hàng gửi cho chủ tài khoản khi có giao dịch. Ai có mã OTP là xác nhận được giao dịch đó. Ngân hàng không bao giờ gọi điện hay nhắn tin để hỏi mã OTP của bạn.`,
    },
    { type: "heading", text: "Thông tin trên mạng có đáng tin không?" },
    {
      type: "text",
      text: r`Ai cũng đăng được lên mạng, nên bên cạnh thông tin chính xác có rất nhiều thông tin sai, cũ hoặc được viết để quảng cáo. Trước khi tin, chia sẻ hay chép vào bài làm, hãy kiểm tra bằng năm câu hỏi.`,
    },
    {
      type: "list",
      items: [
        r`Ai đăng? Trang của cơ quan nhà nước, trường học, tổ chức khoa học, báo chính thống thường tin cậy hơn trang không rõ chủ.`,
        r`Đăng khi nào? Thông tin về quy chế thi, giá cả, luật lệ thay đổi theo năm: phải xem ngày đăng.`,
        r`Có dẫn nguồn không? Bài đáng tin thường ghi rõ lấy số liệu từ đâu.`,
        r`Các nguồn khác nói gì? Đối chiếu ít nhất hai, ba nguồn độc lập.`,
        r`Viết để làm gì? Bài viết nhằm bán hàng hoặc giật tít câu view dễ nói quá sự thật.`,
      ],
    },
    {
      type: "example",
      q: r`Minh muốn biết năm nay thi tốt nghiệp THPT vào ngày nào. Minh tìm được ba nguồn: (1) một bài đăng trên nhóm mạng xã hội, không ghi nguồn, đăng năm ngoái; (2) thông báo trên trang moet.gov.vn của Bộ Giáo dục và Đào tạo, đăng tháng trước; (3) một bài báo điện tử đăng tuần trước, ghi rõ thông tin lấy từ Bộ. Minh nên tin nguồn nào?`,
      steps: [
        r`Nguồn (1): không rõ ai đăng, không dẫn nguồn, lại là của năm ngoái. Lịch thi thay đổi theo năm, nên không dùng được.`,
        r`Nguồn (2): trang chính thức của cơ quan tổ chức kì thi, có đuôi .gov.vn, mới đăng. Đây là nguồn gốc của thông tin.`,
        r`Nguồn (3): báo chính thống, mới đăng, có dẫn nguồn từ Bộ. Dùng được để đối chiếu.`,
        r`Đối chiếu (2) với (3): nếu hai nguồn khớp nhau thì yên tâm.`,
        r`Kết luận: tin nguồn (2), dùng nguồn (3) để kiểm tra lại, bỏ qua nguồn (1).`,
      ],
    },
    {
      type: "example",
      q: r`Bạn Nga muốn tìm cách giải thích vì sao bầu trời có màu xanh. Nga gõ: "cho em hỏi tại sao bầu trời lại có màu xanh vậy ạ". Hãy sửa từ khoá cho gọn mà vẫn đủ ý.`,
      steps: [
        r`Bỏ các từ không mang nội dung: "cho em hỏi", "lại", "vậy ạ".`,
        r`Giữ các từ chính nói lên điều cần tìm: "bầu trời", "màu xanh", "tại sao".`,
        r`Từ khoá gọn: "tại sao bầu trời màu xanh". Có thể thêm "giải thích vật lí" nếu muốn kết quả đi sâu vào khoa học.`,
        r`Máy tìm kiếm ngày nay vẫn hiểu được câu dài, nhưng từ khoá gọn giúp kết quả tập trung hơn và dễ đổi khi cần tìm lại.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bạn cần tìm đề kiểm tra giữa kì môn Toán lớp 10 để ôn tập. Từ khoá nào tốt nhất?`,
      options: [
        r`"đề"`,
        r`"đề kiểm tra giữa kì Toán lớp 10"`,
        r`"mình đang cần tìm mấy cái đề để ôn thi với mọi người ơi"`,
        r`"Toán"`,
      ],
      answer: 1,
      explain: r`Từ khoá tốt chứa đủ các từ quan trọng (đề kiểm tra, giữa kì, Toán, lớp 10) và không có từ thừa. "đề" hay "Toán" quá rộng; câu thứ ba toàn từ không mang nội dung.`,
    },
    {
      kind: "choice",
      q: r`Hoạt động nào sau đây là thương mại điện tử?`,
      options: [
        r`Gửi bài tập cho thầy cô qua thư điện tử`,
        r`Tham gia lớp học qua video`,
        r`Xem số dư tài khoản trên ứng dụng ngân hàng`,
        r`Đặt mua một cuốn sách trên một trang bán hàng trực tuyến`,
      ],
      answer: 3,
      explain: r`Thương mại điện tử là mua bán hàng hoá, dịch vụ qua mạng. Ba hoạt động kia lần lượt là thư điện tử, học trực tuyến và ngân hàng điện tử.`,
    },
    {
      kind: "choice",
      q: r`Theo em, nguồn nào đáng tin nhất để biết quy chế thi tốt nghiệp THPT năm nay?`,
      options: [
        r`Một video ngắn trên mạng xã hội, không ghi nguồn`,
        r`Bài viết của một trang bán khoá học luyện thi, đăng ba năm trước`,
        r`Văn bản trên trang moet.gov.vn của Bộ Giáo dục và Đào tạo, đăng năm nay`,
        r`Bình luận của một người lạ trong nhóm ôn thi`,
      ],
      answer: 2,
      explain: r`Bộ Giáo dục và Đào tạo là nơi ban hành quy chế, trang có đuôi .gov.vn và văn bản mới. Các nguồn còn lại không rõ người viết, đã cũ hoặc có mục đích bán hàng.`,
    },
    {
      kind: "tf",
      q: r`Mẹ bạn Hải nhận được cuộc gọi: "Tôi là nhân viên ngân hàng. Tài khoản của chị đang bị khoá. Chị đọc giúp tôi mã OTP vừa gửi về máy để mở khoá." Cùng lúc, một tin nhắn có đường link gửi đến điện thoại.`,
      statements: [
        {
          text: r`Mẹ Hải nên đọc mã OTP vì người gọi xưng là nhân viên ngân hàng.`,
          answer: false,
          explain: r`Ngân hàng không bao giờ hỏi mã OTP. Ai có mã OTP là xác nhận được giao dịch, kể cả lệnh chuyển hết tiền đi.`,
        },
        {
          text: r`Mã OTP là mật khẩu dùng một lần để xác nhận một giao dịch.`,
          answer: true,
          explain: r`OTP được gửi riêng cho chủ tài khoản mỗi khi có giao dịch, và chỉ dùng được một lần.`,
        },
        {
          text: r`Cách làm đúng là cúp máy, rồi tự gọi vào số tổng đài in trên thẻ hoặc trên trang chính thức của ngân hàng để hỏi.`,
          answer: true,
          explain: r`Tự liên hệ qua kênh chính thức giúp biết tài khoản có thật sự gặp vấn đề không, thay vì tin người gọi đến.`,
        },
        {
          text: r`Bấm vào đường link trong tin nhắn là cách an toàn để kiểm tra tài khoản.`,
          answer: false,
          explain: r`Link trong tin nhắn lạ thường dẫn tới trang giả mạo ngân hàng để lấy mật khẩu. Chỉ dùng ứng dụng chính thức của ngân hàng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao máy tìm kiếm trả kết quả chỉ trong chưa đầy một giây dù Internet có hàng tỉ trang web?`,
      options: [
        r`Vì nó đã thu thập nội dung các trang và lập sẵn bảng chỉ mục từ trước, khi bạn tìm thì chỉ cần tra bảng`,
        r`Vì nó chỉ tìm trong các trang bạn đã từng mở`,
        r`Vì mỗi lần bạn tìm, nó đọc lại toàn bộ Internet thật nhanh`,
        r`Vì Internet chỉ có vài nghìn trang web`,
      ],
      answer: 0,
      explain: r`Việc thu thập và lập chỉ mục chạy liên tục từ trước. Lúc bạn gõ từ khoá, máy tìm kiếm chỉ tra chỉ mục và xếp hạng kết quả, nên rất nhanh.`,
    },
  ],
};

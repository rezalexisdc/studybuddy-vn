// Tin học 12, chủ đề 3 (chung): Giao tiếp và ứng xử trong không gian mạng.
const r = String.raw;

export default {
  title: "Giao tiếp và ứng xử trong không gian mạng",
  goals: [
    r`Nêu được ưu điểm, nhược điểm của giao tiếp qua mạng và hiểu vì sao dấu vết số tồn tại lâu.`,
    r`Ứng xử có văn hoá, nhân văn trên mạng; biết cách xử lí khi gặp bắt nạt qua mạng và tin giả.`,
    r`Biết bảo vệ thông tin cá nhân và hiểu hậu quả pháp lí của việc xúc phạm người khác, lan truyền tin sai sự thật.`,
  ],
  blocks: [
    { type: "heading", text: "Giao tiếp qua mạng khác gì gặp mặt?" },
    {
      type: "table",
      table: {
        head: ["Mặt so sánh", "Ưu điểm", "Nhược điểm"],
        rows: [
          ["Khoảng cách, thời gian", "Liên lạc tức thời với người ở rất xa; không cần cùng rảnh một lúc", "Dễ bị cuốn vào, mất nhiều thời gian; giảm gặp gỡ trực tiếp"],
          ["Cách thể hiện", "Gửi được chữ, ảnh, video, tệp", "Thiếu nét mặt, giọng nói nên dễ hiểu lầm ý nhau"],
          ["Số người nhận", "Một tin đến được rất nhiều người", "Tin xấu, tin sai cũng lan rất nhanh và khó thu hồi"],
          ["Danh tính", "Người rụt rè dễ nói ra ý kiến hơn", "Có người núp sau tài khoản ảo để nói năng thiếu trách nhiệm, lừa đảo"],
        ],
      },
    },
    {
      type: "key",
      title: "Dấu vết số",
      text: r`Mọi thứ bạn đăng, bình luận, bấm thích, tìm kiếm trên mạng đều để lại dữ liệu, gọi là dấu vết số. Dấu vết số tồn tại rất lâu: dù bạn xoá bài, người khác có thể đã chụp màn hình, lưu lại hoặc chia sẻ tiếp. Trường đại học hay nơi tuyển dụng sau này có thể tìm thấy chúng.`,
    },
    { type: "heading", text: "Tính nhân văn và quy tắc ứng xử" },
    {
      type: "text",
      text: r`Phía sau mỗi tài khoản là một con người thật, có cảm xúc như bạn. Ứng xử nhân văn trên mạng là tôn trọng, cảm thông và không làm tổn thương người đó, giống như khi gặp ngoài đời.
Ở Việt Nam, Bộ Thông tin và Truyền thông đã ban hành Bộ quy tắc ứng xử trên mạng xã hội (năm 2021) để khuyến khích những hành vi như vậy.`,
    },
    {
      type: "key",
      title: "Trước khi đăng, tự hỏi ba câu",
      text: r`Một: điều này có đúng sự thật không? Hai: nó có làm ai tổn thương không? Ba: mình có dám nói câu này trước mặt người đó, trước thầy cô và bố mẹ không? Nếu có một câu trả lời khiến bạn ngập ngừng thì đừng đăng.`,
    },
    {
      type: "list",
      items: [
        r`Tôn trọng người khác: không chửi bới, miệt thị, chế giễu ngoại hình, vùng miền, hoàn cảnh.`,
        r`Tuân thủ pháp luật: không đăng, không chia sẻ nội dung bị cấm, nội dung sai sự thật.`,
        r`Chỉ chia sẻ thông tin đã kiểm chứng, có nguồn rõ ràng.`,
        r`Xin phép trước khi đăng ảnh, tin nhắn, chuyện riêng của người khác.`,
        r`Dùng ngôn ngữ lịch sự, rõ ràng. Viết toàn chữ in hoa dễ bị hiểu là đang quát.`,
        r`Tôn trọng bản quyền: ghi nguồn khi dùng bài viết, hình ảnh của người khác.`,
      ],
    },
    { type: "heading", text: "Bắt nạt qua mạng và tin giả" },
    {
      type: "text",
      text: r`Bắt nạt qua mạng là dùng mạng để cố ý làm tổn thương một người, thường lặp đi lặp lại: nhắn tin đe doạ, bình luận chế giễu, lập nhóm nói xấu, ghép ảnh bêu riếu, tung chuyện riêng, cố tình cô lập bạn khỏi nhóm.
Nó nặng nề hơn ta tưởng vì diễn ra cả ngày lẫn đêm, nhiều người cùng thấy, và nội dung còn lại rất lâu.`,
    },
    {
      type: "key",
      title: "Khi bị bắt nạt qua mạng",
      text: r`1) Không trả đũa, không đôi co. 2) Lưu bằng chứng: chụp màn hình tin nhắn, bình luận, tên tài khoản. 3) Chặn tài khoản đó và báo cáo với nền tảng. 4) Nói với người lớn mình tin tưởng: bố mẹ, thầy cô. Có thể gọi Tổng đài quốc gia bảo vệ trẻ em 111. Nếu là người chứng kiến: không bấm thích, không chia sẻ, đứng về phía bạn bị bắt nạt và báo cho người lớn.`,
    },
    {
      type: "text",
      text: r`Tin giả là tin sai sự thật được trình bày như tin thật. Dấu hiệu hay gặp: tiêu đề giật gân, không nêu nguồn hoặc nguồn lạ, kêu gọi "chia sẻ gấp", ảnh cũ dùng cho chuyện mới.
Cách kiểm tra: xem nguồn đăng là ai, tìm tin đó trên báo chí chính thống hoặc trang của cơ quan nhà nước, xem ngày đăng. Chưa chắc thì không chia sẻ.`,
    },
    { type: "heading", text: "Bảo vệ thông tin cá nhân và hậu quả pháp lí" },
    {
      type: "list",
      items: [
        r`Không đăng công khai số căn cước, địa chỉ nhà, số điện thoại, lịch đi lại, ảnh vé máy bay, ảnh giấy tờ.`,
        r`Đặt mật khẩu mạnh, mỗi tài khoản một mật khẩu, bật xác thực hai bước. Không cho ai mượn tài khoản.`,
        r`Đặt chế độ riêng tư cho trang cá nhân; cân nhắc trước khi nhận lời kết bạn của người lạ.`,
        r`Không bấm vào đường liên kết lạ, không điền mật khẩu hay mã xác thực (OTP) vào trang được gửi qua tin nhắn.`,
      ],
    },
    {
      type: "text",
      text: r`Không gian mạng không nằm ngoài pháp luật. Luật An ninh mạng cấm đăng tải, phát tán thông tin sai sự thật và thông tin xúc phạm danh dự, nhân phẩm của người khác.
Người vi phạm có thể bị buộc gỡ bài, xin lỗi công khai, bồi thường thiệt hại, bị phạt tiền. Trường hợp nghiêm trọng có thể bị truy cứu trách nhiệm hình sự. Học sinh vi phạm còn bị nhà trường xử lí kỉ luật. "Chỉ chia sẻ lại" hay "chỉ đùa thôi" không làm mất trách nhiệm.`,
    },
    {
      type: "example",
      q: r`Trong nhóm chat của lớp, ai đó ghép ảnh mặt bạn Hoa vào một bức ảnh xấu xí rồi gửi lên. Nhiều bạn thả biểu tượng cười, vài bạn định gửi sang nhóm khác. Hoa rất buồn. Em là thành viên của nhóm, em nên làm gì?`,
      steps: [
        r`Xác định sự việc: ghép ảnh để bêu riếu một người trước nhiều người là bắt nạt qua mạng, không phải trò đùa.`,
        r`Không tiếp tay: không thả biểu tượng cười, không lưu, không chuyển ảnh đi đâu. Mỗi lần chia sẻ là thêm một dấu vết số khó xoá.`,
        r`Lên tiếng một cách bình tĩnh: nhắn trong nhóm rằng việc này làm bạn tổn thương, đề nghị người gửi gỡ ảnh và các bạn đừng chuyển tiếp.`,
        r`Ở bên Hoa: nhắn riêng hỏi thăm, cho bạn biết bạn không một mình. Khuyên Hoa chụp màn hình lại làm bằng chứng.`,
        r`Báo người lớn: nói với thầy cô chủ nhiệm hoặc bố mẹ để sự việc được xử lí và không lặp lại.`,
        r`Kết luận: không hùa theo, yêu cầu gỡ ảnh, hỗ trợ bạn và báo cho thầy cô.`,
      ],
    },
    {
      type: "example",
      q: r`Tối chủ nhật, Tuấn thấy một tài khoản lạ đăng: "TIN KHẨN: ngày mai học sinh toàn tỉnh được nghỉ học, chia sẻ gấp cho mọi người!". Bài không ghi nguồn. Tuấn có nên chia sẻ vào nhóm lớp không?`,
      steps: [
        r`Tìm dấu hiệu đáng ngờ: tài khoản lạ, chữ in hoa giật gân, thúc giục "chia sẻ gấp", không có nguồn. Đây là các dấu hiệu quen thuộc của tin giả.`,
        r`Tìm nguồn chính thức: thông báo nghỉ học phải đến từ nhà trường, Sở Giáo dục và Đào tạo hoặc chính quyền địa phương.`,
        r`Kiểm tra: xem trang của trường, nhóm thông báo của thầy cô chủ nhiệm, báo chí địa phương. Không thấy tin nào như vậy.`,
        r`Nghĩ đến hậu quả: nếu chia sẻ, nhiều bạn có thể nghỉ học nhầm, và Tuấn là người đã lan truyền tin sai sự thật.`,
        r`Kết luận: Tuấn không chia sẻ. Nếu cần thì hỏi thẳng thầy cô chủ nhiệm, và có thể báo cáo bài đăng đó với nền tảng.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Giao tiếp qua mạng nhanh, rộng, tiện, nhưng dễ hiểu lầm và tin sai lan rất nhanh.`,
        r`Dấu vết số tồn tại lâu, xoá bài không có nghĩa là hết.`,
        r`Bị bắt nạt qua mạng: không trả đũa, lưu bằng chứng, chặn và báo cáo, nói với người lớn.`,
        r`Chưa kiểm chứng thì không chia sẻ.`,
        r`Xúc phạm người khác, lan truyền tin sai sự thật trên mạng là vi phạm pháp luật.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao một câu nói đùa qua tin nhắn dễ bị hiểu lầm hơn khi nói trực tiếp?`,
      options: [
        r`Vì tin nhắn truyền đi chậm hơn lời nói`,
        r`Vì tin nhắn không lưu lại được`,
        r`Vì chỉ có ít người đọc được tin nhắn`,
        r`Vì người đọc không thấy nét mặt và không nghe được giọng nói của người viết`,
      ],
      answer: 3,
      explain: r`Khi nói trực tiếp, nét mặt và giọng nói cho biết ta đang đùa. Tin nhắn chỉ có chữ nên thiếu những tín hiệu đó, người đọc dễ hiểu sai ý.`,
    },
    {
      kind: "choice",
      q: r`Mai đăng một bài viết lúc đang nóng giận, mười phút sau thì xoá. Phát biểu nào sau đây đúng?`,
      options: [
        r`Bài đã xoá thì chắc chắn không còn ai xem được nữa`,
        r`Bài vẫn có thể còn tồn tại vì người khác đã kịp chụp màn hình hoặc chia sẻ`,
        r`Dấu vết số chỉ được tạo ra khi bài đăng tồn tại quá một ngày`,
        r`Chỉ bài đăng công khai mới để lại dấu vết số, tin nhắn trong nhóm kín thì không`,
      ],
      answer: 1,
      explain: r`Dấu vết số có ngay từ lúc đăng và tồn tại lâu. Trong mười phút, người khác có thể đã chụp màn hình, lưu hoặc chia sẻ. Tin nhắn trong nhóm kín cũng để lại dấu vết và cũng có thể bị chụp lại.`,
    },
    {
      kind: "tf",
      q: r`Hùng bị một tài khoản ẩn danh nhắn tin chế giễu và đe doạ suốt một tuần. Tài khoản này còn bình luận nói xấu Hùng dưới các bài đăng của bạn bè trong lớp.`,
      statements: [
        {
          text: r`Đây là hành vi bắt nạt qua mạng.`,
          answer: true,
          explain: r`Dùng mạng để cố ý làm tổn thương một người, lặp đi lặp lại (chế giễu, đe doạ, nói xấu) là bắt nạt qua mạng.`,
        },
        {
          text: r`Hùng nên xoá hết các tin nhắn đó ngay để khỏi phải nhìn thấy.`,
          answer: false,
          explain: r`Tin nhắn là bằng chứng. Hùng cần chụp màn hình lưu lại trước, rồi mới chặn tài khoản đó. Xoá hết thì khó nhờ thầy cô, nền tảng hay cơ quan chức năng xử lí.`,
        },
        {
          text: r`Hùng nên chặn tài khoản đó, báo cáo với nền tảng và kể với bố mẹ hoặc thầy cô.`,
          answer: true,
          explain: r`Đây là các bước xử lí đúng: lưu bằng chứng, chặn và báo cáo, tìm sự giúp đỡ của người lớn đáng tin cậy.`,
        },
        {
          text: r`Vì dùng tài khoản ẩn danh nên người bắt nạt không thể bị xử lí.`,
          answer: false,
          explain: r`Hoạt động trên mạng để lại dấu vết số, cơ quan chức năng có thể xác định người đứng sau tài khoản. Xúc phạm, đe doạ người khác trên mạng là vi phạm pháp luật dù dùng tên thật hay ẩn danh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây giúp bảo vệ thông tin cá nhân trên mạng?`,
      options: [
        r`Bật xác thực hai bước và không gửi mã OTP cho bất kì ai`,
        r`Đăng ảnh thẻ căn cước lên trang cá nhân để bạn bè dễ nhận ra mình`,
        r`Dùng chung một mật khẩu ngắn cho mọi tài khoản để khỏi quên`,
        r`Bấm vào đường liên kết lạ trong tin nhắn để xem mình có trúng thưởng không`,
      ],
      answer: 0,
      explain: r`Xác thực hai bước làm kẻ xấu khó đăng nhập dù biết mật khẩu, và mã OTP chỉ dành cho chính bạn. Ba phương án còn lại đều làm lộ thông tin hoặc dễ mất tài khoản.`,
    },
    {
      kind: "choice",
      q: r`Một bạn chia sẻ lại bài viết sai sự thật nói xấu một cửa hàng gần trường, kèm lời bình "nghe nói thế, ai biết đâu". Sau đó cửa hàng chứng minh được bài viết là bịa đặt. Nhận xét nào đúng?`,
      options: [
        r`Bạn ấy không có trách nhiệm gì vì không phải người viết bài`,
        r`Bạn ấy không có trách nhiệm gì vì đã ghi "nghe nói thế"`,
        r`Bạn ấy đã góp phần lan truyền thông tin sai sự thật và có thể bị xử lí theo pháp luật`,
        r`Chỉ người từ 18 tuổi trở lên mới phải theo quy định pháp luật khi dùng mạng`,
      ],
      answer: 2,
      steps: [
        r`Bài viết sai sự thật và làm ảnh hưởng đến uy tín của cửa hàng.`,
        r`Chia sẻ lại làm thông tin đó đến với nhiều người hơn. Đó là hành vi phát tán, dù không phải người viết.`,
        r`Câu "nghe nói thế" cho thấy bạn ấy biết tin chưa được kiểm chứng mà vẫn chia sẻ. Nó không xoá được trách nhiệm.`,
        r`Pháp luật áp dụng cho mọi người dùng mạng. Học sinh vi phạm vẫn bị xử lí phù hợp với độ tuổi, và còn bị nhà trường kỉ luật.`,
        r`Đáp án: bạn ấy đã góp phần lan truyền thông tin sai sự thật và có thể bị xử lí theo pháp luật.`,
      ],
    },
  ],
};

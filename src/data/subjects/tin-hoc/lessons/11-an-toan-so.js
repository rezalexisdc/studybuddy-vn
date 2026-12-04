// Tin học 11, chủ đề 3 (chung): Phòng tránh lừa đảo và ứng xử văn hoá trên mạng.
const r = String.raw;

export default {
  title: "Phòng tránh lừa đảo và ứng xử văn hoá trên mạng",
  goals: [
    r`Nhận ra các kiểu lừa đảo trực tuyến thường gặp: trang giả, giả danh, việc nhẹ lương cao.`,
    r`Bảo vệ tài khoản bằng mật khẩu mạnh và xác thực hai yếu tố.`,
    r`Ứng xử văn hoá trên mạng; biết làm gì khi bị bắt nạt hoặc bị lừa, và báo cáo ở đâu.`,
  ],
  blocks: [
    { type: "heading", text: "Các kiểu lừa đảo thường gặp" },
    {
      type: "table",
      table: {
        head: ["Kiểu lừa", "Kẻ xấu làm gì", "Dấu hiệu"],
        rows: [
          ["Trang giả, link giả (phishing)", "Gửi link tới trang giống hệt trang đăng nhập mạng xã hội, ngân hàng, cổng học tập để lấy mật khẩu, mã OTP", "Địa chỉ trang sai một vài chữ; giục \"xác minh ngay kẻo bị khoá\""],
          ["Giả danh người quen, cơ quan", "Chiếm tài khoản của bạn bè để nhắn vay tiền; gọi điện xưng là công an, nhà trường, nhân viên ngân hàng", "Hỏi tiền gấp, không cho thời gian kiểm tra, ngại gọi video"],
          ["Việc nhẹ lương cao", "Mời làm cộng tác viên online: bấm thích, đánh giá sản phẩm, \"chốt đơn\" được hoa hồng. Ban đầu trả ít tiền thật để tạo lòng tin, sau đó đòi nạp tiền ngày càng nhiều", "Thu nhập cao bất thường, phải nạp tiền trước, không có hợp đồng rõ ràng"],
          ["Trúng thưởng, quà tặng", "Báo trúng điện thoại, học bổng, yêu cầu đóng \"phí nhận thưởng\" hoặc nhập thông tin cá nhân", "Bạn không hề tham gia chương trình nào; phải trả tiền mới được nhận"],
        ],
      },
    },
    {
      type: "key",
      title: "Dừng lại, kiểm tra, rồi mới làm",
      text: r`Lừa đảo nào cũng dựa vào sự vội vàng: sợ mất tài khoản, sợ người thân gặp nạn, ham món lợi lớn. Khi bị giục chuyển tiền hay cung cấp mật khẩu, mã OTP: dừng lại. Kiểm tra bằng một kênh khác (gọi điện trực tiếp cho người quen, tự gõ địa chỉ trang chính thức). Không ai đàng hoàng cần mật khẩu hay mã OTP của bạn.`,
    },
    { type: "heading", text: "Bảo vệ tài khoản" },
    {
      type: "list",
      items: [
        r`Mật khẩu mạnh: dài (ít nhất 12 kí tự), trộn chữ hoa, chữ thường, chữ số, kí hiệu, không chứa tên, ngày sinh, số điện thoại. Một cách dễ nhớ: ghép vài từ ngẫu nhiên thành một cụm dài.`,
        r`Mỗi tài khoản quan trọng một mật khẩu riêng. Dùng chung một mật khẩu thì lộ ở một nơi là mất tất cả.`,
        r`Bật xác thực hai yếu tố (2FA): ngoài mật khẩu, khi đăng nhập ở thiết bị mới còn cần thêm một bước nữa, như mã gửi về điện thoại hoặc mã từ ứng dụng xác thực. Kẻ xấu có mật khẩu mà không có điện thoại của bạn vẫn không vào được.`,
        r`Không đăng nhập trên máy lạ; nếu phải dùng thì nhớ đăng xuất. Cập nhật phần mềm thường xuyên.`,
      ],
    },
    { type: "heading", text: "Ứng xử văn hoá và bắt nạt trên mạng" },
    {
      type: "text",
      text: r`Sau màn hình là người thật với cảm xúc thật. Ứng xử văn hoá trên mạng là nói năng lịch sự, tôn trọng ý kiến khác mình, không bình luận xúc phạm, không đăng ảnh hay thông tin của người khác khi chưa được đồng ý, không chia sẻ tin chưa kiểm chứng.
Bắt nạt trên mạng là cố ý làm tổn thương người khác qua mạng: nhắn tin đe doạ, chế ảnh, lập nhóm để chê bai, tung tin đồn, cô lập một bạn khỏi nhóm chat. Người ngồi xem rồi bấm thích hay chia sẻ cũng góp phần làm nạn nhân tổn thương thêm.`,
    },
    {
      type: "key",
      title: "Khi bị bắt nạt hoặc bị lừa",
      text: r`Không đáp trả bằng lời lẽ tương tự. Chụp màn hình, giữ lại bằng chứng (tin nhắn, đường link, thời gian). Chặn và báo cáo tài khoản đó bằng chức năng "Báo cáo" của mạng xã hội. Nói ngay với bố mẹ, thầy cô hoặc người lớn tin cậy. Nếu bị lừa mất tiền, bị đe doạ hoặc bị tung ảnh riêng tư: cùng người lớn báo cho cơ quan công an. Nếu đã chuyển tiền, gọi ngay cho ngân hàng để được hỗ trợ.`,
    },
    {
      type: "example",
      q: r`Tối nay Nhi nhận tin nhắn Messenger từ tài khoản của chị họ: "Em ơi chị đang kẹt, chuyển giúp chị 3 triệu vào số tài khoản này, mai chị trả. Đừng gọi, chị đang họp." Nhi nên làm gì?`,
      steps: [
        r`Dấu hiệu đáng ngờ: hỏi tiền gấp, chuyển vào số tài khoản lạ, ngăn không cho gọi để kiểm tra.`,
        r`Đây là kiểu giả danh người quen: tài khoản của chị họ có thể đã bị chiếm.`,
        r`Nhi không chuyển tiền. Nhi gọi điện thoại trực tiếp cho chị họ (bằng số đã lưu từ trước) hoặc hỏi bố mẹ.`,
        r`Nếu đúng là tài khoản bị chiếm: báo cho chị họ để lấy lại tài khoản, báo cáo tài khoản trên Messenger, nhắn cho người thân khác cảnh giác.`,
        r`Kết luận: không chuyển tiền, xác minh qua kênh khác, rồi báo cáo.`,
      ],
    },
    {
      type: "example",
      q: r`Một bạn trong lớp bị chụp lén ảnh rồi bị đem ra chế giễu trong một nhóm chat. Em là thành viên của nhóm. Em nên làm gì?`,
      steps: [
        r`Đây là bắt nạt trên mạng: cố ý làm bạn bị tổn thương và xấu hổ trước nhiều người.`,
        r`Không thả biểu tượng cười, không chia sẻ tiếp, không bình luận thêm. Có thể nhắn nhẹ nhàng trong nhóm đề nghị dừng lại.`,
        r`Chụp màn hình làm bằng chứng, báo cáo nội dung với quản trị nhóm hoặc với mạng xã hội.`,
        r`Báo với giáo viên chủ nhiệm hoặc người lớn tin cậy, và hỏi thăm, động viên bạn bị bắt nạt.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cách nào bảo vệ tài khoản mạng xã hội tốt nhất trong các cách sau?`,
      options: [
        r`Đặt mật khẩu là ngày sinh để khỏi quên`,
        r`Dùng chung một mật khẩu cho mọi tài khoản`,
        r`Đặt mật khẩu dài, riêng cho tài khoản đó và bật xác thực hai yếu tố`,
        r`Gửi mật khẩu cho bạn thân giữ hộ phòng khi quên`,
      ],
      answer: 2,
      explain: r`Mật khẩu dài và không dùng lại làm kẻ xấu khó đoán; xác thực hai yếu tố chặn được cả khi mật khẩu đã bị lộ. Ngày sinh dễ đoán, dùng chung mật khẩu thì lộ một nơi là mất hết.`,
    },
    {
      kind: "tf",
      q: r`Một tài khoản lạ nhắn cho Đức: "Tuyển cộng tác viên làm tại nhà, chỉ cần bấm thích sản phẩm, mỗi ngày 500 nghìn. Làm nhiệm vụ đầu được 50 nghìn ngay. Nhiệm vụ sau cần nạp 1 triệu để mở khoá đơn lớn, hoàn lại cả gốc lẫn lãi."`,
      statements: [
        {
          text: r`Đây là dấu hiệu của kiểu lừa đảo "việc nhẹ lương cao".`,
          answer: true,
          explain: r`Việc đơn giản mà thu nhập cao bất thường, lại phải nạp tiền trước: đúng mẫu lừa đảo này.`,
        },
        {
          text: r`Vì đã được trả 50 nghìn thật nên đây chắc chắn là việc làm uy tín.`,
          answer: false,
          explain: r`Trả một khoản nhỏ lúc đầu là chiêu tạo lòng tin, để nạn nhân nạp số tiền lớn hơn rồi mất trắng.`,
        },
        {
          text: r`Đức nên dừng lại, không nạp tiền và kể với bố mẹ.`,
          answer: true,
          explain: r`Không nạp tiền, không cung cấp thông tin ngân hàng; báo người lớn và báo cáo tài khoản đó.`,
        },
        {
          text: r`Nếu đã lỡ nạp tiền thì nên xoá hết tin nhắn cho đỡ xấu hổ.`,
          answer: false,
          explain: r`Tin nhắn, số tài khoản, biên lai chuyển tiền là bằng chứng. Cần giữ lại, báo ngay cho ngân hàng và cùng người lớn trình báo công an.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Xác thực hai yếu tố (2FA) giúp gì cho tài khoản?`,
      options: [
        r`Khi kẻ xấu biết mật khẩu, họ vẫn cần thêm một yếu tố khác (như mã trên điện thoại của bạn) mới đăng nhập được`,
        r`Cho phép hai người cùng dùng chung một tài khoản`,
        r`Làm mật khẩu tự động dài gấp đôi`,
        r`Giúp tài khoản không bao giờ phải nhập mật khẩu nữa`,
      ],
      answer: 0,
      explain: r`2FA thêm một bước kiểm tra ngoài mật khẩu. Kẻ xấu đánh cắp được mật khẩu nhưng không có điện thoại hay ứng dụng xác thực của bạn thì vẫn không vào được.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây là ứng xử văn hoá trên mạng?`,
      options: [
        r`Chia sẻ ngay một tin nóng chưa rõ nguồn để mọi người biết sớm`,
        r`Đăng ảnh chụp chung có bạn bè mà chưa hỏi ý kiến các bạn`,
        r`Bình luận chê bai ngoại hình của người trong ảnh cho vui`,
        r`Góp ý lịch sự, tôn trọng khi không đồng ý với ý kiến của người khác`,
      ],
      answer: 3,
      explain: r`Tôn trọng người khác khi tranh luận là ứng xử văn hoá. Chia sẻ tin chưa kiểm chứng, đăng ảnh người khác khi chưa được đồng ý, chê bai ngoại hình đều là cách ứng xử không nên.`,
    },
    {
      kind: "choice",
      q: r`Em liên tục nhận tin nhắn đe doạ từ một tài khoản lạ. Thứ tự việc làm nào hợp lí nhất?`,
      options: [
        r`Nhắn lại đe doạ để họ sợ, rồi xoá tin nhắn`,
        r`Chụp màn hình giữ bằng chứng, chặn và báo cáo tài khoản, kể với bố mẹ hoặc thầy cô`,
        r`Xoá tài khoản của mình và không nói với ai`,
        r`Đăng tin nhắn đe doạ lên trang cá nhân để mọi người cùng mắng kẻ đó`,
      ],
      answer: 1,
      explain: r`Giữ bằng chứng trước, rồi chặn và báo cáo, và nói với người lớn tin cậy để được giúp. Đáp trả hay kêu gọi người khác vào mắng chỉ làm sự việc căng hơn; im lặng một mình thì em không được bảo vệ.`,
    },
  ],
};

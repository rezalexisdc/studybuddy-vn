// Tin học 10, chủ đề 3 (chung): Ứng xử trên môi trường số và nghĩa vụ tôn trọng bản quyền.
// Giấy phép nguồn mở (GPL, MIT) được học kĩ ở 11-phan-mem-nguon-mo; ứng xử trên mạng ở 11-an-toan-so, 12-ung-xu-mang.
const r = String.raw;

export default {
  title: "Ứng xử trên môi trường số và nghĩa vụ tôn trọng bản quyền",
  goals: [
    r`Hiểu quyền tác giả là gì và vì sao phần mềm, ảnh, phim, bài viết trên mạng đều được bảo hộ.`,
    r`Đọc được ý nghĩa của một giấy phép Creative Commons đơn giản.`,
    r`Nhận ra các vi phạm phổ biến: dùng phần mềm bẻ khoá, chia sẻ phim lậu, đạo văn, và biết pháp luật nói gì về môi trường số.`,
  ],
  blocks: [
    { type: "heading", text: "Quyền tác giả" },
    {
      type: "text",
      text: r`Một bài hát, một bức ảnh, một bài văn, một phần mềm đều là sản phẩm sáng tạo của ai đó, gọi là tác phẩm. Ở Việt Nam, Luật Sở hữu trí tuệ (ban hành năm 2005, đã được sửa đổi, bổ sung nhiều lần) bảo vệ quyền của người làm ra tác phẩm. Quyền đó gọi là quyền tác giả, người ta cũng hay gọi chung là bản quyền.`,
    },
    {
      type: "key",
      title: "Quyền tác giả",
      text: r`Quyền tác giả là quyền của người sáng tạo đối với tác phẩm của mình. Quyền này có ngay khi tác phẩm được sáng tạo và thể hiện ra (viết ra, vẽ ra, ghi âm, lưu thành tệp...), dù tác giả đã đăng kí hay chưa. Ảnh, nhạc, phim, bài viết trên mạng không vì "đã đăng công khai" mà trở thành của chung.`,
    },
    {
      type: "list",
      items: [
        r`Quyền nhân thân: được đứng tên trên tác phẩm, được giữ tác phẩm không bị người khác sửa làm sai ý.`,
        r`Quyền tài sản: quyết định ai được sao chép, phân phối, đăng lên mạng, bán, và được hưởng tiền từ những việc đó.`,
        r`Phần mềm máy tính cũng là tác phẩm được bảo hộ. Mua phần mềm thực chất là mua giấy phép sử dụng nó theo những điều kiện hãng đặt ra.`,
      ],
    },
    { type: "heading", text: "Giấy phép: tác giả cho phép những gì" },
    {
      type: "text",
      text: r`Tác giả có thể cho người khác dùng tác phẩm theo điều kiện của mình. Văn bản ghi các điều kiện đó là giấy phép. Phần mềm thương mại cần mua giấy phép; phần mềm miễn phí, phần mềm nguồn mở cũng có giấy phép riêng.
Với ảnh, nhạc, bài viết, nhiều tác giả chọn giấy phép Creative Commons (viết tắt CC): một bộ giấy phép soạn sẵn, tác giả chỉ cần ghép các điều kiện mình muốn.`,
    },
    {
      type: "table",
      table: {
        head: ["Kí hiệu", "Tên", "Nghĩa là"],
        rows: [
          ["BY", "Ghi công", "Phải ghi tên tác giả và nguồn khi dùng"],
          ["NC", "Phi thương mại", "Không được dùng để kiếm tiền"],
          ["ND", "Không phái sinh", "Không được sửa, cắt ghép thành tác phẩm mới; chỉ dùng nguyên bản"],
          ["SA", "Chia sẻ tương tự", "Nếu sửa thành tác phẩm mới thì phải chia sẻ nó bằng đúng giấy phép này"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ví dụ giấy phép CC BY-NC: được dùng, được sửa, nhưng phải ghi tên tác giả và không được dùng để kiếm tiền. Riêng CC0 nghĩa là tác giả từ bỏ các quyền của mình trong phạm vi luật cho phép: ai cũng được dùng tự do.`,
    },
    { type: "heading", text: "Các vi phạm thường gặp" },
    {
      type: "table",
      table: {
        head: ["Hành vi", "Vì sao vi phạm"],
        rows: [
          ["Cài phần mềm bẻ khoá (crack), dùng mã kích hoạt lậu", "Dùng phần mềm mà không có giấy phép hợp lệ. Bản bẻ khoá còn hay chứa mã độc"],
          ["Đăng lại, chia sẻ link phim, nhạc, truyện lậu", "Sao chép, phân phối tác phẩm khi chưa được chủ sở hữu cho phép"],
          ["Đạo văn: chép bài của người khác rồi ghi tên mình", "Xâm phạm quyền đứng tên của tác giả; trong học tập còn là gian lận"],
          ["Lấy ảnh trên mạng in áo, làm bìa sản phẩm để bán", "Dùng tác phẩm để kiếm tiền khi chưa xin phép, chưa trả tiền cho tác giả"],
        ],
      },
    },
    {
      type: "key",
      title: "Dùng tác phẩm của người khác cho đúng",
      text: r`Trích dẫn một đoạn ngắn để minh hoạ, bình luận trong bài của mình là được, nhưng phải ghi rõ tác giả và nguồn, không làm sai ý tác giả. Muốn dùng nhiều hơn thì xem giấy phép, hoặc xin phép tác giả. Ưu tiên phần mềm có giấy phép hợp lệ, phần mềm miễn phí hoặc nguồn mở.`,
    },
    { type: "heading", text: "Pháp luật về môi trường số" },
    {
      type: "list",
      items: [
        r`Luật Sở hữu trí tuệ bảo vệ quyền tác giả, kể cả với phần mềm và tác phẩm đăng trên mạng. Người vi phạm có thể bị xử phạt và phải bồi thường cho tác giả.`,
        r`Luật An ninh mạng cấm dùng không gian mạng để đăng tin sai sự thật gây hoang mang, xúc phạm danh dự người khác, lừa đảo, tấn công hệ thống thông tin, phát tán mã độc, và nhiều hành vi khác.`,
        r`Đăng ảnh, thông tin cá nhân của người khác khi chưa được đồng ý cũng là xâm phạm quyền riêng tư của họ.`,
      ],
    },
    {
      type: "text",
      text: r`Ứng xử văn minh trên mạng giống như ngoài đời: tôn trọng người khác, không nói điều mình không dám nói khi gặp mặt, kiểm tra thông tin trước khi chia sẻ, và tôn trọng công sức của người làm ra tác phẩm.`,
    },
    {
      type: "example",
      q: r`Nhóm của Vy làm poster tuyên truyền tiết kiệm nước để dán ở trường, không bán. Vy tìm được ba bức ảnh: ảnh A ghi giấy phép CC BY, ảnh B ghi CC BY-ND, ảnh C không ghi giấy phép gì, lấy từ trang cá nhân của một nhiếp ảnh gia. Nhóm muốn cắt ghép ảnh và thêm chữ. Ảnh nào dùng được, và dùng thế nào?`,
      steps: [
        r`Ảnh A (CC BY): được dùng, được sửa, chỉ cần ghi tên tác giả và nguồn. Nhóm cắt ghép được, nhớ ghi công trên poster.`,
        r`Ảnh B (CC BY-ND): ND là không phái sinh, chỉ được dùng nguyên bản. Cắt ghép, thêm chữ lên ảnh là sửa nó, nên không được.`,
        r`Ảnh C: không ghi giấy phép không có nghĩa là tự do dùng. Quyền tác giả vẫn thuộc nhiếp ảnh gia. Muốn dùng phải xin phép.`,
        r`Kết luận: dùng ảnh A và ghi công; không cắt ghép ảnh B; chỉ dùng ảnh C nếu được tác giả đồng ý.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bạn Long viết một truyện ngắn và đăng lên blog cá nhân, chưa đăng kí ở đâu. Quyền tác giả đối với truyện này có từ khi nào?`,
      options: [
        r`Chỉ khi Long đăng kí với cơ quan nhà nước`,
        r`Chỉ khi truyện được in thành sách`,
        r`Ngay khi Long sáng tác và viết truyện ra`,
        r`Không bao giờ, vì truyện đã đăng công khai trên mạng`,
      ],
      answer: 2,
      explain: r`Quyền tác giả có ngay khi tác phẩm được sáng tạo và thể hiện ra, không phụ thuộc việc đăng kí hay xuất bản. Đăng công khai không làm tác phẩm thành của chung.`,
    },
    {
      kind: "choice",
      q: r`Một bức ảnh mang giấy phép CC BY-NC. Việc nào sau đây được phép?`,
      options: [
        r`In ảnh lên áo để bán, không ghi tên tác giả`,
        r`Dùng ảnh trong bài thuyết trình ở lớp, có ghi tên tác giả và nguồn`,
        r`Dùng ảnh làm quảng cáo cho cửa hàng, có ghi tên tác giả`,
        r`Đăng ảnh lên trang của mình như thể mình chụp`,
      ],
      answer: 1,
      explain: r`BY: phải ghi công. NC: không được dùng để kiếm tiền. Bài thuyết trình ở lớp không kiếm tiền và có ghi công nên được phép. Bán áo, quảng cáo cửa hàng là dùng để kiếm tiền; nhận ảnh là của mình là vi phạm quyền đứng tên.`,
    },
    {
      kind: "tf",
      q: r`Xét các việc làm của bạn Nam trong một tuần.`,
      statements: [
        {
          text: r`Nam tải bản bẻ khoá của một phần mềm chỉnh ảnh trả phí về dùng ở nhà, không bán cho ai. Việc này không vi phạm vì Nam không kiếm tiền.`,
          answer: false,
          explain: r`Dùng phần mềm không có giấy phép hợp lệ đã là vi phạm bản quyền, dù không kiếm tiền. Bản bẻ khoá còn có thể chứa mã độc.`,
        },
        {
          text: r`Nam chép nguyên một bài văn trên mạng, ghi tên mình rồi nộp cho cô giáo. Đây là đạo văn.`,
          answer: true,
          explain: r`Lấy tác phẩm của người khác và nhận là của mình là đạo văn: xâm phạm quyền đứng tên của tác giả, và là gian lận trong học tập.`,
        },
        {
          text: r`Nam trích hai câu thơ của một nhà thơ vào bài nghị luận, ghi rõ tên tác giả và bài thơ. Việc này là trích dẫn đúng cách.`,
          answer: true,
          explain: r`Trích một đoạn ngắn để minh hoạ, bình luận, có ghi tác giả và nguồn, không làm sai ý tác giả là cách dùng đúng.`,
        },
        {
          text: r`Nam đăng ảnh chụp lén một bạn cùng lớp kèm lời chế giễu. Vì ảnh do Nam tự chụp nên Nam có toàn quyền đăng.`,
          answer: false,
          explain: r`Tự chụp không cho Nam quyền đăng ảnh người khác khi chưa được đồng ý, nhất là để chế giễu. Đó là xâm phạm quyền riêng tư và là bắt nạt qua mạng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Thu cần một phần mềm vẽ để làm bài tập đồ hoạ. Cách nào sau đây KHÔNG vi phạm bản quyền?`,
      options: [
        r`Mượn mã kích hoạt của người khác chia sẻ trên mạng`,
        r`Tải bản bẻ khoá trên một diễn đàn`,
        r`Nhờ bạn chép bản đã cài sẵn trên máy bạn rồi dùng thuốc bẻ khoá`,
        r`Tải phần mềm nguồn mở Inkscape từ trang chính thức`,
      ],
      answer: 3,
      explain: r`Inkscape là phần mềm nguồn mở, giấy phép cho phép mọi người tải và dùng miễn phí. Ba cách còn lại đều là dùng phần mềm trả phí mà không có giấy phép hợp lệ.`,
    },
    {
      kind: "choice",
      q: r`Hành vi nào sau đây bị Luật An ninh mạng nghiêm cấm?`,
      options: [
        r`Đăng tin sai sự thật về dịch bệnh, gây hoang mang trong dân`,
        r`Đăng bài chia sẻ kinh nghiệm học tập của bản thân`,
        r`Báo cho cơ quan chức năng về một trang web lừa đảo`,
        r`Dùng mạng xã hội để kết bạn với bạn bè cùng lớp`,
      ],
      answer: 0,
      explain: r`Luật An ninh mạng cấm dùng không gian mạng để đăng tin sai sự thật gây hoang mang. Ba việc còn lại là dùng mạng bình thường, đúng mực; báo cáo trang lừa đảo còn là việc nên làm.`,
    },
  ],
};

// Tin học 11, chủ đề 1 (chung): Phần mềm nguồn mở và phần mềm chạy trên Internet.
const r = String.raw;

export default {
  title: "Phần mềm nguồn mở và phần mềm chạy trên Internet",
  goals: [
    r`Phân biệt được phần mềm thương mại, phần mềm miễn phí và phần mềm nguồn mở.`,
    r`Hiểu ở mức khái niệm giấy phép phần mềm, giấy phép GPL và MIT.`,
    r`Nêu được ưu, nhược điểm của phần mềm chạy trên Internet (ứng dụng web, SaaS).`,
  ],
  blocks: [
    { type: "heading", text: "Mã nguồn và giấy phép" },
    {
      type: "text",
      text: r`Lập trình viên viết phần mềm bằng một ngôn ngữ lập trình. Văn bản đó gọi là mã nguồn. Mã nguồn được dịch ra thành chương trình máy chạy được. Có mã nguồn thì sửa và cải tiến được phần mềm; chỉ có chương trình đã dịch thì gần như chỉ dùng được thôi.
Mỗi phần mềm đi kèm một giấy phép: văn bản của người làm ra phần mềm nói rõ người khác được làm gì với nó (dùng, sao chép, sửa, bán lại...). Dùng phần mềm trái giấy phép là vi phạm bản quyền.`,
    },
    { type: "heading", text: "Ba loại phần mềm theo giấy phép" },
    {
      type: "table",
      table: {
        head: ["Loại", "Giá", "Mã nguồn", "Ví dụ"],
        rows: [
          ["Phần mềm thương mại (có bản quyền)", "Phải mua hoặc trả phí thuê bao", "Đóng, chỉ hãng nắm giữ", "Microsoft Office, Adobe Photoshop, Windows"],
          ["Phần mềm miễn phí (freeware)", "Không mất tiền", "Thường đóng; không được sửa, không được bán lại", "Trình duyệt Google Chrome, Zalo trên máy tính"],
          ["Phần mềm nguồn mở (open source)", "Thường miễn phí, nhưng được phép bán", "Công khai: ai cũng được xem, sửa, chia sẻ lại theo giấy phép", "Linux, LibreOffice, Firefox, Python, VLC"],
        ],
      },
    },
    {
      type: "key",
      title: "Miễn phí không có nghĩa là nguồn mở",
      text: r`"Miễn phí" nói về giá. "Nguồn mở" nói về quyền: được xem mã nguồn, được sửa, được chia sẻ lại. Một phần mềm miễn phí có thể đóng mã nguồn hoàn toàn. Một phần mềm nguồn mở vẫn có thể được bán, hoặc bán kèm dịch vụ hỗ trợ.`,
    },
    { type: "heading", text: "Hai kiểu giấy phép nguồn mở: GPL và MIT" },
    {
      type: "list",
      items: [
        r`Giấy phép GPL (GNU General Public License): bạn được dùng, sửa, phân phối lại. Nhưng nếu bạn phân phối một phần mềm dựa trên mã GPL thì phần mềm đó cũng phải theo GPL và công khai mã nguồn. Ý tưởng: cái gì đã mở thì phải giữ mở. Nhân Linux dùng giấy phép GPL.`,
        r`Giấy phép MIT: rất thoáng. Bạn được làm gần như mọi thứ, kể cả đưa vào sản phẩm thương mại đóng mã nguồn, chỉ cần giữ lại thông báo bản quyền và nội dung giấy phép của tác giả gốc.`,
      ],
    },
    {
      type: "text",
      text: r`Lợi ích của nguồn mở: nhiều người cùng kiểm tra nên lỗi được phát hiện nhanh; không phụ thuộc vào một hãng; tiết kiệm chi phí cho trường học, cơ quan. Điểm cần cân nhắc: không phải dự án nào cũng có người hỗ trợ lâu dài, và đôi khi giao diện chưa quen với người dùng.`,
    },
    { type: "heading", text: "Phần mềm chạy trên Internet" },
    {
      type: "text",
      text: r`Nhiều phần mềm không cần cài: bạn mở trình duyệt, đăng nhập và dùng ngay. Phần mềm thật sự chạy trên máy chủ của nhà cung cấp, trình duyệt chỉ hiển thị kết quả. Đó là ứng dụng web. Khi phần mềm được cung cấp như một dịch vụ qua Internet, người dùng đăng kí tài khoản (miễn phí hoặc trả phí theo tháng, năm) thay vì mua đứt, người ta gọi là SaaS (Software as a Service, phần mềm như một dịch vụ).
Ví dụ: Google Docs, Google Sheets, Microsoft 365 bản web, Canva.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Phần mềm cài trên máy", "Phần mềm chạy trên Internet"],
        rows: [
          ["Cài đặt, cập nhật", "Người dùng tự cài, tự cập nhật", "Không cần cài; nhà cung cấp cập nhật, ai cũng dùng bản mới nhất"],
          ["Dùng ở đâu", "Trên máy đã cài", "Trên mọi máy có trình duyệt và Internet"],
          ["Làm việc nhóm", "Phải gửi tệp qua lại", "Nhiều người cùng sửa một tài liệu cùng lúc"],
          ["Khi mất mạng", "Vẫn dùng bình thường", "Thường không dùng được hoặc chỉ dùng được một phần"],
          ["Dữ liệu", "Nằm trên máy của mình", "Nằm trên máy chủ của nhà cung cấp: cần tin tưởng họ"],
        ],
      },
    },
    {
      type: "example",
      q: r`Một nhóm học sinh viết một phần mềm nhỏ, dùng lại một thư viện có giấy phép GPL. Nhóm muốn bán phần mềm này nhưng giữ kín mã nguồn. Có được không? Nếu thư viện dùng giấy phép MIT thì sao?`,
      steps: [
        r`GPL yêu cầu: phần mềm phân phối dựa trên mã GPL cũng phải theo GPL và công khai mã nguồn.`,
        r`Giữ kín mã nguồn khi bán là trái với yêu cầu đó. Nhóm không được làm vậy (bán thì được, nhưng phải công khai mã nguồn theo GPL).`,
        r`Giấy phép MIT cho phép đưa mã vào sản phẩm đóng mã nguồn, kể cả để bán.`,
        r`Điều kiện duy nhất: giữ lại thông báo bản quyền và nội dung giấy phép MIT của tác giả thư viện.`,
        r`Kết luận: với GPL thì không được giữ kín mã nguồn; với MIT thì được, miễn là giữ thông báo bản quyền.`,
      ],
    },
    {
      type: "example",
      q: r`Lớp 11A cần làm một bài thuyết trình chung, mỗi bạn soạn vài trang, nộp trong tuần. Một nửa lớp không có máy tính cài phần mềm trình chiếu, nhưng ai cũng có điện thoại hoặc máy tính vào mạng được. Nên chọn phần mềm cài trên máy hay phần mềm chạy trên Internet?`,
      steps: [
        r`Yêu cầu: nhiều người cùng soạn một tệp; nhiều bạn không có phần mềm cài sẵn.`,
        r`Phần mềm cài trên máy: bạn nào không có phần mềm thì không làm được; phải gửi tệp qua lại rồi ghép, dễ nhầm phiên bản.`,
        r`Phần mềm trình chiếu chạy trên web: chỉ cần trình duyệt và tài khoản; cả lớp cùng sửa một tệp, thấy ngay phần của nhau.`,
        r`Điều cần lưu ý: phải có Internet khi làm, và chỉ chia sẻ quyền sửa cho người trong lớp.`,
        r`Kết luận: dùng phần mềm trình chiếu chạy trên Internet.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phần mềm nào sau đây là phần mềm nguồn mở?`,
      options: [r`Microsoft Word`, r`Adobe Photoshop`, r`Google Chrome`, r`LibreOffice`],
      answer: 3,
      explain: r`LibreOffice là bộ phần mềm văn phòng nguồn mở. Word và Photoshop là phần mềm thương mại. Google Chrome miễn phí nhưng không phải nguồn mở (dự án nguồn mở mà nó dựa vào có tên khác là Chromium).`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về phần mềm miễn phí và phần mềm nguồn mở.`,
      statements: [
        {
          text: r`Mọi phần mềm miễn phí đều là phần mềm nguồn mở.`,
          answer: false,
          explain: r`Nhiều phần mềm miễn phí vẫn đóng mã nguồn, người dùng không được xem hay sửa. Miễn phí nói về giá, nguồn mở nói về quyền với mã nguồn.`,
        },
        {
          text: r`Phần mềm nguồn mở có thể được bán.`,
          answer: true,
          explain: r`Giấy phép nguồn mở không cấm bán. Nhiều công ti bán bản đóng gói hoặc dịch vụ hỗ trợ cho phần mềm nguồn mở.`,
        },
        {
          text: r`Với phần mềm nguồn mở, người dùng được xem và sửa mã nguồn theo điều kiện của giấy phép.`,
          answer: true,
          explain: r`Công khai mã nguồn và cho phép sửa, chia sẻ lại là điều làm nên phần mềm nguồn mở.`,
        },
        {
          text: r`Cài phần mềm thương mại bằng bản "bẻ khoá" tải trên mạng là hợp pháp nếu chỉ dùng ở nhà.`,
          answer: false,
          explain: r`Dùng phần mềm trái với giấy phép là vi phạm bản quyền, dù ở đâu. Bản bẻ khoá còn hay bị cài kèm mã độc.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Điểm khác nhau chính giữa giấy phép GPL và giấy phép MIT là gì?`,
      options: [
        r`GPL bắt buộc phần mềm phân phối dựa trên mã GPL cũng phải công khai mã nguồn theo GPL; MIT thì không bắt buộc`,
        r`GPL cấm sửa mã nguồn; MIT cho phép sửa`,
        r`GPL chỉ dùng cho phần mềm thương mại; MIT chỉ dùng cho phần mềm miễn phí`,
        r`GPL bắt buộc người dùng trả tiền; MIT thì miễn phí`,
      ],
      answer: 0,
      explain: r`Cả hai đều là giấy phép nguồn mở, đều cho phép sửa. GPL giữ cho mã "luôn mở": sản phẩm phân phối dựa trên nó cũng phải mở. MIT thoáng hơn, chỉ yêu cầu giữ thông báo bản quyền.`,
    },
    {
      kind: "choice",
      q: r`Nhược điểm hay gặp nhất của phần mềm chạy trên Internet (ứng dụng web) so với phần mềm cài trên máy là gì?`,
      options: [
        r`Phải tự cài bản cập nhật mỗi khi có phiên bản mới`,
        r`Chỉ dùng được trên một máy tính duy nhất`,
        r`Thường không dùng được hoặc chỉ dùng được một phần khi mất kết nối Internet`,
        r`Không cho nhiều người cùng sửa một tài liệu`,
      ],
      answer: 2,
      explain: r`Phần mềm chạy trên máy chủ của nhà cung cấp nên cần mạng. Ba phương án còn lại lại là ưu điểm của ứng dụng web: tự cập nhật, dùng ở mọi máy, làm việc nhóm cùng lúc.`,
    },
    {
      kind: "choice",
      q: r`Trường của Minh trả phí theo năm để toàn trường dùng một phần mềm quản lí điểm qua trình duyệt, không cài gì lên máy. Hình thức này gọi là gì?`,
      options: [r`Phần mềm nguồn mở`, r`Phần mềm như một dịch vụ (SaaS)`, r`Phần mềm miễn phí (freeware)`, r`Hệ điều hành`],
      answer: 1,
      explain: r`Phần mềm chạy trên máy chủ của nhà cung cấp, người dùng truy cập qua Internet và trả phí thuê bao theo thời gian: đó là SaaS.`,
    },
  ],
};

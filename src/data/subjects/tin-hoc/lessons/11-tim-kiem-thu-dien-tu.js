// Tin học 11, chủ đề 2 (chung): Tìm kiếm thông tin, thư điện tử và mạng xã hội.
const r = String.raw;

export default {
  title: "Tìm kiếm thông tin, thư điện tử và mạng xã hội",
  goals: [
    r`Chọn từ khoá và dùng toán tử tìm kiếm (dấu ngoặc kép, dấu trừ, site:, filetype:) để tìm nhanh và đúng.`,
    r`Đánh giá được độ tin cậy của một nguồn tin.`,
    r`Gửi thư điện tử đúng cách với To, CC, BCC, tệp đính kèm; nhận ra thư rác, thư lừa đảo; dùng mạng xã hội có trách nhiệm.`,
  ],
  blocks: [
    { type: "heading", text: "Máy tìm kiếm và từ khoá" },
    {
      type: "text",
      text: r`Máy tìm kiếm (Google, Bing, Cốc Cốc...) liên tục thu thập và lập chỉ mục cho hàng tỉ trang web. Khi bạn gõ từ khoá, nó tìm trong chỉ mục những trang phù hợp và sắp xếp theo mức độ liên quan.
Từ khoá tốt thì kết quả tốt. Hãy dùng vài từ cụ thể nói đúng điều cần tìm, bỏ những chữ thừa như "cho em hỏi", "là gì ạ". Ví dụ: thay vì gõ "cho mình hỏi cách tính diện tích hình tròn với", gõ: công thức diện tích hình tròn.`,
    },
    { type: "heading", text: "Toán tử tìm kiếm" },
    {
      type: "table",
      table: {
        head: ["Toán tử", "Ý nghĩa", "Ví dụ gõ vào ô tìm kiếm"],
        rows: [
          ["Dấu ngoặc kép", "Tìm đúng cụm từ, đúng thứ tự", "\"mạch cộng bán phần\""],
          ["Dấu trừ (-)", "Loại các trang có từ đứng ngay sau dấu trừ", "chim cánh cụt -game"],
          ["site:", "Chỉ tìm trong một trang web hoặc một loại tên miền", "lịch thi học kì site:edu.vn"],
          ["filetype:", "Chỉ tìm tệp có đuôi nhất định", "đề cương ôn tập tin học 11 filetype:pdf"],
        ],
      },
    },
    {
      type: "text",
      text: r`Có thể ghép nhiều toán tử trong một lần tìm. Viết liền, không có dấu cách sau dấu trừ và sau dấu hai chấm: $\texttt{site:edu.vn}$, $\texttt{filetype:pdf}$.`,
    },
    { type: "heading", text: "Nguồn tin có đáng tin không?" },
    {
      type: "list",
      items: [
        r`Ai viết? Có tên tác giả, cơ quan rõ ràng không? Trang của cơ quan nhà nước, trường học, tổ chức khoa học thường tin cậy hơn trang ẩn danh.`,
        r`Viết khi nào? Thông tin về lịch thi, quy chế, giá cả... có thể đã cũ.`,
        r`Có dẫn nguồn không? Số liệu có nói lấy từ đâu, kiểm tra được không?`,
        r`Có nơi khác nói giống vậy không? Đối chiếu với ít nhất một nguồn tin cậy khác.`,
        r`Giọng văn thế nào? Tiêu đề giật gân, kêu gọi "chia sẻ ngay", nhiều lỗi chính tả là dấu hiệu đáng ngờ.`,
      ],
    },
    { type: "heading", text: "Thư điện tử" },
    {
      type: "table",
      table: {
        head: ["Ô", "Dùng cho", "Ai thấy địa chỉ"],
        rows: [
          ["To (Đến)", "Người nhận chính, người cần đọc và trả lời", "Mọi người nhận đều thấy"],
          ["CC (đồng gửi)", "Người cần biết nội dung nhưng không phải người xử lí chính", "Mọi người nhận đều thấy"],
          ["BCC (đồng gửi ẩn)", "Gửi cho nhiều người mà không muốn lộ địa chỉ của họ cho nhau", "Người nhận khác không thấy địa chỉ trong ô BCC"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Tiêu đề ngắn, nói rõ nội dung. Mở đầu có lời chào, cuối thư có tên người gửi.`,
        r`Tệp đính kèm có giới hạn dung lượng (Gmail khoảng 25 MB). Tệp lớn hơn thì tải lên đám mây rồi gửi link.`,
        r`"Trả lời" (Reply) chỉ gửi cho người viết thư; "Trả lời tất cả" (Reply all) gửi cho mọi người trong To và CC. Cân nhắc trước khi bấm trả lời tất cả.`,
        r`Thư rác (spam) là thư quảng cáo hàng loạt không mong muốn. Thư lừa đảo (phishing) giả danh ngân hàng, nhà trường, mạng xã hội để lấy mật khẩu hoặc tiền: địa chỉ gửi lạ, giục làm ngay, chứa link hoặc tệp đáng ngờ. Đừng bấm link, đừng mở tệp đính kèm lạ.`,
      ],
    },
    { type: "heading", text: "Mạng xã hội" },
    {
      type: "text",
      text: r`Mạng xã hội (Facebook, Zalo, TikTok, Instagram...) giúp kết nối bạn bè, học nhóm, chia sẻ thông tin. Dùng có trách nhiệm: đặt chế độ riêng tư cho bài đăng và thông tin cá nhân; không chấp nhận kết bạn với người lạ không rõ danh tính; kiểm tra tin trước khi chia sẻ; nhớ rằng những gì đã đăng có thể bị chụp lại và tồn tại rất lâu.`,
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Ngoặc kép: đúng cụm từ. Dấu trừ: loại từ. site: tìm trong một trang. filetype: tìm loại tệp. To và CC ai cũng thấy; BCC ẩn địa chỉ. Thư giục làm gấp, có link lạ đòi mật khẩu: không bấm.`,
    },
    {
      type: "example",
      q: r`Vy cần tìm các tệp PDF hướng dẫn ôn thi môn Tin học trên các trang của trường học (tên miền edu.vn), có đúng cụm từ "ôn thi tốt nghiệp". Vy nên gõ gì?`,
      steps: [
        r`Đúng cụm từ "ôn thi tốt nghiệp": đặt trong dấu ngoặc kép.`,
        r`Thêm từ khoá môn học: tin học.`,
        r`Chỉ trên trang tên miền edu.vn: thêm site:edu.vn.`,
        r`Chỉ lấy tệp PDF: thêm filetype:pdf.`,
        r`Gõ: "ôn thi tốt nghiệp" tin học site:edu.vn filetype:pdf.`,
      ],
    },
    {
      type: "example",
      q: r`Bạn Khoa (lớp trưởng) gửi thông báo lịch học thêm cho 40 phụ huynh. Khoa muốn cô chủ nhiệm biết thư đã được gửi, và không muốn các phụ huynh thấy địa chỉ email của nhau. Khoa điền các ô thế nào?`,
      steps: [
        r`Phụ huynh không được thấy địa chỉ của nhau: 40 địa chỉ phụ huynh đặt vào ô BCC.`,
        r`Cô chủ nhiệm cần biết thư đã gửi: đặt địa chỉ của cô vào ô CC (hoặc To).`,
        r`Ô To có thể điền chính địa chỉ của Khoa, để thư có người nhận chính.`,
        r`Kết quả: To là Khoa, CC là cô chủ nhiệm, BCC là 40 phụ huynh. Mỗi phụ huynh chỉ thấy địa chỉ của Khoa và của cô.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bạn muốn tìm thông tin về loài "rắn hổ mang" nhưng kết quả toàn là phim. Cách gõ nào giúp loại bớt các trang về phim?`,
      options: [r`rắn hổ mang +phim`, r`"rắn hổ mang phim"`, r`rắn hổ mang site:phim`, r`rắn hổ mang -phim`],
      answer: 3,
      explain: r`Dấu trừ đặt sát trước một từ sẽ loại các trang có từ đó. Đặt cả cụm "rắn hổ mang phim" trong ngoặc kép lại tìm đúng cụm có chữ phim, ngược với ý muốn.`,
    },
    {
      kind: "choice",
      q: r`Toán tử $\texttt{filetype:pptx}$ trong ô tìm kiếm có tác dụng gì?`,
      options: [
        r`Chỉ hiện kết quả là tệp có đuôi .pptx (tệp trình chiếu)`,
        r`Chỉ tìm trên trang web có tên pptx`,
        r`Loại bỏ mọi tệp trình chiếu khỏi kết quả`,
        r`Tự động tải tệp về máy`,
      ],
      answer: 0,
      explain: r`filetype: lọc kết quả theo đuôi tệp. Muốn giới hạn theo trang web thì dùng site:.`,
    },
    {
      kind: "tf",
      q: r`Lan gửi một thư với To: thầy Tâm; CC: Bình; BCC: Châu.`,
      statements: [
        {
          text: r`Thầy Tâm thấy được địa chỉ của Bình.`,
          answer: true,
          explain: r`Địa chỉ trong ô CC hiện ra với mọi người nhận.`,
        },
        {
          text: r`Bình thấy được địa chỉ của Châu.`,
          answer: false,
          explain: r`Địa chỉ trong ô BCC bị ẩn với những người nhận khác.`,
        },
        {
          text: r`Châu nhận được thư.`,
          answer: true,
          explain: r`Người trong BCC vẫn nhận thư bình thường, chỉ là địa chỉ của họ không hiện ra với người khác.`,
        },
        {
          text: r`Nếu thầy Tâm bấm "Trả lời tất cả", thư trả lời sẽ gửi cả cho Châu.`,
          answer: false,
          explain: r`Thầy Tâm không thấy Châu trong thư, nên "Trả lời tất cả" chỉ gửi cho Lan và Bình (những người trong To và CC mà thầy thấy).`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn nhận được thư: "Tài khoản học tập của bạn sẽ bị khoá trong 24 giờ. Bấm vào đây và nhập mật khẩu để xác minh." Người gửi có địa chỉ lạ. Nên làm gì?`,
      options: [
        r`Bấm link và nhập mật khẩu ngay để khỏi bị khoá`,
        r`Không bấm link, báo thư lừa đảo, nếu lo thì tự vào trang chính thức để kiểm tra`,
        r`Trả lời thư để hỏi xem có thật không`,
        r`Chuyển tiếp thư cho cả lớp để mọi người cùng xác minh`,
      ],
      answer: 1,
      explain: r`Giục làm gấp, đòi mật khẩu qua link, địa chỉ gửi lạ là dấu hiệu thư lừa đảo. Không bấm link, không trả lời; muốn kiểm tra thì tự gõ địa chỉ trang chính thức. Chuyển tiếp chỉ làm thư lan rộng thêm.`,
    },
    {
      kind: "choice",
      q: r`Dấu hiệu nào cho thấy một bài viết trên mạng ít đáng tin cậy nhất?`,
      options: [
        r`Có tên tác giả và ngày đăng rõ ràng`,
        r`Có dẫn nguồn số liệu từ cơ quan thống kê`,
        r`Không rõ ai viết, tiêu đề giật gân và kêu gọi "chia sẻ ngay trước khi bị xoá"`,
        r`Nội dung giống với thông tin trên trang của một trường đại học`,
      ],
      answer: 2,
      explain: r`Ẩn danh, giật gân, giục chia sẻ là các dấu hiệu thường gặp của tin giả. Ba phương án còn lại là dấu hiệu của nguồn tin cậy.`,
    },
  ],
};

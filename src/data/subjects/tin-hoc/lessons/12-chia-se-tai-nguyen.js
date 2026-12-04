// Tin học 12, chủ đề 2 (chung): Chia sẻ tài nguyên trên mạng.
const r = String.raw;

export default {
  title: "Chia sẻ tài nguyên trên mạng",
  goals: [
    r`Kể được lợi ích của việc chia sẻ thư mục, tệp và máy in trong mạng cục bộ (LAN).`,
    r`Biết các bước chia sẻ một thư mục, một máy in trong Windows và cách mở tài nguyên đã chia sẻ từ máy khác.`,
    r`Chọn đúng quyền chỉ đọc hay đọc-ghi cho từng tình huống, và biết các lưu ý an toàn khi chia sẻ.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần chia sẻ tài nguyên?" },
    {
      type: "text",
      text: r`Tài nguyên trên mạng là những thứ một máy có và máy khác cũng muốn dùng: thư mục, tệp dữ liệu, máy in, ổ đĩa... Khi các máy đã nối mạng với nhau, ta không cần chép tệp qua USB hay mua mỗi máy một máy in nữa.`,
    },
    {
      type: "list",
      items: [
        r`Dùng chung dữ liệu: cô giáo để đề bài trong một thư mục, cả lớp mở được ngay từ máy mình.`,
        r`Dùng chung thiết bị: một máy in phục vụ cả phòng máy, đỡ tốn tiền mua và bảo trì.`,
        r`Làm việc nhóm: nhiều người cùng xem, cùng cập nhật tài liệu ở một chỗ, không phải gửi qua gửi lại.`,
      ],
    },
    { type: "heading", text: "Chia sẻ một thư mục" },
    {
      type: "text",
      text: r`Các bước dưới đây làm trên Windows. Tên mục có thể khác đôi chút giữa các phiên bản, nhưng ý thì giống nhau.`,
    },
    {
      type: "list",
      items: [
        r`Chuẩn bị: các máy nối cùng một mạng LAN. Trên máy chia sẻ, bật tính năng phát hiện mạng (Network discovery) và chia sẻ tệp, máy in (File and printer sharing) trong phần cài đặt chia sẻ nâng cao (Advanced sharing settings).`,
        r`Nháy chuột phải vào thư mục cần chia sẻ, chọn Properties, mở thẻ Sharing.`,
        r`Chọn Share, rồi chọn người được dùng (một tài khoản cụ thể, hoặc Everyone là mọi người).`,
        r`Đặt quyền cho từng người: Read (chỉ đọc) hoặc Read/Write (đọc-ghi). Chọn Share để xong.`,
        r`Windows cho biết đường dẫn mạng của thư mục, dạng $\texttt{\textbackslash\textbackslash TenMay\textbackslash TenThuMuc}$.`,
      ],
    },
    {
      type: "key",
      title: "Hai mức quyền thường dùng",
      text: r`Chỉ đọc (Read): người khác mở, xem và chép tệp về máy mình được, nhưng không sửa, không xoá, không thêm tệp vào thư mục. Đọc-ghi (Read/Write): người khác được xem, sửa, thêm và xoá tệp trong thư mục. Nguyên tắc: chỉ cấp quyền vừa đủ cho công việc.`,
    },
    {
      type: "text",
      text: r`Từ máy khác, có hai cách mở thư mục đã chia sẻ: mở File Explorer, chọn mục Network rồi nháy đúp vào tên máy chia sẻ; hoặc gõ thẳng đường dẫn mạng, ví dụ $\texttt{\textbackslash\textbackslash MAY01\textbackslash DeBai}$, vào thanh địa chỉ của File Explorer. Có thể được hỏi tên tài khoản và mật khẩu của máy chia sẻ.`,
    },
    { type: "heading", text: "Chia sẻ máy in" },
    {
      type: "list",
      items: [
        r`Trên máy đang nối trực tiếp với máy in: mở Settings, vào phần Printers & scanners (máy in và máy quét), chọn máy in, mở Printer properties.`,
        r`Ở thẻ Sharing, đánh dấu Share this printer và đặt một tên chia sẻ cho máy in.`,
        r`Trên máy khác: vào Printers & scanners, chọn thêm máy in (Add device), chọn máy in đã chia sẻ trong danh sách hiện ra.`,
        r`Máy nối với máy in phải đang bật thì các máy khác mới in được qua nó.`,
      ],
    },
    {
      type: "text",
      text: r`Nhiều máy in ngày nay có sẵn cổng mạng hoặc Wi-Fi. Loại này nối thẳng vào mạng như một máy tính, các máy khác thêm nó vào là in được, không cần một máy tính đứng giữa.`,
    },
    {
      type: "example",
      q: r`Cô giáo có hai thư mục trên máy của mình: "DeBai" chứa đề kiểm tra cho học sinh xem, và "NopBai" để học sinh nộp bài. Cô nên đặt quyền thế nào cho học sinh?`,
      steps: [
        r`Với "DeBai": học sinh chỉ cần mở và xem đề. Nếu cho quyền ghi, một bạn có thể sửa hay xoá nhầm đề của cả lớp.`,
        r`Vậy "DeBai" đặt quyền chỉ đọc (Read) cho học sinh.`,
        r`Với "NopBai": học sinh phải chép được tệp bài làm vào thư mục, nên cần quyền ghi.`,
        r`Vậy "NopBai" đặt quyền đọc-ghi (Read/Write). Vì bạn nào cũng có thể xoá bài của bạn khác, cô nên chép bài ra chỗ khác sau buổi học và bỏ chia sẻ khi không dùng nữa.`,
        r`Kết quả: "DeBai" chỉ đọc, "NopBai" đọc-ghi.`,
      ],
    },
    { type: "heading", text: "Chia sẻ an toàn" },
    {
      type: "list",
      items: [
        r`Chỉ chia sẻ đúng thư mục cần thiết. Không chia sẻ cả ổ đĩa hay thư mục chứa dữ liệu riêng tư.`,
        r`Cấp quyền vừa đủ: ai chỉ cần xem thì chỉ cho đọc. Hạn chế cho Everyone quyền đọc-ghi.`,
        r`Bật yêu cầu mật khẩu khi truy cập (password protected sharing) và đặt mật khẩu mạnh cho tài khoản.`,
        r`Chỉ bật chia sẻ ở mạng tin cậy (mạng gia đình, phòng máy). Ở Wi-Fi công cộng như quán cà phê, nhà ga, hãy tắt chia sẻ.`,
        r`Quét virus các tệp lấy từ thư mục chia sẻ. Virus có thể lây qua thư mục mà ai cũng ghi được.`,
        r`Dùng xong thì bỏ chia sẻ (Stop sharing).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thầy giáo để bài giảng trong một thư mục chia sẻ. Thầy muốn cả lớp mở xem và chép về máy được, nhưng không ai sửa hay xoá được bài giảng. Thầy nên chọn quyền nào?`,
      options: [r`Đọc-ghi (Read/Write)`, r`Chỉ đọc (Read)`, r`Cho Everyone toàn quyền`, r`Không cần đặt quyền vì thư mục chia sẻ luôn chỉ đọc`],
      answer: 1,
      explain: r`Quyền chỉ đọc cho phép mở, xem và chép tệp về máy, nhưng không sửa, xoá hay thêm tệp. Đọc-ghi và toàn quyền đều cho phép sửa và xoá. Khi chia sẻ, Windows cho chọn quyền nên người chia sẻ phải tự chọn đúng.`,
    },
    {
      kind: "choice",
      q: r`Máy tên $\texttt{PHONGMAY01}$ chia sẻ thư mục $\texttt{TaiLieu}$. Từ một máy khác trong mạng LAN, gõ đường dẫn nào vào thanh địa chỉ của File Explorer để mở thư mục đó?`,
      options: [
        r`$\texttt{http://PHONGMAY01/TaiLieu}$`,
        r`$\texttt{C:\textbackslash TaiLieu}$`,
        r`$\texttt{TaiLieu@PHONGMAY01}$`,
        r`$\texttt{\textbackslash\textbackslash PHONGMAY01\textbackslash TaiLieu}$`,
      ],
      answer: 3,
      explain: r`Đường dẫn mạng có dạng hai dấu gạch chéo ngược, tên máy, một dấu gạch chéo ngược rồi tên thư mục chia sẻ. $\texttt{C:\textbackslash TaiLieu}$ là thư mục trên chính máy đang dùng, còn hai dạng kia không phải đường dẫn thư mục chia sẻ.`,
    },
    {
      kind: "tf",
      q: r`Phòng máy có 20 máy tính và một máy in chỉ có cổng USB, cắm vào máy của giáo viên. Máy giáo viên chia sẻ máy in này. Máy giáo viên cũng chia sẻ thư mục "NopBai" với quyền đọc-ghi cho Everyone.`,
      statements: [
        {
          text: r`Học sinh ở 20 máy có thể in qua máy in này mà không cần cắm dây vào máy in.`,
          answer: true,
          explain: r`Lệnh in được gửi qua mạng tới máy giáo viên, máy giáo viên chuyển cho máy in. Đó là lợi ích của chia sẻ máy in.`,
        },
        {
          text: r`Khi máy giáo viên đã tắt, học sinh vẫn in được bình thường.`,
          answer: false,
          explain: r`Máy in này chỉ nối với máy giáo viên. Máy giáo viên tắt thì không còn ai nhận lệnh in để chuyển cho máy in.`,
        },
        {
          text: r`Một học sinh có thể xoá bài đã nộp của bạn khác trong thư mục "NopBai".`,
          answer: true,
          explain: r`Quyền đọc-ghi cho phép sửa và xoá tệp. Vì vậy giáo viên nên chép bài ra chỗ khác thường xuyên và bỏ chia sẻ khi không dùng.`,
        },
        {
          text: r`Để tiện cho cả lớp, giáo viên nên chia sẻ luôn cả ổ đĩa C với quyền đọc-ghi.`,
          answer: false,
          explain: r`Ổ C chứa hệ điều hành và dữ liệu riêng. Chia sẻ cả ổ với quyền ghi rất nguy hiểm: ai cũng có thể xoá nhầm, lấy dữ liệu riêng hay chép virus vào. Chỉ chia sẻ đúng thư mục cần thiết.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây KHÔNG phải là lưu ý an toàn khi chia sẻ tài nguyên trên mạng?`,
      options: [
        r`Tắt chia sẻ khi dùng Wi-Fi công cộng`,
        r`Quét virus các tệp lấy từ thư mục chia sẻ`,
        r`Cho mọi người quyền đọc-ghi để khỏi phải đặt quyền từng người`,
        r`Bỏ chia sẻ thư mục khi không cần dùng nữa`,
      ],
      answer: 2,
      explain: r`Cho mọi người quyền đọc-ghi là việc nên tránh: ai trong mạng cũng sửa, xoá được dữ liệu và có thể chép virus vào. Ba việc còn lại đều giúp chia sẻ an toàn hơn.`,
    },
    {
      kind: "choice",
      q: r`Lợi ích chính của việc chia sẻ một máy in cho cả phòng làm việc là gì?`,
      options: [
        r`Nhiều máy tính dùng chung một máy in, đỡ tốn tiền mua và bảo trì`,
        r`Máy in in nhanh gấp nhiều lần`,
        r`Không cần nối mạng giữa các máy tính nữa`,
        r`Máy in không bao giờ hết mực`,
      ],
      answer: 0,
      explain: r`Chia sẻ máy in giúp nhiều máy dùng chung một thiết bị qua mạng. Muốn vậy các máy vẫn phải nối mạng với nhau, và tốc độ in không thay đổi.`,
    },
  ],
};

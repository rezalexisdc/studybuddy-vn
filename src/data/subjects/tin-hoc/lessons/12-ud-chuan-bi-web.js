// Tin học 12, chủ đề 7 (Tin học ứng dụng): Chuẩn bị xây dựng trang web.
const r = String.raw;

const soDo = `<svg viewBox="0 0 360 170" role="img" aria-label="Sơ đồ website câu lạc bộ" font-family="Be Vietnam Pro, sans-serif" font-size="12" fill="none" stroke="currentColor">
<rect x="130" y="10" width="100" height="30" rx="4"/><text x="180" y="30" text-anchor="middle" fill="currentColor" stroke="none">Trang chủ</text>
<line x1="180" y1="40" x2="180" y2="60"/><line x1="45" y1="60" x2="315" y2="60"/>
<line x1="45" y1="60" x2="45" y2="80"/><line x1="135" y1="60" x2="135" y2="80"/><line x1="225" y1="60" x2="225" y2="80"/><line x1="315" y1="60" x2="315" y2="80"/>
<rect x="5" y="80" width="80" height="30" rx="4"/><text x="45" y="100" text-anchor="middle" fill="currentColor" stroke="none">Giới thiệu</text>
<rect x="95" y="80" width="80" height="30" rx="4"/><text x="135" y="100" text-anchor="middle" fill="currentColor" stroke="none">Hoạt động</text>
<rect x="185" y="80" width="80" height="30" rx="4"/><text x="225" y="100" text-anchor="middle" fill="currentColor" stroke="none">Thư viện ảnh</text>
<rect x="275" y="80" width="80" height="30" rx="4"/><text x="315" y="100" text-anchor="middle" fill="currentColor" stroke="none">Đăng kí</text>
<line x1="135" y1="110" x2="135" y2="130"/><line x1="95" y1="130" x2="175" y2="130"/><line x1="95" y1="130" x2="95" y2="140"/><line x1="175" y1="130" x2="175" y2="140"/>
<rect x="60" y="140" width="70" height="26" rx="4"/><text x="95" y="157" text-anchor="middle" fill="currentColor" stroke="none">Năm 2025</text>
<rect x="140" y="140" width="70" height="26" rx="4"/><text x="175" y="157" text-anchor="middle" fill="currentColor" stroke="none">Năm 2026</text>
</svg>`;

export default {
  title: "Chuẩn bị xây dựng trang web",
  goals: [
    r`Xác định được mục đích, người xem và nội dung của một website trước khi làm.`,
    r`Vẽ được sơ đồ website (các trang và quan hệ giữa chúng).`,
    r`Biết cách chuẩn bị tư liệu và chọn phần mềm tạo trang web phù hợp.`,
  ],
  blocks: [
    { type: "heading", text: "Lên kế hoạch trước khi làm" },
    {
      type: "list",
      items: [
        r`Mục đích: website để làm gì? Ví dụ giới thiệu câu lạc bộ và nhận đăng kí thành viên.`,
        r`Người xem: ai sẽ đọc? Học sinh dùng điện thoại là chủ yếu, nên trang phải dễ xem trên màn hình nhỏ.`,
        r`Nội dung: cần những trang nào, mỗi trang có những gì.`,
        r`Hình thức: màu sắc, phông chữ, logo thống nhất trên mọi trang.`,
      ],
    },
    { type: "heading", text: "Sơ đồ website" },
    {
      type: "text",
      text: r`Sơ đồ website (sơ đồ trang) vẽ các trang dưới dạng cây: trang chủ ở trên cùng, các trang chính ở hàng dưới, trang con nằm dưới trang cha. Sơ đồ này sau này trở thành thanh điều hướng (menu) của website.`,
    },
    { type: "figure", svg: soDo, caption: "Sơ đồ website của một câu lạc bộ: trang Hoạt động có hai trang con" },
    { type: "heading", text: "Chuẩn bị tư liệu" },
    {
      type: "list",
      items: [
        r`Văn bản: soạn sẵn, kiểm tra chính tả, câu ngắn gọn.`,
        r`Ảnh, video: ưu tiên tư liệu tự chụp, tự quay; nếu lấy trên mạng phải dùng nguồn cho phép và ghi nguồn. Giảm kích thước ảnh quá lớn để trang tải nhanh.`,
        r`Sắp xếp tư liệu theo thư mục của từng trang, đặt tên tệp không dấu, không dấu cách, ví dụ $\texttt{hoat-dong-2025.jpg}$.`,
        r`Thông tin cá nhân (ảnh, số điện thoại của thành viên) chỉ đưa lên khi người đó đồng ý.`,
      ],
    },
    { type: "heading", text: "Chọn phần mềm tạo trang web" },
    {
      type: "text",
      text: r`Phần mềm tạo trang web trực quan, ví dụ Google Sites, cho phép làm website bằng cách kéo thả khối văn bản, ảnh, nút bấm, chọn mẫu giao diện có sẵn, không cần viết mã HTML, CSS. Các trang tự hiển thị phù hợp trên điện thoại, và có thể xuất bản lên Internet ngay. Đổi lại, người dùng ít được tuỳ biến hơn so với tự viết mã.`,
    },
    {
      type: "key",
      title: "Bố cục một trang web",
      text: r`Phần đầu trang: logo, tên website, thanh điều hướng. Phần thân trang: nội dung chính của trang. Phần chân trang: thông tin liên hệ, bản quyền, liên kết phụ. Đầu trang và chân trang thường giống nhau trên mọi trang.`,
    },
    {
      type: "example",
      q: r`Lớp 12A1 muốn làm website kỉ yếu gồm: lời chào, danh sách thành viên (mỗi tổ một trang), ảnh các hoạt động, và một trang để bạn bè gửi lời nhắn. Lập kế hoạch.`,
      steps: [
        r`Mục đích: lưu kỉ niệm, chia sẻ với thầy cô, bạn bè. Người xem: các bạn trong lớp và người thân, chủ yếu dùng điện thoại.`,
        r`Trang chủ: lời chào và ảnh tập thể.`,
        r`Trang Thành viên, có 4 trang con Tổ 1, Tổ 2, Tổ 3, Tổ 4.`,
        r`Trang Hoạt động (thư viện ảnh) và trang Lời nhắn (nhúng một biểu mẫu).`,
        r`Tư liệu: xin phép từng bạn trước khi đăng ảnh và thông tin, gom ảnh vào thư mục theo từng trang, giảm kích thước ảnh.`,
        r`Phần mềm: dùng phần mềm tạo trang web trực quan để cả lớp cùng làm, không cần biết lập trình.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc nào nên làm đầu tiên khi xây dựng website giới thiệu câu lạc bộ?`,
      options: [
        r`Chọn màu nền thật đẹp`,
        r`Xuất bản website lên Internet`,
        r`Xác định mục đích, người xem và các trang cần có`,
        r`Đăng kí tên miền thật dài cho dễ nhớ`,
      ],
      answer: 2,
      explain: r`Mục đích và người xem quyết định nội dung, số trang và cách trình bày. Màu sắc, tên miền, xuất bản là các bước sau.`,
    },
    {
      kind: "choice",
      q: r`Trong sơ đồ website, trang "Năm 2025" nằm ngay dưới trang "Hoạt động". Điều đó cho biết gì?`,
      options: [
        r`"Năm 2025" là trang con của "Hoạt động"`,
        r`"Năm 2025" là trang chủ`,
        r`Hai trang có nội dung giống hệt nhau`,
        r`"Năm 2025" không có liên kết nào dẫn tới`,
      ],
      answer: 0,
      explain: r`Sơ đồ website có dạng cây: trang nằm dưới và nối với một trang khác là trang con của trang đó. Trên thanh điều hướng, "Năm 2025" thường hiện trong mục "Hoạt động".`,
    },
    {
      kind: "tf",
      q: r`Nhóm của Hà chuẩn bị tư liệu cho website câu lạc bộ Nhiếp ảnh.`,
      statements: [
        {
          text: r`Có thể lấy bất kì ảnh đẹp nào trên mạng để đưa vào website mà không cần ghi nguồn, vì website không bán hàng.`,
          answer: false,
          explain: r`Ảnh trên mạng được bảo hộ quyền tác giả dù website có kiếm tiền hay không. Chỉ dùng ảnh được phép dùng (ví dụ ảnh có giấy phép tự do) và ghi nguồn theo yêu cầu.`,
        },
        {
          text: r`Nên giảm kích thước các ảnh chụp có dung lượng rất lớn trước khi đưa lên để trang tải nhanh, nhất là trên điện thoại.`,
          answer: true,
          explain: r`Ảnh chụp từ điện thoại thường nặng vài MB. Giảm kích thước về mức đủ xem trên màn hình giúp trang tải nhanh mà vẫn rõ nét.`,
        },
        {
          text: r`Đầu trang và chân trang thường được giữ giống nhau trên mọi trang của website.`,
          answer: true,
          explain: r`Đầu trang (logo, thanh điều hướng) và chân trang (liên hệ, bản quyền) giống nhau giúp người xem nhận ra đang ở cùng một website và dễ chuyển trang.`,
        },
        {
          text: r`Dùng phần mềm tạo trang web trực quan thì bắt buộc phải tự viết mã HTML cho từng trang.`,
          answer: false,
          explain: r`Phần mềm trực quan cho phép kéo thả và chỉnh sửa trực tiếp trên trang, phần mềm tự sinh mã. Người dùng không cần viết HTML.`,
        },
      ],
    },
  ],
};

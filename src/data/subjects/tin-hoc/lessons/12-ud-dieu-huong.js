// Tin học 12, chủ đề 7 (Tin học ứng dụng): Liên kết và thanh điều hướng.
const r = String.raw;

export default {
  title: "Liên kết và thanh điều hướng",
  goals: [
    r`Thêm, đổi tên, sắp xếp, ẩn các trang và tạo trang con trong phần mềm tạo trang web.`,
    r`Hiểu thanh điều hướng được tạo từ danh sách trang như thế nào.`,
    r`Tạo được liên kết tới trang trong website, trang web khác, tệp và địa chỉ email.`,
  ],
  blocks: [
    { type: "heading", text: "Thanh điều hướng" },
    {
      type: "text",
      text: r`Thanh điều hướng (menu) là dãy liên kết tới các trang chính, thường ở đầu trang. Trong phần mềm tạo trang web như Google Sites, mỗi trang mới tạo được tự động thêm vào thanh điều hướng theo thứ tự trong danh sách trang. Trang con hiện thành mục xổ xuống bên dưới trang cha. Trên điện thoại, thanh điều hướng thu gọn thành biểu tượng ba gạch.`,
    },
    {
      type: "list",
      items: [
        r`Kéo thả trang trong danh sách để đổi thứ tự mục trên thanh điều hướng.`,
        r`Kéo một trang vào trong trang khác (hoặc chọn "thêm trang con") để tạo trang con.`,
        r`Có thể ẩn một trang khỏi thanh điều hướng: trang vẫn tồn tại, vẫn mở được bằng liên kết trực tiếp.`,
        r`Thanh điều hướng có thể đặt ở trên cùng hoặc ở cạnh bên của trang.`,
      ],
    },
    { type: "heading", text: "Các loại liên kết" },
    {
      type: "table",
      table: {
        head: ["Liên kết tới", "Ví dụ dùng", "Lưu ý"],
        rows: [
          ["Một trang trong website", "Nút \"Đăng kí ngay\" dẫn tới trang Đăng kí", "Chọn trang trong danh sách, không cần gõ địa chỉ"],
          ["Một website khác", "Liên kết tới cổng thông tin của Bộ Giáo dục", "Dán địa chỉ đầy đủ, bắt đầu bằng https://"],
          ["Một tệp (PDF, tài liệu)", "Nội quy câu lạc bộ dạng PDF trên Google Drive", "Phải chia sẻ quyền xem tệp cho người đọc"],
          ["Địa chỉ email", "Chữ \"Gửi thư cho chúng tôi\"", "Dùng dạng mailto:, bấm vào sẽ mở ứng dụng thư"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Liên kết có thể gắn vào chữ, ảnh hoặc nút. Chữ liên kết nên nói rõ nơi sẽ đến ("Xem lịch sinh hoạt") thay vì "bấm vào đây". Sau khi xuất bản, hãy bấm thử mọi liên kết.`,
    },
    {
      type: "example",
      q: r`Website câu lạc bộ có các trang: Trang chủ, Giới thiệu, Hoạt động, Đăng kí, Lưu trữ cũ. Cần: Hoạt động có hai trang con Năm 2025 và Năm 2026; trang Lưu trữ cũ không hiện trên menu nhưng vẫn mở được từ liên kết trong trang Giới thiệu. Làm thế nào?`,
      steps: [
        r`Tạo trang Năm 2025 và Năm 2026, kéo chúng vào trong trang Hoạt động: chúng thành trang con, hiện trong mục xổ xuống của Hoạt động.`,
        r`Ở trang Lưu trữ cũ, chọn "ẩn khỏi thanh điều hướng": menu không còn mục này nhưng trang vẫn tồn tại.`,
        r`Ở trang Giới thiệu, bôi đen dòng chữ "Xem hoạt động các năm trước", chèn liên kết và chọn trang Lưu trữ cũ.`,
        r`Xuất bản lại, rồi kiểm tra: menu có Trang chủ, Giới thiệu, Hoạt động (xổ xuống hai năm), Đăng kí; liên kết trong trang Giới thiệu mở được Lưu trữ cũ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong Google Sites, bạn tạo thêm trang "Sự kiện". Điều gì xảy ra với thanh điều hướng?`,
      options: [
        r`Không thay đổi gì, phải tự viết mã HTML để thêm mục`,
        r`Toàn bộ thanh điều hướng bị xoá`,
        r`Mục "Sự kiện" được tự động thêm vào thanh điều hướng`,
        r`Trang chủ bị đổi tên thành "Sự kiện"`,
      ],
      answer: 2,
      explain: r`Thanh điều hướng được tạo từ danh sách trang. Trang mới tự xuất hiện trên thanh điều hướng, trừ khi bạn chọn ẩn nó đi.`,
    },
    {
      kind: "choice",
      q: r`Học sinh bấm vào liên kết tới tệp nội quy trên Google Drive nhưng nhận thông báo "Bạn cần quyền truy cập". Nguyên nhân là gì?`,
      options: [
        r`Tệp chưa được chia sẻ quyền xem cho người đọc`,
        r`Website chưa có chân trang`,
        r`Thanh điều hướng đặt ở cạnh bên`,
        r`Tệp nội quy quá ngắn`,
      ],
      answer: 0,
      explain: r`Liên kết chỉ dẫn tới tệp, còn quyền xem do chủ tệp cài đặt trên Google Drive. Cần chia sẻ tệp cho đúng người đọc, ví dụ "bất kì ai có đường liên kết đều xem được".`,
    },
    {
      kind: "tf",
      q: r`Nhóm của Mai hoàn thiện thanh điều hướng và các liên kết cho website thư viện.`,
      statements: [
        {
          text: r`Một trang bị ẩn khỏi thanh điều hướng thì bị xoá khỏi website.`,
          answer: false,
          explain: r`Ẩn chỉ bỏ mục khỏi menu. Trang vẫn còn và mở được qua liên kết trực tiếp.`,
        },
        {
          text: r`Để đổi thứ tự các mục trên menu, có thể kéo thả các trang trong danh sách trang.`,
          answer: true,
          explain: r`Thứ tự trên thanh điều hướng đi theo thứ tự trong danh sách trang, nên kéo thả trang là đổi thứ tự menu.`,
        },
        {
          text: r`Liên kết dạng mailto:thuvien@truong.edu.vn khi bấm vào sẽ mở ứng dụng thư điện tử để soạn thư gửi tới địa chỉ đó.`,
          answer: true,
          explain: r`Tiền tố mailto: báo cho trình duyệt đây là địa chỉ email, nên nó mở ứng dụng thư với người nhận điền sẵn.`,
        },
        {
          text: r`Chữ liên kết "bấm vào đây" rõ nghĩa hơn chữ "Xem lịch mở cửa thư viện".`,
          answer: false,
          explain: r`Chữ liên kết nên cho biết sẽ đi tới đâu. "Xem lịch mở cửa thư viện" rõ nghĩa hơn và giúp cả người dùng trình đọc màn hình.`,
        },
      ],
    },
  ],
};

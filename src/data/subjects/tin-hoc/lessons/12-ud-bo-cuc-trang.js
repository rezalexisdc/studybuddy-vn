// Tin học 12, chủ đề 7 (Tin học ứng dụng): Xây dựng phần đầu trang, thân trang và chân trang.
const r = String.raw;

export default {
  title: "Xây dựng phần đầu trang, thân trang và chân trang",
  goals: [
    r`Tạo được trang mới, chọn mẫu giao diện và đặt tên website trong phần mềm tạo trang web.`,
    r`Thiết kế được phần đầu trang, thân trang (bằng các khối nội dung) và chân trang.`,
    r`Biết cách chèn văn bản, ảnh, nút bấm, video và nội dung nhúng vào trang.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Bài này mô tả cách làm trong phần mềm tạo trang web trực quan Google Sites. Các phần mềm khác có tên nút khác đôi chút nhưng ý tưởng giống nhau: trang được ghép từ các khối, chỉnh sửa trực tiếp, thấy ngay kết quả.`,
    },
    { type: "heading", text: "Phần đầu trang" },
    {
      type: "list",
      items: [
        r`Tên website và logo: hiện ở góc trên, giống nhau trên mọi trang.`,
        r`Tiêu đề trang và ảnh bìa (banner) của từng trang: ảnh nên rộng, không chứa chữ quan trọng ở rìa vì trên điện thoại ảnh có thể bị cắt bớt hai bên.`,
        r`Thanh điều hướng: phần mềm tự tạo từ danh sách các trang (xem bài sau).`,
        r`Mẫu giao diện (theme): chọn một mẫu để cả website có cùng màu sắc, phông chữ.`,
      ],
    },
    { type: "heading", text: "Phần thân trang: ghép các khối" },
    {
      type: "text",
      text: r`Thân trang gồm nhiều phần (section) xếp từ trên xuống. Mỗi phần chứa các khối: hộp văn bản, ảnh, nút bấm, đường phân cách, video, lịch, bản đồ, tệp từ Google Drive, hoặc mã nhúng. Có thể chọn sẵn một bố cục (ví dụ ảnh bên trái, chữ bên phải), rồi thay nội dung. Kéo thả để đổi vị trí khối, kéo cạnh để đổi kích thước.`,
    },
    {
      type: "key",
      title: "Mẹo trình bày cho màn hình điện thoại",
      text: r`Trên điện thoại, các khối đặt cạnh nhau sẽ tự xếp thành hàng dọc. Vì vậy hãy dùng tiêu đề ngắn, đoạn văn ngắn, ảnh rõ, và luôn xem thử chế độ điện thoại bằng nút xem trước trước khi xuất bản.`,
    },
    { type: "heading", text: "Phần chân trang" },
    {
      type: "text",
      text: r`Chân trang nằm cuối mỗi trang, thường gồm địa chỉ, email, số điện thoại liên hệ, dòng bản quyền và liên kết tới mạng xã hội. Trong Google Sites, chân trang soạn một lần và hiện trên tất cả các trang (có thể ẩn ở một trang nếu cần).`,
    },
    {
      type: "example",
      q: r`Dựng trang chủ cho website câu lạc bộ Tin học: có ảnh bìa, đoạn giới thiệu, ảnh hoạt động kèm chú thích, nút "Đăng kí ngay" dẫn tới trang đăng kí, và thông tin liên hệ ở cuối.`,
      steps: [
        r`Đầu trang: nhập tên website "CLB Tin học", tải logo lên, chọn ảnh bìa và đặt tiêu đề trang "Chào mừng bạn".`,
        r`Thân trang, phần 1: thêm hộp văn bản giới thiệu câu lạc bộ trong 3 đến 4 câu.`,
        r`Thân trang, phần 2: chọn bố cục ảnh bên trái, chữ bên phải; chèn ảnh hoạt động và viết chú thích.`,
        r`Thân trang, phần 3: thêm khối nút, ghi chữ "Đăng kí ngay", đặt liên kết tới trang Đăng kí của website.`,
        r`Chân trang: ghi email câu lạc bộ, phòng sinh hoạt, dòng bản quyền.`,
        r`Bấm xem trước ở chế độ điện thoại, kiểm tra các khối xếp dọc vẫn dễ đọc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thông tin nào nên đặt ở chân trang của website trường?`,
      options: [
        r`Bài viết chính của trang`,
        r`Ảnh bìa lớn của trang chủ`,
        r`Thanh tìm kiếm chính`,
        r`Địa chỉ, số điện thoại liên hệ và dòng bản quyền`,
      ],
      answer: 3,
      explain: r`Chân trang chứa thông tin phụ, lặp lại trên mọi trang: liên hệ, bản quyền, liên kết mạng xã hội. Nội dung chính thuộc thân trang, ảnh bìa thuộc đầu trang.`,
    },
    {
      kind: "choice",
      q: r`Trang web có hai khối ảnh và văn bản đặt cạnh nhau trên màn hình máy tính. Khi mở trên điện thoại, chúng thường hiển thị thế nào?`,
      options: [
        r`Thu nhỏ còn một nửa, vẫn nằm cạnh nhau`,
        r`Tự xếp thành hàng dọc, khối này dưới khối kia`,
        r`Khối văn bản bị xoá mất`,
        r`Phải xoay ngang điện thoại mới xem được`,
      ],
      answer: 1,
      explain: r`Website làm bằng phần mềm tạo trang hiện đại tự điều chỉnh theo bề rộng màn hình: trên điện thoại các khối xếp chồng theo chiều dọc để chữ không quá nhỏ.`,
    },
    {
      kind: "tf",
      q: r`Bạn Long làm trang "Giới thiệu" cho website lớp bằng phần mềm tạo trang web trực quan.`,
      statements: [
        {
          text: r`Long có thể đổi vị trí khối ảnh lên trên khối văn bản bằng cách kéo thả.`,
          answer: true,
          explain: r`Phần mềm tạo trang trực quan cho phép kéo thả các khối, phần, để sắp xếp lại bố cục.`,
        },
        {
          text: r`Để đổi màu chủ đạo cho cả website, Long phải sửa màu từng khối trên từng trang.`,
          answer: false,
          explain: r`Đổi mẫu giao diện (theme) hoặc màu của theme sẽ áp dụng cho toàn bộ website cùng lúc.`,
        },
        {
          text: r`Long có thể nhúng một video từ YouTube hoặc một bản đồ vào thân trang.`,
          answer: true,
          explain: r`Các phần mềm tạo trang có khối video và bản đồ, hoặc khối nhúng để chèn nội dung từ trang khác.`,
        },
        {
          text: r`Chân trang soạn ở trang "Giới thiệu" chỉ hiện trên trang đó, các trang khác phải soạn lại.`,
          answer: false,
          explain: r`Chân trang là phần dùng chung, soạn một lần thì hiện trên tất cả các trang của website.`,
        },
      ],
    },
  ],
};

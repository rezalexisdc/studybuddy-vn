// Tin học 11, chủ đề 6 (Tin học ứng dụng): Quản trị cơ sở dữ liệu trên máy tính.
const r = String.raw;

export default {
  title: "Quản trị cơ sở dữ liệu trên máy tính",
  goals: [
    r`Biết mô hình làm việc khách – chủ giữa phần mềm giao diện và máy chủ hệ quản trị cơ sở dữ liệu.`,
    r`Kết nối được tới máy chủ MySQL bằng một phần mềm giao diện như HeidiSQL.`,
    r`Biết các việc chính của người quản trị: tạo CSDL, tạo bảng, tài khoản, phân quyền, sao lưu.`,
  ],
  blocks: [
    { type: "heading", text: "Máy chủ và phần mềm giao diện" },
    {
      type: "text",
      text: r`Hệ quản trị CSDL như MySQL chạy như một máy chủ (server): một chương trình luôn chạy ngầm, giữ các CSDL và nhận lệnh SQL. Người dùng không gõ lệnh trực tiếp vào máy chủ mà dùng một phần mềm khách (client) có giao diện, ví dụ HeidiSQL, để kết nối tới máy chủ. Máy chủ có thể nằm ngay trên máy tính của bạn hoặc ở một máy khác trong mạng.`,
    },
    {
      type: "key",
      title: "Thông tin cần để kết nối",
      text: r`Địa chỉ máy chủ (máy của mình thì là localhost hoặc 127.0.0.1), cổng (MySQL mặc định là 3306), tên người dùng và mật khẩu. Kết nối xong, phần mềm hiện danh sách các CSDL; chọn một CSDL để xem các bảng bên trong.`,
    },
    {
      type: "list",
      items: [
        r`Phần mềm giao diện cho phép làm việc bằng chuột: tạo CSDL, tạo bảng, nhập dữ liệu trong lưới như bảng tính.`,
        r`Mỗi thao tác bằng chuột thực chất được phần mềm đổi thành câu lệnh SQL gửi tới máy chủ. Cửa sổ truy vấn cho phép gõ SQL trực tiếp.`,
        r`Khi tạo CSDL có chữ tiếng Việt, chọn bảng mã utf8mb4 để lưu đúng mọi kí tự có dấu.`,
      ],
    },
    { type: "heading", text: "Việc của người quản trị CSDL" },
    {
      type: "list",
      items: [
        r`Tạo CSDL và các bảng, khai báo khoá chính, khoá ngoài.`,
        r`Tạo tài khoản người dùng và cấp quyền phù hợp (chỉ xem, hay được sửa).`,
        r`Sao lưu định kì và phục hồi khi có sự cố.`,
        r`Theo dõi để hệ thống chạy ổn định.`,
      ],
    },
    {
      type: "example",
      q: r`Bạn Hà cài MySQL và HeidiSQL trên máy của mình để thực hành. Hãy mô tả các bước tạo một CSDL mới tên ThuVien.`,
      steps: [
        r`Mở HeidiSQL, tạo một phiên kết nối mới: kiểu MySQL, máy chủ 127.0.0.1, cổng 3306, người dùng root và mật khẩu đã đặt khi cài.`,
        r`Bấm mở kết nối: bên trái hiện các CSDL đang có trên máy chủ.`,
        r`Nhấn chuột phải vào tên kết nối, chọn tạo mới một CSDL, đặt tên ThuVien, chọn bảng mã utf8mb4.`,
        r`Phần mềm gửi tới máy chủ lệnh tương đương $\texttt{CREATE DATABASE ThuVien;}$. CSDL mới xuất hiện trong danh sách, sẵn sàng để tạo bảng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi kết nối tới máy chủ MySQL cài ngay trên máy của mình, địa chỉ máy chủ thường nhập là`,
      options: [r`www.mysql.com`, r`127.0.0.1 (localhost)`, r`192.168.1.1`, r`8.8.8.8`],
      answer: 1,
      explain: r`127.0.0.1, hay tên localhost, là địa chỉ chỉ chính máy tính đang dùng.`,
    },
    {
      kind: "choice",
      q: r`Vai trò của HeidiSQL trong mô hình làm việc với MySQL là gì?`,
      options: [
        r`Là máy chủ lưu trữ các CSDL`,
        r`Là hệ điều hành của máy chủ`,
        r`Là phần mềm khách có giao diện, gửi yêu cầu tới máy chủ MySQL và hiện kết quả`,
        r`Là trình duyệt web để xem trang`,
      ],
      answer: 2,
      explain: r`MySQL là máy chủ giữ dữ liệu; HeidiSQL là phần mềm khách giúp người dùng thao tác bằng giao diện, chuyển thao tác thành lệnh SQL gửi tới máy chủ.`,
    },
    {
      kind: "tf",
      q: r`Trong giờ thực hành, cả lớp dùng HeidiSQL kết nối tới một máy chủ MySQL đặt ở máy giáo viên.`,
      statements: [
        {
          text: r`Để kết nối, mỗi học sinh cần biết địa chỉ máy chủ, cổng, tên đăng nhập và mật khẩu.`,
          answer: true,
          explain: r`Đây là các thông tin bắt buộc của một phiên kết nối.`,
        },
        {
          text: r`Mọi tài khoản học sinh nên được cấp toàn quyền, kể cả quyền xoá CSDL, cho tiện thực hành.`,
          answer: false,
          explain: r`Cấp toàn quyền dễ dẫn tới xoá nhầm dữ liệu của cả lớp. Mỗi tài khoản chỉ nên có quyền cần thiết, ví dụ trên CSDL riêng của mình.`,
        },
        {
          text: r`Nếu máy của giáo viên tắt, học sinh không còn truy cập được các CSDL trên máy chủ đó.`,
          answer: true,
          explain: r`Dữ liệu và chương trình máy chủ nằm trên máy giáo viên. Máy đó tắt thì máy chủ cũng ngừng.`,
        },
        {
          text: r`Thao tác tạo bảng bằng chuột trong HeidiSQL không liên quan gì đến SQL.`,
          answer: false,
          explain: r`Phần mềm đổi thao tác bằng chuột thành câu lệnh SQL (như CREATE TABLE) rồi gửi tới máy chủ.`,
        },
      ],
    },
  ],
};

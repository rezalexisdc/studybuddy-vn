// Tin học 11, chủ đề 4 (chung): Bảo mật và an toàn hệ cơ sở dữ liệu.
const r = String.raw;

export default {
  title: "Bảo mật và an toàn hệ cơ sở dữ liệu",
  goals: [
    r`Phân biệt bảo mật (chống truy cập trái phép) và an toàn (chống mất mát) dữ liệu.`,
    r`Nêu được các biện pháp: xác thực, phân quyền, mã hoá, nhật kí, sao lưu.`,
    r`Chọn được biện pháp phù hợp cho một tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Những nguy cơ với dữ liệu" },
    {
      type: "list",
      items: [
        r`Truy cập trái phép: kẻ xấu đánh cắp mật khẩu để xem, sửa điểm, lấy thông tin cá nhân.`,
        r`Lỗi của người dùng: xoá nhầm, sửa nhầm hàng loạt bản ghi.`,
        r`Sự cố phần cứng, mất điện, cháy nổ, thiên tai làm hỏng thiết bị lưu trữ.`,
        r`Phần mềm độc hại, ví dụ mã độc tống tiền mã hoá toàn bộ dữ liệu.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Biện pháp", "Làm gì", "Chống nguy cơ nào"],
        rows: [
          ["Xác thực", "Đăng nhập bằng tài khoản, mật khẩu mạnh, xác thực hai yếu tố", "Người lạ đăng nhập"],
          ["Phân quyền", "Mỗi người chỉ được làm đúng việc của mình: xem, thêm, sửa, xoá", "Truy cập vượt quyền, sửa nhầm"],
          ["Mã hoá", "Dữ liệu và đường truyền được mã hoá, kẻ lấy được cũng không đọc được", "Bị đánh cắp, nghe lén"],
          ["Nhật kí (log)", "Ghi lại ai đã làm gì, lúc nào", "Truy vết, phát hiện bất thường"],
          ["Sao lưu", "Tạo bản sao định kì, cất ở nơi khác", "Mất dữ liệu do sự cố, mã độc, xoá nhầm"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Bảo mật là giữ cho dữ liệu không bị người không có quyền xem hay sửa. An toàn là giữ cho dữ liệu không bị mất, hỏng. Mật khẩu và phân quyền không cứu được dữ liệu khi ổ cứng hỏng; chỉ có bản sao lưu cất ở nơi khác mới giúp phục hồi.`,
    },
    {
      type: "example",
      q: r`Lập bảng phân quyền cho hệ thống sổ điểm: học sinh, giáo viên bộ môn, giáo viên chủ nhiệm, người quản trị.`,
      steps: [
        r`Học sinh: chỉ xem điểm của chính mình.`,
        r`Giáo viên bộ môn: xem và nhập, sửa điểm môn mình dạy, ở các lớp mình dạy.`,
        r`Giáo viên chủ nhiệm: xem điểm mọi môn của lớp mình, không sửa điểm môn khác.`,
        r`Người quản trị: tạo tài khoản, phân quyền, sao lưu; mọi thao tác được ghi nhật kí.`,
        r`Nguyên tắc chung: mỗi người chỉ có đúng những quyền cần cho công việc của mình.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Học sinh chỉ được xem điểm của mình, giáo viên bộ môn được nhập điểm môn mình dạy. Đây là biện pháp nào?`,
      options: [r`Sao lưu`, r`Mã hoá`, r`Phân quyền`, r`Nén dữ liệu`],
      answer: 2,
      explain: r`Mỗi nhóm người dùng được cấp những quyền khác nhau trên dữ liệu: đó là phân quyền.`,
    },
    {
      kind: "choice",
      q: r`Máy chủ thư viện bị mã độc tống tiền mã hoá toàn bộ ổ cứng. Biện pháp nào chuẩn bị từ trước giúp lấy lại dữ liệu mà không phải trả tiền chuộc?`,
      options: [
        r`Bản sao lưu định kì cất ở thiết bị tách rời hoặc nơi khác`,
        r`Đổi mật khẩu thật dài sau khi bị tấn công`,
        r`Phân quyền chỉ cho thủ thư sửa dữ liệu`,
        r`Ghi nhật kí đăng nhập`,
      ],
      answer: 0,
      explain: r`Khi dữ liệu trên máy đã bị mã hoá, chỉ bản sao lưu nằm ngoài tầm với của mã độc mới giúp phục hồi. Các biện pháp còn lại giúp phòng ngừa hoặc truy vết, không khôi phục được dữ liệu.`,
    },
    {
      kind: "tf",
      q: r`Cửa hàng sách online lưu thông tin khách hàng (họ tên, địa chỉ, số điện thoại) trong một hệ cơ sở dữ liệu.`,
      statements: [
        {
          text: r`Bật xác thực hai yếu tố cho tài khoản quản trị giúp giảm nguy cơ kẻ xấu đăng nhập dù biết mật khẩu.`,
          answer: true,
          explain: r`Ngoài mật khẩu còn cần mã gửi về điện thoại hay ứng dụng xác thực, nên chỉ lộ mật khẩu thì chưa đăng nhập được.`,
        },
        {
          text: r`Lưu bản sao lưu ngay trên cùng ổ cứng với dữ liệu gốc là đủ an toàn.`,
          answer: false,
          explain: r`Ổ cứng hỏng hay bị mã độc thì mất cả bản gốc lẫn bản sao. Bản sao lưu cần cất ở thiết bị khác, nơi khác.`,
        },
        {
          text: r`Nhân viên giao hàng chỉ cần xem địa chỉ, số điện thoại của đơn mình giao, không cần quyền sửa hay xoá dữ liệu khách hàng.`,
          answer: true,
          explain: r`Cấp đúng quyền cần thiết giúp hạn chế cả sai sót lẫn lạm dụng.`,
        },
        {
          text: r`Nhật kí ghi lại các thao tác giúp ngăn chặn hoàn toàn mọi cuộc tấn công.`,
          answer: false,
          explain: r`Nhật kí giúp phát hiện và truy vết ai đã làm gì, không tự ngăn được tấn công. Cần kết hợp nhiều biện pháp.`,
        },
      ],
    },
  ],
};

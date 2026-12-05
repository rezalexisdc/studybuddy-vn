// Tin học 11, chủ đề 2 (chung): Lưu trữ và chia sẻ tệp tin trên Internet.
const r = String.raw;

export default {
  title: "Lưu trữ và chia sẻ tệp tin trên Internet",
  goals: [
    r`Hiểu lưu trữ đám mây là gì; kể được một số dịch vụ như Google Drive, OneDrive.`,
    r`Chia sẻ được tệp với đúng người và đúng quyền: xem, nhận xét, chỉnh sửa.`,
    r`Hiểu đồng bộ hoá và nêu được lợi ích, rủi ro của lưu trữ trực tuyến.`,
  ],
  blocks: [
    { type: "heading", text: "Lưu trữ đám mây là gì?" },
    {
      type: "text",
      text: r`Thường ngày bạn lưu bài trên ổ đĩa của máy tính hoặc USB. Hỏng máy, mất USB là mất bài. Lưu trữ đám mây (cloud storage) là gửi tệp lên máy chủ của một nhà cung cấp qua Internet. Tệp nằm trên máy chủ đó, và bạn mở được từ bất kì máy nào có mạng, chỉ cần đăng nhập đúng tài khoản.
Dịch vụ phổ biến: Google Drive (gắn với tài khoản Google, có 15 GB miễn phí dùng chung với Gmail và Google Photos), OneDrive (gắn với tài khoản Microsoft), Dropbox, iCloud Drive. Muốn nhiều dung lượng hơn thì trả phí.`,
    },
    { type: "heading", text: "Chia sẻ tệp và phân quyền" },
    {
      type: "text",
      text: r`Thay vì gửi tệp đính kèm qua lại, bạn chia sẻ chính tệp (hoặc cả thư mục) trên đám mây. Có hai cách: mời từng người bằng địa chỉ email, hoặc tạo đường liên kết (link). Với mỗi cách, bạn chọn quyền cho người nhận.`,
    },
    {
      type: "table",
      table: {
        head: ["Quyền", "Được làm gì", "Khi nào dùng"],
        rows: [
          ["Người xem (Viewer)", "Chỉ mở và đọc", "Gửi đề cương, thông báo cho cả lớp"],
          ["Người nhận xét (Commenter)", "Đọc và để lại nhận xét, góp ý; không sửa nội dung", "Nhờ thầy cô hoặc bạn góp ý bài viết"],
          ["Người chỉnh sửa (Editor)", "Sửa nội dung, thêm, xoá, chia sẻ tiếp (nếu chủ sở hữu cho phép)", "Các thành viên trong nhóm cùng làm bài"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Quyền truy cập chung "Bị hạn chế": chỉ những người được mời mới mở được.`,
        r`"Bất kì ai có đường liên kết": ai có link là mở được, kể cả người lạ nếu link bị gửi lan ra ngoài.`,
        r`Chủ sở hữu có thể đổi quyền hoặc thu hồi quyền của bất kì ai, bất kì lúc nào.`,
      ],
    },
    {
      type: "key",
      title: "Quy tắc quyền tối thiểu",
      text: r`Chỉ cho mỗi người đúng mức quyền họ cần, không hơn. Ai chỉ cần đọc thì cho quyền xem. Tệp có thông tin riêng tư thì để "Bị hạn chế" và mời từng người, đừng tạo link công khai.`,
    },
    { type: "heading", text: "Đồng bộ hoá" },
    {
      type: "text",
      text: r`Khi cài ứng dụng của dịch vụ (như Google Drive cho máy tính, OneDrive), một thư mục trên máy được nối với kho trên mây. Bạn sửa tệp trong thư mục đó, bản trên mây tự cập nhật theo, rồi điện thoại và các máy khác cũng nhận bản mới. Việc giữ cho các nơi luôn giống nhau gọi là đồng bộ hoá.
Lưu ý: đồng bộ chạy theo cả hai chiều. Xoá tệp trong thư mục đồng bộ thì tệp trên mây cũng bị xoá (thường được chuyển vào thùng rác, khôi phục được trong một thời gian).`,
    },
    { type: "heading", text: "Lợi ích và rủi ro" },
    {
      type: "table",
      table: {
        head: ["Lợi ích", "Rủi ro"],
        rows: [
          ["Mở tệp ở mọi nơi, trên mọi thiết bị", "Cần Internet để tải lên, tải về và cộng tác"],
          ["Hỏng máy không mất tệp", "Bị lộ mật khẩu là kẻ xấu xem được toàn bộ tệp"],
          ["Nhiều người cùng làm trên một tệp, có lịch sử phiên bản", "Link công khai bị chia sẻ lan ra ngoài"],
          ["Không phải gửi tệp đính kèm nặng", "Dữ liệu nằm trên máy chủ của người khác: phụ thuộc vào chính sách của nhà cung cấp"],
        ],
      },
    },
    {
      type: "example",
      q: r`Nhóm 4 bạn làm báo cáo môn Sinh trên Google Docs. Lan tạo tệp. Ba bạn trong nhóm cần cùng viết, cô giáo cần đọc và góp ý nhưng không sửa bài, còn các bạn lớp khác không được xem. Lan nên chia sẻ thế nào?`,
      steps: [
        r`Ba bạn trong nhóm cùng viết: mời bằng email, quyền Người chỉnh sửa.`,
        r`Cô giáo đọc và góp ý, không sửa: mời bằng email, quyền Người nhận xét.`,
        r`Lớp khác không được xem: để quyền truy cập chung là "Bị hạn chế", không bật "Bất kì ai có đường liên kết".`,
        r`Kết luận: 3 người chỉnh sửa, 1 người nhận xét, quyền truy cập chung "Bị hạn chế".`,
      ],
    },
    {
      type: "example",
      q: r`Hùng cài Google Drive trên laptop và đồng bộ thư mục "Học tập". Hôm nay Hùng xoá thư mục "Lớp 10" trong đó cho gọn máy, vì nghĩ "trên mây vẫn còn". Điều gì xảy ra và nên làm gì?`,
      steps: [
        r`Thư mục "Học tập" được đồng bộ hai chiều: thay đổi trên máy được đưa lên mây.`,
        r`Xoá "Lớp 10" trên máy thì bản trên mây cũng bị xoá theo, chuyển vào thùng rác của Google Drive.`,
        r`Muốn lấy lại: vào thùng rác trên Google Drive và khôi phục, trước khi thùng rác tự dọn.`,
        r`Muốn gọn máy mà vẫn giữ tệp trên mây: dùng tuỳ chọn chỉ lưu trên mây (stream / tệp theo yêu cầu) của ứng dụng, thay vì xoá.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bạn muốn thầy giáo đọc bài luận và để lại góp ý ngay trên tệp, nhưng không thay đổi được câu chữ của bạn. Nên cấp quyền nào?`,
      options: [r`Người nhận xét`, r`Người chỉnh sửa`, r`Chủ sở hữu`, r`Không cần cấp quyền, chỉ gửi tên tệp`],
      answer: 0,
      explain: r`Người nhận xét đọc được và thêm nhận xét, nhưng không sửa nội dung. Người chỉnh sửa thì sửa được câu chữ.`,
    },
    {
      kind: "tf",
      q: r`Lớp trưởng chia sẻ thư mục "Ảnh kỉ yếu" với chế độ "Bất kì ai có đường liên kết" và quyền Người chỉnh sửa, rồi đăng link vào nhóm chat của lớp.`,
      statements: [
        {
          text: r`Nếu một bạn chuyển tiếp link cho người ngoài, người đó cũng mở được thư mục.`,
          answer: true,
          explain: r`Với chế độ "Bất kì ai có đường liên kết", hệ thống không kiểm tra người mở là ai: có link là vào được.`,
        },
        {
          text: r`Bất kì ai có link đều có thể xoá ảnh trong thư mục.`,
          answer: true,
          explain: r`Quyền Người chỉnh sửa cho phép thêm, sửa, xoá. Cấp quyền này cho mọi người có link là rất rủi ro.`,
        },
        {
          text: r`Cách an toàn hơn là để quyền truy cập chung "Bị hạn chế" và chỉ mời các bạn trong lớp.`,
          answer: true,
          explain: r`Khi bị hạn chế, chỉ người được mời mới mở được, dù link có bị gửi lan ra ngoài.`,
        },
        {
          text: r`Sau khi đã đăng link, lớp trưởng không thể thu hồi quyền truy cập nữa.`,
          answer: false,
          explain: r`Chủ sở hữu đổi được chế độ chia sẻ bất kì lúc nào, ví dụ chuyển về "Bị hạn chế": link cũ sẽ không mở được với người không được mời.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Đồng bộ hoá (sync) trong dịch vụ lưu trữ đám mây nghĩa là gì?`,
      options: [
        r`Nén tệp cho nhỏ lại trước khi gửi email`,
        r`Tự động giữ cho bản tệp trên máy và trên mây luôn giống nhau`,
        r`Quét virus cho mọi tệp trên máy`,
        r`Chuyển tệp từ máy tính sang USB`,
      ],
      answer: 1,
      explain: r`Đồng bộ hoá cập nhật thay đổi theo hai chiều giữa thư mục trên máy và kho trên mây, để mọi thiết bị đều có bản mới nhất.`,
    },
    {
      kind: "choice",
      q: r`Rủi ro nào sau đây là đáng lo nhất khi lưu toàn bộ tài liệu cá nhân trên một dịch vụ đám mây?`,
      options: [
        r`Máy tính hỏng ổ cứng thì mất hết tài liệu`,
        r`Không mở được tài liệu trên điện thoại`,
        r`Bị lộ mật khẩu tài khoản thì người khác xem được toàn bộ tài liệu`,
        r`Không thể chia sẻ tài liệu cho bạn bè`,
      ],
      answer: 2,
      explain: r`Mọi tài liệu gắn với một tài khoản, nên tài khoản bị chiếm là lộ tất cả. Hãy dùng mật khẩu mạnh và bật xác thực hai yếu tố. Ba phương án còn lại không đúng: đám mây chính là cách giữ tài liệu khi hỏng máy, mở được trên điện thoại và chia sẻ dễ dàng.`,
    },
  ],
};

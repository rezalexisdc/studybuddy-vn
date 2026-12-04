// Tin học 12, chủ đề 7 (Tin học ứng dụng): Biểu mẫu trên trang web và xuất bản trang web.
const r = String.raw;

export default {
  title: "Biểu mẫu trên trang web và xuất bản trang web",
  goals: [
    r`Chèn được biểu mẫu thu thập thông tin vào trang web.`,
    r`Hiểu các khái niệm xuất bản, máy chủ web, tên miền, dịch vụ lưu trữ web.`,
    r`Xuất bản, cập nhật và quản lí quyền xem, quyền sửa của website.`,
  ],
  blocks: [
    { type: "heading", text: "Biểu mẫu trên trang web" },
    {
      type: "text",
      text: r`Biểu mẫu giúp website nhận thông tin từ người xem: đăng kí tham gia, khảo sát, góp ý. Với phần mềm tạo trang web trực quan, cách làm phổ biến là soạn biểu mẫu bằng một dịch vụ biểu mẫu (ví dụ Google Forms) rồi chèn (nhúng) vào trang. Câu trả lời được lưu tự động và xem được dưới dạng bảng tính.`,
    },
    {
      type: "list",
      items: [
        r`Chọn loại câu hỏi phù hợp: trả lời ngắn (họ tên), đoạn văn (góp ý), trắc nghiệm một lựa chọn (khối lớp), hộp kiểm nhiều lựa chọn (sở thích), danh sách thả xuống, ngày.`,
        r`Đặt câu hỏi bắt buộc cho thông tin không được bỏ trống.`,
        r`Chỉ hỏi những thông tin thật sự cần, nói rõ dùng thông tin để làm gì.`,
      ],
    },
    { type: "heading", text: "Xuất bản trang web" },
    {
      type: "key",
      title: "Các khái niệm",
      text: r`Xuất bản: đưa website lên máy chủ web để mọi người truy cập qua Internet. Máy chủ web: máy tính luôn bật, nối Internet, gửi trang web cho trình duyệt khi được yêu cầu. Dịch vụ lưu trữ web (hosting): cho thuê chỗ trên máy chủ web. Tên miền: địa chỉ dễ nhớ của website, ví dụ $\texttt{clbtinhoc.edu.vn}$.`,
    },
    {
      type: "list",
      items: [
        r`Với Google Sites, bấm Xuất bản và chọn phần cuối của địa chỉ web; website có địa chỉ dạng sites.google.com/view/tên-bạn-chọn, được lưu trên máy chủ của Google.`,
        r`Muốn có tên miền riêng phải đăng kí (mua) tên miền đó với nhà cung cấp, rồi cài đặt để tên miền trỏ tới website.`,
        r`Sau khi sửa nội dung, phải bấm Xuất bản lại thì người xem mới thấy bản mới. Trước đó, thay đổi chỉ là bản nháp.`,
        r`Có thể chọn ai được xem (mọi người, hoặc chỉ người trong trường) và mời người khác cùng chỉnh sửa (cộng tác viên).`,
      ],
    },
    {
      type: "example",
      q: r`Câu lạc bộ cần trang Đăng kí thu: họ tên, lớp, email, khối (10, 11 hoặc 12, chỉ chọn một), các mảng quan tâm (lập trình, đồ hoạ, robot, có thể chọn nhiều). Thiết kế biểu mẫu và đưa lên website.`,
      steps: [
        r`Họ tên, lớp: câu hỏi trả lời ngắn, đặt bắt buộc.`,
        r`Email: trả lời ngắn, bật kiểm tra định dạng email để tránh gõ sai.`,
        r`Khối: trắc nghiệm một lựa chọn với ba phương án 10, 11, 12.`,
        r`Mảng quan tâm: hộp kiểm, vì được chọn nhiều phương án.`,
        r`Chèn biểu mẫu vào trang Đăng kí của website, rồi bấm Xuất bản để cập nhật website.`,
        r`Ban chủ nhiệm xem danh sách đăng kí trong bảng tính câu trả lời, chỉ chia sẻ bảng này cho người phụ trách vì có thông tin cá nhân.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Biểu mẫu khảo sát hỏi "Bạn thích những môn thể thao nào?" và cho chọn nhiều đáp án. Nên dùng loại câu hỏi nào?`,
      options: [r`Trắc nghiệm một lựa chọn`, r`Hộp kiểm`, r`Trả lời ngắn`, r`Ngày`],
      answer: 1,
      explain: r`Hộp kiểm cho phép đánh dấu nhiều phương án cùng lúc. Trắc nghiệm chỉ cho chọn một.`,
    },
    {
      kind: "choice",
      q: r`Máy chủ web có vai trò gì khi xuất bản website?`,
      options: [
        r`Thiết kế giao diện cho website`,
        r`Soạn nội dung các trang`,
        r`Lưu website và gửi trang web cho trình duyệt của người xem khi được yêu cầu`,
        r`Đặt tên miền cho máy tính của người xem`,
      ],
      answer: 2,
      explain: r`Máy chủ web luôn hoạt động và nối Internet. Khi trình duyệt yêu cầu một trang, máy chủ gửi trang đó về. Thiết kế và soạn nội dung là việc của người làm website.`,
    },
    {
      kind: "tf",
      q: r`Lớp 12A4 đã xuất bản website kỉ yếu làm bằng Google Sites.`,
      statements: [
        {
          text: r`Sau khi lớp sửa lời chào ở trang chủ, người xem thấy ngay lời chào mới mà không cần xuất bản lại.`,
          answer: false,
          explain: r`Thay đổi chỉ nằm ở bản nháp cho đến khi bấm Xuất bản lại.`,
        },
        {
          text: r`Lớp có thể mời thêm vài bạn làm cộng tác viên để cùng chỉnh sửa website.`,
          answer: true,
          explain: r`Chủ website có thể chia sẻ quyền chỉnh sửa cho người khác, nhiều người cùng làm một website.`,
        },
        {
          text: r`Chỉ cần gõ "kiyeu12a4.vn" làm tên website là website có ngay tên miền đó.`,
          answer: false,
          explain: r`Tên website chỉ là tiêu đề hiển thị. Muốn có tên miền riêng phải đăng kí tên miền với nhà cung cấp và cài đặt trỏ về website.`,
        },
        {
          text: r`Bảng câu trả lời của biểu mẫu lời nhắn có thông tin cá nhân nên không nên để công khai cho mọi người xem.`,
          answer: true,
          explain: r`Câu trả lời có thể chứa họ tên, email, số điện thoại. Chỉ những người phụ trách mới nên được xem.`,
        },
      ],
    },
  ],
};

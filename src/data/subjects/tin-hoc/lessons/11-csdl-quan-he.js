// Tin học 11, chủ đề 4 (chung): Cơ sở dữ liệu quan hệ: bảng, khoá chính, khoá ngoài.
const r = String.raw;

export default {
  title: "Cơ sở dữ liệu quan hệ: bảng, khoá chính, khoá ngoài",
  goals: [
    r`Gọi đúng tên các thành phần của một bảng: bản ghi, trường, kiểu dữ liệu.`,
    r`Chọn được khoá chính cho một bảng và giải thích lí do.`,
    r`Nhận ra khoá ngoài và hiểu ràng buộc khoá ngoài giữ dữ liệu nhất quán thế nào.`,
  ],
  blocks: [
    { type: "heading", text: "Bảng, bản ghi, trường" },
    {
      type: "text",
      text: r`Trong cơ sở dữ liệu quan hệ, dữ liệu được lưu trong các bảng (còn gọi là quan hệ). Mỗi hàng là một bản ghi, mô tả một đối tượng (một học sinh, một cuốn sách). Mỗi cột là một trường (thuộc tính), có tên và kiểu dữ liệu: số nguyên, số thực, văn bản, ngày tháng, lôgic...`,
    },
    {
      type: "table",
      table: {
        head: ["MaSach", "TenSach", "TacGia", "NamXB", "SoLuong"],
        rows: [
          ["S01", "Lập trình Python cơ bản", "Nguyễn Minh", "2022", "5"],
          ["S02", "Tin học vui", "Trần Hà", "2020", "3"],
          ["S03", "Lập trình Python cơ bản", "Lê Quang", "2024", "2"],
        ],
      },
    },
    {
      type: "text",
      text: r`Bảng Sach ở trên có 3 bản ghi và 5 trường. NamXB và SoLuong nên có kiểu số nguyên; TenSach, TacGia có kiểu văn bản. Để ý: hai cuốn sách khác nhau có thể trùng tên (S01 và S03).`,
    },
    { type: "heading", text: "Khoá chính" },
    {
      type: "key",
      title: "Khoá chính",
      text: r`Khoá chính là một trường (hoặc một nhóm trường) có giá trị không trùng nhau và không được để trống ở mọi bản ghi, dùng để phân biệt các bản ghi. Mỗi bảng có đúng một khoá chính. Nên chọn khoá ít trường nhất và giá trị không thay đổi theo thời gian.`,
    },
    {
      type: "text",
      text: r`Trong bảng Sach, TenSach không làm khoá chính được vì có thể trùng; MaSach thì mỗi cuốn một mã riêng, nên chọn MaSach. Họ tên học sinh, ngày sinh cũng thường trùng nhau, vì vậy người ta hay thêm một trường mã (MaHS, MaSach) để làm khoá.`,
    },
    { type: "heading", text: "Khoá ngoài và liên kết giữa các bảng" },
    {
      type: "key",
      title: "Khoá ngoài",
      text: r`Khoá ngoài là trường của bảng này nhận giá trị từ khoá chính của một bảng khác, để liên kết hai bảng. Ràng buộc khoá ngoài: giá trị khoá ngoài phải có sẵn trong bảng được tham chiếu. Nhờ vậy không thể ghi một lượt mượn cho cuốn sách không tồn tại.`,
    },
    {
      type: "example",
      q: r`Thư viện có thêm bảng MuonSach(MaPhieu, MaHS, MaSach, NgayMuon). Mỗi phiếu ghi một học sinh mượn một cuốn sách vào một ngày; một học sinh mượn được nhiều lần, một cuốn sách được mượn nhiều lần. Xác định khoá chính và khoá ngoài của MuonSach.`,
      steps: [
        r`MaHS lặp lại vì một học sinh mượn nhiều lần: không làm khoá chính được.`,
        r`MaSach cũng lặp lại vì một cuốn được mượn nhiều lần. NgayMuon có thể trùng.`,
        r`Mỗi phiếu có một mã riêng: khoá chính là MaPhieu.`,
        r`MaSach nhận giá trị từ khoá chính của bảng Sach: là khoá ngoài tham chiếu đến Sach.`,
        r`Tương tự, MaHS là khoá ngoài tham chiếu đến bảng HocSinh.`,
      ],
    },
    {
      type: "example",
      q: r`Bảng Diem(MaHS, MaMon, Diem) lưu điểm tổng kết: mỗi học sinh có một điểm cho mỗi môn. Khoá chính là gì?`,
      steps: [
        r`MaHS lặp lại (một học sinh có nhiều môn), MaMon lặp lại (một môn có nhiều học sinh).`,
        r`Không có trường đơn lẻ nào phân biệt được các bản ghi.`,
        r`Cặp (MaHS, MaMon) không bao giờ trùng vì mỗi học sinh chỉ có một điểm cho mỗi môn.`,
        r`Khoá chính là cặp hai trường (MaHS, MaMon).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong bảng HocSinh(MaHS, HoTen, NgaySinh, Lop), trường nào nên chọn làm khoá chính?`,
      options: [r`HoTen`, r`NgaySinh`, r`MaHS`, r`Lop`],
      answer: 2,
      explain: r`Họ tên và ngày sinh có thể trùng giữa hai học sinh, lớp thì nhiều học sinh cùng một lớp. Mỗi học sinh có một mã riêng nên MaHS là khoá chính.`,
    },
    {
      kind: "choice",
      q: r`Bảng Lop(MaLop, GVCN) có khoá chính MaLop. Bảng HocSinh có trường MaLop để cho biết học sinh học lớp nào. Trong bảng HocSinh, MaLop là`,
      options: [r`khoá ngoài tham chiếu đến bảng Lop`, r`khoá chính của bảng HocSinh`, r`một bản ghi`, r`kiểu dữ liệu`],
      answer: 0,
      explain: r`MaLop trong HocSinh lấy giá trị từ khoá chính của bảng Lop để nối hai bảng: đó là khoá ngoài. Nhiều học sinh cùng lớp nên MaLop không làm khoá chính của HocSinh được.`,
    },
    {
      kind: "choice",
      q: r`Bảng có 120 hàng và 7 cột thì có bao nhiêu bản ghi và bao nhiêu trường?`,
      options: [r`7 bản ghi, 120 trường`, r`127 bản ghi`, r`840 bản ghi`, r`120 bản ghi, 7 trường`],
      answer: 3,
      explain: r`Mỗi hàng là một bản ghi, mỗi cột là một trường.`,
    },
    {
      kind: "tf",
      q: r`Cơ sở dữ liệu bán hàng có bảng KhachHang(MaKH, HoTen, SoDienThoai) và bảng DonHang(MaDon, MaKH, NgayDat, TongTien).`,
      statements: [
        {
          text: r`MaDon là khoá chính phù hợp của bảng DonHang.`,
          answer: true,
          explain: r`Mỗi đơn hàng có một mã riêng, không trùng, không trống.`,
        },
        {
          text: r`MaKH trong DonHang là khoá ngoài tham chiếu đến bảng KhachHang.`,
          answer: true,
          explain: r`MaKH trong DonHang lấy giá trị từ khoá chính MaKH của KhachHang để biết đơn hàng của ai.`,
        },
        {
          text: r`Một khách hàng chỉ có thể có một đơn hàng, vì MaKH là khoá chính của KhachHang.`,
          answer: false,
          explain: r`MaKH không trùng trong bảng KhachHang, nhưng trong bảng DonHang cùng một MaKH có thể xuất hiện ở nhiều đơn. Một khách có nhiều đơn.`,
        },
        {
          text: r`Có thể thêm một đơn hàng mang MaKH chưa có trong bảng KhachHang.`,
          answer: false,
          explain: r`Ràng buộc khoá ngoài không cho phép: giá trị MaKH của đơn hàng phải có sẵn trong bảng KhachHang.`,
        },
      ],
    },
  ],
};

// Tin học 11, chủ đề 6 (Tin học ứng dụng): Xác định cấu trúc bảng và các trường khoá.
const r = String.raw;

export default {
  title: "Xác định cấu trúc bảng và các trường khoá",
  goals: [
    r`Từ một bài toán quản lí, xác định được các bảng cần có và các trường của mỗi bảng.`,
    r`Chọn được kiểu dữ liệu phù hợp cho từng trường.`,
    r`Xác định khoá chính, khoá ngoài để liên kết các bảng mà không lưu lặp dữ liệu.`,
  ],
  blocks: [
    { type: "heading", text: "Các bước thiết kế" },
    {
      type: "list",
      items: [
        r`Liệt kê các đối tượng cần quản lí: mỗi loại đối tượng thường thành một bảng (học sinh, sách, lượt mượn).`,
        r`Liệt kê thông tin cần lưu cho mỗi đối tượng: đó là các trường.`,
        r`Chọn kiểu dữ liệu cho từng trường.`,
        r`Chọn khoá chính cho mỗi bảng.`,
        r`Nối các bảng bằng khoá ngoài: bảng "nhiều" giữ mã của bảng "một".`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Thông tin", "Kiểu nên chọn", "Lí do"],
        rows: [
          ["Mã học sinh HS0001", "CHAR(6)", "Độ dài cố định"],
          ["Họ tên", "VARCHAR(50)", "Độ dài thay đổi"],
          ["Ngày sinh, ngày mượn", "DATE", "Tính toán, so sánh được ngày"],
          ["Số lượng, năm xuất bản", "INT", "Số nguyên"],
          ["Điểm, đơn giá có phần lẻ", "DECIMAL hoặc FLOAT", "Số thực"],
          ["Số điện thoại 0912345678", "VARCHAR(15)", "Có số 0 đầu, không dùng để tính toán"],
        ],
      },
    },
    {
      type: "key",
      title: "Lưu ý khi chọn kiểu",
      text: r`Số điện thoại, mã bưu chính nhìn như số nhưng nên lưu dạng văn bản: lưu kiểu số sẽ mất số 0 ở đầu, và không ai cộng trừ số điện thoại. Không ghép nhiều thông tin vào một trường (ví dụ "Lớp 11A1, GVCN cô Hà") vì khó tìm kiếm và dễ mâu thuẫn.`,
    },
    {
      type: "example",
      q: r`Thiết kế CSDL cho thư viện: lưu thông tin sách (mã, tên, tác giả, năm xuất bản), học sinh (mã, họ tên, lớp) và các lượt mượn (ai mượn cuốn nào, ngày mượn, ngày trả).`,
      steps: [
        r`Ba đối tượng nên ba bảng: Sach, HocSinh, MuonTra.`,
        r`Sach(MaSach CHAR(5), TenSach VARCHAR(100), TacGia VARCHAR(50), NamXB INT); khoá chính MaSach.`,
        r`HocSinh(MaHS CHAR(6), HoTen VARCHAR(50), Lop VARCHAR(5)); khoá chính MaHS.`,
        r`MuonTra(MaLuot INT, MaHS CHAR(6), MaSach CHAR(5), NgayMuon DATE, NgayTra DATE); khoá chính MaLuot.`,
        r`MuonTra.MaHS là khoá ngoài tham chiếu HocSinh, MuonTra.MaSach là khoá ngoài tham chiếu Sach. Tên sách, họ tên chỉ lưu một lần ở bảng gốc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trường SoDienThoai (ví dụ 0987654321) nên có kiểu dữ liệu nào?`,
      options: [r`INT`, r`FLOAT`, r`DATE`, r`VARCHAR(15)`],
      answer: 3,
      explain: r`Số điện thoại có số 0 ở đầu và không dùng để tính toán. Lưu kiểu số sẽ mất số 0 đầu, nên dùng kiểu văn bản.`,
    },
    {
      kind: "choice",
      q: r`Một học sinh mượn được nhiều sách, một cuốn sách được nhiều học sinh mượn (ở các lần khác nhau). Cách tổ chức nào hợp lí?`,
      options: [
        r`Thêm vào bảng HocSinh các trường Sach1, Sach2, ..., Sach10`,
        r`Tạo bảng MuonTra riêng, mỗi bản ghi là một lượt mượn, có MaHS và MaSach làm khoá ngoài`,
        r`Ghi tên các sách đã mượn vào một trường văn bản dài trong bảng HocSinh`,
        r`Gộp tất cả vào một bảng duy nhất, chép lặp tên học sinh ở mỗi dòng`,
      ],
      answer: 1,
      explain: r`Bảng trung gian MuonTra lưu mỗi lượt mượn một dòng, không giới hạn số lần mượn, tìm kiếm dễ và không lặp dữ liệu.`,
    },
    {
      kind: "tf",
      q: r`Nhóm của Tuấn thiết kế bảng DonHang(MaDon, NgayDat, MaKH, TenKH, DiaChiKH, TongTien) cho cửa hàng, trong đó đã có bảng KhachHang(MaKH, TenKH, DiaChiKH).`,
      statements: [
        {
          text: r`TenKH và DiaChiKH trong bảng DonHang là dư thừa vì đã có trong bảng KhachHang.`,
          answer: true,
          explain: r`Có MaKH là đủ để ghép sang KhachHang lấy tên và địa chỉ. Lưu lặp làm tốn chỗ và dễ mâu thuẫn khi khách đổi địa chỉ.`,
        },
        {
          text: r`NgayDat nên có kiểu DATE.`,
          answer: true,
          explain: r`Kiểu ngày cho phép so sánh, sắp xếp, lọc theo khoảng thời gian một cách chính xác.`,
        },
        {
          text: r`MaKH nên là khoá chính của bảng DonHang.`,
          answer: false,
          explain: r`Một khách có nhiều đơn nên MaKH lặp lại trong DonHang. Khoá chính là MaDon; MaKH là khoá ngoài.`,
        },
        {
          text: r`Trường TongTien nên có kiểu DATE.`,
          answer: false,
          explain: r`Số tiền là số, chọn DECIMAL (hoặc INT nếu tính theo đồng, không có phần lẻ). DATE chỉ dành cho ngày tháng.`,
        },
      ],
    },
  ],
};

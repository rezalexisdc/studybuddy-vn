// Tin học 11, chủ đề 6 (Tin học ứng dụng): Tạo lập cơ sở dữ liệu và các bảng.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Tạo lập cơ sở dữ liệu và các bảng",
  goals: [
    r`Tạo được bảng có khoá chính và các trường đúng kiểu, bằng giao diện hoặc bằng lệnh SQL.`,
    r`Khai báo được khoá ngoài để liên kết hai bảng.`,
    r`Hiểu các ràng buộc (khoá chính, NOT NULL, khoá ngoài) ngăn dữ liệu sai như thế nào.`,
  ],
  blocks: [
    { type: "heading", text: "Tạo bảng bằng giao diện" },
    {
      type: "list",
      items: [
        r`Chọn CSDL, chọn tạo bảng mới, đặt tên bảng.`,
        r`Thêm từng trường: tên trường, kiểu dữ liệu, độ dài, có cho phép để trống (NULL) hay không.`,
        r`Chọn trường (hoặc các trường) làm khoá chính.`,
        r`Ở phần khoá ngoài, chọn trường của bảng này và bảng, trường được tham chiếu.`,
        r`Lưu lại: phần mềm sinh và chạy câu lệnh CREATE TABLE tương ứng.`,
      ],
    },
    { type: "heading", text: "Câu lệnh SQL tương ứng" },
    {
      type: "figure",
      svg: code(`CREATE TABLE Lop (
  MaLop CHAR(4) PRIMARY KEY,
  GVCN VARCHAR(50)
);
CREATE TABLE HocSinh (
  MaHS CHAR(6) PRIMARY KEY,
  HoTen VARCHAR(50) NOT NULL,
  MaLop CHAR(4),
  FOREIGN KEY (MaLop)
    REFERENCES Lop(MaLop)
);`),
      caption: "Bảng Lop phải được tạo trước vì HocSinh tham chiếu tới nó",
    },
    {
      type: "key",
      title: "Các ràng buộc làm việc thế nào",
      text: r`PRIMARY KEY: từ chối bản ghi trùng hoặc thiếu khoá chính. NOT NULL: từ chối bản ghi bỏ trống trường đó. FOREIGN KEY: từ chối giá trị không có trong bảng được tham chiếu, và (theo mặc định) từ chối xoá một bản ghi ở bảng được tham chiếu khi còn bản ghi khác đang trỏ tới nó.`,
    },
    {
      type: "example",
      q: r`Hai bảng đã được tạo như trên. Bảng Lop có (11A1, Cô Hà), (11A2, Thầy Sơn); bảng HocSinh có (HS0001, Lê An, 11A1). Lần lượt thử ba lệnh: thêm học sinh HS0002 lớp 11A9; xoá lớp 11A1; thêm học sinh HS0003 lớp 11A2 nhưng bỏ trống họ tên. Kết quả mỗi lệnh?`,
      steps: [
        r`Thêm HS0002 lớp 11A9: bảng Lop không có 11A9, vi phạm khoá ngoài, bị từ chối.`,
        r`Xoá lớp 11A1: học sinh HS0001 vẫn đang thuộc 11A1, xoá đi sẽ làm bản ghi đó trỏ tới lớp không tồn tại, bị từ chối.`,
        r`Thêm HS0003 bỏ trống họ tên: HoTen khai báo NOT NULL, bị từ chối.`,
        r`Cả ba lệnh bị từ chối, dữ liệu giữ nguyên. Các ràng buộc giúp CSDL không chứa dữ liệu vô lí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao phải tạo bảng Lop trước bảng HocSinh?`,
      options: [
        r`Vì tên bảng Lop ngắn hơn`,
        r`Vì khoá ngoài MaLop của HocSinh phải tham chiếu tới một bảng đã có`,
        r`Vì bảng Lop có nhiều bản ghi hơn`,
        r`Vì hệ quản trị chỉ cho tạo bảng theo thứ tự bảng chữ cái`,
      ],
      answer: 1,
      explain: r`Khai báo khoá ngoài cần biết bảng và trường được tham chiếu. Nếu bảng Lop chưa có, câu lệnh tạo HocSinh bị lỗi.`,
    },
    {
      kind: "choice",
      q: r`Trong câu lệnh tạo bảng HocSinh ở bài, dòng nào bảo đảm không có học sinh bỏ trống họ tên?`,
      options: [
        r`$\texttt{MaHS CHAR(6) PRIMARY KEY}$`,
        r`$\texttt{MaLop CHAR(4)}$`,
        r`$\texttt{HoTen VARCHAR(50) NOT NULL}$`,
        r`$\texttt{FOREIGN KEY (MaLop)}$`,
      ],
      answer: 2,
      explain: r`$\texttt{NOT NULL}$ đi kèm trường HoTen cấm để trống trường này.`,
    },
    {
      kind: "tf",
      q: r`Cửa hàng tạo bảng NhomHang(MaNhom khoá chính, TenNhom) và SanPham(MaSP khoá chính, TenSP, MaNhom khoá ngoài tham chiếu NhomHang). NhomHang có các nhóm N1, N2.`,
      statements: [
        {
          text: r`Có thể thêm sản phẩm thuộc nhóm N3 khi NhomHang chưa có N3.`,
          answer: false,
          explain: r`Khoá ngoài chỉ nhận giá trị đã có trong bảng NhomHang.`,
        },
        {
          text: r`Có thể có nhiều sản phẩm cùng thuộc nhóm N1.`,
          answer: true,
          explain: r`MaNhom không phải khoá chính của SanPham nên được lặp lại: một nhóm có nhiều sản phẩm.`,
        },
        {
          text: r`Khi còn sản phẩm thuộc nhóm N2, lệnh xoá nhóm N2 khỏi NhomHang (với thiết lập mặc định) bị từ chối.`,
          answer: true,
          explain: r`Xoá N2 sẽ làm các sản phẩm đó trỏ tới nhóm không tồn tại. Ràng buộc khoá ngoài ngăn điều này.`,
        },
        {
          text: r`Hai sản phẩm khác nhau có thể có cùng MaSP nếu tên khác nhau.`,
          answer: false,
          explain: r`MaSP là khoá chính nên không được trùng, dù các trường khác khác nhau.`,
        },
      ],
    },
  ],
};

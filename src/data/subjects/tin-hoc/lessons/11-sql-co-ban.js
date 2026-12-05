// Tin học 11, chủ đề 4 (chung): SQL, tạo bảng và cập nhật dữ liệu.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "SQL: tạo bảng và cập nhật dữ liệu",
  goals: [
    r`Biết SQL là ngôn ngữ để làm việc với cơ sở dữ liệu quan hệ.`,
    r`Đọc và viết được câu lệnh CREATE TABLE với kiểu dữ liệu và khoá chính.`,
    r`Dùng được INSERT, UPDATE, DELETE và dự đoán dữ liệu thay đổi thế nào.`,
  ],
  blocks: [
    { type: "heading", text: "SQL là gì?" },
    {
      type: "text",
      text: r`SQL (Structured Query Language, ngôn ngữ truy vấn có cấu trúc) là ngôn ngữ chuẩn để tạo bảng, cập nhật và truy vấn dữ liệu trong các hệ quản trị cơ sở dữ liệu quan hệ như MySQL, SQL Server, PostgreSQL, SQLite. Câu lệnh SQL thường kết thúc bằng dấu chấm phẩy; từ khoá viết hoa cho dễ đọc.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm lệnh", "Câu lệnh", "Tác dụng"],
        rows: [
          ["Định nghĩa dữ liệu", r`$\texttt{CREATE TABLE}$, $\texttt{ALTER TABLE}$, $\texttt{DROP TABLE}$`, "Tạo, sửa cấu trúc, xoá bảng"],
          ["Thao tác dữ liệu", r`$\texttt{INSERT}$, $\texttt{UPDATE}$, $\texttt{DELETE}$`, "Thêm, sửa, xoá bản ghi"],
          ["Truy vấn", r`$\texttt{SELECT}$`, "Lấy dữ liệu (bài sau)"],
        ],
      },
    },
    { type: "heading", text: "Tạo bảng" },
    {
      type: "figure",
      svg: code(`CREATE TABLE MatHang (
  MaMH CHAR(4) PRIMARY KEY,
  TenMH VARCHAR(50) NOT NULL,
  Gia INT,
  SoLuong INT
);`),
      caption: "Bảng MatHang có 4 trường, khoá chính là MaMH",
    },
    {
      type: "key",
      title: "Một số kiểu dữ liệu",
      text: r`$\texttt{INT}$: số nguyên. $\texttt{FLOAT}$, $\texttt{DECIMAL}$: số thực. $\texttt{CHAR(n)}$: xâu đúng $n$ kí tự (hợp với mã có độ dài cố định). $\texttt{VARCHAR(n)}$: xâu tối đa $n$ kí tự. $\texttt{DATE}$: ngày tháng. $\texttt{PRIMARY KEY}$ khai báo khoá chính, $\texttt{NOT NULL}$ cấm để trống.`,
    },
    { type: "heading", text: "Thêm, sửa, xoá" },
    {
      type: "figure",
      svg: code(`INSERT INTO MatHang
VALUES ('M001', 'Bút bi', 5000, 120);

UPDATE MatHang SET Gia = 6000
WHERE MaMH = 'M001';

DELETE FROM MatHang WHERE SoLuong = 0;`),
      caption: "Ba lệnh thao tác dữ liệu",
    },
    {
      type: "key",
      title: "Cẩn thận với WHERE",
      text: r`$\texttt{UPDATE}$ và $\texttt{DELETE}$ chỉ tác động lên các bản ghi thoả điều kiện $\texttt{WHERE}$. Nếu quên $\texttt{WHERE}$, lệnh tác động lên mọi bản ghi của bảng: $\texttt{DELETE FROM MatHang;}$ xoá sạch dữ liệu (bảng rỗng vẫn còn), còn $\texttt{DROP TABLE}$ mới xoá hẳn bảng.`,
    },
    {
      type: "example",
      q: r`Bảng MatHang đang có 4 bản ghi: (M001, Bút bi, 5000, 120), (M002, Vở 96 trang, 12000, 80), (M003, Thước kẻ, 7000, 0), (M004, Bút chì, 4000, 50). Chạy lần lượt hai lệnh sau. Bảng còn những gì?`,
      figure: code(`UPDATE MatHang SET Gia = Gia + 1000
WHERE Gia < 8000;
DELETE FROM MatHang WHERE SoLuong = 0;`),
      steps: [
        r`Lệnh UPDATE: các mặt hàng giá dưới 8000 là Bút bi (5000), Thước kẻ (7000), Bút chì (4000). Mỗi giá tăng 1000.`,
        r`Sau UPDATE: Bút bi 6000, Vở 12000 (giữ nguyên), Thước kẻ 8000, Bút chì 5000.`,
        r`Lệnh DELETE: xoá các mặt hàng có số lượng 0, tức Thước kẻ.`,
        r`Bảng còn 3 bản ghi: (M001, Bút bi, 6000, 120), (M002, Vở 96 trang, 12000, 80), (M004, Bút chì, 5000, 50).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Câu lệnh nào thêm mặt hàng "Tẩy" mã M005, giá 3000, số lượng 40 vào bảng MatHang?`,
      options: [
        r`$\texttt{UPDATE MatHang SET ("M005", "Tay", 3000, 40);}$`,
        r`$\texttt{ADD MatHang ("M005", "Tay", 3000, 40);}$`,
        r`$\texttt{CREATE MatHang VALUES ("M005", "Tay", 3000, 40);}$`,
        r`$\texttt{INSERT INTO MatHang VALUES ("M005", "Tay", 3000, 40);}$`,
      ],
      answer: 3,
      explain: r`Thêm bản ghi dùng $\texttt{INSERT INTO}$ tên bảng $\texttt{VALUES (...)}$, các giá trị theo đúng thứ tự các trường khi tạo bảng.`,
    },
    {
      kind: "choice",
      q: r`Với bảng MatHang trong ví dụ (sau khi đã chạy hai lệnh), chạy thêm $\texttt{INSERT INTO MatHang VALUES ("M002", "Tay", 3000, 10);}$ thì sao?`,
      options: [
        r`Bị từ chối vì trùng giá trị khoá chính M002`,
        r`Bản ghi Vở 96 trang bị thay bằng Tẩy`,
        r`Bảng có thêm một bản ghi, tổng cộng 4 bản ghi`,
        r`Bảng bị xoá hết dữ liệu`,
      ],
      answer: 0,
      explain: r`MaMH là khoá chính nên không được trùng. Đã có M002, hệ quản trị từ chối lệnh thêm và bảng giữ nguyên.`,
    },
    {
      kind: "choice",
      q: r`Bạn Nam muốn đặt số lượng của mặt hàng M004 về 0 nhưng gõ thiếu: $\texttt{UPDATE MatHang SET SoLuong = 0;}$ Điều gì xảy ra?`,
      options: [
        r`Chỉ M004 bị đổi`,
        r`Lệnh báo lỗi cú pháp vì thiếu WHERE`,
        r`Mọi mặt hàng trong bảng đều có số lượng 0`,
        r`Bảng MatHang bị xoá`,
      ],
      answer: 2,
      explain: r`Không có $\texttt{WHERE}$ thì $\texttt{UPDATE}$ áp dụng cho mọi bản ghi. Lệnh vẫn hợp lệ nên không báo lỗi. Vì vậy cần kiểm tra kĩ điều kiện trước khi chạy và sao lưu thường xuyên.`,
    },
    {
      kind: "tf",
      q: r`Xét câu lệnh tạo bảng MatHang trong bài.`,
      statements: [
        {
          text: r`Có thể thêm một mặt hàng mà bỏ trống tên (TenMH là NULL).`,
          answer: false,
          explain: r`TenMH được khai báo $\texttt{NOT NULL}$ nên không được để trống.`,
        },
        {
          text: r`Trường Gia có kiểu số nguyên.`,
          answer: true,
          explain: r`Gia được khai báo $\texttt{INT}$, tức số nguyên.`,
        },
        {
          text: r`$\texttt{CHAR(4)}$ hợp với mã mặt hàng vì mọi mã đều dài đúng 4 kí tự như M001.`,
          answer: true,
          explain: r`$\texttt{CHAR(n)}$ dành cho xâu có độ dài cố định, như các mã có định dạng thống nhất.`,
        },
        {
          text: r`$\texttt{DELETE FROM MatHang;}$ xoá cả cấu trúc bảng khỏi cơ sở dữ liệu.`,
          answer: false,
          explain: r`$\texttt{DELETE}$ chỉ xoá bản ghi; bảng rỗng vẫn còn với đủ các trường. Muốn xoá hẳn bảng phải dùng $\texttt{DROP TABLE MatHang;}$.`,
        },
      ],
    },
  ],
};

// Tin học 11, chủ đề 6 (Tin học ứng dụng): Cập nhật và truy xuất dữ liệu các bảng.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Cập nhật và truy xuất dữ liệu các bảng",
  goals: [
    r`Thêm, sửa, xoá bản ghi trong lưới dữ liệu của phần mềm và bằng lệnh SQL.`,
    r`Lọc, sắp xếp, tìm kiếm dữ liệu bằng giao diện và bằng SELECT.`,
    r`Dự đoán đúng dữ liệu sau một chuỗi lệnh cập nhật.`,
  ],
  blocks: [
    { type: "heading", text: "Cập nhật trong lưới dữ liệu" },
    {
      type: "text",
      text: r`Trong phần mềm giao diện (như HeidiSQL), mở thẻ Dữ liệu của bảng: dữ liệu hiện thành lưới giống bảng tính. Thêm dòng mới để nhập bản ghi, bấm đúp vào ô để sửa, chọn dòng và xoá để xoá bản ghi. Khi lưu, phần mềm gửi lệnh INSERT, UPDATE, DELETE tương ứng tới máy chủ, và máy chủ vẫn kiểm tra mọi ràng buộc.`,
    },
    { type: "heading", text: "Truy xuất dữ liệu" },
    {
      type: "list",
      items: [
        r`Bấm vào tên cột để sắp xếp tăng hoặc giảm dần (tương ứng ORDER BY).`,
        r`Gõ điều kiện vào ô lọc để chỉ xem các bản ghi cần thiết (tương ứng WHERE).`,
        r`Với yêu cầu phức tạp, ví dụ ghép nhiều bảng, viết câu SELECT trong cửa sổ truy vấn.`,
      ],
    },
    {
      type: "key",
      title: "Thói quen an toàn",
      text: r`Trước khi chạy UPDATE hay DELETE có điều kiện, hãy chạy SELECT với đúng điều kiện đó để xem những bản ghi nào sẽ bị tác động. Sao lưu trước khi sửa hàng loạt.`,
    },
    {
      type: "example",
      q: r`Bảng Sach có 4 bản ghi (MaSach, TenSach, SoLuong): (S01, Toán vui, 4), (S02, Tin học 11, 0), (S03, Truyện Kiều, 2), (S04, Atlat, 0). Chạy lần lượt hai lệnh sau. Bảng còn những gì?`,
      figure: code(`UPDATE Sach SET SoLuong = SoLuong - 1
WHERE MaSach = 'S01';
DELETE FROM Sach
WHERE SoLuong = 0 AND MaSach <> 'S02';`),
      steps: [
        r`Lệnh UPDATE chỉ tác động S01: số lượng từ 4 thành 3.`,
        r`Lệnh DELETE xoá bản ghi có số lượng 0 và mã khác S02 ($\texttt{<>}$ nghĩa là khác).`,
        r`S02 có số lượng 0 nhưng mã là S02 nên được giữ. S04 có số lượng 0, mã khác S02: bị xoá.`,
        r`Bảng còn: (S01, Toán vui, 3), (S02, Tin học 11, 0), (S03, Truyện Kiều, 2).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong lưới dữ liệu, bạn bấm vào tiêu đề cột SoLuong để xếp từ lớn đến nhỏ. Thao tác này tương ứng với phần nào của câu SQL?`,
      options: [r`$\texttt{WHERE SoLuong > 0}$`, r`$\texttt{ORDER BY SoLuong DESC}$`, r`$\texttt{DELETE FROM}$`, r`$\texttt{INSERT INTO}$`],
      answer: 1,
      explain: r`Sắp xếp giảm dần theo một cột là $\texttt{ORDER BY}$ cột đó kèm $\texttt{DESC}$.`,
    },
    {
      kind: "choice",
      q: r`Trước khi chạy $\texttt{DELETE FROM Sach WHERE NamXB < 2000;}$ nên chạy câu lệnh nào để kiểm tra?`,
      options: [
        r`$\texttt{DROP TABLE Sach;}$`,
        r`$\texttt{UPDATE Sach SET NamXB = 2000;}$`,
        r`$\texttt{SELECT * FROM Sach WHERE NamXB < 2000;}$`,
        r`$\texttt{DELETE FROM Sach;}$`,
      ],
      answer: 2,
      explain: r`SELECT với cùng điều kiện cho thấy đúng những bản ghi sẽ bị xoá, mà không thay đổi dữ liệu.`,
    },
    {
      kind: "tf",
      q: r`Bảng Diem(MaHS, MaMon, Diem) có khoá chính (MaHS, MaMon) và đang có 3 bản ghi: (HS01, TIN, 7.0), (HS01, TOAN, 8.0), (HS02, TIN, 5.5).`,
      statements: [
        {
          text: r`Sau lệnh $\texttt{UPDATE Diem SET Diem = Diem + 0.5 WHERE MaMon = "TIN";}$ điểm Tin của HS02 là 6.0.`,
          answer: true,
          explain: r`Hai bản ghi môn TIN đều được cộng 0.5: HS01 thành 7.5, HS02 thành 6.0.`,
        },
        {
          text: r`Lệnh $\texttt{DELETE FROM Diem WHERE MaHS = "HS01";}$ xoá đúng một bản ghi.`,
          answer: false,
          explain: r`HS01 có hai bản ghi (TIN và TOAN), cả hai thoả điều kiện nên bị xoá: 2 bản ghi.`,
        },
        {
          text: r`Sửa trực tiếp một ô trong lưới dữ liệu vẫn bị máy chủ kiểm tra ràng buộc như khi chạy lệnh UPDATE.`,
          answer: true,
          explain: r`Lưới dữ liệu chỉ là giao diện; phần mềm gửi lệnh UPDATE tới máy chủ, và máy chủ kiểm tra ràng buộc.`,
        },
        {
          text: r`Có thể thêm bản ghi (HS02, TOAN, 9.0) mà không vi phạm khoá chính.`,
          answer: true,
          explain: r`Cặp (HS02, TOAN) chưa có trong bảng nên không trùng khoá chính.`,
        },
      ],
    },
  ],
};

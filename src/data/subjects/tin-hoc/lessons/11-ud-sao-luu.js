// Tin học 11, chủ đề 6 (Tin học ứng dụng): Sao lưu và phục hồi dữ liệu.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Sao lưu và phục hồi dữ liệu",
  goals: [
    r`Hiểu vì sao phải sao lưu cơ sở dữ liệu và nên sao lưu khi nào, cất ở đâu.`,
    r`Xuất được CSDL ra tệp sao lưu (tệp .sql) và phục hồi từ tệp đó.`,
    r`Biết dữ liệu sau khi phục hồi là dữ liệu ở thời điểm sao lưu.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải sao lưu?" },
    {
      type: "text",
      text: r`Dữ liệu có thể mất vì ổ cứng hỏng, xoá nhầm, sửa nhầm hàng loạt, mã độc tống tiền, cháy nổ. Bản sao lưu là bản sao của CSDL ở một thời điểm, cất riêng, để khi có sự cố thì phục hồi CSDL về đúng trạng thái lúc sao lưu.`,
    },
    {
      type: "key",
      title: "Nguyên tắc sao lưu",
      text: r`Sao lưu định kì (hằng ngày hoặc hằng tuần tuỳ mức độ thay đổi) và trước mỗi lần sửa lớn. Giữ nhiều bản ở các thời điểm khác nhau. Cất bản sao ở thiết bị khác, nơi khác (ổ cứng ngoài, dịch vụ lưu trữ trực tuyến), không để chung ổ với dữ liệu gốc. Thỉnh thoảng thử phục hồi để chắc bản sao dùng được.`,
    },
    { type: "heading", text: "Sao lưu thành tệp SQL" },
    {
      type: "text",
      text: r`Trong HeidiSQL, chức năng xuất CSDL thành câu lệnh SQL (export database as SQL) tạo ra một tệp văn bản .sql chứa các lệnh CREATE TABLE và INSERT. Chạy lại tệp này trên máy chủ sẽ tạo lại các bảng và dữ liệu y như lúc xuất. Với MySQL, công cụ dòng lệnh mysqldump cũng làm việc tương tự.`,
    },
    {
      type: "figure",
      svg: code(`-- Trích một tệp sao lưu ThuVien.sql
CREATE TABLE Sach (
  MaSach CHAR(5) PRIMARY KEY,
  TenSach VARCHAR(100),
  SoLuong INT
);
INSERT INTO Sach VALUES
  ('S0001', 'Toán vui', 4),
  ('S0002', 'Tin học 11', 3);`),
      caption: "Tệp sao lưu là các câu lệnh SQL tạo lại bảng và dữ liệu",
    },
    {
      type: "list",
      items: [
        r`Phục hồi: kết nối máy chủ, chọn chạy tệp SQL (hoặc mở tệp trong cửa sổ truy vấn và chạy), các bảng và dữ liệu được tạo lại.`,
        r`Dữ liệu thêm hoặc sửa sau thời điểm sao lưu không có trong bản sao, nên sẽ mất nếu không còn bản nào mới hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Thư viện sao lưu CSDL lúc 17 giờ mỗi ngày. Thứ Tư lúc 10 giờ, thủ thư lỡ xoá toàn bộ bảng MuonTra. Từ 8 giờ đến 10 giờ sáng thứ Tư có 12 lượt mượn mới được ghi. Phục hồi thế nào và mất gì?`,
      steps: [
        r`Bản sao gần nhất trước sự cố là bản 17 giờ thứ Ba.`,
        r`Phục hồi bảng MuonTra từ bản này: có lại mọi lượt mượn đến 17 giờ thứ Ba.`,
        r`12 lượt mượn từ 8 giờ đến 10 giờ thứ Tư chưa có trong bản sao, phải nhập lại từ phiếu giấy hoặc nguồn khác.`,
        r`Bài học: dữ liệu thay đổi nhiều trong ngày thì nên sao lưu dày hơn, và sao lưu trước các thao tác xoá, sửa lớn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cất bản sao lưu ở đâu là an toàn nhất?`,
      options: [
        r`Cùng thư mục với dữ liệu gốc trên máy chủ`,
        r`Trên một ổ cứng ngoài cất ở phòng khác, kèm một bản trên dịch vụ lưu trữ trực tuyến`,
        r`Trong thùng rác của máy tính`,
        r`Chỉ trong bộ nhớ RAM của máy chủ`,
      ],
      answer: 1,
      explain: r`Bản sao phải tách khỏi dữ liệu gốc để không cùng bị hỏng một lúc. Nhiều bản ở nhiều nơi càng an toàn. RAM mất dữ liệu khi tắt máy.`,
    },
    {
      kind: "choice",
      q: r`Tệp sao lưu .sql xuất từ HeidiSQL chứa gì?`,
      options: [
        r`Ảnh chụp màn hình các bảng`,
        r`Mã nguồn của phần mềm MySQL`,
        r`Mật khẩu của mọi người dùng ở dạng đọc được`,
        r`Các câu lệnh SQL như CREATE TABLE và INSERT để tạo lại bảng và dữ liệu`,
      ],
      answer: 3,
      explain: r`Tệp .sql là văn bản gồm các câu lệnh; chạy lại chúng sẽ dựng lại CSDL như lúc sao lưu.`,
    },
    {
      kind: "tf",
      q: r`Câu lạc bộ sao lưu CSDL thành viên mỗi Chủ nhật. Thứ Năm, máy chủ hỏng ổ cứng; bản sao lưu nằm trên Google Drive của câu lạc bộ.`,
      statements: [
        {
          text: r`Câu lạc bộ phục hồi được dữ liệu đến thời điểm sao lưu Chủ nhật.`,
          answer: true,
          explain: r`Bản sao nằm ở nơi khác (Google Drive) nên không bị mất cùng ổ cứng.`,
        },
        {
          text: r`Thành viên đăng kí vào thứ Ba cũng tự động có trong dữ liệu phục hồi.`,
          answer: false,
          explain: r`Bản sao chỉ chứa dữ liệu đến Chủ nhật. Dữ liệu từ thứ Hai đến thứ Năm phải nhập lại.`,
        },
        {
          text: r`Nên thỉnh thoảng thử phục hồi từ bản sao lưu để chắc bản sao còn dùng được.`,
          answer: true,
          explain: r`Bản sao hỏng hoặc thiếu chỉ bị phát hiện khi phục hồi. Thử trước giúp tránh bất ngờ lúc có sự cố thật.`,
        },
        {
          text: r`Có bản sao lưu rồi thì không cần đặt mật khẩu cho máy chủ CSDL nữa.`,
          answer: false,
          explain: r`Sao lưu giúp chống mất dữ liệu, còn mật khẩu và phân quyền giúp chống truy cập trái phép. Hai việc bổ sung cho nhau.`,
        },
      ],
    },
  ],
};

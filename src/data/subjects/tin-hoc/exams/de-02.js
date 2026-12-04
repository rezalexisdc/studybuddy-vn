// Đề luyện thi tốt nghiệp THPT môn Tin học, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Phần II: câu 1, 2 là phần chung; câu 3, 4 là phần riêng định hướng Tin học ứng dụng (xem NOTES.md).
import { code } from "../code.js";
const r = String.raw;

export default {
  part1: [
    {
      q: r`Hệ thống nào sau đây là một ứng dụng của trí tuệ nhân tạo?`,
      options: [
        r`Máy tính bỏ túi cộng hai số`,
        r`Phần mềm nhận dạng chữ viết tay để chuyển thành văn bản`,
        r`Đèn giao thông đổi màu theo chu kì cố định 30 giây`,
        r`Ổ cứng lưu 1 000 tấm ảnh`,
      ],
      answer: 1,
      explain: r`Nhận dạng chữ viết tay đòi hỏi máy học từ rất nhiều mẫu chữ rồi tự nhận ra chữ mới chưa từng gặp: đó là khả năng học và nhận thức của trí tuệ nhân tạo. Các phương án còn lại chỉ tính toán, lưu trữ hoặc chạy theo kịch bản cố định.`,
    },
    {
      q: r`Dùng trí tuệ nhân tạo ghép khuôn mặt và giọng nói của một người vào đoạn video họ không hề tham gia (deepfake) để lừa đảo là ví dụ về`,
      options: [
        r`lợi ích của AI trong giáo dục`,
        r`AI thay thế hoàn toàn con người`,
        r`AI tự có ý thức`,
        r`mặt trái của AI: bị lợi dụng để tạo thông tin giả`,
      ],
      answer: 3,
      explain: r`AI tạo sinh có thể làm ra hình ảnh, giọng nói giả rất giống thật. Kẻ xấu lợi dụng điều đó để lừa đảo, bôi nhọ. Đây là một nguy cơ cần cảnh giác khi AI phát triển.`,
    },
    {
      q: r`Chức năng chính của điểm truy cập không dây (access point) là`,
      options: [
        r`phát sóng Wi-Fi để thiết bị không dây kết nối vào mạng`,
        r`lưu trữ trang web`,
        r`đổi tên miền thành địa chỉ IP`,
        r`diệt virus cho các máy trong mạng`,
      ],
      answer: 0,
      explain: r`Access point là cầu nối giữa các thiết bị không dây (điện thoại, laptop) và mạng có dây: nó phát sóng Wi-Fi và chuyển dữ liệu giữa hai phía.`,
    },
    {
      q: r`Trong bộ giao thức TCP/IP, giao thức TCP đảm nhận việc nào sau đây?`,
      options: [
        r`Đặt tên miền cho trang web`,
        r`Quy định hình dạng đầu cắm cáp mạng`,
        r`Chia dữ liệu thành các gói, bảo đảm bên nhận có đủ các gói và ghép lại đúng thứ tự`,
        r`Phát sóng Wi-Fi`,
      ],
      answer: 2,
      explain: r`TCP chia dữ liệu thành các gói có đánh số, kiểm tra gói nào thất lạc hay lỗi thì yêu cầu gửi lại, rồi ghép lại đúng thứ tự. Giao thức IP lo việc đánh địa chỉ và tìm đường cho từng gói.`,
    },
    {
      q: r`Cô giáo chia sẻ thư mục "DeCuong" trong mạng của trường cho cả lớp với quyền chỉ đọc (Read). Học sinh làm được việc nào sau đây?`,
      options: [
        r`Xoá tệp trong thư mục`,
        r`Sửa nội dung tệp rồi lưu đè lên tệp gốc`,
        r`Thêm tệp mới vào thư mục`,
        r`Mở xem và sao chép tệp về máy mình`,
      ],
      answer: 3,
      explain: r`Quyền chỉ đọc cho phép mở xem và sao chép tệp về máy. Muốn sửa, xoá hay thêm tệp trong thư mục chia sẻ thì cần quyền đọc và ghi (Read/Write).`,
    },
    {
      q: r`Thiết bị nào biến đổi tín hiệu giữa mạng trong nhà và đường truyền của nhà cung cấp dịch vụ Internet (cáp quang, cáp đồng trục, đường dây điện thoại)?`,
      options: [r`Modem`, r`Switch`, r`Hub`, r`Máy in mạng`],
      answer: 0,
      explain: r`Modem điều chế và giải điều chế tín hiệu để dữ liệu số của máy tính truyền được trên đường truyền của nhà mạng và ngược lại. Thiết bị nhà mạng lắp cho gia đình thường gộp cả modem, router và điểm phát Wi-Fi.`,
    },
    {
      q: r`Một bạn tải bản "bẻ khoá" của một phần mềm thương mại để dùng mà không trả tiền. Hành vi này`,
      options: [
        r`hợp pháp nếu chỉ dùng để học`,
        r`hợp pháp vì phần mềm đã có sẵn trên mạng`,
        r`vi phạm bản quyền phần mềm`,
        r`chỉ vi phạm khi đem bán lại cho người khác`,
      ],
      answer: 2,
      explain: r`Phần mềm thương mại được pháp luật về sở hữu trí tuệ bảo hộ. Dùng bản bẻ khoá khi chưa được phép là vi phạm bản quyền, dù không nhằm kiếm tiền. Bản bẻ khoá còn hay kèm phần mềm độc hại.`,
    },
    {
      q: r`Trong một tệp HTML, nội dung hiển thị trong cửa sổ trình duyệt (văn bản, hình ảnh, bảng...) được đặt trong phần tử nào?`,
      options: [r`$\texttt{<head>}$`, r`$\texttt{<body>}$`, r`$\texttt{<title>}$`, r`$\texttt{<meta>}$`],
      answer: 1,
      explain: r`$\texttt{<body>}$ chứa toàn bộ nội dung hiển thị của trang. $\texttt{<head>}$ chứa thông tin về trang như tiêu đề trên thẻ trình duyệt, bảng mã kí tự, liên kết đến tệp CSS.`,
    },
    {
      q: r`Trong thẻ $\texttt{<img src="truong.jpg" alt="Cong truong">}$, thuộc tính $\texttt{alt}$ dùng để`,
      options: [
        r`đặt chiều rộng của ảnh`,
        r`chỉ ra tệp ảnh cần hiển thị`,
        r`cung cấp đoạn chữ thay thế khi ảnh không tải được hoặc cho trình đọc màn hình`,
        r`tạo liên kết khi bấm vào ảnh`,
      ],
      answer: 2,
      explain: r`$\texttt{alt}$ là văn bản thay thế: trình duyệt hiện nó khi không tải được ảnh, và trình đọc màn hình đọc nó cho người khiếm thị. Tệp ảnh được chỉ ra bằng $\texttt{src}$.`,
    },
    {
      q: r`Trình duyệt hiển thị đoạn mã sau như thế nào?`,
      figure: code(`<p>Học <b>Tin</b><br>thật vui</p>`),
      options: [
        r`Một dòng: "Học Tin thật vui", cả dòng in đậm`,
        r`Hai dòng: dòng trên là "Học Tin" với chữ "Tin" in đậm, dòng dưới là "thật vui"`,
        r`Ba dòng: "Học", "Tin", "thật vui"`,
        r`Một dòng: "Học Tin thật vui", chữ "Tin" in nghiêng`,
      ],
      answer: 1,
      steps: [
        r`Thẻ $\texttt{<b>}$ in đậm phần nằm giữa thẻ mở và thẻ đóng của nó: chỉ chữ "Tin".`,
        r`$\texttt{<b>}$ là thẻ nội tuyến nên không làm xuống dòng: "Học Tin" nằm trên cùng một dòng.`,
        r`Thẻ $\texttt{<br>}$ ngắt dòng tại chỗ nó đứng, nên "thật vui" xuống dòng mới.`,
        r`Kết quả: hai dòng, "Học Tin" (chữ "Tin" đậm) và "thật vui".`,
      ],
    },
    {
      q: r`Thư mục gốc của một website chứa tệp index.html và thư mục con bai. Trong thư mục bai có tệp b1.html. Trong tệp b1.html, liên kết trở về index.html viết đúng là`,
      options: [
        r`$\texttt{<a href="index.html">}$`,
        r`$\texttt{<a href="bai/index.html">}$`,
        r`$\texttt{<a href="./index.html">}$`,
        r`$\texttt{<a href="../index.html">}$`,
      ],
      answer: 3,
      steps: [
        r`Đường dẫn tương đối được tính từ thư mục chứa tệp đang viết liên kết. Tệp b1.html nằm trong thư mục bai.`,
        r`$\texttt{index.html}$ hay $\texttt{./index.html}$ đều chỉ tệp index.html nằm ngay trong thư mục bai: không có tệp đó.`,
        r`Kí hiệu $\texttt{../}$ nghĩa là đi lên thư mục cha. Thư mục cha của bai chính là thư mục gốc.`,
        r`Vậy đường dẫn đúng là $\texttt{../index.html}$.`,
      ],
    },
    {
      q: r`Trong biểu mẫu khảo sát, mục "Sở thích" cho phép chọn nhiều giá trị cùng lúc (đọc sách, bóng đá, âm nhạc...). Nên dùng phần tử nào?`,
      options: [
        r`$\texttt{<input type="checkbox">}$`,
        r`$\texttt{<input type="radio">}$`,
        r`$\texttt{<input type="submit">}$`,
        r`$\texttt{<input type="password">}$`,
      ],
      answer: 0,
      explain: r`Mỗi ô $\texttt{checkbox}$ được đánh dấu hay bỏ đánh dấu độc lập, nên chọn được nhiều giá trị. Nút $\texttt{radio}$ cùng nhóm chỉ cho chọn một.`,
    },
    {
      q: r`Một website có 20 trang cần dùng chung một kiểu trình bày và sau này dễ sửa đồng loạt. Cách đưa CSS vào trang nào phù hợp nhất?`,
      options: [
        r`Viết CSS trong một tệp riêng rồi liên kết từ mọi trang bằng thẻ $\texttt{<link>}$`,
        r`Viết thuộc tính $\texttt{style}$ cho từng thẻ ở từng trang`,
        r`Chép cùng một thẻ $\texttt{<style>}$ vào phần đầu của từng trang`,
        r`Viết CSS trong phần chú thích của HTML`,
      ],
      answer: 0,
      explain: r`Với tệp CSS ngoài, 20 trang cùng liên kết đến một tệp. Sửa tệp đó một lần là cả website đổi theo. Hai cách còn lại buộc phải sửa ở từng trang, còn chú thích HTML thì trình duyệt bỏ qua.`,
    },
    {
      q: r`Quy tắc CSS $\texttt{h1, h2 \{ color: red; \}}$ có nghĩa là`,
      options: [
        r`chỉ thẻ h2 nằm trong thẻ h1 có chữ màu đỏ`,
        r`chỉ thẻ h1 đứng ngay trước thẻ h2 có chữ màu đỏ`,
        r`mọi thẻ h1 và mọi thẻ h2 đều có chữ màu đỏ`,
        r`thẻ h1 màu đỏ, thẻ h2 giữ màu mặc định`,
      ],
      answer: 2,
      explain: r`Dấu phẩy dùng để nhóm các bộ chọn: quy tắc áp dụng cho từng bộ chọn trong nhóm. Bộ chọn "h2 nằm trong h1" viết bằng dấu cách: $\texttt{h1 h2}$.`,
    },
    {
      q: r`Mã màu $\texttt{\#FF0000}$ trong CSS là màu gì?`,
      options: [r`Xanh lá`, r`Đỏ`, r`Xanh dương`, r`Trắng`],
      answer: 1,
      steps: [
        r`Mã màu dạng $\texttt{\#RRGGBB}$ gồm ba cặp chữ số hệ mười sáu: đỏ (R), xanh lá (G), xanh dương (B). Mỗi cặp nhận giá trị từ 00 đến FF, tức từ 0 đến 255.`,
        r`Ở đây R = FF (255, mức cao nhất), G = 00, B = 00.`,
        r`Chỉ có thành phần đỏ ở mức cao nhất, nên đây là màu đỏ.`,
      ],
    },
    {
      q: r`Một khối $\texttt{<div>}$ được định dạng như sau (kiểu tính kích thước mặc định của CSS). Bề rộng toàn bộ của khối, tính cả vùng đệm và đường viền, là bao nhiêu?`,
      figure: code(`div {
  width: 200px;
  padding: 10px;
  border: 5px solid gray;
}`),
      options: [r`200px`, r`215px`, r`220px`, r`230px`],
      answer: 3,
      steps: [
        r`Theo mặc định, $\texttt{width}$ là bề rộng của phần nội dung: 200px.`,
        r`Vùng đệm (padding) có ở cả bên trái và bên phải: $2 \cdot 10 = 20$px.`,
        r`Đường viền (border) cũng có ở cả hai bên: $2 \cdot 5 = 10$px.`,
        r`Bề rộng toàn bộ: $200 + 20 + 10 = 230$px.`,
      ],
    },
    {
      q: r`Việc nào sau đây thuộc nghề sửa chữa và bảo trì máy tính?`,
      options: [
        r`Thiết kế giao diện cho ứng dụng di động`,
        r`Viết chương trình quản lí bán hàng`,
        r`Biên tập video quảng cáo`,
        r`Kiểm tra, tìm nguyên nhân và thay linh kiện hỏng, cài lại hệ điều hành cho máy tính`,
      ],
      answer: 3,
      explain: r`Người làm dịch vụ sửa chữa, bảo trì máy tính chẩn đoán lỗi phần cứng và phần mềm, thay thế linh kiện, cài đặt hệ điều hành và phần mềm, vệ sinh và bảo dưỡng máy định kì.`,
    },
    {
      q: r`Bảng Lop có khoá chính là MaLop. Bảng HocSinh có trường MaLop để cho biết mỗi học sinh thuộc lớp nào. Trường MaLop trong bảng HocSinh được gọi là`,
      options: [r`khoá chính`, r`khoá ngoài`, r`trường tự động tăng`, r`chỉ mục toàn văn`],
      answer: 1,
      explain: r`Trường của một bảng tham chiếu đến khoá chính của bảng khác là khoá ngoài. Nó tạo liên kết giữa hai bảng: từ một học sinh tìm được lớp của học sinh đó.`,
    },
    {
      q: r`Cho bảng DiemThi như dưới đây. Dòng đầu tiên trong kết quả của câu truy vấn sau là học sinh nào?`,
      table: {
        head: ["SBD", "HoTen", "Toan"],
        rows: [
          ["A01", "Lan", "7.5"],
          ["A02", "Minh", "9.0"],
          ["A03", "Nga", "8.0"],
          ["A04", "Phúc", "9.5"],
        ],
      },
      figure: code(`SELECT HoTen
FROM DiemThi
WHERE Toan < 9.5
ORDER BY Toan DESC;`),
      options: [r`Minh`, r`Phúc`, r`Lan`, r`Nga`],
      answer: 0,
      steps: [
        r`$\texttt{WHERE Toan < 9.5}$ loại Phúc, vì 9.5 không nhỏ hơn 9.5. Còn lại Lan (7.5), Minh (9.0), Nga (8.0).`,
        r`$\texttt{ORDER BY Toan DESC}$ sắp xếp theo điểm giảm dần: Minh (9.0), Nga (8.0), Lan (7.5).`,
        r`Dòng đầu tiên là Minh.`,
      ],
    },
    {
      q: r`Câu lệnh SQL nào dùng để thêm một bản ghi mới vào bảng?`,
      options: [r`$\texttt{SELECT}$`, r`$\texttt{UPDATE}$`, r`$\texttt{INSERT INTO}$`, r`$\texttt{CREATE TABLE}$`],
      answer: 2,
      explain: r`$\texttt{INSERT INTO ... VALUES ...}$ thêm bản ghi mới. $\texttt{UPDATE}$ sửa bản ghi đã có, $\texttt{SELECT}$ truy vấn dữ liệu, $\texttt{CREATE TABLE}$ tạo bảng mới.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về bộ nhớ RAM?`,
      options: [
        r`Dữ liệu trong RAM vẫn còn nguyên sau khi tắt máy`,
        r`RAM là bộ nhớ trong, dữ liệu trong RAM mất đi khi tắt máy`,
        r`RAM chỉ cho đọc, không ghi được`,
        r`RAM là thiết bị lưu trữ lâu dài có dung lượng lớn nhất trong máy tính`,
      ],
      answer: 1,
      explain: r`RAM là bộ nhớ truy cập ngẫu nhiên, vừa đọc vừa ghi được, chứa chương trình và dữ liệu đang được xử lí. Khi mất điện, dữ liệu trong RAM bị xoá. Lưu trữ lâu dài là việc của ổ cứng, ổ SSD.`,
    },
    {
      q: r`Chương trình Python sau in ra kết quả nào?`,
      figure: code(`a = [3, 8, 5]
a.append(2)
print(len(a), a[1])`),
      options: [r`4 8`, r`4 3`, r`3 8`, r`3 5`],
      answer: 0,
      steps: [
        r`Dòng 1: $\texttt{a}$ là danh sách $\texttt{[3, 8, 5]}$.`,
        r`Dòng 2: $\texttt{append(2)}$ thêm số 2 vào cuối, $\texttt{a}$ thành $\texttt{[3, 8, 5, 2]}$.`,
        r`$\texttt{len(a)}$ là số phần tử: 4.`,
        r`Chỉ số của danh sách bắt đầu từ 0, nên $\texttt{a[1]}$ là phần tử thứ hai: 8.`,
        r`Chương trình in ra: 4 8.`,
      ],
    },
    {
      q: r`Chương trình Python sau in ra giá trị nào?`,
      figure: code(`n = 20
d = 0
while n > 1:
    n = n // 2
    d = d + 1
print(d)`),
      options: [r`3`, r`5`, r`4`, r`10`],
      answer: 2,
      steps: [
        r`Ban đầu $n = 20$, $d = 0$. Vòng lặp chạy khi $n > 1$; mỗi lần chia đôi $n$ (lấy phần nguyên) và tăng $d$ thêm 1.`,
        r`Lần 1: $n = 20 \div 2 = 10$, $d = 1$.`,
        r`Lần 2: $n = 5$, $d = 2$.`,
        r`Lần 3: $n = 5 \div 2$ lấy phần nguyên là 2, $d = 3$.`,
        r`Lần 4: $n = 1$, $d = 4$. Lúc này $n > 1$ sai nên vòng lặp dừng.`,
        r`Chương trình in ra 4.`,
      ],
    },
    {
      q: r`Một thẻ nhớ còn trống 2 GB. Mỗi tấm ảnh chiếm 4 MB. Thẻ chứa thêm được nhiều nhất bao nhiêu tấm ảnh như vậy?`,
      options: [r`500`, r`1 024`, r`256`, r`512`],
      answer: 3,
      steps: [
        r`Đổi đơn vị: $1$ GB $= 1024$ MB, nên $2$ GB $= 2048$ MB.`,
        r`Số ảnh chứa được: $2048 \div 4 = 512$.`,
        r`Thẻ chứa thêm được nhiều nhất 512 tấm ảnh.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Cho đoạn mã HTML của một biểu mẫu đăng kí câu lạc bộ.`,
      figure: code(`<form>
  <input type="text" name="ten" required>
  <input type="radio" name="khoi"> Khối 10
  <input type="radio" name="khoi"> Khối 11
  <input type="checkbox" name="clb"> Tin học
  <input type="checkbox" name="clb"> Cờ vua
  <input type="submit" value="Đăng kí">
</form>`),
      statements: [
        {
          text: r`Người dùng có thể đánh dấu cả hai ô "Tin học" và "Cờ vua" cùng lúc.`,
          answer: true,
          explain: r`Hai ô ở dòng 5 và 6 có kiểu $\texttt{checkbox}$. Mỗi ô đánh dấu độc lập với ô kia, nên chọn được cả hai.`,
        },
        {
          text: r`Người dùng có thể chọn cả "Khối 10" và "Khối 11" cùng lúc.`,
          answer: false,
          explain: r`Hai nút $\texttt{radio}$ ở dòng 3 và 4 có cùng $\texttt{name="khoi"}$ nên thuộc một nhóm. Trong một nhóm chỉ chọn được một nút: chọn nút này thì nút kia tự bỏ chọn.`,
        },
        {
          text: r`Nếu sửa $\texttt{name}$ của nút radio ở dòng 4 thành $\texttt{"lop"}$ thì người dùng vẫn chỉ chọn được một trong hai nút radio.`,
          answer: false,
          steps: [
            r`Trình duyệt gom các nút radio thành nhóm theo giá trị của thuộc tính $\texttt{name}$.`,
            r`Sau khi sửa, nút ở dòng 3 có $\texttt{name="khoi"}$, nút ở dòng 4 có $\texttt{name="lop"}$: chúng thuộc hai nhóm khác nhau.`,
            r`Mỗi nhóm chỉ có một nút, nên hai nút không còn loại trừ nhau: chọn được cả hai. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu để trống ô nhập ở dòng 2 rồi bấm nút "Đăng kí", trình duyệt không gửi biểu mẫu mà nhắc người dùng điền ô đó.`,
          answer: true,
          explain: r`Thuộc tính $\texttt{required}$ đánh dấu ô bắt buộc nhập. Khi bấm nút gửi mà ô còn trống, trình duyệt chặn việc gửi và hiện lời nhắc.`,
        },
      ],
    },
    {
      q: r`Căng tin trường quản lí hàng bán bằng bảng SanPham như dưới đây (Gia tính bằng đồng, Ton là số lượng còn trong kho). Xét bốn câu lệnh SQL được đánh số trong khung. Mỗi phát biểu xét một câu lệnh chạy riêng trên bảng dữ liệu ban đầu.`,
      table: {
        head: ["MaSP", "TenSP", "Loai", "Gia", "Ton"],
        rows: [
          ["SP01", "Vở kẻ ngang", "Vở", "12000", "40"],
          ["SP02", "Bút bi xanh", "Bút", "5000", "120"],
          ["SP03", "Bút chì 2B", "Bút", "4000", "0"],
          ["SP04", "Thước 20 cm", "Dụng cụ", "8000", "15"],
          ["SP05", "Vở ô li", "Vở", "15000", "25"],
        ],
      },
      figure: code(`-- Lệnh 1
SELECT TenSP FROM SanPham
WHERE Loai = 'Bút' AND Ton > 0;
-- Lệnh 2
SELECT TenSP, Gia FROM SanPham
ORDER BY Gia DESC;
-- Lệnh 3
UPDATE SanPham SET Gia = Gia + 1000
WHERE Loai = 'Vở';
-- Lệnh 4
DELETE FROM SanPham WHERE Ton = 0;`),
      statements: [
        {
          text: r`Sau khi chạy lệnh 3, giá của "Bút bi xanh" là 6000.`,
          answer: false,
          explain: r`Lệnh 3 chỉ cộng 1000 vào giá của những bản ghi có Loai là "Vở" (SP01 và SP05). "Bút bi xanh" thuộc loại "Bút" nên giá vẫn là 5000.`,
        },
        {
          text: r`Lệnh 1 trả về đúng 1 dòng.`,
          answer: true,
          steps: [
            r`Lệnh 1 cần cả hai điều kiện: Loai là "Bút" và Ton lớn hơn 0.`,
            r`Loại "Bút" có hai sản phẩm: Bút bi xanh (Ton 120) và Bút chì 2B (Ton 0).`,
            r`Bút chì 2B có Ton bằng 0, không thoả mãn $\texttt{Ton > 0}$.`,
            r`Kết quả chỉ có 1 dòng: Bút bi xanh. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Dòng đầu tiên trong kết quả của lệnh 2 là "Vở ô li".`,
          answer: true,
          explain: r`$\texttt{ORDER BY Gia DESC}$ sắp xếp theo giá giảm dần. Giá cao nhất là 15000 của "Vở ô li", nên nó đứng đầu.`,
        },
        {
          text: r`Lệnh 4 xoá đúng 1 bản ghi.`,
          answer: true,
          explain: r`Chỉ có một bản ghi có Ton bằng 0 là SP03 (Bút chì 2B), nên lệnh 4 xoá đúng bản ghi đó.`,
        },
      ],
    },
    {
      q: r`Trong giờ thực hành, bạn Hà dùng một hệ quản trị cơ sở dữ liệu để tạo bảng HocSinh bằng lệnh dưới đây. Bảng Lop(MaLop, TenLop) đã có sẵn, khoá chính là MaLop, và mới có hai bản ghi với MaLop là "L01" và "L02".`,
      figure: code(`CREATE TABLE HocSinh (
  MaHS CHAR(4) PRIMARY KEY,
  HoTen VARCHAR(40) NOT NULL,
  NgaySinh DATE,
  MaLop CHAR(3),
  FOREIGN KEY (MaLop)
    REFERENCES Lop(MaLop)
);`),
      statements: [
        {
          text: r`Có thể thêm hai học sinh cùng có MaHS là "H001", miễn là họ tên khác nhau.`,
          answer: false,
          explain: r`MaHS là khoá chính (dòng 2). Hệ quản trị không cho phép hai bản ghi trùng giá trị khoá chính, bất kể các trường khác giống hay khác nhau.`,
        },
        {
          text: r`Lệnh thêm học sinh có MaLop là "L05" được chấp nhận, vì MaLop không phải khoá chính của bảng HocSinh.`,
          answer: false,
          steps: [
            r`Dòng 6 và 7 khai báo MaLop của bảng HocSinh là khoá ngoài, tham chiếu đến MaLop của bảng Lop.`,
            r`Ràng buộc khoá ngoài yêu cầu: giá trị MaLop của học sinh phải có sẵn trong bảng Lop.`,
            r`Bảng Lop chỉ có "L01" và "L02", không có "L05".`,
            r`Hệ quản trị từ chối lệnh thêm này. Phát biểu sai.`,
          ],
        },
        {
          text: r`Lệnh thêm một học sinh mà không cho giá trị của HoTen sẽ bị từ chối.`,
          answer: true,
          explain: r`Trường HoTen có ràng buộc $\texttt{NOT NULL}$ (dòng 3): không được để trống. Thiếu giá trị HoTen thì lệnh thêm bị báo lỗi.`,
        },
        {
          text: r`Có thể thêm một học sinh chưa biết ngày sinh, để trống trường NgaySinh.`,
          answer: true,
          explain: r`Trường NgaySinh không có ràng buộc $\texttt{NOT NULL}$ và không phải khoá chính, nên được phép để trống (nhận giá trị NULL).`,
        },
      ],
    },
    {
      q: r`Bạn Minh dùng phần mềm chỉnh sửa ảnh GIMP để làm ảnh bìa kỉ yếu. Tệp ảnh gồm ba lớp (layer) xếp chồng theo thứ tự từ trên xuống: lớp "Chữ" (tên lớp và khẩu hiệu), lớp "Người" (ảnh tập thể đã tách nền, phần xung quanh trong suốt), lớp "Nền" (ảnh sân trường).`,
      statements: [
        {
          text: r`Qua những vùng trong suốt của lớp "Người", ta nhìn thấy ảnh sân trường ở lớp "Nền".`,
          answer: true,
          explain: r`Các lớp xếp chồng như những tấm kính. Chỗ nào lớp trên trong suốt thì nội dung của lớp bên dưới hiện ra.`,
        },
        {
          text: r`Khi tắt hiển thị (ẩn) lớp "Chữ", nội dung của lớp đó bị xoá khỏi tệp.`,
          answer: false,
          explain: r`Ẩn một lớp chỉ làm nó tạm thời không hiện trên ảnh. Nội dung lớp vẫn còn nguyên, bật hiển thị lại là thấy.`,
        },
        {
          text: r`Để lần sau còn sửa riêng được từng lớp, Minh nên lưu tệp ở định dạng riêng của GIMP (.xcf), không chỉ xuất ra tệp .jpg.`,
          answer: true,
          explain: r`Định dạng .xcf giữ nguyên các lớp. Khi xuất ra .jpg, các lớp bị gộp thành một ảnh duy nhất, không tách ra sửa riêng được nữa.`,
        },
        {
          text: r`Muốn xuất riêng lớp "Người" thành ảnh có nền trong suốt để dán vào trang web, Minh nên chọn định dạng JPEG.`,
          answer: false,
          explain: r`JPEG không lưu được vùng trong suốt: phần trong suốt sẽ bị tô thành một màu nền. Định dạng PNG mới giữ được nền trong suốt.`,
        },
      ],
    },
  ],
};

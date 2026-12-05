// Đề thi thử tốt nghiệp THPT môn Tin học, số 1 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Phần II: câu 1, 2 là phần chung; câu 3, 4 là phần riêng định hướng Tin học ứng dụng (xem NOTES.md).
import { code } from "../code.js";
const r = String.raw;

export default {
  part1: [
    {
      q: r`Một nhóm học sinh đưa cho máy tính 5000 ảnh lá lúa, mỗi ảnh đã ghi sẵn "lá khoẻ" hoặc "lá bệnh". Sau đó máy tính tự phân loại được ảnh lá lúa mới chụp. Cách máy tính có được khả năng này gọi là gì?`,
      options: [
        r`Lập trình sẵn từng quy tắc nhận biết cho mọi trường hợp`,
        r`Học máy: học từ dữ liệu đã được gán nhãn`,
        r`Tìm kiếm ảnh giống hệt trên Internet`,
        r`Nén dữ liệu ảnh để so sánh dung lượng`,
      ],
      answer: 1,
      explain: r`Máy tính không được viết sẵn quy tắc mà tự rút ra cách phân biệt từ rất nhiều ví dụ đã có nhãn đúng. Đó là học máy (học có giám sát), một kĩ thuật cốt lõi của trí tuệ nhân tạo.`,
    },
    {
      q: r`Khi làm bài tập lịch sử, Nam hỏi một chatbot AI và nhận được câu trả lời rất trôi chảy, có cả năm tháng cụ thể. Nam nên làm gì tiếp theo?`,
      options: [
        r`Chép nguyên văn vì chatbot AI không bao giờ sai`,
        r`Hỏi lại chatbot đúng câu đó cho đến khi câu trả lời giống nhau`,
        r`Bỏ hẳn câu trả lời vì AI chỉ đưa thông tin sai`,
        r`Đối chiếu năm tháng với sách giáo khoa hoặc nguồn tin cậy trước khi dùng`,
      ],
      answer: 3,
      explain: r`Chatbot AI có thể đưa ra thông tin sai nhưng vẫn viết rất tự tin. Câu trả lời của AI là gợi ý hữu ích, nhưng phải kiểm tra lại với nguồn đáng tin cậy trước khi dùng, nhất là số liệu và mốc thời gian.`,
    },
    {
      q: r`Địa chỉ IPv4 nào sau đây là địa chỉ riêng, chỉ dùng bên trong một mạng cục bộ?`,
      options: [r`192.168.5.20`, r`8.8.8.8`, r`203.162.4.190`, r`14.225.0.1`],
      answer: 0,
      explain: r`Các dải địa chỉ riêng là 10.x.x.x, 172.16.x.x đến 172.31.x.x và 192.168.x.x. Chúng chỉ dùng trong mạng cục bộ, không đi trực tiếp ra Internet. Ba địa chỉ còn lại là địa chỉ công cộng.`,
    },
    {
      q: r`Một phòng máy dùng các địa chỉ 192.168.20.x với mặt nạ mạng con 255.255.255.0. Trong mạng con này có thể gán địa chỉ cho tối đa bao nhiêu thiết bị?`,
      options: [r`256`, r`255`, r`254`, r`253`],
      answer: 2,
      steps: [
        r`Mặt nạ 255.255.255.0: ba số đầu là phần mạng, chỉ số cuối (x) thay đổi theo từng thiết bị.`,
        r`Số cuối nhận giá trị từ 0 đến 255, tức là 256 giá trị.`,
        r`Giá trị 0 là địa chỉ của chính mạng (192.168.20.0), giá trị 255 là địa chỉ quảng bá (192.168.20.255). Hai địa chỉ này không gán cho thiết bị.`,
        r`Còn lại $256 - 2 = 254$ địa chỉ cho thiết bị.`,
      ],
    },
    {
      q: r`Trong tên miền $\texttt{www.thptsongcau.edu.vn}$, phần $\texttt{vn}$ cho biết điều gì?`,
      options: [
        r`Tên của máy chủ web`,
        r`Trang web thuộc lĩnh vực giáo dục`,
        r`Giao thức dùng để truy cập trang`,
        r`Tên miền cấp cao nhất theo quốc gia, ở đây là Việt Nam`,
      ],
      answer: 3,
      explain: r`Tên miền đọc từ phải sang trái, từ cấp cao xuống cấp thấp. $\texttt{vn}$ là tên miền cấp cao nhất của Việt Nam, $\texttt{edu}$ cho biết lĩnh vực giáo dục, $\texttt{thptsongcau}$ là tên riêng của đơn vị, còn $\texttt{www}$ thường là tên máy chủ web.`,
    },
    {
      q: r`Nhà Lan dùng Wi-Fi nhưng thấy mạng chậm, kiểm tra thì có nhiều thiết bị lạ đang kết nối. Cách làm nào phù hợp nhất?`,
      options: [
        r`Tắt tường lửa trên máy tính để mạng nhanh hơn`,
        r`Đổi mật khẩu Wi-Fi thành mật khẩu mạnh và dùng chuẩn bảo mật WPA2 hoặc WPA3`,
        r`Đổi tên Wi-Fi nhưng để mạng không có mật khẩu`,
        r`Cài thêm nhiều phần mềm tăng tốc mạng không rõ nguồn gốc`,
      ],
      answer: 1,
      explain: r`Thiết bị lạ dùng ké được vì mật khẩu yếu hoặc đã lộ. Đổi sang mật khẩu mạnh với chuẩn mã hoá WPA2/WPA3 sẽ chặn chúng. Đổi tên mạng không có tác dụng, còn tắt tường lửa hay cài phần mềm lạ làm máy kém an toàn hơn.`,
    },
    {
      q: r`Minh làm video hướng dẫn giải toán để đăng lên kênh có bật kiếm tiền quảng cáo và muốn dùng một bài hát đang nổi tiếng làm nhạc nền. Cách làm nào đúng pháp luật?`,
      options: [
        r`Xin phép hoặc mua quyền sử dụng của chủ sở hữu, hoặc chọn nhạc có giấy phép cho phép dùng`,
        r`Dùng tự do vì video có mục đích học tập`,
        r`Dùng tự do nếu chỉ lấy 30 giây đầu của bài hát`,
        r`Dùng tự do nếu ghi tên ca sĩ ở cuối video`,
      ],
      answer: 0,
      explain: r`Bài hát được bảo hộ quyền tác giả. Kênh có kiếm tiền là sử dụng vì mục đích thương mại, nên phải được chủ sở hữu cho phép (thường phải trả phí) hoặc dùng nhạc mà giấy phép cho phép dùng. Ghi tên ca sĩ hay chỉ lấy một đoạn không thay cho việc xin phép.`,
    },
    {
      q: r`Phần cuối trang web chứa thông tin bản quyền, địa chỉ và số điện thoại liên hệ của trường. Nên đặt phần này trong thẻ nào để đúng ý nghĩa?`,
      options: [r`$\texttt{<header>}$`, r`$\texttt{<footer>}$`, r`$\texttt{<nav>}$`, r`$\texttt{<title>}$`],
      answer: 1,
      explain: r`$\texttt{<footer>}$ là phần chân trang, thường chứa bản quyền và thông tin liên hệ. $\texttt{<header>}$ là phần đầu trang, $\texttt{<nav>}$ chứa thanh điều hướng, $\texttt{<title>}$ là tên trang hiện trên thẻ của trình duyệt.`,
    },
    {
      q: r`Trình duyệt hiển thị đoạn mã sau thành bao nhiêu dòng chữ?`,
      figure: code(`<p>Tin<br>học</p>
<p>12</p>`),
      options: [r`1`, r`2`, r`4`, r`3`],
      answer: 3,
      steps: [
        r`Đoạn văn thứ nhất chứa "Tin", rồi thẻ $\texttt{<br>}$, rồi "học".`,
        r`$\texttt{<br>}$ ngắt dòng, nên "Tin" và "học" nằm trên hai dòng.`,
        r`Đoạn văn thứ hai ($\texttt{<p>}$ mới) luôn bắt đầu ở dòng mới: "12".`,
        r`Tổng cộng 3 dòng chữ: Tin, học, 12.`,
      ],
    },
    {
      q: r`Trong bảng tạo bởi đoạn mã sau, ô chứa chữ "Toán" nằm ở cột thứ mấy?`,
      figure: code(`<table border="1">
  <tr><th>Buổi</th><th>Môn</th>
      <th>Phòng</th></tr>
  <tr><td rowspan="2">Sáng</td>
      <td>Tin</td><td>P1</td></tr>
  <tr><td>Toán</td><td>P2</td></tr>
</table>`),
      options: [r`Cột 1`, r`Cột 3`, r`Cột 2`, r`Ô này nằm ngoài bảng`],
      answer: 2,
      steps: [
        r`Hàng 2 có ô "Sáng" với $\texttt{rowspan="2"}$: ô này chiếm cột 1 của cả hàng 2 và hàng 3.`,
        r`Hàng 2: "Sáng" ở cột 1, "Tin" ở cột 2, "P1" ở cột 3.`,
        r`Ở hàng 3, cột 1 đã bị ô "Sáng" chiếm chỗ, nên ô $\texttt{<td>}$ đầu tiên của hàng ("Toán") được đặt vào cột 2.`,
        r`"P2" vào cột 3. Vậy "Toán" ở cột 2.`,
      ],
    },
    {
      q: r`Biểu mẫu góp ý cần một ô cho học sinh viết ý kiến dài, nhiều dòng. Nên dùng phần tử nào?`,
      options: [
        r`$\texttt{<textarea>}$`,
        r`$\texttt{<input type="text">}$`,
        r`$\texttt{<select>}$`,
        r`$\texttt{<input type="submit">}$`,
      ],
      answer: 0,
      explain: r`$\texttt{<textarea>}$ tạo ô nhập văn bản nhiều dòng. $\texttt{<input type="text">}$ chỉ nhập được một dòng, $\texttt{<select>}$ là danh sách chọn, còn $\texttt{type="submit"}$ là nút gửi biểu mẫu.`,
    },
    {
      q: r`Trang "Liên hệ" của trường muốn hiện bản đồ chỉ đường lấy từ một dịch vụ bản đồ trực tuyến, ngay bên trong trang. Thẻ HTML phù hợp là`,
      options: [r`$\texttt{<img>}$`, r`$\texttt{<a>}$`, r`$\texttt{<iframe>}$`, r`$\texttt{<link>}$`],
      answer: 2,
      explain: r`$\texttt{<iframe>}$ (khung nội tuyến) nhúng cả một trang web khác vào trong trang hiện tại, nên dùng để chèn bản đồ, video từ trang khác. $\texttt{<a>}$ chỉ tạo liên kết để chuyển sang trang đó, $\texttt{<link>}$ dùng để nối tệp CSS.`,
    },
    {
      q: r`Với các quy tắc CSS sau, chữ "lớp 12" trong đoạn mã HTML có cỡ bao nhiêu?`,
      figure: code(`p { font-size: 16px; }
span { font-size: 150%; }

<p>Ôn thi <span>lớp 12</span></p>`),
      options: [r`16px`, r`24px`, r`150px`, r`32px`],
      answer: 1,
      steps: [
        r`Phần tử $\texttt{<span>}$ nằm trong $\texttt{<p>}$, mà $\texttt{<p>}$ có cỡ chữ 16px.`,
        r`Cỡ chữ tính theo phần trăm được tính dựa trên cỡ chữ của phần tử cha.`,
        r`$150\% \cdot 16 = 1{,}5 \cdot 16 = 24$.`,
        r`Vậy chữ "lớp 12" có cỡ 24px.`,
      ],
    },
    {
      q: r`Cho đoạn mã HTML và CSS sau. Chữ "Hết hạn" hiển thị màu gì?`,
      figure: code(`p { color: black; }
.tb p { color: blue; }
p.do { color: red; }

<div class="tb">
  <p class="do">Hết hạn</p>
</div>`),
      options: [r`Đen`, r`Xanh dương`, r`Màu mặc định của trình duyệt`, r`Đỏ`],
      answer: 3,
      steps: [
        r`Cả ba quy tắc đều chọn được đoạn văn "Hết hạn": nó là thẻ $\texttt{p}$, nằm trong phần tử lớp $\texttt{tb}$ và có lớp $\texttt{do}$.`,
        r`$\texttt{p}$ chỉ có một tên thẻ, mức ưu tiên thấp nhất nên bị loại.`,
        r`$\texttt{.tb p}$ gồm một lớp và một tên thẻ. $\texttt{p.do}$ cũng gồm một lớp và một tên thẻ. Hai bộ chọn có mức ưu tiên bằng nhau.`,
        r`Khi mức ưu tiên bằng nhau, quy tắc viết sau thắng. $\texttt{p.do}$ viết sau.`,
        r`Vậy chữ "Hết hạn" màu đỏ.`,
      ],
    },
    {
      q: r`Quy tắc $\texttt{a:hover \{ color: orange; \}}$ có tác dụng gì?`,
      options: [
        r`Liên kết chuyển màu cam khi người dùng di chuột lên nó`,
        r`Mọi liên kết luôn có màu cam`,
        r`Liên kết đã từng được bấm có màu cam`,
        r`Liên kết có màu cam khi trang đang tải`,
      ],
      answer: 0,
      explain: r`$\texttt{:hover}$ là lớp giả chỉ trạng thái con trỏ chuột đang nằm trên phần tử. Liên kết đã được bấm dùng lớp giả $\texttt{:visited}$.`,
    },
    {
      q: r`Trang web chỉ có quy tắc $\texttt{body \{ color: navy; border: 1px solid gray; \}}$. Một đoạn văn $\texttt{<p>}$ nằm trong $\texttt{<body>}$ sẽ hiển thị thế nào?`,
      options: [
        r`Chữ màu mặc định, có viền xám`,
        r`Chữ màu navy, có viền xám riêng quanh đoạn văn`,
        r`Chữ màu navy, không có viền riêng`,
        r`Chữ màu mặc định, không có viền`,
      ],
      answer: 2,
      explain: r`Màu chữ ($\texttt{color}$) là thuộc tính được kế thừa: phần tử con nhận màu của phần tử cha nếu không có quy tắc riêng. Đường viền ($\texttt{border}$) không được kế thừa, nên chỉ $\texttt{<body>}$ có viền, đoạn văn không có viền riêng.`,
    },
    {
      q: r`Công việc nào sau đây là việc thường ngày của người quản trị cơ sở dữ liệu?`,
      options: [
        r`Thiết kế logo và giao diện cho ứng dụng`,
        r`Lắp ráp và thay linh kiện máy tính`,
        r`Viết bài quảng cáo sản phẩm trên mạng xã hội`,
        r`Phân quyền truy cập, sao lưu định kì và theo dõi hiệu năng của cơ sở dữ liệu`,
      ],
      answer: 3,
      explain: r`Người quản trị cơ sở dữ liệu giữ cho dữ liệu an toàn, luôn sẵn sàng và chạy nhanh: cấp quyền cho từng người dùng, sao lưu và phục hồi, theo dõi và tối ưu hiệu năng.`,
    },
    {
      q: r`Bảng KetQua(MaHS, MaMon, Diem) lưu điểm: mỗi học sinh có điểm của nhiều môn, mỗi môn có điểm của nhiều học sinh, và mỗi học sinh chỉ có một điểm cho mỗi môn. Khoá chính phù hợp cho bảng là`,
      options: [r`MaHS`, r`Cặp hai trường (MaHS, MaMon)`, r`MaMon`, r`Diem`],
      answer: 1,
      steps: [
        r`Khoá chính phải có giá trị khác nhau ở mọi bản ghi.`,
        r`MaHS lặp lại vì một học sinh có điểm nhiều môn. MaMon lặp lại vì một môn có điểm nhiều học sinh. Diem thì hai bản ghi có thể trùng điểm.`,
        r`Mỗi học sinh chỉ có một điểm cho mỗi môn, nên cặp (MaHS, MaMon) không bao giờ lặp lại.`,
        r`Vậy khoá chính là cặp hai trường (MaHS, MaMon).`,
      ],
    },
    {
      q: r`Bảng Lop có 3 bản ghi (MaLop, GVCN): (12A1, Cô Lan), (12A2, Thầy Hùng), (12A3, Cô Lan). Bảng HocSinh có dữ liệu như dưới đây. Câu truy vấn sau trả về bao nhiêu dòng?`,
      figure: code(`SELECT HoTen
FROM HocSinh JOIN Lop
  ON HocSinh.MaLop = Lop.MaLop
WHERE GVCN = 'Cô Lan';`),
      table: {
        head: ["MaHS", "HoTen", "MaLop"],
        rows: [
          ["H01", "Lê An", "12A1"],
          ["H02", "Trần Bình", "12A2"],
          ["H03", "Ngô Chi", "12A3"],
          ["H04", "Phạm Dũng", "12A1"],
          ["H05", "Vũ Hoa", "12A2"],
        ],
      },
      options: [r`3`, r`2`, r`5`, r`1`],
      answer: 0,
      steps: [
        r`$\texttt{JOIN ... ON}$ ghép mỗi học sinh với dòng của lớp mình trong bảng Lop (cùng MaLop).`,
        r`Điều kiện GVCN bằng "Cô Lan" chỉ giữ học sinh của lớp do Cô Lan chủ nhiệm, tức lớp 12A1 hoặc 12A3.`,
        r`Xét từng học sinh: An (12A1) chọn, Bình (12A2) loại, Chi (12A3) chọn, Dũng (12A1) chọn, Hoa (12A2) loại.`,
        r`Kết quả có 3 dòng: Lê An, Ngô Chi, Phạm Dũng.`,
      ],
    },
    {
      q: r`Lệnh SQL nào xoá cả bảng TamThoi, gồm dữ liệu lẫn cấu trúc bảng, khỏi cơ sở dữ liệu?`,
      options: [
        r`$\texttt{DELETE FROM TamThoi;}$`,
        r`$\texttt{UPDATE TamThoi SET MaSo = NULL;}$`,
        r`$\texttt{DROP TABLE TamThoi;}$`,
        r`$\texttt{SELECT * FROM TamThoi;}$`,
      ],
      answer: 2,
      explain: r`$\texttt{DROP TABLE}$ xoá hẳn bảng. $\texttt{DELETE FROM}$ không có $\texttt{WHERE}$ chỉ xoá hết các bản ghi, bảng rỗng vẫn còn với đủ các trường. $\texttt{UPDATE}$ sửa dữ liệu, $\texttt{SELECT}$ chỉ đọc dữ liệu.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về phần mềm nguồn mở?`,
      options: [
        r`Phần mềm miễn phí (freeware) nào cũng là phần mềm nguồn mở`,
        r`Người dùng được xem, sửa mã nguồn và phân phối lại theo điều khoản của giấy phép đi kèm`,
        r`Phần mềm nguồn mở không có giấy phép nên ai muốn làm gì cũng được`,
        r`Phần mềm nguồn mở chỉ chạy được trên hệ điều hành Linux`,
      ],
      answer: 1,
      explain: r`Phần mềm nguồn mở công bố mã nguồn và có giấy phép (như GPL, MIT) cho phép xem, sửa, phân phối lại, kèm điều kiện cần tuân theo. Nhiều phần mềm miễn phí không công bố mã nguồn nên không phải nguồn mở. LibreOffice hay Firefox chạy được cả trên Windows.`,
    },
    {
      q: r`Chương trình Python sau in ra giá trị nào?`,
      figure: code(`s = "Tin hoc 12"
d = 0
for c in s:
    if c.isdigit():
        d += int(c)
    elif c == " ":
        d += 10
print(d)`),
      options: [r`3`, r`20`, r`13`, r`23`],
      answer: 3,
      steps: [
        r`Vòng lặp duyệt từng kí tự của xâu "Tin hoc 12", gồm chữ cái, 2 dấu cách và 2 chữ số.`,
        r`Chữ cái không phải chữ số, cũng không phải dấu cách: không làm gì.`,
        r`Gặp mỗi dấu cách, $d$ tăng 10. Có 2 dấu cách: tăng tổng cộng 20.`,
        r`Gặp chữ số, $d$ cộng thêm giá trị của chữ số đó: $1 + 2 = 3$.`,
        r`$d = 20 + 3 = 23$. Chương trình in ra 23.`,
      ],
    },
    {
      q: r`Chương trình Python sau in ra giá trị nào?`,
      figure: code(`n = 2025
k = 0
while n > 0:
    k = k * 10 + n % 10
    n = n // 10
print(k)`),
      options: [r`5202`, r`2025`, r`9`, r`520`],
      answer: 0,
      steps: [
        r`$\texttt{n \% 10}$ lấy chữ số cuối của $n$, $\texttt{n // 10}$ bỏ chữ số cuối đi.`,
        r`Vòng 1: $k = 0 \cdot 10 + 5 = 5$, $n = 202$.`,
        r`Vòng 2: $k = 5 \cdot 10 + 2 = 52$, $n = 20$.`,
        r`Vòng 3: $k = 52 \cdot 10 + 0 = 520$, $n = 2$.`,
        r`Vòng 4: $k = 520 \cdot 10 + 2 = 5202$, $n = 0$, vòng lặp dừng.`,
        r`Chương trình in ra 5202 (số 2025 viết ngược).`,
      ],
    },
    {
      q: r`Kết quả của phép cộng hai số nhị phân $1011_2 + 110_2$ là`,
      options: [r`$1111_2$`, r`$10011_2$`, r`$10001_2$`, r`$11001_2$`],
      answer: 2,
      steps: [
        r`Đổi sang hệ thập phân: $1011_2 = 8 + 2 + 1 = 11$ và $110_2 = 4 + 2 = 6$.`,
        r`$11 + 6 = 17$.`,
        r`$17 = 16 + 1$, viết trong hệ nhị phân là $10001_2$.`,
        r`Có thể cộng trực tiếp từ phải sang trái: $1+0=1$; $1+1=10$ viết 0 nhớ 1; $0+1+1=10$ viết 0 nhớ 1; $1+1=10$ viết 0 nhớ 1; cuối cùng viết 1. Được $10001_2$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Một trường THPT lắp camera có trí tuệ nhân tạo ở cổng để điểm danh: hệ thống nhận dạng khuôn mặt học sinh khi đi qua và ghi giờ vào lớp. Hệ thống được huấn luyện bằng ảnh chân dung của học sinh do nhà trường thu thập.`,
      statements: [
        {
          text: r`Nhận dạng khuôn mặt là một ứng dụng của trí tuệ nhân tạo trong lĩnh vực thị giác máy tính.`,
          answer: true,
          explain: r`Thị giác máy tính là lĩnh vực giúp máy tính "nhìn" và hiểu nội dung ảnh, video. Nhận dạng khuôn mặt là một ứng dụng tiêu biểu của lĩnh vực này.`,
        },
        {
          text: r`Vì được huấn luyện bằng ảnh của chính học sinh trong trường, hệ thống luôn nhận dạng đúng trong mọi điều kiện, kể cả khi trời tối hay học sinh đeo khẩu trang.`,
          answer: false,
          explain: r`Hệ thống AI có thể nhận dạng sai, nhất là khi điều kiện khác xa dữ liệu huấn luyện: thiếu sáng, đeo khẩu trang, góc quay lạ. Vì vậy nhà trường vẫn cần cách kiểm tra lại và sửa sai.`,
        },
        {
          text: r`Ảnh khuôn mặt học sinh là dữ liệu cá nhân, nhà trường phải thông báo mục đích, bảo vệ dữ liệu này và không được dùng nó vào việc khác.`,
          answer: true,
          explain: r`Hình ảnh khuôn mặt gắn với một người cụ thể là dữ liệu cá nhân và được pháp luật Việt Nam bảo vệ. Nơi thu thập phải thông báo, dùng đúng mục đích và giữ an toàn cho dữ liệu.`,
        },
        {
          text: r`Hệ thống này là trí tuệ nhân tạo tổng quát vì nó tự học được từ dữ liệu.`,
          answer: false,
          explain: r`Hệ thống chỉ làm tốt một nhiệm vụ là nhận dạng khuôn mặt, nên là trí tuệ nhân tạo hẹp. Học từ dữ liệu là cách hầu hết AI hẹp hiện nay được xây dựng, không làm nó trở thành AI tổng quát.`,
        },
      ],
    },
    {
      q: r`Cho chương trình Python sau. Hàm $\texttt{kiem\_tra}$ quyết định một mật khẩu có được chấp nhận hay không.`,
      figure: code(`def kiem_tra(mk):
    hoa = so = 0
    for c in mk:
        if "A" <= c <= "Z":
            hoa += 1
        elif "0" <= c <= "9":
            so += 1
    dai = len(mk) >= 8
    return dai and hoa >= 1 and so >= 2

ds = ["Matkhau1", "abc12345", "Hoc2025",
      "Tin12hoc"]
for mk in ds:
    print(mk, kiem_tra(mk))`),
      statements: [
        {
          text: r`$\texttt{kiem\_tra("Matkhau1")}$ trả về $\texttt{True}$.`,
          answer: false,
          steps: [
            r`"Matkhau1" có 8 kí tự, nên $\texttt{dai}$ là $\texttt{True}$.`,
            r`Chữ hoa: chỉ có "M", nên $\texttt{hoa = 1}$, thoả mãn.`,
            r`Chữ số: chỉ có "1", nên $\texttt{so = 1}$, không thoả mãn $\texttt{so >= 2}$.`,
            r`Ba điều kiện nối bằng $\texttt{and}$ nên chỉ cần một điều kiện sai là cả biểu thức sai. Hàm trả về $\texttt{False}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Chương trình in ra màn hình đúng 4 dòng.`,
          answer: true,
          explain: r`Danh sách $\texttt{ds}$ có 4 phần tử. Vòng lặp cuối chạy 4 lần, mỗi lần một lệnh $\texttt{print}$ in một dòng gồm mật khẩu và kết quả kiểm tra.`,
        },
        {
          text: r`Mật khẩu "Tin12hoc" bị từ chối vì chữ số không nằm ở cuối mật khẩu.`,
          answer: false,
          steps: [
            r`Hàm chỉ đếm số chữ hoa và số chữ số, không quan tâm vị trí của chúng.`,
            r`"Tin12hoc" có 8 kí tự: thoả mãn.`,
            r`Chữ hoa: "T", $\texttt{hoa = 1}$: thoả mãn. Chữ số: "1" và "2", $\texttt{so = 2}$: thoả mãn.`,
            r`Hàm trả về $\texttt{True}$, mật khẩu được chấp nhận. Phát biểu sai.`,
          ],
        },
        {
          text: r`Trong danh sách $\texttt{ds}$ có đúng một mật khẩu được chấp nhận.`,
          answer: true,
          steps: [
            r`"Matkhau1": chỉ có 1 chữ số, bị từ chối.`,
            r`"abc12345": 8 kí tự, 5 chữ số nhưng không có chữ hoa, bị từ chối.`,
            r`"Hoc2025": có chữ hoa và 4 chữ số nhưng chỉ dài 7 kí tự, bị từ chối.`,
            r`"Tin12hoc": được chấp nhận (đã xét ở trên).`,
            r`Có đúng một mật khẩu được chấp nhận. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Trong giờ thực hành, Hằng dùng một hệ quản trị cơ sở dữ liệu để quản lí điểm. Bảng MonHoc(MaMon, TenMon) có 3 bản ghi: (M01, Toán), (M02, Tin học), (M03, Ngữ văn). Bảng Diem có dữ liệu như dưới đây, khoá chính là cặp (MaHS, MaMon), trường MaMon là khoá ngoài tham chiếu đến bảng MonHoc. Hằng chạy thử hai câu lệnh SQL bên dưới.`,
      figure: code(`-- (1)
SELECT MaHS
FROM Diem JOIN MonHoc
  ON Diem.MaMon = MonHoc.MaMon
WHERE TenMon = 'Tin học' AND Diem >= 8;

-- (2)
UPDATE Diem SET Diem = Diem + 0.5
WHERE MaMon = 'M01';`),
      table: {
        head: ["MaHS", "MaMon", "Diem"],
        rows: [
          ["HS1", "M01", "8.5"],
          ["HS1", "M02", "9.0"],
          ["HS2", "M01", "6.0"],
          ["HS2", "M02", "7.5"],
          ["HS3", "M02", "8.0"],
        ],
      },
      statements: [
        {
          text: r`Khi tạo bảng Diem, trường Diem nên có kiểu số thực (ví dụ FLOAT hoặc DECIMAL) vì điểm có thể có phần thập phân.`,
          answer: true,
          explain: r`Điểm như 8.5 hay 7.5 có phần thập phân. Kiểu số nguyên (INT) sẽ làm mất phần này, còn kiểu văn bản không tính toán được. Kiểu số thực là phù hợp.`,
        },
        {
          text: r`Hệ quản trị cơ sở dữ liệu cho phép thêm vào bảng Diem bản ghi (HS1, M02, 10) để sửa điểm Tin học của HS1.`,
          answer: false,
          explain: r`Bảng đã có bản ghi với cặp khoá (HS1, M02). Thêm một bản ghi trùng khoá chính sẽ bị từ chối. Muốn sửa điểm phải dùng lệnh $\texttt{UPDATE}$ cho bản ghi đã có.`,
        },
        {
          text: r`Câu truy vấn (1) trả về HS1 và HS3.`,
          answer: true,
          steps: [
            r`$\texttt{JOIN}$ ghép mỗi bản ghi điểm với tên môn tương ứng trong bảng MonHoc.`,
            r`Điều kiện TenMon bằng "Tin học" chỉ giữ các bản ghi có MaMon là M02: HS1 (9.0), HS2 (7.5), HS3 (8.0).`,
            r`$\texttt{Diem >= 8}$ loại HS2 vì 7.5 nhỏ hơn 8.`,
            r`Kết quả: HS1 và HS3. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Sau khi chạy câu lệnh (2), điểm Tin học của HS1 thành 9.5.`,
          answer: false,
          steps: [
            r`Điều kiện MaMon bằng "M01" ở câu lệnh (2) chỉ chọn các bản ghi môn Toán: (HS1, M01) và (HS2, M01).`,
            r`Hai bản ghi đó được cộng 0.5: HS1 môn Toán thành 9.0, HS2 môn Toán thành 6.5.`,
            r`Bản ghi Tin học (M02) của HS1 không thoả điều kiện nên giữ nguyên 9.0. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Lớp 12A5 làm một video kỉ niệm dài khoảng 2 phút bằng phần mềm biên tập video. Nhóm đưa ảnh, các đoạn phim quay bằng điện thoại và một bản nhạc nền vào dự án, rồi sắp xếp trên dòng thời gian (timeline).`,
      statements: [
        {
          text: r`Cắt bớt phần thừa của một đoạn phim trên dòng thời gian không làm thay đổi tệp phim gốc trong điện thoại hay máy tính.`,
          answer: true,
          explain: r`Phần mềm biên tập video chỉ ghi lại trong dự án rằng dùng đoạn nào của tệp gốc. Tệp gốc vẫn nguyên vẹn, nên có thể kéo dài lại đoạn đã cắt bất cứ lúc nào.`,
        },
        {
          text: r`Lưu tệp dự án là đã có ngay tệp video để gửi cho cả lớp xem trên điện thoại.`,
          answer: false,
          explain: r`Tệp dự án chỉ mở được bằng phần mềm biên tập và chỉ chứa thông tin sắp xếp, còn tham chiếu đến các tệp ảnh, phim gốc. Muốn có video để xem và chia sẻ, phải xuất (export) dự án ra tệp video như MP4.`,
        },
        {
          text: r`Có thể đặt hiệu ứng chuyển cảnh (transition) giữa hai đoạn phim để cảnh trước chuyển sang cảnh sau mượt hơn, ví dụ mờ dần.`,
          answer: true,
          explain: r`Hiệu ứng chuyển cảnh đặt ở chỗ nối giữa hai đoạn trên dòng thời gian, như mờ dần, trượt, xoá cảnh, giúp video không bị giật khi đổi cảnh.`,
        },
        {
          text: r`Nếu xuất video dài đúng 2 phút với tốc độ 25 khung hình/giây thì video gồm 300 khung hình.`,
          answer: false,
          steps: [
            r`2 phút bằng $2 \cdot 60 = 120$ giây.`,
            r`Mỗi giây có 25 khung hình, nên số khung hình là $120 \cdot 25 = 3000$.`,
            r`Video gồm 3000 khung hình, không phải 300. Phát biểu sai.`,
          ],
        },
      ],
    },
  ],
};

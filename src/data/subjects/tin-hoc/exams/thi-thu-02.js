// Đề thi thử tốt nghiệp THPT môn Tin học, số 2 (tính giờ, mức độ như đề thật). Câu hỏi do StudyBuddy tự soạn.
// Phần II: câu 1, 2 là phần chung; câu 3, 4 là phần riêng định hướng Tin học ứng dụng (xem NOTES.md).
import { code } from "../code.js";
const r = String.raw;

export default {
  part1: [
    {
      q: r`Việc nào sau đây máy tính làm được mà KHÔNG cần đến trí tuệ nhân tạo?`,
      options: [
        r`Dịch một đoạn văn từ tiếng Anh sang tiếng Việt`,
        r`Gợi ý video phù hợp với sở thích của từng người xem`,
        r`Tính tổng điểm các môn của một học sinh theo công thức có sẵn`,
        r`Nhận ra giọng nói của chủ nhân để mở khoá điện thoại`,
      ],
      answer: 2,
      explain: r`Cộng điểm theo công thức có sẵn chỉ là tính toán thông thường, chương trình làm đúng từng bước đã viết. Dịch máy, gợi ý theo sở thích và nhận dạng giọng nói đều cần máy tính học từ dữ liệu và "hiểu" thông tin phức tạp: đó là các ứng dụng của trí tuệ nhân tạo.`,
    },
    {
      q: r`Bạn nói với trợ lí ảo trên điện thoại: "Đặt báo thức lúc 6 giờ sáng mai", và báo thức được đặt đúng. Trợ lí ảo đã dùng chủ yếu những khả năng nào của trí tuệ nhân tạo?`,
      options: [
        r`Nhận dạng tiếng nói và xử lí ngôn ngữ tự nhiên`,
        r`Thị giác máy tính và nhận dạng khuôn mặt`,
        r`Điều khiển robot công nghiệp`,
        r`Đồ hoạ máy tính và xử lí ảnh`,
      ],
      answer: 0,
      explain: r`Trợ lí ảo phải đổi lời nói thành chữ (nhận dạng tiếng nói), rồi hiểu ý câu nói để biết cần đặt báo thức vào giờ nào (xử lí ngôn ngữ tự nhiên). Không có hình ảnh nào cần xử lí ở đây.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng khi so sánh địa chỉ MAC và địa chỉ IP của một máy tính?`,
      options: [
        r`Địa chỉ MAC thay đổi mỗi khi máy nối vào một mạng mới`,
        r`Địa chỉ IP do nhà sản xuất gắn cố định vào card mạng`,
        r`Hai địa chỉ này là một, chỉ khác cách viết`,
        r`Địa chỉ MAC do nhà sản xuất gán cho card mạng; địa chỉ IP được cấp theo mạng mà máy đang kết nối`,
      ],
      answer: 3,
      explain: r`Địa chỉ MAC (địa chỉ vật lí) được nhà sản xuất gán cho từng card mạng. Địa chỉ IP (địa chỉ lôgic) phụ thuộc vào mạng: mang laptop từ nhà đến trường, máy sẽ nhận một địa chỉ IP khác, còn địa chỉ MAC thì vẫn vậy.`,
    },
    {
      q: r`Vừa vào Wi-Fi của thư viện, laptop của Lan tự nhận được địa chỉ IP 192.168.0.23 cùng mặt nạ mạng con và địa chỉ router mà Lan không phải gõ gì. Dịch vụ nào đã cấp các thông số đó?`,
      options: [r`DNS`, r`DHCP`, r`HTTP`, r`FTP`],
      answer: 1,
      explain: r`DHCP là dịch vụ tự động cấp địa chỉ IP, mặt nạ mạng con, địa chỉ cổng ra (router) cho thiết bị khi nó vào mạng. DNS đổi tên miền thành địa chỉ IP, HTTP để tải trang web, FTP để truyền tệp.`,
    },
    {
      q: r`Máy A có địa chỉ 10.1.2.3, máy B có địa chỉ 10.1.3.3, cả hai dùng mặt nạ mạng con 255.255.0.0. Phát biểu nào đúng?`,
      options: [
        r`Hai máy thuộc cùng một mạng con vì phần mạng của cả hai đều là 10.1`,
        r`Hai máy thuộc hai mạng con khác nhau vì số thứ ba khác nhau`,
        r`Hai máy thuộc hai mạng con khác nhau vì số cuối giống nhau`,
        r`Không xác định được vì chưa biết địa chỉ của router`,
      ],
      answer: 0,
      steps: [
        r`Mặt nạ 255.255.0.0 có hai số đầu là 255: hai số đầu của địa chỉ là phần mạng, hai số sau là phần máy.`,
        r`Máy A: phần mạng 10.1, phần máy 2.3.`,
        r`Máy B: phần mạng 10.1, phần máy 3.3.`,
        r`Phần mạng giống nhau nên hai máy cùng một mạng con. Số thứ ba khác nhau chỉ là khác phần máy.`,
      ],
    },
    {
      q: r`Trường cần nối hai toà nhà cách nhau 400 m bằng đường truyền có tốc độ cao và ít bị nhiễu điện từ nhất. Nên chọn loại đường truyền nào?`,
      options: [r`Cáp xoắn đôi (cáp mạng thông thường)`, r`Sóng Wi-Fi`, r`Cáp quang`, r`Bluetooth`],
      answer: 2,
      explain: r`Cáp quang truyền tín hiệu bằng ánh sáng nên không bị nhiễu điện từ, tốc độ rất cao và đi được xa. Cáp xoắn đôi chỉ nên dùng cho đoạn dài tối đa khoảng 100 m, Wi-Fi và Bluetooth có tầm phủ ngắn và dễ bị nhiễu.`,
    },
    {
      q: r`Hành vi nào sau đây vi phạm pháp luật khi dùng mạng xã hội?`,
      options: [
        r`Chia sẻ lại một bài viết hay và ghi rõ nguồn`,
        r`Báo cáo một tài khoản giả mạo thầy hiệu trưởng`,
        r`Đặt mật khẩu mạnh và bật xác thực hai bước`,
        r`Tự ý đăng ảnh, số điện thoại của một bạn cùng lớp kèm lời lẽ bêu xấu`,
      ],
      answer: 3,
      explain: r`Đăng thông tin cá nhân của người khác khi chưa được đồng ý, kèm lời xúc phạm, là xâm phạm đời tư và danh dự của người đó. Pháp luật Việt Nam cấm hành vi này, người vi phạm có thể bị xử phạt. Ba việc còn lại là cách dùng mạng đúng đắn.`,
    },
    {
      q: r`Trình duyệt hiển thị đoạn mã HTML sau như thế nào?`,
      figure: code(`<p>Dòng 1<br>Dòng 2</p>
<p>Dòng 3</p>`),
      options: [
        r`Hai dòng: "Dòng 1 Dòng 2" và "Dòng 3"`,
        r`Ba dòng; khoảng cách giữa Dòng 2 và Dòng 3 lớn hơn giữa Dòng 1 và Dòng 2`,
        r`Một dòng: "Dòng 1 Dòng 2 Dòng 3"`,
        r`Ba dòng cách đều nhau`,
      ],
      answer: 1,
      steps: [
        r`Thẻ $\texttt{<br>}$ chỉ xuống dòng, không tạo đoạn mới: "Dòng 1" và "Dòng 2" nằm trên hai dòng liền nhau của cùng một đoạn.`,
        r`Thẻ $\texttt{<p>}$ thứ hai mở một đoạn mới. Theo mặc định, các đoạn văn có lề trên và dưới, nên giữa hai đoạn có một khoảng trống.`,
        r`Kết quả: ba dòng, và Dòng 3 cách Dòng 2 xa hơn khoảng cách giữa Dòng 1 và Dòng 2.`,
      ],
    },
    {
      q: r`Trình duyệt hiển thị đoạn mã sau. Mục "Bình" được đánh số mấy?`,
      figure: code(`<ol start="3">
  <li>An</li>
  <li>Bình</li>
  <li>Chi</li>
</ol>`),
      options: [r`2`, r`4`, r`3`, r`B`],
      answer: 1,
      steps: [
        r`$\texttt{<ol>}$ tạo danh sách đánh số. Thuộc tính $\texttt{start="3"}$ cho biết số đầu tiên là 3.`,
        r`Mục thứ nhất "An" được đánh số 3.`,
        r`Mục thứ hai "Bình" được đánh số 4 (và "Chi" là 5).`,
      ],
    },
    {
      q: r`Trang web "Góc âm nhạc" cần chèn tệp bai-hat.mp3 kèm các nút phát, dừng, chỉnh âm lượng. Đoạn mã nào đúng?`,
      options: [
        r`$\texttt{<audio src="bai-hat.mp3" controls></audio>}$`,
        r`$\texttt{<img src="bai-hat.mp3">}$`,
        r`$\texttt{<a src="bai-hat.mp3" controls></a>}$`,
        r`$\texttt{<sound href="bai-hat.mp3"></sound>}$`,
      ],
      answer: 0,
      explain: r`Thẻ $\texttt{<audio>}$ chèn âm thanh, $\texttt{src}$ là đường dẫn tệp và $\texttt{controls}$ hiện thanh điều khiển (phát, dừng, âm lượng). $\texttt{<img>}$ chỉ hiển thị ảnh, còn HTML không có thẻ $\texttt{<sound>}$.`,
    },
    {
      q: r`Trong thẻ mở $\texttt{<form action="dangky.php" method="post">}$, thuộc tính $\texttt{action}$ cho biết điều gì?`,
      options: [
        r`Tên của biểu mẫu`,
        r`Kiểu chữ dùng trong biểu mẫu`,
        r`Số ô nhập liệu tối đa của biểu mẫu`,
        r`Địa chỉ chương trình nhận và xử lí dữ liệu khi người dùng gửi biểu mẫu`,
      ],
      answer: 3,
      explain: r`Khi bấm nút gửi, trình duyệt gửi dữ liệu trong biểu mẫu đến địa chỉ ghi ở $\texttt{action}$ (ở đây là chương trình dangky.php trên máy chủ). Thuộc tính $\texttt{method}$ cho biết cách gửi (get hoặc post).`,
    },
    {
      q: r`Trong biểu mẫu đăng kí có ô $\texttt{<input type="checkbox" name="tin" checked>}$. Thuộc tính $\texttt{checked}$ có tác dụng gì?`,
      options: [
        r`Khoá ô lại, người dùng không bấm được`,
        r`Ẩn ô khỏi trang`,
        r`Ô được đánh dấu sẵn khi trang vừa mở, người dùng vẫn bỏ dấu được`,
        r`Bắt buộc người dùng phải đánh dấu ô mới gửi được biểu mẫu`,
      ],
      answer: 2,
      explain: r`$\texttt{checked}$ làm ô đánh dấu (hoặc nút radio) được chọn sẵn khi trang tải xong. Người dùng vẫn đổi được. Bắt buộc phải nhập là việc của thuộc tính $\texttt{required}$.`,
    },
    {
      q: r`Muốn viết các quy tắc CSS ngay trong tệp HTML, ở phần $\texttt{<head>}$, ta đặt chúng trong cặp thẻ nào?`,
      options: [
        r`$\texttt{<style> ... </style>}$`,
        r`$\texttt{<css> ... </css>}$`,
        r`$\texttt{<script> ... </script>}$`,
        r`$\texttt{<design> ... </design>}$`,
      ],
      answer: 0,
      explain: r`CSS trong (internal CSS) được viết giữa cặp thẻ $\texttt{<style>}$ trong phần $\texttt{<head>}$. $\texttt{<script>}$ dùng cho mã JavaScript. HTML không có thẻ $\texttt{<css>}$ hay $\texttt{<design>}$.`,
    },
    {
      q: r`Trong mô hình hộp của CSS, thuộc tính nào tạo khoảng cách giữa nội dung của phần tử và đường viền của chính nó?`,
      options: [r`$\texttt{margin}$`, r`$\texttt{line-height}$`, r`$\texttt{text-indent}$`, r`$\texttt{padding}$`],
      answer: 3,
      explain: r`$\texttt{padding}$ là lề trong, nằm giữa nội dung và đường viền. $\texttt{margin}$ là lề ngoài, nằm bên ngoài đường viền, tách phần tử với các phần tử xung quanh.`,
    },
    {
      q: r`Cho đoạn mã sau. Chữ "Chúc mừng" hiển thị màu gì?`,
      figure: code(`<style>
  #a { color: red; }
  p { color: blue; }
</style>
<p id="a" style="color: green;">Chúc mừng</p>`),
      options: [r`Đỏ`, r`Xanh lá`, r`Xanh dương`, r`Đen`],
      answer: 1,
      steps: [
        r`Có ba khai báo màu cùng áp dụng cho thẻ $\texttt{<p>}$: theo tên thẻ (xanh dương), theo id (đỏ) và CSS nội tuyến trong thuộc tính $\texttt{style}$ (xanh lá).`,
        r`Bộ chọn id thắng bộ chọn tên thẻ, nên giữa hai quy tắc trong $\texttt{<style>}$, màu đỏ thắng.`,
        r`CSS nội tuyến viết ngay trên thẻ có mức ưu tiên cao hơn mọi bộ chọn trong $\texttt{<style>}$, kể cả id.`,
        r`Vậy chữ có màu xanh lá.`,
      ],
    },
    {
      q: r`Khai báo $\texttt{font-family: Arial, sans-serif;}$ có nghĩa là gì?`,
      options: [
        r`Dùng cả hai phông chữ cùng lúc cho mỗi chữ cái`,
        r`Dùng phông Arial cho chữ in hoa, phông không chân cho chữ thường`,
        r`Dùng phông Arial; nếu máy người xem không có Arial thì dùng một phông không chân có sẵn`,
        r`Dùng một phông không chân; nếu không có thì mới dùng Arial`,
      ],
      answer: 2,
      explain: r`$\texttt{font-family}$ nhận một danh sách phông theo thứ tự ưu tiên. Trình duyệt dùng phông đầu tiên mà máy có. $\texttt{sans-serif}$ là tên chung của nhóm phông không chân, đặt cuối để luôn có phông thay thế.`,
    },
    {
      q: r`Một kĩ thuật viên bảo trì máy tính cho phòng máy của trường. Việc nào sau đây thuộc bảo trì định kì?`,
      options: [
        r`Vệ sinh bụi, kiểm tra quạt tản nhiệt, cập nhật hệ điều hành và phần mềm diệt virus`,
        r`Thiết kế trang web giới thiệu phòng máy`,
        r`Soạn giáo án môn Tin học`,
        r`Chụp ảnh quảng cáo cho nhà trường`,
      ],
      answer: 0,
      explain: r`Bảo trì định kì là chăm sóc máy theo lịch để máy chạy ổn định và ít hỏng: làm sạch bụi, kiểm tra tản nhiệt, cập nhật phần mềm, kiểm tra ổ cứng. Các việc còn lại thuộc nghề khác.`,
    },
    {
      q: r`Cho bảng KetQua như dưới đây. Câu truy vấn sau trả về những tên nào, theo đúng thứ tự?`,
      table: {
        head: ["MaHS", "Ten", "Lop", "Diem"],
        rows: [
          ["HS1", "An", "12A1", "7.5"],
          ["HS2", "Bình", "12A2", "9.0"],
          ["HS3", "Chi", "12A1", "8.5"],
          ["HS4", "Dũng", "12A1", "9.5"],
          ["HS5", "Em", "12A2", "8.0"],
          ["HS6", "Giang", "12A1", "8.0"],
        ],
      },
      figure: code(`SELECT Ten FROM KetQua
WHERE Lop = '12A1' AND Diem >= 8
ORDER BY Diem DESC;`),
      options: [r`Bình, Dũng, Chi`, r`Dũng, Chi, Giang, An`, r`Giang, Chi, Dũng`, r`Dũng, Chi, Giang`],
      answer: 3,
      steps: [
        r`$\texttt{WHERE}$ giữ những dòng thoả cả hai điều kiện (vì có $\texttt{AND}$): lớp 12A1 và điểm từ 8 trở lên.`,
        r`Các dòng lớp 12A1: An 7.5, Chi 8.5, Dũng 9.5, Giang 8.0. An bị loại vì 7.5 nhỏ hơn 8.`,
        r`Bình và Em có điểm cao nhưng ở lớp 12A2 nên bị loại.`,
        r`$\texttt{ORDER BY Diem DESC}$ xếp theo điểm giảm dần: Dũng 9.5, Chi 8.5, Giang 8.0.`,
        r`Kết quả: Dũng, Chi, Giang.`,
      ],
    },
    {
      q: r`Cho bảng HocSinh như dưới đây. Câu truy vấn $\texttt{SELECT COUNT(*) FROM HocSinh WHERE DiemTin >= 8;}$ trả về giá trị nào?`,
      table: {
        head: ["HoTen", "DiemTin"],
        rows: [
          ["An", "8.5"],
          ["Bình", "7.0"],
          ["Chi", "9.0"],
          ["Dũng", "8.0"],
          ["Hà", "6.5"],
          ["Khoa", "8.0"],
        ],
      },
      options: [r`3`, r`4`, r`5`, r`6`],
      answer: 1,
      steps: [
        r`$\texttt{COUNT(*)}$ đếm số bản ghi thoả mãn điều kiện ở $\texttt{WHERE}$.`,
        r`Xét $\texttt{DiemTin >= 8}$: An (8.5) đạt, Bình (7.0) không, Chi (9.0) đạt.`,
        r`Dũng (8.0) đạt vì dấu $\ge$ lấy cả 8. Hà (6.5) không. Khoa (8.0) đạt.`,
        r`Có 4 bản ghi thoả mãn, câu truy vấn trả về 4.`,
      ],
    },
    {
      q: r`Ổ cứng của máy chủ chứa cơ sở dữ liệu thư viện bị hỏng đột ngột. Biện pháp nào giúp lấy lại được dữ liệu?`,
      options: [
        r`Đặt mật khẩu mạnh cho tài khoản quản trị`,
        r`Phân quyền chỉ cho thủ thư được sửa dữ liệu`,
        r`Sao lưu cơ sở dữ liệu định kì và cất bản sao ở thiết bị hoặc nơi khác`,
        r`Dùng giao thức HTTPS khi truy cập`,
      ],
      answer: 2,
      explain: r`Khi thiết bị lưu trữ hỏng, chỉ có bản sao lưu cất ở nơi khác mới giúp phục hồi dữ liệu. Mật khẩu, phân quyền và HTTPS chống truy cập trái phép, không cứu được dữ liệu khi phần cứng hỏng.`,
    },
    {
      q: r`Một phần mềm nguồn mở được phát hành theo giấy phép GNU GPL. Người dùng được phép làm gì?`,
      options: [
        r`Chỉ được dùng, không được xem mã nguồn`,
        r`Xem, sửa mã nguồn và phân phối lại, với điều kiện bản phân phối lại cũng theo GPL và kèm mã nguồn`,
        r`Sửa mã nguồn rồi bán như phần mềm đóng, giữ kín mã nguồn`,
        r`Chỉ được dùng thử trong 30 ngày`,
      ],
      answer: 1,
      explain: r`GPL cho mọi người quyền chạy, nghiên cứu, sửa đổi và phân phối lại phần mềm. Đổi lại, bản sửa đổi khi phân phối cũng phải theo GPL và công khai mã nguồn, nên không được biến nó thành phần mềm đóng.`,
    },
    {
      q: r`Chương trình Python sau in ra kết quả nào?`,
      figure: code(`a = [4, 1, 3, 2]
for i in range(len(a) - 1):
    if a[i] > a[i + 1]:
        a[i], a[i + 1] = a[i + 1], a[i]
print(a)`),
      options: [r`$\texttt{[1, 2, 3, 4]}$`, r`$\texttt{[4, 3, 2, 1]}$`, r`$\texttt{[1, 3, 4, 2]}$`, r`$\texttt{[1, 3, 2, 4]}$`],
      answer: 3,
      steps: [
        r`$\texttt{len(a) - 1}$ bằng 3, nên $i$ nhận 0, 1, 2. Mỗi lần so sánh hai phần tử cạnh nhau và đổi chỗ nếu phần tử trước lớn hơn.`,
        r`$i = 0$: so sánh 4 và 1, $4 > 1$ nên đổi chỗ: $\texttt{[1, 4, 3, 2]}$.`,
        r`$i = 1$: so sánh 4 và 3, đổi chỗ: $\texttt{[1, 3, 4, 2]}$.`,
        r`$i = 2$: so sánh 4 và 2, đổi chỗ: $\texttt{[1, 3, 2, 4]}$.`,
        r`Vòng lặp chỉ chạy một lượt nên danh sách chưa được sắp xếp xong. Chương trình in ra $\texttt{[1, 3, 2, 4]}$.`,
      ],
    },
    {
      q: r`Chương trình Python sau in ra kết quả nào?`,
      figure: code(`s = "Tin hoc 12"
t = ""
for ch in s:
    if ch.isdigit():
        t = ch + t
print(t + s[:3].upper())`),
      options: [r`21TIN`, r`12TIN`, r`21Tin`, r`TIN21`],
      answer: 0,
      steps: [
        r`Vòng lặp duyệt từng kí tự của $\texttt{s}$. $\texttt{isdigit()}$ chỉ đúng với kí tự chữ số, ở đây là "1" và "2".`,
        r`Gặp "1": $\texttt{t = "1" + ""}$, nên $\texttt{t}$ là "1".`,
        r`Gặp "2": $\texttt{t = "2" + "1"}$, nên $\texttt{t}$ là "21". Kí tự mới được ghép vào đầu xâu nên thứ tự bị đảo.`,
        r`$\texttt{s[:3]}$ lấy 3 kí tự đầu "Tin", $\texttt{upper()}$ đổi thành "TIN".`,
        r`Chương trình in ra 21TIN.`,
      ],
    },
    {
      q: r`Chương trình Python sau in ra giá trị nào?`,
      figure: code(`x = 7
y = 4
print((x > 5) and not (y % 2 == 0))`),
      options: [r`True`, r`Báo lỗi`, r`False`, r`None`],
      answer: 2,
      steps: [
        r`$\texttt{x > 5}$: $7 > 5$ nên là $\texttt{True}$.`,
        r`$\texttt{y \% 2 == 0}$: $4$ chia $2$ dư $0$ nên là $\texttt{True}$.`,
        r`$\texttt{not True}$ là $\texttt{False}$.`,
        r`$\texttt{True and False}$ là $\texttt{False}$. Chương trình in ra $\texttt{False}$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Trường xây phòng thực hành mới có 30 máy tính và 1 máy chủ học liệu. Nhà trường có hai switch 24 cổng và một router nối Internet. Router bật DHCP, cấp cho các máy địa chỉ từ 192.168.20.100 đến 192.168.20.200, mặt nạ mạng con 255.255.255.0. Máy chủ học liệu được đặt địa chỉ IP tĩnh 192.168.20.10.`,
      statements: [
        {
          text: r`Một switch 24 cổng không đủ cổng để cắm cáp cho 30 máy tính, nên phải dùng cả hai switch nối với nhau.`,
          answer: true,
          explain: r`30 máy cần ít nhất 30 cổng, chưa kể máy chủ và cổng nối lên router. Hai switch nối với nhau bằng một sợi cáp cho đủ cổng, các máy vẫn ở chung một mạng cục bộ.`,
        },
        {
          text: r`Nếu đổi địa chỉ tĩnh của máy chủ thành 192.168.20.150 thì không có nguy cơ trùng địa chỉ với máy khác.`,
          answer: false,
          explain: r`192.168.20.150 nằm trong dải 192.168.20.100 đến 192.168.20.200 mà DHCP đang cấp phát, nên router có thể cấp đúng địa chỉ đó cho một máy học sinh, gây trùng địa chỉ. Địa chỉ tĩnh nên đặt ngoài dải DHCP, như 192.168.20.10.`,
        },
        {
          text: r`Một máy học sinh được cấp địa chỉ 192.168.20.120 trao đổi trực tiếp được với máy chủ học liệu trong mạng cục bộ, không cần đi qua router.`,
          answer: true,
          steps: [
            r`Mặt nạ 255.255.255.0: ba số đầu là phần mạng.`,
            r`Máy học sinh 192.168.20.120 và máy chủ 192.168.20.10 có cùng phần mạng 192.168.20.`,
            r`Hai máy cùng mạng con và cùng nối qua switch, nên trao đổi trực tiếp với nhau. Router chỉ cần khi ra ngoài mạng con. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Để học sinh gõ tên hoclieu.truong.vn thay cho địa chỉ 192.168.20.10, cần nhờ dịch vụ DHCP đổi tên đó thành địa chỉ IP.`,
          answer: false,
          explain: r`Đổi tên miền thành địa chỉ IP là việc của DNS, không phải DHCP. Cần khai báo trên máy chủ DNS mà các máy đang dùng rằng tên hoclieu.truong.vn ứng với địa chỉ 192.168.20.10.`,
        },
      ],
    },
    {
      q: r`Bạn Thảo viết trang thời khoá biểu như sau.`,
      figure: code(`<style>
  td { color: black; }
  .le { background: yellow; }
  tr.dau td { font-weight: bold; }
  #homnay { color: red; }
  td.le { color: blue; }
</style>
<table>
  <tr class="dau">
    <td>Thứ</td><td>Môn</td>
  </tr>
  <tr>
    <td class="le">Hai</td><td>Toán</td>
  </tr>
  <tr>
    <td id="homnay" class="le">Ba</td>
    <td>Tin</td>
  </tr>
</table>`),
      statements: [
        {
          text: r`Chữ "Ba" hiển thị màu xanh dương.`,
          answer: false,
          steps: [
            r`Ô "Ba" (dòng 16) có $\texttt{id="homnay"}$ và $\texttt{class="le"}$, nên ba quy tắc đặt màu chữ cùng áp dụng: $\texttt{td}$ (đen), $\texttt{td.le}$ (xanh dương), $\texttt{\#homnay}$ (đỏ).`,
            r`Bộ chọn id có mức ưu tiên cao hơn bộ chọn gồm một lớp và một tên thẻ, dù $\texttt{td.le}$ được viết sau.`,
            r`Chữ "Ba" màu đỏ. Phát biểu sai.`,
          ],
        },
        {
          text: r`Chữ "Hai" hiển thị màu xanh dương.`,
          answer: true,
          steps: [
            r`Ô "Hai" (dòng 13) có $\texttt{class="le"}$, không có id. Hai quy tắc đặt màu chữ áp dụng: $\texttt{td}$ (đen) và $\texttt{td.le}$ (xanh dương).`,
            r`$\texttt{td.le}$ có thêm một lớp nên ưu tiên cao hơn $\texttt{td}$.`,
            r`Chữ "Hai" màu xanh dương. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Chữ "Hai" được in đậm.`,
          answer: false,
          explain: r`Bộ chọn $\texttt{tr.dau td}$ chỉ chọn các ô nằm trong hàng có lớp $\texttt{dau}$, tức hàng đầu tiên ("Thứ", "Môn"). Hàng chứa "Hai" không có lớp này nên chữ "Hai" không in đậm.`,
        },
        {
          text: r`Cả hai ô "Hai" và "Ba" đều có nền màu vàng.`,
          answer: true,
          explain: r`Cả hai ô đều có $\texttt{class="le"}$, và không có quy tắc nào khác đặt màu nền cho chúng, nên quy tắc $\texttt{.le}$ tô nền vàng cho cả hai. Việc ô "Ba" có thêm id chỉ đổi màu chữ.`,
        },
      ],
    },
    {
      q: r`Phòng học lớp 12A2 có một tivi thông minh và Wi-Fi của trường. Cô giáo có laptop, máy in nối với laptop của cô bằng cáp USB và đã được bật chia sẻ trong mạng. Học sinh muốn gửi ảnh và video từ điện thoại sang laptop của cô để làm bài trình chiếu.`,
      statements: [
        {
          text: r`Muốn hiện màn hình laptop lên tivi, cách duy nhất là nối hai thiết bị bằng cáp HDMI.`,
          answer: false,
          explain: r`Ngoài cáp HDMI, có thể chiếu màn hình không dây (ví dụ chuẩn Miracast hoặc tính năng phản chiếu màn hình của tivi) nếu laptop và tivi cùng hỗ trợ và thường phải ở chung mạng Wi-Fi.`,
        },
        {
          text: r`Để gửi ảnh qua Bluetooth, điện thoại và laptop cần bật Bluetooth, ghép đôi với nhau và ở gần nhau.`,
          answer: true,
          explain: r`Bluetooth là kết nối không dây tầm ngắn (thường khoảng 10 m). Hai thiết bị phải bật Bluetooth và ghép đôi (pair) một lần trước khi gửi tệp cho nhau.`,
        },
        {
          text: r`Với một video dung lượng 2 GB, gửi qua Wi-Fi trong cùng mạng thường nhanh hơn nhiều so với gửi qua Bluetooth.`,
          answer: true,
          explain: r`Tốc độ truyền tệp qua Bluetooth chỉ vài megabit mỗi giây, còn Wi-Fi đạt hàng chục đến hàng trăm megabit mỗi giây. Tệp lớn nên gửi qua Wi-Fi, ổ lưu trữ trực tuyến hoặc cáp.`,
        },
        {
          text: r`Khi laptop của cô giáo đã tắt, các máy khác trong mạng vẫn in được qua máy in đã chia sẻ đó.`,
          answer: false,
          explain: r`Máy in chỉ nối với laptop của cô qua cáp USB; các máy khác gửi lệnh in đến laptop, rồi laptop chuyển cho máy in. Laptop tắt thì không ai in qua mạng được. Muốn in độc lập, cần máy in có cổng mạng hoặc Wi-Fi.`,
        },
      ],
    },
    {
      q: r`Bạn Khoa quản lí câu lạc bộ bằng một hệ quản trị cơ sở dữ liệu. Bảng ThanhVien có dữ liệu như dưới đây (SoBuoi là số buổi đã tham gia). Lúc 8 giờ, Khoa tạo một bản sao lưu cơ sở dữ liệu. Sau đó Khoa chạy lần lượt hai câu lệnh SQL bên dưới.`,
      table: {
        head: ["MaTV", "HoTen", "Lop", "SoBuoi"],
        rows: [
          ["TV01", "Lan", "12A1", "15"],
          ["TV02", "Huy", "11A2", "8"],
          ["TV03", "Mai", "12A1", "20"],
          ["TV04", "Nam", "10A3", "5"],
          ["TV05", "Vy", "11A2", "12"],
        ],
      },
      figure: code(`UPDATE ThanhVien SET SoBuoi = SoBuoi + 2
WHERE Lop = '11A2';

DELETE FROM ThanhVien WHERE SoBuoi < 10;`),
      statements: [
        {
          text: r`Sau câu lệnh UPDATE, thành viên TV02 có SoBuoi bằng 10.`,
          answer: true,
          steps: [
            r`Câu lệnh UPDATE (dòng 1 và 2) cộng thêm 2 vào SoBuoi của những dòng có Lop là 11A2.`,
            r`Lớp 11A2 có TV02 (8 buổi) và TV05 (12 buổi).`,
            r`TV02: $8 + 2 = 10$. TV05: $12 + 2 = 14$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Sau cả hai câu lệnh, bảng ThanhVien còn 3 bản ghi.`,
          answer: false,
          steps: [
            r`Sau UPDATE, SoBuoi là: TV01 15, TV02 10, TV03 20, TV04 5, TV05 14.`,
            r`Câu lệnh DELETE (dòng 4) xoá các dòng có SoBuoi nhỏ hơn 10.`,
            r`Chỉ TV04 (5 buổi) bị xoá. TV02 có 10 buổi, không nhỏ hơn 10, nên được giữ lại nhờ lệnh UPDATE chạy trước.`,
            r`Bảng còn 4 bản ghi. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu Khoa quên mệnh đề WHERE và chạy $\texttt{DELETE FROM ThanhVien;}$ thì chỉ bản ghi đầu tiên của bảng bị xoá.`,
          answer: false,
          explain: r`Không có WHERE thì câu lệnh DELETE áp dụng cho mọi dòng: toàn bộ bản ghi của bảng bị xoá (bảng vẫn còn, nhưng rỗng). Vì vậy nên sao lưu trước khi chạy lệnh xoá hoặc sửa hàng loạt.`,
        },
        {
          text: r`Nếu phục hồi cơ sở dữ liệu từ bản sao lưu lúc 8 giờ, bảng ThanhVien trở lại như trước hai câu lệnh: có lại TV04 và TV02 có SoBuoi bằng 8.`,
          answer: true,
          explain: r`Bản sao lưu lưu lại trạng thái dữ liệu tại thời điểm tạo. Phục hồi từ đó đưa dữ liệu về đúng lúc 8 giờ, nên mọi thay đổi sau đó (cả UPDATE và DELETE) đều mất.`,
        },
      ],
    },
  ],
};

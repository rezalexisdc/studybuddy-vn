// Đề luyện thi tốt nghiệp THPT môn Tin học, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Phần II: câu 1, 2 là phần chung; câu 3, 4 là phần riêng định hướng Tin học ứng dụng (xem NOTES.md).
import { code } from "../code.js";
const r = String.raw;

export default {
  part1: [
    {
      q: r`Một trợ lí ảo đọc câu hỏi viết bằng tiếng Việt của học sinh rồi trả lời bằng những câu văn tự nhiên. Việc đó thể hiện rõ nhất khả năng nào của trí tuệ nhân tạo?`,
      options: [r`Điều khiển thiết bị cơ khí`, r`Lưu trữ dữ liệu dung lượng lớn`, r`Hiểu ngôn ngữ`, r`Truyền dữ liệu tốc độ cao`],
      answer: 2,
      explain: r`Đọc hiểu câu hỏi và tạo câu trả lời bằng ngôn ngữ của con người là khả năng hiểu ngôn ngữ, một đặc trưng của trí tuệ nhân tạo. Lưu trữ hay truyền dữ liệu thì máy tính thông thường cũng làm được.`,
    },
    {
      q: r`Phát biểu nào sau đây đúng về trí tuệ nhân tạo hẹp (AI yếu)?`,
      options: [
        r`Được xây dựng để làm tốt một nhiệm vụ cụ thể, ví dụ nhận dạng khuôn mặt`,
        r`Có thể tự học để làm mọi công việc trí tuệ như con người`,
        r`Có ý thức và cảm xúc giống con người`,
        r`Hiện chưa có sản phẩm nào trong thực tế`,
      ],
      answer: 0,
      explain: r`AI hẹp chỉ giỏi trong phạm vi nhiệm vụ nó được xây dựng (nhận dạng khuôn mặt, dịch máy, gợi ý phim...). Các hệ thống AI đang dùng hiện nay đều thuộc loại này. Làm được mọi việc như con người là mục tiêu của AI tổng quát (AI mạnh).`,
    },
    {
      q: r`Thiết bị nào dùng để kết nối mạng cục bộ của gia đình với Internet và chọn đường đi cho các gói tin giữa hai mạng đó?`,
      options: [r`Switch`, r`Router`, r`Hub`, r`Cáp mạng`],
      answer: 1,
      explain: r`Router (bộ định tuyến) nối các mạng khác nhau và chọn đường đi cho gói tin. Switch và hub chỉ nối các thiết bị trong cùng một mạng cục bộ.`,
    },
    {
      q: r`So với hub, switch có ưu điểm nào sau đây?`,
      options: [
        r`Phát được sóng Wi-Fi cho điện thoại`,
        r`Tự cấp địa chỉ IP công cộng cho các máy`,
        r`Biến tín hiệu số thành tín hiệu trên đường dây điện thoại`,
        r`Chỉ chuyển dữ liệu đến đúng cổng nối với thiết bị nhận, dựa vào địa chỉ MAC`,
      ],
      answer: 3,
      explain: r`Hub gửi dữ liệu nhận được ra tất cả các cổng. Switch ghi nhớ địa chỉ MAC của thiết bị ở từng cổng nên chỉ chuyển dữ liệu đến đúng cổng cần nhận, mạng ít va chạm tín hiệu và nhanh hơn.`,
    },
    {
      q: r`Địa chỉ nào sau đây là một địa chỉ IPv4 hợp lệ?`,
      options: [r`192.168.1.256`, r`172.16.300.1`, r`10.0.0.15`, r`192.168.1`],
      answer: 2,
      explain: r`Địa chỉ IPv4 gồm đúng 4 số, mỗi số từ 0 đến 255, cách nhau bằng dấu chấm. Hai phương án đầu có số lớn hơn 255, phương án cuối chỉ có 3 số.`,
    },
    {
      q: r`Khi bạn gõ một tên miền vào trình duyệt, hệ thống DNS làm việc gì?`,
      options: [
        r`Mã hoá nội dung trang web trước khi gửi`,
        r`Đổi tên miền thành địa chỉ IP của máy chủ`,
        r`Kiểm tra trang web có virus hay không`,
        r`Nén trang web để tải nhanh hơn`,
      ],
      answer: 1,
      explain: r`Máy tính tìm nhau trên Internet bằng địa chỉ IP. DNS (hệ thống tên miền) giống một danh bạ: nó đổi tên miền dễ nhớ thành địa chỉ IP tương ứng.`,
    },
    {
      q: r`Trong nhóm chat của lớp, một bạn gửi tin "nghe nói" về chuyện riêng của một bạn khác, chưa rõ thật giả. Cách ứng xử nào phù hợp nhất?`,
      options: [
        r`Không chia sẻ tiếp và nhắc mọi người dừng lan truyền tin chưa kiểm chứng`,
        r`Chuyển tiếp sang nhóm khác để hỏi xem có đúng không`,
        r`Chụp màn hình đăng lên mạng xã hội để nhiều người cùng xác minh`,
        r`Bình luận trêu đùa vì đây chỉ là nhóm kín`,
      ],
      answer: 0,
      explain: r`Lan truyền tin chưa kiểm chứng về đời tư người khác có thể làm tổn thương họ và vi phạm pháp luật, dù ở nhóm kín. Cách làm đúng là không chia sẻ tiếp và khuyên mọi người dừng lại.`,
    },
    {
      q: r`Trong HTML, thẻ nào tạo tiêu đề mục ở mức cao nhất (chữ lớn nhất theo mặc định)?`,
      options: [r`$\texttt{<title>}$`, r`$\texttt{<head>}$`, r`$\texttt{<h6>}$`, r`$\texttt{<h1>}$`],
      answer: 3,
      explain: r`HTML có sáu mức tiêu đề mục từ $\texttt{<h1>}$ (cao nhất) đến $\texttt{<h6>}$ (thấp nhất). $\texttt{<title>}$ đặt tên trang trên thanh tiêu đề của trình duyệt, không hiển thị trong nội dung trang.`,
    },
    {
      q: r`Trình duyệt hiển thị đoạn mã HTML sau như thế nào?`,
      figure: code(`<ol>
  <li>Toán</li>
  <li>Ngữ văn</li>
  <li>Tin học</li>
</ol>`),
      options: [
        r`Ba dòng, mỗi dòng bắt đầu bằng một dấu chấm tròn`,
        r`Ba dòng được đánh số 1, 2, 3`,
        r`Một dòng gồm ba từ cách nhau bằng dấu phẩy`,
        r`Một bảng có ba hàng`,
      ],
      answer: 1,
      explain: r`$\texttt{<ol>}$ tạo danh sách có thứ tự, mỗi $\texttt{<li>}$ là một mục và được đánh số tự động. Danh sách dùng dấu chấm tròn là $\texttt{<ul>}$.`,
    },
    {
      q: r`Trong thẻ mở $\texttt{<a href="lich.html" target="\_blank">}$ của một liên kết, thuộc tính $\texttt{target="\_blank"}$ có tác dụng gì?`,
      options: [
        r`Làm liên kết không bấm được`,
        r`Tải tệp lich.html về máy`,
        r`Mở trang lich.html trong một thẻ (tab) hoặc cửa sổ mới`,
        r`Bỏ gạch chân của liên kết`,
      ],
      answer: 2,
      explain: r`$\texttt{href}$ cho biết địa chỉ trang đích, còn $\texttt{target="\_blank"}$ yêu cầu trình duyệt mở trang đích ở thẻ hoặc cửa sổ mới thay vì thay thế trang hiện tại.`,
    },
    {
      q: r`Bảng tạo bởi đoạn mã sau có tất cả bao nhiêu ô (tính cả ô tiêu đề)?`,
      figure: code(`<table border="1">
  <tr><th>Thứ</th><th>Sáng</th><th>Chiều</th></tr>
  <tr><td>Hai</td><td colspan="2">Tin học</td></tr>
  <tr><td>Ba</td><td>Toán</td><td>Ngữ văn</td></tr>
</table>`),
      options: [r`8`, r`9`, r`7`, r`6`],
      answer: 0,
      steps: [
        r`Mỗi thẻ $\texttt{<th>}$ hoặc $\texttt{<td>}$ tạo ra một ô.`,
        r`Hàng 1 có 3 thẻ $\texttt{<th>}$: 3 ô.`,
        r`Hàng 2 có 2 thẻ $\texttt{<td>}$: 2 ô. Ô "Tin học" có $\texttt{colspan="2"}$ nên rộng bằng hai cột nhưng vẫn là một ô.`,
        r`Hàng 3 có 3 thẻ $\texttt{<td>}$: 3 ô.`,
        r`Tổng cộng: $3 + 2 + 3 = 8$ ô.`,
      ],
    },
    {
      q: r`Biểu mẫu đăng kí câu lạc bộ cần mục "Giới tính" chỉ cho chọn một trong hai giá trị Nam, Nữ. Nên dùng phần tử nào?`,
      options: [
        r`$\texttt{<input type="checkbox">}$`,
        r`$\texttt{<input type="text">}$`,
        r`$\texttt{<input type="password">}$`,
        r`$\texttt{<input type="radio">}$`,
      ],
      answer: 3,
      explain: r`Các nút $\texttt{radio}$ có cùng thuộc tính $\texttt{name}$ chỉ cho chọn một giá trị trong nhóm. $\texttt{checkbox}$ cho chọn nhiều giá trị cùng lúc.`,
    },
    {
      q: r`Quy tắc CSS nào sau đây viết đúng cú pháp để chữ trong mọi đoạn văn có màu xanh dương?`,
      options: [
        r`$\texttt{p \{ color: blue; \}}$`,
        r`$\texttt{p ( color = blue )}$`,
        r`$\texttt{<p color: blue>}$`,
        r`$\texttt{p: color \{ blue \}}$`,
      ],
      answer: 0,
      explain: r`Một quy tắc CSS gồm bộ chọn, rồi đến các khai báo đặt trong cặp ngoặc nhọn. Mỗi khai báo có dạng thuộc tính, dấu hai chấm, giá trị, và kết thúc bằng dấu chấm phẩy.`,
    },
    {
      q: r`Quy tắc $\texttt{.ghichu \{ font-style: italic; \}}$ áp dụng cho phần tử nào?`,
      options: [
        r`Phần tử có $\texttt{id="ghichu"}$`,
        r`Mọi phần tử có $\texttt{class="ghichu"}$`,
        r`Mọi thẻ có tên $\texttt{<ghichu>}$`,
        r`Mọi phần tử trên trang`,
      ],
      answer: 1,
      explain: r`Bộ chọn bắt đầu bằng dấu chấm là bộ chọn lớp: nó chọn mọi phần tử có thuộc tính $\texttt{class}$ mang tên đó. Bộ chọn theo $\texttt{id}$ bắt đầu bằng dấu thăng.`,
    },
    {
      q: r`Cho đoạn mã HTML và CSS sau. Dòng chữ "Nộp bài trước thứ Sáu" hiển thị màu gì?`,
      figure: code(`<p id="tb" class="nho">Nộp bài trước thứ Sáu</p>

/* CSS */
p { color: black; }
#tb { color: blue; }
.nho { color: gray; }`),
      options: [r`Đen`, r`Xám`, r`Vừa xám vừa xanh`, r`Xanh dương`],
      answer: 3,
      steps: [
        r`Cả ba quy tắc đều chọn trúng đoạn văn này: theo tên thẻ $\texttt{p}$, theo định danh $\texttt{\#tb}$, theo lớp $\texttt{.nho}$.`,
        r`Khi nhiều quy tắc cùng đặt một thuộc tính, quy tắc có bộ chọn ưu tiên cao hơn sẽ thắng: định danh (id) cao hơn lớp (class), lớp cao hơn tên thẻ.`,
        r`Thứ tự viết trước sau chỉ dùng để phân xử khi hai bộ chọn có cùng mức ưu tiên.`,
        r`Bộ chọn $\texttt{\#tb}$ có mức ưu tiên cao nhất, nên chữ có màu xanh dương.`,
      ],
    },
    {
      q: r`Công việc nào sau đây là việc chính của người làm nghề quản trị mạng?`,
      options: [
        r`Vẽ hình minh hoạ cho sách báo`,
        r`Viết mã nguồn cho trò chơi trên điện thoại`,
        r`Cài đặt, cấu hình và giám sát để hệ thống mạng của tổ chức chạy ổn định, an toàn`,
        r`Nhập số liệu kế toán vào bảng tính`,
      ],
      answer: 2,
      explain: r`Người quản trị mạng thiết lập, cấu hình thiết bị mạng, theo dõi và xử lí sự cố, bảo đảm mạng của tổ chức hoạt động thông suốt và an toàn.`,
    },
    {
      q: r`Trong một bảng của cơ sở dữ liệu quan hệ, khoá chính là`,
      options: [
        r`trường có kiểu dữ liệu số`,
        r`trường (hoặc nhóm trường) có giá trị không trùng nhau, dùng để phân biệt các bản ghi`,
        r`trường đứng đầu tiên trong bảng`,
        r`mật khẩu để mở bảng`,
      ],
      answer: 1,
      explain: r`Khoá chính là một trường hoặc nhóm trường mà giá trị xác định duy nhất mỗi bản ghi: không có hai bản ghi trùng giá trị khoá chính và khoá chính không được để trống.`,
    },
    {
      q: r`Cho bảng HocSinh như dưới đây. Câu truy vấn sau trả về bao nhiêu dòng?`,
      table: {
        head: ["MaHS", "HoTen", "Lop", "DiemTin"],
        rows: [
          ["H01", "An", "12A1", "8.5"],
          ["H02", "Bình", "12A2", "6.0"],
          ["H03", "Chi", "12A1", "9.0"],
          ["H04", "Dũng", "12A1", "7.0"],
          ["H05", "Giang", "12A2", "8.0"],
        ],
      },
      figure: code(`SELECT HoTen
FROM HocSinh
WHERE Lop = '12A1' AND DiemTin >= 8;`),
      options: [r`1`, r`3`, r`2`, r`5`],
      answer: 2,
      steps: [
        r`Mệnh đề $\texttt{WHERE}$ có hai điều kiện nối bằng $\texttt{AND}$, nên một dòng phải thoả mãn cả hai mới được chọn.`,
        r`Điều kiện lớp 12A1: còn lại An, Chi, Dũng.`,
        r`Điều kiện điểm từ 8 trở lên: An (8.5) đạt, Chi (9.0) đạt, Dũng (7.0) không đạt.`,
        r`Giang có điểm 8.0 nhưng học lớp 12A2 nên không được chọn.`,
        r`Kết quả có 2 dòng: An và Chi.`,
      ],
    },
    {
      q: r`MySQL, Microsoft SQL Server và PostgreSQL đều là`,
      options: [r`hệ quản trị cơ sở dữ liệu`, r`hệ điều hành`, r`ngôn ngữ lập trình`, r`trình duyệt web`],
      answer: 0,
      explain: r`Đây là các hệ quản trị cơ sở dữ liệu: phần mềm cung cấp công cụ để tạo lập, cập nhật, truy xuất và bảo vệ cơ sở dữ liệu.`,
    },
    {
      q: r`Việc nào sau đây KHÔNG phải là chức năng của hệ điều hành?`,
      options: [
        r`Quản lí tệp và thư mục trên ổ đĩa`,
        r`Phân phối bộ nhớ và thời gian xử lí của CPU cho các chương trình`,
        r`Cung cấp giao diện để người dùng làm việc với máy tính`,
        r`Soạn thảo và trình bày văn bản`,
      ],
      answer: 3,
      explain: r`Hệ điều hành quản lí thiết bị, tệp, tiến trình và cung cấp giao diện cho người dùng. Soạn thảo văn bản là việc của phần mềm ứng dụng.`,
    },
    {
      q: r`Phần mềm nào sau đây là phần mềm nguồn mở?`,
      options: [r`Microsoft Word`, r`Adobe Photoshop`, r`Inkscape`, r`Microsoft Windows`],
      answer: 2,
      explain: r`Inkscape là phần mềm vẽ đồ hoạ vectơ nguồn mở: mã nguồn được công bố, ai cũng được dùng, sửa và chia sẻ theo giấy phép của nó. Ba phần mềm còn lại là phần mềm thương mại nguồn đóng.`,
    },
    {
      q: r`Trong Python, lệnh $\texttt{print(7 // 2 + 7 \% 2)}$ in ra giá trị nào?`,
      options: [r`4`, r`4.5`, r`3`, r`3.5`],
      answer: 0,
      steps: [
        r`$\texttt{//}$ là phép chia lấy phần nguyên: $\texttt{7 // 2}$ bằng 3.`,
        r`$\texttt{\%}$ là phép chia lấy phần dư: $\texttt{7 \% 2}$ bằng 1.`,
        r`Tổng: $3 + 1 = 4$. Chương trình in ra 4.`,
      ],
    },
    {
      q: r`Chương trình Python sau in ra giá trị nào?`,
      figure: code(`s = 0
for i in range(1, 6):
    if i % 2 == 1:
        s = s + i
print(s)`),
      options: [r`15`, r`6`, r`25`, r`9`],
      answer: 3,
      steps: [
        r`$\texttt{range(1, 6)}$ cho $i$ lần lượt nhận các giá trị 1, 2, 3, 4, 5 (không lấy 6).`,
        r`Điều kiện $\texttt{i \% 2 == 1}$ chỉ đúng khi $i$ lẻ, tức là $i$ bằng 1, 3, 5.`,
        r`$i = 1$: $s = 0 + 1 = 1$. Với $i = 2$ không làm gì.`,
        r`$i = 3$: $s = 1 + 3 = 4$. Với $i = 4$ không làm gì.`,
        r`$i = 5$: $s = 4 + 5 = 9$.`,
        r`Hết vòng lặp, chương trình in ra 9.`,
      ],
    },
    {
      q: r`Số 13 trong hệ thập phân được viết trong hệ nhị phân là`,
      options: [r`1011`, r`1101`, r`1110`, r`1001`],
      answer: 1,
      steps: [
        r`Tách 13 thành tổng các luỹ thừa của 2: $13 = 8 + 4 + 1$.`,
        r`Tức là $13 = 1 \cdot 2^3 + 1 \cdot 2^2 + 0 \cdot 2^1 + 1 \cdot 2^0$.`,
        r`Viết các hệ số từ trái sang phải: 1101.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Một văn phòng nhỏ có 5 máy tính để bàn và 1 máy in có cổng mạng, tất cả nối bằng cáp vào một switch. Switch nối với router do nhà mạng cung cấp để ra Internet. Các máy được đặt địa chỉ IP tĩnh dạng 192.168.1.x với mặt nạ mạng con 255.255.255.0. Nhân viên muốn dùng thêm laptop và điện thoại qua Wi-Fi.`,
      statements: [
        {
          text: r`Switch là thiết bị nối các máy tính và máy in của văn phòng thành một mạng cục bộ (LAN).`,
          answer: true,
          explain: r`Switch có nhiều cổng để cắm cáp mạng, nối các thiết bị trong cùng một mạng cục bộ và chuyển dữ liệu giữa chúng.`,
        },
        {
          text: r`Để laptop và điện thoại vào mạng không dây, văn phòng cần một điểm truy cập không dây (access point) hoặc router có sẵn chức năng phát Wi-Fi.`,
          answer: true,
          explain: r`Access point phát sóng Wi-Fi và nối các thiết bị không dây vào mạng có dây. Nhiều router gia đình đã tích hợp sẵn chức năng này.`,
        },
        {
          text: r`Với mặt nạ 255.255.255.0, máy có địa chỉ 192.168.1.25 và máy có địa chỉ 192.168.2.25 thuộc cùng một mạng con.`,
          answer: false,
          steps: [
            r`Mặt nạ 255.255.255.0 cho biết ba số đầu của địa chỉ là phần mạng, số cuối là phần máy.`,
            r`Máy thứ nhất có phần mạng 192.168.1, máy thứ hai có phần mạng 192.168.2.`,
            r`Hai phần mạng khác nhau nên hai máy thuộc hai mạng con khác nhau. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu router bị hỏng thì các máy tính trong văn phòng không in được qua máy in mạng nữa.`,
          answer: false,
          explain: r`Máy tính và máy in cùng nối vào switch và có địa chỉ IP tĩnh trong cùng mạng con, nên chúng vẫn trao đổi được với nhau qua switch. Router hỏng chỉ làm mất kết nối ra Internet.`,
        },
      ],
    },
    {
      q: r`Cho chương trình Python sau, dùng để lọc điểm của một nhóm học sinh.`,
      figure: code(`def loc(a, k):
    b = []
    for x in a:
        if x >= k:
            b.append(x)
    return b

diem = [6.5, 8.0, 4.5, 9.0, 7.5]
gioi = loc(diem, 8)
print(len(gioi), gioi)`),
      statements: [
        {
          text: r`Hàm $\texttt{loc}$ có hai tham số là $\texttt{a}$ và $\texttt{k}$.`,
          answer: true,
          explain: r`Dòng 1 khai báo $\texttt{def loc(a, k)}$: hai tên trong ngoặc là hai tham số. Khi gọi $\texttt{loc(diem, 8)}$ thì $\texttt{a}$ nhận danh sách $\texttt{diem}$, còn $\texttt{k}$ nhận giá trị 8.`,
        },
        {
          text: r`Sau khi chương trình chạy xong, danh sách $\texttt{diem}$ chỉ còn 2 phần tử.`,
          answer: false,
          explain: r`Hàm chỉ đọc từng phần tử của $\texttt{a}$ và thêm phần tử đạt yêu cầu vào danh sách mới $\texttt{b}$. Không có lệnh nào xoá hay sửa $\texttt{a}$, nên $\texttt{diem}$ vẫn đủ 5 phần tử.`,
        },
        {
          text: r`Chương trình in ra: $\texttt{2 [8.0, 9.0]}$`,
          answer: true,
          steps: [
            r`Gọi $\texttt{loc(diem, 8)}$: bắt đầu với $\texttt{b = []}$ và $k = 8$.`,
            r`$x = 6.5$: không thoả mãn $x \ge 8$, bỏ qua.`,
            r`$x = 8.0$: thoả mãn, $\texttt{b}$ thành $\texttt{[8.0]}$.`,
            r`$x = 4.5$: bỏ qua. $x = 9.0$: thoả mãn, $\texttt{b}$ thành $\texttt{[8.0, 9.0]}$.`,
            r`$x = 7.5$: bỏ qua. Hàm trả về $\texttt{[8.0, 9.0]}$, gán cho $\texttt{gioi}$.`,
            r`$\texttt{len(gioi)}$ bằng 2, nên chương trình in ra $\texttt{2 [8.0, 9.0]}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu sửa điều kiện ở dòng 4 thành $\texttt{x > k}$ thì kết quả in ra vẫn như cũ.`,
          answer: false,
          explain: r`Với $\texttt{x > k}$, điểm 8.0 không còn được chọn vì 8.0 không lớn hơn 8. Khi đó chương trình in ra $\texttt{1 [9.0]}$.`,
        },
      ],
    },
    {
      q: r`Thư viện trường dùng một hệ quản trị cơ sở dữ liệu để quản lí việc mượn sách. Bảng Sach có dữ liệu như dưới đây. Bảng MuonSach(MaPhieu, MaSach, MaHS, NgayMuon) ghi lại mỗi lượt mượn: một học sinh mượn một cuốn sách vào một ngày. Một cuốn sách có thể được mượn nhiều lượt.`,
      table: {
        head: ["MaSach", "TenSach", "TheLoai", "SoLuong"],
        rows: [
          ["S01", "Dế Mèn phiêu lưu kí", "Văn học", "6"],
          ["S02", "Tin học 12", "Giáo khoa", "3"],
          ["S03", "Lược sử thời gian", "Khoa học", "2"],
          ["S04", "Tắt đèn", "Văn học", "5"],
          ["S05", "Atlat Địa lí", "Tham khảo", "4"],
        ],
      },
      statements: [
        {
          text: r`Trong bảng MuonSach, nên chọn trường MaSach làm khoá chính.`,
          answer: false,
          explain: r`Một cuốn sách được mượn nhiều lượt nên giá trị MaSach lặp lại ở nhiều bản ghi của MuonSach, không dùng để phân biệt các bản ghi được. Khoá chính phù hợp là MaPhieu.`,
        },
        {
          text: r`Trường MaSach của bảng MuonSach là khoá ngoài, tham chiếu đến khoá chính MaSach của bảng Sach.`,
          answer: true,
          explain: r`Khoá ngoài là trường của bảng này nhận giá trị từ khoá chính của bảng khác để liên kết hai bảng. Nhờ MaSach, mỗi lượt mượn cho biết cuốn sách nào được mượn.`,
        },
        {
          text: r`Khi đã khai báo khoá ngoài đó, hệ quản trị cơ sở dữ liệu sẽ từ chối thêm vào MuonSach một lượt mượn có MaSach là S09.`,
          answer: true,
          explain: r`Ràng buộc khoá ngoài yêu cầu giá trị MaSach trong MuonSach phải có sẵn trong bảng Sach. Bảng Sach không có S09 nên lệnh thêm bị từ chối. Đó là cách hệ quản trị giữ cho dữ liệu nhất quán.`,
        },
        {
          text: r`Câu truy vấn $\texttt{SELECT TenSach FROM Sach WHERE SoLuong < 5;}$ trả về 2 dòng.`,
          answer: false,
          steps: [
            r`Câu truy vấn lấy tên những cuốn sách có SoLuong nhỏ hơn 5.`,
            r`Xét từng dòng: S01 có 6 (loại), S02 có 3 (chọn), S03 có 2 (chọn), S04 có 5 (loại vì 5 không nhỏ hơn 5), S05 có 4 (chọn).`,
            r`Kết quả có 3 dòng: Tin học 12, Lược sử thời gian, Atlat Địa lí. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Bạn An dùng một phần mềm soạn thảo web để làm trang giới thiệu câu lạc bộ. Phần mềm sinh ra đoạn mã HTML dưới đây (dòng 1 đến 6) và tệp định dạng style.css (dòng 8 đến 11).`,
      figure: code(`<nav>
  <a href="index.html">Trang chủ</a>
  <a href="#lienhe">Liên hệ</a>
</nav>
<a href="noiquy.html">Nội quy</a>
<h2 id="lienhe" class="muc">Liên hệ</h2>

/* style.css */
nav a { color: white; background: navy; }
.muc { color: green; }
#lienhe { color: red; }`),
      statements: [
        {
          text: r`Tiêu đề "Liên hệ" ở dòng 6 hiển thị màu xanh lá.`,
          answer: false,
          steps: [
            r`Thẻ $\texttt{<h2>}$ ở dòng 6 có cả $\texttt{class="muc"}$ và $\texttt{id="lienhe"}$.`,
            r`Quy tắc $\texttt{.muc}$ đặt màu xanh lá, quy tắc $\texttt{\#lienhe}$ đặt màu đỏ.`,
            r`Bộ chọn theo định danh (id) có mức ưu tiên cao hơn bộ chọn theo lớp (class).`,
            r`Vậy tiêu đề hiển thị màu đỏ. Phát biểu sai.`,
          ],
        },
        {
          text: r`Bấm vào liên kết "Liên hệ" ở dòng 3, trình duyệt chuyển đến phần tử có $\texttt{id="lienhe"}$ ngay trong trang đang xem.`,
          answer: true,
          explain: r`Giá trị $\texttt{href}$ bắt đầu bằng dấu thăng là liên kết đến một vị trí trong chính trang hiện tại: phần tử có $\texttt{id}$ trùng với tên đứng sau dấu thăng.`,
        },
        {
          text: r`Liên kết "Nội quy" ở dòng 5 cũng có chữ trắng trên nền xanh navy.`,
          answer: false,
          explain: r`Bộ chọn $\texttt{nav a}$ chỉ chọn các thẻ $\texttt{<a>}$ nằm bên trong thẻ $\texttt{<nav>}$. Liên kết ở dòng 5 nằm ngoài $\texttt{<nav>}$ nên giữ định dạng mặc định của trình duyệt.`,
        },
        {
          text: r`Để trang web dùng các quy tắc trong tệp style.css, phần $\texttt{<head>}$ của trang cần có thẻ $\texttt{<link rel="stylesheet" href="style.css">}$.`,
          answer: true,
          explain: r`Thẻ $\texttt{<link>}$ với $\texttt{rel="stylesheet"}$ đặt trong $\texttt{<head>}$ là cách nối trang HTML với một tệp CSS bên ngoài. Thiếu thẻ này, trình duyệt không biết đến tệp style.css.`,
        },
      ],
    },
  ],
};

// Đề luyện thi tốt nghiệp THPT môn Tin học, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Phần II: câu 1, 2 là phần chung; câu 3, 4 là phần riêng định hướng Tin học ứng dụng (xem NOTES.md).
import { code } from "../code.js";
const r = String.raw;

export default {
  part1: [
    {
      q: r`Bộ lọc thư rác của một dịch vụ thư điện tử chặn thư rác ngày càng chính xác nhờ hàng triệu lần người dùng bấm "Báo cáo thư rác". Điều đó thể hiện rõ nhất khả năng nào của trí tuệ nhân tạo?`,
      options: [r`Hiểu ngôn ngữ nói`, r`Điều khiển rô bốt`, r`Nhận dạng khuôn mặt`, r`Học từ dữ liệu`],
      answer: 3,
      explain: r`Hệ thống không được lập trình sẵn từng luật mà tự rút ra đặc điểm của thư rác từ các ví dụ người dùng đánh dấu, và càng có nhiều dữ liệu càng chính xác. Đó là khả năng học.`,
    },
    {
      q: r`Một bệnh viện dùng phần mềm trí tuệ nhân tạo để phát hiện dấu hiệu bất thường trên ảnh X-quang phổi. Cách dùng nào sau đây hợp lí?`,
      options: [
        r`Coi kết quả của phần mềm là kết luận cuối cùng, không cần bác sĩ xem lại`,
        r`Dùng kết quả của phần mềm làm gợi ý, bác sĩ kiểm tra lại và chịu trách nhiệm kết luận`,
        r`Không dùng, vì AI không xử lí được hình ảnh`,
        r`Chỉ dùng cho bệnh nhân không có bảo hiểm`,
      ],
      answer: 1,
      explain: r`AI phân tích ảnh nhanh và giúp bác sĩ không bỏ sót, nhưng vẫn có thể sai. Trong y tế, AI là công cụ hỗ trợ, còn con người kiểm tra và chịu trách nhiệm về quyết định.`,
    },
    {
      q: r`Máy tính A có địa chỉ IP 192.168.10.7 với mặt nạ mạng con 255.255.255.0. Địa chỉ nào sau đây thuộc cùng mạng con với máy A?`,
      options: [r`192.168.1.7`, r`192.168.11.7`, r`192.168.10.200`, r`10.168.10.7`],
      answer: 2,
      steps: [
        r`Mặt nạ 255.255.255.0 cho biết ba số đầu là phần mạng, số cuối là phần máy.`,
        r`Phần mạng của máy A là 192.168.10.`,
        r`Chỉ địa chỉ 192.168.10.200 có cùng ba số đầu 192.168.10.`,
        r`Vậy 192.168.10.200 cùng mạng con với máy A.`,
      ],
    },
    {
      q: r`Khi đăng nhập tài khoản ngân hàng trên web, giao thức nào bảo đảm dữ liệu trao đổi giữa trình duyệt và máy chủ được mã hoá?`,
      options: [r`HTTPS`, r`HTTP`, r`FTP`, r`DNS`],
      answer: 0,
      explain: r`HTTPS là HTTP có thêm lớp mã hoá, nên người ngoài bắt được gói tin cũng không đọc được nội dung. Địa chỉ trang bắt đầu bằng https và trình duyệt hiện biểu tượng ổ khoá.`,
    },
    {
      q: r`Phòng máy mới có 12 máy tính để bàn cần nối mạng có dây với nhau và với router của trường. Router chỉ còn trống 1 cổng mạng. Cần bổ sung thiết bị nào?`,
      options: [
        r`Một modem thứ hai`,
        r`Một switch có ít nhất 13 cổng (ví dụ loại 16 cổng)`,
        r`Một máy chủ DNS`,
        r`12 bộ thu phát Bluetooth`,
      ],
      answer: 1,
      steps: [
        r`Nối nhiều thiết bị có dây thành một mạng cục bộ là việc của switch.`,
        r`Cần 12 cổng cho 12 máy tính và 1 cổng để nối switch lên router: tổng cộng 13 cổng.`,
        r`Switch thường có 8, 16 hoặc 24 cổng, nên chọn loại 16 cổng.`,
      ],
    },
    {
      q: r`Máy in nối với máy tính của thủ thư và đã được bật chia sẻ. Điều kiện nào cần có để máy tính khác in được qua máy in đó?`,
      options: [
        r`Máy tính đó phải cùng hãng sản xuất với máy in`,
        r`Máy tính đó phải có ổ cứng lớn hơn máy của thủ thư`,
        r`Máy tính đó phải đang mở cùng một tệp với máy của thủ thư`,
        r`Máy tính đó kết nối cùng mạng cục bộ và được cấp quyền dùng máy in`,
      ],
      answer: 3,
      explain: r`Tài nguyên chia sẻ trong mạng cục bộ chỉ dùng được từ các máy kết nối được tới máy chia sẻ (cùng mạng) và có quyền truy cập. Máy của thủ thư cũng phải đang bật.`,
    },
    {
      q: r`Một bạn liên tục bị một tài khoản lạ nhắn tin chế giễu, đe doạ trên mạng xã hội. Cách xử lí nào đúng nhất?`,
      options: [
        r`Chụp lưu lại tin nhắn làm bằng chứng, chặn và báo cáo tài khoản đó, nói với bố mẹ hoặc thầy cô`,
        r`Nhắn lại bằng những lời nặng nề hơn`,
        r`Im lặng chịu đựng và xoá hết tin nhắn`,
        r`Đăng thông tin cá nhân của người đó lên mạng để trả đũa`,
      ],
      answer: 0,
      explain: r`Khi bị bắt nạt qua mạng: không đáp trả, lưu bằng chứng, chặn và báo cáo với nền tảng, tìm sự giúp đỡ của người lớn tin cậy. Trả đũa hoặc công khai thông tin của người khác có thể khiến chính mình vi phạm pháp luật.`,
    },
    {
      q: r`Trình duyệt hiển thị đoạn mã sau thành bao nhiêu mục có dấu đầu dòng?`,
      figure: code(`<ul>
  <li>Khối 10</li>
  <li>Khối 11
    <ul>
      <li>11A1</li>
      <li>11A2</li>
    </ul>
  </li>
</ul>`),
      options: [r`2`, r`3`, r`4`, r`6`],
      answer: 2,
      steps: [
        r`Mỗi thẻ $\texttt{<li>}$ là một mục và có một dấu đầu dòng.`,
        r`Danh sách ngoài có 2 mục: "Khối 10" (dòng 2) và "Khối 11" (dòng 3).`,
        r`Bên trong mục "Khối 11" có một danh sách con với 2 mục: "11A1" và "11A2", hiển thị thụt vào.`,
        r`Tổng cộng: $2 + 2 = 4$ mục.`,
      ],
    },
    {
      q: r`Trong thẻ $\texttt{<video src="clb.mp4" controls>}$, thuộc tính $\texttt{controls}$ có tác dụng gì?`,
      options: [
        r`Hiện thanh điều khiển: phát, tạm dừng, âm lượng`,
        r`Tự phát video ngay khi mở trang`,
        r`Phát lặp lại video khi hết`,
        r`Tắt tiếng của video`,
      ],
      answer: 0,
      explain: r`$\texttt{controls}$ yêu cầu trình duyệt hiện thanh điều khiển. Tự phát là $\texttt{autoplay}$, lặp lại là $\texttt{loop}$, tắt tiếng là $\texttt{muted}$.`,
    },
    {
      q: r`Phát biểu nào đúng về bảng được tạo bởi đoạn mã sau?`,
      figure: code(`<table border="1">
  <tr><td rowspan="2">A</td><td>B</td></tr>
  <tr><td>C</td></tr>
</table>`),
      options: [
        r`Bảng có 4 ô, ô A nằm ở hàng 1`,
        r`Bảng có 3 ô, ô A rộng bằng hai cột`,
        r`Bảng có 3 ô, ô A cao bằng hai hàng`,
        r`Bảng có 2 ô, ô C bị ẩn`,
      ],
      answer: 2,
      steps: [
        r`Đếm thẻ $\texttt{<td>}$: hàng 1 có 2 thẻ (A, B), hàng 2 có 1 thẻ (C). Bảng có 3 ô.`,
        r`Ô A có $\texttt{rowspan="2"}$: nó kéo dài xuống qua 2 hàng.`,
        r`Vì ô A đã chiếm cột 1 của hàng 2, ô C được xếp vào cột 2, ngay dưới ô B.`,
        r`Vậy bảng có 3 ô và ô A cao bằng hai hàng.`,
      ],
    },
    {
      q: r`Bấm vào liên kết có thẻ mở $\texttt{<a href="mailto:clb@truong.edu.vn">}$ thì điều gì xảy ra?`,
      options: [
        r`Trình duyệt tải về một tệp tên là mailto`,
        r`Trình duyệt mở trang web truong.edu.vn`,
        r`Trang hiện tại được in ra giấy`,
        r`Chương trình thư điện tử mở ra để soạn thư gửi đến clb@truong.edu.vn`,
      ],
      answer: 3,
      explain: r`Giá trị $\texttt{href}$ bắt đầu bằng $\texttt{mailto:}$ là liên kết thư điện tử: bấm vào thì chương trình thư mặc định mở cửa sổ soạn thư với địa chỉ người nhận điền sẵn.`,
    },
    {
      q: r`Cặp thẻ nào dùng để tạo một danh sách thả xuống cho người dùng chọn tỉnh, thành phố trong biểu mẫu?`,
      options: [
        r`$\texttt{<ul>}$ và $\texttt{<li>}$`,
        r`$\texttt{<select>}$ và $\texttt{<option>}$`,
        r`$\texttt{<table>}$ và $\texttt{<td>}$`,
        r`$\texttt{<textarea>}$ và $\texttt{<label>}$`,
      ],
      answer: 1,
      explain: r`$\texttt{<select>}$ tạo danh sách thả xuống, mỗi $\texttt{<option>}$ bên trong là một lựa chọn. $\texttt{<ul>}$ chỉ trình bày danh sách, người dùng không chọn được.`,
    },
    {
      q: r`Với hai quy tắc CSS sau, chữ trong thẻ $\texttt{<h1>}$ (nằm trực tiếp trong $\texttt{<body>}$) có cỡ bao nhiêu?`,
      figure: code(`body { font-size: 20px; }
h1 { font-size: 2em; }`),
      options: [r`20px`, r`22px`, r`40px`, r`2px`],
      answer: 2,
      steps: [
        r`Đơn vị $\texttt{em}$ tính theo cỡ chữ của phần tử cha: 1em bằng cỡ chữ của phần tử cha.`,
        r`Phần tử cha của $\texttt{h1}$ là $\texttt{body}$, có cỡ chữ 20px.`,
        r`Cỡ chữ của $\texttt{h1}$: $2 \cdot 20 = 40$px.`,
      ],
    },
    {
      q: r`Trong CSS, $\texttt{rgb(0, 0, 0)}$ là màu gì?`,
      options: [r`Đen`, r`Trắng`, r`Đỏ`, r`Xám`],
      answer: 0,
      explain: r`$\texttt{rgb(r, g, b)}$ cho cường độ ba màu đỏ, xanh lá, xanh dương, mỗi màu từ 0 đến 255. Cả ba bằng 0 nghĩa là không có ánh sáng: màu đen. Cả ba bằng 255 là màu trắng.`,
    },
    {
      q: r`Cho đoạn mã sau. Chữ "Xin chào" hiển thị màu gì?`,
      figure: code(`<div class="hop">
  <p class="chu">Xin chào</p>
</div>

/* CSS */
.hop p { color: green; }
.chu { color: red; }
p { color: blue; }`),
      options: [r`Đỏ`, r`Xanh lá`, r`Xanh dương`, r`Đen`],
      answer: 1,
      steps: [
        r`Cả ba quy tắc đều chọn trúng đoạn văn: nó là thẻ $\texttt{p}$, có lớp $\texttt{chu}$, và nằm trong phần tử có lớp $\texttt{hop}$.`,
        r`So mức ưu tiên bằng cách đếm: $\texttt{.hop p}$ có 1 lớp và 1 tên thẻ; $\texttt{.chu}$ có 1 lớp; $\texttt{p}$ có 1 tên thẻ.`,
        r`Số lớp bằng nhau thì xét tiếp số tên thẻ: $\texttt{.hop p}$ nhiều hơn $\texttt{.chu}$ một tên thẻ nên ưu tiên hơn.`,
        r`Quy tắc $\texttt{.hop p}$ thắng, dù được viết trước. Chữ hiển thị màu xanh lá.`,
      ],
    },
    {
      q: r`Khai báo $\texttt{margin: 10px 20px;}$ đặt lề ngoài của phần tử như thế nào?`,
      options: [
        r`Cả bốn phía 10px, riêng đường viền 20px`,
        r`Trên 10px, phải 20px, dưới và trái 0`,
        r`Trái và phải 10px, trên và dưới 20px`,
        r`Trên và dưới 10px, trái và phải 20px`,
      ],
      answer: 3,
      explain: r`Khi $\texttt{margin}$ (hoặc $\texttt{padding}$) có hai giá trị: giá trị đầu dùng cho trên và dưới, giá trị sau dùng cho trái và phải.`,
    },
    {
      q: r`Công việc nào sau đây là việc chính của chuyên viên an toàn thông tin (bảo mật hệ thống thông tin)?`,
      options: [
        r`Thiết kế logo và bộ nhận diện thương hiệu`,
        r`Tìm lỗ hổng, theo dõi và ngăn chặn tấn công vào hệ thống máy tính của tổ chức`,
        r`Lắp ráp và vệ sinh máy tính cho khách hàng`,
        r`Soạn giáo án điện tử`,
      ],
      answer: 1,
      explain: r`Chuyên viên an toàn thông tin đánh giá rủi ro, tìm và vá lỗ hổng, giám sát để phát hiện và ứng phó với tấn công mạng, bảo vệ dữ liệu của tổ chức.`,
    },
    {
      q: r`Trước đây mỗi phòng ban của trường lưu danh sách học sinh trong một tệp bảng tính riêng. Chuyển sang dùng một cơ sở dữ liệu chung cho toàn trường mang lại lợi ích nào rõ nhất?`,
      options: [
        r`Máy tính chạy nhanh hơn`,
        r`Không cần sao lưu dữ liệu nữa`,
        r`Giảm dữ liệu trùng lặp và tránh tình trạng thông tin về cùng một học sinh mỗi nơi ghi một khác`,
        r`Ai cũng sửa được mọi dữ liệu`,
      ],
      answer: 2,
      explain: r`Lưu riêng rẽ khiến cùng một thông tin bị chép ở nhiều nơi (dư thừa), sửa nơi này quên nơi kia nên dữ liệu không nhất quán. Cơ sở dữ liệu chung lưu mỗi thông tin một lần cho mọi phòng ban cùng dùng.`,
    },
    {
      q: r`Cho bảng VanDongVien như dưới đây. Câu truy vấn sau trả về bao nhiêu dòng?`,
      table: {
        head: ["MaVDV", "HoTen", "Khoi", "Mon"],
        rows: [
          ["V1", "Hoa", "10", "Cầu lông"],
          ["V2", "Khang", "11", "Bóng bàn"],
          ["V3", "Linh", "12", "Cầu lông"],
          ["V4", "My", "11", "Cầu lông"],
          ["V5", "Nam", "10", "Bóng bàn"],
        ],
      },
      figure: code(`SELECT HoTen
FROM VanDongVien
WHERE Mon = 'Cầu lông' OR Khoi = 10;`),
      options: [r`2`, r`3`, r`5`, r`4`],
      answer: 3,
      steps: [
        r`Hai điều kiện nối bằng $\texttt{OR}$: chỉ cần thoả mãn ít nhất một điều kiện là dòng được chọn.`,
        r`Thoả mãn điều kiện môn Cầu lông: Hoa, Linh, My.`,
        r`Thoả mãn điều kiện khối 10: Hoa, Nam. Hoa đã được tính, thêm Nam.`,
        r`Khang (khối 11, Bóng bàn) không thoả mãn điều kiện nào.`,
        r`Kết quả có 4 dòng: Hoa, Linh, My, Nam.`,
      ],
    },
    {
      q: r`Câu lệnh SQL nào viết đúng để đổi giá của sản phẩm có MaSP bằng 4 thành 9000?`,
      options: [
        r`$\texttt{UPDATE SanPham SET Gia = 9000 WHERE MaSP = 4;}$`,
        r`$\texttt{INSERT SanPham SET Gia = 9000 WHERE MaSP = 4;}$`,
        r`$\texttt{SELECT Gia = 9000 FROM SanPham WHERE MaSP = 4;}$`,
        r`$\texttt{UPDATE SanPham WHERE MaSP = 4 SET Gia = 9000;}$`,
      ],
      answer: 0,
      explain: r`Cú pháp sửa dữ liệu: $\texttt{UPDATE}$ tên bảng, $\texttt{SET}$ trường = giá trị mới, rồi $\texttt{WHERE}$ điều kiện chọn bản ghi cần sửa. Thứ tự các mệnh đề không được đảo.`,
    },
    {
      q: r`Phần mềm nào sau đây là phần mềm chạy trên Internet (dùng ngay trong trình duyệt, không cần cài vào máy)?`,
      options: [r`Google Docs`, r`Hệ điều hành Windows`, r`Trình điều khiển (driver) máy in`, r`Phần mềm diệt virus cài trên máy`],
      answer: 0,
      explain: r`Google Docs chạy trên máy chủ của nhà cung cấp, người dùng làm việc qua trình duyệt và dữ liệu lưu trên mạng. Ba phần mềm còn lại phải cài vào máy mới dùng được.`,
    },
    {
      q: r`Chương trình Python sau in ra kết quả nào?`,
      figure: code(`s = "THPT 2026"
print(len(s), s[0:4])`),
      options: [r`8 THPT`, r`9 THPT 2`, r`8 THP`, r`9 THPT`],
      answer: 3,
      steps: [
        r`Xâu $\texttt{s}$ gồm 4 chữ cái, 1 dấu cách và 4 chữ số. Dấu cách cũng là một kí tự, nên $\texttt{len(s)}$ bằng 9.`,
        r`$\texttt{s[0:4]}$ lấy các kí tự có chỉ số từ 0 đến 3 (không lấy chỉ số 4).`,
        r`Bốn kí tự đó là T, H, P, T.`,
        r`Chương trình in ra: 9 THPT.`,
      ],
    },
    {
      q: r`Chương trình Python sau in ra giá trị nào?`,
      figure: code(`def f(n):
    t = 1
    for i in range(2, n + 1):
        t = t * i
    return t

print(f(4) + f(3))`),
      options: [r`7`, r`24`, r`30`, r`144`],
      answer: 2,
      steps: [
        r`Hàm $\texttt{f(n)}$ nhân dồn các số từ 2 đến $n$ vào $t$, tức là tính $1 \cdot 2 \cdot 3 \cdots n$.`,
        r`$\texttt{f(4)}$: $i$ chạy 2, 3, 4. $t$ lần lượt là 2, 6, 24. Trả về 24.`,
        r`$\texttt{f(3)}$: $i$ chạy 2, 3. $t$ lần lượt là 2, 6. Trả về 6.`,
        r`Tổng: $24 + 6 = 30$. Chương trình in ra 30.`,
      ],
    },
    {
      q: r`Một ảnh không nén có kích thước $1000 \times 800$ điểm ảnh, mỗi điểm ảnh dùng 24 bit để lưu màu. Dữ liệu điểm ảnh của ảnh này chiếm bao nhiêu byte?`,
      options: [r`800 000 byte`, r`2 400 000 byte`, r`19 200 000 byte`, r`24 000 000 byte`],
      answer: 1,
      steps: [
        r`Số điểm ảnh: $1000 \cdot 800 = 800\,000$.`,
        r`Mỗi điểm ảnh dùng 24 bit, tức là $24 \div 8 = 3$ byte.`,
        r`Dung lượng: $800\,000 \cdot 3 = 2\,400\,000$ byte.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Thư viện trường có một router Wi-Fi nối Internet. Router tự động cấp địa chỉ IP (dịch vụ DHCP) cho thiết bị kết nối, trong dải từ 192.168.0.100 đến 192.168.0.150, mặt nạ mạng con 255.255.255.0. Máy in của thư viện được đặt địa chỉ IP tĩnh 192.168.0.10. Máy tính của thủ thư chia sẻ thư mục "TaiLieu" trong mạng này.`,
      statements: [
        {
          text: r`Cùng một lúc, router cấp địa chỉ tự động được cho nhiều nhất 51 thiết bị.`,
          answer: true,
          steps: [
            r`Dải cấp tự động đi từ địa chỉ có số cuối 100 đến địa chỉ có số cuối 150.`,
            r`Số địa chỉ trong dải, tính cả hai đầu: $150 - 100 + 1 = 51$.`,
            r`Mỗi thiết bị cần một địa chỉ riêng, nên nhiều nhất 51 thiết bị được cấp cùng lúc. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Máy in có địa chỉ 192.168.0.10 nằm ngoài dải cấp tự động nên không cùng mạng con với các máy tính nhận địa chỉ tự động.`,
          answer: false,
          explain: r`Với mặt nạ 255.255.255.0, mọi địa chỉ có ba số đầu 192.168.0 đều cùng một mạng con. Máy in chỉ nằm ngoài dải cấp tự động (để không bị cấp trùng), chứ vẫn cùng mạng con và các máy vẫn in được.`,
        },
        {
          text: r`Trong mạng này, hai thiết bị không được dùng trùng một địa chỉ IP.`,
          answer: true,
          explain: r`Địa chỉ IP dùng để xác định thiết bị nhận gói tin. Nếu hai thiết bị trùng địa chỉ, mạng báo xung đột địa chỉ và ít nhất một thiết bị không liên lạc được.`,
        },
        {
          text: r`Một học sinh ngồi trong thư viện, điện thoại chỉ dùng mạng 4G (không kết nối Wi-Fi của thư viện) vẫn mở được thư mục "TaiLieu".`,
          answer: false,
          explain: r`Thư mục được chia sẻ trong mạng cục bộ của thư viện. Điện thoại dùng 4G đang ở mạng của nhà mạng di động, không thuộc mạng cục bộ đó, nên không truy cập được.`,
        },
      ],
    },
    {
      q: r`Cho chương trình Python sau.`,
      figure: code(`def dem(s):
    d = 0
    for ch in s:
        if ch.isdigit():
            d = d + 1
    return d

ds = ["A12", "B7", "CD", "2026"]
kq = []
for x in ds:
    if dem(x) >= 2:
        kq.append(x)
print(kq)`),
      statements: [
        {
          text: r`Lời gọi $\texttt{dem("B7")}$ trả về 1.`,
          answer: true,
          explain: r`Hàm đếm số kí tự là chữ số trong xâu. Xâu "B7" có một chữ số là 7 (chữ B không phải chữ số), nên hàm trả về 1.`,
        },
        {
          text: r`Biến $\texttt{d}$ là biến cục bộ của hàm $\texttt{dem}$: lệnh $\texttt{print(d)}$ đặt ở cuối chương trình (ngoài hàm) sẽ báo lỗi.`,
          answer: true,
          explain: r`$\texttt{d}$ được tạo bên trong hàm nên chỉ tồn tại trong lúc hàm chạy. Ở chương trình chính không có biến nào tên $\texttt{d}$, nên $\texttt{print(d)}$ gây lỗi NameError.`,
        },
        {
          text: r`Chương trình in ra $\texttt{["A12", "B7", "2026"]}$ (Python hiển thị các xâu trong danh sách với dấu nháy đơn).`,
          answer: false,
          steps: [
            r`Vòng lặp ở dòng 10 xét từng xâu trong $\texttt{ds}$ và chỉ giữ lại xâu có từ 2 chữ số trở lên.`,
            r`"A12" có 2 chữ số: được thêm vào $\texttt{kq}$.`,
            r`"B7" có 1 chữ số: không thoả mãn $1 \ge 2$, bỏ qua.`,
            r`"CD" có 0 chữ số: bỏ qua.`,
            r`"2026" có 4 chữ số: được thêm vào $\texttt{kq}$.`,
            r`Danh sách in ra chỉ gồm "A12" và "2026", không có "B7". Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu sửa dòng 11 thành $\texttt{if dem(x) == 0:}$ thì danh sách in ra chỉ có một phần tử là "CD".`,
          answer: true,
          explain: r`Điều kiện mới chỉ giữ lại xâu không chứa chữ số nào. Trong bốn xâu, chỉ "CD" có 0 chữ số, nên $\texttt{kq}$ chỉ gồm "CD".`,
        },
      ],
    },
    {
      q: r`Đoàn trường quản lí các câu lạc bộ bằng một hệ quản trị cơ sở dữ liệu. Bảng CLB(MaCLB, TenCLB) có khoá chính MaCLB và ba bản ghi: (C1, Tin học), (C2, Cờ vua), (C3, Bóng rổ). Bảng ThanhVien có dữ liệu như dưới đây; MaCLB của bảng ThanhVien là khoá ngoài tham chiếu đến bảng CLB (khai báo mặc định, không thêm lựa chọn nào). Xét câu truy vấn trong khung.`,
      table: {
        head: ["MaTV", "HoTen", "MaCLB"],
        rows: [
          ["T1", "Hoa", "C1"],
          ["T2", "Nam", "C2"],
          ["T3", "Linh", "C1"],
          ["T4", "My", "C3"],
          ["T5", "Khang", "C2"],
        ],
      },
      figure: code(`SELECT ThanhVien.HoTen, CLB.TenCLB
FROM ThanhVien INNER JOIN CLB
  ON ThanhVien.MaCLB = CLB.MaCLB
WHERE CLB.TenCLB = 'Cờ vua'
ORDER BY ThanhVien.HoTen;`),
      statements: [
        {
          text: r`Nếu bỏ dòng 4 và dòng 5 (kết thúc câu lệnh sau dòng 3) thì kết quả có 3 dòng, vì bảng CLB có 3 bản ghi.`,
          answer: false,
          steps: [
            r`Phép $\texttt{INNER JOIN}$ ghép mỗi thành viên với câu lạc bộ có cùng MaCLB.`,
            r`Mỗi thành viên trong bảng ThanhVien đều có MaCLB xuất hiện trong bảng CLB, nên thành viên nào cũng ghép được với đúng một câu lạc bộ.`,
            r`Không còn điều kiện lọc, kết quả có một dòng cho mỗi thành viên: 5 dòng, không phải 3. Phát biểu sai.`,
          ],
        },
        {
          text: r`Câu truy vấn lấy dữ liệu từ cả hai bảng bằng cách ghép các bản ghi có cùng giá trị MaCLB.`,
          answer: true,
          explain: r`$\texttt{INNER JOIN ... ON ThanhVien.MaCLB = CLB.MaCLB}$ ghép mỗi bản ghi của ThanhVien với bản ghi của CLB có cùng MaCLB. Nhờ đó kết quả có cả HoTen (bảng ThanhVien) và TenCLB (bảng CLB).`,
        },
        {
          text: r`Hệ quản trị cho phép xoá bản ghi (C2, Cờ vua) khỏi bảng CLB ngay cả khi Nam và Khang vẫn đang có MaCLB là C2.`,
          answer: false,
          explain: r`Ràng buộc khoá ngoài không cho xoá bản ghi đang được bảng khác tham chiếu. Nếu xoá được, Nam và Khang sẽ thuộc về một câu lạc bộ không tồn tại. Phải chuyển hoặc xoá hai thành viên này trước.`,
        },
        {
          text: r`Kết quả của câu truy vấn có 2 dòng, dòng đầu tiên là thành viên Khang.`,
          answer: true,
          steps: [
            r`Sau khi ghép hai bảng, dòng 4 chỉ giữ lại các dòng có TenCLB là "Cờ vua", tức là MaCLB bằng C2.`,
            r`Thành viên có MaCLB là C2: Nam và Khang. Kết quả có 2 dòng.`,
            r`Dòng 5 sắp xếp theo HoTen tăng dần (thứ tự chữ cái): Khang đứng trước Nam.`,
            r`Dòng đầu tiên là Khang. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Lớp 12A3 làm một website kỉ yếu bằng công cụ tạo trang web trực quan (kéo thả, không cần viết mã). Website có trang chủ và các trang con: Thành viên, Hình ảnh, Lưu bút. Sau khi làm xong, lớp xuất bản website ở chế độ công khai.`,
      statements: [
        {
          text: r`Ảnh chụp bằng điện thoại nặng khoảng 8 MB mỗi tấm nên được đưa thẳng lên trang Hình ảnh, không cần giảm kích thước, để giữ chất lượng.`,
          answer: false,
          explain: r`Ảnh quá nặng làm trang tải rất chậm, nhất là khi xem bằng điện thoại và mạng di động. Nên giảm kích thước, nén ảnh trước khi đưa lên; ảnh vài trăm KB vẫn đủ rõ trên màn hình.`,
        },
        {
          text: r`Lớp có thể lấy bất kì ảnh, bài nhạc nào tìm được trên mạng để trang trí, vì website không nhằm kinh doanh.`,
          answer: false,
          explain: r`Ảnh và nhạc trên mạng phần lớn có bản quyền. Không kinh doanh không có nghĩa là được tự do sử dụng. Nên dùng tư liệu tự làm, tư liệu được phép dùng miễn phí, hoặc xin phép và ghi nguồn.`,
        },
        {
          text: r`Mỗi trang nên có cùng một thanh điều hướng chứa liên kết đến trang chủ và các trang con.`,
          answer: true,
          explain: r`Thanh điều hướng giống nhau trên mọi trang giúp người xem biết mình đang ở đâu và chuyển trang dễ dàng. Đó là nguyên tắc nhất quán trong thiết kế website.`,
        },
        {
          text: r`Sau khi xuất bản công khai, bất kì ai có kết nối Internet và biết địa chỉ website đều xem được, kể cả người ngoài lớp.`,
          answer: true,
          explain: r`Xuất bản công khai nghĩa là đưa website lên máy chủ trên Internet cho mọi người truy cập bằng địa chỉ của nó. Vì vậy cần cân nhắc trước khi đăng thông tin cá nhân của các thành viên.`,
        },
      ],
    },
  ],
};

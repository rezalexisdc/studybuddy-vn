// Đề thi thử tốt nghiệp THPT môn Tin học, số 3 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Phần II: câu 1, 2 là phần chung; câu 3, 4 là phần riêng định hướng Tin học ứng dụng (xem NOTES.md).
import { code } from "../code.js";
const r = String.raw;

export default {
  part1: [
    {
      q: r`Một chiếc ô tô tự lái dùng camera để nhận ra biển báo, vạch kẻ đường và người đi bộ phía trước. Việc đó dựa chủ yếu vào khả năng nào của trí tuệ nhân tạo?`,
      options: [
        r`Lưu trữ bản đồ trên máy chủ đám mây`,
        r`Tính quãng đường đã đi theo vận tốc`,
        r`Nhận dạng hình ảnh (thị giác máy tính)`,
        r`Phát âm thanh cảnh báo khi xe lùi`,
      ],
      answer: 2,
      explain: r`Hiểu được trong khung hình có biển báo gì, người đi bộ ở đâu là nhận dạng hình ảnh, một khả năng của trí tuệ nhân tạo (thị giác máy tính). Các phương án còn lại là việc tính toán, lưu trữ thông thường.`,
    },
    {
      q: r`Một công ty dùng phần mềm trí tuệ nhân tạo để lọc hồ sơ xin việc. Phần mềm được huấn luyện bằng hồ sơ của những người công ty đã tuyển trong 10 năm qua, phần lớn là nam. Khi dùng, phần mềm hay chấm điểm thấp hồ sơ của nữ dù năng lực như nhau. Đây là ví dụ về nguy cơ nào của trí tuệ nhân tạo?`,
      options: [
        r`Thiên lệch (thiếu công bằng) do dữ liệu huấn luyện thiên lệch`,
        r`Lỗi phần cứng của máy chủ`,
        r`Bị nhiễm virus máy tính`,
        r`Mất kết nối Internet khi xử lí hồ sơ`,
      ],
      answer: 0,
      explain: r`AI học từ dữ liệu. Nếu dữ liệu huấn luyện vốn đã lệch về một nhóm người, AI sẽ học theo và đưa ra quyết định thiếu công bằng. Vì vậy cần kiểm tra dữ liệu và kết quả của AI, và con người vẫn phải chịu trách nhiệm với quyết định cuối cùng.`,
    },
    {
      q: r`Một ngân hàng nối mạng máy tính của các chi nhánh ở nhiều tỉnh, thành phố với nhau. Mạng đó thuộc loại nào?`,
      options: [r`Mạng cục bộ (LAN)`, r`Mạng diện rộng (WAN)`, r`Mạng cá nhân (PAN), như kết nối Bluetooth`, r`Mạng chỉ gồm một switch`],
      answer: 1,
      explain: r`Mạng cục bộ (LAN) chỉ trong phạm vi nhỏ như một toà nhà. Mạng nối các chi nhánh ở nhiều tỉnh thành, cách nhau rất xa, là mạng diện rộng (WAN). Internet là mạng diện rộng lớn nhất.`,
    },
    {
      q: r`Máy A có địa chỉ IP 192.168.5.20, mặt nạ mạng con 255.255.255.0. Cần đặt địa chỉ IP tĩnh cho máy B sao cho B cùng mạng con với A và không trùng địa chỉ. Địa chỉ nào phù hợp?`,
      options: [r`192.168.6.20`, r`192.168.5.20`, r`192.168.50.5`, r`192.168.5.31`],
      answer: 3,
      steps: [
        r`Mặt nạ 255.255.255.0 cho biết ba số đầu là phần mạng. Phần mạng của A là 192.168.5.`,
        r`192.168.6.20 và 192.168.50.5 có phần mạng khác (192.168.6 và 192.168.50), nên khác mạng con với A.`,
        r`192.168.5.20 cùng mạng con nhưng trùng hẳn địa chỉ của A, hai máy sẽ xung đột.`,
        r`192.168.5.31 có phần mạng 192.168.5 và phần máy 31 khác 20. Đây là địa chỉ phù hợp.`,
      ],
    },
    {
      q: r`Trong địa chỉ trang web $\texttt{https://thuvien.truong.edu.vn/sach/tin12.html}$, phần nào là tên miền?`,
      options: [r`thuvien.truong.edu.vn`, r`https`, r`/sach/tin12.html`, r`tin12.html`],
      answer: 0,
      explain: r`$\texttt{https}$ là giao thức, $\texttt{thuvien.truong.edu.vn}$ là tên miền của máy chủ, phần còn lại $\texttt{/sach/tin12.html}$ là đường dẫn đến tệp trên máy chủ đó.`,
    },
    {
      q: r`Lí do chính khiến Internet chuyển dần từ địa chỉ IPv4 sang IPv6 là gì?`,
      options: [
        r`IPv6 truyền dữ liệu nhanh gấp bốn lần IPv4`,
        r`Chỉ IPv6 mới dùng được cho mạng Wi-Fi`,
        r`IPv4 dài 32 bit, chỉ có khoảng 4,3 tỉ địa chỉ, không đủ cho số thiết bị kết nối ngày càng tăng`,
        r`IPv4 không dùng được cùng với tên miền`,
      ],
      answer: 2,
      explain: r`Địa chỉ IPv4 dài 32 bit nên chỉ có $2^{32}$ (khoảng 4,3 tỉ) địa chỉ, đã gần cạn vì điện thoại, thiết bị IoT tăng rất nhanh. IPv6 dài 128 bit, cho số địa chỉ lớn hơn rất nhiều.`,
    },
    {
      q: r`Cửa hàng của gia đình Lan cần ảnh minh hoạ cho tờ quảng cáo. Lan tìm thấy một bức ảnh đẹp của một nhiếp ảnh gia trên mạng. Cách làm nào đúng pháp luật?`,
      options: [
        r`Dùng luôn vì ảnh đã đăng công khai trên Internet`,
        r`Cắt bỏ phần có chữ kí của tác giả rồi dùng`,
        r`Dùng ảnh nhưng ghi chú "ảnh sưu tầm"`,
        r`Xin phép tác giả, hoặc dùng ảnh có giấy phép cho phép sử dụng và làm đúng điều kiện của giấy phép`,
      ],
      answer: 3,
      explain: r`Ảnh là tác phẩm được bảo hộ quyền tác giả dù đăng công khai. Dùng vào việc quảng cáo phải được tác giả cho phép, hoặc dùng ảnh có giấy phép cho phép (kèm điều kiện như ghi tên tác giả). Ghi "sưu tầm" hay xoá chữ kí đều không hợp pháp, xoá chữ kí còn là xâm phạm thêm quyền của tác giả.`,
    },
    {
      q: r`Đoạn mã HTML nào sau đây lồng các thẻ đúng quy tắc?`,
      options: [
        r`$\texttt{<p><b>Chú ý</p></b>}$`,
        r`$\texttt{<p><b>Chú ý</b></p>}$`,
        r`$\texttt{<b><p>Chú ý</b></p>}$`,
        r`$\texttt{<p>Chú ý<b></p>}$`,
      ],
      answer: 1,
      explain: r`Thẻ mở sau phải được đóng trước: $\texttt{<b>}$ mở bên trong $\texttt{<p>}$ thì phải đóng $\texttt{</b>}$ trước khi đóng $\texttt{</p>}$. Các phương án khác đóng thẻ sai thứ tự hoặc thiếu thẻ đóng.`,
    },
    {
      q: r`Trình duyệt hiển thị đoạn mã sau. Có bao nhiêu mục được đánh số (1, 2, ...)?`,
      figure: code(`<ul>
  <li>Buổi sáng
    <ol>
      <li>Toán</li>
      <li>Ngữ văn</li>
    </ol>
  </li>
  <li>Buổi chiều</li>
</ul>`),
      options: [r`2`, r`4`, r`3`, r`0`],
      answer: 0,
      steps: [
        r`Danh sách ngoài là $\texttt{<ul>}$ (dòng 1 đến 9): hai mục "Buổi sáng" và "Buổi chiều" có dấu chấm đầu dòng, không đánh số.`,
        r`Bên trong mục "Buổi sáng" có một danh sách $\texttt{<ol>}$ lồng vào (dòng 3 đến 6).`,
        r`$\texttt{<ol>}$ là danh sách có thứ tự, hai mục "Toán" và "Ngữ văn" được đánh số 1 và 2.`,
        r`Vậy có 2 mục được đánh số.`,
      ],
    },
    {
      q: r`Phát biểu nào đúng về bảng được tạo bởi đoạn mã sau?`,
      figure: code(`<table border="1">
  <tr><th>Buổi</th><th>Môn</th></tr>
  <tr>
    <td rowspan="2">Sáng</td>
    <td>Toán</td>
  </tr>
  <tr><td>Vật lí</td></tr>
</table>`),
      options: [
        r`Bảng có 3 hàng và 3 cột`,
        r`Bảng có 2 hàng và 2 cột`,
        r`Bảng có 3 hàng, 2 cột; ô "Sáng" chiếm hai hàng`,
        r`Ô "Vật lí" nằm ở cột thứ nhất, ngay dưới ô "Sáng"`,
      ],
      answer: 2,
      steps: [
        r`Có ba cặp thẻ $\texttt{<tr>}$ nên bảng có 3 hàng.`,
        r`Hàng 1 có hai ô $\texttt{<th>}$: bảng có 2 cột.`,
        r`Hàng 2: ô "Sáng" có $\texttt{rowspan="2"}$ nên kéo dài xuống cả hàng 3 ở cột 1; ô "Toán" ở cột 2.`,
        r`Hàng 3 chỉ có ô "Vật lí". Cột 1 đã bị ô "Sáng" chiếm nên "Vật lí" nằm ở cột 2, dưới ô "Toán".`,
        r`Vậy bảng có 3 hàng, 2 cột và ô "Sáng" chiếm hai hàng.`,
      ],
    },
    {
      q: r`Trong biểu mẫu đăng kí, ô nhập được viết là $\texttt{<input type="email" name="thu" required>}$. Thuộc tính $\texttt{required}$ có tác dụng gì?`,
      options: [
        r`Tự động điền địa chỉ thư của người dùng`,
        r`Gửi ngay một thư xác nhận đến địa chỉ vừa nhập`,
        r`Che các kí tự đã nhập bằng dấu chấm`,
        r`Không cho gửi biểu mẫu khi ô này còn để trống`,
      ],
      answer: 3,
      explain: r`$\texttt{required}$ đánh dấu ô bắt buộc: trình duyệt báo lỗi và không gửi biểu mẫu nếu ô còn trống. Che kí tự là việc của $\texttt{type="password"}$.`,
    },
    {
      q: r`Một biểu mẫu có đoạn mã sau. Khi người dùng bấm vào chữ "Họ tên" thì điều gì xảy ra?`,
      figure: code(`<label for="ten">Họ tên</label>
<input type="text" id="ten">`),
      options: [
        r`Biểu mẫu được gửi đi ngay`,
        r`Ô nhập có $\texttt{id="ten"}$ được chọn, con trỏ nằm sẵn trong ô để gõ`,
        r`Ô nhập bị xoá khỏi trang`,
        r`Không có gì xảy ra vì nhãn chỉ để trang trí`,
      ],
      answer: 1,
      explain: r`Thuộc tính $\texttt{for}$ của $\texttt{<label>}$ gắn nhãn với phần tử có $\texttt{id}$ trùng giá trị. Bấm vào nhãn thì ô nhập đó được chọn, rất tiện trên điện thoại vì vùng bấm rộng hơn.`,
    },
    {
      q: r`Cho đoạn mã sau. Chữ "Hạn nộp: thứ Sáu" hiển thị màu gì?`,
      figure: code(`<p class="note">Hạn nộp: thứ Sáu</p>

/* CSS */
p.note { color: blue; }
.note { color: red; }`),
      options: [r`Xanh dương`, r`Đỏ`, r`Đen (màu mặc định)`, r`Tím (trộn hai màu)`],
      answer: 0,
      steps: [
        r`Đoạn văn là thẻ $\texttt{p}$ có lớp $\texttt{note}$, nên cả hai quy tắc đều chọn trúng nó.`,
        r`$\texttt{p.note}$ gồm 1 lớp và 1 tên thẻ; $\texttt{.note}$ chỉ có 1 lớp.`,
        r`Số lớp bằng nhau, $\texttt{p.note}$ có thêm tên thẻ nên mức ưu tiên cao hơn.`,
        r`Quy tắc viết sau chỉ thắng khi hai bộ chọn ngang mức ưu tiên. Ở đây $\texttt{p.note}$ thắng: chữ màu xanh dương.`,
      ],
    },
    {
      q: r`Khai báo CSS nào căn giữa dòng chữ trong một đoạn văn theo chiều ngang?`,
      options: [
        r`$\texttt{font-align: middle;}$`,
        r`$\texttt{align: center;}$`,
        r`$\texttt{text-position: center;}$`,
        r`$\texttt{text-align: center;}$`,
      ],
      answer: 3,
      explain: r`Thuộc tính $\texttt{text-align}$ căn lề văn bản, nhận các giá trị $\texttt{left}$, $\texttt{right}$, $\texttt{center}$, $\texttt{justify}$. Các tên thuộc tính ở ba phương án kia không có trong CSS.`,
    },
    {
      q: r`Theo mặc định, liên kết có đường gạch chân. Khai báo CSS nào bỏ đường gạch chân đó?`,
      options: [
        r`$\texttt{font-style: normal;}$`,
        r`$\texttt{border: none;}$`,
        r`$\texttt{text-decoration: none;}$`,
        r`$\texttt{font-weight: normal;}$`,
      ],
      answer: 2,
      explain: r`Đường gạch chân của liên kết là một kiểu trang trí chữ, điều khiển bằng $\texttt{text-decoration}$. Giá trị $\texttt{none}$ bỏ nó đi. $\texttt{font-style}$ là kiểu nghiêng, $\texttt{font-weight}$ là độ đậm, $\texttt{border}$ là đường viền.`,
    },
    {
      q: r`Khai báo $\texttt{border: 2px dashed green;}$ tạo đường viền như thế nào?`,
      options: [
        r`Viền liền nét màu xanh lá, cách nội dung 2px`,
        r`Viền nét đứt, dày 2px, màu xanh lá`,
        r`Viền chấm chấm màu xanh lá, bo góc 2px`,
        r`Viền đôi màu xanh lá, mỗi nét dày 1px`,
      ],
      answer: 1,
      explain: r`Thuộc tính viết gộp $\texttt{border}$ gồm độ dày ($\texttt{2px}$), kiểu nét ($\texttt{dashed}$ là nét đứt; $\texttt{solid}$ liền, $\texttt{dotted}$ chấm, $\texttt{double}$ đôi) và màu ($\texttt{green}$).`,
    },
    {
      q: r`Ở một công ty, người chịu trách nhiệm cài đặt, cập nhật, theo dõi để các máy chủ và hệ điều hành của chúng chạy ổn định, an toàn thuộc nghề nào?`,
      options: [r`Nhân viên kế toán`, r`Quản trị hệ thống`, r`Thiết kế đồ hoạ`, r`Biên tập video`],
      answer: 1,
      explain: r`Quản trị hệ thống là một nghề trong nhóm quản trị của ngành công nghệ thông tin: cài đặt và cấu hình máy chủ, cập nhật bản vá, theo dõi hoạt động, sao lưu và xử lí sự cố để hệ thống luôn sẵn sàng.`,
    },
    {
      q: r`Bảng HocSinh lưu mã học sinh ở trường MaHS. Cách nào giúp hệ quản trị cơ sở dữ liệu tự động ngăn việc nhập hai học sinh có cùng mã?`,
      options: [
        r`Đặt MaHS ở cột đầu tiên của bảng`,
        r`Sắp xếp bảng theo MaHS`,
        r`Nhắc người nhập liệu kiểm tra thật kĩ`,
        r`Khai báo MaHS là khoá chính của bảng`,
      ],
      answer: 3,
      explain: r`Giá trị của khoá chính không được trùng nhau (và không được để trống). Khi MaHS là khoá chính, hệ quản trị từ chối mọi lệnh thêm hay sửa làm hai bản ghi có cùng MaHS.`,
    },
    {
      q: r`Cho bảng HS như dưới đây. Câu truy vấn sau trả về bao nhiêu dòng?
$\texttt{SELECT Ten FROM HS WHERE (Lop = "12A" OR Lop = "12B") AND Diem >= 8;}$`,
      table: {
        head: ["Ten", "Lop", "Diem"],
        rows: [
          ["Lan", "12A", "8.5"],
          ["Minh", "12B", "7.0"],
          ["Nga", "12C", "9.0"],
          ["Phúc", "12A", "6.5"],
          ["Quân", "12B", "8.0"],
          ["Sơn", "12A", "8.0"],
        ],
      },
      options: [r`3`, r`4`, r`2`, r`5`],
      answer: 0,
      steps: [
        r`Dấu ngoặc làm điều kiện về lớp được xét trước: chỉ giữ học sinh lớp 12A hoặc 12B. Nga (12C) bị loại.`,
        r`Còn lại: Lan 8.5, Minh 7.0, Phúc 6.5, Quân 8.0, Sơn 8.0.`,
        r`Xét tiếp $\texttt{Diem >= 8}$: Minh và Phúc bị loại; Quân và Sơn có đúng 8.0 nên vẫn được giữ.`,
        r`Kết quả gồm Lan, Quân, Sơn: 3 dòng.`,
      ],
    },
    {
      q: r`Hệ thống sổ điểm điện tử của trường cho học sinh đăng nhập để xem điểm của mình, còn giáo viên bộ môn được nhập và sửa điểm. Đây là biện pháp bảo mật nào của hệ cơ sở dữ liệu?`,
      options: [
        r`Sao lưu dữ liệu`,
        r`Mã hoá đường truyền`,
        r`Phân quyền truy cập theo từng loại người dùng`,
        r`Nén dữ liệu`,
      ],
      answer: 2,
      explain: r`Mỗi loại người dùng được cấp một quyền riêng (chỉ xem, hay được sửa) trên dữ liệu: đó là phân quyền truy cập. Đi kèm là xác thực người dùng bằng tài khoản và mật khẩu khi đăng nhập.`,
    },
    {
      q: r`Trong bộ xử lí trung tâm (CPU), bộ phận nào thực hiện các phép tính số học (cộng, trừ...) và các phép so sánh, phép toán lôgic?`,
      options: [r`Bộ điều khiển (CU)`, r`Bộ nhớ RAM`, r`Ổ cứng SSD`, r`Bộ số học và lôgic (ALU)`],
      answer: 3,
      explain: r`CPU gồm bộ số học và lôgic (ALU) thực hiện các phép tính và so sánh, bộ điều khiển (CU) điều phối việc đọc và thực hiện lệnh, cùng các thanh ghi. RAM và SSD là bộ nhớ, nằm ngoài CPU.`,
    },
    {
      q: r`Chương trình Python sau in ra kết quả nào?`,
      figure: code(`s = "tin hoc 12"
t = ""
for c in s:
    if c != " ":
        t = c + t
print(t)`),
      options: [r`tinhoc12`, r`21cohnit`, r`21 coh nit`, r`12hoctin`],
      answer: 1,
      steps: [
        r`Vòng lặp duyệt từng kí tự $\texttt{c}$ của xâu $\texttt{s}$, bỏ qua dấu cách (dòng 4).`,
        r`Dòng 5 ghép $\texttt{c}$ vào đầu xâu $\texttt{t}$, nên kí tự đến sau đứng trước.`,
        r`Sau "t", "i", "n": $\texttt{t}$ là "nit". Sau "h", "o", "c": $\texttt{t}$ là "cohnit".`,
        r`Sau "1", "2": $\texttt{t}$ là "21cohnit". Chương trình in ra 21cohnit.`,
      ],
    },
    {
      q: r`Chương trình Python sau in ra kết quả nào?`,
      figure: code(`a = [3, 8, 2, 7, 5]
i = 0
k = 0
while i < len(a) - 1:
    if a[i] < a[i + 1]:
        k = k + 1
    i = i + 1
print(k, i)`),
      options: [r`2 4`, r`2 5`, r`3 4`, r`3 5`],
      answer: 0,
      steps: [
        r`$\texttt{len(a) - 1}$ bằng 4, nên vòng lặp chạy với $i = 0, 1, 2, 3$ và so sánh mỗi phần tử với phần tử ngay sau nó.`,
        r`$i = 0$: $3 < 8$ đúng, $k = 1$. $i = 1$: $8 < 2$ sai.`,
        r`$i = 2$: $2 < 7$ đúng, $k = 2$. $i = 3$: $7 < 5$ sai.`,
        r`Sau lần lặp với $i = 3$, $i$ tăng lên 4; điều kiện $4 < 4$ sai nên vòng lặp dừng.`,
        r`Chương trình in ra $\texttt{2 4}$.`,
      ],
    },
    {
      q: r`Một USB dung lượng 4 GB đang trống. Hoa chép vào một tệp video 2 GB, rồi chép các tấm ảnh, mỗi tấm 3 MB. USB chứa được nhiều nhất bao nhiêu tấm ảnh? (Lấy 1 GB = 1024 MB.)`,
      options: [r`666`, r`683`, r`682`, r`1365`],
      answer: 2,
      steps: [
        r`Sau khi chép video, USB còn trống $4 - 2 = 2$ GB.`,
        r`Đổi ra MB: $2 \cdot 1024 = 2048$ MB.`,
        r`Số ảnh chứa được: $2048 : 3 \approx 682{,}67$.`,
        r`Không chép được một phần tấm ảnh, nên lấy phần nguyên: 682 tấm. Đáp án 683 sai vì 683 tấm cần 2049 MB, vượt quá chỗ trống.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Ban tổ chức một kì thi Tin học cấp tỉnh quản lí dữ liệu bằng hai bảng dưới đây: Truong(MaTruong, TenTruong) và ThiSinh(SBD, HoTen, MaTruong, Diem). Bảng Truong có ba dòng: (T1, THPT Lê Lợi), (T2, THPT Trần Phú), (T3, THPT Nguyễn Du). Bảng ThiSinh như sau. Khung mã bên dưới là một câu truy vấn trên hai bảng.`,
      figure: code(`SELECT HoTen
FROM ThiSinh JOIN Truong
  ON ThiSinh.MaTruong = Truong.MaTruong
WHERE TenTruong = 'THPT Trần Phú'
  AND Diem >= 6;`),
      table: {
        head: ["SBD", "HoTen", "MaTruong", "Diem"],
        rows: [
          ["101", "An", "T1", "7.5"],
          ["102", "Bình", "T2", "8.0"],
          ["103", "Chi", "T1", "9.0"],
          ["104", "Dũng", "T3", "6.5"],
          ["105", "Hà", "T1", "8.5"],
          ["106", "Khoa", "T2", "5.0"],
        ],
      },
      statements: [
        {
          text: r`SBD là khoá chính của bảng ThiSinh, còn MaTruong trong bảng ThiSinh là khoá ngoài tham chiếu đến bảng Truong.`,
          answer: true,
          explain: r`Mỗi thí sinh có một số báo danh riêng nên SBD phân biệt được các bản ghi. MaTruong trong ThiSinh lấy giá trị từ khoá chính MaTruong của bảng Truong, dùng để nối hai bảng: đó là khoá ngoài.`,
        },
        {
          text: r`Câu truy vấn $\texttt{SELECT MaTruong, COUNT(*) FROM ThiSinh GROUP BY MaTruong;}$ trả về 3 dòng, trong đó dòng của T1 có số đếm là 3.`,
          answer: true,
          steps: [
            r`$\texttt{GROUP BY MaTruong}$ gom các thí sinh có cùng MaTruong thành một nhóm; mỗi nhóm cho một dòng kết quả.`,
            r`Có ba giá trị MaTruong khác nhau: T1, T2, T3, nên kết quả có 3 dòng.`,
            r`$\texttt{COUNT(*)}$ đếm số bản ghi trong mỗi nhóm: T1 có An, Chi, Hà (3); T2 có Bình, Khoa (2); T3 có Dũng (1).`,
            r`Dòng của T1 có số đếm 3. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Câu truy vấn trong khung mã trả về 2 dòng.`,
          answer: false,
          steps: [
            r`$\texttt{JOIN ... ON}$ ghép mỗi thí sinh với dòng của bảng Truong có cùng MaTruong, nhờ đó lấy được TenTruong.`,
            r`Điều kiện TenTruong bằng "THPT Trần Phú" ứng với MaTruong T2: còn lại Bình (8.0) và Khoa (5.0).`,
            r`Xét $\texttt{Diem >= 6}$: Khoa bị loại vì 5.0 nhỏ hơn 6.`,
            r`Kết quả chỉ có 1 dòng (Bình). Phát biểu sai.`,
          ],
        },
        {
          text: r`Có thể thêm bản ghi (103, Lan, T2, 7.0) vào bảng ThiSinh vì họ tên Lan chưa có trong bảng.`,
          answer: false,
          explain: r`SBD là khoá chính và đã có thí sinh Chi mang SBD 103. Giá trị khoá chính không được trùng, nên hệ quản trị cơ sở dữ liệu từ chối bản ghi này, dù họ tên khác.`,
        },
      ],
    },
    {
      q: r`Cho chương trình Python sau. Hàm $\texttt{nen}$ viết gọn một xâu bằng cách thay mỗi đoạn kí tự giống nhau liên tiếp bằng kí tự đó kèm số lần lặp.`,
      figure: code(`def nen(s):
    kq = ""
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j = j + 1
        kq = kq + s[i] + str(j - i)
        i = j
    return kq

print(nen("aaabccdddd"))
print(len(nen("xyz")))`),
      statements: [
        {
          text: r`Dòng đầu tiên chương trình in ra là $\texttt{a3b1c2d4}$.`,
          answer: true,
          steps: [
            r`$i = 0$: vòng lặp trong (dòng 6, 7) tăng $j$ đến khi gặp kí tự khác "a". Ba chữ "a" liền nhau nên dừng ở $j = 3$; $\texttt{kq}$ = "a3", $i = 3$.`,
            r`$i = 3$: chỉ một chữ "b", $j = 4$; $\texttt{kq}$ = "a3b1", $i = 4$.`,
            r`$i = 4$: hai chữ "c", $j = 6$; $\texttt{kq}$ = "a3b1c2", $i = 6$.`,
            r`$i = 6$: bốn chữ "d", $j = 10$ bằng độ dài xâu; $\texttt{kq}$ = "a3b1c2d4", $i = 10$ nên vòng lặp ngoài dừng.`,
            r`Chương trình in ra $\texttt{a3b1c2d4}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Dòng thứ hai chương trình in ra số 3.`,
          answer: false,
          steps: [
            r`Trong "xyz" không có kí tự nào lặp liền nhau, nên mỗi kí tự cho một đoạn dài 1.`,
            r`$\texttt{nen("xyz")}$ trả về "x1y1z1".`,
            r`Xâu này có 6 kí tự, nên $\texttt{len}$ cho 6. Chương trình in ra 6, không phải 3. Phát biểu sai.`,
          ],
        },
        {
          text: r`Lời gọi $\texttt{nen("")}$ (xâu rỗng) trả về xâu rỗng.`,
          answer: true,
          explain: r`Với xâu rỗng, $\texttt{len(s)}$ bằng 0 nên điều kiện $\texttt{0 < 0}$ ở dòng 4 sai ngay từ đầu. Vòng lặp không chạy lần nào và hàm trả về $\texttt{kq}$ vẫn là xâu rỗng.`,
        },
        {
          text: r`Nếu xoá dòng 9 ($\texttt{i = j}$) thì chương trình vẫn in ra kết quả như cũ.`,
          answer: false,
          explain: r`Không có dòng 9, $i$ không bao giờ thay đổi, điều kiện ở dòng 4 luôn đúng. Vòng lặp chạy mãi, $\texttt{kq}$ dài ra vô hạn và chương trình không in được gì.`,
        },
      ],
    },
    {
      q: r`Thư viện trường THPT Lê Lợi dùng Google Sites (một công cụ tạo trang web trực quan) để làm website giới thiệu sách. Website có phần đầu trang với logo, thanh điều hướng, các trang Trang chủ, Sách mới, Nội quy, và phần chân trang. Trang Nội quy có liên kết đến tệp noiquy.pdf lưu trên Google Drive của cô thủ thư. Website đã được xuất bản.`,
      statements: [
        {
          text: r`Sau khi website đã xuất bản, cô thủ thư sửa nội dung trang Sách mới thì người xem thấy ngay nội dung mới mà không cần xuất bản lại.`,
          answer: false,
          explain: r`Trong Google Sites, mọi chỉnh sửa chỉ nằm ở bản nháp. Người xem vẫn thấy phiên bản cũ cho đến khi người làm bấm Xuất bản lần nữa.`,
        },
        {
          text: r`Khi thêm một trang mới, ví dụ trang Sự kiện, thanh điều hướng của website tự động có thêm mục dẫn đến trang đó.`,
          answer: true,
          explain: r`Google Sites dựng thanh điều hướng từ danh sách các trang. Trang mới được thêm vào thanh điều hướng, trừ khi người làm chọn ẩn trang đó khỏi thanh điều hướng.`,
        },
        {
          text: r`Học sinh bấm liên kết noiquy.pdf mở được tệp chỉ khi tệp trên Google Drive được chia sẻ quyền xem cho họ, ví dụ cho "bất kì ai có đường liên kết".`,
          answer: true,
          explain: r`Website và tệp trên Drive có quyền truy cập riêng. Website xuất bản công khai không làm tệp trên Drive công khai theo; nếu tệp chưa được chia sẻ, người bấm liên kết sẽ bị yêu cầu xin quyền truy cập.`,
        },
        {
          text: r`Muốn website có địa chỉ riêng thuvienleloi.vn, chỉ cần đặt tên website là "thuvienleloi.vn" khi tạo trong Google Sites.`,
          answer: false,
          explain: r`Tên website chỉ là tên hiển thị. Muốn có địa chỉ riêng, phải đăng kí (mua) tên miền đó với một nhà đăng kí tên miền rồi cấu hình tên miền trỏ đến website.`,
        },
      ],
    },
    {
      q: r`Bạn Hoa dùng phần mềm GIMP làm một ảnh động GIF chào mừng ngày 20/11 để đăng lên trang của lớp. Tệp ảnh có 6 lớp (layer), mỗi lớp là một khung hình. Hoa đặt mỗi khung hiển thị 150 ms rồi xuất tệp ở định dạng GIF và chọn chế độ ảnh động (As animation), cho lặp lại liên tục.`,
      statements: [
        {
          text: r`Ảnh GIF lưu được hàng triệu màu nên ảnh chụp đưa vào khung hình luôn giữ nguyên chất lượng màu như tệp JPG.`,
          answer: false,
          explain: r`Mỗi khung hình GIF chỉ dùng được tối đa 256 màu. Ảnh chụp nhiều màu chuyển sang GIF sẽ bị giảm màu, có thể bị loang hoặc lốm đốm. GIF hợp với hình vẽ ít màu, chữ, biểu tượng.`,
        },
        {
          text: r`Để chọn nhanh phần nền trời một màu trong một khung hình, Hoa có thể dùng công cụ chọn theo màu như Chọn mờ (Fuzzy Select): bấm vào nền thì các điểm ảnh liền kề có màu gần giống được chọn.`,
          answer: true,
          explain: r`Fuzzy Select (giống "đũa thần" ở các phần mềm khác) chọn vùng liền nhau có màu gần với điểm được bấm, theo một ngưỡng sai khác có thể chỉnh.`,
        },
        {
          text: r`Khi xuất ảnh động GIF, GIMP dùng mỗi lớp làm một khung hình, và lớp dưới cùng là khung hình hiện ra đầu tiên.`,
          answer: true,
          explain: r`Ở chế độ ảnh động, các lớp được phát lần lượt từ lớp dưới cùng lên lớp trên cùng. Vì vậy khung đầu tiên phải nằm ở dưới cùng của bảng Lớp.`,
        },
        {
          text: r`Mỗi vòng lặp của ảnh động kéo dài 0,75 giây.`,
          answer: false,
          steps: [
            r`Ảnh động có 6 khung, mỗi khung hiện 150 ms.`,
            r`Một vòng kéo dài $6 \cdot 150 = 900$ ms.`,
            r`$900$ ms $= 0{,}9$ giây, không phải 0,75 giây. Phát biểu sai.`,
          ],
        },
      ],
    },
  ],
};

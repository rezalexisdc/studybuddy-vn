// Tin học 12, chủ đề 4 (chung): Tạo biểu mẫu.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Tạo biểu mẫu",
  goals: [
    r`Tạo được biểu mẫu bằng thẻ $\texttt{form}$, hiểu $\texttt{action}$ và $\texttt{method}$.`,
    r`Dùng đúng các ô nhập: văn bản, mật khẩu, thư điện tử, số, nút chọn một, ô chọn nhiều, danh sách thả xuống, vùng văn bản nhiều dòng.`,
    r`Biết dữ liệu nào được gửi đi khi bấm nút gửi, dưới dạng các cặp tên và giá trị.`,
  ],
  blocks: [
    { type: "heading", text: "Biểu mẫu là gì?" },
    {
      type: "text",
      text: r`Biểu mẫu (form) là phần trang web để người dùng nhập thông tin rồi gửi đi: ô đăng nhập, phiếu đăng kí câu lạc bộ, ô tìm kiếm, bài khảo sát... Biểu mẫu nằm trong thẻ $\texttt{form}$. Bên trong là các ô nhập và một nút gửi.`,
    },
    {
      type: "key",
      title: "Hai thuộc tính của thẻ form",
      text: r`$\texttt{action}$: địa chỉ của chương trình trên máy chủ nhận và xử lí dữ liệu. $\texttt{method}$: cách gửi. Với $\texttt{get}$, dữ liệu được gắn vào cuối địa chỉ sau dấu $\texttt{?}$ và hiện trên thanh địa chỉ. Với $\texttt{post}$, dữ liệu được gửi kèm trong yêu cầu, không hiện trên thanh địa chỉ, nên dùng cho mật khẩu và dữ liệu dài.`,
    },
    { type: "heading", text: "Thẻ input và các kiểu ô nhập" },
    {
      type: "text",
      text: r`Phần lớn ô nhập dùng thẻ rỗng $\texttt{input}$. Thuộc tính $\texttt{type}$ quyết định đó là loại ô nào.`,
    },
    {
      type: "table",
      table: {
        head: ["type", "Ô nhập", "Ghi chú"],
        rows: [
          [r`$\texttt{text}$`, "Một dòng văn bản", "Họ tên, địa chỉ..."],
          [r`$\texttt{password}$`, "Mật khẩu", "Kí tự gõ vào bị che thành dấu chấm. Chỉ che trên màn hình, không mã hoá dữ liệu."],
          [r`$\texttt{email}$`, "Thư điện tử", "Trình duyệt không cho gửi nếu nội dung không có dạng thư điện tử."],
          [r`$\texttt{number}$`, "Số", r`Chỉ nhận số. Có thể giới hạn bằng $\texttt{min}$, $\texttt{max}$.`],
          [r`$\texttt{radio}$`, "Nút chọn một", r`Các nút cùng $\texttt{name}$ là một nhóm, chỉ chọn được một nút.`],
          [r`$\texttt{checkbox}$`, "Ô chọn nhiều", "Đánh dấu được nhiều ô cùng lúc, hoặc không ô nào."],
          [r`$\texttt{submit}$`, "Nút gửi", r`Chữ trên nút lấy từ $\texttt{value}$.`],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`$\texttt{name}$: tên của dữ liệu khi gửi đi. Ô không có $\texttt{name}$ thì không được gửi.`,
        r`$\texttt{value}$: với nút chọn và ô chọn, đó là giá trị được gửi khi chúng được chọn. Với ô văn bản, đó là nội dung có sẵn trong ô.`,
        r`$\texttt{checked}$: chọn sẵn một nút chọn hoặc ô chọn. $\texttt{required}$: ô bắt buộc, để trống thì trình duyệt không cho gửi.`,
        r`$\texttt{label}$ với $\texttt{for}$ trùng $\texttt{id}$ của ô nhập: chữ mô tả gắn với ô đó. Bấm vào chữ cũng chọn được ô, rất tiện trên điện thoại.`,
      ],
    },
    { type: "heading", text: "Danh sách thả xuống và vùng văn bản" },
    {
      type: "text",
      text: r`Thẻ $\texttt{select}$ tạo danh sách thả xuống, mỗi lựa chọn là một thẻ $\texttt{option}$. Giá trị gửi đi là $\texttt{value}$ của lựa chọn đang chọn; thêm $\texttt{selected}$ để chọn sẵn. Thẻ $\texttt{textarea}$ tạo vùng nhập nhiều dòng, $\texttt{rows}$ và $\texttt{cols}$ đặt số dòng, số cột hiển thị.`,
    },
    {
      type: "example",
      q: r`Bạn Lan mở biểu mẫu sau, gõ “An” vào ô họ tên, giữ nguyên nút chọn, chọn “Tiếng Anh” trong danh sách rồi bấm nút. Dữ liệu được gửi đi thế nào?`,
      figure: code(`<form action="/dang-ky" method="get">
  <label for="ten">Họ tên</label>
  <input type="text" id="ten" name="ten"
         required>
  <input type="radio" name="lop" id="l11"
         value="11">
  <label for="l11">Lớp 11</label>
  <input type="radio" name="lop" id="l12"
         value="12" checked>
  <label for="l12">Lớp 12</label>
  <select name="clb">
    <option value="tin">Tin học</option>
    <option value="anh">Tiếng Anh</option>
  </select>
  <input type="submit" value="Đăng kí">
</form>`),
      steps: [
        r`Ô họ tên có $\texttt{required}$. Ô đã có chữ “An” nên trình duyệt cho gửi. Ô gửi đi cặp $\texttt{ten=An}$.`,
        r`Hai nút chọn cùng $\texttt{name="lop"}$ nên là một nhóm. Nút “Lớp 12” có $\texttt{checked}$, Lan không đổi, nên gửi $\texttt{lop=12}$.`,
        r`Danh sách $\texttt{clb}$ đang chọn “Tiếng Anh”, có $\texttt{value="anh"}$, nên gửi $\texttt{clb=anh}$.`,
        r`Nút gửi không có $\texttt{name}$ nên không gửi gì. Chữ “Đăng kí” trên nút lấy từ $\texttt{value}$.`,
        {
          text: r`Phương thức là $\texttt{get}$, nên các cặp được nối với nhau bằng dấu $\texttt{\&}$ và gắn vào sau dấu $\texttt{?}$ của địa chỉ trong $\texttt{action}$. Trình duyệt mở địa chỉ sau.`,
          figure: output(`/dang-ky?ten=An&lop=12&clb=anh`),
        },
      ],
    },
    {
      type: "text",
      text: r`Nếu Lan để trống ô họ tên, trình duyệt hiện lời nhắc ở ô đó và không gửi gì cả.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phiếu khảo sát hỏi “Em thích những môn nào?” và cho chọn nhiều môn cùng lúc. Nên dùng ô nhập nào?`,
      options: [r`$\texttt{type="radio"}$`, r`$\texttt{type="checkbox"}$`, r`$\texttt{type="text"}$`, r`$\texttt{type="submit"}$`],
      answer: 1,
      explain: r`Ô chọn $\texttt{checkbox}$ cho đánh dấu nhiều ô cùng lúc. Nút chọn $\texttt{radio}$ trong một nhóm chỉ cho chọn một.`,
    },
    {
      kind: "choice",
      q: r`Ba nút chọn giới tính có $\texttt{name}$ khác nhau: $\texttt{name="a"}$, $\texttt{name="b"}$, $\texttt{name="c"}$. Khi dùng thử, điều gì xảy ra?`,
      options: [
        r`Chỉ chọn được đúng một nút, như mong muốn`,
        r`Không chọn được nút nào`,
        r`Trình duyệt báo lỗi và không hiện biểu mẫu`,
        r`Chọn được cả ba nút cùng lúc, vì mỗi nút là một nhóm riêng`,
      ],
      answer: 3,
      explain: r`Trình duyệt gom nhóm nút chọn theo $\texttt{name}$. Ba tên khác nhau là ba nhóm, mỗi nhóm một nút, nên cả ba đều được chọn. Muốn chỉ chọn một, các nút phải có cùng $\texttt{name}$.`,
    },
    {
      kind: "tf",
      q: r`Cho biểu mẫu đăng nhập sau.`,
      figure: code(`<form action="/dang-nhap" method="post">
  <label for="tk">Tài khoản</label>
  <input type="email" id="tk" name="tk"
         required>
  <label for="mk">Mật khẩu</label>
  <input type="password" id="mk"
         name="mk" required>
  <input type="checkbox" id="nho"
         name="nho" value="co" checked>
  <label for="nho">Ghi nhớ</label>
  <input type="submit" value="Vào">
</form>`),
      statements: [
        {
          text: r`Gõ “hocsinh12” vào ô tài khoản rồi bấm “Vào”, trình duyệt vẫn gửi dữ liệu đi.`,
          answer: false,
          explain: r`Ô tài khoản có $\texttt{type="email"}$. “hocsinh12” không có dạng địa chỉ thư điện tử (thiếu dấu @ và tên miền) nên trình duyệt chặn lại và nhắc người dùng.`,
        },
        {
          text: r`Mật khẩu gõ vào không hiện trên thanh địa chỉ sau khi gửi.`,
          answer: true,
          explain: r`Biểu mẫu dùng $\texttt{method="post"}$, nên dữ liệu được gửi kèm trong yêu cầu, không gắn vào địa chỉ.`,
        },
        {
          text: r`Khi mở trang, ô “Ghi nhớ” đã được đánh dấu sẵn.`,
          answer: true,
          explain: r`Ô chọn có thuộc tính $\texttt{checked}$ nên được đánh dấu sẵn khi trang tải.`,
        },
        {
          text: r`Bấm vào chữ “Ghi nhớ” không làm gì cả, phải bấm đúng vào ô vuông.`,
          answer: false,
          explain: r`Thẻ $\texttt{label}$ có $\texttt{for="nho"}$ trùng $\texttt{id}$ của ô chọn. Bấm vào chữ cũng đánh dấu hoặc bỏ đánh dấu ô đó.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Biểu mẫu sau dùng $\texttt{method="get"}$. Người dùng gõ chữ vào cả hai ô văn bản, đánh dấu ô “Toán” và “Tin” rồi bấm nút gửi. Có bao nhiêu cặp tên và giá trị được gửi đi?`,
      figure: code(`<input type="text" name="ten">
<input type="text" id="ghi-chu">
<input type="checkbox" name="mon"
       value="toan"> Toán
<input type="checkbox" name="mon"
       value="van"> Văn
<input type="checkbox" name="mon"
       value="tin"> Tin
<input type="submit" value="Gửi">`),
      answer: "3",
      steps: [
        r`Ô ở dòng 1 có $\texttt{name="ten"}$ và có chữ, nên gửi 1 cặp.`,
        r`Ô ở dòng 2 không có $\texttt{name}$ nên không được gửi, dù có chữ.`,
        r`Ba ô chọn cùng tên $\texttt{mon}$. Chỉ ô được đánh dấu mới gửi: $\texttt{mon=toan}$ và $\texttt{mon=tin}$, thêm 2 cặp. Ô “Văn” không đánh dấu nên không gửi.`,
        r`Nút gửi không có $\texttt{name}$ nên không gửi gì.`,
        r`Tổng cộng $1 + 2 = 3$ cặp.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ô góp ý cần cho học sinh viết vài đoạn văn dài nhiều dòng. Nên dùng thẻ nào?`,
      options: [r`$\texttt{<input type="text">}$`, r`$\texttt{<select>}$`, r`$\texttt{<textarea rows="6">}$`, r`$\texttt{<option>}$`],
      answer: 2,
      explain: r`$\texttt{textarea}$ là vùng nhập nhiều dòng, $\texttt{rows}$ đặt số dòng hiển thị. Ô $\texttt{input}$ kiểu $\texttt{text}$ chỉ có một dòng. $\texttt{select}$ và $\texttt{option}$ là danh sách để chọn, không để viết.`,
    },
  ],
};

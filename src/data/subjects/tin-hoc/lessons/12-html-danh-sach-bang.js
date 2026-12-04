// Tin học 12, chủ đề 4 (chung): Tạo danh sách và bảng.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Tạo danh sách và bảng",
  goals: [
    r`Tạo được danh sách không thứ tự $\texttt{ul}$, danh sách có thứ tự $\texttt{ol}$ (với thuộc tính $\texttt{type}$, $\texttt{start}$) và danh sách mô tả $\texttt{dl}$.`,
    r`Tạo được bảng với các thẻ $\texttt{table}$, $\texttt{tr}$, $\texttt{th}$, $\texttt{td}$ và kẻ khung bằng thuộc tính $\texttt{border}$.`,
    r`Gộp ô bằng $\texttt{colspan}$, $\texttt{rowspan}$ và đọc đúng một bảng có ô gộp.`,
  ],
  blocks: [
    { type: "heading", text: "Danh sách" },
    {
      type: "text",
      text: r`HTML có ba loại danh sách. Mỗi mục của danh sách không thứ tự và có thứ tự đặt trong một cặp thẻ $\texttt{<li>...</li>}$ (list item).`,
    },
    {
      type: "table",
      table: {
        head: ["Loại", "Thẻ", "Hiển thị"],
        rows: [
          ["Không thứ tự", r`$\texttt{<ul>}$`, "Mỗi mục có một dấu đầu dòng (mặc định là chấm tròn)"],
          ["Có thứ tự", r`$\texttt{<ol>}$`, "Các mục được đánh số 1, 2, 3... theo thứ tự"],
          ["Mô tả", r`$\texttt{<dl>}$`, r`Mỗi mục gồm thuật ngữ $\texttt{<dt>}$ và lời mô tả $\texttt{<dd>}$ thụt vào bên dưới`],
        ],
      },
    },
    {
      type: "figure",
      svg: code(`<ul>
  <li>Toán</li>
  <li>Tin học</li>
</ul>
<ol>
  <li>Mở máy</li>
  <li>Đăng nhập</li>
</ol>`),
      caption: "Danh sách không thứ tự và có thứ tự",
    },
    {
      type: "key",
      title: "Thuộc tính của ol",
      text: r`$\texttt{type}$ chọn kiểu đánh số: $\texttt{"1"}$ (1, 2, 3, mặc định), $\texttt{"A"}$ (A, B, C), $\texttt{"a"}$ (a, b, c), $\texttt{"I"}$ (I, II, III), $\texttt{"i"}$ (i, ii, iii). $\texttt{start}$ là số thứ tự của mục đầu tiên và luôn viết bằng chữ số, kể cả khi đánh số bằng chữ cái: $\texttt{start="3"}$ với $\texttt{type="A"}$ thì mục đầu là C.`,
    },
    {
      type: "text",
      text: r`Danh sách có thể lồng nhau: đặt cả một $\texttt{ul}$ hoặc $\texttt{ol}$ bên trong một thẻ $\texttt{li}$ để tạo danh sách con, thụt vào so với danh sách ngoài.`,
    },
    {
      type: "example",
      q: r`Đoạn mã sau hiển thị thế nào?`,
      figure: code(`<ol type="A" start="3">
  <li>Mạng máy tính</li>
  <li>Tạo trang web
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </li>
</ol>`),
      steps: [
        r`Danh sách ngoài là $\texttt{ol}$ với $\texttt{type="A"}$: đánh số bằng chữ in hoa.`,
        r`$\texttt{start="3"}$: mục đầu tiên mang số thứ tự 3, tức chữ C. Mục thứ hai là D.`,
        r`Trong mục D có một danh sách $\texttt{ul}$ lồng vào: hai mục HTML và CSS có dấu đầu dòng, thụt vào bên trong. Danh sách $\texttt{ul}$ lồng trong danh sách khác thì trình duyệt mặc định dùng dấu tròn rỗng thay cho chấm tròn đặc.`,
        {
          text: r`Kết quả hiển thị:`,
          figure: output(`C. Mạng máy tính
D. Tạo trang web
     ◦ HTML
     ◦ CSS`),
        },
      ],
    },
    { type: "heading", text: "Bảng" },
    {
      type: "list",
      items: [
        r`$\texttt{<table>...</table>}$ bao toàn bộ bảng.`,
        r`$\texttt{<tr>...</tr>}$ (table row) là một hàng. Bảng có bao nhiêu thẻ $\texttt{tr}$ thì có bấy nhiêu hàng.`,
        r`$\texttt{<th>...</th>}$ (table header) là ô tiêu đề: chữ mặc định in đậm và căn giữa.`,
        r`$\texttt{<td>...</td>}$ (table data) là ô dữ liệu bình thường.`,
        r`$\texttt{<caption>...</caption>}$ (không bắt buộc) đặt ngay sau thẻ mở $\texttt{table}$, là tên bảng hiện phía trên bảng.`,
        r`Thuộc tính $\texttt{border="1"}$ trong thẻ $\texttt{table}$ kẻ khung cho bảng và từng ô. Không có nó thì bảng không có đường kẻ.`,
      ],
    },
    {
      type: "key",
      title: "Gộp ô",
      text: r`$\texttt{colspan="n"}$: ô kéo dài sang ngang, chiếm $n$ cột. $\texttt{rowspan="n"}$: ô kéo dài xuống dưới, chiếm $n$ hàng. Khi đã gộp, hàng đó (hoặc các hàng bên dưới) phải viết bớt số ô tương ứng, nếu không bảng sẽ bị lệch.`,
    },
    {
      type: "example",
      q: r`Đoạn mã sau tạo bảng điểm. Hãy vẽ bảng hiển thị ra.`,
      figure: code(`<table border="1">
  <tr>
    <th rowspan="2">Họ tên</th>
    <th colspan="2">Điểm</th>
  </tr>
  <tr>
    <th>Toán</th><th>Tin</th>
  </tr>
  <tr>
    <td>Lan</td><td>8</td><td>9</td>
  </tr>
</table>`),
      steps: [
        r`Có 3 thẻ $\texttt{tr}$ nên bảng có 3 hàng. Hàng cuối có 3 ô không gộp, nên bảng có 3 cột.`,
        r`Hàng 1: ô "Họ tên" có $\texttt{rowspan="2"}$ nên chiếm cột 1 của cả hàng 1 và hàng 2. Ô "Điểm" có $\texttt{colspan="2"}$ nên chiếm cột 2 và cột 3.`,
        r`Hàng 2: cột 1 đã bị "Họ tên" chiếm, nên chỉ cần viết 2 ô: "Toán" ở cột 2, "Tin" ở cột 3.`,
        r`Hàng 3: ba ô dữ liệu Lan, 8, 9.`,
        {
          text: r`Kết quả (các ô tiêu đề in đậm):`,
          figure: output(`+--------+----------+
|        |   Điểm   |
| Họ tên +------+---+
|        | Toán |Tin|
+--------+------+---+
| Lan    | 8    | 9 |
+--------+------+---+`),
        },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Danh sách $\texttt{<ol type="I" start="3">}$ có ba mục. Các mục được đánh số thế nào?`,
      options: [r`I, II, III`, r`3, 4, 5`, r`III, IV, V`, r`C, D, E`],
      answer: 2,
      steps: [
        r`$\texttt{type="I"}$: đánh số bằng chữ số La Mã in hoa.`,
        r`$\texttt{start="3"}$: mục đầu mang số thứ tự 3, viết theo kiểu La Mã là III.`,
        r`Hai mục tiếp theo là 4 và 5, tức IV và V.`,
        r`Đáp án: III, IV, V.`,
      ],
    },
    {
      kind: "choice",
      q: r`Muốn liệt kê các đồ dùng cần mang đi dã ngoại, mỗi dòng có một dấu chấm tròn ở đầu, không cần đánh số, nên dùng thẻ nào bao ngoài các thẻ $\texttt{li}$?`,
      options: [r`$\texttt{<ol>}$`, r`$\texttt{<ul>}$`, r`$\texttt{<dl>}$`, r`$\texttt{<table>}$`],
      answer: 1,
      explain: r`$\texttt{ul}$ là danh sách không thứ tự, mặc định mỗi mục có dấu chấm tròn ở đầu. $\texttt{ol}$ đánh số các mục, $\texttt{dl}$ là danh sách mô tả dùng $\texttt{dt}$ và $\texttt{dd}$ chứ không dùng $\texttt{li}$.`,
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã tạo bảng sau.`,
      figure: code(`<table border="1">
  <caption>Lịch trực nhật</caption>
  <tr>
    <th>Tuần</th><th>Thứ Hai</th>
    <th>Thứ Ba</th><th>Thứ Tư</th>
  </tr>
  <tr>
    <td>1</td>
    <td colspan="2">Tổ 1</td>
    <td rowspan="2">Tổ 3</td>
  </tr>
  <tr>
    <td>2</td><td>Tổ 2</td><td>Tổ 4</td>
  </tr>
</table>`),
      statements: [
        {
          text: r`Bảng có 4 cột.`,
          answer: true,
          explain: r`Hàng tiêu đề có 4 ô $\texttt{th}$ không gộp: Tuần, Thứ Hai, Thứ Ba, Thứ Tư. Vậy bảng có 4 cột.`,
        },
        {
          text: r`Ở tuần 1, Tổ 1 trực nhật cả thứ Hai và thứ Ba.`,
          answer: true,
          explain: r`Ô "Tổ 1" có $\texttt{colspan="2"}$, nằm ngay sau ô "1" nên chiếm cột Thứ Hai và cột Thứ Ba.`,
        },
        {
          text: r`Tổ 3 chỉ trực nhật thứ Tư của tuần 1.`,
          answer: false,
          explain: r`Ô "Tổ 3" có $\texttt{rowspan="2"}$ nên kéo xuống cả hàng tuần 2. Tổ 3 trực thứ Tư của cả tuần 1 và tuần 2.`,
        },
        {
          text: r`Ở tuần 2, Tổ 4 trực nhật thứ Tư.`,
          steps: [
            r`Hàng tuần 2 có 3 ô: "2", "Tổ 2", "Tổ 4".`,
            r`Cột Thứ Tư của hàng này đã bị ô "Tổ 3" ở hàng trên chiếm (do $\texttt{rowspan="2"}$).`,
            r`Vậy ba ô xếp vào ba cột còn trống: "2" ở cột Tuần, "Tổ 2" ở cột Thứ Hai, "Tổ 4" ở cột Thứ Ba.`,
            r`Tổ 4 trực thứ Ba, không phải thứ Tư. Phát biểu sai.`,
          ],
          answer: false,
        },
      ],
    },
    {
      kind: "short",
      q: r`Bảng tạo bởi đoạn mã sau có bao nhiêu cột?`,
      figure: code(`<table border="1">
  <tr>
    <td rowspan="2">A</td>
    <td colspan="2">B</td>
  </tr>
  <tr>
    <td>C</td><td>D</td>
  </tr>
  <tr>
    <td>E</td><td>F</td><td>G</td>
  </tr>
</table>`),
      answer: "3",
      steps: [
        r`Hàng 1: ô A chiếm 1 cột, ô B có $\texttt{colspan="2"}$ chiếm 2 cột. Tổng $1 + 2 = 3$ cột.`,
        r`Hàng 2: cột 1 đã bị ô A chiếm (do $\texttt{rowspan="2"}$), C và D nằm ở cột 2 và cột 3. Vẫn là 3 cột.`,
        r`Hàng 3: ba ô E, F, G không gộp, đúng 3 cột.`,
        r`Đáp án: 3.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong bảng HTML, thẻ nào tạo ô tiêu đề, có chữ mặc định in đậm và căn giữa?`,
      options: [r`$\texttt{<td>}$`, r`$\texttt{<tr>}$`, r`$\texttt{<caption>}$`, r`$\texttt{<th>}$`],
      answer: 3,
      explain: r`$\texttt{th}$ (table header) là ô tiêu đề. $\texttt{td}$ là ô dữ liệu thường, $\texttt{tr}$ là một hàng, còn $\texttt{caption}$ là tên của cả bảng.`,
    },
    {
      kind: "choice",
      q: r`Muốn một ô kéo dài xuống dưới, chiếm 2 hàng của bảng, ta thêm thuộc tính nào vào thẻ của ô đó?`,
      options: [r`$\texttt{rowspan="2"}$`, r`$\texttt{colspan="2"}$`, r`$\texttt{border="2"}$`, r`$\texttt{start="2"}$`],
      answer: 0,
      explain: r`$\texttt{rowspan}$ gộp ô theo chiều dọc (nhiều hàng), $\texttt{colspan}$ gộp theo chiều ngang (nhiều cột). $\texttt{border}$ dùng để kẻ khung bảng, còn $\texttt{start}$ là thuộc tính của danh sách $\texttt{ol}$.`,
    },
  ],
};

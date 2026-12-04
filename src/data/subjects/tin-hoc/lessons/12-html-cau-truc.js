// Tin học 12, chủ đề 4 (chung): HTML và cấu trúc trang web.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "HTML và cấu trúc trang web",
  goals: [
    r`Nói được HTML là gì và một tệp HTML gồm những phần nào.`,
    r`Hiểu phần tử, thẻ mở, thẻ đóng, thuộc tính, và lồng các thẻ đúng cách.`,
    r`Dùng được các thẻ tiêu đề $\texttt{h1}$ đến $\texttt{h6}$, đoạn văn $\texttt{p}$, xuống dòng $\texttt{br}$, rồi xem trang trong trình duyệt.`,
  ],
  blocks: [
    { type: "heading", text: "HTML là gì?" },
    {
      type: "text",
      text: r`HTML (HyperText Markup Language, ngôn ngữ đánh dấu siêu văn bản) là ngôn ngữ dùng để tạo trang web. HTML không phải ngôn ngữ lập trình: nó không tính toán gì, mà dùng các thẻ để đánh dấu từng phần nội dung, cho trình duyệt biết đâu là tiêu đề, đâu là đoạn văn, đâu là danh sách. Trình duyệt đọc các thẻ đó rồi hiển thị trang cho người xem.`,
    },
    { type: "heading", text: "Phần tử, thẻ và thuộc tính" },
    {
      type: "text",
      text: r`Một phần tử HTML thường gồm thẻ mở, nội dung và thẻ đóng. Thẻ mở là tên thẻ đặt trong cặp dấu nhọn, ví dụ $\texttt{<p>}$. Thẻ đóng giống thẻ mở nhưng có thêm dấu gạch chéo: $\texttt{</p>}$. Như vậy $\texttt{<p>Hello</p>}$ là một phần tử đoạn văn có nội dung "Hello".`,
    },
    {
      type: "text",
      text: r`Một số phần tử không có nội dung nên không có thẻ đóng, gọi là phần tử rỗng. Ví dụ $\texttt{<br>}$ (xuống dòng) và $\texttt{<meta>}$.`,
    },
    {
      type: "key",
      title: "Thuộc tính",
      text: r`Thuộc tính cho thêm thông tin về phần tử. Thuộc tính viết trong thẻ mở, theo dạng tên="giá trị". Ví dụ trong $\texttt{<html lang="vi">}$, thuộc tính $\texttt{lang}$ cho biết trang viết bằng tiếng Việt. Một thẻ có thể có nhiều thuộc tính, cách nhau bởi dấu cách.`,
    },
    {
      type: "key",
      title: "Lồng thẻ đúng cách",
      text: r`Phần tử này có thể nằm bên trong phần tử khác. Khi đó thẻ mở sau thì phải đóng trước, giống như đóng hộp nhỏ rồi mới đóng hộp lớn. Đúng: $\texttt{<head><title>A</title></head>}$. Sai: $\texttt{<head><title>A</head></title>}$.`,
    },
    { type: "heading", text: "Cấu trúc một tệp HTML" },
    {
      type: "figure",
      svg: code(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>Lớp 12A1</title>
</head>
<body>
  <h1>Lớp 12A1</h1>
  <p>Chào mừng các bạn.</p>
</body>
</html>`),
      caption: "Khung của mọi trang web",
    },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Vai trò"],
        rows: [
          [r`$\texttt{<!DOCTYPE html>}$`, "Dòng đầu tiên, báo cho trình duyệt biết đây là tài liệu HTML (phiên bản HTML5). Đây là một khai báo, không phải phần tử, nên không có thẻ đóng"],
          [r`$\texttt{<html>...</html>}$`, "Phần tử gốc, bao toàn bộ trang"],
          [r`$\texttt{<head>...</head>}$`, "Phần đầu: chứa thông tin về trang, không hiện trong vùng nội dung"],
          [r`$\texttt{<meta charset="utf-8">}$`, "Nằm trong head, chọn bảng mã UTF-8 để hiện đúng chữ tiếng Việt có dấu"],
          [r`$\texttt{<title>...</title>}$`, "Nằm trong head. Chữ trong title hiện trên thẻ (tab) của trình duyệt và là tên trang khi lưu dấu trang"],
          [r`$\texttt{<body>...</body>}$`, "Phần thân: mọi thứ người xem thấy trong vùng nội dung đều đặt ở đây"],
        ],
      },
    },
    { type: "heading", text: "Tiêu đề, đoạn văn và xuống dòng" },
    {
      type: "list",
      items: [
        r`Tiêu đề: có 6 mức, từ $\texttt{<h1>}$ (quan trọng nhất, chữ to nhất) đến $\texttt{<h6>}$ (chữ nhỏ nhất). Chữ trong các thẻ tiêu đề được in đậm. Mỗi trang thường có một $\texttt{h1}$ là tiêu đề chính.`,
        r`Đoạn văn: $\texttt{<p>...</p>}$. Mỗi đoạn bắt đầu ở dòng mới, giữa hai đoạn có một khoảng trống.`,
        r`Xuống dòng: $\texttt{<br>}$ ngắt dòng ngay tại chỗ đó nhưng vẫn ở trong cùng đoạn văn.`,
      ],
    },
    {
      type: "key",
      title: "Trình duyệt bỏ qua dấu cách thừa và chỗ xuống dòng trong mã",
      text: r`Nhiều dấu cách liền nhau, hay chỗ bạn nhấn Enter trong mã HTML, đều chỉ hiện thành một dấu cách. Muốn xuống dòng thì dùng $\texttt{<br>}$, muốn sang đoạn mới thì dùng một thẻ $\texttt{<p>}$ mới.`,
    },
    {
      type: "example",
      q: r`Đoạn mã sau nằm trong phần $\texttt{body}$. Trình duyệt hiển thị những dòng chữ nào?`,
      figure: code(`<h2>Thời khoá biểu</h2>
<p>Thứ Hai:     Toán,
   Văn</p>
<p>Thứ Ba:<br>Tin học</p>`),
      steps: [
        r`Dòng 1: tiêu đề mức 2 "Thời khoá biểu", chữ to và đậm.`,
        r`Dòng 2 và 3 là một đoạn văn. Các dấu cách thừa sau "Thứ Hai:" và chỗ xuống dòng trong mã đều thành một dấu cách, nên đoạn này hiện trên một dòng: "Thứ Hai: Toán, Văn".`,
        r`Dòng 4 là đoạn văn thứ hai, bắt đầu ở dòng mới, cách đoạn trên một khoảng trống. Thẻ $\texttt{<br>}$ ngắt dòng sau "Thứ Ba:".`,
        {
          text: r`Kết quả hiển thị:`,
          figure: output(`Thời khoá biểu   (to, đậm)

Thứ Hai: Toán, Văn

Thứ Ba:
Tin học`),
        },
      ],
    },
    { type: "heading", text: "Soạn và xem trang web" },
    {
      type: "list",
      items: [
        r`Soạn mã bằng một trình soạn thảo văn bản (Notepad, Visual Studio Code...), lưu với phần mở rộng $\texttt{.html}$, ví dụ $\texttt{index.html}$, bảng mã UTF-8.`,
        r`Nháy đúp vào tệp để mở bằng trình duyệt (Chrome, Edge, Firefox...).`,
        r`Sửa mã xong thì lưu lại rồi tải lại trang (phím F5) để thấy thay đổi.`,
        r`Muốn xem mã HTML của một trang bất kì, nhấn Ctrl+U hoặc nháy chuột phải và chọn xem nguồn trang (View page source).`,
      ],
    },
    {
      type: "example",
      q: r`Bạn An viết đoạn mã sau nhưng trang hiện sai. Hãy tìm lỗi.`,
      figure: code(`<!DOCTYPE html>
<html>
<head>
  <title>Trang của An
</head>
<body>
  <h1>Xin chào<h1>
  <p>Mình học lớp 12.</p>
</body>
</html>`),
      steps: [
        r`Dòng 4: thẻ $\texttt{<title>}$ chưa có thẻ đóng. Phải thêm $\texttt{</title>}$ ngay sau chữ "Trang của An".`,
        r`Dòng 7: thẻ đóng của tiêu đề thiếu dấu gạch chéo. $\texttt{<h1>}$ ở cuối dòng là một thẻ mở mới, phải sửa thành $\texttt{</h1>}$.`,
        r`Các dòng còn lại đúng: head và body nằm trong html, title nằm trong head, các thẻ đóng theo đúng thứ tự.`,
        r`Kết quả: thêm $\texttt{</title>}$ vào cuối dòng 4, và sửa $\texttt{<h1>}$ ở cuối dòng 7 thành $\texttt{</h1>}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nội dung của thẻ nào hiện trên thẻ (tab) của trình duyệt?`,
      options: [r`$\texttt{<title>}$`, r`$\texttt{<h1>}$`, r`$\texttt{<body>}$`, r`$\texttt{<p>}$`],
      answer: 0,
      explain: r`Thẻ $\texttt{title}$ đặt trong phần $\texttt{head}$, nội dung của nó hiện trên tab của trình duyệt chứ không hiện trong vùng nội dung. $\texttt{h1}$ và $\texttt{p}$ nằm trong $\texttt{body}$ nên hiện trong trang.`,
    },
    {
      kind: "choice",
      q: r`Thẻ tiêu đề nào hiển thị chữ to nhất (khi chưa dùng CSS)?`,
      options: [r`$\texttt{<h6>}$`, r`$\texttt{<h1>}$`, r`$\texttt{<h3>}$`, r`$\texttt{<p>}$`],
      answer: 1,
      explain: r`Có 6 mức tiêu đề, $\texttt{h1}$ là mức cao nhất với chữ to nhất, $\texttt{h6}$ nhỏ nhất. $\texttt{p}$ là đoạn văn thường, không phải tiêu đề.`,
    },
    {
      kind: "choice",
      q: r`Cách viết nào lồng các thẻ đúng?`,
      options: [
        r`$\texttt{<head><title>Lop 12</head></title>}$`,
        r`$\texttt{<body><h1>Lop 12</body></h1>}$`,
        r`$\texttt{<body><h1>Lop 12</h1></body>}$`,
        r`$\texttt{<head><title>Lop 12<title></head>}$`,
      ],
      answer: 2,
      steps: [
        r`Quy tắc: thẻ mở sau thì đóng trước.`,
        r`Phương án 1 và 2 đóng thẻ ngoài trước thẻ trong: sai.`,
        r`Phương án 4 có thẻ đóng của title thiếu dấu gạch chéo: sai.`,
        r`Phương án 3 mở body, mở h1, đóng h1, đóng body: đúng.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho tệp HTML sau.`,
      figure: code(`<!DOCTYPE html>
<html>
<head>
  <title>Câu lạc bộ Tin học</title>
</head>
<body>
  <h1>Chào mừng</h1>
  <p>Sinh hoạt
     vào thứ Bảy.</p>
  <p>Phòng: A2<br>Giờ: 15h</p>
</body>
</html>`),
      statements: [
        {
          text: r`Chữ "Câu lạc bộ Tin học" hiện trên tab của trình duyệt, không hiện trong vùng nội dung trang.`,
          answer: true,
          explain: r`Đó là nội dung của thẻ $\texttt{title}$, nằm trong $\texttt{head}$. Vùng nội dung chỉ hiện những gì trong $\texttt{body}$.`,
        },
        {
          text: r`"Sinh hoạt" và "vào thứ Bảy." hiện trên hai dòng khác nhau vì trong mã chúng nằm ở hai dòng.`,
          answer: false,
          explain: r`Trình duyệt coi chỗ xuống dòng và các dấu cách thừa trong mã là một dấu cách. Trang hiện "Sinh hoạt vào thứ Bảy." trên một dòng.`,
        },
        {
          text: r`Phần thân trang có đúng 2 đoạn văn.`,
          answer: true,
          explain: r`Có hai cặp thẻ $\texttt{<p>...</p>}$ ở dòng 8-9 và dòng 10. $\texttt{h1}$ là tiêu đề, không phải đoạn văn.`,
        },
        {
          text: r`"Giờ: 15h" hiện trên cùng một dòng với "Phòng: A2".`,
          answer: false,
          explain: r`Thẻ $\texttt{<br>}$ ngắt dòng, nên "Giờ: 15h" xuống dòng mới, nhưng vẫn thuộc cùng đoạn văn với "Phòng: A2".`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thẻ nào sau đây là phần tử rỗng, không có thẻ đóng?`,
      options: [r`$\texttt{<p>}$`, r`$\texttt{<h2>}$`, r`$\texttt{<title>}$`, r`$\texttt{<br>}$`],
      answer: 3,
      explain: r`$\texttt{<br>}$ chỉ đánh dấu chỗ xuống dòng, không chứa nội dung, nên không có thẻ đóng. Ba thẻ kia đều bao nội dung nên cần thẻ đóng.`,
    },
  ],
};

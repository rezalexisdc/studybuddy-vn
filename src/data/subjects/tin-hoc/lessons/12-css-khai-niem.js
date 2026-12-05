// Tin học 12, chủ đề 4 (chung): Khái niệm và vai trò của CSS.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Khái niệm và vai trò của CSS",
  goals: [
    r`Nói được CSS là gì và vì sao nên tách phần trình bày ra khỏi HTML.`,
    r`Viết đúng một quy tắc CSS và đưa CSS vào trang theo ba cách: nội tuyến, trong thẻ $\texttt{style}$, tệp ngoài.`,
    r`Dùng bộ chọn theo tên thẻ, nhóm bộ chọn, bộ chọn con cháu, và biết thuộc tính nào được kế thừa.`,
  ],
  blocks: [
    { type: "heading", text: "CSS dùng để làm gì?" },
    {
      type: "text",
      text: r`HTML cho biết trang có những gì: tiêu đề, đoạn văn, ảnh, bảng. CSS (Cascading Style Sheets, bảng định kiểu theo tầng) cho biết những thứ đó trông ra sao: màu chữ, cỡ chữ, phông chữ, khoảng cách, viền, cách sắp xếp trên màn hình. Không có CSS, trình duyệt vẫn hiển thị trang, nhưng chỉ với kiểu mặc định rất đơn điệu.`,
    },
    {
      type: "list",
      items: [
        "Tách nội dung khỏi trình bày: tệp HTML gọn, dễ đọc, dễ sửa.",
        "Một tệp CSS dùng chung cho nhiều trang: các trang của website trông thống nhất.",
        "Muốn đổi màu tiêu đề của cả website, chỉ cần sửa một dòng trong tệp CSS.",
        "Cùng một nội dung có thể trình bày khác nhau trên máy tính và điện thoại.",
      ],
    },
    { type: "heading", text: "Cú pháp một quy tắc CSS" },
    {
      type: "figure",
      svg: code(`/* Đây là một chú thích */
h1 {
  color: blue;
  font-size: 28px;
}`),
      caption: "Một quy tắc: bộ chọn h1, rồi khối khai báo trong cặp ngoặc nhọn.",
    },
    {
      type: "key",
      title: "Quy tắc CSS",
      text: r`Một quy tắc gồm bộ chọn và khối khai báo. Bộ chọn cho biết quy tắc áp dụng cho phần tử nào. Khối khai báo nằm trong cặp ngoặc $\texttt{\{ \}}$, gồm các khai báo dạng $\texttt{thuoc-tinh: gia-tri;}$, cách nhau bằng dấu chấm phẩy.`,
    },
    { type: "heading", text: "Ba cách đưa CSS vào trang" },
    {
      type: "table",
      table: {
        head: ["Cách", "Viết ở đâu", "Khi nào dùng"],
        rows: [
          ["Nội tuyến", r`Trong thuộc tính $\texttt{style}$ của một thẻ: $\texttt{<p style="color: red">}$`, "Chỉ áp dụng cho đúng thẻ đó. Dùng khi sửa nhanh một chỗ."],
          ["Trong trang", r`Trong thẻ $\texttt{<style>}$ đặt ở phần $\texttt{head}$`, "Áp dụng cho cả trang đó, không dùng được cho trang khác."],
          ["Tệp ngoài", r`Trong tệp $\texttt{.css}$ riêng, nối vào trang bằng $\texttt{<link rel="stylesheet" href="kieu.css">}$ ở phần $\texttt{head}$`, "Nhiều trang dùng chung một tệp. Đây là cách nên dùng cho website."],
        ],
      },
    },
    {
      type: "figure",
      svg: code(`<head>
  <link rel="stylesheet" href="kieu.css">
  <style>
    p { line-height: 1.5; }
  </style>
</head>
<body>
  <p style="color: red">Chú ý!</p>
</body>`),
      caption: "Cả ba cách trong một trang: tệp ngoài, thẻ style, thuộc tính style.",
    },
    { type: "heading", text: "Bộ chọn theo tên thẻ, nhóm và con cháu" },
    {
      type: "table",
      table: {
        head: ["Bộ chọn", "Viết", "Chọn phần tử nào"],
        rows: [
          ["Tên thẻ", r`$\texttt{p}$`, "Mọi thẻ p trong trang"],
          ["Nhóm bộ chọn", r`$\texttt{h1, h2}$`, "Mọi thẻ h1 và mọi thẻ h2: viết một lần cho nhiều loại thẻ"],
          ["Con cháu", r`$\texttt{div p}$`, "Mọi thẻ p nằm bên trong một thẻ div, ở bất kì mức lồng nào"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chú ý dấu phẩy: $\texttt{h1, h2}$ (có phẩy) chọn cả hai loại thẻ, còn $\texttt{h1 h2}$ (chỉ có dấu cách) chọn các thẻ h2 nằm trong h1. Bộ chọn theo lớp và theo định danh được học ở bài Định dạng khung, lớp và định danh. Khi nhiều quy tắc tranh nhau một thuộc tính, xem bài Mức ưu tiên của bộ chọn.`,
    },
    { type: "heading", text: "Kế thừa" },
    {
      type: "key",
      title: "Thuộc tính được kế thừa",
      text: r`Phần tử con nhận một số thuộc tính của phần tử cha nếu chính nó không được đặt thuộc tính đó. Các thuộc tính về chữ như $\texttt{color}$, $\texttt{font-family}$, $\texttt{font-size}$, $\texttt{text-align}$ được kế thừa. Các thuộc tính về khung như $\texttt{border}$, $\texttt{margin}$, $\texttt{padding}$, $\texttt{width}$ không được kế thừa.`,
    },
    {
      type: "example",
      q: r`Cho đoạn mã sau. Mỗi phần tử trông thế nào?`,
      figure: code(`<h1>Câu lạc bộ Tin học</h1>
<div>
  <p>Sinh hoạt sáng thứ Bảy.</p>
  <section>
    <p>Phòng máy số 2.</p>
  </section>
</div>
<p>Liên hệ thầy Nam.</p>

/* CSS */
body { color: navy; }
div { border: 2px solid gray; }
div p { color: green; }
h1, p { text-align: center; }`),
      steps: [
        r`$\texttt{body}$ chứa mọi phần tử, và $\texttt{color}$ được kế thừa. Tiêu đề h1 và đoạn “Liên hệ thầy Nam.” không được đặt màu riêng nên có màu xanh navy.`,
        r`$\texttt{div p}$ chọn mọi p nằm trong div. Đoạn ở dòng 3 nằm ngay trong div, đoạn ở dòng 5 nằm trong section bên trong div: cả hai đều màu xanh lá.`,
        r`Chỉ div có viền xám. $\texttt{border}$ không kế thừa nên hai đoạn bên trong không có viền riêng, chúng chỉ nằm trong viền của div.`,
        r`Nhóm bộ chọn $\texttt{h1, p}$ làm tiêu đề và cả ba đoạn văn được căn giữa.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khai báo CSS nào viết đúng cú pháp?`,
      options: [r`$\texttt{p (color = red)}$`, r`$\texttt{p \{ color: red; \}}$`, r`$\texttt{p \{ color = red, \}}$`, r`$\texttt{<p> \{ color: red \}</p>}$`],
      answer: 1,
      explain: r`Quy tắc CSS gồm bộ chọn, rồi khối khai báo trong ngoặc nhọn. Mỗi khai báo có dạng $\texttt{thuoc-tinh: gia-tri;}$, dùng dấu hai chấm chứ không dùng dấu bằng.`,
    },
    {
      kind: "choice",
      q: r`Website của lớp có 10 trang, cần cùng một kiểu trình bày. Cách đưa CSS vào nào hợp lí nhất?`,
      options: [
        r`Viết CSS trong thuộc tính $\texttt{style}$ của từng thẻ`,
        r`Chép thẻ $\texttt{<style>}$ giống nhau vào phần head của cả 10 trang`,
        r`Không dùng CSS, chỉ dùng thẻ HTML`,
        r`Viết một tệp $\texttt{.css}$ rồi nối vào cả 10 trang bằng thẻ $\texttt{link}$`,
      ],
      answer: 3,
      explain: r`Tệp CSS ngoài được nhiều trang dùng chung. Muốn đổi kiểu trình bày, chỉ sửa một tệp là cả 10 trang thay đổi. Hai cách đầu phải sửa lặp lại ở nhiều nơi.`,
    },
    {
      kind: "choice",
      q: r`Bộ chọn $\texttt{h2, p}$ chọn những phần tử nào?`,
      options: [
        r`Mọi thẻ h2 và mọi thẻ p`,
        r`Chỉ những thẻ p nằm trong h2`,
        r`Chỉ những thẻ h2 nằm trong p`,
        r`Chỉ thẻ p đứng ngay sau h2`,
      ],
      answer: 0,
      explain: r`Dấu phẩy gom nhiều bộ chọn thành một nhóm, quy tắc áp dụng cho tất cả. Bộ chọn $\texttt{h2 p}$ (không có phẩy) mới là “p nằm trong h2”.`,
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã sau.`,
      figure: code(`<section>
  <h2>Tin tức</h2>
  <div>
    <p>Trường tổ chức hội thao.</p>
  </div>
</section>
<p>Chân trang</p>

/* CSS */
section { color: maroon;
          border: 1px solid black; }
section p { font-style: italic; }
h2, p { font-size: 18px; }`),
      statements: [
        {
          text: r`Chữ “Tin tức” có màu nâu đỏ (maroon).`,
          answer: true,
          explain: r`h2 nằm trong section và không được đặt màu riêng. $\texttt{color}$ được kế thừa nên h2 nhận màu maroon của section.`,
        },
        {
          text: r`Đoạn “Trường tổ chức hội thao.” có một đường viền riêng bao quanh nó.`,
          answer: false,
          explain: r`$\texttt{border}$ không được kế thừa. Chỉ section có viền; đoạn văn nằm trong viền đó chứ không có viền riêng.`,
        },
        {
          text: r`Đoạn “Chân trang” được in nghiêng.`,
          answer: false,
          explain: r`$\texttt{section p}$ chỉ chọn p nằm trong section. Đoạn “Chân trang” nằm ngoài section nên không in nghiêng.`,
        },
        {
          text: r`Đoạn “Chân trang” có cỡ chữ 18px.`,
          answer: true,
          explain: r`Nhóm bộ chọn $\texttt{h2, p}$ chọn mọi thẻ p, kể cả đoạn “Chân trang”.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thẻ nào nối tệp $\texttt{kieu.css}$ vào trang HTML?`,
      options: [
        r`$\texttt{<style src="kieu.css">}$`,
        r`$\texttt{<css href="kieu.css">}$`,
        r`$\texttt{<link rel="stylesheet" href="kieu.css">}$`,
        r`$\texttt{<a href="kieu.css">}$`,
      ],
      answer: 2,
      explain: r`Tệp CSS ngoài được nối bằng thẻ $\texttt{link}$ đặt trong phần head, với $\texttt{rel="stylesheet"}$ và $\texttt{href}$ là đường dẫn tới tệp. Thẻ $\texttt{a}$ chỉ tạo liên kết để người dùng bấm vào.`,
    },
  ],
};

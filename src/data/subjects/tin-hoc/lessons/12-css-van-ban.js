// Tin học 12, chủ đề 4 (chung): Định dạng văn bản bằng CSS.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Định dạng văn bản bằng CSS",
  goals: [
    r`Chọn phông chữ bằng $\texttt{font-family}$ với danh sách phông dự phòng.`,
    r`Đặt cỡ chữ bằng px, %, em và tính được cỡ chữ thật khi dùng đơn vị tương đối.`,
    r`Dùng $\texttt{font-weight}$, $\texttt{font-style}$, $\texttt{text-align}$, $\texttt{text-decoration}$, $\texttt{text-indent}$, $\texttt{line-height}$.`,
  ],
  blocks: [
    { type: "heading", text: "Phông chữ: font-family" },
    {
      type: "text",
      text: r`Phông chữ chỉ hiển thị được nếu máy người xem có phông đó, hoặc trang tải phông đó về. Vì vậy ta ghi một danh sách phông, cách nhau bằng dấu phẩy. Trình duyệt dùng phông đầu tiên trong danh sách mà nó có.`,
    },
    {
      type: "figure",
      svg: code(`body {
  font-family: "Be Vietnam Pro", Arial,
               sans-serif;
}`),
      caption: "Không có Be Vietnam Pro thì dùng Arial; không có cả hai thì dùng một phông không chân bất kì.",
    },
    {
      type: "list",
      items: [
        r`Tên phông có dấu cách phải đặt trong ngoặc kép, ví dụ $\texttt{"Times New Roman"}$.`,
        r`Cuối danh sách nên có một họ phông chung: $\texttt{serif}$ (có chân), $\texttt{sans-serif}$ (không chân), $\texttt{monospace}$ (các chữ rộng bằng nhau).`,
        r`Với trang tiếng Việt, chọn phông có đủ dấu, nếu không chữ có dấu sẽ hiển thị lẫn phông khác.`,
      ],
    },
    { type: "heading", text: "Cỡ chữ: font-size" },
    {
      type: "key",
      title: "Ba đơn vị cỡ chữ thường dùng",
      text: r`$\texttt{px}$ (pixel): cỡ cố định, ví dụ $\texttt{16px}$. $\texttt{\%}$ và $\texttt{em}$: cỡ tương đối, tính theo cỡ chữ của phần tử cha. $1\,\mathrm{em}$ bằng đúng cỡ chữ của cha, $\texttt{1.5em}$ gấp $1{,}5$ lần, và $\texttt{150\%}$ cũng gấp $1{,}5$ lần. Cỡ chữ mặc định của trình duyệt thường là 16px.`,
    },
    {
      type: "example",
      q: r`Cho đoạn mã sau. Tính cỡ chữ thật của h3, p và span.`,
      figure: code(`<section>
  <h3>Bài đọc</h3>
  <p>Chữ thường, <span>chữ nhỏ</span></p>
</section>

/* CSS */
body { font-size: 16px; }
section { font-size: 125%; }
h3 { font-size: 1.2em; }
p { font-size: 1.5em; }
span { font-size: 0.5em; }`),
      steps: [
        r`section nằm trong body có cỡ 16px: $16 \times 1{,}25 = 20$ px.`,
        r`h3 nằm trong section: $20 \times 1{,}2 = 24$ px.`,
        r`p cũng nằm trong section: $20 \times 1{,}5 = 30$ px.`,
        r`span nằm trong p, nên tính theo cỡ chữ của p chứ không theo body: $30 \times 0{,}5 = 15$ px.`,
        r`Kết quả: h3 24px, p 30px, span 15px.`,
      ],
    },
    { type: "heading", text: "Kiểu chữ, căn lề và khoảng cách dòng" },
    {
      type: "table",
      table: {
        head: ["Thuộc tính", "Giá trị hay dùng", "Tác dụng"],
        rows: [
          [r`$\texttt{font-weight}$`, r`$\texttt{normal}$, $\texttt{bold}$, hoặc số từ 100 đến 900`, "Độ đậm. 400 là thường, 700 là đậm."],
          [r`$\texttt{font-style}$`, r`$\texttt{normal}$, $\texttt{italic}$`, "Chữ thẳng hoặc nghiêng."],
          [r`$\texttt{text-align}$`, r`$\texttt{left}$, $\texttt{right}$, $\texttt{center}$, $\texttt{justify}$`, "Căn trái, căn phải, căn giữa, căn đều hai bên."],
          [r`$\texttt{text-decoration}$`, r`$\texttt{underline}$, $\texttt{overline}$, $\texttt{line-through}$, $\texttt{none}$`, "Gạch dưới, gạch trên, gạch ngang chữ, không gạch. Giá trị none hay dùng để bỏ gạch dưới của liên kết."],
          [r`$\texttt{text-indent}$`, r`$\texttt{24px}$, $\texttt{2em}$`, "Thụt lề dòng đầu tiên của đoạn văn."],
          [r`$\texttt{line-height}$`, r`$\texttt{1.5}$, $\texttt{24px}$`, "Chiều cao mỗi dòng. Số không có đơn vị là số lần cỡ chữ."],
        ],
      },
    },
    {
      type: "example",
      q: r`Đoạn văn được định dạng bởi quy tắc sau. Mô tả cách nó hiển thị trên máy có phông Arial nhưng không có phông Be Vietnam Pro.`,
      figure: code(`p {
  font-family: "Be Vietnam Pro", Arial,
               sans-serif;
  font-size: 18px;
  line-height: 1.5;
  text-align: justify;
  text-indent: 2em;
}`),
      steps: [
        r`Máy không có Be Vietnam Pro, nên trình duyệt dùng phông tiếp theo trong danh sách: Arial.`,
        r`Cỡ chữ 18px. $\texttt{line-height: 1.5}$ nên mỗi dòng cao $18 \times 1{,}5 = 27$ px.`,
        r`$\texttt{justify}$: các dòng được giãn để thẳng hàng cả lề trái lẫn lề phải (trừ dòng cuối).`,
        r`$\texttt{text-indent: 2em}$: chỉ dòng đầu tiên thụt vào $2 \times 18 = 36$ px, các dòng sau không thụt.`,
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: r`Thẻ div có $\texttt{font-size: 18px}$. Thẻ p nằm trong div có $\texttt{font-size: 150\%}$. Thẻ span nằm trong p có $\texttt{font-size: 2em}$. Chữ trong span cao bao nhiêu pixel?`,
      answer: "54",
      steps: [
        r`p tính theo div: $18 \times 1{,}5 = 27$ px.`,
        r`span tính theo p (cha trực tiếp của nó), không theo div: $27 \times 2 = 54$ px.`,
        r`Đáp án: 54.`,
      ],
    },
    {
      kind: "choice",
      q: r`Muốn bỏ đường gạch dưới mặc định của các liên kết, ta viết khai báo nào cho thẻ $\texttt{a}$?`,
      options: [r`$\texttt{font-style: none;}$`, r`$\texttt{text-align: none;}$`, r`$\texttt{text-decoration: none;}$`, r`$\texttt{font-weight: normal;}$`],
      answer: 2,
      explain: r`Gạch dưới là một kiểu trang trí chữ, đặt bằng $\texttt{text-decoration}$. Giá trị $\texttt{none}$ bỏ mọi đường gạch.`,
    },
    {
      kind: "choice",
      q: r`Với khai báo $\texttt{font-family: Tahoma, "Times New Roman", serif;}$, trình duyệt chọn phông thế nào?`,
      options: [
        r`Dùng Tahoma nếu máy có; nếu không thì thử Times New Roman; nếu vẫn không có thì dùng một phông có chân`,
        r`Trộn ba phông với nhau`,
        r`Luôn dùng phông cuối cùng là serif`,
        r`Báo lỗi vì chỉ được ghi một phông`,
      ],
      answer: 0,
      explain: r`Danh sách phông là danh sách dự phòng. Trình duyệt đi từ trái sang phải và dùng phông đầu tiên mà nó có. $\texttt{serif}$ ở cuối là họ phông chung, luôn có sẵn.`,
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã sau. Trình duyệt có đủ các phông được nhắc tới.`,
      figure: code(`<h1>Thông báo</h1>
<p>Nghỉ học <b>thứ Hai</b>.</p>

/* CSS */
h1 { font-family: "Times New Roman", serif;
     font-weight: normal;
     text-align: right; }
p { font-style: italic;
    text-decoration: line-through; }`),
      statements: [
        {
          text: r`Chữ “Thông báo” hiển thị bằng phông Times New Roman và căn sát lề phải.`,
          answer: true,
          explain: r`Máy có Times New Roman, là phông đầu tiên trong danh sách. $\texttt{text-align: right}$ căn phải.`,
        },
        {
          text: r`Chữ “Thông báo” in đậm như mọi tiêu đề h1.`,
          answer: false,
          explain: r`h1 mặc định in đậm, nhưng quy tắc đặt $\texttt{font-weight: normal}$ nên tiêu đề hiển thị chữ thường, không đậm.`,
        },
        {
          text: r`Cả đoạn văn được in nghiêng.`,
          answer: true,
          explain: r`$\texttt{font-style: italic}$ đặt cho p. Chữ “thứ Hai” trong thẻ b cũng nghiêng vì $\texttt{font-style}$ được kế thừa.`,
        },
        {
          text: r`Đoạn văn có một đường gạch dưới chân chữ.`,
          answer: false,
          explain: r`$\texttt{line-through}$ là gạch ngang xuyên qua giữa chữ, không phải gạch dưới. Gạch dưới là $\texttt{underline}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Đoạn văn có $\texttt{font-size: 15px}$ và $\texttt{line-height: 1.6}$. Mỗi dòng cao bao nhiêu?`,
      options: [r`1,6px`, r`24px`, r`16,6px`, r`15px`],
      answer: 1,
      steps: [
        r`Giá trị $\texttt{1.6}$ không có đơn vị, nghĩa là $1{,}6$ lần cỡ chữ.`,
        r`$15 \times 1{,}6 = 24$ px.`,
        r`Đáp án: 24px.`,
      ],
    },
  ],
};

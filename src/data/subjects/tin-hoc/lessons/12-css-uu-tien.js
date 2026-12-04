// Tin học 12, chủ đề 4 (chung): Mức ưu tiên của bộ chọn CSS. Bài mẫu cho các bài có mã nguồn (xem NOTES.md).
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Mức ưu tiên của bộ chọn",
  goals: [
    r`Biết trình duyệt chọn quy tắc nào khi nhiều quy tắc CSS cùng định dạng một phần tử.`,
    r`So sánh được mức ưu tiên của bộ chọn theo tên thẻ, theo lớp, theo định danh và CSS viết trong thuộc tính $\texttt{style}$.`,
    r`Đọc một đoạn HTML và CSS rồi nói đúng phần tử hiển thị thế nào.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần mức ưu tiên?" },
    {
      type: "text",
      text: r`Một phần tử HTML thường bị nhiều quy tắc CSS chọn trúng cùng lúc. Ví dụ một đoạn văn vừa là thẻ $\texttt{p}$, vừa có lớp, vừa có định danh. Nếu các quy tắc đặt những thuộc tính khác nhau thì trình duyệt áp dụng tất cả. Nếu chúng cùng đặt một thuộc tính (chẳng hạn cùng đặt $\texttt{color}$) với giá trị khác nhau thì trình duyệt phải chọn một. Nó chọn theo mức ưu tiên của bộ chọn.`,
    },
    {
      type: "key",
      title: "Thứ tự ưu tiên, từ cao xuống thấp",
      text: r`1) CSS viết ngay trong thuộc tính $\texttt{style}$ của thẻ (CSS nội tuyến). 2) Bộ chọn theo định danh, ví dụ $\texttt{\#tb}$. 3) Bộ chọn theo lớp, ví dụ $\texttt{.nho}$. 4) Bộ chọn theo tên thẻ, ví dụ $\texttt{p}$. Khai báo có thêm $\texttt{!important}$ thắng tất cả các mức trên.`,
    },
    {
      type: "table",
      table: {
        head: ["Bộ chọn", "Ví dụ", "Chọn phần tử nào", "Mức ưu tiên"],
        rows: [
          ["Tên thẻ", r`$\texttt{p}$`, "Mọi thẻ p", "Thấp nhất"],
          ["Lớp", r`$\texttt{.nho}$`, r`Phần tử có $\texttt{class="nho"}$`, "Cao hơn tên thẻ"],
          ["Định danh", r`$\texttt{\#tb}$`, r`Phần tử có $\texttt{id="tb"}$`, "Cao hơn lớp"],
          ["Nội tuyến", r`$\texttt{style="..."}$`, "Chính thẻ chứa thuộc tính đó", "Cao hơn định danh"],
        ],
      },
    },
    { type: "heading", text: "Khi hai bộ chọn ngang nhau" },
    {
      type: "text",
      text: r`Nếu hai quy tắc có bộ chọn cùng mức ưu tiên và cùng đặt một thuộc tính, quy tắc viết sau thắng. Thứ tự viết chỉ có ý nghĩa trong trường hợp này: một bộ chọn theo lớp viết ở cuối tệp vẫn thua một bộ chọn theo định danh viết ở đầu tệp.`,
    },
    {
      type: "key",
      title: "Bộ chọn kết hợp",
      text: r`Bộ chọn càng cụ thể thì càng được ưu tiên. Có thể so sánh bằng cách đếm: số định danh trước, rồi số lớp, rồi số tên thẻ. Ví dụ $\texttt{p.nho}$ (1 lớp, 1 thẻ) thắng $\texttt{.nho}$ (1 lớp), và $\texttt{.nho}$ thắng $\texttt{div p}$ (2 thẻ, không có lớp).`,
    },
    {
      type: "example",
      q: r`Cho đoạn mã sau. Mỗi dòng chữ hiển thị màu gì?`,
      figure: code(`<p>Dòng một</p>
<p class="nho">Dòng hai</p>
<p class="nho" id="tb">Dòng ba</p>
<p class="nho" id="x" style="color: red">Dòng bốn</p>

/* CSS */
#tb { color: blue; }
#x { color: purple; }
.nho { color: gray; }
p { color: black; }`),
      steps: [
        r`Dòng một chỉ bị quy tắc $\texttt{p}$ chọn trúng, nên có màu đen.`,
        r`Dòng hai bị hai quy tắc $\texttt{p}$ và $\texttt{.nho}$ chọn trúng. Lớp thắng tên thẻ, nên có màu xám. Quy tắc $\texttt{p}$ viết sau cũng không thay đổi được điều này.`,
        r`Dòng ba bị ba quy tắc $\texttt{p}$, $\texttt{.nho}$, $\texttt{\#tb}$ chọn trúng. Định danh thắng, nên có màu xanh dương.`,
        r`Dòng bốn có thêm CSS nội tuyến $\texttt{style="color: red"}$. Nội tuyến thắng cả định danh $\texttt{\#x}$, nên có màu đỏ.`,
        r`Kết quả: đen, xám, xanh dương, đỏ.`,
      ],
    },
    {
      type: "example",
      q: r`Hai quy tắc sau cùng nằm trong một tệp CSS. Thẻ $\texttt{<h2 class="muc">}$ có cỡ chữ bao nhiêu và màu gì?`,
      figure: code(`.muc { color: green; font-size: 20px; }
.muc { color: orange; }`),
      steps: [
        r`Hai quy tắc dùng cùng một bộ chọn $\texttt{.muc}$ nên có cùng mức ưu tiên.`,
        r`Cả hai cùng đặt $\texttt{color}$: quy tắc viết sau thắng, nên chữ có màu cam.`,
        r`Chỉ quy tắc đầu đặt $\texttt{font-size}$, không có gì tranh chấp, nên cỡ chữ vẫn là 20px.`,
        r`Kết quả: chữ màu cam, cỡ 20px.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Chỉ so sánh mức ưu tiên khi các quy tắc cùng đặt một thuộc tính. Thuộc tính khác nhau thì được áp dụng cùng lúc.`,
        r`Nhớ nhanh: nội tuyến, rồi định danh, rồi lớp, rồi tên thẻ.`,
        r`Cùng mức thì quy tắc viết sau thắng.`,
        r`Hạn chế dùng $\texttt{!important}$ vì nó làm tệp CSS khó sửa về sau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong các bộ chọn sau, bộ chọn nào có mức ưu tiên cao nhất?`,
      options: [r`$\texttt{p}$`, r`$\texttt{.tin}$`, r`$\texttt{\#tin}$`, r`$\texttt{div p}$`],
      answer: 2,
      explain: r`Bộ chọn theo định danh cao hơn bộ chọn theo lớp, và lớp cao hơn tên thẻ. $\texttt{div p}$ chỉ gồm hai tên thẻ nên vẫn thấp hơn một lớp.`,
    },
    {
      kind: "choice",
      q: r`Cho đoạn mã sau. Chữ "Xin chào" hiển thị màu gì?`,
      figure: code(`<h1 class="a b">Xin chào</h1>

/* CSS */
.a { color: red; }
.b { color: blue; }
h1 { color: green; }`),
      options: [r`Xanh dương`, r`Đỏ`, r`Xanh lá`, r`Đen`],
      answer: 0,
      steps: [
        r`Thẻ $\texttt{h1}$ có hai lớp $\texttt{a}$ và $\texttt{b}$, nên cả ba quy tắc đều chọn trúng nó.`,
        r`Quy tắc $\texttt{h1}$ là bộ chọn theo tên thẻ, thấp hơn hai quy tắc theo lớp, nên bị loại.`,
        r`$\texttt{.a}$ và $\texttt{.b}$ cùng mức ưu tiên. Khi đó quy tắc viết sau thắng: đó là $\texttt{.b}$.`,
        r`Chữ hiển thị màu xanh dương. Thứ tự tên lớp trong thuộc tính $\texttt{class}$ không ảnh hưởng gì.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã sau.`,
      figure: code(`<div id="hop">
  <p class="ghi">Ghi chú</p>
  <p style="color: teal">Lưu ý</p>
</div>

/* CSS */
#hop p { color: navy; }
.ghi { color: gray; font-weight: bold; }
p { color: black; text-align: center; }`),
      statements: [
        {
          text: r`Chữ "Ghi chú" hiển thị màu xám.`,
          answer: false,
          explain: r`Bộ chọn $\texttt{\#hop p}$ có một định danh nên thắng bộ chọn $\texttt{.ghi}$ chỉ có một lớp. Chữ "Ghi chú" có màu xanh navy.`,
        },
        {
          text: r`Chữ "Ghi chú" được in đậm.`,
          answer: true,
          explain: r`Chỉ quy tắc $\texttt{.ghi}$ đặt $\texttt{font-weight}$, không quy tắc nào tranh chấp thuộc tính này, nên nó vẫn được áp dụng.`,
        },
        {
          text: r`Chữ "Lưu ý" hiển thị màu xanh navy.`,
          answer: false,
          explain: r`Thẻ này có CSS nội tuyến $\texttt{style="color: teal"}$. Nội tuyến thắng cả bộ chọn có định danh, nên chữ có màu xanh cổ vịt (teal).`,
        },
        {
          text: r`Cả hai đoạn văn đều được căn giữa.`,
          answer: true,
          explain: r`Quy tắc $\texttt{p}$ chọn cả hai đoạn và là quy tắc duy nhất đặt $\texttt{text-align}$, nên cả hai đều căn giữa.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Tệp CSS có hai quy tắc theo thứ tự: $\texttt{.tieude \{ color: red; \}}$ rồi đến $\texttt{h2 \{ color: blue; \}}$. Thẻ $\texttt{<h2 class="tieude">}$ hiển thị màu gì?`,
      options: [r`Xanh dương, vì quy tắc viết sau thắng`, r`Đỏ, vì lớp ưu tiên hơn tên thẻ`, r`Tím, vì hai màu trộn vào nhau`, r`Đen, vì hai quy tắc loại nhau`],
      answer: 1,
      explain: r`Thứ tự viết chỉ phân xử khi hai bộ chọn cùng mức ưu tiên. Ở đây bộ chọn theo lớp cao hơn bộ chọn theo tên thẻ nên màu đỏ thắng.`,
    },
  ],
};

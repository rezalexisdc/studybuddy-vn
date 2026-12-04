// Tin học 12, chủ đề 4 (chung): Định dạng văn bản bằng HTML.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Định dạng văn bản bằng HTML",
  goals: [
    r`Dùng được các thẻ in đậm, in nghiêng, gạch chân, chỉ số dưới, chỉ số trên, đánh dấu và gạch bỏ chữ.`,
    r`Phân biệt $\texttt{b}$ với $\texttt{strong}$, $\texttt{i}$ với $\texttt{em}$.`,
    r`Dùng $\texttt{hr}$ để kẻ đường ngang và $\texttt{pre}$ để giữ nguyên cách trình bày văn bản.`,
  ],
  blocks: [
    { type: "heading", text: "Các thẻ định dạng chữ" },
    {
      type: "text",
      text: r`Các thẻ dưới đây đặt bao quanh một phần chữ trong đoạn văn để làm phần chữ đó nổi bật. Chúng không tạo đoạn mới hay dòng mới: chữ vẫn nằm trên cùng dòng với phần còn lại.`,
    },
    {
      type: "table",
      table: {
        head: ["Thẻ", "Hiển thị", "Ví dụ dùng"],
        rows: [
          [r`$\texttt{<b>}$`, "In đậm", "Làm nổi bật một từ"],
          [r`$\texttt{<strong>}$`, "In đậm", "Nội dung quan trọng, cần chú ý"],
          [r`$\texttt{<i>}$`, "In nghiêng", "Tên khoa học, thuật ngữ nước ngoài"],
          [r`$\texttt{<em>}$`, "In nghiêng", "Từ cần nhấn giọng khi đọc"],
          [r`$\texttt{<u>}$`, "Gạch chân", "Gạch dưới một từ"],
          [r`$\texttt{<sub>}$`, "Chỉ số dưới: chữ nhỏ, thấp hơn dòng", r`Công thức hoá học: $\mathrm{H_2O}$`],
          [r`$\texttt{<sup>}$`, "Chỉ số trên: chữ nhỏ, cao hơn dòng", r`Luỹ thừa, đơn vị: $x^2$, $\mathrm{m^2}$`],
          [r`$\texttt{<mark>}$`, "Tô nền vàng như bút đánh dấu", "Từ khoá trong kết quả tìm kiếm"],
          [r`$\texttt{<del>}$`, "Gạch ngang qua chữ", "Giá cũ, nội dung đã bỏ"],
        ],
      },
    },
    {
      type: "key",
      title: "b hay strong, i hay em?",
      text: r`$\texttt{<b>}$ và $\texttt{<strong>}$ đều in đậm, $\texttt{<i>}$ và $\texttt{<em>}$ đều in nghiêng. Khác nhau ở ý nghĩa: $\texttt{strong}$ báo rằng nội dung quan trọng, $\texttt{em}$ báo rằng cần nhấn mạnh. Phần mềm đọc màn hình cho người khiếm thị và máy tìm kiếm hiểu được ý nghĩa đó. $\texttt{b}$ và $\texttt{i}$ chỉ thay đổi cách chữ trông ra sao.`,
    },
    {
      type: "text",
      text: r`Có thể lồng các thẻ để kết hợp kiểu chữ: $\texttt{<b><i>Note</i></b>}$ cho chữ "Note" vừa đậm vừa nghiêng. Nhớ quy tắc lồng thẻ: thẻ mở sau thì đóng trước.`,
    },
    { type: "heading", text: "Đường kẻ ngang và văn bản định dạng sẵn" },
    {
      type: "list",
      items: [
        r`$\texttt{<hr>}$ kẻ một đường ngang hết chiều rộng trang, thường dùng để ngăn cách hai phần nội dung. Đây là phần tử rỗng, không có thẻ đóng.`,
        r`$\texttt{<pre>...</pre>}$ giữ nguyên mọi dấu cách và chỗ xuống dòng như khi gõ trong mã, và hiện bằng phông chữ đều nhau (mỗi kí tự rộng như nhau). Thường dùng để trình bày mã nguồn, thơ, bảng chữ căn cột bằng dấu cách.`,
      ],
    },
    {
      type: "example",
      q: r`Viết mã HTML để hiện dòng: "Khí cacbonic có công thức $\mathrm{CO_2}$, diện tích phòng là 20 $\mathrm{m^2}$", trong đó chữ "cacbonic" in nghiêng.`,
      steps: [
        r`Chữ "cacbonic" in nghiêng: đặt trong $\texttt{<i>...</i>}$.`,
        r`Số 2 trong $\mathrm{CO_2}$ nằm thấp hơn dòng: chỉ số dưới, dùng $\texttt{CO<sub>2</sub>}$.`,
        r`Số 2 trong $\mathrm{m^2}$ nằm cao hơn dòng: chỉ số trên, dùng $\texttt{m<sup>2</sup>}$.`,
        {
          text: r`Ghép lại trong một đoạn văn:`,
          figure: code(`<p>Khí <i>cacbonic</i> có công thức
CO<sub>2</sub>, diện tích phòng là
20 m<sup>2</sup></p>`),
        },
        r`Các chỗ xuống dòng trong mã chỉ thành dấu cách, nên cả câu vẫn hiện liền một dòng (nếu màn hình đủ rộng).`,
      ],
    },
    {
      type: "example",
      q: r`Hai đoạn mã sau hiển thị khác nhau thế nào?`,
      figure: code(`<p>Toán   9
Văn    8</p>

<pre>Toán   9
Văn    8</pre>`),
      steps: [
        r`Trong $\texttt{<p>}$, các dấu cách thừa và chỗ xuống dòng đều thu lại thành một dấu cách.`,
        {
          text: r`Đoạn thứ nhất hiện trên một dòng:`,
          figure: output(`Toán 9 Văn 8`),
        },
        r`Trong $\texttt{<pre>}$, trình duyệt giữ nguyên mọi dấu cách và chỗ xuống dòng, và dùng phông chữ đều nhau.`,
        {
          text: r`Đoạn thứ hai hiện đúng hai dòng, các điểm số thẳng cột:`,
          figure: output(`Toán   9
Văn    8`),
        },
      ],
    },
    {
      type: "list",
      items: [
        r`In đậm: $\texttt{b}$, $\texttt{strong}$. In nghiêng: $\texttt{i}$, $\texttt{em}$. Gạch chân: $\texttt{u}$.`,
        r`Chỉ số dưới $\texttt{sub}$ (thấp), chỉ số trên $\texttt{sup}$ (cao).`,
        r`Tô nền: $\texttt{mark}$. Gạch bỏ: $\texttt{del}$.`,
        r`Kẻ ngang: $\texttt{hr}$. Giữ nguyên cách trình bày: $\texttt{pre}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cách viết nào hiển thị đúng công thức $\mathrm{H_2SO_4}$?`,
      options: [
        r`$\texttt{H<sup>2</sup>SO<sup>4</sup>}$`,
        r`$\texttt{H<b>2</b>SO<b>4</b>}$`,
        r`$\texttt{H<u>2</u>SO<u>4</u>}$`,
        r`$\texttt{H<sub>2</sub>SO<sub>4</sub>}$`,
      ],
      answer: 3,
      explain: r`Các số 2 và 4 trong công thức hoá học nằm thấp hơn dòng chữ, đó là chỉ số dưới, dùng thẻ $\texttt{sub}$. Thẻ $\texttt{sup}$ đưa số lên cao, sẽ thành $\mathrm{H^2SO^4}$, sai.`,
    },
    {
      kind: "choice",
      q: r`Muốn trình bày một bài thơ trên trang web, giữ nguyên các chỗ xuống dòng và dấu cách đầu dòng như khi gõ, mà không phải chèn $\texttt{<br>}$ vào từng dòng, nên dùng thẻ nào?`,
      options: [r`$\texttt{<pre>}$`, r`$\texttt{<p>}$`, r`$\texttt{<hr>}$`, r`$\texttt{<em>}$`],
      answer: 0,
      explain: r`$\texttt{pre}$ giữ nguyên mọi dấu cách và chỗ xuống dòng trong mã. Trong $\texttt{p}$ chúng bị thu lại thành một dấu cách. $\texttt{hr}$ chỉ kẻ đường ngang, $\texttt{em}$ chỉ in nghiêng.`,
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã HTML sau.`,
      figure: code(`<p><b>Lưu ý:</b> nộp bài <u>trước</u>
thứ <i><b>Sáu</b></i>.</p>
<hr>
<p>Giá cũ: <del>50 000 đồng</del></p>
<p>Diện tích: 25 m<sup>2</sup></p>`),
      statements: [
        {
          text: r`Chữ "trước" được in nghiêng.`,
          answer: false,
          explain: r`Chữ "trước" nằm trong thẻ $\texttt{u}$, nên được gạch chân, không in nghiêng.`,
        },
        {
          text: r`Chữ "Sáu" vừa in đậm vừa in nghiêng.`,
          answer: true,
          steps: [
            r`Chữ "Sáu" nằm trong $\texttt{<b>}$, nên in đậm.`,
            r`Thẻ $\texttt{<b>}$ lại nằm trong $\texttt{<i>}$, nên chữ còn in nghiêng.`,
            r`Vậy "Sáu" vừa đậm vừa nghiêng. Các thẻ được lồng đúng: $\texttt{b}$ mở sau, đóng trước.`,
          ],
        },
        {
          text: r`Giữa đoạn văn đầu tiên và dòng "Giá cũ" có một đường kẻ ngang.`,
          answer: true,
          explain: r`Thẻ $\texttt{<hr>}$ ở dòng 3 kẻ một đường ngang giữa hai đoạn văn.`,
        },
        {
          text: r`Số 2 trong "m2" hiện nhỏ hơn và thấp hơn dòng chữ.`,
          answer: false,
          explain: r`Thẻ $\texttt{sup}$ là chỉ số trên: số 2 nhỏ hơn nhưng nằm cao hơn dòng chữ, thành $\mathrm{m^2}$. Chỉ số dưới mới dùng $\texttt{sub}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về hai thẻ $\texttt{<b>}$ và $\texttt{<strong>}$?`,
      options: [
        r`$\texttt{<strong>}$ làm chữ to hơn, $\texttt{<b>}$ làm chữ đậm hơn`,
        r`Cả hai đều in đậm, nhưng $\texttt{<strong>}$ còn cho biết nội dung đó quan trọng`,
        r`$\texttt{<b>}$ chỉ dùng được trong tiêu đề, $\texttt{<strong>}$ chỉ dùng được trong đoạn văn`,
        r`$\texttt{<strong>}$ không có thẻ đóng`,
      ],
      answer: 1,
      explain: r`Mặc định cả hai thẻ đều in đậm. $\texttt{strong}$ mang thêm ý nghĩa "quan trọng", phần mềm đọc màn hình và máy tìm kiếm hiểu được điều đó. Cả hai đều có thẻ đóng và dùng được ở bất cứ đâu trong nội dung.`,
    },
    {
      kind: "choice",
      q: r`Cách viết nào hiển thị đúng biểu thức $x^3 + 1$?`,
      options: [
        r`$\texttt{x<sub>3</sub> + 1}$`,
        r`$\texttt{x<mark>3</mark> + 1}$`,
        r`$\texttt{x<sup>3</sup> + 1}$`,
        r`$\texttt{x<sup>3 + 1</sup>}$`,
      ],
      answer: 2,
      steps: [
        r`Số mũ 3 nằm cao hơn dòng chữ: dùng chỉ số trên $\texttt{sup}$, loại phương án dùng $\texttt{sub}$ và $\texttt{mark}$.`,
        r`Chỉ số 3 được đặt trong thẻ, phần "+ 1" phải nằm ngoài thẻ, nếu không cả "3 + 1" đều bị đưa lên cao.`,
        r`Đáp án: $\texttt{x<sup>3</sup> + 1}$.`,
      ],
    },
  ],
};

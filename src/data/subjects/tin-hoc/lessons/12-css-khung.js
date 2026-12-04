// Tin học 12, chủ đề 4 (chung): Định dạng khung, lớp và định danh.
import { code } from "../code.js";
const r = String.raw;

const hop = `<svg viewBox="0 0 320 214" role="img" aria-label="Mô hình hộp: nội dung, vùng đệm, viền, lề ngoài" font-family="'Be Vietnam Pro', sans-serif" font-size="13" fill="none" stroke="currentColor">
<rect x="4" y="4" width="312" height="206" rx="4" stroke-dasharray="6 4" opacity="0.6"/>
<rect x="34" y="32" width="252" height="146" stroke-width="6"/>
<rect x="72" y="68" width="176" height="74" fill="currentColor" fill-opacity="0.12" stroke-dasharray="3 3" opacity="0.8"/>
<g fill="currentColor" stroke="none">
<text x="12" y="22">margin (lề ngoài)</text>
<text x="44" y="56">padding (vùng đệm)</text>
<text x="160" y="110" text-anchor="middle">content (nội dung)</text>
<text x="160" y="200" text-anchor="middle">border (viền): nét đậm</text>
</g>
</svg>`;

export default {
  title: "Định dạng khung, lớp và định danh",
  goals: [
    r`Mô tả được mô hình hộp gồm nội dung, vùng đệm, viền, lề ngoài và tính được bề rộng một khung.`,
    r`Viết đúng $\texttt{border}$, $\texttt{margin}$, $\texttt{padding}$ dạng gọn với 1, 2 hoặc 4 giá trị.`,
    r`Dùng bộ chọn theo lớp $\texttt{.ten}$, theo định danh $\texttt{\#ten}$, thẻ $\texttt{div}$ và các lớp giả $\texttt{a:hover}$, $\texttt{a:visited}$.`,
  ],
  blocks: [
    { type: "heading", text: "Mô hình hộp" },
    {
      type: "text",
      text: r`Trình duyệt coi mỗi phần tử là một hộp chữ nhật gồm bốn lớp, từ trong ra ngoài: nội dung (chữ, ảnh), vùng đệm $\texttt{padding}$, viền $\texttt{border}$, lề ngoài $\texttt{margin}$.`,
    },
    { type: "figure", svg: hop, caption: "Bốn lớp của một hộp. Màu nền phủ cả nội dung và vùng đệm; lề ngoài luôn trong suốt." },
    {
      type: "table",
      table: {
        head: ["Lớp", "Là gì"],
        rows: [
          [r`$\texttt{padding}$`, "Khoảng trống giữa nội dung và viền, bên trong hộp. Nhận màu nền của phần tử."],
          [r`$\texttt{border}$`, "Đường viền bao quanh vùng đệm."],
          [r`$\texttt{margin}$`, "Khoảng trống bên ngoài viền, đẩy các phần tử khác ra xa. Luôn trong suốt."],
        ],
      },
    },
    {
      type: "key",
      title: "Bề rộng của hộp",
      text: r`Mặc định, $\texttt{width}$ chỉ là bề rộng phần nội dung. Bề rộng nhìn thấy (tính tới mép ngoài của viền) = $\texttt{width}$ + vùng đệm trái + vùng đệm phải + viền trái + viền phải. Cộng thêm lề ngoài hai bên là bề rộng hộp chiếm trên trang. Nếu đặt $\texttt{box-sizing: border-box}$ thì $\texttt{width}$ đã gồm cả vùng đệm và viền.`,
    },
    {
      type: "example",
      q: r`Một khung được định dạng như sau. Bề rộng nhìn thấy của khung là bao nhiêu, và khung chiếm bao nhiêu chỗ theo chiều ngang?`,
      figure: code(`div {
  width: 300px;
  padding: 20px;
  border: 4px solid black;
  margin: 10px;
}`),
      steps: [
        r`Nội dung rộng 300px.`,
        r`$\texttt{padding: 20px}$ áp dụng cho cả bốn phía: thêm $20 + 20 = 40$ px.`,
        r`Viền dày 4px ở cả hai bên: thêm $4 + 4 = 8$ px.`,
        r`Bề rộng nhìn thấy: $300 + 40 + 8 = 348$ px.`,
        r`Lề ngoài 10px mỗi bên, nên khung chiếm $348 + 20 = 368$ px theo chiều ngang.`,
      ],
    },
    { type: "heading", text: "Viết gọn border, margin, padding" },
    {
      type: "list",
      items: [
        r`$\texttt{border: 2px solid red;}$ ghi ba thứ: độ dày, kiểu nét, màu. Kiểu nét hay dùng: $\texttt{solid}$ (liền), $\texttt{dashed}$ (gạch), $\texttt{dotted}$ (chấm), $\texttt{double}$ (đôi). Thiếu kiểu nét thì không có viền, vì kiểu mặc định là $\texttt{none}$.`,
        r`Viền từng phía: $\texttt{border-top}$, $\texttt{border-right}$, $\texttt{border-bottom}$, $\texttt{border-left}$.`,
        r`$\texttt{margin}$ và $\texttt{padding}$ có thể ghi 1, 2 hoặc 4 giá trị, theo bảng dưới.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Cách viết", "Nghĩa"],
        rows: [
          [r`$\texttt{margin: 10px;}$`, "Cả bốn phía 10px."],
          [r`$\texttt{margin: 10px 20px;}$`, "Trên và dưới 10px, trái và phải 20px."],
          [r`$\texttt{margin: 1px 2px 3px 4px;}$`, "Theo chiều kim đồng hồ từ phía trên: trên 1px, phải 2px, dưới 3px, trái 4px."],
          [r`$\texttt{margin: 0 auto;}$`, "Trên dưới 0, trái phải tự chia đều: căn giữa một khối đã đặt width."],
        ],
      },
    },
    { type: "heading", text: "Lớp, định danh và thẻ div" },
    {
      type: "key",
      title: "class và id",
      text: r`Lớp: đặt $\texttt{class="ten"}$ cho phần tử, chọn bằng $\texttt{.ten}$. Nhiều phần tử dùng chung một lớp, một phần tử có thể có nhiều lớp, viết cách nhau bằng dấu cách. Định danh: đặt $\texttt{id="ten"}$, chọn bằng $\texttt{\#ten}$. Mỗi định danh chỉ dùng cho một phần tử trong trang.`,
    },
    {
      type: "text",
      text: r`Thẻ $\texttt{div}$ là một khối chứa không mang nghĩa riêng. Ta dùng nó để gom một nhóm phần tử lại rồi định dạng khung cho cả nhóm, thường kèm một lớp hoặc định danh. Khi lớp, định danh và tên thẻ cùng đặt một thuộc tính, quy tắc nào thắng được học ở bài Mức ưu tiên của bộ chọn.`,
    },
    {
      type: "example",
      q: r`Cho đoạn mã sau. Mô tả các khối hiển thị thế nào.`,
      figure: code(`<div id="dau-trang">THPT Hoa Sen</div>
<div class="the">Tin học</div>
<div class="the noi-bat">Toán</div>

/* CSS */
#dau-trang { background-color: navy;
             color: white;
             padding: 16px; }
.the { border: 1px solid gray;
       margin: 8px 0; }
.noi-bat { border-color: orange; }`),
      steps: [
        r`Khối đầu trang có định danh $\texttt{dau-trang}$: nền xanh navy, chữ trắng, vùng đệm 16px ở bốn phía.`,
        r`Hai khối sau đều có lớp $\texttt{the}$: viền xám liền 1px, lề ngoài trên dưới 8px, trái phải 0.`,
        r`Khối “Toán” có thêm lớp $\texttt{noi-bat}$, đặt lại màu viền thành cam. Độ dày và kiểu nét vẫn lấy từ lớp $\texttt{the}$.`,
      ],
    },
    { type: "heading", text: "Lớp giả cho liên kết" },
    {
      type: "text",
      text: r`Lớp giả chọn phần tử theo trạng thái của nó, viết sau dấu hai chấm. $\texttt{a:link}$ là liên kết chưa truy cập, $\texttt{a:visited}$ là liên kết đã truy cập, $\texttt{a:hover}$ là liên kết đang có con trỏ chuột đặt lên.`,
    },
    {
      type: "figure",
      svg: code(`a { color: blue; text-decoration: none; }
a:visited { color: purple; }
a:hover { text-decoration: underline; }`),
      caption: "Liên kết không gạch dưới; đã mở rồi thì màu tím; rê chuột lên thì hiện gạch dưới.",
    },
    {
      type: "text",
      text: r`Màn hình cảm ứng không có con trỏ chuột, nên đừng dùng $\texttt{:hover}$ để hiện những thông tin quan trọng.`,
    },
  ],
  practice: [
    {
      kind: "short",
      q: r`Một khung có $\texttt{width: 250px; padding: 15px 10px; border: 3px solid;}$ và không đặt $\texttt{box-sizing}$. Bề rộng nhìn thấy của khung (tới mép ngoài của viền) là bao nhiêu pixel?`,
      answer: "276",
      steps: [
        r`$\texttt{padding: 15px 10px}$: trên dưới 15px, trái phải 10px. Theo chiều ngang chỉ tính trái và phải: $10 + 10 = 20$ px.`,
        r`Viền 3px ở hai bên: $3 + 3 = 6$ px.`,
        r`Bề rộng nhìn thấy: $250 + 20 + 6 = 276$ px.`,
      ],
    },
    {
      kind: "choice",
      q: r`Khai báo $\texttt{margin: 5px 15px;}$ có nghĩa là gì?`,
      options: [
        r`Trên và dưới 5px, trái và phải 15px`,
        r`Trên 5px, phải 15px, dưới và trái bằng 0`,
        r`Trái và phải 5px, trên và dưới 15px`,
        r`Cả bốn phía đều 20px`,
      ],
      answer: 0,
      explain: r`Với hai giá trị, giá trị đầu dành cho trên và dưới, giá trị sau dành cho trái và phải.`,
    },
    {
      kind: "tf",
      q: r`Cho đoạn mã sau.`,
      figure: code(`<div id="hop">
  <p class="nho">Một</p>
  <p class="nho dam">Hai</p>
</div>

/* CSS */
#hop { border: 2px dashed gray;
       padding: 10px; }
.nho { font-size: 14px; }
.dam { font-weight: bold; }`),
      statements: [
        {
          text: r`Đoạn “Hai” có cỡ chữ 14px và được in đậm.`,
          answer: true,
          explain: r`Đoạn “Hai” có hai lớp $\texttt{nho}$ và $\texttt{dam}$, nên nhận cả $\texttt{font-size}$ của lớp này lẫn $\texttt{font-weight}$ của lớp kia.`,
        },
        {
          text: r`Đoạn “Một” được in đậm.`,
          answer: false,
          explain: r`Đoạn “Một” chỉ có lớp $\texttt{nho}$. Quy tắc $\texttt{.dam}$ không chọn nó.`,
        },
        {
          text: r`Khung bao quanh hai đoạn văn có viền nét gạch màu xám.`,
          answer: true,
          explain: r`$\texttt{\#hop}$ chọn thẻ div có $\texttt{id="hop"}$. Viền dày 2px, kiểu $\texttt{dashed}$ là nét gạch, màu xám.`,
        },
        {
          text: r`Trong cùng trang này, có thể đặt thêm $\texttt{id="hop"}$ cho một thẻ div khác để nó cũng có viền như vậy.`,
          answer: false,
          explain: r`Mỗi định danh chỉ dùng cho một phần tử trong trang. Muốn nhiều khối cùng kiểu, hãy dùng lớp, ví dụ $\texttt{class="hop"}$ và bộ chọn $\texttt{.hop}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khai báo nào vẽ được một đường viền nhìn thấy quanh khung?`,
      options: [r`$\texttt{border: 3px red;}$`, r`$\texttt{border-color: red;}$`, r`$\texttt{border: 1px dotted green;}$`, r`$\texttt{border-width: 5px;}$`],
      answer: 2,
      explain: r`Viền chỉ hiện khi có kiểu nét. Kiểu mặc định là $\texttt{none}$, nên ba khai báo còn lại không ghi kiểu nét và không vẽ được viền. $\texttt{dotted}$ cho viền chấm.`,
    },
    {
      kind: "choice",
      q: r`Bạn Huy muốn các liên kết trên thanh menu đổi màu nền khi rê chuột lên. Bộ chọn nào phù hợp?`,
      options: [r`$\texttt{a:visited}$`, r`$\texttt{a.hover}$`, r`$\texttt{\#hover a}$`, r`$\texttt{a:hover}$`],
      answer: 3,
      explain: r`Lớp giả $\texttt{:hover}$, viết sau dấu hai chấm, chọn phần tử đang có con trỏ chuột đặt lên. $\texttt{a.hover}$ là thẻ a có lớp tên hover, $\texttt{a:visited}$ là liên kết đã truy cập.`,
    },
    {
      kind: "choice",
      q: r`Trang có 20 khung tin tức cần cùng một kiểu viền. Cách làm nào đúng?`,
      options: [
        r`Đặt $\texttt{id="tin"}$ cho cả 20 khung, viết quy tắc $\texttt{\#tin}$`,
        r`Đặt $\texttt{class="tin"}$ cho cả 20 khung, viết quy tắc $\texttt{.tin}$`,
        r`Viết quy tắc $\texttt{tin}$ không có dấu chấm`,
        r`Đặt $\texttt{class="tin"}$ cho cả 20 khung, viết quy tắc $\texttt{\#tin}$`,
      ],
      answer: 1,
      explain: r`Lớp được dùng chung cho nhiều phần tử và chọn bằng dấu chấm. Định danh chỉ dành cho một phần tử và chọn bằng dấu $\texttt{\#}$. Bộ chọn $\texttt{tin}$ không có dấu chấm sẽ tìm thẻ tên tin, không có trong HTML.`,
    },
  ],
};

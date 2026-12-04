// Tin học 12, chủ đề 4 (chung): Màu chữ và màu nền.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Màu chữ và màu nền",
  goals: [
    r`Đặt màu chữ bằng $\texttt{color}$ và màu nền bằng $\texttt{background-color}$.`,
    r`Ghi màu theo ba cách: tên màu, mã hex $\texttt{\#RRGGBB}$, hàm $\texttt{rgb()}$, và đổi qua lại giữa hex với rgb.`,
    r`Chọn cặp màu chữ và màu nền dễ đọc.`,
  ],
  blocks: [
    { type: "heading", text: "Hai thuộc tính màu" },
    {
      type: "text",
      text: r`$\texttt{color}$ đặt màu chữ. $\texttt{background-color}$ đặt màu nền của phần tử: phần nền phía sau chữ, kéo ra hết khung của phần tử.`,
    },
    {
      type: "figure",
      svg: code(`body { background-color: white;
       color: black; }
h1 { color: navy; }
strong { background-color: yellow;
         color: maroon; }`),
      caption: "Nền trang trắng, chữ đen; tiêu đề xanh navy; chữ in đậm (thẻ strong) nền vàng, chữ nâu đỏ.",
    },
    { type: "heading", text: "Ba cách ghi màu" },
    {
      type: "list",
      items: [
        r`Tên màu tiếng Anh: $\texttt{red}$, $\texttt{blue}$, $\texttt{white}$, $\texttt{black}$, $\texttt{gray}$, $\texttt{orange}$, $\texttt{navy}$... Dễ nhớ nhưng chỉ có một số màu có tên.`,
        r`Hàm $\texttt{rgb(r, g, b)}$: ba số từ 0 đến 255 cho biết lượng ánh sáng đỏ (red), xanh lá (green), xanh dương (blue) được trộn vào.`,
        r`Mã hex $\texttt{\#RRGGBB}$: cũng là ba số đó, mỗi số viết bằng hai chữ số hệ mười sáu (từ $\texttt{00}$ đến $\texttt{FF}$).`,
      ],
    },
    {
      type: "key",
      title: "Trộn ánh sáng",
      text: r`Màn hình tạo màu bằng cách trộn ba ánh sáng đỏ, xanh lá, xanh dương. Cả ba bằng 0 là đen: $\texttt{rgb(0, 0, 0)}$, $\texttt{\#000000}$. Cả ba bằng 255 là trắng: $\texttt{rgb(255, 255, 255)}$, $\texttt{\#FFFFFF}$. Ba số bằng nhau cho một màu xám, ví dụ $\texttt{\#808080}$. Đỏ cộng xanh lá cho vàng: $\texttt{rgb(255, 255, 0)}$. Mỗi kênh có 256 mức, nên có $256^3 = 16\,777\,216$ màu.`,
    },
    {
      type: "table",
      table: {
        head: ["Tên màu", "rgb", "hex"],
        rows: [
          [r`$\texttt{red}$`, r`$\texttt{rgb(255, 0, 0)}$`, r`$\texttt{\#FF0000}$`],
          [r`$\texttt{blue}$`, r`$\texttt{rgb(0, 0, 255)}$`, r`$\texttt{\#0000FF}$`],
          [r`$\texttt{green}$`, r`$\texttt{rgb(0, 128, 0)}$`, r`$\texttt{\#008000}$`],
          [r`$\texttt{lime}$`, r`$\texttt{rgb(0, 255, 0)}$`, r`$\texttt{\#00FF00}$`],
          [r`$\texttt{yellow}$`, r`$\texttt{rgb(255, 255, 0)}$`, r`$\texttt{\#FFFF00}$`],
          [r`$\texttt{gray}$`, r`$\texttt{rgb(128, 128, 128)}$`, r`$\texttt{\#808080}$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Chú ý: tên $\texttt{green}$ là màu xanh lá đậm $\texttt{\#008000}$, còn xanh lá sáng nhất $\texttt{\#00FF00}$ có tên $\texttt{lime}$. Mã hex viết hoa hay viết thường đều được. Khi mỗi cặp gồm hai chữ số giống nhau có thể viết gọn ba chữ số: $\texttt{\#F00}$ chính là $\texttt{\#FF0000}$.`,
    },
    { type: "heading", text: "Đổi giữa hex và rgb" },
    {
      type: "text",
      text: r`Trong hệ mười sáu, các chữ số A, B, C, D, E, F lần lượt bằng 10, 11, 12, 13, 14, 15. Một cặp hai chữ số $xy$ có giá trị $x \times 16 + y$. Ví dụ $\texttt{FF} = 15 \times 16 + 15 = 255$.`,
    },
    {
      type: "example",
      q: r`Đổi mã màu $\texttt{\#1E90FF}$ sang dạng $\texttt{rgb()}$.`,
      steps: [
        r`Tách thành ba cặp: đỏ $\texttt{1E}$, xanh lá $\texttt{90}$, xanh dương $\texttt{FF}$.`,
        r`$\texttt{1E} = 1 \times 16 + 14 = 30$.`,
        r`$\texttt{90} = 9 \times 16 + 0 = 144$.`,
        r`$\texttt{FF} = 15 \times 16 + 15 = 255$.`,
        r`Kết quả: $\texttt{rgb(30, 144, 255)}$, một màu xanh dương sáng.`,
      ],
    },
    {
      type: "example",
      q: r`Đổi $\texttt{rgb(255, 165, 0)}$ (màu cam) sang mã hex.`,
      steps: [
        r`Đổi từng số: lấy thương và số dư khi chia cho 16.`,
        r`$255 = 15 \times 16 + 15$, viết $\texttt{FF}$.`,
        r`$165 = 10 \times 16 + 5$, viết $\texttt{A5}$.`,
        r`$0$ viết $\texttt{00}$ (luôn đủ hai chữ số).`,
        r`Kết quả: $\texttt{\#FFA500}$.`,
      ],
    },
    { type: "heading", text: "Chọn màu dễ đọc" },
    {
      type: "list",
      items: [
        "Chữ và nền phải chênh nhau rõ về độ sáng: chữ tối trên nền sáng, hoặc chữ sáng trên nền tối.",
        "Tránh chữ vàng hay xám nhạt trên nền trắng, chữ đỏ trên nền xanh lá: khó đọc, nhất là ngoài nắng trên điện thoại.",
        "Hướng dẫn về khả năng truy cập web (WCAG) khuyên tỉ lệ tương phản giữa chữ thường và nền ít nhất là 4,5 : 1.",
        "Không dùng màu làm cách duy nhất để báo thông tin: người mù màu có thể không phân biệt được đỏ và xanh lá. Thêm chữ hoặc biểu tượng.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khai báo $\texttt{background-color: \#FFFFFF;}$ cho nền màu gì?`,
      options: [r`Đen`, r`Trắng`, r`Đỏ`, r`Xanh dương`],
      answer: 1,
      explain: r`$\texttt{FF}$ = 255 là mức cao nhất. Cả ba kênh đỏ, xanh lá, xanh dương đều 255 thì ra màu trắng.`,
    },
    {
      kind: "short",
      q: r`Màu $\texttt{\#B43C00}$ có lượng đỏ (red) bằng bao nhiêu trong thang 0 đến 255?`,
      answer: "180",
      steps: [
        r`Cặp đầu tiên là kênh đỏ: $\texttt{B4}$.`,
        r`Chữ số B bằng 11, nên $\texttt{B4} = 11 \times 16 + 4$.`,
        r`$176 + 4 = 180$. Đáp án: 180.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về màu trong CSS.`,
      statements: [
        {
          text: r`$\texttt{rgb(0, 0, 0)}$ là màu đen.`,
          answer: true,
          explain: r`Không có ánh sáng nào được trộn vào, nên ra màu đen.`,
        },
        {
          text: r`Tên màu $\texttt{green}$ và mã $\texttt{\#00FF00}$ là cùng một màu.`,
          answer: false,
          explain: r`$\texttt{green}$ là $\texttt{\#008000}$, tức $\texttt{rgb(0, 128, 0)}$. Mã $\texttt{\#00FF00}$ có tên là $\texttt{lime}$.`,
        },
        {
          text: r`$\texttt{\#808080}$ là một màu xám.`,
          answer: true,
          explain: r`Ba kênh đều bằng $\texttt{80}$ = 128. Ba kênh bằng nhau cho một màu xám, ở đây là xám trung bình.`,
        },
        {
          text: r`Khai báo $\texttt{color: yellow;}$ làm nền của đoạn văn có màu vàng.`,
          answer: false,
          explain: r`$\texttt{color}$ đặt màu chữ. Muốn nền vàng phải dùng $\texttt{background-color: yellow;}$.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trang thông báo của trường có nền trắng. Màu chữ nào dễ đọc nhất trên điện thoại?`,
      options: [r`Vàng $\texttt{\#FFFF00}$`, r`Xám nhạt $\texttt{\#CCCCCC}$`, r`Xanh lá sáng $\texttt{\#00FF00}$`, r`Xám rất đậm $\texttt{\#222222}$`],
      answer: 3,
      explain: r`Trên nền trắng, chữ càng tối thì tương phản càng cao. $\texttt{\#222222}$ gần như đen nên rất rõ. Vàng, xám nhạt và xanh lá sáng đều rất sáng, gần với màu nền nên khó đọc.`,
    },
    {
      kind: "choice",
      q: r`Mã hex nào bằng $\texttt{rgb(255, 99, 71)}$?`,
      options: [r`$\texttt{\#FF9971}$`, r`$\texttt{\#63FF47}$`, r`$\texttt{\#FF6347}$`, r`$\texttt{\#FF0947}$`],
      answer: 2,
      steps: [
        r`Không thể ghép thẳng các chữ số thập phân. Mỗi số phải đổi sang hệ mười sáu, đủ hai chữ số.`,
        r`255 viết $\texttt{FF}$. $99 = 6 \times 16 + 3$ viết $\texttt{63}$. $71 = 4 \times 16 + 7$ viết $\texttt{47}$.`,
        r`Giữ đúng thứ tự đỏ, xanh lá, xanh dương: $\texttt{\#FF6347}$. Mã $\texttt{\#FF9971}$ sai vì ghép thẳng các số thập phân 99 và 71.`,
      ],
    },
  ],
};

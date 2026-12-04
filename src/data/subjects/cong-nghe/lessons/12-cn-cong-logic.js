// Công nghệ 12 (Công nghiệp), chương 8: Tín hiệu số và các cổng logic cơ bản.
// Mọi bảng chân lí trong bài đã được tính lại bằng script riêng.
const r = String.raw;

// Thân các cổng (kí hiệu kiểu ANSI), toạ độ tính từ góc trên bên trái của thân cổng, cao 40.
const AND = r`<path d="M0 0H20A20 20 0 0 1 20 40H0Z"/>`;
const OR = r`<path d="M0 0Q20 0 40 20Q20 40 0 40Q10 20 0 0Z"/>`;
const bubble = (x) => '<circle cx="' + x + '" cy="20" r="4"/>';
const gate = (x, y, body, out, label, oneInput) =>
  '<g transform="translate(' + x + "," + y + ')">' +
  (oneInput ? '<path d="M-22 20H0"/>' : '<path d="M-22 10H4M-22 30H4"/>') +
  body +
  '<path d="M' + out + ' 20H62"/>' +
  '<text x="20" y="62" stroke="none" fill="currentColor" text-anchor="middle">' + label + "</text></g>";
const GATES =
  r`<svg viewBox="0 0 330 170" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.6">` +
  gate(30, 10, AND, 40, "AND") +
  gate(140, 10, OR, 40, "OR") +
  gate(250, 10, r`<path d="M0 5L30 20L0 35Z"/>` + bubble(34), 38, "NOT", true) +
  gate(30, 95, AND + bubble(44), 48, "NAND") +
  gate(140, 95, OR + bubble(44), 48, "NOR") +
  gate(250, 95, OR + r`<path d="M-7 0Q3 20 -7 40"/>`, 40, "XOR") +
  r`</g></svg>`;

export default {
  title: "Tín hiệu số và các cổng logic cơ bản",
  goals: [
    r`Nêu được tín hiệu số là gì và ý nghĩa của mức logic 0, 1.`,
    r`Vẽ được kí hiệu, viết được biểu thức và bảng chân lí của các cổng AND, OR, NOT, NAND, NOR, XOR.`,
    r`Xác định được đầu ra của một cổng hoặc hai cổng ghép với nhau khi biết các đầu vào.`,
  ],
  blocks: [
    { type: "heading", text: "1. Tín hiệu số" },
    {
      type: "text",
      text: r`Tín hiệu số chỉ có hai mức: mức cao, gọi là mức logic 1, và mức thấp, gọi là mức logic 0. Ví dụ trong một mạch dùng nguồn 5 V, điện áp gần 5 V là mức 1, điện áp gần 0 V là mức 0. Mỗi chữ số 0 hoặc 1 gọi là một bit.`,
    },
    {
      type: "text",
      text: r`Vì chỉ cần phân biệt "cao" hay "thấp", tín hiệu số ít bị nhiễu làm sai, dễ lưu trữ, dễ xử lí bằng máy tính và sao chép nhiều lần không bị kém đi. Đó là lí do phần lớn thiết bị ngày nay (điện thoại, máy tính, truyền hình số) dùng tín hiệu số.`,
    },

    { type: "heading", text: "2. Cổng logic" },
    {
      type: "text",
      text: r`Cổng logic là mạch điện tử số đơn giản nhất: nhận một hoặc nhiều đầu vào (A, B) ở mức 0 hoặc 1 và cho một đầu ra Y theo một quy tắc cố định. Bảng chân lí liệt kê đầu ra cho mọi tổ hợp đầu vào. Cổng có $n$ đầu vào thì bảng chân lí có $2^n$ dòng.`,
    },
    { type: "figure", svg: GATES, caption: "Kí hiệu các cổng logic cơ bản. Vòng tròn nhỏ ở đầu ra nghĩa là đảo (NOT)." },
    {
      type: "list",
      items: [
        r`Cổng AND (VÀ): $Y = A \cdot B$. Y = 1 chỉ khi tất cả đầu vào đều bằng 1.`,
        r`Cổng OR (HOẶC): $Y = A + B$. Y = 1 khi có ít nhất một đầu vào bằng 1.`,
        r`Cổng NOT (KHÔNG, cổng đảo): $Y = \overline{A}$. Chỉ có một đầu vào; đầu ra luôn ngược với đầu vào.`,
        r`Cổng NAND: $Y = \overline{A \cdot B}$, là AND rồi đảo. Y = 0 chỉ khi tất cả đầu vào đều bằng 1.`,
        r`Cổng NOR: $Y = \overline{A + B}$, là OR rồi đảo. Y = 1 chỉ khi tất cả đầu vào đều bằng 0.`,
        r`Cổng XOR (HOẶC loại trừ): $Y = A \oplus B$. Y = 1 khi hai đầu vào khác nhau, Y = 0 khi hai đầu vào giống nhau.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["A", "B", "AND", "OR", "NAND", "NOR", "XOR"],
        rows: [
          ["0", "0", "0", "0", "1", "1", "0"],
          ["0", "1", "0", "1", "1", "0", "1"],
          ["1", "0", "0", "1", "1", "0", "1"],
          ["1", "1", "1", "1", "0", "0", "0"],
        ],
      },
    },
    {
      type: "table",
      table: {
        head: ["A", "NOT A"],
        rows: [
          ["0", "1"],
          ["1", "0"],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo nhớ",
      text: r`AND: "tất cả phải bằng 1". OR: "chỉ cần một cái bằng 1". XOR: "khác nhau mới bằng 1". Cổng có chữ N đứng đầu (NAND, NOR) cho kết quả ngược lại với cổng gốc (AND, OR) ở mọi dòng.`,
    },

    { type: "heading", text: "3. Ví dụ dùng cổng logic" },
    {
      type: "example",
      q: r`Đèn hành lang tự bật khi có người đi qua và trời đã tối. Cảm biến chuyển động cho A = 1 khi có người, cảm biến ánh sáng cho B = 1 khi trời tối. Đèn sáng khi Y = 1. Nên dùng cổng gì? Lập bảng chân lí.`,
      table: {
        head: ["A (có người)", "B (trời tối)", "Y (đèn)"],
        rows: [
          ["0", "0", "0"],
          ["0", "1", "0"],
          ["1", "0", "0"],
          ["1", "1", "1"],
        ],
      },
      steps: [
        r`Đèn chỉ sáng khi cả hai điều kiện cùng đúng: có người VÀ trời tối.`,
        r`"Cả hai phải bằng 1" là quy tắc của cổng AND: $Y = A \cdot B$.`,
        r`Lập bảng: chỉ dòng A = 1, B = 1 cho Y = 1; ba dòng còn lại Y = 0.`,
        r`Kết luận: dùng cổng AND hai đầu vào.`,
      ],
    },
    {
      type: "example",
      q: r`Nối đầu ra của một cổng OR vào đầu vào của một cổng NOT. Tìm đầu ra Y cuối cùng với mọi tổ hợp A, B. Mạch này tương đương với cổng nào?`,
      table: {
        head: ["A", "B", "A + B", "Y"],
        rows: [
          ["0", "0", "0", "1"],
          ["0", "1", "1", "0"],
          ["1", "0", "1", "0"],
          ["1", "1", "1", "0"],
        ],
      },
      steps: [
        r`Tầng 1 (OR): $A + B$ bằng 1 khi có ít nhất một đầu vào bằng 1, tức bằng 0, 1, 1, 1 theo bốn dòng.`,
        r`Tầng 2 (NOT): đảo từng giá trị, được Y = 1, 0, 0, 0.`,
        r`So với bảng chân lí: Y = 1 chỉ khi A = B = 0, đúng là cổng NOR.`,
        r`Kết luận: OR nối tiếp NOT cho $Y = \overline{A + B}$, tương đương cổng NOR.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cổng logic hai đầu vào nào cho đầu ra bằng 0 chỉ khi cả hai đầu vào đều bằng 1?`,
      options: [r`AND.`, r`OR.`, r`NOR.`, r`NAND.`],
      answer: 3,
      explain: r`NAND là AND rồi đảo. AND chỉ bằng 1 khi cả hai đầu vào bằng 1, nên NAND chỉ bằng 0 trong đúng trường hợp đó.`,
    },
    {
      kind: "choice",
      q: r`Với A = 1, B = 0, cổng hai đầu vào nào cho Y = 0?`,
      options: [r`AND.`, r`OR.`, r`NAND.`, r`XOR.`],
      answer: 0,
      steps: [
        r`AND: $1 \cdot 0 = 0$.`,
        r`OR: $1 + 0 = 1$. NAND: đảo của AND, bằng 1. XOR: hai đầu vào khác nhau nên bằng 1.`,
        r`Chỉ có cổng AND cho Y = 0.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về cổng logic.`,
      statements: [
        {
          text: r`Cổng NOR hai đầu vào cho Y = 1 chỉ khi cả hai đầu vào đều bằng 0.`,
          answer: true,
          explain: r`OR bằng 0 chỉ khi cả hai đầu vào bằng 0; NOR đảo lại nên chỉ bằng 1 trong trường hợp đó.`,
        },
        {
          text: r`Với A = 1, B = 1, cổng XOR cho Y = 1.`,
          answer: false,
          explain: r`Hai đầu vào giống nhau nên XOR cho Y = 0.`,
        },
        {
          text: r`Nối chung hai đầu vào của một cổng NAND thành một đầu vào A thì được một cổng NOT.`,
          answer: true,
          steps: [
            r`Khi hai đầu vào nối chung, $Y = \overline{A \cdot A}$.`,
            r`A = 0: $\overline{0 \cdot 0} = 1$. A = 1: $\overline{1 \cdot 1} = 0$.`,
            r`Đầu ra luôn ngược đầu vào, đúng là cổng NOT. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trong bảng chân lí của cổng OR hai đầu vào, có ba tổ hợp đầu vào cho Y = 0.`,
          answer: false,
          explain: r`Cổng OR chỉ cho Y = 0 ở một tổ hợp duy nhất: A = 0, B = 0. Ba tổ hợp còn lại cho Y = 1.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bảng chân lí của một cổng AND ba đầu vào có bao nhiêu dòng?`,
      options: [r`6 dòng.`, r`8 dòng.`, r`3 dòng.`, r`9 dòng.`],
      answer: 1,
      steps: [
        r`Mỗi đầu vào có 2 giá trị: 0 hoặc 1.`,
        r`Ba đầu vào có $2^3 = 2 \times 2 \times 2$ tổ hợp.`,
        r`$2^3 = 8$ dòng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Đưa A và B vào một cổng AND, rồi nối đầu ra của cổng AND vào một cổng NOT. Mạch này tương đương với cổng nào?`,
      options: [r`NOR.`, r`XOR.`, r`NAND.`, r`OR.`],
      answer: 2,
      steps: [
        r`Cổng AND cho $A \cdot B$: bằng 0, 0, 0, 1 với bốn tổ hợp 00, 01, 10, 11.`,
        r`Cổng NOT đảo lại: 1, 1, 1, 0.`,
        r`Đây là bảng chân lí của cổng NAND: $Y = \overline{A \cdot B}$.`,
      ],
    },
  ],
};

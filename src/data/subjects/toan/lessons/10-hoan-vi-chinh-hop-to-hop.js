// Toán 10, chương 8: Hoán vị, chỉnh hợp và tổ hợp.
const r = String.raw;

export default {
  title: "Hoán vị, chỉnh hợp và tổ hợp",
  goals: [
    r`Tính được số hoán vị $P_n$, số chỉnh hợp $A_n^k$ và số tổ hợp $C_n^k$.`,
    r`Phân biệt được bài toán có thứ tự (chỉnh hợp) và không có thứ tự (tổ hợp).`,
    r`Vận dụng vào bài toán chọn người, xếp chỗ, đếm đoạn thẳng, đường chéo.`,
  ],
  blocks: [
    { type: "heading", text: "Hoán vị" },
    {
      type: "text",
      text: r`Xếp $5$ bạn vào $5$ ghế xếp thành một hàng: ghế thứ nhất có $5$ cách chọn người, ghế thứ hai còn $4$ cách, rồi $3$, $2$, $1$ cách. Theo quy tắc nhân có $5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$ cách xếp. Mỗi cách xếp như vậy gọi là một hoán vị của $5$ bạn.`,
    },
    {
      type: "key",
      title: "Hoán vị",
      text: r`Mỗi cách sắp xếp $n$ phần tử khác nhau theo một thứ tự gọi là một hoán vị của $n$ phần tử. Số hoán vị là $P_n = n! = n(n - 1)(n - 2) \cdots 2 \cdot 1$. Quy ước $0! = 1$.`,
    },
    { type: "heading", text: "Chỉnh hợp" },
    {
      type: "key",
      title: "Chỉnh hợp",
      text: r`Lấy $k$ phần tử từ $n$ phần tử khác nhau ($1 \le k \le n$) rồi xếp chúng theo một thứ tự: mỗi kết quả là một chỉnh hợp chập $k$ của $n$. Số chỉnh hợp là $A_n^k = n(n - 1) \cdots (n - k + 1) = \dfrac{n!}{(n - k)!}$.`,
    },
    {
      type: "example",
      q: r`Lớp 10C có $30$ học sinh. Có bao nhiêu cách chọn ra một lớp trưởng, một lớp phó và một thủ quỹ (mỗi bạn giữ nhiều nhất một chức)?`,
      steps: [
        r`Chọn $3$ bạn và giao cho mỗi bạn một chức khác nhau: thứ tự có ý nghĩa (An làm lớp trưởng khác An làm thủ quỹ).`,
        r`Mỗi cách chọn là một chỉnh hợp chập $3$ của $30$.`,
        r`$A_{30}^3 = 30 \cdot 29 \cdot 28 = 24\,360$ cách.`,
      ],
    },
    { type: "heading", text: "Tổ hợp" },
    {
      type: "key",
      title: "Tổ hợp",
      text: r`Mỗi tập con gồm $k$ phần tử của một tập có $n$ phần tử gọi là một tổ hợp chập $k$ của $n$ ($0 \le k \le n$). Số tổ hợp là $C_n^k = \dfrac{n!}{k!\,(n - k)!} = \dfrac{A_n^k}{k!}$. Tính chất: $C_n^k = C_n^{n - k}$.`,
    },
    {
      type: "text",
      text: r`Câu hỏi để phân biệt: đổi chỗ hai người (hai phần tử) đã chọn có ra cách khác không? Có thì dùng chỉnh hợp (chọn kèm chức vụ, xếp chỗ, lập số). Không thì dùng tổ hợp (chọn một nhóm, một đội, một tập con). Trên máy tính cầm tay, $A_n^k$ là phím nPr, $C_n^k$ là phím nCr.`,
    },
    {
      type: "example",
      q: r`Lớp 10C có $30$ học sinh. a) Có bao nhiêu cách chọn $3$ bạn đi trực nhật? b) Tổ $1$ có $10$ nam và $8$ nữ; có bao nhiêu cách chọn $4$ bạn gồm $2$ nam và $2$ nữ?`,
      steps: [
        r`a) Ba bạn đi trực nhật không có chức vụ riêng, đổi chỗ không tạo cách mới: dùng tổ hợp.`,
        r`$C_{30}^3 = \dfrac{30 \cdot 29 \cdot 28}{3!} = \dfrac{24\,360}{6} = 4060$ cách.`,
        r`b) Chọn $2$ nam: $C_{10}^2 = 45$ cách. Rồi chọn $2$ nữ: $C_8^2 = 28$ cách.`,
        r`Theo quy tắc nhân: $45 \cdot 28 = 1260$ cách.`,
      ],
    },
    {
      type: "example",
      q: r`Một giải bóng đá có $8$ đội, thi đấu vòng tròn một lượt (hai đội bất kì gặp nhau đúng một lần). Có bao nhiêu trận đấu?`,
      steps: [
        r`Mỗi trận ứng với một cặp đội; trận $A$ gặp $B$ cũng là trận $B$ gặp $A$, nên không có thứ tự.`,
        r`Mỗi trận là một tổ hợp chập $2$ của $8$ đội: $C_8^2 = \dfrac{8 \cdot 7}{2}$.`,
        r`Vậy giải đấu có $28$ trận.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Dùng chỉnh hợp cho bài chọn nhóm (đếm mỗi nhóm nhiều lần) hoặc dùng tổ hợp cho bài có chức vụ. Với điều kiện "ít nhất một", đếm từng trường hợp dễ sót; thường nhanh hơn khi lấy tổng số cách trừ đi số cách không thoả.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Có bao nhiêu cách xếp $6$ cuốn sách khác nhau thành một hàng trên giá?`,
      options: [r`$720$`, r`$36$`, r`$120$`, r`$46\,656$`],
      answer: 0,
      steps: [r`Xếp cả $6$ cuốn sách khác nhau theo thứ tự trên giá: mỗi cách xếp là một hoán vị của $6$ phần tử.`, r`$P_6 = 6! = 6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1$.`, r`Vậy có $720$ cách xếp.`],
    },
    {
      kind: "choice",
      q: r`Có bao nhiêu cách chọn $2$ bạn từ $12$ bạn để cùng đi dự một buổi giao lưu?`,
      options: [r`$132$`, r`$24$`, r`$66$`, r`$144$`],
      answer: 2,
      steps: [
        r`Hai bạn cùng đi, không phân biệt vai trò: dùng tổ hợp.`,
        r`$C_{12}^2 = \dfrac{12 \cdot 11}{2} = 66$.`,
        r`($132 = A_{12}^2$ là số cách chọn nếu hai bạn có vai trò khác nhau.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Một nhóm có $6$ bạn nam và $4$ bạn nữ.`,
      statements: [
        { text: r`Có $120$ cách chọn $3$ bạn bất kì trong nhóm.`, answer: true, explain: r`$C_{10}^3 = \dfrac{10 \cdot 9 \cdot 8}{6} = 120$.` },
        {
          text: r`Có $80$ cách chọn $3$ bạn trong đó có đúng $1$ bạn nữ.`,
          answer: false,
          steps: [r`Chọn $1$ nữ: $C_4^1 = 4$ cách. Chọn $2$ nam: $C_6^2 = 15$ cách.`, r`Số cách: $4 \cdot 15 = 60$, không phải $80$. Mệnh đề sai.`],
        },
        {
          text: r`Có $45$ cách chọn một tổ trưởng và một tổ phó.`,
          answer: false,
          explain: r`Tổ trưởng và tổ phó là hai chức khác nhau nên có thứ tự: $A_{10}^2 = 10 \cdot 9 = 90$ cách. Số $45 = C_{10}^2$ là số cách chọn hai bạn không phân biệt chức vụ.`,
        },
        {
          text: r`Có $100$ cách chọn $3$ bạn trong đó có ít nhất $1$ bạn nữ.`,
          answer: true,
          steps: [r`Số cách chọn $3$ bạn bất kì: $C_{10}^3 = 120$.`, r`Số cách chọn $3$ bạn toàn nam: $C_6^3 = 20$.`, r`Có ít nhất $1$ nữ: $120 - 20 = 100$ cách. Mệnh đề đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một đa giác lồi có $12$ cạnh. Đa giác đó có bao nhiêu đường chéo?`,
      answer: "54",
      steps: [
        r`Đa giác có $12$ đỉnh. Mỗi đoạn thẳng nối hai đỉnh ứng với một tổ hợp chập $2$ của $12$: $C_{12}^2 = 66$ đoạn.`,
        r`Trong đó có $12$ đoạn là cạnh của đa giác.`,
        r`Số đường chéo: $66 - 12 = 54$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tìm số tự nhiên $n \ge 2$ thoả mãn $A_n^2 - C_n^2 = 45$.`,
      answer: "10",
      steps: [
        r`$A_n^2 = n(n - 1)$ và $C_n^2 = \dfrac{n(n - 1)}{2}$.`,
        r`$A_n^2 - C_n^2 = \dfrac{n(n - 1)}{2} = 45$, nên $n(n - 1) = 90$.`,
        r`$n^2 - n - 90 = 0 \Leftrightarrow n = 10$ hoặc $n = -9$.`,
        r`Vì $n \ge 2$ nên $n = 10$.`,
      ],
    },
  ],
};

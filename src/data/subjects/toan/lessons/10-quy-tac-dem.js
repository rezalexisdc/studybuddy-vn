// Toán 10, chương 8: Quy tắc cộng và quy tắc nhân (sơ đồ hình cây, đếm mật khẩu, đếm số tự nhiên).
const r = String.raw;

// Sơ đồ hình cây: chọn áo (2 cách) rồi chọn quần (3 cách); mỗi lá là một bộ quần áo.
const leafY = [22, 56, 90, 140, 174, 208];
const midY = [56, 174];
const tx = (x, y, s, anchor = "start") => `<text x="${x}" y="${y + 5}" text-anchor="${anchor}" fill="currentColor" stroke="none">${s}</text>`;
const figTree = `<svg viewBox="0 0 290 230" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><circle cx="12" cy="115" r="3" fill="currentColor"/>${midY
  .map((y, i) => `<path d="M12 115L58 ${y}"/>${tx(64, y, i ? "Áo xanh" : "Áo trắng")}${[0, 1, 2].map((k) => `<path d="M136 ${y}L196 ${leafY[3 * i + k]}"/>${tx(202, leafY[3 * i + k], ["Quần jean", "Quần kaki", "Quần đen"][k])}`).join("")}`)
  .join("")}</svg>`;

export default {
  title: "Quy tắc cộng và quy tắc nhân",
  goals: [
    r`Phân biệt được khi nào dùng quy tắc cộng, khi nào dùng quy tắc nhân.`,
    r`Dùng sơ đồ hình cây để liệt kê và đếm các khả năng.`,
    r`Đếm được số mật khẩu, mã số, số tự nhiên thoả điều kiện cho trước.`,
  ],
  blocks: [
    { type: "heading", text: "Quy tắc cộng" },
    {
      type: "text",
      text: r`Quán nước có $5$ loại trà sữa và $4$ loại nước ép. Bạn Mai muốn mua đúng một cốc. Mai chọn trà sữa ($5$ cách) hoặc chọn nước ép ($4$ cách), hai nhóm không có món nào chung. Vậy Mai có $5 + 4 = 9$ cách chọn.`,
    },
    {
      type: "key",
      title: "Quy tắc cộng",
      text: r`Một công việc được hoàn thành bởi một trong hai phương án. Phương án thứ nhất có $m$ cách thực hiện, phương án thứ hai có $n$ cách, và không có cách nào trùng nhau. Khi đó công việc có $m + n$ cách thực hiện. Dấu hiệu: chữ "hoặc", chỉ cần làm một phương án là xong.`,
    },
    { type: "heading", text: "Quy tắc nhân" },
    {
      type: "text",
      text: r`Bạn An có $2$ chiếc áo và $3$ chiếc quần. Để mặc một bộ, An phải chọn áo rồi chọn quần. Sơ đồ hình cây dưới đây liệt kê mọi bộ: mỗi cách chọn áo lại có $3$ cách chọn quần.`,
    },
    { type: "figure", svg: figTree, caption: r`Sơ đồ hình cây: $2$ nhánh áo, mỗi nhánh tách thành $3$ nhánh quần, tổng cộng $2 \cdot 3 = 6$ bộ.` },
    {
      type: "key",
      title: "Quy tắc nhân",
      text: r`Một công việc được hoàn thành qua hai công đoạn liên tiếp. Công đoạn thứ nhất có $m$ cách thực hiện, và ứng với mỗi cách đó, công đoạn thứ hai có $n$ cách. Khi đó công việc có $m \cdot n$ cách thực hiện. Dấu hiệu: chữ "rồi", "và", phải làm đủ mọi công đoạn mới xong. Quy tắc mở rộng cho nhiều công đoạn.`,
    },
    {
      type: "example",
      q: r`Một mật khẩu gồm $6$ kí tự: $2$ kí tự đầu là chữ cái in hoa (có $26$ chữ cái), $4$ kí tự sau là chữ số. Có bao nhiêu mật khẩu như vậy? Nếu $4$ chữ số phải khác nhau thì có bao nhiêu mật khẩu?`,
      steps: [
        r`Lập mật khẩu qua $6$ công đoạn: chọn từng kí tự. Mỗi chữ cái có $26$ cách, mỗi chữ số có $10$ cách.`,
        r`Theo quy tắc nhân: $26 \cdot 26 \cdot 10 \cdot 10 \cdot 10 \cdot 10 = 6\,760\,000$ mật khẩu.`,
        r`Nếu $4$ chữ số khác nhau: chữ số thứ nhất có $10$ cách, thứ hai $9$ cách (khác chữ số đầu), thứ ba $8$ cách, thứ tư $7$ cách.`,
        r`Số mật khẩu: $26 \cdot 26 \cdot 10 \cdot 9 \cdot 8 \cdot 7 = 3\,407\,040$.`,
      ],
    },
    { type: "heading", text: "Phối hợp hai quy tắc" },
    {
      type: "text",
      text: r`Nhiều bài phải chia trường hợp (dùng quy tắc cộng), rồi đếm trong từng trường hợp (dùng quy tắc nhân). Với bài lập số, nên chọn trước chữ số bị ràng buộc nhiều nhất (chữ số đầu khác $0$, chữ số cuối chẵn...).`,
    },
    {
      type: "example",
      q: r`Từ các chữ số $0, 1, 2, 3, 4$ lập được bao nhiêu số tự nhiên chẵn có ba chữ số khác nhau?`,
      steps: [
        r`Số có dạng $\overline{abc}$ với $a \ne 0$ và $c$ chẵn ($c \in \{0; 2; 4\}$). Chia hai trường hợp vì chữ số $0$ ảnh hưởng đến cách chọn $a$.`,
        r`Trường hợp $c = 0$: $a$ có $4$ cách (khác $0$), $b$ có $3$ cách (khác $a$ và $c$). Có $4 \cdot 3 = 12$ số.`,
        r`Trường hợp $c \in \{2; 4\}$: $c$ có $2$ cách; $a$ có $3$ cách (khác $0$ và khác $c$); $b$ có $3$ cách (khác $a$ và $c$). Có $2 \cdot 3 \cdot 3 = 18$ số.`,
        r`Theo quy tắc cộng: $12 + 18 = 30$ số.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Dùng nhầm quy tắc: chọn một món trong nhiều nhóm là cộng, chọn mỗi nhóm một món là nhân. Quên điều kiện chữ số đầu khác $0$. Trong bài lập số chẵn, gộp chung trường hợp $c = 0$ với $c \ne 0$ nên đếm sai số cách chọn chữ số đầu.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Từ thị trấn $A$ đến thị trấn $B$ có $3$ con đường, từ $B$ đến $C$ có $4$ con đường. Có bao nhiêu cách đi từ $A$ đến $C$, bắt buộc qua $B$?`,
      options: [r`$7$`, r`$12$`, r`$24$`, r`$64$`],
      answer: 1,
      steps: [r`Đi từ $A$ đến $C$ gồm hai công đoạn liên tiếp: $A \to B$ rồi $B \to C$.`, r`Công đoạn $A \to B$ có $3$ cách; ứng với mỗi cách đó, công đoạn $B \to C$ có $4$ cách.`, r`Theo quy tắc nhân: $3 \cdot 4 = 12$ cách.`],
    },
    {
      kind: "choice",
      q: r`Lớp 10B có $18$ bạn nam và $15$ bạn nữ. Có bao nhiêu cách chọn một bạn làm lớp trưởng?`,
      options: [r`$270$`, r`$18$`, r`$15$`, r`$33$`],
      answer: 3,
      steps: [
        r`Lớp trưởng là một bạn nam ($18$ cách) hoặc một bạn nữ ($15$ cách).`,
        r`Hai nhóm không có ai chung, nên dùng quy tắc cộng.`,
        r`Số cách: $18 + 15 = 33$. (Số $270 = 18 \cdot 15$ là số cách chọn một cặp gồm một nam và một nữ.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Một mã PIN gồm $4$ chữ số, mỗi chữ số lấy từ $0$ đến $9$ (được lặp lại, chữ số đầu có thể là $0$).`,
      statements: [
        { text: r`Có tất cả $9999$ mã PIN.`, answer: false, explain: r`Mỗi vị trí có $10$ cách chọn, nên có $10^4 = 10\,000$ mã (kể cả mã $0000$).` },
        { text: r`Có $5040$ mã PIN có bốn chữ số đôi một khác nhau.`, answer: true, explain: r`Theo quy tắc nhân: $10 \cdot 9 \cdot 8 \cdot 7 = 5040$.` },
        {
          text: r`Có $4000$ mã PIN có chữ số cuối là chữ số chẵn.`,
          answer: false,
          steps: [r`Chữ số cuối chẵn: $5$ cách ($0, 2, 4, 6, 8$). Ba chữ số đầu: mỗi chữ số $10$ cách.`, r`Số mã: $10 \cdot 10 \cdot 10 \cdot 5 = 5000$, không phải $4000$. Mệnh đề sai.`],
        },
        { text: r`Có $625$ mã PIN chỉ gồm các chữ số lẻ.`, answer: true, explain: r`Có $5$ chữ số lẻ ($1, 3, 5, 7, 9$). Mỗi vị trí có $5$ cách, nên có $5^4 = 625$ mã.` },
      ],
    },
    {
      kind: "short",
      q: r`Từ các chữ số $0, 1, 2, 3, 4, 5$ lập được bao nhiêu số tự nhiên chẵn có ba chữ số khác nhau?`,
      answer: "52",
      steps: [
        r`Số có dạng $\overline{abc}$, $a \ne 0$, $c \in \{0; 2; 4\}$.`,
        r`$c = 0$: $a$ có $5$ cách, $b$ có $4$ cách. Có $5 \cdot 4 = 20$ số.`,
        r`$c \in \{2; 4\}$: $c$ có $2$ cách, $a$ có $4$ cách (khác $0$ và $c$), $b$ có $4$ cách (khác $a$ và $c$). Có $2 \cdot 4 \cdot 4 = 32$ số.`,
        r`Tổng: $20 + 32 = 52$ số.`,
      ],
    },
    {
      kind: "short",
      q: r`Khoá số của một chiếc vali có $3$ vòng, mỗi vòng có các chữ số từ $0$ đến $9$. Bạn Hùng quên mã, chỉ nhớ rằng chữ số đầu tiên là số lẻ và ba chữ số đôi một khác nhau. Có bao nhiêu mã thoả mãn điều Hùng nhớ?`,
      answer: "360",
      steps: [
        r`Chữ số đầu là số lẻ: $5$ cách.`,
        r`Chữ số thứ hai khác chữ số đầu: $9$ cách.`,
        r`Chữ số thứ ba khác hai chữ số trước: $8$ cách.`,
        r`Theo quy tắc nhân: $5 \cdot 9 \cdot 8 = 360$ mã.`,
      ],
    },
  ],
};

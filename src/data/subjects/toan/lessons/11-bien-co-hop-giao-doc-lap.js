// Toán 11, chương 8: Biến cố hợp, biến cố giao, biến cố độc lập.
const r = String.raw;

// Hai hình tròn A, B trong không gian mẫu Ω; phần chung (đậm hơn) là A ∩ B.
const VENN = `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="10" y="10" width="300" height="150" stroke="currentColor" fill="none"/>
<circle cx="125" cy="85" r="58" stroke="currentColor" fill="currentColor" fill-opacity="0.1"/>
<circle cx="195" cy="85" r="58" stroke="currentColor" fill="currentColor" fill-opacity="0.1"/>
<path d="M160 38.75 A58 58 0 0 1 160 131.25 A58 58 0 0 1 160 38.75 Z" stroke="none" fill="currentColor" fill-opacity="0.18"/>
<text x="100" y="90" text-anchor="middle" fill="currentColor" font-style="italic">A</text>
<text x="220" y="90" text-anchor="middle" fill="currentColor" font-style="italic">B</text>
<text x="160" y="90" text-anchor="middle" fill="currentColor">A ∩ B</text>
<text x="298" y="28" text-anchor="end" fill="currentColor">Ω</text>
</svg>`;

export default {
  title: "Biến cố hợp, biến cố giao, biến cố độc lập",
  goals: [
    r`Xác định được biến cố hợp $A \cup B$ và biến cố giao $A \cap B$ của hai biến cố.`,
    r`Nhận biết được hai biến cố xung khắc.`,
    r`Nhận biết được hai biến cố độc lập, phân biệt được độc lập với xung khắc.`,
  ],
  blocks: [
    { type: "heading", text: "Ghép hai biến cố" },
    {
      type: "text",
      text: r`Mỗi biến cố là một tập con của không gian mẫu $\Omega$: nó gồm các kết quả làm cho biến cố xảy ra. Từ hai biến cố $A$ và $B$ của cùng một phép thử, ta tạo ra biến cố mới bằng chữ "hoặc" và chữ "và".`,
    },
    {
      type: "key",
      title: "Biến cố hợp",
      text: r`Biến cố "$A$ hoặc $B$ xảy ra" (ít nhất một trong hai biến cố xảy ra) gọi là biến cố hợp của $A$ và $B$, kí hiệu $A \cup B$. Tập hợp mô tả nó là hợp của hai tập $A$ và $B$.`,
    },
    {
      type: "key",
      title: "Biến cố giao",
      text: r`Biến cố "Cả $A$ và $B$ cùng xảy ra" gọi là biến cố giao của $A$ và $B$, kí hiệu $A \cap B$ hoặc $AB$. Tập hợp mô tả nó là giao của hai tập $A$ và $B$.`,
    },
    {
      type: "figure",
      svg: VENN,
      caption: r`Toàn bộ phần tô màu là $A \cup B$. Phần chung tô đậm hơn là $A \cap B$.`,
    },
    {
      type: "example",
      q: r`Một hộp có $20$ thẻ đánh số từ $1$ đến $20$. Rút ngẫu nhiên một thẻ. Gọi $A$ là biến cố "Số trên thẻ chia hết cho $3$", $B$ là biến cố "Số trên thẻ chia hết cho $4$". Mô tả các biến cố $A \cup B$ và $A \cap B$.`,
      steps: [
        r`$A = \{3; 6; 9; 12; 15; 18\}$.`,
        r`$B = \{4; 8; 12; 16; 20\}$.`,
        r`$A \cup B$ là biến cố "Số trên thẻ chia hết cho $3$ hoặc cho $4$": gom các phần tử của cả hai tập, mỗi số viết một lần.`,
        r`$A \cup B = \{3; 4; 6; 8; 9; 12; 15; 16; 18; 20\}$, có $10$ phần tử.`,
        r`$A \cap B$ là biến cố "Số trên thẻ chia hết cho cả $3$ và $4$", tức là chia hết cho $12$.`,
        r`Vậy $A \cap B = \{12\}$, có $1$ phần tử.`,
      ],
    },
    { type: "heading", text: "Biến cố xung khắc" },
    {
      type: "key",
      title: "Hai biến cố xung khắc",
      text: r`$A$ và $B$ xung khắc nếu chúng không thể cùng xảy ra, tức là $A \cap B = \varnothing$. Biến cố $A$ và biến cố đối $\overline{A}$ luôn xung khắc. Điều ngược lại không đúng: hai biến cố xung khắc chưa chắc đã là hai biến cố đối nhau.`,
    },
    {
      type: "example",
      q: r`Gieo một con xúc xắc một lần. Gọi $A$: "Số chấm là số chẵn", $B$: "Xuất hiện mặt $5$ chấm", $C$: "Số chấm lớn hơn $4$". Cặp nào trong các cặp $A$ và $B$; $A$ và $C$ là xung khắc?`,
      steps: [
        r`$A = \{2; 4; 6\}$, $B = \{5\}$, $C = \{5; 6\}$.`,
        r`$A \cap B = \varnothing$: không có kết quả nào vừa chẵn vừa bằng $5$. Vậy $A$ và $B$ xung khắc.`,
        r`$A \cap C = \{6\}$: khi ra mặt $6$ chấm thì cả $A$ và $C$ cùng xảy ra. Vậy $A$ và $C$ không xung khắc.`,
        r`Lưu ý: $A$ và $B$ xung khắc nhưng không đối nhau, vì biến cố đối của $A$ là $\{1; 3; 5\}$, khác $B$.`,
      ],
    },
    { type: "heading", text: "Biến cố độc lập" },
    {
      type: "key",
      title: "Hai biến cố độc lập",
      text: r`$A$ và $B$ độc lập nếu việc xảy ra hay không xảy ra của biến cố này không ảnh hưởng tới xác suất xảy ra của biến cố kia. Nếu $A$ và $B$ độc lập thì các cặp $A$ và $\overline{B}$; $\overline{A}$ và $B$; $\overline{A}$ và $\overline{B}$ cũng độc lập.`,
    },
    {
      type: "example",
      q: r`Một hộp có $3$ viên bi đỏ và $2$ viên bi xanh. Lấy lần lượt hai viên bi. Gọi $A$: "Viên thứ nhất màu đỏ", $B$: "Viên thứ hai màu đỏ". Hai biến cố $A$ và $B$ có độc lập không, nếu (a) lấy có hoàn lại; (b) lấy không hoàn lại?`,
      steps: [
        r`(a) Có hoàn lại: trước lần lấy thứ hai, hộp luôn có $3$ bi đỏ trong $5$ bi, dù viên thứ nhất màu gì.`,
        r`Vậy xác suất của $B$ luôn là $\dfrac{3}{5}$, không phụ thuộc $A$ xảy ra hay không. Tương tự, xác suất của $A$ là $\dfrac{3}{5}$, không phụ thuộc $B$. Hai biến cố độc lập.`,
        r`(b) Không hoàn lại: nếu $A$ xảy ra, hộp còn $2$ đỏ trong $4$ bi, xác suất của $B$ là $\dfrac{2}{4}$.`,
        r`Nếu $A$ không xảy ra, hộp còn $3$ đỏ trong $4$ bi, xác suất của $B$ là $\dfrac{3}{4}$.`,
        r`Xác suất của $B$ thay đổi theo $A$, nên trong trường hợp (b) hai biến cố không độc lập.`,
      ],
    },
    {
      type: "text",
      text: r`Trong thực tế, hai biến cố gắn với hai phép thử không liên quan gì đến nhau (hai người bắn độc lập, gieo hai con xúc xắc, hai máy hoạt động riêng rẽ...) là hai biến cố độc lập.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Nhầm xung khắc với độc lập. Xung khắc nghĩa là không thể cùng xảy ra. Độc lập nghĩa là không ảnh hưởng đến xác suất của nhau. Hai biến cố xung khắc (đều có xác suất dương) thì không độc lập: nếu $A$ đã xảy ra thì chắc chắn $B$ không xảy ra, tức là $A$ có ảnh hưởng đến $B$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Rút ngẫu nhiên một thẻ từ hộp có $15$ thẻ đánh số từ $1$ đến $15$. Gọi $A$: "Số trên thẻ chia hết cho $3$", $B$: "Số trên thẻ là số lẻ". Biến cố $A \cap B$ là tập hợp nào?`,
      options: [r`$\{3; 9; 15\}$`, r`$\{3; 6; 9; 12; 15\}$`, r`$\{6; 12\}$`, r`$\{1; 3; 5; 7; 9; 11; 13; 15\}$`],
      answer: 0,
      steps: [
        r`$A = \{3; 6; 9; 12; 15\}$.`,
        r`$A \cap B$ gồm các phần tử của $A$ là số lẻ.`,
        r`Vậy $A \cap B = \{3; 9; 15\}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Gieo một con xúc xắc một lần. Cặp biến cố nào dưới đây xung khắc?`,
      options: [
        r`"Số chấm là số chẵn" và "Số chấm chia hết cho $3$"`,
        r`"Số chấm lớn hơn $3$" và "Số chấm là số lẻ"`,
        r`"Số chấm là số nguyên tố" và "Số chấm là số chẵn"`,
        r`"Số chấm nhỏ hơn $3$" và "Số chấm chia hết cho $3$"`,
      ],
      answer: 3,
      steps: [
        r`Hai biến cố xung khắc khi giao của chúng rỗng. Ta tìm giao của từng cặp.`,
        r`$\{2; 4; 6\} \cap \{3; 6\} = \{6\}$; $\{4; 5; 6\} \cap \{1; 3; 5\} = \{5\}$; $\{2; 3; 5\} \cap \{2; 4; 6\} = \{2\}$. Ba cặp đầu không xung khắc.`,
        r`$\{1; 2\} \cap \{3; 6\} = \varnothing$.`,
        r`Vậy cặp "Số chấm nhỏ hơn $3$" và "Số chấm chia hết cho $3$" xung khắc.`,
      ],
    },
    {
      kind: "tf",
      q: r`Chọn ngẫu nhiên một số nguyên dương không vượt quá $30$. Gọi $A$: "Số được chọn chia hết cho $4$", $B$: "Số được chọn chia hết cho $6$".`,
      statements: [
        {
          text: r`Biến cố $A$ có $7$ kết quả thuận lợi.`,
          answer: true,
          explain: r`$A = \{4; 8; 12; 16; 20; 24; 28\}$, có $7$ phần tử.`,
        },
        {
          text: r`$A \cap B$ là biến cố "Số được chọn chia hết cho $24$".`,
          answer: false,
          steps: [
            r`$B = \{6; 12; 18; 24; 30\}$.`,
            r`$A \cap B = \{12; 24\}$: đó là các số chia hết cho $12$ (bội chung nhỏ nhất của $4$ và $6$).`,
            r`Số $12$ thuộc $A \cap B$ nhưng không chia hết cho $24$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Biến cố $A \cup B$ có $10$ kết quả thuận lợi.`,
          answer: true,
          steps: [
            r`$A$ có $7$ phần tử, $B$ có $5$ phần tử, phần chung $A \cap B = \{12; 24\}$ có $2$ phần tử.`,
            r`Hai số $12$ và $24$ được đếm hai lần nên phải trừ đi: $7 + 5 - 2 = 10$.`,
            r`$A \cup B = \{4; 6; 8; 12; 16; 18; 20; 24; 28; 30\}$, có $10$ phần tử. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$A$ và $B$ là hai biến cố xung khắc.`,
          answer: false,
          explain: r`$A \cap B = \{12; 24\} \ne \varnothing$: khi chọn được $12$ hoặc $24$ thì cả hai biến cố cùng xảy ra.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong các cặp biến cố sau, cặp nào là hai biến cố độc lập?`,
      options: [
        r`Rút lần lượt, không hoàn lại, hai thẻ từ hộp có $10$ thẻ đánh số từ $1$ đến $10$. $A$: "Thẻ thứ nhất ghi số chẵn", $B$: "Thẻ thứ hai ghi số chẵn".`,
        r`Gieo một đồng xu và một con xúc xắc. $A$: "Đồng xu xuất hiện mặt sấp", $B$: "Xúc xắc xuất hiện mặt $6$ chấm".`,
        r`Gieo một con xúc xắc một lần. $A$: "Số chấm là số chẵn", $B$: "Số chấm là số lẻ".`,
        r`Gieo một con xúc xắc một lần. $A$: "Số chấm lớn hơn $4$", $B$: "Xuất hiện mặt $6$ chấm".`,
      ],
      answer: 1,
      steps: [
        r`Rút thẻ không hoàn lại: nếu thẻ đầu chẵn thì còn $4$ thẻ chẵn trong $9$ thẻ, nếu thẻ đầu lẻ thì còn $5$ thẻ chẵn trong $9$ thẻ. Xác suất của $B$ thay đổi theo $A$: không độc lập.`,
        r`Xúc xắc, "chẵn" và "lẻ": nếu $A$ xảy ra thì $B$ chắc chắn không xảy ra. Hai biến cố xung khắc, không độc lập.`,
        r`Xúc xắc, "lớn hơn $4$" và "mặt $6$": nếu $A$ xảy ra thì xác suất của $B$ là $\dfrac{1}{2}$, nếu $A$ không xảy ra thì $B$ không thể xảy ra. Không độc lập.`,
        r`Đồng xu và xúc xắc là hai vật khác nhau: kết quả của đồng xu không ảnh hưởng đến xúc xắc và ngược lại.`,
        r`Vậy cặp biến cố ở phép thử gieo đồng xu và xúc xắc là độc lập.`,
      ],
    },
    {
      kind: "short",
      q: r`Một lớp có $40$ học sinh, trong đó $22$ bạn thích bóng đá, $17$ bạn thích cầu lông và $6$ bạn thích cả hai môn. Chọn ngẫu nhiên một học sinh của lớp. Gọi $A$: "Bạn được chọn thích bóng đá", $B$: "Bạn được chọn thích cầu lông". Biến cố $A \cup B$ có bao nhiêu kết quả thuận lợi?`,
      answer: "33",
      steps: [
        r`$A \cup B$ là biến cố "Bạn được chọn thích ít nhất một trong hai môn".`,
        r`$A$ có $22$ kết quả, $B$ có $17$ kết quả, $A \cap B$ có $6$ kết quả.`,
        r`$6$ bạn thích cả hai môn được đếm hai lần trong $22 + 17$, nên phải trừ đi một lần.`,
        r`Số kết quả thuận lợi cho $A \cup B$: $22 + 17 - 6 = 33$.`,
      ],
    },
    {
      kind: "short",
      q: r`Gieo một con xúc xắc hai lần liên tiếp. Gọi $A$: "Tích số chấm của hai lần gieo là số chẵn", $B$: "Tổng số chấm của hai lần gieo bằng $8$". Biến cố $A \cup B$ có bao nhiêu kết quả thuận lợi?`,
      answer: "29",
      steps: [
        r`Không gian mẫu có $6 \cdot 6 = 36$ kết quả $(a; b)$.`,
        r`Tích là số lẻ khi cả hai lần đều ra số lẻ: $3 \cdot 3 = 9$ kết quả. Vậy $A$ có $36 - 9 = 27$ kết quả.`,
        r`$B = \{(2; 6); (3; 5); (4; 4); (5; 3); (6; 2)\}$, có $5$ kết quả.`,
        r`$A \cap B$ gồm các kết quả của $B$ có tích chẵn: $(2; 6)$; $(4; 4)$; $(6; 2)$, có $3$ kết quả.`,
        r`Số kết quả của $A \cup B$: $27 + 5 - 3 = 29$.`,
      ],
    },
  ],
};

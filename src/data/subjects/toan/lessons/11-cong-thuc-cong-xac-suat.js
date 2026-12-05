// Toán 11, chương 8: Công thức cộng xác suất.
const r = String.raw;

// Các số từ 1 đến 40: A = chia hết cho 4 (10 số), B = chia hết cho 6 (6 số), chung 3 số.
const VENN = `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="10" y="10" width="300" height="150" stroke="currentColor" fill="none"/>
<circle cx="125" cy="85" r="58" stroke="currentColor" fill="currentColor" fill-opacity="0.1"/>
<circle cx="195" cy="85" r="58" stroke="currentColor" fill="currentColor" fill-opacity="0.1"/>
<path d="M160 38.75 A58 58 0 0 1 160 131.25 A58 58 0 0 1 160 38.75 Z" stroke="none" fill="currentColor" fill-opacity="0.18"/>
<text x="84" y="40" text-anchor="middle" fill="currentColor" font-style="italic">A</text>
<text x="236" y="40" text-anchor="middle" fill="currentColor" font-style="italic">B</text>
<text x="100" y="90" text-anchor="middle" fill="currentColor">7</text>
<text x="160" y="90" text-anchor="middle" fill="currentColor">3</text>
<text x="220" y="90" text-anchor="middle" fill="currentColor">3</text>
<text x="290" y="150" text-anchor="middle" fill="currentColor">27</text>
</svg>`;

export default {
  title: "Công thức cộng xác suất",
  goals: [
    r`Tính được $P(A \cup B)$ khi $A$ và $B$ xung khắc.`,
    r`Tính được $P(A \cup B)$ cho hai biến cố bất kì bằng công thức $P(A) + P(B) - P(AB)$.`,
    r`Dùng công thức cộng theo chiều ngược lại để tìm $P(AB)$ hoặc xác suất "không xảy ra biến cố nào".`,
  ],
  blocks: [
    { type: "heading", text: "Xác suất của biến cố hợp" },
    {
      type: "text",
      text: r`Nhiều bài toán hỏi xác suất của "$A$ hoặc $B$", tức là $P(A \cup B)$. Nếu đã biết $P(A)$ và $P(B)$, ta không cần đếm lại từ đầu: chỉ cần cộng, nhưng phải cộng cho đúng.`,
    },
    {
      type: "key",
      title: "Công thức cộng cho hai biến cố xung khắc",
      text: r`Nếu $A$ và $B$ xung khắc thì $P(A \cup B) = P(A) + P(B)$. Tương tự, nếu $A$, $B$, $C$ đôi một xung khắc thì $P(A \cup B \cup C) = P(A) + P(B) + P(C)$.`,
    },
    {
      type: "text",
      text: r`Trường hợp riêng: $A$ và $\overline{A}$ xung khắc và $A \cup \overline{A} = \Omega$, nên $P(A) + P(\overline{A}) = 1$, tức là $P(\overline{A}) = 1 - P(A)$.`,
    },
    {
      type: "example",
      q: r`Một hộp có $5$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên đồng thời $2$ viên bi. Tính xác suất để hai viên lấy ra cùng màu.`,
      steps: [
        r`Số cách lấy $2$ viên từ $9$ viên: $n(\Omega) = C_9^2 = 36$.`,
        r`Gọi $A$: "Hai viên cùng màu đỏ", $B$: "Hai viên cùng màu xanh". Biến cố cần tính là $A \cup B$.`,
        r`$A$ và $B$ xung khắc, vì hai viên không thể vừa cùng đỏ vừa cùng xanh.`,
        r`$P(A) = \dfrac{C_5^2}{36} = \dfrac{10}{36}$, $P(B) = \dfrac{C_4^2}{36} = \dfrac{6}{36}$.`,
        r`$P(A \cup B) = \dfrac{10}{36} + \dfrac{6}{36} = \dfrac{16}{36} = \dfrac{4}{9}$.`,
      ],
    },
    { type: "heading", text: "Khi hai biến cố không xung khắc" },
    {
      type: "key",
      title: "Công thức cộng cho hai biến cố bất kì",
      text: r`Với hai biến cố $A$ và $B$ bất kì: $P(A \cup B) = P(A) + P(B) - P(AB)$. Khi cộng $P(A) + P(B)$, các kết quả thuộc cả $A$ và $B$ bị tính hai lần, nên phải trừ đi $P(AB)$ một lần. Nếu $A$, $B$ xung khắc thì $P(AB) = 0$, ta trở về công thức trước.`,
    },
    {
      type: "example",
      q: r`Chọn ngẫu nhiên một số nguyên dương không vượt quá $40$. Tính xác suất để số được chọn chia hết cho $4$ hoặc chia hết cho $6$.`,
      steps: [
        r`Gọi $A$: "Số được chọn chia hết cho $4$", $B$: "Số được chọn chia hết cho $6$". Cần tính $P(A \cup B)$, với $n(\Omega) = 40$.`,
        r`Có $10$ số chia hết cho $4$ ($4; 8; \dots; 40$) nên $P(A) = \dfrac{10}{40}$. Có $6$ số chia hết cho $6$ ($6; 12; \dots; 36$) nên $P(B) = \dfrac{6}{40}$.`,
        r`$AB$: "Số được chọn chia hết cho cả $4$ và $6$", tức là chia hết cho $12$: gồm $12$; $24$; $36$. Vậy $P(AB) = \dfrac{3}{40}$.`,
        r`$P(A \cup B) = \dfrac{10}{40} + \dfrac{6}{40} - \dfrac{3}{40} = \dfrac{13}{40}$.`,
        r`Vậy xác suất cần tìm là $\dfrac{13}{40} = 0{,}325$.`,
      ],
    },
    {
      type: "figure",
      svg: VENN,
      caption: r`Số phần tử ở từng vùng trong ví dụ trên: $7$ số chỉ chia hết cho $4$, $3$ số chia hết cho cả hai, $3$ số chỉ chia hết cho $6$. Tổng cộng $A \cup B$ có $7 + 3 + 3 = 13$ số, còn $27$ số nằm ngoài.`,
    },
    { type: "heading", text: "Dùng công thức theo chiều ngược lại" },
    {
      type: "text",
      text: r`Công thức cộng nối bốn số $P(A)$, $P(B)$, $P(AB)$, $P(A \cup B)$. Biết ba số thì tìm được số còn lại. Ngoài ra, biến cố "không xảy ra $A$ và cũng không xảy ra $B$" là biến cố đối của $A \cup B$, nên có xác suất $1 - P(A \cup B)$.`,
    },
    {
      type: "example",
      q: r`Ở một trường, chọn ngẫu nhiên một học sinh. Xác suất bạn đó tham gia câu lạc bộ thể thao là $0{,}6$, tham gia câu lạc bộ âm nhạc là $0{,}5$, tham gia ít nhất một trong hai câu lạc bộ là $0{,}8$. Tính xác suất bạn đó tham gia cả hai câu lạc bộ, và xác suất bạn đó không tham gia câu lạc bộ nào.`,
      steps: [
        r`Gọi $A$: "Tham gia câu lạc bộ thể thao", $B$: "Tham gia câu lạc bộ âm nhạc". Ta có $P(A) = 0{,}6$, $P(B) = 0{,}5$, $P(A \cup B) = 0{,}8$.`,
        r`Từ $P(A \cup B) = P(A) + P(B) - P(AB)$ suy ra $P(AB) = P(A) + P(B) - P(A \cup B)$.`,
        r`$P(AB) = 0{,}6 + 0{,}5 - 0{,}8 = 0{,}3$.`,
        r`"Không tham gia câu lạc bộ nào" là biến cố đối của $A \cup B$: xác suất bằng $1 - 0{,}8 = 0{,}2$.`,
        r`Vậy xác suất tham gia cả hai là $0{,}3$, không tham gia câu lạc bộ nào là $0{,}2$.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Đặt tên các biến cố $A$, $B$ và viết biến cố cần tính theo $A$, $B$ (thường là $A \cup B$ hoặc biến cố đối của nó).`,
        r`Kiểm tra $A$ và $B$ có xung khắc không: chúng có thể cùng xảy ra không?`,
        r`Xung khắc: cộng hai xác suất. Không xung khắc: tính thêm $P(AB)$ rồi dùng $P(A) + P(B) - P(AB)$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Cộng thẳng $P(A) + P(B)$ khi hai biến cố không xung khắc. Dấu hiệu nhận ra: kết quả lớn hơn $1$, hoặc có kết quả thuộc cả $A$ và $B$ (như số $12$ vừa chia hết cho $4$ vừa chia hết cho $6$). Luôn tự hỏi "$A$ và $B$ có thể cùng xảy ra không?" trước khi cộng.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hai biến cố xung khắc $A$ và $B$ với $P(A) = 0{,}3$ và $P(B) = 0{,}45$. Khi đó $P(A \cup B)$ bằng`,
      options: [r`$0{,}135$`, r`$0{,}15$`, r`$0{,}75$`, r`$0{,}615$`],
      answer: 2,
      steps: [
        r`$A$ và $B$ xung khắc nên $P(A \cup B) = P(A) + P(B)$.`,
        r`$P(A \cup B) = 0{,}3 + 0{,}45$.`,
        r`Vậy $P(A \cup B) = 0{,}75$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hai biến cố $A$ và $B$ với $P(A) = 0{,}7$, $P(B) = 0{,}5$ và $P(AB) = 0{,}35$. Khi đó $P(A \cup B)$ bằng`,
      options: [r`$0{,}85$`, r`$1{,}2$`, r`$0{,}65$`, r`$0{,}15$`],
      answer: 0,
      steps: [
        r`$P(AB) = 0{,}35 \ne 0$ nên $A$ và $B$ không xung khắc. Dùng công thức cho hai biến cố bất kì.`,
        r`$P(A \cup B) = P(A) + P(B) - P(AB) = 0{,}7 + 0{,}5 - 0{,}35$.`,
        r`Vậy $P(A \cup B) = 0{,}85$. (Kết quả $1{,}2$ lớn hơn $1$ nên không thể là xác suất.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Một lớp có $40$ học sinh, trong đó $18$ bạn tham gia câu lạc bộ bóng rổ, $15$ bạn tham gia câu lạc bộ cờ vua và $7$ bạn tham gia cả hai. Chọn ngẫu nhiên một học sinh của lớp. Gọi $A$: "Bạn được chọn tham gia câu lạc bộ bóng rổ", $B$: "Bạn được chọn tham gia câu lạc bộ cờ vua".`,
      statements: [
        {
          text: r`$P(A) = 0{,}45$.`,
          answer: true,
          explain: r`$P(A) = \dfrac{18}{40} = 0{,}45$.`,
        },
        {
          text: r`$A$ và $B$ là hai biến cố xung khắc.`,
          answer: false,
          explain: r`Có $7$ bạn tham gia cả hai câu lạc bộ, nên $A$ và $B$ có thể cùng xảy ra: $P(AB) = \dfrac{7}{40} \ne 0$.`,
        },
        {
          text: r`$P(A \cup B) = 0{,}65$.`,
          answer: true,
          steps: [
            r`$P(A) = \dfrac{18}{40}$, $P(B) = \dfrac{15}{40}$, $P(AB) = \dfrac{7}{40}$.`,
            r`$P(A \cup B) = \dfrac{18}{40} + \dfrac{15}{40} - \dfrac{7}{40} = \dfrac{26}{40}$.`,
            r`$\dfrac{26}{40} = 0{,}65$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Xác suất để bạn được chọn không tham gia câu lạc bộ nào trong hai câu lạc bộ trên là $0{,}4$.`,
          answer: false,
          steps: [
            r`"Không tham gia câu lạc bộ nào" là biến cố đối của $A \cup B$.`,
            r`Xác suất của nó là $1 - P(A \cup B) = 1 - 0{,}65$.`,
            r`Kết quả là $0{,}35$, không phải $0{,}4$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một hộp có $50$ thẻ đánh số từ $1$ đến $50$. Rút ngẫu nhiên một thẻ. Tính xác suất để số ghi trên thẻ chia hết cho $3$ hoặc chia hết cho $5$.`,
      answer: "0,46",
      steps: [
        r`Gọi $A$: "Số trên thẻ chia hết cho $3$", $B$: "Số trên thẻ chia hết cho $5$". Cần tính $P(A \cup B)$.`,
        r`Từ $1$ đến $50$ có $16$ số chia hết cho $3$ và $10$ số chia hết cho $5$: $P(A) = \dfrac{16}{50}$, $P(B) = \dfrac{10}{50}$.`,
        r`$AB$: "Số trên thẻ chia hết cho $15$", gồm $15$; $30$; $45$. Vậy $P(AB) = \dfrac{3}{50}$.`,
        r`$P(A \cup B) = \dfrac{16}{50} + \dfrac{10}{50} - \dfrac{3}{50} = \dfrac{23}{50}$.`,
        r`Vậy xác suất cần tìm là $0{,}46$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một hộp có $5$ viên bi đỏ, $4$ viên bi xanh và $3$ viên bi vàng. Lấy ngẫu nhiên đồng thời $3$ viên bi. Tính xác suất để ba viên lấy ra cùng màu (làm tròn kết quả đến hàng phần trăm).`,
      answer: "0,07",
      steps: [
        r`Số cách lấy $3$ viên từ $12$ viên: $n(\Omega) = C_{12}^3 = 220$.`,
        r`Gọi $A$, $B$, $C$ lần lượt là biến cố "Ba viên cùng màu đỏ", "Ba viên cùng màu xanh", "Ba viên cùng màu vàng". Ba biến cố này đôi một xung khắc.`,
        r`$n(A) = C_5^3 = 10$, $n(B) = C_4^3 = 4$, $n(C) = C_3^3 = 1$.`,
        r`$P(A \cup B \cup C) = \dfrac{10}{220} + \dfrac{4}{220} + \dfrac{1}{220} = \dfrac{15}{220} = \dfrac{3}{44}$.`,
        r`$\dfrac{3}{44} \approx 0{,}068$. Làm tròn đến hàng phần trăm: $0{,}07$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một cuộc khảo sát về thói quen học trực tuyến của học sinh một tỉnh cho thấy: $65\%$ học sinh dùng ứng dụng X, $50\%$ học sinh dùng ứng dụng Y và $10\%$ học sinh không dùng ứng dụng nào trong hai ứng dụng này. Chọn ngẫu nhiên một học sinh của tỉnh. Tính xác suất để học sinh đó dùng cả hai ứng dụng.`,
      answer: "0,25",
      steps: [
        r`Gọi $A$: "Học sinh dùng ứng dụng X", $B$: "Học sinh dùng ứng dụng Y". Ta có $P(A) = 0{,}65$, $P(B) = 0{,}5$.`,
        r`"Không dùng ứng dụng nào" là biến cố đối của $A \cup B$, nên $P(A \cup B) = 1 - 0{,}1 = 0{,}9$.`,
        r`Từ công thức cộng: $P(AB) = P(A) + P(B) - P(A \cup B)$.`,
        r`$P(AB) = 0{,}65 + 0{,}5 - 0{,}9 = 0{,}25$.`,
        r`Vậy xác suất học sinh đó dùng cả hai ứng dụng là $0{,}25$.`,
      ],
    },
  ],
};

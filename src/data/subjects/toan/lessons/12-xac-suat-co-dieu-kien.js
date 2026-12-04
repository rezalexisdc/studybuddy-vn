// Toán 12, chương 6: Xác suất có điều kiện.
const r = String.raw;

const TREE_TWO_BALLS = `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" font-size="13">
<circle cx="34" cy="110" r="3" fill="currentColor"/>
<line x1="34" y1="110" x2="96" y2="55" stroke="currentColor" fill="none"/>
<text x="59" y="76" text-anchor="end" fill="currentColor">6/10</text>
<text x="102" y="59" fill="currentColor" font-weight="bold">Xanh</text>
<line x1="140" y1="55" x2="214" y2="25" stroke="currentColor" fill="none"/>
<text x="177" y="33" text-anchor="middle" fill="currentColor">5/9</text>
<text x="220" y="29" fill="currentColor">Xanh</text>
<line x1="140" y1="55" x2="214" y2="85" stroke="currentColor" fill="none"/>
<text x="177" y="87" text-anchor="middle" fill="currentColor">4/9</text>
<text x="220" y="89" fill="currentColor">Đỏ</text>
<line x1="34" y1="110" x2="96" y2="165" stroke="currentColor" fill="none"/>
<text x="59" y="154" text-anchor="end" fill="currentColor">4/10</text>
<text x="102" y="169" fill="currentColor" font-weight="bold">Đỏ</text>
<line x1="140" y1="165" x2="214" y2="135" stroke="currentColor" fill="none"/>
<text x="177" y="143" text-anchor="middle" fill="currentColor">6/9</text>
<text x="220" y="139" fill="currentColor">Xanh</text>
<line x1="140" y1="165" x2="214" y2="195" stroke="currentColor" fill="none"/>
<text x="177" y="197" text-anchor="middle" fill="currentColor">3/9</text>
<text x="220" y="199" fill="currentColor">Đỏ</text>
</svg>`;

export default {
  title: "Xác suất có điều kiện",
  goals: [
    r`Hiểu và tính được xác suất có điều kiện $P(A \mid B)$ bằng định nghĩa hoặc bằng cách thu hẹp không gian mẫu.`,
    r`Dùng được công thức nhân xác suất $P(AB) = P(B) \cdot P(A \mid B)$.`,
    r`Đọc được sơ đồ hình cây và bảng hai dòng hai cột để tính xác suất.`,
  ],
  blocks: [
    { type: "heading", text: "Khi đã biết thêm thông tin" },
    {
      type: "text",
      text: r`Gieo một con xúc xắc cân đối. Xác suất ra mặt $6$ chấm là $\dfrac{1}{6}$. Bây giờ có người nhìn thấy kết quả và nói: "Số chấm là số chẵn". Khi đó chỉ còn ba khả năng $2$; $4$; $6$, nên xác suất ra mặt $6$ chấm là $\dfrac{1}{3}$. Thông tin mới đã làm xác suất thay đổi. Đó là xác suất có điều kiện.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Cho hai biến cố $A$ và $B$ với $P(B) > 0$. Xác suất của $A$ khi biết $B$ đã xảy ra gọi là xác suất của $A$ với điều kiện $B$, kí hiệu $P(A \mid B)$, và $P(A \mid B) = \dfrac{P(AB)}{P(B)}$. Ở đây $AB$ (còn viết $A \cap B$) là biến cố "cả $A$ và $B$ cùng xảy ra".`,
    },
    {
      type: "text",
      text: r`Khi các kết quả đồng khả năng, ta có thể đếm trực tiếp: $P(A \mid B) = \dfrac{n(AB)}{n(B)}$. Nghĩa là coi $B$ là không gian mẫu mới, rồi đếm xem trong $B$ có bao nhiêu kết quả thuận lợi cho $A$.`,
    },
    {
      type: "example",
      q: r`Một lớp có $40$ học sinh, số liệu về việc thích bóng đá cho trong bảng. Chọn ngẫu nhiên một học sinh. Tính xác suất học sinh đó thích bóng đá, biết rằng đó là học sinh nam. Tính xác suất học sinh đó là nam, biết rằng em ấy thích bóng đá.`,
      table: {
        head: ["Giới tính", "Thích bóng đá", "Không thích"],
        rows: [
          ["Nam", "14", "6"],
          ["Nữ", "8", "12"],
        ],
      },
      steps: [
        r`Gọi $A$: "học sinh thích bóng đá", $B$: "học sinh là nam". Ta có $n(B) = 14 + 6 = 20$, $n(A) = 14 + 8 = 22$, $n(AB) = 14$.`,
        r`Biết là nam: chỉ xét $20$ học sinh nam, trong đó $14$ em thích bóng đá. $P(A \mid B) = \dfrac{14}{20} = 0{,}7$.`,
        r`Biết là thích bóng đá: chỉ xét $22$ em thích bóng đá, trong đó $14$ em là nam. $P(B \mid A) = \dfrac{14}{22} = \dfrac{7}{11}$.`,
        r`Vậy $P(A \mid B) = 0{,}7$ và $P(B \mid A) = \dfrac{7}{11}$. Hai xác suất này khác nhau.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Nhầm $P(A \mid B)$ với $P(B \mid A)$, hoặc với $P(AB)$. Hãy đọc kĩ: điều "đã biết" đứng sau dấu gạch, và nó quyết định mẫu số. Trong ví dụ trên, $P(AB) = \dfrac{14}{40} = 0{,}35$ là xác suất chọn được một em vừa là nam vừa thích bóng đá, khi chưa biết gì thêm.`,
    },
    { type: "heading", text: "Công thức nhân xác suất" },
    {
      type: "key",
      title: "Công thức nhân",
      text: r`Từ định nghĩa suy ra: $P(AB) = P(B) \cdot P(A \mid B) = P(A) \cdot P(B \mid A)$. Dùng khi một việc xảy ra theo hai bước: xác suất của bước một nhân với xác suất của bước hai khi bước một đã xảy ra.`,
    },
    {
      type: "key",
      title: "Hai tính chất nên nhớ",
      text: r`Với điều kiện $B$ cố định: $P(\overline{A} \mid B) = 1 - P(A \mid B)$. Nếu $A$ và $B$ độc lập thì việc $B$ xảy ra không ảnh hưởng đến $A$: $P(A \mid B) = P(A)$, và khi đó $P(AB) = P(A) \cdot P(B)$.`,
    },
    { type: "heading", text: "Sơ đồ hình cây" },
    {
      type: "text",
      text: r`Sơ đồ hình cây ghi lại một phép thử có nhiều bước. Trên nhánh ở bước hai, ta ghi xác suất có điều kiện. Đi dọc một đường từ gốc đến ngọn thì nhân các xác suất trên đường đó. Nếu biến cố gồm nhiều đường thì cộng kết quả của các đường.`,
    },
    {
      type: "example",
      q: r`Một hộp có $6$ viên bi xanh và $4$ viên bi đỏ. Lấy ngẫu nhiên lần lượt hai viên bi, không hoàn lại. Tính xác suất để cả hai viên đều xanh, và xác suất để hai viên khác màu.`,
      figure: TREE_TWO_BALLS,
      steps: [
        r`Gọi $A$: "viên thứ nhất xanh", $B$: "viên thứ hai xanh". Ta có $P(A) = \dfrac{6}{10}$.`,
        r`Nếu viên thứ nhất xanh thì hộp còn $9$ viên, trong đó $5$ xanh: $P(B \mid A) = \dfrac{5}{9}$.`,
        r`Cả hai viên xanh: $P(AB) = P(A) \cdot P(B \mid A) = \dfrac{6}{10} \cdot \dfrac{5}{9} = \dfrac{1}{3}$.`,
        r`Hai viên khác màu gồm hai đường trên sơ đồ: xanh rồi đỏ, hoặc đỏ rồi xanh.`,
        r`Xanh rồi đỏ: $\dfrac{6}{10} \cdot \dfrac{4}{9} = \dfrac{24}{90}$. Đỏ rồi xanh: $\dfrac{4}{10} \cdot \dfrac{6}{9} = \dfrac{24}{90}$.`,
        r`Xác suất hai viên khác màu: $\dfrac{24}{90} + \dfrac{24}{90} = \dfrac{8}{15}$. Vậy hai đáp số là $\dfrac{1}{3}$ và $\dfrac{8}{15}$.`,
      ],
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Đặt tên các biến cố. Xác định điều "đã biết" (điều kiện) và điều cần tính.`,
        r`Nếu đề cho số lượng (bảng số liệu, số phần tử): thu hẹp về nhóm thoả mãn điều kiện rồi đếm.`,
        r`Nếu đề cho xác suất: dùng $P(A \mid B) = \dfrac{P(AB)}{P(B)}$. Thiếu $P(AB)$ thì tìm bằng $P(A \cup B) = P(A) + P(B) - P(AB)$ hoặc bằng công thức nhân.`,
        r`Phép thử nhiều bước: vẽ sơ đồ hình cây, nhân dọc theo đường, cộng các đường.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hai biến cố $A$, $B$ có $P(B) = 0{,}4$ và $P(AB) = 0{,}1$. Giá trị của $P(A \mid B)$ là`,
      options: [r`$0{,}04$`, r`$0{,}25$`, r`$0{,}5$`, r`$0{,}3$`],
      answer: 1,
      steps: [
        r`Theo định nghĩa: $P(A \mid B) = \dfrac{P(AB)}{P(B)}$.`,
        r`Thay số: $P(A \mid B) = \dfrac{0{,}1}{0{,}4}$.`,
        r`Vậy $P(A \mid B) = 0{,}25$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Theo thống kê ở một thành phố, xác suất để một buổi sáng có mưa là $0{,}3$. Nếu trời mưa thì xác suất đường Nguyễn Trãi bị tắc là $0{,}8$. Xác suất để một buổi sáng vừa có mưa vừa tắc đường Nguyễn Trãi là`,
      options: [r`$0{,}24$`, r`$0{,}5$`, r`$0{,}375$`, r`$0{,}8$`],
      answer: 0,
      steps: [
        r`Gọi $M$: "trời mưa", $T$: "tắc đường". Đề cho $P(M) = 0{,}3$ và $P(T \mid M) = 0{,}8$.`,
        r`Công thức nhân: $P(MT) = P(M) \cdot P(T \mid M)$.`,
        r`$P(MT) = 0{,}3 \cdot 0{,}8 = 0{,}24$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Gieo hai con xúc xắc cân đối. Biết rằng tổng số chấm trên hai con bằng $8$, xác suất để có ít nhất một con ra mặt $6$ chấm là`,
      options: [r`$\dfrac{1}{18}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{11}{36}$`],
      answer: 2,
      steps: [
        r`Gọi $B$: "tổng số chấm bằng $8$". Các kết quả của $B$: $(2; 6)$, $(3; 5)$, $(4; 4)$, $(5; 3)$, $(6; 2)$, nên $n(B) = 5$.`,
        r`Trong $5$ kết quả đó, có mặt $6$ chấm ở $(2; 6)$ và $(6; 2)$: $n(AB) = 2$.`,
        r`$P(A \mid B) = \dfrac{n(AB)}{n(B)} = \dfrac{2}{5}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một công ty khảo sát $200$ người dùng một ứng dụng học tập, kết quả cho trong bảng. Chọn ngẫu nhiên một người trong số đó. Gọi $A$: "người đó dùng tài khoản trả phí", $B$: "người đó hài lòng với ứng dụng".`,
      table: {
        head: ["Loại tài khoản", "Hài lòng", "Không hài lòng"],
        rows: [
          ["Trả phí", "72", "8"],
          ["Miễn phí", "78", "42"],
        ],
      },
      statements: [
        {
          text: r`$P(A) = 0{,}4$.`,
          answer: true,
          explain: r`Có $72 + 8 = 80$ người dùng tài khoản trả phí, nên $P(A) = \dfrac{80}{200} = 0{,}4$.`,
        },
        {
          text: r`$P(B \mid A) = 0{,}75$.`,
          answer: false,
          steps: [
            r`Biết $A$ xảy ra: chỉ xét $80$ người dùng tài khoản trả phí.`,
            r`Trong đó có $72$ người hài lòng.`,
            r`$P(B \mid A) = \dfrac{72}{80} = 0{,}9$, không phải $0{,}75$ (số $0{,}75$ là $P(B) = \dfrac{150}{200}$).`,
          ],
        },
        {
          text: r`Hai biến cố $A$ và $B$ độc lập.`,
          answer: false,
          steps: [
            r`$P(B) = \dfrac{72 + 78}{200} = 0{,}75$.`,
            r`$P(B \mid A) = \dfrac{72}{80} = 0{,}9$.`,
            r`Vì $P(B \mid A) \ne P(B)$ nên $A$ và $B$ không độc lập.`,
          ],
        },
        {
          text: r`Biết người được chọn không hài lòng, xác suất người đó dùng tài khoản miễn phí là $0{,}84$.`,
          answer: true,
          steps: [
            r`Số người không hài lòng: $8 + 42 = 50$.`,
            r`Trong đó có $42$ người dùng tài khoản miễn phí.`,
            r`$P(\overline{A} \mid \overline{B}) = \dfrac{42}{50} = 0{,}84$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một lô hàng có $20$ sản phẩm, trong đó có $4$ sản phẩm lỗi. Lấy ngẫu nhiên lần lượt hai sản phẩm, không hoàn lại. Tính xác suất để sản phẩm thứ nhất tốt và sản phẩm thứ hai lỗi (làm tròn kết quả đến hàng phần trăm).`,
      answer: "0,17",
      steps: [
        r`Gọi $A$: "sản phẩm thứ nhất tốt", $B$: "sản phẩm thứ hai lỗi". Lô hàng có $16$ sản phẩm tốt nên $P(A) = \dfrac{16}{20}$.`,
        r`Nếu $A$ xảy ra thì còn $19$ sản phẩm, trong đó vẫn có $4$ sản phẩm lỗi: $P(B \mid A) = \dfrac{4}{19}$.`,
        r`$P(AB) = P(A) \cdot P(B \mid A) = \dfrac{16}{20} \cdot \dfrac{4}{19} = \dfrac{16}{95}$.`,
        r`$\dfrac{16}{95} \approx 0{,}17$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở một trường THPT, $40\%$ học sinh tham gia câu lạc bộ thể thao, $25\%$ học sinh tham gia câu lạc bộ âm nhạc và $55\%$ học sinh tham gia ít nhất một trong hai câu lạc bộ này. Chọn ngẫu nhiên một học sinh của trường. Biết rằng em đó tham gia câu lạc bộ âm nhạc, tính xác suất em đó cũng tham gia câu lạc bộ thể thao.`,
      answer: "0,4",
      steps: [
        r`Gọi $A$: "tham gia câu lạc bộ thể thao", $B$: "tham gia câu lạc bộ âm nhạc". Ta có $P(A) = 0{,}4$, $P(B) = 0{,}25$, $P(A \cup B) = 0{,}55$.`,
        r`$P(AB) = P(A) + P(B) - P(A \cup B) = 0{,}4 + 0{,}25 - 0{,}55 = 0{,}1$.`,
        r`$P(A \mid B) = \dfrac{P(AB)}{P(B)} = \dfrac{0{,}1}{0{,}25}$.`,
        r`Vậy xác suất cần tìm là $0{,}4$.`,
      ],
    },
  ],
};

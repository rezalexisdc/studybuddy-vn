// Toán 12, chương 3: Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm.
const r = String.raw;

const HISTOGRAM = `<svg viewBox="0 0 340 185" xmlns="http://www.w3.org/2000/svg" font-size="13">
<line x1="25" y1="150" x2="330" y2="150" stroke="currentColor" fill="none"/>
<rect x="40" y="118" width="54" height="32" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="67" y="113" text-anchor="middle" fill="currentColor">4</text>
<rect x="94" y="70" width="54" height="80" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="98" y="65" text-anchor="start" fill="currentColor">10</text>
<rect x="148" y="38" width="54" height="112" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="175" y="33" text-anchor="middle" fill="currentColor">14</text>
<rect x="202" y="86" width="54" height="64" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="252" y="81" text-anchor="end" fill="currentColor">8</text>
<rect x="256" y="118" width="54" height="32" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="283" y="113" text-anchor="middle" fill="currentColor">4</text>
<text x="40" y="166" text-anchor="middle" fill="currentColor">30</text>
<text x="94" y="166" text-anchor="middle" fill="currentColor">60</text>
<text x="148" y="166" text-anchor="middle" fill="currentColor">90</text>
<text x="202" y="166" text-anchor="middle" fill="currentColor">120</text>
<text x="256" y="166" text-anchor="middle" fill="currentColor">150</text>
<text x="310" y="166" text-anchor="middle" fill="currentColor">180</text>
<line x1="126.4" y1="20" x2="126.4" y2="150" stroke="currentColor" fill="none" stroke-dasharray="5 4"/>
<text x="126.4" y="14" text-anchor="middle" fill="currentColor">Q₁ = 78</text>
<line x1="215.5" y1="20" x2="215.5" y2="150" stroke="currentColor" fill="none" stroke-dasharray="5 4"/>
<text x="215.5" y="14" text-anchor="middle" fill="currentColor">Q₃ = 127,5</text>
<text x="330" y="182" text-anchor="end" fill="currentColor">Thời gian (phút)</text>
</svg>`;

export default {
  title: "Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm",
  goals: [
    r`Tính được khoảng biến thiên của mẫu số liệu ghép nhóm.`,
    r`Tính được tứ phân vị $Q_1$, $Q_3$ và khoảng tứ phân vị $\Delta_Q$ của mẫu số liệu ghép nhóm.`,
    r`Dùng khoảng tứ phân vị để so sánh độ phân tán và nhận ra giá trị ngoại lệ.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần đo độ phân tán?" },
    {
      type: "text",
      text: r`Hai lớp có cùng điểm trung bình, nhưng một lớp điểm rất đều, lớp kia có cả điểm rất cao lẫn rất thấp. Số trung bình không cho thấy điều đó. Ta cần thêm các số đo độ phân tán. Bài này học hai số đo: khoảng biến thiên và khoảng tứ phân vị.`,
    },
    {
      type: "text",
      text: r`Với mẫu số liệu ghép nhóm, ta không biết từng số liệu, chỉ biết mỗi nhóm có bao nhiêu số liệu. Vì vậy các số đo dưới đây là giá trị xấp xỉ cho mẫu số liệu gốc.`,
    },
    { type: "heading", text: "Khoảng biến thiên" },
    {
      type: "key",
      title: "Khoảng biến thiên",
      text: r`Cho mẫu số liệu ghép nhóm có nhóm đầu tiên là $[a_1; a_2)$ và nhóm cuối cùng là $[a_k; a_{k+1})$ (các nhóm này đều có tần số khác $0$). Khoảng biến thiên là $R = a_{k+1} - a_1$: lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu.`,
    },
    {
      type: "text",
      text: r`$R$ càng lớn thì mẫu số liệu càng phân tán. Nhưng $R$ chỉ dùng hai nhóm ngoài cùng, nên chỉ cần vài số liệu quá lớn hoặc quá nhỏ là $R$ thay đổi nhiều.`,
    },
    { type: "heading", text: "Khoảng tứ phân vị" },
    {
      type: "key",
      title: "Công thức tính $Q_1$ và $Q_3$",
      text: r`Gọi $n$ là cỡ mẫu. Giả sử nhóm chứa $Q_1$ là $[u_m; u_{m+1})$, có tần số $n_m$, và $C$ là tổng tần số của các nhóm đứng trước nhóm đó. Khi đó $Q_1 = u_m + \dfrac{\frac{n}{4} - C}{n_m}\,(u_{m+1} - u_m)$. Tương tự, nếu nhóm chứa $Q_3$ là $[u_j; u_{j+1})$, có tần số $n_j$, và $C'$ là tổng tần số các nhóm đứng trước thì $Q_3 = u_j + \dfrac{\frac{3n}{4} - C'}{n_j}\,(u_{j+1} - u_j)$.`,
    },
    {
      type: "key",
      title: "Khoảng tứ phân vị",
      text: r`Khoảng tứ phân vị là $\Delta_Q = Q_3 - Q_1$. Đây là độ dài của khoảng chứa khoảng $50\%$ số liệu ở giữa. $\Delta_Q$ càng nhỏ thì nửa giữa của mẫu càng tập trung.`,
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Tính cỡ mẫu $n$, rồi tính $\dfrac{n}{4}$ và $\dfrac{3n}{4}$.`,
        r`Cộng dồn tần số từ nhóm đầu. Nhóm chứa $Q_1$ là nhóm đầu tiên có tần số cộng dồn (tần số tích luỹ) lớn hơn hoặc bằng $\dfrac{n}{4}$. Nhóm chứa $Q_3$ tìm tương tự với $\dfrac{3n}{4}$.`,
        r`Thay vào công thức để tính $Q_1$, $Q_3$.`,
        r`Tính $\Delta_Q = Q_3 - Q_1$.`,
      ],
    },
    {
      type: "example",
      q: r`Thời gian tự học mỗi ngày của $40$ học sinh được ghi lại trong bảng. Tính khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu.`,
      table: {
        head: ["Thời gian (phút)", r`$[30; 60)$`, r`$[60; 90)$`, r`$[90; 120)$`, r`$[120; 150)$`, r`$[150; 180)$`],
        rows: [["Số học sinh", "4", "10", "14", "8", "4"]],
      },
      steps: [
        r`Khoảng biến thiên: $R = 180 - 30 = 150$ (phút).`,
        r`Cỡ mẫu $n = 40$ nên $\dfrac{n}{4} = 10$ và $\dfrac{3n}{4} = 30$. Tần số cộng dồn lần lượt là $4$; $14$; $28$; $36$; $40$.`,
        r`$14$ là tần số cộng dồn đầu tiên không nhỏ hơn $10$, nên $Q_1$ thuộc nhóm $[60; 90)$, với $C = 4$, $n_m = 10$.`,
        r`$Q_1 = 60 + \dfrac{10 - 4}{10} \cdot 30 = 78$.`,
        r`$36$ là tần số cộng dồn đầu tiên không nhỏ hơn $30$, nên $Q_3$ thuộc nhóm $[120; 150)$, với $C' = 28$, $n_j = 8$.`,
        r`$Q_3 = 120 + \dfrac{30 - 28}{8} \cdot 30 = 127{,}5$.`,
        r`Vậy $R = 150$ và $\Delta_Q = 127{,}5 - 78 = 49{,}5$ (phút).`,
      ],
    },
    {
      type: "figure",
      svg: HISTOGRAM,
      caption: r`Biểu đồ tần số của ví dụ trên. Khoảng một nửa số học sinh có thời gian tự học nằm giữa $Q_1$ và $Q_3$.`,
    },
    { type: "heading", text: "Giá trị ngoại lệ" },
    {
      type: "key",
      title: "Giá trị ngoại lệ",
      text: r`Một giá trị $x$ của mẫu số liệu được coi là giá trị ngoại lệ nếu $x > Q_3 + 1{,}5\,\Delta_Q$ hoặc $x < Q_1 - 1{,}5\,\Delta_Q$. Giá trị ngoại lệ là số liệu khác thường, quá lớn hoặc quá nhỏ so với phần còn lại.`,
    },
    {
      type: "example",
      q: r`Với mẫu số liệu ở ví dụ trên, một học sinh mới chuyển đến tự học $210$ phút mỗi ngày. Số liệu này có là giá trị ngoại lệ không?`,
      steps: [
        r`Ta đã có $Q_1 = 78$, $Q_3 = 127{,}5$, $\Delta_Q = 49{,}5$.`,
        r`$1{,}5\,\Delta_Q = 1{,}5 \cdot 49{,}5 = 74{,}25$.`,
        r`Ngưỡng trên: $Q_3 + 1{,}5\,\Delta_Q = 127{,}5 + 74{,}25 = 201{,}75$. Ngưỡng dưới: $Q_1 - 1{,}5\,\Delta_Q = 78 - 74{,}25 = 3{,}75$.`,
        r`Vì $210 > 201{,}75$ nên $210$ phút là giá trị ngoại lệ.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Một là lấy $C$ gồm cả tần số của nhóm chứa tứ phân vị: $C$ chỉ là tổng tần số các nhóm đứng trước. Hai là quên nhân với độ dài nhóm $u_{m+1} - u_m$. Ba là tính $Q_3$ nhưng vẫn dùng $\dfrac{n}{4}$ thay vì $\dfrac{3n}{4}$.`,
    },
    {
      type: "text",
      text: r`So sánh hai số đo: $R$ dễ tính nhưng bị ảnh hưởng mạnh bởi giá trị ngoại lệ. $\Delta_Q$ chỉ phụ thuộc nửa giữa của mẫu nên ổn định hơn. Khi so sánh hai mẫu, mẫu có $\Delta_Q$ nhỏ hơn thì đồng đều hơn.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cân nặng của $40$ quả xoài trong một thùng được cho trong bảng. Khoảng biến thiên của mẫu số liệu ghép nhóm này là`,
      table: {
        head: ["Cân nặng (g)", r`$[250; 290)$`, r`$[290; 330)$`, r`$[330; 370)$`, r`$[370; 410)$`, r`$[410; 450)$`],
        rows: [["Số quả", "3", "9", "15", "8", "5"]],
      },
      options: [r`$160$`, r`$40$`, r`$200$`, r`$12$`],
      answer: 2,
      steps: [
        r`Nhóm đầu là $[250; 290)$, nhóm cuối là $[410; 450)$, cả hai đều có tần số khác $0$.`,
        r`$R = 450 - 250$.`,
        r`Vậy $R = 200$ (g).`,
      ],
    },
    {
      kind: "choice",
      q: r`Quãng đường chạy bộ mỗi ngày của bạn Minh trong $20$ ngày được cho trong bảng. Tứ phân vị thứ ba của mẫu số liệu ghép nhóm này là`,
      table: {
        head: ["Quãng đường (km)", r`$[2; 4)$`, r`$[4; 6)$`, r`$[6; 8)$`, r`$[8; 10)$`],
        rows: [["Số ngày", "2", "6", "8", "4"]],
      },
      options: [r`$7{,}75$`, r`$7{,}5$`, r`$8$`, r`$7{,}25$`],
      answer: 0,
      steps: [
        r`$n = 20$ nên $\dfrac{3n}{4} = 15$.`,
        r`Tần số cộng dồn: $2$; $8$; $16$; $20$. Số $16$ là số đầu tiên không nhỏ hơn $15$, nên $Q_3$ thuộc nhóm $[6; 8)$.`,
        r`Tổng tần số các nhóm đứng trước là $C' = 8$, tần số của nhóm là $8$, độ dài nhóm là $2$.`,
        r`$Q_3 = 6 + \dfrac{15 - 8}{8} \cdot 2 = 6 + 1{,}75 = 7{,}75$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Thời gian chờ khám của $60$ bệnh nhân tại một phòng khám được cho trong bảng.`,
      table: {
        head: ["Thời gian (phút)", r`$[0; 10)$`, r`$[10; 20)$`, r`$[20; 30)$`, r`$[30; 40)$`, r`$[40; 50)$`],
        rows: [["Số bệnh nhân", "6", "15", "21", "12", "6"]],
      },
      statements: [
        {
          text: r`Khoảng biến thiên của mẫu số liệu là $50$ phút.`,
          answer: true,
          explain: r`$R = 50 - 0 = 50$.`,
        },
        {
          text: r`Nhóm chứa tứ phân vị thứ nhất là $[20; 30)$.`,
          answer: false,
          steps: [
            r`$n = 60$ nên $\dfrac{n}{4} = 15$.`,
            r`Tần số cộng dồn: $6$; $21$; $42$; $54$; $60$.`,
            r`$21$ là số đầu tiên không nhỏ hơn $15$, nên $Q_1$ thuộc nhóm thứ hai, tức là $[10; 20)$, không phải $[20; 30)$.`,
          ],
        },
        {
          text: r`Tứ phân vị thứ ba là $Q_3 = 32{,}5$.`,
          answer: true,
          steps: [
            r`$\dfrac{3n}{4} = 45$. Tần số cộng dồn: $6$; $21$; $42$; $54$; $60$.`,
            r`$54$ là số đầu tiên không nhỏ hơn $45$, nên $Q_3$ thuộc nhóm $[30; 40)$, với $C' = 42$ và tần số nhóm là $12$.`,
            r`$Q_3 = 30 + \dfrac{45 - 42}{12} \cdot 10 = 32{,}5$.`,
          ],
        },
        {
          text: r`Một bệnh nhân phải chờ $55$ phút thì thời gian chờ đó là giá trị ngoại lệ của mẫu số liệu.`,
          answer: false,
          steps: [
            r`$Q_1 = 10 + \dfrac{15 - 6}{15} \cdot 10 = 16$ và $Q_3 = 32{,}5$.`,
            r`$\Delta_Q = 32{,}5 - 16 = 16{,}5$.`,
            r`Ngưỡng trên: $Q_3 + 1{,}5\,\Delta_Q = 32{,}5 + 24{,}75 = 57{,}25$.`,
            r`Vì $55 < 57{,}25$ (và $55$ lớn hơn ngưỡng dưới) nên $55$ không là giá trị ngoại lệ.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Doanh thu mỗi ngày của một cửa hàng trong $80$ ngày được cho trong bảng. Tính khoảng tứ phân vị của mẫu số liệu ghép nhóm này (đơn vị: triệu đồng, làm tròn kết quả đến hàng phần trăm).`,
      table: {
        head: ["Doanh thu (triệu đồng)", r`$[5; 7)$`, r`$[7; 9)$`, r`$[9; 11)$`, r`$[11; 13)$`, r`$[13; 15)$`],
        rows: [["Số ngày", "8", "18", "30", "16", "8"]],
      },
      answer: "3,17",
      steps: [
        r`$n = 80$ nên $\dfrac{n}{4} = 20$ và $\dfrac{3n}{4} = 60$. Tần số cộng dồn: $8$; $26$; $56$; $72$; $80$.`,
        r`$Q_1$ thuộc nhóm $[7; 9)$ (vì $26 \ge 20 > 8$), với $C = 8$, tần số nhóm $18$.`,
        r`$Q_1 = 7 + \dfrac{20 - 8}{18} \cdot 2 = 7 + \dfrac{4}{3} = \dfrac{25}{3}$.`,
        r`$Q_3$ thuộc nhóm $[11; 13)$ (vì $72 \ge 60 > 56$), với $C' = 56$, tần số nhóm $16$.`,
        r`$Q_3 = 11 + \dfrac{60 - 56}{16} \cdot 2 = 11{,}5$.`,
        r`$\Delta_Q = 11{,}5 - \dfrac{25}{3} = \dfrac{19}{6} \approx 3{,}17$.`,
      ],
    },
    {
      kind: "short",
      q: r`Thời gian giao hàng của $100$ đơn hàng được cho trong bảng. Cửa hàng coi một đơn là "giao chậm bất thường" nếu thời gian giao lớn hơn $Q_3 + 1{,}5\,\Delta_Q$, với $Q_3$ và $\Delta_Q$ tính từ mẫu số liệu ghép nhóm này. Ngưỡng đó bằng bao nhiêu phút (làm tròn kết quả đến hàng phần mười)?`,
      table: {
        head: ["Thời gian (phút)", r`$[10; 20)$`, r`$[20; 30)$`, r`$[30; 40)$`, r`$[40; 50)$`, r`$[50; 60)$`],
        rows: [["Số đơn hàng", "10", "30", "32", "18", "10"]],
      },
      answer: "66,7",
      steps: [
        r`$n = 100$ nên $\dfrac{n}{4} = 25$ và $\dfrac{3n}{4} = 75$. Tần số cộng dồn: $10$; $40$; $72$; $90$; $100$.`,
        r`$Q_1$ thuộc nhóm $[20; 30)$: $Q_1 = 20 + \dfrac{25 - 10}{30} \cdot 10 = 25$.`,
        r`$Q_3$ thuộc nhóm $[40; 50)$: $Q_3 = 40 + \dfrac{75 - 72}{18} \cdot 10 = \dfrac{125}{3}$.`,
        r`$\Delta_Q = \dfrac{125}{3} - 25 = \dfrac{50}{3}$.`,
        r`$Q_3 + 1{,}5\,\Delta_Q = \dfrac{125}{3} + 25 = \dfrac{200}{3} \approx 66{,}7$ (phút).`,
      ],
    },
  ],
};

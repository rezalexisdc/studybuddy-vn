// Toán 11, chương 3: Mẫu số liệu ghép nhóm.
const r = String.raw;

// Biểu đồ tần số của ví dụ đầu: tần số 6, 12, 14, 5, 3 (mỗi đơn vị cao 8).
const HISTOGRAM = `<svg viewBox="0 0 340 185" xmlns="http://www.w3.org/2000/svg" font-size="13">
<line x1="25" y1="150" x2="330" y2="150" stroke="currentColor" fill="none"/>
<rect x="40" y="102" width="54" height="48" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="67" y="97" text-anchor="middle" fill="currentColor">6</text>
<rect x="94" y="54" width="54" height="96" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="121" y="49" text-anchor="middle" fill="currentColor">12</text>
<rect x="148" y="38" width="54" height="112" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="175" y="33" text-anchor="middle" fill="currentColor">14</text>
<rect x="202" y="110" width="54" height="40" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="229" y="105" text-anchor="middle" fill="currentColor">5</text>
<rect x="256" y="126" width="54" height="24" stroke="currentColor" fill="currentColor" fill-opacity="0.12"/>
<text x="283" y="121" text-anchor="middle" fill="currentColor">3</text>
<text x="40" y="166" text-anchor="middle" fill="currentColor">5</text>
<text x="94" y="166" text-anchor="middle" fill="currentColor">10</text>
<text x="148" y="166" text-anchor="middle" fill="currentColor">15</text>
<text x="202" y="166" text-anchor="middle" fill="currentColor">20</text>
<text x="256" y="166" text-anchor="middle" fill="currentColor">25</text>
<text x="310" y="166" text-anchor="middle" fill="currentColor">30</text>
<text x="330" y="182" text-anchor="end" fill="currentColor">Thời gian (phút)</text>
</svg>`;

export default {
  title: "Mẫu số liệu ghép nhóm",
  goals: [
    r`Đọc được bảng số liệu ghép nhóm: nhóm, tần số, cỡ mẫu, độ dài nhóm, giá trị đại diện.`,
    r`Ghép được một mẫu số liệu thành các nhóm có độ dài bằng nhau.`,
    r`Trả lời được các câu hỏi đếm và tính tỉ lệ từ bảng số liệu ghép nhóm.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải ghép nhóm?" },
    {
      type: "text",
      text: r`Khi mẫu có rất nhiều số liệu khác nhau (chiều cao, cân nặng, thời gian...), liệt kê từng số liệu thì rất dài và khó nhìn ra điều gì. Ta gom các số liệu gần nhau vào từng nhóm rồi đếm xem mỗi nhóm có bao nhiêu số liệu. Bảng thu được gọi là mẫu số liệu ghép nhóm.`,
    },
    {
      type: "key",
      title: "Mẫu số liệu ghép nhóm",
      text: r`Mỗi nhóm có dạng $[a; b)$: gồm các số liệu $x$ với $a \le x < b$. Số $a$ là đầu mút trái, $b$ là đầu mút phải. Tần số của nhóm là số số liệu thuộc nhóm đó. Cỡ mẫu $n$ là tổng các tần số.`,
    },
    {
      type: "key",
      title: "Độ dài nhóm và giá trị đại diện",
      text: r`Độ dài của nhóm $[a; b)$ là $b - a$. Giá trị đại diện của nhóm $[a; b)$ là điểm chính giữa nhóm: $\dfrac{a + b}{2}$. Khi tính toán, ta coi mọi số liệu trong nhóm đều bằng giá trị đại diện.`,
    },
    {
      type: "text",
      text: r`Chú ý dấu ngoặc: số liệu đúng bằng $b$ không thuộc nhóm $[a; b)$ mà thuộc nhóm đứng sau. Ví dụ số $10$ thuộc nhóm $[10; 15)$, không thuộc nhóm $[5; 10)$.`,
    },
    {
      type: "example",
      q: r`Thời gian đi từ nhà đến trường của một số học sinh được ghi trong bảng. Tìm cỡ mẫu, độ dài mỗi nhóm, giá trị đại diện của từng nhóm. Có bao nhiêu phần trăm học sinh đi đến trường mất dưới $20$ phút?`,
      table: {
        head: ["Thời gian (phút)", r`$[5; 10)$`, r`$[10; 15)$`, r`$[15; 20)$`, r`$[20; 25)$`, r`$[25; 30)$`],
        rows: [["Số học sinh", "6", "12", "14", "5", "3"]],
      },
      steps: [
        r`Cỡ mẫu: $n = 6 + 12 + 14 + 5 + 3 = 40$.`,
        r`Độ dài mỗi nhóm: $10 - 5 = 5$. Cả năm nhóm đều có độ dài $5$.`,
        r`Giá trị đại diện: $\dfrac{5 + 10}{2} = 7{,}5$; tương tự các nhóm sau là $12{,}5$; $17{,}5$; $22{,}5$; $27{,}5$.`,
        r`Dưới $20$ phút gồm ba nhóm đầu: $6 + 12 + 14 = 32$ học sinh.`,
        r`Tỉ lệ: $\dfrac{32}{40} = 0{,}8 = 80\%$.`,
        r`Vậy $n = 40$, độ dài nhóm là $5$, và $80\%$ học sinh đi dưới $20$ phút.`,
      ],
    },
    {
      type: "figure",
      svg: HISTOGRAM,
      caption: r`Biểu đồ tần số của bảng trên: mỗi cột là một nhóm, cột càng cao thì nhóm càng có nhiều số liệu.`,
    },
    { type: "heading", text: "Ghép nhóm một mẫu số liệu" },
    {
      type: "list",
      items: [
        r`Tìm số liệu nhỏ nhất và lớn nhất của mẫu.`,
        r`Chọn các nhóm $[a_1; a_2)$, $[a_2; a_3)$, ... nối tiếp nhau, có độ dài bằng nhau, phủ hết từ số nhỏ nhất đến số lớn nhất. Nên chọn đầu mút là số tròn cho dễ đọc.`,
        r`Đếm số số liệu rơi vào từng nhóm (nhớ: lấy đầu mút trái, bỏ đầu mút phải).`,
        r`Lập bảng và kiểm tra: tổng các tần số phải bằng cỡ mẫu.`,
      ],
    },
    {
      type: "example",
      q: r`Chiều cao (cm) của $20$ cây giống là: $52$; $61$; $58$; $73$; $66$; $49$; $70$; $64$; $57$; $68$; $75$; $62$; $55$; $60$; $79$; $67$; $63$; $71$; $46$; $65$. Hãy ghép mẫu số liệu này thành bốn nhóm có độ dài bằng nhau, bắt đầu từ $45$.`,
      steps: [
        r`Số nhỏ nhất là $46$, số lớn nhất là $79$. Chọn bốn nhóm độ dài $10$: $[45; 55)$, $[55; 65)$, $[65; 75)$, $[75; 85)$.`,
        r`Nhóm $[45; 55)$ gồm $52$; $49$; $46$: tần số $3$.`,
        r`Nhóm $[55; 65)$ gồm $61$; $58$; $64$; $57$; $62$; $55$; $60$; $63$: tần số $8$.`,
        r`Nhóm $[65; 75)$ gồm $73$; $66$; $70$; $68$; $67$; $71$; $65$: tần số $7$.`,
        r`Nhóm $[75; 85)$ gồm $75$; $79$: tần số $2$. Chú ý $75$ thuộc nhóm này, không thuộc nhóm $[65; 75)$.`,
        r`Kiểm tra: $3 + 8 + 7 + 2 = 20$, đúng bằng cỡ mẫu. Bảng ghép nhóm có các tần số lần lượt là $3$; $8$; $7$; $2$.`,
      ],
    },
    {
      type: "key",
      title: "Hiệu chỉnh nhóm số nguyên",
      text: r`Có bảng ghi nhóm dạng $10 - 19$; $20 - 29$; $30 - 39$ (số liệu là số nguyên). Các nhóm này chưa nối liền nhau. Ta hiệu chỉnh bằng cách lùi đầu mút trái $0{,}5$ và tăng đầu mút phải $0{,}5$: được $[9{,}5; 19{,}5)$, $[19{,}5; 29{,}5)$, $[29{,}5; 39{,}5)$. Độ dài mỗi nhóm khi đó là $10$.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Một là đếm số liệu bằng đầu mút phải vào nhóm trước (ví dụ xếp $75$ vào $[65; 75)$). Hai là nhầm giá trị đại diện với độ dài nhóm: nhóm $[20; 30)$ có độ dài $10$ nhưng giá trị đại diện là $25$. Ba là quên rằng bảng ghép nhóm không còn cho biết từng số liệu cụ thể, nên các kết quả tính từ bảng chỉ là xấp xỉ.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Giá trị đại diện của nhóm $[160; 168)$ là`,
      options: [r`$8$`, r`$160$`, r`$164$`, r`$168$`],
      answer: 2,
      steps: [
        r`Giá trị đại diện của nhóm $[a; b)$ là $\dfrac{a + b}{2}$.`,
        r`$\dfrac{160 + 168}{2} = \dfrac{328}{2}$.`,
        r`Vậy giá trị đại diện là $164$ (còn $8$ là độ dài nhóm).`,
      ],
    },
    {
      kind: "choice",
      q: r`Số điểm một đội bóng rổ ghi được trong mỗi trận là số nguyên, được ghi theo các nhóm $40 - 49$; $50 - 59$; $60 - 69$. Sau khi hiệu chỉnh, nhóm thứ hai là`,
      options: [r`$[49{,}5; 59{,}5)$`, r`$[50; 59)$`, r`$[50; 60{,}5)$`, r`$[50{,}5; 59{,}5)$`],
      answer: 0,
      explain: r`Lùi đầu mút trái $0{,}5$ và tăng đầu mút phải $0{,}5$: nhóm $50 - 59$ thành $[49{,}5; 59{,}5)$. Khi đó nó nối liền với nhóm trước $[39{,}5; 49{,}5)$ và nhóm sau $[59{,}5; 69{,}5)$.`,
    },
    {
      kind: "choice",
      q: r`Cân nặng của $50$ quả cam được cho trong bảng. Có bao nhiêu quả nặng từ $210$ g trở lên?`,
      table: {
        head: ["Cân nặng (g)", r`$[150; 170)$`, r`$[170; 190)$`, r`$[190; 210)$`, r`$[210; 230)$`, r`$[230; 250)$`],
        rows: [["Số quả", "4", "11", "18", "12", "5"]],
      },
      options: [r`$12$`, r`$5$`, r`$33$`, r`$17$`],
      answer: 3,
      steps: [
        r`Từ $210$ g trở lên gồm hai nhóm $[210; 230)$ và $[230; 250)$.`,
        r`Tần số hai nhóm này là $12$ và $5$.`,
        r`Vậy có $12 + 5 = 17$ quả.`,
      ],
    },
    {
      kind: "tf",
      q: r`Thời gian dùng điện thoại mỗi ngày của một số học sinh được cho trong bảng.`,
      table: {
        head: ["Thời gian (phút)", r`$[0; 30)$`, r`$[30; 60)$`, r`$[60; 90)$`, r`$[90; 120)$`, r`$[120; 150)$`],
        rows: [["Số học sinh", "7", "15", "20", "12", "6"]],
      },
      statements: [
        {
          text: r`Cỡ mẫu là $60$.`,
          answer: true,
          explain: r`Cộng các tần số: $7 + 15 + 20 + 12 + 6 = 60$.`,
        },
        {
          text: r`Giá trị đại diện của nhóm $[60; 90)$ là $70$.`,
          answer: false,
          explain: r`Giá trị đại diện là $\dfrac{60 + 90}{2} = 75$, không phải $70$.`,
        },
        {
          text: r`Có $22$ học sinh dùng điện thoại dưới $60$ phút mỗi ngày.`,
          answer: true,
          steps: [
            r`Dưới $60$ phút gồm hai nhóm $[0; 30)$ và $[30; 60)$.`,
            r`Tần số hai nhóm là $7$ và $15$.`,
            r`$7 + 15 = 22$ học sinh. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Tỉ lệ học sinh dùng điện thoại từ $90$ phút trở lên mỗi ngày là $25\%$.`,
          answer: false,
          steps: [
            r`Từ $90$ phút trở lên gồm hai nhóm cuối: $12 + 6 = 18$ học sinh.`,
            r`Cỡ mẫu là $60$ nên tỉ lệ là $\dfrac{18}{60} = 0{,}3$.`,
            r`Tỉ lệ là $30\%$, không phải $25\%$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Số trang sách bạn Lan đọc mỗi ngày trong $24$ ngày là: $12$; $25$; $31$; $18$; $22$; $37$; $29$; $15$; $20$; $34$; $27$; $41$; $19$; $23$; $30$; $26$; $38$; $14$; $21$; $33$; $28$; $45$; $24$; $17$. Ghép mẫu số liệu thành các nhóm $[10; 20)$, $[20; 30)$, $[30; 40)$, $[40; 50)$. Tần số của nhóm $[20; 30)$ là bao nhiêu?`,
      answer: "10",
      steps: [
        r`Nhóm $[20; 30)$ gồm các số liệu $x$ với $20 \le x < 30$: lấy cả $20$, không lấy $30$.`,
        r`Các số liệu thuộc nhóm: $25$; $22$; $29$; $20$; $27$; $23$; $26$; $21$; $28$; $24$.`,
        r`Đếm được $10$ số liệu.`,
        r`Kiểm tra với các nhóm còn lại: $[10; 20)$ có $6$, $[30; 40)$ có $6$, $[40; 50)$ có $2$; tổng $6 + 10 + 6 + 2 = 24$.`,
        r`Vậy tần số của nhóm $[20; 30)$ là $10$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một trường khảo sát thời gian ngủ mỗi đêm của $80$ học sinh lớp 11 và thu được bảng dưới đây, trong đó một tần số bị nhoè, kí hiệu là $x$. Có bao nhiêu phần trăm học sinh ngủ từ $6$ giờ đến dưới $7$ giờ mỗi đêm?`,
      table: {
        head: ["Thời gian (giờ)", r`$[4; 5)$`, r`$[5; 6)$`, r`$[6; 7)$`, r`$[7; 8)$`, r`$[8; 9)$`],
        rows: [["Số học sinh", "6", "14", r`$x$`, "22", "10"]],
      },
      answer: "35",
      steps: [
        r`Tổng các tần số bằng cỡ mẫu: $6 + 14 + x + 22 + 10 = 80$.`,
        r`$52 + x = 80$ nên $x = 28$.`,
        r`Nhóm $[6; 7)$ có $28$ học sinh. Tỉ lệ: $\dfrac{28}{80} = 0{,}35$.`,
        r`Vậy có $35\%$ học sinh ngủ từ $6$ giờ đến dưới $7$ giờ.`,
      ],
    },
  ],
};

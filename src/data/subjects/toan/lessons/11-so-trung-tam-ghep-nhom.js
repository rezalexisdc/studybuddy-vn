// Toán 11, chương 3: Số trung bình, trung vị, tứ phân vị và mốt của mẫu số liệu ghép nhóm.
const r = String.raw;

export default {
  title: "Số trung bình, trung vị, tứ phân vị và mốt của mẫu số liệu ghép nhóm",
  goals: [
    r`Tính được số trung bình và mốt của mẫu số liệu ghép nhóm.`,
    r`Tính được trung vị và các tứ phân vị $Q_1$, $Q_3$ của mẫu số liệu ghép nhóm.`,
    r`Hiểu mỗi số đặc trưng cho biết điều gì về mẫu số liệu.`,
  ],
  blocks: [
    { type: "heading", text: "Bốn số đo xu thế trung tâm" },
    {
      type: "text",
      text: r`Bảng ghép nhóm không cho biết từng số liệu, chỉ cho biết mỗi nhóm có bao nhiêu số liệu. Vì vậy ta không tính chính xác được số trung bình, trung vị, tứ phân vị, mốt của mẫu gốc. Ta dùng các công thức dưới đây để tính giá trị xấp xỉ của chúng.`,
    },
    {
      type: "key",
      title: "Số trung bình",
      text: r`Cho mẫu có $k$ nhóm, nhóm thứ $i$ có giá trị đại diện $x_i$ và tần số $m_i$, cỡ mẫu $n = m_1 + m_2 + \dots + m_k$. Số trung bình là $\bar{x} = \dfrac{m_1 x_1 + m_2 x_2 + \dots + m_k x_k}{n}$. Tức là coi mọi số liệu trong nhóm đều bằng giá trị đại diện của nhóm.`,
    },
    {
      type: "example",
      q: r`Thời gian giải một bài toán của $40$ học sinh được ghi trong bảng. Tính số trung bình của mẫu số liệu.`,
      table: {
        head: ["Thời gian (phút)", r`$[0; 4)$`, r`$[4; 8)$`, r`$[8; 12)$`, r`$[12; 16)$`, r`$[16; 20)$`],
        rows: [["Số học sinh", "4", "12", "10", "10", "4"]],
      },
      steps: [
        r`Giá trị đại diện của các nhóm lần lượt là $2$; $6$; $10$; $14$; $18$.`,
        r`Nhân từng giá trị đại diện với tần số: $4 \cdot 2 = 8$; $12 \cdot 6 = 72$; $10 \cdot 10 = 100$; $10 \cdot 14 = 140$; $4 \cdot 18 = 72$.`,
        r`Tổng: $8 + 72 + 100 + 140 + 72 = 392$.`,
        r`$\bar{x} = \dfrac{392}{40} = 9{,}8$.`,
        r`Vậy trung bình mỗi học sinh giải bài toán hết khoảng $9{,}8$ phút.`,
      ],
    },
    { type: "heading", text: "Trung vị và tứ phân vị" },
    {
      type: "key",
      title: "Trung vị",
      text: r`Giả sử nhóm chứa trung vị là $[a_p; a_{p+1})$, có tần số $m_p$, và $C$ là tổng tần số của các nhóm đứng trước nhóm đó. Khi đó $M_e = a_p + \dfrac{\frac{n}{2} - C}{m_p}\,(a_{p+1} - a_p)$. Trung vị chia mẫu số liệu thành hai phần, mỗi phần chứa khoảng $50\%$ số liệu.`,
    },
    {
      type: "key",
      title: "Tứ phân vị",
      text: r`Tứ phân vị thứ hai $Q_2$ chính là trung vị $M_e$. Tứ phân vị thứ nhất $Q_1$ và thứ ba $Q_3$ tính như trung vị, chỉ thay $\dfrac{n}{2}$ bằng $\dfrac{n}{4}$ (với $Q_1$) hoặc $\dfrac{3n}{4}$ (với $Q_3$): $Q_1 = a_p + \dfrac{\frac{n}{4} - C}{m_p}\,(a_{p+1} - a_p)$, $Q_3 = a_p + \dfrac{\frac{3n}{4} - C}{m_p}\,(a_{p+1} - a_p)$, trong đó $[a_p; a_{p+1})$ là nhóm chứa tứ phân vị đang tính. Ba tứ phân vị chia mẫu thành bốn phần, mỗi phần chứa khoảng $25\%$ số liệu.`,
    },
    {
      type: "list",
      items: [
        r`Tính cỡ mẫu $n$ và mốc cần dùng: $\dfrac{n}{4}$ cho $Q_1$, $\dfrac{n}{2}$ cho $M_e$, $\dfrac{3n}{4}$ cho $Q_3$.`,
        r`Cộng dồn tần số từ nhóm đầu. Nhóm cần tìm là nhóm đầu tiên có tần số cộng dồn (tần số tích luỹ) lớn hơn hoặc bằng mốc.`,
        r`Xác định $a_p$, $m_p$, độ dài nhóm và $C$ (tổng tần số các nhóm đứng trước).`,
        r`Thay vào công thức.`,
      ],
    },
    {
      type: "example",
      q: r`Với bảng thời gian giải toán của $40$ học sinh ở trên (tần số lần lượt là $4$; $12$; $10$; $10$; $4$ cho các nhóm $[0; 4)$, $[4; 8)$, $[8; 12)$, $[12; 16)$, $[16; 20)$), hãy tính trung vị và các tứ phân vị $Q_1$, $Q_3$.`,
      steps: [
        r`$n = 40$ nên $\dfrac{n}{4} = 10$, $\dfrac{n}{2} = 20$, $\dfrac{3n}{4} = 30$. Tần số cộng dồn lần lượt là $4$; $16$; $26$; $36$; $40$.`,
        r`Trung vị: $26$ là tần số cộng dồn đầu tiên không nhỏ hơn $20$, nên nhóm chứa trung vị là $[8; 12)$, với $C = 16$, $m_p = 10$.`,
        r`$M_e = 8 + \dfrac{20 - 16}{10} \cdot 4 = 8 + 1{,}6 = 9{,}6$.`,
        r`$Q_1$: $16$ là tần số cộng dồn đầu tiên không nhỏ hơn $10$, nên $Q_1$ thuộc nhóm $[4; 8)$, với $C = 4$, $m_p = 12$. $Q_1 = 4 + \dfrac{10 - 4}{12} \cdot 4 = 6$.`,
        r`$Q_3$: $36$ là tần số cộng dồn đầu tiên không nhỏ hơn $30$, nên $Q_3$ thuộc nhóm $[12; 16)$, với $C = 26$, $m_p = 10$. $Q_3 = 12 + \dfrac{30 - 26}{10} \cdot 4 = 13{,}6$.`,
        r`Vậy $Q_1 = 6$, $M_e = 9{,}6$, $Q_3 = 13{,}6$. Chẳng hạn, khoảng $25\%$ học sinh giải xong trong vòng $6$ phút, và khoảng một nửa số học sinh giải xong trong vòng $9{,}6$ phút.`,
      ],
    },
    { type: "heading", text: "Mốt" },
    {
      type: "key",
      title: "Mốt",
      text: r`Nhóm chứa mốt là nhóm có tần số lớn nhất. Giả sử đó là nhóm $[a_j; a_{j+1})$ có tần số $m_j$, độ dài $h$; nhóm đứng ngay trước có tần số $m_{j-1}$, nhóm đứng ngay sau có tần số $m_{j+1}$. Khi đó $M_o = a_j + \dfrac{m_j - m_{j-1}}{(m_j - m_{j-1}) + (m_j - m_{j+1})} \cdot h$. Nếu không có nhóm đứng trước thì lấy $m_{j-1} = 0$; nếu không có nhóm đứng sau thì lấy $m_{j+1} = 0$. Công thức này dùng cho bảng có các nhóm độ dài bằng nhau. Số liệu của mẫu tập trung nhiều nhất quanh mốt.`,
    },
    {
      type: "example",
      q: r`Vẫn với bảng thời gian giải toán ở trên (tần số $4$; $12$; $10$; $10$; $4$, mỗi nhóm dài $4$ phút, bắt đầu từ $[0; 4)$), hãy tính mốt.`,
      steps: [
        r`Tần số lớn nhất là $12$, nên nhóm chứa mốt là $[4; 8)$: $a_j = 4$, $m_j = 12$, $h = 4$.`,
        r`Nhóm đứng trước có tần số $m_{j-1} = 4$, nhóm đứng sau có tần số $m_{j+1} = 10$.`,
        r`$m_j - m_{j-1} = 12 - 4 = 8$ và $m_j - m_{j+1} = 12 - 10 = 2$.`,
        r`$M_o = 4 + \dfrac{8}{8 + 2} \cdot 4 = 4 + 3{,}2 = 7{,}2$.`,
        r`Vậy $M_o = 7{,}2$: số học sinh giải xong trong khoảng $7{,}2$ phút là đông nhất.`,
      ],
    },
    {
      type: "text",
      text: r`Mốt lệch về phía nhóm bên cạnh có tần số lớn hơn. Ở ví dụ trên, nhóm sau ($10$) đông hơn nhóm trước ($4$), nên mốt $7{,}2$ nằm gần đầu mút phải $8$ hơn. Một mẫu có thể có nhiều nhóm cùng đạt tần số lớn nhất, khi đó mẫu có nhiều mốt.`,
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Một là tính số trung bình bằng đầu mút thay vì giá trị đại diện. Hai là lấy $C$ gồm cả tần số của nhóm chứa trung vị: $C$ chỉ là tổng tần số các nhóm đứng trước. Ba là quên nhân với độ dài nhóm. Bốn là trong công thức mốt, đổi chỗ tần số nhóm trước và nhóm sau: tử số luôn là $m_j - m_{j-1}$ (trừ tần số nhóm đứng trước).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Quãng đường đi bộ mỗi ngày của bác An trong $40$ ngày được cho trong bảng. Số trung bình của mẫu số liệu ghép nhóm này là`,
      table: {
        head: ["Quãng đường (km)", r`$[2; 4)$`, r`$[4; 6)$`, r`$[6; 8)$`, r`$[8; 10)$`],
        rows: [["Số ngày", "8", "16", "8", "8"]],
      },
      options: [r`$5{,}5$`, r`$5{,}8$`, r`$6$`, r`$4{,}8$`],
      answer: 1,
      steps: [
        r`Giá trị đại diện của các nhóm: $3$; $5$; $7$; $9$.`,
        r`Tổng: $8 \cdot 3 + 16 \cdot 5 + 8 \cdot 7 + 8 \cdot 9 = 24 + 80 + 56 + 72 = 232$.`,
        r`$\bar{x} = \dfrac{232}{40} = 5{,}8$.`,
        r`Vậy số trung bình là $5{,}8$ (km). Nếu dùng đầu mút trái thay cho giá trị đại diện sẽ ra $4{,}8$, là kết quả sai.`,
      ],
    },
    {
      kind: "choice",
      q: r`Điểm bài kiểm tra (thang $100$) của $50$ thí sinh được cho trong bảng. Mốt của mẫu số liệu ghép nhóm này là`,
      table: {
        head: ["Điểm", r`$[40; 50)$`, r`$[50; 60)$`, r`$[60; 70)$`, r`$[70; 80)$`, r`$[80; 90)$`],
        rows: [["Số thí sinh", "4", "6", "18", "14", "8"]],
      },
      options: [r`$65$`, r`$62{,}5$`, r`$67{,}5$`, r`$18$`],
      answer: 2,
      steps: [
        r`Tần số lớn nhất là $18$, nên nhóm chứa mốt là $[60; 70)$, độ dài $h = 10$.`,
        r`Nhóm trước có tần số $6$, nhóm sau có tần số $14$: $18 - 6 = 12$ và $18 - 14 = 4$.`,
        r`$M_o = 60 + \dfrac{12}{12 + 4} \cdot 10 = 60 + 7{,}5$.`,
        r`Vậy $M_o = 67{,}5$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Thời gian tập thể dục mỗi ngày của $60$ người trong một câu lạc bộ được cho trong bảng.`,
      table: {
        head: ["Thời gian (phút)", r`$[10; 20)$`, r`$[20; 30)$`, r`$[30; 40)$`, r`$[40; 50)$`, r`$[50; 60)$`],
        rows: [["Số người", "8", "10", "30", "10", "2"]],
      },
      statements: [
        {
          text: r`Nhóm chứa trung vị là $[30; 40)$.`,
          answer: true,
          steps: [
            r`$n = 60$ nên $\dfrac{n}{2} = 30$.`,
            r`Tần số cộng dồn: $8$; $18$; $48$; $58$; $60$.`,
            r`$48$ là tần số cộng dồn đầu tiên không nhỏ hơn $30$, ứng với nhóm $[30; 40)$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Số trung bình của mẫu số liệu là $35$.`,
          answer: false,
          steps: [
            r`Giá trị đại diện: $15$; $25$; $35$; $45$; $55$.`,
            r`Tổng: $8 \cdot 15 + 10 \cdot 25 + 30 \cdot 35 + 10 \cdot 45 + 2 \cdot 55 = 120 + 250 + 1050 + 450 + 110 = 1980$.`,
            r`$\bar{x} = \dfrac{1980}{60} = 33$, không phải $35$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Trung vị của mẫu số liệu là $34$.`,
          answer: true,
          steps: [
            r`Nhóm chứa trung vị là $[30; 40)$, có $m_p = 30$, độ dài $10$.`,
            r`Tổng tần số các nhóm đứng trước: $C = 8 + 10 = 18$.`,
            r`$M_e = 30 + \dfrac{30 - 18}{30} \cdot 10 = 30 + 4 = 34$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Tứ phân vị thứ ba của mẫu số liệu là $Q_3 = 40$.`,
          answer: false,
          steps: [
            r`$\dfrac{3n}{4} = 45$. Tần số cộng dồn đầu tiên không nhỏ hơn $45$ là $48$, nên $Q_3$ thuộc nhóm $[30; 40)$.`,
            r`$C = 18$, $m_p = 30$, độ dài nhóm $10$.`,
            r`$Q_3 = 30 + \dfrac{45 - 18}{30} \cdot 10 = 30 + 9 = 39$, không phải $40$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Thời gian giao hàng của $80$ đơn hàng được cho trong bảng. Tính trung vị của mẫu số liệu ghép nhóm này (đơn vị: phút).`,
      table: {
        head: ["Thời gian (phút)", r`$[20; 25)$`, r`$[25; 30)$`, r`$[30; 35)$`, r`$[35; 40)$`, r`$[40; 45)$`],
        rows: [["Số đơn", "12", "16", "25", "24", "3"]],
      },
      answer: "32,4",
      steps: [
        r`$n = 80$ nên $\dfrac{n}{2} = 40$.`,
        r`Tần số cộng dồn: $12$; $28$; $53$; $77$; $80$. Số đầu tiên không nhỏ hơn $40$ là $53$, nên nhóm chứa trung vị là $[30; 35)$.`,
        r`$C = 12 + 16 = 28$, $m_p = 25$, độ dài nhóm là $5$.`,
        r`$M_e = 30 + \dfrac{40 - 28}{25} \cdot 5 = 30 + 2{,}4$.`,
        r`Vậy $M_e = 32{,}4$ (phút).`,
      ],
    },
    {
      kind: "short",
      q: r`Quãng đường từ nhà đến công ty của $40$ nhân viên được cho trong bảng. Công ty hỗ trợ tiền xăng cho khoảng $25\%$ số nhân viên ở xa nhất, tức là những người có quãng đường từ tứ phân vị thứ ba $Q_3$ trở lên. Theo mẫu số liệu ghép nhóm này, nhân viên ở cách công ty từ bao nhiêu km trở lên thì được hỗ trợ?`,
      table: {
        head: ["Quãng đường (km)", r`$[0; 4)$`, r`$[4; 8)$`, r`$[8; 12)$`, r`$[12; 16)$`, r`$[16; 20)$`],
        rows: [["Số nhân viên", "6", "16", "10", "3", "5"]],
      },
      answer: "11,2",
      steps: [
        r`$n = 40$ nên $\dfrac{3n}{4} = 30$.`,
        r`Tần số cộng dồn: $6$; $22$; $32$; $35$; $40$. Số đầu tiên không nhỏ hơn $30$ là $32$, nên $Q_3$ thuộc nhóm $[8; 12)$.`,
        r`$C = 6 + 16 = 22$, $m_p = 10$, độ dài nhóm là $4$.`,
        r`$Q_3 = 8 + \dfrac{30 - 22}{10} \cdot 4 = 8 + 3{,}2 = 11{,}2$.`,
        r`Vậy nhân viên ở cách công ty từ $11{,}2$ km trở lên thì được hỗ trợ.`,
      ],
    },
    {
      kind: "short",
      q: r`Doanh thu mỗi ngày của một quán nước trong $60$ ngày được cho trong bảng. Chủ quán muốn biết mức doanh thu mà quán đạt được thường xuyên nhất. Tính mốt của mẫu số liệu ghép nhóm này (đơn vị: triệu đồng, làm tròn kết quả đến hàng phần mười).`,
      table: {
        head: ["Doanh thu (triệu đồng)", r`$[10; 20)$`, r`$[20; 30)$`, r`$[30; 40)$`, r`$[40; 50)$`, r`$[50; 60)$`],
        rows: [["Số ngày", "5", "9", "16", "21", "9"]],
      },
      answer: "42,9",
      steps: [
        r`Tần số lớn nhất là $21$, nên nhóm chứa mốt là $[40; 50)$, độ dài $h = 10$.`,
        r`Nhóm đứng trước có tần số $16$, nhóm đứng sau có tần số $9$.`,
        r`$21 - 16 = 5$ và $21 - 9 = 12$.`,
        r`$M_o = 40 + \dfrac{5}{5 + 12} \cdot 10 = 40 + \dfrac{50}{17} \approx 42{,}94$.`,
        r`Làm tròn đến hàng phần mười: $M_o \approx 42{,}9$ (triệu đồng).`,
      ],
    },
  ],
};

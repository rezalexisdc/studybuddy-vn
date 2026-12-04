// Toán 12, chương 3: Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm.
const r = String.raw;

export default {
  title: "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
  goals: [
    r`Tính được số trung bình, phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm.`,
    r`Dùng độ lệch chuẩn để so sánh độ phân tán của hai mẫu số liệu, ví dụ độ rủi ro của hai phương án đầu tư.`,
  ],
  blocks: [
    { type: "heading", text: "Đo độ phân tán quanh số trung bình" },
    {
      type: "text",
      text: r`Khoảng biến thiên và khoảng tứ phân vị chỉ dùng một phần của mẫu số liệu. Phương sai và độ lệch chuẩn dùng tất cả số liệu: chúng đo xem các số liệu nằm xa hay gần số trung bình.`,
    },
    {
      type: "text",
      text: r`Trong mẫu số liệu ghép nhóm, ta không biết từng số liệu. Ta coi mọi số liệu trong một nhóm đều bằng giá trị đại diện của nhóm, tức là điểm chính giữa nhóm. Nhóm $[a; b)$ có giá trị đại diện là $\dfrac{a + b}{2}$.`,
    },
    {
      type: "key",
      title: "Số trung bình",
      text: r`Mẫu số liệu ghép nhóm có $k$ nhóm, nhóm thứ $i$ có giá trị đại diện $x_i$ và tần số $m_i$, cỡ mẫu $n = m_1 + m_2 + \ldots + m_k$. Số trung bình là $\overline{x} = \dfrac{m_1 x_1 + m_2 x_2 + \ldots + m_k x_k}{n}$.`,
    },
    {
      type: "key",
      title: "Phương sai và độ lệch chuẩn",
      text: r`Phương sai: $s^2 = \dfrac{m_1 (x_1 - \overline{x})^2 + m_2 (x_2 - \overline{x})^2 + \ldots + m_k (x_k - \overline{x})^2}{n}$. Độ lệch chuẩn là căn bậc hai của phương sai: $s = \sqrt{s^2}$.`,
    },
    {
      type: "key",
      title: "Công thức tính nhanh",
      text: r`$s^2 = \dfrac{m_1 x_1^2 + m_2 x_2^2 + \ldots + m_k x_k^2}{n} - \overline{x}^{\,2}$. Nói gọn: trung bình của các bình phương trừ bình phương của số trung bình. Công thức này tiện khi $\overline{x}$ là số lẻ.`,
    },
    {
      type: "text",
      text: r`Ý nghĩa: phương sai và độ lệch chuẩn càng lớn thì số liệu càng phân tán, càng nhỏ thì số liệu càng tập trung quanh số trung bình. Độ lệch chuẩn có cùng đơn vị với số liệu, còn phương sai có đơn vị là bình phương đơn vị của số liệu.`,
    },
    { type: "heading", text: "Cách làm" },
    {
      type: "list",
      items: [
        r`Tìm giá trị đại diện $x_i$ của từng nhóm và cỡ mẫu $n$.`,
        r`Tính số trung bình $\overline{x}$.`,
        r`Tính phương sai $s^2$ bằng một trong hai công thức.`,
        r`Lấy căn bậc hai để được độ lệch chuẩn $s$.`,
      ],
    },
    {
      type: "example",
      q: r`Thời gian đi từ nhà đến trường của $20$ học sinh được cho trong bảng. Tính phương sai và độ lệch chuẩn của mẫu số liệu (độ lệch chuẩn làm tròn đến hàng phần trăm).`,
      table: {
        head: ["Thời gian (phút)", r`$[5; 15)$`, r`$[15; 25)$`, r`$[25; 35)$`, r`$[35; 45)$`],
        rows: [["Số học sinh", "3", "8", "6", "3"]],
      },
      steps: [
        r`Giá trị đại diện của các nhóm: $10$; $20$; $30$; $40$. Cỡ mẫu $n = 20$.`,
        r`Số trung bình: $\overline{x} = \dfrac{3 \cdot 10 + 8 \cdot 20 + 6 \cdot 30 + 3 \cdot 40}{20} = \dfrac{490}{20} = 24{,}5$.`,
        r`Trung bình của các bình phương: $\dfrac{3 \cdot 10^2 + 8 \cdot 20^2 + 6 \cdot 30^2 + 3 \cdot 40^2}{20} = \dfrac{13\,700}{20} = 685$.`,
        r`Phương sai: $s^2 = 685 - 24{,}5^2 = 685 - 600{,}25 = 84{,}75$.`,
        r`Độ lệch chuẩn: $s = \sqrt{84{,}75} \approx 9{,}21$ (phút).`,
      ],
    },
    { type: "heading", text: "So sánh hai mẫu số liệu" },
    {
      type: "text",
      text: r`Khi hai mẫu số liệu có số trung bình bằng nhau hoặc gần bằng nhau, mẫu nào có độ lệch chuẩn nhỏ hơn thì đồng đều, ổn định hơn. Trong đầu tư, lãi dao động càng mạnh thì càng khó đoán trước, nên độ lệch chuẩn lớn hơn nghĩa là rủi ro cao hơn.`,
    },
    {
      type: "example",
      q: r`Tiền lãi hằng tháng (triệu đồng) của hai phương án đầu tư A và B trong $20$ tháng được cho trong bảng. Phương án nào rủi ro hơn?`,
      table: {
        head: ["Tiền lãi (triệu đồng)", r`$[0; 2)$`, r`$[2; 4)$`, r`$[4; 6)$`, r`$[6; 8)$`, r`$[8; 10)$`],
        rows: [
          ["Số tháng (A)", "1", "4", "10", "4", "1"],
          ["Số tháng (B)", "5", "3", "4", "3", "5"],
        ],
      },
      steps: [
        r`Giá trị đại diện của các nhóm: $1$; $3$; $5$; $7$; $9$.`,
        r`$\overline{x}_A = \dfrac{1 \cdot 1 + 4 \cdot 3 + 10 \cdot 5 + 4 \cdot 7 + 1 \cdot 9}{20} = \dfrac{100}{20} = 5$.`,
        r`$\overline{x}_B = \dfrac{5 \cdot 1 + 3 \cdot 3 + 4 \cdot 5 + 3 \cdot 7 + 5 \cdot 9}{20} = \dfrac{100}{20} = 5$. Hai phương án có lãi trung bình bằng nhau.`,
        r`$s_A^2 = \dfrac{1 \cdot 4^2 + 4 \cdot 2^2 + 10 \cdot 0^2 + 4 \cdot 2^2 + 1 \cdot 4^2}{20} = \dfrac{64}{20} = 3{,}2$.`,
        r`$s_B^2 = \dfrac{5 \cdot 4^2 + 3 \cdot 2^2 + 4 \cdot 0^2 + 3 \cdot 2^2 + 5 \cdot 4^2}{20} = \dfrac{184}{20} = 9{,}2$.`,
        r`Vì $s_B^2 > s_A^2$ nên lãi của phương án B dao động mạnh hơn. Phương án B rủi ro hơn.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Một là dùng đầu mút của nhóm thay cho giá trị đại diện. Hai là quên nhân với tần số $m_i$. Ba là chia cho số nhóm $k$ thay vì chia cho cỡ mẫu $n$. Bốn là đề hỏi độ lệch chuẩn nhưng dừng lại ở phương sai, quên lấy căn.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thời gian chờ xe buýt của bạn Lan trong $10$ lần được cho trong bảng. Độ lệch chuẩn của mẫu số liệu ghép nhóm này là`,
      table: {
        head: ["Thời gian (phút)", r`$[0; 4)$`, r`$[4; 8)$`, r`$[8; 12)$`],
        rows: [["Số lần", "2", "5", "3"]],
      },
      options: [r`$7{,}84$`, r`$6{,}4$`, r`$2{,}4$`, r`$2{,}8$`],
      answer: 3,
      steps: [
        r`Giá trị đại diện: $2$; $6$; $10$. Cỡ mẫu $n = 10$.`,
        r`$\overline{x} = \dfrac{2 \cdot 2 + 5 \cdot 6 + 3 \cdot 10}{10} = 6{,}4$.`,
        r`Trung bình của các bình phương: $\dfrac{2 \cdot 2^2 + 5 \cdot 6^2 + 3 \cdot 10^2}{10} = \dfrac{488}{10} = 48{,}8$.`,
        r`$s^2 = 48{,}8 - 6{,}4^2 = 48{,}8 - 40{,}96 = 7{,}84$.`,
        r`$s = \sqrt{7{,}84} = 2{,}8$ (phút).`,
      ],
    },
    {
      kind: "choice",
      q: r`Hai máy A và B cùng đóng các bao gạo loại $5$ kg. Cân thử nhiều bao của mỗi máy, khối lượng trung bình của hai mẫu đều là $5$ kg; độ lệch chuẩn của mẫu máy A là $0{,}12$ kg, của mẫu máy B là $0{,}25$ kg. Khẳng định nào đúng?`,
      options: [
        r`Máy B đóng bao đều hơn máy A.`,
        r`Máy A đóng bao đều hơn máy B.`,
        r`Hai máy đóng bao đều như nhau vì có cùng khối lượng trung bình.`,
        r`Phương sai của mẫu máy A lớn hơn phương sai của mẫu máy B.`,
      ],
      answer: 1,
      explain: r`Hai mẫu có cùng số trung bình. Mẫu của máy A có độ lệch chuẩn nhỏ hơn ($0{,}12 < 0{,}25$) nên khối lượng các bao tập trung quanh $5$ kg hơn: máy A đóng đều hơn. Phương sai là bình phương độ lệch chuẩn nên phương sai của A cũng nhỏ hơn.`,
    },
    {
      kind: "tf",
      q: r`Chiều cao của $50$ cây giống trong một vườn ươm được cho trong bảng.`,
      table: {
        head: ["Chiều cao (cm)", r`$[10; 14)$`, r`$[14; 18)$`, r`$[18; 22)$`, r`$[22; 26)$`, r`$[26; 30)$`],
        rows: [["Số cây", "5", "12", "16", "12", "5"]],
      },
      statements: [
        {
          text: r`Giá trị đại diện của nhóm $[14; 18)$ là $16$.`,
          answer: true,
          explain: r`$\dfrac{14 + 18}{2} = 16$.`,
        },
        {
          text: r`Phương sai của mẫu số liệu là $20{,}48$.`,
          answer: true,
          steps: [
            r`Giá trị đại diện: $12$; $16$; $20$; $24$; $28$.`,
            r`$\overline{x} = \dfrac{5 \cdot 12 + 12 \cdot 16 + 16 \cdot 20 + 12 \cdot 24 + 5 \cdot 28}{50} = \dfrac{1000}{50} = 20$.`,
            r`$s^2 = \dfrac{5 \cdot 8^2 + 12 \cdot 4^2 + 16 \cdot 0^2 + 12 \cdot 4^2 + 5 \cdot 8^2}{50} = \dfrac{1024}{50}$.`,
            r`Vậy $s^2 = 20{,}48$.`,
          ],
        },
        {
          text: r`Độ lệch chuẩn của mẫu số liệu lớn hơn $5$ cm.`,
          answer: false,
          steps: [
            r`Phương sai $s^2 = 20{,}48$.`,
            r`$s = \sqrt{20{,}48} \approx 4{,}53$.`,
            r`$4{,}53 < 5$ (cũng thấy ngay vì $20{,}48 < 25 = 5^2$). Độ lệch chuẩn nhỏ hơn $5$ cm.`,
          ],
        },
        {
          text: r`Một lô cây khác có cùng chiều cao trung bình và có độ lệch chuẩn $3{,}8$ cm thì lô đó có chiều cao đồng đều hơn.`,
          answer: true,
          explain: r`Hai lô có cùng số trung bình ($20$ cm). Lô kia có độ lệch chuẩn $3{,}8 < 4{,}53$ nên chiều cao ít phân tán hơn, tức là đồng đều hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Tốc độ của $40$ ô tô đi qua một trạm đo được cho trong bảng. Tính độ lệch chuẩn của mẫu số liệu ghép nhóm này (đơn vị: km/h, làm tròn kết quả đến hàng phần mười).`,
      table: {
        head: ["Tốc độ (km/h)", r`$[40; 50)$`, r`$[50; 60)$`, r`$[60; 70)$`, r`$[70; 80)$`, r`$[80; 90)$`],
        rows: [["Số xe", "4", "10", "16", "8", "2"]],
      },
      answer: "10,1",
      steps: [
        r`Giá trị đại diện: $45$; $55$; $65$; $75$; $85$. Cỡ mẫu $n = 40$.`,
        r`$\overline{x} = \dfrac{4 \cdot 45 + 10 \cdot 55 + 16 \cdot 65 + 8 \cdot 75 + 2 \cdot 85}{40} = \dfrac{2540}{40} = 63{,}5$.`,
        r`Trung bình của các bình phương: $\dfrac{4 \cdot 45^2 + 10 \cdot 55^2 + 16 \cdot 65^2 + 8 \cdot 75^2 + 2 \cdot 85^2}{40} = \dfrac{165\,400}{40} = 4135$.`,
        r`$s^2 = 4135 - 63{,}5^2 = 4135 - 4032{,}25 = 102{,}75$.`,
        r`$s = \sqrt{102{,}75} \approx 10{,}1$ (km/h).`,
      ],
    },
    {
      kind: "short",
      q: r`Bác Hùng theo dõi tiền lãi hằng tháng (triệu đồng) khi đầu tư vào hai lĩnh vực A và B trong $24$ tháng, kết quả cho trong bảng. Dùng độ lệch chuẩn để so sánh độ rủi ro. Độ lệch chuẩn của lĩnh vực có rủi ro thấp hơn bằng bao nhiêu triệu đồng (làm tròn kết quả đến hàng phần mười)?`,
      table: {
        head: ["Tiền lãi (triệu đồng)", r`$[5; 10)$`, r`$[10; 15)$`, r`$[15; 20)$`, r`$[20; 25)$`, r`$[25; 30)$`],
        rows: [
          ["Số tháng (A)", "2", "5", "10", "5", "2"],
          ["Số tháng (B)", "6", "4", "4", "4", "6"],
        ],
      },
      answer: "5,2",
      steps: [
        r`Giá trị đại diện: $7{,}5$; $12{,}5$; $17{,}5$; $22{,}5$; $27{,}5$. Mỗi mẫu có $n = 24$.`,
        r`Cả hai bảng tần số đều đối xứng qua nhóm giữa nên $\overline{x}_A = \overline{x}_B = 17{,}5$.`,
        r`$s_A^2 = \dfrac{2 \cdot 10^2 + 5 \cdot 5^2 + 10 \cdot 0^2 + 5 \cdot 5^2 + 2 \cdot 10^2}{24} = \dfrac{650}{24} \approx 27{,}08$.`,
        r`$s_B^2 = \dfrac{6 \cdot 10^2 + 4 \cdot 5^2 + 4 \cdot 0^2 + 4 \cdot 5^2 + 6 \cdot 10^2}{24} = \dfrac{1400}{24} \approx 58{,}33$.`,
        r`$s_A^2 < s_B^2$ nên lĩnh vực A có rủi ro thấp hơn.`,
        r`$s_A = \sqrt{\dfrac{650}{24}} \approx 5{,}2$ (triệu đồng).`,
      ],
    },
  ],
};

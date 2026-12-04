// Toán 10, chương 5: Các số đặc trưng đo độ phân tán (khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn, giá trị bất thường).
const r = String.raw;

// Biểu đồ chấm: điểm bắn của hai xạ thủ trên cùng một trục 5..10.
const X = (v) => 70 + (v - 5) * 46;
const dots = (vals, y) => {
  const seen = {};
  return vals
    .map((v) => {
      seen[v] = (seen[v] ?? 0) + 1;
      return `<circle cx="${X(v)}" cy="${y - (seen[v] - 1) * 12}" r="5" fill="currentColor"/>`;
    })
    .join("");
};
const ticks = [5, 6, 7, 8, 9, 10].map((v) => `<path d="M${X(v)} 132L${X(v)} 138" stroke-width="1"/><text x="${X(v)}" y="154" text-anchor="middle" fill="currentColor" stroke="none">${v}</text>`).join("");
const figShooters = `<svg viewBox="0 0 330 164" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M60 135L316 135" stroke-width="1"/>${ticks}<path d="M${X(8)} 20L${X(8)} 128" stroke-width="1" stroke-dasharray="5 4"/><g fill="currentColor" stroke="none"><text x="8" y="58">An</text><text x="8" y="120">Bình</text><text x="${X(8) + 6}" y="18">x̄ = 8</text></g>${dots([6, 7, 8, 9, 10], 58)}${dots([7, 8, 8, 8, 9], 120)}</svg>`;

export default {
  title: "Các số đặc trưng đo độ phân tán",
  goals: [
    r`Tính được khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn của một mẫu số liệu.`,
    r`Phát hiện được giá trị bất thường bằng khoảng tứ phân vị.`,
    r`Dùng độ lệch chuẩn để so sánh độ ổn định của hai mẫu số liệu.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần đo độ phân tán?" },
    {
      type: "text",
      text: r`Hai xạ thủ An và Bình cùng bắn $5$ phát. Điểm của An: $8$; $9$; $7$; $10$; $6$. Điểm của Bình: $8$; $8$; $9$; $7$; $8$. Cả hai đều có điểm trung bình là $8$. Nhưng điểm của Bình sát nhau hơn, nên Bình bắn ổn định hơn. Số trung bình không cho thấy điều này: ta cần các số đo độ phân tán.`,
    },
    { type: "figure", svg: figShooters, caption: r`Cùng trung bình $8$ điểm, nhưng điểm của An trải rộng hơn điểm của Bình.` },
    { type: "heading", text: "Khoảng biến thiên và khoảng tứ phân vị" },
    {
      type: "key",
      title: "Khoảng biến thiên",
      text: r`Khoảng biến thiên $R$ là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của mẫu số liệu: $R = x_{\max} - x_{\min}$. Nó dễ tính nhưng chỉ dùng hai số liệu ở hai đầu.`,
    },
    {
      type: "key",
      title: "Khoảng tứ phân vị",
      text: r`Khoảng tứ phân vị là $\Delta_Q = Q_3 - Q_1$. Đó là độ rộng của khoảng chứa khoảng $50\%$ số liệu ở giữa, nên ít bị ảnh hưởng bởi giá trị quá lớn hoặc quá nhỏ.`,
    },
    {
      type: "key",
      title: "Giá trị bất thường",
      text: r`Giá trị $x$ của mẫu số liệu là giá trị bất thường nếu $x > Q_3 + 1{,}5\Delta_Q$ hoặc $x < Q_1 - 1{,}5\Delta_Q$. Giá trị bất thường có thể do ghi nhầm, hoặc do một trường hợp đặc biệt.`,
    },
    {
      type: "example",
      q: r`Thời gian (phút) $10$ bạn làm xong một bài tập: $12$; $14$; $15$; $15$; $16$; $17$; $18$; $19$; $20$; $40$. Tìm khoảng biến thiên, khoảng tứ phân vị và giá trị bất thường (nếu có).`,
      steps: [
        r`Mẫu đã sắp xếp. Khoảng biến thiên: $R = 40 - 12 = 28$ (phút).`,
        r`$n = 10$: $Q_2 = \dfrac{16 + 17}{2} = 16{,}5$. Nửa trái $12$; $14$; $15$; $15$; $16$ có $Q_1 = 15$. Nửa phải $17$; $18$; $19$; $20$; $40$ có $Q_3 = 19$.`,
        r`$\Delta_Q = 19 - 15 = 4$.`,
        r`$Q_3 + 1{,}5\Delta_Q = 19 + 6 = 25$ và $Q_1 - 1{,}5\Delta_Q = 15 - 6 = 9$.`,
        r`Chỉ có $40 > 25$. Vậy $40$ là giá trị bất thường; không có giá trị nào nhỏ hơn $9$.`,
      ],
    },
    { type: "heading", text: "Phương sai và độ lệch chuẩn" },
    {
      type: "key",
      title: "Phương sai và độ lệch chuẩn",
      text: r`Mẫu số liệu $x_1, \ldots, x_n$ có số trung bình $\overline{x}$. Phương sai: $s^2 = \dfrac{(x_1 - \overline{x})^2 + (x_2 - \overline{x})^2 + \ldots + (x_n - \overline{x})^2}{n}$. Độ lệch chuẩn: $s = \sqrt{s^2}$. Công thức tính nhanh: $s^2 = \dfrac{x_1^2 + x_2^2 + \ldots + x_n^2}{n} - \overline{x}^{\,2}$.`,
    },
    {
      type: "text",
      text: r`Phương sai là trung bình của bình phương các độ lệch so với số trung bình. Phương sai và độ lệch chuẩn càng lớn thì số liệu càng phân tán. Độ lệch chuẩn có cùng đơn vị với số liệu. Với bảng tần số, nhân mỗi bình phương độ lệch $(x_i - \overline{x})^2$ với tần số $n_i$ của nó trước khi cộng.`,
    },
    {
      type: "example",
      q: r`Tính phương sai và độ lệch chuẩn điểm bắn của An ($8$; $9$; $7$; $10$; $6$) và của Bình ($8$; $8$; $9$; $7$; $8$). Ai bắn ổn định hơn?`,
      steps: [
        r`Cả hai có $\overline{x} = 8$.`,
        r`An: độ lệch là $0$; $1$; $-1$; $2$; $-2$. $s^2 = \dfrac{0 + 1 + 1 + 4 + 4}{5} = 2$, nên $s = \sqrt{2} \approx 1{,}41$.`,
        r`Bình: độ lệch là $0$; $0$; $1$; $-1$; $0$. $s^2 = \dfrac{0 + 0 + 1 + 1 + 0}{5} = 0{,}4$, nên $s = \sqrt{0{,}4} \approx 0{,}63$.`,
        r`Độ lệch chuẩn của Bình nhỏ hơn. Vậy Bình bắn ổn định hơn.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên bình phương các độ lệch (tổng các độ lệch $x_i - \overline{x}$ luôn bằng $0$). Dùng công thức tính nhanh nhưng quên trừ $\overline{x}^{\,2}$. Nhầm phương sai với độ lệch chuẩn: độ lệch chuẩn là căn bậc hai của phương sai.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khoảng biến thiên của mẫu số liệu $7$; $12$; $3$; $9$; $15$; $10$ là`,
      options: [r`$9$`, r`$15$`, r`$12$`, r`$8$`],
      answer: 2,
      steps: [r`Giá trị lớn nhất của mẫu là $x_{\max} = 15$.`, r`Giá trị nhỏ nhất của mẫu là $x_{\min} = 3$.`, r`$R = x_{\max} - x_{\min} = 15 - 3 = 12$.`],
    },
    {
      kind: "choice",
      q: r`Phương sai của mẫu số liệu $2$; $4$; $6$; $8$ là`,
      options: [r`$\sqrt{5}$`, r`$5$`, r`$20$`, r`$\dfrac{20}{3}$`],
      answer: 1,
      steps: [
        r`$\overline{x} = \dfrac{2 + 4 + 6 + 8}{4} = 5$.`,
        r`Bình phương các độ lệch: $9$; $1$; $1$; $9$, tổng bằng $20$.`,
        r`$s^2 = \dfrac{20}{4} = 5$. ($\sqrt{5}$ là độ lệch chuẩn, không phải phương sai.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Số tin nhắn $9$ bạn gửi trong một buổi tối (đã sắp xếp): $21$; $23$; $24$; $25$; $25$; $26$; $28$; $30$; $45$.`,
      statements: [
        { text: r`Khoảng biến thiên của mẫu số liệu là $24$.`, answer: true, explain: r`$R = 45 - 21 = 24$.` },
        {
          text: r`Khoảng tứ phân vị là $\Delta_Q = 6$.`,
          answer: false,
          steps: [
            r`$n = 9$ lẻ, $Q_2$ là số thứ $5$: $Q_2 = 25$.`,
            r`Nửa trái $21$; $23$; $24$; $25$ có $Q_1 = 23{,}5$. Nửa phải $26$; $28$; $30$; $45$ có $Q_3 = 29$.`,
            r`$\Delta_Q = 29 - 23{,}5 = 5{,}5$, không phải $6$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$45$ là giá trị bất thường của mẫu số liệu.`,
          answer: true,
          steps: [r`$Q_3 + 1{,}5\Delta_Q = 29 + 1{,}5 \cdot 5{,}5 = 37{,}25$.`, r`$45 > 37{,}25$, nên $45$ là giá trị bất thường. Mệnh đề đúng.`],
        },
        {
          text: r`Nếu bỏ đi số liệu $45$ thì khoảng biến thiên giảm đi $14$.`,
          answer: false,
          steps: [r`Bỏ $45$, giá trị lớn nhất còn lại là $30$, khoảng biến thiên mới là $30 - 21 = 9$.`, r`Khoảng biến thiên giảm đi $24 - 9 = 15$, không phải $14$. Mệnh đề sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính độ lệch chuẩn của mẫu số liệu $4$; $6$; $7$; $9$; $9$ (làm tròn đến hàng phần mười).`,
      answer: "1,9",
      steps: [
        r`$\overline{x} = \dfrac{4 + 6 + 7 + 9 + 9}{5} = \dfrac{35}{5} = 7$.`,
        r`Bình phương các độ lệch: $9$; $1$; $0$; $4$; $4$, tổng bằng $18$.`,
        r`$s^2 = \dfrac{18}{5} = 3{,}6$.`,
        r`$s = \sqrt{3{,}6} \approx 1{,}897$. Làm tròn: $1{,}9$.`,
      ],
    },
    {
      kind: "short",
      q: r`Số cuốn sách mỗi bạn trong nhóm đọc được trong một tháng cho ở bảng sau. Tính phương sai của mẫu số liệu.`,
      table: {
        head: ["Số cuốn sách", "1", "2", "3", "4"],
        rows: [["Số bạn", "5", "8", "5", "2"]],
      },
      answer: "0,86",
      steps: [
        r`Cỡ mẫu $n = 5 + 8 + 5 + 2 = 20$.`,
        r`$\overline{x} = \dfrac{5 \cdot 1 + 8 \cdot 2 + 5 \cdot 3 + 2 \cdot 4}{20} = \dfrac{44}{20} = 2{,}2$.`,
        r`Trung bình các bình phương: $\dfrac{5 \cdot 1 + 8 \cdot 4 + 5 \cdot 9 + 2 \cdot 16}{20} = \dfrac{114}{20} = 5{,}7$.`,
        r`$s^2 = 5{,}7 - 2{,}2^2 = 5{,}7 - 4{,}84 = 0{,}86$.`,
      ],
    },
  ],
};

// Toán 10, chương 9: Biến cố và định nghĩa cổ điển của xác suất (không gian mẫu, biến cố, biến cố đối).
const r = String.raw;

const faces = ["1", "2", "3", "4", "5", "6"];
// Bảng tổng số chấm khi gieo hai con xúc xắc: hàng là con thứ nhất, cột là con thứ hai.
const sumTable = {
  head: ["Tổng", ...faces],
  rows: faces.map((a) => [a, ...faces.map((b) => String(Number(a) + Number(b)))]),
};

export default {
  title: "Biến cố và định nghĩa cổ điển của xác suất",
  goals: [
    r`Mô tả được không gian mẫu của một phép thử; viết được một biến cố dưới dạng tập con của không gian mẫu.`,
    r`Hiểu biến cố đối và tính chất $P(\overline{A}) = 1 - P(A)$.`,
    r`Tính được xác suất theo định nghĩa cổ điển trong các phép thử đơn giản (gieo xúc xắc, tung đồng xu, rút thẻ, khảo sát lớp).`,
  ],
  blocks: [
    { type: "heading", text: "Phép thử và không gian mẫu" },
    {
      type: "text",
      text: r`Gieo một con xúc xắc, tung một đồng xu, rút một lá thăm... là những phép thử ngẫu nhiên: ta biết trước mọi kết quả có thể xảy ra, nhưng không đoán trước được kết quả nào sẽ xảy ra.`,
    },
    {
      type: "key",
      title: "Không gian mẫu và biến cố",
      text: r`Tập hợp mọi kết quả có thể xảy ra của phép thử gọi là không gian mẫu, kí hiệu $\Omega$. Một biến cố $A$ là một tập con của $\Omega$; mỗi kết quả thuộc $A$ gọi là một kết quả thuận lợi cho $A$. Kí hiệu $n(A)$ là số phần tử của $A$.`,
    },
    {
      type: "text",
      text: r`Ví dụ: tung một đồng xu hai lần, kí hiệu $S$ là mặt sấp, $N$ là mặt ngửa. Không gian mẫu $\Omega = \{SS; SN; NS; NN\}$. Biến cố "hai lần giống nhau" là $A = \{SS; NN\}$.`,
    },
    {
      type: "key",
      title: "Biến cố đối",
      text: r`Biến cố đối của $A$, kí hiệu $\overline{A}$, là biến cố "$A$ không xảy ra". Tập hợp $\overline{A}$ gồm các kết quả của $\Omega$ không thuộc $A$. Ví dụ, biến cố đối của "có ít nhất một mặt sấp" là "không có mặt sấp nào", tức là "toàn mặt ngửa".`,
    },
    { type: "heading", text: "Định nghĩa cổ điển của xác suất" },
    {
      type: "key",
      title: "Công thức",
      text: r`Nếu các kết quả của phép thử đồng khả năng (khả năng xảy ra như nhau) thì xác suất của biến cố $A$ là $P(A) = \dfrac{n(A)}{n(\Omega)}$. Ta luôn có $0 \le P(A) \le 1$, $P(\Omega) = 1$, $P(\varnothing) = 0$ và $P(\overline{A}) = 1 - P(A)$.`,
    },
    {
      type: "example",
      q: r`Tung một đồng xu cân đối ba lần. Tính xác suất của các biến cố $A$: "có đúng hai lần xuất hiện mặt sấp" và $B$: "có ít nhất một lần xuất hiện mặt sấp".`,
      steps: [
        r`Mỗi lần có $2$ kết quả, nên $n(\Omega) = 2 \cdot 2 \cdot 2 = 8$: $SSS, SSN, SNS, SNN, NSS, NSN, NNS, NNN$.`,
        r`$A = \{SSN; SNS; NSS\}$, nên $n(A) = 3$ và $P(A) = \dfrac{3}{8}$.`,
        r`Biến cố đối của $B$ là $\overline{B}$: "không lần nào sấp" $= \{NNN\}$, nên $P(\overline{B}) = \dfrac{1}{8}$.`,
        r`$P(B) = 1 - \dfrac{1}{8} = \dfrac{7}{8}$.`,
      ],
    },
    {
      type: "example",
      q: r`Gieo hai con xúc xắc cân đối. Bảng dưới cho tổng số chấm của hai con (hàng: con thứ nhất, cột: con thứ hai). Tính xác suất để tổng số chấm bằng $7$, và xác suất để tổng số chấm ít nhất là $10$.`,
      table: sumTable,
      steps: [
        r`Mỗi con có $6$ kết quả, nên $n(\Omega) = 6 \cdot 6 = 36$ (mỗi ô của bảng là một kết quả).`,
        r`Tổng bằng $7$: các cặp $(1; 6), (2; 5), (3; 4), (4; 3), (5; 2), (6; 1)$, có $6$ ô. Xác suất $\dfrac{6}{36} = \dfrac{1}{6}$.`,
        r`Tổng ít nhất là $10$: tổng $10$ có $3$ ô, tổng $11$ có $2$ ô, tổng $12$ có $1$ ô, cộng lại $6$ ô.`,
        r`Xác suất $\dfrac{6}{36} = \dfrac{1}{6}$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Coi $(1; 6)$ và $(6; 1)$ là một kết quả khi gieo hai con xúc xắc: đây là hai kết quả khác nhau, nên $n(\Omega) = 36$, không phải $21$. Dùng định nghĩa cổ điển khi các kết quả không đồng khả năng (ví dụ đồng xu bị lệch).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Gieo một con xúc xắc cân đối. Xác suất để số chấm xuất hiện chia hết cho $3$ là`,
      options: [r`$\dfrac{1}{3}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{6}$`, r`$\dfrac{2}{3}$`],
      answer: 0,
      steps: [r`$\Omega = \{1; 2; 3; 4; 5; 6\}$, $n(\Omega) = 6$.`, r`Số chấm chia hết cho $3$: $A = \{3; 6\}$, $n(A) = 2$.`, r`$P(A) = \dfrac{2}{6} = \dfrac{1}{3}$.`],
    },
    {
      kind: "choice",
      q: r`Một hộp có $5$ viên bi đỏ và $3$ viên bi xanh, cùng kích thước. Lấy ngẫu nhiên một viên. Xác suất lấy được bi xanh là`,
      options: [r`$\dfrac{3}{5}$`, r`$\dfrac{5}{8}$`, r`$\dfrac{3}{8}$`, r`$\dfrac{1}{3}$`],
      answer: 2,
      steps: [r`$n(\Omega) = 5 + 3 = 8$.`, r`Số kết quả thuận lợi: $3$ viên xanh.`, r`$P = \dfrac{3}{8}$. ($\dfrac{3}{5}$ là tỉ số bi xanh so với bi đỏ, không phải xác suất.)`],
    },
    {
      kind: "tf",
      q: r`Gieo hai con xúc xắc cân đối.`,
      statements: [
        { text: r`Không gian mẫu có $36$ phần tử.`, answer: true, explain: r`Mỗi con có $6$ kết quả, theo quy tắc nhân $n(\Omega) = 6 \cdot 6 = 36$.` },
        {
          text: r`Xác suất để tổng số chấm bằng $10$ là $\dfrac{1}{9}$.`,
          answer: false,
          steps: [r`Tổng bằng $10$: $(4; 6), (5; 5), (6; 4)$, có $3$ kết quả.`, r`Xác suất $\dfrac{3}{36} = \dfrac{1}{12}$, không phải $\dfrac{1}{9}$. Mệnh đề sai.`],
        },
        {
          text: r`Xác suất để hai con xuất hiện cùng số chấm là $\dfrac{1}{3}$.`,
          answer: false,
          steps: [r`Hai con cùng số chấm: $(1; 1), (2; 2), \ldots, (6; 6)$, có $6$ kết quả.`, r`Xác suất $\dfrac{6}{36} = \dfrac{1}{6}$, không phải $\dfrac{1}{3}$. Mệnh đề sai.`],
        },
        {
          text: r`Xác suất để tích hai số chấm là số chẵn bằng $\dfrac{3}{4}$.`,
          answer: true,
          steps: [
            r`Gọi $C$ là biến cố "tích là số chẵn". Biến cố đối $\overline{C}$: "tích là số lẻ", xảy ra khi cả hai số đều lẻ: $3 \cdot 3 = 9$ kết quả.`,
            r`$P(\overline{C}) = \dfrac{9}{36} = \dfrac{1}{4}$.`,
            r`$P(C) = 1 - \dfrac{1}{4} = \dfrac{3}{4}$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Rút ngẫu nhiên một thẻ từ $30$ thẻ đánh số từ $1$ đến $30$. Tính xác suất để số trên thẻ chia hết cho $4$ hoặc chia hết cho $6$ (làm tròn đến hàng phần trăm).`,
      answer: "0,33",
      steps: [
        r`$n(\Omega) = 30$.`,
        r`Chia hết cho $4$: $4, 8, 12, 16, 20, 24, 28$ ($7$ số). Chia hết cho $6$: $6, 12, 18, 24, 30$ ($5$ số).`,
        r`Các số $12$ và $24$ được đếm hai lần. Số kết quả thuận lợi: $7 + 5 - 2 = 10$.`,
        r`$P = \dfrac{10}{30} = \dfrac{1}{3} \approx 0{,}33$.`,
      ],
    },
    {
      kind: "short",
      q: r`Lớp 10D có $40$ học sinh. Khảo sát cho thấy $15$ bạn chơi cầu lông, $12$ bạn chơi bóng bàn, trong đó có $5$ bạn chơi cả hai môn. Chọn ngẫu nhiên một bạn trong lớp. Tính xác suất để bạn đó không chơi môn nào trong hai môn trên.`,
      answer: "0,45",
      steps: [
        r`Số bạn chơi ít nhất một môn: $15 + 12 - 5 = 22$ (trừ $5$ bạn bị đếm hai lần).`,
        r`Số bạn không chơi môn nào: $40 - 22 = 18$.`,
        r`$P = \dfrac{18}{40} = 0{,}45$.`,
      ],
    },
  ],
};

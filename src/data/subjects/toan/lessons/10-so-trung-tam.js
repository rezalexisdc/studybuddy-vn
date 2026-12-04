// Toán 10, chương 5: Các số đặc trưng đo xu thế trung tâm (số trung bình, trung vị, tứ phân vị, mốt) của mẫu số liệu không ghép nhóm.
const r = String.raw;

export default {
  title: "Các số đặc trưng đo xu thế trung tâm",
  goals: [
    r`Tính được số trung bình, trung vị, các tứ phân vị và mốt của một mẫu số liệu.`,
    r`Đọc được các số đặc trưng từ bảng tần số.`,
    r`Biết chọn số đặc trưng phù hợp để đại diện cho mẫu số liệu (ví dụ khi có giá trị quá lớn hoặc quá nhỏ).`,
  ],
  blocks: [
    { type: "heading", text: "Số trung bình" },
    {
      type: "text",
      text: r`Một lớp làm khảo sát: mỗi bạn ghi lại điểm kiểm tra, số giờ ngủ, số cuốn sách đã đọc... Danh sách các số ghi được gọi là mẫu số liệu, số số liệu là cỡ mẫu $n$. Ta muốn tìm một con số cho biết số liệu "tập trung quanh đâu".`,
    },
    {
      type: "key",
      title: "Số trung bình",
      text: r`Mẫu số liệu $x_1, x_2, \ldots, x_n$ có số trung bình $\overline{x} = \dfrac{x_1 + x_2 + \ldots + x_n}{n}$. Nếu mẫu cho dưới dạng bảng tần số, giá trị $x_i$ xuất hiện $n_i$ lần, thì $\overline{x} = \dfrac{n_1 x_1 + n_2 x_2 + \ldots + n_k x_k}{n}$.`,
    },
    { type: "heading", text: "Trung vị và tứ phân vị" },
    {
      type: "key",
      title: "Trung vị",
      text: r`Sắp xếp mẫu số liệu theo thứ tự không giảm. Nếu $n$ lẻ, trung vị $M_e$ là số đứng chính giữa. Nếu $n$ chẵn, trung vị là trung bình cộng của hai số đứng giữa. Trung vị chia mẫu thành hai nửa: một nửa số liệu nhỏ hơn hoặc bằng $M_e$, một nửa lớn hơn hoặc bằng $M_e$.`,
    },
    {
      type: "key",
      title: "Tứ phân vị",
      text: r`Sau khi sắp xếp: $Q_2$ là trung vị của cả mẫu. $Q_1$ là trung vị của nửa bên trái $Q_2$, $Q_3$ là trung vị của nửa bên phải $Q_2$ (khi $n$ lẻ thì không tính $Q_2$ vào hai nửa). Ba số $Q_1, Q_2, Q_3$ chia mẫu thành bốn phần, mỗi phần chứa khoảng $25\%$ số liệu.`,
    },
    {
      type: "key",
      title: "Mốt",
      text: r`Mốt $M_o$ là giá trị xuất hiện nhiều lần nhất (có tần số lớn nhất). Một mẫu có thể có nhiều mốt.`,
    },
    {
      type: "example",
      q: r`Điểm kiểm tra môn Toán của $10$ bạn trong một tổ là: $5$; $7$; $8$; $6$; $9$; $7$; $10$; $4$; $7$; $8$. Tìm số trung bình, trung vị, các tứ phân vị và mốt.`,
      steps: [
        r`Sắp xếp: $4$; $5$; $6$; $7$; $7$; $7$; $8$; $8$; $9$; $10$ ($n = 10$).`,
        r`Số trung bình: $\overline{x} = \dfrac{4 + 5 + 6 + 7 + 7 + 7 + 8 + 8 + 9 + 10}{10} = \dfrac{71}{10} = 7{,}1$.`,
        r`$n = 10$ chẵn, hai số đứng giữa là số thứ $5$ và thứ $6$, đều bằng $7$. Vậy $Q_2 = M_e = \dfrac{7 + 7}{2} = 7$.`,
        r`Nửa trái: $4$; $5$; $6$; $7$; $7$, có $Q_1 = 6$. Nửa phải: $7$; $8$; $8$; $9$; $10$, có $Q_3 = 8$.`,
        r`Điểm $7$ xuất hiện $3$ lần, nhiều nhất. Vậy $M_o = 7$.`,
      ],
    },
    {
      type: "example",
      q: r`Lớp 10A khảo sát số giờ ngủ trong một đêm của $40$ bạn và được bảng tần số sau. Tìm số trung bình, trung vị và mốt.`,
      table: {
        head: ["Số giờ ngủ", "5", "6", "7", "8", "9"],
        rows: [["Số bạn", "3", "8", "15", "10", "4"]],
      },
      steps: [
        r`Cỡ mẫu: $n = 3 + 8 + 15 + 10 + 4 = 40$.`,
        r`$\overline{x} = \dfrac{3 \cdot 5 + 8 \cdot 6 + 15 \cdot 7 + 10 \cdot 8 + 4 \cdot 9}{40} = \dfrac{284}{40} = 7{,}1$ (giờ).`,
        r`$n = 40$ chẵn, trung vị là trung bình của số thứ $20$ và số thứ $21$. Cộng dồn tần số: $3$ bạn ngủ $5$ giờ, đến hết $6$ giờ là $11$ bạn, đến hết $7$ giờ là $26$ bạn.`,
        r`Vậy số thứ $20$ và thứ $21$ đều bằng $7$, nên $M_e = 7$.`,
        r`Giá trị $7$ có tần số lớn nhất ($15$), nên $M_o = 7$.`,
      ],
    },
    { type: "heading", text: "Chọn số nào để đại diện?" },
    {
      type: "text",
      text: r`Số trung bình dùng hết mọi số liệu, nhưng bị kéo lệch mạnh bởi một giá trị quá lớn hay quá nhỏ. Ví dụ lương tháng (triệu đồng) của $5$ người: $8$; $9$; $9$; $10$; $64$. Số trung bình là $20$, cao hơn lương của $4$ trên $5$ người. Trung vị là $9$, phản ánh đúng hơn mức lương thường gặp.`,
    },
    {
      type: "list",
      items: [
        r`Số liệu khá đều, không có giá trị bất thường: dùng số trung bình.`,
        r`Có giá trị quá lớn hoặc quá nhỏ: dùng trung vị.`,
        r`Muốn biết lựa chọn phổ biến nhất (cỡ giày bán chạy, món ăn được chọn nhiều nhất): dùng mốt.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên sắp xếp số liệu trước khi tìm trung vị và tứ phân vị. Với bảng tần số, nhầm mốt là tần số lớn nhất: mốt là giá trị ($7$ giờ), không phải tần số ($15$).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Số trung bình của mẫu số liệu $12$; $15$; $18$; $15$; $20$ là`,
      options: [r`$15$`, r`$17$`, r`$18$`, r`$16$`],
      answer: 3,
      steps: [r`Tổng các số liệu: $12 + 15 + 18 + 15 + 20 = 80$.`, r`Cỡ mẫu $n = 5$.`, r`$\overline{x} = \dfrac{80}{5} = 16$.`],
    },
    {
      kind: "choice",
      q: r`Trung vị của mẫu số liệu $3$; $9$; $4$; $12$; $7$; $6$; $8$; $15$ là`,
      options: [r`$7$`, r`$7{,}5$`, r`$9{,}5$`, r`$8$`],
      answer: 1,
      steps: [
        r`Sắp xếp: $3$; $4$; $6$; $7$; $8$; $9$; $12$; $15$ ($n = 8$).`,
        r`$n$ chẵn, hai số đứng giữa là số thứ $4$ và thứ $5$: $7$ và $8$.`,
        r`$M_e = \dfrac{7 + 8}{2} = 7{,}5$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Số lượt mượn sách ở thư viện trường trong $9$ ngày là: $12$; $5$; $8$; $15$; $9$; $8$; $20$; $11$; $7$.`,
      statements: [
        {
          text: r`Trung vị của mẫu số liệu là $8$.`,
          answer: false,
          steps: [r`Sắp xếp: $5$; $7$; $8$; $8$; $9$; $11$; $12$; $15$; $20$ ($n = 9$).`, r`$n$ lẻ, trung vị là số thứ $5$: $M_e = 9$, không phải $8$. Mệnh đề sai.`],
        },
        { text: r`Mốt của mẫu số liệu là $8$.`, answer: true, explain: r`Giá trị $8$ xuất hiện $2$ lần, các giá trị khác chỉ xuất hiện $1$ lần. Vậy $M_o = 8$.` },
        {
          text: r`Tứ phân vị thứ ba là $Q_3 = 13{,}5$.`,
          answer: true,
          steps: [
            r`Sau khi sắp xếp, $Q_2$ là số thứ $5$; nửa phải (không tính $Q_2$) gồm $11$; $12$; $15$; $20$.`,
            r`$Q_3 = \dfrac{12 + 15}{2} = 13{,}5$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Số trung bình của mẫu số liệu lớn hơn $11$.`,
          answer: false,
          steps: [r`Tổng: $5 + 7 + 8 + 8 + 9 + 11 + 12 + 15 + 20 = 95$.`, r`$\overline{x} = \dfrac{95}{9} \approx 10{,}56 < 11$. Mệnh đề sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Mẫu số liệu $6$; $8$; $x$; $10$; $9$ có số trung bình bằng $8$. Tìm $x$.`,
      answer: "7",
      steps: [
        r`$\overline{x} = \dfrac{6 + 8 + x + 10 + 9}{5} = \dfrac{33 + x}{5}$.`,
        r`Cho $\dfrac{33 + x}{5} = 8$, suy ra $33 + x = 40$.`,
        r`Vậy $x = 7$.`,
      ],
    },
    {
      kind: "short",
      q: r`Khảo sát số anh chị em ruột của $30$ bạn trong lớp được bảng sau. Tính số trung bình của mẫu số liệu.`,
      table: {
        head: ["Số anh chị em", "0", "1", "2", "3"],
        rows: [["Số bạn", "4", "12", "9", "5"]],
      },
      answer: "1,5",
      steps: [
        r`Cỡ mẫu: $n = 4 + 12 + 9 + 5 = 30$.`,
        r`Tổng: $4 \cdot 0 + 12 \cdot 1 + 9 \cdot 2 + 5 \cdot 3 = 0 + 12 + 18 + 15 = 45$.`,
        r`$\overline{x} = \dfrac{45}{30} = 1{,}5$.`,
      ],
    },
  ],
};

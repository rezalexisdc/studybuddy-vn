// Tin học 10, chủ đề 1 (chung): Dữ liệu lôgic và các phép toán lôgic.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Dữ liệu lôgic và các phép toán lôgic",
  goals: [
    r`Biết dữ liệu lôgic chỉ có hai giá trị đúng và sai, biểu diễn bằng 1 và 0.`,
    r`Lập được bảng chân trị của các phép toán NOT, AND, OR, XOR.`,
    r`Thực hiện được phép toán lôgic trên từng bit của hai dãy bit, và đọc được biểu thức lôgic trong Python.`,
  ],
  blocks: [
    { type: "heading", text: "Giá trị lôgic" },
    {
      type: "text",
      text: r`Nhiều câu hỏi chỉ có hai câu trả lời: "Trời có mưa không?", "Điểm có lớn hơn 8 không?". Câu trả lời là đúng hoặc sai. Đó là hai giá trị lôgic: đúng (True), kí hiệu 1, và sai (False), kí hiệu 0. Vì chỉ có hai giá trị, một giá trị lôgic được lưu bằng đúng 1 bit.`,
    },
    { type: "heading", text: "Các phép toán lôgic" },
    {
      type: "list",
      items: [
        r`NOT A (phủ định, "không"): đổi đúng thành sai, sai thành đúng.`,
        r`A AND B (hội, "và"): đúng chỉ khi cả A và B cùng đúng.`,
        r`A OR B (tuyển, "hoặc"): đúng khi có ít nhất một trong hai đúng.`,
        r`A XOR B (hoặc loại trừ): đúng khi A và B khác nhau, một đúng một sai.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["A", "B", "NOT A", "A AND B", "A OR B", "A XOR B"],
        rows: [
          ["0", "0", "1", "0", "0", "0"],
          ["0", "1", "1", "0", "1", "1"],
          ["1", "0", "0", "0", "1", "1"],
          ["1", "1", "0", "1", "1", "0"],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo nhớ bảng chân trị",
      text: r`AND giống phép nhân: chỉ $1 \cdot 1 = 1$. OR cho 0 chỉ khi cả hai bằng 0. XOR cho 1 khi hai bit khác nhau. Bảng chân trị có $n$ biến thì có $2^n$ dòng.`,
    },
    {
      type: "text",
      text: r`Ví dụ đời thường: "Được vào phòng thi khi mang thẻ dự thi AND mang căn cước" (thiếu một thứ là không được vào). "Được miễn học phí khi là con thương binh OR thuộc hộ nghèo" (chỉ cần một điều kiện).`,
    },
    { type: "heading", text: "Phép toán lôgic trên dãy bit" },
    {
      type: "text",
      text: r`Máy tính làm phép toán lôgic trên cả một dãy bit cùng lúc: viết hai dãy bit cùng độ dài thẳng hàng, rồi làm phép toán với từng cặp bit ở cùng vị trí. Các cặp bit không ảnh hưởng nhau, không có nhớ như phép cộng.`,
    },
    {
      type: "example",
      q: r`Cho hai dãy bit $1011$ và $0110$. Tính $1011$ AND $0110$, $1011$ OR $0110$, $1011$ XOR $0110$ và NOT $1011$.`,
      table: {
        head: ["Dãy", "Bit 1", "Bit 2", "Bit 3", "Bit 4"],
        rows: [
          ["A", "1", "0", "1", "1"],
          ["B", "0", "1", "1", "0"],
          ["A AND B", "0", "0", "1", "0"],
          ["A OR B", "1", "1", "1", "1"],
          ["A XOR B", "1", "1", "0", "1"],
          ["NOT A", "0", "1", "0", "0"],
        ],
      },
      steps: [
        r`Viết hai dãy thẳng hàng, xét từng cột từ trái sang.`,
        r`AND: chỉ cột 3 có cả hai bit bằng 1. Kết quả $0010$.`,
        r`OR: cột nào cũng có ít nhất một bit 1. Kết quả $1111$.`,
        r`XOR: cột 1, 2, 4 có hai bit khác nhau, cột 3 giống nhau. Kết quả $1101$.`,
        r`NOT A: đảo từng bit của $1011$. Kết quả $0100$.`,
      ],
    },
    { type: "heading", text: "Phép toán lôgic trong Python" },
    {
      type: "text",
      text: r`Python có kiểu dữ liệu lôgic $\texttt{bool}$ với hai giá trị $\texttt{True}$ và $\texttt{False}$. Phép so sánh như $\texttt{a > 5}$ cho kết quả kiểu này. Ba phép toán lôgic viết là $\texttt{not}$, $\texttt{and}$, $\texttt{or}$. Khi không có ngoặc, Python làm $\texttt{not}$ trước, rồi $\texttt{and}$, cuối cùng là $\texttt{or}$.`,
    },
    {
      type: "example",
      q: r`Chương trình sau in ra những gì?`,
      figure: code(`a = 7
b = 12
print(a > 5 and b < 10)
print(a > 5 or b < 10)
print(not a > 5)
print(a % 2 == 1 and b % 2 == 0)`),
      steps: [
        r`Dòng 3: $\texttt{a > 5}$ là True (7 > 5), $\texttt{b < 10}$ là False (12 không nhỏ hơn 10). True and False cho False.`,
        r`Dòng 4: True or False cho True.`,
        r`Dòng 5: $\texttt{a > 5}$ là True, $\texttt{not}$ đổi thành False.`,
        r`Dòng 6: 7 chia 2 dư 1 nên vế trái True; 12 chia 2 dư 0 nên vế phải True. True and True cho True.`,
        { text: r`Chương trình in ra bốn dòng:`, figure: output(`False
True
False
True`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Biểu thức A AND B có giá trị 1 khi nào?`,
      options: [
        r`Khi ít nhất một trong hai bằng 1`,
        r`Khi A và B khác nhau`,
        r`Khi cả A và B đều bằng 0`,
        r`Khi cả A và B đều bằng 1`,
      ],
      answer: 3,
      explain: r`AND chỉ cho 1 khi cả hai bằng 1. "Ít nhất một bằng 1" là OR, "khác nhau" là XOR.`,
    },
    {
      kind: "choice",
      q: r`Kết quả của phép toán $11001010$ AND $00001111$ là:`,
      options: [r`$00001010$`, r`$11001111$`, r`$11000000$`, r`$00110101$`],
      answer: 0,
      steps: [
        r`Bốn bit bên trái của dãy thứ hai đều là 0, nên bốn bit trái của kết quả đều là 0 (AND với 0 luôn cho 0).`,
        r`Bốn bit bên phải của dãy thứ hai đều là 1, nên giữ nguyên bốn bit phải của dãy thứ nhất: $1010$.`,
        r`Kết quả: $00001010$. ($11001111$ là kết quả của OR.)`,
      ],
    },
    {
      kind: "choice",
      q: r`Với $\texttt{x = 15}$, biểu thức Python nào có giá trị $\texttt{False}$?`,
      options: [
        r`$\texttt{x >= 10 and x <= 20}$`,
        r`$\texttt{not (x > 10 or x < 0)}$`,
        r`$\texttt{x > 20 or x \% 5 == 0}$`,
        r`$\texttt{not x < 10}$`,
      ],
      answer: 1,
      steps: [
        r`Phương án 1: $15 \ge 10$ đúng và $15 \le 20$ đúng, nên True.`,
        r`Phương án 2: $15 > 10$ đúng nên phần trong ngoặc (OR) là True; $\texttt{not}$ True là False.`,
        r`Phương án 3: $15 > 20$ sai nhưng 15 chia hết cho 5 đúng; OR cho True.`,
        r`Phương án 4: $15 < 10$ sai, $\texttt{not}$ False là True.`,
        r`Đáp án: $\texttt{not (x > 10 or x < 0)}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hai dãy bit $\mathrm{A} = 1100$ và $\mathrm{B} = 1010$. Xét các phát biểu sau.`,
      statements: [
        {
          text: r`A XOR B $= 0110$.`,
          answer: true,
          explain: r`Cột 1: 1 và 1 giống nhau cho 0. Cột 2: 1 và 0 khác nhau cho 1. Cột 3: 0 và 1 cho 1. Cột 4: 0 và 0 cho 0. Kết quả $0110$.`,
        },
        {
          text: r`A OR B $= 1000$.`,
          answer: false,
          explain: r`OR cho 1 khi có ít nhất một bit 1: cột 1, 2, 3 đều có bit 1, nên A OR B $= 1110$. $1000$ là kết quả của A AND B.`,
        },
        {
          text: r`NOT B $= 0101$.`,
          answer: true,
          explain: r`Đảo từng bit của $1010$ được $0101$.`,
        },
        {
          text: r`Bảng chân trị của biểu thức (A AND B) OR C, với A, B, C là ba giá trị lôgic, có 6 dòng.`,
          answer: false,
          explain: r`Ba biến, mỗi biến có 2 giá trị, nên có $2^3 = 8$ dòng chứ không phải 6.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn được nhận học bổng nếu điểm trung bình từ 8,0 trở lên và không có môn nào dưới 6,5. Gọi $\texttt{tb}$ là điểm trung bình, $\texttt{thap}$ là điểm môn thấp nhất. Biểu thức Python nào đúng với điều kiện này?`,
      options: [
        r`$\texttt{tb >= 8.0 or thap >= 6.5}$`,
        r`$\texttt{not tb >= 8.0 and thap >= 6.5}$`,
        r`$\texttt{tb >= 8.0 and thap >= 6.5}$`,
        r`$\texttt{tb >= 8.0 and thap < 6.5}$`,
      ],
      answer: 2,
      explain: r`Cần cả hai điều kiện cùng đúng nên dùng $\texttt{and}$. "Không có môn nào dưới 6,5" nghĩa là môn thấp nhất từ 6,5 trở lên: $\texttt{thap >= 6.5}$. Trong Python số thập phân viết bằng dấu chấm.`,
    },
  ],
};

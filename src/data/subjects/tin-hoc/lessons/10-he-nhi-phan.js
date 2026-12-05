// Tin học 10, chủ đề 1 (chung): Hệ nhị phân và dữ liệu số nguyên.
const r = String.raw;

export default {
  title: "Hệ nhị phân và dữ liệu số nguyên",
  goals: [
    r`Hiểu cách viết số trong hệ nhị phân và vì sao máy tính dùng hệ này.`,
    r`Đổi được số từ hệ thập phân sang hệ nhị phân và ngược lại.`,
    r`Cộng, nhân được hai số nhị phân; biết số nguyên không âm được lưu trong 8 bit như thế nào.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ thập phân và hệ nhị phân" },
    {
      type: "text",
      text: r`Hằng ngày ta dùng hệ thập phân: 10 chữ số từ 0 đến 9, mỗi hàng có giá trị gấp 10 lần hàng bên phải. Ví dụ $305 = 3 \cdot 10^2 + 0 \cdot 10^1 + 5 \cdot 10^0$.`,
    },
    {
      type: "text",
      text: r`Hệ nhị phân chỉ có 2 chữ số là 0 và 1, mỗi hàng có giá trị gấp 2 lần hàng bên phải. Máy tính dùng hệ này vì mạch điện tử dễ phân biệt hai trạng thái: có điện (1) và không có điện (0). Để khỏi nhầm, ta ghi cơ số ở chân số: $101_2$ là số nhị phân, $101_{10}$ là số thập phân.`,
    },
    {
      type: "table",
      table: {
        head: ["Hàng (từ phải sang)", "thứ 7", "thứ 6", "thứ 5", "thứ 4", "thứ 3", "thứ 2", "thứ 1", "thứ 0"],
        rows: [["Giá trị", "$2^7 = 128$", "$2^6 = 64$", "$2^5 = 32$", "$2^4 = 16$", "$2^3 = 8$", "$2^2 = 4$", "$2^1 = 2$", "$2^0 = 1$"]],
      },
    },
    { type: "heading", text: "Đổi từ nhị phân sang thập phân" },
    {
      type: "key",
      title: "Cách làm",
      text: r`Nhân mỗi chữ số với giá trị hàng của nó rồi cộng lại. Thực tế chỉ cần cộng giá trị các hàng có chữ số 1. Ví dụ $11010_2 = 16 + 8 + 2 = 26$.`,
    },
    { type: "heading", text: "Đổi từ thập phân sang nhị phân" },
    {
      type: "key",
      title: "Chia liên tiếp cho 2",
      text: r`Chia số đó cho 2, ghi lại số dư (0 hoặc 1). Lấy thương chia tiếp cho 2, cứ thế cho tới khi thương bằng 0. Viết các số dư theo thứ tự ngược lại (số dư cuối cùng đứng đầu).`,
    },
    {
      type: "example",
      q: r`Đổi số 45 sang hệ nhị phân, rồi kiểm tra lại.`,
      table: {
        head: ["Phép chia", "Thương", "Số dư"],
        rows: [
          ["45 : 2", "22", "1"],
          ["22 : 2", "11", "0"],
          ["11 : 2", "5", "1"],
          ["5 : 2", "2", "1"],
          ["2 : 2", "1", "0"],
          ["1 : 2", "0", "1"],
        ],
      },
      steps: [
        r`Chia liên tiếp cho 2 như trong bảng, tới khi thương bằng 0.`,
        r`Các số dư từ trên xuống: 1, 0, 1, 1, 0, 1.`,
        r`Viết ngược lại (từ dưới lên): $101101_2$.`,
        r`Kiểm tra: $101101_2 = 32 + 8 + 4 + 1 = 45$. Đúng.`,
      ],
    },
    { type: "heading", text: "Cộng và nhân hai số nhị phân" },
    {
      type: "key",
      title: "Bảng cộng và bảng nhân",
      text: r`Cộng: $0 + 0 = 0$; $0 + 1 = 1$; $1 + 1 = 10_2$ (viết 0, nhớ 1); $1 + 1 + 1 = 11_2$ (viết 1, nhớ 1). Nhân: $0 \cdot 0 = 0 \cdot 1 = 0$; $1 \cdot 1 = 1$. Đặt tính và làm từ phải sang trái giống hệt hệ thập phân.`,
    },
    {
      type: "example",
      q: r`Tính $1011_2 + 0110_2$ và $101_2 \times 11_2$. Kiểm tra bằng hệ thập phân.`,
      steps: [
        r`Cộng hàng 0: $1 + 0 = 1$. Hàng 1: $1 + 1 = 10_2$, viết 0 nhớ 1. Hàng 2: $0 + 1 + 1 = 10_2$, viết 0 nhớ 1. Hàng 3: $1 + 0 + 1 = 10_2$, viết 0 nhớ 1. Hạ 1 nhớ xuống.`,
        r`Tổng là $10001_2$. Kiểm tra: $1011_2 = 11$, $0110_2 = 6$, $11 + 6 = 17$, và $10001_2 = 16 + 1 = 17$. Đúng.`,
        r`Nhân: $101_2 \times 1 = 101$ (tích riêng thứ nhất). $101_2 \times 1$ rồi lùi sang trái một hàng: $1010$ (tích riêng thứ hai).`,
        r`Cộng hai tích riêng: $101_2 + 1010_2 = 1111_2$.`,
        r`Kiểm tra: $101_2 = 5$, $11_2 = 3$, $5 \times 3 = 15$, và $1111_2 = 8 + 4 + 2 + 1 = 15$. Đúng.`,
      ],
    },
    { type: "heading", text: "Lưu số nguyên không âm trong máy tính" },
    {
      type: "text",
      text: r`Máy tính lưu số trong một số bit cố định. Với 1 byte (8 bit), số nguyên không âm (không dấu) được viết ở hệ nhị phân rồi thêm các số 0 vào bên trái cho đủ 8 chữ số. Ví dụ $13 = 1101_2$ được lưu là $00001101$.`,
    },
    {
      type: "key",
      title: "Phạm vi của 8 bit",
      text: r`Nhỏ nhất là $00000000_2 = 0$, lớn nhất là $11111111_2 = 255$. Vậy 8 bit lưu được $2^8 = 256$ giá trị, từ 0 đến 255. Tổng quát, $n$ bit lưu được số nguyên không âm từ 0 đến $2^n - 1$. Số lớn hơn thì cần nhiều bit hơn, ví dụ 16 bit lưu được tới 65 535.`,
    },
    {
      type: "text",
      text: r`Dãy bit dài khó đọc, nên người ta hay viết gọn bằng hệ mười sáu (hexa): 16 chữ số 0 đến 9 và A, B, C, D, E, F (A = 10, ..., F = 15). Mỗi chữ số hexa ứng với đúng 4 bit. Ví dụ $1010\,1111_2$: nhóm $1010 = 10 = \mathrm{A}$, nhóm $1111 = 15 = \mathrm{F}$, nên viết là $\mathrm{AF}_{16}$, bằng 175. Mã màu trong trang web như #FF0000 cũng viết bằng hệ mười sáu.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Số nhị phân $1100100_2$ bằng bao nhiêu trong hệ thập phân?`,
      options: [r`64`, r`96`, r`100`, r`112`],
      answer: 2,
      steps: [
        r`$1100100_2$ có 7 chữ số, các hàng từ trái sang có giá trị 64, 32, 16, 8, 4, 2, 1.`,
        r`Các chữ số 1 nằm ở hàng 64, hàng 32 và hàng 4.`,
        r`$64 + 32 + 4 = 100$. Đáp án: 100.`,
      ],
    },
    {
      kind: "choice",
      q: r`Số 37 được lưu trong 1 byte dưới dạng số nguyên không dấu là dãy bit nào?`,
      options: [r`00100101`, r`00101001`, r`10100100`, r`00110111`],
      answer: 0,
      steps: [
        r`Chia liên tiếp cho 2: 37 dư 1, 18 dư 0, 9 dư 1, 4 dư 0, 2 dư 0, 1 dư 1.`,
        r`Viết ngược các số dư: $100101_2$. Kiểm tra: $32 + 4 + 1 = 37$.`,
        r`Thêm hai số 0 bên trái cho đủ 8 bit: $00100101$.`,
        r`Phương án $10100100$ là viết các số dư theo thứ tự xuôi, sai. $00110111$ là cách viết từng chữ số 3 và 7, cũng sai.`,
      ],
    },
    {
      kind: "short",
      q: r`Đổi số nhị phân $10110_2$ sang hệ thập phân.`,
      answer: "22",
      steps: [
        r`Các hàng của số 5 chữ số, từ trái sang: 16, 8, 4, 2, 1.`,
        r`Chữ số 1 ở hàng 16, hàng 4 và hàng 2.`,
        r`$16 + 4 + 2 = 22$. Đáp án: 22.`,
      ],
    },
    {
      kind: "choice",
      q: r`Kết quả của phép tính $110_2 \times 101_2$ là:`,
      options: [r`$1011_2$`, r`$11110_2$`, r`$11000_2$`, r`$11010_2$`],
      answer: 1,
      steps: [
        r`Tích riêng với chữ số 1 ở hàng 0: $110$.`,
        r`Chữ số ở hàng 1 là 0: tích riêng bằng 0.`,
        r`Chữ số 1 ở hàng 2: $110$ lùi trái hai hàng thành $11000$.`,
        r`Cộng: $110_2 + 11000_2 = 11110_2$.`,
        r`Kiểm tra: $6 \times 5 = 30 = 16 + 8 + 4 + 2 = 11110_2$. Đáp án: $11110_2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một cảm biến nhiệt độ gửi số đo về máy tính dưới dạng số nguyên không dấu 8 bit. Xét các phát biểu sau.`,
      statements: [
        {
          text: r`Giá trị lớn nhất cảm biến gửi được là 255.`,
          answer: true,
          explain: r`8 bit lưu số nguyên không dấu từ 0 đến $2^8 - 1 = 255$.`,
        },
        {
          text: r`Nhiệt độ $-5$ độ có thể gửi trực tiếp dưới dạng này.`,
          answer: false,
          explain: r`Số nguyên không dấu chỉ biểu diễn số không âm (từ 0 trở lên). Muốn lưu số âm phải dùng cách biểu diễn khác.`,
        },
        {
          text: r`Dãy bit $00011110$ biểu diễn nhiệt độ 30 độ.`,
          answer: true,
          steps: [
            r`Các chữ số 1 nằm ở hàng 16, 8, 4, 2.`,
            r`$16 + 8 + 4 + 2 = 30$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Cộng thêm 1 vào $11111111_2$ vẫn cho kết quả nằm gọn trong 8 bit.`,
          answer: false,
          explain: r`$11111111_2 + 1 = 100000000_2 = 256$, cần tới 9 bit. Trong 8 bit không lưu được số 256 (máy sẽ bị tràn số).`,
        },
      ],
    },
  ],
};

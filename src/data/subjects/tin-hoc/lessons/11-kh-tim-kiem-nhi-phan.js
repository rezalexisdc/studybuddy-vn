// Tin học 11, chủ đề 6 (Khoa học máy tính): Thuật toán tìm kiếm nhị phân.
import { code } from "../code.js";
const r = String.raw;

const ham = `def tim_nhi_phan(a, x):
    left, right = 0, len(a) - 1
    while left <= right:
        mid = (left + right) // 2
        if a[mid] == x:
            return mid
        elif a[mid] < x:
            left = mid + 1
        else:
            right = mid - 1
    return -1`;

export default {
  title: "Thuật toán tìm kiếm nhị phân",
  goals: [
    r`Hiểu ý tưởng chia đôi của tìm kiếm nhị phân và điều kiện dãy phải được sắp xếp.`,
    r`Viết được thuật toán bằng Python với $\texttt{left}$, $\texttt{right}$, $\texttt{mid}$.`,
    r`Lập bảng giá trị $\texttt{left}$, $\texttt{right}$, $\texttt{mid}$ qua từng vòng lặp và tính được số vòng lặp tối đa.`,
  ],
  blocks: [
    { type: "heading", text: "Ý tưởng: mỗi lần loại một nửa" },
    {
      type: "text",
      text: r`Khi tra từ điển, không ai đọc từ trang đầu. Ta mở khoảng giữa, xem từ cần tìm đứng trước hay sau trang đó, rồi chỉ tìm tiếp trong nửa còn lại. Tìm kiếm nhị phân làm đúng như vậy trên một dãy đã sắp xếp tăng dần.`,
    },
    {
      type: "key",
      title: "Thuật toán",
      text: r`Giữ một đoạn tìm kiếm từ chỉ số $\texttt{left}$ đến $\texttt{right}$, ban đầu là cả dãy. Lặp khi $\texttt{left <= right}$: lấy phần tử giữa $\texttt{mid = (left + right) // 2}$. Nếu $\texttt{a[mid]}$ bằng $x$ thì tìm thấy. Nếu $\texttt{a[mid] < x}$ thì $x$ chỉ có thể nằm bên phải, đặt $\texttt{left = mid + 1}$. Ngược lại đặt $\texttt{right = mid - 1}$. Khi $\texttt{left > right}$, đoạn tìm kiếm rỗng: $x$ không có trong dãy.`,
    },
    {
      type: "figure",
      svg: code(ham),
      caption: r`Phép chia lấy phần nguyên // làm tròn xuống, nên mid luôn là số nguyên`,
    },
    {
      type: "key",
      title: "Điều kiện bắt buộc",
      text: r`Dãy phải được sắp xếp (ở đây là tăng dần). Trên dãy chưa sắp xếp, việc bỏ đi một nửa là sai, và thuật toán có thể báo không tìm thấy dù $x$ có trong dãy.`,
    },
    {
      type: "example",
      q: r`Cho $\texttt{a = [3, 7, 11, 15, 19, 24, 30, 36, 42]}$ (9 phần tử, chỉ số 0 đến 8). Lập bảng giá trị khi gọi $\texttt{tim\_nhi\_phan(a, 36)}$.`,
      table: {
        head: ["Vòng", "left", "right", "mid", "a[mid]", "So với 36"],
        rows: [
          ["1", "0", "8", "4", "19", "Nhỏ hơn: left = 5"],
          ["2", "5", "8", "6", "30", "Nhỏ hơn: left = 7"],
          ["3", "7", "8", "7", "36", "Bằng: trả về 7"],
        ],
      },
      steps: [
        r`Vòng 1: $\texttt{mid} = (0 + 8) // 2 = 4$, $\texttt{a[4]} = 19 < 36$. Số 36 nằm bên phải, nên $\texttt{left = 5}$.`,
        r`Vòng 2: $\texttt{mid} = (5 + 8) // 2 = 6$ (13 chia 2 được 6, bỏ phần lẻ), $\texttt{a[6]} = 30 < 36$, nên $\texttt{left = 7}$.`,
        r`Vòng 3: $\texttt{mid} = (7 + 8) // 2 = 7$, $\texttt{a[7]} = 36$. Tìm thấy.`,
        r`Hàm trả về 7 sau 3 vòng lặp. Tìm kiếm tuần tự cần 8 phép so sánh để đến được số 36.`,
      ],
    },
    {
      type: "example",
      q: r`Vẫn với dãy trên, lập bảng giá trị khi gọi $\texttt{tim\_nhi\_phan(a, 10)}$.`,
      table: {
        head: ["Vòng", "left", "right", "mid", "a[mid]", "So với 10"],
        rows: [
          ["1", "0", "8", "4", "19", "Lớn hơn: right = 3"],
          ["2", "0", "3", "1", "7", "Nhỏ hơn: left = 2"],
          ["3", "2", "3", "2", "11", "Lớn hơn: right = 1"],
        ],
      },
      steps: [
        r`Vòng 1: $\texttt{mid} = 4$, $\texttt{a[4]} = 19 > 10$, số 10 chỉ có thể ở bên trái, nên $\texttt{right = 3}$.`,
        r`Vòng 2: $\texttt{mid} = (0 + 3) // 2 = 1$, $\texttt{a[1]} = 7 < 10$, nên $\texttt{left = 2}$.`,
        r`Vòng 3: $\texttt{mid} = (2 + 3) // 2 = 2$, $\texttt{a[2]} = 11 > 10$, nên $\texttt{right = 1}$.`,
        r`Lúc này $\texttt{left} = 2 > \texttt{right} = 1$, vòng lặp dừng. Hàm trả về $-1$ sau 3 vòng: 10 nằm giữa 7 và 11 nên không có trong dãy.`,
      ],
    },
    { type: "heading", text: "Số vòng lặp tối đa" },
    {
      type: "text",
      text: r`Mỗi vòng, đoạn tìm kiếm còn lại không quá một nửa. Dãy $n$ phần tử chỉ chia đôi được khoảng $\log_2 n$ lần là còn một phần tử. Chính xác hơn: số vòng lặp tối đa là số $k$ nhỏ nhất sao cho $2^k > n$.`,
    },
    {
      type: "table",
      table: {
        head: ["Số phần tử n", "9", "100", "1000", "1 000 000"],
        rows: [
          ["Tuần tự: tối đa", "9", "100", "1000", "1 000 000"],
          ["Nhị phân: tối đa", "4", "7", "10", "20"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Tìm kiếm nhị phân nhanh hơn rất nhiều với dãy dài, nhưng chỉ dùng được khi dãy đã sắp xếp.`,
        r`Nếu dữ liệu thay đổi liên tục và ít khi phải tìm, chi phí sắp xếp có thể không đáng: tìm tuần tự là đủ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Muốn dùng tìm kiếm nhị phân trên một dãy số, dãy đó bắt buộc phải thoả mãn điều kiện nào?`,
      options: [
        r`Có số phần tử chẵn`,
        r`Đã được sắp xếp`,
        r`Các phần tử khác nhau từng đôi một`,
        r`Chắc chắn chứa giá trị cần tìm`,
      ],
      answer: 1,
      explain: r`Thuật toán dựa vào thứ tự của dãy để bỏ đi một nửa sau mỗi lần so sánh. Số phần tử chẵn hay lẻ, có trùng nhau hay không, có chứa $x$ hay không đều không quan trọng.`,
    },
    {
      kind: "choice",
      q: r`Cho $\texttt{b = [2, 5, 9, 14, 20, 27, 33, 41]}$. Khi gọi $\texttt{tim\_nhi\_phan(b, 41)}$, biến $\texttt{mid}$ lần lượt nhận những giá trị nào?`,
      options: [r`3, 5, 7`, r`4, 6, 7`, r`3, 5, 6`, r`3, 5, 6, 7`],
      answer: 3,
      steps: [
        r`Dãy có 8 phần tử: $\texttt{left} = 0$, $\texttt{right} = 7$. Vòng 1: $\texttt{mid} = 7 // 2 = 3$, $\texttt{b[3]} = 14 < 41$, nên $\texttt{left = 4}$.`,
        r`Vòng 2: $\texttt{mid} = 11 // 2 = 5$, $\texttt{b[5]} = 27 < 41$, nên $\texttt{left = 6}$.`,
        r`Vòng 3: $\texttt{mid} = 13 // 2 = 6$, $\texttt{b[6]} = 33 < 41$, nên $\texttt{left = 7}$.`,
        r`Vòng 4: $\texttt{mid} = 14 // 2 = 7$, $\texttt{b[7]} = 41$: tìm thấy.`,
        r`$\texttt{mid}$ lần lượt là 3, 5, 6, 7.`,
      ],
    },
    {
      kind: "tf",
      q: r`Vẫn với $\texttt{b = [2, 5, 9, 14, 20, 27, 33, 41]}$, gọi $\texttt{tim\_nhi\_phan(b, 4)}$.`,
      statements: [
        {
          text: r`Ở vòng 1, $\texttt{mid} = 3$ và sau vòng này $\texttt{right} = 2$.`,
          answer: true,
          explain: r`$\texttt{mid} = (0 + 7) // 2 = 3$, $\texttt{b[3]} = 14 > 4$, nên $\texttt{right} = 3 - 1 = 2$.`,
        },
        {
          text: r`Ở vòng 2, $\texttt{mid} = 2$.`,
          answer: false,
          explain: r`Vòng 2 có $\texttt{left} = 0$, $\texttt{right} = 2$, nên $\texttt{mid} = 2 // 2 = 1$.`,
        },
        {
          text: r`Ở vòng 3, $\texttt{left}$ và $\texttt{right}$ cùng bằng 0.`,
          answer: true,
          steps: [
            r`Vòng 2: $\texttt{b[1]} = 5 > 4$, nên $\texttt{right} = 0$; $\texttt{left}$ vẫn là 0.`,
            r`Vòng 3 bắt đầu với $\texttt{left} = \texttt{right} = 0$, nên $\texttt{mid} = 0$.`,
          ],
        },
        {
          text: r`Hàm trả về $-1$ sau 4 vòng lặp.`,
          answer: false,
          steps: [
            r`Vòng 3: $\texttt{b[0]} = 2 < 4$, nên $\texttt{left} = 1$.`,
            r`Bây giờ $\texttt{left} = 1 > \texttt{right} = 0$, vòng lặp dừng.`,
            r`Hàm trả về $-1$ sau 3 vòng lặp, không phải 4.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một bạn gọi nhầm $\texttt{tim\_nhi\_phan([8, 3, 10, 1, 6], 3)}$ trên dãy chưa sắp xếp. Hàm trả về gì?`,
      options: [r`$-1$`, r`1`, r`0`, r`2`],
      answer: 0,
      steps: [
        r`Vòng 1: $\texttt{left} = 0$, $\texttt{right} = 4$, $\texttt{mid} = 2$, phần tử giữa là 10 > 3, nên $\texttt{right} = 1$.`,
        r`Vòng 2: $\texttt{mid} = (0 + 1) // 2 = 0$, phần tử đầu là 8 > 3, nên $\texttt{right} = -1$.`,
        r`$\texttt{left} = 0 > \texttt{right} = -1$, vòng lặp dừng, hàm trả về $-1$.`,
        r`Số 3 có trong dãy (ở chỉ số 1) nhưng thuật toán bỏ sót, vì dãy chưa được sắp xếp.`,
      ],
    },
    {
      kind: "choice",
      q: r`Dãy đã sắp xếp có 1000 phần tử. Tìm kiếm nhị phân cần tối đa bao nhiêu vòng lặp?`,
      options: [r`500`, r`1000`, r`10`, r`100`],
      answer: 2,
      steps: [
        r`Số vòng tối đa là số $k$ nhỏ nhất sao cho $2^k > 1000$.`,
        r`$2^9 = 512$ chưa lớn hơn 1000, còn $2^{10} = 1024 > 1000$.`,
        r`Cần tối đa 10 vòng lặp. Tìm kiếm tuần tự trên cùng dãy có thể cần tới 1000 phép so sánh.`,
      ],
    },
    {
      kind: "short",
      q: r`Dãy đã sắp xếp có 100 phần tử. Tìm kiếm nhị phân cần tối đa bao nhiêu vòng lặp?`,
      answer: "7",
      steps: [
        r`Tìm số $k$ nhỏ nhất sao cho $2^k > 100$.`,
        r`$2^6 = 64$ chưa lớn hơn 100, còn $2^7 = 128 > 100$.`,
        r`Cần tối đa 7 vòng lặp.`,
      ],
    },
  ],
};

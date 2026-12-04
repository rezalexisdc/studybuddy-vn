// Tin học 11, chủ đề 6 (Khoa học máy tính): Kiểm thử và đánh giá chương trình.
import { code, output } from "../code.js";
const r = String.raw;

const hamLoi = `def lon_nhat(a):
    m = 0
    for x in a:
        if x > m:
            m = x
    return m`;

const chayTest = `bo_test = [
    ([3, 7, 2], 7),
    ([5], 5),
    ([4, 4, 4], 4),
    ([-5, -2, -9], -2),
]
for dau_vao, mong_doi in bo_test:
    kq = lon_nhat(dau_vao)
    if kq == mong_doi:
        print("Dung:", dau_vao)
    else:
        print("SAI:", dau_vao, kq, mong_doi)`;

export default {
  title: "Kiểm thử và đánh giá chương trình",
  goals: [
    r`Hiểu kiểm thử là chạy chương trình với các bộ dữ liệu đã biết trước kết quả, rồi so sánh.`,
    r`Chọn được bộ test gồm trường hợp thường, trường hợp biên và trường hợp đặc biệt.`,
    r`Tìm được lỗi trong một hàm nhờ test, và biết đánh giá chương trình theo tính đúng và tính hiệu quả.`,
  ],
  blocks: [
    { type: "heading", text: "Kiểm thử là gì?" },
    {
      type: "text",
      text: r`Viết xong chương trình chưa có nghĩa là chương trình đúng. Kiểm thử (testing) là chạy chương trình với những dữ liệu vào mà ta đã biết trước kết quả đúng, rồi so sánh kết quả chương trình in ra với kết quả mong đợi. Khớp thì test đạt, lệch thì chương trình có lỗi.`,
    },
    {
      type: "key",
      title: "Một test gồm hai phần",
      text: r`Dữ liệu vào (input) và kết quả mong đợi (expected output). Kết quả mong đợi phải tự tính bằng tay hoặc lấy từ đề bài, không lấy từ chính chương trình đang kiểm thử. Nhiều test gộp lại thành một bộ test.`,
    },
    { type: "heading", text: "Chọn test thế nào?" },
    {
      type: "list",
      items: [
        r`Trường hợp thường: dữ liệu bình thường như trong đề bài, ví dụ một dãy vài số dương lẫn lộn.`,
        r`Trường hợp biên: dữ liệu nằm ngay ranh giới. Ví dụ dãy chỉ có 1 phần tử, $n = 0$ hoặc $n = 1$, điểm đúng bằng mốc 8,0 trong điều kiện "từ 8,0 trở lên". Lỗi hay nằm ở biên: viết nhầm $\texttt{>}$ thành $\texttt{>=}$, nhầm $\texttt{range(1, n)}$ với $\texttt{range(1, n + 1)}$.`,
        r`Trường hợp đặc biệt: các phần tử bằng nhau, toàn số âm, số rất lớn, dãy đã sắp xếp sẵn.`,
      ],
    },
    { type: "heading", text: "Ví dụ: tìm lỗi trong một hàm" },
    {
      type: "text",
      text: r`Hàm sau được viết để trả về số lớn nhất của một danh sách số khác rỗng.`,
    },
    { type: "figure", svg: code(hamLoi), caption: "Hàm tìm số lớn nhất, có lỗi" },
    {
      type: "text",
      text: r`Ta viết một bộ test và cho máy tự so sánh. Mỗi test là một cặp (dữ liệu vào, kết quả mong đợi).`,
    },
    { type: "figure", svg: code(chayTest), caption: "Chạy cả bộ test" },
    { type: "figure", svg: output(`Dung: [3, 7, 2]
Dung: [5]
Dung: [4, 4, 4]
SAI: [-5, -2, -9] 0 -2`), caption: "Kết quả chạy" },
    {
      type: "example",
      q: r`Vì sao hàm $\texttt{lon\_nhat}$ đạt ba test đầu nhưng sai ở test cuối? Sửa thế nào?`,
      steps: [
        r`Dòng 2 gán $\texttt{m = 0}$. Với dãy có ít nhất một số dương, số lớn nhất lớn hơn 0 nên vòng lặp vẫn tìm ra nó. Ba test đầu đều đạt.`,
        r`Với $\texttt{[-5, -2, -9]}$, không số nào lớn hơn 0, nên điều kiện $\texttt{x > m}$ luôn sai và $\texttt{m}$ giữ nguyên 0.`,
        r`Hàm trả về 0, trong khi kết quả đúng là $-2$. Chính test "toàn số âm" (trường hợp đặc biệt) làm lộ lỗi.`,
        r`Sửa dòng 2 thành $\texttt{m = a[0]}$: lấy phần tử đầu làm giá trị khởi đầu. Chạy lại cả bộ test: cả 4 test đều đạt.`,
      ],
    },
    {
      type: "example",
      q: r`Đề bài: điểm từ 8,0 trở lên xếp loại Giỏi. Một bạn viết $\texttt{if d > 8:}$ cho loại Giỏi. Test nào phát hiện lỗi này?`,
      steps: [
        r`Các test thường như $d = 9{,}5$ (Giỏi) hay $d = 7$ (không Giỏi) đều cho kết quả đúng, nên không phát hiện được gì.`,
        r`Lỗi nằm đúng ở mốc 8. Test biên $d = 8$: đề bài nói là Giỏi, nhưng $\texttt{8 > 8}$ sai nên chương trình không xếp Giỏi.`,
        r`Vậy cần test $d = 8$. Sửa điều kiện thành $\texttt{if d >= 8:}$.`,
      ],
    },
    {
      type: "key",
      title: "Kiểm thử không chứng minh được chương trình đúng",
      text: r`Chương trình đạt mọi test chỉ cho biết nó đúng với những dữ liệu đã thử. Kiểm thử giúp tìm ra lỗi, không đảm bảo hết lỗi. Vì vậy bộ test càng có nhiều loại trường hợp (thường, biên, đặc biệt) thì càng đáng tin.`,
    },
    { type: "heading", text: "Đánh giá chương trình" },
    {
      type: "list",
      items: [
        r`Tính đúng: cho kết quả đúng với mọi dữ liệu hợp lệ. Kiểm tra bằng bộ test và bằng cách lập luận từng bước.`,
        r`Tính hiệu quả: chạy nhanh và dùng ít bộ nhớ khi dữ liệu lớn. Ví dụ tính $1 + 2 + \dots + n$ bằng vòng lặp cần $n$ phép cộng, còn dùng công thức $\texttt{n * (n + 1) // 2}$ chỉ cần vài phép tính. Cả hai đều đúng nhưng cách thứ hai hiệu quả hơn (xem bài Độ phức tạp thời gian).`,
        r`Dễ đọc, dễ sửa: đặt tên biến rõ nghĩa, chia thành hàm, có chú thích.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Loại lỗi", "Khi nào lộ ra", "Ví dụ"],
        rows: [
          ["Lỗi cú pháp", "Python báo ngay, chương trình không chạy", "Thiếu dấu hai chấm sau if"],
          ["Lỗi khi chạy", "Chương trình đang chạy thì dừng và báo lỗi", r`Chia cho 0, chỉ số vượt quá danh sách`],
          ["Lỗi logic", "Chương trình chạy hết nhưng ra kết quả sai", r`Gán $\texttt{m = 0}$ ở ví dụ trên`],
        ],
      },
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hàm sau cần đếm số phần tử chẵn trong danh sách. Test nào dưới đây phát hiện được lỗi của hàm?`,
      figure: code(`def dem_chan(a):
    dem = 0
    for i in range(1, len(a)):
        if a[i] % 2 == 0:
            dem += 1
    return dem`),
      options: [
        r`$\texttt{[1, 2, 3, 4]}$, mong đợi 2`,
        r`$\texttt{[7]}$, mong đợi 0`,
        r`$\texttt{[4, 6, 8]}$, mong đợi 3`,
        r`$\texttt{[]}$, mong đợi 0`,
      ],
      answer: 2,
      steps: [
        r`Dòng 3 cho $i$ chạy từ 1, nên hàm bỏ qua phần tử đầu tiên $a[0]$.`,
        r`$\texttt{[1, 2, 3, 4]}$: phần tử bị bỏ là 1 (lẻ), hàm vẫn đếm được 2 và 4, trả về 2. Test đạt, không lộ lỗi.`,
        r`$\texttt{[7]}$ và $\texttt{[]}$: hàm trả về 0, đúng như mong đợi.`,
        r`$\texttt{[4, 6, 8]}$: bỏ qua 4, chỉ đếm 6 và 8, trả về 2 khác 3. Test này lộ lỗi.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hàm $\texttt{hop\_le(t)}$ phải trả về $\texttt{True}$ khi tuổi $t$ từ 15 đến 18 (tính cả 15 và 18). Bộ giá trị nào kiểm tra tốt nhất các trường hợp biên?`,
      options: [r`14, 15, 18, 19`, r`16, 17`, r`0, 100`, r`15, 16, 17`],
      answer: 0,
      explain: r`Lỗi hay xảy ra ngay ở ranh giới, ví dụ viết nhầm $\texttt{<}$ thành $\texttt{<=}$. Bộ 14, 15, 18, 19 thử cả hai mốc, mỗi mốc với một giá trị vừa ở trong (15, 18) và một giá trị vừa ra ngoài (14, 19). Các bộ còn lại bỏ sót ít nhất một mốc.`,
    },
    {
      kind: "tf",
      q: r`Hàm sau cần tính tổng $1 + 2 + \dots + n$ (với $n = 0$ thì tổng bằng 0).`,
      figure: code(`def tong(n):
    s = 0
    for i in range(1, n):
        s = s + i
    return s`),
      statements: [
        {
          text: r`$\texttt{tong(4)}$ trả về 10.`,
          answer: false,
          steps: [
            r`$\texttt{range(1, 4)}$ cho $i = 1, 2, 3$, không có 4.`,
            r`$s = 1 + 2 + 3 = 6$. Hàm trả về 6, không phải 10. Phát biểu sai.`,
          ],
        },
        {
          text: r`Test $n = 1$ với kết quả mong đợi 1 phát hiện được lỗi của hàm.`,
          answer: true,
          explain: r`$\texttt{range(1, 1)}$ rỗng nên hàm trả về 0, khác kết quả mong đợi 1. Test lộ lỗi.`,
        },
        {
          text: r`Test $n = 0$ với kết quả mong đợi 0 phát hiện được lỗi của hàm.`,
          answer: false,
          explain: r`$\texttt{range(1, 0)}$ rỗng, hàm trả về 0, đúng bằng kết quả mong đợi. Test đạt nên không lộ lỗi.`,
        },
        {
          text: r`Sửa dòng 3 thành $\texttt{for i in range(1, n + 1):}$ thì hàm đúng.`,
          answer: true,
          explain: r`Khi đó $i$ chạy từ 1 đến $n$, đúng như đề bài. Chạy lại: $n = 0, 1, 4, 5$ cho 0, 1, 10, 15, đều đúng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Chương trình của Lan đạt cả 20 test trong bộ test của cô giáo. Kết luận nào đúng?`,
      options: [
        r`Chương trình chắc chắn đúng với mọi dữ liệu vào`,
        r`Chương trình đúng với 20 bộ dữ liệu đó, nhưng vẫn có thể còn lỗi với dữ liệu khác`,
        r`Chương trình chắc chắn chạy nhanh nhất có thể`,
        r`Không cần kiểm thử thêm khi sửa chương trình về sau`,
      ],
      answer: 1,
      explain: r`Kiểm thử chỉ cho biết chương trình đúng với những dữ liệu đã thử. Test đạt không chứng minh được chương trình hết lỗi, cũng không nói gì về tốc độ. Mỗi lần sửa chương trình nên chạy lại bộ test.`,
    },
    {
      kind: "tf",
      q: r`Các phát biểu sau nói về lỗi chương trình và đánh giá chương trình.`,
      statements: [
        {
          text: r`Thiếu dấu hai chấm sau $\texttt{if}$ là lỗi cú pháp: Python báo lỗi và chương trình không chạy.`,
          answer: true,
          explain: r`Python kiểm tra cú pháp trước khi chạy. Sai cú pháp thì báo SyntaxError, không dòng nào được chạy.`,
        },
        {
          text: r`Lỗi logic luôn làm chương trình dừng giữa chừng và hiện thông báo lỗi.`,
          answer: false,
          explain: r`Lỗi logic không làm chương trình dừng: chương trình chạy hết nhưng ra kết quả sai. Vì không có thông báo, chỉ kiểm thử mới phát hiện được.`,
        },
        {
          text: r`Phép chia $\texttt{x / y}$ khi $\texttt{y}$ bằng 0 gây lỗi khi chạy.`,
          answer: true,
          explain: r`Python dừng chương trình và báo ZeroDivisionError ngay lúc thực hiện phép chia đó.`,
        },
        {
          text: r`Hai chương trình cùng cho kết quả đúng với mọi test thì hiệu quả như nhau.`,
          answer: false,
          explain: r`Đúng như nhau chưa chắc nhanh như nhau. Ví dụ tính tổng $1 + \dots + n$ bằng vòng lặp cần $n$ phép cộng, còn bằng công thức chỉ cần vài phép tính.`,
        },
      ],
    },
  ],
};

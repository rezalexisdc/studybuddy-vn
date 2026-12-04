// Tin học 10, chủ đề 5 (chung): Kiểm thử và gỡ lỗi chương trình.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Kiểm thử và gỡ lỗi chương trình",
  goals: [
    r`Hiểu kiểm thử là chạy chương trình với các bộ dữ liệu đã biết kết quả đúng để tìm lỗi.`,
    r`Chọn được bộ kiểm thử gồm trường hợp thường, trường hợp biên và trường hợp đặc biệt.`,
    r`Gỡ lỗi: tìm vị trí lỗi bằng cách in giá trị trung gian hoặc chạy tay, rồi sửa và kiểm thử lại.`,
  ],
  blocks: [
    { type: "heading", text: "Kiểm thử" },
    {
      type: "text",
      text: r`Một bộ kiểm thử (test) gồm dữ liệu vào và kết quả mong đợi. Chạy chương trình với dữ liệu vào rồi so sánh kết quả thật với kết quả mong đợi; khác nhau là có lỗi. Kiểm thử giúp phát hiện lỗi, nhất là lỗi lôgic, nhưng không chứng minh được chương trình đúng với mọi dữ liệu.`,
    },
    {
      type: "key",
      title: "Chọn dữ liệu kiểm thử",
      text: r`Trường hợp thường: dữ liệu bình thường. Trường hợp biên: giá trị nằm đúng ở ranh giới của điều kiện (điểm đúng bằng 5, danh sách 1 phần tử, $n = 1$). Trường hợp đặc biệt: danh sách rỗng, số âm, số 0. Lỗi hay nằm ở biên, ví dụ nhầm $\texttt{>}$ với $\texttt{>=}$, hay $\texttt{range(1, n)}$ với $\texttt{range(1, n + 1)}$.`,
    },
    { type: "heading", text: "Gỡ lỗi" },
    {
      type: "list",
      items: [
        r`Xác định bộ kiểm thử cho kết quả sai.`,
        r`Thu hẹp chỗ lỗi: thêm lệnh $\texttt{print}$ in giá trị các biến ở từng bước, hoặc chạy tay từng dòng, hoặc dùng chế độ chạy từng bước của môi trường lập trình.`,
        r`Sửa lỗi, rồi chạy lại mọi bộ kiểm thử (cả những bộ đã đúng trước đó) để chắc không sinh lỗi mới.`,
      ],
    },
    {
      type: "example",
      q: r`Hàm sau đếm số học sinh đạt (điểm từ 5 trở lên). Kiểm thử với các bộ dữ liệu: $\texttt{[7, 8, 4]}$ mong đợi 2; $\texttt{[5, 5]}$ mong đợi 2; $\texttt{[]}$ mong đợi 0. Hàm có lỗi không?`,
      figure: code(`def dem_dat(diem):
    dem = 0
    for d in diem:
        if d > 5:
            dem += 1
    return dem`),
      steps: [
        r`Bộ $\texttt{[7, 8, 4]}$: 7 và 8 lớn hơn 5, kết quả 2. Đúng.`,
        r`Bộ $\texttt{[5, 5]}$ (trường hợp biên): $5 > 5$ sai nên không đếm, kết quả 0, mong đợi 2. Sai.`,
        r`Bộ rỗng: vòng lặp không chạy, kết quả 0. Đúng.`,
        r`Lỗi ở dòng 4: điểm đúng bằng 5 phải được tính là đạt. Sửa thành $\texttt{if d >= 5:}$, chạy lại cả ba bộ đều đúng.`,
        r`Nếu chỉ thử bộ thường, ta sẽ không phát hiện lỗi này. Đó là lí do phải thử trường hợp biên.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hàm $\texttt{tong\_den(n)}$ cần tính $1 + 2 + \dots + n$. Kiểm thử với $n = 4$ cho kết quả 6. Lỗi nằm ở đâu?`,
      figure: code(`def tong_den(n):
    s = 0
    for i in range(1, n):
        s += i
    return s`),
      options: [r`Dòng 2 phải là s = 1`, r`Dòng 4 phải là s = i`, r`Dòng 5 phải là return i`, r`Dòng 3 phải là range(1, n + 1)`],
      answer: 3,
      explain: r`Mong đợi $1 + 2 + 3 + 4 = 10$. $\texttt{range(1, n)}$ dừng trước $n$ nên thiếu số 4, cho 6. Sửa thành $\texttt{range(1, n + 1)}$.`,
    },
    {
      kind: "choice",
      q: r`Hàm kiểm tra "đủ tuổi lái xe máy" (từ 18 tuổi). Bộ dữ liệu nào là trường hợp biên quan trọng nhất cần thử?`,
      options: [r`Tuổi 10`, r`Tuổi 18`, r`Tuổi 40`, r`Tuổi 65`],
      answer: 1,
      explain: r`18 nằm đúng ở ranh giới của điều kiện. Nhầm $\texttt{>}$ với $\texttt{>=}$ sẽ chỉ lộ ra khi thử đúng giá trị 18.`,
    },
    {
      kind: "tf",
      q: r`Cho hàm tìm số lớn nhất sau.`,
      figure: code(`def tim_max(a):
    m = a[0]
    for i in range(1, len(a)):
        if a[i] > m:
            m = a[i]
    return m`),
      statements: [
        { text: r`$\texttt{tim\_max([3, 9, 2])}$ trả về 9.`, answer: true, explain: r`$m$ bắt đầu là 3, gặp 9 thì thành 9, gặp 2 thì giữ.` },
        { text: r`Với danh sách toàn số âm $\texttt{[-4, -1, -7]}$, hàm trả về 0.`, answer: false, explain: r`$m$ khởi tạo bằng phần tử đầu ($-4$), không phải 0, nên hàm trả về $-1$, đúng. (Nếu viết $\texttt{m = 0}$ thì mới sai với dãy âm.)` },
        { text: r`Với danh sách một phần tử $\texttt{[5]}$, hàm trả về 5.`, answer: true, explain: r`$\texttt{range(1, 1)}$ rỗng, vòng lặp không chạy, trả về $\texttt{a[0] = 5}$.` },
        { text: r`Hàm chạy được với danh sách rỗng và trả về 0.`, answer: false, explain: r`$\texttt{a[0]}$ với danh sách rỗng gây lỗi IndexError. Đây là trường hợp đặc biệt cần kiểm thử và xử lí riêng.` },
      ],
    },
  ],
};

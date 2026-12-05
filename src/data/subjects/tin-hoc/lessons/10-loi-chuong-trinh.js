// Tin học 10, chủ đề 5 (chung): Nhận biết lỗi chương trình.
import { code } from "../code.js";
const r = String.raw;

export default {
  title: "Nhận biết lỗi chương trình",
  goals: [
    r`Phân biệt ba loại lỗi: lỗi cú pháp, lỗi khi chạy (ngoại lệ) và lỗi lôgic.`,
    r`Đọc được tên một số lỗi thường gặp trong Python và biết nguyên nhân.`,
    r`Chỉ ra dòng gây lỗi trong một chương trình ngắn.`,
  ],
  blocks: [
    {
      type: "table",
      table: {
        head: ["Loại lỗi", "Khi nào phát hiện", "Ví dụ"],
        rows: [
          ["Lỗi cú pháp", "Trước khi chạy: Python không hiểu câu lệnh, không lệnh nào được chạy", "Thiếu dấu hai chấm, thiếu ngoặc, thụt lề sai (SyntaxError, IndentationError)"],
          ["Lỗi khi chạy (ngoại lệ)", "Trong lúc chạy: các lệnh trước đã chạy, đến lệnh lỗi thì dừng", "Chia cho 0, dùng biến chưa có, chỉ số vượt phạm vi, cộng xâu với số"],
          ["Lỗi lôgic", "Không có thông báo lỗi; chương trình chạy xong nhưng kết quả sai", "Chia nhầm số phần tử, dùng > thay vì >="],
        ],
      },
    },
    {
      type: "table",
      table: {
        head: ["Tên lỗi", "Nguyên nhân thường gặp"],
        rows: [
          ["SyntaxError", "Sai cú pháp: thiếu dấu hai chấm, thiếu ngoặc, thiếu nháy"],
          ["IndentationError", "Thụt lề sai hoặc thiếu thụt lề sau if, for, while, def"],
          ["NameError", "Dùng tên biến, tên hàm chưa có (gõ sai, viết hoa nhầm)"],
          ["ZeroDivisionError", "Chia cho 0"],
          ["TypeError", "Phép toán với kiểu không hợp, ví dụ cộng xâu với số"],
          ["IndexError", "Chỉ số vượt quá phạm vi danh sách, xâu"],
          ["ValueError", "Giá trị không chuyển được, ví dụ int(\"abc\")"],
        ],
      },
    },
    {
      type: "key",
      title: "Đọc thông báo lỗi",
      text: r`Thông báo lỗi của Python cho biết số dòng gây lỗi và tên lỗi ở dòng cuối. Hãy đọc từ dưới lên: tên lỗi cho biết loại lỗi, số dòng cho biết chỗ cần xem. Lỗi lôgic thì không có thông báo: phải tự kiểm tra kết quả với những bộ dữ liệu đã biết đáp án.`,
    },
    {
      type: "example",
      q: r`Chương trình sau chạy thế nào?`,
      figure: code(`print("A")
x = 10 / 0
print("B")`),
      steps: [
        r`Không có lỗi cú pháp nên chương trình bắt đầu chạy.`,
        r`Dòng 1 in A.`,
        r`Dòng 2 chia cho 0: lỗi khi chạy ZeroDivisionError, chương trình dừng.`,
        r`Dòng 3 không được chạy. Màn hình có chữ A và thông báo lỗi ở dòng 2.`,
      ],
    },
    {
      type: "example",
      q: r`Chương trình tính điểm trung bình của 3 bài sau có lỗi gì?`,
      figure: code(`diem = [8, 6, 9]
tb = sum(diem) / 2
print(tb)`),
      steps: [
        r`Chương trình chạy xong, in 11.5, không có thông báo lỗi.`,
        r`Nhưng điểm trung bình không thể lớn hơn 10: kết quả sai.`,
        r`Nguyên nhân: chia cho 2 thay vì 3. Đây là lỗi lôgic.`,
        r`Sửa: $\texttt{tb = sum(diem) / len(diem)}$, được $23 / 3 \approx 7{,}67$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chương trình sau gặp lỗi gì?`,
      figure: code(`print("A")
if 3 > 2
    print("B")`),
      options: [r`In A rồi báo lỗi ở dòng 2`, r`Lỗi cú pháp, không in gì`, r`In A và B`, r`Lỗi lôgic`],
      answer: 1,
      explain: r`Dòng 2 thiếu dấu hai chấm sau điều kiện: SyntaxError. Lỗi cú pháp được phát hiện trước khi chạy nên cả lệnh in A cũng không chạy.`,
    },
    {
      kind: "choice",
      q: r`Lệnh $\texttt{print("Diem: " + 9)}$ gây lỗi gì?`,
      options: [r`TypeError`, r`NameError`, r`IndexError`, r`Không có lỗi, in Diem: 9`],
      answer: 0,
      explain: r`Không cộng được xâu với số. Sửa: $\texttt{"Diem: " + str(9)}$ hoặc $\texttt{print("Diem:", 9)}$.`,
    },
    {
      kind: "choice",
      q: r`Với $\texttt{a = [1, 2, 3]}$, lệnh $\texttt{print(a[3])}$ gây lỗi gì?`,
      options: [r`SyntaxError`, r`ZeroDivisionError`, r`IndexError`, r`ValueError`],
      answer: 2,
      explain: r`Danh sách 3 phần tử có chỉ số 0, 1, 2. Chỉ số 3 vượt phạm vi.`,
    },
    {
      kind: "tf",
      q: r`Xét các loại lỗi chương trình.`,
      statements: [
        { text: r`Chương trình có lỗi lôgic vẫn có thể chạy hết mà không báo lỗi.`, answer: true, explain: r`Lỗi lôgic làm kết quả sai nhưng Python không phát hiện được.` },
        { text: r`$\texttt{for i in range(3):}$ rồi dòng sau $\texttt{print(i)}$ không thụt lề gây lỗi IndentationError.`, answer: true, explain: r`Thân vòng lặp phải thụt lề; thiếu thụt lề là lỗi cú pháp dạng IndentationError.` },
        { text: r`Lỗi khi chạy luôn được phát hiện trước khi lệnh đầu tiên chạy.`, answer: false, explain: r`Lỗi khi chạy chỉ xuất hiện lúc chạy tới lệnh gây lỗi; các lệnh trước đó đã chạy.` },
        { text: r`$\texttt{int("abc")}$ gây lỗi NameError.`, answer: false, explain: r`Xâu "abc" không đổi được thành số: đó là ValueError.` },
      ],
    },
  ],
};

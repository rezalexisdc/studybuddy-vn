// Tin học 10, chủ đề 5 (chung): Ngôn ngữ lập trình bậc cao và Python.
import { code, output } from "../code.js";
const r = String.raw;

export default {
  title: "Ngôn ngữ lập trình bậc cao và Python",
  goals: [
    r`Phân biệt ngôn ngữ máy, hợp ngữ và ngôn ngữ lập trình bậc cao.`,
    r`Biết vai trò của chương trình dịch: thông dịch và biên dịch.`,
    r`Làm quen với Python: chế độ gõ lệnh trực tiếp và chế độ soạn chương trình, các kiểu dữ liệu cơ bản.`,
  ],
  blocks: [
    { type: "heading", text: "Các loại ngôn ngữ lập trình" },
    {
      type: "table",
      table: {
        head: ["Loại", "Đặc điểm", "Ví dụ"],
        rows: [
          ["Ngôn ngữ máy", "Dãy bit 0 và 1, CPU hiểu và chạy trực tiếp; rất khó viết, khó đọc", "10110000 01100001"],
          ["Hợp ngữ", "Dùng từ viết tắt thay mã máy; vẫn gắn với từng loại CPU", "MOV, ADD"],
          ["Ngôn ngữ bậc cao", "Gần ngôn ngữ tự nhiên và toán học, dễ học, chạy được trên nhiều loại máy", "Python, C++, Java, Pascal"],
        ],
      },
    },
    {
      type: "key",
      title: "Chương trình dịch",
      text: r`Máy tính chỉ chạy được ngôn ngữ máy, nên chương trình viết bằng ngôn ngữ bậc cao phải được dịch. Biên dịch: dịch toàn bộ chương trình thành mã máy rồi mới chạy (C++). Thông dịch: dịch và chạy lần lượt từng lệnh (Python). Với thông dịch, chương trình chạy đến lệnh lỗi mới dừng, các lệnh trước đó vẫn đã chạy.`,
    },
    { type: "heading", text: "Làm việc với Python" },
    {
      type: "list",
      items: [
        r`Chế độ gõ lệnh trực tiếp (dấu nhắc $\texttt{>>>}$): gõ một lệnh, nhấn Enter, thấy kết quả ngay. Tiện để thử nhanh.`,
        r`Chế độ soạn thảo: viết cả chương trình vào tệp .py, lưu lại rồi chạy. Dùng cho chương trình nhiều dòng.`,
        r`Kiểu dữ liệu cơ bản: số nguyên $\texttt{int}$ (12), số thực $\texttt{float}$ (3.14, dùng dấu chấm), xâu $\texttt{str}$ ("Xin chao"), lôgic $\texttt{bool}$ (True, False). Hàm $\texttt{type()}$ cho biết kiểu của một giá trị.`,
        r`Python phân biệt chữ hoa, chữ thường ($\texttt{Print}$ là sai) và dùng thụt lề để tạo khối lệnh.`,
      ],
    },
    {
      type: "example",
      q: r`Chương trình sau in ra gì?`,
      figure: code(`print(type(12), type(3.0))
print(type("12"), type(5 > 3))
print(7 / 2, 7 // 2)`),
      steps: [
        r`12 là số nguyên, 3.0 là số thực.`,
        r`"12" đặt trong nháy nên là xâu; $\texttt{5 > 3}$ là phép so sánh, có kiểu lôgic.`,
        r`$\texttt{7 / 2}$ luôn cho số thực 3.5; $\texttt{7 // 2}$ cho phần nguyên 3.`,
        { text: r`Kết quả:`, figure: output(`<class 'int'> <class 'float'>
<class 'str'> <class 'bool'>
3.5 3`) },
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ngôn ngữ nào CPU có thể thực hiện trực tiếp mà không cần dịch?`,
      options: [r`Python`, r`Hợp ngữ`, r`Ngôn ngữ máy`, r`C++`],
      answer: 2,
      explain: r`Chỉ ngôn ngữ máy (dãy bit) là CPU hiểu trực tiếp. Hợp ngữ cần chương trình hợp dịch, ngôn ngữ bậc cao cần biên dịch hoặc thông dịch.`,
    },
    {
      kind: "choice",
      q: r`Ưu điểm chính của ngôn ngữ lập trình bậc cao so với ngôn ngữ máy là gì?`,
      options: [
        r`Dễ viết, dễ đọc, dễ sửa và không phụ thuộc vào một loại CPU cụ thể`,
        r`Máy tính hiểu trực tiếp, không cần dịch`,
        r`Chỉ dùng được các số 0 và 1`,
        r`Không bao giờ có lỗi`,
      ],
      answer: 0,
      explain: r`Ngôn ngữ bậc cao gần với ngôn ngữ con người, một chương trình chạy được trên nhiều loại máy (sau khi dịch). Đổi lại nó phải được dịch, và người viết vẫn có thể mắc lỗi.`,
    },
    {
      kind: "choice",
      q: r`Chương trình Python sau chạy thế nào?`,
      figure: code(`print("Bat dau")
Print("Loi")
print("Ket thuc")`),
      options: [
        r`Không in gì, báo lỗi ngay từ đầu`,
        r`In cả ba dòng`,
        r`In "Bat dau" và "Ket thuc", bỏ qua dòng 2`,
        r`In "Bat dau" rồi báo lỗi ở dòng 2 và dừng`,
      ],
      answer: 3,
      explain: r`Python thông dịch từng lệnh: dòng 1 chạy bình thường. $\texttt{Print}$ viết hoa không phải tên lệnh nên dòng 2 báo lỗi NameError và chương trình dừng, dòng 3 không chạy.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về Python.`,
      statements: [
        { text: r`$\texttt{type(3.14)}$ cho kiểu $\texttt{float}$.`, answer: true, explain: r`Số có phần thập phân viết bằng dấu chấm là số thực.` },
        { text: r`Viết số thực trong Python dùng dấu phẩy, ví dụ 3,14.`, answer: false, explain: r`Python dùng dấu chấm thập phân: 3.14. Dấu phẩy ngăn cách các giá trị.` },
        { text: r`Python là ngôn ngữ thông dịch.`, answer: true, explain: r`Trình thông dịch Python đọc và chạy lần lượt từng lệnh.` },
        { text: r`Chế độ gõ lệnh trực tiếp lưu chương trình lại để chạy lần sau.`, answer: false, explain: r`Chế độ gõ lệnh trực tiếp chỉ chạy ngay từng lệnh; muốn lưu phải soạn chương trình trong tệp .py.` },
      ],
    },
  ],
};

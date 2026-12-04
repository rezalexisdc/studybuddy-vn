// Tin học 11, chủ đề 4 (chung): SQL, truy vấn dữ liệu với SELECT.
import { code } from "../code.js";
const r = String.raw;

const bang = {
  head: ["MaHS", "HoTen", "Lop", "DiemTin"],
  rows: [
    ["H01", "Lê An", "11A1", "8.5"],
    ["H02", "Trần Bình", "11A2", "6.0"],
    ["H03", "Ngô Chi", "11A1", "9.0"],
    ["H04", "Phạm Dũng", "11A3", "7.5"],
    ["H05", "Vũ Hoa", "11A2", "9.5"],
    ["H06", "Đỗ Khánh", "11A1", "5.5"],
  ],
};

export default {
  title: "SQL: truy vấn dữ liệu với SELECT",
  goals: [
    r`Viết được câu truy vấn SELECT lấy các cột cần thiết từ một bảng.`,
    r`Dùng WHERE với các phép so sánh, AND, OR, NOT để lọc bản ghi.`,
    r`Sắp xếp kết quả với ORDER BY và đếm bằng COUNT; đọc được kết quả một câu truy vấn trên bảng cho trước.`,
  ],
  blocks: [
    { type: "heading", text: "Cấu trúc câu truy vấn" },
    {
      type: "figure",
      svg: code(`SELECT cột_1, cột_2, ...
FROM tên_bảng
WHERE điều_kiện
ORDER BY cột ASC | DESC;`),
      caption: "Chỉ SELECT và FROM là bắt buộc; WHERE và ORDER BY có thể bỏ",
    },
    {
      type: "list",
      items: [
        r`$\texttt{SELECT}$: các cột cần lấy. Dấu $\texttt{*}$ nghĩa là lấy tất cả các cột.`,
        r`$\texttt{FROM}$: bảng chứa dữ liệu.`,
        r`$\texttt{WHERE}$: điều kiện; chỉ bản ghi thoả mãn điều kiện mới có trong kết quả.`,
        r`$\texttt{ORDER BY}$: sắp xếp kết quả, $\texttt{ASC}$ tăng dần (mặc định), $\texttt{DESC}$ giảm dần.`,
      ],
    },
    {
      type: "key",
      title: "Viết điều kiện",
      text: r`So sánh: $\texttt{=}$, $\texttt{<>}$ (khác), $\texttt{<}$, $\texttt{>}$, $\texttt{<=}$, $\texttt{>=}$. Kết hợp: $\texttt{AND}$ (cả hai đúng), $\texttt{OR}$ (ít nhất một đúng), $\texttt{NOT}$ (phủ định). Giá trị văn bản đặt trong dấu nháy. $\texttt{BETWEEN a AND b}$ lấy cả hai đầu $a$, $b$. $\texttt{LIKE}$ so khớp mẫu, ví dụ tên bắt đầu bằng chữ N.`,
    },
    {
      type: "text",
      text: r`Hàm $\texttt{COUNT(*)}$ đếm số bản ghi trong kết quả. Ngoài ra có $\texttt{SUM}$ (tổng), $\texttt{AVG}$ (trung bình), $\texttt{MAX}$, $\texttt{MIN}$ tính trên một cột. Các ví dụ dưới đây dùng bảng HocSinh sau.`,
    },
    { type: "table", table: bang },
    {
      type: "example",
      q: r`Câu truy vấn sau trả về những gì, theo thứ tự nào?`,
      figure: code(`SELECT HoTen
FROM HocSinh
WHERE DiemTin >= 8
ORDER BY DiemTin DESC;`),
      steps: [
        r`$\texttt{FROM HocSinh}$: xét cả 6 bản ghi của bảng.`,
        r`$\texttt{WHERE DiemTin >= 8}$: giữ An (8.5), Chi (9.0), Hoa (9.5). Bình, Dũng, Khánh bị loại.`,
        r`$\texttt{ORDER BY DiemTin DESC}$: xếp điểm giảm dần: 9.5, 9.0, 8.5.`,
        r`$\texttt{SELECT HoTen}$: chỉ lấy cột họ tên.`,
        r`Kết quả 3 dòng, theo thứ tự: Vũ Hoa, Ngô Chi, Lê An.`,
      ],
    },
    {
      type: "example",
      q: r`Câu truy vấn sau trả về giá trị nào?`,
      figure: code(`SELECT COUNT(*)
FROM HocSinh
WHERE Lop = '11A1' AND DiemTin >= 6;`),
      steps: [
        r`Điều kiện thứ nhất: lớp 11A1, gồm An, Chi, Khánh.`,
        r`$\texttt{AND}$: phải thoả cả điều kiện thứ hai, điểm từ 6 trở lên.`,
        r`An (8.5) và Chi (9.0) thoả mãn; Khánh (5.5) bị loại.`,
        r`$\texttt{COUNT(*)}$ đếm được 2. Câu truy vấn trả về 2.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Với bảng HocSinh trong bài, câu truy vấn sau trả về bao nhiêu dòng?`,
      figure: code(`SELECT HoTen
FROM HocSinh
WHERE Lop = '11A2' OR DiemTin < 6;`),
      options: [r`1`, r`2`, r`3`, r`4`],
      answer: 2,
      steps: [
        r`$\texttt{OR}$: bản ghi chỉ cần thoả một trong hai điều kiện.`,
        r`Lớp 11A2: Bình, Hoa.`,
        r`Điểm nhỏ hơn 6: Khánh (5.5). Bình có 6.0, không nhỏ hơn 6, nhưng đã được chọn nhờ điều kiện lớp.`,
        r`Kết quả: Bình, Hoa, Khánh, tức 3 dòng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Câu lệnh nào lấy mọi cột của những học sinh lớp 11A3?`,
      options: [
        r`$\texttt{SELECT ALL HocSinh WHERE Lop = 11A3;}$`,
        r`$\texttt{SELECT * FROM HocSinh WHERE Lop = "11A3";}$`,
        r`$\texttt{SELECT HocSinh FROM * WHERE Lop = "11A3";}$`,
        r`$\texttt{GET * FROM HocSinh IF Lop = "11A3";}$`,
      ],
      answer: 1,
      explain: r`Dấu $\texttt{*}$ đứng sau $\texttt{SELECT}$ để lấy mọi cột, tên bảng đứng sau $\texttt{FROM}$, điều kiện đứng sau $\texttt{WHERE}$, và giá trị văn bản phải đặt trong dấu nháy.`,
    },
    {
      kind: "choice",
      q: r`Với bảng HocSinh trong bài, $\texttt{SELECT MaHS FROM HocSinh WHERE DiemTin BETWEEN 7 AND 9;}$ trả về những mã nào?`,
      options: [r`H01, H04`, r`H01, H03, H04, H05`, r`H03, H05`, r`H01, H03, H04`],
      answer: 3,
      steps: [
        r`$\texttt{BETWEEN 7 AND 9}$ lấy điểm từ 7 đến 9, tính cả 7 và 9.`,
        r`H01 (8.5) đạt, H02 (6.0) không, H03 (9.0) đạt vì lấy cả đầu 9.`,
        r`H04 (7.5) đạt, H05 (9.5) không, H06 (5.5) không.`,
        r`Kết quả: H01, H03, H04.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét bảng HocSinh trong bài và câu truy vấn $\texttt{SELECT HoTen FROM HocSinh ORDER BY DiemTin;}$`,
      statements: [
        {
          text: r`Không ghi ASC hay DESC thì kết quả được xếp theo điểm tăng dần.`,
          answer: true,
          explain: r`Mặc định của $\texttt{ORDER BY}$ là tăng dần (ASC).`,
        },
        {
          text: r`Dòng đầu tiên của kết quả là Vũ Hoa.`,
          answer: false,
          explain: r`Xếp tăng dần thì điểm thấp nhất đứng đầu: Đỗ Khánh (5.5). Vũ Hoa (9.5) đứng cuối.`,
        },
        {
          text: r`Kết quả có 6 dòng.`,
          answer: true,
          explain: r`Không có $\texttt{WHERE}$ nên mọi bản ghi đều có trong kết quả, chỉ được sắp xếp lại.`,
        },
        {
          text: r`Kết quả có hai cột là HoTen và DiemTin.`,
          answer: false,
          explain: r`$\texttt{SELECT}$ chỉ ghi HoTen nên kết quả có một cột. Cột dùng để sắp xếp không tự động xuất hiện trong kết quả.`,
        },
      ],
    },
  ],
};

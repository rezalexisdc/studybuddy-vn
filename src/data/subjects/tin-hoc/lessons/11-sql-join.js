// Tin học 11, chủ đề 4 (chung): SQL, truy vấn trên nhiều bảng.
import { code } from "../code.js";
const r = String.raw;

const thanhVien = {
  head: ["MaHS", "HoTen", "MaCLB"],
  rows: [
    ["H01", "An", "C1"],
    ["H02", "Bình", "C2"],
    ["H03", "Chi", "C1"],
    ["H04", "Dũng", "C3"],
    ["H05", "Hoa", "C1"],
  ],
};

export default {
  title: "SQL: truy vấn trên nhiều bảng",
  goals: [
    r`Hiểu vì sao cần ghép bảng: dữ liệu được tách thành nhiều bảng nối với nhau bằng khoá ngoài.`,
    r`Viết được câu truy vấn dùng JOIN ... ON để ghép hai bảng.`,
    r`Đọc được kết quả của câu truy vấn ghép bảng có WHERE.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải ghép bảng?" },
    {
      type: "text",
      text: r`Một cơ sở dữ liệu tốt không ghi lặp đi lặp lại cùng một thông tin. Thay vì ghi tên câu lạc bộ và phòng họp vào từng dòng thành viên, ta có bảng CauLacBo riêng, còn bảng ThanhVien chỉ ghi mã câu lạc bộ (khoá ngoài). Khi cần biết "bạn An sinh hoạt ở phòng nào", ta ghép hai bảng theo mã câu lạc bộ.`,
    },
    {
      type: "text",
      text: r`Bảng CauLacBo(MaCLB, TenCLB, PhongHop) có 3 bản ghi: (C1, Tin học, P201), (C2, Bóng rổ, Sân B), (C3, Tiếng Anh, P105). Bảng ThanhVien như sau, MaCLB là khoá ngoài tham chiếu đến CauLacBo.`,
    },
    { type: "table", table: thanhVien },
    {
      type: "key",
      title: "Cú pháp ghép hai bảng",
      text: r`$\texttt{SELECT ... FROM A JOIN B ON A.cot = B.cot WHERE ...;}$ Mệnh đề $\texttt{ON}$ cho biết ghép theo cột nào (thường là khoá ngoài của bảng này bằng khoá chính của bảng kia). Mỗi dòng của A được ghép với dòng của B có giá trị cột khớp nhau. Khi hai bảng có cột trùng tên, viết kèm tên bảng: $\texttt{ThanhVien.MaCLB}$.`,
    },
    {
      type: "example",
      q: r`Câu truy vấn sau trả về những gì?`,
      figure: code(`SELECT HoTen, TenCLB
FROM ThanhVien JOIN CauLacBo
  ON ThanhVien.MaCLB = CauLacBo.MaCLB
WHERE PhongHop = 'P201';`),
      steps: [
        r`Ghép: mỗi thành viên nhận thêm thông tin câu lạc bộ của mình. An, Chi, Hoa ghép với C1 (Tin học, P201); Bình với C2 (Sân B); Dũng với C3 (P105).`,
        r`$\texttt{WHERE PhongHop = 'P201'}$ giữ lại các dòng có phòng P201: An, Chi, Hoa.`,
        r`$\texttt{SELECT HoTen, TenCLB}$ lấy hai cột.`,
        r`Kết quả 3 dòng: (An, Tin học), (Chi, Tin học), (Hoa, Tin học).`,
      ],
    },
    {
      type: "example",
      q: r`Viết câu truy vấn cho biết phòng họp của bạn Dũng, rồi cho biết kết quả.`,
      figure: code(`SELECT PhongHop
FROM ThanhVien JOIN CauLacBo
  ON ThanhVien.MaCLB = CauLacBo.MaCLB
WHERE HoTen = 'Dũng';`),
      steps: [
        r`Tên học sinh ở bảng ThanhVien, phòng họp ở bảng CauLacBo: phải ghép hai bảng theo MaCLB.`,
        r`Điều kiện lọc: $\texttt{HoTen}$ bằng Dũng.`,
        r`Dũng có MaCLB là C3, ghép với câu lạc bộ C3 có phòng P105.`,
        r`Kết quả: P105.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Với dữ liệu trong bài, câu truy vấn sau trả về những tên nào?`,
      figure: code(`SELECT HoTen
FROM ThanhVien JOIN CauLacBo
  ON ThanhVien.MaCLB = CauLacBo.MaCLB
WHERE TenCLB = 'Bóng rổ'
   OR TenCLB = 'Tiếng Anh';`),
      options: [r`An, Chi, Hoa`, r`Bình`, r`Dũng`, r`Bình, Dũng`],
      answer: 3,
      steps: [
        r`Câu lạc bộ Bóng rổ có mã C2, Tiếng Anh có mã C3.`,
        r`Thành viên thuộc C2: Bình. Thuộc C3: Dũng.`,
        r`$\texttt{OR}$ lấy cả hai, kết quả: Bình, Dũng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong câu truy vấn ghép bảng ThanhVien với CauLacBo, mệnh đề ON nào đúng?`,
      options: [
        r`$\texttt{ON ThanhVien.MaCLB = CauLacBo.MaCLB}$`,
        r`$\texttt{ON ThanhVien.MaHS = CauLacBo.MaCLB}$`,
        r`$\texttt{ON ThanhVien.HoTen = CauLacBo.TenCLB}$`,
        r`$\texttt{ON MaCLB}$`,
      ],
      answer: 0,
      explain: r`Hai bảng liên kết qua MaCLB: khoá ngoài MaCLB của ThanhVien tham chiếu đến khoá chính MaCLB của CauLacBo. So mã học sinh với mã câu lạc bộ hay họ tên với tên câu lạc bộ không có ý nghĩa.`,
    },
    {
      kind: "tf",
      q: r`Xét dữ liệu trong bài.`,
      statements: [
        {
          text: r`Muốn biết tên câu lạc bộ của bạn Chi phải ghép hai bảng, vì tên câu lạc bộ chỉ có trong bảng CauLacBo.`,
          answer: true,
          explain: r`Bảng ThanhVien chỉ ghi mã C1. Tên "Tin học" nằm ở bảng CauLacBo, nên phải ghép theo MaCLB.`,
        },
        {
          text: r`Ghép hai bảng theo MaCLB (không có WHERE) cho kết quả 15 dòng.`,
          answer: false,
          steps: [
            r`Mỗi thành viên chỉ khớp với đúng một câu lạc bộ có cùng MaCLB.`,
            r`Có 5 thành viên, nên kết quả có 5 dòng.`,
            r`15 dòng là khi ghép mọi thành viên với mọi câu lạc bộ ($5 \cdot 3$) mà không có điều kiện khớp. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu đổi tên phòng của câu lạc bộ Tin học, chỉ cần sửa một bản ghi trong bảng CauLacBo.`,
          answer: true,
          explain: r`Phòng họp chỉ được ghi một lần ở bảng CauLacBo. Đó là lợi ích của việc tách bảng: không phải sửa ở từng dòng thành viên.`,
        },
        {
          text: r`Có thể thêm vào ThanhVien bản ghi (H06, Khoa, C9) dù bảng CauLacBo không có C9.`,
          answer: false,
          explain: r`MaCLB là khoá ngoài, giá trị phải có trong bảng CauLacBo. Hệ quản trị sẽ từ chối C9 để dữ liệu nhất quán.`,
        },
      ],
    },
  ],
};

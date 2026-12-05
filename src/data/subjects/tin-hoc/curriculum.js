// Lộ trình môn Tin học (Chương trình GDPT 2018), lớp 10, 11, 12.
// Chương ghi "(chung)" là phần mọi học sinh đều học; "(Khoa học máy tính)" và "(Tin học ứng dụng)"
// là phần riêng của từng định hướng. Cách viết: src/data/README.md. Ghi chú: NOTES.md.
const L = (id, title) => ({ id, title });

const g10 = [
  {
    title: "Chủ đề 1. Máy tính và xã hội tri thức (chung)",
    lessons: [
      L("10-thong-tin-du-lieu", "Thông tin, dữ liệu và xử lí thông tin"),
      L("10-don-vi-luu-tru", "Đơn vị lưu trữ dữ liệu"),
      L("10-tin-hoc-xa-hoi", "Thiết bị thông minh và vai trò của tin học với xã hội"),
      L("10-he-nhi-phan", "Hệ nhị phân và dữ liệu số nguyên"),
      L("10-logic", "Dữ liệu lôgic và các phép toán lôgic"),
      L("10-du-lieu-van-ban", "Biểu diễn văn bản: ASCII và Unicode"),
      L("10-am-thanh-hinh-anh", "Dữ liệu âm thanh và hình ảnh"),
    ],
  },
  {
    title: "Chủ đề 2. Mạng máy tính và Internet (chung)",
    lessons: [
      L("10-mang-may-tinh", "Mạng LAN, Internet, điện toán đám mây và IoT"),
      L("10-an-toan-mang", "An toàn trên không gian mạng và phần mềm độc hại"),
      L("10-tai-nguyen-internet", "Khai thác tài nguyên và dịch vụ trên Internet"),
    ],
  },
  {
    title: "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số (chung)",
    lessons: [L("10-phap-luat-so", "Ứng xử trên môi trường số và nghĩa vụ tôn trọng bản quyền")],
  },
  {
    title: "Chủ đề 4. Ứng dụng tin học: thiết kế đồ hoạ (chung)",
    lessons: [
      L("10-do-hoa", "Đồ hoạ vectơ và đồ hoạ điểm ảnh"),
      L("10-doi-tuong-do-hoa", "Đối tượng đồ hoạ, đường và văn bản trong bản vẽ vectơ"),
    ],
  },
  {
    title: "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính: lập trình Python (chung)",
    lessons: [
      L("10-ngon-ngu-lap-trinh", "Ngôn ngữ lập trình bậc cao và Python"),
      L("10-bien-gan", "Biến, lệnh gán và các phép toán"),
      L("10-vao-ra", "Lệnh vào ra và chuyển đổi kiểu dữ liệu"),
      L("10-if", "Câu lệnh rẽ nhánh if"),
      L("10-for", "Câu lệnh lặp for"),
      L("10-while", "Câu lệnh lặp while"),
      L("10-list", "Kiểu dữ liệu danh sách"),
      L("10-list-lenh", "Một số lệnh làm việc với danh sách"),
      L("10-xau", "Xâu kí tự"),
      L("10-xau-lenh", "Một số lệnh làm việc với xâu kí tự"),
      L("10-ham", "Hàm trong Python"),
      L("10-tham-so", "Tham số của hàm"),
      L("10-pham-vi-bien", "Phạm vi của biến"),
      L("10-loi-chuong-trinh", "Nhận biết lỗi chương trình"),
      L("10-kiem-thu", "Kiểm thử và gỡ lỗi chương trình"),
    ],
  },
  {
    title: "Chủ đề 6. Hướng nghiệp với tin học (chung)",
    lessons: [L("10-nghe-thiet-ke-lap-trinh", "Nghề thiết kế đồ hoạ máy tính và nghề phát triển phần mềm")],
  },
];

const g11 = [
  {
    title: "Chủ đề 1. Máy tính và xã hội tri thức (chung)",
    lessons: [
      L("11-he-dieu-hanh", "Hệ điều hành"),
      L("11-phan-mem-nguon-mo", "Phần mềm nguồn mở và phần mềm chạy trên Internet"),
      L("11-ben-trong-may-tinh", "Bên trong máy tính"),
      L("11-ket-noi-thiet-bi", "Kết nối máy tính với các thiết bị số"),
    ],
  },
  {
    title: "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin (chung)",
    lessons: [
      L("11-luu-tru-truc-tuyen", "Lưu trữ và chia sẻ tệp tin trên Internet"),
      L("11-tim-kiem-thu-dien-tu", "Tìm kiếm thông tin, thư điện tử và mạng xã hội"),
    ],
  },
  {
    title: "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số (chung)",
    lessons: [L("11-an-toan-so", "Phòng tránh lừa đảo và ứng xử văn hoá trên mạng")],
  },
  {
    title: "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu (chung)",
    lessons: [
      L("11-bai-toan-quan-li", "Bài toán quản lí và cơ sở dữ liệu"),
      L("11-he-qtcsdl", "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"),
      L("11-csdl-quan-he", "Cơ sở dữ liệu quan hệ: bảng, khoá chính, khoá ngoài"),
      L("11-sql-co-ban", "SQL: tạo bảng và cập nhật dữ liệu"),
      L("11-sql-select", "SQL: truy vấn dữ liệu với SELECT"),
      L("11-sql-join", "SQL: truy vấn trên nhiều bảng"),
      L("11-bao-mat-csdl", "Bảo mật và an toàn hệ cơ sở dữ liệu"),
    ],
  },
  {
    title: "Chủ đề 5. Hướng nghiệp với tin học (chung)",
    lessons: [L("11-nghe-quan-tri-csdl", "Nghề quản trị cơ sở dữ liệu")],
  },
  {
    track: "kh",
    title: "Chủ đề 6. Kĩ thuật lập trình (Khoa học máy tính)",
    lessons: [
      L("11-kh-mang-mot-chieu", "Dữ liệu mảng một chiều"),
      L("11-kh-mang-hai-chieu", "Dữ liệu mảng hai chiều"),
      L("11-kh-tep-van-ban", "Đọc và ghi tệp văn bản"),
      L("11-kh-tim-kiem-tuan-tu", "Thuật toán tìm kiếm tuần tự"),
      L("11-kh-tim-kiem-nhi-phan", "Thuật toán tìm kiếm nhị phân"),
      L("11-kh-sap-xep-chen", "Thuật toán sắp xếp chèn"),
      L("11-kh-sap-xep-chon", "Thuật toán sắp xếp chọn"),
      L("11-kh-sap-xep-noi-bot", "Thuật toán sắp xếp nổi bọt"),
      L("11-kh-kiem-thu-danh-gia", "Kiểm thử và đánh giá chương trình"),
      L("11-kh-do-phuc-tap", "Độ phức tạp thời gian của thuật toán"),
      L("11-kh-lam-min-dan", "Phương pháp làm mịn dần trong thiết kế chương trình"),
      L("11-kh-mo-dun", "Thiết kế chương trình theo mô đun"),
    ],
  },
  {
    track: "ud",
    title: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu (Tin học ứng dụng)",
    lessons: [
      L("11-ud-quan-tri-csdl", "Quản trị cơ sở dữ liệu trên máy tính"),
      L("11-ud-cau-truc-bang", "Xác định cấu trúc bảng và các trường khoá"),
      L("11-ud-tao-bang", "Tạo lập cơ sở dữ liệu và các bảng"),
      L("11-ud-cap-nhat", "Cập nhật và truy xuất dữ liệu các bảng"),
      L("11-ud-sao-luu", "Sao lưu và phục hồi dữ liệu"),
    ],
  },
  {
    track: "ud",
    title: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (Tin học ứng dụng)",
    lessons: [
      L("11-ud-chinh-sua-anh", "Chỉnh sửa ảnh: lớp ảnh, vùng chọn và công cụ"),
      L("11-ud-anh-dong", "Tạo ảnh động"),
      L("11-ud-lam-video", "Làm phim và biên tập video"),
    ],
  },
];

const g12 = [
  {
    title: "Chủ đề 1. Máy tính và xã hội tri thức: trí tuệ nhân tạo (chung)",
    lessons: [
      L("12-tri-tue-nhan-tao", "Làm quen với trí tuệ nhân tạo"),
      L("12-ai-ung-dung", "Trí tuệ nhân tạo trong khoa học và đời sống"),
    ],
  },
  {
    title: "Chủ đề 2. Mạng máy tính và Internet (chung)",
    lessons: [
      L("12-thiet-bi-mang", "Một số thiết bị mạng thông dụng"),
      L("12-giao-thuc-mang", "Giao thức mạng, địa chỉ IP và tên miền"),
      L("12-chia-se-tai-nguyen", "Chia sẻ tài nguyên trên mạng"),
    ],
  },
  {
    title: "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số (chung)",
    lessons: [L("12-ung-xu-mang", "Giao tiếp và ứng xử trong không gian mạng")],
  },
  {
    title: "Chủ đề 4. Tạo trang web với HTML và CSS (chung)",
    lessons: [
      L("12-html-cau-truc", "HTML và cấu trúc trang web"),
      L("12-html-van-ban", "Định dạng văn bản bằng HTML"),
      L("12-html-danh-sach-bang", "Tạo danh sách và bảng"),
      L("12-html-lien-ket", "Tạo liên kết"),
      L("12-html-da-phuong-tien", "Chèn ảnh, âm thanh, video và khung nội tuyến"),
      L("12-html-bieu-mau", "Tạo biểu mẫu"),
      L("12-css-khai-niem", "Khái niệm và vai trò của CSS"),
      L("12-css-van-ban", "Định dạng văn bản bằng CSS"),
      L("12-css-mau", "Màu chữ và màu nền"),
      L("12-css-khung", "Định dạng khung, lớp và định danh"),
      L("12-css-uu-tien", "Mức ưu tiên của bộ chọn"),
    ],
  },
  {
    title: "Chủ đề 5. Hướng nghiệp với tin học (chung)",
    lessons: [
      L("12-nghe-sua-chua-bao-tri", "Dịch vụ sửa chữa và bảo trì máy tính"),
      L("12-nghe-quan-tri", "Nhóm nghề quản trị trong ngành công nghệ thông tin"),
    ],
  },
  {
    track: "kh",
    title: "Chủ đề 6. Mạng máy tính: đường truyền và thiết kế mạng (Khoa học máy tính)",
    lessons: [
      L("12-kh-duong-truyen", "Đường truyền mạng và ứng dụng"),
      L("12-kh-thiet-ke-mang", "Sơ bộ về thiết kế mạng"),
    ],
  },
  {
    track: "kh",
    title: "Chủ đề 7. Học máy, khoa học dữ liệu và mô phỏng (Khoa học máy tính)",
    lessons: [
      L("12-kh-hoc-may", "Làm quen với học máy"),
      L("12-kh-khoa-hoc-du-lieu", "Làm quen với khoa học dữ liệu"),
      L("12-kh-trich-rut-tri-thuc", "Máy tính và việc trích rút tri thức từ dữ liệu"),
      L("12-kh-mo-phong", "Mô phỏng trong giải quyết vấn đề"),
    ],
  },
  {
    track: "ud",
    title: "Chủ đề 6. Kết nối các thiết bị số (Tin học ứng dụng)",
    lessons: [L("12-ud-ket-noi-thiet-bi", "Kết nối máy tính với thiết bị số và mạng")],
  },
  {
    track: "ud",
    title: "Chủ đề 7. Thực hành sử dụng phần mềm tạo trang web (Tin học ứng dụng)",
    lessons: [
      L("12-ud-chuan-bi-web", "Chuẩn bị xây dựng trang web"),
      L("12-ud-bo-cuc-trang", "Xây dựng phần đầu trang, thân trang và chân trang"),
      L("12-ud-dieu-huong", "Liên kết và thanh điều hướng"),
      L("12-ud-bieu-mau-xuat-ban", "Biểu mẫu trên trang web và xuất bản trang web"),
    ],
  },
];

const find = (grade, ids) => {
  const all = grade.flatMap((c) => c.lessons);
  return ids.map((id) => all.find((l) => l.id === id));
};

export default {
  // The subject page shows a switch: each student sees the common chapters plus their own orientation's.
  // The first track is the default: Tin học ứng dụng, which most schools are reported to teach.
  // Only Tin học ứng dụng tests exist so far; Khoa học máy tính students are offered them for the common parts.
  tracks: [
    { id: "ud", title: "Tin học ứng dụng" },
    { id: "kh", title: "Khoa học máy tính", testsFrom: "ud", testsNote: "Phần I và câu 1, 2 của Phần II là phần chung, bạn làm được hết. Câu 3, 4 của Phần II trong các đề này là câu Tin học ứng dụng, bạn có thể bỏ qua; phần riêng của bạn hãy ôn ở chặng “Phần riêng: Khoa học máy tính”." },
  ],
  grades: { 10: g10, 11: g11, 12: g12 },
  examPrep: {
    intro:
      "Đề thi tốt nghiệp môn Tin học làm trong 50 phút. Phần I có 24 câu trắc nghiệm (6 điểm). Phần II in 6 câu đúng sai nhưng bạn chỉ làm 4 câu (4 điểm): câu 1 và 2 là phần chung, sau đó chọn câu 3, 4 (Khoa học máy tính) hoặc câu 5, 6 (Tin học ứng dụng). Kiến thức trải từ lớp 10 đến lớp 12, nhiều nhất ở lớp 12. Đi lần lượt qua các chặng dưới đây. Lộ trình và các đề dưới đây theo định hướng bạn chọn ở trên.",
    stages: [
      {
        title: "Lớp 12, phần chung: mạng máy tính và trí tuệ nhân tạo",
        text: "Hai chủ đề này năm nào cũng có câu hỏi, và câu đúng sai phần chung thường là một tình huống về mạng: chọn thiết bị, đặt địa chỉ IP, chia sẻ máy in hay thư mục. Học kĩ vai trò của switch, router, access point, modem và cách đọc địa chỉ IP.",
        lessons: find(g12, ["12-tri-tue-nhan-tao", "12-ai-ung-dung", "12-thiet-bi-mang", "12-giao-thuc-mang", "12-chia-se-tai-nguyen", "12-ung-xu-mang"]),
      },
      {
        title: "Lớp 12, phần chung: HTML và CSS",
        text: "Đây là mảng nhiều câu nhất của lớp 12. Đề thường cho một đoạn mã HTML hoặc CSS và hỏi trang hiển thị thế nào, nên bạn cần đọc được mã chứ không chỉ thuộc tên thẻ. Chú ý bảng, biểu mẫu, bộ chọn lớp và định danh, mức ưu tiên của bộ chọn.",
        lessons: find(g12, ["12-html-cau-truc", "12-html-van-ban", "12-html-danh-sach-bang", "12-html-lien-ket", "12-html-da-phuong-tien", "12-html-bieu-mau", "12-css-khai-niem", "12-css-van-ban", "12-css-mau", "12-css-khung", "12-css-uu-tien"]),
      },
      {
        title: "Lớp 11, phần chung: cơ sở dữ liệu và SQL",
        text: "Câu đúng sai phần chung còn lại thường là một cơ sở dữ liệu nhỏ gồm hai, ba bảng: xác định khoá chính, khoá ngoài và đọc kết quả câu truy vấn SELECT. Ôn thêm hệ điều hành, phần mềm nguồn mở, lưu trữ trực tuyến và an toàn trên mạng cho các câu Phần I.",
        lessons: find(g11, ["11-bai-toan-quan-li", "11-he-qtcsdl", "11-csdl-quan-he", "11-sql-co-ban", "11-sql-select", "11-sql-join", "11-bao-mat-csdl", "11-he-dieu-hanh", "11-phan-mem-nguon-mo", "11-ben-trong-may-tinh", "11-tim-kiem-thu-dien-tu", "11-an-toan-so"]),
      },
      {
        title: "Lớp 10: Python và biểu diễn dữ liệu",
        text: "Câu hỏi Python trong đề chủ yếu là đọc một chương trình ngắn và cho biết kết quả. Hãy tập chạy tay từng dòng: biến thay đổi thế nào qua mỗi vòng lặp, hàm trả về gì. Ôn thêm hệ nhị phân, đơn vị lưu trữ, mạng và bản quyền.",
        lessons: find(g10, ["10-bien-gan", "10-if", "10-for", "10-while", "10-list", "10-list-lenh", "10-xau", "10-xau-lenh", "10-ham", "10-pham-vi-bien", "10-loi-chuong-trinh", "10-he-nhi-phan", "10-don-vi-luu-tru", "10-logic", "10-mang-may-tinh", "10-phap-luat-so"]),
      },
      {
        track: "ud",
        title: "Phần riêng: Tin học ứng dụng (câu 5, 6 của Phần II)",
        text: "Dành cho bạn học định hướng Tin học ứng dụng: thực hành tạo bảng, đặt khoá, cập nhật và truy vấn dữ liệu trong hệ quản trị cơ sở dữ liệu; dùng phần mềm để dựng một trang web hoàn chỉnh; kết nối thiết bị số; chỉnh sửa ảnh và làm video.",
        lessons: [
          ...find(g11, ["11-ud-quan-tri-csdl", "11-ud-cau-truc-bang", "11-ud-tao-bang", "11-ud-cap-nhat", "11-ud-sao-luu", "11-ud-chinh-sua-anh", "11-ud-lam-video"]),
          ...find(g12, ["12-ud-ket-noi-thiet-bi", "12-ud-chuan-bi-web", "12-ud-bo-cuc-trang", "12-ud-dieu-huong", "12-ud-bieu-mau-xuat-ban"]),
        ],
      },
      {
        track: "kh",
        title: "Phần riêng: Khoa học máy tính (câu 3, 4 của Phần II)",
        text: "Dành cho bạn học định hướng Khoa học máy tính: các thuật toán tìm kiếm và sắp xếp viết bằng Python, độ phức tạp thời gian, kiểm thử chương trình; thiết kế mạng; học máy, khoa học dữ liệu và mô phỏng. Hãy tập chạy tay thuật toán trên một dãy cụ thể và đếm số phép so sánh, số lần đổi chỗ.",
        lessons: [
          ...find(g11, ["11-kh-mang-mot-chieu", "11-kh-mang-hai-chieu", "11-kh-tim-kiem-tuan-tu", "11-kh-tim-kiem-nhi-phan", "11-kh-sap-xep-chen", "11-kh-sap-xep-chon", "11-kh-sap-xep-noi-bot", "11-kh-do-phuc-tap", "11-kh-kiem-thu-danh-gia"]),
          ...find(g12, ["12-kh-duong-truyen", "12-kh-thiet-ke-mang", "12-kh-hoc-may", "12-kh-khoa-hoc-du-lieu", "12-kh-mo-phong"]),
        ],
      },
      {
        title: "Luyện đề không tính giờ",
        text: "Làm ba đề luyện ở dưới. Sai câu nào thì xem lời giải từng bước, rồi quay lại bài học của câu đó. Với câu có mã nguồn, hãy tự chạy tay ra giấy trước khi xem lời giải.",
      },
      {
        title: "Thi thử như thật",
        text: "Sáu tuần cuối, mỗi tuần làm một đề thi thử trong đúng 50 phút. Gợi ý chia giờ: khoảng 25 phút cho 24 câu Phần I, 20 phút cho 4 câu Phần II, 5 phút soát lại. Ở Phần II, đúng cả 4 ý mới được trọn 1 điểm, nên đừng bỏ sót ý nào.",
      },
    ],
  },
};

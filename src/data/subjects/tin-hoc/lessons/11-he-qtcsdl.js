// Tin học 11, chủ đề 4 (chung): Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu.
const r = String.raw;

export default {
  title: "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu",
  goals: [
    r`Phân biệt cơ sở dữ liệu, hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu.`,
    r`Nêu được các chức năng chính của hệ quản trị cơ sở dữ liệu.`,
    r`Phân biệt hệ cơ sở dữ liệu tập trung và phân tán qua ví dụ.`,
  ],
  blocks: [
    { type: "heading", text: "Ba khái niệm hay nhầm" },
    {
      type: "table",
      table: {
        head: ["Khái niệm", "Là gì", "Ví dụ"],
        rows: [
          ["Cơ sở dữ liệu (CSDL)", "Tập hợp dữ liệu có cấu trúc, có liên quan", "Các bảng học sinh, điểm, lớp của trường"],
          ["Hệ quản trị CSDL", "Phần mềm để tạo lập, cập nhật, khai thác và bảo vệ CSDL", "MySQL, SQL Server, PostgreSQL, SQLite, Microsoft Access"],
          ["Hệ CSDL", "CSDL + hệ quản trị CSDL + phần mềm ứng dụng (và con người dùng nó)", "Hệ thống sổ điểm điện tử của trường"],
        ],
      },
    },
    {
      type: "key",
      title: "Chức năng của hệ quản trị CSDL",
      text: r`1) Định nghĩa dữ liệu: khai báo bảng, kiểu dữ liệu, khoá, ràng buộc. 2) Cập nhật và truy vấn dữ liệu: thêm, sửa, xoá, tìm kiếm. 3) Kiểm soát và bảo vệ: phân quyền người dùng, giữ ràng buộc toàn vẹn, cho nhiều người truy cập cùng lúc mà không làm hỏng dữ liệu, sao lưu và phục hồi khi có sự cố.`,
    },
    {
      type: "text",
      text: r`Người dùng thường không làm việc trực tiếp với hệ quản trị CSDL mà qua phần mềm ứng dụng: trang web sổ điểm, ứng dụng bán hàng. Phần mềm ứng dụng gửi yêu cầu (thường bằng SQL) tới hệ quản trị CSDL, nhận kết quả và hiển thị cho người dùng.`,
    },
    { type: "heading", text: "Tập trung và phân tán" },
    {
      type: "list",
      items: [
        r`Hệ CSDL tập trung: toàn bộ dữ liệu đặt ở một nơi (một máy chủ), người dùng truy cập từ xa qua mạng. Dễ quản lí, nhưng máy chủ gặp sự cố thì cả hệ thống dừng.`,
        r`Hệ CSDL phân tán: dữ liệu đặt ở nhiều máy, nhiều nơi nối mạng với nhau, người dùng vẫn thấy như một CSDL thống nhất. Chịu lỗi tốt hơn, truy cập gần nơi dùng nhanh hơn, nhưng thiết kế và quản lí phức tạp hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Trong hệ thống sổ điểm điện tử của trường, hãy chỉ ra: CSDL, hệ quản trị CSDL, phần mềm ứng dụng.`,
      steps: [
        r`CSDL: các bảng lưu học sinh, lớp, môn học, điểm.`,
        r`Hệ quản trị CSDL: phần mềm chạy trên máy chủ quản lí các bảng đó, ví dụ MySQL.`,
        r`Phần mềm ứng dụng: trang web sổ điểm mà giáo viên đăng nhập để nhập điểm, học sinh để xem điểm.`,
        r`Cả ba (cùng với người dùng) tạo thành hệ CSDL quản lí điểm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`MySQL là`,
      options: [r`một cơ sở dữ liệu điểm của trường`, r`một hệ quản trị cơ sở dữ liệu`, r`một trình duyệt web`, r`một hệ điều hành`],
      answer: 1,
      explain: r`MySQL là phần mềm hệ quản trị CSDL quan hệ, dùng để tạo và quản lí nhiều CSDL khác nhau.`,
    },
    {
      kind: "choice",
      q: r`Chức năng nào sau đây KHÔNG phải của hệ quản trị cơ sở dữ liệu?`,
      options: [
        r`Khai báo cấu trúc bảng và khoá chính`,
        r`Phân quyền cho người dùng`,
        r`Sao lưu và phục hồi dữ liệu`,
        r`Chỉnh sửa ảnh chụp của học sinh`,
      ],
      answer: 3,
      explain: r`Chỉnh sửa ảnh là việc của phần mềm xử lí ảnh. Hệ quản trị CSDL lo định nghĩa, cập nhật, truy vấn và bảo vệ dữ liệu.`,
    },
    {
      kind: "tf",
      q: r`Một chuỗi siêu thị có cửa hàng ở 20 tỉnh. Mỗi vùng có một máy chủ giữ dữ liệu bán hàng của vùng đó, các máy chủ nối mạng với nhau và trụ sở chính xem được số liệu của cả chuỗi.`,
      statements: [
        {
          text: r`Đây là hệ cơ sở dữ liệu phân tán.`,
          answer: true,
          explain: r`Dữ liệu đặt ở nhiều máy chủ ở nhiều nơi, nối mạng và được khai thác như một CSDL thống nhất.`,
        },
        {
          text: r`Nếu máy chủ một vùng gặp sự cố, các vùng khác vẫn có thể bán hàng bình thường.`,
          answer: true,
          explain: r`Mỗi vùng có máy chủ riêng nên sự cố ở một nơi không làm dừng cả hệ thống: một ưu điểm của hệ phân tán.`,
        },
        {
          text: r`Hệ phân tán luôn đơn giản hơn hệ tập trung về thiết kế và quản lí.`,
          answer: false,
          explain: r`Phải đồng bộ dữ liệu giữa nhiều nơi, xử lí khi mạng giữa các nơi bị gián đoạn, nên hệ phân tán phức tạp hơn.`,
        },
        {
          text: r`Nhân viên thu ngân phải tự viết câu lệnh SQL để ghi mỗi hoá đơn.`,
          answer: false,
          explain: r`Thu ngân dùng phần mềm bán hàng (phần mềm ứng dụng). Phần mềm tự gửi lệnh tới hệ quản trị CSDL.`,
        },
      ],
    },
  ],
};

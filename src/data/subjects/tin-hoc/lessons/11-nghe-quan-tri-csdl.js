// Tin học 11, chủ đề 5 (chung): Nghề quản trị cơ sở dữ liệu.
const r = String.raw;

export default {
  title: "Nghề quản trị cơ sở dữ liệu",
  goals: [
    r`Nêu được những công việc chính của người quản trị cơ sở dữ liệu.`,
    r`Kể được kiến thức, kĩ năng và phẩm chất cần có của nghề.`,
    r`Biết người làm nghề làm việc ở đâu và học nghề bằng con đường nào.`,
  ],
  blocks: [
    { type: "heading", text: "Người giữ kho dữ liệu" },
    {
      type: "text",
      text: r`Ngân hàng lưu số dư của hàng triệu tài khoản. Bệnh viện lưu hồ sơ bệnh án. Trang bán hàng lưu đơn hàng, kho hàng, khách hàng. Tất cả nằm trong các cơ sở dữ liệu, được quản lí bằng một hệ quản trị cơ sở dữ liệu như MySQL, PostgreSQL, SQL Server hay Oracle.
Người quản trị cơ sở dữ liệu (Database Administrator, viết tắt DBA) chịu trách nhiệm để những cơ sở dữ liệu ấy luôn chạy, chạy nhanh, đúng, an toàn và không bao giờ mất dữ liệu.`,
    },
    { type: "heading", text: "Công việc chính" },
    {
      type: "table",
      table: {
        head: ["Nhóm việc", "Cụ thể"],
        rows: [
          ["Cài đặt và nâng cấp", "Cài đặt, cấu hình hệ quản trị cơ sở dữ liệu trên máy chủ; cập nhật phiên bản và bản vá"],
          ["Tham gia thiết kế", "Cùng lập trình viên xác định bảng, khoá chính, khoá ngoài, chỉ mục sao cho dữ liệu đúng và truy vấn nhanh"],
          ["Phân quyền và bảo mật", "Tạo tài khoản, cấp cho mỗi người đúng quyền cần dùng (chỉ xem, được sửa...); theo dõi truy cập bất thường"],
          ["Sao lưu và phục hồi", "Lập lịch sao lưu định kì, cất bản sao ở nơi khác; thử phục hồi để chắc bản sao dùng được"],
          ["Theo dõi và tối ưu hiệu năng", "Theo dõi dung lượng, tốc độ; tìm câu truy vấn chạy chậm và cải thiện"],
          ["Xử lí sự cố", "Khi máy chủ hỏng, dữ liệu lỗi hay bị tấn công: khôi phục hệ thống nhanh nhất có thể"],
        ],
      },
    },
    {
      type: "text",
      text: r`Nghề này khác với những nghề gần nó. Lập trình viên viết phần mềm dùng cơ sở dữ liệu. Nhà phân tích dữ liệu khai thác dữ liệu để tìm ra thông tin, xu hướng. Người quản trị cơ sở dữ liệu lo cho chính cơ sở dữ liệu: sẵn sàng, an toàn, nhanh. Ở đơn vị nhỏ, một người có thể kiêm nhiều việc.`,
    },
    { type: "heading", text: "Kiến thức, kĩ năng, phẩm chất" },
    {
      type: "list",
      items: [
        r`Kiến thức: cơ sở dữ liệu quan hệ, ngôn ngữ SQL, ít nhất một hệ quản trị cơ sở dữ liệu; hệ điều hành máy chủ (thường là Linux hoặc Windows Server); mạng máy tính và an toàn thông tin cơ bản.`,
        r`Kĩ năng: viết và đọc câu truy vấn; viết các đoạn lệnh (script) để tự động sao lưu, theo dõi; đọc tài liệu kĩ thuật tiếng Anh; phân tích lỗi và giải quyết vấn đề.`,
        r`Phẩm chất: cẩn thận tuyệt đối (một câu lệnh xoá nhầm có thể mất dữ liệu của cả công ti); trung thực, giữ bí mật vì được tiếp cận dữ liệu nhạy cảm; bình tĩnh khi có sự cố; chịu khó tự học vì công nghệ thay đổi nhanh.`,
      ],
    },
    { type: "heading", text: "Nơi làm việc và con đường học nghề" },
    {
      type: "list",
      items: [
        r`Nơi làm việc: ngân hàng, công ti bảo hiểm, nhà mạng viễn thông, bệnh viện, cơ quan nhà nước, trường đại học, công ti thương mại điện tử, công ti phần mềm, công ti cung cấp dịch vụ điện toán đám mây.`,
        r`Ngành học: Công nghệ thông tin, Hệ thống thông tin, Khoa học máy tính, Kĩ thuật phần mềm ở bậc đại học; hoặc các ngành công nghệ thông tin ở bậc cao đẳng.`,
        r`Ở phổ thông: học tốt Toán, Tin học (đặc biệt phần cơ sở dữ liệu và SQL lớp 11) và tiếng Anh.`,
        r`Thêm vào đó: tự thực hành với hệ quản trị miễn phí như MySQL, PostgreSQL; có thể thi các chứng chỉ của hãng phần mềm để chứng minh năng lực.`,
        r`Thường bắt đầu từ vị trí lập trình viên hoặc quản trị hệ thống, tích luỹ kinh nghiệm rồi mới trở thành DBA.`,
      ],
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`DBA lo cho cơ sở dữ liệu: cài đặt, phân quyền, sao lưu và phục hồi, theo dõi hiệu năng, xử lí sự cố. Cần SQL, hệ quản trị cơ sở dữ liệu, hệ điều hành, mạng và tiếng Anh. Phẩm chất quan trọng nhất: cẩn thận và trung thực.`,
    },
    {
      type: "example",
      q: r`Một trang bán hàng trực tuyến gặp ba vấn đề trong tháng: (1) trang danh sách đơn hàng mở rất chậm; (2) một nhân viên thực tập vô tình xoá mất bảng khách hàng; (3) nhân viên bán hàng xem được cả bảng lương của công ti. Người quản trị cơ sở dữ liệu xử lí từng việc thế nào?`,
      steps: [
        r`(1) Chậm: theo dõi hiệu năng, tìm câu truy vấn lấy danh sách đơn hàng, thêm chỉ mục cho cột hay tìm kiếm hoặc viết lại truy vấn.`,
        r`(2) Mất bảng: phục hồi từ bản sao lưu gần nhất. Việc này chỉ làm được nếu trước đó đã sao lưu định kì và thử phục hồi.`,
        r`(2) và (3) đều do phân quyền chưa đúng: thực tập sinh không nên có quyền xoá bảng; nhân viên bán hàng không nên có quyền xem bảng lương.`,
        r`Sửa lại phân quyền theo nguyên tắc quyền tối thiểu: mỗi người chỉ có quyền đúng với công việc của mình.`,
        r`Kết luận: (1) tối ưu hiệu năng, (2) phục hồi từ sao lưu, (3) phân quyền lại; sau đó rà lại quyền của mọi tài khoản.`,
      ],
    },
    {
      type: "example",
      q: r`Bạn Phương thích lớp học SQL, hay tự đặt câu hỏi cho bảng dữ liệu của lớp và rất cẩn thận, ít khi làm sai. Nhưng Phương ngại đọc tiếng Anh. Phương có hợp với nghề quản trị cơ sở dữ liệu không, và cần chuẩn bị gì?`,
      steps: [
        r`Điểm hợp: thích SQL và làm việc với dữ liệu; cẩn thận, là phẩm chất quan trọng nhất của nghề.`,
        r`Điểm cần bù: tài liệu của các hệ quản trị cơ sở dữ liệu, thông báo lỗi, diễn đàn kĩ thuật phần lớn bằng tiếng Anh.`,
        r`Chuẩn bị: học tốt Toán, Tin học, rèn tiếng Anh chuyên ngành từ từ; tự cài MySQL hoặc PostgreSQL để thực hành.`,
        r`Định hướng ngành: Công nghệ thông tin hoặc Hệ thống thông tin.`,
        r`Kết luận: Phương hợp với nghề, cần rèn thêm tiếng Anh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc nào sau đây là công việc chính của người quản trị cơ sở dữ liệu?`,
      options: [
        r`Thiết kế giao diện và màu sắc cho trang web`,
        r`Lập lịch sao lưu định kì và kiểm tra khả năng phục hồi dữ liệu`,
        r`Lắp ráp, sửa chữa máy tính cho nhân viên`,
        r`Viết nội dung quảng cáo cho sản phẩm`,
      ],
      answer: 1,
      explain: r`Sao lưu và phục hồi là việc cốt lõi của DBA. Thiết kế giao diện thuộc về nhà thiết kế web, lắp ráp máy là việc của kĩ thuật viên phần cứng, viết quảng cáo là việc của bộ phận tiếp thị.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về nghề quản trị cơ sở dữ liệu.`,
      statements: [
        {
          text: r`Người quản trị cơ sở dữ liệu cần thành thạo ngôn ngữ SQL.`,
          answer: true,
          explain: r`SQL là ngôn ngữ để tạo, truy vấn và quản lí cơ sở dữ liệu quan hệ, là công cụ hằng ngày của nghề.`,
        },
        {
          text: r`Chỉ các công ti phần mềm mới cần người quản trị cơ sở dữ liệu.`,
          answer: false,
          explain: r`Ngân hàng, bệnh viện, nhà mạng, cơ quan nhà nước, công ti thương mại điện tử... đều có cơ sở dữ liệu lớn và cần người quản trị.`,
        },
        {
          text: r`Cấp cho mọi nhân viên quyền xoá dữ liệu giúp công việc nhanh hơn nên là cách làm tốt.`,
          answer: false,
          explain: r`Nguyên tắc là quyền tối thiểu: mỗi người chỉ có quyền đúng với công việc. Cấp quyền xoá tràn lan dễ dẫn đến mất dữ liệu.`,
        },
        {
          text: r`Trung thực và giữ bí mật là phẩm chất quan trọng vì người quản trị được tiếp cận dữ liệu nhạy cảm.`,
          answer: true,
          explain: r`DBA có quyền truy cập rất rộng, có thể thấy thông tin tài chính, sức khoẻ của nhiều người. Lạm dụng quyền đó là vi phạm đạo đức và pháp luật.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ba người cùng làm với dữ liệu bán hàng của một công ti. An viết ứng dụng đặt hàng. Bình phân tích dữ liệu để tìm mặt hàng bán chạy theo mùa. Chi giữ cho cơ sở dữ liệu luôn chạy, được sao lưu và phân quyền đúng. Ai là người quản trị cơ sở dữ liệu?`,
      options: [r`An`, r`Bình`, r`Cả An và Bình`, r`Chi`],
      answer: 3,
      explain: r`An là lập trình viên, Bình là nhà phân tích dữ liệu. Chi lo cho chính cơ sở dữ liệu (sẵn sàng, an toàn, sao lưu, phân quyền): đó là người quản trị cơ sở dữ liệu.`,
    },
    {
      kind: "choice",
      q: r`Học sinh lớp 11 muốn theo nghề quản trị cơ sở dữ liệu nên chuẩn bị gì là phù hợp nhất?`,
      options: [
        r`Chỉ cần học thuộc tên các hệ quản trị cơ sở dữ liệu`,
        r`Học tốt Toán, Tin học (nhất là SQL), tiếng Anh và tự thực hành với một hệ quản trị miễn phí`,
        r`Tập trung học vẽ và chỉnh sửa ảnh`,
        r`Không cần chuẩn bị gì vì nghề này chỉ học ở nơi làm việc`,
      ],
      answer: 1,
      explain: r`Nền tảng Toán, Tin học, tiếng Anh cùng việc thực hành SQL trên hệ quản trị thật như MySQL hay PostgreSQL là sự chuẩn bị đúng hướng cho các ngành Công nghệ thông tin, Hệ thống thông tin.`,
    },
  ],
};

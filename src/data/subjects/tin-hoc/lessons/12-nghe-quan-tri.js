// Tin học 12, chủ đề 5 (chung): Nhóm nghề quản trị trong ngành công nghệ thông tin.
const r = String.raw;

export default {
  title: "Nhóm nghề quản trị trong ngành công nghệ thông tin",
  goals: [
    r`Kể được ba nghề trong nhóm nghề quản trị: quản trị mạng, bảo mật hệ thống thông tin, quản trị và bảo trì hệ thống.`,
    r`Nêu được công việc chính, kĩ năng cần có và ngành học của từng nghề.`,
    r`Từ một tình huống cụ thể, nói được việc đó thuộc nghề nào.`,
  ],
  blocks: [
    { type: "heading", text: "Nhóm nghề quản trị là gì?" },
    {
      type: "text",
      text: r`Một trường học, bệnh viện hay công ti có hàng chục đến hàng nghìn máy tính nối mạng với nhau, cùng các máy chủ chứa phần mềm và dữ liệu. Tất cả hợp thành hệ thống thông tin của tổ chức đó.
Nhóm nghề quản trị không viết ra phần mềm mới. Họ giữ cho hệ thống đang có chạy thông suốt, ổn định và an toàn. Khi họ làm tốt thì không ai để ý. Khi có sự cố thì cả tổ chức phải dừng việc.`,
    },
    {
      type: "key",
      title: "Ba nghề, ba câu hỏi",
      text: r`Quản trị mạng: các máy có kết nối được với nhau và với Internet không? Bảo mật hệ thống thông tin: hệ thống và dữ liệu có an toàn trước kẻ xấu không? Quản trị và bảo trì hệ thống: máy chủ, phần mềm, tài khoản và dữ liệu có sẵn sàng cho người dùng không?`,
    },
    { type: "heading", text: "Công việc chính của từng nghề" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Quản trị mạng", "Bảo mật hệ thống thông tin", "Quản trị và bảo trì hệ thống"],
        rows: [
          ["Lo cái gì", "Đường truyền và thiết bị mạng: switch, router, điểm truy cập không dây (access point), cáp", "Sự an toàn của hệ thống và dữ liệu", "Máy chủ, hệ điều hành, phần mềm dùng chung, tài khoản người dùng, dữ liệu"],
          ["Việc hằng ngày", "Thiết kế, lắp đặt, cấu hình mạng; cấp địa chỉ IP; theo dõi tốc độ và lưu lượng; xử lí khi mất kết nối", "Tìm và vá lỗ hổng; cấu hình tường lửa; theo dõi dấu hiệu tấn công; ứng phó khi có sự cố; hướng dẫn người dùng về an toàn", "Cài đặt, cập nhật phần mềm; tạo tài khoản và phân quyền; sao lưu và khôi phục dữ liệu; theo dõi hoạt động của máy chủ"],
          ["Thành công là khi", "Mạng nhanh, ổn định, phủ đủ nơi cần", "Không bị xâm nhập, không lộ, không mất dữ liệu", "Dịch vụ luôn chạy, có sự cố thì khôi phục nhanh"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ba nghề này gắn chặt với nhau. Ở đơn vị nhỏ, một người có thể làm cả ba. Ở tổ chức lớn, mỗi nghề là một nhóm riêng và phải phối hợp: người quản trị hệ thống cài bản vá mà người làm bảo mật yêu cầu, người quản trị mạng chặn địa chỉ đang tấn công.`,
    },
    { type: "heading", text: "Kĩ năng và ngành học" },
    {
      type: "table",
      table: {
        head: ["Nghề", "Kiến thức, kĩ năng riêng", "Ngành học gần nhất"],
        rows: [
          ["Quản trị mạng", "Thiết bị mạng, giao thức mạng, địa chỉ IP; đọc sơ đồ mạng; dùng công cụ theo dõi mạng", "Mạng máy tính và truyền thông dữ liệu; Quản trị mạng máy tính (cao đẳng, trung cấp)"],
          ["Bảo mật hệ thống thông tin", "Các kiểu tấn công và cách phòng chống; mã hoá; quy định pháp luật về an toàn thông tin; hiểu cả mạng lẫn hệ thống", "An toàn thông tin"],
          ["Quản trị và bảo trì hệ thống", "Hệ điều hành máy chủ; cơ sở dữ liệu; sao lưu, khôi phục; viết các đoạn lệnh để tự động hoá việc lặp lại", "Công nghệ thông tin; Hệ thống thông tin; Kĩ thuật máy tính"],
        ],
      },
    },
    {
      type: "key",
      title: "Phẩm chất chung của cả ba nghề",
      text: r`Cẩn thận và có trách nhiệm, vì một thao tác sai có thể làm cả tổ chức ngừng việc. Trung thực và giữ bí mật, vì người quản trị có quyền truy cập rất rộng. Bình tĩnh khi có sự cố. Tự học liên tục và đọc được tài liệu tiếng Anh. Các ngành Công nghệ thông tin, Khoa học máy tính cũng là đường vào cả ba nghề.`,
    },
    {
      type: "example",
      q: r`Trong một tuần, phòng công nghệ thông tin của một bệnh viện nhận ba yêu cầu. (1) Khu nhà mới xây chưa có Wi-Fi và các máy ở đó chưa vào được phần mềm của bệnh viện. (2) Nhiều nhân viên nhận được thư điện tử giả danh ban giám đốc, yêu cầu nhập mật khẩu vào một trang lạ. (3) Máy chủ chứa hồ sơ bệnh án sắp đầy ổ đĩa và chưa có bản sao lưu của tháng này. Mỗi yêu cầu thuộc về nghề nào?`,
      steps: [
        r`Dùng ba câu hỏi: việc này là về kết nối, về an toàn trước kẻ xấu, hay về máy chủ và dữ liệu sẵn sàng?`,
        r`Yêu cầu (1): cần kéo cáp, lắp switch, điểm truy cập không dây và cấu hình để khu nhà mới nối vào mạng bệnh viện. Đây là việc về kết nối: quản trị mạng.`,
        r`Yêu cầu (2): thư giả danh để lấy mật khẩu là một kiểu tấn công lừa đảo. Cần chặn thư, cảnh báo nhân viên, kiểm tra xem tài khoản nào đã bị lộ. Đây là việc của bảo mật hệ thống thông tin.`,
        r`Yêu cầu (3): theo dõi dung lượng máy chủ và sao lưu dữ liệu là việc giữ cho dịch vụ và dữ liệu luôn sẵn sàng: quản trị và bảo trì hệ thống.`,
        r`Kết luận: (1) quản trị mạng, (2) bảo mật hệ thống thông tin, (3) quản trị và bảo trì hệ thống.`,
      ],
    },
    {
      type: "example",
      q: r`Bạn An thích tìm hiểu vì sao tài khoản mạng xã hội bị chiếm, hay đọc tin về các vụ lộ dữ liệu và thích tự thử xem mật khẩu của mình có đủ mạnh không. An nên tìm hiểu nghề nào trong nhóm, và cần chuẩn bị gì từ bây giờ?`,
      steps: [
        r`Sở thích của An xoay quanh câu hỏi "hệ thống có an toàn trước kẻ xấu không". Đó là câu hỏi của nghề bảo mật hệ thống thông tin.`,
        r`Ngành học gần nhất là An toàn thông tin. Các ngành Công nghệ thông tin, Mạng máy tính và truyền thông dữ liệu cũng dẫn đến nghề này.`,
        r`Người làm bảo mật phải hiểu cả mạng lẫn hệ thống. An nên học chắc phần mạng máy tính và lập trình trong môn Tin học, cùng Toán và tiếng Anh.`,
        r`Nghề này đòi hỏi đạo đức rất cao: chỉ kiểm tra hệ thống khi được phép. Tự ý xâm nhập hệ thống của người khác là vi phạm pháp luật, dù chỉ để thử.`,
        r`Kết luận: An hợp với nghề bảo mật hệ thống thông tin, nên định hướng ngành An toàn thông tin và rèn cả kiến thức lẫn đạo đức nghề nghiệp.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Nhóm nghề quản trị giữ cho hệ thống thông tin chạy thông suốt, ổn định, an toàn.`,
        r`Quản trị mạng lo kết nối. Bảo mật lo an toàn. Quản trị và bảo trì hệ thống lo máy chủ, phần mềm, tài khoản, sao lưu.`,
        r`Ba nghề phối hợp chặt với nhau, ở đơn vị nhỏ một người có thể làm cả ba.`,
        r`Cả ba đều cần cẩn thận, trung thực, giữ bí mật và tự học suốt đời.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trường học lắp thêm một dãy phòng học mới. Việc đi cáp, lắp switch, đặt điểm truy cập không dây và cấp địa chỉ IP cho các máy ở dãy phòng này là công việc chính của ai?`,
      options: [r`Người làm bảo mật hệ thống thông tin`, r`Người quản trị mạng`, r`Người lập trình phần mềm`, r`Người thiết kế đồ hoạ`],
      answer: 1,
      explain: r`Thiết kế, lắp đặt, cấu hình thiết bị mạng và cấp địa chỉ IP để các máy kết nối được là việc của người quản trị mạng.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây là công việc chính của người làm bảo mật hệ thống thông tin?`,
      options: [
        r`Kéo thêm cáp mạng cho phòng họp mới`,
        r`Thiết kế giao diện trang web của công ti`,
        r`Lắp thêm RAM cho máy tính của phòng kế toán`,
        r`Tìm lỗ hổng của hệ thống và theo dõi dấu hiệu tấn công để ngăn chặn kịp thời`,
      ],
      answer: 3,
      explain: r`Người làm bảo mật lo cho hệ thống và dữ liệu an toàn trước kẻ xấu: tìm và vá lỗ hổng, theo dõi dấu hiệu tấn công, ứng phó sự cố. Kéo cáp là việc về mạng, lắp RAM là sửa chữa và nâng cấp máy, thiết kế giao diện thuộc nhóm nghề khác.`,
    },
    {
      kind: "tf",
      q: r`Chị Thu là người quản trị và bảo trì hệ thống của một công ti có 200 nhân viên. Công ti có máy chủ chạy phần mềm kế toán và máy chủ lưu tệp dùng chung.`,
      statements: [
        {
          text: r`Khi có nhân viên mới, chị Thu tạo tài khoản và cấp quyền cho người đó chỉ được vào những thư mục cần cho công việc.`,
          answer: true,
          explain: r`Tạo tài khoản và phân quyền người dùng là việc hằng ngày của người quản trị hệ thống.`,
        },
        {
          text: r`Sao lưu dữ liệu của máy chủ theo lịch và thử khôi phục từ bản sao lưu là việc của chị Thu.`,
          answer: true,
          explain: r`Sao lưu và khôi phục dữ liệu là nhiệm vụ cốt lõi của quản trị và bảo trì hệ thống. Thử khôi phục giúp chắc chắn rằng bản sao lưu dùng được khi cần.`,
        },
        {
          text: r`Vì có quyền quản trị, chị Thu được phép mở đọc bảng lương của mọi người bất cứ lúc nào chị muốn.`,
          answer: false,
          explain: r`Có quyền truy cập về mặt kĩ thuật không có nghĩa là được phép xem. Người quản trị phải trung thực, giữ bí mật và chỉ truy cập dữ liệu khi công việc yêu cầu.`,
        },
        {
          text: r`Công việc chính của chị Thu là viết ra phần mềm kế toán mới cho công ti.`,
          answer: false,
          explain: r`Viết phần mềm là việc của nhóm nghề phát triển phần mềm. Người quản trị hệ thống cài đặt, cập nhật và giữ cho phần mềm đang có chạy ổn định.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Sáng thứ hai, nhân viên trong công ti vẫn vào được mạng và Internet bình thường, nhưng phần mềm quản lí bán hàng báo lỗi vì dịch vụ cơ sở dữ liệu trên máy chủ đã ngừng chạy sau lần cập nhật cuối tuần. Việc khởi động lại dịch vụ, kiểm tra bản cập nhật và khôi phục dữ liệu nếu cần thuộc về nghề nào?`,
      options: [r`Quản trị mạng`, r`Bảo mật hệ thống thông tin`, r`Quản trị và bảo trì hệ thống`, r`Sửa chữa và bảo trì máy tính cá nhân`],
      answer: 2,
      steps: [
        r`Mạng và Internet vẫn chạy bình thường, nên không phải sự cố về kết nối. Loại quản trị mạng.`,
        r`Nguyên nhân là một lần cập nhật làm dịch vụ ngừng chạy, không có dấu hiệu tấn công. Loại bảo mật.`,
        r`Sự cố nằm ở dịch vụ trên máy chủ, không phải ở máy tính cá nhân của nhân viên nào.`,
        r`Cập nhật phần mềm, theo dõi dịch vụ trên máy chủ, khôi phục dữ liệu là việc của người quản trị và bảo trì hệ thống.`,
        r`Đáp án: quản trị và bảo trì hệ thống.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Bình muốn sau này làm công việc bảo vệ hệ thống của ngân hàng trước các cuộc tấn công mạng. Ngành học nào gần nhất với mong muốn đó?`,
      options: [r`An toàn thông tin`, r`Thiết kế đồ hoạ`, r`Thương mại điện tử`, r`Truyền thông đa phương tiện`],
      answer: 0,
      explain: r`Ngành An toàn thông tin đào tạo trực tiếp về các kiểu tấn công và cách phòng chống, là đường gần nhất đến nghề bảo mật hệ thống thông tin.`,
    },
  ],
};

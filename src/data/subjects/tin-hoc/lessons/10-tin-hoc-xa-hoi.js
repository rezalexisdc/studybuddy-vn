// Tin học 10, chủ đề 1 (chung): Thiết bị thông minh và vai trò của tin học với xã hội.
const r = String.raw;

export default {
  title: "Thiết bị thông minh và vai trò của tin học với xã hội",
  goals: [
    r`Nhận biết được thiết bị thông minh và giải thích vì sao nó "thông minh".`,
    r`Kể được một số thành tựu lớn của tin học: máy tính điện tử, Internet, trí tuệ nhân tạo.`,
    r`Nêu được ví dụ về vai trò của tin học trong học tập, y tế, giao thông, kinh doanh và đời sống.`,
  ],
  blocks: [
    { type: "heading", text: "Thiết bị thông minh là gì?" },
    {
      type: "text",
      text: r`Chiếc điện thoại thông minh trong túi bạn thực chất là một máy tính nhỏ: có bộ xử lí, bộ nhớ, hệ điều hành và cài được ứng dụng. Ngày càng nhiều đồ vật quanh ta cũng được gắn bộ xử lí như thế.`,
    },
    {
      type: "key",
      title: "Dấu hiệu của thiết bị thông minh",
      text: r`Thiết bị thông minh là thiết bị điện tử có bộ xử lí và chương trình bên trong, nên tự thu nhận và xử lí dữ liệu để làm việc mà không cần người điều khiển từng bước. Thường nó còn kết nối được với thiết bị khác hoặc với Internet.`,
    },
    {
      type: "list",
      items: [
        r`Điện thoại thông minh: chụp ảnh, định vị, dịch tiếng nước ngoài, thanh toán.`,
        r`Đồng hồ thông minh: đếm bước chân, đo nhịp tim, báo tin nhắn từ điện thoại.`,
        r`Ti vi thông minh, loa thông minh: kết nối Internet, nhận lệnh bằng giọng nói.`,
        r`Camera an ninh: phát hiện có người lạ và gửi cảnh báo về điện thoại chủ nhà.`,
        r`Robot hút bụi: tự đi khắp phòng, tránh vật cản, hết pin thì tự về chỗ sạc.`,
      ],
    },
    {
      type: "text",
      text: r`Khi nhiều thiết bị như vậy được nối với nhau qua Internet để tự trao đổi dữ liệu, ta có Internet vạn vật (IoT, Internet of Things). Ví dụ một vườn rau có cảm biến đo độ ẩm đất: khi đất khô, hệ thống tự bật máy bơm tưới và báo về điện thoại của người trồng.`,
    },
    {
      type: "text",
      text: r`Ngược lại, chiếc quạt điện bật tắt bằng nút bấm, hay chiếc máy tính bỏ túi chỉ làm phép tính, không được coi là thiết bị thông minh theo nghĩa trên: chúng không tự thu thập dữ liệu và không kết nối được với thiết bị khác.`,
    },
    { type: "heading", text: "Những thành tựu lớn của tin học" },
    {
      type: "list",
      items: [
        r`Máy tính điện tử: những chiếc máy đầu tiên (giữa thế kỉ 20) to bằng cả căn phòng. Nay một chiếc điện thoại mạnh hơn chúng rất nhiều lần.`,
        r`Máy tính cá nhân: từ khoảng những năm 1980, máy tính đi vào gia đình, trường học, văn phòng.`,
        r`Internet và World Wide Web: nối các máy tính khắp thế giới, giúp mọi người tìm kiếm thông tin, trò chuyện, học và làm việc từ xa.`,
        r`Trí tuệ nhân tạo (AI): máy tính nhận dạng khuôn mặt, giọng nói, dịch ngôn ngữ, trả lời câu hỏi, gợi ý video và bài hát.`,
      ],
    },
    { type: "heading", text: "Tin học trong các lĩnh vực" },
    {
      type: "table",
      table: {
        head: ["Lĩnh vực", "Ví dụ ứng dụng"],
        rows: [
          ["Giáo dục", "Học trực tuyến, sổ liên lạc điện tử, kho bài giảng và bài tập trên mạng"],
          ["Y tế", "Hồ sơ sức khoẻ điện tử, đặt lịch khám qua ứng dụng, máy chụp cắt lớp, khám bệnh từ xa"],
          ["Giao thông", "Bản đồ chỉ đường, đặt xe qua ứng dụng, thu phí tự động không dừng"],
          ["Kinh doanh", "Mua bán trực tuyến, thanh toán bằng mã QR, ngân hàng điện tử"],
          ["Hành chính", "Dịch vụ công trực tuyến, căn cước điện tử"],
          ["Nông nghiệp", "Cảm biến đo độ ẩm, tưới tự động, truy xuất nguồn gốc nông sản"],
        ],
      },
    },
    {
      type: "key",
      title: "Xã hội tri thức",
      text: r`Trong xã hội tri thức, hiểu biết và thông tin là nguồn lực quan trọng nhất để làm ra của cải. Tin học giúp tạo ra, lưu trữ, chia sẻ tri thức nhanh và rộng hơn bao giờ hết. Đi kèm là những mặt trái cần lưu ý: lộ thông tin cá nhân, tin giả, nghiện mạng xã hội.`,
    },
    {
      type: "example",
      q: r`Nhà bạn Hoa có: (1) nồi cơm điện chỉ có một nút nấu; (2) chiếc khoá cửa mở bằng vân tay, ghi lại giờ ra vào và gửi thông báo về điện thoại bố; (3) máy tính cầm tay dùng trong giờ Toán. Thiết bị nào là thiết bị thông minh? Vì sao?`,
      steps: [
        r`Xét từng thiết bị theo dấu hiệu: có bộ xử lí chạy chương trình, tự thu nhận và xử lí dữ liệu, kết nối được với thiết bị khác.`,
        r`(1) Nồi cơm một nút: chỉ bật tắt theo nhiệt độ, không thu thập dữ liệu, không kết nối. Không phải.`,
        r`(2) Khoá vân tay: thu nhận dữ liệu (vân tay), xử lí (so khớp với vân tay đã lưu), lưu trữ giờ ra vào và truyền thông báo qua mạng. Là thiết bị thông minh.`,
        r`(3) Máy tính cầm tay: tính toán theo phím bấm, không tự thu thập dữ liệu, không kết nối mạng. Không phải.`,
        r`Kết luận: chỉ có khoá cửa vân tay là thiết bị thông minh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thiết bị nào sau đây là thiết bị thông minh?`,
      options: [
        r`Bóng đèn sợi đốt bật bằng công tắc`,
        r`Đồng hồ đeo tay đo nhịp tim và đồng bộ dữ liệu với điện thoại`,
        r`Quạt điện có ba nút chỉnh tốc độ`,
        r`Bàn là điện`,
      ],
      answer: 1,
      explain: r`Đồng hồ thông minh có bộ xử lí, tự thu nhận dữ liệu (nhịp tim), xử lí và gửi sang điện thoại. Ba thiết bị còn lại chỉ bật tắt theo tay người dùng, không xử lí dữ liệu.`,
    },
    {
      kind: "tf",
      q: r`Một trang trại nuôi bò gắn vòng cổ có cảm biến cho từng con. Vòng cổ đo nhiệt độ cơ thể, số bước đi và gửi dữ liệu qua mạng về máy chủ. Phần mềm phân tích và báo cho người chăm sóc khi một con bò có dấu hiệu ốm. Xét các phát biểu sau.`,
      statements: [
        {
          text: r`Hệ thống này là một ví dụ về Internet vạn vật (IoT).`,
          answer: true,
          explain: r`Nhiều thiết bị (vòng cổ có cảm biến) tự thu thập dữ liệu và gửi qua mạng mà không cần người thao tác: đó là IoT.`,
        },
        {
          text: r`Vòng cổ chỉ làm nhiệm vụ trang trí, mọi dữ liệu do người chăm sóc tự ghi chép.`,
          answer: false,
          explain: r`Đề bài cho biết vòng cổ tự đo và tự gửi dữ liệu. Đó chính là phần "thông minh" của hệ thống.`,
        },
        {
          text: r`Việc phần mềm phát hiện con bò có dấu hiệu ốm là hoạt động xử lí thông tin.`,
          answer: true,
          explain: r`Phần mềm dùng dữ liệu đo được để rút ra kết luận mới (có dấu hiệu ốm): đó là xử lí.`,
        },
        {
          text: r`Hệ thống này không có rủi ro gì, vì dữ liệu về bò không bao giờ có thể bị lộ hay bị sai.`,
          answer: false,
          explain: r`Mọi hệ thống nối mạng đều có rủi ro: cảm biến có thể hỏng và đo sai, dữ liệu có thể bị truy cập trái phép. Cần kiểm tra thiết bị và bảo vệ dữ liệu.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ứng dụng nào sau đây thể hiện vai trò của tin học trong lĩnh vực y tế?`,
      options: [
        r`Thu phí đường cao tốc tự động không dừng`,
        r`Thanh toán tiền hàng bằng mã QR`,
        r`Học trực tuyến qua mạng`,
        r`Đặt lịch khám bệnh và xem kết quả xét nghiệm qua ứng dụng`,
      ],
      answer: 3,
      explain: r`Đặt lịch khám và xem kết quả xét nghiệm là ứng dụng trong y tế. Thu phí không dừng thuộc giao thông, mã QR thuộc kinh doanh, học trực tuyến thuộc giáo dục.`,
    },
    {
      kind: "choice",
      q: r`Phần mềm trên điện thoại nhận ra khuôn mặt chủ máy để mở khoá. Đây là ứng dụng của thành tựu tin học nào?`,
      options: [r`Trí tuệ nhân tạo`, r`Máy in`, r`Bảng tính điện tử`, r`Thư điện tử`],
      answer: 0,
      explain: r`Nhận dạng khuôn mặt là một khả năng tiêu biểu của trí tuệ nhân tạo: máy học cách nhận ra một người từ hình ảnh.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về xã hội tri thức?`,
      options: [
        r`Chỉ người làm nghề tin học mới cần dùng máy tính`,
        r`Đất đai và sức lao động chân tay là nguồn lực quan trọng nhất`,
        r`Tri thức và thông tin là nguồn lực quan trọng nhất; tin học giúp tạo ra và chia sẻ tri thức`,
        r`Mạng Internet không còn vai trò gì`,
      ],
      answer: 2,
      explain: r`Trong xã hội tri thức, hiểu biết và thông tin là nguồn lực chính. Tin học, đặc biệt là Internet, giúp mọi người tạo ra, lưu trữ và chia sẻ tri thức.`,
    },
  ],
};

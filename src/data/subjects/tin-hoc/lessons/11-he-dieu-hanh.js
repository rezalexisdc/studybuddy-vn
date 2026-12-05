// Tin học 11, chủ đề 1 (chung): Hệ điều hành.
const r = String.raw;

export default {
  title: "Hệ điều hành",
  goals: [
    r`Nêu được hệ điều hành là gì và năm nhóm chức năng chính của nó.`,
    r`Kể được một số hệ điều hành quen thuộc và đôi nét về lịch sử của chúng.`,
    r`So sánh được hệ điều hành cho máy tính cá nhân với hệ điều hành cho thiết bị di động.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ điều hành là gì?" },
    {
      type: "text",
      text: r`Khi bạn bật máy tính hay điện thoại, chương trình đầu tiên được nạp và chạy suốt cho đến lúc tắt máy là hệ điều hành. Mọi phần mềm khác như trình duyệt, trò chơi, ứng dụng soạn thảo đều chạy "bên trên" nó.
Hệ điều hành đứng giữa người dùng, các phần mềm ứng dụng và phần cứng. Nó điều phối để phần cứng được dùng đúng cách và để người dùng ra lệnh cho máy một cách dễ dàng.`,
    },
    {
      type: "key",
      title: "Hệ điều hành (Operating System, OS)",
      text: r`Hệ điều hành là phần mềm hệ thống quản lí và điều phối phần cứng, phần mềm và dữ liệu của máy tính, đồng thời cung cấp giao diện để người dùng giao tiếp với máy. Không có hệ điều hành, máy tính thông thường không dùng được.`,
    },
    { type: "heading", text: "Năm nhóm chức năng chính" },
    {
      type: "table",
      table: {
        head: ["Chức năng", "Hệ điều hành làm gì", "Ví dụ bạn gặp hằng ngày"],
        rows: [
          ["Quản lí tệp", "Tổ chức dữ liệu thành tệp và thư mục, ghi nhớ tệp nằm ở đâu trên ổ đĩa, cho phép tạo, đổi tên, sao chép, xoá", "Mở File Explorer thấy cây thư mục; ảnh chụp tự vào thư mục Ảnh"],
          ["Quản lí bộ nhớ", "Cấp phần bộ nhớ trong (RAM) cho từng chương trình đang chạy và thu hồi khi chương trình đóng", "Mở quá nhiều thẻ trình duyệt, máy chậm vì RAM gần hết"],
          ["Quản lí thiết bị", "Điều khiển bàn phím, chuột, màn hình, máy in, loa... qua trình điều khiển (driver)", "Cắm chuột mới, máy tự nhận và dùng được ngay"],
          ["Quản lí tiến trình", "Mỗi chương trình đang chạy là một tiến trình. Hệ điều hành chia thời gian dùng bộ xử lí (CPU) cho các tiến trình để chúng chạy cùng lúc", "Vừa nghe nhạc vừa soạn bài; tắt ứng dụng bị treo bằng Task Manager"],
          ["Cung cấp giao diện", "Cho người dùng ra lệnh: giao diện đồ hoạ (cửa sổ, biểu tượng, chạm), giao diện dòng lệnh (gõ lệnh)", "Màn hình chính điện thoại; cửa sổ Command Prompt"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra hệ điều hành còn lo việc bảo vệ: mỗi người dùng có tài khoản và mật khẩu riêng, chương trình này không được tự ý đọc dữ liệu của chương trình khác.`,
    },
    { type: "heading", text: "Đôi nét lịch sử" },
    {
      type: "list",
      items: [
        r`MS-DOS (hãng Microsoft, ra đời năm 1981, dùng trên máy tính IBM PC): giao diện dòng lệnh, chỉ chạy một chương trình tại một thời điểm. Người dùng phải gõ lệnh như $\texttt{dir}$, $\texttt{copy}$.`,
        r`Windows (Microsoft, bản đầu năm 1985): đưa giao diện đồ hoạ với cửa sổ, biểu tượng, chuột đến đông đảo người dùng máy tính cá nhân. Ngày nay là hệ điều hành phổ biến nhất trên máy tính để bàn và laptop.`,
        r`macOS (hãng Apple): kế thừa hệ điều hành của máy Macintosh ra đời năm 1984. Chỉ cài chính thức trên máy tính của Apple.`,
        r`Linux (do Linus Torvalds khởi đầu năm 1991): là phần mềm nguồn mở, có nhiều bản phân phối như Ubuntu, Fedora. Chạy trên phần lớn máy chủ của Internet.`,
        r`iOS (Apple, ra mắt cùng iPhone năm 2007) và Android (do Google phát triển, dựa trên nhân Linux, điện thoại đầu tiên ra mắt năm 2008): hai hệ điều hành chính của điện thoại thông minh.`,
      ],
    },
    { type: "heading", text: "Máy tính cá nhân và thiết bị di động" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Máy tính cá nhân (Windows, macOS, Linux)", "Thiết bị di động (Android, iOS)"],
        rows: [
          ["Cách ra lệnh", "Chủ yếu bằng chuột, bàn phím", "Chủ yếu bằng chạm, vuốt, giọng nói"],
          ["Cài phần mềm", "Từ nhiều nguồn: cửa hàng ứng dụng, trang web của hãng, đĩa cài", "Chủ yếu qua kho ứng dụng (Google Play, App Store)"],
          ["Quản lí tệp", "Người dùng thấy và sắp xếp toàn bộ cây thư mục", "Mỗi ứng dụng giữ dữ liệu riêng, người dùng ít khi thấy cây thư mục đầy đủ"],
          ["Điểm được chú trọng", "Làm nhiều việc cùng lúc trên màn hình lớn, nối nhiều thiết bị ngoại vi", "Tiết kiệm pin, cảm biến (định vị, camera, con quay), luôn kết nối mạng"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Năm chức năng: quản lí tệp, bộ nhớ, thiết bị, tiến trình và cung cấp giao diện. MS-DOS dùng dòng lệnh; Windows và macOS phổ biến giao diện đồ hoạ; Linux là nguồn mở; Android và iOS dành cho thiết bị di động, ưu tiên cảm ứng và tiết kiệm pin.`,
    },
    {
      type: "example",
      q: r`Bạn Hà đang dùng laptop: mở trình duyệt với 30 thẻ, mở phần mềm vẽ, đồng thời cắm một máy in mới. Máy bắt đầu chạy chậm, phần mềm vẽ bị treo không bấm được, còn máy in thì đã in được bình thường. Chỉ ra chức năng nào của hệ điều hành liên quan đến từng hiện tượng.`,
      steps: [
        r`Máy in mới in được ngay: hệ điều hành đã nhận thiết bị và cài trình điều khiển. Đó là chức năng quản lí thiết bị.`,
        r`30 thẻ trình duyệt và phần mềm vẽ cùng cần bộ nhớ RAM. Hệ điều hành phải chia RAM cho chúng; khi RAM gần hết, máy chậm hẳn. Đó là chức năng quản lí bộ nhớ.`,
        r`Phần mềm vẽ là một tiến trình bị treo. Hà mở Task Manager (Ctrl + Shift + Esc) và kết thúc tiến trình đó, các chương trình khác vẫn chạy. Đó là chức năng quản lí tiến trình.`,
        r`Kết luận: máy in là quản lí thiết bị, máy chậm là quản lí bộ nhớ, tắt ứng dụng treo là quản lí tiến trình.`,
      ],
    },
    {
      type: "example",
      q: r`Ông của Nam chỉ quen dùng điện thoại để gọi video với cháu. Nam phân vân nên cài cho ông một máy tính bảng Android hay một laptop Windows. Dựa vào đặc điểm hệ điều hành, hãy tư vấn.`,
      steps: [
        r`Nhu cầu của ông: gọi video, xem tin, thao tác càng đơn giản càng tốt.`,
        r`Hệ điều hành di động dùng chạm và vuốt, giống chiếc điện thoại ông đã quen. Ứng dụng cài từ kho ứng dụng, ít bước.`,
        r`Laptop Windows mạnh hơn khi soạn văn bản dài hay làm nhiều việc cùng lúc, nhưng phải dùng chuột, bàn phím và tự quản lí thư mục: ông không cần những thứ này.`,
        r`Kết luận: máy tính bảng Android hợp với ông hơn. Lí do là cách giao tiếp và cách cài phần mềm của hệ điều hành di động, không phải vì nó "mạnh" hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bạn tải về một tệp bài tập và đổi tên nó, rồi chuyển vào thư mục "Tin học 11". Việc này dùng chức năng nào của hệ điều hành?`,
      options: [r`Quản lí tiến trình`, r`Quản lí tệp`, r`Quản lí thiết bị`, r`Quản lí bộ nhớ`],
      answer: 1,
      explain: r`Đổi tên, di chuyển tệp và tổ chức thư mục là chức năng quản lí tệp. Hệ điều hành ghi nhớ tệp nằm ở đâu trên ổ đĩa và có tên gì.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về hệ điều hành MS-DOS?`,
      options: [
        r`Là hệ điều hành nguồn mở do Linus Torvalds viết`,
        r`Là hệ điều hành dành cho điện thoại thông minh`,
        r`Dùng giao diện dòng lệnh: người dùng gõ lệnh để làm việc với máy`,
        r`Là hệ điều hành đầu tiên có giao diện chạm`,
      ],
      answer: 2,
      explain: r`MS-DOS của Microsoft (1981) làm việc bằng dòng lệnh, ví dụ gõ $\texttt{dir}$ để xem danh sách tệp. Linux mới là nguồn mở do Linus Torvalds khởi đầu.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về hệ điều hành.`,
      statements: [
        {
          text: r`Android được xây dựng dựa trên nhân Linux.`,
          answer: true,
          explain: r`Android do Google phát triển, phần lõi (nhân) của nó là nhân Linux.`,
        },
        {
          text: r`Khi bạn nghe nhạc trong lúc soạn văn bản, hệ điều hành chia thời gian dùng CPU cho hai tiến trình này.`,
          answer: true,
          explain: r`Mỗi chương trình đang chạy là một tiến trình. Hệ điều hành chuyển CPU qua lại giữa các tiến trình rất nhanh (và dùng nhiều lõi nếu có), nên ta thấy chúng chạy cùng lúc.`,
        },
        {
          text: r`macOS có thể cài chính thức trên mọi laptop của bất kì hãng nào.`,
          answer: false,
          explain: r`Apple chỉ cho phép cài macOS trên máy tính của chính Apple.`,
        },
        {
          text: r`Hệ điều hành chỉ cần khi máy tính có kết nối Internet.`,
          answer: false,
          explain: r`Hệ điều hành cần cho mọi hoạt động của máy: quản lí tệp, bộ nhớ, thiết bị... dù có mạng hay không.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào sau đây là của hệ điều hành cho thiết bị di động hơn là cho máy tính cá nhân?`,
      options: [
        r`Chú trọng tiết kiệm pin và dùng nhiều cảm biến như định vị, con quay`,
        r`Chú trọng cho người dùng xem và sắp xếp toàn bộ cây thư mục`,
        r`Chủ yếu điều khiển bằng chuột và bàn phím`,
        r`Thường cài phần mềm bằng đĩa cài`,
      ],
      answer: 0,
      explain: r`Điện thoại, máy tính bảng chạy bằng pin và có nhiều cảm biến, nên hệ điều hành di động được thiết kế để tiết kiệm pin và khai thác cảm biến. Ba đặc điểm còn lại thuộc về máy tính cá nhân.`,
    },
    {
      kind: "choice",
      q: r`Cắm một chiếc loa USB vào máy tính, nhưng máy không phát ra tiếng qua loa đó. Mở phần quản lí thiết bị thấy chiếc loa có dấu chấm than màu vàng. Nên làm gì trước tiên?`,
      options: [
        r`Cài lại toàn bộ hệ điều hành`,
        r`Đóng bớt các tiến trình đang chạy`,
        r`Xoá bớt tệp trên ổ đĩa`,
        r`Cài hoặc cập nhật trình điều khiển (driver) cho loa`,
      ],
      answer: 3,
      explain: r`Dấu chấm than vàng trong Device Manager cho biết thiết bị chưa có hoặc đang lỗi trình điều khiển. Hệ điều hành điều khiển thiết bị qua driver, nên cần cài hoặc cập nhật driver trước khi nghĩ đến cách khác.`,
    },
  ],
};

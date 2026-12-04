// Tin học 10, chủ đề 2 (chung): Mạng LAN, Internet, điện toán đám mây và IoT.
const r = String.raw;

export default {
  title: "Mạng LAN, Internet, điện toán đám mây và IoT",
  goals: [
    r`Phân biệt được mạng cục bộ (LAN) với Internet.`,
    r`Biết điện toán đám mây là gì và nhận ra ba kiểu dịch vụ: lưu trữ, phần mềm, hạ tầng.`,
    r`Nói được Internet vạn vật (IoT) là gì và kể được một số ứng dụng trong đời sống.`,
  ],
  blocks: [
    { type: "heading", text: "Mạng máy tính là gì?" },
    {
      type: "text",
      text: r`Khi hai hay nhiều máy tính được nối với nhau để trao đổi dữ liệu, ta có một mạng máy tính. Nhờ có mạng, nhiều người dùng chung được một máy in, một thư mục, một đường truyền Internet, và gửi được tin nhắn, tệp cho nhau.
Thiết bị trong mạng không chỉ là máy tính: điện thoại, máy in, camera, ti vi thông minh đều có thể tham gia mạng.`,
    },
    { type: "heading", text: "Mạng LAN và Internet" },
    {
      type: "key",
      title: "Mạng cục bộ (LAN)",
      text: r`LAN (Local Area Network) là mạng nối các thiết bị trong một phạm vi nhỏ: một ngôi nhà, một phòng máy, một toà nhà, một trường học. Mạng LAN thường do một gia đình hay một tổ chức tự lắp đặt và quản lí.`,
    },
    {
      type: "key",
      title: "Internet",
      text: r`Internet là mạng toàn cầu, nối hàng triệu mạng nhỏ hơn (trong đó có rất nhiều mạng LAN) lại với nhau. Không tổ chức nào sở hữu toàn bộ Internet. Muốn vào Internet, gia đình hay trường học phải đăng kí với một nhà cung cấp dịch vụ Internet, gọi tắt là ISP.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Mạng LAN", "Internet"],
        rows: [
          ["Phạm vi", "Nhỏ: nhà, phòng máy, toà nhà, trường", "Toàn cầu"],
          ["Ai quản lí", "Một gia đình hoặc một tổ chức", "Không ai sở hữu toàn bộ; mỗi phần do một đơn vị quản lí"],
          ["Số thiết bị", "Vài chiếc đến vài trăm, vài nghìn chiếc", "Hàng tỉ thiết bị"],
          ["Cần đăng kí với ISP?", "Không, tự nối là dùng được trong nội bộ", "Có"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ví dụ: ở nhà bạn, điện thoại, máy tính xách tay và máy in cùng bắt sóng Wi-Fi của một bộ định tuyến. Chúng tạo thành một mạng LAN. Khi bạn in một tệp từ điện thoại ra máy in trong nhà, dữ liệu chỉ đi trong mạng LAN. Khi bạn xem video trên mạng, dữ liệu đi từ máy chủ ở rất xa, qua Internet, rồi qua mạng LAN đến điện thoại của bạn.`,
    },
    { type: "heading", text: "Điện toán đám mây" },
    {
      type: "text",
      text: r`Trước đây, muốn lưu tệp thì cần ổ cứng của mình, muốn soạn văn bản thì cần cài phần mềm vào máy mình. Ngày nay nhiều công ty có những trung tâm dữ liệu rất lớn và cho người dùng thuê lại qua Internet. Người dùng không cần biết máy chủ đặt ở đâu, chỉ cần có mạng là dùng được. Cách dùng tài nguyên như vậy gọi là điện toán đám mây.`,
    },
    {
      type: "key",
      title: "Điện toán đám mây",
      text: r`Điện toán đám mây là việc cung cấp tài nguyên máy tính (nơi lưu trữ, phần mềm, máy chủ, sức tính toán) qua Internet, theo nhu cầu. Người dùng dùng bao nhiêu thì trả bấy nhiêu, hoặc dùng miễn phí trong một giới hạn.`,
    },
    {
      type: "table",
      table: {
        head: ["Kiểu dịch vụ", "Người dùng nhận được gì", "Ví dụ"],
        rows: [
          ["Lưu trữ", "Chỗ để cất tệp trên máy chủ, mở được từ nhiều thiết bị", "Google Drive, OneDrive, iCloud"],
          ["Phần mềm", "Phần mềm chạy ngay trên trình duyệt, không cần cài vào máy", "Google Docs, Microsoft 365 bản web, Canva"],
          ["Hạ tầng", "Máy chủ ảo, mạng, ổ đĩa để tự cài và chạy hệ thống của mình", "Công ty thuê máy chủ ảo để chạy trang web bán hàng"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Ưu điểm: dùng được ở mọi nơi có Internet, không lo hỏng máy là mất tệp, không cần mua máy chủ đắt tiền, dễ làm việc nhóm trên cùng một tệp.`,
        r`Hạn chế: mất mạng thì khó dùng; dữ liệu nằm ở máy chủ của người khác nên phải giữ tài khoản cẩn thận; dùng nhiều thì phải trả phí.`,
      ],
    },
    { type: "heading", text: "Internet vạn vật (IoT)" },
    {
      type: "text",
      text: r`Ngày càng nhiều đồ vật được gắn cảm biến và có kết nối mạng: bóng đèn, ổ cắm, camera, đồng hồ đeo tay, máy bơm nước. Chúng tự thu thập dữ liệu, gửi qua Internet và có thể tự làm việc mà không cần người bấm nút.`,
    },
    {
      type: "key",
      title: "IoT (Internet of Things)",
      text: r`Internet vạn vật là mạng của các đồ vật có gắn cảm biến, bộ xử lí và kết nối Internet. Các đồ vật này tự thu thập và trao đổi dữ liệu với nhau, với máy chủ, để theo dõi hoặc điều khiển mà con người ít phải can thiệp.`,
    },
    {
      type: "list",
      items: [
        r`Nhà thông minh: đèn, điều hoà, khoá cửa bật tắt từ xa bằng điện thoại; camera báo khi có người lạ.`,
        r`Nông nghiệp: cảm biến đo độ ẩm đất, đất khô thì máy bơm tự tưới; người chủ xem số liệu trên điện thoại.`,
        r`Sức khoẻ: đồng hồ thông minh đo nhịp tim, đếm bước chân, gửi số liệu lên ứng dụng.`,
        r`Giao thông: thu phí không dừng đọc thẻ dán trên xe ô tô; xe buýt gửi vị trí để ứng dụng báo giờ xe đến.`,
      ],
    },
    {
      type: "example",
      q: r`Trang trại rau của chú Hùng có 20 cảm biến đo độ ẩm đất. Mỗi 10 phút, cảm biến gửi số đo qua Wi-Fi về một bộ điều khiển trong nhà kho. Bộ điều khiển gửi số liệu lên một dịch vụ lưu trữ trực tuyến để chú xem trên điện thoại khi đi xa. Khi đất khô, máy bơm tự bật. Hãy chỉ ra trong câu chuyện này đâu là LAN, đâu là Internet, đâu là điện toán đám mây, đâu là IoT.`,
      steps: [
        r`Cảm biến, bộ điều khiển và máy bơm nối với nhau qua Wi-Fi trong phạm vi trang trại: đó là một mạng LAN.`,
        r`Số liệu đi từ trang trại đến máy chủ ở nơi khác, rồi đến điện thoại của chú Hùng khi chú ở xa: dữ liệu đi qua Internet.`,
        r`Số liệu được cất trên máy chủ của một dịch vụ trực tuyến, chú không phải tự mua máy chủ: đó là dịch vụ lưu trữ đám mây.`,
        r`Cảm biến tự đo, tự gửi số liệu và máy bơm tự bật mà không cần người bấm: đó là một ứng dụng IoT trong nông nghiệp.`,
        r`Kết luận: một hệ thống có thể dùng cùng lúc cả bốn khái niệm, chúng không loại trừ nhau.`,
      ],
    },
    {
      type: "example",
      q: r`Lớp 10A cần cùng soạn một bản báo cáo. Bạn Mai đề xuất: mỗi bạn soạn trong phần mềm trên máy mình rồi chép bằng USB cho nhau. Bạn Tuấn đề xuất: dùng Google Docs. Cách của Tuấn dùng kiểu dịch vụ đám mây nào và có lợi gì?`,
      steps: [
        r`Google Docs chạy ngay trên trình duyệt, không cần cài vào máy. Đây là dịch vụ phần mềm trên đám mây.`,
        r`Tệp nằm trên máy chủ, nên mọi bạn mở cùng một bản, sửa cùng lúc và thấy ngay phần sửa của nhau.`,
        r`Với cách của Mai, mỗi lần chép qua USB lại sinh ra một bản mới, dễ nhầm bản cũ với bản mới.`,
        r`Kết luận: cách của Tuấn dùng dịch vụ phần mềm đám mây, giúp làm việc nhóm dễ hơn. Đổi lại, cả nhóm cần có Internet.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phòng thực hành Tin học có 40 máy tính nối với nhau để dùng chung một máy in và một thư mục bài tập. Mạng này thuộc loại nào?`,
      options: [r`Internet`, r`Mạng LAN`, r`Mạng IoT`, r`Dịch vụ đám mây`],
      answer: 1,
      explain: r`Các máy nằm trong một phòng, do nhà trường lắp và quản lí, nối với nhau để dùng chung tài nguyên: đó là mạng cục bộ (LAN).`,
    },
    {
      kind: "choice",
      q: r`Bạn An mở trình duyệt, vào một trang web và vẽ sơ đồ tư duy ngay trên đó, không cài thêm gì vào máy. Bản vẽ được lưu trên máy chủ của trang web. An đang dùng kiểu dịch vụ đám mây nào là chính?`,
      options: [r`Dịch vụ hạ tầng`, r`Dịch vụ IoT`, r`Dịch vụ phần mềm`, r`Không phải dịch vụ đám mây`],
      answer: 2,
      explain: r`Phần mềm vẽ chạy trên máy chủ, An chỉ dùng qua trình duyệt: đó là dịch vụ phần mềm. Dịch vụ hạ tầng là thuê máy chủ ảo để tự cài hệ thống, dành cho công ty hay người làm kĩ thuật.`,
    },
    {
      kind: "choice",
      q: r`Ví dụ nào sau đây là một ứng dụng của Internet vạn vật (IoT)?`,
      options: [
        r`Học sinh gửi bài tập cho thầy giáo qua thư điện tử`,
        r`Hai máy tính trong phòng chép tệp cho nhau qua mạng LAN`,
        r`Bạn Lan xem phim trực tuyến trên ti vi`,
        r`Thùng rác ở công viên có cảm biến, đầy thì tự gửi thông báo cho đội thu gom`,
      ],
      answer: 3,
      explain: r`Thùng rác là một đồ vật có cảm biến, tự đo và tự gửi dữ liệu qua mạng mà không cần người bấm: đó là IoT. Ba phương án kia đều do con người trực tiếp thao tác trên máy tính, ti vi.`,
    },
    {
      kind: "tf",
      q: r`Nhà bạn Hoa có một bộ định tuyến Wi-Fi nối Internet. Máy tính xách tay, hai điện thoại và một camera an ninh cùng bắt Wi-Fi này. Camera tự quay khi có chuyển động và gửi đoạn video lên kho lưu trữ trực tuyến của hãng camera. Bố Hoa đi công tác vẫn xem được video trên điện thoại.`,
      statements: [
        {
          text: r`Máy tính, hai điện thoại và camera trong nhà Hoa tạo thành một mạng LAN.`,
          answer: true,
          explain: r`Các thiết bị nằm trong một ngôi nhà, cùng nối với một bộ định tuyến, do gia đình quản lí: đó là mạng cục bộ.`,
        },
        {
          text: r`Camera tự quay và tự gửi video khi có chuyển động là một ví dụ của IoT.`,
          answer: true,
          explain: r`Camera là đồ vật có cảm biến và kết nối mạng, tự thu thập và gửi dữ liệu mà không cần người điều khiển.`,
        },
        {
          text: r`Nếu mất kết nối Internet thì bố Hoa ở xa vẫn xem được video mới quay.`,
          answer: false,
          explain: r`Video mới phải đi qua Internet để lên kho lưu trữ trực tuyến và đến điện thoại của bố. Mất Internet thì video không đi ra khỏi nhà được.`,
        },
        {
          text: r`Vì video được lưu trên máy chủ của hãng, gia đình Hoa không cần giữ kĩ mật khẩu tài khoản camera.`,
          answer: false,
          explain: r`Ngược lại: ai có mật khẩu là xem được video trong nhà. Dữ liệu trên đám mây càng cần bảo vệ tài khoản cẩn thận.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào sau đây đúng về Internet?`,
      options: [
        r`Là mạng toàn cầu nối rất nhiều mạng nhỏ hơn, không tổ chức nào sở hữu toàn bộ`,
        r`Là mạng do một công ty duy nhất xây dựng và quản lí`,
        r`Là tên gọi khác của mạng Wi-Fi trong nhà`,
        r`Chỉ gồm máy tính, không có điện thoại hay đồ vật nào khác`,
      ],
      answer: 0,
      explain: r`Internet là "mạng của các mạng", trải khắp thế giới. Wi-Fi chỉ là một cách nối không dây, thường dùng trong mạng LAN. Điện thoại và đồ vật IoT đều có thể vào Internet.`,
    },
  ],
};

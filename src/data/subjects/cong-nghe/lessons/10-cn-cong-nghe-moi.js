// Công nghệ 10 (Công nghiệp), chương 1: Một số công nghệ mới (nano, CAD/CAM/CAE, in 3D, năng lượng tái tạo, IoT, robot thông minh, AI).
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Một số công nghệ mới",
  goals: [
    r`Nêu được bản chất và ứng dụng của một số công nghệ mới: nano, CAD/CAM/CAE, in 3D, năng lượng tái tạo, Internet vạn vật, robot thông minh, trí tuệ nhân tạo.`,
    r`Nhận ra được công nghệ mới nào đang được dùng trong một sản phẩm hay tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Công nghệ mới là gì?" },
    {
      type: "text",
      text: r`Công nghệ mới là những công nghệ ra đời và phát triển mạnh gần đây, tạo ra thay đổi lớn trong sản xuất và đời sống. Nhiều công nghệ trong bài này là nền tảng của cuộc cách mạng công nghiệp lần thứ tư.`,
    },

    { type: "heading", text: "1. Công nghệ nano" },
    {
      type: "text",
      text: r`Công nghệ nano làm việc với vật chất ở kích thước nanomet: $1\ \mathrm{nm} = 10^{-9}\ \mathrm{m}$, tức một phần tỉ mét. Ở cỡ khoảng 1 đến 100 nm, vật liệu có những tính chất khác hẳn khi ở dạng khối lớn: bền hơn, nhẹ hơn, dẫn điện tốt hơn hoặc có thêm tính năng mới. Ứng dụng: vật liệu siêu bền, nhẹ; vải chống thấm, chống bám bẩn; linh kiện điện tử rất nhỏ; thuốc đưa đến đúng chỗ cần chữa trong cơ thể.`,
    },

    { type: "heading", text: "2. CAD/CAM/CAE" },
    {
      type: "list",
      items: [
        r`CAD (thiết kế có máy tính hỗ trợ): vẽ bản vẽ và dựng mô hình 3D của sản phẩm trên máy tính.`,
        r`CAE (kĩ thuật có máy tính hỗ trợ): phân tích, mô phỏng mô hình trên máy tính, ví dụ tính độ bền, độ biến dạng, dòng chảy, nhiệt, trước khi làm thật.`,
        r`CAM (sản xuất có máy tính hỗ trợ): máy tính tạo chương trình điều khiển máy công cụ CNC để gia công chi tiết theo đúng mô hình.`,
      ],
    },
    {
      type: "text",
      text: r`Ba công nghệ nối thành một dòng: thiết kế, kiểm tra, rồi sản xuất mà không cần vẽ tay hay làm thử nhiều lần. Nhờ đó rút ngắn thời gian và giảm chi phí đưa sản phẩm ra thị trường.`,
    },

    { type: "heading", text: "3. Công nghệ in 3D" },
    {
      type: "text",
      text: r`Máy in 3D tạo vật thể từ mô hình 3D bằng cách đắp vật liệu từng lớp mỏng chồng lên nhau. Cách này ngược với cắt gọt (bỏ bớt vật liệu thừa) nên ít tốn vật liệu và làm được những hình dạng rất phức tạp. Vật liệu in có thể là nhựa, kim loại dạng bột, gốm, thậm chí bê tông. In 3D được dùng để làm nhanh mẫu thử, chi tiết đơn chiếc, răng giả, nẹp chỉnh hình, mô hình kiến trúc.`,
    },

    { type: "heading", text: "4. Năng lượng tái tạo" },
    {
      type: "text",
      text: r`Năng lượng tái tạo đến từ nguồn được thiên nhiên bù lại liên tục: ánh sáng mặt trời, gió, sức nước, thuỷ triều, sinh khối, nhiệt trong lòng đất. Công nghệ điện mặt trời dùng tấm pin quang điện biến ánh sáng thành điện; điện gió dùng tua bin gió quay máy phát. Ưu điểm: không cạn kiệt, ít phát thải khí nhà kính. Hạn chế: phụ thuộc thời tiết, cần thêm hệ thống lưu trữ điện.`,
    },

    { type: "heading", text: "5. Internet vạn vật, robot thông minh, trí tuệ nhân tạo" },
    {
      type: "table",
      table: {
        head: ["Công nghệ", "Bản chất", "Ví dụ ứng dụng"],
        rows: [
          ["Internet vạn vật (IoT)", "Đồ vật gắn cảm biến, kết nối Internet để thu thập, trao đổi dữ liệu và được điều khiển từ xa", "Nhà thông minh, tưới cây tự động theo độ ẩm đất, theo dõi xe chở hàng"],
          ["Robot thông minh", "Robot có cảm biến và khả năng xử lí để tự nhận biết môi trường, tự ra quyết định", "Robot hút bụi tự tránh vật cản, robot giao hàng, robot phẫu thuật"],
          ["Trí tuệ nhân tạo (AI)", "Máy tính có khả năng học từ dữ liệu, nhận dạng, suy luận, gần giống trí tuệ con người", "Nhận diện khuôn mặt, trợ lí ảo, dịch tự động, xe tự lái"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ từ khoá",
      text: r`Nano: rất nhỏ, tính chất mới. CAD/CAM/CAE: thiết kế, sản xuất, phân tích bằng máy tính. In 3D: đắp từng lớp. Năng lượng tái tạo: nguồn không cạn. IoT: đồ vật kết nối Internet. Robot thông minh: tự cảm nhận và quyết định. AI: máy biết học.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một sợi tóc dày khoảng $0{,}08$ mm. Một hạt nano có đường kính 40 nm. Đường kính sợi tóc gấp bao nhiêu lần đường kính hạt nano?`,
      steps: [
        r`Đổi cùng đơn vị. $1\ \mathrm{mm} = 10^{-3}\ \mathrm{m}$ và $1\ \mathrm{nm} = 10^{-9}\ \mathrm{m}$, nên $1\ \mathrm{mm} = 1\,000\,000$ nm.`,
        r`Sợi tóc: $0{,}08 \times 1\,000\,000 = 80\,000$ nm.`,
        r`Tỉ số: $80\,000 : 40 = 2\,000$.`,
        r`Kết luận: sợi tóc dày gấp khoảng 2 000 lần hạt nano. Mắt thường và kính lúp không thấy được hạt nano.`,
      ],
    },
    {
      type: "example",
      q: r`Một trang trại rau gắn cảm biến độ ẩm đất. Khi đất khô, hệ thống tự mở van tưới và gửi tin nhắn báo cho chủ trại qua điện thoại. Hệ thống dùng công nghệ mới nào?`,
      steps: [
        r`Cảm biến đo độ ẩm đất và gửi dữ liệu đi: đồ vật thu thập dữ liệu.`,
        r`Dữ liệu được truyền qua mạng tới điện thoại, chủ trại có thể xem và điều khiển từ xa: đồ vật kết nối Internet.`,
        r`Kết luận: đây là ứng dụng Internet vạn vật (IoT) trong nông nghiệp thông minh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công nghệ in 3D tạo ra sản phẩm bằng cách`,
      options: [
        r`cắt bỏ phần vật liệu thừa khỏi phôi.`,
        r`rót vật liệu lỏng vào khuôn.`,
        r`dùng lực ép cho vật liệu biến dạng.`,
        r`đắp vật liệu từng lớp mỏng chồng lên nhau theo mô hình 3D.`,
      ],
      answer: 3,
      explain: r`In 3D là công nghệ đắp dần từng lớp. Cắt bỏ vật liệu thừa là gia công cắt gọt, rót vào khuôn là đúc, dùng lực ép là gia công áp lực.`,
    },
    {
      kind: "choice",
      q: r`Phần mềm dùng để mô phỏng độ bền của một chiếc khung xe trên máy tính trước khi chế tạo thuộc công nghệ`,
      options: [r`CAE.`, r`CAM.`, r`IoT.`, r`in 3D.`],
      answer: 0,
      explain: r`CAE là phân tích, mô phỏng kĩ thuật bằng máy tính. CAM dùng để điều khiển máy gia công, IoT là kết nối đồ vật, in 3D là chế tạo bằng cách đắp lớp.`,
    },
    {
      kind: "choice",
      q: r`Nguồn năng lượng nào sau đây không phải năng lượng tái tạo?`,
      options: [r`Gió.`, r`Ánh sáng mặt trời.`, r`Than đá.`, r`Thuỷ triều.`],
      answer: 2,
      explain: r`Than đá hình thành qua hàng triệu năm, khai thác đến đâu cạn đến đó, nên không tái tạo được. Gió, ánh sáng mặt trời, thuỷ triều được thiên nhiên bù lại liên tục.`,
    },
    {
      kind: "tf",
      q: r`Robot hút bụi trong một căn hộ có các tính năng: tự vẽ bản đồ phòng, tự tránh chân bàn, tự về đế sạc khi pin yếu, và được bật tắt bằng ứng dụng trên điện thoại khi chủ nhà ở xa.`,
      statements: [
        {
          text: r`Robot này là một ví dụ về robot thông minh.`,
          answer: true,
          explain: r`Robot tự cảm nhận môi trường bằng cảm biến và tự quyết định đường đi, nơi sạc.`,
        },
        {
          text: r`Việc điều khiển robot từ xa qua điện thoại là ứng dụng của Internet vạn vật.`,
          answer: true,
          explain: r`Robot là một đồ vật được kết nối mạng để trao đổi dữ liệu và nhận lệnh từ xa.`,
        },
        {
          text: r`Robot này hoạt động như một hệ thống kĩ thuật mở vì không đo kết quả của chính nó.`,
          answer: false,
          explain: r`Robot liên tục đo vị trí, vật cản và mức pin rồi tự điều chỉnh. Đó là hệ thống có phản hồi, tức hệ thống kín.`,
        },
        {
          text: r`Tự tránh chân bàn chứng tỏ robot được chế tạo bằng công nghệ nano.`,
          answer: false,
          explain: r`Tránh vật cản là nhờ cảm biến và chương trình xử lí. Điều đó không liên quan đến việc robot có dùng vật liệu nano hay không.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một hạt có đường kính 0,002 mm. Đường kính đó bằng bao nhiêu nanomet, và hạt có thuộc cỡ nano (1 đến 100 nm) không?`,
      options: [
        r`2 nm, có thuộc cỡ nano.`,
        r`2 000 nm, không thuộc cỡ nano.`,
        r`200 nm, không thuộc cỡ nano.`,
        r`20 nm, có thuộc cỡ nano.`,
      ],
      answer: 1,
      steps: [
        r`$1$ mm $= 1\,000\,000$ nm.`,
        r`$0{,}002 \times 1\,000\,000 = 2\,000$ nm.`,
        r`$2\,000$ nm lớn hơn 100 nm nên hạt không thuộc cỡ nano.`,
      ],
    },
  ],
};

// Tin học 12, chủ đề 6 (Tin học ứng dụng): Kết nối máy tính với thiết bị số và mạng.
const r = String.raw;

export default {
  title: "Kết nối máy tính với thiết bị số và mạng",
  goals: [
    r`Nhận ra các cổng kết nối thường gặp: USB, HDMI, cổng mạng RJ45, giắc âm thanh.`,
    r`Chọn được cách nối (có dây hay không dây) cho máy in, máy chiếu, tivi, loa, điện thoại.`,
    r`Biết các bước ghép đôi Bluetooth, chiếu màn hình và cài máy in.`,
  ],
  blocks: [
    { type: "heading", text: "Hai cách kết nối: có dây và không dây" },
    {
      type: "text",
      text: r`Máy tính trao đổi dữ liệu với thiết bị khác qua cáp cắm vào cổng, hoặc qua sóng vô tuyến. Kết nối có dây thường ổn định, nhanh và ít bị nhiễu. Kết nối không dây gọn gàng, di chuyển thoải mái nhưng phụ thuộc khoảng cách và vật cản.`,
    },
    {
      type: "table",
      table: {
        head: ["Cổng / kết nối", "Dùng để", "Ghi nhớ"],
        rows: [
          ["USB (Type-A, Type-C)", "Chuột, bàn phím, USB nhớ, máy in, sạc và chép dữ liệu điện thoại", "Phổ biến nhất; Type-C cắm chiều nào cũng được"],
          ["HDMI", "Nối máy tính với màn hình, tivi, máy chiếu", "Truyền cả hình ảnh và âm thanh"],
          ["VGA", "Nối với màn hình, máy chiếu đời cũ", "Chỉ truyền hình ảnh, không có âm thanh"],
          ["RJ45 (cổng mạng)", "Cắm cáp mạng nối với switch, router", "Kết nối mạng có dây ổn định"],
          ["Giắc âm thanh 3,5 mm", "Loa, tai nghe, micro có dây", "Thường có màu hoặc biểu tượng riêng"],
          ["Wi-Fi", "Vào mạng không dây, in qua mạng, chiếu màn hình không dây", "Phủ cả phòng hoặc cả nhà"],
          ["Bluetooth", "Tai nghe, loa, chuột, bàn phím không dây; gửi tệp nhỏ", "Tầm ngắn (thường khoảng 10 m), tốc độ thấp hơn Wi-Fi"],
        ],
      },
    },
    { type: "heading", text: "Ghép đôi thiết bị Bluetooth" },
    {
      type: "list",
      items: [
        r`Bật Bluetooth trên máy tính hoặc điện thoại.`,
        r`Đưa thiết bị cần nối (loa, tai nghe) vào chế độ ghép đôi (pairing), thường bằng cách giữ nút nguồn hoặc nút Bluetooth đến khi đèn nháy.`,
        r`Trên máy tính, chọn thêm thiết bị Bluetooth, chọn đúng tên thiết bị trong danh sách. Một số thiết bị yêu cầu xác nhận mã số.`,
        r`Từ lần sau, hai thiết bị đã ghép đôi tự kết nối lại khi cùng bật Bluetooth và ở gần nhau.`,
      ],
    },
    { type: "heading", text: "Chiếu màn hình lên máy chiếu hoặc tivi" },
    {
      type: "text",
      text: r`Cách chắc chắn nhất là cắm cáp HDMI từ máy tính sang máy chiếu hoặc tivi, rồi chọn đúng nguồn vào (HDMI) trên máy chiếu. Trên Windows, phím tắt Windows + P mở các chế độ chiếu: chỉ màn hình máy tính, nhân bản (hai màn hình giống nhau), mở rộng (thêm chỗ làm việc), chỉ màn hình thứ hai. Tivi thông minh cũng nhận chiếu màn hình không dây khi tivi và máy tính hoặc điện thoại dùng cùng một mạng Wi-Fi hoặc hỗ trợ chiếu trực tiếp.`,
    },
    { type: "heading", text: "Kết nối máy in" },
    {
      type: "list",
      items: [
        r`Máy in nối bằng cáp USB chỉ in trực tiếp được từ máy tính đang cắm. Muốn máy khác dùng chung, máy tính đó phải bật chia sẻ máy in và đang bật.`,
        r`Máy in có cổng mạng hoặc Wi-Fi tham gia mạng như một thiết bị riêng, mọi máy trong mạng in được mà không cần một máy tính trung gian.`,
        r`Máy tính cần trình điều khiển (driver) phù hợp với máy in. Hệ điều hành thường tự cài, nếu không thì tải từ trang của hãng sản xuất.`,
      ],
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Có dây: ổn định, nhanh. Không dây: tiện, nhưng có giới hạn khoảng cách. HDMI mang cả hình và tiếng, VGA chỉ có hình. Bluetooth dùng cho thiết bị gần, cần ghép đôi. Máy in nào cũng cần driver.`,
    },
    {
      type: "example",
      q: r`Cô giáo cần trình chiếu bài giảng từ laptop lên máy chiếu của lớp, trong bài có video có tiếng. Máy chiếu có cổng HDMI và VGA, phòng không có loa ngoài nhưng máy chiếu có loa. Nên nối thế nào?`,
      steps: [
        r`Cần truyền cả hình ảnh lẫn âm thanh của video sang máy chiếu.`,
        r`Cáp VGA chỉ truyền hình ảnh, tiếng vẫn phát ở loa laptop (nhỏ, cả lớp khó nghe).`,
        r`Cáp HDMI truyền cả hình và tiếng, nên tiếng phát ra từ loa của máy chiếu.`,
        r`Chọn nguồn vào HDMI trên máy chiếu, rồi bấm Windows + P chọn chế độ nhân bản để cô và học sinh thấy cùng một nội dung.`,
        r`Kết luận: dùng cáp HDMI.`,
      ],
    },
    {
      type: "example",
      q: r`Lan muốn chép 300 ảnh (khoảng 1,5 GB) từ điện thoại sang máy tính và nghe nhạc bằng tai nghe không dây khi học. Chọn cách kết nối cho từng việc.`,
      steps: [
        r`Chép 1,5 GB là lượng dữ liệu khá lớn: Bluetooth chậm, sẽ mất rất lâu.`,
        r`Nối điện thoại với máy tính bằng cáp USB, chọn chế độ truyền tệp trên điện thoại, rồi chép ảnh: nhanh và ổn định.`,
        r`Tai nghe không dây ở gần người dùng, cần ít dữ liệu: Bluetooth là phù hợp. Bật Bluetooth, đưa tai nghe vào chế độ ghép đôi, chọn tên tai nghe trên máy.`,
        r`Kết luận: ảnh chép qua cáp USB, tai nghe nối qua Bluetooth.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cổng kết nối nào truyền được cả hình ảnh và âm thanh từ máy tính sang tivi chỉ bằng một sợi cáp?`,
      options: [r`VGA`, r`RJ45`, r`HDMI`, r`Giắc âm thanh 3,5 mm`],
      answer: 2,
      explain: r`HDMI truyền đồng thời tín hiệu hình ảnh và âm thanh số. VGA chỉ có hình, RJ45 là cổng mạng, giắc 3,5 mm chỉ có tiếng.`,
    },
    {
      kind: "choice",
      q: r`Bạn bật Bluetooth trên laptop nhưng không thấy tên chiếc loa mới mua trong danh sách thiết bị. Nguyên nhân hay gặp nhất là gì?`,
      options: [
        r`Loa chưa được đưa vào chế độ ghép đôi`,
        r`Laptop chưa cắm cáp mạng`,
        r`Loa cần cài phần mềm diệt virus`,
        r`Laptop chưa nối máy in`,
      ],
      answer: 0,
      explain: r`Thiết bị Bluetooth chỉ hiện trong danh sách khi nó đang ở chế độ ghép đôi (thường đèn nháy liên tục). Hãy bật chế độ này theo hướng dẫn của loa, rồi tìm lại.`,
    },
    {
      kind: "tf",
      q: r`Thư viện có một máy in nối bằng cáp USB vào máy tính của thủ thư. Máy tính này đã bật chia sẻ máy in. Hai máy tính khác trong cùng mạng LAN muốn in.`,
      statements: [
        {
          text: r`Hai máy kia in được qua máy in chia sẻ, kể cả khi máy tính của thủ thư đã tắt.`,
          answer: false,
          explain: r`Máy in nối USB phụ thuộc vào máy tính đang cắm nó. Máy đó tắt thì lệnh in từ máy khác không đến được máy in.`,
        },
        {
          text: r`Các máy tính muốn in cần có trình điều khiển (driver) của máy in đó.`,
          answer: true,
          explain: r`Driver giúp máy tính chuyển tài liệu thành lệnh mà máy in hiểu. Khi thêm máy in chia sẻ, hệ điều hành thường tự cài driver, nếu không thì phải cài thủ công.`,
        },
        {
          text: r`Nếu thay bằng máy in có kết nối Wi-Fi và nối vào mạng của thư viện, các máy trong mạng in được mà không cần máy của thủ thư bật.`,
          answer: true,
          explain: r`Máy in mạng là một thiết bị độc lập trong mạng, có địa chỉ riêng, nhận lệnh in trực tiếp từ các máy tính trong mạng.`,
        },
        {
          text: r`Dùng Bluetooth là cách tốt nhất để cả hai máy tính ở bàn đọc cách xa 30 m cùng in qua máy in này.`,
          answer: false,
          explain: r`Bluetooth có tầm ngắn, thường khoảng 10 m, và dùng để nối từng cặp thiết bị gần nhau. Với khoảng cách 30 m trong mạng LAN, in qua mạng (có dây hoặc Wi-Fi) mới phù hợp.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Khi nối laptop với máy chiếu, cô giáo muốn trên laptop vẫn mở ghi chú riêng, còn máy chiếu chỉ hiện trang trình chiếu. Nên chọn chế độ chiếu nào (Windows + P)?`,
      options: [r`Chỉ màn hình máy tính`, r`Nhân bản`, r`Chỉ màn hình thứ hai`, r`Mở rộng`],
      answer: 3,
      explain: r`Chế độ mở rộng biến máy chiếu thành màn hình thứ hai độc lập: mỗi màn hình hiện nội dung khác nhau. Nhân bản thì hai màn hình giống hệt nhau, học sinh sẽ thấy cả ghi chú.`,
    },
  ],
};

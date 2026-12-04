// Tin học 12, chủ đề 2 (chung): Một số thiết bị mạng thông dụng.
const r = String.raw;

export default {
  title: "Một số thiết bị mạng thông dụng",
  goals: [
    r`Nói được vai trò của card mạng, hub, switch, router, modem và điểm truy cập không dây.`,
    r`Phân biệt được hub với switch, switch với router.`,
    r`Kể được các loại dây dẫn mạng thường gặp và chọn được thiết bị, dây dẫn phù hợp cho một tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Một mạng máy tính cần những gì?" },
    {
      type: "text",
      text: r`Để các máy tính "nói chuyện" được với nhau, mỗi máy cần một bộ phận kết nối mạng. Tín hiệu đi giữa các máy qua dây dẫn hoặc qua sóng không dây (Wi-Fi). Muốn nối nhiều máy với nhau thì cần thiết bị đấu nối như hub hay switch. Muốn nối mạng này với mạng khác, chẳng hạn mạng của trường với Internet, thì cần router và modem.`,
    },
    {
      type: "table",
      table: {
        head: ["Thiết bị", "Vai trò", "Ghi nhớ"],
        rows: [
          ["Card mạng (NIC)", "Gắn trong máy tính, giúp máy kết nối vào mạng", "Có loại cắm dây và loại không dây. Mỗi card có một địa chỉ vật lí riêng, gọi là địa chỉ MAC"],
          ["Hub", "Nối nhiều máy trong một mạng cục bộ (LAN)", "Nhận dữ liệu ở một cổng thì gửi ra tất cả các cổng còn lại. Nay ít dùng"],
          ["Switch (bộ chuyển mạch)", "Nối nhiều máy trong một mạng cục bộ (LAN)", "Chỉ gửi dữ liệu tới đúng cổng có máy nhận, dựa vào địa chỉ MAC"],
          ["Router (bộ định tuyến)", "Nối các mạng khác nhau với nhau", "Chọn đường đi cho gói tin dựa vào địa chỉ IP. Ví dụ: nối mạng gia đình với Internet"],
          ["Modem", "Nối mạng của gia đình, trường học với đường truyền của nhà mạng", "Chuyển tín hiệu số của máy tính thành tín hiệu đi trên đường truyền (dây điện thoại, cáp quang...) và ngược lại"],
          ["Điểm truy cập không dây (Access Point)", "Cho thiết bị không dây tham gia vào mạng có dây", "Phát sóng Wi-Fi để điện thoại, máy tính xách tay kết nối"],
        ],
      },
    },
    {
      type: "key",
      title: "Hub, switch và router khác nhau thế nào?",
      text: r`Hub và switch đều nối các máy trong cùng một mạng cục bộ. Hub gửi dữ liệu cho mọi máy, switch chỉ gửi cho đúng máy nhận nên nhanh hơn và kín đáo hơn. Router làm việc khác hẳn: nó nối các mạng khác nhau và chọn đường đi cho gói tin giữa các mạng đó.`,
    },
    {
      type: "text",
      text: r`Chiếc hộp nhà mạng lắp ở nhà bạn (hay gọi là "cục Wi-Fi") thường gộp nhiều thiết bị trong một: modem, router, điểm truy cập không dây và vài cổng switch để cắm dây. Vì vậy ở nhà ta chỉ thấy một hộp, nhưng bên trong nó làm nhiều việc khác nhau.`,
    },
    { type: "heading", text: "Dây dẫn mạng" },
    {
      type: "table",
      table: {
        head: ["Loại dây", "Đặc điểm", "Dùng ở đâu"],
        rows: [
          ["Cáp xoắn đôi", "Gồm các cặp dây đồng xoắn vào nhau, đầu cắm RJ45. Rẻ, dễ lắp. Mỗi đoạn nên dài không quá khoảng 100 m", "Nối máy tính với switch, router trong phòng, trong toà nhà"],
          ["Cáp đồng trục", "Một lõi đồng ở giữa, bọc cách điện và lưới kim loại chống nhiễu", "Đường truyền truyền hình cáp, mạng Internet cáp đời cũ"],
          ["Cáp quang", "Truyền tín hiệu bằng ánh sáng trong sợi thuỷ tinh. Tốc độ cao, đi rất xa, không bị nhiễu điện từ. Đắt hơn, khó lắp hơn", "Đường truyền Internet tới gia đình, nối giữa các toà nhà, cáp biển"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài dây dẫn, tín hiệu còn đi bằng sóng không dây như Wi-Fi. Wi-Fi tiện vì không cần đi dây, nhưng thường chậm hơn và kém ổn định hơn dây cắm khi có tường chắn hay nhiều người dùng cùng lúc.`,
    },
    {
      type: "example",
      q: r`Trường dựng một phòng máy có 30 máy tính và 1 máy in mạng. Nhà mạng đã kéo một đường cáp quang tới phòng. Thầy cô cũng muốn máy tính xách tay của giáo viên kết nối không dây. Cần những thiết bị nào?`,
      steps: [
        r`Mỗi máy tính cần một card mạng (máy tính để bàn thường có sẵn) để kết nối vào mạng.`,
        r`Nối 30 máy tính và máy in với nhau: dùng switch (chẳng hạn một switch 48 cổng, hoặc hai switch 24 cổng nối với nhau) và cáp xoắn đôi. Không chọn hub vì hub gửi dữ liệu cho mọi máy, làm mạng chậm.`,
        r`Đường cáp quang của nhà mạng cần một modem quang để chuyển tín hiệu ánh sáng thành tín hiệu mà mạng trong phòng dùng được.`,
        r`Nối mạng của phòng máy với Internet: cần router.`,
        r`Cho máy tính xách tay kết nối không dây: cần một điểm truy cập không dây cắm vào switch hoặc router.`,
        r`Kết quả: card mạng, switch, cáp xoắn đôi, modem quang, router, điểm truy cập không dây. Thực tế modem quang của nhà mạng thường có sẵn router và Wi-Fi bên trong.`,
      ],
    },
    {
      type: "example",
      q: r`Bốn máy A, B, C, D cắm vào cùng một thiết bị. Máy A gửi một tệp cho máy C. Những máy nào nhận được dữ liệu đó nếu thiết bị là hub? Nếu là switch?`,
      steps: [
        r`Hub không biết máy nào là máy nhận. Dữ liệu vào ở cổng của A thì được gửi ra tất cả các cổng còn lại.`,
        r`Với hub: B, C, D đều nhận được dữ liệu. B và D thấy không phải của mình thì bỏ đi, nhưng đường truyền đã bị chiếm vô ích.`,
        r`Switch ghi nhớ địa chỉ MAC của máy nối ở mỗi cổng, nên biết C nằm ở cổng nào.`,
        r`Với switch: chỉ C nhận được dữ liệu. Trong lúc đó B và D vẫn trao đổi với nhau được, nên mạng nhanh hơn.`,
      ],
    },
    {
      type: "list",
      items: [
        r`Card mạng: cửa ra vào mạng của từng máy.`,
        r`Hub, switch: nối các máy trong cùng một mạng cục bộ. Switch gửi đúng máy nhận, hub gửi cho tất cả.`,
        r`Router: nối các mạng khác nhau, chọn đường đi cho gói tin.`,
        r`Modem: chuyển đổi tín hiệu giữa mạng của bạn và đường truyền của nhà mạng.`,
        r`Điểm truy cập không dây: phát Wi-Fi cho thiết bị không dây vào mạng.`,
        r`Đường xa, cần nhanh và chống nhiễu: chọn cáp quang.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thiết bị nào nối các mạng khác nhau và chọn đường đi cho gói tin dựa vào địa chỉ IP?`,
      options: [r`Hub`, r`Switch`, r`Router`, r`Card mạng`],
      answer: 2,
      explain: r`Router (bộ định tuyến) nối các mạng với nhau và chọn đường đi cho gói tin theo địa chỉ IP. Hub và switch chỉ nối các máy trong cùng một mạng cục bộ. Card mạng chỉ giúp một máy kết nối vào mạng.`,
    },
    {
      kind: "choice",
      q: r`Lớp học đã có mạng dây nối các máy tính qua một switch. Cô giáo muốn học sinh dùng máy tính bảng không có cổng cắm dây để vào mạng này. Nên lắp thêm thiết bị nào?`,
      options: [r`Điểm truy cập không dây`, r`Hub`, r`Modem`, r`Cáp đồng trục`],
      answer: 0,
      explain: r`Điểm truy cập không dây cắm vào mạng có dây và phát Wi-Fi, nhờ đó máy tính bảng kết nối được vào mạng của lớp. Hub cũng chỉ có cổng cắm dây. Modem dùng để nối với đường truyền của nhà mạng.`,
    },
    {
      kind: "choice",
      q: r`Trường có hai toà nhà cách nhau khoảng 500 m. Cần nối mạng hai toà nhà với tốc độ cao và không bị nhiễu bởi các máy điện công suất lớn ở giữa. Nên dùng loại dây nào?`,
      options: [r`Một đoạn cáp xoắn đôi dài 500 m`, r`Cáp quang`, r`Dây cáp USB`, r`Dây điện thoại`],
      answer: 1,
      steps: [
        r`Khoảng cách 500 m vượt xa giới hạn khoảng 100 m của một đoạn cáp xoắn đôi.`,
        r`Cáp đồng còn dễ bị nhiễu điện từ từ các máy điện công suất lớn.`,
        r`Cáp quang truyền bằng ánh sáng: đi xa, tốc độ cao, không bị nhiễu điện từ.`,
        r`Đáp án: cáp quang.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhà bạn Lan dùng Internet cáp quang. Nhà mạng lắp một hộp thiết bị có cổng cắm cáp quang, 4 cổng cắm dây mạng và phát Wi-Fi. Máy tính để bàn của Lan cắm dây vào hộp, còn điện thoại thì dùng Wi-Fi.`,
      statements: [
        {
          text: r`Hộp thiết bị này làm cả việc của modem, router và điểm truy cập không dây.`,
          answer: true,
          explain: r`Nó chuyển đổi tín hiệu từ cáp quang (modem), nối mạng gia đình với Internet (router) và phát Wi-Fi (điểm truy cập không dây). Các cổng cắm dây làm việc như một switch nhỏ.`,
        },
        {
          text: r`Cáp quang truyền tín hiệu bằng ánh sáng.`,
          answer: true,
          explain: r`Cáp quang dẫn ánh sáng trong sợi thuỷ tinh, nhờ đó truyền nhanh, đi xa và không bị nhiễu điện từ.`,
        },
        {
          text: r`Máy tính để bàn của Lan không cần card mạng vì đã cắm dây trực tiếp vào hộp.`,
          answer: false,
          explain: r`Dây mạng cắm vào chính card mạng của máy tính. Không có card mạng thì máy không kết nối được vào mạng.`,
        },
        {
          text: r`Nếu thay phần switch trong hộp bằng một hub thì dữ liệu gửi tới máy tính của Lan sẽ chỉ đi tới đúng cổng của máy đó.`,
          answer: false,
          explain: r`Hub gửi dữ liệu ra tất cả các cổng. Chỉ switch mới gửi tới đúng cổng có máy nhận.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thiết bị nào chuyển tín hiệu số của máy tính thành tín hiệu truyền được trên đường dây của nhà mạng, và chuyển ngược lại?`,
      options: [r`Switch`, r`Hub`, r`Điểm truy cập không dây`, r`Modem`],
      answer: 3,
      explain: r`Đó là việc của modem. Tên "modem" ghép từ hai việc nó làm: điều chế (modulate) và giải điều chế (demodulate) tín hiệu.`,
    },
  ],
};

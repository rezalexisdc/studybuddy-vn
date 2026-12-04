// Tin học 12, chủ đề 6 (Khoa học máy tính): Đường truyền mạng và ứng dụng.
const r = String.raw;

export default {
  title: "Đường truyền mạng và ứng dụng",
  goals: [
    r`Kể được các loại đường truyền có dây và không dây, nêu ưu nhược điểm của từng loại.`,
    r`Hiểu tốc độ đường truyền đo bằng bit/giây và tính được thời gian truyền một tệp.`,
    r`Chọn được đường truyền phù hợp cho một tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Đường truyền có dây" },
    {
      type: "table",
      table: {
        head: ["Loại cáp", "Truyền bằng", "Ưu điểm", "Hạn chế"],
        rows: [
          ["Cáp xoắn đôi (cáp mạng, đầu RJ45)", "Tín hiệu điện", "Rẻ, dễ lắp, đủ nhanh cho mạng LAN", "Mỗi đoạn chỉ nên dài tối đa khoảng 100 m, dễ bị nhiễu điện từ"],
          ["Cáp đồng trục", "Tín hiệu điện", "Chống nhiễu tốt hơn cáp xoắn đôi", "Cứng, khó đi dây; nay chủ yếu dùng cho truyền hình cáp"],
          ["Cáp quang", "Ánh sáng", "Tốc độ rất cao, đi rất xa, không bị nhiễu điện từ", "Đắt hơn, thi công và hàn nối cần thiết bị chuyên dụng"],
        ],
      },
    },
    { type: "heading", text: "Đường truyền không dây" },
    {
      type: "table",
      table: {
        head: ["Loại", "Phạm vi", "Dùng cho"],
        rows: [
          ["Bluetooth", "Vài mét đến khoảng 10 m", "Tai nghe, loa, chuột, đồng hồ thông minh"],
          ["Wi-Fi", "Trong một nhà, một toà nhà", "Mạng LAN không dây cho laptop, điện thoại"],
          ["Mạng di động 4G, 5G", "Phủ toàn quốc qua các trạm phát sóng", "Điện thoại vào Internet khi di chuyển"],
          ["Vệ tinh", "Gần như mọi nơi trên Trái Đất", "Vùng biển, hải đảo, vùng núi xa chưa có cáp"],
        ],
      },
    },
    {
      type: "text",
      text: r`Đường truyền không dây tiện vì không phải kéo dây và người dùng di chuyển được, nhưng tốc độ giảm khi xa nguồn phát hoặc có tường, vật cản, và dễ bị nghe lén nếu không mã hoá.`,
    },
    { type: "heading", text: "Tốc độ đường truyền" },
    {
      type: "key",
      title: "Đơn vị tốc độ",
      text: r`Tốc độ đường truyền là số bit truyền được trong một giây: bit/s (bps). $1$ Kbps $= 1000$ bps, $1$ Mbps $= 1000$ Kbps, $1$ Gbps $= 1000$ Mbps. Chú ý: tốc độ tính bằng bit, còn dung lượng tệp thường tính bằng byte, với $1$ byte $= 8$ bit.`,
    },
    {
      type: "example",
      q: r`Gói cước Internet có tốc độ 100 Mbps. Nếu đường truyền đạt đúng tốc độ đó, tải một tệp 500 MB mất bao lâu? (Để tính nhanh, coi $1$ MB $= 1000\,000$ byte và $1$ Mbps $= 1\,000\,000$ bit/s.)`,
      steps: [
        r`Đổi dung lượng tệp ra bit: $500$ MB $= 500 \cdot 8 = 4000$ Mb (megabit).`,
        r`Mỗi giây truyền được 100 Mb.`,
        r`Thời gian: $4000 : 100 = 40$ giây.`,
        r`Thực tế thường lâu hơn một chút vì tốc độ thực tế thấp hơn tốc độ gói cước và có thêm dữ liệu điều khiển.`,
      ],
    },
    {
      type: "example",
      q: r`Một trường có hai dãy nhà cách nhau 300 m, mỗi dãy có một phòng máy 20 máy. Chọn đường truyền nối mạng trong mỗi phòng và giữa hai dãy nhà.`,
      steps: [
        r`Trong mỗi phòng: các máy ở gần nhau, khoảng cách dưới 100 m. Cáp xoắn đôi nối các máy với switch là rẻ và đủ nhanh.`,
        r`Giữa hai dãy nhà: 300 m vượt quá giới hạn khoảng 100 m của cáp xoắn đôi.`,
        r`Cáp quang đi xa được, tốc độ cao và không bị nhiễu, phù hợp để nối hai switch của hai dãy.`,
        r`Kết luận: cáp xoắn đôi trong phòng, cáp quang giữa hai dãy nhà.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đường truyền nào dùng ánh sáng để truyền tín hiệu?`,
      options: [r`Cáp xoắn đôi`, r`Cáp quang`, r`Cáp đồng trục`, r`Bluetooth`],
      answer: 1,
      explain: r`Cáp quang truyền tín hiệu bằng các xung ánh sáng đi trong sợi thuỷ tinh rất mảnh. Cáp xoắn đôi và cáp đồng trục truyền tín hiệu điện, Bluetooth dùng sóng vô tuyến.`,
    },
    {
      kind: "short",
      q: r`Đường truyền có tốc độ 40 Mbps. Cần bao nhiêu giây để tải xong một tệp 25 MB? (Coi $1$ MB $= 8$ Mb và tốc độ không đổi.)`,
      answer: "5",
      steps: [
        r`Dung lượng tệp: $25 \cdot 8 = 200$ Mb.`,
        r`Thời gian: $200 : 40 = 5$ giây.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một trạm nghiên cứu trên đảo xa chưa có cáp biển, cũng ngoài vùng phủ sóng di động. Cách nào giúp trạm vào được Internet?`,
      options: [r`Bluetooth`, r`Cáp xoắn đôi nối vào đất liền`, r`Wi-Fi của nhà gần nhất trong đất liền`, r`Kết nối vệ tinh`],
      answer: 3,
      explain: r`Vệ tinh phủ sóng gần như mọi nơi, không cần cáp hay trạm phát gần đó. Bluetooth và Wi-Fi chỉ có tầm ngắn, còn cáp xoắn đôi không đi xa như vậy.`,
    },
    {
      kind: "tf",
      q: r`Nhà Bình dùng Internet cáp quang 150 Mbps, router Wi-Fi đặt ở tầng 1. Máy tính để bàn ở tầng 1 cắm cáp mạng vào router, điện thoại ở tầng 3 dùng Wi-Fi.`,
      statements: [
        {
          text: r`Đường cáp quang từ nhà mạng đến nhà Bình truyền tín hiệu bằng ánh sáng nên không bị nhiễu điện từ.`,
          answer: true,
          explain: r`Ánh sáng trong sợi quang không chịu ảnh hưởng của nhiễu điện từ như tín hiệu điện trong cáp đồng.`,
        },
        {
          text: r`Điện thoại ở tầng 3 thường có tốc độ Wi-Fi thấp hơn khi đứng cạnh router vì sóng yếu đi qua khoảng cách và sàn, tường.`,
          answer: true,
          explain: r`Sóng Wi-Fi suy giảm theo khoảng cách và bị vật cản hấp thụ, nên càng xa router và càng nhiều tường, sàn thì tốc độ càng giảm.`,
        },
        {
          text: r`Với tốc độ 150 Mbps, mỗi giây tải được 150 MB dữ liệu.`,
          answer: false,
          steps: [
            r`150 Mbps là 150 megabit mỗi giây, không phải megabyte.`,
            r`$1$ byte $= 8$ bit, nên mỗi giây tải được khoảng $150 : 8 = 18{,}75$ MB.`,
            r`Phát biểu sai.`,
          ],
        },
        {
          text: r`Để kéo cáp mạng từ router lên máy tính ở tầng 3 (dây dài khoảng 20 m), bắt buộc phải dùng cáp quang.`,
          answer: false,
          explain: r`Một đoạn cáp xoắn đôi dài tới khoảng 100 m vẫn chạy tốt. 20 m dùng cáp mạng thông thường là đủ, rẻ và dễ lắp.`,
        },
      ],
    },
  ],
};

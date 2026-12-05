// Công nghệ 12 (Nông nghiệp), chương 5: Quản lí môi trường nuôi thuỷ sản.
const r = String.raw;

export default {
  title: "Quản lí môi trường nuôi thuỷ sản",
  goals: [
    r`Nêu được mục đích của việc quản lí môi trường nuôi thuỷ sản.`,
    r`Trình bày được cách đo nhiệt độ, độ trong, pH, oxygen hoà tan, độ mặn, khí độc bằng dụng cụ đơn giản, test kit và cảm biến.`,
    r`Đọc được kết quả đo theo thời gian và đưa ra nhận xét về ao nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "Quản lí môi trường là làm gì?" },
    {
      type: "text",
      text: r`Quản lí môi trường nuôi là thường xuyên theo dõi nước, đáy ao và các nguồn nước vào, ra, để giữ các chỉ tiêu trong khoảng thích hợp và phát hiện sớm khi có chỉ tiêu xấu đi. Phát hiện sớm thì xử lí rẻ và nhanh. Đợi đến khi cá, tôm nổi đầu, bỏ ăn mới xử lí thì thường đã muộn.`,
    },
    {
      type: "list",
      items: [
        r`Giữ môi trường ổn định, phù hợp để vật nuôi lớn nhanh, ít bệnh.`,
        r`Biết khi nào cần xử lí nước: bón vôi, thay nước, tăng sục khí, giảm thức ăn.`,
        r`Hạn chế chất thải từ ao nuôi gây ô nhiễm môi trường xung quanh.`,
        r`Có số liệu ghi chép để rút kinh nghiệm cho vụ sau và để truy xuất nguồn gốc sản phẩm.`,
      ],
    },

    { type: "heading", text: "Đo các chỉ tiêu như thế nào?" },
    {
      type: "table",
      table: {
        head: ["Chỉ tiêu", "Dụng cụ thường dùng", "Lưu ý khi đo"],
        rows: [
          ["Nhiệt độ", "Nhiệt kế, máy đo", "Đo ở tầng nước giữa, không đo sát mặt nước dưới nắng"],
          ["Độ trong", "Đĩa Secchi", "Đo lúc trời sáng, không đo khi mưa hoặc mặt nước có sóng mạnh"],
          ["pH", "Test kit so màu, máy đo pH", "Đo hai lần mỗi ngày: sáng sớm và đầu giờ chiều"],
          ["Oxygen hoà tan", "Test kit, máy đo oxygen", "Quan trọng nhất là lần đo lúc gần sáng, khi oxygen thấp nhất"],
          [r`Ammonia, nitrite, $\mathrm{H_2S}$`, "Test kit so màu", "Đo định kì, đo thêm khi cá tôm có dấu hiệu bất thường"],
          ["Độ mặn", "Khúc xạ kế, tỉ trọng kế", "Đo thêm sau những trận mưa lớn"],
          ["Độ kiềm", "Test kit chuẩn độ", "Đo định kì, nhất là với ao nuôi tôm"],
        ],
      },
    },
    {
      type: "key",
      title: "Đo độ trong bằng đĩa Secchi",
      text: r`Đĩa Secchi là một đĩa tròn sơn trắng đen xen kẽ, buộc vào dây hoặc gậy có vạch chia cm. Thả đĩa từ từ xuống nước cho đến khi vừa không còn nhìn thấy phân biệt màu trắng đen. Độ sâu lúc đó (tính bằng cm) chính là độ trong của nước.`,
    },
    {
      type: "key",
      title: "Dùng test kit so màu",
      text: r`Lấy nước mẫu vào ống nghiệm đến đúng vạch. Nhỏ đúng số giọt thuốc thử theo hướng dẫn, lắc đều, chờ đủ thời gian. Đặt ống lên nền trắng, so màu với bảng màu chuẩn kèm theo để đọc kết quả. Test kit rẻ, dễ dùng ngay tại ao nhưng chỉ cho kết quả gần đúng; muốn chính xác hơn thì dùng máy đo hoặc gửi mẫu đến phòng thí nghiệm.`,
    },

    { type: "heading", text: "Cảm biến và quan trắc tự động" },
    {
      type: "text",
      text: r`Ở các trại nuôi hiện đại, đầu đo (cảm biến) được đặt sẵn trong ao để đo liên tục nhiệt độ, pH, oxygen hoà tan, độ mặn. Số liệu được gửi về máy tính hoặc điện thoại. Khi một chỉ tiêu vượt ngưỡng, hệ thống báo động, và có thể tự bật máy quạt nước, sục khí khi oxygen xuống thấp. Nhờ vậy người nuôi không phải thức suốt đêm để đo, và có số liệu đầy đủ theo từng giờ.`,
    },
    {
      type: "list",
      items: [
        r`Ưu điểm: đo liên tục, cảnh báo sớm, tiết kiệm công, tự động điều khiển thiết bị, lưu lại số liệu.`,
        r`Hạn chế: giá đầu tư cao; đầu đo phải được vệ sinh và hiệu chỉnh định kì, nếu không sẽ báo sai.`,
      ],
    },

    { type: "heading", text: "Ghi chép và theo dõi" },
    {
      type: "text",
      text: r`Mỗi lần đo phải ghi vào sổ nhật kí: ngày, giờ, kết quả, thời tiết, lượng thức ăn, việc đã làm. Nhìn số liệu nhiều ngày liền mới thấy xu hướng, ví dụ pH sáng sớm giảm dần hay ammonia tăng dần, để xử lí trước khi quá ngưỡng. Ngoài nước ao, cần kiểm tra cả nguồn nước cấp vào ao và nước thải ra khỏi ao.`,
    },

    {
      type: "example",
      q: r`Sổ nhật kí một ao nuôi cá ghi pH đo lúc 6 giờ và 14 giờ trong ba ngày như bảng dưới. Yêu cầu dao động pH trong ngày không quá 0,5. Nhận xét ao này.`,
      table: {
        head: ["Ngày", "pH lúc 6 giờ", "pH lúc 14 giờ"],
        rows: [
          ["Ngày 1", "7,4", "7,8"],
          ["Ngày 2", "7,3", "8,0"],
          ["Ngày 3", "7,2", "8,3"],
        ],
      },
      steps: [
        r`Ngày 1: dao động $7{,}8 - 7{,}4 = 0{,}4$, đạt yêu cầu.`,
        r`Ngày 2: dao động $8{,}0 - 7{,}3 = 0{,}7$, vượt 0,5.`,
        r`Ngày 3: dao động $8{,}3 - 7{,}2 = 1{,}1$, vượt nhiều.`,
        r`Xu hướng: biên độ tăng dần qua từng ngày. pH chiều tăng là do tảo quang hợp mạnh, pH sáng giảm là do cả ao hô hấp suốt đêm. Đây là dấu hiệu tảo đang phát triển quá dày.`,
        r`Kết luận: ao đang xấu đi. Cần đo thêm độ trong và oxygen lúc gần sáng, giảm thức ăn, tăng sục khí và xử lí cho tảo bớt dày trước khi cá bị sốc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Dụng cụ nào thường dùng để đo độ trong của nước ao?`,
      options: [r`Khúc xạ kế.`, r`Đĩa Secchi.`, r`Nhiệt kế.`, r`Máy đo pH.`],
      answer: 1,
      explain: r`Đĩa Secchi được thả xuống nước đến khi vừa khuất; độ sâu đó là độ trong. Khúc xạ kế đo độ mặn, nhiệt kế đo nhiệt độ.`,
    },
    {
      kind: "choice",
      q: r`Nếu chỉ đo được oxygen hoà tan một lần mỗi ngày, nên đo vào lúc nào để phát hiện nguy cơ thiếu oxygen?`,
      options: [r`Khoảng 12 giờ trưa.`, r`Khoảng 15 giờ chiều.`, r`Khoảng 18 giờ tối.`, r`Gần sáng, khoảng 5 đến 6 giờ.`],
      answer: 3,
      explain: r`Oxygen thấp nhất vào lúc gần sáng sau một đêm cả ao hô hấp. Đo lúc này mới thấy được mức nguy hiểm nhất; đo buổi trưa, chiều sẽ thấy oxygen cao và yên tâm sai.`,
    },
    {
      kind: "choice",
      q: r`Thứ tự đúng khi đo pH bằng test kit so màu là`,
      options: [
        r`lấy nước mẫu đến vạch, nhỏ thuốc thử, lắc đều và chờ, so màu với bảng màu chuẩn.`,
        r`nhỏ thuốc thử vào ao, chờ nước đổi màu, so màu với bảng màu chuẩn.`,
        r`so màu với bảng màu chuẩn, lấy nước mẫu, nhỏ thuốc thử.`,
        r`lấy nước mẫu, đun sôi, nhỏ thuốc thử, đọc số trên ống.`,
      ],
      answer: 0,
      explain: r`Thuốc thử chỉ cho vào ống chứa nước mẫu đúng lượng, lắc và chờ đủ thời gian rồi mới so màu. Không đổ thuốc thử xuống ao và không đun nóng mẫu.`,
    },
    {
      kind: "tf",
      q: r`Một trang trại tôm lắp hệ thống cảm biến đo liên tục nhiệt độ, pH, oxygen hoà tan và gửi số liệu về điện thoại của kĩ thuật viên.`,
      statements: [
        {
          text: r`Hệ thống có thể cảnh báo ngay khi oxygen xuống dưới ngưỡng đã cài đặt.`,
          answer: true,
          explain: r`Đây là ưu điểm chính của quan trắc tự động: phát hiện sớm, kể cả lúc nửa đêm.`,
        },
        {
          text: r`Lắp cảm biến rồi thì không cần vệ sinh hay hiệu chỉnh đầu đo nữa.`,
          answer: false,
          explain: r`Đầu đo ngâm lâu trong nước bị bám bẩn, rong rêu và trôi số. Phải vệ sinh, hiệu chỉnh định kì, nếu không số liệu sẽ sai.`,
        },
        {
          text: r`Hệ thống có thể được nối để tự bật máy sục khí khi oxygen xuống thấp.`,
          answer: true,
          explain: r`Nhiều hệ thống điều khiển được máy quạt nước, sục khí theo số đo của cảm biến.`,
        },
        {
          text: r`Có cảm biến thì không cần ghi chép số liệu của vụ nuôi.`,
          answer: false,
          explain: r`Số liệu vẫn phải được lưu và xem lại theo ngày để thấy xu hướng, rút kinh nghiệm và truy xuất nguồn gốc. Cảm biến chỉ giúp việc ghi chép tự động hơn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ao nuôi cá có độ trong đo được giảm dần qua 4 ngày: 35 cm, 28 cm, 20 cm, 14 cm, nước chuyển từ xanh nhạt sang xanh đậm. Nhận xét nào đúng?`,
      options: [
        r`Nước ngày càng trong, tảo đang chết dần.`,
        r`Độ mặn của ao đang tăng nhanh.`,
        r`Tảo đang phát triển ngày càng dày, có nguy cơ thiếu oxygen về đêm.`,
        r`Ao đang thiếu tảo, cần bón thêm phân gây màu.`,
      ],
      answer: 2,
      explain: r`Độ trong giảm và nước xanh đậm dần nghĩa là tảo ngày càng dày. Tảo dày thì ban đêm hô hấp nhiều, oxygen gần sáng dễ xuống thấp. Bón thêm phân lúc này sẽ làm tình hình tệ hơn.`,
    },
  ],
};

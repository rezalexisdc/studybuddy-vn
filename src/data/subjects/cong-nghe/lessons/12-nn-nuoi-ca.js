// Công nghệ 12 (Nông nghiệp), chương 8: Kĩ thuật nuôi cá thương phẩm (cá rô phi trong lồng và trong ao).
const r = String.raw;

export default {
  title: "Kĩ thuật nuôi cá thương phẩm",
  goals: [
    r`Kể được các bước nuôi cá rô phi thương phẩm trong lồng và trong ao theo đúng thứ tự.`,
    r`Giải thích được vì sao phải làm từng việc: chọn chỗ đặt lồng, chọn giống, cho ăn, vệ sinh lồng, thu hoạch.`,
    r`Xử lí được một số tình huống thường gặp khi nuôi cá.`,
  ],
  blocks: [
    { type: "heading", text: "Nuôi cá thương phẩm gồm những việc gì?" },
    {
      type: "text",
      text: r`Nuôi thương phẩm là nuôi từ cá giống đến khi cá đạt cỡ bán được. Dù nuôi loài nào, nuôi trong lồng hay trong ao, người nuôi đều đi qua bốn bước giống nhau. Bài này lấy cá rô phi làm ví dụ vì đây là loài lớn nhanh, ăn tạp, dễ nuôi và được nuôi ở khắp cả nước.`,
    },
    {
      type: "key",
      title: "Bốn bước nuôi cá thương phẩm",
      text: r`Chuẩn bị nơi nuôi (lồng hoặc ao), rồi chọn và thả giống, rồi quản lí và chăm sóc (cho ăn, giữ môi trường sạch, theo dõi sức khoẻ cá), cuối cùng là thu hoạch.`,
    },

    { type: "heading", text: "Bước 1. Chuẩn bị lồng hoặc ao" },
    {
      type: "text",
      text: r`Lồng nuôi là một khung nổi có lưới bao quanh, đặt trên sông, hồ chứa. Nước ngoài lồng chảy qua mắt lưới, mang oxygen vào và cuốn chất thải ra. Vì thế chỗ đặt lồng quyết định cá sống khoẻ hay không.`,
    },
    {
      type: "list",
      items: [
        r`Chọn nơi nước sạch, thoáng, có dòng chảy nhẹ. Tránh nơi nước tù, nơi gần cống thải và nơi tàu thuyền qua lại nhiều.`,
        r`Mực nước phải đủ sâu để đáy lồng không chạm đáy sông, hồ. Nhờ vậy chất thải rơi xuống được nước cuốn đi.`,
        r`Các lồng đặt so le, cách nhau một khoảng để nước lưu thông giữa các lồng.`,
        r`Trước khi thả cá, cọ rửa và khử trùng lưới lồng (thường dùng vôi), kiểm tra dây neo, phao và các chỗ lưới rách.`,
      ],
    },
    {
      type: "text",
      text: r`Với ao đất, người nuôi tát cạn ao, vét bớt bùn đáy, sửa bờ và cống, bón vôi rồi phơi đáy ao vài ngày. Vôi và nắng diệt mầm bệnh, cá tạp và làm đáy ao bớt chua. Sau đó lấy nước vào ao qua lưới lọc để chặn cá dữ và rác.`,
    },

    { type: "heading", text: "Bước 2. Chọn và thả cá giống" },
    {
      type: "list",
      items: [
        r`Cá giống phải khoẻ, bơi nhanh, cỡ đồng đều, không dị hình, không xây xát, không có dấu hiệu bệnh. Mua ở cơ sở có nguồn gốc rõ ràng.`,
        r`Với cá rô phi, người nuôi thường chọn giống đơn tính đực. Cá đực lớn nhanh hơn cá cái, và đàn toàn đực không sinh sản trong lúc nuôi nên cá lớn đều.`,
        r`Thả với mật độ vừa phải. Thả quá dày thì cá thiếu oxygen, chậm lớn và dễ bệnh.`,
        r`Thả vào lúc trời mát: sáng sớm hoặc chiều mát. Trước khi thả, ngâm túi cá trong nước nơi nuôi khoảng 10 đến 15 phút để nhiệt độ trong túi và ngoài túi bằng nhau, rồi mở túi cho cá tự bơi ra.`,
        r`Có thể tắm cá bằng nước muối loãng trước khi thả để diệt kí sinh trùng bám ngoài da.`,
      ],
    },

    { type: "heading", text: "Bước 3. Quản lí, chăm sóc" },
    {
      type: "text",
      text: r`Thức ăn là khoản tốn tiền nhất khi nuôi cá. Cho ăn thiếu thì cá chậm lớn. Cho ăn thừa thì vừa lãng phí vừa làm bẩn nước. Cá rô phi nuôi lồng thường được cho ăn thức ăn viên nổi để người nuôi nhìn thấy cá ăn hết hay chưa.`,
    },
    {
      type: "key",
      title: "Cho ăn theo nguyên tắc bốn định",
      text: r`Định chất: thức ăn đủ dinh dưỡng, cỡ viên vừa miệng cá. Định lượng: lượng thức ăn tính theo khối lượng cá trong lồng, cá càng lớn thì tỉ lệ cho ăn (tính theo % khối lượng thân) càng giảm. Định thời gian: cho ăn vào các giờ cố định trong ngày. Định vị trí: cho ăn ở một chỗ cố định.`,
    },
    {
      type: "table",
      table: {
        head: ["Việc làm", "Mục đích"],
        rows: [
          ["Quan sát cá lúc cho ăn", "Biết cá khoẻ hay yếu, ăn hết hay thừa để chỉnh lượng thức ăn"],
          ["Cọ rửa lưới lồng định kì", "Mắt lưới không bị rong, bùn bít kín, nước lưu thông, cá đủ oxygen"],
          ["Kiểm tra lưới, dây neo, phao", "Lồng không rách, không trôi, nhất là trước mùa mưa lũ"],
          ["Cân mẫu cá định kì", "Biết cá lớn đến đâu để tính lại lượng thức ăn"],
          ["Vớt cá chết, treo túi vôi khi cần", "Hạn chế mầm bệnh lây lan trong lồng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Những ngày trời quá nóng, quá lạnh, mưa lũ hoặc nước đục, cá ăn kém. Khi đó phải giảm lượng thức ăn chứ không cho ăn như ngày thường.`,
    },

    { type: "heading", text: "Bước 4. Thu hoạch" },
    {
      type: "list",
      items: [
        r`Thu khi cá đạt cỡ thương phẩm. Có thể thu tỉa (bắt cá lớn bán trước, để cá nhỏ nuôi tiếp) hoặc thu toàn bộ.`,
        r`Ngừng cho cá ăn khoảng 1 đến 2 ngày trước khi thu. Ruột cá rỗng thì cá ít bị chết và ít làm bẩn nước khi vận chuyển.`,
        r`Thu vào lúc trời mát, thao tác nhanh và nhẹ để cá không xây xát.`,
      ],
    },

    {
      type: "example",
      q: r`Một hộ nuôi cá rô phi trong lồng trên hồ chứa. Mấy hôm nay trời nóng, lặng gió. Sáng sớm cá nổi đầu nhiều, ban ngày ăn kém. Lưới lồng đã hai tháng chưa cọ rửa. Hộ này nên làm gì và vì sao?`,
      steps: [
        r`Nhận biết: cá nổi đầu lúc sáng sớm là dấu hiệu nước trong lồng thiếu oxygen. Ban đêm tảo và cá cùng hô hấp nên oxygen xuống thấp nhất vào lúc gần sáng.`,
        r`Tìm nguyên nhân: trời lặng gió nên nước ít xáo trộn. Lưới lâu không cọ bị rong và bùn bít kín, nước sạch bên ngoài khó chảy vào lồng.`,
        r`Việc làm ngay: giảm hoặc tạm ngừng cho ăn. Cá đang thiếu oxygen ăn kém, thức ăn thừa phân huỷ lại lấy thêm oxygen của nước.`,
        r`Việc tiếp theo: cọ rửa lưới lồng để nước lưu thông. Nếu có điều kiện thì chạy máy sục khí, hoặc san bớt cá sang lồng khác để giảm mật độ.`,
        r`Kết luận: giảm cho ăn, vệ sinh lưới và tăng oxygen cho lồng. Khi cá hết nổi đầu và ăn mạnh trở lại mới tăng dần lượng thức ăn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vị trí nào sau đây phù hợp nhất để đặt lồng nuôi cá rô phi?`,
      options: [
        r`Đoạn sông ngay sau cống xả nước thải vì nước nhiều chất dinh dưỡng.`,
        r`Góc hồ kín gió, nước đứng yên quanh năm.`,
        r`Vùng nước sạch, thoáng, có dòng chảy nhẹ, đủ sâu để đáy lồng không chạm đáy hồ.`,
        r`Luồng chính có nhiều tàu thuyền qua lại để tiện vận chuyển.`,
      ],
      answer: 2,
      explain: r`Lồng cần nước sạch chảy nhẹ qua mắt lưới để mang oxygen vào và cuốn chất thải ra. Nước tù thì cá thiếu oxygen, gần cống thải thì nước ô nhiễm, còn luồng tàu thuyền gây sóng và tiếng ồn làm cá hoảng sợ.`,
    },
    {
      kind: "choice",
      q: r`Người nuôi thường chọn cá rô phi giống đơn tính đực vì`,
      options: [
        r`cá đực lớn nhanh hơn cá cái và đàn toàn đực không sinh sản trong lúc nuôi.`,
        r`cá đực không cần cho ăn thức ăn công nghiệp.`,
        r`cá đực không bao giờ mắc bệnh.`,
        r`cá đực sống được ở nước thiếu oxygen kéo dài.`,
      ],
      answer: 0,
      explain: r`Cá rô phi đẻ sớm và đẻ nhiều lần. Nuôi lẫn đực cái thì cá dồn sức sinh sản, đàn có nhiều cá con, cỡ không đều. Đàn toàn đực lớn nhanh và đều. Cá đực vẫn cần thức ăn, vẫn mắc bệnh và vẫn cần oxygen như mọi cá khác.`,
    },
    {
      kind: "choice",
      q: r`Trước khi thả, người nuôi ngâm túi cá giống trong nước nơi nuôi khoảng 10 đến 15 phút. Việc này nhằm`,
      options: [
        r`cho cá quen với thức ăn mới.`,
        r`diệt hết mầm bệnh trên cơ thể cá.`,
        r`làm tăng lượng oxygen trong túi.`,
        r`cân bằng nhiệt độ trong túi với nhiệt độ nước nơi nuôi để cá không bị sốc.`,
      ],
      answer: 3,
      explain: r`Nhiệt độ nước trong túi thường khác nước ngoài lồng, ao. Thả ngay thì cá bị sốc nhiệt, yếu hoặc chết. Ngâm túi không diệt được mầm bệnh; muốn diệt kí sinh trùng ngoài da thì tắm cá bằng nước muối loãng.`,
    },
    {
      kind: "tf",
      q: r`Hộ ông Nam nuôi cá rô phi trong lồng trên sông. Ông cho cá ăn thức ăn viên nổi vào hai giờ cố định mỗi ngày, tại một chỗ trong lồng. Mỗi tháng ông cân mẫu cá một lần. Tuần này nước sông lên, đục và chảy xiết.`,
      statements: [
        {
          text: r`Cho ăn vào giờ cố định và ở một chỗ cố định là làm đúng "định thời gian" và "định vị trí".`,
          answer: true,
          explain: r`Đây là hai trong bốn định khi cho cá ăn: định chất, định lượng, định thời gian, định vị trí.`,
        },
        {
          text: r`Cân mẫu cá định kì giúp ông Nam tính lại lượng thức ăn cho phù hợp với khối lượng đàn cá.`,
          answer: true,
          explain: r`Lượng thức ăn mỗi ngày tính theo tổng khối lượng cá trong lồng, nên phải biết cá đã lớn đến đâu.`,
        },
        {
          text: r`Khi nước lên, đục và chảy xiết, ông nên tăng lượng thức ăn để cá đủ sức chống chịu.`,
          answer: false,
          explain: r`Lúc này cá ăn kém, thức ăn dễ bị nước cuốn trôi. Phải giảm lượng thức ăn, đồng thời kiểm tra dây neo và lưới lồng.`,
        },
        {
          text: r`Cá càng lớn thì tỉ lệ cho ăn, tính theo phần trăm khối lượng thân, càng tăng.`,
          answer: false,
          explain: r`Cá càng lớn thì tỉ lệ cho ăn càng giảm. Tổng lượng thức ăn của cả đàn vẫn có thể tăng vì khối lượng đàn tăng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao nên ngừng cho cá ăn khoảng 1 đến 2 ngày trước khi thu hoạch?`,
      options: [
        r`Để cá gầy bớt, dễ kéo lưới hơn.`,
        r`Để ruột cá rỗng, cá ít chết và ít làm bẩn nước khi vận chuyển.`,
        r`Để cá đói, tự bơi vào lưới.`,
        r`Để thịt cá tăng lượng protein.`,
      ],
      answer: 1,
      explain: r`Cá no bị dồn ép khi thu và vận chuyển sẽ dễ sốc, thải nhiều phân làm bẩn nước, tỉ lệ chết cao. Ngừng ăn một hai ngày không làm cá gầy đi đáng kể và không làm thay đổi lượng protein của thịt cá.`,
    },
    {
      kind: "choice",
      q: r`Thứ tự nào đúng khi chuẩn bị ao đất để nuôi cá?`,
      options: [
        r`Lấy nước vào ao, bón vôi, tát cạn, phơi đáy.`,
        r`Bón vôi, lấy nước vào ao, tát cạn, vét bùn.`,
        r`Phơi đáy, tát cạn, lấy nước vào ao, bón vôi.`,
        r`Tát cạn, vét bùn và sửa bờ, bón vôi, phơi đáy, lấy nước vào ao qua lưới lọc.`,
      ],
      answer: 3,
      explain: r`Phải tát cạn mới vét bùn, sửa bờ được. Sau đó bón vôi và phơi đáy để diệt mầm bệnh, cá tạp. Cuối cùng mới lấy nước qua lưới lọc. Các phương án khác đều lấy nước vào trước khi xử lí đáy ao hoặc đảo thứ tự tát cạn.`,
    },
  ],
};

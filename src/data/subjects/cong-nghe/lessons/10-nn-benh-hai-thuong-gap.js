// Công nghệ 10 (Nông nghiệp), chương 5: Một số bệnh hại cây trồng thường gặp.
const r = String.raw;

export default {
  title: "Một số bệnh hại cây trồng thường gặp",
  goals: [
    r`Phân biệt được bệnh do nấm, do vi khuẩn và do virus.`,
    r`Nhận biết được triệu chứng, điều kiện phát sinh của bệnh đạo ôn, bạc lá lúa, khảm lá sắn, thán thư, héo xanh.`,
    r`Đề xuất được biện pháp phòng trừ phù hợp và tính được tỉ lệ cây bị bệnh.`,
  ],
  blocks: [
    { type: "heading", text: "Bệnh hại do đâu?" },
    {
      type: "table",
      table: {
        head: ["Tác nhân", "Đặc điểm", "Ghi chú khi phòng trừ"],
        rows: [
          ["Nấm", "Lây lan bằng bào tử theo gió, mưa, nước; vết bệnh thường có lớp mốc, chấm nhỏ", "Có thuốc trừ nấm; bệnh mạnh khi trời ẩm"],
          ["Vi khuẩn", "Xâm nhập qua vết thương, lỗ khí; lây theo nước, mưa gió; vết bệnh thường úng nước, có dịch vi khuẩn", "Thuốc trừ nấm thường không trị được; cần thuốc đặc hiệu với vi khuẩn"],
          ["Virus", "Rất nhỏ, chỉ nhân lên trong tế bào sống; lây qua côn trùng môi giới (rầy, bọ phấn, rệp) và qua cây giống, hom giống nhiễm bệnh", "Không có thuốc chữa; phải phòng: giống sạch bệnh, trừ côn trùng môi giới, nhổ bỏ cây bệnh"],
        ],
      },
    },

    { type: "heading", text: "Một số bệnh phổ biến" },
    {
      type: "table",
      table: {
        head: ["Bệnh", "Tác nhân", "Triệu chứng", "Phát sinh mạnh khi"],
        rows: [
          ["Đạo ôn lúa", "Nấm", "Trên lá có vết hình thoi (hình mắt én), giữa màu xám trắng, viền nâu; nặng thì lá cháy. Hại cổ bông làm thối cổ bông, bông bạc", "Trời âm u, sương mù, mưa phùn, độ ẩm cao, nhiệt độ mát; bón thừa đạm"],
          ["Bạc lá lúa", "Vi khuẩn", "Vết bệnh bắt đầu từ chóp lá, mép lá, lan dọc xuống; màu vàng rồi trắng xám, ranh giới với phần lá xanh gợn sóng. Sáng sớm có thể thấy giọt dịch vi khuẩn màu vàng", "Sau mưa giông, gió bão làm lá bị xây xát; bón thừa đạm"],
          ["Khảm lá sắn", "Virus", "Lá có những mảng xanh, vàng xen kẽ loang lổ (khảm), lá nhăn, xoăn, biến dạng; cây còi cọc, củ nhỏ", "Dùng hom giống từ cây bệnh; có nhiều bọ phấn trắng truyền bệnh"],
          ["Thán thư", "Nấm", "Trên quả (xoài, ớt, thanh long...) và lá có vết tròn, lõm, màu nâu đen, lan rộng làm thối quả", "Mưa nhiều, ẩm độ cao; vườn rậm rạp"],
          ["Héo xanh", "Vi khuẩn", "Cây (cà chua, ớt, lạc...) héo rũ đột ngột trong khi lá còn xanh. Cắt ngang gốc thân, nhúng vào cốc nước thấy dòng dịch trắng đục chảy ra", "Đất ẩm, nóng; trồng liên tục nhiều vụ cây cùng họ"],
        ],
      },
    },

    { type: "heading", text: "Biện pháp phòng trừ" },
    {
      type: "list",
      items: [
        r`Đạo ôn: dùng giống kháng; bón phân cân đối, không thừa đạm, bón đủ kali; theo dõi khi thời tiết âm u, ẩm; khi bệnh chớm xuất hiện thì ngừng bón đạm và dùng thuốc trừ nấm đặc hiệu.`,
        r`Bạc lá: dùng giống kháng; không bón thừa đạm, ngừng bón đạm khi thấy bệnh; vệ sinh đồng ruộng, dọn tàn dư cây bệnh; dùng thuốc đặc hiệu trừ vi khuẩn theo hướng dẫn.`,
        r`Khảm lá sắn: chỉ dùng hom giống sạch bệnh, giống kháng; nhổ bỏ, tiêu huỷ cây bệnh ngay khi phát hiện; trừ bọ phấn trắng.`,
        r`Thán thư: tỉa cành cho vườn thông thoáng; thu gom, tiêu huỷ lá, quả bệnh; bao quả; phun thuốc trừ nấm khi cần.`,
        r`Héo xanh: luân canh với lúa nước hoặc cây khác họ; nhổ bỏ cây bệnh, rắc vôi vào hốc; dùng giống kháng hoặc ghép trên gốc kháng bệnh.`,
      ],
    },
    {
      type: "key",
      title: "Điều cần nhớ",
      text: r`Xác định đúng tác nhân trước khi chọn thuốc: nấm dùng thuốc trừ nấm, vi khuẩn dùng thuốc đặc hiệu trừ vi khuẩn, virus thì không có thuốc chữa mà phải phòng. Tỉ lệ bệnh (%) = số cây (lá, quả) bị bệnh : tổng số cây (lá, quả) điều tra × 100.`,
    },

    {
      type: "example",
      q: r`Một vườn cà chua có nhiều cây héo rũ đột ngột vào buổi trưa nắng, lá vẫn còn xanh. Bạn Hùng cắt ngang gốc một cây héo, nhúng vào cốc nước trong thì thấy dòng dịch trắng đục chảy ra. Hùng đếm được 24 cây héo trên tổng số 400 cây. Hãy chẩn đoán bệnh, tính tỉ lệ bệnh và nêu cách xử lí.`,
      steps: [
        r`Triệu chứng héo rũ khi lá còn xanh và dịch trắng đục chảy ra từ vết cắt là dấu hiệu của bệnh héo xanh do vi khuẩn.`,
        r`Tỉ lệ bệnh: $24 : 400 \times 100 = 6\%$.`,
        r`Xử lí ngay: nhổ bỏ cây bệnh, đem tiêu huỷ xa vườn, rắc vôi vào hốc để hạn chế vi khuẩn lây lan.`,
        r`Lâu dài: luân canh với cây khác họ (hoặc lúa nước), dùng giống kháng hoặc cà chua ghép trên gốc kháng bệnh.`,
        r`Kết luận: bệnh héo xanh vi khuẩn, tỉ lệ bệnh 6%; không dùng thuốc trừ nấm vì tác nhân là vi khuẩn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trên lá lúa xuất hiện nhiều vết hình thoi, giữa màu xám trắng, viền nâu. Đợt này trời âm u, có sương mù. Lúa nhiều khả năng bị bệnh`,
      options: [r`bạc lá.`, r`khảm lá.`, r`héo xanh.`, r`đạo ôn.`],
      answer: 3,
      explain: r`Vết hình thoi (mắt én) với tâm xám trắng, viền nâu là triệu chứng điển hình của đạo ôn, bệnh do nấm phát triển mạnh khi trời âm u, ẩm, mát.`,
    },
    {
      kind: "choice",
      q: r`Vì sao bệnh khảm lá sắn không chữa được bằng thuốc mà phải phòng là chính?`,
      options: [
        r`Vì bệnh do virus gây ra, hiện không có thuốc chữa cây đã nhiễm.`,
        r`Vì bệnh do nấm kháng mọi loại thuốc.`,
        r`Vì sắn không hấp thu được thuốc.`,
        r`Vì bệnh tự khỏi sau một vụ.`,
      ],
      answer: 0,
      explain: r`Bệnh khảm lá sắn do virus. Cách phòng là dùng hom sạch bệnh, giống kháng, trừ bọ phấn trắng và nhổ bỏ cây bệnh.`,
    },
    {
      kind: "choice",
      q: r`Điều tra 250 quả xoài thấy 15 quả có vết thán thư. Tỉ lệ quả bị bệnh là`,
      options: [r`15%.`, r`6%.`, r`16,7%.`, r`3,75%.`],
      answer: 1,
      steps: [r`Tỉ lệ bệnh = số quả bệnh : tổng số quả điều tra × 100.`, r`$15 : 250 \times 100 = 6\%$.`, r`Vậy tỉ lệ quả bị bệnh là 6%.`],
    },
    {
      kind: "tf",
      q: r`Sau một trận bão, ruộng lúa nhà ông Bình có nhiều lá bị vàng trắng từ chóp lá và mép lá lan xuống, mép vết bệnh gợn sóng.`,
      statements: [
        {
          text: r`Triệu chứng này phù hợp với bệnh bạc lá lúa do vi khuẩn.`,
          answer: true,
          explain: r`Vết bệnh từ chóp, mép lá lan xuống với ranh giới gợn sóng, bùng phát sau mưa bão là đặc điểm bệnh bạc lá.`,
        },
        {
          text: r`Gió bão làm lá xây xát, tạo đường cho vi khuẩn xâm nhập.`,
          answer: true,
          explain: r`Vi khuẩn bạc lá xâm nhập qua vết thương và lây theo nước, mưa gió.`,
        },
        {
          text: r`Ông Bình nên bón thêm đạm để lúa ra lá mới, át bệnh.`,
          answer: false,
          explain: r`Bón đạm làm bệnh bạc lá nặng thêm. Khi bệnh xuất hiện phải ngừng bón đạm.`,
        },
        {
          text: r`Thuốc trừ nấm thông thường là lựa chọn đúng để trị bệnh này.`,
          answer: false,
          explain: r`Bạc lá do vi khuẩn; phải dùng thuốc đặc hiệu trừ vi khuẩn theo hướng dẫn, thuốc trừ nấm thường không có tác dụng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Biện pháp nào giúp hạn chế bệnh thán thư trên vườn xoài vào mùa mưa?`,
      options: [
        r`Bón thật nhiều phân đạm.`,
        r`Để quả bệnh rụng tự nhiên dưới gốc.`,
        r`Tỉa cành cho thông thoáng, thu gom tiêu huỷ quả bệnh, bao quả.`,
        r`Tưới nước lên tán cây mỗi chiều.`,
      ],
      answer: 2,
      explain: r`Nấm thán thư cần độ ẩm cao và lây từ quả, lá bệnh. Vườn thông thoáng, dọn nguồn bệnh, bao quả giúp giảm bệnh. Để quả bệnh dưới gốc hay tưới lên tán làm bệnh lan mạnh hơn.`,
    },
  ],
};

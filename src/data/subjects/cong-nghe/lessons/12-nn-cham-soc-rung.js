// Công nghệ 12 (Nông nghiệp), chương 2: Kĩ thuật chăm sóc rừng.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Kĩ thuật chăm sóc rừng",
  goals: [
    r`Nêu được thời gian chăm sóc và các công việc chăm sóc rừng trồng: làm cỏ, xới đất, bón phân, tỉa cành, tỉa thưa, trồng dặm, bảo vệ.`,
    r`Giải thích được mục đích của từng công việc.`,
    r`Tính được tỉ lệ sống, số cây cần trồng dặm và mật độ còn lại sau tỉa thưa.`,
  ],
  blocks: [
    { type: "heading", text: "Khi nào phải chăm sóc?" },
    {
      type: "text",
      text: r`Rừng trồng cần chăm sóc liên tục ngay sau khi trồng, thường trong 3 đến 4 năm đầu, cho đến khi tán cây khép lại. Khi tán đã khép, bóng râm dưới tán tự kìm cỏ dại, cây đủ sức tự lớn. Những năm đầu cây còn nhỏ, cỏ mọc mạnh nên phải chăm sóc nhiều lần trong năm; những năm sau giảm dần số lần.`,
    },
    {
      type: "key",
      title: "Mục đích chung",
      text: r`Chăm sóc rừng là tạo cho cây trồng đủ ánh sáng, nước và dinh dưỡng, loại bỏ những gì tranh giành hoặc phá hại cây, để cây sống nhiều, lớn nhanh và sớm thành rừng.`,
    },

    { type: "heading", text: "Các công việc chăm sóc" },
    {
      type: "table",
      table: {
        head: ["Công việc", "Cách làm", "Mục đích"],
        rows: [
          ["Làm rào bảo vệ", "Rào quanh khu rừng mới trồng, cắm biển báo", "Ngăn trâu bò, người giẫm phá cây non"],
          ["Làm cỏ, phát dây leo", "Nhổ, phát cỏ quanh gốc; phát cỏ dại, dây leo, cây bụi lấn át cây trồng", "Cây trồng không bị tranh nước, dinh dưỡng, ánh sáng, không bị dây leo quấn"],
          ["Xới đất, vun gốc", "Xới nhẹ lớp đất quanh gốc, không làm đứt rễ; vun đất vào gốc", "Đất tơi xốp, thoáng khí, giữ ẩm tốt, rễ phát triển"],
          ["Bón phân thúc", "Bón quanh gốc theo hình chiếu tán, rồi lấp đất", "Bổ sung dinh dưỡng cho cây lớn nhanh"],
          ["Tỉa cành", "Cắt cành mọc thấp, cành khô, cành sâu bệnh, sát thân, vết cắt gọn", "Thân thẳng, ít mắt gỗ, giảm sâu bệnh"],
          ["Tỉa thưa", "Chặt bớt cây xấu, cong queo, sâu bệnh, bị chèn ép khi rừng quá dày", "Cây còn lại đủ ánh sáng, chỗ lớn, cho gỗ to và tốt"],
          ["Trồng dặm", "Trồng cây mới vào chỗ cây đã chết, thường trong năm đầu, dùng cây cùng loài, cùng tuổi", "Bảo đảm đủ mật độ, rừng đều"],
          ["Phòng trừ sâu bệnh, phòng cháy", "Kiểm tra định kì, xử lí sớm khi có sâu bệnh; phát dọn vật liệu dễ cháy trong mùa khô", "Giữ cho rừng an toàn"],
        ],
      },
    },
    {
      type: "key",
      title: "Phân biệt dễ nhầm",
      text: r`Tỉa cành là cắt bớt cành trên một cây. Tỉa thưa là chặt bớt cả cây trong rừng. Trồng dặm là trồng thêm cây vào chỗ cây chết, làm tăng số cây; tỉa thưa thì làm giảm số cây.`,
    },

    { type: "heading", text: "Tính toán khi chăm sóc" },
    {
      type: "key",
      title: "Công thức",
      text: r`Tỉ lệ sống (%) = số cây sống : số cây đã trồng × 100. Số cây cần trồng dặm = số cây đã trồng − số cây sống. Sau tỉa thưa: số cây còn lại = số cây trước khi tỉa × (100% − tỉ lệ tỉa).`,
    },
    {
      type: "example",
      q: r`Một hộ trồng 3 ha keo với mật độ 2 000 cây/ha. Một tháng sau, kiểm tra thấy còn 5 280 cây sống. Tính tỉ lệ sống và số cây cần trồng dặm.`,
      steps: [
        r`Số cây đã trồng: $2\,000 \times 3 = 6\,000$ cây.`,
        r`Tỉ lệ sống: $5\,280 : 6\,000 \times 100 = 88\%$.`,
        r`Số cây chết: $6\,000 - 5\,280 = 720$ cây.`,
        r`Kết luận: tỉ lệ sống 88%, cần trồng dặm 720 cây vào đúng các chỗ cây chết.`,
      ],
    },
    {
      type: "example",
      q: r`Rừng keo trên được nuôi để lấy gỗ lớn. Khi rừng khép tán, chủ rừng tỉa thưa 50% số cây, chọn chặt các cây xấu. Coi như mọi chỗ cây chết đã được trồng dặm đủ. Tính mật độ còn lại và diện tích bình quân mỗi cây được dùng trước và sau khi tỉa.`,
      steps: [
        r`Trước khi tỉa: 2 000 cây/ha, mỗi cây chiếm $10\,000 : 2\,000 = 5$ m².`,
        r`Mật độ sau khi tỉa: $2\,000 \times (100\% - 50\%) = 1\,000$ cây/ha.`,
        r`Sau khi tỉa, mỗi cây chiếm $10\,000 : 1\,000 = 10$ m².`,
        r`Kết luận: còn 1 000 cây/ha, chỗ của mỗi cây tăng từ 5 m² lên 10 m², gấp đôi, nên cây còn lại có thêm ánh sáng, nước và dinh dưỡng để lớn to.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc chặt bớt những cây cong queo, sâu bệnh khi rừng trồng đã quá dày gọi là`,
      options: [r`tỉa cành.`, r`tỉa thưa.`, r`trồng dặm.`, r`xới đất.`],
      answer: 1,
      explain: r`Chặt bớt cả cây để giảm mật độ là tỉa thưa. Tỉa cành chỉ cắt cành, trồng dặm thì làm tăng số cây.`,
    },
    {
      kind: "choice",
      q: r`Vì sao chăm sóc rừng trồng thường chỉ cần kéo dài đến khi rừng khép tán?`,
      options: [
        r`Vì sau khi khép tán cây không cần nước nữa.`,
        r`Vì khi khép tán, rừng hết bị sâu bệnh.`,
        r`Vì khi khép tán là khai thác được ngay.`,
        r`Vì tán khép tạo bóng râm kìm cỏ dại, cây đã đủ sức tự lớn.`,
      ],
      answer: 3,
      explain: r`Bóng râm dưới tán làm cỏ dại khó mọc, cây đã lớn nên không bị lấn át. Rừng vẫn cần nước, vẫn có thể bị sâu bệnh và chưa đến tuổi khai thác.`,
    },
    {
      kind: "choice",
      q: r`Một khu rừng trồng 4 ha, mật độ 1 600 cây/ha. Sau khi trồng, đếm được 5 760 cây sống. Tỉ lệ sống là`,
      options: [r`90%.`, r`80%.`, r`10%.`, r`111%.`],
      answer: 0,
      steps: [
        r`Số cây đã trồng: $1\,600 \times 4 = 6\,400$ cây.`,
        r`Tỉ lệ sống: $5\,760 : 6\,400 \times 100 = 90\%$.`,
        r`Vậy tỉ lệ sống là 90%. Con số 10% là tỉ lệ cây chết, 111% là do chia ngược.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một rừng thông trồng 2 năm tuổi, mật độ trồng 2 500 cây/ha, diện tích 2 ha. Kiểm tra thấy 400 cây đã chết, cỏ tranh mọc cao lấn át cây, nhiều cây có cành sát gốc.`,
      statements: [
        {
          text: r`Tỉ lệ sống của rừng là 92%.`,
          answer: true,
          steps: [
            r`Số cây đã trồng: $2\,500 \times 2 = 5\,000$ cây. Số cây sống: $5\,000 - 400 = 4\,600$ cây.`,
            r`Tỉ lệ sống: $4\,600 : 5\,000 \times 100 = 92\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Cần trồng dặm 400 cây, dùng cây cùng loài.`,
          answer: true,
          explain: r`Trồng dặm đúng số cây đã chết, vào đúng chỗ cây chết, dùng cây cùng loài để rừng đều.`,
        },
        {
          text: r`Nên tỉa thưa ngay vì rừng có nhiều cỏ tranh.`,
          answer: false,
          explain: r`Cỏ tranh lấn át thì phải làm cỏ, phát dọn. Tỉa thưa là chặt bớt cây trồng khi rừng đã khép tán và quá dày, chưa cần ở rừng 2 tuổi đang thiếu cây.`,
        },
        {
          text: r`Cắt các cành sát gốc giúp thân cây thẳng, gỗ ít mắt.`,
          answer: true,
          explain: r`Tỉa cành thấp giúp cây dồn sức lên thân chính, thân thẳng, ít mắt gỗ, đồng thời thông thoáng, giảm sâu bệnh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một rừng keo mật độ 1 600 cây/ha được tỉa thưa 25% số cây. Mật độ còn lại là`,
      options: [r`400 cây/ha.`, r`1 575 cây/ha.`, r`1 200 cây/ha.`, r`2 000 cây/ha.`],
      answer: 2,
      steps: [
        r`Số cây còn lại = số cây trước khi tỉa × (100% − tỉ lệ tỉa).`,
        r`$1\,600 \times 75\% = 1\,200$ cây/ha.`,
        r`Vậy còn 1 200 cây/ha. Con số 400 là số cây bị chặt, không phải số cây còn lại.`,
      ],
    },
  ],
};

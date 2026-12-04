// Công nghệ 11 (Công nghiệp), chương 6: Hệ thống nhiên liệu, đánh lửa và khởi động.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Hệ thống nhiên liệu, đánh lửa và khởi động",
  goals: [
    r`Mô tả được hệ thống nhiên liệu động cơ xăng (dùng bộ chế hoà khí và phun xăng điện tử) và động cơ diesel.`,
    r`Nêu được nhiệm vụ, các bộ phận chính của hệ thống đánh lửa và giải thích vì sao chỉ động cơ xăng mới có.`,
    r`Nêu được nhiệm vụ và các cách khởi động động cơ đốt trong.`,
  ],
  blocks: [
    { type: "heading", text: "1. Hệ thống nhiên liệu động cơ xăng" },
    {
      type: "key",
      title: "Nhiệm vụ",
      text: r`Cung cấp hoà khí (hỗn hợp xăng và không khí) sạch, có lượng và tỉ lệ phù hợp với từng chế độ làm việc của động cơ (khởi động, chạy không tải, tăng tốc, chạy đều...).`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Dùng bộ chế hoà khí", "Phun xăng điện tử"],
        rows: [
          ["Đường đi của xăng", "Thùng xăng → bầu lọc → bơm xăng → bộ chế hoà khí → đường ống nạp → xi lanh", "Thùng xăng → bơm xăng điện → bầu lọc → bộ điều chỉnh áp suất → vòi phun → đường nạp hoặc thẳng vào xi lanh"],
          ["Tạo hoà khí", "Không khí đi qua chỗ thắt (họng khuếch tán) chạy nhanh, áp suất giảm, hút xăng ra, xé tơi và trộn đều", "Vòi phun điện từ phun xăng có áp suất thành sương mù"],
          ["Điều khiển lượng xăng", "Bằng cơ khí (bướm ga, các gíclơ)", "Bộ điều khiển điện tử (ECU) tính lượng xăng từ tín hiệu các cảm biến"],
          ["Ưu, nhược", "Đơn giản, rẻ, nhưng tỉ lệ hoà khí kém chính xác", "Hoà khí đúng tỉ lệ ở mọi chế độ: tiết kiệm xăng, ít khí độc, công suất tốt; nhưng phức tạp, đắt hơn"],
        ],
      },
    },
    {
      type: "text",
      text: r`Các cảm biến thường gặp trong hệ thống phun xăng: cảm biến lưu lượng (hoặc áp suất) khí nạp, tốc độ động cơ, nhiệt độ nước làm mát, vị trí bướm ga, lượng oxygen trong khí thải. ECU đọc các tín hiệu này để quyết định phun bao nhiêu và phun lúc nào. Ngày nay hầu hết ô tô và xe máy mới đều dùng phun xăng điện tử.`,
    },
    {
      type: "example",
      q: r`Để xăng cháy hết, cần khoảng 14,7 kg không khí cho 1 kg xăng. Lấy khối lượng riêng của không khí là 1,2 kg/m³. Đốt hết 1 kg xăng cần khoảng bao nhiêu mét khối không khí?`,
      steps: [
        r`Khối lượng không khí cần: khoảng 14,7 kg.`,
        r`Thể tích không khí: $V = m : D = 14{,}7 : 1{,}2$.`,
        r`$V = 12{,}25$ m³.`,
        r`Kết luận: khoảng 12 m³ không khí, nhiều hơn cả một căn phòng nhỏ. Vì vậy bầu lọc khí bẩn, tắc thì động cơ thiếu không khí, xăng cháy không hết, xe yếu và tốn xăng.`,
      ],
    },

    { type: "heading", text: "2. Hệ thống nhiên liệu động cơ diesel" },
    {
      type: "list",
      items: [
        r`Đường đi của nhiên liệu: thùng nhiên liệu → bơm chuyển nhiên liệu → bầu lọc → bơm cao áp → vòi phun → buồng cháy. Phần nhiên liệu thừa theo đường dầu hồi về thùng.`,
        r`Bơm cao áp tạo áp suất rất cao và định lượng nhiên liệu cho từng xi lanh. Vòi phun phun nhiên liệu tơi sương vào buồng cháy vào cuối kì nén.`,
        r`Không khí được nạp riêng qua bầu lọc khí vào xi lanh; nhiên liệu và không khí chỉ hoà trộn trong buồng cháy.`,
        r`Động cơ diesel hiện đại dùng hệ thống phun nhiên liệu điều khiển điện tử, với một ống chứa nhiên liệu áp suất cao chung cho các vòi phun.`,
      ],
    },
    {
      type: "key",
      title: "Yêu cầu với nhiên liệu diesel phun vào",
      text: r`Đúng lượng, đúng thời điểm, áp suất cao, phun tơi sương và phân bố đều trong buồng cháy. Nhiên liệu phải thật sạch vì bơm cao áp và vòi phun rất chính xác, một hạt bụi nhỏ cũng làm chúng hỏng.`,
    },

    { type: "heading", text: "3. Hệ thống đánh lửa" },
    {
      type: "text",
      text: r`Hệ thống đánh lửa tạo ra tia lửa điện cao áp ở bugi đúng thời điểm (cuối kì nén) để đốt cháy hoà khí trong xi lanh động cơ xăng. Động cơ diesel không cần vì nhiên liệu tự bốc cháy.`,
    },
    {
      type: "list",
      items: [
        r`Nguồn điện: ắc quy và máy phát điện (hoặc manheto ở một số xe máy, máy nhỏ).`,
        r`Bộ điều khiển đánh lửa: quyết định thời điểm đánh lửa; ngày nay là mạch điện tử.`,
        r`Biến áp đánh lửa (bô bin): tăng điện áp từ khoảng 12 V lên hàng chục nghìn vôn.`,
        r`Bugi: hai điện cực đặt cách nhau một khe nhỏ trong buồng cháy; điện áp cao làm tia lửa phóng qua khe.`,
      ],
    },

    { type: "heading", text: "4. Hệ thống khởi động" },
    {
      type: "text",
      text: r`Động cơ đốt trong không tự quay được từ trạng thái đứng yên: phải có kì nạp, kì nén trước rồi mới có kì cháy. Hệ thống khởi động quay trục khuỷu đến một tốc độ nhất định để động cơ tự nổ và làm việc được.`,
    },
    {
      type: "table",
      table: {
        head: ["Cách khởi động", "Dùng ở"],
        rows: [
          ["Bằng tay: tay quay, dây giật, cần đạp", "Máy nhỏ, xe máy đời cũ, máy cắt cỏ"],
          ["Bằng động cơ điện: ắc quy cấp điện cho động cơ khởi động, bánh răng của nó ăn khớp với vành răng bánh đà rồi tự tách ra khi động cơ đã nổ", "Phổ biến nhất: ô tô, xe máy"],
          ["Bằng động cơ phụ hoặc khí nén", "Động cơ diesel cỡ lớn (tàu thuỷ, máy phát lớn)"],
        ],
      },
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ thống nhiên liệu động cơ diesel, bộ phận nào tạo áp suất rất cao cho nhiên liệu?`,
      options: [r`Bơm cao áp.`, r`Bầu lọc khí.`, r`Bugi.`, r`Bộ chế hoà khí.`],
      answer: 0,
      explain: r`Bơm cao áp nén nhiên liệu tới áp suất rất cao và định lượng cho từng xi lanh, rồi đưa tới vòi phun. Bugi và bộ chế hoà khí là của động cơ xăng.`,
    },
    {
      kind: "choice",
      q: r`Vì sao động cơ diesel không có hệ thống đánh lửa?`,
      options: [
        r`Vì động cơ diesel chạy bằng điện.`,
        r`Vì động cơ diesel không có kì nén.`,
        r`Vì nhiên liệu phun vào không khí đã bị nén nóng sẽ tự bốc cháy.`,
        r`Vì động cơ diesel dùng bộ chế hoà khí.`,
      ],
      answer: 2,
      explain: r`Không khí bị nén mạnh nên rất nóng; nhiên liệu diesel phun vào tự bốc cháy, không cần tia lửa điện.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về hệ thống nhiên liệu và đánh lửa của động cơ xăng.`,
      statements: [
        {
          text: r`Ở hệ thống phun xăng điện tử, bộ điều khiển (ECU) tính lượng xăng phun dựa vào tín hiệu từ các cảm biến.`,
          answer: true,
          explain: r`ECU đọc tín hiệu lưu lượng khí nạp, tốc độ động cơ, nhiệt độ... để tính lượng xăng và thời điểm phun.`,
        },
        {
          text: r`Bô bin (biến áp đánh lửa) làm giảm điện áp để bugi không bị cháy.`,
          answer: false,
          explain: r`Bô bin tăng điện áp từ khoảng 12 V lên hàng chục nghìn vôn, đủ để tia lửa phóng qua khe bugi.`,
        },
        {
          text: r`Phun xăng điện tử giúp tiết kiệm xăng và giảm khí độc so với bộ chế hoà khí.`,
          answer: true,
          explain: r`Lượng xăng được tính chính xác ở mọi chế độ nên xăng cháy tốt hơn, ít thừa.`,
        },
        {
          text: r`Tia lửa ở bugi được tạo ra vào đầu kì nạp.`,
          answer: false,
          explain: r`Tia lửa được tạo ra vào cuối kì nén, khi hoà khí đã bị nén, để đốt cháy hoà khí.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nhiệm vụ của hệ thống khởi động là`,
      options: [
        r`dừng động cơ khi không dùng.`,
        r`làm mát động cơ lúc mới nổ.`,
        r`tăng điện áp cho bugi.`,
        r`quay trục khuỷu đến một tốc độ nhất định để động cơ tự nổ và làm việc được.`,
      ],
      answer: 3,
      explain: r`Động cơ đứng yên không tự quay được vì chưa có kì nạp, nén. Hệ thống khởi động quay trục khuỷu ban đầu cho tới khi động cơ tự nổ.`,
    },
    {
      kind: "choice",
      q: r`Cần khoảng 14,7 kg không khí để đốt hết 1 kg xăng. Đốt hết 2 kg xăng cần khoảng bao nhiêu kg không khí?`,
      options: [r`7,35 kg.`, r`29,4 kg.`, r`16,7 kg.`, r`14,7 kg.`],
      answer: 1,
      steps: [r`Lượng không khí tỉ lệ với lượng xăng: $2 \times 14{,}7$.`, r`$= 29{,}4$ kg không khí.`],
    },
  ],
};

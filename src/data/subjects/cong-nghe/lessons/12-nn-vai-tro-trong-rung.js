// Công nghệ 12 (Nông nghiệp), chương 2: Vai trò, nhiệm vụ của trồng và chăm sóc rừng.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Vai trò, nhiệm vụ của trồng và chăm sóc rừng",
  goals: [
    r`Trình bày được vai trò của trồng rừng và chăm sóc rừng.`,
    r`Nêu được các nhiệm vụ chính của trồng và chăm sóc rừng ở nước ta.`,
    r`Tính được diện tích rừng cần trồng thêm để đạt một tỉ lệ che phủ mục tiêu.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải trồng rừng?" },
    {
      type: "text",
      text: r`Rừng tự nhiên còn lại cần được giữ nguyên để bảo tồn và phòng hộ. Trong khi đó, xã hội vẫn cần gỗ, giấy, củi và nhiều lâm sản khác, còn nhiều vùng đồi núi đã trọc cần được phủ xanh trở lại. Trồng rừng giải quyết cả hai việc: có thêm rừng để che phủ đất, và có rừng trồng để khai thác thay cho rừng tự nhiên.`,
    },

    { type: "heading", text: "Vai trò của trồng rừng" },
    {
      type: "list",
      items: [
        r`Phục hồi rừng đã mất, phủ xanh đất trống, đồi núi trọc, nâng tỉ lệ che phủ rừng.`,
        r`Tạo rừng phòng hộ: chống xói mòn, giữ nước đầu nguồn, chắn gió, chắn cát, chắn sóng ven biển.`,
        r`Cung cấp gỗ và lâm sản cho công nghiệp chế biến, xây dựng, xuất khẩu, nhờ đó giảm sức ép khai thác lên rừng tự nhiên.`,
        r`Cải thiện môi trường: điều hoà khí hậu, hấp thụ carbon dioxide, tạo cảnh quan.`,
        r`Tạo việc làm và thu nhập cho người dân miền núi, trung du và ven biển.`,
      ],
    },

    { type: "heading", text: "Vai trò của chăm sóc rừng" },
    {
      type: "text",
      text: r`Trồng xong chưa phải là có rừng. Cây non mới trồng rất yếu: cỏ dại tranh nước, tranh ánh sáng; trâu bò giẫm, ăn; sâu bệnh, hạn hán dễ làm cây chết. Chăm sóc giúp cây con sống được, lớn nhanh, sớm khép tán thành rừng. Rừng đã khép tán vẫn cần tỉa cành, tỉa thưa để cây còn lại cho gỗ tốt.`,
    },
    {
      type: "key",
      title: "Trồng và chăm sóc đi cùng nhau",
      text: r`Trồng rừng tạo ra cây, chăm sóc rừng giữ cây sống và giúp cây thành rừng. Trồng mà không chăm sóc thì tỉ lệ cây sống thấp, tốn công trồng lại.`,
    },

    { type: "heading", text: "Nhiệm vụ của trồng và chăm sóc rừng" },
    {
      type: "table",
      table: {
        head: ["Nhiệm vụ", "Nội dung"],
        rows: [
          ["Trồng rừng phòng hộ", "Trồng và phục hồi rừng ở đầu nguồn, vùng đất dốc, ven biển, ven sông; ưu tiên loài cây bản địa, nhiều tầng"],
          ["Trồng rừng sản xuất", "Trồng rừng cung cấp gỗ cho chế biến; dùng giống tốt; chuyển dần sang trồng rừng gỗ lớn"],
          ["Trồng lại rừng", "Trồng ngay sau khai thác rừng trồng, sau khi rừng bị cháy, bị phá"],
          ["Trồng cây phân tán", "Trồng cây ở ven đường, quanh nhà, trường học, đất vườn, bờ ruộng; nước ta có đề án trồng một tỉ cây xanh giai đoạn 2021 - 2025"],
          ["Chăm sóc rừng trồng", "Chăm sóc liên tục những năm đầu đến khi rừng khép tán; tỉa thưa, tỉa cành, phòng trừ sâu bệnh, phòng cháy"],
          ["Khoanh nuôi, làm giàu rừng", "Giúp rừng nghèo tự phục hồi, trồng bổ sung cây có giá trị"],
        ],
      },
    },

    { type: "heading", text: "Tính diện tích rừng cần trồng thêm" },
    {
      type: "key",
      title: "Cách tính",
      text: r`Diện tích có rừng cần đạt = tổng diện tích tự nhiên × tỉ lệ che phủ mục tiêu. Diện tích cần trồng thêm = diện tích có rừng cần đạt − diện tích có rừng hiện nay. Nếu biết trước một phần cây trồng sẽ chết thì phải trồng nhiều hơn để bù.`,
    },
    {
      type: "example",
      q: r`Một huyện có tổng diện tích tự nhiên 60 000 ha, hiện có 23 400 ha rừng. Huyện đặt mục tiêu đạt tỉ lệ che phủ rừng 45% sau 5 năm, chỉ bằng cách trồng rừng mới trên đất trống, diện tích rừng hiện có giữ nguyên. Tính tỉ lệ che phủ hiện nay, diện tích cần trồng thêm và diện tích trồng trung bình mỗi năm.`,
      steps: [
        r`Tỉ lệ che phủ hiện nay: $23\,400 : 60\,000 \times 100 = 39\%$.`,
        r`Diện tích có rừng cần đạt: $60\,000 \times 45\% = 27\,000$ ha.`,
        r`Diện tích cần trồng thêm: $27\,000 - 23\,400 = 3\,600$ ha.`,
        r`Mỗi năm trồng trung bình: $3\,600 : 5 = 720$ ha.`,
        r`Kết luận: hiện nay che phủ 39%, cần trồng thêm 3 600 ha, trung bình 720 ha mỗi năm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao trồng rừng sản xuất góp phần bảo vệ rừng tự nhiên?`,
      options: [
        r`Vì rừng trồng làm rừng tự nhiên lớn nhanh hơn.`,
        r`Vì rừng trồng cung cấp gỗ, giảm nhu cầu khai thác gỗ từ rừng tự nhiên.`,
        r`Vì rừng trồng không bao giờ bị khai thác.`,
        r`Vì rừng trồng thay thế hoàn toàn vai trò bảo tồn của rừng tự nhiên.`,
      ],
      answer: 1,
      explain: r`Rừng trồng sản xuất được khai thác theo chu kì để lấy gỗ. Có nguồn gỗ này thì không cần khai thác rừng tự nhiên. Tuy vậy rừng trồng không thay được rừng tự nhiên về đa dạng sinh học.`,
    },
    {
      kind: "choice",
      q: r`Chăm sóc rừng trong những năm đầu sau khi trồng nhằm mục đích chính là`,
      options: [
        r`giúp cây con sống được, lớn nhanh và sớm khép tán thành rừng.`,
        r`khai thác gỗ sớm hơn.`,
        r`làm cho rừng có nhiều cỏ dại che phủ đất.`,
        r`thay thế việc trồng rừng.`,
      ],
      answer: 0,
      explain: r`Cây non yếu, dễ bị cỏ dại lấn át, bị trâu bò phá, bị hạn. Chăm sóc giữ cho cây sống và lớn nhanh đến khi tán cây khép lại.`,
    },
    {
      kind: "choice",
      q: r`Ở vùng đầu nguồn, đất dốc, nhiệm vụ trồng rừng nên ưu tiên là`,
      options: [
        r`trồng một loài cây mọc nhanh để khai thác trắng sau vài năm.`,
        r`để đất trống cho cỏ tự mọc.`,
        r`trồng cây ăn quả ngắn ngày.`,
        r`trồng rừng phòng hộ nhiều tầng, ưu tiên loài cây bản địa.`,
      ],
      answer: 3,
      explain: r`Đầu nguồn cần rừng giữ đất, giữ nước lâu dài. Rừng nhiều tầng, cây bản địa che phủ đất liên tục. Khai thác trắng ở đất dốc làm xói mòn mạnh.`,
    },
    {
      kind: "tf",
      q: r`Một tỉnh có tổng diện tích tự nhiên 800 000 ha, hiện có 336 000 ha rừng. Tỉnh muốn đạt tỉ lệ che phủ 45%, diện tích rừng hiện có được giữ nguyên.`,
      statements: [
        {
          text: r`Tỉ lệ che phủ rừng hiện nay của tỉnh là 42%.`,
          answer: true,
          steps: [r`$336\,000 : 800\,000 \times 100 = 42\%$.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Để đạt 45%, tỉnh cần có tổng cộng 380 000 ha rừng.`,
          answer: false,
          steps: [r`Diện tích có rừng cần đạt: $800\,000 \times 45\% = 360\,000$ ha.`, r`Không phải 380 000 ha. Phát biểu sai.`],
        },
        {
          text: r`Tỉnh cần trồng thêm 24 000 ha rừng.`,
          answer: true,
          steps: [r`Cần đạt 360 000 ha, hiện có 336 000 ha.`, r`Trồng thêm: $360\,000 - 336\,000 = 24\,000$ ha. Phát biểu đúng.`],
        },
        {
          text: r`Trồng xong 24 000 ha là chắc chắn đạt mục tiêu, không cần chăm sóc thêm.`,
          answer: false,
          explain: r`Cây mới trồng có thể chết vì hạn, cỏ dại, trâu bò, sâu bệnh. Phải chăm sóc và trồng dặm thì diện tích trồng mới thành rừng thật.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trồng cây xanh ở ven đường, sân trường, quanh nhà được gọi là`,
      options: [r`trồng rừng phòng hộ.`, r`trồng lại rừng.`, r`trồng cây phân tán.`, r`làm giàu rừng.`],
      answer: 2,
      explain: r`Cây trồng rải rác, không tập trung thành rừng, gọi là cây phân tán. Đây cũng là một nhiệm vụ của trồng rừng, góp phần cải thiện môi trường và cung cấp gỗ, củi tại chỗ.`,
    },
  ],
};

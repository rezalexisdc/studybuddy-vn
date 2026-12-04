// Công nghệ 12 (Nông nghiệp), chương 6: Kĩ thuật ương nuôi cá, tôm giống.
const r = String.raw;

export default {
  title: "Kĩ thuật ương nuôi cá, tôm giống",
  goals: [
    r`Phân biệt được cá bột, cá hương, cá giống và hai giai đoạn ương cá.`,
    r`Trình bày được các bước ương cá giống trong ao và ương tôm giống.`,
    r`Tính được số cá bột cần thả từ số cá giống cần có và tỉ lệ sống.`,
  ],
  blocks: [
    { type: "heading", text: "Ương nuôi giống là gì?" },
    {
      type: "text",
      text: r`Cá bột vừa nở chỉ dài vài milimet, rất yếu, chưa thể thả thẳng vào ao nuôi lớn. Ương nuôi là chăm sóc con non trong ao nhỏ hoặc bể, với mật độ cao, thức ăn phù hợp và được bảo vệ kĩ, cho đến khi chúng đủ lớn và khoẻ để đem nuôi thương phẩm.`,
    },
    {
      type: "key",
      title: "Ba cỡ cá, hai giai đoạn ương",
      text: r`Cá bột: cá mới nở được vài ngày, vừa tiêu hết noãn hoàng và bắt đầu ăn thức ăn bên ngoài. Cá hương: cá đã ương từ cá bột khoảng 3 đến 4 tuần, dài cỡ vài centimet. Cá giống: cá đã ương thêm từ cá hương khoảng 1 đến 2 tháng nữa, đủ cỡ để thả nuôi thương phẩm. Giai đoạn 1 là ương cá bột lên cá hương; giai đoạn 2 là ương cá hương lên cá giống.`,
    },

    { type: "heading", text: "Các bước ương cá giống trong ao" },
    {
      type: "list",
      items: [
        r`Chuẩn bị ao: ao ương nhỏ, bờ chắc, dễ tháo cạn. Tát cạn, vét bùn, bón vôi, phơi đáy để diệt mầm bệnh và địch hại. Lấy nước vào qua lưới lọc thật mịn.`,
        r`Gây màu nước: bón phân để tảo và động vật phù du nhỏ (như luân trùng) phát triển. Đây là thức ăn tự nhiên vừa cỡ miệng cá bột.`,
        r`Thả cá bột: thả khi thức ăn tự nhiên trong ao đang nhiều, vào lúc trời mát, sau khi cân bằng nhiệt độ nước trong túi và ngoài ao.`,
        r`Cho ăn: ngoài thức ăn tự nhiên, cho ăn thêm thức ăn dạng bột mịn (bột đậu nành, thức ăn công nghiệp dạng bột) té đều khắp ao. Cá lớn dần thì chuyển sang mảnh, viên cỡ nhỏ.`,
        r`Quản lí: diệt địch hại như bọ gạo, nòng nọc, cá tạp; theo dõi màu nước, oxygen; quan sát cá ăn và bơi để phát hiện bệnh sớm.`,
        r`Luyện cá và thu: trước khi thu vài ngày, kéo lưới dồn cá lại một lúc rồi thả ra, làm vài lần. Cá quen chịu chật, thải bớt phân, nên khoẻ hơn khi vận chuyển.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Giai đoạn 1: cá bột lên cá hương", "Giai đoạn 2: cá hương lên cá giống"],
        rows: [
          ["Mật độ thả", "Rất cao", "Thấp hơn nhiều"],
          ["Thức ăn chính", "Thức ăn tự nhiên (phù du) và bột mịn", "Thức ăn công nghiệp dạng mảnh, viên nhỏ"],
          ["Tỉ lệ sống", "Thấp, cá rất yếu và dễ bị ăn", "Cao hơn, cá đã khoẻ"],
          ["Điều cần chú ý nhất", "Thức ăn vừa cỡ miệng, diệt địch hại", "Đủ thức ăn, mật độ hợp lí, phòng bệnh"],
        ],
      },
    },

    { type: "heading", text: "Ương tôm giống" },
    {
      type: "text",
      text: r`Tôm giống được sản xuất trong trại giống ven biển. Ấu trùng tôm được ương trong bể nước biển đã xử lí sạch, đi lần lượt qua các giai đoạn nauplius, zoea, mysis, postlarvae. Thức ăn thay đổi theo giai đoạn: tảo cho zoea, thêm ấu trùng Artemia cho mysis và postlarvae, kèm thức ăn nhân tạo. Nước phải giữ sạch, nhiệt độ và độ mặn ổn định, sục khí liên tục.`,
    },
    {
      type: "list",
      items: [
        r`Tôm postlarvae được ương đến cỡ đủ để bán, thường là PL12 trở lên, kiểm tra bệnh rồi mới xuất cho người nuôi.`,
        r`Nhiều hộ nuôi tôm thâm canh còn ương tiếp tôm giống trong ao ương nhỏ hoặc bể lót bạt có mái che vài tuần, rồi mới chuyển sang ao nuôi lớn. Ở chỗ hẹp, tôm nhỏ dễ chăm sóc, dễ bảo vệ, tỉ lệ sống cao hơn, và thời gian tôm phải ở ao lớn được rút ngắn.`,
        r`Trước khi xuất bán hoặc chuyển ao, tôm giống được thuần dần với nhiệt độ, độ mặn của nơi nuôi để không bị sốc.`,
      ],
    },

    {
      type: "example",
      q: r`Một hộ có ao ương rộng 500 m² và muốn thu được 40 000 cá hương. Tỉ lệ sống dự kiến khi ương từ cá bột lên cá hương là 50%. Cần thả bao nhiêu cá bột, với mật độ bao nhiêu con/m²?`,
      steps: [
        r`Số cá hương thu được = số cá bột thả × tỉ lệ sống, nên số cá bột = số cá hương : tỉ lệ sống.`,
        r`Số cá bột cần thả: $40\,000 : 50\% = 40\,000 : 0{,}5 = 80\,000$ con.`,
        r`Mật độ thả: $80\,000 : 500 = 160$ con/m².`,
        r`Kết luận: thả 80 000 cá bột, tức 160 con/m². Thực tế người ta thường thả dư thêm một ít để phòng hao hụt nhiều hơn dự kiến.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cá hương là`,
      options: [
        r`cá vừa nở, còn noãn hoàng.`,
        r`cá bột đã được ương khoảng 3 đến 4 tuần.`,
        r`cá đã đạt cỡ thương phẩm.`,
        r`cá bố mẹ đã thành thục.`,
      ],
      answer: 1,
      explain: r`Thứ tự là cá bột, rồi cá hương (sau khoảng 3 đến 4 tuần ương), rồi cá giống. Cá thương phẩm là cá đã nuôi đến cỡ bán.`,
    },
    {
      kind: "choice",
      q: r`Vì sao phải gây màu nước ao ương trước khi thả cá bột?`,
      options: [
        r`Để tạo tảo và động vật phù du nhỏ làm thức ăn tự nhiên vừa cỡ miệng cá bột.`,
        r`Để nước ao mặn hơn.`,
        r`Để diệt hết vi khuẩn trong ao.`,
        r`Để cá bột không cần oxygen.`,
      ],
      answer: 0,
      explain: r`Miệng cá bột rất nhỏ, hợp nhất với các sinh vật phù du nhỏ. Bón phân gây màu giúp chúng phát triển đúng lúc thả cá.`,
    },
    {
      kind: "choice",
      q: r`Một hộ cần 12 000 cá giống để thả nuôi. Tỉ lệ sống khi ương cá bột lên cá hương là 40%, khi ương cá hương lên cá giống là 80%. Cần thả ít nhất bao nhiêu cá bột?`,
      options: [r`15 000 con.`, r`30 000 con.`, r`37 500 con.`, r`3 840 con.`],
      answer: 2,
      steps: [
        r`Số cá hương cần có: $12\,000 : 80\% = 15\,000$ con.`,
        r`Số cá bột cần thả: $15\,000 : 40\% = 37\,500$ con.`,
        r`Kiểm tra: $37\,500 \times 40\% \times 80\% = 12\,000$ con, đúng.`,
        r`Vậy cần ít nhất 37 500 cá bột. Con số 3 840 là do nhân với tỉ lệ sống thay vì chia.`,
      ],
    },
    {
      kind: "tf",
      q: r`Anh Minh chuẩn bị ương cá chép bột trong ao 400 m². Anh dự định làm như sau. Mỗi việc đúng hay sai?`,
      statements: [
        {
          text: r`Lấy nước vào ao qua lưới lọc mịn để ngăn cá tạp, trứng ếch và địch hại.`,
          answer: true,
          explain: r`Cá tạp, nòng nọc, bọ gạo ăn hoặc tranh thức ăn của cá bột. Lọc nước kĩ là cách chặn chúng từ đầu.`,
        },
        {
          text: r`Cho cá bột ăn thức ăn viên cỡ lớn dành cho cá thịt để cá mau lớn.`,
          answer: false,
          explain: r`Viên lớn không vừa miệng cá bột, rơi xuống đáy làm bẩn nước. Phải dùng thức ăn tự nhiên và thức ăn bột mịn.`,
        },
        {
          text: r`Nếu thả 64 000 cá bột thì mật độ thả là 160 con/m².`,
          answer: true,
          steps: [r`Mật độ: $64\,000 : 400 = 160$ con/m².`, r`Phát biểu đúng.`],
        },
        {
          text: r`Với tỉ lệ sống 45%, từ 64 000 cá bột anh thu được hơn 30 000 cá hương.`,
          answer: false,
          steps: [r`Số cá hương: $64\,000 \times 45\% = 28\,800$ con.`, r`$28\,800 < 30\,000$ nên phát biểu sai.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc "luyện cá" (dồn cá vào lưới một lúc rồi thả ra, làm vài lần) trước khi thu cá giống nhằm`,
      options: [
        r`làm cá lớn thêm trước khi bán.`,
        r`đếm chính xác số cá trong ao.`,
        r`đổi màu da cá cho đẹp.`,
        r`giúp cá quen chịu chật, thải bớt phân, khoẻ hơn khi vận chuyển.`,
      ],
      answer: 3,
      explain: r`Khi vận chuyển, cá bị dồn chặt trong túi, thùng. Cá đã được luyện chịu đựng tốt hơn, ruột rỗng nên ít làm bẩn nước, tỉ lệ sống khi vận chuyển cao hơn.`,
    },
  ],
};

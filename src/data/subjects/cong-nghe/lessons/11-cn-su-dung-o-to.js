// Công nghệ 11 (Công nghiệp), chương 7: Sử dụng, bảo dưỡng ô tô và an toàn giao thông.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Sử dụng, bảo dưỡng ô tô và an toàn giao thông",
  goals: [
    r`Nêu được những việc cần kiểm tra trước khi chạy xe và nội dung chính của bảo dưỡng định kì.`,
    r`Tính được quãng đường phản ứng, quãng đường phanh và giải thích vì sao phải giữ khoảng cách, không chạy quá tốc độ.`,
    r`Nêu được các quy tắc an toàn giao thông quan trọng khi đi ô tô.`,
  ],
  blocks: [
    { type: "heading", text: "1. Sử dụng ô tô đúng cách" },
    {
      type: "list",
      items: [
        r`Đọc kĩ sổ hướng dẫn sử dụng của xe: loại nhiên liệu, loại dầu máy, áp suất lốp, lịch bảo dưỡng.`,
        r`Chở đúng số người và tải trọng cho phép. Chở quá tải làm phanh kém, lốp dễ nổ, xe dễ lật.`,
        r`Khởi hành, tăng tốc, phanh từ tốn; chọn số phù hợp với tốc độ và độ dốc. Lái êm vừa an toàn vừa tiết kiệm nhiên liệu, giảm mòn xe.`,
        r`Theo dõi đồng hồ và các đèn báo trên bảng điều khiển. Đèn báo áp suất dầu, nhiệt độ nước, phanh bật sáng thì dừng xe ở nơi an toàn để kiểm tra.`,
      ],
    },
    {
      type: "key",
      title: "Kiểm tra trước khi chạy xe",
      text: r`Mức dầu bôi trơn, nước làm mát, dầu phanh; áp suất và độ mòn của lốp; đèn, còi, gạt mưa; phanh chân, phanh tay; gương chiếu hậu và dây an toàn. Phát hiện bất thường thì sửa trước khi đi.`,
    },

    { type: "heading", text: "2. Bảo dưỡng định kì" },
    {
      type: "text",
      text: r`Bảo dưỡng là kiểm tra, làm sạch, thay thế chi tiết mau mòn và vật tư (dầu, lọc) theo lịch, để phát hiện sớm hư hỏng, giữ xe bền và an toàn. Lịch bảo dưỡng tính theo số kilômét đã chạy hoặc theo thời gian, cái nào đến trước thì làm trước.`,
    },
    {
      type: "table",
      table: {
        head: ["Hạng mục", "Việc làm thường gặp"],
        rows: [
          ["Động cơ", "Thay dầu máy và lọc dầu; thay lọc gió; kiểm tra dây đai, bugi"],
          ["Làm mát", "Kiểm tra mức nước, ống nước, két nước; thay nước làm mát theo lịch"],
          ["Phanh", "Kiểm tra độ mòn má phanh, đĩa phanh; mức và chất lượng dầu phanh"],
          ["Lốp, treo, lái", "Kiểm tra áp suất, độ mòn lốp, đảo lốp; kiểm tra giảm chấn, các khớp lái"],
          ["Điện", "Kiểm tra ắc quy, đèn, còi, các đèn báo"],
        ],
      },
    },
    {
      type: "example",
      q: r`Hãng xe khuyên thay dầu máy sau mỗi 5 000 km. Một gia đình chạy trung bình 40 km mỗi ngày. Sau bao nhiêu ngày thì phải thay dầu? Nếu sổ hướng dẫn ghi thêm "hoặc sau 6 tháng, tuỳ điều kiện nào đến trước" thì nên thay khi nào?`,
      steps: [
        r`Số ngày để chạy đủ 5 000 km: $5\,000 : 40 = 125$ ngày.`,
        r`125 ngày là khoảng hơn 4 tháng, đến trước mốc 6 tháng.`,
        r`Điều kiện nào đến trước thì làm theo điều kiện đó.`,
        r`Kết luận: thay dầu sau khoảng 125 ngày (khoảng 4 tháng), không chờ đến 6 tháng.`,
      ],
    },

    { type: "heading", text: "3. Quãng đường dừng xe" },
    {
      type: "key",
      title: "Quãng đường dừng = quãng đường phản ứng + quãng đường phanh",
      text: r`Từ lúc thấy nguy hiểm đến lúc chân đạp phanh, người lái cần một khoảng thời gian phản ứng $t$ (thường khoảng 1 giây); xe vẫn chạy nguyên tốc độ: $s_1 = v \cdot t$. Sau đó xe giảm tốc với gia tốc $a$ đến khi dừng: $s_2 = \dfrac{v^2}{2a}$. Tính $v$ bằng m/s (chia km/h cho 3,6).`,
    },
    {
      type: "example",
      q: r`Ô tô chạy 72 km/h. Thời gian phản ứng của người lái là 1 giây, khi phanh xe giảm tốc với gia tốc $5$ m/s². Tính quãng đường dừng xe. Nếu người lái đã uống rượu bia, thời gian phản ứng tăng lên 2 giây, quãng đường dừng là bao nhiêu?`,
      steps: [
        r`Đổi tốc độ: $72 : 3{,}6 = 20$ m/s.`,
        r`Quãng đường phản ứng: $s_1 = 20 \times 1 = 20$ m.`,
        r`Quãng đường phanh: $s_2 = \dfrac{20^2}{2 \times 5} = \dfrac{400}{10} = 40$ m. Quãng đường dừng: $20 + 40 = 60$ m.`,
        r`Khi phản ứng 2 giây: $s_1 = 20 \times 2 = 40$ m, quãng đường dừng $40 + 40 = 80$ m.`,
        r`Kết luận: 60 m khi tỉnh táo, 80 m khi đã uống rượu bia, dài thêm 20 m, đủ để gây một vụ đâm xe.`,
      ],
    },
    {
      type: "text",
      text: r`Quãng đường phanh tỉ lệ với bình phương tốc độ: chạy nhanh gấp đôi thì quãng đường phanh dài gấp bốn. Đường ướt, lốp mòn, phanh kém làm gia tốc phanh nhỏ đi và quãng đường phanh còn dài hơn nữa.`,
    },

    { type: "heading", text: "4. Quy tắc an toàn giao thông" },
    {
      type: "list",
      items: [
        r`Mọi người trên xe thắt dây an toàn. Trẻ nhỏ ngồi ghế dành cho trẻ em ở hàng ghế sau.`,
        r`Đã uống rượu bia thì không lái xe. Pháp luật Việt Nam cấm người điều khiển ô tô có nồng độ cồn trong máu hoặc hơi thở.`,
        r`Không dùng điện thoại khi lái xe. Không lái xe khi mệt mỏi, buồn ngủ.`,
        r`Đi đúng làn, đúng tốc độ cho phép; giữ khoảng cách an toàn với xe phía trước, nhất là khi trời mưa.`,
        r`Bật đèn xi nhan trước khi chuyển hướng; nhường đường cho người đi bộ, xe ưu tiên.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Việc nào không thuộc kiểm tra trước khi chạy xe?`,
      options: [
        r`Kiểm tra áp suất lốp.`,
        r`Kiểm tra mức dầu bôi trơn, nước làm mát.`,
        r`Thử đèn, còi, phanh.`,
        r`Đại tu, thay piston và xéc măng.`,
      ],
      answer: 3,
      explain: r`Đại tu động cơ là sửa chữa lớn, chỉ làm khi động cơ đã mòn nhiều. Ba việc còn lại nên làm trước mỗi chuyến đi.`,
    },
    {
      kind: "choice",
      q: r`Ô tô chạy 54 km/h, thời gian phản ứng 1 giây, gia tốc phanh $5$ m/s². Quãng đường dừng xe là`,
      options: [r`37,5 m.`, r`22,5 m.`, r`15 m.`, r`54 m.`],
      answer: 0,
      steps: [
        r`$54 : 3{,}6 = 15$ m/s.`,
        r`Quãng đường phản ứng: $15 \times 1 = 15$ m. Quãng đường phanh: $\dfrac{15^2}{2 \times 5} = \dfrac{225}{10} = 22{,}5$ m.`,
        r`Quãng đường dừng: $15 + 22{,}5 = 37{,}5$ m.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhận định về tốc độ và quãng đường dừng xe.`,
      statements: [
        {
          text: r`Nếu tốc độ tăng gấp đôi thì quãng đường phanh cũng chỉ tăng gấp đôi.`,
          answer: false,
          steps: [r`$s_2 = \dfrac{v^2}{2a}$: tỉ lệ với $v^2$.`, r`$v$ gấp đôi thì $v^2$ gấp bốn, nên quãng đường phanh gấp bốn. Phát biểu sai.`],
        },
        {
          text: r`Ở 90 km/h, với thời gian phản ứng 1 giây và gia tốc phanh $5$ m/s², quãng đường dừng xe là 87,5 m.`,
          answer: true,
          steps: [
            r`$90 : 3{,}6 = 25$ m/s. Quãng đường phản ứng: $25$ m.`,
            r`Quãng đường phanh: $\dfrac{25^2}{10} = 62{,}5$ m. Tổng: $25 + 62{,}5 = 87{,}5$ m. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Uống rượu bia làm thời gian phản ứng dài ra, nên quãng đường dừng xe dài hơn.`,
          answer: true,
          explain: r`Quãng đường phản ứng $s_1 = v \cdot t$ tăng theo thời gian phản ứng, trong lúc đó xe vẫn chạy nguyên tốc độ.`,
        },
        {
          text: r`Trên đường ướt, quãng đường phanh ngắn hơn trên đường khô.`,
          answer: false,
          explain: r`Đường ướt làm lốp kém bám, gia tốc phanh nhỏ hơn nên quãng đường phanh dài hơn. Vì vậy trời mưa phải giảm tốc độ và giữ khoảng cách xa hơn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một xe được khuyên thay dầu sau mỗi 10 000 km. Xe chạy trung bình 50 km mỗi ngày. Sau khoảng bao nhiêu ngày phải thay dầu?`,
      options: [r`500 ngày.`, r`100 ngày.`, r`200 ngày.`, r`50 ngày.`],
      answer: 2,
      steps: [r`Số ngày: $10\,000 : 50$.`, r`$= 200$ ngày.`],
    },
    {
      kind: "choice",
      q: r`Hành vi nào đúng khi đi ô tô?`,
      options: [
        r`Chỉ người lái cần thắt dây an toàn.`,
        r`Mọi người trên xe đều thắt dây an toàn, trẻ nhỏ ngồi ghế dành cho trẻ em.`,
        r`Cho trẻ nhỏ ngồi trong lòng người lớn ở ghế trước.`,
        r`Tháo dây an toàn khi đi quãng đường ngắn.`,
      ],
      answer: 1,
      explain: r`Khi va chạm, người không thắt dây có thể bị văng ra hoặc đập vào trong xe. Trẻ nhỏ ngồi trong lòng người lớn rất nguy hiểm vì người lớn không giữ nổi trẻ khi xe va chạm.`,
    },
  ],
};

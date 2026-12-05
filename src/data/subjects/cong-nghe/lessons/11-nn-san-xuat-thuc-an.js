// Công nghệ 11 (Nông nghiệp), chương 3: Sản xuất và chế biến thức ăn chăn nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Sản xuất và chế biến thức ăn chăn nuôi",
  goals: [
    r`Nêu được mục đích của chế biến thức ăn chăn nuôi.`,
    r`Mô tả được một số phương pháp chế biến: nghiền, ủ chua, ủ men, kiềm hoá rơm bằng urea, ép viên, xử lí nhiệt.`,
    r`Nêu được một số ứng dụng công nghệ trong sản xuất thức ăn chăn nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "1. Vì sao phải chế biến thức ăn?" },
    {
      type: "list",
      items: [
        r`Làm thức ăn dễ ăn, ngon miệng hơn, vật nuôi ăn được nhiều hơn.`,
        r`Tăng khả năng tiêu hoá: làm mềm xơ, phá vỡ vỏ hạt cứng.`,
        r`Khử chất độc, chất kháng dinh dưỡng và mầm bệnh có trong nguyên liệu.`,
        r`Dự trữ được lâu, chủ động thức ăn cho mùa khan hiếm (mùa đông thiếu cỏ).`,
        r`Tận dụng phụ phẩm nông nghiệp (rơm, thân cây ngô, bã sắn...), giảm chi phí.`,
      ],
    },

    { type: "heading", text: "2. Các phương pháp chế biến" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Tác dụng", "Dùng cho"],
        rows: [
          ["Vật lí: cắt ngắn, nghiền", "Băm, cắt cỏ; nghiền hạt ngô, thóc thành bột", "Dễ ăn, dễ trộn, tiêu hoá tốt hơn", "Mọi vật nuôi"],
          ["Xử lí nhiệt", "Rang, luộc, hấp", "Khử chất kháng dinh dưỡng (ví dụ trong hạt đậu tương sống), diệt mầm bệnh, làm chín tinh bột", "Đậu tương, khoai, sắn"],
          ["Ủ chua", "Nén chặt thức ăn xanh trong hố, túi kín, không có không khí; vi khuẩn lactic lên men tạo acid", "Thức ăn giữ được lâu, mùi chua thơm, vật nuôi thích ăn", "Cỏ, thân cây ngô cho trâu bò"],
          ["Ủ men", "Trộn bột tinh bột với nấm men, ủ một thời gian", "Thức ăn thơm, mềm, dễ tiêu hơn", "Bột ngô, bột sắn cho lợn"],
          ["Kiềm hoá rơm bằng urea", "Hoà urea vào nước, tưới đều lên rơm, nén chặt, ủ kín", "Rơm mềm, dễ tiêu hơn; tăng nitrogen cho vi sinh vật dạ cỏ", "Chỉ cho trâu bò, dê cừu"],
          ["Ép viên", "Trộn bột nguyên liệu, làm ẩm, ép qua khuôn thành viên rồi sấy khô", "Ít rơi vãi, không bị vật nuôi chọn ăn, dễ bảo quản và vận chuyển", "Thức ăn công nghiệp cho lợn, gà, cá"],
        ],
      },
    },
    {
      type: "key",
      title: "Ủ chua cần gì để thành công?",
      text: r`Nguyên liệu đủ đường để vi khuẩn lactic lên men (cỏ, thân cây ngô còn xanh); độ ẩm vừa phải (thức ăn quá ướt thì phơi tái bớt); băm ngắn và nén thật chặt để đuổi hết không khí; đậy kín không cho nước mưa và không khí lọt vào. Có không khí thì nấm mốc phát triển, thức ăn hỏng.`,
    },
    {
      type: "text",
      text: r`Rơm kiềm hoá bằng urea chỉ cho gia súc nhai lại ăn, vì vi sinh vật dạ cỏ mới dùng được nitrogen từ urea. Lợn, gà ăn urea dễ bị ngộ độc. Phải trộn đều, cho ăn tăng dần và không cho ăn quá lượng khuyến cáo.`,
    },

    { type: "heading", text: "3. Sản xuất thức ăn công nghiệp" },
    {
      type: "list",
      items: [
        r`Nhà máy thức ăn chăn nuôi theo dây chuyền: kiểm tra nguyên liệu → nghiền → cân và phối trộn theo công thức (có máy tính tính công thức tối ưu về dinh dưỡng và giá) → ép viên → làm nguội, sấy → đóng bao, ghi nhãn.`,
        r`Công nghệ lên men vi sinh: tạo protein đơn bào (từ nấm men, vi khuẩn), sản xuất amino acid (lysine, methionine), enzyme, chế phẩm probiotic bổ sung vào thức ăn.`,
        r`Tận dụng phụ phẩm: bã bia, bã đậu, rỉ mật, phụ phẩm chế biến thuỷ sản được xử lí thành nguyên liệu thức ăn.`,
      ],
    },

    {
      type: "example",
      q: r`Cần kiềm hoá 500 kg rơm khô. Theo một hướng dẫn thường dùng, mỗi 100 kg rơm cần 4 kg urea hoà trong 80 lít nước. Tính lượng urea và lượng nước cần dùng, và nêu các bước làm.`,
      steps: [
        r`500 kg rơm gấp $500 : 100 = 5$ lần 100 kg.`,
        r`Urea: $5 \times 4 = 20$ kg. Nước: $5 \times 80 = 400$ lít.`,
        r`Hoà tan hết 20 kg urea trong 400 lít nước sạch.`,
        r`Rải rơm từng lớp vào hố hoặc túi ủ, tưới đều dung dịch, nén chặt, rồi đậy kín.`,
        r`Ủ khoảng 1 đến 2 tuần, khi lấy ra để rơm thoáng bớt mùi ammonia rồi cho trâu bò ăn tăng dần.`,
        r`Kết luận: cần 20 kg urea và 400 lít nước.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Điều kiện quan trọng nhất để ủ chua thức ăn xanh thành công là`,
      options: [
        r`phơi thức ăn thật khô giòn.`,
        r`để hở cho không khí lưu thông.`,
        r`trộn thêm nhiều urea.`,
        r`nén chặt và đậy kín để không có không khí.`,
      ],
      answer: 3,
      explain: r`Vi khuẩn lactic lên men tốt trong điều kiện không có không khí. Để hở thì nấm mốc phát triển. Phơi khô giòn thì không đủ ẩm để lên men.`,
    },
    {
      kind: "choice",
      q: r`Rơm kiềm hoá bằng urea dùng phù hợp nhất cho`,
      options: [r`lợn con.`, r`trâu, bò.`, r`gà thịt.`, r`gà đẻ.`],
      answer: 1,
      explain: r`Chỉ vi sinh vật dạ cỏ của gia súc nhai lại dùng được nitrogen từ urea. Lợn và gia cầm ăn urea có thể bị ngộ độc.`,
    },
    {
      kind: "tf",
      q: r`Một hộ cần ủ urea cho 300 kg rơm, theo hướng dẫn 4 kg urea và 80 lít nước cho mỗi 100 kg rơm.`,
      statements: [
        {
          text: r`Cần 12 kg urea.`,
          answer: true,
          steps: [r`$300 : 100 = 3$.`, r`$3 \times 4 = 12$ kg urea. Phát biểu đúng.`],
        },
        {
          text: r`Cần 320 lít nước.`,
          answer: false,
          steps: [r`$3 \times 80 = 240$ lít nước.`, r`Không phải 320 lít. Phát biểu sai.`],
        },
        {
          text: r`Sau khi tưới dung dịch nên để rơm ngoài trời cho thoáng trong lúc ủ.`,
          answer: false,
          explain: r`Phải nén chặt và ủ kín để ammonia từ urea tác động vào rơm. Để hở thì ammonia bay mất, rơm không được xử lí.`,
        },
        {
          text: r`Rơm sau khi kiềm hoá mềm hơn và trâu bò tiêu hoá tốt hơn rơm chưa xử lí.`,
          answer: true,
          explain: r`Ammonia làm mềm, phá bớt liên kết của xơ, đồng thời bổ sung nitrogen cho vi sinh vật dạ cỏ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ép viên thức ăn có tác dụng nào sau đây?`,
      options: [
        r`Giảm rơi vãi, vật nuôi không chọn ăn riêng từng thành phần, dễ bảo quản và vận chuyển.`,
        r`Làm tăng hàm lượng protein của nguyên liệu.`,
        r`Biến xơ thành tinh bột.`,
        r`Thay thế hoàn toàn việc phối trộn theo công thức.`,
      ],
      answer: 0,
      explain: r`Ép viên chỉ đổi hình dạng thức ăn, không làm tăng protein hay đổi xơ thành tinh bột. Vẫn phải phối trộn theo công thức trước khi ép.`,
    },
    {
      kind: "choice",
      q: r`Vì sao hạt đậu tương thường phải rang hoặc xử lí nhiệt trước khi cho lợn, gà ăn?`,
      options: [
        r`Để tăng lượng xơ trong hạt.`,
        r`Để hạt nhẹ hơn khi vận chuyển.`,
        r`Để khử chất kháng dinh dưỡng có trong hạt sống, giúp tiêu hoá protein tốt hơn.`,
        r`Để tạo vi khuẩn lactic.`,
      ],
      answer: 2,
      explain: r`Hạt đậu tương sống có chất cản trở tiêu hoá protein. Nhiệt làm mất tác dụng của chất này. Vi khuẩn lactic liên quan đến ủ chua, không phải rang.`,
    },
  ],
};

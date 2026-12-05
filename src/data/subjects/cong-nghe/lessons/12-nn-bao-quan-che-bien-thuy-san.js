// Công nghệ 12 (Nông nghiệp), chương 8: Bảo quản và chế biến sản phẩm thuỷ sản.
const r = String.raw;

export default {
  title: "Bảo quản và chế biến sản phẩm thuỷ sản",
  goals: [
    r`Giải thích được vì sao thuỷ sản nhanh hỏng và nguyên lí chung của các phương pháp bảo quản.`,
    r`Trình bày được các phương pháp bảo quản (lạnh, đông lạnh, làm khô, ướp muối) và chế biến (nước mắm, fillet đông lạnh, tôm chua, đồ hộp).`,
    r`Chọn được phương pháp bảo quản, chế biến phù hợp với một tình huống.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao thuỷ sản rất nhanh hỏng?" },
    {
      type: "text",
      text: r`Thịt cá, tôm chứa nhiều nước và protein, cấu trúc lại lỏng lẻo. Sau khi con vật chết, enzyme có sẵn trong cơ thể và vi sinh vật trên da, mang, ruột bắt đầu phân giải thịt. Ở nhiệt độ thường, chỉ sau vài giờ thuỷ sản đã ươn, có mùi và mất giá trị. Bảo quản là giữ cho sản phẩm tươi lâu hơn. Chế biến là biến nguyên liệu thành sản phẩm mới, để được lâu hơn, tiện dùng hơn và bán được giá hơn.`,
    },
    {
      type: "key",
      title: "Nguyên lí chung của bảo quản",
      text: r`Mọi phương pháp bảo quản đều nhằm kìm hãm hoặc tiêu diệt vi sinh vật và làm chậm hoạt động của enzyme. Có ba cách chính: hạ nhiệt độ (bảo quản lạnh, đông lạnh), lấy bớt nước (làm khô), tăng nồng độ muối (ướp muối).`,
    },

    { type: "heading", text: "Các phương pháp bảo quản" },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Thời gian giữ được"],
        rows: [
          ["Bảo quản lạnh", "Ướp đá hoặc để trong kho mát, giữ sản phẩm ở khoảng 0 đến 4 °C, không đóng băng", "Ngắn: vài ngày"],
          ["Đông lạnh", "Làm đông nhanh rồi giữ ở −18 °C hoặc thấp hơn, nước trong sản phẩm đóng băng", "Dài: nhiều tháng"],
          ["Làm khô", "Phơi nắng hoặc sấy để giảm lượng nước trong sản phẩm", "Dài: nhiều tháng"],
          ["Ướp muối", "Trộn hoặc ngâm với muối, muối rút nước ra và kìm hãm vi sinh vật", "Khá dài, tuỳ lượng muối"],
        ],
      },
    },
    {
      type: "list",
      items: [
        r`Bảo quản lạnh giữ được độ tươi và hương vị gần như ban đầu, nhưng chỉ làm chậm chứ không dừng được vi sinh vật. Hợp với hàng bán tươi trong vài ngày.`,
        r`Đông lạnh giữ được lâu nhất mà vẫn gần với sản phẩm tươi. Đổi lại cần kho lạnh, tốn điện và phải giữ lạnh liên tục từ nhà máy đến người mua.`,
        r`Làm khô và ướp muối rẻ, dễ làm, không cần kho lạnh. Nhưng sản phẩm thay đổi nhiều về mùi vị và độ mềm. Phơi nắng còn phụ thuộc thời tiết và dễ bị bụi, ruồi; sấy thì chủ động và sạch hơn.`,
      ],
    },

    { type: "heading", text: "Một số cách chế biến" },
    {
      type: "text",
      text: r`Nước mắm. Cá (thường là cá cơm) được trộn với muối rồi ủ trong thùng, chum nhiều tháng. Hỗn hợp cá và muối đang ủ gọi là chượp. Enzyme protease trong ruột cá và của vi sinh vật cắt dần protein của thịt cá thành các amino acid tan trong nước. Lượng muối cao giữ cho chượp không bị thối. Khi chượp chín, người ta rút lấy nước mắm, lọc và đóng chai.`,
    },
    {
      type: "text",
      text: r`Cá fillet đông lạnh. Fillet là miếng thịt cá đã bỏ đầu, xương, nội tạng. Quy trình gồm: nhận và rửa cá, cắt fillet, lạng da, chỉnh hình miếng cá, kiểm tra và rửa lại, cấp đông, mạ băng (phủ một lớp băng mỏng để miếng cá không bị khô và ít bị oxi hoá), bao gói, rồi bảo quản ở −18 °C hoặc thấp hơn.`,
    },
    {
      type: "text",
      text: r`Tôm chua. Tôm tươi làm sạch được trộn với muối, cơm nếp hoặc xôi, riềng, tỏi, ớt rồi nén kín trong hũ. Vi khuẩn lactic dùng đường từ tinh bột để tạo ra acid lactic. Acid này làm tôm có vị chua và kìm hãm vi khuẩn gây thối. Đây là lên men lactic. Nhiệt độ quyết định tốc độ lên men: ấm thì nhanh chua, lạnh thì chậm.`,
    },
    {
      type: "text",
      text: r`Đồ hộp. Nguyên liệu (cá ngừ, cá nục, cá trích...) được làm sạch, cắt, hấp hoặc rán sơ, xếp vào hộp, rót dầu hoặc nước sốt. Sau đó hộp được hút bớt không khí, ghép mí cho kín rồi mới tiệt trùng ở nhiệt độ cao. Nhiệt diệt vi sinh vật trong hộp, còn mí kín không cho vi sinh vật mới lọt vào. Vì vậy đồ hộp để được rất lâu ở nhiệt độ thường.`,
    },
    {
      type: "key",
      title: "Mỗi sản phẩm dựa trên một nguyên lí",
      text: r`Nước mắm: enzyme thuỷ phân protein cá thành amino acid, trong môi trường nhiều muối. Tôm chua: vi khuẩn lactic lên men tạo acid lactic. Đồ hộp: ghép mí kín rồi tiệt trùng bằng nhiệt. Fillet đông lạnh: cấp đông và giữ ở −18 °C hoặc thấp hơn.`,
    },

    { type: "heading", text: "Một số công nghệ mới" },
    {
      type: "list",
      items: [
        r`Đông lạnh nhanh từng cá thể (IQF, "Individual Quick Freezing"): từng con tôm, từng miếng cá được làm đông riêng rẽ trong thời gian rất ngắn. Nước đóng băng nhanh nên tinh thể đá nhỏ, ít làm rách tế bào. Khi rã đông, sản phẩm ít chảy nước, giữ được độ săn và hương vị. Sản phẩm rời từng miếng, không dính thành khối, dùng bao nhiêu lấy bấy nhiêu.`,
        r`Bao gói khí quyển điều chỉnh (MAP, "Modified Atmosphere Packaging"): không khí trong bao bì được thay bằng hỗn hợp khí khác, thường nhiều $\mathrm{CO_2}$ và $\mathrm{N_2}$, ít hoặc không có $\mathrm{O_2}$. Vi khuẩn cần oxygen phát triển chậm lại, chất béo ít bị oxi hoá, nên sản phẩm giữ lạnh được lâu hơn.`,
        r`Bao gói hút chân không: rút hết không khí trong bao bì trước khi hàn kín, thường dùng cùng với bảo quản lạnh hoặc đông lạnh.`,
      ],
    },

    {
      type: "example",
      q: r`Một hợp tác xã vừa thu 5 tấn tôm thẻ chân trắng. Trong đó 1 tấn sẽ bán tươi cho các chợ trong tỉnh trong 2 ngày tới, 4 tấn bán cho nhà máy để xuất khẩu, dự kiến vài tháng nữa mới đến tay người mua. Nên bảo quản mỗi phần như thế nào?`,
      steps: [
        r`Việc chung ngay sau khi thu: rửa sạch và ướp đá ngay. Tôm để ở nhiệt độ thường vài giờ đã giảm chất lượng.`,
        r`Phần 1 tấn bán trong 2 ngày: chỉ cần bảo quản lạnh (ướp đá trong thùng cách nhiệt). Cách này rẻ, giữ được độ tươi và đủ cho vài ngày.`,
        r`Phần 4 tấn xuất khẩu: vài tháng là quá dài với bảo quản lạnh. Phải đông lạnh và giữ ở −18 °C hoặc thấp hơn.`,
        r`Chọn cách đông lạnh: dùng đông lạnh nhanh IQF để tôm rời từng con, ít chảy nước khi rã đông. Hàng xuất khẩu cần chất lượng này.`,
        r`Kết luận: 1 tấn bán gần thì ướp đá, 4 tấn xuất khẩu thì đông lạnh nhanh và giữ đông liên tục cho đến khi tới tay người mua.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nguyên lí chung của các phương pháp bảo quản thuỷ sản là`,
      options: [
        r`làm tăng lượng nước trong sản phẩm.`,
        r`làm tăng hoạt động của enzyme trong thịt cá, tôm.`,
        r`kìm hãm hoặc tiêu diệt vi sinh vật và làm chậm hoạt động của enzyme.`,
        r`bổ sung thêm protein cho sản phẩm.`,
      ],
      answer: 2,
      explain: r`Thuỷ sản hỏng là do enzyme và vi sinh vật phân giải thịt. Hạ nhiệt độ, làm khô, ướp muối đều nhằm chặn hai tác nhân này. Tăng nước hay tăng hoạt động enzyme thì sản phẩm hỏng nhanh hơn.`,
    },
    {
      kind: "choice",
      q: r`Thuỷ sản đông lạnh được bảo quản ở nhiệt độ nào?`,
      options: [
        r`$-18\,^{\circ}\mathrm{C}$ hoặc thấp hơn.`,
        r`Khoảng 0 đến $4\,^{\circ}\mathrm{C}$.`,
        r`Khoảng $10\,^{\circ}\mathrm{C}$.`,
        r`Nhiệt độ phòng, miễn là bao gói kín.`,
      ],
      answer: 0,
      explain: r`Sản phẩm đông lạnh được giữ ở $-18\,^{\circ}\mathrm{C}$ hoặc thấp hơn để nước đóng băng và vi sinh vật ngừng phát triển. Khoảng 0 đến $4\,^{\circ}\mathrm{C}$ là bảo quản lạnh, chỉ giữ được vài ngày.`,
    },
    {
      kind: "choice",
      q: r`Bản chất của quá trình làm nước mắm là`,
      options: [
        r`vi khuẩn lactic chuyển đường thành acid lactic.`,
        r`tiệt trùng cá bằng nhiệt độ cao trong hộp kín.`,
        r`làm bay hơi hết nước trong thịt cá.`,
        r`enzyme thuỷ phân protein của cá thành amino acid trong môi trường nhiều muối.`,
      ],
      answer: 3,
      explain: r`Trong chượp, protease từ ruột cá và vi sinh vật cắt protein thành amino acid, tạo vị ngọt đạm của nước mắm; muối giữ cho chượp không thối. Lên men lactic là của tôm chua, tiệt trùng trong hộp kín là của đồ hộp.`,
    },
    {
      kind: "tf",
      q: r`Một nhà máy chế biến cá ngừ đóng hộp. Cá được làm sạch, hấp, xếp vào hộp, rót dầu, rồi qua các công đoạn cuối trước khi nhập kho. Nhà máy cũng có một dây chuyền làm tôm đông lạnh IQF.`,
      statements: [
        {
          text: r`Hộp cá phải được ghép mí kín trước rồi mới tiệt trùng.`,
          answer: true,
          explain: r`Nếu tiệt trùng trước rồi mới ghép mí thì vi sinh vật từ không khí lại rơi vào hộp. Ghép kín trước thì sau khi tiệt trùng không còn gì lọt vào được.`,
        },
        {
          text: r`Đồ hộp cá đã tiệt trùng đúng cách vẫn phải giữ trong kho đông lạnh thì mới để được lâu.`,
          answer: false,
          explain: r`Vi sinh vật trong hộp đã bị nhiệt tiêu diệt và hộp kín, nên đồ hộp để được lâu ở nhiệt độ thường, nơi khô mát.`,
        },
        {
          text: r`Trong công nghệ IQF, tôm được làm đông nhanh và rời từng con.`,
          answer: true,
          explain: r`IQF là đông lạnh nhanh từng cá thể: mỗi con tôm đông riêng rẽ, không dính thành khối.`,
        },
        {
          text: r`Làm đông càng chậm thì tinh thể đá càng nhỏ và chất lượng tôm sau rã đông càng tốt.`,
          answer: false,
          explain: r`Ngược lại. Đông chậm tạo tinh thể đá lớn, làm rách tế bào, khi rã đông tôm chảy nhiều nước. Đông nhanh mới cho tinh thể nhỏ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vị chua của món tôm chua chủ yếu do`,
      options: [
        r`muối ăn phản ứng với vỏ tôm.`,
        r`acid lactic do vi khuẩn lactic tạo ra khi lên men đường từ cơm nếp, xôi.`,
        r`riềng và tỏi trộn trong hũ.`,
        r`protein của tôm bị nhiệt làm biến tính.`,
      ],
      answer: 1,
      explain: r`Cơm nếp hoặc xôi cung cấp tinh bột, từ đó có đường cho vi khuẩn lactic tạo acid lactic. Riềng, tỏi, ớt tạo mùi thơm và hạn chế vi khuẩn có hại chứ không tạo vị chua. Tôm chua không qua nấu chín.`,
    },
    {
      kind: "choice",
      q: r`Trong bao gói khí quyển điều chỉnh (MAP), sản phẩm giữ được lâu hơn vì`,
      options: [
        r`bao bì làm sản phẩm đóng băng.`,
        r`bao bì bổ sung muối vào sản phẩm.`,
        r`không khí trong bao được thay bằng hỗn hợp khí ít oxygen, làm chậm vi khuẩn và sự oxi hoá.`,
        r`sản phẩm được tiệt trùng ở nhiệt độ cao sau khi đóng gói.`,
      ],
      answer: 2,
      explain: r`MAP thay không khí trong bao bằng hỗn hợp khí thường nhiều $\mathrm{CO_2}$ và $\mathrm{N_2}$. MAP không làm đông và không tiệt trùng sản phẩm, nên vẫn phải giữ lạnh.`,
    },
  ],
};

// Công nghệ 10 (Công nghiệp), chương 1: Một số công nghệ phổ biến (luyện kim, cơ khí chế tạo, điện, điện tử).
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Một số công nghệ phổ biến",
  goals: [
    r`Trình bày được nội dung cơ bản của công nghệ luyện kim và công nghệ cơ khí chế tạo.`,
    r`Kể được các công nghệ điện: sản xuất, truyền tải, điện – cơ, điện – quang (chiếu sáng), điện – nhiệt, và nêu ví dụ thiết bị cho mỗi loại.`,
    r`Giải thích được vì sao phải tăng điện áp khi truyền tải điện đi xa.`,
  ],
  blocks: [
    { type: "heading", text: "1. Công nghệ luyện kim" },
    {
      type: "text",
      text: r`Luyện kim là công nghệ tách kim loại ra khỏi quặng hoặc từ phế liệu, rồi chế biến thành kim loại hay hợp kim dùng được. Người ta chia thành luyện kim đen (sản xuất gang, thép, tức các hợp kim của sắt) và luyện kim màu (sản xuất nhôm, đồng, kẽm và các kim loại khác).`,
    },
    {
      type: "list",
      items: [
        r`Luyện gang: quặng sắt, than cốc và chất trợ dung được nạp vào lò cao. Than cháy cho nhiệt và tạo chất khử, khử oxide sắt thành sắt. Sắt nóng chảy hoà tan một phần carbon thành gang.`,
        r`Luyện thép: gang lỏng hoặc thép phế được tinh luyện trong lò thổi oxygen hay lò điện hồ quang. Quá trình này làm giảm lượng carbon và tạp chất (lưu huỳnh, phosphorus...).`,
        r`Gang chứa nhiều carbon hơn thép (gang trên khoảng 2,14% carbon). Vì thế gang cứng, giòn, dễ đúc; thép dẻo dai, dễ rèn, cán, hàn hơn.`,
      ],
    },

    { type: "heading", text: "2. Công nghệ cơ khí chế tạo" },
    {
      type: "text",
      text: r`Cơ khí chế tạo dùng các phương pháp gia công để biến phôi kim loại thành chi tiết máy, rồi lắp các chi tiết thành máy móc, thiết bị.`,
    },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Ví dụ sản phẩm"],
        rows: [
          ["Đúc", "Rót kim loại lỏng vào khuôn, để nguội cho đông đặc", "Thân máy bơm, nắp ga, chuông đồng"],
          ["Gia công áp lực", "Dùng lực làm biến dạng dẻo kim loại: rèn, cán, dập, kéo", "Lưỡi cuốc, thép tấm, vỏ nồi"],
          ["Hàn", "Nối các chi tiết kim loại bằng cách nung chảy chỗ nối", "Khung xe, khung nhà thép, bồn chứa"],
          ["Gia công cắt gọt", "Dùng dao cắt bỏ phần kim loại thừa: tiện, phay, khoan, mài", "Trục, bánh răng, bu lông"],
        ],
      },
    },

    { type: "heading", text: "3. Các công nghệ điện" },
    {
      type: "list",
      items: [
        r`Sản xuất điện: biến các dạng năng lượng khác thành điện năng trong nhà máy nhiệt điện (than, khí), thuỷ điện, điện hạt nhân, điện gió, điện mặt trời.`,
        r`Truyền tải điện: đưa điện từ nhà máy đến nơi tiêu thụ bằng đường dây và trạm biến áp. Gần nhà máy, máy biến áp tăng áp nâng điện áp lên rất cao; gần nơi dùng, máy biến áp hạ áp giảm điện áp xuống.`,
        r`Điện – cơ: biến điện năng thành cơ năng nhờ động cơ điện (quạt, máy bơm, máy giặt, thang máy).`,
        r`Điện – quang (chiếu sáng): biến điện năng thành quang năng (đèn sợi đốt, đèn huỳnh quang, đèn LED).`,
        r`Điện – nhiệt: biến điện năng thành nhiệt năng nhờ dây đốt nóng hay cuộn cảm ứng (bàn là, nồi cơm điện, bình nóng lạnh, bếp từ).`,
      ],
    },
    {
      type: "key",
      title: "Vì sao truyền tải điện phải dùng điện áp cao?",
      text: r`Công suất hao phí trên đường dây là $P_{hp} = \dfrac{P^2 R}{U^2}$, với $P$ là công suất cần truyền, $R$ là điện trở dây, $U$ là điện áp truyền tải. Giữ nguyên $P$ và $R$, tăng $U$ lên $n$ lần thì hao phí giảm $n^2$ lần.`,
    },

    { type: "heading", text: "4. Công nghệ điện tử" },
    {
      type: "text",
      text: r`Công nghệ điện tử dùng các linh kiện như điện trở, tụ điện, diode, transistor, vi mạch để xử lí tín hiệu và điều khiển. Nhờ nó mà có điện thoại, máy tính, ti vi, các mạch điều khiển trong máy giặt, ô tô. Điện tử kết hợp với viễn thông giúp truyền thông tin đi xa qua sóng vô tuyến và cáp quang.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một đường dây truyền đi một công suất không đổi. Nếu nâng điện áp truyền tải từ 22 kV lên 110 kV (điện trở dây không đổi) thì công suất hao phí trên dây thay đổi thế nào?`,
      steps: [
        r`Công thức hao phí: $P_{hp} = \dfrac{P^2 R}{U^2}$. $P$ và $R$ không đổi nên hao phí tỉ lệ nghịch với $U^2$.`,
        r`Điện áp tăng: $110 : 22 = 5$ lần.`,
        r`Hao phí giảm: $5^2 = 25$ lần.`,
        r`Kết luận: công suất hao phí giảm 25 lần. Đó là lí do điện được truyền đi xa ở điện áp cao rồi mới hạ áp trước khi đến nhà dân.`,
      ],
    },
    {
      type: "example",
      q: r`Xếp các thiết bị sau vào đúng công nghệ điện: nồi cơm điện, máy bơm nước, bóng đèn LED, máy sấy tóc.`,
      steps: [
        r`Nồi cơm điện chỉ cần làm nóng: công nghệ điện – nhiệt.`,
        r`Máy bơm nước dùng động cơ điện để quay cánh bơm: công nghệ điện – cơ.`,
        r`Bóng đèn LED phát sáng: công nghệ điện – quang (chiếu sáng).`,
        r`Máy sấy tóc vừa có dây đốt nóng tạo nhiệt, vừa có động cơ nhỏ quay quạt: kết hợp điện – nhiệt và điện – cơ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong luyện thép từ gang, người ta chủ yếu cần`,
      options: [
        r`tăng lượng carbon trong gang.`,
        r`giảm lượng carbon và tạp chất trong gang.`,
        r`thêm lưu huỳnh để thép cứng hơn.`,
        r`làm nguội gang thật nhanh.`,
      ],
      answer: 1,
      explain: r`Gang chứa nhiều carbon nên giòn. Luyện thép là đốt bớt carbon và loại bớt tạp chất như lưu huỳnh, phosphorus, nhờ đó thép dẻo dai hơn.`,
    },
    {
      kind: "choice",
      q: r`Phương pháp gia công nào tạo ra chi tiết bằng cách rót kim loại lỏng vào khuôn?`,
      options: [r`Hàn.`, r`Tiện.`, r`Rèn.`, r`Đúc.`],
      answer: 3,
      explain: r`Đúc là rót kim loại lỏng vào khuôn rồi để đông đặc. Hàn dùng để nối chi tiết, tiện là cắt gọt, rèn là gia công áp lực.`,
    },
    {
      kind: "choice",
      q: r`Thiết bị nào dưới đây chủ yếu thuộc công nghệ điện – cơ?`,
      options: [r`Quạt trần.`, r`Bàn là.`, r`Đèn huỳnh quang.`, r`Ấm siêu tốc.`],
      answer: 0,
      explain: r`Quạt trần dùng động cơ điện biến điện năng thành cơ năng làm cánh quay. Bàn là và ấm siêu tốc là điện – nhiệt, đèn huỳnh quang là điện – quang.`,
    },
    {
      kind: "tf",
      q: r`Nói về hệ thống truyền tải điện từ nhà máy đến khu dân cư.`,
      statements: [
        {
          text: r`Gần nhà máy điện, người ta dùng máy biến áp tăng áp.`,
          answer: true,
          explain: r`Tăng điện áp trước khi truyền đi xa để giảm hao phí trên đường dây.`,
        },
        {
          text: r`Nếu điện áp truyền tải tăng gấp đôi (công suất và điện trở dây không đổi) thì hao phí giảm một nửa.`,
          answer: false,
          steps: [
            r`$P_{hp} = \dfrac{P^2 R}{U^2}$, hao phí tỉ lệ nghịch với $U^2$.`,
            r`$U$ tăng 2 lần thì $U^2$ tăng $2^2 = 4$ lần.`,
            r`Hao phí giảm 4 lần chứ không phải 2 lần. Phát biểu sai.`,
          ],
        },
        {
          text: r`Điện được đưa thẳng ở điện áp truyền tải cao vào ổ cắm trong nhà.`,
          answer: false,
          explain: r`Điện áp cao rất nguy hiểm. Trước khi vào khu dân cư, điện phải qua máy biến áp hạ áp.`,
        },
        {
          text: r`Thuỷ điện, điện gió, điện mặt trời đều thuộc khâu sản xuất điện.`,
          answer: true,
          explain: r`Đây là các cách biến năng lượng của nước, gió, ánh sáng mặt trời thành điện năng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Truyền một công suất không đổi trên cùng một đường dây. Muốn hao phí giảm 100 lần thì điện áp truyền tải phải`,
      options: [r`tăng 100 lần.`, r`giảm 10 lần.`, r`tăng 10 lần.`, r`tăng 50 lần.`],
      answer: 2,
      steps: [
        r`Hao phí tỉ lệ nghịch với $U^2$.`,
        r`Muốn hao phí giảm 100 lần thì $U^2$ phải tăng 100 lần.`,
        r`$U$ tăng $\sqrt{100} = 10$ lần.`,
      ],
    },
  ],
};

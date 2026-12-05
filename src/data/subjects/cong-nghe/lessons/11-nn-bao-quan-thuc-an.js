// Công nghệ 11 (Nông nghiệp), chương 3: Bảo quản thức ăn chăn nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Bảo quản thức ăn chăn nuôi",
  goals: [
    r`Nêu được các nguyên nhân làm thức ăn chăn nuôi bị hư hỏng.`,
    r`Mô tả được một số phương pháp bảo quản thức ăn chăn nuôi phổ biến.`,
    r`Vận dụng được cách bảo quản phù hợp cho từng loại thức ăn ở gia đình.`,
  ],
  blocks: [
    { type: "heading", text: "1. Vì sao thức ăn bị hỏng?" },
    {
      type: "table",
      table: {
        head: ["Nguyên nhân", "Biểu hiện, tác hại"],
        rows: [
          ["Độ ẩm cao", "Nấm mốc, vi khuẩn phát triển; thức ăn vón cục, có mùi mốc, đổi màu"],
          ["Nhiệt độ cao", "Thúc đẩy nấm mốc, côn trùng; chất béo bị ôi, vitamin bị phân huỷ"],
          ["Nấm mốc", "Một số nấm mốc (như Aspergillus) sinh độc tố aflatoxin, gây ngộ độc, hại gan, giảm sức đề kháng của vật nuôi"],
          ["Côn trùng, mọt", "Ăn hao hụt, làm vỡ hạt, tạo điều kiện cho nấm mốc"],
          ["Chuột", "Ăn hao, làm rách bao, mang mầm bệnh vào kho"],
          ["Không khí, ánh nắng", "Oxy hoá chất béo làm thức ăn ôi; phân huỷ một số vitamin"],
        ],
      },
    },
    {
      type: "key",
      title: "Nguyên tắc chung",
      text: r`Thức ăn khô, kho mát và thoáng, kín đối với côn trùng và chuột, tránh ánh nắng trực tiếp; dùng thức ăn nhập trước trước, nhập sau sau; không dùng thức ăn đã mốc cho vật nuôi.`,
    },

    { type: "heading", text: "2. Các phương pháp bảo quản" },
    {
      type: "list",
      items: [
        r`Làm khô: phơi hoặc sấy hạt ngô, thóc, sắn lát đến độ ẩm thấp (hạt thường dưới khoảng 13–14%) để nấm mốc, côn trùng khó phát triển. Cỏ có thể phơi thành cỏ khô dự trữ cho mùa đông.`,
        r`Bảo quản trong kho: kho cao ráo, thông thoáng, có kệ kê bao cách nền và cách tường; định kì kiểm tra, diệt chuột, côn trùng.`,
        r`Bảo quản kín: đựng trong silo, thùng, chum, túi kín có thể hút chân không hoặc bơm khí trơ; hạn chế không khí và ẩm.`,
        r`Bảo quản lạnh: thức ăn tươi giàu protein (bột cá tươi, cá tạp, phụ phẩm thịt) cần giữ lạnh hoặc cấp đông.`,
        r`Dùng chất bảo quản cho phép: chất chống mốc, chất chống oxy hoá được trộn vào thức ăn hỗn hợp công nghiệp theo đúng liều quy định.`,
        r`Ủ chua: vừa là chế biến vừa là cách dự trữ thức ăn xanh lâu ngày.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Loại thức ăn", "Cách bảo quản phù hợp"],
        rows: [
          ["Hạt ngô, thóc", "Phơi khô, đựng bao hoặc silo kín, kê cao cách nền"],
          ["Thức ăn hỗn hợp dạng bao", "Để nơi khô mát, kê trên kệ, dùng trong hạn ghi trên bao, buộc kín miệng bao sau khi mở"],
          ["Cỏ xanh dư thừa", "Ủ chua hoặc phơi khô thành cỏ khô"],
          ["Cá tạp, phụ phẩm tươi", "Giữ lạnh, cấp đông hoặc chế biến ngay"],
        ],
      },
    },

    {
      type: "example",
      q: r`Một hộ thu được 2 000 kg ngô hạt có độ ẩm 20%. Họ phơi đến khi độ ẩm còn 13% để bảo quản. Hỏi sau khi phơi còn khoảng bao nhiêu kg ngô? (Coi chỉ có nước bay hơi, chất khô giữ nguyên.)`,
      steps: [
        r`Chất khô chiếm $100\% - 20\% = 80\%$, tức $2\,000 \times 80\% = 1\,600$ kg chất khô.`,
        r`Sau khi phơi, chất khô vẫn là 1 600 kg nhưng chiếm $100\% - 13\% = 87\%$ khối lượng ngô.`,
        r`Khối lượng ngô sau phơi: $1\,600 : 0{,}87 \approx 1\,839$ kg.`,
        r`Lượng nước đã bay hơi: $2\,000 - 1\,839 = 161$ kg.`,
        r`Kết luận: còn khoảng 1 839 kg ngô. Khối lượng giảm nhưng chất dinh dưỡng không mất, và ngô khô bảo quản được lâu hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Độc tố aflatoxin trong thức ăn chăn nuôi do tác nhân nào sinh ra?`,
      options: [r`Chuột.`, r`Một số loài nấm mốc.`, r`Vi khuẩn lactic.`, r`Ánh nắng mặt trời.`],
      answer: 1,
      explain: r`Aflatoxin do một số nấm mốc (như Aspergillus) sinh ra khi thức ăn bị ẩm. Vi khuẩn lactic là vi khuẩn có lợi trong ủ chua.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào giúp hạn chế nấm mốc phát triển trong hạt ngô dự trữ?`,
      options: [
        r`Phơi hoặc sấy hạt đến độ ẩm thấp rồi đựng kín, để nơi khô mát.`,
        r`Tưới nước cho hạt để giữ hạt tươi.`,
        r`Để bao ngô trực tiếp trên nền đất ẩm.`,
        r`Đựng hạt trong bao hở dưới mái tôn nóng.`,
      ],
      answer: 0,
      explain: r`Nấm mốc cần ẩm và ấm. Làm khô hạt, để nơi khô mát, kê cao cách nền là cách cơ bản để chống mốc.`,
    },
    {
      kind: "tf",
      q: r`Về bảo quản thức ăn chăn nuôi:`,
      statements: [
        {
          text: r`Thức ăn đã mốc nhẹ vẫn có thể cho vật nuôi ăn nếu đem phơi lại.`,
          answer: false,
          explain: r`Phơi lại không phá được độc tố nấm mốc đã sinh ra. Thức ăn mốc phải loại bỏ.`,
        },
        {
          text: r`Bao thức ăn nên được kê trên kệ, cách nền và cách tường.`,
          answer: true,
          explain: r`Kê cao, cách tường giúp tránh hơi ẩm từ nền và tường thấm vào bao, và dễ kiểm tra chuột, mọt.`,
        },
        {
          text: r`Nên dùng thức ăn nhập kho trước trước, nhập sau sau.`,
          answer: true,
          explain: r`Dùng theo thứ tự nhập giúp không có bao nào để quá lâu, quá hạn.`,
        },
        {
          text: r`Cá tạp tươi dùng làm thức ăn có thể để ở nhiệt độ phòng nhiều ngày mà không hỏng.`,
          answer: false,
          explain: r`Thức ăn tươi giàu protein ươn hỏng rất nhanh ở nhiệt độ thường; phải giữ lạnh hoặc chế biến ngay.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`1 000 kg thóc có độ ẩm 18% được phơi đến độ ẩm 12% (chỉ có nước bay hơi). Khối lượng thóc sau khi phơi khoảng`,
      options: [r`940 kg.`, r`880 kg.`, r`932 kg.`, r`820 kg.`],
      answer: 2,
      steps: [
        r`Chất khô: $1\,000 \times (100\% - 18\%) = 820$ kg.`,
        r`Sau phơi, chất khô chiếm $100\% - 12\% = 88\%$.`,
        r`Khối lượng thóc: $820 : 0{,}88 \approx 931{,}8$ kg, khoảng 932 kg.`,
        r`Con số 940 kg là do trừ thẳng 6% của 1 000 kg, cách đó sai vì 12% tính trên khối lượng mới.`,
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao thức ăn giàu chất béo để lâu ngoài không khí và ánh nắng dễ có mùi ôi?`,
      options: [
        r`Vì chất béo biến thành tinh bột.`,
        r`Vì chất béo hút hết nước trong không khí.`,
        r`Vì vi khuẩn lactic phát triển mạnh.`,
        r`Vì chất béo bị oxy hoá dưới tác động của oxygen và ánh sáng, nhiệt độ.`,
      ],
      answer: 3,
      explain: r`Oxygen trong không khí, ánh sáng và nhiệt làm chất béo bị oxy hoá, sinh mùi ôi và giảm giá trị dinh dưỡng. Vì vậy cần bảo quản kín, mát, có thể thêm chất chống oxy hoá cho phép.`,
    },
  ],
};

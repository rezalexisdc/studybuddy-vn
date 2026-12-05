// Công nghệ 11 (Nông nghiệp), chương 4: Công nghệ sinh học trong phòng, trị bệnh vật nuôi.
const r = String.raw;

export default {
  title: "Công nghệ sinh học trong phòng, trị bệnh vật nuôi",
  goals: [
    r`Nêu được ứng dụng của công nghệ sinh học trong sản xuất vaccine, nhất là vaccine thế hệ mới.`,
    r`Mô tả được nguyên lí của kit chẩn đoán bệnh bằng PCR và ELISA.`,
    r`Nêu được một số ứng dụng khác của công nghệ sinh học trong trị bệnh vật nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "1. Vaccine" },
    {
      type: "text",
      text: r`Vaccine chứa mầm bệnh đã làm yếu, đã bị giết, hoặc một phần của mầm bệnh. Khi đưa vào cơ thể, vaccine kích thích hệ miễn dịch tạo kháng thể và tế bào nhớ. Lần sau gặp mầm bệnh thật, cơ thể nhận ra và tiêu diệt nhanh, nên vật nuôi không mắc bệnh hoặc mắc nhẹ.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại vaccine", "Cách tạo", "Đặc điểm"],
        rows: [
          ["Vaccine nhược độc (sống)", "Mầm bệnh sống đã làm giảm độc lực", "Tạo miễn dịch mạnh, lâu; cần bảo quản lạnh nghiêm ngặt"],
          ["Vaccine vô hoạt (chết)", "Mầm bệnh đã bị giết bằng nhiệt hoặc hoá chất", "An toàn hơn; miễn dịch thường yếu hơn, phải tiêm nhắc lại"],
          ["Vaccine tái tổ hợp, tiểu đơn vị", "Dùng kĩ thuật gene: đưa gene mã hoá kháng nguyên của mầm bệnh vào vi sinh vật hoặc tế bào để sản xuất riêng phần kháng nguyên", "Không chứa mầm bệnh nguyên vẹn nên rất an toàn"],
          ["Vaccine vector", "Gắn gene kháng nguyên của mầm bệnh vào một virus vô hại (vector)", "Một vaccine có thể phòng được nhiều bệnh"],
          ["Vaccine DNA, mRNA", "Đưa đoạn DNA hoặc mRNA mã hoá kháng nguyên vào cơ thể; tế bào tự tạo kháng nguyên", "Sản xuất nhanh khi có mầm bệnh mới"],
        ],
      },
    },
    {
      type: "key",
      title: "Vaccine thế hệ mới",
      text: r`Vaccine tái tổ hợp, tiểu đơn vị, vector, DNA, mRNA là vaccine thế hệ mới, đều nhờ công nghệ gene. Ưu điểm: an toàn (không dùng mầm bệnh nguyên vẹn), có thể sản xuất nhanh và quy mô lớn, một số loại phòng được nhiều bệnh cùng lúc.`,
    },

    { type: "heading", text: "2. Chẩn đoán bệnh nhanh và chính xác" },
    {
      type: "text",
      text: r`Nhiều bệnh có triệu chứng giống nhau, ví dụ dịch tả lợn châu Phi và dịch tả lợn cổ điển đều làm lợn sốt, xuất huyết. Chẩn đoán đúng mới xử lí đúng. Các kit chẩn đoán dùng công nghệ sinh học cho kết quả nhanh, chính xác.`,
    },
    {
      type: "table",
      table: {
        head: ["Kĩ thuật", "Phát hiện cái gì", "Nguyên lí", "Ứng dụng"],
        rows: [
          ["PCR", "Vật chất di truyền (DNA, RNA) của mầm bệnh", "Nhân bản một đoạn gene đặc trưng của mầm bệnh lên hàng triệu bản sao để phát hiện được, dù mẫu chỉ có rất ít", "Xác định chính xác mầm bệnh, kể cả khi con vật mới nhiễm, chưa có kháng thể"],
          ["ELISA", "Kháng nguyên của mầm bệnh hoặc kháng thể trong máu con vật", "Dựa vào phản ứng đặc hiệu kháng nguyên – kháng thể, có enzyme làm đổi màu để đọc kết quả", "Xét nghiệm nhiều mẫu cùng lúc; kiểm tra con vật đã nhiễm bệnh, hoặc đã có miễn dịch sau tiêm vaccine chưa"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra còn có que thử nhanh (dựa trên phản ứng kháng nguyên – kháng thể) dùng ngay tại trại, cho kết quả trong vài phút, giúp phát hiện sớm để cách li.`,
    },

    { type: "heading", text: "3. Ứng dụng trong trị bệnh" },
    {
      type: "list",
      items: [
        r`Sản xuất kháng sinh, thuốc bằng công nghệ lên men vi sinh vật với quy mô lớn.`,
        r`Kháng thể (như kháng thể đơn dòng, kháng thể từ lòng đỏ trứng) dùng để điều trị hoặc phòng bệnh khẩn cấp.`,
        r`Chế phẩm probiotic (vi sinh vật có lợi) giúp cân bằng hệ vi sinh đường ruột, giảm tiêu chảy, góp phần giảm dùng kháng sinh.`,
        r`Chọn tạo giống vật nuôi kháng bệnh nhờ chỉ thị phân tử.`,
      ],
    },

    {
      type: "example",
      q: r`Một trại lợn có vài con sốt cao, da đỏ, chết nhanh. Bác sĩ thú y lấy mẫu máu gửi phòng xét nghiệm và yêu cầu làm PCR. Vì sao chọn PCR, và kết quả dùng để làm gì?`,
      steps: [
        r`Dấu hiệu sốt cao, xuất huyết có thể gặp ở nhiều bệnh (dịch tả lợn châu Phi, dịch tả lợn cổ điển, tụ huyết trùng...), nhìn triệu chứng khó kết luận.`,
        r`PCR phát hiện đoạn gene đặc trưng của từng mầm bệnh, nên chỉ ra chính xác mầm bệnh nào có trong mẫu.`,
        r`PCR phát hiện được cả khi lượng mầm bệnh rất ít, lợn mới nhiễm, chưa kịp tạo kháng thể.`,
        r`Nếu là dịch tả lợn châu Phi (virus, không có thuốc đặc trị): khoanh vùng, xử lí theo quy định. Nếu là bệnh do vi khuẩn: điều trị kháng sinh phù hợp.`,
        r`Kết luận: PCR giúp chẩn đoán sớm và chính xác để chọn đúng biện pháp xử lí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kĩ thuật PCR dùng trong chẩn đoán bệnh vật nuôi phát hiện`,
      options: [
        r`nhiệt độ cơ thể của con vật.`,
        r`lượng thức ăn con vật đã ăn.`,
        r`màu sắc của da con vật.`,
        r`đoạn vật chất di truyền (DNA, RNA) đặc trưng của mầm bệnh.`,
      ],
      answer: 3,
      explain: r`PCR nhân bản đoạn gene đặc trưng của mầm bệnh để phát hiện, nên rất đặc hiệu và nhạy.`,
    },
    {
      kind: "choice",
      q: r`ELISA hoạt động dựa trên nguyên lí nào?`,
      options: [
        r`Phản ứng đặc hiệu giữa kháng nguyên và kháng thể.`,
        r`Nhân bản DNA bằng enzyme chịu nhiệt.`,
        r`Quan sát mầm bệnh bằng mắt thường.`,
        r`Đo khối lượng con vật.`,
      ],
      answer: 0,
      explain: r`ELISA dựa vào phản ứng kháng nguyên – kháng thể, có enzyme tạo màu để đọc kết quả. Nhân bản DNA là nguyên lí của PCR.`,
    },
    {
      kind: "tf",
      q: r`Về vaccine dùng cho vật nuôi:`,
      statements: [
        {
          text: r`Vaccine tái tổ hợp được tạo nhờ kĩ thuật gene.`,
          answer: true,
          explain: r`Gene mã hoá kháng nguyên được đưa vào vi sinh vật hoặc tế bào để sản xuất kháng nguyên.`,
        },
        {
          text: r`Vaccine tiểu đơn vị chứa mầm bệnh sống nguyên vẹn nên dễ gây bệnh.`,
          answer: false,
          explain: r`Vaccine tiểu đơn vị chỉ chứa một phần kháng nguyên của mầm bệnh, không có mầm bệnh nguyên vẹn, nên rất an toàn.`,
        },
        {
          text: r`Vaccine nhược độc cần được bảo quản lạnh đúng quy định.`,
          answer: true,
          explain: r`Vaccine sống dễ mất hiệu lực khi gặp nóng, nên phải giữ lạnh từ khi sản xuất đến khi dùng.`,
        },
        {
          text: r`Một vaccine vector có thể được thiết kế để phòng nhiều bệnh cùng lúc.`,
          answer: true,
          explain: r`Vector có thể mang gene kháng nguyên của bệnh khác ngoài bệnh của chính nó, nên một lần dùng phòng được nhiều bệnh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Muốn kiểm tra nhanh cả đàn gà xem đã có kháng thể sau khi tiêm vaccine hay chưa, nên dùng kĩ thuật nào?`,
      options: [r`Nhân bản vô tính.`, r`Cấy truyền phôi.`, r`ELISA.`, r`Ủ chua.`],
      answer: 2,
      explain: r`ELISA phát hiện kháng thể trong máu và xét nghiệm được nhiều mẫu cùng lúc, nên phù hợp để kiểm tra miễn dịch sau tiêm phòng.`,
    },
    {
      kind: "choice",
      q: r`Chế phẩm probiotic dùng trong chăn nuôi là`,
      options: [
        r`thuốc kháng sinh liều cao.`,
        r`vi sinh vật có lợi giúp cân bằng hệ vi sinh đường ruột.`,
        r`virus đã làm yếu dùng để tiêm phòng.`,
        r`hoá chất sát trùng chuồng trại.`,
      ],
      answer: 1,
      explain: r`Probiotic là vi sinh vật có lợi, giúp đường ruột khoẻ, giảm tiêu chảy, góp phần giảm dùng kháng sinh. Virus làm yếu là vaccine nhược độc.`,
    },
  ],
};

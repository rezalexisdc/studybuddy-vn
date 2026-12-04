// Công nghệ 10 (Nông nghiệp), chương 3: Công nghệ vi sinh trong sản xuất phân bón.
const r = String.raw;

export default {
  title: "Công nghệ vi sinh trong sản xuất phân bón",
  goals: [
    r`Kể được các nhóm phân vi sinh (cố định đạm, phân giải lân, phân giải chất hữu cơ) và vai trò của vi sinh vật trong từng nhóm.`,
    r`Trình bày được quy trình sản xuất phân vi sinh và quy trình ủ phân hữu cơ (compost) có dùng chế phẩm vi sinh.`,
    r`Tính được lượng chế phẩm vi sinh cần dùng khi ủ phân.`,
  ],
  blocks: [
    { type: "heading", text: "Vi sinh vật làm phân bón như thế nào?" },
    {
      type: "text",
      text: r`Công nghệ vi sinh là dùng vi sinh vật có ích (vi khuẩn, nấm, xạ khuẩn) để tạo ra sản phẩm phục vụ con người. Trong sản xuất phân bón, người ta tuyển chọn những chủng vi sinh vật có khả năng làm tăng chất dinh dưỡng cho cây, nhân chúng lên với số lượng rất lớn rồi đưa vào phân bón.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm phân", "Vi sinh vật", "Vi sinh vật làm gì"],
        rows: [
          ["Phân vi sinh cố định đạm", "Vi khuẩn Rhizobium (cộng sinh trong nốt sần rễ cây họ đậu); vi khuẩn Azotobacter (sống tự do trong đất)", "Chuyển khí nitrogen trong không khí thành hợp chất đạm cây dùng được"],
          ["Phân vi sinh phân giải lân", "Một số loài vi khuẩn (như Bacillus, Pseudomonas) và nấm", "Chuyển lân khó tan trong đất, trong quặng phosphate thành lân dễ tan"],
          ["Phân vi sinh phân giải chất hữu cơ", "Vi sinh vật phân giải cellulose: nấm Trichoderma, xạ khuẩn, một số vi khuẩn", "Phân giải rơm rạ, xác thực vật thành mùn và chất dinh dưỡng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Phân vi sinh cố định đạm chứa Rhizobium được dùng cho cây họ đậu (lạc, đậu tương, đậu xanh). Các nốt sần trên rễ cây họ đậu chính là nơi vi khuẩn sống và cố định đạm, nên trồng cây họ đậu giúp đất giàu đạm hơn.`,
    },

    { type: "heading", text: "Quy trình sản xuất phân vi sinh" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="40" y="10" width="260" height="38" rx="6"/><rect x="40" y="70" width="260" height="38" rx="6"/><rect x="40" y="130" width="260" height="38" rx="6"/><rect x="40" y="190" width="260" height="38" rx="6"/><path d="M170 48 v18 M164 60 l6 6 6-6 M170 108 v18 M164 120 l6 6 6-6 M170 168 v18 M164 180 l6 6 6-6"/></g><g fill="currentColor" font-size="12.5" text-anchor="middle"><text x="170" y="34">1. Tuyển chọn, nhân giống chủng vi sinh vật</text><text x="170" y="94">2. Nhân sinh khối (lên men trong thiết bị)</text><text x="170" y="154">3. Trộn với chất mang đã khử trùng</text><text x="170" y="214">4. Đóng gói, bảo quản nơi mát</text></g></svg>`,
      caption: "Chất mang (thường là than bùn đã xử lí, nghiền nhỏ, khử trùng) giúp vi sinh vật sống được lâu và dễ đưa ra đồng ruộng",
    },
    {
      type: "key",
      title: "Phân hữu cơ vi sinh",
      text: r`Là phân hữu cơ được ủ hoặc phối trộn với chế phẩm vi sinh vật có ích. Loại phân này vừa có chất hữu cơ cải tạo đất, vừa có vi sinh vật giúp tăng chất dinh dưỡng cho cây.`,
    },

    { type: "heading", text: "Ủ phân hữu cơ (compost) với chế phẩm vi sinh" },
    {
      type: "list",
      items: [
        r`Chuẩn bị nguyên liệu: rơm rạ, thân lá cây, phân chuồng, rác hữu cơ; băm nhỏ nguyên liệu to. Chọn chỗ ủ cao ráo, có mái che hoặc bạt phủ.`,
        r`Trộn nguyên liệu với chế phẩm vi sinh theo liều ghi trên bao, tưới nước cho đủ ẩm (khoảng 50 đến 60%: nắm chặt thấy nước rịn qua kẽ tay mà không chảy thành dòng).`,
        r`Đánh thành đống, phủ kín bằng bạt hoặc trát bùn để giữ nhiệt, giữ ẩm.`,
        r`Trong vài ngày đầu, vi sinh vật hoạt động mạnh làm đống ủ nóng lên rõ rệt (có thể trên 50 °C). Nhiệt độ cao diệt mầm bệnh, trứng giun sán và hạt cỏ.`,
        r`Đảo trộn định kì để cung cấp oxygen và cho nguyên liệu phân giải đều; bổ sung nước nếu đống ủ khô.`,
        r`Phân đã hoai: màu nâu đen, tơi xốp, không còn mùi hôi, không còn nhận ra nguyên liệu ban đầu.`,
      ],
    },

    {
      type: "example",
      q: r`Một gia đình ủ 1,5 tấn rơm rạ với 500 kg phân chuồng. Nhãn chế phẩm vi sinh ghi: dùng 1 kg chế phẩm cho 1 tấn nguyên liệu. Mỗi gói chế phẩm nặng 200 g. Cần bao nhiêu gói?`,
      steps: [
        r`Tổng nguyên liệu: $1{,}5$ tấn $+ 0{,}5$ tấn $= 2$ tấn.`,
        r`Lượng chế phẩm: $2 \times 1 = 2$ kg.`,
        r`Đổi ra gam: 2 kg $= 2\,000$ g.`,
        r`Số gói: $2\,000 : 200 = 10$ gói.`,
        r`Kết luận: cần 2 kg chế phẩm, tức 10 gói.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vi khuẩn Rhizobium trong phân vi sinh cố định đạm sống ở đâu?`,
      options: [
        r`Sống tự do trên lá cây lúa.`,
        r`Cộng sinh trong nốt sần ở rễ cây họ đậu.`,
        r`Sống trong ruột giun đất.`,
        r`Sống trong quặng phosphate.`,
      ],
      answer: 1,
      explain: r`Rhizobium xâm nhập vào rễ cây họ đậu, tạo nốt sần và cố định nitrogen không khí trong đó. Vi khuẩn cố định đạm sống tự do trong đất là Azotobacter.`,
    },
    {
      kind: "choice",
      q: r`Vai trò của vi sinh vật trong phân vi sinh phân giải lân là`,
      options: [
        r`cố định khí nitrogen của không khí.`,
        r`tiêu diệt sâu hại trong đất.`,
        r`tạo ra kali cho cây.`,
        r`chuyển lân khó tan thành lân dễ tan để cây hấp thu được.`,
      ],
      answer: 3,
      explain: r`Đất và quặng phosphate có nhiều lân ở dạng khó tan. Vi sinh vật phân giải lân chuyển chúng sang dạng dễ tan. Cố định nitrogen là việc của vi sinh vật cố định đạm.`,
    },
    {
      kind: "choice",
      q: r`Trong quy trình sản xuất phân vi sinh, bước nào ngay sau bước nhân sinh khối vi sinh vật?`,
      options: [
        r`Trộn vi sinh vật với chất mang đã khử trùng.`,
        r`Tuyển chọn chủng vi sinh vật.`,
        r`Bón phân ra đồng ruộng.`,
        r`Ủ phân với rơm rạ trong 6 tháng.`,
      ],
      answer: 0,
      explain: r`Thứ tự: tuyển chọn, nhân giống chủng; nhân sinh khối; trộn với chất mang; đóng gói, bảo quản.`,
    },
    {
      kind: "tf",
      q: r`Bạn Nam ủ rơm rạ với chế phẩm vi sinh để làm phân bón cho vườn rau.`,
      statements: [
        {
          text: r`Nam cần tưới đủ ẩm cho đống ủ, khoảng 50 đến 60%.`,
          answer: true,
          explain: r`Vi sinh vật cần nước để sống và hoạt động. Quá khô thì phân giải chậm, quá ướt thì thiếu oxygen và có mùi hôi.`,
        },
        {
          text: r`Đống ủ nóng lên trong những ngày đầu chứng tỏ đống ủ đã hỏng.`,
          answer: false,
          explain: r`Nóng lên là dấu hiệu vi sinh vật hoạt động mạnh. Nhiệt độ cao còn giúp diệt mầm bệnh và hạt cỏ.`,
        },
        {
          text: r`Đảo trộn đống ủ định kì giúp cung cấp oxygen cho vi sinh vật.`,
          answer: true,
          explain: r`Phần lớn vi sinh vật phân giải trong compost cần oxygen; đảo trộn còn giúp nguyên liệu hoai đều.`,
        },
        {
          text: r`Nếu Nam ủ 600 kg rơm với liều 1 kg chế phẩm cho 1 tấn nguyên liệu thì cần 6 kg chế phẩm.`,
          answer: false,
          steps: [r`Đổi: 600 kg $= 0{,}6$ tấn.`, r`Chế phẩm: $0{,}6 \times 1 = 0{,}6$ kg, tức 600 g, không phải 6 kg. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Dấu hiệu nào cho biết phân compost đã ủ hoai, dùng được?`,
      options: [
        r`Còn nhìn rõ từng cọng rơm, có mùi hôi nồng.`,
        r`Đống ủ đang nóng nhất.`,
        r`Màu nâu đen, tơi xốp, không còn mùi hôi.`,
        r`Bề mặt khô cứng, có nấm trắng phủ kín.`,
      ],
      answer: 2,
      explain: r`Khi nguyên liệu đã phân giải hết thành mùn, phân có màu nâu đen, tơi, không mùi hôi. Còn nóng hoặc còn thấy rõ nguyên liệu là chưa hoai.`,
    },
  ],
};

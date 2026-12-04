// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 7: Công nghệ sinh học trong chế biến, bảo quản thức ăn thuỷ sản.
const r = String.raw;

export default {
  title: "Công nghệ sinh học trong chế biến, bảo quản thức ăn thuỷ sản",
  goals: [
    r`Nêu được các ứng dụng chính của công nghệ sinh học trong chế biến và bảo quản thức ăn thuỷ sản: enzyme, lên men, chế phẩm vi sinh.`,
    r`Giải thích được vì sao cần tìm nguồn protein thay thế bột cá và công nghệ sinh học giúp việc đó thế nào.`,
  ],
  blocks: [
    { type: "heading", text: "Bài toán của ngành thức ăn thuỷ sản" },
    {
      type: "text",
      text: r`Bột cá là nguồn protein tốt nhất cho cá, tôm: giàu protein, đủ amino acid thiết yếu, dễ tiêu, có mùi hấp dẫn. Nhưng bột cá làm từ cá đánh bắt ngoài tự nhiên. Nguồn cá này có hạn, trong khi nuôi thuỷ sản ngày càng mở rộng, nên bột cá ngày càng đắt. Ngành thức ăn phải tìm nguồn protein khác, chủ yếu từ thực vật và từ phụ phẩm. Khó ở chỗ: protein thực vật khó tiêu hơn, thiếu một số amino acid và có chất kháng dinh dưỡng. Công nghệ sinh học giúp gỡ các điểm yếu này.`,
    },
    {
      type: "key",
      title: "Công nghệ sinh học trong thức ăn thuỷ sản là gì?",
      text: r`Là việc dùng vi sinh vật có lợi và enzyme để biến đổi nguyên liệu, tạo ra thức ăn dễ tiêu hơn, giàu dinh dưỡng hơn, an toàn hơn và để được lâu hơn. Ba công cụ chính: enzyme, lên men, chế phẩm vi sinh (probiotics).`,
    },
    { type: "heading", text: "Dùng enzyme" },
    {
      type: "list",
      items: [
        r`Thuỷ phân phụ phẩm: nhà máy chế biến cá, tôm thải ra đầu, xương, da, nội tạng. Enzyme protease cắt protein trong các phụ phẩm này thành đoạn ngắn (peptide) và amino acid. Sản phẩm là dịch đạm hoặc bột đạm thuỷ phân: rất dễ hấp thu, có mùi dẫn dụ, dùng thay một phần bột cá. Cách làm này còn giảm chất thải ra môi trường.`,
        r`Bổ sung enzyme vào thức ăn: protease, amylase, lipase giúp tiêu hoá protein, tinh bột, chất béo. Phytase giải phóng phosphorus bị giữ trong nguyên liệu thực vật, nhờ đó vật nuôi hấp thu được nhiều hơn và thải ít phosphorus ra nước hơn.`,
      ],
    },
    { type: "heading", text: "Lên men nguyên liệu" },
    {
      type: "text",
      text: r`Khô dầu đậu tương giàu protein nhưng chứa chất kháng dinh dưỡng, là những chất cản trở tiêu hoá và hấp thu. Khi cho vi sinh vật có lợi (vi khuẩn lactic, Bacillus, nấm men) lên men, chúng tiết enzyme phá bớt các chất này và cắt protein thành mạch ngắn dễ tiêu. Khô dầu đậu tương lên men vì thế thay được nhiều bột cá hơn so với khi chưa lên men.`,
    },
    {
      type: "table",
      table: {
        head: ["Ứng dụng", "Tác nhân sinh học", "Lợi ích"],
        rows: [
          ["Thuỷ phân phụ phẩm cá, tôm", "Enzyme protease", "Đạm dễ hấp thu, dẫn dụ tốt; tận dụng phụ phẩm"],
          ["Lên men khô dầu đậu tương", "Vi khuẩn lactic, Bacillus, nấm men", "Giảm chất kháng dinh dưỡng, protein dễ tiêu hơn"],
          ["Bổ sung enzyme tiêu hoá", "Protease, amylase, phytase", "Tăng tiêu hoá, giảm chất thải ra nước"],
          ["Bổ sung chế phẩm vi sinh", "Vi sinh vật sống có lợi", "Đường ruột khoẻ, lấn át vi khuẩn có hại"],
        ],
      },
    },
    { type: "heading", text: "Chế phẩm vi sinh và việc bảo quản" },
    {
      type: "text",
      text: r`Chế phẩm vi sinh (probiotics) chứa vi sinh vật sống có lợi như Bacillus, Lactobacillus, nấm men. Trộn vào thức ăn, chúng sống trong ruột cá, tôm, tiết enzyme hỗ trợ tiêu hoá và cạnh tranh chỗ bám, thức ăn với vi khuẩn gây bệnh. Trong bảo quản, vi khuẩn lactic được dùng để ủ chua phụ phẩm cá: acid lactic làm môi trường chua, kìm vi khuẩn gây thối nên giữ được nguyên liệu mà không cần sấy. Các chất có nguồn gốc sinh học như acid hữu cơ cũng được dùng để hạn chế nấm mốc trong thức ăn.`,
    },
    {
      type: "key",
      title: "Lợi ích chung cần nhớ",
      text: r`Tăng khả năng tiêu hoá và hấp thu thức ăn; thay được một phần bột cá nên giảm giá thành; tận dụng phụ phẩm; giảm chất thải làm bẩn nước; giảm phải dùng kháng sinh và hoá chất.`,
    },
    {
      type: "example",
      q: r`Một nhà máy thức ăn muốn giảm lượng bột cá trong công thức thức ăn cho tôm bằng cách dùng nhiều khô dầu đậu tương hơn. Thử nghiệm đầu tiên, tôm ăn kém và chậm lớn. Công nghệ sinh học giúp gì trong trường hợp này?`,
      steps: [
        r`Tìm nguyên nhân: khô dầu đậu tương có chất kháng dinh dưỡng và protein khó tiêu hơn bột cá, mùi vị cũng kém hấp dẫn.`,
        r`Giải pháp 1: lên men khô dầu đậu tương bằng vi sinh vật có lợi để giảm chất kháng dinh dưỡng, cắt ngắn mạch protein.`,
        r`Giải pháp 2: bổ sung enzyme (protease, phytase) và chế phẩm vi sinh vào thức ăn để tăng tiêu hoá.`,
        r`Giải pháp 3: thêm một ít dịch đạm thuỷ phân từ phụ phẩm cá, tôm để tăng mùi dẫn dụ.`,
        r`Kết luận: nên dùng khô dầu đậu tương đã lên men, kèm enzyme và chất dẫn dụ. Khi đó mới giảm được bột cá mà tôm vẫn ăn tốt.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao ngành thức ăn thuỷ sản phải tìm nguồn protein thay thế bột cá?`,
      options: [
        r`Vì bột cá nghèo protein.`,
        r`Vì nguồn cá tự nhiên làm bột cá có hạn nên bột cá ngày càng đắt.`,
        r`Vì cá, tôm hoàn toàn không tiêu hoá được protein có trong bột cá.`,
        r`Vì bột cá không có mùi hấp dẫn.`,
      ],
      answer: 1,
      explain: r`Bột cá giàu protein, dễ tiêu, hấp dẫn nhưng làm từ cá đánh bắt, nguồn này có hạn nên giá cao. Ba phương án còn lại nói ngược với đặc điểm của bột cá.`,
    },
    {
      kind: "choice",
      q: r`Lên men khô dầu đậu tương bằng vi sinh vật có lợi nhằm mục đích chính là`,
      options: [
        r`làm tăng lượng nước trong nguyên liệu để viên thức ăn mềm hơn.`,
        r`tạo màu đẹp cho viên thức ăn.`,
        r`biến protein thành tinh bột.`,
        r`giảm chất kháng dinh dưỡng và làm protein dễ tiêu hơn.`,
      ],
      answer: 3,
      explain: r`Vi sinh vật tiết enzyme phá chất kháng dinh dưỡng và cắt ngắn mạch protein. Lên men không biến protein thành tinh bột, cũng không nhằm tạo màu hay thêm nước.`,
    },
    {
      kind: "choice",
      q: r`Enzyme nào được dùng để thuỷ phân protein trong đầu, xương, nội tạng cá thành peptide và amino acid?`,
      options: [r`Protease`, r`Amylase`, r`Lipase`, r`Phytase`],
      answer: 0,
      explain: r`Protease cắt protein. Amylase phân giải tinh bột, lipase phân giải chất béo, phytase giải phóng phosphorus từ nguyên liệu thực vật.`,
    },
    {
      kind: "choice",
      q: r`Bổ sung enzyme phytase vào thức ăn có nhiều nguyên liệu thực vật giúp`,
      options: [
        r`diệt virus trong đường ruột của tôm.`,
        r`tăng lượng nước trong viên thức ăn.`,
        r`vật nuôi hấp thu phosphorus tốt hơn, giảm phosphorus thải ra nước.`,
        r`thay thế hoàn toàn protein trong khẩu phần, nên không cần bột cá hay đậu tương nữa.`,
      ],
      answer: 2,
      explain: r`Phosphorus trong hạt thực vật ở dạng khó hấp thu; phytase giải phóng nó. Enzyme không diệt virus và không thay được protein.`,
    },
    {
      kind: "tf",
      q: r`Một trại nuôi tôm trộn chế phẩm vi sinh chứa Bacillus và Lactobacillus vào thức ăn hằng ngày.`,
      statements: [
        { text: r`Chế phẩm này chứa các vi sinh vật sống có lợi.`, answer: true, explain: r`Probiotics là chế phẩm chứa vi sinh vật sống có lợi cho vật nuôi.` },
        { text: r`Vi sinh vật có lợi cạnh tranh chỗ bám và thức ăn với vi khuẩn gây bệnh trong ruột tôm.`, answer: true, explain: r`Nhờ cạnh tranh và tiết chất ức chế, chúng lấn át vi khuẩn có hại.` },
        { text: r`Nên trộn chế phẩm vi sinh cùng lúc với kháng sinh để tăng hiệu quả.`, answer: false, explain: r`Kháng sinh diệt luôn vi khuẩn có lợi trong chế phẩm, nên dùng chung làm mất tác dụng.` },
        { text: r`Chế phẩm vi sinh là nguồn cung cấp protein chính, có thể thay toàn bộ thức ăn viên.`, answer: false, explain: r`Chế phẩm vi sinh là chất bổ sung dùng với lượng nhỏ để hỗ trợ tiêu hoá, không phải nguồn dinh dưỡng chính.` },
      ],
    },
  ],
};

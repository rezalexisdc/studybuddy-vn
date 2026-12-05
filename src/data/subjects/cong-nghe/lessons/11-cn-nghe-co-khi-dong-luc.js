// Công nghệ 11 (Công nghiệp), chương 5: Ngành nghề trong lĩnh vực cơ khí động lực.
const r = String.raw;

export default {
  title: "Ngành nghề trong lĩnh vực cơ khí động lực",
  goals: [
    r`Kể được một số ngành nghề trong lĩnh vực cơ khí động lực và công việc chính của mỗi nghề.`,
    r`Nêu được yêu cầu về phẩm chất, năng lực đối với người làm nghề.`,
    r`Liên hệ được sở thích, năng lực của bản thân với các nghề cơ khí động lực.`,
  ],
  blocks: [
    { type: "heading", text: "Ai làm việc với máy động lực?" },
    {
      type: "text",
      text: r`Từ lúc một chiếc xe được vẽ trên máy tính tới lúc nó chạy trên đường và được bảo dưỡng định kì, có rất nhiều người tham gia. Các nghề cơ khí động lực chia thành ba nhóm: thiết kế, chế tạo và lắp ráp; vận hành; bảo dưỡng và sửa chữa.`,
    },
    {
      type: "table",
      table: {
        head: ["Nghề", "Công việc chính"],
        rows: [
          ["Kĩ sư cơ khí động lực (ô tô, tàu thuỷ, hàng không, máy nông nghiệp...)", "Thiết kế, tính toán, cải tiến động cơ và phương tiện; chỉ đạo kĩ thuật ở nhà máy lắp ráp, xưởng sửa chữa"],
          ["Kĩ thuật viên, thợ lắp ráp", "Lắp động cơ, hộp số, khung gầm trên dây chuyền; kiểm tra, chạy thử"],
          ["Thợ sửa chữa, bảo dưỡng ô tô, xe máy, máy nông nghiệp", "Kiểm tra, chẩn đoán lỗi, thay dầu, thay chi tiết hỏng, căn chỉnh"],
          ["Kĩ thuật viên chẩn đoán điện, điện tử ô tô", "Dùng máy chẩn đoán đọc lỗi từ bộ điều khiển, sửa hệ thống điện, cảm biến"],
          ["Kĩ thuật viên bảo dưỡng máy bay", "Kiểm tra, bảo dưỡng máy bay theo quy trình nghiêm ngặt trước và sau các chuyến bay"],
          ["Người vận hành: lái xe, lái máy, máy trưởng tàu", "Điều khiển phương tiện, máy móc an toàn, theo dõi tình trạng máy"],
        ],
      },
    },
    {
      type: "text",
      text: r`Xe ngày càng có nhiều điện tử, nhiều xe chạy điện và xe lai (hybrid). Vì vậy người thợ ngày nay ngoài cơ khí còn cần hiểu điện, điện tử và biết dùng thiết bị chẩn đoán.`,
    },

    { type: "heading", text: "Yêu cầu đối với người làm nghề" },
    {
      type: "list",
      items: [
        r`Có sức khoẻ, chịu được môi trường dầu mỡ, tiếng ồn; một số nghề (lái xe, lái tàu) cần thị lực và phản xạ tốt.`,
        r`Hiểu cấu tạo, nguyên lí làm việc của động cơ và phương tiện; đọc được bản vẽ và tài liệu kĩ thuật.`,
        r`Cẩn thận, trung thực, có trách nhiệm: một con ốc phanh siết thiếu có thể gây tai nạn chết người.`,
        r`Tuân thủ quy trình an toàn và bảo vệ môi trường (dầu thải, ắc quy hỏng, khí thải).`,
        r`Chịu khó học công nghệ mới; đọc được tài liệu tiếng Anh kĩ thuật là một lợi thế.`,
      ],
    },
    {
      type: "key",
      title: "Con đường học nghề",
      text: r`Kĩ sư học ngành kĩ thuật cơ khí động lực, kĩ thuật ô tô, kĩ thuật hàng không, kĩ thuật tàu thuỷ ở bậc đại học. Kĩ thuật viên, thợ học ở trường cao đẳng, trung cấp nghề (công nghệ ô tô, sửa chữa máy nông nghiệp...). Nghề lái xe cần học và thi giấy phép lái xe theo quy định.`,
    },
    {
      type: "example",
      q: r`Bình thích tháo lắp xe máy, hay phụ bố sửa xe ở nhà, học khá môn Công nghệ và Vật lí nhưng điểm Toán chỉ trung bình. Bình muốn sớm có nghề ổn định ở quê, nơi có nhiều xe máy, ô tô và máy nông nghiệp. Hãy gợi ý hướng nghề cho Bình.`,
      steps: [
        r`Sở thích và kĩ năng: thích tháo lắp, đã quen sửa xe. Đây là điểm mạnh cho nghề sửa chữa, bảo dưỡng.`,
        r`Học lực: Công nghệ, Vật lí khá giúp hiểu nguyên lí máy; Toán trung bình thì học trường nghề sẽ hợp hơn học kĩ sư.`,
        r`Nhu cầu ở quê: nhiều xe máy, ô tô, máy nông nghiệp nên cần thợ sửa chữa.`,
        r`Gợi ý: học cao đẳng hoặc trung cấp nghề công nghệ ô tô hoặc sửa chữa máy nông nghiệp, sau đó có thể mở xưởng sửa chữa ở quê. Nên học thêm phần điện, điện tử vì xe ngày càng nhiều điện tử.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công việc dùng máy chẩn đoán để đọc mã lỗi từ bộ điều khiển điện tử của ô tô thuộc về`,
      options: [
        r`kĩ thuật viên chẩn đoán điện, điện tử ô tô.`,
        r`thợ hàn kết cấu thép.`,
        r`nhân viên bán vé xe khách.`,
        r`thợ đúc gang.`,
      ],
      answer: 0,
      explain: r`Ô tô hiện đại có nhiều bộ điều khiển điện tử lưu mã lỗi. Kĩ thuật viên chẩn đoán dùng máy chuyên dụng để đọc lỗi và sửa hệ thống điện, cảm biến.`,
    },
    {
      kind: "choice",
      q: r`Vì sao người thợ bảo dưỡng phanh xe cần đặc biệt cẩn thận, trung thực?`,
      options: [
        r`Vì phanh là bộ phận đắt nhất của xe.`,
        r`Vì phanh là bộ phận dễ làm nhất.`,
        r`Vì lỗi ở hệ thống phanh có thể gây tai nạn nguy hiểm đến tính mạng.`,
        r`Vì phanh không cần kiểm tra định kì.`,
      ],
      answer: 2,
      explain: r`Phanh quyết định xe có dừng kịp hay không. Làm ẩu hay báo sai tình trạng phanh có thể gây tai nạn chết người.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về các nghề cơ khí động lực.`,
      statements: [
        {
          text: r`Thợ sửa ô tô ngày nay chỉ cần biết cơ khí, không cần hiểu điện, điện tử.`,
          answer: false,
          explain: r`Ô tô có nhiều cảm biến, bộ điều khiển điện tử, nhiều xe chạy điện, nên thợ phải hiểu cả điện, điện tử.`,
        },
        {
          text: r`Kĩ sư cơ khí động lực có thể làm việc ở khâu thiết kế, cải tiến động cơ và phương tiện.`,
          answer: true,
          explain: r`Thiết kế, tính toán, cải tiến là công việc chính của kĩ sư.`,
        },
        {
          text: r`Người làm nghề phải tuân thủ quy định thu gom dầu thải, ắc quy hỏng.`,
          answer: true,
          explain: r`Dầu thải và ắc quy chứa chất độc hại, phải thu gom, xử lí đúng quy định để bảo vệ môi trường.`,
        },
        {
          text: r`Muốn làm thợ sửa chữa ô tô bắt buộc phải có bằng kĩ sư.`,
          answer: false,
          explain: r`Thợ sửa chữa thường học ở trường cao đẳng, trung cấp nghề. Bằng kĩ sư không phải yêu cầu bắt buộc.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Nghề nào thuộc nhóm vận hành trong lĩnh vực cơ khí động lực?`,
      options: [r`Kĩ sư thiết kế động cơ.`, r`Máy trưởng trên tàu thuỷ.`, r`Thợ lắp ráp hộp số.`, r`Giáo viên dạy vẽ kĩ thuật.`],
      answer: 1,
      explain: r`Máy trưởng chịu trách nhiệm vận hành, theo dõi hệ thống động lực của tàu. Thiết kế và lắp ráp thuộc nhóm thiết kế, chế tạo.`,
    },
  ],
};

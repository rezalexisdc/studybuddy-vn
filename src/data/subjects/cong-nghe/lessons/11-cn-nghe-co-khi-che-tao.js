// Công nghệ 11 (Công nghiệp), chương 1: Ngành nghề trong lĩnh vực cơ khí chế tạo.
const r = String.raw;

export default {
  title: "Ngành nghề trong lĩnh vực cơ khí chế tạo",
  goals: [
    r`Kể được một số ngành nghề chính trong lĩnh vực cơ khí chế tạo và công việc của từng nghề.`,
    r`Nêu được những yêu cầu về phẩm chất, năng lực của người làm nghề cơ khí.`,
    r`Tự đánh giá được mình có phù hợp với nghề cơ khí hay không.`,
  ],
  blocks: [
    { type: "heading", text: "Ai làm ra một chiếc máy?" },
    {
      type: "text",
      text: r`Một chiếc máy đi qua tay nhiều người: người thiết kế, người lập kế hoạch sản xuất, người đứng máy gia công, người lắp ráp, người kiểm tra chất lượng và người bảo trì. Mỗi người làm một nghề khác nhau trong cùng lĩnh vực cơ khí chế tạo.`,
    },

    { type: "heading", text: "Các nhóm nghề chính" },
    {
      type: "table",
      table: {
        head: ["Nghề", "Công việc chính", "Thường làm ở đâu"],
        rows: [
          ["Kĩ sư cơ khí chế tạo", "Thiết kế máy và chi tiết, lập quy trình công nghệ, chỉ đạo kĩ thuật, cải tiến sản xuất", "Phòng kĩ thuật, phòng thiết kế của nhà máy, viện nghiên cứu"],
          ["Kĩ thuật viên cơ khí", "Hướng dẫn, giám sát thợ thực hiện quy trình, lập trình máy CNC, kiểm tra kĩ thuật", "Xưởng sản xuất"],
          ["Thợ gia công", "Đứng máy tiện, phay, khoan, mài; vận hành máy CNC", "Xưởng gia công"],
          ["Thợ hàn, thợ rèn, thợ đúc", "Tạo phôi, nối các chi tiết, làm kết cấu thép", "Xưởng đúc, rèn, hàn, công trường"],
          ["Thợ lắp ráp", "Lắp chi tiết thành bộ phận, thành máy, chạy thử", "Dây chuyền lắp ráp"],
          ["Thợ sửa chữa, bảo trì", "Kiểm tra, bảo dưỡng, thay thế chi tiết hỏng cho máy", "Nhà máy, xưởng dịch vụ"],
        ],
      },
    },
    {
      type: "text",
      text: r`Kĩ sư thường học đại học (khoảng 4 đến 5 năm). Kĩ thuật viên và thợ lành nghề thường học ở trường cao đẳng, trung cấp nghề, rồi tích luỹ kinh nghiệm trong xưởng. Ngày nay có thêm nghề mới như lập trình và vận hành robot, máy CNC, máy in 3D.`,
    },

    { type: "heading", text: "Người làm nghề cơ khí cần gì?" },
    {
      type: "list",
      items: [
        r`Sức khoẻ tốt, đôi tay khéo léo, mắt tinh. Nhiều việc phải đứng lâu, làm việc với máy móc, tiếng ồn và nhiệt.`,
        r`Cẩn thận, kiên nhẫn, chính xác. Một chi tiết sai vài phần trăm milimét có thể không lắp vừa.`,
        r`Đọc được bản vẽ kĩ thuật, hiểu vật liệu và các phương pháp gia công.`,
        r`Tuân thủ nội quy an toàn lao động, có tinh thần trách nhiệm và làm việc nhóm tốt.`,
        r`Với kĩ sư: giỏi toán, vật lí, biết dùng phần mềm thiết kế trên máy tính, chịu khó học công nghệ mới.`,
      ],
    },
    {
      type: "key",
      title: "Chọn nghề phù hợp",
      text: r`Nghề phù hợp là nghề mình thích, mình có năng lực làm được và xã hội đang cần. Hãy so sánh sở thích, sức khoẻ, kết quả học tập của mình với yêu cầu của nghề trước khi chọn.`,
    },
    {
      type: "example",
      q: r`Lan học khá Toán, Vật lí, thích vẽ hình trên máy tính và thích tìm ra cách làm mới, nhưng không thích đứng máy cả ngày. Hùng học bình thường, rất khéo tay, thích tự sửa xe đạp, xe máy và muốn sớm đi làm. Mỗi bạn hợp với hướng nghề nào trong cơ khí chế tạo?`,
      steps: [
        r`Lan mạnh về Toán, Vật lí, thích thiết kế và cải tiến: đúng yêu cầu của kĩ sư cơ khí chế tạo (thiết kế, lập quy trình).`,
        r`Lan không thích đứng máy, nên công việc ở phòng thiết kế hợp với bạn hơn công việc thợ gia công.`,
        r`Hùng khéo tay, thích sửa chữa, muốn sớm đi làm: hợp với học trung cấp, cao đẳng nghề để làm thợ gia công, thợ lắp ráp hoặc thợ bảo trì.`,
        r`Kết luận: Lan nên hướng tới ngành kĩ sư cơ khí chế tạo ở bậc đại học; Hùng hợp với nghề thợ cơ khí học ở trường nghề. Cả hai vẫn cần tìm hiểu thêm nhu cầu tuyển dụng ở địa phương.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công việc nào sau đây chủ yếu là của kĩ sư cơ khí chế tạo?`,
      options: [
        r`Thiết kế chi tiết máy và lập quy trình công nghệ gia công.`,
        r`Đứng máy tiện để tiện trục theo bản vẽ có sẵn.`,
        r`Hàn các thanh thép của khung nhà xưởng.`,
        r`Lau chùi, tra dầu cho máy cuối ca.`,
      ],
      answer: 0,
      explain: r`Kĩ sư lo phần thiết kế, tính toán, lập quy trình và chỉ đạo kĩ thuật. Tiện, hàn, bảo dưỡng máy là việc của thợ.`,
    },
    {
      kind: "choice",
      q: r`Người thợ vận hành máy tiện cần nhất phẩm chất nào?`,
      options: [
        r`Giỏi thuyết trình trước đám đông.`,
        r`Biết nhiều ngoại ngữ.`,
        r`Có năng khiếu âm nhạc.`,
        r`Cẩn thận, chính xác, tuân thủ quy định an toàn khi làm việc với máy.`,
      ],
      answer: 3,
      explain: r`Máy tiện quay nhanh, phoi sắc và nóng. Người thợ phải cẩn thận để làm đúng kích thước và không gây tai nạn. Các phẩm chất khác có ích nhưng không phải yêu cầu chính của nghề.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về các nghề trong lĩnh vực cơ khí chế tạo.`,
      statements: [
        {
          text: r`Thợ hàn có thể làm việc ở cả xưởng sản xuất và công trường xây dựng.`,
          answer: true,
          explain: r`Hàn dùng để làm kết cấu thép, nối ống, đóng tàu... nên thợ hàn làm ở nhiều nơi.`,
        },
        {
          text: r`Làm nghề cơ khí không cần đọc bản vẽ kĩ thuật.`,
          answer: false,
          explain: r`Bản vẽ là "ngôn ngữ" của kĩ thuật. Thợ phải đọc bản vẽ mới làm đúng hình dạng, kích thước chi tiết.`,
        },
        {
          text: r`Lập trình cho máy CNC và robot là những công việc mới xuất hiện cùng tự động hoá.`,
          answer: true,
          explain: r`Máy CNC, robot làm theo chương trình nên cần người viết và chỉnh chương trình cho chúng.`,
        },
        {
          text: r`Chỉ người học đại học mới làm được việc trong ngành cơ khí.`,
          answer: false,
          explain: r`Phần lớn người lao động trong xưởng là thợ và kĩ thuật viên học ở trường trung cấp, cao đẳng nghề.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Nam bị dị ứng với bụi kim loại và khói, mắt kém dù đã đeo kính. Nghề nào sau đây ít phù hợp với Nam nhất?`,
      options: [
        r`Nhân viên kinh doanh thiết bị cơ khí.`,
        r`Kĩ sư thiết kế làm việc chủ yếu trên máy tính.`,
        r`Thợ hàn.`,
        r`Nhân viên lập kế hoạch sản xuất.`,
      ],
      answer: 2,
      explain: r`Thợ hàn phải tiếp xúc nhiều với khói hàn, bụi kim loại và cần mắt tốt để quan sát mối hàn. Các nghề còn lại làm việc ở văn phòng, ít tiếp xúc khói bụi hơn.`,
    },
  ],
};

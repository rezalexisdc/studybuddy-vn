// Công nghệ 12 (Công nghiệp), chương 5: Ngành nghề trong lĩnh vực kĩ thuật điện tử.
const r = String.raw;

export default {
  title: "Ngành nghề trong lĩnh vực kĩ thuật điện tử",
  goals: [
    r`Kể được một số nghề phổ biến trong lĩnh vực kĩ thuật điện tử và công việc chính của từng nghề.`,
    r`Nêu được những yêu cầu về kiến thức, kĩ năng, phẩm chất và sức khoẻ của người làm nghề.`,
    r`Tự đánh giá được mình có hợp với một nghề điện tử nào không và biết con đường học nghề đó.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao nên tìm hiểu nghề điện tử?" },
    {
      type: "text",
      text: r`Thiết bị điện tử có mặt ở mọi nơi, từ chiếc điện thoại đến nhà máy và bệnh viện. Ở nước ta có nhiều nhà máy sản xuất, lắp ráp linh kiện và thiết bị điện tử, nhiều công ty viễn thông, và ngành thiết kế vi mạch đang được quan tâm phát triển. Vì vậy nhu cầu người làm nghề điện tử ở mọi trình độ đều lớn.`,
    },

    { type: "heading", text: "Một số nghề tiêu biểu" },
    {
      type: "table",
      table: {
        head: ["Nghề", "Công việc chính", "Trình độ thường cần"],
        rows: [
          ["Kĩ sư điện tử", "Nghiên cứu, thiết kế mạch và thiết bị điện tử; chỉ đạo chế tạo, thử nghiệm.", "Đại học"],
          ["Kĩ sư điện tử viễn thông", "Thiết kế, vận hành hệ thống thông tin liên lạc: mạng di động, Internet, phát thanh, truyền hình.", "Đại học"],
          ["Kĩ thuật viên điện tử", "Lắp đặt, vận hành, kiểm tra, bảo dưỡng thiết bị điện tử; giúp kĩ sư làm thử nghiệm.", "Cao đẳng, trung cấp"],
          ["Thợ lắp ráp, sửa chữa thiết bị điện tử", "Lắp ráp linh kiện, bo mạch; tìm và sửa lỗi tivi, điện thoại, máy tính, đồ gia dụng.", "Trung cấp, sơ cấp nghề"],
        ],
      },
    },
    {
      type: "text",
      text: r`Nơi làm việc: nhà máy sản xuất linh kiện và thiết bị điện tử, công ty viễn thông, công ty thiết kế vi mạch, viện nghiên cứu, bệnh viện (bảo trì máy y tế), trung tâm bảo hành, cửa hàng sửa chữa. Nhiều người thợ giỏi cũng tự mở cơ sở sửa chữa riêng.`,
    },

    { type: "heading", text: "Người làm nghề điện tử cần gì?" },
    {
      type: "list",
      items: [
        r`Kiến thức: học tốt Toán, Vật lí (nhất là phần điện), Tin học; hiểu linh kiện và mạch điện tử; đọc được sơ đồ mạch và tài liệu kĩ thuật (nhiều tài liệu viết bằng tiếng Anh).`,
        r`Kĩ năng: dùng thành thạo đồng hồ vạn năng và các dụng cụ đo, mỏ hàn; lắp ráp, đo kiểm, tìm lỗi; với kĩ sư còn cần thiết kế mạch và lập trình.`,
        r`Phẩm chất: cẩn thận, tỉ mỉ, kiên nhẫn, ham tìm hiểu cái mới, tuân thủ quy tắc an toàn điện, làm việc nhóm tốt.`,
        r`Sức khoẻ: sức khoẻ tốt, mắt nhìn rõ và phân biệt được màu sắc (để đọc vòng màu điện trở, màu dây dẫn), tay khéo léo.`,
      ],
    },
    {
      type: "key",
      title: "Chọn nghề theo ba câu hỏi",
      text: r`Mình thích gì (thiết kế, lắp ráp, sửa chữa, lập trình)? Mình có gì (học lực, năng khiếu, sức khoẻ)? Xã hội cần gì (nhu cầu tuyển dụng ở nơi mình muốn làm)? Nghề phù hợp là nghề trả lời được cả ba câu.`,
    },

    { type: "heading", text: "Con đường học nghề" },
    {
      type: "list",
      items: [
        r`Học đại học các ngành như kĩ thuật điện tử, điện tử viễn thông, kĩ thuật máy tính, thiết kế vi mạch để làm kĩ sư.`,
        r`Học cao đẳng hoặc trung cấp ngành điện tử để làm kĩ thuật viên.`,
        r`Học sơ cấp nghề hoặc học việc tại cơ sở sửa chữa để làm thợ lắp ráp, sửa chữa.`,
        r`Ngay ở phổ thông có thể bắt đầu: học tốt các môn liên quan, tự làm những mạch đơn giản, tham gia câu lạc bộ STEM, robot.`,
      ],
    },
    {
      type: "example",
      q: r`Lan học tốt Toán và Vật lí, thích tìm hiểu cách một con chip hoạt động và muốn tự thiết kế mạch cho thiết bị mới. Nghề nào hợp với Lan và Lan nên học tiếp ở đâu?`,
      steps: [
        r`Sở thích của Lan là thiết kế mạch và tìm hiểu cái mới, đó là việc chính của kĩ sư.`,
        r`Học lực tốt Toán, Vật lí là nền tảng mà nghề kĩ sư điện tử cần.`,
        r`Nghề kĩ sư cần trình độ đại học.`,
        r`Kết luận: Lan hợp với nghề kĩ sư điện tử (hoặc thiết kế vi mạch), nên thi vào đại học ngành kĩ thuật điện tử.`,
      ],
    },
    {
      type: "example",
      q: r`Minh khéo tay, thích tháo lắp, sửa đồ điện trong nhà và muốn sớm đi làm để phụ giúp gia đình. Minh nên chọn nghề nào và con đường học ra sao?`,
      steps: [
        r`Minh thích làm việc bằng tay: lắp ráp, sửa chữa, chứ không phải nghiên cứu thiết kế.`,
        r`Minh muốn đi làm sớm, nên cần con đường học ngắn.`,
        r`Nghề thợ lắp ráp, sửa chữa thiết bị điện tử phù hợp, học ở trường trung cấp hoặc sơ cấp nghề.`,
        r`Kết luận: Minh có thể học trung cấp nghề điện tử, đi làm thợ sửa chữa; sau này vẫn có thể học lên cao đẳng, đại học nếu muốn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công việc "thiết kế, vận hành mạng điện thoại di động và Internet" là công việc chính của nghề nào?`,
      options: [
        r`Thợ sửa chữa thiết bị điện tử gia dụng.`,
        r`Thợ lắp ráp bo mạch.`,
        r`Kĩ sư điện tử viễn thông.`,
        r`Thợ điện dân dụng.`,
      ],
      answer: 2,
      explain: r`Mạng di động và Internet là hệ thống thông tin liên lạc, nên do kĩ sư điện tử viễn thông thiết kế và vận hành.`,
    },
    {
      kind: "choice",
      q: r`Vì sao người làm nghề điện tử cần phân biệt tốt màu sắc?`,
      options: [
        r`Để đọc giá trị điện trở qua các vòng màu và nhận ra màu dây dẫn.`,
        r`Để chọn màu vỏ cho thiết bị.`,
        r`Để sơn bo mạch cho đẹp.`,
        r`Vì mọi linh kiện điện tử đều có cùng một màu.`,
      ],
      answer: 0,
      explain: r`Giá trị điện trở thường được ghi bằng các vòng màu, dây dẫn cũng được phân biệt bằng màu. Nhìn nhầm màu là lắp sai mạch.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về nghề trong lĩnh vực kĩ thuật điện tử.`,
      statements: [
        {
          text: r`Kĩ thuật viên điện tử thường được đào tạo ở trình độ cao đẳng hoặc trung cấp.`,
          answer: true,
          explain: r`Kĩ sư học đại học; kĩ thuật viên thường học cao đẳng, trung cấp.`,
        },
        {
          text: r`Người làm nghề điện tử không cần tuân thủ quy tắc an toàn điện vì chỉ làm với dòng điện nhỏ.`,
          answer: false,
          explain: r`Nhiều thiết bị điện tử nối với lưới điện 220 V, có tụ điện còn tích điện sau khi rút phích. Luôn phải giữ quy tắc an toàn điện.`,
        },
        {
          text: r`Muốn làm thợ sửa chữa thiết bị điện tử thì bắt buộc phải có bằng đại học.`,
          answer: false,
          explain: r`Thợ sửa chữa có thể học trung cấp, sơ cấp nghề hoặc học việc tại cơ sở sửa chữa.`,
        },
        {
          text: r`Đọc hiểu được tài liệu kĩ thuật bằng tiếng Anh là một lợi thế với người làm nghề điện tử.`,
          answer: true,
          explain: r`Tài liệu của nhiều linh kiện (datasheet) và phần mềm thiết kế viết bằng tiếng Anh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phẩm chất nào quan trọng nhất với một người thợ hàn, lắp ráp linh kiện trên bo mạch nhỏ?`,
      options: [r`Nói nhanh.`, r`Cẩn thận, tỉ mỉ, kiên nhẫn.`, r`Thích làm việc ngoài trời.`, r`Có sức mang vác vật nặng.`],
      answer: 1,
      explain: r`Linh kiện trên bo mạch rất nhỏ, các mối hàn sát nhau. Chỉ một mối hàn dính sang chân bên cạnh là mạch hỏng, nên cần cẩn thận, tỉ mỉ, kiên nhẫn.`,
    },
    {
      kind: "choice",
      q: r`Một học sinh muốn làm thiết kế vi mạch. Việc nào sau đây giúp em chuẩn bị tốt nhất ngay từ phổ thông?`,
      options: [
        r`Bỏ học Toán để dành thời gian chơi điện tử.`,
        r`Chỉ học thuộc tên các hãng sản xuất chip.`,
        r`Chỉ học các môn xã hội.`,
        r`Học tốt Toán, Vật lí, Tin học và tham gia câu lạc bộ STEM, robot.`,
      ],
      answer: 3,
      explain: r`Thiết kế vi mạch dựa trên Toán, Vật lí và lập trình. Làm thử mạch, robot ở câu lạc bộ giúp em biết mình có thật sự thích nghề này không.`,
    },
  ],
};

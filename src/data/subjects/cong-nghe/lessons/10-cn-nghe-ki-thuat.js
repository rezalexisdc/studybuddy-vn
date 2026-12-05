// Công nghệ 10 (Công nghiệp), chương 1: Ngành nghề kĩ thuật, công nghệ.
const r = String.raw;

export default {
  title: "Ngành nghề kĩ thuật, công nghệ",
  goals: [
    r`Kể được một số ngành nghề kĩ thuật, công nghệ và công việc chính của mỗi nghề.`,
    r`Nêu được yêu cầu về kiến thức, kĩ năng, phẩm chất và sức khoẻ đối với người làm nghề kĩ thuật.`,
    r`Biết tự đánh giá sở thích, năng lực của bản thân để định hướng nghề nghiệp.`,
  ],
  blocks: [
    { type: "heading", text: "Nghề kĩ thuật, công nghệ làm những việc gì?" },
    {
      type: "text",
      text: r`Người làm nghề kĩ thuật, công nghệ tham gia vào một hay nhiều khâu trong vòng đời của sản phẩm và công trình: nghiên cứu, thiết kế, chế tạo, lắp đặt, vận hành, bảo dưỡng, sửa chữa. Họ làm việc ở nhà máy, công trường, phòng thiết kế, phòng thí nghiệm, trạm điện hay ngay tại nhà khách hàng.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm ngành", "Một số nghề", "Công việc chính"],
        rows: [
          ["Cơ khí", "Kĩ sư cơ khí, thợ tiện, thợ hàn, kĩ thuật viên sửa chữa ô tô", "Thiết kế, gia công, lắp ráp, sửa chữa máy móc"],
          ["Điện", "Kĩ sư điện, thợ điện dân dụng, công nhân vận hành trạm điện", "Lắp đặt, vận hành, sửa chữa hệ thống và thiết bị điện"],
          ["Điện tử, viễn thông", "Kĩ sư điện tử, kĩ thuật viên viễn thông", "Thiết kế mạch, lắp ráp, sửa chữa thiết bị điện tử, mạng viễn thông"],
          ["Tự động hoá", "Kĩ sư điều khiển và tự động hoá, kĩ thuật viên robot", "Lập trình PLC, robot; vận hành dây chuyền tự động"],
          ["Xây dựng, kiến trúc", "Kiến trúc sư, kĩ sư xây dựng, thợ nề", "Thiết kế, thi công, giám sát công trình"],
        ],
      },
    },

    { type: "heading", text: "Trình độ đào tạo" },
    {
      type: "list",
      items: [
        r`Kĩ sư: tốt nghiệp đại học. Thường làm nghiên cứu, thiết kế, quản lí kĩ thuật, giải quyết những vấn đề phức tạp.`,
        r`Kĩ thuật viên: học cao đẳng hoặc trung cấp. Thường vận hành, kiểm tra, lắp đặt, bảo dưỡng thiết bị, là cầu nối giữa kĩ sư và công nhân.`,
        r`Công nhân kĩ thuật (thợ lành nghề): học sơ cấp hoặc học nghề ngắn hạn. Trực tiếp gia công, lắp ráp, sửa chữa.`,
      ],
    },

    { type: "heading", text: "Người làm nghề kĩ thuật cần gì?" },
    {
      type: "key",
      title: "Bốn nhóm yêu cầu",
      text: r`Kiến thức: nền tảng Toán, Vật lí, Tin học và kiến thức chuyên ngành. Kĩ năng: đọc và lập bản vẽ, dùng dụng cụ đo, máy móc, phần mềm; làm việc nhóm. Phẩm chất: cẩn thận, kiên trì, trung thực, tuân thủ quy định an toàn lao động, ham học hỏi. Sức khoẻ: đủ sức làm việc trong môi trường của nghề (có nghề làm trên cao, có nghề tiếp xúc tiếng ồn, nhiệt độ cao).`,
    },
    {
      type: "text",
      text: r`Nhu cầu nhân lực kĩ thuật ở nước ta lớn và còn tăng, nhất là các nghề gắn với tự động hoá, điện tử, năng lượng tái tạo. Tuy vậy công nghệ thay đổi nhanh, nên dù học ở trình độ nào cũng phải tiếp tục học trong suốt quá trình làm việc.`,
    },

    { type: "heading", text: "Chọn nghề thế nào?" },
    {
      type: "list",
      items: [
        r`Sở thích: mình có thích tháo lắp, sửa chữa, vẽ, lập trình, làm việc với máy móc không?`,
        r`Năng lực: mình học tốt môn nào, khéo tay hay giỏi tính toán, sức khoẻ có phù hợp không?`,
        r`Nhu cầu xã hội: nghề đó có nhiều chỗ làm ở nơi mình muốn sống không, triển vọng thế nào?`,
      ],
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Minh học khá Toán, Vật lí, rất thích tháo lắp đồ điện trong nhà, nhưng gia đình khó khăn nên muốn sớm đi làm. Minh có thể chọn hướng nghề và con đường học nào?`,
      steps: [
        r`Sở thích: thích tháo lắp đồ điện, nên hợp với nhóm nghề điện hoặc điện tử.`,
        r`Năng lực: khá Toán, Vật lí là nền tảng tốt để học các nghề này.`,
        r`Hoàn cảnh: muốn sớm đi làm, nên có thể học cao đẳng hoặc trung cấp để trở thành kĩ thuật viên điện, điện tử trong khoảng 2 đến 3 năm.`,
        r`Kết luận: Minh có thể học nghề kĩ thuật viên điện hoặc điện tử, đi làm sớm, rồi vừa làm vừa học liên thông lên đại học nếu muốn trở thành kĩ sư.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Người chuyên lập trình và bảo trì robot trên dây chuyền sản xuất thuộc nhóm ngành nào?`,
      options: [r`Xây dựng.`, r`Tự động hoá.`, r`Luyện kim.`, r`Kiến trúc.`],
      answer: 1,
      explain: r`Lập trình, vận hành robot và dây chuyền tự động là công việc của nhóm ngành điều khiển và tự động hoá.`,
    },
    {
      kind: "choice",
      q: r`Phẩm chất nào đặc biệt quan trọng với thợ điện khi làm việc?`,
      options: [
        r`Thích làm nhanh, bỏ qua các bước kiểm tra.`,
        r`Làm việc theo cảm hứng.`,
        r`Cẩn thận và tuân thủ nghiêm quy định an toàn điện.`,
        r`Không cần dùng dụng cụ bảo hộ khi việc đơn giản.`,
      ],
      answer: 2,
      explain: r`Điện có thể gây giật, cháy nổ. Thợ điện phải cẩn thận, cắt điện, kiểm tra và dùng đủ dụng cụ bảo hộ trước khi làm việc.`,
    },
    {
      kind: "choice",
      q: r`So với kĩ sư, kĩ thuật viên thường`,
      options: [
        r`được đào tạo ở bậc cao đẳng, trung cấp và tập trung vào vận hành, lắp đặt, bảo dưỡng thiết bị.`,
        r`không cần biết đọc bản vẽ kĩ thuật.`,
        r`chỉ làm việc trong văn phòng.`,
        r`phải tốt nghiệp tiến sĩ.`,
      ],
      answer: 0,
      explain: r`Kĩ thuật viên học cao đẳng hoặc trung cấp, làm các việc thực hành kĩ thuật. Họ vẫn phải đọc được bản vẽ và thường làm việc tại xưởng, công trường.`,
    },
    {
      kind: "tf",
      q: r`Nói về nghề kĩ thuật, công nghệ trong thời kì cách mạng công nghiệp lần thứ tư.`,
      statements: [
        {
          text: r`Kiến thức Toán, Vật lí và Tin học là nền tảng của hầu hết nghề kĩ thuật.`,
          answer: true,
          explain: r`Tính toán, hiểu nguyên lí vật lí và dùng phần mềm là việc hằng ngày của người làm kĩ thuật.`,
        },
        {
          text: r`Học xong một bậc đào tạo là đủ kiến thức cho cả đời làm nghề.`,
          answer: false,
          explain: r`Công nghệ đổi mới rất nhanh nên người lao động phải học suốt đời.`,
        },
        {
          text: r`Khi chọn nghề cần xét cả sở thích, năng lực của bản thân và nhu cầu của xã hội.`,
          answer: true,
          explain: r`Đây là ba yếu tố cơ bản khi định hướng nghề nghiệp.`,
        },
        {
          text: r`Nghề kĩ thuật chỉ dành cho nam giới.`,
          answer: false,
          explain: r`Nam hay nữ đều có thể làm tốt nghề kĩ thuật nếu có năng lực, sở thích và sức khoẻ phù hợp với từng nghề.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Công việc nào sau đây là công việc chính của kiến trúc sư?`,
      options: [
        r`Hàn khung thép tại công trường.`,
        r`Sửa chữa động cơ ô tô.`,
        r`Lắp đặt mạng điện trong nhà.`,
        r`Thiết kế hình dáng, bố cục không gian của công trình.`,
      ],
      answer: 3,
      explain: r`Kiến trúc sư thiết kế công trình về hình khối, không gian, công năng. Hàn, sửa ô tô, lắp điện là việc của thợ hàn, kĩ thuật viên ô tô, thợ điện.`,
    },
  ],
};

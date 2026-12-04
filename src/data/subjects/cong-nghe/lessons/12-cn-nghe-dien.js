// Công nghệ 12 (Công nghiệp), chương 1: Ngành nghề trong lĩnh vực kĩ thuật điện.
const r = String.raw;

export default {
  title: "Ngành nghề trong lĩnh vực kĩ thuật điện",
  goals: [
    r`Kể được một số ngành nghề chính trong lĩnh vực kĩ thuật điện và công việc của mỗi nghề.`,
    r`Nêu được yêu cầu về kiến thức, kĩ năng, sức khoẻ và thái độ của người làm nghề điện.`,
    r`Tự đánh giá được mức độ phù hợp của bản thân với nghề điện.`,
  ],
  blocks: [
    { type: "heading", text: "Nghề điện làm ở đâu?" },
    {
      type: "text",
      text: r`Ở đâu có điện, ở đó cần người làm nghề điện: nhà máy điện, trạm biến áp, đường dây trên cột và dưới đất, nhà máy sản xuất, toà nhà, hộ gia đình. Vì vậy nhu cầu nhân lực ngành điện luôn lớn và trải ra khắp cả nước.`,
    },
    {
      type: "text",
      text: r`Có thể chia các nghề theo các khâu của kĩ thuật điện: thiết kế, chế tạo thiết bị, lắp đặt, vận hành và bảo dưỡng, sửa chữa.`,
    },
    { type: "heading", text: "Một số nghề tiêu biểu" },
    {
      type: "table",
      table: {
        head: ["Nghề", "Công việc chính", "Nơi làm việc"],
        rows: [
          ["Kĩ sư điện", "Thiết kế, tính toán hệ thống điện, thiết bị điện; lập dự án, giám sát thi công.", "Công ty tư vấn thiết kế, nhà máy, công ty điện lực, viện nghiên cứu."],
          ["Kĩ thuật viên điện", "Lắp đặt, vận hành, kiểm tra, bảo dưỡng thiết bị theo bản vẽ và quy trình.", "Nhà máy, trạm biến áp, toà nhà."],
          ["Thợ điện dân dụng", "Lắp đặt, sửa chữa mạng điện và đồ điện trong nhà, văn phòng.", "Công trình xây dựng, cửa hàng sửa chữa, tự làm dịch vụ."],
          ["Thợ điện công nghiệp", "Lắp tủ điện, đấu nối động cơ, sửa chữa thiết bị điện trong xưởng.", "Nhà máy, khu công nghiệp."],
          ["Công nhân đường dây và trạm", "Xây dựng, sửa chữa đường dây trên cột, trạm biến áp.", "Ngoài trời, trên cao, theo tuyến đường dây."],
          ["Vận hành nhà máy điện", "Theo dõi, điều khiển máy phát, tua bin, xử lí sự cố trong ca trực.", "Nhà máy thuỷ điện, nhiệt điện, điện gió, điện mặt trời."],
        ],
      },
    },
    {
      type: "key",
      title: "Phân biệt kĩ sư và kĩ thuật viên, thợ điện",
      text: r`Kĩ sư (học đại học) chủ yếu thiết kế, tính toán, quản lí kĩ thuật. Kĩ thuật viên và thợ điện (học trung cấp, cao đẳng hoặc đào tạo nghề) chủ yếu trực tiếp lắp đặt, vận hành, sửa chữa theo bản vẽ và quy trình.`,
    },
    { type: "heading", text: "Người làm nghề điện cần gì?" },
    {
      type: "list",
      items: [
        r`Kiến thức: nắm chắc mạch điện, thiết bị điện, đọc được bản vẽ điện; hiểu các quy định an toàn điện.`,
        r`Kĩ năng: dùng thành thạo dụng cụ và đồng hồ đo; lắp đặt, đấu nối, phát hiện và xử lí hư hỏng.`,
        r`Sức khoẻ: đủ sức làm việc ngoài trời, trên cao (với nghề đường dây); mắt phân biệt tốt màu sắc để nhận đúng màu dây, màu vạch trên linh kiện.`,
        r`Thái độ: cẩn thận, kỉ luật, luôn tuân thủ quy trình an toàn; trung thực, có trách nhiệm vì sai sót trong nghề điện có thể gây cháy nổ, chết người.`,
      ],
    },
    {
      type: "text",
      text: r`Con đường học nghề khá đa dạng: học nghề ngắn hạn, trung cấp, cao đẳng các ngành điện dân dụng, điện công nghiệp; hoặc học đại học các ngành như Kĩ thuật điện, Công nghệ kĩ thuật điện, điện tử. Ở bậc phổ thông, học tốt Toán, Vật lí và Công nghệ là nền tảng tốt.`,
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Nghề điện trải dài từ thiết kế đến lắp đặt, vận hành, sửa chữa. Yêu cầu chung: kiến thức vững, tay nghề tốt, sức khoẻ phù hợp và luôn đặt an toàn lên đầu.`,
    },
    {
      type: "example",
      q: r`Lan thích Toán, Vật lí, thích vẽ sơ đồ và tính toán, nhưng sợ độ cao. Nam khéo tay, thích sửa đồ điện, khoẻ mạnh, không ngại làm ngoài trời. Hãy gợi ý hướng nghề điện phù hợp cho mỗi bạn.`,
      steps: [
        r`Liệt kê điểm mạnh của Lan: giỏi Toán, Lí, thích tính toán và thiết kế. Hạn chế: sợ độ cao.`,
        r`Nghề phù hợp với Lan: kĩ sư thiết kế hệ thống điện, làm việc chủ yếu với bản vẽ và tính toán. Không nên chọn nghề đường dây trên cao.`,
        r`Liệt kê điểm mạnh của Nam: khéo tay, thích sửa chữa, sức khoẻ tốt, chịu được làm ngoài trời.`,
        r`Nghề phù hợp với Nam: thợ điện dân dụng, thợ điện công nghiệp hoặc công nhân đường dây và trạm.`,
        r`Kết luận: Lan hợp với hướng thiết kế (học đại học), Nam hợp với hướng lắp đặt, sửa chữa (học nghề, cao đẳng). Cả hai đều phải học kĩ an toàn điện.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công việc chính của kĩ sư điện là`,
      options: [
        r`thiết kế, tính toán hệ thống điện và giám sát thi công.`,
        r`chỉ thay bóng đèn và sửa ổ cắm.`,
        r`bán thiết bị điện tại cửa hàng.`,
        r`khai thác than cho nhà máy nhiệt điện.`,
      ],
      answer: 0,
      explain: r`Kĩ sư điện được đào tạo ở bậc đại học, chủ yếu làm thiết kế, tính toán, lập dự án, giám sát kĩ thuật.`,
    },
    {
      kind: "choice",
      q: r`Vì sao người làm nghề điện cần phân biệt tốt màu sắc?`,
      options: [
        r`Để chọn được dụng cụ đẹp.`,
        r`Để làm việc được vào ban đêm.`,
        r`Để tránh bị điện giật khi chạm tay vào dây trần.`,
        r`Để nhận đúng các dây dẫn và kí hiệu được phân biệt bằng màu, tránh đấu nhầm.`,
      ],
      answer: 3,
      explain: r`Dây pha, dây trung tính, dây tiếp đất và nhiều linh kiện được phân biệt bằng màu. Nhìn nhầm màu dễ dẫn đến đấu sai, gây chập cháy hoặc điện giật.`,
    },
    {
      kind: "choice",
      q: r`Nghề nào sau đây thường phải làm việc trên cao, ngoài trời?`,
      options: [
        r`Kĩ sư thiết kế làm việc tại văn phòng.`,
        r`Nhân viên bán hàng thiết bị điện.`,
        r`Công nhân xây dựng, sửa chữa đường dây và trạm.`,
        r`Giáo viên dạy nghề điện.`,
      ],
      answer: 2,
      explain: r`Công nhân đường dây phải trèo cột, làm việc ngoài trời theo tuyến đường dây, nên cần sức khoẻ tốt và không sợ độ cao.`,
    },
    {
      kind: "tf",
      q: r`Về yêu cầu đối với người làm nghề trong lĩnh vực kĩ thuật điện.`,
      statements: [
        {
          text: r`Người thợ điện phải đọc được bản vẽ, sơ đồ điện.`,
          answer: true,
          explain: r`Mọi công việc lắp đặt, sửa chữa đều dựa trên sơ đồ điện, nên đọc bản vẽ là kĩ năng cơ bản.`,
        },
        {
          text: r`Thợ điện có kinh nghiệm thì có thể bỏ qua quy trình an toàn để làm nhanh hơn.`,
          answer: false,
          explain: r`Nhiều tai nạn điện xảy ra với chính người có kinh nghiệm vì chủ quan. Quy trình an toàn phải được tuân thủ trong mọi trường hợp.`,
        },
        {
          text: r`Muốn trở thành thợ điện dân dụng bắt buộc phải có bằng đại học.`,
          answer: false,
          explain: r`Thợ điện dân dụng thường được đào tạo ở các khoá học nghề, trung cấp hoặc cao đẳng. Bằng đại học thường dành cho kĩ sư.`,
        },
        {
          text: r`Tính cẩn thận và kỉ luật là phẩm chất quan trọng của người làm nghề điện.`,
          answer: true,
          explain: r`Một mối nối lỏng hay một thao tác vội vàng có thể gây cháy hoặc điện giật, nên nghề điện đòi hỏi làm việc cẩn thận, theo đúng quy trình.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Minh muốn trực tiếp lắp tủ điện và đấu nối động cơ trong nhà máy. Hướng học nào phù hợp nhất?`,
      options: [
        r`Học ngành quản trị kinh doanh.`,
        r`Học nghề điện công nghiệp ở trường trung cấp hoặc cao đẳng.`,
        r`Học ngành sư phạm Ngữ văn.`,
        r`Không cần học gì, chỉ cần xem video trên mạng.`,
      ],
      answer: 1,
      explain: r`Lắp tủ điện và đấu nối động cơ là công việc của thợ, kĩ thuật viên điện công nghiệp, được đào tạo ở các trường trung cấp, cao đẳng nghề. Nghề điện cần học bài bản và thực hành có hướng dẫn, đặc biệt về an toàn.`,
    },
  ],
};

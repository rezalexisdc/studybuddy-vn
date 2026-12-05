// GDKTPL 10, Chủ đề 8. Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam: Nội dung cơ bản của Hiến pháp về kinh tế, văn hoá, xã hội, giáo dục, khoa học, công nghệ và môi trường.
const r = String.raw;

export default {
  title: "Hiến pháp về kinh tế, văn hoá, xã hội, giáo dục, khoa học, công nghệ và môi trường",
  goals: [
    r`Nêu được những nội dung cơ bản của Hiến pháp 2013 về nền kinh tế, các hình thức sở hữu và đất đai.`,
    r`Nêu được chính sách của Nhà nước về văn hoá, xã hội, giáo dục, khoa học, công nghệ và môi trường.`,
    r`Nhận ra được việc làm đúng, sai so với các quy định đó trong tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Chương III Hiến pháp" },
    {
      type: "text",
      text: r`Chương III Hiến pháp 2013 (Điều 50 đến Điều 63) đặt ra định hướng lớn cho cách đất nước làm kinh tế, chăm lo đời sống, giáo dục, khoa học và giữ gìn môi trường. Các luật như Luật Đất đai, Luật Giáo dục, Luật Bảo vệ môi trường cụ thể hoá chương này.`,
    },
    { type: "heading", text: "Kinh tế" },
    {
      type: "key",
      title: "Nền kinh tế (Điều 51)",
      text: r`Nền kinh tế Việt Nam là nền kinh tế thị trường định hướng xã hội chủ nghĩa với nhiều hình thức sở hữu, nhiều thành phần kinh tế; kinh tế nhà nước giữ vai trò chủ đạo. Các thành phần kinh tế đều là bộ phận hợp thành quan trọng của nền kinh tế quốc dân. Các chủ thể thuộc các thành phần kinh tế bình đẳng, hợp tác và cạnh tranh theo pháp luật.`,
    },
    {
      type: "list",
      items: [
        r`Tài sản hợp pháp của cá nhân, tổ chức đầu tư, sản xuất, kinh doanh được pháp luật bảo hộ và không bị quốc hữu hoá (Điều 51).`,
        r`Đất đai, tài nguyên nước, tài nguyên khoáng sản, nguồn lợi ở vùng biển, vùng trời, tài nguyên thiên nhiên khác và tài sản do Nhà nước đầu tư, quản lí là tài sản công, thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí (Điều 53).`,
        r`Đất đai là tài nguyên đặc biệt của quốc gia. Nhà nước giao đất, cho thuê đất, công nhận quyền sử dụng đất. Nhà nước chỉ thu hồi đất trong trường hợp thật cần thiết do luật định, vì quốc phòng, an ninh hoặc phát triển kinh tế - xã hội vì lợi ích quốc gia, công cộng; việc thu hồi phải công khai, minh bạch và được bồi thường theo quy định của pháp luật (Điều 54).`,
      ],
    },
    { type: "heading", text: "Văn hoá, xã hội, giáo dục, khoa học, môi trường" },
    {
      type: "table",
      table: {
        head: ["Lĩnh vực", "Hiến pháp quy định (tóm tắt)"],
        rows: [
          ["Văn hoá (Điều 60)", "Xây dựng và phát triển nền văn hoá Việt Nam tiên tiến, đậm đà bản sắc dân tộc, tiếp thu tinh hoa văn hoá nhân loại"],
          ["Xã hội (Điều 57 - 59)", "Khuyến khích tạo việc làm; bảo vệ quyền lợi người lao động; chăm sóc sức khoẻ Nhân dân, thực hiện bảo hiểm y tế toàn dân; ưu đãi người có công; xây dựng hệ thống an sinh xã hội; tạo bình đẳng về cơ hội để công dân thụ hưởng phúc lợi xã hội"],
          ["Giáo dục (Điều 61)", "Phát triển giáo dục là quốc sách hàng đầu, nhằm nâng cao dân trí, phát triển nguồn nhân lực, bồi dưỡng nhân tài; ưu tiên phát triển giáo dục ở miền núi, hải đảo, vùng dân tộc thiểu số và vùng có điều kiện kinh tế - xã hội đặc biệt khó khăn"],
          ["Khoa học, công nghệ (Điều 62)", "Phát triển khoa học và công nghệ là quốc sách hàng đầu, giữ vai trò then chốt trong phát triển kinh tế - xã hội của đất nước"],
          ["Môi trường (Điều 63)", "Nhà nước có chính sách bảo vệ môi trường, quản lí, sử dụng hiệu quả tài nguyên, ứng phó với biến đổi khí hậu; tổ chức, cá nhân gây ô nhiễm môi trường, làm suy kiệt tài nguyên phải bị xử lí nghiêm, có trách nhiệm khắc phục và bồi thường thiệt hại"],
        ],
      },
    },
    {
      type: "key",
      title: "Hai \"quốc sách hàng đầu\"",
      text: r`Hiến pháp 2013 gọi hai lĩnh vực là quốc sách hàng đầu: phát triển giáo dục (Điều 61) và phát triển khoa học, công nghệ (Điều 62).`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Kinh tế nhà nước giữ vai trò chủ đạo, nhưng các thành phần kinh tế khác (tư nhân, có vốn đầu tư nước ngoài...) cũng là bộ phận hợp thành quan trọng và bình đẳng trước pháp luật.`,
        r`Người dân có quyền sử dụng đất, nhưng đất đai thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu. Không có "sở hữu tư nhân về đất đai".`,
        r`Gây ô nhiễm không chỉ bị phạt mà còn phải khắc phục và bồi thường thiệt hại.`,
      ],
    },
    {
      type: "example",
      q: r`Công ty G xả khí thải chưa xử lí làm cây trồng của nhiều hộ dân xung quanh bị chết. Giám đốc công ty cho rằng: "Công ty đã nộp phạt, vậy là xong trách nhiệm". Ý kiến này có đúng với Hiến pháp không?`,
      steps: [
        r`Công ty G gây ô nhiễm môi trường, làm thiệt hại tài sản của các hộ dân.`,
        r`Điều 63 Hiến pháp: tổ chức, cá nhân gây ô nhiễm môi trường phải bị xử lí nghiêm và có trách nhiệm khắc phục, bồi thường thiệt hại.`,
        r`Nộp phạt mới là bị xử lí; công ty còn phải khắc phục ô nhiễm và bồi thường cho các hộ dân.`,
        r`Kết luận: ý kiến của giám đốc là sai.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, thành phần kinh tế nào giữ vai trò chủ đạo trong nền kinh tế Việt Nam?`,
      options: [r`Kinh tế tư nhân.`, r`Kinh tế có vốn đầu tư nước ngoài.`, r`Kinh tế nhà nước.`, r`Kinh tế tập thể.`],
      answer: 2,
      explain: r`Điều 51 Hiến pháp 2013: kinh tế nhà nước giữ vai trò chủ đạo. Các thành phần kinh tế khác đều là bộ phận hợp thành quan trọng của nền kinh tế quốc dân.`,
    },
    {
      kind: "choice",
      q: r`Ông L cho rằng thửa đất gia đình ông sử dụng ổn định nhiều đời là "đất thuộc sở hữu riêng của dòng họ". Theo Hiến pháp 2013, đất đai thuộc`,
      options: [
        r`sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí.`,
        r`sở hữu riêng của người đang sử dụng đất.`,
        r`sở hữu của dòng họ đã khai phá đầu tiên.`,
        r`sở hữu của Uỷ ban nhân dân cấp xã nơi có đất.`,
      ],
      answer: 0,
      steps: [
        r`Điều 53 Hiến pháp: đất đai là tài sản công, thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí.`,
        r`Gia đình ông L được Nhà nước công nhận quyền sử dụng đất, không phải quyền sở hữu đất.`,
        r`Uỷ ban nhân dân cấp xã chỉ là cơ quan quản lí theo thẩm quyền, không phải chủ sở hữu.`,
        r`Đáp án: sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Tỉnh M có nhiều xã vùng cao, đồng bào dân tộc thiểu số sinh sống. Tỉnh ưu tiên xây trường nội trú và hỗ trợ học sinh ở các xã này. Một doanh nghiệp tư nhân trong tỉnh đầu tư phòng thí nghiệm để nghiên cứu giống lúa chịu hạn. Có ý kiến cho rằng doanh nghiệp tư nhân không được Nhà nước khuyến khích vì "chỉ kinh tế nhà nước mới quan trọng". Tỉnh còn cho phép một cơ sở khai thác cát thoải mái mà không cần giám sát vì "tài nguyên là của chung".`,
      statements: [
        {
          text: r`Ý kiến cho rằng chỉ kinh tế nhà nước mới quan trọng là đúng với Hiến pháp.`,
          answer: false,
          explain: r`Điều 51: kinh tế nhà nước giữ vai trò chủ đạo, nhưng các thành phần kinh tế đều là bộ phận hợp thành quan trọng của nền kinh tế quốc dân, bình đẳng, hợp tác và cạnh tranh theo pháp luật.`,
        },
        {
          text: r`Việc tỉnh ưu tiên phát triển giáo dục ở vùng dân tộc thiểu số, vùng cao phù hợp với Điều 61 Hiến pháp.`,
          answer: true,
          explain: r`Điều 61 quy định Nhà nước ưu tiên phát triển giáo dục ở miền núi, hải đảo, vùng đồng bào dân tộc thiểu số và vùng có điều kiện kinh tế - xã hội đặc biệt khó khăn.`,
        },
        {
          text: r`Cho khai thác cát không cần giám sát vì "tài nguyên là của chung" là đúng với Hiến pháp.`,
          answer: false,
          steps: [
            r`Khoáng sản thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí (Điều 53).`,
            r`Nhà nước phải quản lí, sử dụng hiệu quả tài nguyên, bảo vệ môi trường (Điều 63).`,
            r`"Của chung" nghĩa là phải được quản lí chặt chẽ vì lợi ích chung, không phải để khai thác tuỳ ý. Nhận định sai.`,
          ],
        },
        {
          text: r`Doanh nghiệp đầu tư nghiên cứu giống lúa là hoạt động phù hợp với chính sách phát triển khoa học và công nghệ của Hiến pháp.`,
          answer: true,
          explain: r`Điều 62 coi phát triển khoa học và công nghệ là quốc sách hàng đầu; Nhà nước khuyến khích tổ chức, cá nhân đầu tư cho nghiên cứu, ứng dụng khoa học, công nghệ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, lĩnh vực nào sau đây được xác định là quốc sách hàng đầu?`,
      options: [
        r`Phát triển du lịch.`,
        r`Phát triển thương mại điện tử.`,
        r`Phát triển nông nghiệp.`,
        r`Phát triển khoa học và công nghệ.`,
      ],
      answer: 3,
      explain: r`Hiến pháp 2013 xác định hai quốc sách hàng đầu: phát triển giáo dục (Điều 61) và phát triển khoa học và công nghệ (Điều 62). Du lịch, thương mại điện tử, nông nghiệp là những ngành quan trọng nhưng Hiến pháp không gọi là quốc sách hàng đầu.`,
    },
    {
      kind: "choice",
      q: r`Nhà nước thu hồi một phần đất nông nghiệp của gia đình bà V để làm đường cao tốc. Theo Hiến pháp 2013, việc thu hồi đất này phải bảo đảm điều gì?`,
      options: [
        r`Bà V phải tự nguyện hiến đất, không được nhận tiền.`,
        r`Thu hồi công khai, minh bạch và bồi thường theo quy định của pháp luật.`,
        r`Chỉ cần thông báo miệng cho gia đình bà V.`,
        r`Gia đình bà V có quyền từ chối và giữ đất vĩnh viễn.`,
      ],
      answer: 1,
      steps: [
        r`Làm đường cao tốc là phát triển kinh tế - xã hội vì lợi ích quốc gia, công cộng, một trường hợp Nhà nước được thu hồi đất theo luật định.`,
        r`Điều 54 Hiến pháp: việc thu hồi đất phải công khai, minh bạch và được bồi thường theo quy định của pháp luật.`,
        r`Không thể buộc bà V hiến không, cũng không thể thu hồi chỉ bằng thông báo miệng.`,
        r`Đáp án: công khai, minh bạch và bồi thường theo quy định của pháp luật.`,
      ],
    },
  ],
};

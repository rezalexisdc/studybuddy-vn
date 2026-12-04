// GDKTPL 12, Bảo hiểm và an sinh xã hội: Bảo hiểm.
const r = String.raw;

export default {
  title: "Bảo hiểm",
  goals: [
    r`Nêu được khái niệm và vai trò của bảo hiểm.`,
    r`Phân biệt được bảo hiểm xã hội bắt buộc và tự nguyện, bảo hiểm y tế, bảo hiểm thất nghiệp, bảo hiểm thương mại.`,
    r`Xác định được một người trong tình huống cụ thể đang tham gia hoặc nên tham gia loại bảo hiểm nào.`,
  ],
  blocks: [
    { type: "heading", text: "Bảo hiểm là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Bảo hiểm là một dịch vụ tài chính: người tham gia đóng phí cho tổ chức bảo hiểm; khi rủi ro hoặc sự kiện được bảo hiểm xảy ra, tổ chức bảo hiểm bồi thường hoặc chi trả cho họ theo quy định của pháp luật hoặc theo hợp đồng.`,
    },
    {
      type: "text",
      text: r`Cách vận hành là "số đông bù số ít": nhiều người cùng đóng một khoản nhỏ vào quỹ chung, quỹ này chi cho số ít người không may gặp rủi ro. Bảo hiểm không ngăn được rủi ro, nó chia sẻ hậu quả tài chính của rủi ro.`,
    },
    { type: "heading", text: "Vai trò của bảo hiểm" },
    {
      type: "list",
      items: [
        r`Với cá nhân, gia đình, doanh nghiệp: bù đắp tổn thất, giúp ổn định cuộc sống và sản xuất khi ốm đau, tai nạn, mất việc, tuổi già, cháy nổ, thiên tai...`,
        r`Với nền kinh tế: quỹ bảo hiểm là nguồn vốn lớn, được đem đầu tư trở lại cho phát triển; bảo hiểm còn tạo việc làm và giúp doanh nghiệp yên tâm kinh doanh.`,
        r`Với Nhà nước và xã hội: giảm gánh nặng cho ngân sách khi có rủi ro lớn, góp phần bảo đảm an sinh xã hội, thể hiện tinh thần chia sẻ trong cộng đồng.`,
      ],
    },
    { type: "heading", text: "Các loại hình bảo hiểm" },
    {
      type: "table",
      table: {
        head: ["Loại hình", "Bảo vệ trước rủi ro gì", "Ai tham gia, ai tổ chức"],
        rows: [
          [r`Bảo hiểm xã hội bắt buộc`, r`Giảm hoặc mất thu nhập do ốm đau, thai sản, tai nạn lao động, bệnh nghề nghiệp, hết tuổi lao động, chết`, r`Người lao động và người sử dụng lao động phải tham gia. Nhà nước tổ chức`],
          [r`Bảo hiểm xã hội tự nguyện`, r`Chủ yếu là tuổi già (lương hưu) và tử tuất; từ 1/7/2025 có thêm trợ cấp thai sản`, r`Công dân Việt Nam không thuộc diện bắt buộc, tự nguyện tham gia và tự chọn mức đóng. Nhà nước tổ chức và hỗ trợ tiền đóng`],
          [r`Bảo hiểm y tế`, r`Chi phí khám bệnh, chữa bệnh`, r`Bắt buộc với các đối tượng theo luật (người lao động, học sinh, sinh viên, hộ gia đình...). Nhà nước tổ chức, không vì lợi nhuận`],
          [r`Bảo hiểm thất nghiệp`, r`Mất việc làm`, r`Bắt buộc. Người lao động và người sử dụng lao động cùng đóng. Nhà nước tổ chức`],
          [r`Bảo hiểm thương mại`, r`Rủi ro về tính mạng, sức khoẻ, tài sản, trách nhiệm dân sự... ghi trong hợp đồng`, r`Bên mua kí hợp đồng với doanh nghiệp bảo hiểm. Doanh nghiệp kinh doanh nhằm lợi nhuận`],
        ],
      },
    },
    { type: "heading", text: "Bảo hiểm xã hội" },
    {
      type: "key",
      title: "Bảo hiểm xã hội",
      text: r`Bảo hiểm xã hội bảo đảm thay thế hoặc bù đắp một phần thu nhập của người tham gia khi họ bị giảm hoặc mất thu nhập do ốm đau, thai sản, tai nạn lao động, bệnh nghề nghiệp, nghỉ hưu hoặc chết, trên cơ sở đóng vào quỹ bảo hiểm xã hội.`,
    },
    {
      type: "list",
      items: [
        r`Bắt buộc: chủ yếu dành cho người có quan hệ lao động (ví dụ làm việc theo hợp đồng lao động). Từ 1/7/2025, chủ hộ kinh doanh có đăng kí kinh doanh cũng thuộc diện này. Các chế độ: ốm đau, thai sản, hưu trí, tử tuất, tai nạn lao động và bệnh nghề nghiệp.`,
        r`Tự nguyện: dành cho người không thuộc diện bắt buộc như nông dân, người bán hàng rong, lao động tự do. Các chế độ chính: hưu trí, tử tuất, trợ cấp thai sản.`,
        r`Theo Luật Bảo hiểm xã hội 2024, người đủ tuổi nghỉ hưu cần đóng bảo hiểm xã hội từ đủ 15 năm trở lên để được hưởng lương hưu hằng tháng.`,
        r`Luật này còn có trợ cấp hưu trí xã hội: khoản trợ cấp hằng tháng do ngân sách nhà nước chi cho người cao tuổi không có lương hưu, đủ điều kiện theo luật. Người hưởng không phải đóng.`,
      ],
    },
    { type: "heading", text: "Bảo hiểm y tế và bảo hiểm thất nghiệp" },
    {
      type: "text",
      text: r`Bảo hiểm y tế là hình thức bảo hiểm bắt buộc với các đối tượng do Luật Bảo hiểm y tế quy định, dùng để chăm sóc sức khoẻ, không vì mục đích lợi nhuận, do Nhà nước tổ chức. Người có thẻ được quỹ bảo hiểm y tế trả một phần hoặc toàn bộ chi phí khám, chữa bệnh. Học sinh thuộc diện phải tham gia.`,
    },
    {
      type: "text",
      text: r`Bảo hiểm thất nghiệp (Luật Việc làm 2025) là bảo hiểm bắt buộc, người lao động và người sử dụng lao động cùng đóng. Nó không chỉ trả tiền mà còn giúp người lao động giữ việc và sớm có việc mới.`,
    },
    {
      type: "key",
      title: "Bốn chế độ bảo hiểm thất nghiệp",
      text: r`(1) Tư vấn, giới thiệu việc làm. (2) Hỗ trợ người lao động tham gia đào tạo, nâng cao trình độ kĩ năng nghề. (3) Trợ cấp thất nghiệp. (4) Hỗ trợ người sử dụng lao động đào tạo, bồi dưỡng để duy trì việc làm cho người lao động.`,
    },
    {
      type: "text",
      text: r`Muốn hưởng trợ cấp thất nghiệp, người lao động phải: đã chấm dứt hợp đồng lao động (không phải tự mình đơn phương chấm dứt trái pháp luật), đã đóng bảo hiểm thất nghiệp từ đủ 12 tháng trở lên trong 24 tháng trước khi nghỉ việc, nộp hồ sơ trong 3 tháng kể từ ngày nghỉ việc và chưa tìm được việc làm.`,
    },
    { type: "heading", text: "Bảo hiểm thương mại" },
    {
      type: "text",
      text: r`Bảo hiểm thương mại do doanh nghiệp bảo hiểm cung cấp theo Luật Kinh doanh bảo hiểm 2022. Hai bên thoả thuận bằng hợp đồng bảo hiểm: bên mua đóng phí, doanh nghiệp bồi thường hoặc trả tiền bảo hiểm khi xảy ra sự kiện bảo hiểm. Có ba loại hình.`,
    },
    {
      type: "list",
      items: [
        r`Bảo hiểm nhân thọ: cho trường hợp người được bảo hiểm sống hoặc chết.`,
        r`Bảo hiểm sức khoẻ: cho trường hợp thương tật, tai nạn, ốm đau, bệnh tật hoặc chăm sóc sức khoẻ.`,
        r`Bảo hiểm phi nhân thọ: bảo hiểm tài sản, trách nhiệm dân sự và các rủi ro khác (xe cơ giới, cháy nổ, hàng hoá...).`,
      ],
    },
    {
      type: "text",
      text: r`Phần lớn bảo hiểm thương mại là tự nguyện. Một số ít là bắt buộc để bảo vệ lợi ích chung, ví dụ bảo hiểm trách nhiệm dân sự của chủ xe cơ giới. Dù bắt buộc, đó vẫn là bảo hiểm thương mại vì do doanh nghiệp bảo hiểm bán.`,
    },
    {
      type: "example",
      q: r`Chị M làm công nhân may tại công ty X theo hợp đồng lao động không xác định thời hạn. Chồng chị, anh H, chạy xe ôm công nghệ tự do, không kí hợp đồng lao động với ai. Hai vợ chồng muốn về già đều có lương hưu. Mỗi người tham gia loại hình bảo hiểm xã hội nào?`,
      steps: [
        r`Chị M làm việc theo hợp đồng lao động với công ty X, tức là có quan hệ lao động.`,
        r`Theo Luật Bảo hiểm xã hội 2024, người lao động như chị M thuộc diện tham gia bảo hiểm xã hội bắt buộc; chị và công ty X cùng đóng.`,
        r`Anh H là lao động tự do, không thuộc diện bắt buộc.`,
        r`Anh H có thể tham gia bảo hiểm xã hội tự nguyện, tự chọn mức đóng phù hợp thu nhập để sau này có lương hưu.`,
        r`Kết luận: chị M tham gia bảo hiểm xã hội bắt buộc, anh H tham gia bảo hiểm xã hội tự nguyện.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Bảo hiểm xã hội tự nguyện là của Nhà nước tổ chức. Bảo hiểm nhân thọ là bảo hiểm thương mại của doanh nghiệp. Cả hai đều "tự nguyện" nhưng khác loại.`,
        r`Bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp không vì lợi nhuận. Bảo hiểm thương mại nhằm lợi nhuận.`,
        r`Ốm đau: bảo hiểm y tế trả chi phí chữa bệnh; chế độ ốm đau của bảo hiểm xã hội bù phần thu nhập mất đi trong những ngày nghỉ ốm.`,
        r`Bảo hiểm thất nghiệp không chỉ là tiền trợ cấp: còn có tư vấn, giới thiệu việc làm và hỗ trợ học nghề.`,
        r`Trợ cấp hưu trí xã hội không phải lương hưu: lương hưu có được nhờ đóng bảo hiểm xã hội, trợ cấp hưu trí xã hội do ngân sách nhà nước chi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Loại hình bảo hiểm nào do doanh nghiệp bảo hiểm kinh doanh nhằm mục đích lợi nhuận, trên cơ sở hợp đồng với bên mua?`,
      options: [
        r`Bảo hiểm xã hội tự nguyện.`,
        r`Bảo hiểm thương mại.`,
        r`Bảo hiểm y tế.`,
        r`Bảo hiểm thất nghiệp.`,
      ],
      answer: 1,
      explain: r`Bảo hiểm thương mại do doanh nghiệp bảo hiểm cung cấp theo hợp đồng và nhằm lợi nhuận. Bảo hiểm xã hội (kể cả tự nguyện), bảo hiểm y tế, bảo hiểm thất nghiệp đều do Nhà nước tổ chức, không vì lợi nhuận.`,
    },
    {
      kind: "choice",
      q: r`Ông T, 45 tuổi, là nông dân, làm ruộng và nuôi cá của gia đình, không làm việc cho ai theo hợp đồng lao động. Ông muốn đóng tiền hằng tháng vào quỹ do Nhà nước tổ chức để khi hết tuổi lao động có lương hưu. Ông T nên tham gia loại hình nào?`,
      options: [
        r`Bảo hiểm thất nghiệp.`,
        r`Bảo hiểm xã hội bắt buộc.`,
        r`Bảo hiểm phi nhân thọ.`,
        r`Bảo hiểm xã hội tự nguyện.`,
      ],
      answer: 3,
      steps: [
        r`Ông T là nông dân tự làm ruộng, không có hợp đồng lao động, nên không thuộc diện bảo hiểm xã hội bắt buộc và bảo hiểm thất nghiệp.`,
        r`Ông muốn có lương hưu từ quỹ do Nhà nước tổ chức: lương hưu là chế độ của bảo hiểm xã hội.`,
        r`Bảo hiểm phi nhân thọ là bảo hiểm thương mại về tài sản, trách nhiệm dân sự, không trả lương hưu.`,
        r`Vậy ông T nên tham gia bảo hiểm xã hội tự nguyện.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc tình huống sau: Anh H làm việc cho công ty A theo hợp đồng lao động được 5 năm liên tục. Suốt thời gian đó, anh và công ty đóng đầy đủ bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp. Do thu hẹp sản xuất, công ty A chấm dứt hợp đồng lao động với anh đúng pháp luật. Một tháng sau, chưa tìm được việc, anh nộp hồ sơ đề nghị hưởng trợ cấp thất nghiệp tại trung tâm dịch vụ việc làm. Ngoài ra, từ trước anh H đã tự mua một hợp đồng bảo hiểm nhân thọ của công ty bảo hiểm B.`,
      statements: [
        {
          text: r`Bảo hiểm thất nghiệp mà anh H tham gia ở công ty A là loại hình bảo hiểm bắt buộc, anh và công ty cùng đóng.`,
          answer: true,
          explain: r`Theo Luật Việc làm 2025, bảo hiểm thất nghiệp là bảo hiểm bắt buộc, người lao động và người sử dụng lao động cùng đóng vào quỹ.`,
        },
        {
          text: r`Anh H đáp ứng điều kiện về thời gian đóng bảo hiểm thất nghiệp và về thời hạn nộp hồ sơ để hưởng trợ cấp thất nghiệp.`,
          answer: true,
          steps: [
            r`Điều kiện về thời gian đóng: từ đủ 12 tháng trở lên trong 24 tháng trước khi nghỉ việc. Anh H đóng liên tục 5 năm, nên đạt.`,
            r`Điều kiện về hồ sơ: nộp trong 3 tháng kể từ ngày chấm dứt hợp đồng. Anh H nộp sau 1 tháng, nên đạt.`,
            r`Vậy nhận định đúng.`,
          ],
        },
        {
          text: r`Hợp đồng bảo hiểm nhân thọ của anh H với công ty B là bảo hiểm xã hội tự nguyện.`,
          answer: false,
          explain: r`Bảo hiểm nhân thọ là bảo hiểm thương mại, do doanh nghiệp bảo hiểm bán theo hợp đồng. Bảo hiểm xã hội tự nguyện do Nhà nước tổ chức, đóng vào quỹ bảo hiểm xã hội.`,
        },
        {
          text: r`Ngoài tiền trợ cấp thất nghiệp, bảo hiểm thất nghiệp không còn hỗ trợ nào khác cho anh H.`,
          answer: false,
          explain: r`Bảo hiểm thất nghiệp còn có tư vấn, giới thiệu việc làm và hỗ trợ người lao động tham gia đào tạo, nâng cao trình độ kĩ năng nghề.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bà K có thẻ bảo hiểm y tế và đang làm việc theo hợp đồng lao động, có đóng bảo hiểm xã hội bắt buộc. Bà phải nằm viện 6 ngày để mổ ruột thừa. Khoản nào dưới đây do quỹ bảo hiểm y tế chi trả?`,
      options: [
        r`Phần chi phí khám, chữa bệnh của bà K trong phạm vi được hưởng.`,
        r`Tiền bù cho phần lương bà K không được nhận trong 6 ngày nghỉ ốm.`,
        r`Lương hưu của bà K sau này.`,
        r`Tiền bồi thường theo hợp đồng bảo hiểm sức khoẻ bà K tự mua của doanh nghiệp bảo hiểm.`,
      ],
      answer: 0,
      steps: [
        r`Bà K ốm phải nằm viện, phát sinh hai việc: chi phí chữa bệnh và mất thu nhập những ngày nghỉ.`,
        r`Bảo hiểm y tế dùng để trả chi phí khám, chữa bệnh trong phạm vi được hưởng.`,
        r`Phần bù thu nhập khi nghỉ ốm thuộc chế độ ốm đau, lương hưu thuộc chế độ hưu trí, đều của bảo hiểm xã hội. Tiền theo hợp đồng bảo hiểm sức khoẻ do doanh nghiệp bảo hiểm trả.`,
        r`Vậy quỹ bảo hiểm y tế chi trả phần chi phí khám, chữa bệnh.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nhận định nào đúng về vai trò của bảo hiểm?`,
      options: [
        r`Bảo hiểm làm cho rủi ro không thể xảy ra với người tham gia.`,
        r`Bảo hiểm chỉ có lợi cho người gặp rủi ro, không có ý nghĩa với nền kinh tế.`,
        r`Bảo hiểm giúp chia sẻ rủi ro, bù đắp tổn thất và tạo nguồn vốn đầu tư cho nền kinh tế.`,
        r`Bảo hiểm thay thế hoàn toàn trách nhiệm phòng tránh rủi ro của mỗi người.`,
      ],
      answer: 2,
      explain: r`Bảo hiểm không ngăn được rủi ro mà chia sẻ hậu quả tài chính của nó: bù đắp tổn thất cho người gặp rủi ro, đồng thời quỹ bảo hiểm là nguồn vốn đầu tư cho nền kinh tế. Người tham gia vẫn phải tự phòng tránh rủi ro.`,
    },
  ],
};

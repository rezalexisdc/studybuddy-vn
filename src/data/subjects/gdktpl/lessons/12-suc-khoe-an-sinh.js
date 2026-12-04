// GDKTPL 12, Quyền và nghĩa vụ của công dân về văn hoá, xã hội: Quyền và nghĩa vụ của công dân trong bảo vệ, chăm sóc sức khoẻ và bảo đảm an sinh xã hội.
const r = String.raw;

export default {
  title: "Quyền và nghĩa vụ của công dân trong bảo vệ, chăm sóc sức khoẻ và bảo đảm an sinh xã hội",
  goals: [
    r`Nêu được quyền và nghĩa vụ của công dân trong bảo vệ, chăm sóc sức khoẻ.`,
    r`Nêu được quyền và nghĩa vụ của công dân trong bảo đảm an sinh xã hội.`,
    r`Phân biệt được bảo hiểm xã hội bắt buộc, bảo hiểm xã hội tự nguyện, bảo hiểm y tế và trợ giúp xã hội.`,
    r`Nhận xét được hành vi đúng, sai trong các tình huống về khám bệnh, chữa bệnh và an sinh xã hội.`,
  ],
  blocks: [
    { type: "heading", text: "Quyền được bảo vệ, chăm sóc sức khoẻ" },
    {
      type: "key",
      title: "Hiến pháp 2013 nói gì?",
      text: r`Mọi người có quyền được bảo vệ, chăm sóc sức khoẻ, bình đẳng trong việc sử dụng các dịch vụ y tế và có nghĩa vụ thực hiện các quy định về phòng bệnh, khám bệnh, chữa bệnh. Nghiêm cấm các hành vi đe doạ cuộc sống, sức khoẻ của người khác và cộng đồng.`,
    },
    {
      type: "text",
      text: r`Luật Khám bệnh, chữa bệnh 2023 cụ thể hoá các quyền của người bệnh. Khi đi khám bệnh, chữa bệnh, mỗi người có các quyền sau:`,
    },
    {
      type: "list",
      items: [
        r`Được khám bệnh, chữa bệnh: được thông tin, giải thích về tình trạng sức khoẻ, phương pháp điều trị, giá dịch vụ; được điều trị bằng phương pháp an toàn, phù hợp.`,
        r`Được tôn trọng danh dự, bảo vệ sức khoẻ, không bị kì thị, phân biệt đối xử; được giữ bí mật thông tin trong hồ sơ bệnh án và bí mật riêng tư khác.`,
        r`Được lựa chọn phương pháp khám bệnh, chữa bệnh sau khi đã nghe giải thích, tư vấn đầy đủ.`,
        r`Được cung cấp thông tin về hồ sơ bệnh án và chi phí khám bệnh, chữa bệnh.`,
        r`Được từ chối khám bệnh, chữa bệnh và rời khỏi cơ sở khám bệnh, chữa bệnh, nhưng phải cam kết bằng văn bản tự chịu trách nhiệm về quyết định của mình (trừ trường hợp bắt buộc chữa bệnh theo luật).`,
        r`Được kiến nghị và được bồi thường khi bị thiệt hại do lỗi của cơ sở khám bệnh, chữa bệnh.`,
      ],
    },
    { type: "heading", text: "Nghĩa vụ trong bảo vệ, chăm sóc sức khoẻ" },
    {
      type: "list",
      items: [
        r`Thực hiện các quy định về phòng bệnh (vệ sinh, tiêm chủng, phòng chống dịch); không làm lây bệnh, không gây hại cho sức khoẻ của người khác và cộng đồng.`,
        r`Tôn trọng người hành nghề và nhân viên y tế: không đe doạ, xâm phạm tính mạng, sức khoẻ, không xúc phạm danh dự, nhân phẩm của họ.`,
        r`Chấp hành quy định khi khám bệnh, chữa bệnh: cung cấp trung thực thông tin về sức khoẻ, làm theo chỉ định của người hành nghề, chấp hành nội quy của cơ sở khám bệnh, chữa bệnh.`,
        r`Chi trả chi phí khám bệnh, chữa bệnh theo quy định. Người có bảo hiểm y tế chỉ trả phần ngoài phạm vi, mức hưởng của bảo hiểm.`,
      ],
    },
    { type: "heading", text: "Quyền được bảo đảm an sinh xã hội" },
    {
      type: "text",
      text: r`Hiến pháp 2013 quy định: công dân có quyền được bảo đảm an sinh xã hội. An sinh xã hội là hệ thống chính sách giúp mọi người có thu nhập và dịch vụ cơ bản khi gặp rủi ro: ốm đau, thai sản, tai nạn lao động, thất nghiệp, tuổi già, nghèo khó, thiên tai.`,
    },
    {
      type: "table",
      table: {
        head: ["Chính sách", "Ai tham gia, ai hưởng", "Căn cứ chính"],
        rows: [
          [
            "Bảo hiểm xã hội bắt buộc",
            "Người lao động có hợp đồng lao động từ đủ 1 tháng trở lên và người sử dụng lao động phải tham gia, cùng đóng",
            "Luật Bảo hiểm xã hội 2024",
          ],
          [
            "Bảo hiểm xã hội tự nguyện",
            "Công dân Việt Nam từ đủ 15 tuổi trở lên không thuộc diện bắt buộc (lao động tự do, nông dân...) tự chọn tham gia, Nhà nước hỗ trợ một phần tiền đóng",
            "Luật Bảo hiểm xã hội 2024",
          ],
          [
            "Bảo hiểm y tế",
            "Các đối tượng theo luật đều phải tham gia (người lao động, học sinh, sinh viên, hộ gia đình...); khi ốm đau được quỹ chi trả chi phí khám bệnh, chữa bệnh trong phạm vi được hưởng",
            "Luật Bảo hiểm y tế",
          ],
          [
            "Bảo hiểm thất nghiệp",
            "Người lao động và người sử dụng lao động cùng đóng; người mất việc được trợ cấp, tư vấn, giới thiệu việc làm, hỗ trợ học nghề",
            "Luật Việc làm 2025",
          ],
          [
            "Trợ giúp xã hội, trợ cấp hưu trí xã hội",
            "Không cần đóng trước; dành cho người yếu thế (trẻ mồ côi, người khuyết tật nặng, người cao tuổi không có lương hưu, người gặp thiên tai...)",
            "Luật Bảo hiểm xã hội 2024 và pháp luật về trợ giúp xã hội",
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Hai điểm mới của Luật Bảo hiểm xã hội 2024",
      text: r`Người đủ tuổi nghỉ hưu chỉ cần có từ đủ 15 năm đóng bảo hiểm xã hội là được hưởng lương hưu hằng tháng (trước đây là 20 năm). Công dân Việt Nam từ đủ 75 tuổi trở lên, không có lương hưu hoặc trợ cấp bảo hiểm xã hội hằng tháng, được hưởng trợ cấp hưu trí xã hội do ngân sách nhà nước bảo đảm.`,
    },
    { type: "heading", text: "Nghĩa vụ trong bảo đảm an sinh xã hội" },
    {
      type: "list",
      items: [
        r`Tham gia và đóng bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp đầy đủ, đúng hạn khi thuộc diện bắt buộc.`,
        r`Khai báo trung thực, chính xác thông tin; không gian lận, giả mạo hồ sơ để hưởng chế độ; không cho người khác mượn thẻ bảo hiểm y tế.`,
        r`Người sử dụng lao động phải đóng bảo hiểm cho người lao động, không được trốn đóng, chậm đóng.`,
        r`Tôn trọng quyền được bảo đảm an sinh xã hội của người khác; chia sẻ, giúp đỡ người gặp khó khăn.`,
      ],
    },
    { type: "heading", text: "Hậu quả của hành vi vi phạm" },
    {
      type: "text",
      text: r`Hành hung thầy thuốc, làm lây lan dịch bệnh, bán thuốc giả, trốn đóng bảo hiểm, làm giả hồ sơ để trục lợi quỹ bảo hiểm đều gây hại cho sức khoẻ, quyền lợi của người khác và cho quỹ chung của xã hội. Người vi phạm bị xử lí kỉ luật, xử phạt vi phạm hành chính hoặc truy cứu trách nhiệm hình sự; phải hoàn trả số tiền đã hưởng sai và bồi thường nếu gây thiệt hại.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Bảo hiểm xã hội bắt buộc không phải là thứ người lao động và công ty có thể thoả thuận bỏ qua để "nhận thêm lương".`,
        r`Quyền từ chối chữa bệnh là có thật, nhưng người bệnh phải cam kết bằng văn bản tự chịu trách nhiệm.`,
        r`An sinh xã hội không chỉ gồm các loại bảo hiểm phải đóng tiền. Trợ giúp xã hội và trợ cấp hưu trí xã hội không đòi hỏi đã đóng trước.`,
        r`Bình đẳng trong sử dụng dịch vụ y tế không có nghĩa là mọi người được hưởng mức bảo hiểm y tế như nhau; mức hưởng tuỳ nhóm đối tượng theo luật.`,
      ],
    },
    {
      type: "example",
      q: r`Bà T vào bệnh viện khám vì đau khớp gối. Bác sĩ đề nghị phẫu thuật thay khớp. Bà T hỏi kĩ về rủi ro và chi phí, sau đó quyết định không mổ và xin về nhà uống thuốc. Bác sĩ yêu cầu bà kí giấy cam kết trước khi ra về. Bà T và bác sĩ làm như vậy có đúng không?`,
      steps: [
        r`Bà T đã hỏi thông tin về rủi ro, chi phí, rồi từ chối phẫu thuật và xin rời bệnh viện.`,
        r`Luật Khám bệnh, chữa bệnh 2023: người bệnh có quyền được giải thích về phương pháp điều trị và chi phí, có quyền lựa chọn phương pháp, có quyền từ chối khám bệnh, chữa bệnh và rời khỏi cơ sở khám bệnh, chữa bệnh.`,
        r`Luật cũng yêu cầu người từ chối phải cam kết bằng văn bản tự chịu trách nhiệm về quyết định của mình.`,
        r`Kết luận: bà T thực hiện đúng quyền của người bệnh. Bác sĩ yêu cầu kí cam kết là đúng quy định.`,
      ],
    },
    {
      type: "example",
      q: r`Anh V kí hợp đồng lao động 2 năm với công ty X. Giám đốc đề nghị: "Công ty không đóng bảo hiểm xã hội cho em, bù lại mỗi tháng trả thêm một khoản vào lương". Anh V thấy có lợi trước mắt nên đồng ý. Thoả thuận này có đúng pháp luật không?`,
      steps: [
        r`Anh V là người lao động làm việc theo hợp đồng lao động có thời hạn 2 năm.`,
        r`Luật Bảo hiểm xã hội 2024: người lao động có hợp đồng lao động từ đủ 1 tháng trở lên thuộc diện tham gia bảo hiểm xã hội bắt buộc; người sử dụng lao động có trách nhiệm đóng.`,
        r`Vì là bắt buộc, hai bên không được thoả thuận để không tham gia. Công ty X đang trốn đóng bảo hiểm xã hội.`,
        r`Kết luận: thoả thuận trái pháp luật. Anh V mất quyền lợi khi ốm đau, thai sản, tai nạn lao động, về hưu. Anh có quyền yêu cầu công ty đóng đủ, hoặc khiếu nại đến cơ quan có thẩm quyền.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, trong lĩnh vực bảo vệ, chăm sóc sức khoẻ, mọi người có nghĩa vụ nào sau đây?`,
      options: [
        r`Sử dụng tất cả các dịch vụ y tế của Nhà nước.`,
        r`Khám sức khoẻ tại bệnh viện tư nhân mỗi tháng một lần.`,
        r`Thực hiện các quy định về phòng bệnh, khám bệnh, chữa bệnh.`,
        r`Tự trả toàn bộ chi phí khám bệnh, chữa bệnh dù có bảo hiểm y tế.`,
      ],
      answer: 2,
      explain: r`Hiến pháp 2013 quy định mọi người có quyền được bảo vệ, chăm sóc sức khoẻ, bình đẳng trong việc sử dụng các dịch vụ y tế và có nghĩa vụ thực hiện các quy định về phòng bệnh, khám bệnh, chữa bệnh. Sử dụng dịch vụ y tế là quyền, không phải nghĩa vụ; người có bảo hiểm y tế chỉ trả phần ngoài phạm vi được hưởng.`,
    },
    {
      kind: "choice",
      q: r`Đưa con đi cấp cứu, anh G phải chờ vì bác sĩ đang xử lí một ca nặng hơn. Anh G lớn tiếng chửi bới, doạ đánh bác sĩ trực. Anh G đã vi phạm nghĩa vụ nào của người bệnh và người nhà người bệnh?`,
      options: [
        r`Tôn trọng người hành nghề khám bệnh, chữa bệnh.`,
        r`Chi trả chi phí khám bệnh, chữa bệnh.`,
        r`Tham gia bảo hiểm y tế.`,
        r`Cung cấp thông tin về tình trạng sức khoẻ.`,
      ],
      answer: 0,
      steps: [
        r`Anh G chửi bới, đe doạ bác sĩ đang làm nhiệm vụ.`,
        r`Luật Khám bệnh, chữa bệnh 2023 quy định nghĩa vụ tôn trọng người hành nghề: không đe doạ, xâm phạm tính mạng, sức khoẻ, không xúc phạm danh dự, nhân phẩm của họ.`,
        r`Tình huống không liên quan đến tiền viện phí, bảo hiểm y tế hay khai báo bệnh.`,
        r`Đáp án: anh G vi phạm nghĩa vụ tôn trọng người hành nghề khám bệnh, chữa bệnh.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chị N, 30 tuổi, bán hàng trực tuyến tại nhà, không làm việc theo hợp đồng lao động cho ai. Chị muốn sau này về già có lương hưu hằng tháng. Theo Luật Bảo hiểm xã hội 2024, cách làm phù hợp với chị N là`,
      options: [
        r`chờ đến tuổi nghỉ hưu rồi làm đơn xin Nhà nước cấp lương hưu.`,
        r`yêu cầu Uỷ ban nhân dân phường đóng bảo hiểm xã hội bắt buộc cho mình.`,
        r`mua thẻ bảo hiểm y tế hộ gia đình để được nhận lương hưu.`,
        r`tham gia bảo hiểm xã hội tự nguyện.`,
      ],
      answer: 3,
      steps: [
        r`Chị N là lao động tự do, không có hợp đồng lao động, nên không thuộc diện tham gia bảo hiểm xã hội bắt buộc.`,
        r`Luật Bảo hiểm xã hội 2024 có loại hình bảo hiểm xã hội tự nguyện cho công dân từ đủ 15 tuổi trở lên không thuộc diện bắt buộc.`,
        r`Lương hưu chỉ trả cho người đã đóng bảo hiểm xã hội đủ thời gian. Bảo hiểm y tế chỉ chi trả chi phí khám bệnh, chữa bệnh, không trả lương hưu.`,
        r`Đáp án: chị N nên tham gia bảo hiểm xã hội tự nguyện.`,
      ],
    },
    {
      kind: "tf",
      q: r`Gia đình ông B có ba thế hệ. Ông B 76 tuổi, cả đời làm nông, không có lương hưu và không hưởng trợ cấp bảo hiểm xã hội hằng tháng nào. Con trai ông là anh C, công nhân, làm việc theo hợp đồng lao động không xác định thời hạn ở công ty Y. Cháu nội ông là D, học sinh lớp 11.`,
      statements: [
        {
          text: r`Ông B thuộc diện được đề nghị hưởng trợ cấp hưu trí xã hội.`,
          answer: true,
          explain: r`Luật Bảo hiểm xã hội 2024: công dân Việt Nam từ đủ 75 tuổi trở lên, không hưởng lương hưu hoặc trợ cấp bảo hiểm xã hội hằng tháng, được hưởng trợ cấp hưu trí xã hội khi có văn bản đề nghị. Ông B 76 tuổi và không có lương hưu.`,
        },
        {
          text: r`Anh C có thể thoả thuận với công ty Y không tham gia bảo hiểm xã hội để nhận lương cao hơn.`,
          answer: false,
          steps: [
            r`Anh C làm việc theo hợp đồng lao động không xác định thời hạn.`,
            r`Theo Luật Bảo hiểm xã hội 2024, anh thuộc diện tham gia bảo hiểm xã hội bắt buộc.`,
            r`Đã là bắt buộc thì không được thoả thuận bỏ qua. Nhận định sai.`,
          ],
        },
        {
          text: r`Là học sinh, D thuộc đối tượng tham gia bảo hiểm y tế.`,
          answer: true,
          explain: r`Luật Bảo hiểm y tế quy định học sinh, sinh viên là một nhóm đối tượng tham gia bảo hiểm y tế, được ngân sách nhà nước hỗ trợ một phần mức đóng.`,
        },
        {
          text: r`Chỉ người đã từng đóng bảo hiểm xã hội mới được hưởng chính sách an sinh xã hội.`,
          answer: false,
          explain: r`An sinh xã hội còn gồm trợ giúp xã hội, trợ cấp hưu trí xã hội... do ngân sách nhà nước bảo đảm, không đòi hỏi người hưởng đã đóng trước. Ông B là một ví dụ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Chị E điều trị tại bệnh viện Z. Một nhân viên của bệnh viện chụp ảnh hồ sơ bệnh án có tên và chẩn đoán bệnh của chị rồi đăng lên mạng xã hội để bàn tán, dù chị không hề đồng ý. Quyền nào của chị E đã bị xâm phạm?`,
      options: [
        r`Quyền được lựa chọn phương pháp chữa bệnh.`,
        r`Quyền được tôn trọng bí mật riêng tư trong khám bệnh, chữa bệnh.`,
        r`Quyền được từ chối chữa bệnh và rời khỏi bệnh viện.`,
        r`Quyền được cung cấp thông tin về chi phí khám bệnh, chữa bệnh.`,
      ],
      answer: 1,
      explain: r`Luật Khám bệnh, chữa bệnh 2023 quy định người bệnh được giữ bí mật thông tin trong hồ sơ bệnh án và các thông tin riêng tư khác. Đưa bệnh án của chị E lên mạng khi chị không đồng ý là xâm phạm quyền này. Ba quyền còn lại không liên quan đến hành vi trong tình huống.`,
    },
  ],
};

// GDKTPL 10, Ngân sách nhà nước và thuế: Ngân sách nhà nước.
const r = String.raw;

export default {
  title: "Ngân sách nhà nước",
  goals: [
    r`Nêu được khái niệm, đặc điểm và vai trò của ngân sách nhà nước.`,
    r`Nêu được quyền và nghĩa vụ của công dân trong việc thực hiện pháp luật về ngân sách nhà nước.`,
    r`Đọc được số liệu thu, chi ngân sách đơn giản và nhận ra hành vi đúng, sai về ngân sách.`,
  ],
  blocks: [
    { type: "heading", text: "Ngân sách nhà nước là gì?" },
    {
      type: "text",
      text: r`Trường công em học, con đường trước nhà, đèn chiếu sáng ngoài phố, lương của bác sĩ ở bệnh viện công, tiền hỗ trợ người dân sau bão... phần lớn đều được chi từ ngân sách nhà nước. Còn tiền vào ngân sách chủ yếu đến từ thuế, phí, lệ phí mà người dân và doanh nghiệp nộp.`,
    },
    {
      type: "key",
      title: "Ngân sách nhà nước",
      text: r`Ngân sách nhà nước là toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định, do cơ quan nhà nước có thẩm quyền quyết định, để bảo đảm thực hiện các chức năng, nhiệm vụ của Nhà nước.`,
    },
    {
      type: "list",
      items: [
        r`Năm ngân sách bắt đầu từ ngày 1 tháng 1 và kết thúc vào ngày 31 tháng 12 năm dương lịch.`,
        r`Ngân sách nhà nước gồm ngân sách trung ương và ngân sách địa phương. Ngân sách địa phương gồm ngân sách của cấp tỉnh và cấp xã.`,
        r`Quốc hội quyết định dự toán ngân sách nhà nước, phân bổ ngân sách trung ương và phê chuẩn quyết toán ngân sách nhà nước. Hội đồng nhân dân quyết định ngân sách của địa phương mình.`,
        r`Pháp luật hiện hành: Luật Ngân sách nhà nước 2025, áp dụng từ năm ngân sách 2026.`,
      ],
    },
    { type: "heading", text: "Đặc điểm" },
    {
      type: "list",
      items: [
        r`Là bản dự toán thu, chi tài chính của Nhà nước trong một thời gian nhất định, thường là một năm.`,
        r`Nhà nước là chủ thể duy nhất có quyền sở hữu và quyết định các khoản thu, chi; việc thu, chi phải theo đúng pháp luật và do cơ quan có thẩm quyền quyết định.`,
        r`Thu, chi ngân sách chủ yếu không hoàn trả trực tiếp: người nộp thuế không nhận lại đúng số tiền đã nộp, mà được hưởng lợi gián tiếp qua đường sá, trường học, bệnh viện, an ninh...`,
        r`Ngân sách nhà nước nhằm phục vụ lợi ích chung của quốc gia, của cộng đồng.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Nội dung", "Ví dụ"],
        rows: [
          [r`Một số khoản thu`, r`Thuế; phí, lệ phí; thu từ hoạt động kinh tế và tài sản của Nhà nước; viện trợ không hoàn lại`],
          [r`Một số khoản chi`, r`Chi đầu tư phát triển (đường, cầu, trường học); chi thường xuyên (lương, giáo dục, y tế, quốc phòng); chi trả nợ; chi hỗ trợ khi có thiên tai, dịch bệnh`],
          [r`Khi chi lớn hơn thu`, r`Gọi là bội chi ngân sách. Phần bội chi được bù đắp chủ yếu bằng nguồn vay, nên phải kiểm soát chặt`],
        ],
      },
    },
    { type: "heading", text: "Vai trò" },
    {
      type: "list",
      items: [
        r`Huy động nguồn tài chính để duy trì hoạt động của bộ máy nhà nước và thực hiện các nhiệm vụ của Nhà nước.`,
        r`Là công cụ điều tiết thị trường, bình ổn giá cả, góp phần kiềm chế lạm phát.`,
        r`Điều tiết thu nhập, giảm chênh lệch giàu nghèo, bảo đảm an sinh xã hội (hỗ trợ người nghèo, người có công, vùng khó khăn).`,
        r`Định hướng phát triển sản xuất: đầu tư cơ sở hạ tầng, khuyến khích những ngành, vùng cần phát triển.`,
      ],
    },
    { type: "heading", text: "Quyền và nghĩa vụ của công dân" },
    {
      type: "table",
      table: {
        head: ["Quyền", "Nghĩa vụ"],
        rows: [
          [r`Được sử dụng các hàng hoá, dịch vụ công do Nhà nước cung cấp từ ngân sách (trường học, đường sá, y tế...)`, r`Nộp đầy đủ, đúng hạn các khoản thuế, phí, lệ phí và các khoản phải nộp khác theo quy định của pháp luật`],
          [r`Được hưởng các chính sách hỗ trợ, an sinh từ ngân sách khi đủ điều kiện`, r`Sử dụng tiết kiệm, đúng mục đích tài sản công, tiền hỗ trợ từ ngân sách`],
          [r`Được biết thông tin công khai về ngân sách; tham gia giám sát việc thu, chi ngân sách ở nơi mình sống`, r`Chấp hành pháp luật về ngân sách; phát hiện, tố giác hành vi tham ô, lãng phí, gian lận ngân sách`],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Quốc hội quyết định dự toán ngân sách nhà nước. Ngân sách thu chủ yếu từ thuế và chi theo nguyên tắc không hoàn trả trực tiếp. Công dân vừa được hưởng lợi, vừa có nghĩa vụ đóng góp và quyền giám sát.`,
    },
    {
      type: "example",
      q: r`Theo số liệu giả định, năm X quốc gia A dự toán tổng thu ngân sách 1 850 nghìn tỉ đồng, tổng chi 2 120 nghìn tỉ đồng. Ngân sách của A thặng dư hay bội chi, bao nhiêu? A có thể bù phần đó bằng cách nào?`,
      steps: [
        r`So sánh: chi (2 120 nghìn tỉ đồng) lớn hơn thu (1 850 nghìn tỉ đồng), nên ngân sách bội chi.`,
        r`Mức bội chi: 2 120 − 1 850 = 270 nghìn tỉ đồng.`,
        r`Phần bội chi thường được bù đắp chủ yếu bằng vay (trong nước, nước ngoài). Khoản vay sau này phải trả cả gốc và lãi từ ngân sách.`,
        r`Kết luận: A bội chi 270 nghìn tỉ đồng. Vì vậy Nhà nước phải chi tiêu tiết kiệm, hiệu quả và chống thất thu thuế.`,
      ],
    },
    {
      type: "example",
      q: r`Uỷ ban nhân dân xã Đ niêm yết công khai dự toán thu, chi ngân sách năm. Ông B xem bảng niêm yết, thấy khoản chi làm đường liên thôn lớn bất thường so với chiều dài con đường, nên gửi kiến nghị đến Hội đồng nhân dân xã. Ông B làm vậy có đúng không?`,
      steps: [
        r`Công khai ngân sách là để người dân được biết và giám sát việc thu, chi.`,
        r`Ông B đọc thông tin công khai, thấy điểm bất thường và kiến nghị đúng nơi có thẩm quyền.`,
        r`Đó là thực hiện quyền giám sát việc thu, chi ngân sách của công dân.`,
        r`Kết luận: ông B làm đúng; việc này góp phần chống lãng phí, tham nhũng ngân sách.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cơ quan nào dưới đây quyết định dự toán ngân sách nhà nước?`,
      options: [r`Chính phủ.`, r`Quốc hội.`, r`Bộ Tài chính.`, r`Chủ tịch nước.`],
      answer: 1,
      explain: r`Quốc hội quyết định dự toán ngân sách nhà nước, phân bổ ngân sách trung ương và phê chuẩn quyết toán. Chính phủ, Bộ Tài chính lập dự toán và tổ chức thực hiện.`,
    },
    {
      kind: "choice",
      q: r`Anh P nộp thuế thu nhập cá nhân đầy đủ nhưng nói: "Tôi nộp bao nhiêu thì Nhà nước phải trả lại tôi đúng bấy nhiêu bằng dịch vụ cho riêng tôi". Ý kiến của anh P chưa đúng vì thu, chi ngân sách nhà nước có đặc điểm nào?`,
      options: [
        r`Chỉ do Chính phủ tự quyết định.`,
        r`Được thực hiện trong một năm.`,
        r`Chỉ dùng để trả lương công chức.`,
        r`Chủ yếu không hoàn trả trực tiếp.`,
      ],
      answer: 3,
      steps: [
        r`Anh P nghĩ tiền thuế phải được trả lại trực tiếp, đúng bằng số đã nộp.`,
        r`Ngân sách nhà nước thu, chi chủ yếu theo nguyên tắc không hoàn trả trực tiếp.`,
        r`Người nộp thuế được hưởng lợi gián tiếp qua đường sá, trường học, an ninh... dùng chung cho cả xã hội.`,
        r`Đáp án: chủ yếu không hoàn trả trực tiếp.`,
      ],
    },
    {
      kind: "choice",
      q: r`Theo số liệu giả định, năm Y một tỉnh dự toán thu ngân sách địa phương 42 000 tỉ đồng; khoản chi đầu tư phát triển là 12 600 tỉ đồng. Khoản chi này bằng bao nhiêu phần trăm số thu dự toán?`,
      options: [r`30%.`, r`25%.`, r`33%.`, r`12,6%.`],
      answer: 0,
      steps: [
        r`Tỉ lệ = chi đầu tư phát triển : tổng thu × 100%.`,
        r`12 600 : 42 000 = 0,3.`,
        r`0,3 × 100% = 30%.`,
        r`Đáp án: 30%.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Năm nay, ngân sách nhà nước dành một khoản lớn để xây trường học ở vùng khó khăn, hỗ trợ tiền điện cho hộ nghèo và làm đường cao tốc. Ở thành phố H, bà T kinh doanh cửa hàng tạp hoá nhưng nhiều tháng cố tình khai doanh thu thấp hơn thực tế để nộp ít thuế. Anh K, trưởng thôn, sử dụng tiền hỗ trợ khắc phục bão lụt từ ngân sách đúng danh sách, công khai cho bà con biết.`,
      statements: [
        {
          text: r`Hỗ trợ tiền điện cho hộ nghèo thể hiện vai trò điều tiết thu nhập, bảo đảm an sinh xã hội của ngân sách nhà nước.`,
          answer: true,
          explain: r`Ngân sách dùng tiền thu từ cả xã hội để hỗ trợ người có thu nhập thấp, góp phần giảm chênh lệch giàu nghèo.`,
        },
        {
          text: r`Chi xây trường học và làm đường cao tốc là các khoản chi đầu tư phát triển.`,
          answer: true,
          explain: r`Xây dựng trường học, đường sá là đầu tư vào cơ sở hạ tầng, thuộc chi đầu tư phát triển.`,
        },
        {
          text: r`Bà T khai thấp doanh thu để nộp ít thuế vẫn là thực hiện đúng nghĩa vụ đóng góp vào ngân sách.`,
          answer: false,
          explain: r`Công dân có nghĩa vụ nộp thuế đầy đủ, đúng hạn. Cố tình khai sai để nộp ít thuế là vi phạm pháp luật, làm thất thu ngân sách.`,
        },
        {
          text: r`Anh K đã vi phạm pháp luật vì công khai việc sử dụng tiền hỗ trợ từ ngân sách.`,
          answer: false,
          explain: r`Dùng tiền hỗ trợ đúng đối tượng và công khai để người dân giám sát là việc làm đúng, phù hợp với yêu cầu minh bạch trong sử dụng ngân sách.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ngân sách nhà nước chi tiền dự trữ để bình ổn giá khi giá một số mặt hàng thiết yếu tăng đột biến. Việc này thể hiện vai trò nào của ngân sách nhà nước?`,
      options: [
        r`Duy trì hoạt động của bộ máy nhà nước.`,
        r`Thu hút đầu tư nước ngoài.`,
        r`Là công cụ điều tiết thị trường, bình ổn giá cả.`,
        r`Hoàn trả trực tiếp cho người nộp thuế.`,
      ],
      answer: 2,
      explain: r`Dùng ngân sách để can thiệp khi giá tăng đột biến là dùng ngân sách làm công cụ điều tiết thị trường, bình ổn giá, góp phần kiềm chế lạm phát.`,
    },
  ],
};

// GDKTPL 12, Chủ đề 9 (Một số vấn đề cơ bản của luật quốc tế): Hợp đồng thương mại quốc tế.
const r = String.raw;

export default {
  title: "Hợp đồng thương mại quốc tế",
  goals: [
    r`Nêu được khái niệm hợp đồng thương mại quốc tế và nhận ra yếu tố nước ngoài của hợp đồng.`,
    r`Trình bày được các nguyên tắc giao kết và những nội dung chủ yếu của hợp đồng thương mại quốc tế.`,
    r`Xác định được luật áp dụng và cách giải quyết tranh chấp trong một tình huống đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Hợp đồng thương mại quốc tế là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Hợp đồng thương mại quốc tế là sự thoả thuận giữa các bên có trụ sở thương mại ở các quốc gia khác nhau (hoặc có yếu tố nước ngoài khác) nhằm xác lập, thay đổi, chấm dứt quyền và nghĩa vụ của các bên trong hoạt động thương mại quốc tế.`,
    },
    {
      type: "text",
      text: r`Điểm làm nên chữ "quốc tế" là yếu tố nước ngoài. Dấu hiệu phổ biến nhất: hai bên có trụ sở thương mại ở hai nước khác nhau. Quốc tịch của người kí hay loại tiền thanh toán không quyết định điều này.`,
    },
    {
      type: "list",
      items: [
        r`Theo Bộ luật Dân sự năm 2015, một quan hệ có yếu tố nước ngoài khi: có ít nhất một bên là cá nhân, pháp nhân nước ngoài; hoặc các bên đều là người Việt Nam, pháp nhân Việt Nam nhưng việc xác lập, thay đổi, thực hiện hay chấm dứt quan hệ xảy ra ở nước ngoài; hoặc đối tượng của quan hệ (hàng hoá, tài sản) ở nước ngoài.`,
        r`Các loại thường gặp: hợp đồng mua bán hàng hoá quốc tế (xuất khẩu, nhập khẩu), hợp đồng cung ứng dịch vụ quốc tế (vận tải, bảo hiểm, du lịch...), hợp đồng chuyển giao công nghệ, hợp đồng đầu tư.`,
        r`Vì có yếu tố nước ngoài nên hợp đồng có thể chịu sự điều chỉnh của pháp luật một nước, của điều ước quốc tế và của tập quán thương mại quốc tế; hàng hoá thường phải đi qua biên giới; đồng tiền thanh toán thường là ngoại tệ với ít nhất một bên.`,
      ],
    },
    { type: "heading", text: "Nguyên tắc giao kết" },
    {
      type: "list",
      items: [
        r`Tự do giao kết hợp đồng: các bên tự quyết định có kí hay không, kí với ai, nội dung gì, miễn là không trái pháp luật và đạo đức xã hội. Không ai được ép buộc ai.`,
        r`Thiện chí, trung thực: khi đàm phán, kí kết và thực hiện, các bên phải ngay thẳng, cung cấp thông tin đúng sự thật, không lừa dối, không gây khó khăn cho nhau.`,
        r`Tuân thủ hợp đồng đã giao kết: hợp đồng kí hợp pháp có giá trị ràng buộc. Các bên phải thực hiện đúng và đầy đủ; bên vi phạm phải chịu trách nhiệm.`,
      ],
    },
    { type: "heading", text: "Hình thức và nội dung chủ yếu" },
    {
      type: "key",
      title: "Hình thức",
      text: r`Theo Luật Thương mại năm 2005, mua bán hàng hoá quốc tế phải được thực hiện trên cơ sở hợp đồng bằng văn bản hoặc bằng hình thức khác có giá trị pháp lí tương đương (điện báo, telex, fax, thông điệp dữ liệu như thư điện tử...). Thoả thuận miệng là không đủ.`,
    },
    {
      type: "table",
      table: {
        head: ["Điều khoản", "Trả lời câu hỏi"],
        rows: [
          [r`Các bên của hợp đồng`, r`Ai bán, ai mua? Tên, địa chỉ trụ sở, người đại diện.`],
          [r`Đối tượng: tên hàng, số lượng, chất lượng`, r`Mua bán cái gì, bao nhiêu, đạt tiêu chuẩn nào?`],
          [r`Giá cả và phương thức thanh toán`, r`Giá bao nhiêu, bằng đồng tiền nào, trả khi nào, trả bằng cách nào?`],
          [r`Giao hàng`, r`Giao ở đâu, lúc nào, ai thuê tàu, ai mua bảo hiểm, rủi ro chuyển cho bên mua từ lúc nào?`],
          [r`Quyền, nghĩa vụ và trách nhiệm do vi phạm`, r`Mỗi bên phải làm gì? Vi phạm thì bị phạt, bồi thường ra sao? Trường hợp nào được miễn trách nhiệm (bất khả kháng)?`],
          [r`Luật áp dụng`, r`Hợp đồng được điều chỉnh bởi pháp luật nước nào, điều ước hay tập quán nào?`],
          [r`Giải quyết tranh chấp`, r`Có tranh chấp thì giải quyết ở đâu: trọng tài nào hay toà án nước nào?`],
        ],
      },
    },
    { type: "heading", text: "Luật áp dụng" },
    {
      type: "list",
      items: [
        r`Các bên được thoả thuận chọn luật áp dụng cho hợp đồng: pháp luật của nước bên bán, nước bên mua hoặc một nước thứ ba; điều ước quốc tế; tập quán thương mại quốc tế (ví dụ các điều kiện giao hàng Incoterms).`,
        r`Nếu các bên không thoả thuận, theo Bộ luật Dân sự năm 2015, áp dụng pháp luật của nước có mối liên hệ gắn bó nhất với hợp đồng.`,
        r`Công ước Viên năm 1980 của Liên hợp quốc về hợp đồng mua bán hàng hoá quốc tế (CISG) là điều ước quan trọng nhất về mua bán hàng hoá quốc tế. Công ước có hiệu lực với Việt Nam từ ngày 1 tháng 1 năm 2017 và áp dụng cho hợp đồng mua bán hàng hoá giữa các bên có trụ sở thương mại ở các nước thành viên khác nhau, trừ khi các bên thoả thuận không áp dụng.`,
      ],
    },
    { type: "heading", text: "Giải quyết tranh chấp" },
    {
      type: "list",
      items: [
        r`Thương lượng: hai bên tự bàn bạc với nhau. Nhanh, ít tốn kém, giữ được quan hệ làm ăn. Nên làm trước tiên.`,
        r`Hoà giải: nhờ một bên thứ ba làm trung gian giúp hai bên tìm ra giải pháp.`,
        r`Trọng tài thương mại: chỉ dùng được khi các bên có thoả thuận trọng tài (trước hoặc sau khi có tranh chấp). Phán quyết trọng tài là chung thẩm, các bên phải thi hành.`,
        r`Toà án: một bên khởi kiện ra toà án có thẩm quyền. Khi các bên đã có thoả thuận trọng tài hợp lệ thì toà án không thụ lí vụ tranh chấp đó.`,
      ],
    },
    {
      type: "example",
      q: r`Công ty A (trụ sở tại Hải Phòng) thoả thuận qua điện thoại bán 100 tấn vải thiều sấy cho công ty B (trụ sở tại Nhật Bản). Hai bên không lập văn bản, không gửi thư điện tử xác nhận. Khi A chuẩn bị giao hàng, B nói chưa hề có hợp đồng. Theo Luật Thương mại năm 2005, thoả thuận qua điện thoại này có đáp ứng yêu cầu về hình thức của hợp đồng mua bán hàng hoá quốc tế không?`,
      steps: [
        r`Xác định loại hợp đồng: A có trụ sở ở Việt Nam, B có trụ sở ở Nhật Bản, hàng được bán từ Việt Nam sang Nhật Bản. Đây là mua bán hàng hoá quốc tế.`,
        r`Quy tắc: theo Luật Thương mại năm 2005, mua bán hàng hoá quốc tế phải được thực hiện trên cơ sở hợp đồng bằng văn bản hoặc bằng hình thức khác có giá trị pháp lí tương đương.`,
        r`Áp dụng: hai bên chỉ nói miệng qua điện thoại, không có văn bản, cũng không có fax hay thư điện tử nào ghi lại thoả thuận.`,
        r`Kết luận: thoả thuận này không đáp ứng yêu cầu về hình thức. Bài học: khi làm ăn với đối tác nước ngoài phải lập hợp đồng bằng văn bản (hoặc ít nhất xác nhận bằng thư điện tử) với đủ các điều khoản chủ yếu.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Hợp đồng quốc tế không bắt buộc phải theo "luật quốc tế". Các bên vẫn có thể chọn pháp luật của một nước, kể cả pháp luật Việt Nam.`,
        r`Hai công ty cùng có trụ sở ở Việt Nam mua bán hàng đang ở Việt Nam thì không phải hợp đồng thương mại quốc tế, dù giá tính bằng ngoại tệ hay giám đốc là người nước ngoài.`,
        r`Trọng tài chỉ giải quyết khi có thoả thuận trọng tài. Toà án thì không cần thoả thuận trước.`,
        r`WTO không giải quyết tranh chấp hợp đồng giữa các doanh nghiệp; WTO chỉ giải quyết tranh chấp giữa các thành viên của mình.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Luật Thương mại năm 2005, mua bán hàng hoá quốc tế phải được thực hiện trên cơ sở hợp đồng có hình thức nào?`,
      options: [
        r`Lời nói, miễn là có người làm chứng.`,
        r`Hành vi cụ thể như giao hàng, nhận tiền.`,
        r`Văn bản hoặc hình thức khác có giá trị pháp lí tương đương.`,
        r`Bất kì hình thức nào do các bên tự chọn.`,
      ],
      answer: 2,
      explain: r`Luật Thương mại năm 2005 yêu cầu hợp đồng mua bán hàng hoá quốc tế phải bằng văn bản hoặc hình thức khác có giá trị pháp lí tương đương (điện báo, telex, fax, thông điệp dữ liệu). Hợp đồng mua bán trong nước mới có thể bằng lời nói hoặc hành vi cụ thể.`,
    },
    {
      kind: "choice",
      q: r`Thoả thuận nào dưới đây là hợp đồng thương mại quốc tế?`,
      options: [
        r`Công ty X (trụ sở tại Hà Nội) bán 50 tấn gạo đang ở kho Hà Nội cho công ty Y (trụ sở tại Cần Thơ), giao hàng tại Cần Thơ.`,
        r`Bà M ở Huế mua một chiếc tủ lạnh nhập khẩu tại siêu thị điện máy trong thành phố.`,
        r`Hai hộ kinh doanh ở cùng một phường tại Đà Nẵng kí hợp đồng thuê lại cửa hàng của nhau.`,
        r`Công ty X (trụ sở tại Hà Nội) bán 500 tấn cà phê cho công ty Z (trụ sở tại Đức), giao hàng tại cảng Hăm-buốc.`,
      ],
      answer: 3,
      steps: [
        r`Dấu hiệu cần tìm: thoả thuận để thực hiện hoạt động thương mại giữa các bên có trụ sở thương mại ở các nước khác nhau.`,
        r`Phương án A: hai công ty đều có trụ sở ở Việt Nam, hàng ở Việt Nam, giao tại Việt Nam, nên là hợp đồng trong nước. Phương án B: mua đồ dùng ở siêu thị trong nước; hàng nhập khẩu không làm cho hợp đồng này thành quốc tế.`,
        r`Phương án C: hai bên đều ở Việt Nam, cửa hàng ở Việt Nam, không có yếu tố nước ngoài nào.`,
        r`Phương án D: bên bán có trụ sở ở Việt Nam, bên mua có trụ sở ở Đức, hàng được xuất khẩu sang Đức. Đây là hợp đồng thương mại quốc tế.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trong lúc đàm phán bán thiết bị cho công ty A (Việt Nam), công ty B (nước ngoài) cố ý gửi giấy chứng nhận chất lượng giả để A tin rằng thiết bị còn mới, dù thực ra đã qua sử dụng. Tin vào giấy đó, A kí hợp đồng. Công ty B đã vi phạm nguyên tắc nào trong giao kết hợp đồng thương mại quốc tế?`,
      options: [
        r`Tự do lựa chọn đối tác.`,
        r`Thiện chí, trung thực.`,
        r`Tự do lựa chọn luật áp dụng.`,
        r`Tự do lựa chọn cơ quan giải quyết tranh chấp.`,
      ],
      answer: 1,
      steps: [
        r`Việc đã xảy ra: B cố ý đưa giấy tờ giả để A hiểu sai về chất lượng hàng và đồng ý kí.`,
        r`Quy tắc: khi đàm phán và giao kết, các bên phải thiện chí, trung thực, cung cấp thông tin đúng sự thật, không lừa dối nhau.`,
        r`Áp dụng: B đã lừa dối A về chất lượng thiết bị. Tình huống không có chi tiết nào về việc chọn đối tác, chọn luật hay chọn nơi giải quyết tranh chấp.`,
        r`Kết luận: B vi phạm nguyên tắc thiện chí, trung thực.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hợp đồng mua bán giữa công ty A (Việt Nam) và công ty C (Xin-ga-po) có điều khoản: "Mọi tranh chấp phát sinh từ hợp đồng này được giải quyết tại Trung tâm trọng tài thương mại K". C giao hàng kém chất lượng, hai bên thương lượng không thành. Để đòi bồi thường, công ty A cần làm gì?`,
      options: [
        r`Khởi kiện tại Trung tâm trọng tài thương mại K theo thoả thuận trong hợp đồng.`,
        r`Gửi đơn đến Tổ chức Thương mại Thế giới (WTO) để được giải quyết.`,
        r`Gửi đơn khiếu nại đến Uỷ ban nhân dân nơi công ty A đặt trụ sở.`,
        r`Tự ý giữ lại hàng và tiền, không cần qua cơ quan nào.`,
      ],
      answer: 0,
      steps: [
        r`Việc đã xảy ra: hai bên tranh chấp về chất lượng hàng, thương lượng không thành. Hợp đồng có sẵn thoả thuận trọng tài.`,
        r`Quy tắc: tranh chấp thương mại được giải quyết bằng trọng tài nếu các bên có thoả thuận trọng tài; phán quyết trọng tài là chung thẩm.`,
        r`Áp dụng: hai bên đã chọn Trung tâm trọng tài K. WTO chỉ giải quyết tranh chấp giữa các thành viên của WTO, không xử tranh chấp giữa doanh nghiệp. Uỷ ban nhân dân không có thẩm quyền giải quyết tranh chấp hợp đồng.`,
        r`Kết luận: A khởi kiện tại Trung tâm trọng tài thương mại K.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc tình huống sau. Công ty P (trụ sở tại Đà Nẵng) kí hợp đồng bằng văn bản bán 200 tấn hạt điều cho công ty Q (trụ sở tại Hà Lan). Hợp đồng ghi rõ tên hàng, số lượng, chất lượng, giá, cách thanh toán và thời hạn giao hàng. Hai bên thoả thuận chọn pháp luật Việt Nam để điều chỉnh hợp đồng và giải quyết tranh chấp bằng trọng tài. Đến hạn, thấy giá hạt điều tăng, P đem 30 tấn bán cho khách khác với giá cao hơn nên chỉ giao cho Q 170 tấn.`,
      statements: [
        {
          text: r`Đây là hợp đồng thương mại quốc tế vì hai bên có trụ sở thương mại ở hai quốc gia khác nhau.`,
          answer: true,
          explain: r`P có trụ sở ở Việt Nam, Q có trụ sở ở Hà Lan, hàng được xuất khẩu từ Việt Nam sang Hà Lan. Hợp đồng có yếu tố nước ngoài nên là hợp đồng thương mại quốc tế.`,
        },
        {
          text: r`Công ty P đã vi phạm hợp đồng và phải chịu trách nhiệm với công ty Q.`,
          answer: true,
          steps: [
            r`Hợp đồng quy định P giao 200 tấn. P chỉ giao 170 tấn, thiếu 30 tấn.`,
            r`Lí do giao thiếu là P muốn bán cho khách khác để được giá cao hơn. Đây không phải sự kiện bất khả kháng hay trường hợp được miễn trách nhiệm.`,
            r`Theo nguyên tắc tuân thủ hợp đồng đã giao kết, P vi phạm nghĩa vụ giao hàng và phải chịu trách nhiệm theo hợp đồng và luật áp dụng. Nhận định đúng.`,
          ],
        },
        {
          text: r`Việc hai bên chọn pháp luật Việt Nam là không hợp lệ, vì hợp đồng thương mại quốc tế bắt buộc phải áp dụng pháp luật quốc tế.`,
          answer: false,
          explain: r`Các bên trong hợp đồng thương mại quốc tế được thoả thuận chọn luật áp dụng. Họ có thể chọn pháp luật của một nước (ở đây là Việt Nam), điều ước quốc tế hoặc tập quán thương mại quốc tế.`,
        },
        {
          text: r`Vì hai bên không chọn toà án nên công ty Q không có cách nào để đòi quyền lợi.`,
          answer: false,
          explain: r`Hai bên đã thoả thuận giải quyết tranh chấp bằng trọng tài. Q có thể thương lượng với P, nếu không được thì khởi kiện ra trọng tài; phán quyết trọng tài là chung thẩm và các bên phải thi hành.`,
        },
      ],
    },
  ],
};

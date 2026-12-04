// GDKTPL 12, Quyền và nghĩa vụ của công dân về văn hoá, xã hội: Quyền và nghĩa vụ của công dân trong hôn nhân và gia đình.
const r = String.raw;

export default {
  title: "Quyền và nghĩa vụ của công dân trong hôn nhân và gia đình",
  goals: [
    r`Nêu được điều kiện kết hôn, các trường hợp cấm kết hôn và quy định về đăng kí kết hôn, li hôn.`,
    r`Phân biệt được tài sản chung và tài sản riêng của vợ chồng.`,
    r`Nêu được quyền, nghĩa vụ giữa vợ và chồng, cha mẹ và con, các thành viên khác trong gia đình.`,
    r`Nhận xét được hành vi đúng, sai trong các tình huống về hôn nhân và gia đình.`,
  ],
  blocks: [
    { type: "heading", text: "Kết hôn" },
    {
      type: "text",
      text: r`Kết hôn là việc nam và nữ xác lập quan hệ vợ chồng theo quy định của pháp luật về điều kiện kết hôn và đăng kí kết hôn. Văn bản chính của bài này là Luật Hôn nhân và gia đình 2014. Chế độ hôn nhân ở nước ta là tự nguyện, tiến bộ, một vợ một chồng, vợ chồng bình đẳng.`,
    },
    {
      type: "key",
      title: "Điều kiện kết hôn",
      text: r`Nam từ đủ 20 tuổi trở lên, nữ từ đủ 18 tuổi trở lên. Việc kết hôn do nam và nữ tự nguyện quyết định. Hai người không bị mất năng lực hành vi dân sự. Việc kết hôn không thuộc các trường hợp bị cấm.`,
    },
    { type: "text", text: r`Pháp luật cấm các hành vi sau:` },
    {
      type: "list",
      items: [
        r`Kết hôn giả tạo; tảo hôn (lấy vợ, lấy chồng khi một bên hoặc cả hai bên chưa đủ tuổi kết hôn).`,
        r`Cưỡng ép kết hôn, lừa dối kết hôn, cản trở kết hôn.`,
        r`Người đang có vợ, có chồng mà kết hôn hoặc chung sống như vợ chồng với người khác.`,
        r`Kết hôn giữa những người cùng dòng máu về trực hệ, giữa những người có họ trong phạm vi ba đời.`,
        r`Kết hôn giữa cha, mẹ nuôi với con nuôi; giữa người đã từng là cha, mẹ nuôi với con nuôi, cha chồng với con dâu, mẹ vợ với con rể, cha dượng với con riêng của vợ, mẹ kế với con riêng của chồng.`,
      ],
    },
    {
      type: "text",
      text: r`Việc kết hôn phải được đăng kí tại cơ quan nhà nước có thẩm quyền (thông thường là Uỷ ban nhân dân cấp xã). Tổ chức đám cưới mà không đăng kí kết hôn thì không có giá trị pháp lí: pháp luật không công nhận hai người là vợ chồng. Nhà nước không thừa nhận hôn nhân giữa những người cùng giới tính.`,
    },
    { type: "heading", text: "Li hôn" },
    {
      type: "text",
      text: r`Li hôn là việc chấm dứt quan hệ vợ chồng theo bản án, quyết định có hiệu lực pháp luật của Toà án. Chỉ Toà án mới có quyền giải quyết li hôn. Vợ chồng có thể cùng yêu cầu (thuận tình li hôn) hoặc một bên yêu cầu. Nhà nước và xã hội khuyến khích hoà giải ở cơ sở khi vợ chồng có yêu cầu li hôn.`,
    },
    {
      type: "key",
      title: "Hạn chế quyền yêu cầu li hôn của người chồng",
      text: r`Chồng không có quyền yêu cầu li hôn khi vợ đang có thai, sinh con hoặc đang nuôi con dưới 12 tháng tuổi. Quy định này chỉ hạn chế người chồng. Người vợ vẫn có quyền yêu cầu li hôn trong thời gian đó.`,
    },
    {
      type: "text",
      text: r`Sau khi li hôn, cha mẹ vẫn có quyền, nghĩa vụ trông nom, chăm sóc, nuôi dưỡng, giáo dục con. Người không trực tiếp nuôi con có nghĩa vụ cấp dưỡng cho con và có quyền thăm nom con.`,
    },
    { type: "heading", text: "Quan hệ giữa vợ và chồng" },
    {
      type: "text",
      text: r`Vợ, chồng bình đẳng với nhau, có quyền và nghĩa vụ ngang nhau về mọi mặt trong gia đình. Quan hệ vợ chồng gồm hai mặt: nhân thân và tài sản.`,
    },
    {
      type: "list",
      items: [
        r`Quan hệ nhân thân: thương yêu, chung thuỷ, tôn trọng, chăm sóc, giúp đỡ nhau; cùng chia sẻ việc nhà; chọn nơi cư trú theo thoả thuận; tôn trọng danh dự, nhân phẩm, uy tín, quyền tự do tín ngưỡng, tôn giáo của nhau; tạo điều kiện cho nhau học tập, làm việc, tham gia hoạt động xã hội.`,
        r`Quan hệ tài sản: vợ chồng có quyền, nghĩa vụ ngang nhau trong việc tạo lập, chiếm hữu, sử dụng, định đoạt tài sản chung, không phân biệt lao động trong gia đình và lao động có thu nhập. Vợ, chồng có quyền có tài sản riêng.`,
      ],
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Tài sản chung", "Tài sản riêng"],
        rows: [
          [
            "Gồm những gì",
            "Tài sản do vợ, chồng tạo ra, thu nhập do lao động, sản xuất, kinh doanh trong thời kì hôn nhân; hoa lợi, lợi tức từ tài sản riêng; tài sản được thừa kế chung, tặng cho chung",
            "Tài sản mỗi người có trước khi kết hôn; tài sản được thừa kế riêng, được tặng cho riêng trong thời kì hôn nhân",
          ],
          [
            "Ai quyết định",
            "Hai vợ chồng thoả thuận",
            "Người có tài sản tự quyết định (có thể nhập vào tài sản chung nếu muốn)",
          ],
        ],
      },
    },
    { type: "heading", text: "Cha mẹ và con, các thành viên khác" },
    {
      type: "list",
      items: [
        r`Cha mẹ có quyền và nghĩa vụ thương yêu, trông nom, nuôi dưỡng, chăm sóc, giáo dục con, bảo vệ quyền và lợi ích hợp pháp của con, tôn trọng ý kiến của con. Cha mẹ không được phân biệt đối xử giữa các con (con trai và con gái, con đẻ và con nuôi, con trong giá thú và con ngoài giá thú), không được lạm dụng sức lao động của con chưa thành niên, không được xúi giục, ép buộc con làm việc trái pháp luật, trái đạo đức.`,
        r`Con có bổn phận yêu quý, kính trọng, biết ơn, hiếu thảo với cha mẹ; có quyền và nghĩa vụ chăm sóc, nuôi dưỡng cha mẹ. Con có quyền có tài sản riêng.`,
        r`Ông bà có quyền, nghĩa vụ trông nom, chăm sóc, giáo dục cháu; cháu có bổn phận kính trọng, chăm sóc, phụng dưỡng ông bà.`,
        r`Anh, chị, em có quyền, nghĩa vụ thương yêu, chăm sóc, giúp đỡ nhau; nuôi dưỡng nhau khi không còn cha mẹ hoặc cha mẹ không có điều kiện nuôi dưỡng con.`,
      ],
    },
    { type: "heading", text: "Hậu quả của hành vi vi phạm" },
    {
      type: "text",
      text: r`Vi phạm pháp luật về hôn nhân và gia đình làm tổn thương tình cảm, sức khoẻ của các thành viên, ảnh hưởng xấu đến con cái và trật tự xã hội. Tuỳ tính chất, mức độ, người vi phạm bị xử lí kỉ luật, xử phạt vi phạm hành chính hoặc bị truy cứu trách nhiệm hình sự (ví dụ vi phạm chế độ một vợ một chồng, tổ chức tảo hôn, ngược đãi cha mẹ, vợ chồng, con). Nếu gây thiệt hại thì phải bồi thường.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`"Từ đủ 18 tuổi" khác "18 tuổi": nữ 17 tuổi 11 tháng chưa đủ tuổi kết hôn.`,
        r`Có đám cưới không có nghĩa là có hôn nhân hợp pháp. Phải đăng kí kết hôn.`,
        r`Tài sản có được trong thời kì hôn nhân không phải lúc nào cũng là tài sản chung: tài sản được thừa kế riêng, tặng cho riêng vẫn là tài sản riêng.`,
        r`Giấy tờ chỉ ghi tên một người không làm tài sản chung thành tài sản riêng.`,
        r`Li hôn do Toà án giải quyết, không phải Uỷ ban nhân dân.`,
      ],
    },
    {
      type: "example",
      q: r`Anh T (21 tuổi) và chị H (17 tuổi 10 tháng) yêu nhau. Hai gia đình tổ chức đám cưới linh đình và cho rằng thế là đủ, không cần ra Uỷ ban nhân dân xã. Pháp luật có công nhận anh T và chị H là vợ chồng không?`,
      steps: [
        r`Xét tuổi: anh T đã đủ 20 tuổi, nhưng chị H chưa đủ 18 tuổi.`,
        r`Theo Luật Hôn nhân và gia đình 2014, nữ phải từ đủ 18 tuổi trở lên mới được kết hôn. Lấy chồng khi chưa đủ tuổi là tảo hôn, một hành vi bị cấm.`,
        r`Xét thủ tục: hai người không đăng kí kết hôn. Việc kết hôn không đăng kí thì không có giá trị pháp lí.`,
        r`Kết luận: pháp luật không công nhận anh T và chị H là vợ chồng. Hai gia đình tổ chức cho con lấy nhau khi chưa đủ tuổi là vi phạm pháp luật.`,
      ],
    },
    {
      type: "example",
      q: r`Trước khi kết hôn, chị M đã có một căn nhà nhỏ. Sau khi cưới anh K, chị cho thuê căn nhà đó, mỗi tháng thu tiền thuê. Trong thời kì hôn nhân, bố mẹ anh K làm giấy tặng cho riêng anh một chiếc xe máy. Hãy xác định tài sản chung, tài sản riêng.`,
      steps: [
        r`Căn nhà: chị M có trước khi kết hôn, nên là tài sản riêng của chị M.`,
        r`Tiền cho thuê nhà: đây là lợi tức phát sinh từ tài sản riêng trong thời kì hôn nhân. Theo Luật Hôn nhân và gia đình 2014, khoản này là tài sản chung của vợ chồng.`,
        r`Chiếc xe máy: anh K được tặng cho riêng trong thời kì hôn nhân, nên là tài sản riêng của anh K.`,
        r`Kết luận: căn nhà là của riêng chị M, xe máy là của riêng anh K, tiền thuê nhà là tài sản chung.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Luật Hôn nhân và gia đình 2014, độ tuổi kết hôn được quy định như thế nào?`,
      options: [
        r`Nam và nữ đều từ đủ 18 tuổi trở lên.`,
        r`Nam từ đủ 22 tuổi trở lên, nữ từ đủ 20 tuổi trở lên.`,
        r`Nam từ đủ 20 tuổi trở lên, nữ từ đủ 18 tuổi trở lên.`,
        r`Nam từ 20 tuổi, nữ từ 18 tuổi, không cần tròn tuổi.`,
      ],
      answer: 2,
      explain: r`Luật quy định nam từ đủ 20 tuổi, nữ từ đủ 18 tuổi trở lên. Chữ "đủ" nghĩa là phải tròn tuổi tính theo ngày, tháng, năm sinh, nên phương án "không cần tròn tuổi" sai.`,
    },
    {
      kind: "choice",
      q: r`Vợ chồng anh D và chị N thường xuyên mâu thuẫn. Khi con chung mới được 5 tháng tuổi và chị N đang trực tiếp nuôi con, anh D nộp đơn yêu cầu Toà án cho li hôn. Chị N không đồng ý li hôn. Nhận định nào sau đây đúng?`,
      options: [
        r`Anh D không có quyền yêu cầu li hôn vào lúc này.`,
        r`Anh D có quyền yêu cầu li hôn vì vợ chồng đã mâu thuẫn kéo dài.`,
        r`Anh D chỉ cần Uỷ ban nhân dân xã xác nhận là được li hôn.`,
        r`Lúc này cả anh D và chị N đều không có quyền yêu cầu li hôn.`,
      ],
      answer: 0,
      steps: [
        r`Người yêu cầu li hôn là anh D (người chồng). Chị N đang nuôi con 5 tháng tuổi.`,
        r`Luật Hôn nhân và gia đình 2014: chồng không có quyền yêu cầu li hôn khi vợ đang có thai, sinh con hoặc đang nuôi con dưới 12 tháng tuổi.`,
        r`Con mới 5 tháng tuổi, nên anh D chưa có quyền yêu cầu li hôn. Quy định này không hạn chế người vợ, nên phương án "cả hai đều không có quyền" sai.`,
        r`Li hôn do Toà án giải quyết, không phải Uỷ ban nhân dân xã. Chọn phương án: anh D không có quyền yêu cầu li hôn vào lúc này.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chị Q (25 tuổi) và anh V (27 tuổi) đều độc thân, tự nguyện đến với nhau và muốn đăng kí kết hôn. Bố mẹ chị Q giữ hết giấy tờ tuỳ thân của chị và doạ từ con nếu chị lấy anh V, chỉ vì anh theo một tôn giáo khác. Hành vi của bố mẹ chị Q là`,
      options: [
        r`thực hiện đúng quyền của cha mẹ đối với con.`,
        r`cưỡng ép kết hôn.`,
        r`kết hôn giả tạo.`,
        r`cản trở kết hôn.`,
      ],
      answer: 3,
      steps: [
        r`Chị Q và anh V đã đủ tuổi, độc thân, tự nguyện: họ đủ điều kiện kết hôn.`,
        r`Bố mẹ chị Q giữ giấy tờ, đe doạ để chị không lấy được người mình chọn.`,
        r`Luật Hôn nhân và gia đình 2014 cấm cản trở kết hôn, tức là dùng đe doạ, gây sức ép hoặc thủ đoạn khác để ngăn người có đủ điều kiện kết hôn. Khác tôn giáo không phải là lí do cấm kết hôn.`,
        r`Đây không phải cưỡng ép kết hôn (ép phải lấy một người trái ý muốn). Đáp án: cản trở kết hôn.`,
      ],
    },
    {
      kind: "tf",
      q: r`Anh P và chị L đăng kí kết hôn năm 2020. Trước khi cưới, chị L có một sổ tiết kiệm 200 triệu đồng đứng tên mình. Năm 2023, anh P được ông nội để lại thừa kế riêng một mảnh đất theo di chúc. Hai vợ chồng dùng tiền lương tích luỹ sau khi cưới để mua một chiếc ô tô, giấy đăng kí xe chỉ ghi tên anh P. Gần đây anh P không cho chị L đi học lớp nâng cao tay nghề với lí do "phụ nữ chỉ cần lo việc nhà".`,
      statements: [
        {
          text: r`Khoản tiền gốc 200 triệu đồng trong sổ tiết kiệm là tài sản riêng của chị L.`,
          answer: true,
          explain: r`Chị L có khoản tiền này trước khi kết hôn, nên đó là tài sản riêng.`,
        },
        {
          text: r`Mảnh đất là tài sản chung của vợ chồng vì anh P có được trong thời kì hôn nhân.`,
          answer: false,
          explain: r`Tài sản được thừa kế riêng trong thời kì hôn nhân là tài sản riêng. Mảnh đất là của riêng anh P, trừ khi anh tự nguyện nhập vào tài sản chung.`,
        },
        {
          text: r`Chiếc ô tô là tài sản riêng của anh P vì giấy đăng kí xe chỉ ghi tên anh.`,
          answer: false,
          steps: [
            r`Ô tô được mua bằng tiền lương hai vợ chồng tích luỹ sau khi cưới.`,
            r`Thu nhập do lao động trong thời kì hôn nhân là tài sản chung. Tài sản mua bằng tiền chung cũng là tài sản chung.`,
            r`Giấy đăng kí ghi tên một người không làm thay đổi điều đó. Nhận định sai.`,
          ],
        },
        {
          text: r`Việc anh P không cho vợ đi học là trái với quy định về bình đẳng giữa vợ và chồng.`,
          answer: true,
          explain: r`Vợ chồng bình đẳng và có nghĩa vụ tạo điều kiện, giúp đỡ nhau học tập, nâng cao trình độ. Anh P ngăn cản vợ đi học là vi phạm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trường hợp nào sau đây KHÔNG bị pháp luật cấm kết hôn?`,
      options: [
        r`Anh A đang có vợ hợp pháp nhưng muốn kết hôn với chị B.`,
        r`Anh C (dân tộc Kinh) và chị D (dân tộc Thái), đều đủ tuổi, độc thân, tự nguyện kết hôn.`,
        r`Ông E muốn kết hôn với con gái nuôi của mình.`,
        r`Anh G và chị H là anh em con chú, con bác ruột.`,
      ],
      answer: 1,
      explain: r`Khác dân tộc không phải là lí do cấm kết hôn; anh C và chị D đủ mọi điều kiện. Ba trường hợp còn lại đều bị cấm: người đang có vợ kết hôn với người khác, cha nuôi với con nuôi, và người có họ trong phạm vi ba đời (con chú, con bác ruột là đời thứ ba).`,
    },
  ],
};

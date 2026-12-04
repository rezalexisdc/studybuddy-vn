// GDKTPL 12, chủ đề 7: Quyền và nghĩa vụ của công dân về sở hữu tài sản và tôn trọng tài sản của người khác.
// Căn cứ: Hiến pháp 2013 (Điều 32), Bộ luật Dân sự 2015 (Điều 158, 160, 164, 166, 172, 186, 189, 192, 230, 584).
const r = String.raw;

export default {
  title: "Quyền và nghĩa vụ của công dân về sở hữu tài sản và tôn trọng tài sản của người khác",
  goals: [
    r`Nêu được ba quyền của chủ sở hữu: chiếm hữu, sử dụng, định đoạt, và nhận ra từng quyền trong tình huống.`,
    r`Nêu được nghĩa vụ của chủ sở hữu và nghĩa vụ tôn trọng tài sản của người khác.`,
    r`Xác định được việc phải làm khi nhặt được, mượn, thuê tài sản của người khác.`,
    r`Nêu được hậu quả của hành vi xâm phạm quyền sở hữu tài sản.`,
  ],
  blocks: [
    { type: "heading", text: "Quyền sở hữu tài sản" },
    {
      type: "text",
      text: r`Hiến pháp năm 2013 (Điều 32) ghi nhận: mọi người có quyền sở hữu về thu nhập hợp pháp, của cải để dành, nhà ở, tư liệu sinh hoạt, tư liệu sản xuất, phần vốn góp trong doanh nghiệp. Quyền sở hữu tư nhân và quyền thừa kế được pháp luật bảo hộ.`,
    },
    {
      type: "key",
      title: "Quyền sở hữu gồm ba quyền (Bộ luật Dân sự 2015)",
      text: r`Quyền sở hữu bao gồm quyền chiếm hữu, quyền sử dụng và quyền định đoạt tài sản của chủ sở hữu theo quy định của luật.`,
    },
    {
      type: "table",
      table: {
        head: ["Quyền", "Nghĩa là", "Ví dụ với một chiếc xe máy"],
        rows: [
          ["Chiếm hữu", "Nắm giữ, chi phối, quản lí tài sản", "Giữ xe, cất xe trong nhà, giữ chìa khoá"],
          ["Sử dụng", "Khai thác công dụng, hưởng hoa lợi, lợi tức từ tài sản", "Đi xe hằng ngày, dùng xe chở hàng kiếm tiền"],
          ["Định đoạt", "Quyết định số phận của tài sản: chuyển giao quyền sở hữu, từ bỏ quyền sở hữu, tiêu dùng hoặc tiêu huỷ", "Bán xe, tặng xe cho em, để lại thừa kế"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chủ sở hữu có đủ cả ba quyền. Người không phải chủ sở hữu (người thuê, người mượn, người được nhờ giữ hộ) chỉ được chiếm hữu, sử dụng trong phạm vi chủ sở hữu cho phép hoặc pháp luật quy định, và không được tự ý định đoạt tài sản.`,
    },
    {
      type: "text",
      text: r`Khi quyền sở hữu bị xâm phạm, chủ sở hữu có quyền tự bảo vệ bằng biện pháp đúng pháp luật, đòi lại tài sản, yêu cầu chấm dứt hành vi cản trở, yêu cầu bồi thường thiệt hại, yêu cầu Toà án hoặc cơ quan có thẩm quyền bảo vệ.`,
    },
    { type: "heading", text: "Nghĩa vụ của chủ sở hữu" },
    {
      type: "list",
      items: [
        r`Thực hiện quyền của mình không được trái pháp luật, không gây thiệt hại hoặc ảnh hưởng đến lợi ích quốc gia, lợi ích công cộng, quyền và lợi ích hợp pháp của người khác.`,
        r`Bảo vệ môi trường khi sử dụng tài sản; nếu làm ô nhiễm thì phải chấm dứt, khắc phục và bồi thường.`,
        r`Tôn trọng trật tự, an toàn xã hội; tôn trọng quy tắc xây dựng và ranh giới với nhà, đất liền kề.`,
        r`Chịu trách nhiệm khi tài sản của mình gây thiệt hại cho người khác (ví dụ: cây đổ, vật nuôi cắn người).`,
      ],
    },
    { type: "heading", text: "Nghĩa vụ tôn trọng tài sản của người khác" },
    {
      type: "list",
      items: [
        r`Không xâm phạm tài sản của cá nhân, tổ chức, của Nhà nước: không trộm cắp, lừa lấy, cố ý làm hư hỏng, tự ý sử dụng.`,
        r`Mượn, thuê thì dùng đúng mục đích, giữ gìn cẩn thận, trả đúng hẹn; làm hỏng, làm mất thì phải sửa chữa hoặc bồi thường.`,
        r`Gây thiệt hại cho tài sản của người khác thì phải bồi thường.`,
        r`Nhặt được tài sản thì phải tìm cách trả lại, không được giữ làm của riêng.`,
      ],
    },
    {
      type: "key",
      title: "Nhặt được của rơi (Điều 230 Bộ luật Dân sự 2015)",
      text: r`Biết địa chỉ của người đánh rơi, bỏ quên: phải thông báo hoặc trả lại cho người đó.
Không biết địa chỉ: phải thông báo hoặc giao nộp cho Uỷ ban nhân dân cấp xã hoặc công an cấp xã nơi gần nhất để thông báo công khai cho chủ sở hữu biết mà nhận lại.
Chỉ sau một năm kể từ ngày thông báo công khai mà không tìm được chủ sở hữu, quyền sở hữu tài sản mới được giải quyết theo luật.`,
    },
    { type: "heading", text: "Hậu quả của hành vi vi phạm" },
    {
      type: "list",
      items: [
        r`Với người bị hại và xã hội: thiệt hại về tài sản, tinh thần; mất trật tự, an toàn xã hội.`,
        r`Trách nhiệm dân sự: trả lại tài sản, chấm dứt hành vi vi phạm, bồi thường thiệt hại.`,
        r`Tuỳ tính chất, mức độ, người vi phạm còn bị xử phạt vi phạm hành chính hoặc bị truy cứu trách nhiệm hình sự (ví dụ các tội trộm cắp tài sản, lừa đảo chiếm đoạt tài sản, chiếm giữ trái phép tài sản, huỷ hoại hoặc cố ý làm hư hỏng tài sản).`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Sử dụng và định đoạt: dùng xe là sử dụng; bán, tặng, để thừa kế, phá bỏ là định đoạt.`,
        r`Đang giữ tài sản không có nghĩa là chủ sở hữu. Người thuê, người mượn, người nhặt được đều không có quyền bán tài sản đó.`,
        r`"Của tôi thì tôi làm gì cũng được" là sai: quyền của chủ sở hữu dừng lại ở chỗ gây hại cho người khác, cho môi trường, cho lợi ích chung.`,
        r`Nhặt được của rơi không tự động thành của mình, kể cả khi không biết chủ là ai.`,
      ],
    },
    {
      type: "example",
      q: r`Trên đường đi tập thể dục, ông B nhặt được một túi xách bên trong có một chiếc đồng hồ và một ít tiền, không có giấy tờ hay thông tin gì về người đánh rơi. Một người quen bảo ông: "Không biết của ai thì cứ giữ mà dùng." Theo pháp luật, ông B phải làm gì?`,
      steps: [
        r`Ông B nhặt được tài sản do người khác đánh rơi và không biết địa chỉ của người đó.`,
        r`Điều 230 Bộ luật Dân sự 2015: người nhặt được tài sản mà không biết địa chỉ của người đánh rơi phải thông báo hoặc giao nộp cho Uỷ ban nhân dân cấp xã hoặc công an cấp xã nơi gần nhất để thông báo công khai.`,
        r`Ông B chưa phải chủ sở hữu chiếc túi, nên không có quyền sử dụng hay định đoạt đồng hồ và số tiền trong túi.`,
        r`Vậy ông B phải thông báo hoặc giao nộp túi xách cho Uỷ ban nhân dân hoặc công an xã, phường nơi gần nhất. Giữ lại để dùng là xâm phạm quyền sở hữu của người đánh rơi.`,
      ],
    },
    {
      type: "example",
      q: r`Chị L là chủ một căn nhà. Chị làm ba việc: (1) khoá cửa, giữ chìa khoá và giấy tờ nhà; (2) ở trong nhà và trồng rau trên sân thượng để ăn; (3) làm hợp đồng tặng căn nhà cho con gái. Mỗi việc là chị L thực hiện quyền nào của chủ sở hữu?`,
      steps: [
        r`Việc (1): nắm giữ, quản lí căn nhà. Đây là quyền chiếm hữu.`,
        r`Việc (2): khai thác công dụng của căn nhà (để ở) và hưởng hoa lợi (rau). Đây là quyền sử dụng.`,
        r`Việc (3): chuyển giao quyền sở hữu căn nhà cho người khác. Đây là quyền định đoạt.`,
        r`Kết luận: (1) chiếm hữu, (2) sử dụng, (3) định đoạt.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Bộ luật Dân sự 2015, quyền định đoạt là quyền`,
      options: [
        r`nắm giữ, chi phối tài sản.`,
        r`khai thác công dụng, hưởng hoa lợi, lợi tức từ tài sản.`,
        r`được Nhà nước cấp giấy chứng nhận đối với tài sản.`,
        r`chuyển giao quyền sở hữu tài sản, từ bỏ quyền sở hữu, tiêu dùng hoặc tiêu huỷ tài sản.`,
      ],
      answer: 3,
      explain: r`Định đoạt là quyết định số phận của tài sản: bán, tặng cho, để thừa kế, từ bỏ, tiêu dùng, tiêu huỷ. Nắm giữ, chi phối là quyền chiếm hữu; khai thác công dụng, hưởng hoa lợi, lợi tức là quyền sử dụng.`,
    },
    {
      kind: "choice",
      q: r`Bạn H (17 tuổi) nhặt được một chiếc ví ở bến xe buýt. Trong ví có tiền và một tờ giấy hẹn khám bệnh ghi rõ họ tên, địa chỉ, số điện thoại của chị M. Theo Bộ luật Dân sự 2015, H phải làm gì?`,
      options: [
        r`Giữ lại số tiền, chỉ cần gửi trả giấy tờ cho chị M.`,
        r`Thông báo cho chị M hoặc trả lại chiếc ví cho chị M.`,
        r`Được giữ chiếc ví vì chị M tự làm rơi.`,
        r`Cất chiếc ví đi, sau một năm không ai hỏi thì chiếc ví là của H.`,
      ],
      answer: 1,
      steps: [
        r`H nhặt được tài sản do chị M đánh rơi và biết địa chỉ của chị M nhờ tờ giấy hẹn trong ví.`,
        r`Điều 230 Bộ luật Dân sự 2015: người nhặt được tài sản do người khác đánh rơi, bỏ quên mà biết địa chỉ của người đó thì phải thông báo hoặc trả lại tài sản cho người đó.`,
        r`Chiếc ví và toàn bộ tiền trong ví vẫn thuộc sở hữu của chị M. Thời hạn một năm chỉ đặt ra khi đã thông báo công khai mà không tìm được chủ sở hữu.`,
        r`Vậy H phải thông báo cho chị M hoặc trả lại chiếc ví (cả tiền và giấy tờ) cho chị M.`,
      ],
    },
    {
      kind: "choice",
      q: r`Anh D cho bạn là anh K mượn xe máy trong ba ngày để về quê. Cần tiền tiêu, anh K tự ý bán chiếc xe cho một tiệm xe cũ rồi nói dối là bị mất. Nhận định nào dưới đây đúng?`,
      options: [
        r`Anh K xâm phạm quyền sở hữu của anh D, vì người mượn không có quyền định đoạt tài sản mượn.`,
        r`Anh K không sai, vì anh D đã tự nguyện giao xe cho anh K.`,
        r`Anh K chỉ sai nếu sau này không trả tiền bán xe cho anh D.`,
        r`Từ lúc cho mượn, anh D không còn là chủ sở hữu chiếc xe.`,
      ],
      answer: 0,
      steps: [
        r`Anh D là chủ sở hữu chiếc xe. Anh K là người mượn, rồi tự ý bán xe.`,
        r`Theo Bộ luật Dân sự 2015, bán tài sản là thực hiện quyền định đoạt, quyền này thuộc về chủ sở hữu. Người mượn chỉ được dùng tài sản đúng thoả thuận và phải trả lại.`,
        r`Cho mượn không làm anh D mất quyền sở hữu. Anh D không hề cho phép anh K bán xe.`,
        r`Vậy anh K đã xâm phạm quyền sở hữu của anh D. Anh K phải chịu trách nhiệm bồi thường và tuỳ mức độ có thể bị xử lí hành chính hoặc hình sự.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bà M là chủ một căn nhà hai tầng. Bà kí hợp đồng cho anh Q thuê tầng một để ở trong hai năm. Trong thời gian thuê, anh Q tự ý bán chiếc điều hoà bà M lắp sẵn trong phòng và đập một bức tường để mở cửa hàng, không hỏi ý kiến bà M. Biết chuyện, bà M yêu cầu anh Q bồi thường. Anh Q không chịu nên bà M khởi kiện ra Toà án.`,
      statements: [
        {
          text: r`Anh Q có quyền bán chiếc điều hoà vì anh đang là người trực tiếp sử dụng nó.`,
          answer: false,
          explain: r`Chiếc điều hoà thuộc sở hữu của bà M. Bán là định đoạt tài sản; người thuê chỉ được sử dụng theo hợp đồng, không được tự ý định đoạt.`,
        },
        {
          text: r`Trong thời gian thuê, anh Q được chiếm hữu và sử dụng tầng một theo thoả thuận trong hợp đồng với bà M.`,
          answer: true,
          explain: r`Bà M là chủ sở hữu đã giao tầng một cho anh Q qua hợp đồng thuê, nên anh Q được nắm giữ và dùng phần nhà này trong phạm vi hai bên thoả thuận.`,
        },
        {
          text: r`Anh Q phải bồi thường thiệt hại đã gây ra cho tài sản của bà M.`,
          answer: true,
          explain: r`Anh Q bán điều hoà và đập tường trái phép, gây thiệt hại cho tài sản của bà M. Theo Bộ luật Dân sự 2015, người có hành vi xâm phạm tài sản của người khác mà gây thiệt hại thì phải bồi thường.`,
        },
        {
          text: r`Khởi kiện ra Toà án là một cách bảo vệ quyền sở hữu mà pháp luật cho phép bà M thực hiện.`,
          answer: true,
          explain: r`Chủ sở hữu có quyền yêu cầu Toà án buộc người xâm phạm trả lại tài sản, chấm dứt hành vi vi phạm và bồi thường thiệt hại.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ông T thường xuyên đốt lốp xe cũ và rác nhựa trong vườn nhà mình. Khói đen bay sang các nhà bên cạnh làm nhiều người ho, khó thở. Khi được góp ý, ông nói: "Vườn của tôi, đồ của tôi, tôi làm gì là quyền của tôi." Nhận định nào dưới đây đúng?`,
      options: [
        r`Ông T đúng, vì chủ sở hữu có toàn quyền với tài sản của mình.`,
        r`Ông T chỉ sai nếu đốt đồ đạc của người khác.`,
        r`Ông T sai, vì khi thực hiện quyền của mình, chủ sở hữu không được làm ô nhiễm môi trường, gây thiệt hại cho người khác.`,
        r`Ông T đúng, vì hàng xóm không phải chủ sở hữu khu vườn nên không có quyền ý kiến.`,
      ],
      answer: 2,
      steps: [
        r`Ông T là chủ sở hữu khu vườn và số lốp xe, rác nhựa; ông đốt chúng gây khói độc hại cho hàng xóm.`,
        r`Bộ luật Dân sự 2015 quy định: chủ sở hữu thực hiện quyền của mình không được gây thiệt hại đến quyền, lợi ích hợp pháp của người khác và phải tuân theo quy định về bảo vệ môi trường.`,
        r`Việc đốt làm ô nhiễm không khí và ảnh hưởng sức khoẻ của người xung quanh, nên đã vượt quá giới hạn quyền của chủ sở hữu.`,
        r`Vậy ông T sai; ông phải chấm dứt việc đốt và bồi thường nếu gây thiệt hại.`,
      ],
    },
  ],
};

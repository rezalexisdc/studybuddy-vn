// GDKTPL 11, Chủ đề 9. Một số quyền tự do cơ bản của công dân: Quyền bất khả xâm phạm về chỗ ở.
const r = String.raw;

export default {
  title: "Quyền bất khả xâm phạm về chỗ ở",
  goals: [
    r`Nêu được nội dung quyền bất khả xâm phạm về chỗ ở theo Hiến pháp 2013.`,
    r`Trình bày được khi nào, ai được khám xét chỗ ở và việc khám xét phải tuân theo thủ tục gì.`,
    r`Nhận xét được hành vi tự ý vào chỗ ở, khám xét chỗ ở trái pháp luật trong tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Chỗ ở là nơi được pháp luật bảo vệ" },
    {
      type: "text",
      text: r`Chỗ ở là nơi một người sống: nhà riêng, căn hộ, phòng trọ đang thuê, phòng trong kí túc xá, kể cả nhà tạm hay thuyền dùng để ở. Chỗ ở thuê hay mượn cũng được bảo vệ như nhà của mình.`,
    },
    {
      type: "key",
      title: "Hiến pháp 2013, Điều 22",
      text: r`Công dân có quyền có nơi ở hợp pháp. Mọi người có quyền bất khả xâm phạm về chỗ ở. Không ai được tự ý vào chỗ ở của người khác nếu không được người đó đồng ý. Việc khám xét chỗ ở do luật định.`,
    },
    {
      type: "text",
      text: r`Như vậy có hai ý. Thứ nhất, người khác (hàng xóm, chủ nhà cho thuê, bạn bè, kể cả cán bộ) muốn vào chỗ ở của em phải được em hoặc người đang ở đó đồng ý. Thứ hai, chỉ trong những trường hợp luật quy định, cơ quan, người có thẩm quyền mới được khám xét chỗ ở, và phải làm đúng thủ tục.`,
    },
    { type: "heading", text: "Khi nào được khám xét chỗ ở?" },
    {
      type: "text",
      text: r`Theo Bộ luật Tố tụng hình sự, chỉ được khám xét chỗ ở khi có căn cứ để nhận định trong đó có công cụ, phương tiện phạm tội, tài liệu, đồ vật, tài sản do phạm tội mà có, hoặc đồ vật, dữ liệu điện tử, tài liệu khác liên quan đến vụ án. Việc khám xét cũng được tiến hành khi cần phát hiện người đang bị truy nã, truy tìm và giải cứu nạn nhân.`,
    },
    {
      type: "table",
      table: {
        head: ["Câu hỏi", "Quy định"],
        rows: [
          [
            "Ai được ra lệnh khám xét?",
            "Người có thẩm quyền theo Bộ luật Tố tụng hình sự, như Thủ trưởng, Phó Thủ trưởng Cơ quan điều tra; Viện trưởng, Phó Viện trưởng Viện kiểm sát; Chánh án, Phó Chánh án Toà án",
          ],
          [
            "Lệnh của Cơ quan điều tra",
            "Phải được Viện kiểm sát phê chuẩn trước khi thi hành",
          ],
          [
            "Trường hợp khẩn cấp, không thể chờ",
            "Người có thẩm quyền được ra lệnh khám xét ngay, sau đó phải thông báo bằng văn bản cho Viện kiểm sát. Dù khẩn cấp vẫn phải có lệnh",
          ],
          [
            "Ai phải có mặt?",
            "Người có chỗ ở hoặc người từ đủ 18 tuổi trở lên cùng chỗ ở, đại diện chính quyền xã, phường và người chứng kiến. Nếu họ cố tình vắng mặt, bỏ trốn mà không thể trì hoãn thì vẫn khám, nhưng phải có đại diện chính quyền và hai người chứng kiến",
          ],
          [
            "Thời điểm",
            "Không được bắt đầu khám xét chỗ ở vào ban đêm, trừ trường hợp khẩn cấp và phải ghi rõ lí do vào biên bản",
          ],
          [
            "Thủ tục",
            "Đọc lệnh, giải thích quyền và nghĩa vụ cho người bị khám; lập biên bản khám xét",
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Ba điều kiện của một cuộc khám xét đúng luật",
      text: r`Đúng căn cứ (có lí do luật định), đúng thẩm quyền (có lệnh của người có thẩm quyền, được Viện kiểm sát kiểm soát), đúng thủ tục (có người chứng kiến, không bắt đầu ban đêm trừ khẩn cấp, lập biên bản). Thiếu một điều kiện là khám xét trái pháp luật.`,
    },
    { type: "heading", text: "Những việc làm vi phạm" },
    {
      type: "list",
      items: [
        r`Tự ý vào nhà người khác khi chủ nhà không đồng ý, kể cả khi cửa không khoá.`,
        r`Chủ nhà cho thuê tự mở khoá vào phòng trọ đang cho thuê khi người thuê không đồng ý.`,
        r`Tự ý khám nhà người khác vì nghi họ lấy trộm đồ của mình.`,
        r`Cán bộ khám xét không có lệnh, hoặc khám không đúng thủ tục.`,
        r`Đuổi người khác ra khỏi chỗ ở hợp pháp của họ bằng cách phá khoá, chuyển đồ đạc đi.`,
      ],
    },
    {
      type: "text",
      text: r`Người vi phạm, tuỳ mức độ, có thể bị xử phạt vi phạm hành chính, bị kỉ luật (nếu là cán bộ), phải bồi thường thiệt hại, hoặc bị truy cứu trách nhiệm hình sự về tội xâm phạm chỗ ở của người khác.`,
    },
    {
      type: "text",
      text: r`Lưu ý: quyền bất khả xâm phạm về chỗ ở không có nghĩa là chỗ ở được dùng để che giấu tội phạm. Khi có căn cứ và đúng thủ tục, cơ quan có thẩm quyền vẫn được khám xét để bảo vệ trật tự, an toàn xã hội.`,
    },
    {
      type: "example",
      q: r`Ông B cho anh C thuê một phòng trọ. Anh C chậm trả tiền phòng nửa tháng. Trong lúc anh C đi làm, ông B dùng chìa khoá dự phòng mở cửa, vào phòng, mang ti vi của anh C về nhà mình để "giữ làm tin". Ông B làm như vậy có đúng không?`,
      steps: [
        r`Phòng trọ anh C đang thuê là chỗ ở hợp pháp của anh C, dù căn nhà thuộc sở hữu của ông B.`,
        r`Hiến pháp: không ai được tự ý vào chỗ ở của người khác nếu không được người đó đồng ý.`,
        r`Ông B vào phòng khi anh C vắng mặt, không hỏi ý kiến, còn tự lấy tài sản của anh C.`,
        r`Chậm trả tiền là chuyện hợp đồng thuê nhà; ông B phải thoả thuận hoặc nhờ cơ quan có thẩm quyền giải quyết, không được tự xử.`,
        r`Kết luận: ông B xâm phạm quyền bất khả xâm phạm về chỗ ở của anh C (và còn xâm phạm quyền sở hữu tài sản của anh C).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, nhận định nào sau đây về quyền bất khả xâm phạm về chỗ ở là đúng?`,
      options: [
        r`Cán bộ công an được vào bất kì nhà nào khi đang làm nhiệm vụ.`,
        r`Không ai được tự ý vào chỗ ở của người khác nếu không được người đó đồng ý.`,
        r`Chỉ nhà thuộc sở hữu của mình mới được pháp luật bảo vệ là chỗ ở.`,
        r`Chủ nhà cho thuê được vào phòng trọ đang cho thuê bất cứ lúc nào để kiểm tra.`,
      ],
      answer: 1,
      explain: r`Điều 22 Hiến pháp 2013: không ai được tự ý vào chỗ ở của người khác nếu không được người đó đồng ý; việc khám xét chỗ ở do luật định. Cán bộ cũng chỉ được khám xét khi có căn cứ và lệnh của người có thẩm quyền. Phòng thuê, nhà mượn cũng là chỗ ở được bảo vệ, nên chủ nhà cho thuê không được tự ý vào phòng của người thuê.`,
    },
    {
      kind: "choice",
      q: r`Bà E phát hiện mất con gà, nghi nhà ông F bên cạnh bắt. Nhân lúc nhà ông F không có ai, bà E trèo qua hàng rào vào nhà ông F lục tìm nhưng không thấy. Hành vi của bà E đã`,
      options: [
        r`xâm phạm quyền bất khả xâm phạm về chỗ ở của ông F.`,
        r`đúng pháp luật, vì bà E đi tìm lại tài sản của mình.`,
        r`đúng pháp luật, vì bà E không lấy gì của ông F.`,
        r`xâm phạm quyền được bảo hộ về tính mạng của ông F.`,
      ],
      answer: 0,
      steps: [
        r`Bà E vào nhà ông F khi ông không có nhà, không được ông đồng ý.`,
        r`Bà E còn tự lục tìm, tức là tự ý khám nhà ông F, dù không có thẩm quyền.`,
        r`Tìm lại tài sản hay không lấy gì đều không làm cho việc tự ý vào chỗ ở người khác trở thành hợp pháp. Nghi ngờ thì phải báo cơ quan có thẩm quyền.`,
        r`Đáp án: bà E xâm phạm quyền bất khả xâm phạm về chỗ ở của ông F.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Có căn cứ cho thấy anh D cất giấu một lượng lớn ma tuý trong nhà, Thủ trưởng Cơ quan điều tra Công an tỉnh X ra lệnh khám xét chỗ ở của anh D; lệnh đã được Viện kiểm sát phê chuẩn. 9 giờ sáng hôm sau, tổ công tác đến nhà, đọc lệnh, giải thích quyền và nghĩa vụ cho anh D. Có mặt anh D, đại diện Uỷ ban nhân dân phường và người chứng kiến. Việc khám xét được ghi đầy đủ vào biên bản. Hàng xóm của anh D là chị Y cho rằng: "Nhà ai người nấy ở, công an khám nhà người ta là vi phạm quyền bất khả xâm phạm về chỗ ở".`,
      statements: [
        {
          text: r`Lệnh khám xét của Thủ trưởng Cơ quan điều tra phải được Viện kiểm sát phê chuẩn trước khi thi hành.`,
          answer: true,
          explain: r`Theo Bộ luật Tố tụng hình sự, lệnh khám xét do Cơ quan điều tra ban hành phải được Viện kiểm sát phê chuẩn trước khi thi hành (trừ trường hợp khẩn cấp, khi đó phải thông báo cho Viện kiểm sát sau).`,
        },
        {
          text: r`Ý kiến của chị Y là đúng.`,
          answer: false,
          steps: [
            r`Hiến pháp quy định việc khám xét chỗ ở do luật định, tức là luật cho phép khám xét trong một số trường hợp.`,
            r`Ở đây có căn cứ (nghi cất giấu ma tuý), có lệnh của người có thẩm quyền đã được Viện kiểm sát phê chuẩn, có người chứng kiến, khám ban ngày, có biên bản.`,
            r`Cuộc khám xét đúng pháp luật, không vi phạm quyền của anh D. Ý kiến của chị Y sai.`,
          ],
        },
        {
          text: r`Nếu cần, tổ công tác được tự do bắt đầu khám xét chỗ ở của anh D vào lúc nửa đêm mà không phải ghi lí do.`,
          answer: false,
          explain: r`Không được bắt đầu khám xét chỗ ở vào ban đêm, trừ trường hợp khẩn cấp, và khi đó phải ghi rõ lí do vào biên bản.`,
        },
        {
          text: r`Việc có mặt đại diện chính quyền phường và người chứng kiến là một yêu cầu về thủ tục khi khám xét chỗ ở.`,
          answer: true,
          explain: r`Khi khám xét chỗ ở phải có mặt người đó hoặc người từ đủ 18 tuổi trở lên cùng chỗ ở, đại diện chính quyền xã, phường và người chứng kiến.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo Bộ luật Tố tụng hình sự, khi khám xét chỗ ở, trường hợp nào sau đây là đúng thủ tục?`,
      options: [
        r`Khám vào ban đêm trong mọi trường hợp để tránh người khác biết.`,
        r`Khám mà không cần đọc lệnh nếu chủ nhà không hỏi.`,
        r`Có mặt người có chỗ ở hoặc người từ đủ 18 tuổi trở lên cùng chỗ ở, đại diện chính quyền xã, phường và người chứng kiến.`,
        r`Chỉ cần một cán bộ công an là đủ, không cần lập biên bản.`,
      ],
      answer: 2,
      explain: r`Thủ tục khám xét chỗ ở: đọc lệnh, giải thích quyền và nghĩa vụ; có mặt người có chỗ ở hoặc người từ đủ 18 tuổi trở lên cùng chỗ ở, đại diện chính quyền xã, phường và người chứng kiến; không bắt đầu khám vào ban đêm trừ trường hợp khẩn cấp; lập biên bản.`,
    },
    {
      kind: "choice",
      q: r`Anh G đi công tác xa. Chị H, em gái anh G, có chìa khoá nhà anh để tưới cây hộ. Một hôm, chị H tự ý dẫn bạn bè vào nhà anh G tổ chức tiệc, dù anh G đã dặn chỉ được vào để tưới cây. Nhận định nào sau đây đúng?`,
      options: [
        r`Chị H không vi phạm gì vì là người trong gia đình.`,
        r`Chị H không vi phạm gì vì đã có chìa khoá.`,
        r`Chỉ bạn bè của chị H vi phạm, còn chị H thì không.`,
        r`Chị H đã xâm phạm quyền bất khả xâm phạm về chỗ ở của anh G.`,
      ],
      answer: 3,
      steps: [
        r`Anh G chỉ đồng ý cho chị H vào nhà để tưới cây.`,
        r`Quyền bất khả xâm phạm về chỗ ở: người khác chỉ được vào chỗ ở khi người có chỗ ở đồng ý, và trong phạm vi đồng ý đó.`,
        r`Là người thân hay có chìa khoá không làm thay sự đồng ý của chủ nhà. Chị H dẫn người lạ vào tổ chức tiệc là vượt quá sự đồng ý.`,
        r`Đáp án: chị H xâm phạm quyền bất khả xâm phạm về chỗ ở của anh G.`,
      ],
    },
  ],
};

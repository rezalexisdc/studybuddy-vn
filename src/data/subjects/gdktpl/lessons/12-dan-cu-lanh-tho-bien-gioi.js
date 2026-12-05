// GDKTPL 12, Chủ đề 9 (Một số vấn đề cơ bản của luật quốc tế): Công pháp quốc tế về dân cư, lãnh thổ và biên giới quốc gia.
const r = String.raw;

export default {
  title: "Công pháp quốc tế về dân cư, lãnh thổ và biên giới quốc gia",
  goals: [
    r`Phân biệt được công dân, người nước ngoài, người không quốc tịch và ba chế độ pháp lí dành cho người nước ngoài.`,
    r`Nêu được các bộ phận của lãnh thổ quốc gia và mức độ chủ quyền của quốc gia với từng bộ phận.`,
    r`Nêu được các bộ phận của biên giới quốc gia và cách xác định biên giới.`,
  ],
  blocks: [
    { type: "heading", text: "Dân cư" },
    {
      type: "key",
      title: "Dân cư của một quốc gia",
      text: r`Dân cư là tất cả những người sinh sống trên lãnh thổ của một quốc gia và chịu sự điều chỉnh của pháp luật quốc gia đó. Dân cư gồm công dân nước sở tại, người nước ngoài và người không quốc tịch.`,
    },
    {
      type: "table",
      table: {
        head: ["Bộ phận", "Là ai?", "Địa vị pháp lí"],
        rows: [
          [
            r`Công dân nước sở tại`,
            r`Người có quốc tịch của nước sở tại. Đây là bộ phận đông nhất, chủ yếu của dân cư.`,
            r`Được hưởng đầy đủ quyền và phải làm đầy đủ nghĩa vụ công dân. Khi ở nước ngoài được Nhà nước mình bảo hộ.`,
          ],
          [
            r`Người nước ngoài`,
            r`Người đang ở nước sở tại nhưng mang quốc tịch nước khác.`,
            r`Phải tuân theo pháp luật nước sở tại, đồng thời vẫn được nước mình bảo hộ. Quyền, nghĩa vụ tuỳ theo chế độ pháp lí được áp dụng.`,
          ],
          [
            r`Người không quốc tịch`,
            r`Người không có quốc tịch của nước nào.`,
            r`Phải tuân theo pháp luật nước sở tại. Không được nước nào bảo hộ ngoại giao nên quyền thường hạn chế nhất.`,
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Mỗi quốc gia tự quy định địa vị pháp lí của dân cư nước mình, nhưng phải phù hợp với các điều ước quốc tế mà nước đó là thành viên và tôn trọng quyền con người.`,
    },
    { type: "heading", text: "Ba chế độ pháp lí dành cho người nước ngoài" },
    {
      type: "table",
      table: {
        head: ["Chế độ", "Nội dung", "Dấu hiệu nhận ra"],
        rows: [
          [
            r`Đãi ngộ quốc gia`,
            r`Người nước ngoài được hưởng các quyền dân sự, lao động, kinh tế, văn hoá, xã hội cơ bản như công dân nước sở tại. Họ không có một số quyền, nghĩa vụ gắn với quốc tịch như bầu cử, ứng cử, nghĩa vụ quân sự.`,
            r`So sánh với công dân nước sở tại: "ngang bằng người trong nước".`,
          ],
          [
            r`Tối huệ quốc`,
            r`Người và pháp nhân của một nước được hưởng những quyền, ưu đãi mà nước sở tại đang dành hoặc sẽ dành cho người và pháp nhân của bất kì nước thứ ba nào. Thường áp dụng trong kinh tế, thương mại, hàng hải.`,
            r`So sánh với nước thứ ba: "không kém nước khác".`,
          ],
          [
            r`Đãi ngộ đặc biệt`,
            r`Một số người nước ngoài được hưởng những quyền ưu đãi, miễn trừ mà cả công dân nước sở tại cũng không có. Điển hình là viên chức ngoại giao, lãnh sự (quyền ưu đãi, miễn trừ ngoại giao, lãnh sự).`,
            r`"Hơn cả người trong nước", gắn với chức vụ ngoại giao, lãnh sự.`,
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Cư trú chính trị (tị nạn chính trị): một quốc gia cho phép người nước ngoài đang bị truy bức ở nước họ vì quan điểm, hoạt động chính trị, khoa học, tôn giáo... được nhập cảnh và cư trú trên lãnh thổ nước mình. Cho hay không cho cư trú là quyền của quốc gia, xuất phát từ chủ quyền. Người đã được cư trú chính trị thì không bị trao trả cho nước đang truy bức họ. Theo Hiến pháp năm 2013, người nước ngoài đấu tranh vì tự do và độc lập dân tộc, vì chủ nghĩa xã hội, dân chủ và hoà bình hoặc vì sự nghiệp khoa học mà bị bức hại thì được Nhà nước Việt Nam xem xét cho cư trú.`,
    },
    {
      type: "example",
      q: r`Chị L là công dân nước B, sang nước A làm kĩ sư theo hợp đồng. Ở nước A, chị được kí hợp đồng lao động, thuê nhà, mở tài khoản ngân hàng, cho con đi học như người dân nước A, nhưng không được đi bầu cử. Chị L đang hưởng chế độ pháp lí nào?`,
      steps: [
        r`Xác định chị L là ai: chị có quốc tịch nước B và đang sống ở nước A, nên ở nước A chị là người nước ngoài.`,
        r`Xem chị được so sánh với ai: quyền của chị được đặt ngang với công dân nước A (không phải với người của một nước thứ ba), và chị cũng không có ưu đãi gì hơn người dân nước A.`,
        r`Quy tắc: người nước ngoài được hưởng các quyền dân sự, lao động, văn hoá, xã hội cơ bản như công dân nước sở tại, trừ các quyền gắn với quốc tịch như bầu cử, là chế độ đãi ngộ quốc gia.`,
        r`Kết luận: chị L hưởng chế độ đãi ngộ quốc gia. Việc chị không được bầu cử hoàn toàn phù hợp với chế độ này.`,
      ],
    },
    { type: "heading", text: "Lãnh thổ quốc gia" },
    {
      type: "key",
      title: "Lãnh thổ quốc gia gồm bốn bộ phận",
      text: r`Lãnh thổ quốc gia là một phần của Trái Đất thuộc chủ quyền của một quốc gia, gồm vùng đất, vùng nước, vùng trời và vùng lòng đất.`,
    },
    {
      type: "list",
      items: [
        r`Vùng đất: đất liền và các đảo, quần đảo thuộc chủ quyền quốc gia. Chủ quyền hoàn toàn và tuyệt đối.`,
        r`Vùng nước: sông, hồ, kênh rạch trong đất liền, vùng nước biên giới, nội thuỷ và lãnh hải. Với nội thuỷ, chủ quyền hoàn toàn và tuyệt đối. Với lãnh hải, chủ quyền hoàn toàn và đầy đủ nhưng không tuyệt đối, vì tàu thuyền nước ngoài có quyền đi qua không gây hại.`,
        r`Vùng trời: khoảng không gian phía trên vùng đất và vùng nước. Chủ quyền hoàn toàn và tuyệt đối: phương tiện bay nước ngoài muốn bay vào phải được phép.`,
        r`Vùng lòng đất: phần đất nằm dưới vùng đất và vùng nước. Chủ quyền hoàn toàn và tuyệt đối.`,
      ],
    },
    {
      type: "text",
      text: r`Chủ quyền quốc gia với lãnh thổ là thiêng liêng, bất khả xâm phạm. Quốc gia có quyền tối cao trong việc quyết định mọi vấn đề trên lãnh thổ của mình; nước khác không được xâm phạm hay can thiệp.`,
    },
    { type: "heading", text: "Biên giới quốc gia" },
    {
      type: "key",
      title: "Biên giới quốc gia",
      text: r`Biên giới quốc gia là đường và mặt thẳng đứng theo đường đó, xác định giới hạn lãnh thổ của một quốc gia với quốc gia khác hoặc với các vùng mà quốc gia chỉ có quyền chủ quyền trên biển. Biên giới gồm bốn bộ phận: trên đất liền, trên biển, trong lòng đất và trên không.`,
    },
    {
      type: "list",
      items: [
        r`Biên giới trên đất liền: do các nước láng giềng thoả thuận trong điều ước quốc tế, được đánh dấu bằng hệ thống mốc quốc giới.`,
        r`Biên giới trên biển: là ranh giới phía ngoài của lãnh hải. Giữa các nước có bờ biển đối diện hoặc liền kề nhau, đường này do các nước thoả thuận.`,
        r`Biên giới trong lòng đất: mặt thẳng đứng từ biên giới trên đất liền và trên biển xuống lòng đất.`,
        r`Biên giới trên không: mặt thẳng đứng từ biên giới trên đất liền và trên biển lên vùng trời.`,
      ],
    },
    {
      type: "text",
      text: r`Biên giới quốc gia là bất khả xâm phạm. Các nước phải tôn trọng biên giới của nhau, giải quyết mọi tranh chấp biên giới bằng biện pháp hoà bình. Xây dựng, quản lí, bảo vệ biên giới là trách nhiệm của Nhà nước và của mọi công dân.`,
    },
    {
      type: "example",
      q: r`Một máy bay quân sự của nước B bay vào vùng trời phía trên lãnh hải của nước A mà không xin phép. Bị phản đối, nước B nói máy bay chỉ "bay qua không gây hại" giống như tàu thuyền đi qua lãnh hải. Lập luận của nước B có đúng không?`,
      steps: [
        r`Xác định vị trí: vùng trời phía trên lãnh hải là một phần vùng trời, thuộc lãnh thổ của nước A.`,
        r`Quy tắc: quốc gia có chủ quyền hoàn toàn và tuyệt đối với vùng trời. Quyền đi qua không gây hại chỉ dành cho tàu thuyền đi trong lãnh hải, không dành cho máy bay.`,
        r`Áp dụng: máy bay của B bay vào mà không được A cho phép, nên không thể viện dẫn quyền đi qua không gây hại.`,
        r`Kết luận: lập luận của B sai. Nước B đã xâm phạm chủ quyền vùng trời của nước A.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Đãi ngộ quốc gia so với công dân nước sở tại; tối huệ quốc so với nước thứ ba; đãi ngộ đặc biệt là hơn cả công dân nước sở tại.`,
        r`Đãi ngộ quốc gia không có nghĩa là người nước ngoài có mọi quyền của công dân: họ không bầu cử, ứng cử, không làm nghĩa vụ quân sự.`,
        r`Biên giới trên biển là ranh giới ngoài của lãnh hải, không phải đường cơ sở, cũng không phải ranh giới vùng đặc quyền kinh tế.`,
        r`Vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế và thềm lục địa không phải là lãnh thổ quốc gia. Ở đó quốc gia ven biển có quyền chủ quyền và quyền tài phán, không có chủ quyền.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Biên giới quốc gia trên biển được xác định là`,
      options: [
        r`đường cơ sở dùng để tính chiều rộng lãnh hải.`,
        r`ranh giới phía ngoài của vùng đặc quyền kinh tế.`,
        r`ranh giới phía ngoài của lãnh hải.`,
        r`ranh giới phía ngoài của vùng tiếp giáp lãnh hải.`,
      ],
      answer: 2,
      explain: r`Lãnh hải là phần ngoài cùng của lãnh thổ quốc gia trên biển, nên ranh giới phía ngoài của lãnh hải là biên giới quốc gia trên biển. Vùng tiếp giáp lãnh hải và vùng đặc quyền kinh tế nằm ngoài biên giới, không phải lãnh thổ.`,
    },
    {
      kind: "choice",
      q: r`Anh K là công dân nước B, đang làm việc hợp pháp tại nước A. Theo pháp luật nước A, anh được kí hợp đồng lao động, được khám chữa bệnh, được toà án bảo vệ quyền lợi như công dân nước A, nhưng không được ứng cử vào cơ quan nhà nước. Nước A đang áp dụng với anh K chế độ nào?`,
      options: [r`Đãi ngộ quốc gia.`, r`Tối huệ quốc.`, r`Đãi ngộ đặc biệt.`, r`Cư trú chính trị.`],
      answer: 0,
      steps: [
        r`Anh K có quốc tịch nước B, sống ở nước A, nên là người nước ngoài ở nước A.`,
        r`Các quyền của anh được đặt ngang với công dân nước A, trừ quyền chính trị gắn với quốc tịch (ứng cử).`,
        r`Đây đúng là nội dung của chế độ đãi ngộ quốc gia. Anh không được so với người nước thứ ba (tối huệ quốc), không có quyền gì hơn công dân nước A (đãi ngộ đặc biệt) và không bị truy bức ở nước mình (cư trú chính trị).`,
        r`Kết luận: chế độ đãi ngộ quốc gia.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ông D là đại sứ của nước C tại nước A. Trong thời gian công tác, ông được hưởng quyền bất khả xâm phạm về thân thể và không bị toà án nước A xét xử về hình sự, là những quyền mà công dân nước A không có. Đây là biểu hiện của chế độ nào?`,
      options: [r`Đãi ngộ quốc gia.`, r`Tối huệ quốc.`, r`Cư trú chính trị.`, r`Đãi ngộ đặc biệt.`],
      answer: 3,
      steps: [
        r`Ông D là viên chức ngoại giao của nước C làm việc tại nước A.`,
        r`Ông được hưởng những quyền ưu đãi, miễn trừ mà chính công dân nước A cũng không có.`,
        r`Người nước ngoài được hưởng quyền hơn cả công dân nước sở tại, gắn với chức vụ ngoại giao, lãnh sự, là chế độ đãi ngộ đặc biệt.`,
        r`Kết luận: đãi ngộ đặc biệt.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hiệp định giữa nước A và nước B ghi: "Công dân và doanh nghiệp của nước B hoạt động tại nước A được hưởng những ưu đãi không kém hơn ưu đãi mà nước A dành cho công dân và doanh nghiệp của bất kì nước thứ ba nào". Điều khoản này nói về chế độ nào?`,
      options: [r`Đãi ngộ quốc gia.`, r`Tối huệ quốc.`, r`Đãi ngộ đặc biệt.`, r`Cư trú chính trị.`],
      answer: 1,
      explain: r`Mốc để so sánh là "bất kì nước thứ ba nào", không phải công dân nước A. Được hưởng ưu đãi không kém nước thứ ba là chế độ tối huệ quốc. Nếu mốc so sánh là công dân nước A thì mới là đãi ngộ quốc gia.`,
    },
    {
      kind: "tf",
      q: r`Đọc tình huống sau. Ông R là nhà khoa học, công dân nước M. Vì quan điểm chính trị của mình, ông bị chính quyền nước M truy bức. Ông sang nước N xin cư trú chính trị và được nước N chấp nhận. Nước M yêu cầu nước N trao trả ông R. Cùng đi với ông có cô con gái nhỏ, sinh ra trong lúc gia đình lưu lạc và hiện chưa có quốc tịch của nước nào.`,
      statements: [
        {
          text: r`Cho hay không cho ông R cư trú chính trị là quyền của nước N.`,
          answer: true,
          explain: r`Cho người nước ngoài cư trú chính trị là quyền của quốc gia, xuất phát từ chủ quyền quốc gia. Người xin cư trú không thể buộc quốc gia phải nhận mình.`,
        },
        {
          text: r`Đã cho ông R cư trú chính trị thì nước N vẫn phải trao trả ông khi nước M yêu cầu.`,
          answer: false,
          explain: r`Người đã được cư trú chính trị thì không bị trao trả cho nước đang truy bức họ. Nếu phải trao trả thì việc cho cư trú không còn ý nghĩa.`,
        },
        {
          text: r`Ở nước N, ông R đương nhiên có quyền bầu cử và ứng cử như công dân nước N.`,
          answer: false,
          explain: r`Ông R vẫn là người nước ngoài ở nước N. Bầu cử, ứng cử là quyền gắn với quốc tịch, chỉ công dân nước N mới có.`,
        },
        {
          text: r`Con gái ông R là người không quốc tịch.`,
          answer: true,
          explain: r`Người không có quốc tịch của bất kì nước nào là người không quốc tịch. Khi sống ở nước N, cô bé vẫn phải tuân theo pháp luật nước N.`,
        },
      ],
    },
  ],
};

// GDKTPL 11, Chủ đề 9. Một số quyền tự do cơ bản của công dân: Quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín.
const r = String.raw;

export default {
  title: "Quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín",
  goals: [
    r`Nêu được nội dung quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín, kể cả các hình thức trao đổi thông tin riêng tư trên mạng.`,
    r`Biết được ai, khi nào mới được kiểm soát, thu giữ thư tín, điện thoại, điện tín của người khác.`,
    r`Nhận xét được hành vi đọc trộm tin nhắn, nghe lén, chiếm tài khoản mạng xã hội của người khác.`,
  ],
  blocks: [
    { type: "heading", text: "Thư từ, cuộc gọi, tin nhắn là chuyện riêng" },
    {
      type: "text",
      text: r`Ngày xưa, người ta trao đổi bằng thư, điện tín (bức điện gửi qua bưu điện) và điện thoại. Ngày nay, phần lớn trao đổi riêng tư diễn ra qua email, tin nhắn điện thoại, tin nhắn trên ứng dụng chat, tài khoản mạng xã hội. Pháp luật bảo vệ tất cả những hình thức này.`,
    },
    {
      type: "key",
      title: "Hiến pháp 2013, Điều 21",
      text: r`Mọi người có quyền bí mật thư tín, điện thoại, điện tín và các hình thức trao đổi thông tin riêng tư khác. Không ai được bóc mở, kiểm soát, thu giữ trái luật thư tín, điện thoại, điện tín và các hình thức trao đổi thông tin riêng tư của người khác.`,
    },
    {
      type: "text",
      text: r`Nói gọn: nội dung trao đổi riêng của em chỉ em và người em gửi đến được biết. Người khác muốn đọc, nghe, giữ lại thì phải được em đồng ý, trừ khi luật cho phép cơ quan có thẩm quyền làm việc đó.`,
    },
    { type: "heading", text: "Những hành vi bị cấm" },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Hành vi xâm phạm"],
        rows: [
          ["Thư, bưu phẩm", "Bóc mở, đọc trộm, giữ lại, tráo đổi, tiêu huỷ thư của người khác; giao thư sai người một cách cố ý"],
          ["Điện thoại", "Nghe lén, ghi âm lén cuộc gọi của người khác; cài phần mềm theo dõi vào máy người khác"],
          ["Tin nhắn, email", "Tự ý mở máy, đọc trộm tin nhắn, email của người khác; chuyển tiếp, đăng công khai tin nhắn riêng khi người gửi không đồng ý"],
          ["Tài khoản mạng xã hội", "Đoán hay lấy cắp mật khẩu để đăng nhập, đọc tin nhắn, đăng bài thay người khác"],
        ],
      },
    },
    {
      type: "text",
      text: r`Người làm việc trong ngành bưu chính, viễn thông, nhà mạng có trách nhiệm chuyển thư, tin đúng người nhận và giữ bí mật nội dung. Họ cũng không được tự ý xem nội dung thư từ, cuộc gọi của khách hàng.`,
    },
    { type: "heading", text: "Khi nào được kiểm soát, thu giữ?" },
    {
      type: "text",
      text: r`Quyền này không phải tuyệt đối. Trong trường hợp cần thiết, chủ yếu để điều tra vụ án hình sự, cơ quan có thẩm quyền được thu giữ thư tín, điện tín, kiểm tra dữ liệu điện tử, nghe điện thoại. Nhưng phải có căn cứ, phải do người có thẩm quyền theo luật quyết định, và phải đúng trình tự, thủ tục mà luật quy định (Bộ luật Tố tụng hình sự). Nhiều biện pháp như vậy còn phải được Viện kiểm sát phê chuẩn.`,
    },
    {
      type: "key",
      title: "Mẹo phân biệt",
      text: r`Hỏi hai câu. Người xem, giữ thư hay tin nhắn có phải cơ quan, người có thẩm quyền theo luật không? Họ có làm theo đúng trình tự luật định không? Một câu "không" là đã xâm phạm. Là bố mẹ, anh chị, bạn thân, thầy cô hay chủ nhà cũng không tự nhiên có quyền này.`,
    },
    {
      type: "text",
      text: r`Người vi phạm, tuỳ mức độ, có thể bị xử phạt vi phạm hành chính, phải bồi thường nếu gây thiệt hại, hoặc bị truy cứu trách nhiệm hình sự về tội xâm phạm bí mật hoặc an toàn thư tín, điện thoại, điện tín hoặc hình thức trao đổi thông tin riêng tư khác của người khác.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Điện thoại để quên trên bàn, máy không khoá: vẫn không được tự ý mở đọc tin nhắn.`,
        r`Nhặt được thư ghi tên người khác: phải trả lại hoặc chuyển cho bưu điện, không được bóc ra xem.`,
        r`Chụp màn hình tin nhắn riêng rồi đăng lên mạng để bêu riếu là xâm phạm bí mật thông tin riêng tư, có khi còn xâm phạm danh dự, nhân phẩm.`,
        r`Tự em cho phép người khác đọc tin nhắn của mình thì không có gì vi phạm. Quyền này bảo vệ người không đồng ý.`,
      ],
    },
    {
      type: "example",
      q: r`P và Q là bạn cùng lớp. P biết mật khẩu Facebook của Q vì có lần đứng gần nhìn thấy. Nghi Q nói xấu mình, P đăng nhập vào tài khoản của Q, đọc các cuộc trò chuyện, chụp màn hình một đoạn Q chê P rồi gửi vào nhóm chat của lớp. P đã vi phạm gì?`,
      steps: [
        r`Tin nhắn trên Facebook là một hình thức trao đổi thông tin riêng tư của Q với bạn bè.`,
        r`Hiến pháp: mọi người có quyền bí mật thư tín, điện thoại, điện tín và các hình thức trao đổi thông tin riêng tư khác; không ai được kiểm soát, thu giữ trái luật.`,
        r`P không có thẩm quyền gì, không được Q đồng ý mà tự đăng nhập, đọc và phát tán tin nhắn của Q.`,
        r`Lí do "nghi bị nói xấu" không làm việc này thành hợp pháp. Nếu bị xúc phạm, P có thể nói chuyện thẳng, nhờ thầy cô hoặc gia đình giải quyết.`,
        r`Kết luận: P xâm phạm quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín (hình thức trao đổi thông tin riêng tư) của Q.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, không ai được bóc mở, kiểm soát, thu giữ trái luật`,
      options: [
        r`tài sản của người khác.`,
        r`chỗ ở của người khác.`,
        r`thư tín, điện thoại, điện tín và các hình thức trao đổi thông tin riêng tư của người khác.`,
        r`bài viết đã đăng công khai trên báo chí của người khác.`,
      ],
      answer: 2,
      explain: r`Điều 21 Hiến pháp 2013: không ai được bóc mở, kiểm soát, thu giữ trái luật thư tín, điện thoại, điện tín và các hình thức trao đổi thông tin riêng tư của người khác. Bài đã đăng công khai trên báo chí không còn là trao đổi riêng tư.`,
    },
    {
      kind: "choice",
      q: r`Chị K làm việc ở một bưu cục. Thấy một bưu kiện gửi cho cô bạn cùng xóm, chị K tò mò bóc ra xem rồi dán lại như cũ trước khi giao. Hành vi của chị K đã`,
      options: [
        r`đúng, vì chị K là nhân viên bưu cục, được kiểm tra hàng.`,
        r`đúng, vì chị K không lấy gì và vẫn giao bưu kiện đầy đủ.`,
        r`vi phạm quyền bất khả xâm phạm về chỗ ở của người nhận.`,
        r`vi phạm quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín.`,
      ],
      answer: 3,
      steps: [
        r`Bưu kiện là thư tín, bưu phẩm được pháp luật bảo vệ bí mật và an toàn.`,
        r`Nhân viên bưu chính có trách nhiệm chuyển đúng người nhận và giữ bí mật, không được tự ý bóc mở.`,
        r`Chị K bóc ra xem vì tò mò, không có căn cứ hay thẩm quyền theo luật. Không lấy gì không làm cho việc bóc mở thành hợp pháp.`,
        r`Đáp án: chị K vi phạm quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Anh L đang bị điều tra về hành vi lừa đảo chiếm đoạt tài sản qua mạng. Để thu thập chứng cứ, cơ quan điều tra có thẩm quyền đã tiến hành thu giữ, kiểm tra dữ liệu điện tử trong điện thoại của anh L theo đúng trình tự, thủ tục của Bộ luật Tố tụng hình sự. Cùng thời gian đó, chị M, vợ cũ của anh L, nhờ một người quen cài phần mềm vào điện thoại của anh L để đọc lén tin nhắn, mong tìm được bằng chứng anh L có tài sản riêng.`,
      statements: [
        {
          text: r`Quyền bí mật thư tín, điện thoại, điện tín là tuyệt đối, không cơ quan nào được kiểm tra trong bất kì trường hợp nào.`,
          answer: false,
          explain: r`Hiến pháp chỉ cấm bóc mở, kiểm soát, thu giữ trái luật. Khi có căn cứ, cơ quan có thẩm quyền được thu giữ, kiểm tra theo đúng trình tự, thủ tục mà luật quy định.`,
        },
        {
          text: r`Việc cơ quan điều tra kiểm tra dữ liệu điện tử trong điện thoại của anh L không vi phạm pháp luật.`,
          answer: true,
          steps: [
            r`Anh L đang bị điều tra trong một vụ án hình sự, tức là có căn cứ.`,
            r`Việc kiểm tra do cơ quan có thẩm quyền làm, theo đúng trình tự, thủ tục của Bộ luật Tố tụng hình sự.`,
            r`Đây là trường hợp luật cho phép, nên không xâm phạm quyền của anh L. Nhận định đúng.`,
          ],
        },
        {
          text: r`Chị M không vi phạm vì mục đích của chị là tìm chứng cứ để bảo vệ quyền lợi của mình.`,
          answer: false,
          steps: [
            r`Chị M không phải cơ quan có thẩm quyền, anh L không đồng ý cho đọc tin nhắn.`,
            r`Cài phần mềm đọc lén tin nhắn là kiểm soát trái luật hình thức trao đổi thông tin riêng tư của anh L.`,
            r`Mục đích bảo vệ quyền lợi không làm hành vi đó hợp pháp; chị M phải nhờ toà án, cơ quan có thẩm quyền. Nhận định sai.`,
          ],
        },
        {
          text: r`Người quen đã cài phần mềm theo lời nhờ của chị M cũng có thể phải chịu trách nhiệm pháp lí.`,
          answer: true,
          explain: r`Người quen trực tiếp cài phần mềm để đọc lén tin nhắn của anh L, cùng tham gia hành vi xâm phạm bí mật thông tin riêng tư. Làm "giúp người khác" không làm người đó thoát khỏi trách nhiệm pháp lí.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn N mượn điện thoại của bạn T để gọi về nhà. Gọi xong, N nhân tiện mở ứng dụng nhắn tin của T, đọc các cuộc trò chuyện của T với bạn gái rồi kể lại cho cả nhóm nghe. Nhận định nào sau đây là đúng?`,
      options: [
        r`N đã xâm phạm quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín của T.`,
        r`N không vi phạm vì T đã tự đưa điện thoại cho N.`,
        r`N không vi phạm vì tin nhắn trên điện thoại không phải là thư tín.`,
        r`Chỉ bạn gái của T mới có quyền phàn nàn về việc này.`,
      ],
      answer: 0,
      steps: [
        r`T chỉ cho N mượn máy để gọi điện, không cho phép đọc tin nhắn.`,
        r`Tin nhắn là hình thức trao đổi thông tin riêng tư, được Hiến pháp bảo vệ như thư tín.`,
        r`N tự ý đọc rồi còn kể cho người khác, vượt quá điều T cho phép.`,
        r`Đáp án: N xâm phạm quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín của T.`,
      ],
    },
    {
      kind: "choice",
      q: r`Việc thu giữ thư tín, điện tín, dữ liệu điện tử của một người chỉ được coi là hợp pháp khi`,
      options: [
        r`người thu giữ là người thân trong gia đình của người đó.`,
        r`do cơ quan, người có thẩm quyền tiến hành theo đúng trình tự, thủ tục luật định.`,
        r`người thu giữ nghi ngờ người đó nói xấu mình.`,
        r`được đa số hàng xóm đồng ý.`,
      ],
      answer: 1,
      explain: r`Hiến pháp chỉ cấm thu giữ trái luật. Thu giữ là hợp pháp khi có căn cứ, do cơ quan, người có thẩm quyền tiến hành và theo đúng trình tự, thủ tục mà luật quy định (như Bộ luật Tố tụng hình sự). Người thân, hàng xóm hay sự nghi ngờ cá nhân đều không phải căn cứ.`,
    },
  ],
};

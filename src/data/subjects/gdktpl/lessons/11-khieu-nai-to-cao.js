// GDKTPL 11, Chủ đề 8. Một số quyền dân chủ cơ bản của công dân: Quyền và nghĩa vụ của công dân về khiếu nại, tố cáo.
const r = String.raw;

export default {
  title: "Quyền và nghĩa vụ của công dân về khiếu nại, tố cáo",
  goals: [
    r`Nêu được khái niệm khiếu nại, tố cáo và quyền, nghĩa vụ của người khiếu nại, người tố cáo.`,
    r`Phân biệt được khiếu nại với tố cáo theo ba tiêu chí: ai có quyền, mục đích, đối tượng.`,
    r`Xác định được trong tình huống cụ thể nên khiếu nại hay tố cáo.`,
  ],
  blocks: [
    { type: "heading", text: "Hai quyền để bảo vệ lẽ phải" },
    {
      type: "text",
      text: r`Hiến pháp 2013 quy định: mọi người có quyền khiếu nại, tố cáo với cơ quan, tổ chức, cá nhân có thẩm quyền về những việc làm trái pháp luật của cơ quan, tổ chức, cá nhân. Luật cụ thể là Luật Khiếu nại 2011 và Luật Tố cáo 2018. Cả hai luật được sửa đổi, bổ sung năm 2025, áp dụng từ ngày 1/7/2026, chủ yếu về thủ tục (như cho phép rút khiếu nại, tiếp công dân trực tuyến); các khái niệm cơ bản trong bài không đổi.`,
    },
    {
      type: "key",
      title: "Khiếu nại",
      text: r`Khiếu nại là việc công dân, cơ quan, tổ chức hoặc cán bộ, công chức theo thủ tục đề nghị cơ quan, người có thẩm quyền xem xét lại quyết định hành chính, hành vi hành chính của cơ quan hành chính nhà nước, của người có thẩm quyền trong cơ quan đó, hoặc quyết định kỉ luật cán bộ, công chức, khi có căn cứ cho rằng quyết định, hành vi đó trái pháp luật, xâm phạm quyền, lợi ích hợp pháp của mình.`,
    },
    {
      type: "key",
      title: "Tố cáo",
      text: r`Tố cáo là việc cá nhân theo thủ tục báo cho cơ quan, tổ chức, cá nhân có thẩm quyền biết về hành vi vi phạm pháp luật của bất kì cơ quan, tổ chức, cá nhân nào gây thiệt hại hoặc đe doạ gây thiệt hại lợi ích của Nhà nước, quyền và lợi ích hợp pháp của cơ quan, tổ chức, cá nhân.`,
    },
    { type: "heading", text: "Phân biệt khiếu nại và tố cáo" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Khiếu nại", "Tố cáo"],
        rows: [
          [
            "Ai có quyền",
            "Công dân, cơ quan, tổ chức, cán bộ, công chức bị quyết định, hành vi đó tác động trực tiếp",
            "Chỉ cá nhân, và là bất kì ai biết về hành vi vi phạm, kể cả khi mình không bị thiệt hại",
          ],
          [
            "Mục đích",
            "Khôi phục quyền, lợi ích hợp pháp của chính người khiếu nại đã bị xâm phạm",
            "Phát hiện, ngăn chặn, xử lí hành vi vi phạm pháp luật, bảo vệ lợi ích của Nhà nước, của tập thể và của người khác",
          ],
          [
            "Đối tượng",
            "Quyết định hành chính, hành vi hành chính của cơ quan hành chính nhà nước, người có thẩm quyền; quyết định kỉ luật cán bộ, công chức",
            "Hành vi vi phạm pháp luật của bất kì cơ quan, tổ chức, cá nhân nào",
          ],
          [
            "Ai giải quyết",
            "Lần đầu: người đã ra quyết định hoặc có hành vi bị khiếu nại; không đồng ý thì khiếu nại lên cấp trên hoặc khởi kiện ra Toà án",
            "Cơ quan, người có thẩm quyền quản lí người bị tố cáo",
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo làm bài",
      text: r`Hỏi ba câu. "Quyết định đó có nhắm vào chính mình và làm mình thiệt không?" Có thì là khiếu nại. "Mình chỉ báo cho cơ quan có thẩm quyền biết một hành vi sai trái để xử lí?" Thì là tố cáo. "Người làm đơn là cơ quan hay tổ chức?" Thì chỉ có thể là khiếu nại, vì người tố cáo chỉ là cá nhân.`,
    },
    { type: "heading", text: "Quyền và nghĩa vụ của người khiếu nại" },
    {
      type: "list",
      items: [
        r`Quyền: tự mình khiếu nại hoặc nhờ người đại diện; được biết, đọc tài liệu liên quan; được nhận quyết định giải quyết; rút khiếu nại; khiếu nại lần hai hoặc khởi kiện vụ án hành chính ra Toà án nếu không đồng ý với cách giải quyết.`,
        r`Nghĩa vụ: khiếu nại đến đúng người có thẩm quyền; trình bày trung thực, cung cấp thông tin, tài liệu; chấp hành quyết định giải quyết khiếu nại đã có hiệu lực pháp luật.`,
      ],
    },
    { type: "heading", text: "Quyền và nghĩa vụ của người tố cáo" },
    {
      type: "list",
      items: [
        r`Quyền: được giữ bí mật họ tên, địa chỉ, bút tích và thông tin cá nhân; được bảo vệ khi bị đe doạ, trả thù, trù dập; được thông báo về việc thụ lí và kết luận nội dung tố cáo; được rút tố cáo.`,
        r`Nghĩa vụ: nêu rõ họ tên, địa chỉ của mình; trình bày trung thực, cung cấp chứng cứ mình có; chịu trách nhiệm trước pháp luật về nội dung tố cáo; bồi thường thiệt hại nếu cố ý tố cáo sai sự thật.`,
      ],
    },
    {
      type: "text",
      text: r`Pháp luật nghiêm cấm cản trở, đe doạ, trả thù người khiếu nại, người tố cáo; đồng thời cấm lợi dụng quyền khiếu nại, tố cáo để vu khống, xuyên tạc, gây rối trật tự.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Cơ quan, tổ chức có quyền khiếu nại nhưng không có quyền tố cáo. Người tố cáo luôn là cá nhân.`,
        r`Người tố cáo không cần là người bị thiệt hại. Thấy hành vi sai phạm gây hại cho người khác hay cho Nhà nước, ai cũng có quyền tố cáo.`,
        r`Khiếu nại nhắm vào quyết định, hành vi hành chính (của cơ quan nhà nước, người có thẩm quyền). Tố cáo nhắm vào hành vi vi phạm của bất kì ai.`,
        r`Hai người dân đòi nợ nhau hay cãi nhau không phải là khiếu nại. Khiếu nại luôn nhắm vào quyết định, hành vi hành chính của cơ quan nhà nước, người có thẩm quyền, hoặc quyết định kỉ luật cán bộ, công chức.`,
      ],
    },
    {
      type: "example",
      q: r`Chủ tịch Uỷ ban nhân dân xã ra quyết định xử phạt vi phạm hành chính bà T vì cho rằng bà lấn chiếm lối đi chung. Bà T có giấy tờ chứng minh phần đất đó là của bà. Cùng lúc, anh V (hàng xóm) biết một cán bộ xã phụ trách trật tự xây dựng cố tình bỏ qua, không lập biên bản một hộ khác lấn chiếm lối đi thật sự vì hộ đó là người quen. Mỗi người nên dùng quyền nào?`,
      steps: [
        r`Bà T bị một quyết định hành chính (quyết định xử phạt) tác động trực tiếp, và bà cho rằng quyết định đó sai, làm thiệt hại quyền lợi của bà.`,
        r`Bà T nên khiếu nại: đề nghị Chủ tịch Uỷ ban nhân dân xã, người đã ra quyết định, xem xét lại. Mục đích là khôi phục quyền lợi của chính bà.`,
        r`Anh V không bị thiệt hại trực tiếp, nhưng biết một hành vi vi phạm pháp luật của cán bộ xã.`,
        r`Anh V nên tố cáo: báo cho cơ quan, người có thẩm quyền biết để xử lí. Anh có quyền được giữ bí mật thông tin cá nhân.`,
        r`Kết luận: bà T khiếu nại, anh V tố cáo.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Anh K bị Chủ tịch Uỷ ban nhân dân phường ra quyết định xử phạt vì cho rằng anh kinh doanh không có giấy phép. Anh K có đủ giấy phép hợp lệ nên làm đơn gửi Chủ tịch Uỷ ban nhân dân phường đề nghị xem xét lại quyết định đó. Anh K đang thực hiện quyền nào?`,
      options: [r`Quyền tố cáo.`, r`Quyền khiếu nại.`, r`Quyền bầu cử.`, r`Quyền tự do ngôn luận.`],
      answer: 1,
      steps: [
        r`Anh K bị một quyết định hành chính (quyết định xử phạt) tác động trực tiếp.`,
        r`Anh cho rằng quyết định đó sai và đề nghị chính người ra quyết định xem xét lại.`,
        r`Mục đích là khôi phục quyền lợi của chính anh. Đó là khiếu nại, không phải tố cáo.`,
        r`Đáp án: quyền khiếu nại.`,
      ],
    },
    {
      kind: "choice",
      q: r`Chị Q phát hiện một xưởng nhuộm vải trong xóm thường xả nước thải chưa xử lí ra kênh vào ban đêm. Chị viết đơn, ghi rõ họ tên, địa chỉ của mình, gửi Uỷ ban nhân dân xã để đề nghị kiểm tra, xử lí. Chị Q đã thực hiện quyền`,
      options: [r`khiếu nại.`, r`bầu cử.`, r`tự do kinh doanh.`, r`tố cáo.`],
      answer: 3,
      steps: [
        r`Chị Q không bị một quyết định hành chính nào tác động.`,
        r`Chị báo cho cơ quan có thẩm quyền biết hành vi vi phạm pháp luật về môi trường của một cơ sở sản xuất.`,
        r`Mục đích là để cơ quan nhà nước phát hiện, xử lí vi phạm, bảo vệ lợi ích chung. Đó là tố cáo.`,
        r`Đáp án: tố cáo.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Chủ tịch Uỷ ban nhân dân xã ra quyết định buộc ông B tháo dỡ mái che vì cho rằng mái che lấn ra vỉa hè. Ông B cho rằng mái che nằm hoàn toàn trên đất của mình nên làm đơn đề nghị xem xét lại. Khi cưỡng chế, một cán bộ xã còn đập vỡ cả cửa kính nhà ông B, ngoài phạm vi quyết định. Chị E, hàng xóm, chứng kiến và đã viết đơn báo việc này lên cơ quan có thẩm quyền. Công ty Z, nơi ông B làm việc, cũng muốn đứng tên công ty để tố cáo cán bộ xã.`,
      statements: [
        {
          text: r`Ông B làm đơn đề nghị xem xét lại quyết định buộc tháo dỡ là thực hiện quyền khiếu nại.`,
          answer: true,
          explain: r`Quyết định buộc tháo dỡ là quyết định hành chính tác động trực tiếp đến ông B. Ông đề nghị xem xét lại vì cho rằng nó sai, xâm phạm quyền lợi của mình. Đó là khiếu nại.`,
        },
        {
          text: r`Chị E không bị thiệt hại nên không có quyền tố cáo hành vi của cán bộ xã.`,
          answer: false,
          explain: r`Người tố cáo không cần là người bị thiệt hại. Bất kì cá nhân nào biết hành vi vi phạm pháp luật đều có quyền tố cáo.`,
        },
        {
          text: r`Cơ quan, người giải quyết tố cáo có trách nhiệm giữ bí mật họ tên, địa chỉ của chị E.`,
          answer: true,
          explain: r`Luật Tố cáo quy định người tố cáo được giữ bí mật họ tên, địa chỉ, bút tích và thông tin cá nhân khác.`,
        },
        {
          text: r`Theo Luật Tố cáo, công ty Z có quyền đứng tên công ty để làm người tố cáo.`,
          answer: false,
          steps: [
            r`Luật Tố cáo 2018: người tố cáo là cá nhân thực hiện việc tố cáo.`,
            r`Công ty Z là một tổ chức, không phải cá nhân.`,
            r`Vì vậy công ty Z không thể là người tố cáo (cá nhân trong công ty biết sự việc thì có thể tự mình tố cáo). Nhận định sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo Luật Tố cáo 2018, chủ thể có quyền tố cáo là`,
      options: [
        r`cá nhân.`,
        r`cơ quan nhà nước.`,
        r`tổ chức chính trị - xã hội.`,
        r`cơ quan, tổ chức và cá nhân.`,
      ],
      answer: 0,
      explain: r`Luật Tố cáo 2018 quy định người tố cáo là cá nhân. Cơ quan, tổ chức không có quyền tố cáo (nhưng có quyền khiếu nại). Đây là điểm đề thi rất hay hỏi.`,
    },
    {
      kind: "choice",
      q: r`Nhận định nào sau đây nêu đúng sự khác nhau về mục đích giữa khiếu nại và tố cáo?`,
      options: [
        r`Khiếu nại nhằm phát hiện, xử lí vi phạm của bất kì ai; tố cáo nhằm khôi phục quyền lợi của chính người tố cáo.`,
        r`Khiếu nại và tố cáo đều chỉ nhằm bảo vệ quyền lợi của cán bộ, công chức.`,
        r`Khiếu nại nhằm khôi phục quyền, lợi ích hợp pháp của chính người khiếu nại; tố cáo nhằm phát hiện, ngăn chặn, xử lí hành vi vi phạm pháp luật.`,
        r`Khiếu nại và tố cáo có mục đích hoàn toàn giống nhau.`,
      ],
      answer: 2,
      explain: r`Khiếu nại để khôi phục quyền, lợi ích hợp pháp của chính người khiếu nại bị quyết định, hành vi hành chính xâm phạm. Tố cáo để cơ quan có thẩm quyền phát hiện, ngăn chặn, xử lí hành vi vi phạm pháp luật, bảo vệ lợi ích của Nhà nước, tập thể và người khác. Phương án đầu tiên đã đảo ngược hai mục đích.`,
    },
  ],
};

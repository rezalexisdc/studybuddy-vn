// GDKTPL 10, Chủ đề 7. Pháp luật nước Cộng hoà xã hội chủ nghĩa Việt Nam: Thực hiện pháp luật.
const r = String.raw;

export default {
  title: "Thực hiện pháp luật",
  goals: [
    r`Nêu được khái niệm thực hiện pháp luật và bốn hình thức: sử dụng, thi hành, tuân thủ, áp dụng pháp luật.`,
    r`Phân biệt chắc chắn bốn hình thức bằng hai câu hỏi: ai thực hiện và quy định đó cho phép, bắt buộc hay cấm.`,
    r`Nhận ra đúng hình thức thực hiện pháp luật trong tình huống cụ thể, kể cả tình huống có nhiều người.`,
  ],
  blocks: [
    { type: "heading", text: "Thực hiện pháp luật là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`Thực hiện pháp luật là quá trình hoạt động có mục đích, làm cho những quy định của pháp luật đi vào cuộc sống, trở thành những hành vi hợp pháp của cá nhân, tổ chức.`,
    },
    {
      type: "text",
      text: r`Quy định pháp luật có ba kiểu: cho phép (quyền), bắt buộc (nghĩa vụ) và cấm. Mỗi kiểu ứng với một cách thực hiện. Riêng hình thức thứ tư, áp dụng pháp luật, chỉ dành cho cơ quan, người có thẩm quyền.`,
    },
    { type: "heading", text: "Bốn hình thức thực hiện pháp luật" },
    {
      type: "table",
      table: {
        head: ["Hình thức", "Ai thực hiện", "Làm gì", "Ví dụ"],
        rows: [
          [
            "Sử dụng pháp luật",
            "Mọi cá nhân, tổ chức",
            "Dùng đúng quyền của mình: làm những gì pháp luật cho phép. Muốn làm hay không là tuỳ mình",
            "Học sinh viết bài gửi báo; chị A mở cửa hàng kinh doanh; ông B làm đơn khiếu nại",
          ],
          [
            "Thi hành pháp luật",
            "Mọi cá nhân, tổ chức",
            "Làm đầy đủ nghĩa vụ: chủ động làm những gì pháp luật buộc phải làm",
            "Đội mũ bảo hiểm khi đi xe máy; nộp thuế; thanh niên đủ tuổi đi khám nghĩa vụ quân sự",
          ],
          [
            "Tuân thủ pháp luật",
            "Mọi cá nhân, tổ chức",
            "Không làm những gì pháp luật cấm",
            "Không vượt đèn đỏ; không mua bán pháo nổ; không xả rác ra kênh",
          ],
          [
            "Áp dụng pháp luật",
            "Cơ quan, người có thẩm quyền",
            "Căn cứ pháp luật để ra quyết định làm phát sinh, thay đổi hoặc chấm dứt quyền, nghĩa vụ cụ thể của cá nhân, tổ chức",
            "Cảnh sát giao thông lập biên bản, xử phạt; Uỷ ban nhân dân cấp giấy chứng nhận đăng kí kết hôn; Toà án tuyên án",
          ],
        ],
      },
    },
    {
      type: "key",
      title: "Hai câu hỏi để phân loại",
      text: r`Câu 1: Người làm có phải cơ quan, người có thẩm quyền đang dùng quyền hạn để ra quyết định cho người khác không? Có thì là áp dụng pháp luật. Câu 2 (nếu không): Quy định đó cho phép, bắt buộc hay cấm? Cho phép (quyền) là sử dụng; bắt buộc và mình chủ động làm là thi hành; cấm và mình không làm là tuân thủ.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Thi hành là "làm" một việc bắt buộc. Tuân thủ là "không làm" một việc bị cấm. Câu có chữ "không" (không hút thuốc nơi công cộng, không đánh bạc) thường là tuân thủ.`,
        r`Sử dụng khác thi hành ở chỗ: quyền thì có thể dùng hoặc không, nghĩa vụ thì bắt buộc phải làm. Đi bầu cử là quyền, nên đi bầu là sử dụng pháp luật.`,
        r`Một cán bộ, chiến sĩ công an đội mũ bảo hiểm khi đi xe máy cá nhân là thi hành pháp luật, không phải áp dụng. Áp dụng chỉ khi người có thẩm quyền dùng quyền hạn công vụ để ra quyết định cho người khác.`,
        r`Người vi phạm bị xử phạt rồi nộp tiền phạt: người xử phạt áp dụng pháp luật; người nộp phạt thi hành pháp luật (thực hiện nghĩa vụ theo quyết định).`,
      ],
    },
    {
      type: "example",
      q: r`Trên đường đi học, anh trai của Hà dừng xe đúng vạch khi đèn đỏ. Một thanh niên khác vượt đèn đỏ, bị cảnh sát giao thông dừng xe, lập biên bản và ra quyết định xử phạt. Hôm sau người thanh niên đến nộp phạt. Hãy xác định hình thức thực hiện pháp luật của từng người.`,
      steps: [
        r`Anh trai Hà: pháp luật cấm vượt đèn đỏ, anh không làm điều bị cấm. Đó là tuân thủ pháp luật.`,
        r`Cảnh sát giao thông: là người có thẩm quyền, căn cứ pháp luật ra quyết định xử phạt, làm phát sinh nghĩa vụ nộp phạt của người thanh niên. Đó là áp dụng pháp luật.`,
        r`Người thanh niên khi vượt đèn đỏ: vi phạm pháp luật, không phải thực hiện pháp luật.`,
        r`Người thanh niên khi nộp phạt: thực hiện nghĩa vụ bắt buộc theo quyết định xử phạt. Đó là thi hành pháp luật.`,
      ],
    },
    {
      type: "example",
      q: r`Chị N mang hồ sơ đến Uỷ ban nhân dân phường đăng kí kinh doanh hộ gia đình. Cán bộ phường kiểm tra hồ sơ hợp lệ và cấp giấy chứng nhận. Từ đó, chị N kê khai, nộp thuế đúng hạn. Mỗi việc thuộc hình thức nào?`,
      steps: [
        r`Chị N đăng kí kinh doanh: tự do kinh doanh là quyền, chị có thể làm hoặc không. Đó là sử dụng pháp luật.`,
        r`Cơ quan có thẩm quyền cấp giấy chứng nhận: căn cứ pháp luật ra quyết định làm phát sinh quyền kinh doanh của chị N. Đó là áp dụng pháp luật.`,
        r`Chị N nộp thuế: nộp thuế là nghĩa vụ bắt buộc, chị chủ động làm. Đó là thi hành pháp luật.`,
        r`Kết luận: lần lượt là sử dụng, áp dụng, thi hành pháp luật.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cá nhân, tổ chức không làm những điều pháp luật cấm là hình thức`,
      options: [r`sử dụng pháp luật.`, r`thi hành pháp luật.`, r`tuân thủ pháp luật.`, r`áp dụng pháp luật.`],
      answer: 2,
      explain: r`Tuân thủ pháp luật là không làm những điều pháp luật cấm. Sử dụng là làm điều pháp luật cho phép; thi hành là làm điều pháp luật bắt buộc; áp dụng là của cơ quan, người có thẩm quyền.`,
    },
    {
      kind: "choice",
      q: r`Bạn K, 18 tuổi, tìm hiểu về các ứng cử viên rồi đến điểm bỏ phiếu để bầu đại biểu Hội đồng nhân dân xã. Bạn K đã`,
      options: [r`sử dụng pháp luật.`, r`tuân thủ pháp luật.`, r`áp dụng pháp luật.`, r`thi hành pháp luật.`],
      answer: 0,
      steps: [
        r`Bầu cử là quyền của công dân đủ 18 tuổi.`,
        r`K tự mình dùng quyền đó; pháp luật không xử phạt người không đi bầu.`,
        r`K không phải người có thẩm quyền ra quyết định cho người khác, nên không phải áp dụng.`,
        r`Đáp án: sử dụng pháp luật.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Cửa hàng của ông P bán thuốc lá. Ông dán biển "Không bán thuốc lá cho người dưới 18 tuổi" và luôn từ chối khi học sinh hỏi mua. Ông kê khai và nộp thuế đầy đủ mỗi quý. Khi đội kiểm tra liên ngành của phường đến, Chủ tịch Uỷ ban nhân dân phường căn cứ biên bản của đoàn ra quyết định xử phạt cửa hàng bên cạnh vì bày bán pháo nổ. Ông P còn làm đơn đề nghị phường cho dùng một phần vỉa hè trước nhà để đỗ xe theo quy định của thành phố.`,
      statements: [
        {
          text: r`Ông P từ chối bán thuốc lá cho học sinh là tuân thủ pháp luật.`,
          answer: true,
          explain: r`Pháp luật cấm bán thuốc lá cho người dưới 18 tuổi. Ông P không làm điều bị cấm, đó là tuân thủ pháp luật.`,
        },
        {
          text: r`Ông P nộp thuế đầy đủ là sử dụng pháp luật.`,
          answer: false,
          explain: r`Nộp thuế là nghĩa vụ bắt buộc, không phải quyền để chọn làm hay không. Ông P chủ động làm nghĩa vụ, đó là thi hành pháp luật.`,
        },
        {
          text: r`Ông P làm đơn đề nghị được dùng vỉa hè để đỗ xe là thi hành pháp luật.`,
          answer: false,
          steps: [
            r`Pháp luật không bắt ông P phải xin dùng vỉa hè.`,
            r`Ông có quyền đề nghị theo thủ tục mà thành phố cho phép; làm hay không là tuỳ ông.`,
            r`Đó là sử dụng pháp luật, không phải thi hành. Nhận định sai.`,
          ],
        },
        {
          text: r`Chủ tịch Uỷ ban nhân dân phường ra quyết định xử phạt cửa hàng bày bán pháo nổ là áp dụng pháp luật.`,
          answer: true,
          explain: r`Chủ tịch Uỷ ban nhân dân phường là người có thẩm quyền, căn cứ pháp luật ra quyết định làm phát sinh nghĩa vụ nộp phạt của một cửa hàng cụ thể. Đó là áp dụng pháp luật.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trường hợp nào sau đây là áp dụng pháp luật?`,
      options: [
        r`Một cán bộ công an đội mũ bảo hiểm khi đi xe máy đến cơ quan.`,
        r`Một doanh nghiệp tự nguyện ủng hộ tiền cho đồng bào vùng lũ.`,
        r`Một thẩm phán không nhận quà của người nhà bị cáo.`,
        r`Chủ tịch Uỷ ban nhân dân xã ra quyết định xử phạt hộ gia đình xây nhà trái phép.`,
      ],
      answer: 3,
      steps: [
        r`Áp dụng pháp luật cần hai dấu hiệu: người có thẩm quyền, và ra quyết định làm phát sinh, thay đổi, chấm dứt quyền, nghĩa vụ của người khác.`,
        r`Cán bộ công an đội mũ bảo hiểm là thi hành; thẩm phán không nhận quà là tuân thủ; doanh nghiệp ủng hộ là việc làm tự nguyện, không phải ra quyết định cho ai.`,
        r`Chủ tịch Uỷ ban nhân dân xã có thẩm quyền và ra quyết định xử phạt một hộ gia đình cụ thể.`,
        r`Đáp án: Chủ tịch Uỷ ban nhân dân xã ra quyết định xử phạt.`,
      ],
    },
    {
      kind: "choice",
      q: r`Điểm giống nhau giữa sử dụng, thi hành và tuân thủ pháp luật là`,
      options: [
        r`đều chỉ do cơ quan nhà nước có thẩm quyền thực hiện.`,
        r`mọi cá nhân, tổ chức đều có thể là chủ thể thực hiện.`,
        r`đều là làm những việc mà pháp luật bắt buộc.`,
        r`đều là việc ra quyết định cho người khác.`,
      ],
      answer: 1,
      explain: r`Sử dụng, thi hành, tuân thủ pháp luật đều do mọi cá nhân, tổ chức thực hiện. Chỉ áp dụng pháp luật mới cần cơ quan, người có thẩm quyền. Ba hình thức này khác nhau ở loại quy định: cho phép, bắt buộc, cấm.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Anh Q, 18 tuổi, nhận được lệnh gọi khám sức khoẻ nghĩa vụ quân sự và đến khám đúng hẹn. Bạn của anh là T cũng nhận lệnh nhưng cố tình không đến. Sau đó Chủ tịch Uỷ ban nhân dân xã ra quyết định xử phạt vi phạm hành chính đối với T. Em gái anh Q, 16 tuổi, gửi ý kiến đóng góp vào dự thảo một luật trên cổng thông tin của Quốc hội.`,
      statements: [
        {
          text: r`T không đến khám là tuân thủ pháp luật vì T "không làm" một việc.`,
          answer: false,
          explain: r`Tuân thủ là không làm điều pháp luật cấm. T không làm điều pháp luật bắt buộc, đó là vi phạm pháp luật, không phải thực hiện pháp luật.`,
        },
        {
          text: r`Anh Q đến khám sức khoẻ nghĩa vụ quân sự đúng hẹn là thi hành pháp luật.`,
          answer: true,
          explain: r`Khám sức khoẻ theo lệnh gọi là nghĩa vụ bắt buộc của công dân. Anh Q chủ động làm nghĩa vụ, đó là thi hành pháp luật.`,
        },
        {
          text: r`Em gái anh Q góp ý vào dự thảo luật là sử dụng pháp luật.`,
          answer: true,
          explain: r`Góp ý dự thảo luật là quyền tham gia quản lí nhà nước và xã hội; em có thể làm hoặc không. Đó là sử dụng pháp luật.`,
        },
        {
          text: r`Chủ tịch Uỷ ban nhân dân xã ra quyết định xử phạt T là tuân thủ pháp luật.`,
          answer: false,
          explain: r`Chủ tịch Uỷ ban nhân dân xã là người có thẩm quyền, căn cứ pháp luật ra quyết định xử phạt một người cụ thể. Đó là áp dụng pháp luật, không phải tuân thủ.`,
        },
      ],
    },
  ],
};

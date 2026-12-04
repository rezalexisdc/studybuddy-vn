// GDKTPL 11, Chủ đề 9. Một số quyền tự do cơ bản của công dân: Quyền tự do ngôn luận, báo chí và tiếp cận thông tin.
const r = String.raw;

export default {
  title: "Quyền tự do ngôn luận, báo chí và tiếp cận thông tin",
  goals: [
    r`Nêu được nội dung quyền tự do ngôn luận, tự do báo chí và quyền tiếp cận thông tin của công dân.`,
    r`Chỉ ra được giới hạn của các quyền này: những điều không được nói, không được đăng, thông tin không được tiếp cận.`,
    r`Nhận xét được hành vi thực hiện đúng hoặc lợi dụng quyền tự do ngôn luận, kể cả trên mạng xã hội.`,
  ],
  blocks: [
    { type: "heading", text: "Ba quyền trong một điều Hiến pháp" },
    {
      type: "key",
      title: "Hiến pháp 2013, Điều 25",
      text: r`Công dân có quyền tự do ngôn luận, tự do báo chí, tiếp cận thông tin, hội họp, lập hội, biểu tình. Việc thực hiện các quyền này do pháp luật quy định.`,
    },
    {
      type: "table",
      table: {
        head: ["Quyền", "Nghĩa là gì", "Ví dụ"],
        rows: [
          [
            "Tự do ngôn luận",
            "Được bày tỏ ý kiến, quan điểm của mình về các vấn đề của đất nước, địa phương, cơ quan, trường học",
            "Phát biểu góp ý trong cuộc họp tổ dân phố; viết thư góp ý gửi đại biểu Quốc hội",
          ],
          [
            "Tự do báo chí",
            "Được viết bài, cung cấp thông tin cho báo chí, phản hồi thông tin trên báo chí, phát biểu ý kiến trên báo chí",
            "Gửi bài viết về một tấm gương tốt cho báo; gửi phản hồi khi báo đưa tin sai về mình",
          ],
          [
            "Tiếp cận thông tin",
            "Được đọc, xem, nghe, ghi chép, sao chép thông tin của cơ quan nhà nước; được yêu cầu cơ quan cung cấp thông tin",
            "Xem quy hoạch khu dân cư trên cổng thông tin của tỉnh; đề nghị xã cung cấp danh sách hộ được hỗ trợ",
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngôn luận có thể bằng lời nói trực tiếp (trong cuộc họp, buổi tiếp xúc cử tri) hoặc qua phương tiện (báo chí, mạng xã hội, thư góp ý). Theo Luật Báo chí 2025 (có hiệu lực từ ngày 1/7/2026), công dân được sáng tạo tác phẩm báo chí, cung cấp thông tin cho báo chí, phản hồi thông tin trên báo chí, phát biểu ý kiến về tình hình đất nước và thế giới, góp ý, phê bình, kiến nghị qua báo chí. Báo chí không bị kiểm duyệt trước khi in, phát sóng hay đăng tải.`,
    },
    { type: "heading", text: "Tự do nhưng có giới hạn" },
    {
      type: "text",
      text: r`Hiến pháp cho phép luật hạn chế quyền con người, quyền công dân trong trường hợp cần thiết vì lí do quốc phòng, an ninh quốc gia, trật tự, an toàn xã hội, đạo đức xã hội, sức khoẻ của cộng đồng. Khi thực hiện quyền của mình, công dân không được xâm phạm lợi ích của Nhà nước, quyền và lợi ích hợp pháp của người khác.`,
    },
    {
      type: "list",
      items: [
        r`Không xúc phạm danh dự, nhân phẩm, không vu khống người khác.`,
        r`Không bịa đặt, đưa tin sai sự thật gây hoang mang trong nhân dân.`,
        r`Không xuyên tạc, chống phá Nhà nước, kích động bạo lực, chia rẽ dân tộc, tôn giáo.`,
        r`Không tiết lộ bí mật nhà nước; không công khai bí mật đời sống riêng tư của người khác khi họ không đồng ý.`,
      ],
    },
    {
      type: "text",
      text: r`Những điều này áp dụng cả khi đăng bài, bình luận, chia sẻ trên mạng xã hội. Bấm "chia sẻ" một tin sai sự thật cũng là góp phần lan truyền nó. Người vi phạm, tuỳ mức độ, có thể bị xử phạt vi phạm hành chính, phải bồi thường thiệt hại hoặc bị truy cứu trách nhiệm hình sự.`,
    },
    { type: "heading", text: "Quyền tiếp cận thông tin" },
    {
      type: "text",
      text: r`Luật Tiếp cận thông tin 2026 (có hiệu lực từ ngày 1/9/2026, thay luật năm 2016) quy định: công dân được tiếp cận thông tin của cơ quan, đơn vị nhà nước, trừ thông tin không được tiếp cận; một số thông tin chỉ được tiếp cận khi có điều kiện. Có hai cách: tự xem thông tin đã được công khai (trên cổng thông tin điện tử, công báo, niêm yết tại trụ sở…) hoặc gửi yêu cầu để cơ quan cung cấp.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm thông tin", "Ví dụ"],
        rows: [
          ["Được tiếp cận", "Văn bản pháp luật, quy hoạch, ngân sách, chính sách hỗ trợ đã công khai; thông tin cơ quan nhà nước tạo ra mà luật không cấm"],
          ["Không được tiếp cận", "Thông tin thuộc bí mật nhà nước (khi chưa được giải mật); thông tin mà nếu cung cấp sẽ gây nguy hại đến lợi ích của Nhà nước, quốc phòng, an ninh, trật tự, an toàn xã hội hoặc tính mạng, sức khoẻ, tài sản của người khác"],
          ["Tiếp cận có điều kiện", "Thông tin về đời sống riêng tư, bí mật cá nhân: khi người đó đồng ý; bí mật gia đình: khi các thành viên gia đình đồng ý; bí mật kinh doanh: khi chủ sở hữu bí mật đồng ý"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Ngôn luận, báo chí: được nói, được viết, nhưng nói đúng sự thật, không xúc phạm, không gây hại cho Nhà nước và người khác. Tiếp cận thông tin: thông tin của cơ quan nhà nước là để dân biết, trừ bí mật nhà nước và thông tin gây nguy hại; chuyện riêng của người khác chỉ được biết khi họ đồng ý.`,
    },
    {
      type: "example",
      q: r`Thấy vài người trong khu phố bị sốt, chị V đăng lên mạng: "Phường X đang có dịch lạ, đã có người chết, mọi người tích trữ thực phẩm ngay!". Bài được chia sẻ hàng nghìn lần, nhiều người hoảng loạn đi mua hàng. Thực tế không có ai tử vong, cơ quan y tế xác định đó chỉ là cảm cúm thông thường. Chị V có được coi là đang thực hiện quyền tự do ngôn luận không?`,
      steps: [
        r`Chị V được quyền bày tỏ lo lắng, đặt câu hỏi, đề nghị cơ quan y tế kiểm tra. Đó là tự do ngôn luận.`,
        r`Nhưng chị V khẳng định "có dịch lạ, đã có người chết" khi không có căn cứ, và điều đó sai sự thật.`,
        r`Tự do ngôn luận có giới hạn: không được đưa tin sai sự thật gây hoang mang trong nhân dân, ảnh hưởng đến trật tự, an toàn xã hội.`,
        r`Kết luận: chị V đã vượt quá giới hạn của quyền tự do ngôn luận, vi phạm pháp luật và có thể bị xử lí tuỳ mức độ hậu quả.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tại cuộc họp tổ dân phố, ông A phát biểu đề nghị phường sửa đoạn đường ngập nước trước chợ và góp ý về cách thu phí vệ sinh chưa hợp lí. Ông A đang thực hiện quyền nào?`,
      options: [
        r`Quyền tự do báo chí.`,
        r`Quyền tự do ngôn luận.`,
        r`Quyền tiếp cận thông tin.`,
        r`Quyền khiếu nại.`,
      ],
      answer: 1,
      steps: [
        r`Ông A nói trực tiếp ý kiến của mình trong một cuộc họp.`,
        r`Ông không viết bài cho báo, không yêu cầu cung cấp thông tin, không khiếu nại một quyết định nào làm hại mình.`,
        r`Bày tỏ ý kiến, góp ý về các vấn đề chung là quyền tự do ngôn luận.`,
        r`Đáp án: quyền tự do ngôn luận.`,
      ],
    },
    {
      kind: "choice",
      q: r`Bạn X không thích một bạn cùng trường nên lập trang mạng xã hội ẩn danh, đăng ảnh bạn đó kèm lời bịa đặt rằng bạn ấy gian lận thi cử. Bạn X cho rằng mình chỉ đang "tự do ngôn luận". Nhận định nào sau đây đúng?`,
      options: [
        r`X đúng, vì Hiến pháp cho công dân quyền tự do ngôn luận.`,
        r`X đúng, vì đăng ẩn danh thì không ai phải chịu trách nhiệm.`,
        r`X sai, vì tự do ngôn luận không cho phép bịa đặt, xúc phạm danh dự, nhân phẩm của người khác.`,
        r`X sai, vì học sinh không có quyền tự do ngôn luận.`,
      ],
      answer: 2,
      steps: [
        r`X đưa ra điều bịa đặt (gian lận thi cử) về một người cụ thể, kèm ảnh, cho nhiều người xem.`,
        r`Quyền tự do ngôn luận có giới hạn: không được vu khống, xúc phạm danh dự, nhân phẩm người khác.`,
        r`Đăng ẩn danh không xoá trách nhiệm pháp lí. Học sinh vẫn có quyền tự do ngôn luận, nhưng phải dùng đúng.`,
        r`Đáp án: X sai, vì tự do ngôn luận không cho phép bịa đặt, xúc phạm người khác.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Nghe tin xã sẽ làm đường đi qua khu vườn nhà mình, ông B lên cổng thông tin điện tử của tỉnh xem bản quy hoạch đã được công khai. Sau đó ông gửi văn bản yêu cầu Uỷ ban nhân dân xã cung cấp thêm danh sách các hộ được bồi thường và mức bồi thường đã được phê duyệt. Ông B còn đề nghị được xem hồ sơ bệnh án của ông C, hàng xóm của mình, vì nghi ông C khai bệnh để được ưu tiên tái định cư, nhưng ông C không đồng ý.`,
      statements: [
        {
          text: r`Việc ông B xem bản quy hoạch đã công khai trên cổng thông tin điện tử là thực hiện quyền tiếp cận thông tin.`,
          answer: true,
          explain: r`Công dân được tự do tiếp cận thông tin mà cơ quan nhà nước đã công khai, như quy hoạch đăng trên cổng thông tin điện tử. Đó là thực hiện quyền tiếp cận thông tin.`,
        },
        {
          text: r`Công dân chỉ được xem thông tin đã công khai, không có quyền yêu cầu cơ quan nhà nước cung cấp thêm thông tin.`,
          answer: false,
          explain: r`Ngoài tự xem thông tin đã công khai, công dân còn có quyền gửi yêu cầu để cơ quan nhà nước cung cấp thông tin, trừ thông tin không được tiếp cận.`,
        },
        {
          text: r`Ông B có quyền xem hồ sơ bệnh án của ông C dù ông C không đồng ý, vì đây là việc liên quan đến lợi ích chung.`,
          answer: false,
          steps: [
            r`Hồ sơ bệnh án là thông tin về đời sống riêng tư, bí mật cá nhân của ông C.`,
            r`Theo Luật Tiếp cận thông tin, loại thông tin này chỉ được tiếp cận khi người đó đồng ý.`,
            r`Ông C không đồng ý nên ông B không được xem. Nếu nghi có sai phạm, ông B có thể đề nghị cơ quan có thẩm quyền kiểm tra. Nhận định sai.`,
          ],
        },
        {
          text: r`Nếu một tài liệu được xác định là bí mật nhà nước và chưa được giải mật thì ông B không được tiếp cận tài liệu đó.`,
          answer: true,
          explain: r`Thông tin thuộc bí mật nhà nước là thông tin công dân không được tiếp cận; khi đã được giải mật thì công dân mới được tiếp cận.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo Luật Tiếp cận thông tin, loại thông tin nào sau đây công dân không được tiếp cận?`,
      options: [
        r`Thông tin thuộc bí mật nhà nước chưa được giải mật.`,
        r`Văn bản quy phạm pháp luật đã được đăng công báo.`,
        r`Quy hoạch sử dụng đất đã được công khai.`,
        r`Chính sách hỗ trợ học sinh nghèo của tỉnh đã được công bố.`,
      ],
      answer: 0,
      explain: r`Thông tin thuộc bí mật nhà nước (khi chưa giải mật) là nhóm công dân không được tiếp cận. Ba loại còn lại là thông tin đã được công khai, ai cũng được tự do xem.`,
    },
    {
      kind: "choice",
      q: r`Một tờ báo điện tử đăng bài nói cửa hàng của anh T bán thực phẩm hết hạn. Thực tế, cơ quan quản lí thị trường đã kiểm tra và kết luận cửa hàng của anh T không vi phạm. Anh T nên làm gì để bảo vệ quyền lợi của mình theo đúng pháp luật?`,
      options: [
        r`Đăng bài trên mạng xã hội lăng mạ phóng viên viết bài.`,
        r`Rủ người thân đến trụ sở toà soạn gây sức ép.`,
        r`Im lặng chịu đựng vì báo chí được tự do đăng tin.`,
        r`Gửi phản hồi kèm kết luận kiểm tra, yêu cầu cơ quan báo chí cải chính.`,
      ],
      answer: 3,
      steps: [
        r`Tin trên báo sai sự thật và làm ảnh hưởng đến uy tín của anh T.`,
        r`Pháp luật về báo chí cho công dân quyền phản hồi thông tin trên báo chí và yêu cầu cải chính khi báo đưa tin sai.`,
        r`Lăng mạ hay gây sức ép là vi phạm pháp luật; im lặng thì không bảo vệ được quyền lợi của mình.`,
        r`Đáp án: gửi phản hồi kèm kết luận kiểm tra, yêu cầu cơ quan báo chí cải chính.`,
      ],
    },
  ],
};

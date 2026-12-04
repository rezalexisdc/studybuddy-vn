// GDKTPL 11, Chủ đề 8. Một số quyền dân chủ cơ bản của công dân: Quyền và nghĩa vụ của công dân về bầu cử và ứng cử.
const r = String.raw;

export default {
  title: "Quyền và nghĩa vụ của công dân về bầu cử và ứng cử",
  goals: [
    r`Nêu được độ tuổi bầu cử, ứng cử và bốn nguyên tắc bầu cử: phổ thông, bình đẳng, trực tiếp, bỏ phiếu kín.`,
    r`Nhận ra được các trường hợp không được ghi tên vào danh sách cử tri.`,
    r`Nhận xét được hành vi đúng, sai với quy định về bầu cử, ứng cử trong tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Bầu cử, ứng cử là gì?" },
    {
      type: "text",
      text: r`Bầu cử là việc cử tri chọn người đại diện cho mình vào cơ quan quyền lực nhà nước. Ứng cử là việc công dân tự đưa mình ra (hoặc được giới thiệu) để cử tri lựa chọn. Qua bầu cử, Nhân dân trao quyền lực cho Quốc hội và Hội đồng nhân dân.`,
    },
    {
      type: "key",
      title: "Độ tuổi (Hiến pháp 2013)",
      text: r`Công dân đủ 18 tuổi trở lên có quyền bầu cử. Công dân đủ 21 tuổi trở lên có quyền ứng cử vào Quốc hội, Hội đồng nhân dân. Tuổi được tính đến ngày bầu cử.`,
    },
    {
      type: "text",
      text: r`Luật cụ thể là Luật Bầu cử đại biểu Quốc hội và đại biểu Hội đồng nhân dân 2015, được sửa đổi, bổ sung năm 2025. Từ ngày 1/7/2025, nước ta chỉ còn hai cấp chính quyền địa phương, nên cử tri bầu đại biểu Quốc hội, đại biểu Hội đồng nhân dân cấp tỉnh và đại biểu Hội đồng nhân dân cấp xã. Không còn bầu Hội đồng nhân dân cấp huyện. Cuộc bầu cử đại biểu Quốc hội khoá XVI và Hội đồng nhân dân nhiệm kì 2026 - 2031 diễn ra ngày 15/3/2026.`,
    },
    { type: "heading", text: "Bốn nguyên tắc bầu cử" },
    {
      type: "table",
      table: {
        head: ["Nguyên tắc", "Nghĩa là gì", "Ví dụ vi phạm"],
        rows: [
          [
            "Phổ thông",
            "Mọi công dân đủ 18 tuổi đều được bầu cử, không phân biệt dân tộc, giới tính, tôn giáo, trình độ, nghề nghiệp, thời gian cư trú (trừ trường hợp pháp luật quy định)",
            "Không ghi tên một người vào danh sách cử tri vì người đó không biết chữ",
          ],
          [
            "Bình đẳng",
            "Mỗi cử tri có một phiếu bầu cho mỗi loại đại biểu; lá phiếu của mọi người có giá trị như nhau",
            "Phát cho một cán bộ hai phiếu bầu đại biểu Quốc hội",
          ],
          [
            "Trực tiếp",
            "Cử tri tự mình đi bầu và tự bỏ phiếu vào hòm phiếu; không được bầu thay, không bầu qua thư",
            "Bố cầm thẻ cử tri của cả nhà đi bầu hộ",
          ],
          [
            "Bỏ phiếu kín",
            "Cử tri tự viết phiếu ở nơi viết phiếu riêng; không ai được xem hay biết cử tri bầu ai",
            "Đứng sau xem người khác gạch phiếu",
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Một số trường hợp đặc biệt vẫn đúng nguyên tắc: cử tri không tự viết được phiếu (ví dụ không biết chữ) thì nhờ người khác viết hộ nhưng phải tự mình bỏ phiếu, người viết hộ phải giữ bí mật; cử tri vì khuyết tật không tự bỏ phiếu được thì nhờ người khác bỏ vào hòm phiếu; cử tri ốm đau, già yếu, khuyết tật không đến được phòng bỏ phiếu thì Tổ bầu cử mang hòm phiếu phụ và phiếu bầu đến chỗ ở của họ.`,
    },
    { type: "heading", text: "Ai không được ghi tên vào danh sách cử tri?" },
    {
      type: "list",
      items: [
        r`Người đang bị tước quyền bầu cử theo bản án, quyết định của Toà án đã có hiệu lực pháp luật.`,
        r`Người bị kết án tử hình đang trong thời gian chờ thi hành án.`,
        r`Người đang phải chấp hành hình phạt tù mà không được hưởng án treo.`,
        r`Người mất năng lực hành vi dân sự.`,
      ],
    },
    {
      type: "key",
      title: "Vẫn được bầu cử",
      text: r`Người đang bị tạm giam, tạm giữ (chưa bị kết án) vẫn được ghi tên vào danh sách cử tri. Người bị phạt tù nhưng được hưởng án treo vẫn có quyền bầu cử, trừ khi bị Toà án tước quyền bầu cử.`,
    },
    { type: "heading", text: "Quyền ứng cử" },
    {
      type: "text",
      text: r`Công dân đủ 21 tuổi, có đủ tiêu chuẩn của đại biểu (trung thành với Tổ quốc và Hiến pháp, có phẩm chất đạo đức, có năng lực, gắn bó với Nhân dân...), có thể tự ứng cử hoặc được cơ quan, tổ chức giới thiệu ứng cử. Một số người không được ứng cử, chẳng hạn người đang bị khởi tố bị can, người đã bị kết án mà chưa được xoá án tích.`,
    },
    { type: "heading", text: "Trách nhiệm của công dân" },
    {
      type: "list",
      items: [
        r`Tìm hiểu về người ứng cử, đi bầu đầy đủ, tự mình lựa chọn người xứng đáng.`,
        r`Tuân theo nội quy phòng bỏ phiếu; không bầu hộ, không xem phiếu của người khác.`,
        r`Không mua chuộc, ép buộc, lừa dối cử tri; không khai man hồ sơ ứng cử.`,
      ],
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`18 tuổi là tuổi bầu cử; 21 tuổi là tuổi ứng cử. Đề hay đảo hai mốc này.`,
        r`Nhờ viết hộ phiếu (khi không tự viết được) khác với nhờ bầu thay. Người được viết hộ vẫn phải tự bỏ phiếu, trừ người khuyết tật không tự bỏ phiếu được.`,
        r`Xem người khác viết phiếu là vi phạm nguyên tắc bỏ phiếu kín. Cầm phiếu đi bầu hộ là vi phạm nguyên tắc trực tiếp.`,
        r`Đang bị tạm giam không mất quyền bầu cử. Chỉ bốn trường hợp ở trên mới không được ghi tên vào danh sách cử tri.`,
      ],
    },
    {
      type: "example",
      q: r`Trong ngày bầu cử, anh P đến phòng bỏ phiếu với thẻ cử tri của mình và của em gái (đang đi học xa nhà, không về được). Anh đề nghị được bỏ phiếu thay em. Tổ bầu cử từ chối. Tổ bầu cử làm đúng hay sai?`,
      steps: [
        r`Anh P muốn bỏ phiếu thay em gái. Em gái không ốm đau, không khuyết tật, chỉ là ở xa.`,
        r`Theo nguyên tắc bầu cử trực tiếp, cử tri phải tự mình bỏ phiếu, không được nhờ người khác bầu thay.`,
        r`Em gái anh P có thể làm thủ tục theo luật để được bỏ phiếu ở nơi em đang học, nhưng không thể nhờ anh bầu hộ.`,
        r`Kết luận: Tổ bầu cử làm đúng. Nếu cho anh P bầu thay, nguyên tắc trực tiếp và bình đẳng đều bị vi phạm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, công dân đủ bao nhiêu tuổi trở lên có quyền ứng cử vào Quốc hội, Hội đồng nhân dân?`,
      options: [r`18 tuổi.`, r`19 tuổi.`, r`20 tuổi.`, r`21 tuổi.`],
      answer: 3,
      explain: r`Hiến pháp 2013 quy định công dân đủ 18 tuổi trở lên có quyền bầu cử và đủ 21 tuổi trở lên có quyền ứng cử vào Quốc hội, Hội đồng nhân dân.`,
    },
    {
      kind: "choice",
      q: r`Bà N, 82 tuổi, bị ốm nằm ở nhà nên không thể đến phòng bỏ phiếu. Con trai bà đề nghị Tổ bầu cử cho anh bỏ phiếu thay mẹ. Theo quy định của pháp luật, Tổ bầu cử cần làm gì?`,
      options: [
        r`Cho con trai bỏ phiếu thay vì là người thân trong gia đình.`,
        r`Mang hòm phiếu phụ và phiếu bầu đến chỗ ở để bà N tự bầu.`,
        r`Xoá tên bà N khỏi danh sách cử tri vì bà không đến được.`,
        r`Cho bà N gửi phiếu bầu qua đường bưu điện.`,
      ],
      answer: 1,
      steps: [
        r`Bà N là cử tri nhưng vì ốm, già yếu nên không đến được phòng bỏ phiếu.`,
        r`Nguyên tắc trực tiếp không cho phép bầu thay hay bầu qua thư.`,
        r`Luật Bầu cử quy định: cử tri ốm đau, già yếu, khuyết tật không đến được phòng bỏ phiếu thì Tổ bầu cử mang hòm phiếu phụ và phiếu bầu đến chỗ ở của họ.`,
        r`Đáp án: mang hòm phiếu phụ và phiếu bầu đến chỗ ở để bà N tự bầu.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tại phòng bỏ phiếu, anh G đứng sát sau lưng vợ khi chị đang viết phiếu, nhìn vào phiếu và bảo chị gạch tên người mà anh không thích. Hành vi của anh G vi phạm nguyên tắc bầu cử nào?`,
      options: [r`Phổ thông.`, r`Bình đẳng.`, r`Bỏ phiếu kín.`, r`Tập trung dân chủ.`],
      answer: 2,
      steps: [
        r`Anh G nhìn vào phiếu khi vợ đang viết và can thiệp vào lựa chọn của vợ.`,
        r`Nguyên tắc bỏ phiếu kín: cử tri viết phiếu ở nơi riêng, không ai được xem hay biết cử tri bầu ai.`,
        r`Tập trung dân chủ là nguyên tắc tổ chức bộ máy nhà nước, không phải nguyên tắc bầu cử. Tình huống không nói đến việc ai bị loại khỏi danh sách hay có thêm phiếu.`,
        r`Đáp án: bỏ phiếu kín.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Gia đình ông H có bốn người ở cùng một khu vực bỏ phiếu. Con gái L vừa tròn 18 tuổi một tuần trước ngày bầu cử. Con trai M, 20 tuổi, muốn tự ứng cử đại biểu Hội đồng nhân dân xã. Bà nội 75 tuổi không biết chữ, nhờ L viết hộ phiếu theo ý bà rồi tự tay bỏ phiếu vào hòm. Sáng ngày bầu cử, ông H nói: "Cả nhà đưa thẻ cử tri đây, bố đi bầu hộ cho nhanh".`,
      statements: [
        {
          text: r`M đã đủ tuổi để tự ứng cử đại biểu Hội đồng nhân dân xã.`,
          answer: false,
          explain: r`Tuổi ứng cử là đủ 21 tuổi trở lên. M mới 20 tuổi nên chưa có quyền ứng cử.`,
        },
        {
          text: r`L có quyền bầu cử trong cuộc bầu cử này.`,
          answer: true,
          explain: r`Tuổi bầu cử tính đến ngày bầu cử. L đã đủ 18 tuổi trước ngày bầu cử một tuần nên có quyền bầu cử.`,
        },
        {
          text: r`Bà nội nhờ L viết hộ phiếu theo ý bà rồi tự mình bỏ phiếu là đúng quy định.`,
          answer: true,
          explain: r`Cử tri không tự viết được phiếu thì được nhờ người khác viết hộ nhưng phải tự mình bỏ phiếu; người viết hộ phải giữ bí mật. Bà nội làm đúng như vậy.`,
        },
        {
          text: r`Ông H đi bầu hộ cả nhà không vi phạm pháp luật vì đều là người thân trong gia đình.`,
          answer: false,
          steps: [
            r`Ông H định cầm thẻ cử tri của cả nhà để bầu thay.`,
            r`Nguyên tắc trực tiếp: mỗi cử tri tự mình đi bầu, không ai được bầu thay, dù là người thân.`,
            r`Bầu hộ còn khiến một người có nhiều phiếu, trái với nguyên tắc bình đẳng. Nhận định sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo Luật Bầu cử đại biểu Quốc hội và đại biểu Hội đồng nhân dân, trường hợp nào sau đây không được ghi tên vào danh sách cử tri?`,
      options: [
        r`Người đang chấp hành hình phạt tù mà không được hưởng án treo.`,
        r`Người đang bị tạm giam để điều tra.`,
        r`Người bị phạt tù nhưng được hưởng án treo và không bị tước quyền bầu cử.`,
        r`Sinh viên 19 tuổi đang ở trọ để học đại học xa nhà.`,
      ],
      answer: 0,
      explain: r`Người đang chấp hành hình phạt tù mà không được hưởng án treo không được ghi tên vào danh sách cử tri. Người bị tạm giam chưa bị kết án nên vẫn được ghi tên; người hưởng án treo vẫn có quyền bầu cử nếu không bị tước quyền; sinh viên ở trọ được ghi tên ở nơi đăng kí thường trú hoặc tạm trú.`,
    },
  ],
};

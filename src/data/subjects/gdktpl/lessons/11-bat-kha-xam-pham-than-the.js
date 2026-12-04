// GDKTPL 11, Chủ đề 9. Một số quyền tự do cơ bản của công dân: Quyền bất khả xâm phạm về thân thể, được bảo hộ về tính mạng, sức khoẻ, danh dự, nhân phẩm.
const r = String.raw;

export default {
  title: "Quyền bất khả xâm phạm về thân thể, được bảo hộ về tính mạng, sức khoẻ, danh dự, nhân phẩm",
  goals: [
    r`Nêu được nội dung quyền bất khả xâm phạm về thân thể và quyền được pháp luật bảo hộ về tính mạng, sức khoẻ, danh dự, nhân phẩm.`,
    r`Phân biệt được các trường hợp bắt người đúng pháp luật: ai được bắt, khi nào cần Viện kiểm sát phê chuẩn.`,
    r`Nhận xét được hành vi tự ý bắt, giữ người, đánh người, xúc phạm danh dự, nhân phẩm của người khác.`,
  ],
  blocks: [
    { type: "heading", text: "Hiến pháp nói gì?" },
    {
      type: "text",
      text: r`Hiến pháp 2013 quy định: mọi người có quyền sống, tính mạng con người được pháp luật bảo hộ (Điều 19). Mọi người có quyền bất khả xâm phạm về thân thể, được pháp luật bảo hộ về sức khoẻ, danh dự và nhân phẩm; không bị tra tấn, bạo lực, truy bức, nhục hình hay bất kì hình thức đối xử nào khác xâm phạm thân thể, sức khoẻ, xúc phạm danh dự, nhân phẩm (Điều 20).`,
    },
    {
      type: "key",
      title: "Quy tắc vàng về bắt người (Hiến pháp, Điều 20)",
      text: r`Không ai bị bắt nếu không có quyết định của Toà án nhân dân, quyết định hoặc phê chuẩn của Viện kiểm sát nhân dân, trừ trường hợp phạm tội quả tang. Việc bắt, giam, giữ người do luật định.`,
    },
    {
      type: "text",
      text: r`"Bất khả xâm phạm về thân thể" nghĩa là không ai được tự ý bắt, giam, giữ người khác. Chỉ cơ quan, người có thẩm quyền mới được bắt người, và phải làm đúng căn cứ, đúng thủ tục mà Bộ luật Tố tụng hình sự quy định.`,
    },
    { type: "heading", text: "Các trường hợp bắt người theo Bộ luật Tố tụng hình sự" },
    {
      type: "table",
      table: {
        head: ["Trường hợp", "Khi nào", "Ai được bắt, thủ tục"],
        rows: [
          [
            "Bắt người phạm tội quả tang",
            "Người đang thực hiện tội phạm, hoặc ngay sau khi thực hiện thì bị phát hiện hay bị đuổi bắt",
            "Bất kì người nào cũng có quyền bắt, rồi giải ngay đến cơ quan Công an, Viện kiểm sát hoặc Uỷ ban nhân dân nơi gần nhất. Không cần lệnh.",
          ],
          [
            "Bắt người đang bị truy nã",
            "Người đã có quyết định truy nã của cơ quan có thẩm quyền",
            "Bất kì người nào cũng có quyền bắt, rồi giải ngay đến cơ quan Công an, Viện kiểm sát hoặc Uỷ ban nhân dân nơi gần nhất.",
          ],
          [
            "Bắt người bị giữ trong trường hợp khẩn cấp",
            "Ví dụ: có căn cứ cho thấy người đó đang chuẩn bị phạm tội rất nghiêm trọng hoặc đặc biệt nghiêm trọng; người bị hại hay người có mặt chính mắt nhìn thấy và xác nhận đúng là người đã phạm tội, cần ngăn người đó bỏ trốn",
            "Người có thẩm quyền (như Thủ trưởng, Phó Thủ trưởng Cơ quan điều tra) ra lệnh giữ người. Lệnh bắt người bị giữ phải gửi ngay cho Viện kiểm sát để xét phê chuẩn; Viện kiểm sát không phê chuẩn thì phải trả tự do ngay.",
          ],
          [
            "Bắt bị can, bị cáo để tạm giam",
            "Người đã bị khởi tố (bị can) hoặc đã bị đưa ra xét xử (bị cáo), khi cần tạm giam họ",
            "Lệnh, quyết định của Viện trưởng, Phó Viện trưởng Viện kiểm sát; Chánh án, Phó Chánh án Toà án, Hội đồng xét xử; hoặc Thủ trưởng, Phó Thủ trưởng Cơ quan điều tra. Lệnh của Cơ quan điều tra phải được Viện kiểm sát phê chuẩn trước khi thi hành.",
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Luật còn có trường hợp bắt người bị yêu cầu dẫn độ (theo yêu cầu của nước ngoài, theo điều ước quốc tế), ít gặp trong đề thi. Khi bắt theo lệnh, người thi hành phải đọc lệnh, giải thích lệnh, quyền và nghĩa vụ của người bị bắt, và lập biên bản.`,
    },
    {
      type: "key",
      title: "Mẹo nhớ",
      text: r`Quả tang và truy nã: ai cũng được bắt, không cần lệnh, nhưng phải giải ngay đến Công an, Viện kiểm sát hoặc Uỷ ban nhân dân gần nhất. Khẩn cấp và tạm giam: chỉ người có thẩm quyền, và Viện kiểm sát kiểm soát (phê chuẩn) việc bắt của Cơ quan điều tra.`,
    },
    { type: "heading", text: "Được bảo hộ về tính mạng, sức khoẻ, danh dự, nhân phẩm" },
    {
      type: "list",
      items: [
        r`Tính mạng, sức khoẻ: không ai được giết người, đánh người, gây thương tích, đe doạ giết người hay hành hạ người khác.`,
        r`Danh dự, nhân phẩm: không ai được bịa đặt, tung tin xấu, lăng mạ, chửi bới, hạ nhục người khác, kể cả trên mạng xã hội.`,
        r`Cán bộ có thẩm quyền khi điều tra, bắt, giữ người cũng không được dùng nhục hình, bức cung, xúc phạm người bị bắt.`,
      ],
    },
    {
      type: "text",
      text: r`Người vi phạm, tuỳ mức độ, có thể bị xử phạt vi phạm hành chính, phải bồi thường thiệt hại theo Bộ luật Dân sự, hoặc bị truy cứu trách nhiệm hình sự về các tội như cố ý gây thương tích, làm nhục người khác, vu khống, bắt, giữ hoặc giam người trái pháp luật.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Nghi ngờ ai đó lấy đồ của mình không cho phép mình tự trói, nhốt hay "thẩm vấn" người đó. Hãy báo công an.`,
        r`Người dân được bắt người phạm tội quả tang, nhưng không được giữ lại để tự xử, đánh đập hay bắt đền. Phải giải ngay đến cơ quan có thẩm quyền.`,
        r`Đăng ảnh, clip kèm lời lẽ chế giễu, bịa đặt về người khác lên mạng là xâm phạm danh dự, nhân phẩm, dù "chỉ là đùa".`,
      ],
    },
    {
      type: "example",
      q: r`Tối thứ bảy, anh P đang đi bộ thì một thanh niên giật điện thoại của chị L rồi bỏ chạy. Anh P cùng hai người đi đường đuổi theo, giữ được thanh niên đó. Một người đề nghị trói lại, đánh cho "nhớ đời". Anh P không đồng ý, gọi điện báo và đưa thanh niên đến trụ sở Công an phường gần nhất. Việc làm của anh P có đúng pháp luật không?`,
      steps: [
        r`Thanh niên vừa giật điện thoại thì bị phát hiện và bị đuổi bắt ngay. Đây là phạm tội quả tang.`,
        r`Bộ luật Tố tụng hình sự: với người phạm tội quả tang, bất kì người nào cũng có quyền bắt và giải ngay đến cơ quan Công an, Viện kiểm sát hoặc Uỷ ban nhân dân nơi gần nhất.`,
        r`Anh P bắt người rồi giải ngay đến Công an phường: đúng quyền, đúng thủ tục.`,
        r`Nếu trói và đánh người bị bắt thì lại xâm phạm thân thể, sức khoẻ của họ. Anh P từ chối là đúng.`,
        r`Kết luận: anh P hành động đúng pháp luật, không vi phạm quyền bất khả xâm phạm về thân thể của thanh niên kia.`,
      ],
    },
    {
      type: "example",
      q: r`Bà G bán tạp hoá, nghi bé V (12 tuổi) lấy trộm một gói bánh. Bà giữ V lại trong kho hai tiếng, bắt V đứng úp mặt vào tường, chụp ảnh V đăng lên nhóm chat của khu phố với dòng chữ "đứa ăn cắp". Bà G vi phạm những quyền nào của V?`,
      steps: [
        r`Bà G không có thẩm quyền, cũng không có lệnh hay quyết định nào, nhưng đã tự ý giữ V trong kho.`,
        r`Hiến pháp: mọi người có quyền bất khả xâm phạm về thân thể; việc bắt, giam, giữ người do luật định. Bà G đã giữ người trái pháp luật.`,
        r`Bắt V úp mặt vào tường, đăng ảnh kèm chữ "đứa ăn cắp" khi chưa có kết luận nào là hạ nhục, bêu riếu V.`,
        r`Kết luận: bà G vi phạm quyền bất khả xâm phạm về thân thể và quyền được bảo hộ về danh dự, nhân phẩm của V. Nếu nghi ngờ, bà phải báo cơ quan có thẩm quyền.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo Hiến pháp 2013, trừ trường hợp phạm tội quả tang, không ai bị bắt nếu không có`,
      options: [
        r`quyết định của Toà án nhân dân, quyết định hoặc phê chuẩn của Viện kiểm sát nhân dân.`,
        r`ý kiến đồng ý của Uỷ ban nhân dân cấp xã nơi người đó cư trú.`,
        r`đơn tố cáo của người bị hại gửi cơ quan công an.`,
        r`sự đồng ý của gia đình người bị bắt.`,
      ],
      answer: 0,
      explain: r`Điều 20 Hiến pháp 2013: không ai bị bắt nếu không có quyết định của Toà án nhân dân, quyết định hoặc phê chuẩn của Viện kiểm sát nhân dân, trừ trường hợp phạm tội quả tang. Uỷ ban nhân dân, đơn tố cáo hay gia đình đều không phải là căn cứ để bắt người.`,
    },
    {
      kind: "choice",
      q: r`Đang uống nước ở quán, ông Q nhận ra một người đàn ông có ảnh trong thông báo truy nã dán ở trụ sở Uỷ ban nhân dân xã. Ông Q cùng chủ quán khống chế người này rồi giải ngay đến Công an xã. Nhận định nào sau đây là đúng?`,
      options: [
        r`Ông Q vi phạm pháp luật vì chỉ công an mới được bắt người.`,
        r`Ông Q chỉ được bắt nếu có lệnh của Viện kiểm sát.`,
        r`Ông Q làm đúng, vì bất kì người nào cũng có quyền bắt người đang bị truy nã và giải ngay đến cơ quan có thẩm quyền.`,
        r`Ông Q phải giữ người đó tại nhà mình chờ công an đến lấy lời khai.`,
      ],
      answer: 2,
      steps: [
        r`Người đàn ông đang có quyết định truy nã.`,
        r`Bộ luật Tố tụng hình sự: bất kì người nào cũng có quyền bắt người đang bị truy nã và giải ngay đến cơ quan Công an, Viện kiểm sát hoặc Uỷ ban nhân dân nơi gần nhất.`,
        r`Ông Q bắt rồi giải ngay đến Công an xã, không cần lệnh, không giữ lại ở nhà.`,
        r`Đáp án: ông Q làm đúng pháp luật.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Quỹ lớp 11A bị mất 300 nghìn đồng. Nghi bạn M lấy, nhóm bạn H, K, N giữ M trong phòng kho của trường suốt giờ ra chơi, không cho M về lớp, bắt M lộn hết túi ra. N quay video cảnh M khóc rồi đăng lên mạng xã hội kèm lời chế giễu. Sau đó, cô giáo chủ nhiệm tìm thấy số tiền bị kẹp trong sổ ghi chép của lớp trưởng.`,
      statements: [
        {
          text: r`Nhóm bạn được quyền giữ M lại vì có lí do nghi ngờ M lấy tiền.`,
          answer: false,
          steps: [
            r`Nhóm H, K, N là học sinh, không có thẩm quyền, không có lệnh hay quyết định nào.`,
            r`Nghi ngờ không phải là căn cứ để một người tự ý giữ người khác. Việc bắt, giam, giữ người do luật định.`,
            r`Nhận định sai.`,
          ],
        },
        {
          text: r`Việc giữ M trong phòng kho đã xâm phạm quyền bất khả xâm phạm về thân thể của M.`,
          answer: true,
          explain: r`M bị giữ lại, không được tự do đi lại khi không có bất kì căn cứ pháp luật nào. Đó là xâm phạm quyền bất khả xâm phạm về thân thể.`,
        },
        {
          text: r`Việc N đăng video kèm lời chế giễu đã xâm phạm danh dự, nhân phẩm của M.`,
          answer: true,
          explain: r`Đăng hình ảnh M đang khóc kèm lời chế giễu, ngầm cho M là kẻ trộm, làm M bị bêu riếu trước nhiều người. Đó là xâm phạm danh dự, nhân phẩm, được pháp luật bảo hộ cả trên mạng xã hội.`,
        },
        {
          text: r`M chưa đủ 18 tuổi nên chưa được pháp luật bảo hộ về danh dự, nhân phẩm.`,
          answer: false,
          explain: r`Hiến pháp ghi "mọi người" được pháp luật bảo hộ về sức khoẻ, danh dự và nhân phẩm, không phân biệt tuổi. Trẻ em, người chưa thành niên còn được bảo vệ đặc biệt hơn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo Bộ luật Tố tụng hình sự, lệnh bắt bị can để tạm giam do Thủ trưởng Cơ quan điều tra ban hành`,
      options: [
        r`được thi hành ngay, không cần cơ quan nào kiểm tra.`,
        r`phải được Uỷ ban nhân dân cấp tỉnh đồng ý.`,
        r`chỉ cần gia đình bị can kí xác nhận.`,
        r`phải được Viện kiểm sát cùng cấp phê chuẩn trước khi thi hành.`,
      ],
      answer: 3,
      explain: r`Cơ quan điều tra được ra lệnh bắt bị can để tạm giam, nhưng lệnh đó phải được Viện kiểm sát cùng cấp phê chuẩn trước khi thi hành. Đây là cách thực hiện quy định của Hiến pháp: không ai bị bắt nếu không có quyết định của Toà án, quyết định hoặc phê chuẩn của Viện kiểm sát.`,
    },
    {
      kind: "choice",
      q: r`Chị T bực mình vì hàng xóm là anh S để xe chắn cổng. Chị viết bài trên mạng xã hội, bịa đặt rằng anh S "chuyên buôn hàng cấm, từng đi tù", kèm ảnh và địa chỉ nhà anh S. Hành vi của chị T xâm phạm quyền nào của anh S?`,
      options: [
        r`Quyền bất khả xâm phạm về chỗ ở.`,
        r`Quyền được pháp luật bảo hộ về danh dự, nhân phẩm.`,
        r`Quyền bất khả xâm phạm về thân thể.`,
        r`Quyền tự do kinh doanh.`,
      ],
      answer: 1,
      steps: [
        r`Chị T không bắt giữ, không vào nhà anh S, cũng không ngăn anh kinh doanh.`,
        r`Chị bịa đặt chuyện sai sự thật, xấu về anh S rồi phát tán cho nhiều người biết.`,
        r`Bịa đặt, loan truyền điều sai sự thật làm hạ thấp uy tín người khác là xâm phạm danh dự, nhân phẩm; nặng có thể bị truy cứu về tội vu khống.`,
        r`Đáp án: quyền được pháp luật bảo hộ về danh dự, nhân phẩm.`,
      ],
    },
  ],
};

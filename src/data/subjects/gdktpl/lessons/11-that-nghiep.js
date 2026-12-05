// GDKTPL 11, Lạm phát, thất nghiệp: Thất nghiệp.
const r = String.raw;

export default {
  title: "Thất nghiệp",
  goals: [
    r`Nêu được khái niệm, nguyên nhân và các loại hình thất nghiệp.`,
    r`Nhận diện được loại thất nghiệp trong tình huống cụ thể và hậu quả của thất nghiệp.`,
    r`Nhận xét được vai trò của Nhà nước, doanh nghiệp và người lao động trong việc kiểm soát, kiềm chế thất nghiệp.`,
  ],
  blocks: [
    { type: "heading", text: "Thất nghiệp là gì?" },
    {
      type: "key",
      title: "Thất nghiệp",
      text: r`Thất nghiệp là tình trạng người lao động mong muốn có việc làm nhưng chưa tìm được việc làm.`,
    },
    {
      type: "text",
      text: r`Người thất nghiệp phải có hai điều: đang trong độ tuổi lao động, có khả năng lao động, và đang muốn đi làm, tìm việc. Một học sinh đang đi học, một người đã nghỉ hưu, hay một người không có nhu cầu làm việc thì không tính là thất nghiệp.`,
    },
    { type: "heading", text: "Nguyên nhân" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Nguyên nhân cụ thể"],
        rows: [
          [r`Chủ quan (từ phía người lao động)`, r`Thiếu kĩ năng, trình độ chuyên môn không đáp ứng yêu cầu; vi phạm kỉ luật lao động nên bị cho thôi việc; tự ý nghỉ việc vì không hài lòng với công việc, tiền lương`],
          [r`Khách quan (từ bên ngoài)`, r`Kinh tế suy thoái, doanh nghiệp thu hẹp sản xuất; mất cân đối giữa cung và cầu lao động; chuyển đổi cơ cấu kinh tế, đổi mới công nghệ khiến một số nghề không còn cần nhiều người`],
        ],
      },
    },
    { type: "heading", text: "Các loại hình thất nghiệp" },
    {
      type: "text",
      text: r`Căn cứ vào tính chất, có thất nghiệp tự nguyện (người lao động tự không muốn làm việc ở mức lương, điều kiện hiện có) và thất nghiệp không tự nguyện (muốn làm ở mức lương hiện hành nhưng không được nhận vào làm).`,
    },
    { type: "text", text: r`Căn cứ vào nguồn gốc, có ba loại:` },
    {
      type: "table",
      table: {
        head: ["Loại", "Xảy ra khi", "Ví dụ"],
        rows: [
          [r`Thất nghiệp tạm thời (cọ xát)`, r`Người lao động đang chuyển từ việc này sang việc khác, từ nơi này sang nơi khác, hoặc mới tốt nghiệp đang tìm việc`, r`Kĩ sư nghỉ việc ở Hà Nội, về quê tìm việc mới`],
          [r`Thất nghiệp cơ cấu`, r`Cơ cấu kinh tế, công nghệ thay đổi; kĩ năng của người lao động không khớp với việc làm đang cần`, r`Nhà máy dùng rô-bốt, công nhân không biết vận hành máy mới bị mất việc`],
          [r`Thất nghiệp chu kì`, r`Nền kinh tế suy thoái, doanh nghiệp thu hẹp sản xuất, cắt giảm lao động hàng loạt`, r`Khủng hoảng kinh tế, đơn hàng xuất khẩu giảm, hàng nghìn công nhân bị cho nghỉ`],
        ],
      },
    },
    {
      type: "key",
      title: "Mẹo phân biệt",
      text: r`Hỏi "người này đang chuyển việc hay mới tìm việc?" là tạm thời. Hỏi "kĩ năng có hợp với việc mới không?" là cơ cấu. Hỏi "cả nền kinh tế có đang suy thoái không?" là chu kì.`,
    },
    { type: "heading", text: "Hậu quả của thất nghiệp" },
    {
      type: "list",
      items: [
        r`Với người lao động: mất thu nhập, đời sống gia đình khó khăn; dễ chán nản, căng thẳng; kĩ năng bị mai một.`,
        r`Với nền kinh tế: lãng phí nguồn lao động, sản lượng giảm, tăng trưởng chậm lại; thu ngân sách giảm trong khi chi trợ cấp tăng.`,
        r`Với xã hội: tệ nạn xã hội, tội phạm có thể gia tăng; trật tự, an toàn xã hội bị ảnh hưởng.`,
      ],
    },
    { type: "heading", text: "Kiểm soát, kiềm chế thất nghiệp" },
    {
      type: "list",
      items: [
        r`Nhà nước: thúc đẩy tăng trưởng kinh tế để tạo việc làm; hỗ trợ vay vốn tạo việc làm; phát triển đào tạo nghề, dịch vụ việc làm, thông tin thị trường lao động; thực hiện bảo hiểm thất nghiệp theo Luật Việc làm 2025 (trợ cấp thất nghiệp, tư vấn, giới thiệu việc làm, hỗ trợ học nghề).`,
        r`Doanh nghiệp: mở rộng sản xuất, tạo thêm việc làm; đào tạo lại người lao động khi đổi mới công nghệ.`,
        r`Người lao động: chủ động học tập, nâng cao trình độ và kĩ năng; tuân thủ kỉ luật lao động; chủ động tìm kiếm thông tin, tự tạo việc làm.`,
      ],
    },
    {
      type: "example",
      q: r`Ngân hàng H chuyển phần lớn giao dịch sang ứng dụng trên điện thoại, nên cần ít giao dịch viên tại quầy mà cần thêm nhiều chuyên viên công nghệ thông tin. Chị L, giao dịch viên 15 năm, bị cho thôi việc vì không có chuyên môn công nghệ thông tin. Hiện chị đang tìm việc. Chị L thuộc loại thất nghiệp nào? Chị nên làm gì?`,
      steps: [
        r`Chị L muốn đi làm và đang tìm việc nhưng chưa tìm được, nên chị đang thất nghiệp.`,
        r`Chị mất việc không phải do tự ý nghỉ, nên là thất nghiệp không tự nguyện.`,
        r`Nguồn gốc: ngân hàng đổi mới công nghệ, cần kĩ năng khác, kĩ năng cũ của chị L không còn phù hợp. Tình huống không nói đến suy thoái kinh tế.`,
        r`Kết luận: chị L bị thất nghiệp cơ cấu. Chị nên học thêm kĩ năng mới, tìm đến trung tâm dịch vụ việc làm để được tư vấn, giới thiệu việc làm và hỗ trợ học nghề.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chị T tự xin nghỉ việc ở một công ty trong thành phố để về quê làm việc cho gần nhà. Trong lúc chờ kết quả phỏng vấn ở một công ty mới tại quê, chị T thuộc loại thất nghiệp nào?`,
      options: [
        r`Thất nghiệp cơ cấu.`,
        r`Thất nghiệp chu kì.`,
        r`Thất nghiệp không tự nguyện.`,
        r`Thất nghiệp tạm thời.`,
      ],
      answer: 3,
      steps: [
        r`Chị T tự xin nghỉ, nên đây là thất nghiệp tự nguyện, không phải không tự nguyện.`,
        r`Chị đang trong quá trình chuyển từ việc này sang việc khác, từ nơi này sang nơi khác.`,
        r`Tình huống không nói đến việc kĩ năng không phù hợp hay kinh tế suy thoái.`,
        r`Đáp án: thất nghiệp tạm thời.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một nhà máy may lắp đặt dây chuyền cắt, may tự động. Nhiều công nhân không biết vận hành máy mới nên bị cho thôi việc, dù các ngành khác của nền kinh tế vẫn tăng trưởng tốt. Những công nhân này rơi vào loại thất nghiệp nào?`,
      options: [r`Thất nghiệp cơ cấu.`, r`Thất nghiệp tạm thời.`, r`Thất nghiệp chu kì.`, r`Thất nghiệp tự nguyện.`],
      answer: 0,
      steps: [
        r`Nguyên nhân mất việc: nhà máy đổi mới công nghệ, kĩ năng của công nhân không còn phù hợp.`,
        r`Nền kinh tế vẫn tăng trưởng tốt, nên không phải thất nghiệp chu kì.`,
        r`Công nhân bị cho thôi việc, không tự nghỉ, nên không phải tự nguyện; họ cũng không đang chuyển việc theo ý mình.`,
        r`Đáp án: thất nghiệp cơ cấu.`,
      ],
    },
    {
      kind: "choice",
      q: r`Thất nghiệp là tình trạng`,
      options: [
        r`người lao động không muốn làm việc.`,
        r`người đã nghỉ hưu không còn đi làm.`,
        r`người lao động mong muốn có việc làm nhưng chưa tìm được việc làm.`,
        r`học sinh, sinh viên đang đi học chưa có việc làm.`,
      ],
      answer: 2,
      explain: r`Thất nghiệp là tình trạng người lao động mong muốn có việc làm nhưng chưa tìm được việc làm. Người không muốn làm việc, người nghỉ hưu, học sinh, sinh viên đang đi học không được tính là người thất nghiệp.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Năm 2026, kinh tế quốc gia K rơi vào suy thoái. Các đơn hàng xuất khẩu giảm mạnh, nhiều doanh nghiệp phải thu hẹp sản xuất và cho hàng chục nghìn công nhân nghỉ việc. Số người phạm tội trộm cắp ở một số khu công nghiệp tăng lên. Chính phủ K đã chi trả trợ cấp thất nghiệp, mở các lớp đào tạo nghề miễn phí và cho người lao động vay vốn ưu đãi để tự tạo việc làm.`,
      statements: [
        {
          text: r`Tình trạng thất nghiệp ở K là thất nghiệp chu kì.`,
          answer: true,
          explain: r`Thất nghiệp phát sinh vì nền kinh tế suy thoái, doanh nghiệp thu hẹp sản xuất và cắt giảm lao động hàng loạt. Đó là thất nghiệp chu kì.`,
        },
        {
          text: r`Các công nhân bị cho nghỉ việc thuộc nhóm thất nghiệp tự nguyện.`,
          answer: false,
          explain: r`Công nhân không tự xin nghỉ mà bị doanh nghiệp cho nghỉ vì thu hẹp sản xuất. Họ thuộc nhóm thất nghiệp không tự nguyện.`,
        },
        {
          text: r`Thông tin cho thấy thất nghiệp chỉ ảnh hưởng đến người lao động, không ảnh hưởng đến xã hội.`,
          answer: false,
          explain: r`Số vụ trộm cắp ở các khu công nghiệp tăng lên cho thấy thất nghiệp còn ảnh hưởng đến trật tự, an toàn xã hội. Nhà nước còn phải chi thêm ngân sách cho trợ cấp.`,
        },
        {
          text: r`Mở lớp đào tạo nghề và cho vay vốn tạo việc làm là biện pháp Nhà nước kiểm soát, kiềm chế thất nghiệp.`,
          answer: true,
          explain: r`Đào tạo nghề giúp người lao động có kĩ năng mới; vay vốn giúp họ tự tạo việc làm. Cả hai đều giúp giảm số người thất nghiệp.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây của người lao động góp phần hạn chế nguy cơ thất nghiệp?`,
      options: [
        r`Thường xuyên đi làm muộn, bỏ việc không xin phép.`,
        r`Chủ động học thêm kĩ năng mới phù hợp với yêu cầu công việc.`,
        r`Chỉ chờ Nhà nước sắp xếp việc làm.`,
        r`Từ chối mọi khoá đào tạo lại của doanh nghiệp.`,
      ],
      answer: 1,
      explain: r`Chủ động nâng cao trình độ, kĩ năng giúp người lao động đáp ứng yêu cầu mới, khó bị cho thôi việc và dễ tìm việc hơn. Vi phạm kỉ luật, thụ động chờ đợi hay từ chối đào tạo đều làm nguy cơ thất nghiệp tăng.`,
    },
  ],
};

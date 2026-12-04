// GDKTPL 10, Tín dụng: Các dịch vụ tín dụng và cách sử dụng.
const r = String.raw;

export default {
  title: "Các dịch vụ tín dụng và cách sử dụng",
  goals: [
    r`Nêu được đặc điểm của các dịch vụ tín dụng: vay thế chấp, vay tín chấp, thẻ tín dụng, mua trả góp.`,
    r`So sánh được ưu điểm, hạn chế của từng dịch vụ để chọn dịch vụ phù hợp với nhu cầu.`,
    r`Tính được số tiền phải trả thêm khi dùng dịch vụ tín dụng và biết cách sử dụng an toàn.`,
  ],
  blocks: [
    { type: "heading", text: "Bốn dịch vụ tín dụng thường gặp" },
    {
      type: "text",
      text: r`Khi cần tiền trước rồi trả sau, người dân có thể dùng nhiều dịch vụ tín dụng khác nhau. Mỗi dịch vụ có điều kiện, chi phí và rủi ro riêng. Hiểu rõ từng loại giúp em và gia đình chọn đúng, tránh mắc nợ quá sức.`,
    },
    {
      type: "key",
      title: "Vay thế chấp",
      text: r`Người vay dùng tài sản của mình (nhà, đất, ô tô...) làm bảo đảm cho khoản vay. Nếu người vay không trả được nợ, bên cho vay có quyền xử lí tài sản bảo đảm theo hợp đồng và pháp luật để thu hồi nợ.`,
    },
    {
      type: "key",
      title: "Vay tín chấp",
      text: r`Vay không cần tài sản bảo đảm, dựa vào uy tín của người vay (thu nhập ổn định, lịch sử trả nợ tốt) hoặc sự bảo lãnh của một tổ chức (cơ quan nơi làm việc, tổ chức đoàn thể).`,
    },
    {
      type: "key",
      title: "Thẻ tín dụng",
      text: r`Ngân hàng cấp cho chủ thẻ một hạn mức để chi tiêu trước, trả sau. Nếu trả hết dư nợ trong thời gian miễn lãi (dài hay ngắn tuỳ ngân hàng) thì không mất lãi; nếu trả thiếu hoặc trả chậm thì bị tính lãi, phí, thường khá cao.`,
    },
    {
      type: "key",
      title: "Mua trả góp",
      text: r`Người mua trả trước một phần tiền, nhận hàng ngay, phần còn lại trả dần theo từng kì (thường hằng tháng) cho cửa hàng hoặc công ty tài chính. Tổng số tiền trả góp thường cao hơn giá mua trả ngay vì có lãi, phí.`,
    },
    { type: "heading", text: "So sánh" },
    {
      type: "table",
      table: {
        head: ["Dịch vụ", "Ưu điểm", "Hạn chế, rủi ro"],
        rows: [
          [r`Vay thế chấp`, r`Vay được số tiền lớn, thời hạn dài; lãi suất thường thấp hơn vay tín chấp`, r`Thủ tục nhiều hơn, cần định giá tài sản; không trả được nợ có thể mất tài sản`],
          [r`Vay tín chấp`, r`Không cần tài sản; thủ tục nhanh, đơn giản`, r`Số tiền vay thường nhỏ hơn, thời hạn ngắn hơn, lãi suất thường cao hơn`],
          [r`Thẻ tín dụng`, r`Thanh toán tiện lợi, không cần mang tiền mặt; được miễn lãi nếu trả đủ, đúng hạn`, r`Dễ tiêu quá tay; trả thiếu, trả chậm hoặc rút tiền mặt thường bị tính lãi, phí cao; có thể bị lộ thông tin thẻ`],
          [r`Mua trả góp`, r`Có ngay hàng cần dùng khi chưa đủ tiền; chia nhỏ số tiền phải trả`, r`Tổng tiền trả thường cao hơn mua trả ngay; dễ mua thứ không thật cần; nợ kéo dài nhiều tháng`],
        ],
      },
    },
    { type: "heading", text: "Sử dụng dịch vụ tín dụng an toàn" },
    {
      type: "list",
      items: [
        r`Chỉ giao dịch với ngân hàng, công ty tài chính được cấp phép; không vay qua ứng dụng, đường link lạ.`,
        r`Đọc kĩ hợp đồng: lãi suất, các loại phí, thời hạn, phạt trả chậm, điều kiện xử lí tài sản.`,
        r`Tính tổng số tiền thật sự phải trả, so với giá mua trả ngay, rồi mới quyết định.`,
        r`Số tiền trả nợ mỗi tháng phải nằm trong khả năng thu nhập; vẫn đủ cho chi tiêu thiết yếu.`,
        r`Với thẻ tín dụng: không chia sẻ mã số thẻ, mã CVV, mã OTP cho bất kì ai; trả hết dư nợ đúng hạn nếu có thể.`,
      ],
    },
    {
      type: "example",
      q: r`Bạn L cần một máy tính xách tay để học, giá mua trả ngay 15 000 000 đồng. Cửa hàng có gói trả góp: trả trước 30% giá máy, phần còn lại trả 12 tháng, mỗi tháng 980 000 đồng. Nếu chọn trả góp, gia đình L trả tổng cộng bao nhiêu, nhiều hơn mua trả ngay bao nhiêu?`,
      steps: [
        r`Trả trước: 15 000 000 × 30% = 4 500 000 đồng.`,
        r`Tiền trả trong 12 tháng: 980 000 × 12 = 11 760 000 đồng.`,
        r`Tổng tiền trả góp: 4 500 000 + 11 760 000 = 16 260 000 đồng.`,
        r`Chênh lệch: 16 260 000 − 15 000 000 = 1 260 000 đồng, tức là trả thêm 8,4% giá máy.`,
        r`Kết luận: trả góp giúp có máy ngay nhưng tốn thêm 1 260 000 đồng. Gia đình cần chắc rằng mỗi tháng trả được 980 000 đồng mà không ảnh hưởng các khoản thiết yếu.`,
      ],
    },
    {
      type: "example",
      q: r`Chị P cần 500 triệu đồng để mở xưởng sản xuất, thời hạn vay 5 năm; chị có sổ đỏ một mảnh đất. Anh Q là nhân viên văn phòng có lương ổn định, cần 20 triệu đồng để sửa xe gấp, không có tài sản bảo đảm. Mỗi người nên chọn dịch vụ nào?`,
      steps: [
        r`Chị P cần số tiền lớn, thời hạn dài, lại có tài sản bảo đảm: phù hợp vay thế chấp, lãi suất thường thấp hơn.`,
        r`Anh Q cần số tiền nhỏ, gấp, không có tài sản nhưng có thu nhập ổn định: phù hợp vay tín chấp.`,
        r`Cả hai đều phải tính khả năng trả nợ; chị P còn phải hiểu rủi ro mất mảnh đất nếu không trả được nợ.`,
        r`Kết luận: chị P vay thế chấp, anh Q vay tín chấp.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hình thức vay nào dưới đây không cần tài sản bảo đảm, chủ yếu dựa vào uy tín và thu nhập của người vay?`,
      options: [r`Vay thế chấp bằng nhà đất.`, r`Vay thế chấp bằng ô tô.`, r`Vay cầm đồ.`, r`Vay tín chấp.`],
      answer: 3,
      explain: r`Vay tín chấp không cần tài sản bảo đảm, ngân hàng cho vay dựa trên uy tín, thu nhập của người vay hoặc sự bảo lãnh của tổ chức. Các hình thức còn lại đều phải có tài sản bảo đảm.`,
    },
    {
      kind: "choice",
      q: r`Một chiếc xe máy có giá mua trả ngay 30 000 000 đồng. Gói trả góp yêu cầu trả trước 9 000 000 đồng, sau đó trả 10 tháng, mỗi tháng 2 300 000 đồng. Mua trả góp thì tổng số tiền phải trả nhiều hơn mua trả ngay bao nhiêu?`,
      options: [r`2 000 000 đồng.`, r`2 300 000 đồng.`, r`9 000 000 đồng.`, r`23 000 000 đồng.`],
      answer: 0,
      steps: [
        r`Tiền trả trong 10 tháng: 2 300 000 × 10 = 23 000 000 đồng.`,
        r`Tổng tiền trả góp: 9 000 000 + 23 000 000 = 32 000 000 đồng.`,
        r`Chênh lệch: 32 000 000 − 30 000 000 = 2 000 000 đồng.`,
        r`Đáp án: nhiều hơn 2 000 000 đồng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Anh M dùng thẻ tín dụng mua một chiếc tivi. Đến hạn thanh toán, anh chỉ trả số tiền tối thiểu theo sao kê, phần còn lại để tháng sau. Điều gì nhiều khả năng xảy ra?`,
      options: [
        r`Anh M không phải trả thêm đồng nào vì vẫn đang trong hạn mức.`,
        r`Ngân hàng xoá phần nợ còn lại cho anh M.`,
        r`Phần dư nợ chưa trả bị tính lãi theo lãi suất của thẻ.`,
        r`Tivi bị cửa hàng thu hồi ngay lập tức.`,
      ],
      answer: 2,
      steps: [
        r`Thẻ tín dụng chỉ miễn lãi khi chủ thẻ trả hết dư nợ trong thời gian miễn lãi.`,
        r`Anh M chỉ trả tối thiểu, nên vẫn còn dư nợ chưa trả.`,
        r`Phần dư nợ đó bị tính lãi, lãi suất thẻ tín dụng thường khá cao. Ngân hàng không xoá nợ, cửa hàng đã nhận đủ tiền từ ngân hàng nên không thu hồi tivi.`,
        r`Đáp án: phần dư nợ chưa trả bị tính lãi theo lãi suất của thẻ.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Ông B thế chấp ngôi nhà đang ở để vay ngân hàng 800 triệu đồng mở xưởng mộc, thời hạn 7 năm. Con gái ông, chị C, nhận được tin nhắn: "Thẻ tín dụng của quý khách sắp bị khoá, bấm vào đường link và nhập mã OTP để xác minh". Em trai chị C mua trả góp một chiếc điện thoại đắt tiền dù tiền lương mỗi tháng sau khi trả góp chỉ còn đủ ăn nửa tháng.`,
      statements: [
        {
          text: r`Khoản vay của ông B có thời hạn dài và số tiền lớn, phù hợp với đặc điểm của vay thế chấp.`,
          answer: true,
          explain: r`Vay thế chấp thường cho phép vay số tiền lớn, thời hạn dài vì có tài sản bảo đảm.`,
        },
        {
          text: r`Nếu ông B không trả được nợ, ngân hàng có thể xử lí ngôi nhà để thu hồi nợ theo hợp đồng và pháp luật.`,
          answer: true,
          explain: r`Ngôi nhà là tài sản bảo đảm cho khoản vay thế chấp. Không trả được nợ thì bên cho vay có quyền xử lí tài sản bảo đảm theo hợp đồng và pháp luật.`,
        },
        {
          text: r`Chị C nên bấm vào đường link và nhập mã OTP để thẻ không bị khoá.`,
          answer: false,
          explain: r`Đây là dấu hiệu lừa đảo. Không bao giờ cung cấp mã OTP, thông tin thẻ qua đường link lạ; nếu lo lắng, hãy gọi số tổng đài chính thức in trên thẻ.`,
        },
        {
          text: r`Em trai chị C đã sử dụng dịch vụ trả góp một cách hợp lí.`,
          answer: false,
          explain: r`Khoản trả góp hằng tháng làm không còn đủ tiền cho chi tiêu thiết yếu: vượt quá khả năng tài chính, là cách dùng trả góp chưa hợp lí.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trước khi kí hợp đồng mua trả góp, việc nào dưới đây là cần thiết nhất?`,
      options: [
        r`Chỉ cần xem số tiền trả mỗi tháng có nhỏ không.`,
        r`Tính tổng số tiền phải trả, so với giá mua trả ngay và khả năng trả mỗi tháng.`,
        r`Chọn gói có thời hạn dài nhất để mỗi tháng trả ít nhất.`,
        r`Kí ngay để kịp hưởng khuyến mãi.`,
      ],
      answer: 1,
      explain: r`Số tiền mỗi tháng nhỏ chưa chắc là rẻ: thời hạn càng dài, tổng tiền lãi, phí thường càng lớn. Cần tính tổng tiền phải trả, so với giá trả ngay và kiểm tra khả năng trả nợ hằng tháng.`,
    },
  ],
};

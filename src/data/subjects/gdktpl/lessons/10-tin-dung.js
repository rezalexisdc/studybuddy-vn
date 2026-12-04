// GDKTPL 10, Tín dụng: Tín dụng và vai trò của tín dụng trong đời sống.
const r = String.raw;

export default {
  title: "Tín dụng và vai trò của tín dụng trong đời sống",
  goals: [
    r`Nêu được khái niệm và các đặc điểm của tín dụng.`,
    r`Giải thích được vai trò của tín dụng đối với nền kinh tế và đời sống.`,
    r`Nhận biết được tín dụng đen và biết cách sử dụng tín dụng có trách nhiệm.`,
  ],
  blocks: [
    { type: "heading", text: "Tín dụng là gì?" },
    {
      type: "text",
      text: r`Cô chú hàng xóm gửi tiết kiệm ở ngân hàng. Ngân hàng dùng tiền đó cho một xưởng may vay để mua máy. Xưởng may làm ăn có lãi, trả lại ngân hàng cả tiền vay lẫn tiền lãi; ngân hàng trả lãi cho cô chú. Đó là tín dụng: tiền nhàn rỗi của người này được chuyển sang cho người cần vốn dùng trong một thời gian, rồi được trả lại kèm lãi.`,
    },
    {
      type: "key",
      title: "Tín dụng",
      text: r`Tín dụng là quan hệ kinh tế giữa người cho vay và người vay, trong đó người cho vay chuyển giao tiền hoặc tài sản cho người vay sử dụng trong một thời hạn nhất định; đến hạn, người vay có trách nhiệm hoàn trả vô điều kiện cả gốc và lãi.`,
    },
    { type: "heading", text: "Ba đặc điểm của tín dụng" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Nghĩa là", "Ví dụ"],
        rows: [
          [r`Dựa trên sự tin tưởng`, r`Người cho vay chỉ cho vay khi tin người vay sẽ dùng vốn đúng mục đích và trả nợ đúng hạn`, r`Ngân hàng xem thu nhập, lịch sử trả nợ, phương án kinh doanh của người vay`],
          [r`Có thời hạn (tính tạm thời)`, r`Người vay chỉ được sử dụng tiền, tài sản trong một thời gian nhất định, đến hạn phải trả`, r`Khoản vay 12 tháng, 5 năm, 20 năm`],
          [r`Có tính hoàn trả cả gốc và lãi`, r`Người vay phải trả lại số tiền đã vay (gốc) cộng thêm tiền lãi, vô điều kiện`, r`Vay 100 triệu đồng, đến hạn trả 100 triệu đồng tiền gốc cộng tiền lãi`],
        ],
      },
    },
    {
      type: "key",
      title: "Tiền lãi",
      text: r`Tiền lãi là "giá" của việc được dùng tiền của người khác. Với lãi đơn: tiền lãi = số tiền gốc × lãi suất × thời gian vay. Tổng phải trả = gốc + lãi.`,
    },
    { type: "heading", text: "Vai trò của tín dụng" },
    {
      type: "list",
      items: [
        r`Là kênh dẫn vốn từ nơi tạm thời thừa (người gửi tiết kiệm) đến nơi thiếu vốn (người cần đầu tư, sản xuất, tiêu dùng), giúp tiền không nằm im.`,
        r`Thúc đẩy sản xuất, lưu thông hàng hoá phát triển: doanh nghiệp, hộ kinh doanh có vốn mở rộng sản xuất, tạo thêm việc làm.`,
        r`Là công cụ để Nhà nước điều tiết kinh tế - xã hội: cho vay ưu đãi với hộ nghèo, học sinh, sinh viên có hoàn cảnh khó khăn, vùng khó khăn; thay đổi lãi suất để kiểm soát lạm phát.`,
        r`Giúp người dân đáp ứng nhu cầu đời sống sớm hơn: mua nhà, mua xe, chi phí học tập.`,
        r`Người vay phải trả gốc và lãi nên buộc phải dùng vốn tiết kiệm, hiệu quả.`,
      ],
    },
    { type: "heading", text: "Sử dụng tín dụng có trách nhiệm" },
    {
      type: "list",
      items: [
        r`Chỉ vay khi thật cần và tính trước được khả năng trả nợ từ thu nhập của mình.`,
        r`Vay ở tổ chức tín dụng hợp pháp (ngân hàng, công ty tài chính được cấp phép...), đọc kĩ hợp đồng: lãi suất, phí, thời hạn, phạt trả chậm.`,
        r`Dùng tiền vay đúng mục đích đã cam kết; trả nợ đầy đủ, đúng hạn để giữ uy tín (lịch sử tín dụng tốt).`,
        r`Không vay khoản mới để trả khoản cũ một cách liên tục; không cho người khác mượn giấy tờ tuỳ thân để vay hộ.`,
      ],
    },
    {
      type: "key",
      title: "Tín dụng đen",
      text: r`Tín dụng đen là hoạt động cho vay ngoài hệ thống tổ chức tín dụng hợp pháp, thường với lãi suất rất cao, thủ tục "chỉ cần căn cước", rồi đòi nợ bằng đe doạ, khủng bố tinh thần. Bộ luật Dân sự 2015 quy định lãi suất cho vay do các bên thoả thuận không được vượt quá 20%/năm của khoản tiền vay, trừ trường hợp luật khác có liên quan quy định khác. Cho vay lãi nặng có thể bị xử lí hình sự.`,
    },
    {
      type: "example",
      q: r`Anh T vay ngân hàng 60 000 000 đồng để mở tiệm sửa xe, thời hạn 2 năm, lãi suất 10%/năm, tính lãi đơn trên số tiền gốc. Hết 2 năm, anh T phải trả tổng cộng bao nhiêu? Khoản vay thể hiện các đặc điểm nào của tín dụng?`,
      steps: [
        r`Tiền lãi mỗi năm: 60 000 000 × 10% = 6 000 000 đồng.`,
        r`Tiền lãi 2 năm: 6 000 000 × 2 = 12 000 000 đồng.`,
        r`Tổng phải trả: 60 000 000 + 12 000 000 = 72 000 000 đồng.`,
        r`Ngân hàng cho vay vì tin anh T trả được nợ (tin tưởng); vay 2 năm (có thời hạn); phải trả cả gốc và lãi (hoàn trả).`,
        r`Kết luận: anh T phải trả 72 000 000 đồng; khoản vay có đủ ba đặc điểm của tín dụng.`,
      ],
    },
    {
      type: "example",
      q: r`Một tờ rơi dán ở cột điện ghi: "Cho vay nhanh, chỉ cần căn cước, lãi 3 000 đồng/1 triệu/ngày". Lãi suất này tương ứng bao nhiêu phần trăm một năm (tính 365 ngày, lãi đơn)? So với mức trần trong Bộ luật Dân sự thì sao?`,
      steps: [
        r`Mỗi ngày, mỗi 1 000 000 đồng chịu lãi 3 000 đồng: 3 000 : 1 000 000 = 0,003, tức 0,3%/ngày.`,
        r`Một năm: 0,3% × 365 = 109,5%/năm.`,
        r`Mức thoả thuận tối đa theo Bộ luật Dân sự là 20%/năm; 109,5 : 20 ≈ 5,5 lần.`,
        r`Kết luận: lãi suất khoảng 109,5%/năm, gấp hơn 5 lần mức trần. Đây là dấu hiệu tín dụng đen: tuyệt đối không vay.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đặc điểm nào dưới đây không phải là đặc điểm của tín dụng?`,
      options: [
        r`Người vay được dùng tiền vay vô thời hạn.`,
        r`Dựa trên sự tin tưởng giữa người cho vay và người vay.`,
        r`Người vay phải hoàn trả cả gốc và lãi.`,
        r`Người vay chỉ được sử dụng tiền vay trong một thời gian nhất định.`,
      ],
      answer: 0,
      explain: r`Tín dụng có ba đặc điểm: dựa trên sự tin tưởng, có thời hạn, hoàn trả cả gốc và lãi. "Dùng vô thời hạn" trái với tính tạm thời của tín dụng.`,
    },
    {
      kind: "choice",
      q: r`Chị H vay 40 000 000 đồng trong 18 tháng, lãi suất 8%/năm, tính lãi đơn trên số tiền gốc, trả cả gốc và lãi một lần khi đến hạn. Đến hạn, chị H phải trả tổng cộng bao nhiêu?`,
      options: [r`43 200 000 đồng.`, r`45 760 000 đồng.`, r`44 000 000 đồng.`, r`44 800 000 đồng.`],
      answer: 3,
      steps: [
        r`Đổi thời gian: 18 tháng = 1,5 năm.`,
        r`Tiền lãi: 40 000 000 × 8% × 1,5 = 4 800 000 đồng.`,
        r`Tổng phải trả: 40 000 000 + 4 800 000 = 44 800 000 đồng.`,
        r`Đáp án: 44 800 000 đồng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Ngân hàng Chính sách xã hội cho học sinh, sinh viên có hoàn cảnh khó khăn vay vốn với lãi suất ưu đãi để trang trải chi phí học tập. Việc này thể hiện vai trò nào của tín dụng?`,
      options: [
        r`Giúp ngân hàng thu lợi nhuận cao nhất.`,
        r`Là công cụ để Nhà nước điều tiết kinh tế - xã hội.`,
        r`Làm tăng lạm phát.`,
        r`Thay thế hoàn toàn ngân sách nhà nước.`,
      ],
      answer: 1,
      explain: r`Cho vay ưu đãi với đối tượng khó khăn là chính sách của Nhà nước, thực hiện qua tín dụng: tín dụng là công cụ điều tiết kinh tế - xã hội, góp phần bảo đảm công bằng, an sinh.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Bạn G, 19 tuổi, muốn mua điện thoại mới nên vay qua một ứng dụng lạ trên mạng, chỉ cần chụp căn cước và cho phép ứng dụng truy cập danh bạ. Mỗi tuần, G phải trả tiền lãi bằng 5% số tiền vay. Đến hạn, G không trả được; người cho vay gọi điện, nhắn tin bôi nhọ G cho bạn bè trong danh bạ. Trong khi đó, chị Y vay ngân hàng để mở rộng tiệm bánh, dùng tiền đúng mục đích và trả nợ đúng hạn mỗi tháng.`,
      statements: [
        {
          text: r`Khoản vay của G có dấu hiệu của tín dụng đen.`,
          answer: true,
          explain: r`Vay qua ứng dụng không rõ nguồn gốc, lãi suất rất cao, đòi nợ bằng bôi nhọ, khủng bố tinh thần: đều là dấu hiệu của tín dụng đen.`,
        },
        {
          text: r`Lãi suất 5% mỗi tuần (tính lãi đơn, 52 tuần) vẫn thấp hơn mức 20%/năm.`,
          answer: false,
          steps: [
            r`Một năm có 52 tuần, mỗi tuần 5%.`,
            r`Lãi suất một năm: 5% × 52 = 260%.`,
            r`260%/năm cao gấp 13 lần mức 20%/năm. Nhận định sai.`,
          ],
        },
        {
          text: r`Người cho vay có quyền nhắn tin bôi nhọ G với bạn bè để đòi nợ, vì G đã không trả nợ đúng hạn.`,
          answer: false,
          explain: r`G vi phạm nghĩa vụ trả nợ, nhưng người cho vay không được xúc phạm danh dự, nhân phẩm, tiết lộ thông tin của G. Đòi nợ phải theo đúng pháp luật.`,
        },
        {
          text: r`Chị Y đã sử dụng tín dụng có trách nhiệm.`,
          answer: true,
          explain: r`Chị Y vay ở ngân hàng hợp pháp, dùng vốn đúng mục đích, trả nợ đầy đủ, đúng hạn: đó là sử dụng tín dụng có trách nhiệm.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào dưới đây thể hiện sử dụng tín dụng có trách nhiệm?`,
      options: [
        r`Vay tiền để mua sắm cho bằng bạn bè, chưa tính cách trả.`,
        r`Cho người quen mượn căn cước để họ vay tiền hộ.`,
        r`Tính trước khả năng trả nợ từ thu nhập rồi mới quyết định vay.`,
        r`Vay khoản mới để trả khoản cũ liên tục.`,
      ],
      answer: 2,
      explain: r`Trước khi vay cần tính khả năng trả nợ để không rơi vào vòng nợ nần. Ba việc còn lại dễ dẫn đến nợ quá sức, bị lợi dụng hoặc mất uy tín tín dụng.`,
    },
  ],
};

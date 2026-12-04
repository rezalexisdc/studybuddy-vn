// Công nghệ 10 (Công nghiệp), chương 3: Phương pháp và phương tiện hỗ trợ thiết kế.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Phương pháp và phương tiện hỗ trợ thiết kế",
  goals: [
    r`Trình bày được một số phương pháp thiết kế: tư duy thiết kế, phân tích chức năng, động não, mô phỏng thiên nhiên.`,
    r`Dùng được bảng phân tích chức năng để đếm và lựa chọn các phương án.`,
    r`Kể được các phương tiện hỗ trợ thiết kế và công dụng của chúng.`,
  ],
  blocks: [
    { type: "heading", text: "1. Tư duy thiết kế" },
    {
      type: "text",
      text: r`Tư duy thiết kế là cách giải quyết vấn đề lấy người dùng làm trung tâm. Người thiết kế đặt mình vào vị trí người dùng để hiểu họ thật sự cần gì, rồi nhanh chóng làm mẫu và thử với chính người dùng.`,
    },
    {
      type: "list",
      items: [
        r`Thấu cảm: quan sát, phỏng vấn, trải nghiệm như người dùng.`,
        r`Xác định vấn đề: phát biểu rõ nhu cầu cốt lõi.`,
        r`Hình thành ý tưởng: đưa ra thật nhiều ý tưởng.`,
        r`Làm mẫu: làm nhanh mô hình đơn giản, rẻ (bìa, giấy, đất nặn).`,
        r`Thử nghiệm: cho người dùng dùng thử, lắng nghe góp ý, sửa rồi thử lại.`,
      ],
    },

    { type: "heading", text: "2. Phân tích chức năng" },
    {
      type: "text",
      text: r`Chia chức năng chính của sản phẩm thành các chức năng con. Với mỗi chức năng con, liệt kê các cách thực hiện. Ghép mỗi chức năng con với một cách thực hiện ta được một phương án sản phẩm. Phương pháp này giúp không bỏ sót phương án và dễ so sánh.`,
    },
    {
      type: "key",
      title: "Đếm số phương án",
      text: r`Nếu chức năng con thứ nhất có $a$ cách, thứ hai có $b$ cách, thứ ba có $c$ cách, thì số phương án ghép được là $a \times b \times c$ (quy tắc nhân).`,
    },
    {
      type: "example",
      q: r`Thiết kế giá đỡ điện thoại có ba chức năng con. Giữ điện thoại: kẹp lò xo, khe cắm, đế từ tính. Chỉnh góc: khớp xoay, thanh gập nấc. Gắn giá: đế đặt bàn, kẹp mép bàn, giác hút, băng dính hai mặt. Có bao nhiêu phương án? Nên chọn thế nào?`,
      table: {
        head: ["Chức năng con", "Các cách thực hiện", "Số cách"],
        rows: [
          ["Giữ điện thoại", "Kẹp lò xo, khe cắm, đế từ tính", "3"],
          ["Chỉnh góc", "Khớp xoay, thanh gập nấc", "2"],
          ["Gắn giá", "Đế đặt bàn, kẹp mép bàn, giác hút, băng dính hai mặt", "4"],
        ],
      },
      steps: [
        r`Mỗi phương án chọn một cách cho mỗi chức năng con.`,
        r`Theo quy tắc nhân: $3 \times 2 \times 4 = 24$ phương án.`,
        r`Loại các phương án không đạt tiêu chí. Ví dụ điện thoại có ốp dày thì đế từ tính giữ không chắc.`,
        r`So sánh các phương án còn lại theo tiêu chí (giá, độ vững, dễ dùng) để chọn ra phương án tốt nhất, ví dụ kẹp lò xo, khớp xoay, đế đặt bàn.`,
        r`Kết luận: có 24 phương án ghép được; chọn bằng cách loại bớt rồi so sánh theo tiêu chí.`,
      ],
    },

    { type: "heading", text: "3. Động não và mô phỏng thiên nhiên" },
    {
      type: "list",
      items: [
        r`Động não: một nhóm cùng nêu thật nhiều ý tưởng trong thời gian ngắn. Quy tắc: không chê bai ý của người khác, khuyến khích ý táo bạo, phát triển tiếp ý của nhau, ghi lại tất cả rồi mới lọc.`,
        r`Mô phỏng thiên nhiên (phỏng sinh học): học cách thiên nhiên giải quyết vấn đề. Ví dụ băng dán gai dính (khoá dán) được nghĩ ra khi quan sát những quả có gai móc (như quả ngưu bàng) bám chặt vào lông chó; đầu một số tàu cao tốc học theo hình dạng mỏ chim bói cá để đi vào hầm êm hơn.`,
      ],
    },

    { type: "heading", text: "4. Phương tiện hỗ trợ thiết kế" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Ví dụ", "Dùng để"],
        rows: [
          ["Dụng cụ vẽ, đo", "Bút chì, thước, compa, ê ke, thước cặp", "Phác thảo, vẽ bản vẽ, đo kích thước mẫu"],
          ["Phần mềm", "Phần mềm CAD 2D, 3D, phần mềm mô phỏng", "Vẽ, dựng mô hình, kiểm tra độ bền, chuyển động"],
          ["Máy làm mẫu", "Máy in 3D, máy cắt laser, máy CNC mini", "Làm nhanh nguyên mẫu chính xác"],
          ["Vật liệu, dụng cụ cầm tay", "Bìa cứng, gỗ mỏng, nhựa, keo, cưa, khoan, mỏ hàn", "Làm mô hình, nguyên mẫu đơn giản"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở trường, nhiều nguyên mẫu đầu tiên chỉ cần làm bằng bìa và keo. Mẫu rẻ, làm nhanh giúp phát hiện lỗi sớm trước khi tốn tiền làm mẫu thật.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Quy tắc nào đúng khi động não theo nhóm?`,
      options: [
        r`Chỉ người giỏi nhất được nêu ý kiến.`,
        r`Phê bình ngay ý kiến chưa hay để tiết kiệm thời gian.`,
        r`Chỉ ghi lại những ý chắc chắn làm được.`,
        r`Không chê bai, khuyến khích nêu thật nhiều ý tưởng, ghi lại hết rồi mới lọc.`,
      ],
      answer: 3,
      explain: r`Động não cần nhiều ý tưởng. Chê bai sớm làm mọi người ngại nói, mất những ý có thể phát triển thành giải pháp tốt.`,
    },
    {
      kind: "choice",
      q: r`Một sản phẩm có ba chức năng con với số cách thực hiện lần lượt là 2, 3 và 3. Số phương án ghép được là`,
      options: [r`8.`, r`18.`, r`12.`, r`6.`],
      answer: 1,
      steps: [r`Theo quy tắc nhân: $2 \times 3 \times 3$.`, r`$= 18$ phương án. Con số 8 là do cộng $2 + 3 + 3$.`],
    },
    {
      kind: "choice",
      q: r`Bước "thấu cảm" trong tư duy thiết kế là`,
      options: [
        r`đặt mình vào vị trí người dùng: quan sát, phỏng vấn, trải nghiệm như họ.`,
        r`vẽ bản vẽ kĩ thuật hoàn chỉnh.`,
        r`tính giá thành sản phẩm.`,
        r`chọn máy móc để sản xuất hàng loạt.`,
      ],
      answer: 0,
      explain: r`Thấu cảm giúp hiểu đúng nhu cầu thật của người dùng, là bước đầu của tư duy thiết kế.`,
    },
    {
      kind: "tf",
      q: r`Nhóm của Huy thiết kế bình tưới cây tự động cho ban công.`,
      statements: [
        {
          text: r`Phỏng vấn những người hay đi vắng về cách họ chăm cây là việc của bước thấu cảm.`,
          answer: true,
          explain: r`Thấu cảm là tìm hiểu người dùng qua quan sát, phỏng vấn.`,
        },
        {
          text: r`Dùng máy in 3D để in đầu nhỏ giọt là sử dụng phương tiện hỗ trợ làm mẫu.`,
          answer: true,
          explain: r`Máy in 3D giúp làm nhanh chi tiết nguyên mẫu.`,
        },
        {
          text: r`Chức năng "cấp nước" có 3 cách, "hẹn giờ" có 2 cách, "chứa nước" có 2 cách thì có tất cả 7 phương án.`,
          answer: false,
          steps: [r`Theo quy tắc nhân: $3 \times 2 \times 2 = 12$ phương án.`, r`7 là do cộng nhầm. Phát biểu sai.`],
        },
        {
          text: r`Nguyên mẫu đầu tiên phải làm bằng vật liệu đắt tiền nhất để thử cho chính xác.`,
          answer: false,
          explain: r`Nguyên mẫu đầu nên làm nhanh, rẻ để phát hiện lỗi sớm; vật liệu thật dùng ở các mẫu sau.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thiết kế cánh tua bin gió học theo các u gờ trên vây cá voi lưng gù để cánh làm việc hiệu quả hơn là ví dụ của phương pháp`,
      options: [r`động não.`, r`phân tích chức năng.`, r`mô phỏng thiên nhiên.`, r`tiêu chuẩn hoá.`],
      answer: 2,
      explain: r`Học theo hình dạng, cấu tạo của sinh vật để giải quyết vấn đề kĩ thuật là mô phỏng thiên nhiên (phỏng sinh học).`,
    },
  ],
};

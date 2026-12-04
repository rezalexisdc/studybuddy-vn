// GDKTPL 10, Lập kế hoạch tài chính cá nhân.
const r = String.raw;

export default {
  title: "Lập kế hoạch tài chính cá nhân",
  goals: [
    r`Nêu được khái niệm và các loại kế hoạch tài chính cá nhân.`,
    r`Kể được các bước lập kế hoạch tài chính cá nhân và đặt được một mục tiêu tài chính rõ ràng.`,
    r`Áp dụng được một cách chia thu nhập (như 50/30/20 hoặc 6 chiếc lọ) để lập kế hoạch cho bản thân.`,
  ],
  blocks: [
    { type: "heading", text: "Kế hoạch tài chính cá nhân là gì?" },
    {
      type: "text",
      text: r`Em có tiền tiêu vặt, tiền mừng tuổi, có khi có tiền làm thêm dịp hè. Tiền đó cứ "bốc hơi" lúc nào không biết, hay đủ để mua được món đồ em mơ ước? Câu trả lời phụ thuộc vào việc em có kế hoạch tài chính hay không.`,
    },
    {
      type: "key",
      title: "Kế hoạch tài chính cá nhân",
      text: r`Là bản kế hoạch quản lí thu, chi, tiết kiệm và đầu tư của mỗi người, nhằm đạt được các mục tiêu tài chính mà người đó đặt ra trong một thời gian nhất định.`,
    },
    {
      type: "list",
      items: [
        r`Giúp kiểm soát được tiền của mình: biết tiền đến từ đâu, đi đâu.`,
        r`Giúp thực hiện mục tiêu: mua đồ dùng học tập, đóng khoá học, để dành cho đại học.`,
        r`Có khoản dự phòng khi có việc bất ngờ; tránh vay nợ.`,
        r`Rèn thói quen tiết kiệm, tự chủ và có trách nhiệm với đồng tiền.`,
      ],
    },
    { type: "heading", text: "Các loại kế hoạch tài chính cá nhân" },
    {
      type: "table",
      table: {
        head: ["Loại", "Thời gian thực hiện", "Ví dụ với học sinh"],
        rows: [
          [r`Ngắn hạn`, r`Ngắn: vài tuần đến vài tháng`, r`Để dành mua một cuốn sách tham khảo, một đôi giày thể thao`],
          [r`Trung hạn`, r`Dài hơn: thường nhiều tháng đến khoảng một, hai năm`, r`Để dành mua một chiếc xe đạp, đóng một khoá học tiếng Anh`],
          [r`Dài hạn`, r`Nhiều năm`, r`Để dành cho chi phí học đại học, mua máy tính cho việc học sau này`],
        ],
      },
    },
    {
      type: "text",
      text: r`Mốc thời gian chia ba loại không cố định; mỗi tài liệu có thể chia hơi khác nhau. Điều quan trọng: kế hoạch ngắn hạn là nền tảng. Không làm được kế hoạch ngắn hạn thì khó đạt kế hoạch trung hạn và dài hạn.`,
    },
    { type: "heading", text: "Các bước lập kế hoạch" },
    {
      type: "list",
      items: [
        r`Bước 1. Xác định mục tiêu tài chính. Mục tiêu tốt cần cụ thể, đo được, khả thi, phù hợp và có thời hạn. Ví dụ: "Để dành 1 200 000 đồng trong 5 tháng để mua tai nghe", chứ không phải "Mình sẽ tiết kiệm".`,
        r`Bước 2. Xác định thu nhập và chi tiêu hiện tại: liệt kê các khoản thu, ghi lại các khoản chi trong một thời gian để biết tiền đi đâu.`,
        r`Bước 3. Xây dựng nguyên tắc thu, chi: chọn cách chia thu nhập, đặt mức tiết kiệm, cắt các khoản không cần thiết, tìm cách tăng thu nhập phù hợp lứa tuổi.`,
        r`Bước 4. Thực hiện kế hoạch: tiết kiệm ngay khi có tiền, ghi chép các khoản chi.`,
        r`Bước 5. Kiểm tra, đánh giá và điều chỉnh kế hoạch khi thu nhập, nhu cầu thay đổi.`,
      ],
    },
    { type: "heading", text: "Hai cách chia thu nhập phổ biến" },
    {
      type: "text",
      text: r`Đây là các phương pháp được nhiều người dùng, không phải quy định của pháp luật. Em có thể điều chỉnh tỉ lệ cho hợp với hoàn cảnh của mình.`,
    },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách chia thu nhập"],
        rows: [
          [r`Quy tắc 50/30/20`, r`50% cho nhu cầu thiết yếu; 30% cho mong muốn cá nhân (giải trí, mua sắm); 20% để tiết kiệm (hoặc trả nợ, nếu có)`],
          [r`Quy tắc 6 chiếc lọ`, r`55% chi tiêu thiết yếu; 10% tiết kiệm dài hạn; 10% giáo dục (học tập, phát triển bản thân); 10% hưởng thụ; 10% tự do tài chính (đầu tư); 5% cho đi (giúp đỡ, từ thiện)`],
        ],
      },
    },
    {
      type: "key",
      title: "Nguyên tắc vàng",
      text: r`Tiết kiệm trước, chi tiêu sau: có tiền là trích ngay phần tiết kiệm, rồi mới chi trong số còn lại. Đừng đợi cuối tháng còn bao nhiêu mới để dành.`,
    },
    {
      type: "example",
      q: r`Mỗi tháng, bạn H có 1 200 000 đồng (tiền bố mẹ cho và tiền bán đồ len tự đan). H muốn mua một bộ màu vẽ giá 960 000 đồng. Nếu H áp dụng quy tắc 50/30/20 và chỉ dùng phần tiết kiệm để mua, sau bao nhiêu tháng H đủ tiền?`,
      steps: [
        r`Nhu cầu thiết yếu: 1 200 000 × 50% = 600 000 đồng.`,
        r`Mong muốn cá nhân: 1 200 000 × 30% = 360 000 đồng.`,
        r`Tiết kiệm: 1 200 000 × 20% = 240 000 đồng mỗi tháng.`,
        r`Số tháng cần để dành: 960 000 : 240 000 = 4 tháng.`,
        r`Kết luận: sau 4 tháng, H đủ tiền mua bộ màu vẽ. Đây là một kế hoạch tài chính ngắn hạn.`,
      ],
    },
    {
      type: "example",
      q: r`Chị K mới đi làm, lương 8 000 000 đồng/tháng, muốn chia theo quy tắc 6 chiếc lọ. Mỗi lọ được bao nhiêu tiền?`,
      steps: [
        r`Lọ chi tiêu thiết yếu: 8 000 000 × 55% = 4 400 000 đồng.`,
        r`Bốn lọ tiết kiệm dài hạn, giáo dục, hưởng thụ, tự do tài chính: mỗi lọ 8 000 000 × 10% = 800 000 đồng.`,
        r`Lọ cho đi: 8 000 000 × 5% = 400 000 đồng.`,
        r`Kiểm tra: 4 400 000 + 4 × 800 000 + 400 000 = 8 000 000 đồng, khớp với tổng lương.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bước đầu tiên khi lập kế hoạch tài chính cá nhân là`,
      options: [
        r`thực hiện kế hoạch và ghi chép chi tiêu.`,
        r`đánh giá và điều chỉnh kế hoạch.`,
        r`xác định mục tiêu tài chính.`,
        r`vay tiền để có vốn ban đầu.`,
      ],
      answer: 2,
      explain: r`Phải biết mình muốn đạt điều gì, bao nhiêu tiền, trong bao lâu thì mới lập được kế hoạch thu, chi. Thực hiện, đánh giá, điều chỉnh là các bước sau.`,
    },
    {
      kind: "choice",
      q: r`Anh T có thu nhập 12 000 000 đồng/tháng và chia theo quy tắc 6 chiếc lọ. Số tiền anh dành cho lọ giáo dục mỗi tháng là`,
      options: [r`1 200 000 đồng.`, r`600 000 đồng.`, r`6 600 000 đồng.`, r`2 400 000 đồng.`],
      answer: 0,
      steps: [
        r`Theo quy tắc 6 chiếc lọ, lọ giáo dục chiếm 10% thu nhập.`,
        r`12 000 000 × 10% = 1 200 000 đồng.`,
        r`(600 000 đồng là lọ cho đi 5%; 6 600 000 đồng là lọ thiết yếu 55%.)`,
        r`Đáp án: 1 200 000 đồng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Mục tiêu tài chính nào dưới đây được đặt rõ ràng nhất?`,
      options: [
        r`"Mình sẽ cố gắng tiêu ít đi."`,
        r`"Mình muốn có thật nhiều tiền."`,
        r`"Năm nay mình sẽ tiết kiệm."`,
        r`"Mình sẽ để dành 900 000 đồng trong 6 tháng để mua bộ sách ôn thi."`,
      ],
      answer: 3,
      explain: r`Mục tiêu tốt cần cụ thể, đo được, khả thi, có thời hạn. Chỉ mục tiêu cuối nêu rõ số tiền, thời hạn và mục đích; ba mục tiêu còn lại chung chung, không đo được.`,
    },
    {
      kind: "choice",
      q: r`Bạn V có 1 500 000 đồng mỗi tháng, áp dụng quy tắc 50/30/20, dùng phần tiết kiệm để mua một chiếc xe đạp giá 2 100 000 đồng. V cần ít nhất bao nhiêu tháng?`,
      options: [r`5 tháng.`, r`7 tháng.`, r`3 tháng.`, r`14 tháng.`],
      answer: 1,
      steps: [
        r`Phần tiết kiệm mỗi tháng: 1 500 000 × 20% = 300 000 đồng.`,
        r`Số tháng cần: 2 100 000 : 300 000 = 7 tháng.`,
        r`Kiểm tra: 300 000 × 7 = 2 100 000 đồng, vừa đủ.`,
        r`Đáp án: 7 tháng.`,
      ],
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Đầu năm học, bạn M (lớp 10) đặt mục tiêu để dành 3 000 000 đồng trong 10 tháng để đóng khoá học lập trình hè. Mỗi tháng M có 1 000 000 đồng. M chia theo quy tắc 50/30/20 nhưng thường tiêu hết trước rồi cuối tháng mới để dành phần còn lại. Sau 3 tháng, M chỉ để dành được 360 000 đồng. M ghi lại chi tiêu, thấy phần lớn tiền đi vào trà sữa và vật phẩm trong trò chơi, nên quyết định giảm phần mong muốn cá nhân và trích tiết kiệm ngay khi nhận tiền.`,
      statements: [
        {
          text: r`Nếu đúng quy tắc 50/30/20 thì sau 10 tháng M để dành được 2 000 000 đồng, chưa đủ mục tiêu.`,
          answer: true,
          steps: [
            r`Tiết kiệm mỗi tháng theo quy tắc: 1 000 000 × 20% = 200 000 đồng.`,
            r`Sau 10 tháng: 200 000 × 10 = 2 000 000 đồng.`,
            r`2 000 000 < 3 000 000, chưa đủ mục tiêu. Nhận định đúng.`,
          ],
        },
        {
          text: r`Khi lập kế hoạch đầu năm, để đạt mục tiêu đúng hạn, M cần để dành đều mỗi tháng 300 000 đồng, tức là 30% số tiền có được.`,
          answer: true,
          steps: [
            r`Cần để dành: 3 000 000 : 10 = 300 000 đồng/tháng.`,
            r`So với số tiền mỗi tháng: 300 000 : 1 000 000 = 0,3, tức 30%.`,
            r`Nhận định đúng. (Sau 3 tháng M mới để dành được 360 000 đồng, nên 7 tháng còn lại M phải để dành nhiều hơn: (3 000 000 − 360 000) : 7 ≈ 377 000 đồng/tháng.)`,
          ],
        },
        {
          text: r`Thói quen tiêu trước, cuối tháng mới để dành phần còn lại là cách làm hợp lí.`,
          answer: false,
          explain: r`Tiêu trước rồi mới để dành thường làm phần tiết kiệm bị hụt, như M chỉ để dành được 360 000 đồng sau 3 tháng. Nên trích tiết kiệm ngay khi có tiền.`,
        },
        {
          text: r`Việc M ghi lại chi tiêu rồi thay đổi cách chia tiền là bỏ dở kế hoạch, không thuộc các bước lập kế hoạch tài chính.`,
          answer: false,
          explain: r`Kiểm tra, đánh giá và điều chỉnh là bước cuối cùng của việc lập và thực hiện kế hoạch tài chính cá nhân. M đang làm đúng bước này.`,
        },
      ],
    },
  ],
};

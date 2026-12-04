// GDKTPL 12, chủ đề 6: Quản lí thu, chi trong gia đình.
const r = String.raw;

export default {
  title: "Quản lí thu, chi trong gia đình",
  goals: [
    r`Nêu được quản lí thu, chi trong gia đình là gì và vì sao cần làm việc này.`,
    r`Phân biệt được khoản chi thiết yếu và không thiết yếu; nhận ra thói quen chi tiêu hợp lí và chưa hợp lí.`,
    r`Kể được các bước lập kế hoạch thu, chi trong gia đình.`,
    r`Đọc được một bảng thu, chi và tính được số tiền dư, thiếu, tiết kiệm.`,
  ],
  blocks: [
    { type: "heading", text: "Thu, chi trong gia đình gồm những gì?" },
    {
      type: "list",
      items: [
        r`Khoản thu: tiền lương, tiền công; lãi từ sản xuất, kinh doanh; tiền lãi tiết kiệm, cho thuê nhà; lương hưu, trợ cấp; khoản được cho, tặng...`,
        r`Chi thiết yếu: những khoản không thể thiếu cho cuộc sống hằng ngày như ăn uống, nhà ở, điện, nước, đi lại, học tập, khám chữa bệnh.`,
        r`Chi không thiết yếu: những khoản có thể giảm hoặc hoãn như giải trí, du lịch, mua đồ theo sở thích.`,
        r`Ngoài chi tiêu, gia đình còn cần khoản tiết kiệm, dự phòng và đầu tư.`,
      ],
    },
    {
      type: "key",
      title: "Quản lí thu, chi trong gia đình",
      text: r`Là việc các thành viên cùng tính toán, cân đối các khoản thu và các khoản chi để đáp ứng nhu cầu vật chất, tinh thần của cả nhà, phù hợp với thu nhập, có tính đến mục tiêu tài chính và rủi ro có thể xảy ra.`,
    },
    { type: "heading", text: "Vì sao cần quản lí thu, chi?" },
    {
      type: "list",
      items: [
        r`Kiểm soát được tiền đi đâu, tránh chi vượt thu rồi phải vay nợ.`,
        r`Bảo đảm đủ tiền cho các nhu cầu thiết yếu trước.`,
        r`Có khoản dự phòng khi ốm đau, mất việc, hỏng xe.`,
        r`Thực hiện được mục tiêu lớn: sửa nhà, cho con học đại học, mua xe.`,
        r`Cả nhà cùng bàn bạc nên hiểu và chia sẻ với nhau, bớt mâu thuẫn về tiền bạc.`,
      ],
    },
    { type: "heading", text: "Thói quen chi tiêu hợp lí" },
    {
      type: "table",
      table: {
        head: ["Hợp lí", "Chưa hợp lí"],
        rows: [
          ["Chi trong giới hạn thu nhập", "Chi nhiều hơn thu, vay để tiêu dùng"],
          ["Ưu tiên khoản thiết yếu, rồi mới đến khoản khác", "Mua theo cảm hứng, theo quảng cáo, theo bạn bè"],
          ["Trích tiền tiết kiệm ngay khi có thu nhập", "Tiêu trước, còn bao nhiêu mới để dành"],
          ["Ghi chép và xem lại các khoản chi", "Không biết tháng này đã tiêu vào đâu"],
          ["So sánh giá, mua đúng thứ cần", "Mua nhiều vì thấy giảm giá rồi không dùng"],
        ],
      },
    },
    {
      type: "key",
      title: "Nguyên tắc cân đối",
      text: r`Tổng thu ≥ tổng chi. Số dư = tổng thu − tổng chi. Thiếu tiền thì cắt khoản không thiết yếu trước, hoặc tìm cách tăng thu; không cắt khoản thiết yếu như ăn uống, học tập, chữa bệnh.`,
    },
    { type: "heading", text: "Các bước lập kế hoạch thu, chi trong gia đình" },
    {
      type: "list",
      items: [
        r`Bước 1. Cả nhà bàn bạc, xác định mục tiêu tài chính và thời hạn (ví dụ: để dành 33 triệu đồng trong 6 tháng).`,
        r`Bước 2. Xác định các nguồn thu nhập của gia đình.`,
        r`Bước 3. Liệt kê các khoản chi, chia thành thiết yếu và không thiết yếu; thống nhất mức chi cho từng khoản và mức tiết kiệm.`,
        r`Bước 4. Thực hiện thu, chi theo kế hoạch; ghi chép đầy đủ.`,
        r`Bước 5. Kiểm tra, đánh giá và điều chỉnh kế hoạch khi thu nhập hoặc nhu cầu thay đổi.`,
      ],
    },
    {
      type: "key",
      title: "Kế hoạch là việc của cả nhà",
      text: r`Kế hoạch thu, chi cần được các thành viên cùng bàn và cùng thực hiện, không phải việc riêng của người kiếm tiền hay người giữ tiền. Học sinh góp phần bằng cách chi tiêu tiết kiệm, không đòi hỏi quá khả năng của gia đình.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Tiết kiệm không phải là nhịn ăn, bỏ khám bệnh. Cắt khoản thiết yếu để giữ khoản giải trí là chi tiêu chưa hợp lí.`,
        r`"Thiết yếu" tuỳ hoàn cảnh: xe máy để đi làm là thiết yếu, đổi xe mới cho hợp mốt thì không.`,
        r`Lập kế hoạch xong chưa phải là xong: còn phải ghi chép, đánh giá và điều chỉnh.`,
      ],
    },
    {
      type: "example",
      q: r`Gia đình ông T (4 người) muốn sau 6 tháng có 33 triệu đồng để mua một chiếc xe máy cho con đi học. Bảng dưới là kế hoạch thu, chi một tháng (đơn vị: triệu đồng). Với kế hoạch này, gia đình có đạt mục tiêu không?`,
      table: {
        head: ["Khoản", "Số tiền"],
        rows: [
          ["Thu: lương của bố", "14"],
          ["Thu: lương của mẹ", "11"],
          ["Thu: cho thuê quầy hàng", "1"],
          ["Chi thiết yếu: ăn uống", "7"],
          ["Chi thiết yếu: điện, nước, internet", "2"],
          ["Chi thiết yếu: học tập của hai con", "3,5"],
          ["Chi thiết yếu: xăng xe, đi lại", "1,5"],
          ["Chi không thiết yếu: mua sắm, giải trí", "5"],
          ["Chi không thiết yếu: hiếu hỉ, quà tặng", "1,5"],
        ],
      },
      steps: [
        r`Tổng thu: 14 + 11 + 1 = 26 triệu đồng.`,
        r`Chi thiết yếu: 7 + 2 + 3,5 + 1,5 = 14 triệu đồng. Chi không thiết yếu: 5 + 1,5 = 6,5 triệu đồng.`,
        r`Tổng chi: 14 + 6,5 = 20,5 triệu đồng. Số dư mỗi tháng: 26 − 20,5 = 5,5 triệu đồng.`,
        r`Sau 6 tháng để dành được: 5,5 × 6 = 33 triệu đồng.`,
        r`Vậy gia đình đạt đúng mục tiêu, với điều kiện chi đúng kế hoạch. Nếu có tháng chi vượt, phải giảm khoản mua sắm, giải trí ở tháng sau để bù.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khoản chi nào dưới đây là khoản chi thiết yếu của một gia đình?`,
      options: [
        r`Mua vé xem ca nhạc cho cả nhà.`,
        r`Đóng học phí cho con.`,
        r`Đổi điện thoại mới khi máy cũ vẫn dùng tốt.`,
        r`Đi du lịch nước ngoài dịp nghỉ hè.`,
      ],
      answer: 1,
      explain: r`Chi thiết yếu là khoản không thể thiếu cho cuộc sống: ăn, ở, đi lại, học tập, chữa bệnh. Học phí thuộc nhóm này. Ba khoản còn lại có thể giảm hoặc hoãn nên là chi không thiết yếu.`,
    },
    {
      kind: "choice",
      q: r`Gia đình chị H có tổng thu nhập 30 triệu đồng mỗi tháng. Hiện gia đình chi thiết yếu 16,5 triệu đồng và chi không thiết yếu 9 triệu đồng, còn lại để tiết kiệm. Gia đình muốn tiết kiệm được 20% thu nhập mà không đụng tới khoản thiết yếu. Mỗi tháng cần giảm chi không thiết yếu bao nhiêu?`,
      options: [r`0,5 triệu đồng.`, r`1 triệu đồng.`, r`1,5 triệu đồng.`, r`6 triệu đồng.`],
      answer: 2,
      steps: [
        r`Tiết kiệm hiện tại: 30 − 16,5 − 9 = 4,5 triệu đồng (bằng 15% thu nhập).`,
        r`Mục tiêu: 20% của 30 triệu đồng là 6 triệu đồng.`,
        r`Còn thiếu: 6 − 4,5 = 1,5 triệu đồng.`,
        r`Vậy cần giảm chi không thiết yếu 1,5 triệu đồng, từ 9 xuống còn 7,5 triệu đồng mỗi tháng.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tối chủ nhật, gia đình anh Q họp lại. Cả nhà thống nhất: trong 12 tháng tới phải để dành được 60 triệu đồng để sửa lại gian bếp. Gia đình anh Q vừa thực hiện bước nào khi lập kế hoạch thu, chi?`,
      options: [
        r`Xác định mục tiêu tài chính và thời hạn thực hiện.`,
        r`Xác định các nguồn thu nhập.`,
        r`Thực hiện thu, chi theo kế hoạch.`,
        r`Đánh giá, điều chỉnh kế hoạch.`,
      ],
      answer: 0,
      steps: [
        r`Gia đình anh Q cùng bàn và chốt một con số (60 triệu đồng), một việc (sửa bếp) và một thời hạn (12 tháng).`,
        r`Bước đầu tiên của lập kế hoạch thu, chi là thảo luận để xác định mục tiêu tài chính và thời hạn.`,
        r`Gia đình chưa liệt kê nguồn thu, chưa chia khoản chi, chưa thực hiện nên các phương án còn lại chưa xảy ra.`,
        r`Vậy đây là bước xác định mục tiêu tài chính và thời hạn thực hiện.`,
      ],
    },
    {
      kind: "tf",
      q: r`Gia đình bà K có tổng thu nhập 22 triệu đồng mỗi tháng. Tháng 3, gia đình chi 12 triệu đồng cho ăn uống, điện nước và học phí; 7 triệu đồng cho mua sắm và du lịch; 4,5 triệu đồng trả góp một chiếc điện thoại đời mới mua vì đang có khuyến mãi. Cả nhà không ghi chép chi tiêu; cuối tháng thấy thiếu tiền nên phải vay người quen.`,
      statements: [
        {
          text: r`Để cân đối lại, gia đình bà K nên giảm tiền ăn uống và học phí trước, giữ nguyên khoản mua sắm, du lịch.`,
          answer: false,
          explain: r`Ăn uống, học phí là chi thiết yếu. Khi thiếu tiền phải giảm khoản không thiết yếu (mua sắm, du lịch) trước.`,
        },
        {
          text: r`Tháng 3, gia đình bà K chi nhiều hơn thu 1,5 triệu đồng.`,
          answer: true,
          steps: [
            r`Tổng chi: 12 + 7 + 4,5 = 23,5 triệu đồng.`,
            r`Tổng thu: 22 triệu đồng.`,
            r`Chi vượt thu: 23,5 − 22 = 1,5 triệu đồng. Nhận định đúng.`,
          ],
        },
        {
          text: r`Khoản 12 triệu đồng cho ăn uống, điện nước và học phí là chi thiết yếu.`,
          answer: true,
          explain: r`Đây là những khoản không thể thiếu cho sinh hoạt và học tập hằng ngày của gia đình.`,
        },
        {
          text: r`Mua trả góp điện thoại đời mới vì có khuyến mãi là một thói quen chi tiêu hợp lí của gia đình bà K.`,
          answer: false,
          explain: r`Đây là mua theo khuyến mãi khi thu nhập không đủ, góp phần làm chi vượt thu và phải vay nợ. Đó là thói quen chi tiêu chưa hợp lí.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thói quen nào dưới đây là thói quen chi tiêu hợp lí?`,
      options: [
        r`Tiêu thoải mái trong tháng, cuối tháng còn bao nhiêu thì để dành.`,
        r`Thấy hàng giảm giá là mua ngay vì sợ hết.`,
        r`Vay tiền để mua sắm cho bằng bạn bè.`,
        r`Trích một khoản tiết kiệm ngay khi nhận lương, rồi chi trong số còn lại.`,
      ],
      answer: 3,
      explain: r`Trích tiết kiệm trước rồi mới chi giúp gia đình luôn có khoản để dành và chi trong giới hạn thu nhập. Ba thói quen còn lại dễ dẫn đến không tiết kiệm được, mua thứ không cần hoặc mắc nợ.`,
    },
  ],
};

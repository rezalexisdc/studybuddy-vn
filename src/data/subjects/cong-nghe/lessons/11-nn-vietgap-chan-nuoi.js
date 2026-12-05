// Công nghệ 11 (Nông nghiệp), chương 5: Chăn nuôi theo tiêu chuẩn VietGAP.
const r = String.raw;

export default {
  title: "Chăn nuôi theo tiêu chuẩn VietGAP",
  goals: [
    r`Nêu được khái niệm và ý nghĩa của chăn nuôi theo tiêu chuẩn VietGAP.`,
    r`Trình bày được các yêu cầu chính của chăn nuôi VietGAP.`,
    r`Nhận biết được việc làm đúng, sai so với VietGAP trong một tình huống cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "1. VietGAP trong chăn nuôi là gì?" },
    {
      type: "key",
      title: "Khái niệm",
      text: r`VietGAP (Vietnamese Good Agricultural Practices) là quy trình thực hành sản xuất nông nghiệp tốt của Việt Nam. Trong chăn nuôi, VietGAP là những nguyên tắc, yêu cầu về chuồng trại, con giống, thức ăn, nước uống, thú y, chất thải, ghi chép... để tạo ra sản phẩm an toàn, bảo vệ môi trường, sức khoẻ người lao động và truy xuất được nguồn gốc.`,
    },
    {
      type: "list",
      items: [
        r`Với người tiêu dùng: sản phẩm an toàn, không tồn dư kháng sinh, hoá chất cấm; biết rõ nguồn gốc.`,
        r`Với người chăn nuôi: giảm dịch bệnh, giảm rủi ro; sản phẩm dễ bán, được giá, có thể vào siêu thị và xuất khẩu.`,
        r`Với xã hội: hạn chế ô nhiễm môi trường, bảo vệ sức khoẻ cộng đồng.`,
      ],
    },

    { type: "heading", text: "2. Các yêu cầu chính" },
    {
      type: "table",
      table: {
        head: ["Nhóm yêu cầu", "Nội dung chính"],
        rows: [
          ["Địa điểm, chuồng trại", "Phù hợp quy hoạch, xa khu dân cư và nguồn nước; có rào bao quanh, hố sát trùng; tách khu chăn nuôi, khu kho, khu xử lí chất thải, khu cách li"],
          ["Con giống", "Có nguồn gốc rõ ràng, khoẻ mạnh, có giấy kiểm dịch; nuôi cách li trước khi nhập đàn"],
          ["Thức ăn, nước uống", "Thức ăn có nguồn gốc, nằm trong danh mục được phép, không chứa chất cấm; nước uống sạch, được kiểm tra định kì; kho thức ăn riêng"],
          ["Thú y", "Có quy trình phòng bệnh, tiêm vaccine theo lịch; dùng thuốc thú y được phép, theo chỉ định, tuân thủ thời gian ngừng thuốc trước khi bán"],
          ["Vệ sinh, an toàn sinh học", "Sát trùng chuồng, người, xe ra vào; kiểm soát chuột, côn trùng, chim hoang"],
          ["Chất thải", "Thu gom, xử lí chất thải rắn, lỏng; xử lí xác vật nuôi chết đúng quy định"],
          ["Người lao động", "Được tập huấn, có bảo hộ lao động, được khám sức khoẻ"],
          ["Ghi chép, lưu trữ hồ sơ", "Ghi nhập giống, thức ăn, thuốc, tiêm phòng, dịch bệnh, xuất bán để truy xuất nguồn gốc"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ: ghi chép là xương sống của VietGAP",
      text: r`Không có sổ sách thì không truy xuất được nguồn gốc, không chứng minh được đã làm đúng quy trình. Mỗi lô sản phẩm phải biết được: giống từ đâu, ăn thức ăn gì, dùng thuốc gì, ngày nào, ngừng thuốc bao lâu trước khi bán.`,
    },

    { type: "heading", text: "3. Quy trình chăn nuôi theo VietGAP" },
    {
      type: "list",
      items: [
        r`Chuẩn bị chuồng trại và thiết bị đạt yêu cầu.`,
        r`Chọn và nhập con giống có nguồn gốc, cách li, kiểm dịch.`,
        r`Nuôi dưỡng, chăm sóc theo quy trình; cho ăn thức ăn đúng quy định.`,
        r`Phòng, trị bệnh theo quy trình thú y; ghi chép đầy đủ.`,
        r`Thu gom, xử lí chất thải.`,
        r`Xuất bán sau thời gian ngừng thuốc; lưu hồ sơ truy xuất. Cơ sở có thể đăng kí để tổ chức chứng nhận đánh giá và cấp giấy chứng nhận VietGAP.`,
      ],
    },

    {
      type: "example",
      q: r`Một trại gà đăng kí chứng nhận VietGAP. Khi kiểm tra thấy: (1) gà giống mua từ cơ sở có giấy kiểm dịch; (2) sổ ghi chép thuốc bị bỏ trống 2 tháng; (3) xác gà chết được chôn có rắc vôi tại khu xử lí riêng; (4) gà vừa tiêm kháng sinh hôm qua đã được xuất bán hôm nay. Việc nào đạt, việc nào chưa đạt?`,
      steps: [
        r`(1) Giống có nguồn gốc, có kiểm dịch: đạt.`,
        r`(2) Sổ ghi chép thuốc bỏ trống: chưa đạt, vì không truy xuất được thuốc đã dùng.`,
        r`(3) Xử lí xác gà chết tại khu riêng, có sát trùng: đạt.`,
        r`(4) Xuất bán ngay sau khi tiêm kháng sinh: chưa đạt, vì chưa đủ thời gian ngừng thuốc, thịt có thể tồn dư kháng sinh.`,
        r`Kết luận: việc (1) và (3) đạt; việc (2) và (4) chưa đạt và phải khắc phục trước khi được chứng nhận.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Mục tiêu chính của chăn nuôi theo tiêu chuẩn VietGAP là`,
      options: [
        r`tăng số con nuôi trên mỗi mét vuông chuồng bằng mọi giá.`,
        r`tạo sản phẩm an toàn, bảo vệ môi trường, sức khoẻ người lao động và truy xuất được nguồn gốc.`,
        r`dùng thật nhiều kháng sinh để vật nuôi không bị bệnh.`,
        r`thay thế hoàn toàn thức ăn công nghiệp bằng thức ăn thừa.`,
      ],
      answer: 1,
      explain: r`VietGAP hướng tới an toàn thực phẩm, môi trường, sức khoẻ người lao động và truy xuất nguồn gốc. Lạm dụng kháng sinh trái với VietGAP.`,
    },
    {
      kind: "choice",
      q: r`Theo VietGAP, việc ghi chép, lưu trữ hồ sơ nhằm mục đích`,
      options: [
        r`thay cho việc tiêm phòng.`,
        r`trang trí văn phòng trại.`,
        r`truy xuất nguồn gốc sản phẩm và chứng minh đã làm đúng quy trình.`,
        r`giảm số lần cho vật nuôi ăn.`,
      ],
      answer: 2,
      explain: r`Hồ sơ giúp biết mỗi lô sản phẩm đã dùng giống, thức ăn, thuốc gì, từ đó truy xuất nguồn gốc khi cần.`,
    },
    {
      kind: "tf",
      q: r`Một hộ chăn nuôi lợn đang áp dụng VietGAP:`,
      statements: [
        {
          text: r`Hộ được dùng chất cấm trong thức ăn nếu giúp lợn nhiều nạc hơn.`,
          answer: false,
          explain: r`VietGAP tuyệt đối không cho dùng chất cấm; thức ăn phải có nguồn gốc và nằm trong danh mục được phép.`,
        },
        {
          text: r`Lợn giống mới mua nên được nuôi cách li trước khi nhập đàn.`,
          answer: true,
          explain: r`Cách li giúp phát hiện con mang bệnh, không để lây cho đàn chính.`,
        },
        {
          text: r`Phải tuân thủ thời gian ngừng thuốc trước khi xuất bán lợn.`,
          answer: true,
          explain: r`Để thịt không còn tồn dư thuốc, bảo đảm an toàn cho người tiêu dùng.`,
        },
        {
          text: r`Người lao động trong trại không cần được tập huấn hay có bảo hộ lao động.`,
          answer: false,
          explain: r`VietGAP yêu cầu người lao động được tập huấn, có bảo hộ và được chăm sóc sức khoẻ.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây KHÔNG phù hợp với chăn nuôi VietGAP?`,
      options: [
        r`Xả thẳng nước thải chuồng ra kênh mương.`,
        r`Đặt hố sát trùng ở cổng trại.`,
        r`Mua con giống có giấy kiểm dịch.`,
        r`Ghi chép lịch tiêm vaccine.`,
      ],
      answer: 0,
      explain: r`VietGAP yêu cầu thu gom, xử lí chất thải. Xả thẳng nước thải ra kênh mương gây ô nhiễm và lây lan mầm bệnh.`,
    },
  ],
};

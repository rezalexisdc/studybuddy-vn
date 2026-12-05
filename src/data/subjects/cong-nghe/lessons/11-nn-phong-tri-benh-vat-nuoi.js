// Công nghệ 11 (Nông nghiệp), chương 4: Vai trò của phòng, trị bệnh trong chăn nuôi.
const r = String.raw;

export default {
  title: "Vai trò của phòng, trị bệnh trong chăn nuôi",
  goals: [
    r`Nêu được vai trò của phòng, trị bệnh trong chăn nuôi.`,
    r`Trình bày được các nguyên nhân gây bệnh cho vật nuôi và điều kiện để bệnh phát sinh.`,
    r`Nêu được các biện pháp phòng bệnh chính: vaccine, vệ sinh, an toàn sinh học.`,
  ],
  blocks: [
    { type: "heading", text: "1. Vì sao phải phòng, trị bệnh?" },
    {
      type: "list",
      items: [
        r`Bảo vệ vật nuôi: giảm số con chết, giúp vật nuôi khoẻ, lớn nhanh, cho năng suất cao.`,
        r`Bảo vệ người chăn nuôi: tránh thiệt hại kinh tế lớn khi dịch bùng phát (phải tiêu huỷ cả đàn, mất chi phí chữa trị).`,
        r`Bảo vệ sức khoẻ con người: một số bệnh lây từ vật nuôi sang người (như cúm gia cầm do một số chủng virus cúm A); sản phẩm từ vật nuôi khoẻ, không tồn dư thuốc thì an toàn thực phẩm.`,
        r`Bảo vệ môi trường và ngành chăn nuôi: hạn chế mầm bệnh lan ra môi trường; giữ uy tín để xuất khẩu sản phẩm.`,
      ],
    },

    { type: "heading", text: "2. Nguyên nhân gây bệnh" },
    {
      type: "table",
      table: {
        head: ["Nhóm nguyên nhân", "Ví dụ"],
        rows: [
          ["Sinh học (mầm bệnh)", "Virus, vi khuẩn, nấm, kí sinh trùng (giun, sán, ve, cầu trùng...)"],
          ["Lí học", "Nhiệt độ quá nóng, quá lạnh; chấn thương, va đập"],
          ["Hoá học", "Ngộ độc thức ăn mốc, thuốc trừ sâu, hoá chất, ngộ độc urea"],
          ["Dinh dưỡng", "Thiếu hoặc thừa chất dinh dưỡng: thiếu vitamin, thiếu khoáng, ăn thức ăn kém chất lượng"],
          ["Di truyền (bên trong)", "Dị tật bẩm sinh, bệnh do gen; giao phối cận huyết làm tăng các bệnh này"],
        ],
      },
    },
    {
      type: "text",
      text: r`Bệnh do mầm bệnh lây được từ con này sang con khác gọi là bệnh truyền nhiễm. Bệnh truyền nhiễm lây nhanh trên diện rộng thì thành dịch. Bệnh không do mầm bệnh (như thiếu vitamin, ngộ độc, chấn thương) gọi là bệnh thông thường, không lây lan.`,
    },
    {
      type: "key",
      title: "Ba yếu tố để bệnh phát sinh",
      text: r`Bệnh truyền nhiễm chỉ phát sinh khi có đủ ba yếu tố: có mầm bệnh; môi trường thuận lợi cho mầm bệnh (chuồng bẩn, ẩm, thời tiết thay đổi); vật nuôi yếu, sức đề kháng kém. Cắt bỏ được một yếu tố là ngăn được bệnh.`,
    },

    { type: "heading", text: "3. Các biện pháp phòng bệnh" },
    {
      type: "list",
      items: [
        r`Tiêm phòng vaccine đúng loại, đúng lịch: vaccine giúp cơ thể tạo miễn dịch trước khi gặp mầm bệnh. Vaccine dùng để phòng, không dùng để chữa con đã mắc bệnh.`,
        r`Nuôi dưỡng, chăm sóc tốt: thức ăn đủ chất, nước sạch, chuồng ấm về mùa đông, thoáng về mùa hè, để vật nuôi khoẻ, đề kháng tốt.`,
        r`Vệ sinh, sát trùng chuồng trại, dụng cụ định kì; thu gom, xử lí chất thải.`,
        r`An toàn sinh học: rào chắn trại; hố sát trùng ở cổng; người và xe vào trại phải sát trùng, thay quần áo, ủng; cách li vật nuôi mới mua; nuôi cùng vào cùng ra; không mua giống ở vùng có dịch.`,
        r`Khi có dịch: cách li con ốm, báo ngay cho cán bộ thú y, không bán chạy, không vứt xác vật nuôi ra môi trường.`,
      ],
    },
    {
      type: "key",
      title: "Nguyên tắc trị bệnh",
      text: r`Phát hiện sớm, chẩn đoán đúng bệnh, dùng đúng thuốc, đúng liều, đủ liệu trình theo hướng dẫn của bác sĩ thú y. Bệnh do virus thường không có thuốc đặc trị, kháng sinh không diệt được virus. Phải ngừng dùng thuốc đủ thời gian quy định trước khi giết mổ để thịt không tồn dư thuốc.`,
    },

    {
      type: "example",
      q: r`Một hộ mua 20 con lợn giống ở chợ về thả chung ngay với đàn lợn cũ. Một tuần sau cả đàn sốt, bỏ ăn. Hãy chỉ ra những sai sót và nêu cách làm đúng.`,
      steps: [
        r`Sai sót 1: mua giống ở chợ, không rõ nguồn gốc, không biết đã tiêm phòng chưa.`,
        r`Sai sót 2: thả chung ngay với đàn cũ. Nếu lợn mới mang mầm bệnh thì mầm bệnh lây sang cả đàn.`,
        r`Cách làm đúng: mua giống ở cơ sở uy tín, có giấy kiểm dịch, rõ lịch tiêm phòng.`,
        r`Nuôi cách li lợn mới ở chuồng riêng một thời gian (thường vài tuần), theo dõi sức khoẻ, tiêm phòng bổ sung rồi mới nhập đàn.`,
        r`Bây giờ: cách li con ốm, báo ngay cán bộ thú y để chẩn đoán, không tự ý bán lợn ốm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bệnh truyền nhiễm ở vật nuôi chỉ phát sinh khi có đủ ba yếu tố nào?`,
      options: [
        r`Thức ăn, nước uống, chuồng trại.`,
        r`Giống tốt, thức ăn tốt, chuồng tốt.`,
        r`Mầm bệnh, môi trường thuận lợi cho mầm bệnh, vật nuôi có sức đề kháng kém.`,
        r`Nhiệt độ, độ ẩm, ánh sáng.`,
      ],
      answer: 2,
      explain: r`Bệnh truyền nhiễm cần mầm bệnh, môi trường thuận lợi và vật nuôi yếu. Loại bỏ một trong ba yếu tố là ngăn được bệnh.`,
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về vaccine?`,
      options: [
        r`Vaccine dùng để tạo miễn dịch, phòng bệnh trước khi vật nuôi gặp mầm bệnh.`,
        r`Vaccine dùng để chữa khỏi bệnh cho con đang ốm nặng.`,
        r`Vaccine là kháng sinh diệt virus.`,
        r`Tiêm vaccine một lần thì phòng được mọi bệnh suốt đời.`,
      ],
      answer: 0,
      explain: r`Vaccine kích thích cơ thể tạo miễn dịch để phòng bệnh. Nó không chữa con đã mắc bệnh, không phải kháng sinh, và mỗi vaccine chỉ phòng một (hoặc vài) bệnh, nhiều loại phải tiêm nhắc lại.`,
    },
    {
      kind: "tf",
      q: r`Về nguyên nhân và biện pháp phòng, trị bệnh:`,
      statements: [
        {
          text: r`Gà bị ngộ độc do ăn thức ăn mốc là bệnh truyền nhiễm.`,
          answer: false,
          explain: r`Ngộ độc do độc tố trong thức ăn là bệnh thông thường, nguyên nhân hoá học, không lây từ con này sang con khác.`,
        },
        {
          text: r`Kháng sinh không có tác dụng diệt virus.`,
          answer: true,
          explain: r`Kháng sinh tác động lên vi khuẩn. Với bệnh do virus, kháng sinh chỉ dùng để chống vi khuẩn bội nhiễm theo chỉ định thú y.`,
        },
        {
          text: r`Vật nuôi mới mua về nên được nuôi cách li một thời gian trước khi nhập đàn.`,
          answer: true,
          explain: r`Cách li giúp phát hiện con mang bệnh trước khi nó lây cho cả đàn.`,
        },
        {
          text: r`Có thể giết mổ lợn ngay sau khi tiêm kháng sinh mà không ảnh hưởng tới người ăn.`,
          answer: false,
          explain: r`Phải ngừng thuốc đủ thời gian quy định trước khi giết mổ, nếu không thịt còn tồn dư thuốc, hại sức khoẻ người ăn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây thuộc biện pháp an toàn sinh học trong trại chăn nuôi?`,
      options: [
        r`Cho khách tham quan tự do đi vào chuồng.`,
        r`Đặt hố sát trùng ở cổng, người và xe vào trại phải sát trùng.`,
        r`Mua giống ở bất kì đâu có giá rẻ.`,
        r`Vứt xác vật nuôi chết xuống sông.`,
      ],
      answer: 1,
      explain: r`An toàn sinh học là ngăn mầm bệnh vào trại và ra khỏi trại. Hố sát trùng ở cổng là biện pháp điển hình; các việc còn lại làm tăng nguy cơ lây bệnh.`,
    },
    {
      kind: "choice",
      q: r`Khi phát hiện vật nuôi trong đàn chết nhiều bất thường, người chăn nuôi nên`,
      options: [
        r`bán ngay cả đàn để gỡ vốn.`,
        r`tự mua kháng sinh về tiêm cho cả đàn mà không cần chẩn đoán.`,
        r`vứt xác ra vườn cho nhanh.`,
        r`cách li con ốm và báo ngay cho cán bộ thú y.`,
      ],
      answer: 3,
      explain: r`Bán chạy hay vứt xác làm dịch lan rộng. Tự dùng kháng sinh khi chưa rõ bệnh có thể vô ích (bệnh do virus) và gây kháng thuốc. Cần cách li và báo thú y.`,
    },
  ],
};

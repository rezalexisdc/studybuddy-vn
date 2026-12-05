// Công nghệ 11 (Nông nghiệp), chương 3: Các nhóm thức ăn chăn nuôi.
const r = String.raw;

export default {
  title: "Các nhóm thức ăn chăn nuôi",
  goals: [
    r`Kể được các nhóm thức ăn chăn nuôi và lấy được ví dụ cho mỗi nhóm.`,
    r`Nêu được vai trò của từng nhóm thức ăn với vật nuôi.`,
    r`Phân biệt được thức ăn hỗn hợp hoàn chỉnh và thức ăn đậm đặc.`,
  ],
  blocks: [
    { type: "heading", text: "Thức ăn chăn nuôi là gì?" },
    {
      type: "text",
      text: r`Thức ăn chăn nuôi là những sản phẩm có nguồn gốc thực vật, động vật, vi sinh vật, khoáng chất hoặc hoá học mà vật nuôi ăn được, cung cấp chất dinh dưỡng giúp vật nuôi sống, lớn lên và cho sản phẩm. Thức ăn được chia nhóm theo thành phần dinh dưỡng chủ yếu.`,
    },

    { type: "heading", text: "1. Các nhóm thức ăn" },
    {
      type: "table",
      table: {
        head: ["Nhóm", "Đặc điểm", "Ví dụ", "Vai trò chính"],
        rows: [
          ["Giàu năng lượng", "Nhiều tinh bột hoặc chất béo; ít protein (dưới 20% protein thô) và ít xơ", "Ngô, thóc, tấm, cám gạo, sắn, khoai, dầu mỡ", "Cung cấp năng lượng"],
          ["Giàu protein", "Từ 20% protein thô trở lên, ít xơ", "Khô dầu đậu tương, khô dầu lạc, bột cá, bột thịt xương, đậu đỗ", "Xây dựng cơ thể, tạo thịt, sữa, trứng"],
          ["Thô xanh", "Nhiều nước (thức ăn xanh) hoặc nhiều xơ (thức ăn thô, từ 18% xơ thô trở lên)", "Cỏ tươi, rau, thân cây ngô; rơm, cỏ khô", "Cung cấp xơ, vitamin; chủ yếu cho gia súc nhai lại"],
          ["Khoáng", "Chứa các nguyên tố khoáng", "Bột vỏ sò, bột xương, đá vôi, muối ăn, premix khoáng", "Tạo xương, vỏ trứng; tham gia trao đổi chất"],
          ["Vitamin", "Chứa các vitamin, dùng lượng nhỏ", "Rau xanh, premix vitamin", "Giúp cơ thể phát triển, tăng sức đề kháng"],
          ["Thức ăn hỗn hợp", "Trộn nhiều nguyên liệu theo công thức", "Thức ăn viên, thức ăn bột công nghiệp", "Cân đối dinh dưỡng, tiện dùng"],
        ],
      },
    },
    {
      type: "key",
      title: "Mốc phân nhóm hay dùng",
      text: r`Thức ăn thô: xơ thô từ 18% trở lên (tính theo chất khô). Thức ăn giàu protein: protein thô từ 20% trở lên, xơ thấp. Thức ăn giàu năng lượng: protein thô dưới 20%, xơ thấp.`,
    },

    { type: "heading", text: "2. Thức ăn hỗn hợp" },
    {
      type: "table",
      table: {
        head: ["Loại", "Thức ăn hỗn hợp hoàn chỉnh", "Thức ăn đậm đặc"],
        rows: [
          ["Thành phần", "Đủ chất dinh dưỡng theo nhu cầu của vật nuôi", "Hàm lượng protein, khoáng, vitamin cao"],
          ["Cách dùng", "Cho ăn trực tiếp, không cần trộn thêm", "Phải trộn thêm thức ăn giàu năng lượng (ngô, cám, tấm) theo hướng dẫn rồi mới cho ăn"],
          ["Phù hợp", "Trang trại lớn, cần tiện lợi", "Hộ có sẵn ngô, cám, muốn giảm chi phí"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra còn có thức ăn bổ sung (premix vitamin, premix khoáng, amino acid tổng hợp, men tiêu hoá). Chúng dùng lượng rất nhỏ, trộn vào thức ăn để bù những chất còn thiếu.`,
    },

    { type: "heading", text: "3. Chọn thức ăn theo loài vật nuôi" },
    {
      type: "list",
      items: [
        r`Trâu, bò, dê, cừu (nhai lại): dạ cỏ có vi sinh vật tiêu hoá được xơ, nên khẩu phần chủ yếu là thức ăn thô xanh, bổ sung thức ăn tinh khi cần năng suất cao.`,
        r`Lợn, gà (dạ dày đơn): tiêu hoá xơ kém, cần thức ăn tinh giàu năng lượng và protein; thô xanh chỉ dùng một phần nhỏ.`,
        r`Gà đẻ cần nhiều calcium để tạo vỏ trứng, nên được bổ sung bột vỏ sò hoặc đá vôi.`,
      ],
    },

    {
      type: "example",
      q: r`Một hộ có sẵn nhiều ngô và cám gạo, muốn nuôi lợn thịt mà giảm chi phí thức ăn. Họ nên mua thức ăn hỗn hợp hoàn chỉnh hay thức ăn đậm đặc? Vì sao?`,
      steps: [
        r`Ngô và cám gạo thuộc nhóm giàu năng lượng nhưng thiếu protein, khoáng, vitamin.`,
        r`Thức ăn đậm đặc giàu protein, khoáng, vitamin, được làm ra để trộn với thức ăn giàu năng lượng.`,
        r`Trộn đậm đặc với ngô, cám theo hướng dẫn trên bao thì được khẩu phần cân đối mà tận dụng được nguyên liệu nhà có.`,
        r`Mua thức ăn hoàn chỉnh thì không dùng được ngô, cám sẵn có, chi phí cao hơn.`,
        r`Kết luận: nên mua thức ăn đậm đặc để trộn với ngô và cám gạo.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhóm nào sau đây gồm toàn thức ăn giàu protein?`,
      options: [
        r`Ngô, thóc, sắn.`,
        r`Rơm, cỏ khô, thân cây ngô.`,
        r`Khô dầu đậu tương, bột cá, bột thịt xương.`,
        r`Bột vỏ sò, đá vôi, muối ăn.`,
      ],
      answer: 2,
      explain: r`Ngô, thóc, sắn giàu năng lượng; rơm, cỏ khô là thức ăn thô; bột vỏ sò, đá vôi, muối là thức ăn khoáng.`,
    },
    {
      kind: "choice",
      q: r`Vì sao trâu, bò sử dụng được nhiều thức ăn thô xanh như rơm, cỏ?`,
      options: [
        r`Vì trâu, bò có dạ cỏ chứa vi sinh vật tiêu hoá được chất xơ.`,
        r`Vì trâu, bò không cần năng lượng.`,
        r`Vì rơm, cỏ giàu protein hơn bột cá.`,
        r`Vì trâu, bò không tiêu hoá được tinh bột.`,
      ],
      answer: 0,
      explain: r`Vi sinh vật trong dạ cỏ phân giải xơ thành chất mà trâu bò dùng được. Rơm, cỏ nghèo protein hơn bột cá rất nhiều, và trâu bò vẫn tiêu hoá được tinh bột.`,
    },
    {
      kind: "tf",
      q: r`Về các nhóm thức ăn chăn nuôi:`,
      statements: [
        {
          text: r`Thức ăn đậm đặc có thể cho vật nuôi ăn trực tiếp mà không cần trộn thêm.`,
          answer: false,
          explain: r`Thức ăn đậm đặc quá giàu protein, khoáng; phải trộn với thức ăn giàu năng lượng theo hướng dẫn mới cân đối.`,
        },
        {
          text: r`Gà đẻ cần được bổ sung calcium để tạo vỏ trứng.`,
          answer: true,
          explain: r`Vỏ trứng chủ yếu là calcium carbonate; thiếu calcium thì trứng vỏ mỏng, dễ vỡ.`,
        },
        {
          text: r`Cám gạo, tấm thuộc nhóm thức ăn giàu năng lượng.`,
          answer: true,
          explain: r`Cám gạo, tấm có nhiều tinh bột (cám gạo còn có chất béo), protein dưới 20% nên thuộc nhóm giàu năng lượng.`,
        },
        {
          text: r`Premix vitamin được dùng với khối lượng lớn, thay cho thức ăn tinh.`,
          answer: false,
          explain: r`Premix chỉ dùng lượng rất nhỏ trộn vào thức ăn để bổ sung chất còn thiếu, không thay được thức ăn tinh.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Theo cách phân nhóm phổ biến, thức ăn thô là thức ăn có hàm lượng xơ thô (tính theo chất khô)`,
      options: [r`dưới 5%.`, r`từ 18% trở lên.`, r`đúng 10%.`, r`dưới 1%.`],
      answer: 1,
      explain: r`Thức ăn có từ 18% xơ thô trở lên được xếp vào thức ăn thô (rơm, cỏ khô...).`,
    },
    {
      kind: "choice",
      q: r`Thức ăn hỗn hợp hoàn chỉnh khác thức ăn đậm đặc ở chỗ`,
      options: [
        r`chỉ dùng cho trâu, bò.`,
        r`không chứa protein.`,
        r`phải trộn thêm ngô, cám mới cho ăn được.`,
        r`đã đủ chất dinh dưỡng theo nhu cầu, cho ăn trực tiếp được.`,
      ],
      answer: 3,
      explain: r`Thức ăn hoàn chỉnh cân đối sẵn mọi chất, cho ăn ngay. Thức ăn đậm đặc mới là loại phải trộn thêm thức ăn giàu năng lượng.`,
    },
  ],
};

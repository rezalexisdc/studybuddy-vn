// Công nghệ 11 (Công nghiệp), chương 2: Vật liệu phi kim loại và vật liệu mới.
const r = String.raw;

export default {
  title: "Vật liệu phi kim loại và vật liệu mới",
  goals: [
    r`Phân biệt được nhựa nhiệt dẻo và nhựa nhiệt rắn; nêu được tính chất, công dụng của cao su và gốm.`,
    r`Giải thích được vật liệu composite là gì và vì sao nó tốt hơn từng thành phần riêng lẻ.`,
    r`Nêu được ví dụ về vật liệu nano và vật liệu thông minh.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao cần vật liệu phi kim loại?" },
    {
      type: "text",
      text: r`Kim loại bền nhưng nặng, dễ gỉ và dẫn điện. Nhiều chi tiết lại cần nhẹ, cách điện, không gỉ hoặc đàn hồi. Khi đó người ta dùng vật liệu phi kim loại: chất dẻo, cao su, gốm. Chúng thường rẻ và dễ tạo hình hàng loạt.`,
    },

    { type: "heading", text: "1. Chất dẻo (polymer)" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Nhựa nhiệt dẻo", "Nhựa nhiệt rắn"],
        rows: [
          ["Khi đun nóng", "Mềm ra, chảy lỏng; nguội thì cứng lại. Làm đi làm lại được", "Đóng rắn một lần; đun lại không chảy mà bị cháy, phân huỷ"],
          ["Tái chế", "Tái chế được bằng cách nấu chảy, đúc lại", "Khó tái chế"],
          ["Ví dụ", "PE (túi nilon, can nhựa), PP (hộp đựng thực phẩm), PVC (ống nước)", "Bakelite (vỏ ổ cắm, tay cầm nồi), nhựa epoxy (keo dán, nền composite)"],
        ],
      },
    },
    {
      type: "text",
      text: r`Chất dẻo nhẹ, cách điện, chống ăn mòn và dễ đúc thành hình phức tạp. Điểm yếu: kém bền hơn kim loại, nhiều loại chịu nhiệt kém và lâu phân huỷ ngoài môi trường.`,
    },

    { type: "heading", text: "2. Cao su và gốm" },
    {
      type: "list",
      items: [
        r`Cao su: rất đàn hồi (kéo giãn rồi trở lại hình cũ), cách điện, không thấm nước, giảm chấn tốt. Dùng làm lốp xe, dây curoa, gioăng làm kín, đệm chống rung, vỏ bọc dây điện.`,
        r`Gốm kĩ thuật: rất cứng, chịu nhiệt rất cao, chịu mài mòn, cách điện, nhưng giòn. Dùng làm mảnh dao cắt, sứ cách điện trên cột điện, lớp lót lò nung, bugi.`,
      ],
    },

    { type: "heading", text: "3. Vật liệu composite" },
    {
      type: "key",
      title: "Composite = nền + cốt",
      text: r`Vật liệu composite gồm hai hay nhiều vật liệu khác nhau ghép lại: vật liệu nền (liên kết, bao bọc, giữ hình dạng) và vật liệu cốt (chịu lực chính, làm tăng độ bền). Composite có những tính chất tốt mà từng thành phần riêng không có.`,
    },
    {
      type: "table",
      table: {
        head: ["Composite", "Nền", "Cốt", "Dùng làm"],
        rows: [
          ["Nhựa cốt sợi thuỷ tinh", "Nhựa", "Sợi thuỷ tinh", "Vỏ thuyền, bồn chứa, mũ bảo hiểm"],
          ["Nhựa cốt sợi carbon", "Nhựa epoxy", "Sợi carbon", "Khung xe đạp thể thao, cánh máy bay, vợt tennis"],
          ["Bê tông cốt thép", "Bê tông", "Thép", "Cột, dầm, sàn nhà, cầu"],
        ],
      },
    },

    { type: "heading", text: "4. Vật liệu mới" },
    {
      type: "list",
      items: [
        r`Vật liệu nano: có cấu trúc với kích thước cỡ nanomét (1 nm bằng một phần tỉ mét, khoảng từ 1 đến 100 nm). Ở kích thước này vật liệu có tính chất khác hẳn: ống nano carbon rất bền mà rất nhẹ; lớp phủ nano giúp kính, vải chống bám nước, bám bẩn.`,
        r`Vật liệu thông minh: tự thay đổi tính chất khi môi trường thay đổi (nhiệt độ, lực, điện trường, ánh sáng). Ví dụ: hợp kim nhớ hình bị uốn cong rồi, khi được nung nóng thì tự trở về hình dạng ban đầu; vật liệu áp điện sinh ra điện áp khi bị nén, dùng trong bật lửa gas, cảm biến.`,
      ],
    },
    {
      type: "example",
      q: r`Một xưởng cần làm vỏ thuyền nhỏ: nhẹ, không gỉ trong nước biển, đủ bền khi va chạm nhẹ. Nên chọn thép, nhựa PE thông thường hay nhựa cốt sợi thuỷ tinh? Giải thích.`,
      steps: [
        r`Thép bền nhưng nặng và dễ gỉ trong nước biển, phải sơn chống gỉ thường xuyên.`,
        r`Nhựa PE thông thường nhẹ, không gỉ nhưng kém cứng, vỏ thuyền lớn dễ bị móp, biến dạng.`,
        r`Nhựa cốt sợi thuỷ tinh: nền nhựa không gỉ, nhẹ; cốt sợi thuỷ tinh chịu lực giúp vỏ cứng và bền.`,
        r`Kết luận: chọn nhựa cốt sợi thuỷ tinh (một loại composite), vì nó gộp được cái nhẹ, không gỉ của nhựa với cái bền của sợi thuỷ tinh.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đặc điểm nào đúng với nhựa nhiệt dẻo?`,
      options: [
        r`Đun nóng thì mềm, chảy; nguội thì cứng lại, có thể tái chế.`,
        r`Đóng rắn một lần, đun lại thì cháy.`,
        r`Dẫn điện tốt như đồng.`,
        r`Cứng và chịu nhiệt hơn gốm.`,
      ],
      answer: 0,
      explain: r`Nhựa nhiệt dẻo như PE, PP, PVC nấu chảy và đúc lại được nhiều lần. Đóng rắn một lần là đặc điểm của nhựa nhiệt rắn. Chất dẻo nói chung cách điện và chịu nhiệt kém hơn gốm.`,
    },
    {
      kind: "choice",
      q: r`Vật liệu nào phù hợp nhất để làm sứ cách điện treo dây trên cột điện cao thế?`,
      options: [r`Thép carbon.`, r`Nhôm.`, r`Gốm kĩ thuật.`, r`Đồng thau.`],
      answer: 2,
      explain: r`Sứ cách điện cần cách điện tốt, chịu thời tiết, chịu nhiệt và không lão hoá: gốm đáp ứng được. Thép, nhôm, đồng thau đều là kim loại dẫn điện.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về vật liệu composite và vật liệu mới.`,
      statements: [
        {
          text: r`Trong bê tông cốt thép, thép là vật liệu cốt, bê tông là vật liệu nền.`,
          answer: true,
          explain: r`Thép chịu lực kéo chính, bê tông bao bọc, liên kết và chịu nén.`,
        },
        {
          text: r`Composite chỉ là một vật liệu duy nhất được nung chảy ở nhiệt độ cao.`,
          answer: false,
          explain: r`Composite gồm ít nhất hai vật liệu khác nhau ghép lại: nền và cốt.`,
        },
        {
          text: r`Hợp kim nhớ hình có thể tự trở về hình dạng ban đầu khi được nung nóng.`,
          answer: true,
          explain: r`Đây là ví dụ tiêu biểu của vật liệu thông minh: tính chất thay đổi theo nhiệt độ.`,
        },
        {
          text: r`Vật liệu nano là vật liệu có kích thước cỡ milimét.`,
          answer: false,
          explain: r`Vật liệu nano có cấu trúc cỡ nanomét, khoảng từ 1 đến 100 nm. Một milimét bằng một triệu nanomét.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao lốp xe được làm chủ yếu từ cao su?`,
      options: [
        r`Vì cao su dẫn điện tốt.`,
        r`Vì cao su chịu nhiệt cao hơn thép.`,
        r`Vì cao su cứng hơn gốm.`,
        r`Vì cao su đàn hồi, giảm chấn tốt, bám đường và không thấm nước.`,
      ],
      answer: 3,
      explain: r`Tính đàn hồi giúp lốp êm, bám đường và chứa được khí nén bên trong. Cao su cách điện, chịu nhiệt kém hơn thép và mềm hơn gốm nhiều.`,
    },
    {
      kind: "choice",
      q: r`Tay cầm của nồi, chảo thường làm bằng bakelite (nhựa nhiệt rắn) chứ không phải nhựa PE vì`,
      options: [
        r`bakelite dẫn nhiệt tốt hơn nên cầm sẽ ấm tay.`,
        r`bakelite không bị mềm, chảy khi nóng, lại dẫn nhiệt kém nên không bỏng tay.`,
        r`PE đắt hơn bakelite rất nhiều.`,
        r`bakelite là kim loại nhẹ.`,
      ],
      answer: 1,
      explain: r`Nhựa nhiệt rắn đã đóng rắn thì không mềm lại khi bị đun nóng, còn PE gặp nhiệt sẽ mềm, chảy. Bakelite là chất dẻo nên dẫn nhiệt kém, cầm không bị bỏng.`,
    },
  ],
};

// Công nghệ 10 (Công nghiệp), chương 3: Những yếu tố ảnh hưởng đến thiết kế kĩ thuật.
const r = String.raw;

export default {
  title: "Những yếu tố ảnh hưởng đến thiết kế kĩ thuật",
  goals: [
    r`Kể được các yếu tố ảnh hưởng đến thiết kế kĩ thuật: sản phẩm, người dùng, nguồn lực, kinh tế, an toàn, môi trường, văn hoá, pháp luật.`,
    r`Phân tích được các yếu tố đó trong một tình huống thiết kế cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải xét các yếu tố ảnh hưởng?" },
    {
      type: "text",
      text: r`Một ý tưởng hay trên giấy vẫn có thể thất bại khi thành sản phẩm: quá đắt nên không ai mua, khó dùng với người già, vi phạm quy định an toàn, hay gây ô nhiễm. Vì thế ngay từ đầu, người thiết kế phải xét nhiều yếu tố cùng lúc. Có hai nhóm lớn: yếu tố bên trong (thuộc về sản phẩm và người dùng) và yếu tố bên ngoài (nguồn lực, kinh tế, xã hội, môi trường).`,
    },
    {
      type: "table",
      table: {
        head: ["Yếu tố", "Người thiết kế cần trả lời", "Ví dụ"],
        rows: [
          ["Sản phẩm", "Sản phẩm cần chức năng gì, kết cấu, kích thước, vật liệu thế nào, độ bền bao nhiêu?", "Ấm đun nước cần sôi nhanh, tự ngắt, quai cầm không nóng"],
          ["Người dùng", "Ai dùng, dùng ở đâu, có nhu cầu, thói quen, vóc dáng, sức khoẻ ra sao?", "Ghế cho học sinh tiểu học phải thấp hơn ghế cho học sinh trung học"],
          ["Nguồn lực", "Có đủ tiền, nhân lực, máy móc, công nghệ, vật liệu, thời gian không?", "Xưởng không có máy in 3D kim loại thì không thiết kế chi tiết phải in bằng cách đó"],
          ["Kinh tế", "Giá thành có phù hợp với túi tiền người mua, có cạnh tranh được không?", "Chọn vật liệu nhựa thay cho thép không gỉ để hạ giá"],
          ["An toàn", "Sản phẩm có gây điện giật, bỏng, kẹp tay, cháy nổ không?", "Ổ cắm có nắp che cho nhà có trẻ nhỏ"],
          ["Môi trường", "Sản xuất, sử dụng, thải bỏ có gây ô nhiễm, tốn năng lượng không; tái chế được không?", "Dùng vật liệu tái chế, thiết kế dễ tháo rời để phân loại"],
          ["Văn hoá, thẩm mĩ, pháp luật", "Có hợp phong tục, thị hiếu, có đúng tiêu chuẩn và quy định pháp luật không?", "Bao bì thực phẩm phải ghi nhãn đúng quy định"],
        ],
      },
    },
    {
      type: "key",
      title: "Người dùng là trung tâm",
      text: r`Sản phẩm được làm ra để con người dùng. Kích thước sản phẩm phải hợp với kích thước cơ thể người dùng (bàn ghế, tay cầm, nút bấm), cách dùng phải dễ hiểu, an toàn, kể cả với người già, trẻ em, người khuyết tật nếu họ là người dùng.`,
    },
    {
      type: "text",
      text: r`Các yếu tố thường mâu thuẫn nhau: muốn bền thì dùng vật liệu tốt nhưng giá tăng; muốn rẻ thì có thể kém an toàn. Người thiết kế phải cân bằng, nhưng không bao giờ được hi sinh yếu tố an toàn.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một nhóm thiết kế xe đẩy hàng cho các tiểu thương ở chợ. Hãy phân tích các yếu tố ảnh hưởng chính.`,
      steps: [
        r`Sản phẩm: phải chở được hàng nặng, bánh xe chạy được trên nền chợ ẩm ướt, gấp gọn khi không dùng.`,
        r`Người dùng: nhiều người là phụ nữ lớn tuổi, nên tay đẩy phải ở độ cao vừa tầm, xe nhẹ, dễ điều khiển.`,
        r`Nguồn lực và kinh tế: tiểu thương không có nhiều tiền, xưởng địa phương chỉ có máy hàn, máy cắt, nên dùng ống thép và bánh xe có sẵn, giá vừa phải.`,
        r`An toàn và môi trường: không có cạnh sắc, có phanh khi đứng trên dốc; sơn chống gỉ không độc, khung thép tái chế được.`,
        r`Kết luận: thiết kế khung ống thép gấp được, bánh cao su có phanh, tay đẩy chỉnh độ cao, đáp ứng hài hoà các yếu tố.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thiết kế bàn học có thể nâng hạ độ cao để học sinh lớp 1 đến lớp 5 đều dùng được là xét đến yếu tố`,
      options: [r`người dùng.`, r`môi trường.`, r`pháp luật.`, r`nguồn lực.`],
      answer: 0,
      explain: r`Chiều cao của học sinh các lớp khác nhau, nên bàn phải chỉnh được cho vừa vóc dáng người dùng.`,
    },
    {
      kind: "choice",
      q: r`Một xưởng nhỏ chỉ có máy hàn và máy khoan nên chọn thiết kế khung bằng thép ống hàn thay vì đúc nhôm. Quyết định này chủ yếu do yếu tố`,
      options: [r`văn hoá.`, r`thẩm mĩ.`, r`nguồn lực.`, r`người dùng.`],
      answer: 2,
      explain: r`Máy móc, công nghệ sẵn có là nguồn lực. Thiết kế phải làm ra được bằng những gì xưởng có.`,
    },
    {
      kind: "choice",
      q: r`Việc thiết kế vỏ máy dễ tháo rời để phân loại nhựa và kim loại khi thải bỏ thể hiện sự quan tâm đến yếu tố`,
      options: [r`kinh tế.`, r`an toàn.`, r`người dùng.`, r`môi trường.`],
      answer: 3,
      explain: r`Dễ phân loại thì dễ tái chế, giảm rác thải, tức là quan tâm đến môi trường trong cả vòng đời sản phẩm.`,
    },
    {
      kind: "tf",
      q: r`Công ty X thiết kế nồi cơm điện mini cho sinh viên ở trọ.`,
      statements: [
        {
          text: r`Dung tích nhỏ, giá rẻ là xuất phát từ nhu cầu và khả năng chi trả của người dùng.`,
          answer: true,
          explain: r`Sinh viên thường nấu ít và có ít tiền, nên dung tích và giá phải phù hợp.`,
        },
        {
          text: r`Có rơ le tự ngắt, vỏ cách nhiệt là xét đến yếu tố an toàn.`,
          answer: true,
          explain: r`Các chi tiết này chống quá nhiệt, chống bỏng cho người dùng.`,
        },
        {
          text: r`Để hạ giá thành, có thể bỏ phần cách điện của dây nguồn.`,
          answer: false,
          explain: r`Không bao giờ được hi sinh an toàn để giảm giá. Dây nguồn hở có thể gây điện giật, cháy.`,
        },
        {
          text: r`Nồi chỉ cần nấu được cơm, không cần quan tâm đến các tiêu chuẩn an toàn điện của nhà nước.`,
          answer: false,
          explain: r`Thiết bị điện bán ra phải đáp ứng tiêu chuẩn, quy chuẩn kĩ thuật theo quy định pháp luật.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về các yếu tố ảnh hưởng đến thiết kế?`,
      options: [
        r`Chỉ cần quan tâm đến chức năng của sản phẩm.`,
        r`Các yếu tố có thể mâu thuẫn nhau, người thiết kế phải cân bằng chúng nhưng luôn đảm bảo an toàn.`,
        r`Yếu tố kinh tế luôn quan trọng hơn an toàn.`,
        r`Văn hoá không ảnh hưởng đến thiết kế sản phẩm kĩ thuật.`,
      ],
      answer: 1,
      explain: r`Bền, rẻ, đẹp, an toàn thường kéo nhau theo các hướng khác nhau. Người thiết kế cân bằng các yếu tố, trong đó an toàn là điều không được đánh đổi.`,
    },
  ],
};

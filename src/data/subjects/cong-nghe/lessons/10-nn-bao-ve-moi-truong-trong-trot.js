// Công nghệ 10 (Nông nghiệp), chương 8: Bảo vệ môi trường và xử lí chất thải trồng trọt.
const r = String.raw;

export default {
  title: "Bảo vệ môi trường và xử lí chất thải trồng trọt",
  goals: [
    r`Nêu được những tác động xấu của hoạt động trồng trọt đến môi trường đất, nước, không khí.`,
    r`Trình bày được cách xử lí rơm rạ, phụ phẩm, bao bì thuốc bảo vệ thực vật và màng phủ nông nghiệp.`,
    r`Đề xuất được việc làm cụ thể để trồng trọt thân thiện với môi trường.`,
  ],
  blocks: [
    { type: "heading", text: "Trồng trọt có thể gây ô nhiễm như thế nào?" },
    {
      type: "table",
      table: {
        head: ["Nguồn gây ô nhiễm", "Tác hại"],
        rows: [
          ["Bón thừa phân hoá học", "Phân không được cây dùng hết bị rửa trôi xuống ao hồ, sông ngòi làm tảo phát triển quá mức (phú dưỡng), nước thiếu oxygen, cá chết; đạm dư thấm xuống nước ngầm; đất chua, chai cứng"],
          ["Lạm dụng thuốc bảo vệ thực vật", "Tồn dư trong nông sản gây ngộ độc; ô nhiễm đất, nước; giết chết thiên địch, ong thụ phấn; sâu bệnh kháng thuốc"],
          ["Vứt bao bì thuốc bảo vệ thực vật bừa bãi", "Thuốc còn sót trong chai, gói ngấm vào đất, chảy xuống kênh mương, gây nguy hiểm cho người và vật nuôi"],
          ["Đốt rơm rạ ngoài đồng", "Khói bụi gây ô nhiễm không khí, ảnh hưởng sức khoẻ, giao thông; thải khí nhà kính; đất mất chất hữu cơ, vi sinh vật có ích ở lớp đất mặt bị chết"],
          ["Màng phủ, túi nilon bỏ lại ruộng", "Rất khó phân huỷ, tích tụ trong đất, cản trở rễ cây và sự thấm nước"],
        ],
      },
    },

    { type: "heading", text: "Xử lí phụ phẩm và chất thải" },
    {
      type: "list",
      items: [
        r`Rơm rạ, thân lá cây: ủ với chế phẩm vi sinh (thường chứa nấm Trichoderma) thành phân hữu cơ; làm giá thể trồng nấm rơm; làm thức ăn cho trâu bò; phủ gốc cây giữ ẩm, chống cỏ; vùi vào đất cùng chế phẩm phân huỷ rơm.`,
        r`Bao bì thuốc bảo vệ thực vật: sau khi dùng, súc rửa chai, gói ba lần, đổ nước súc vào bình phun để phun lên chính ruộng đó; bỏ bao bì vào bể chứa (thùng thu gom) đặt ở bờ ruộng; bao bì được đơn vị có chức năng thu gom đi xử lí. Không vứt xuống kênh mương, không đốt, không chôn bừa, không dùng để đựng thực phẩm, nước uống.`,
        r`Thuốc thừa, nước rửa bình: không đổ xuống ao hồ, giếng nước; không rửa bình phun ở nguồn nước sinh hoạt.`,
        r`Màng phủ nông nghiệp: thu gom sau vụ, không đốt; ưu tiên màng phủ dùng được nhiều vụ hoặc màng phủ sinh học tự phân huỷ.`,
        r`Phụ phẩm bị bệnh: thu gom, tiêu huỷ đúng cách để không làm nguồn lây bệnh cho vụ sau.`,
      ],
    },
    {
      type: "key",
      title: "Hướng trồng trọt thân thiện môi trường",
      text: r`Bón phân cân đối, đúng "bốn đúng", tăng phân hữu cơ; áp dụng quản lí dịch hại tổng hợp (IPM), ưu tiên chế phẩm sinh học; tưới tiết kiệm (nhỏ giọt, phun mưa); tận dụng phụ phẩm thay vì đốt; sản xuất theo VietGAP, hữu cơ; thu gom bao bì, màng phủ. Phụ phẩm là tài nguyên, không phải rác.`,
    },

    {
      type: "example",
      q: r`Sau vụ gặt, một hộ có ruộng 0,6 ha. Giả sử mỗi ha để lại khoảng 5 tấn rơm. Hộ định ủ toàn bộ rơm làm phân với chế phẩm vi sinh theo liều 1 kg chế phẩm cho 1 tấn rơm. Tính lượng rơm, lượng chế phẩm, và nêu lợi ích so với đốt rơm.`,
      steps: [
        r`Lượng rơm: $5 \times 0{,}6 = 3$ tấn.`,
        r`Lượng chế phẩm: $3 \times 1 = 3$ kg.`,
        r`Cách ủ: trộn rơm với chế phẩm, tưới đủ ẩm, đánh đống, phủ bạt, đảo trộn định kì cho đến khi hoai.`,
        r`Lợi ích: không khói bụi, không mất chất hữu cơ; có phân hữu cơ bón lại cho ruộng, cải tạo đất, giảm lượng phân hoá học phải mua.`,
        r`Kết luận: 3 tấn rơm cần 3 kg chế phẩm; ủ phân vừa bảo vệ môi trường vừa tiết kiệm chi phí.`,
      ],
    },
    {
      type: "example",
      q: r`Giả sử cây lúa chỉ hấp thu được 45% lượng đạm bón vào; phần còn lại bị mất ra môi trường (bay hơi, rửa trôi, thấm sâu). Một ruộng được bón 100 kg N. Bao nhiêu kg N bị mất ra môi trường? Nêu hai cách để giảm lượng này.`,
      steps: [
        r`Phần bị mất: $100\% - 45\% = 55\%$.`,
        r`Lượng N bị mất: $100 \times 55\% = 55$ kg.`,
        r`Cách 1: chia nhỏ lượng đạm thành nhiều lần bón thúc đúng lúc cây cần, vùi phân vào đất thay vì rải trên mặt.`,
        r`Cách 2: bón đúng liều theo khuyến cáo, kết hợp phân hữu cơ, dùng phân bón chậm tan hoặc phân bón kết hợp tưới.`,
        r`Kết luận: 55 kg N bị mất; bón đúng "bốn đúng" giúp giảm cả chi phí lẫn ô nhiễm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cách xử lí bao bì thuốc bảo vệ thực vật nào sau đây là đúng?`,
      options: [
        r`Vứt xuống kênh mương cho nước cuốn đi.`,
        r`Rửa sạch rồi dùng để đựng nước mắm.`,
        r`Đốt ngay tại bờ ruộng.`,
        r`Súc rửa ba lần, đổ nước súc vào bình phun lên ruộng, bỏ bao bì vào bể thu gom.`,
      ],
      answer: 3,
      explain: r`Súc rửa giúp tận dụng hết thuốc và giảm độc ở bao bì; bể thu gom giúp bao bì được đưa đi xử lí đúng nơi. Đốt bao bì sinh khí độc; dùng đựng thực phẩm có thể gây ngộ độc.`,
    },
    {
      kind: "choice",
      q: r`Bón thừa phân đạm và lân, phân bị rửa trôi xuống hồ có thể gây ra hiện tượng`,
      options: [
        r`nước hồ trong hơn, nhiều oxygen hơn.`,
        r`tảo phát triển quá mức (phú dưỡng), nước thiếu oxygen, cá chết.`,
        r`đất ven hồ bị mặn hoá.`,
        r`hồ bị cạn nước.`,
      ],
      answer: 1,
      explain: r`Chất dinh dưỡng dư thừa nuôi tảo phát triển bùng nổ; khi tảo chết và phân huỷ, nước thiếu oxygen làm cá, tôm chết.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây là cách tận dụng rơm rạ thay cho đốt?`,
      options: [
        r`Dùng rơm rạ làm giá thể trồng nấm rơm.`,
        r`Đổ rơm rạ xuống sông.`,
        r`Đốt rơm ngay sau khi gặt cho nhanh.`,
        r`Chất rơm thành đống để bên đường giao thông.`,
      ],
      answer: 0,
      explain: r`Trồng nấm rơm tạo thêm thu nhập, bã nấm sau đó còn ủ làm phân. Đổ xuống sông gây ô nhiễm nước; để bên đường gây cản trở, dễ cháy.`,
    },
    {
      kind: "tf",
      q: r`Một xã muốn giảm ô nhiễm môi trường từ trồng trọt.`,
      statements: [
        {
          text: r`Đặt bể thu gom bao bì thuốc bảo vệ thực vật ở các bờ ruộng là việc làm cần thiết.`,
          answer: true,
          explain: r`Bể thu gom giúp người dân không vứt bao bì bừa bãi và đơn vị xử lí dễ thu gom.`,
        },
        {
          text: r`Đốt rơm rạ ngoài đồng làm đất giàu chất hữu cơ hơn ủ rơm làm phân.`,
          answer: false,
          explain: r`Đốt làm chất hữu cơ cháy thành khí và tro, đất mất chất hữu cơ, vi sinh vật ở lớp mặt chết. Ủ phân giữ lại chất hữu cơ cho đất.`,
        },
        {
          text: r`Áp dụng IPM giúp giảm lượng thuốc hoá học thải ra môi trường.`,
          answer: true,
          explain: r`IPM chỉ dùng thuốc hoá học khi cần, ưu tiên biện pháp canh tác, sinh học, bảo vệ thiên địch.`,
        },
        {
          text: r`Nếu cây hấp thu 40% lượng đạm bón vào và ruộng được bón 80 kg N thì có 32 kg N bị mất ra môi trường.`,
          answer: false,
          steps: [r`Phần bị mất là $100\% - 40\% = 60\%$.`, r`$80 \times 60\% = 48$ kg N bị mất.`, r`Con số 32 kg là lượng cây hấp thu ($80 \times 40\%$). Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao nên thu gom màng phủ nilon sau mỗi vụ trồng?`,
      options: [
        r`Vì màng phủ làm đất giàu đạm quá mức.`,
        r`Vì màng phủ thu hút sâu bệnh có ích.`,
        r`Vì màng phủ nilon rất khó phân huỷ, tích tụ trong đất, cản trở rễ và sự thấm nước.`,
        r`Vì màng phủ sẽ tự cháy dưới nắng.`,
      ],
      answer: 2,
      explain: r`Nilon thông thường tồn tại rất lâu trong đất, làm đất kém thấm nước và cản rễ phát triển. Nên thu gom hoặc dùng màng phủ sinh học tự phân huỷ.`,
    },
  ],
};

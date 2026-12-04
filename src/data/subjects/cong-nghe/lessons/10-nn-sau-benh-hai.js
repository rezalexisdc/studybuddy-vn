// Công nghệ 10 (Nông nghiệp), chương 5: Tác hại của sâu, bệnh và các biện pháp phòng trừ.
const r = String.raw;

export default {
  title: "Tác hại của sâu, bệnh và các biện pháp phòng trừ",
  goals: [
    r`Nêu được tác hại của sâu, bệnh đối với cây trồng và sản xuất.`,
    r`Trình bày được các nguyên tắc phòng trừ và năm nhóm biện pháp: canh tác, cơ giới vật lí, sinh học, hoá học, quản lí dịch hại tổng hợp (IPM).`,
    r`Tính được lượng thuốc cần pha theo hướng dẫn trên nhãn và biết dùng thuốc an toàn.`,
  ],
  blocks: [
    { type: "heading", text: "Sâu hại, bệnh hại và tác hại" },
    {
      type: "text",
      text: r`Sâu hại là các loài động vật (chủ yếu là côn trùng, ngoài ra có nhện, ốc, chuột...) ăn hoặc chích hút các bộ phận của cây. Bệnh hại là trạng thái cây bị rối loạn, phát triển không bình thường do vi sinh vật gây bệnh (nấm, vi khuẩn, virus...) hoặc do điều kiện sống bất lợi.`,
    },
    {
      type: "list",
      items: [
        r`Làm cây sinh trưởng kém, giảm năng suất; dịch nặng có thể gây mất trắng.`,
        r`Làm giảm chất lượng nông sản: quả thối, vết sẹo, hạt lép, khó bán, giá thấp.`,
        r`Tăng chi phí sản xuất vì phải mua thuốc, tốn công phòng trừ.`,
        r`Dùng thuốc hoá học tràn lan để trừ sâu bệnh gây ô nhiễm môi trường, ảnh hưởng sức khoẻ con người và làm chết thiên địch.`,
      ],
    },

    { type: "heading", text: "Nguyên tắc phòng trừ" },
    {
      type: "key",
      title: "Ba nguyên tắc",
      text: r`Phòng là chính (làm cho cây khoẻ, môi trường không thuận lợi cho sâu bệnh). Trừ sớm, trừ kịp thời, nhanh chóng và triệt để (phát hiện khi sâu còn nhỏ, bệnh còn ít). Sử dụng tổng hợp các biện pháp phòng trừ, đảm bảo an toàn cho người, cây trồng và môi trường.`,
    },

    { type: "heading", text: "Các biện pháp phòng trừ" },
    {
      type: "table",
      table: {
        head: ["Biện pháp", "Cách làm", "Ưu, nhược điểm"],
        rows: [
          ["Canh tác", "Vệ sinh đồng ruộng, cày lật đất, luân canh, gieo trồng đúng thời vụ, mật độ hợp lí, bón phân cân đối, dùng giống kháng", "Rẻ, an toàn, phòng từ gốc; nhưng không dập được dịch đang bùng phát"],
          ["Cơ giới, vật lí", "Bắt tay, ngắt bỏ lá bệnh, bẫy đèn, bẫy dính màu vàng, bẫy pheromone, rào lưới chắn côn trùng", "An toàn, dễ làm; tốn công, hiệu quả thấp khi diện rộng"],
          ["Sinh học", "Dùng thiên địch (ong ký sinh, bọ rùa, nhện bắt mồi), chế phẩm vi sinh (Bt, nấm xanh, nấm trắng, Trichoderma)", "An toàn với người và môi trường, bền vững; tác dụng chậm hơn thuốc hoá học"],
          ["Hoá học", "Dùng thuốc bảo vệ thực vật hoá học", "Diệt nhanh, hiệu quả cao trên diện rộng; dễ gây ô nhiễm, ngộ độc, chết thiên địch, sâu kháng thuốc"],
        ],
      },
    },
    {
      type: "key",
      title: "Dùng thuốc hoá học theo nguyên tắc bốn đúng",
      text: r`Đúng thuốc (đúng loại sâu, bệnh cần trừ, có trong danh mục được phép), đúng lúc (khi sâu bệnh ở giai đoạn dễ trừ, mật độ đến ngưỡng cần trừ), đúng liều lượng và nồng độ (theo nhãn), đúng cách (phun đều, đúng chỗ sâu bệnh, đứng đầu gió, mang đồ bảo hộ). Phải đảm bảo thời gian cách li: số ngày tối thiểu từ lần phun cuối đến khi thu hoạch.`,
    },

    { type: "heading", text: "Quản lí dịch hại tổng hợp (IPM)" },
    {
      type: "list",
      items: [
        r`IPM là phối hợp hợp lí nhiều biện pháp để giữ sâu bệnh ở mức không gây hại đáng kể về kinh tế, thay vì cố diệt sạch bằng thuốc.`,
        r`Bốn nội dung chính: trồng cây khoẻ; bảo vệ thiên địch; thăm đồng thường xuyên; nông dân tự nắm được kiến thức để quyết định.`,
        r`Thuốc hoá học chỉ là biện pháp cuối cùng, dùng khi mật độ sâu bệnh vượt ngưỡng gây hại và ưu tiên thuốc ít độc, chọn lọc.`,
      ],
    },

    {
      type: "example",
      q: r`Nhãn một loại thuốc trừ sâu ghi: pha 20 mL thuốc cho một bình 16 lít nước; lượng nước phun 400 lít/ha. Một ruộng rộng 3 600 m². Tính số bình cần phun và lượng thuốc cần dùng.`,
      steps: [
        r`Đổi diện tích: $3\,600$ m² $= 0{,}36$ ha.`,
        r`Lượng nước phun cần: $400 \times 0{,}36 = 144$ lít.`,
        r`Số bình: $144 : 16 = 9$ bình.`,
        r`Lượng thuốc: $9 \times 20 = 180$ mL.`,
        r`Kết luận: phun 9 bình, dùng 180 mL thuốc. Không tự ý pha đặc hơn nhãn: vừa tốn tiền, vừa gây độc và làm sâu nhanh kháng thuốc.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Biện pháp nào thuộc nhóm biện pháp canh tác?`,
      options: [
        r`Thả ong ký sinh diệt trứng sâu.`,
        r`Đặt bẫy đèn bắt bướm.`,
        r`Phun thuốc trừ sâu hoá học.`,
        r`Luân canh cây trồng và vệ sinh đồng ruộng.`,
      ],
      answer: 3,
      explain: r`Luân canh, vệ sinh đồng ruộng thay đổi cách trồng để sâu bệnh không có nơi sống, là biện pháp canh tác. Ong ký sinh là sinh học, bẫy đèn là cơ giới vật lí, phun thuốc là hoá học.`,
    },
    {
      kind: "choice",
      q: r`Thời gian cách li của thuốc bảo vệ thực vật là`,
      options: [
        r`số ngày tối thiểu từ lần phun thuốc cuối cùng đến khi thu hoạch.`,
        r`thời gian giữa hai lần pha thuốc.`,
        r`thời gian thuốc còn hạn sử dụng.`,
        r`thời gian người phun phải đứng cách xa ruộng.`,
      ],
      answer: 0,
      explain: r`Sau thời gian cách li, lượng thuốc còn lại trên nông sản giảm xuống mức an toàn cho người ăn. Thu hoạch sớm hơn có thể gây ngộ độc.`,
    },
    {
      kind: "choice",
      q: r`Nhãn thuốc ghi pha 15 mL cho bình 16 lít. Muốn phun 6 bình thì cần bao nhiêu mL thuốc?`,
      options: [r`96 mL.`, r`21 mL.`, r`90 mL.`, r`240 mL.`],
      answer: 2,
      steps: [r`Mỗi bình cần 15 mL thuốc.`, r`Sáu bình: $6 \times 15 = 90$ mL.`, r`Vậy cần 90 mL thuốc. Con số 96 là số lít nước ($6 \times 16$), không phải lượng thuốc.`],
    },
    {
      kind: "tf",
      q: r`Một hợp tác xã trồng rau áp dụng quản lí dịch hại tổng hợp (IPM).`,
      statements: [
        {
          text: r`Mục tiêu của IPM là diệt sạch hoàn toàn mọi loài sâu trên ruộng.`,
          answer: false,
          explain: r`IPM giữ sâu bệnh ở mức không gây hại đáng kể về kinh tế, đồng thời bảo vệ thiên địch, chứ không diệt sạch.`,
        },
        {
          text: r`Thăm đồng thường xuyên giúp phát hiện sâu bệnh sớm, đúng nguyên tắc trừ sớm, kịp thời.`,
          answer: true,
          explain: r`Phát hiện sớm thì trừ khi sâu còn nhỏ, bệnh còn ít, tốn ít công và thuốc.`,
        },
        {
          text: r`Theo IPM, nên phun thuốc hoá học định kì mỗi tuần dù chưa thấy sâu bệnh.`,
          answer: false,
          explain: r`Thuốc hoá học chỉ dùng khi sâu bệnh vượt ngưỡng gây hại. Phun định kì gây tốn kém, ô nhiễm và giết thiên địch.`,
        },
        {
          text: r`Treo bẫy dính màu vàng để bắt côn trùng có cánh là biện pháp cơ giới vật lí.`,
          answer: true,
          explain: r`Bẫy dính dùng màu sắc thu hút côn trùng, không dùng hoá chất hay sinh vật, nên thuộc nhóm cơ giới vật lí.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao nguyên tắc phòng trừ sâu bệnh đặt "phòng là chính"?`,
      options: [
        r`Vì phòng thì không bao giờ phải dùng đến biện pháp nào khác.`,
        r`Vì làm cây khoẻ và hạn chế điều kiện cho sâu bệnh phát sinh ít tốn kém, an toàn hơn chữa khi dịch đã bùng phát.`,
        r`Vì thuốc hoá học không diệt được sâu bệnh.`,
        r`Vì sâu bệnh không gây hại đáng kể cho cây.`,
      ],
      answer: 1,
      explain: r`Khi dịch đã bùng phát, trừ rất tốn kém và năng suất đã giảm. Phòng tốt giúp giảm hẳn nhu cầu dùng thuốc, nhưng vẫn cần kết hợp các biện pháp khác khi cần.`,
    },
  ],
};

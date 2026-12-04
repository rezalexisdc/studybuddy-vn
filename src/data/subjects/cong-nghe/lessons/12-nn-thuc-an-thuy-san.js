// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 7: Thành phần dinh dưỡng và các nhóm thức ăn thuỷ sản.
const r = String.raw;

export default {
  title: "Thành phần dinh dưỡng và các nhóm thức ăn thuỷ sản",
  goals: [
    r`Kể được các thành phần dinh dưỡng của thức ăn thuỷ sản và vai trò của từng thành phần.`,
    r`Phân biệt được bốn nhóm thức ăn: thức ăn hỗn hợp, chất bổ sung, thức ăn tươi sống và nguyên liệu.`,
    r`Chọn được nhóm thức ăn hợp với loài nuôi và giai đoạn nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "Trong thức ăn thuỷ sản có gì?" },
    {
      type: "text",
      text: r`Thức ăn là thứ cá, tôm ăn vào để sống, lớn lên và sinh sản. Mọi loại thức ăn đều gồm hai phần: nước và chất khô. Chất khô lại gồm chất hữu cơ (protein, lipid, carbohydrate, vitamin) và chất vô cơ (các chất khoáng). Tỉ lệ nước rất khác nhau: thức ăn viên khô chứa ít nước nên để được lâu, còn cá tạp, giun chứa nhiều nước nên nhanh hỏng.`,
    },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Vai trò chính", "Có nhiều trong"],
        rows: [
          ["Protein", "Xây dựng cơ thể, giúp lớn nhanh; tạo enzyme, kháng thể", "Bột cá, khô dầu đậu tương, cá tạp"],
          ["Lipid", "Cho nhiều năng lượng; cung cấp acid béo thiết yếu; hoà tan vitamin A, D, E, K", "Dầu cá, dầu thực vật"],
          ["Carbohydrate", "Nguồn năng lượng rẻ tiền; tinh bột còn giúp viên thức ăn kết dính", "Cám gạo, ngô, sắn, bột mì"],
          ["Vitamin", "Cần rất ít nhưng không thể thiếu: điều hoà trao đổi chất, tăng sức đề kháng", "Thức ăn tươi sống, premix vitamin"],
          ["Chất khoáng", "Tạo xương, vỏ; tham gia trao đổi chất", "Bột xương, bột vỏ sò, premix khoáng"],
        ],
      },
    },
    {
      type: "key",
      title: "Protein là thành phần quan trọng nhất và đắt nhất",
      text: r`Động vật thuỷ sản cần thức ăn giàu protein hơn nhiều so với gia súc, gia cầm. Nhu cầu protein thay đổi theo loài và tuổi: loài ăn động vật (cá mú, cá chẽm, tôm) cần nhiều hơn loài ăn thực vật, ăn tạp (cá trắm cỏ, cá rô phi); con non cần nhiều hơn con trưởng thành. Ngược lại, thuỷ sản dùng carbohydrate kém hơn vật nuôi trên cạn.`,
    },
    { type: "heading", text: "Bốn nhóm thức ăn thuỷ sản" },
    {
      type: "list",
      items: [
        r`Thức ăn hỗn hợp: được phối trộn từ nhiều nguyên liệu theo một công thức, nên đầy đủ và cân đối chất dinh dưỡng cho từng loài, từng giai đoạn. Thường ở dạng viên khô: viên nổi cho cá ăn ở tầng mặt (cá rô phi, cá tra), viên chìm cho tôm.`,
        r`Chất bổ sung: thêm vào thức ăn với lượng nhỏ để tăng giá trị dinh dưỡng hoặc giúp vật nuôi khoẻ hơn, ví dụ vitamin, khoáng, amino acid, enzyme, chế phẩm vi sinh, chất tạo màu, chất dẫn dụ.`,
        r`Thức ăn tươi sống: sinh vật còn sống hoặc còn tươi như tảo, luân trùng, Artemia, giun, cá tạp, ốc. Giàu dinh dưỡng, hấp dẫn, dễ tiêu, rất hợp với ấu trùng, con giống và các loài ăn động vật.`,
        r`Nguyên liệu: các sản phẩm dùng để phối trộn thành thức ăn. Có nhóm giàu protein (bột cá, bột thịt xương, khô dầu đậu tương), nhóm giàu năng lượng (cám gạo, ngô, sắn, dầu cá) và các chất phụ gia (chất kết dính, chất chống mốc).`,
      ],
    },
    {
      type: "key",
      title: "Điểm mạnh, điểm yếu cần nhớ",
      text: r`Thức ăn hỗn hợp dạng viên: cân đối dinh dưỡng, dễ bảo quản, dễ kiểm soát lượng cho ăn, ít làm bẩn nước. Thức ăn tươi sống: giàu dinh dưỡng nhưng khó bảo quản, dễ làm ô nhiễm nước và có thể mang mầm bệnh vào ao.`,
    },
    {
      type: "example",
      q: r`Một hộ nuôi cá chẽm trong lồng chỉ cho ăn cá tạp mua ở chợ. Nước quanh lồng hay bẩn, cá thỉnh thoảng bị bệnh. Nên khuyên hộ này điều gì và vì sao?`,
      steps: [
        r`Cá tạp là thức ăn tươi sống: giàu protein, cá chẽm (loài ăn động vật) rất thích ăn.`,
        r`Nhưng cá tạp chứa nhiều nước, mau ươn. Phần thừa tan rữa làm bẩn nước, và cá tạp có thể mang mầm bệnh.`,
        r`Thức ăn hỗn hợp dạng viên có hàm lượng protein cao, cân đối, ít tan trong nước và dễ tính lượng cho ăn.`,
        r`Kết luận: nên chuyển dần sang thức ăn viên dành cho cá biển. Nếu còn dùng cá tạp thì phải chọn cá tươi, rửa sạch, cho ăn vừa đủ.`,
      ],
    },
    {
      type: "example",
      q: r`Một bao thức ăn viên cho tôm nặng 20 kg, trên bao ghi hàm lượng protein 40%. Trong bao có bao nhiêu kg protein?`,
      steps: [
        r`Hàm lượng protein 40% nghĩa là cứ 100 kg thức ăn có 40 kg protein.`,
        r`Khối lượng protein $= 20 \times \dfrac{40}{100}$.`,
        r`$= 8$ (kg).`,
        r`Vậy bao thức ăn 20 kg chứa 8 kg protein.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thành phần nào của thức ăn là vật liệu chính để xây dựng cơ thể, giúp cá, tôm lớn lên?`,
      options: [r`Carbohydrate`, r`Vitamin`, r`Protein`, r`Chất khoáng`],
      answer: 2,
      explain: r`Protein là vật liệu tạo nên cơ, enzyme, kháng thể nên quyết định tốc độ lớn. Carbohydrate chủ yếu cho năng lượng, không phải vật liệu xây dựng chính.`,
    },
    {
      kind: "choice",
      q: r`Loại nào dưới đây thuộc nhóm thức ăn tươi sống?`,
      options: [r`Artemia, luân trùng, giun`, r`Bột cá, khô dầu đậu tương`, r`Premix vitamin, premix khoáng`, r`Thức ăn viên nổi cho cá rô phi`],
      answer: 0,
      explain: r`Artemia, luân trùng, giun là sinh vật sống dùng làm thức ăn. Bột cá và khô dầu đậu tương là nguyên liệu; premix là chất bổ sung; viên nổi là thức ăn hỗn hợp.`,
    },
    {
      kind: "choice",
      q: r`Vì sao thức ăn hỗn hợp được dùng nhiều nhất trong nuôi thuỷ sản thâm canh?`,
      options: [
        r`Vì nó chứa rất nhiều nước nên cá, tôm dễ nuốt và không cần bảo quản trong kho khô ráo.`,
        r`Vì nó đầy đủ, cân đối dinh dưỡng và dễ bảo quản, dễ kiểm soát lượng cho ăn.`,
        r`Vì nó chỉ làm từ một nguyên liệu nên rẻ.`,
        r`Vì nó không bao giờ bị hỏng.`,
      ],
      answer: 1,
      explain: r`Thức ăn hỗn hợp phối trộn nhiều nguyên liệu theo công thức nên cân đối dinh dưỡng, ở dạng viên khô nên dễ bảo quản và dễ định lượng. Nó chứa ít nước, làm từ nhiều nguyên liệu và vẫn hỏng nếu bảo quản kém.`,
    },
    {
      kind: "choice",
      q: r`Một trại giống đang ương ấu trùng tôm mới nở, miệng rất nhỏ. Thức ăn phù hợp nhất ở giai đoạn này là`,
      options: [r`cá tạp băm nhỏ.`, r`thức ăn viên chìm cỡ lớn.`, r`cám gạo và ngô nghiền.`, r`tảo và ấu trùng Artemia.`],
      answer: 3,
      explain: r`Ấu trùng cần mồi rất nhỏ, giàu dinh dưỡng, dễ tiêu: tảo và Artemia là thức ăn tươi sống quen dùng trong trại giống. Viên cỡ lớn và cá tạp quá to; cám, ngô nghèo protein.`,
    },
    {
      kind: "tf",
      q: r`Một hộ nuôi cá rô phi thương phẩm trong ao, dùng thức ăn viên nổi có 30% protein. Hộ này trộn thêm vitamin C vào thức ăn những ngày thời tiết thay đổi.`,
      statements: [
        { text: r`Thức ăn viên nổi hộ này dùng thuộc nhóm thức ăn hỗn hợp.`, answer: true, explain: r`Thức ăn viên được phối trộn từ nhiều nguyên liệu theo công thức, là thức ăn hỗn hợp.` },
        { text: r`Vitamin C trộn thêm vào thức ăn thuộc nhóm nguyên liệu.`, answer: false, explain: r`Vitamin thêm vào với lượng nhỏ là chất bổ sung. Nguyên liệu là thứ dùng để phối trộn thành thức ăn như bột cá, cám gạo.` },
        { text: r`Trong 10 kg thức ăn này có 3 kg protein.`, answer: true, steps: [r`Khối lượng protein $= 10 \times \dfrac{30}{100}$.`, r`$= 3$ (kg). Phát biểu đúng.`] },
        { text: r`Cá chẽm giống, một loài ăn động vật, cần thức ăn có hàm lượng protein thấp hơn loại thức ăn này.`, answer: false, explain: r`Loài ăn động vật và con non cần nhiều protein hơn loài ăn tạp như cá rô phi, nên thức ăn cho cá chẽm giống phải giàu protein hơn.` },
      ],
    },
    {
      kind: "short",
      q: r`Một bao thức ăn cho cá tra nặng 25 kg có hàm lượng protein 28%. Trong bao có bao nhiêu kg protein?`,
      answer: "7",
      steps: [r`Khối lượng protein $= 25 \times \dfrac{28}{100}$.`, r`$= 7$ (kg).`, r`Vậy trong bao có 7 kg protein.`],
    },
  ],
};

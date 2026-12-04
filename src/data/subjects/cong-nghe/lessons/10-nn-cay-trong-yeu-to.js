// Công nghệ 10 (Nông nghiệp), chương 1: Cây trồng và các yếu tố chính trong trồng trọt.
const r = String.raw;

export default {
  title: "Cây trồng và các yếu tố chính trong trồng trọt",
  goals: [
    r`Phân loại được cây trồng theo nguồn gốc, theo đặc tính sinh vật học và theo mục đích sử dụng.`,
    r`Nêu được các yếu tố chính ảnh hưởng đến cây trồng và vai trò của từng yếu tố.`,
    r`Giải thích được vì sao muốn năng suất cao phải phối hợp tốt tất cả các yếu tố.`,
  ],
  blocks: [
    { type: "heading", text: "Phân loại cây trồng" },
    {
      type: "text",
      text: r`Có rất nhiều loài cây trồng. Để dễ nghiên cứu và sản xuất, người ta xếp chúng thành nhóm theo ba cách chính. Một cây có thể thuộc nhiều nhóm, tuỳ cách xếp.`,
    },
    {
      type: "table",
      table: {
        head: ["Cách phân loại", "Các nhóm", "Ví dụ"],
        rows: [
          ["Theo nguồn gốc", "Cây nhiệt đới, cây á nhiệt đới, cây ôn đới", "Nhiệt đới: lúa, sắn, xoài. Ôn đới: táo tây, súp lơ, cà rốt"],
          ["Theo đặc tính sinh vật học: chu kì sống", "Cây hằng năm (ngắn ngày), cây lâu năm (dài ngày)", "Hằng năm: lúa, ngô, lạc. Lâu năm: cà phê, chè, cao su"],
          ["Theo đặc tính sinh vật học: dạng thân", "Cây thân gỗ, cây thân bụi, cây thân thảo, cây thân leo", "Thân gỗ: mít. Thân thảo: rau cải. Thân leo: bầu, bí, hồ tiêu"],
          ["Theo mục đích sử dụng", "Cây lương thực, cây thực phẩm (rau), cây công nghiệp, cây ăn quả, cây dược liệu, cây hoa và cây cảnh, cây làm thức ăn chăn nuôi", "Lương thực: lúa, ngô. Công nghiệp: mía, cà phê, cao su. Dược liệu: sâm, gừng"],
        ],
      },
    },
    {
      type: "text",
      text: r`Cây công nghiệp lại chia thành cây công nghiệp hằng năm (mía, lạc, đậu tương, bông) và cây công nghiệp lâu năm (cà phê, chè, cao su, hồ tiêu, điều). Cây ôn đới vẫn trồng được ở nước ta: ở vùng núi cao mát mẻ như Đà Lạt, Sa Pa, hoặc vào vụ đông ở miền Bắc.`,
    },

    { type: "heading", text: "Các yếu tố chính trong trồng trọt" },
    {
      type: "text",
      text: r`Năng suất và chất lượng cây trồng phụ thuộc vào nhiều yếu tố cùng lúc. Chỉ cần một yếu tố kém (thiếu nước, đất quá chua, giống xấu...) là năng suất giảm, dù các yếu tố khác đều tốt.`,
    },
    {
      type: "table",
      table: {
        head: ["Yếu tố", "Vai trò với cây"],
        rows: [
          ["Giống", "Quyết định năng suất tối đa có thể đạt, chất lượng sản phẩm và khả năng chống chịu sâu bệnh, thời tiết"],
          ["Đất trồng", "Giữ cho cây đứng vững; cung cấp nước, chất dinh dưỡng và không khí cho rễ"],
          ["Phân bón", "Bổ sung chất dinh dưỡng mà đất thiếu; phân hữu cơ còn cải tạo đất"],
          ["Nước", "Thành phần chính của cơ thể cây; hoà tan và vận chuyển chất dinh dưỡng; tham gia quang hợp, điều hoà nhiệt độ cây"],
          ["Ánh sáng", "Nguồn năng lượng cho quang hợp; độ dài ngày ảnh hưởng đến ra hoa ở nhiều loài cây"],
          ["Nhiệt độ", "Ảnh hưởng đến tốc độ sinh trưởng, ra hoa, đậu quả; quá nóng hoặc quá lạnh làm cây ngừng lớn, thậm chí chết"],
          ["Kĩ thuật canh tác", "Làm đất, gieo trồng đúng thời vụ và mật độ, tưới, bón, phòng trừ sâu bệnh, thu hoạch đúng lúc"],
        ],
      },
    },
    {
      type: "key",
      title: "Điều cần nhớ",
      text: r`Bảy yếu tố chính: giống, đất trồng, phân bón, nước, ánh sáng, nhiệt độ và kĩ thuật canh tác. Con người điều khiển được giống, phân bón, nước và kĩ thuật canh tác; ánh sáng và nhiệt độ khó điều khiển ngoài đồng, nhưng điều chỉnh được một phần bằng thời vụ, mật độ trồng hoặc nhà kính.`,
    },

    {
      type: "example",
      q: r`Ruộng lúa của nhà Lan dùng giống tốt, bón phân đủ, nhưng năm nay ra hoa đúng lúc có đợt rét đậm kéo dài. Nhiều hạt bị lép. Yếu tố nào gây ra hiện tượng này, và năm sau nên điều chỉnh thế nào?`,
      steps: [
        r`Xác định yếu tố: giống và phân đã tốt, vấn đề xảy ra đúng lúc rét đậm, nên nguyên nhân là nhiệt độ.`,
        r`Giải thích: lúa trỗ bông, phơi màu gặp nhiệt độ thấp thì hạt phấn kém, thụ phấn không tốt nên hạt lép.`,
        r`Nhiệt độ ngoài đồng không điều khiển được, nhưng có thể chọn lại thời vụ (một phần của kĩ thuật canh tác).`,
        r`Điều chỉnh: gieo cấy sớm hơn hoặc muộn hơn, hoặc chọn giống có thời gian sinh trưởng phù hợp để lúa trỗ bông vào lúc thời tiết ấm.`,
        r`Kết luận: lỗi do nhiệt độ; sửa bằng cách bố trí lại thời vụ hoặc giống để tránh cho lúa trỗ vào đợt rét.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhóm nào gồm toàn cây công nghiệp lâu năm?`,
      options: [
        r`Lúa, ngô, khoai lang.`,
        r`Cà phê, chè, cao su.`,
        r`Mía, lạc, đậu tương.`,
        r`Cải bắp, cà chua, dưa chuột.`,
      ],
      answer: 1,
      explain: r`Cà phê, chè, cao su sống nhiều năm và cho nguyên liệu cho công nghiệp chế biến. Lúa, ngô, khoai lang là cây lương thực; mía, lạc, đậu tương là cây công nghiệp hằng năm; cải bắp, cà chua, dưa chuột là rau.`,
    },
    {
      kind: "choice",
      q: r`Xếp cây trồng thành cây hằng năm và cây lâu năm là phân loại theo`,
      options: [
        r`nguồn gốc của cây.`,
        r`mục đích sử dụng.`,
        r`vùng trồng trong nước.`,
        r`đặc tính sinh vật học (chu kì sống).`,
      ],
      answer: 3,
      explain: r`Cây hằng năm hay lâu năm là nói về thời gian sống của cây, một đặc tính sinh vật học. Nguồn gốc là nói cây xuất phát từ vùng khí hậu nào; mục đích sử dụng là nói con người dùng cây để làm gì.`,
    },
    {
      kind: "choice",
      q: r`Yếu tố nào quyết định năng suất tối đa mà cây trồng có thể đạt được?`,
      options: [r`Giống.`, r`Ánh sáng.`, r`Nước tưới.`, r`Thời gian thu hoạch.`],
      answer: 0,
      explain: r`Mỗi giống có tiềm năng năng suất riêng do di truyền quy định. Đất, phân, nước, kĩ thuật tốt giúp cây đạt gần mức tiềm năng đó, nhưng không vượt được nó.`,
    },
    {
      kind: "tf",
      q: r`Một bạn ghi chép về các yếu tố ảnh hưởng đến cây trồng.`,
      statements: [
        {
          text: r`Nước giúp hoà tan và vận chuyển chất dinh dưỡng trong cây.`,
          answer: true,
          explain: r`Rễ hút chất dinh dưỡng dưới dạng hoà tan trong nước, rồi nước đưa chúng đi khắp cây.`,
        },
        {
          text: r`Ánh sáng chỉ cần cho cây khi cây ra hoa.`,
          answer: false,
          explain: r`Cây cần ánh sáng để quang hợp suốt đời sống. Độ dài ngày còn ảnh hưởng thêm đến sự ra hoa ở một số loài.`,
        },
        {
          text: r`Nếu một yếu tố quá kém, năng suất vẫn cao miễn là các yếu tố còn lại thật tốt.`,
          answer: false,
          explain: r`Các yếu tố phải phối hợp với nhau. Ví dụ cây thiếu nước thì bón nhiều phân cũng không hút được, năng suất vẫn thấp.`,
        },
        {
          text: r`Chọn thời vụ hợp lí là một cách để tránh nhiệt độ bất lợi cho cây.`,
          answer: true,
          explain: r`Không thay đổi được thời tiết, nhưng gieo trồng đúng thời vụ giúp các giai đoạn nhạy cảm của cây rơi vào lúc thời tiết thuận lợi.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vì sao súp lơ, cà rốt (cây ôn đới) thường được trồng vào vụ đông ở đồng bằng Bắc Bộ?`,
      options: [
        r`Vì vụ đông có nhiều mưa nhất trong năm.`,
        r`Vì vụ đông không có sâu bệnh.`,
        r`Vì vụ đông có nhiệt độ mát, gần với khí hậu nơi các cây này có nguồn gốc.`,
        r`Vì vụ đông ngày dài và nắng gắt.`,
      ],
      answer: 2,
      explain: r`Cây ôn đới cần thời tiết mát. Vụ đông ở miền Bắc lạnh, khô, ngày ngắn, nên hợp với các cây này. Vụ đông vẫn có sâu bệnh và không phải mùa mưa nhiều.`,
    },
  ],
};

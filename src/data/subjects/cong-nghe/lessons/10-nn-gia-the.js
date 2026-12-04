// Công nghệ 10 (Nông nghiệp), chương 2: Giá thể trồng cây.
const r = String.raw;

export default {
  title: "Giá thể trồng cây",
  goals: [
    r`Nêu được khái niệm giá thể và các yêu cầu của một giá thể tốt.`,
    r`Mô tả được đặc điểm, cách xử lí và ứng dụng của một số giá thể thường dùng.`,
    r`Tính được lượng từng nguyên liệu khi phối trộn giá thể theo tỉ lệ.`,
  ],
  blocks: [
    { type: "heading", text: "Giá thể là gì?" },
    {
      type: "text",
      text: r`Giá thể là vật liệu dùng thay cho đất để trồng cây, có thể dùng riêng hoặc trộn nhiều loại với nhau. Giá thể giữ cho cây đứng vững, giữ nước và chất dinh dưỡng, đồng thời có nhiều khe hở để rễ được thở. Giá thể dùng nhiều trong ươm cây con, trồng rau, hoa trong chậu, trong nhà màng và trồng cây không dùng đất.`,
    },
    {
      type: "key",
      title: "Một giá thể tốt cần",
      text: r`Tơi xốp, thoáng khí; giữ nước và chất dinh dưỡng vừa phải, thoát nước tốt; sạch mầm bệnh, hạt cỏ và chất độc; pH phù hợp với cây; nhẹ, dễ kiếm, giá rẻ, không gây ô nhiễm môi trường.`,
    },

    { type: "heading", text: "Một số giá thể thường dùng" },
    {
      type: "table",
      table: {
        head: ["Giá thể", "Nguồn gốc, đặc điểm", "Lưu ý khi dùng"],
        rows: [
          ["Than bùn", "Xác thực vật phân huỷ chưa hoàn toàn trong điều kiện ngập nước lâu năm; giàu chất hữu cơ, giữ nước rất tốt", "Thường chua, cần khử chua (trộn vôi) và xử lí trước khi dùng"],
          ["Xơ dừa (mụn dừa)", "Lớp vỏ xơ quả dừa được xay nhỏ; tơi xốp, giữ ẩm tốt, khó phân huỷ", "Phải ngâm, xả nhiều lần để loại bớt chất chát (tanin) và muối"],
          ["Trấu hun", "Vỏ trấu được hun cháy không hoàn toàn; nhẹ, thoáng khí, thoát nước tốt, sạch mầm bệnh", "Giữ nước kém nên thường trộn với xơ dừa hoặc phân hữu cơ"],
          ["Mùn cưa", "Bột gỗ thải ra khi cưa xẻ gỗ; tơi xốp, giữ ẩm", "Phải ủ hoai trước khi trồng; mùn cưa tươi khi phân huỷ lấy mất đạm của cây và có thể có nhựa độc"],
          ["Perlite (đá trân châu)", "Đá núi lửa được nung nở thành hạt trắng, rất nhẹ, xốp; trơ, không chứa chất dinh dưỡng", "Trộn vào giá thể để tăng độ thoáng; bụi perlite khô dễ bay, nên làm ẩm khi trộn"],
          ["Gốm (viên đất nung)", "Đất sét nung thành viên tròn, xốp, nhẹ; bền, trơ", "Rửa sạch, khử trùng để dùng lại nhiều lần; hay dùng trong thuỷ canh, trồng lan"],
          ["Len đá (bông khoáng)", "Đá được nung chảy rồi kéo thành sợi; giữ nước và thoáng khí tốt", "Dùng nhiều trong nhà kính, thuỷ canh; khó phân huỷ khi thải bỏ"],
        ],
      },
    },
    {
      type: "text",
      text: r`Có thể chia giá thể thành hai nhóm: giá thể hữu cơ (than bùn, xơ dừa, trấu hun, mùn cưa) và giá thể vô cơ (perlite, gốm, len đá, cát, sỏi). Giá thể hữu cơ thường giữ nước tốt nhưng phân huỷ dần; giá thể vô cơ bền, sạch nhưng không có chất dinh dưỡng.`,
    },

    { type: "heading", text: "Ưu điểm và hạn chế" },
    {
      type: "list",
      items: [
        r`Ưu điểm: sạch mầm bệnh hơn đất, chủ động điều chỉnh được độ ẩm, dinh dưỡng; nhẹ, dễ vận chuyển; trồng được ở nơi không có đất tốt như sân thượng, ban công, nhà màng.`,
        r`Hạn chế: tốn chi phí mua và xử lí; phần lớn giá thể nghèo dinh dưỡng nên phải bón phân hoặc tưới dung dịch dinh dưỡng thường xuyên; giá thể dùng lâu phải thay hoặc khử trùng lại.`,
      ],
    },

    {
      type: "example",
      q: r`Một vườn ươm cần 150 lít giá thể để gieo hạt rau. Công thức phối trộn theo thể tích là: 5 phần xơ dừa đã xử lí, 3 phần trấu hun, 2 phần phân hữu cơ hoai mục. Tính thể tích từng nguyên liệu.`,
      steps: [
        r`Tổng số phần: $5 + 3 + 2 = 10$ phần.`,
        r`Thể tích một phần: $150 : 10 = 15$ lít.`,
        r`Xơ dừa: $5 \times 15 = 75$ lít. Trấu hun: $3 \times 15 = 45$ lít. Phân hữu cơ: $2 \times 15 = 30$ lít.`,
        r`Kiểm tra: $75 + 45 + 30 = 150$ lít, đúng tổng cần dùng.`,
        r`Kết luận: 75 lít xơ dừa, 45 lít trấu hun, 30 lít phân hữu cơ hoai mục.`,
      ],
    },
    {
      type: "example",
      q: r`Bạn Minh trộn mùn cưa tươi với đất để trồng rau trong thùng xốp. Sau hai tuần, lá rau vàng dần dù vẫn tưới đủ nước. Vì sao, và nên làm gì?`,
      steps: [
        r`Mùn cưa tươi chưa được ủ hoai. Khi vi sinh vật phân huỷ mùn cưa, chúng lấy đạm trong đất để sống và sinh sản.`,
        r`Đạm trong đất bị vi sinh vật giành mất, rau thiếu đạm nên lá vàng.`,
        r`Cách xử lí trước mắt: bổ sung phân đạm hoặc phân hữu cơ hoai mục, tưới phân loãng.`,
        r`Lâu dài: chỉ dùng mùn cưa đã ủ hoai mục (có thể ủ với chế phẩm vi sinh) để trộn giá thể.`,
        r`Kết luận: rau vàng lá do thiếu đạm vì mùn cưa chưa ủ; phải bổ sung đạm và dùng mùn cưa đã ủ hoai.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao xơ dừa cần được ngâm, xả nước nhiều lần trước khi dùng làm giá thể?`,
      options: [
        r`Để loại bớt chất chát (tanin) và muối có hại cho rễ cây.`,
        r`Để xơ dừa phân huỷ nhanh thành mùn.`,
        r`Để tăng lượng đạm trong xơ dừa.`,
        r`Để xơ dừa nặng hơn, giữ cây chắc hơn.`,
      ],
      answer: 0,
      explain: r`Xơ dừa chưa xử lí chứa tanin và muối, làm rễ cây non bị hại. Ngâm, xả giúp loại bớt các chất này. Ngâm nước không làm tăng đạm hay làm xơ dừa phân huỷ nhanh.`,
    },
    {
      kind: "choice",
      q: r`Giá thể nào được tạo ra bằng cách nung nở đá núi lửa, rất nhẹ và không chứa chất dinh dưỡng?`,
      options: [r`Than bùn.`, r`Trấu hun.`, r`Perlite.`, r`Mùn cưa.`],
      answer: 2,
      explain: r`Perlite là đá núi lửa được nung nóng cho nở phồng thành hạt xốp, trơ. Than bùn, trấu hun, mùn cưa đều có nguồn gốc thực vật.`,
    },
    {
      kind: "choice",
      q: r`Cần 80 lít giá thể trộn theo tỉ lệ thể tích 2 phần than bùn đã xử lí : 1 phần perlite : 1 phần trấu hun. Thể tích than bùn cần dùng là`,
      options: [r`20 lít.`, r`26,7 lít.`, r`53,3 lít.`, r`40 lít.`],
      answer: 3,
      steps: [
        r`Tổng số phần: $2 + 1 + 1 = 4$ phần.`,
        r`Một phần: $80 : 4 = 20$ lít.`,
        r`Than bùn: $2 \times 20 = 40$ lít.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh tìm hiểu về giá thể trồng cây.`,
      statements: [
        {
          text: r`Giá thể trồng cây phải tơi xốp, thoáng khí và sạch mầm bệnh.`,
          answer: true,
          explain: r`Đây là các yêu cầu cơ bản giúp rễ thở được và cây không bị bệnh từ giá thể.`,
        },
        {
          text: r`Trấu hun giữ nước rất tốt nên thường dùng một mình mà không cần trộn.`,
          answer: false,
          explain: r`Trấu hun thoáng khí nhưng giữ nước kém, nên thường được trộn với xơ dừa, than bùn hoặc phân hữu cơ.`,
        },
        {
          text: r`Than bùn thường chua nên cần khử chua trước khi dùng cho phần lớn cây trồng.`,
          answer: true,
          explain: r`Than bùn hình thành trong môi trường ngập nước, thường có pH thấp; trộn vôi giúp nâng pH.`,
        },
        {
          text: r`Phần lớn giá thể đã đủ dinh dưỡng nên cây trồng trên giá thể không cần bón phân.`,
          answer: false,
          explain: r`Phần lớn giá thể nghèo dinh dưỡng, cây cần được bón phân hoặc tưới dung dịch dinh dưỡng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ưu điểm nổi bật của trồng cây trên giá thể so với trồng trên đất là`,
      options: [
        r`không bao giờ phải tưới nước.`,
        r`sạch mầm bệnh hơn và chủ động điều chỉnh được độ ẩm, dinh dưỡng.`,
        r`giá thể không bao giờ phải thay.`,
        r`chi phí luôn rẻ hơn trồng trên đất.`,
      ],
      answer: 1,
      explain: r`Giá thể được xử lí sạch và người trồng chủ động cung cấp nước, dinh dưỡng. Nhưng giá thể vẫn cần tưới, phải thay hoặc khử trùng sau một thời gian và thường tốn chi phí hơn.`,
    },
  ],
};

// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 7: Chế biến và bảo quản thức ăn thuỷ sản.
const r = String.raw;

export default {
  title: "Chế biến và bảo quản thức ăn thuỷ sản",
  goals: [
    r`Mô tả được cách chế biến thức ăn thuỷ sản thủ công và công nghiệp.`,
    r`Nêu được cách bảo quản từng nhóm thức ăn thuỷ sản.`,
    r`Tính được tỉ lệ phối trộn hai nguyên liệu để có hàm lượng protein mong muốn.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải chế biến thức ăn?" },
    {
      type: "text",
      text: r`Chế biến làm thức ăn vừa cỡ miệng, dễ tiêu hoá, cân đối dinh dưỡng và để được lâu hơn. Nấu chín hoặc ép viên ở nhiệt độ cao còn diệt bớt mầm bệnh và phá các chất khó tiêu trong hạt đậu, hạt ngũ cốc. Có hai cách làm: thủ công và công nghiệp.`,
    },
    { type: "heading", text: "Chế biến thủ công" },
    {
      type: "text",
      text: r`Người nuôi tự làm từ nguyên liệu sẵn có ở địa phương như cá tạp, ốc, cám gạo, ngô, bã đậu, rau xanh. Các việc thường làm: rửa sạch, băm hoặc xay nhỏ, nấu chín các loại bột và hạt, trộn đều rồi nắm lại hoặc ép thành viên ẩm bằng máy nhỏ. Cách này rẻ, tận dụng được phụ phẩm, hợp với hộ nuôi nhỏ. Điểm yếu: dinh dưỡng khó cân đối, thức ăn ẩm nên phải dùng ngay, dễ tan làm bẩn nước.`,
    },
    { type: "heading", text: "Chế biến công nghiệp" },
    {
      type: "text",
      text: r`Nhà máy sản xuất thức ăn hỗn hợp dạng viên khô trên dây chuyền máy móc, theo công thức riêng cho từng loài và từng giai đoạn. Viên nổi cho cá thường làm bằng máy ép đùn; viên chìm cho tôm làm bằng máy ép viên.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 262" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="40" y="6" width="240" height="30" rx="4"/><rect x="40" y="50" width="240" height="30" rx="4"/><rect x="40" y="94" width="240" height="30" rx="4"/><rect x="40" y="138" width="240" height="30" rx="4"/><rect x="40" y="182" width="240" height="30" rx="4"/><rect x="40" y="226" width="240" height="30" rx="4"/><path d="M160 36v12M160 80v12M160 124v12M160 168v12M160 212v12"/><path d="M155 43l5 6 5-6M155 87l5 6 5-6M155 131l5 6 5-6M155 175l5 6 5-6M155 219l5 6 5-6"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="160" y="26">1. Chuẩn bị, làm sạch nguyên liệu</text><text x="160" y="70">2. Nghiền nhỏ</text><text x="160" y="114">3. Phối trộn theo công thức</text><text x="160" y="158">4. Ép viên</text><text x="160" y="202">5. Sấy khô, làm nguội</text><text x="160" y="246">6. Đóng bao, ghi nhãn</text></g></svg>`,
      caption: "Các bước chính khi sản xuất thức ăn viên trong nhà máy",
    },
    {
      type: "key",
      title: "Thủ công và công nghiệp khác nhau ở đâu?",
      text: r`Thủ công: nguyên liệu tại chỗ, dụng cụ đơn giản, thức ăn ẩm, dùng ngay, quy mô nhỏ. Công nghiệp: dây chuyền máy, viên khô cân đối dinh dưỡng, chất lượng đồng đều, bảo quản được lâu, sản lượng lớn.`,
    },
    { type: "heading", text: "Bảo quản từng nhóm thức ăn" },
    {
      type: "text",
      text: r`Kẻ thù của thức ăn là độ ẩm, nhiệt độ cao, ánh nắng, nấm mốc, côn trùng và chuột. Thức ăn mốc không chỉ mất chất mà còn có độc tố nấm mốc làm cá, tôm chậm lớn, hại gan.`,
    },
    {
      type: "table",
      table: {
        head: ["Nhóm thức ăn", "Cách bảo quản"],
        rows: [
          ["Thức ăn hỗn hợp", "Để trong bao kín, ở kho khô, mát, thoáng, không bị nắng chiếu. Xếp trên kệ, không để sát nền và tường. Nhập trước dùng trước, dùng trong hạn ghi trên bao."],
          ["Chất bổ sung", "Giữ kín trong bao bì gốc, nơi khô mát, tránh ánh sáng. Một số loại như chế phẩm vi sinh, enzyme cần giữ lạnh theo hướng dẫn của nhà sản xuất."],
          ["Nguyên liệu", "Phơi hoặc sấy khô rồi đóng bao hay chứa trong silo; kho khô thoáng, phòng mối mọt, chuột, nấm mốc."],
          ["Thức ăn tươi sống", "Tốt nhất là dùng ngay. Cá tạp, giun chỉ giữ được ngắn ngày trong tủ lạnh hoặc tủ đông. Sinh vật sống như tảo, Artemia thì nuôi giữ trong bể."],
        ],
      },
    },
    {
      type: "key",
      title: "Phối trộn hai nguyên liệu: quy tắc hình vuông",
      text: r`Trộn nguyên liệu A (giàu protein, $a\%$) với nguyên liệu B (nghèo protein, $b\%$) để được hỗn hợp có $c\%$ protein, với $b < c < a$. Số phần của A là $c - b$, số phần của B là $a - c$. Tức là: lấy hiệu chéo.`,
    },
    {
      type: "example",
      q: r`Một hộ muốn trộn bột cá (60% protein) với cám gạo (12% protein) để được 100 kg thức ăn có 30% protein. Cần bao nhiêu kg mỗi loại?`,
      steps: [
        r`Số phần bột cá $= 30 - 12 = 18$.`,
        r`Số phần cám gạo $= 60 - 30 = 30$.`,
        r`Tổng số phần $= 18 + 30 = 48$.`,
        r`Bột cá: $100 \times \dfrac{18}{48} = 37{,}5$ (kg). Cám gạo: $100 - 37{,}5 = 62{,}5$ (kg).`,
        r`Thử lại: $37{,}5 \times 0{,}6 + 62{,}5 \times 0{,}12 = 22{,}5 + 7{,}5 = 30$ (kg) protein trong 100 kg, đúng 30%.`,
        r`Vậy cần 37,5 kg bột cá và 62,5 kg cám gạo.`,
      ],
    },
    {
      type: "example",
      q: r`Kho của một trại nuôi tôm có nền xi măng hay ẩm. Các bao thức ăn viên xếp thẳng xuống nền, sát tường. Sau ba tuần, mấy bao dưới cùng vón cục, có mùi mốc. Sai ở đâu và nên xử lí thế nào?`,
      steps: [
        r`Thức ăn viên khô hút ẩm từ nền và tường. Độ ẩm cao là điều kiện cho nấm mốc mọc.`,
        r`Thức ăn mốc có thể chứa độc tố nấm mốc, cho ăn sẽ hại tôm. Vì vậy phải loại bỏ các bao đã mốc, không phơi lại để dùng.`,
        r`Cách xếp đúng: đặt bao trên kệ cao khỏi nền, cách tường, kho khô, mát, thoáng.`,
        r`Kết luận: lỗi là để thức ăn tiếp xúc với nền và tường ẩm. Cần kê kệ, giữ kho khô thoáng, mua lượng vừa đủ và dùng bao nhập trước trước.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong dây chuyền sản xuất thức ăn viên, bước nào đến ngay sau khi nghiền nhỏ nguyên liệu?`,
      options: [r`Phối trộn theo công thức`, r`Sấy khô và làm nguội viên`, r`Đóng bao`, r`Ép viên`],
      answer: 0,
      explain: r`Thứ tự: chuẩn bị nguyên liệu, nghiền, phối trộn, ép viên, sấy và làm nguội, đóng bao. Phải trộn đều xong mới ép viên được.`,
    },
    {
      kind: "choice",
      q: r`Đặc điểm nào đúng với thức ăn chế biến thủ công?`,
      options: [
        r`Chất lượng luôn đồng đều giữa các mẻ nhờ công thức cố định của nhà máy.`,
        r`Bảo quản được nhiều tháng.`,
        r`Phải có dây chuyền máy ép đùn.`,
        r`Tận dụng nguyên liệu sẵn có, nên dùng ngay sau khi làm.`,
      ],
      answer: 3,
      explain: r`Thức ăn thủ công làm từ nguyên liệu tại chỗ, còn ẩm nên phải dùng ngay. Chất lượng đồng đều, để được lâu và dùng dây chuyền máy là đặc điểm của chế biến công nghiệp.`,
    },
    {
      kind: "choice",
      q: r`Cách bảo quản thức ăn hỗn hợp dạng viên nào sau đây là đúng?`,
      options: [
        r`Xếp bao sát tường cho gọn kho.`,
        r`Để ngoài sân có nắng cho thức ăn lúc nào cũng khô.`,
        r`Xếp bao trên kệ trong kho khô, mát, thoáng.`,
        r`Mở sẵn miệng bao cho thoáng khí.`,
      ],
      answer: 2,
      explain: r`Thức ăn viên cần nơi khô, mát, thoáng, kê cao khỏi nền và cách tường. Nắng làm hỏng vitamin và chất béo; mở bao hoặc để sát tường làm thức ăn hút ẩm, dễ mốc.`,
    },
    {
      kind: "choice",
      q: r`Một hộ mua nhiều cá tạp về làm thức ăn cho cá lóc nhưng hôm nay chỉ dùng hết một nửa. Phần còn lại nên`,
      options: [
        r`để ở góc bếp, mai dùng tiếp.`,
        r`cho vào tủ đông hoặc ướp đá và dùng sớm.`,
        r`đổ hết xuống ao để cá ăn dần.`,
        r`trộn với thức ăn viên rồi đóng bao cất kho.`,
      ],
      answer: 1,
      explain: r`Cá tạp chứa nhiều nước, rất mau ươn nên phải giữ lạnh và chỉ giữ ngắn ngày. Đổ hết xuống ao thì thức ăn thừa làm ô nhiễm nước; để ở nhiệt độ thường hay đóng bao đều làm cá thối.`,
    },
    {
      kind: "tf",
      q: r`Một nhóm học sinh tìm hiểu kho thức ăn của một trại cá và ghi lại các nhận xét sau.`,
      statements: [
        { text: r`Chế phẩm vi sinh trộn vào thức ăn nên được bảo quản theo hướng dẫn trên bao bì, có loại cần giữ lạnh.`, answer: true, explain: r`Vi sinh vật sống dễ chết khi gặp nóng, ẩm nên phải theo đúng hướng dẫn của nhà sản xuất.` },
        { text: r`Thức ăn viên bị mốc nhẹ chỉ cần phơi nắng lại là dùng được như cũ.`, answer: false, explain: r`Phơi nắng không loại được độc tố nấm mốc đã sinh ra. Thức ăn mốc phải bỏ.` },
        { text: r`Ngô, cám gạo cần được phơi hoặc sấy khô trước khi cất vào kho.`, answer: true, explain: r`Nguyên liệu còn ẩm rất nhanh mốc và bị mọt, nên phải làm khô trước khi bảo quản.` },
        { text: r`Bao thức ăn mới mua nên được dùng trước, bao cũ để dành dùng sau.`, answer: false, explain: r`Nguyên tắc là nhập trước dùng trước, để không bao nào bị quá hạn.` },
      ],
    },
    {
      kind: "short",
      q: r`Trộn khô dầu đậu tương (44% protein) với ngô (9% protein) để được 200 kg hỗn hợp có 30% protein. Cần bao nhiêu kg khô dầu đậu tương?`,
      answer: "120",
      steps: [
        r`Số phần khô dầu đậu tương $= 30 - 9 = 21$.`,
        r`Số phần ngô $= 44 - 30 = 14$.`,
        r`Tổng số phần $= 21 + 14 = 35$.`,
        r`Khô dầu đậu tương: $200 \times \dfrac{21}{35} = 120$ (kg).`,
        r`Thử lại: $120 \times 0{,}44 + 80 \times 0{,}09 = 52{,}8 + 7{,}2 = 60$ (kg) protein, bằng 30% của 200 kg. Đáp số: 120.`,
      ],
    },
  ],
};

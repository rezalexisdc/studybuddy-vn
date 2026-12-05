// Công nghệ 12 (Lâm nghiệp - Thuỷ sản), chương 9: Vai trò và biện pháp phòng, trị bệnh thuỷ sản.
const r = String.raw;

export default {
  title: "Vai trò và biện pháp phòng, trị bệnh thuỷ sản",
  goals: [
    r`Nêu được vai trò của việc phòng, trị bệnh thuỷ sản.`,
    r`Giải thích được bệnh xảy ra khi nào dựa vào ba yếu tố: mầm bệnh, vật chủ, môi trường.`,
    r`Trình bày được các biện pháp phòng bệnh tổng hợp và nguyên tắc dùng thuốc khi trị bệnh.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải phòng, trị bệnh?" },
    {
      type: "list",
      items: [
        r`Bảo vệ đàn nuôi: cá, tôm khoẻ thì ăn tốt, lớn nhanh, tỉ lệ sống cao.`,
        r`Giảm thiệt hại kinh tế: dịch bệnh có thể làm mất trắng cả vụ nuôi.`,
        r`Bảo vệ người tiêu dùng: sản phẩm không mang mầm bệnh, không tồn dư kháng sinh, hoá chất.`,
        r`Bảo vệ môi trường: mầm bệnh và thuốc không lan ra sông, biển và các ao khác.`,
      ],
    },
    { type: "heading", text: "Bệnh xảy ra khi nào?" },
    {
      type: "text",
      text: r`Bệnh không tự nhiên mà có. Nó xuất hiện khi ba yếu tố cùng gặp nhau: có mầm bệnh (virus, vi khuẩn, nấm, kí sinh trùng), vật chủ (cá, tôm) đang yếu, và môi trường nước xấu. Môi trường xấu làm vật nuôi bị sốc, giảm sức đề kháng, đồng thời giúp mầm bệnh sinh sôi.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 262" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="120" cy="95" r="78"/><circle cx="220" cy="95" r="78"/><circle cx="170" cy="175" r="78"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="84" y="72">Vật chủ</text><text x="84" y="89">(cá, tôm)</text><text x="256" y="72">Mầm bệnh</text><text x="170" y="222">Môi trường nước</text><text x="170" y="127" font-size="14" font-weight="bold">BỆNH</text></g></svg>`,
      caption: "Bệnh xảy ra ở phần giao nhau của cả ba vòng: có mầm bệnh, vật chủ yếu, môi trường xấu",
    },
    {
      type: "key",
      title: "Phòng bệnh là chính",
      text: r`Cá, tôm sống trong nước nên khó phát hiện bệnh sớm, khó chữa từng con, và khi bệnh thì bỏ ăn nên thuốc trộn vào thức ăn kém tác dụng. Vì vậy trong nuôi thuỷ sản, phòng bệnh là chính, trị bệnh chỉ là việc bất đắc dĩ. Phòng bệnh tổng hợp nghĩa là tác động cùng lúc vào cả ba yếu tố.`,
    },
    { type: "heading", text: "Các biện pháp phòng bệnh tổng hợp" },
    {
      type: "table",
      table: {
        head: ["Tác động vào", "Việc cần làm"],
        rows: [
          ["Môi trường", "Cải tạo ao trước mỗi vụ (tháo cạn, vét bùn, bón vôi, phơi đáy); lọc và xử lí nước cấp; theo dõi oxygen hoà tan, pH; không cho ăn thừa; xử lí nước thải"],
          ["Mầm bệnh", "Chọn giống sạch bệnh đã qua kiểm dịch; khử trùng ao, nước, dụng cụ; ngăn cua, còng, chim mang mầm bệnh vào ao; vớt bỏ con chết và xử lí đúng cách"],
          ["Vật chủ", "Thả giống khoẻ, mật độ vừa phải; thức ăn đủ chất; bổ sung vitamin C, chế phẩm vi sinh; tiêm hoặc ngâm vaccine cho cá; tránh làm vật nuôi bị sốc"],
        ],
      },
    },
    { type: "heading", text: "Khi phải trị bệnh" },
    {
      type: "text",
      text: r`Trước hết phải xác định đúng bệnh: quan sát dấu hiệu, kiểm tra môi trường, gửi mẫu xét nghiệm nếu cần. Sau đó mới chọn thuốc. Thuốc có thể được trộn vào thức ăn, hoà vào nước để tắm hoặc ngâm, hoặc tiêm cho cá lớn, cá bố mẹ.`,
    },
    {
      type: "key",
      title: "Nguyên tắc dùng thuốc",
      text: r`Chỉ dùng thuốc được phép lưu hành. Dùng đúng thuốc, đúng liều, đúng thời gian, đúng cách. Kháng sinh chỉ có tác dụng với bệnh do vi khuẩn, không trị được bệnh do virus. Ngừng thuốc đủ thời gian trước khi thu hoạch để sản phẩm không tồn dư thuốc. Dùng kháng sinh bừa bãi tạo ra vi khuẩn kháng thuốc.`,
    },
    {
      type: "example",
      q: r`Một ao nuôi có khoảng 2 000 kg cá rô phi. Mỗi ngày cho ăn lượng thức ăn bằng 3% khối lượng cá trong ao. Những ngày thời tiết xấu, người nuôi trộn vitamin C với liều 5 g cho mỗi kg thức ăn, dùng liên tục 5 ngày. Cần chuẩn bị bao nhiêu gam vitamin C?`,
      steps: [
        r`Thức ăn mỗi ngày $= 2\,000 \times \dfrac{3}{100} = 60$ (kg).`,
        r`Vitamin C mỗi ngày $= 60 \times 5 = 300$ (g).`,
        r`Cả đợt 5 ngày $= 300 \times 5 = 1\,500$ (g).`,
        r`Vậy cần chuẩn bị 1 500 g, tức 1,5 kg vitamin C.`,
      ],
    },
    {
      type: "example",
      q: r`Sau mấy ngày mưa lớn, cá trong một ao nuôi dày nổi đầu vào sáng sớm, ăn kém, vài con có vết đỏ trên thân. Người nuôi định mua ngay kháng sinh về rải xuống ao. Làm vậy có nên không?`,
      steps: [
        r`Xét môi trường: mưa lớn làm pH, nhiệt độ thay đổi đột ngột; nuôi dày và nổi đầu buổi sáng cho thấy ao thiếu oxygen.`,
        r`Xét vật chủ: cá bị sốc nên yếu, dễ bị mầm bệnh có sẵn trong ao tấn công.`,
        r`Chưa biết bệnh do vi khuẩn, kí sinh trùng hay virus thì chưa thể chọn thuốc. Rải kháng sinh khi chưa rõ bệnh vừa tốn tiền vừa gây kháng thuốc.`,
        r`Việc cần làm ngay: tăng sục khí, giảm lượng thức ăn, kiểm tra và ổn định pH, vớt cá chết, lấy mẫu cá gửi xét nghiệm.`,
        r`Kết luận: không nên. Phải cải thiện môi trường và xác định đúng bệnh trước, rồi mới dùng thuốc theo hướng dẫn của cán bộ thú y thuỷ sản.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bệnh ở động vật thuỷ sản xảy ra khi có sự kết hợp của ba yếu tố nào?`,
      options: [
        r`Thức ăn, con giống, người nuôi`,
        r`Nhiệt độ, ánh sáng, độ mặn`,
        r`Mầm bệnh, vật chủ, môi trường`,
        r`Virus, vi khuẩn, kí sinh trùng`,
      ],
      answer: 2,
      explain: r`Bệnh xuất hiện khi có mầm bệnh, vật chủ yếu và môi trường bất lợi. Virus, vi khuẩn, kí sinh trùng đều chỉ thuộc một yếu tố là mầm bệnh.`,
    },
    {
      kind: "choice",
      q: r`Vì sao trong nuôi thuỷ sản phải lấy phòng bệnh làm chính?`,
      options: [
        r`Vì cá, tôm sống trong nước nên khó phát hiện bệnh sớm và khó chữa.`,
        r`Vì hiện nay chưa có bất kì loại thuốc nào được phép dùng cho cá, tôm nuôi.`,
        r`Vì cá, tôm không bao giờ khỏi bệnh.`,
        r`Vì phòng bệnh không tốn chi phí.`,
      ],
      answer: 0,
      explain: r`Vật nuôi ở dưới nước khó quan sát, khi bệnh thì bỏ ăn nên thuốc khó vào cơ thể, không chữa riêng từng con được. Vẫn có thuốc cho thuỷ sản, và phòng bệnh cũng có chi phí.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây là biện pháp tác động vào mầm bệnh?`,
      options: [
        r`Bổ sung vitamin C vào thức ăn trong những ngày thời tiết xấu.`,
        r`Thả nuôi với mật độ vừa phải.`,
        r`Tăng sục khí để đủ oxygen.`,
        r`Khử trùng nước và dụng cụ, chọn giống đã kiểm dịch.`,
      ],
      answer: 3,
      explain: r`Khử trùng và chọn giống sạch bệnh là ngăn, diệt mầm bệnh. Vitamin C và mật độ vừa phải là tăng sức khoẻ vật chủ; sục khí là cải thiện môi trường.`,
    },
    {
      kind: "choice",
      q: r`Tôm trong ao được xác định mắc bệnh do virus. Vì sao không nên dùng kháng sinh để trị?`,
      options: [
        r`Vì kháng sinh làm tôm lớn quá nhanh.`,
        r`Vì kháng sinh không có tác dụng với virus.`,
        r`Vì kháng sinh chỉ dùng được cho cá nước ngọt.`,
        r`Vì virus chỉ gây bệnh nhẹ, tôm sẽ tự khỏi.`,
      ],
      answer: 1,
      explain: r`Kháng sinh chỉ diệt hoặc kìm vi khuẩn. Dùng cho bệnh virus vừa vô ích vừa gây tồn dư và kháng thuốc. Bệnh virus ở tôm thường rất nặng chứ không tự khỏi.`,
    },
    {
      kind: "tf",
      q: r`Chuẩn bị vào vụ mới, một hộ nuôi tôm tháo cạn ao, vét bùn, bón vôi và phơi đáy. Hộ mua tôm giống có giấy kiểm dịch, thả với mật độ theo khuyến cáo. Trong lúc nuôi, hộ dùng kháng sinh trộn thức ăn định kì mỗi tuần để ngừa bệnh.`,
      statements: [
        { text: r`Tháo cạn, vét bùn, bón vôi, phơi đáy ao giúp diệt mầm bệnh còn lại từ vụ trước và cải thiện đáy ao.`, answer: true, explain: r`Cải tạo ao tác động cùng lúc vào mầm bệnh và môi trường.` },
        { text: r`Mua tôm giống đã kiểm dịch là để ngăn mầm bệnh theo con giống vào ao.`, answer: true, explain: r`Con giống là đường mang mầm bệnh quan trọng, nhất là bệnh do virus.` },
        { text: r`Dùng kháng sinh định kì để ngừa bệnh là biện pháp phòng bệnh đúng.`, answer: false, explain: r`Kháng sinh chỉ dùng khi đã xác định bệnh do vi khuẩn. Dùng để ngừa bệnh gây kháng thuốc và tồn dư trong sản phẩm.` },
        { text: r`Thả tôm dày hơn khuyến cáo sẽ làm tôm ít bị bệnh hơn.`, answer: false, explain: r`Nuôi dày làm nước nhanh bẩn, tôm dễ bị sốc và bệnh lây nhanh hơn.` },
      ],
    },
    {
      kind: "short",
      q: r`Một ao có 1 500 kg cá tra. Mỗi ngày cho ăn lượng thức ăn bằng 2% khối lượng cá. Người nuôi trộn chế phẩm vi sinh với liều 4 g cho mỗi kg thức ăn. Mỗi ngày cần bao nhiêu gam chế phẩm?`,
      answer: "120",
      steps: [
        r`Thức ăn mỗi ngày $= 1\,500 \times \dfrac{2}{100} = 30$ (kg).`,
        r`Chế phẩm mỗi ngày $= 30 \times 4 = 120$ (g).`,
        r`Vậy mỗi ngày cần 120 g chế phẩm vi sinh.`,
      ],
    },
  ],
};

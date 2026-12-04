// Công nghệ 10 (Nông nghiệp), chương 6: Cơ giới hoá trong trồng trọt.
const r = String.raw;

export default {
  title: "Cơ giới hoá trong trồng trọt",
  goals: [
    r`Nêu được khái niệm và lợi ích của cơ giới hoá trong trồng trọt.`,
    r`Kể được các loại máy dùng ở từng khâu: làm đất, gieo trồng, chăm sóc, thu hoạch, sau thu hoạch.`,
    r`Tính được thời gian, năng suất làm việc của máy và so sánh với làm thủ công.`,
  ],
  blocks: [
    { type: "heading", text: "Cơ giới hoá là gì?" },
    {
      type: "text",
      text: r`Cơ giới hoá trồng trọt là dùng máy móc, thiết bị thay cho sức người và sức kéo của trâu bò trong các khâu sản xuất. Ngày nay nhiều máy còn có cảm biến, định vị vệ tinh (GPS) và điều khiển tự động, giúp làm việc chính xác hơn.`,
    },

    { type: "heading", text: "Máy dùng ở từng khâu" },
    {
      type: "table",
      table: {
        head: ["Khâu", "Máy, thiết bị", "Công việc"],
        rows: [
          ["Làm đất", "Máy cày, máy xới, máy kéo gắn giàn bừa, máy lên luống; máy san phẳng ruộng dùng tia laser", "Cày lật, làm nhỏ đất, lên luống, san phẳng mặt ruộng để nước phân bố đều"],
          ["Gieo trồng", "Máy gieo hạt, máy sạ lúa theo hàng, máy cấy, máy trồng cây con", "Gieo, cấy đúng khoảng cách, đúng độ sâu, đều và nhanh"],
          ["Chăm sóc", "Máy làm cỏ, máy phun thuốc đeo vai, máy phun thuốc gắn máy kéo, máy bay không người lái (drone), hệ thống tưới tự động", "Làm cỏ, bón phân, phun thuốc, tưới nước"],
          ["Thu hoạch", "Máy gặt đập liên hợp (lúa), máy thu hoạch ngô, mía, máy đào củ", "Cắt, tuốt hạt, làm sạch sơ bộ trong một lần đi qua"],
          ["Sau thu hoạch", "Máy sấy, máy xay xát, máy phân loại, đóng gói", "Làm khô, làm sạch, phân loại, đóng gói nông sản"],
        ],
      },
    },
    {
      type: "text",
      text: r`Drone phun thuốc, bón phân bay theo lộ trình lập sẵn trên bản đồ, phun đều, nhanh và người điều khiển không phải lội ruộng, ít tiếp xúc với thuốc. Một số drone còn gieo sạ hạt giống và chụp ảnh ruộng để phát hiện chỗ cây yếu.`,
    },

    { type: "heading", text: "Lợi ích và hạn chế" },
    {
      type: "list",
      items: [
        r`Tăng năng suất lao động, giải phóng sức người khỏi việc nặng nhọc, giảm thiếu hụt lao động ở nông thôn.`,
        r`Làm nhanh nên kịp thời vụ (gieo cấy đúng lúc, thu hoạch trước mưa bão), giảm tổn thất sau thu hoạch.`,
        r`Làm đều, chính xác nên tiết kiệm giống, phân, thuốc, nước.`,
        r`An toàn hơn cho người lao động, nhất là khi phun thuốc.`,
        r`Hạn chế: vốn mua máy lớn; ruộng nhỏ, manh mún, địa hình dốc khó dùng máy lớn; người dùng phải được đào tạo vận hành, bảo dưỡng máy.`,
      ],
    },
    {
      type: "key",
      title: "Điều kiện để cơ giới hoá hiệu quả",
      text: r`Dồn điền đổi thửa để có cánh đồng lớn; làm đường nội đồng cho máy đi; liên kết sản xuất (hợp tác xã, cánh đồng mẫu lớn) để chung vốn mua máy hoặc thuê dịch vụ; đào tạo người vận hành.`,
    },

    {
      type: "example",
      q: r`Một hợp tác xã có 4,5 ha lúa chín cần gặt. Giả sử một máy gặt đập liên hợp gặt được 0,3 ha mỗi giờ và chạy 8 giờ mỗi ngày. Nếu gặt tay (kèm tuốt lúa) thì mỗi người làm được khoảng 0,05 ha mỗi ngày (số liệu giả định). Tính số ngày máy gặt xong và số ngày công nếu gặt tay.`,
      steps: [
        r`Thời gian máy làm: $4{,}5 : 0{,}3 = 15$ giờ.`,
        r`Số ngày máy làm: $15 : 8 = 1{,}875$ ngày, tức máy cần 2 ngày làm việc.`,
        r`Gặt tay: $4{,}5 : 0{,}05 = 90$ ngày công.`,
        r`Nghĩa là muốn gặt tay xong trong 2 ngày thì cần $90 : 2 = 45$ người.`,
        r`Kết luận: một máy gặt xong trong 2 ngày; gặt tay cần 90 ngày công. Máy giúp gặt kịp khi có mưa bão sắp đến.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Máy nào cắt lúa, tuốt hạt và làm sạch sơ bộ trong một lần đi qua ruộng?`,
      options: [r`Máy cấy.`, r`Máy xới.`, r`Máy gặt đập liên hợp.`, r`Máy sấy.`],
      answer: 2,
      explain: r`Máy gặt đập liên hợp làm nhiều việc của khâu thu hoạch cùng lúc. Máy cấy dùng ở khâu gieo trồng, máy xới ở khâu làm đất, máy sấy ở khâu sau thu hoạch.`,
    },
    {
      kind: "choice",
      q: r`Lợi ích nào là của việc dùng drone phun thuốc bảo vệ thực vật?`,
      options: [
        r`Không cần chọn đúng loại thuốc.`,
        r`Phun nhanh, đều và người phun ít tiếp xúc trực tiếp với thuốc.`,
        r`Không bao giờ cần thời gian cách li.`,
        r`Phun được khi trời mưa to.`,
      ],
      answer: 1,
      explain: r`Drone chỉ thay cách phun, vẫn phải đúng thuốc, đúng liều và đủ thời gian cách li. Mưa to làm trôi thuốc và drone không bay an toàn.`,
    },
    {
      kind: "choice",
      q: r`Khó khăn lớn nhất khi đưa máy lớn vào sản xuất ở nhiều vùng nông thôn là`,
      options: [
        r`máy làm chậm hơn người.`,
        r`máy làm hỏng đất ngay lần đầu dùng.`,
        r`máy không dùng được cho cây lúa.`,
        r`ruộng nhỏ, manh mún, thiếu đường nội đồng và vốn mua máy lớn.`,
      ],
      answer: 3,
      explain: r`Máy lớn cần cánh đồng rộng, có đường cho máy đi và vốn đầu tư. Vì vậy cần dồn điền đổi thửa, liên kết sản xuất hoặc thuê dịch vụ máy.`,
    },
    {
      kind: "tf",
      q: r`Một máy cấy cấy được 0,25 ha mỗi giờ. Một hộ có ruộng 1,5 ha.`,
      statements: [
        {
          text: r`Máy cần 6 giờ để cấy xong ruộng.`,
          answer: true,
          steps: [r`Thời gian $= 1{,}5 : 0{,}25 = 6$ giờ. Phát biểu đúng.`],
        },
        {
          text: r`Nếu mỗi ngày máy chạy 5 giờ thì cấy xong trong đúng 1 ngày.`,
          answer: false,
          steps: [r`Ngày đầu cấy được $5 \times 0{,}25 = 1{,}25$ ha, còn $0{,}25$ ha.`, r`Phải sang ngày thứ hai mới xong. Phát biểu sai.`],
        },
        {
          text: r`Máy cấy giúp cây lúa đúng khoảng cách, đều hàng, thuận lợi cho chăm sóc sau này.`,
          answer: true,
          explain: r`Máy cấy theo hàng, khoảng cách cố định, nên ruộng thông thoáng, dễ làm cỏ, bón phân, phun thuốc.`,
        },
        {
          text: r`Dùng máy cấy thì không cần chuẩn bị mạ theo quy cách riêng.`,
          answer: false,
          explain: r`Máy cấy cần mạ khay hoặc mạ thảm đúng kích thước, mật độ để máy bốc mạ được.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Máy san phẳng ruộng dùng tia laser giúp ích gì?`,
      options: [
        r`Mặt ruộng bằng phẳng nên nước phân bố đều, tiết kiệm nước, lúa mọc đều.`,
        r`Diệt sâu bệnh trong đất bằng tia laser.`,
        r`Tạo thêm chất dinh dưỡng cho đất.`,
        r`Thay thế hoàn toàn việc cày bừa và bón phân.`,
      ],
      answer: 0,
      explain: r`Tia laser chỉ là tín hiệu giúp máy san đất đúng độ cao, không diệt sâu bệnh hay tạo chất dinh dưỡng. Ruộng phẳng thì nước đều, cỏ ít, cây đều.`,
    },
  ],
};

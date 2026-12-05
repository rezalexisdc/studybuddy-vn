// GDKTPL 11, Lạm phát, thất nghiệp: Lạm phát.
const r = String.raw;

export default {
  title: "Lạm phát",
  goals: [
    r`Nêu được khái niệm lạm phát, các nguyên nhân và các mức độ lạm phát.`,
    r`Giải thích được hậu quả của lạm phát đối với nền kinh tế và đời sống.`,
    r`Nhận xét được vai trò của Nhà nước và trách nhiệm của công dân trong việc kiểm soát, kiềm chế lạm phát.`,
  ],
  blocks: [
    { type: "heading", text: "Lạm phát là gì?" },
    {
      type: "key",
      title: "Lạm phát",
      text: r`Lạm phát là sự tăng lên liên tục của mức giá chung của các hàng hoá, dịch vụ trong nền kinh tế trong một thời gian nhất định. Khi có lạm phát, cùng một số tiền mua được ít hàng hơn trước: sức mua của tiền giảm.`,
    },
    {
      type: "text",
      text: r`Chú ý hai chữ "mức giá chung" và "liên tục". Một mặt hàng đắt lên (ví dụ rau tăng giá sau bão) chưa phải là lạm phát. Giá tăng một lần rồi đứng yên cũng chưa phải lạm phát. Lạm phát là khi giá của hầu hết hàng hoá, dịch vụ cùng tăng và tăng kéo dài.`,
    },
    {
      type: "text",
      text: r`Mức độ lạm phát được đo bằng tỉ lệ lạm phát, tức là phần trăm tăng của mức giá chung so với kì trước. Ở Việt Nam, người ta thường dựa vào chỉ số giá tiêu dùng (CPI) do cơ quan thống kê công bố.`,
    },
    { type: "heading", text: "Nguyên nhân" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Lạm phát do cầu kéo", "Lạm phát do chi phí đẩy"],
        rows: [
          [r`Bắt đầu từ`, r`Phía cầu: tổng cầu tăng nhanh, vượt quá khả năng cung ứng của nền kinh tế`, r`Phía cung: chi phí sản xuất tăng (giá nguyên liệu, năng lượng, tiền công)`],
          [r`Ví dụ`, r`Tiền đưa vào lưu thông quá nhiều, chi tiêu của Nhà nước, doanh nghiệp, hộ gia đình tăng vọt`, r`Giá xăng dầu thế giới tăng mạnh, mọi ngành phải trả nhiều hơn cho vận chuyển, sản xuất`],
          [r`Kết quả`, r`"Nhiều tiền đuổi theo ít hàng", người bán nâng giá`, r`Doanh nghiệp nâng giá bán để bù chi phí`],
        ],
      },
    },
    { type: "heading", text: "Ba mức độ lạm phát" },
    {
      type: "key",
      title: "Phân loại theo tỉ lệ lạm phát (theo năm)",
      text: r`Lạm phát vừa phải: dưới 10%. Lạm phát phi mã: từ 10% đến dưới 1 000%. Siêu lạm phát: từ 1 000% trở lên.`,
    },
    {
      type: "list",
      items: [
        r`Lạm phát vừa phải: giá tăng chậm, dự đoán được, nền kinh tế vẫn ổn định. Mức này có thể kích thích sản xuất.`,
        r`Lạm phát phi mã: giá tăng nhanh, đồng tiền mất giá nhanh, người dân chuyển sang tích trữ vàng, ngoại tệ, hàng hoá. Kinh tế bất ổn.`,
        r`Siêu lạm phát: giá tăng gần như mỗi ngày, tiền gần như mất hết giá trị, nền kinh tế có thể sụp đổ.`,
      ],
    },
    { type: "heading", text: "Hậu quả của lạm phát" },
    {
      type: "list",
      items: [
        r`Sức mua của tiền giảm. Người sống bằng tiền lương, lương hưu, thu nhập cố định bị thiệt nhiều nhất vì thu nhập thực tế giảm.`,
        r`Chi phí sản xuất tăng, giá cả khó dự đoán, doanh nghiệp ngại đầu tư; sản xuất có thể đình trệ, thất nghiệp tăng.`,
        r`Người có tiền tích trữ hàng hoá, vàng, đầu cơ, làm thị trường càng rối loạn; khoảng cách giàu nghèo rộng ra.`,
        r`Lạm phát cao kéo dài làm nền kinh tế mất ổn định, đời sống nhân dân khó khăn, lòng tin vào đồng tiền giảm.`,
      ],
    },
    {
      type: "example",
      q: r`Năm 2026, chị T nhận lương 12 triệu đồng/tháng, không đổi so với năm trước. Trong năm, tỉ lệ lạm phát của quốc gia nơi chị sống là 8%. Đời sống của chị T thay đổi thế nào? Lạm phát ở mức độ nào?`,
      steps: [
        r`Lạm phát 8% nghĩa là mức giá chung tăng khoảng 8%: hàng hoá trước đây mua hết 12 triệu đồng thì nay cần khoảng 12,96 triệu đồng.`,
        r`Lương của chị T vẫn 12 triệu đồng, nên chị mua được ít hàng hơn trước: thu nhập thực tế của chị giảm.`,
        r`Tỉ lệ 8% nhỏ hơn 10%, nên đây là lạm phát vừa phải.`,
        r`Kết luận: lạm phát vừa phải nhưng vẫn làm người hưởng lương cố định như chị T thiệt thòi, nên chị cần chi tiêu hợp lí hơn.`,
      ],
    },
    { type: "heading", text: "Vai trò của Nhà nước và công dân" },
    {
      type: "table",
      table: {
        head: ["Chủ thể", "Việc cần làm"],
        rows: [
          [r`Nhà nước`, r`Dùng chính sách tiền tệ (tăng lãi suất, thu hẹp lượng tiền trong lưu thông) và chính sách tài khoá (cắt giảm chi tiêu công chưa cần thiết, điều chỉnh thuế); bình ổn giá các mặt hàng thiết yếu; hỗ trợ sản xuất, giảm chi phí đầu vào; chống đầu cơ, găm hàng`],
          [r`Doanh nghiệp`, r`Tiết kiệm chi phí, đổi mới công nghệ để giữ giá; không găm hàng, tăng giá vô lí`],
          [r`Công dân`, r`Chi tiêu hợp lí, tiết kiệm; không tích trữ, đầu cơ hàng hoá; tin tưởng và ủng hộ chính sách của Nhà nước; phê phán hành vi găm hàng, đẩy giá`],
        ],
      },
    },
    {
      type: "example",
      q: r`Giá dầu thế giới tăng gấp rưỡi trong vài tháng. Cước vận tải, giá phân bón, giá điện đều tăng theo, rồi giá thực phẩm, quần áo, đồ dùng cũng đồng loạt tăng. Đây là lạm phát do nguyên nhân nào? Nhà nước nên làm gì?`,
      steps: [
        r`Điểm xuất phát: giá dầu, tức là giá một yếu tố đầu vào quan trọng, tăng mạnh.`,
        r`Chi phí sản xuất và vận chuyển của hầu hết các ngành tăng, doanh nghiệp nâng giá bán để bù lại.`,
        r`Mức giá chung tăng vì chi phí sản xuất tăng: đó là lạm phát do chi phí đẩy.`,
        r`Kết luận: Nhà nước có thể bình ổn giá xăng dầu, giảm hoặc giãn thuế, phí cho sản xuất, hỗ trợ doanh nghiệp giảm chi phí, đồng thời kiểm soát việc tăng giá bất hợp lí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Năm X, mức giá chung của quốc gia A tăng 25% so với năm trước. Căn cứ vào tỉ lệ lạm phát, quốc gia A đang ở tình trạng`,
      options: [r`lạm phát vừa phải.`, r`siêu lạm phát.`, r`lạm phát phi mã.`, r`giảm phát.`],
      answer: 2,
      steps: [
        r`Mốc phân loại: vừa phải dưới 10%; phi mã từ 10% đến dưới 1 000%; siêu lạm phát từ 1 000% trở lên.`,
        r`25% lớn hơn 10% và nhỏ hơn rất nhiều so với 1 000%.`,
        r`Giảm phát là khi mức giá chung giảm, không đúng với tình huống.`,
        r`Vậy quốc gia A đang có lạm phát phi mã.`,
      ],
    },
    {
      kind: "choice",
      q: r`Giá than, điện và tiền công cùng tăng làm chi phí của các nhà máy thép, xi măng, gạch tăng mạnh. Các doanh nghiệp đồng loạt nâng giá bán, kéo theo giá nhà ở và nhiều mặt hàng khác tăng. Đây là biểu hiện của`,
      options: [
        r`lạm phát do chi phí đẩy.`,
        r`lạm phát do cầu kéo.`,
        r`thất nghiệp chu kì.`,
        r`cạnh tranh không lành mạnh.`,
      ],
      answer: 0,
      steps: [
        r`Nguồn gốc của việc tăng giá: than, điện, tiền công, tức là chi phí đầu vào, tăng.`,
        r`Doanh nghiệp nâng giá bán để bù chi phí, mức giá chung tăng theo.`,
        r`Tình huống không nói tổng cầu tăng vọt, nên không phải cầu kéo.`,
        r`Đáp án: lạm phát do chi phí đẩy.`,
      ],
    },
    {
      kind: "choice",
      q: r`Để kiềm chế lạm phát cao, Ngân hàng Nhà nước có thể dùng biện pháp nào sau đây?`,
      options: [
        r`In thêm thật nhiều tiền để người dân đủ tiền mua hàng.`,
        r`Hạ mạnh lãi suất cho vay để khuyến khích vay tiêu dùng.`,
        r`Khuyến khích người dân rút tiết kiệm để mua sắm.`,
        r`Tăng lãi suất, thu hẹp lượng tiền trong lưu thông.`,
      ],
      answer: 3,
      explain: r`Tăng lãi suất khiến người dân gửi tiết kiệm nhiều hơn, vay ít đi, nên lượng tiền trong lưu thông giảm, tổng cầu hạ nhiệt, giá bớt tăng. Ba biện pháp còn lại đều đưa thêm tiền vào lưu thông, làm lạm phát càng cao.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Năm 2026, mức giá chung của quốc gia Z tăng 35% so với năm trước; giá lương thực, xăng dầu, tiền thuê nhà đều tăng mạnh. Lương của công chức chỉ được điều chỉnh tăng 10%. Ngân hàng trung ương Z tăng lãi suất và thu hẹp lượng tiền cung ứng; Chính phủ cắt giảm các khoản chi tiêu công chưa cấp thiết. Một số người dân đổ xô mua gom gạo, đường về tích trữ để bán lại khi giá lên.`,
      statements: [
        {
          text: r`Quốc gia Z đang có lạm phát vừa phải.`,
          answer: false,
          explain: r`Tỉ lệ lạm phát 35%, nằm trong khoảng từ 10% đến dưới 1 000%, là lạm phát phi mã. Lạm phát vừa phải phải dưới 10%.`,
        },
        {
          text: r`Thu nhập thực tế của công chức ở Z giảm.`,
          answer: true,
          steps: [
            r`Lương tăng 10%, nhưng mức giá chung tăng 35%.`,
            r`Giá tăng nhanh hơn lương nhiều, nên cùng số lương đó mua được ít hàng hơn trước.`,
            r`Vậy thu nhập thực tế của công chức giảm. Nhận định đúng.`,
          ],
        },
        {
          text: r`Tăng lãi suất và cắt giảm chi tiêu công là các biện pháp Nhà nước dùng để kiềm chế lạm phát.`,
          answer: true,
          explain: r`Tăng lãi suất, thu hẹp cung tiền (chính sách tiền tệ) và cắt giảm chi tiêu công (chính sách tài khoá) làm giảm tổng cầu, giúp kiềm chế đà tăng giá.`,
        },
        {
          text: r`Việc người dân mua gom, tích trữ gạo, đường để bán lại kiếm lời góp phần kiềm chế lạm phát.`,
          answer: false,
          explain: r`Tích trữ, đầu cơ làm hàng trên thị trường khan hiếm thêm, đẩy giá lên cao hơn. Công dân có trách nhiệm không tích trữ, đầu cơ và chi tiêu hợp lí.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ở quốc gia M, lượng tiền đưa vào lưu thông tăng rất nhanh, các khoản vay tiêu dùng dễ dàng, người dân và doanh nghiệp đua nhau mua sắm. Lượng hàng hoá không tăng kịp, giá cả hầu hết các mặt hàng tăng liên tục. Nguyên nhân chính của lạm phát ở M là`,
      options: [
        r`chi phí sản xuất tăng.`,
        r`tổng cầu tăng vượt khả năng cung ứng.`,
        r`công nghệ sản xuất được cải tiến.`,
        r`dân số giảm mạnh.`,
      ],
      answer: 1,
      steps: [
        r`Tiền trong lưu thông tăng nhanh, vay dễ, chi tiêu tăng mạnh: tổng cầu tăng.`,
        r`Lượng hàng hoá không tăng kịp, tức là tổng cầu vượt khả năng cung ứng.`,
        r`"Nhiều tiền đuổi theo ít hàng" làm mức giá chung tăng liên tục: lạm phát do cầu kéo.`,
        r`Đáp án: tổng cầu tăng vượt khả năng cung ứng.`,
      ],
    },
  ],
};

// Công nghệ 10 (Nông nghiệp), chương 7: Giới thiệu về trồng trọt công nghệ cao.
const r = String.raw;

export default {
  title: "Giới thiệu về trồng trọt công nghệ cao",
  goals: [
    r`Nêu được khái niệm và ưu, nhược điểm của trồng trọt công nghệ cao.`,
    r`Mô tả được một số công nghệ chính: nhà kính, nhà màng; tưới nhỏ giọt, tưới phun; cảm biến và Internet vạn vật (IoT); đèn LED.`,
    r`Tính được lượng nước và thời gian tưới của hệ thống tưới nhỏ giọt.`,
  ],
  blocks: [
    { type: "heading", text: "Trồng trọt công nghệ cao là gì?" },
    {
      type: "text",
      text: r`Trồng trọt công nghệ cao là trồng trọt có ứng dụng các công nghệ mới, hiện đại (cơ giới hoá, tự động hoá, công nghệ thông tin, công nghệ sinh học, vật liệu mới...) để tăng năng suất, chất lượng, giảm chi phí và bảo vệ môi trường. Người trồng chủ động điều khiển được nhiều yếu tố quanh cây thay vì phụ thuộc hoàn toàn vào thời tiết.`,
    },

    { type: "heading", text: "Một số công nghệ chính" },
    {
      type: "table",
      table: {
        head: ["Công nghệ", "Làm gì", "Lợi ích"],
        rows: [
          ["Nhà kính, nhà màng, nhà lưới", "Che phủ khu trồng bằng kính, màng nhựa hoặc lưới; có thể có quạt, lưới cắt nắng, hệ thống phun sương làm mát", "Che mưa, chắn côn trùng, điều chỉnh nhiệt độ, ánh sáng, độ ẩm; trồng được trái vụ"],
          ["Tưới nhỏ giọt", "Nước (có thể pha phân) nhỏ từng giọt qua đầu nhỏ giọt ngay tại gốc cây", "Tiết kiệm nước, phân bón; lá khô ráo nên ít bệnh; tưới kết hợp bón phân"],
          ["Tưới phun mưa, phun sương", "Nước phun thành tia nhỏ hoặc hạt sương trên mặt luống, tán cây", "Tưới đều diện rộng, làm mát, tăng ẩm không khí"],
          ["Cảm biến và IoT", "Cảm biến đo độ ẩm đất, nhiệt độ, ánh sáng, độ ẩm không khí, pH, EC; dữ liệu gửi qua mạng về điện thoại, máy tính", "Theo dõi từ xa; tự động bật tắt tưới, quạt, rèm che theo ngưỡng đặt trước"],
          ["Đèn LED trồng cây", "Chiếu ánh sáng có bước sóng phù hợp cho quang hợp", "Bổ sung ánh sáng khi thiếu nắng, trồng được trong nhà, nhiều tầng"],
          ["Công nghệ sinh học", "Giống mới, cây giống nuôi cấy mô sạch bệnh, chế phẩm vi sinh", "Cây đồng đều, năng suất cao, ít bệnh"],
        ],
      },
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="15" y="20" width="96" height="44" rx="6"/><rect x="229" y="20" width="96" height="44" rx="6"/><rect x="229" y="136" width="96" height="44" rx="6"/><rect x="15" y="136" width="96" height="44" rx="6"/><path d="M111 42 h114 M219 36 l6 6 -6 6"/><path d="M277 64 v68 M271 126 l6 6 6-6"/><path d="M229 158 h-114 M121 152 l-6 6 6 6"/><path d="M63 136 v-68 M57 74 l6-6 6 6"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="63" y="40">Cảm biến</text><text x="63" y="55">độ ẩm đất</text><text x="277" y="40">Bộ điều khiển</text><text x="277" y="55">(so với ngưỡng)</text><text x="277" y="156">Van, máy bơm</text><text x="277" y="171">bật tưới</text><text x="63" y="156">Đất ẩm trở lại</text><text x="63" y="171">thì tắt tưới</text><text x="168" y="34">gửi số liệu</text><text x="170" y="100">điện thoại xem</text><text x="170" y="115">và chỉnh từ xa</text></g></svg>`,
      caption: "Vòng điều khiển tưới tự động: cảm biến đo, bộ điều khiển so với ngưỡng đặt trước rồi bật hoặc tắt máy bơm",
    },

    { type: "heading", text: "Ưu điểm và hạn chế" },
    {
      type: "list",
      items: [
        r`Ưu điểm: năng suất, chất lượng cao, đồng đều; chủ động sản xuất quanh năm, trái vụ; tiết kiệm nước, phân, thuốc, công lao động; sản phẩm an toàn, truy xuất được nguồn gốc; giảm ô nhiễm môi trường.`,
        r`Hạn chế: vốn đầu tư ban đầu lớn; người làm cần trình độ kĩ thuật; phụ thuộc điện và thiết bị, hỏng hóc phải sửa ngay; nhà màng có thể bị nóng nếu thông gió kém.`,
      ],
    },
    {
      type: "key",
      title: "Điều cần nhớ",
      text: r`Công nghệ cao không chỉ là máy móc đắt tiền mà là điều khiển chính xác môi trường quanh cây: đúng lượng nước, đúng lượng phân, đúng ánh sáng, nhiệt độ, vào đúng lúc cây cần.`,
    },

    {
      type: "example",
      q: r`Một nhà màng trồng 1 200 cây dưa lưới, mỗi gốc một đầu nhỏ giọt có lưu lượng 2 lít/giờ. Ở giai đoạn này mỗi cây cần 3 lít nước mỗi ngày, chia đều 4 lần tưới. Tính tổng lượng nước mỗi ngày và thời gian mỗi lần tưới.`,
      steps: [
        r`Tổng nước mỗi ngày: $1\,200 \times 3 = 3\,600$ lít $= 3{,}6$ m³.`,
        r`Mỗi lần tưới, mỗi cây cần: $3 : 4 = 0{,}75$ lít.`,
        r`Đầu nhỏ giọt chảy 2 lít/giờ nên thời gian mỗi lần: $0{,}75 : 2 = 0{,}375$ giờ.`,
        r`Đổi ra phút: $0{,}375 \times 60 = 22{,}5$ phút.`,
        r`Kết luận: mỗi ngày dùng 3,6 m³ nước; mỗi lần tưới chạy khoảng 22,5 phút. Bộ hẹn giờ hoặc cảm biến độ ẩm sẽ tự bật, tắt máy bơm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ưu điểm nổi bật của tưới nhỏ giọt so với tưới tràn là`,
      options: [
        r`làm ướt toàn bộ lá cây giúp rửa sạch bụi.`,
        r`tiết kiệm nước và phân bón vì nước đưa thẳng đến gốc cây.`,
        r`không cần máy bơm hay đường ống.`,
        r`làm đất ngập nước để diệt cỏ.`,
      ],
      answer: 1,
      explain: r`Nước nhỏ giọt ngay vùng rễ, ít thất thoát do bốc hơi, chảy tràn; có thể pha phân vào nước tưới. Lá khô ráo còn giúp giảm bệnh.`,
    },
    {
      kind: "choice",
      q: r`Trong hệ thống tưới tự động dùng IoT, bộ phận nào đo độ ẩm đất?`,
      options: [r`Máy bơm.`, r`Van điện từ.`, r`Điện thoại.`, r`Cảm biến độ ẩm đất.`],
      answer: 3,
      explain: r`Cảm biến đo và gửi số liệu; bộ điều khiển so sánh với ngưỡng; van và máy bơm thực hiện việc tưới; điện thoại để theo dõi, điều chỉnh từ xa.`,
    },
    {
      kind: "choice",
      q: r`Một vườn có 500 gốc, mỗi gốc một đầu nhỏ giọt 4 lít/giờ. Tưới 30 phút thì tổng lượng nước là`,
      options: [r`1 000 lít.`, r`2 000 lít.`, r`60 000 lít.`, r`250 lít.`],
      answer: 0,
      steps: [r`30 phút $= 0{,}5$ giờ. Mỗi gốc nhận $4 \times 0{,}5 = 2$ lít.`, r`Tổng: $500 \times 2 = 1\,000$ lít.`, r`Vậy tổng lượng nước là 1 000 lít.`],
    },
    {
      kind: "tf",
      q: r`Một nhóm thanh niên định đầu tư nhà màng trồng rau công nghệ cao.`,
      statements: [
        {
          text: r`Nhà màng giúp che mưa, chắn côn trùng và có thể trồng rau trái vụ.`,
          answer: true,
          explain: r`Đây là lợi ích chính của nhà màng, nhất là vào mùa mưa.`,
        },
        {
          text: r`Trồng trọt công nghệ cao có vốn đầu tư ban đầu thấp hơn trồng truyền thống.`,
          answer: false,
          explain: r`Nhà màng, hệ thống tưới, cảm biến, bộ điều khiển đều tốn vốn; đầu tư ban đầu cao hơn nhiều.`,
        },
        {
          text: r`Đèn LED có thể bổ sung ánh sáng cho quang hợp khi thiếu nắng.`,
          answer: true,
          explain: r`Đèn LED trồng cây phát ánh sáng có bước sóng phù hợp cho quang hợp.`,
        },
        {
          text: r`Khi đã có hệ thống tự động, người trồng không cần hiểu biết kĩ thuật.`,
          answer: false,
          explain: r`Người trồng phải biết đặt ngưỡng phù hợp với cây, đọc số liệu, xử lí sự cố thiết bị.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vào ngày nắng gắt, nhiệt độ trong nhà màng tăng quá cao. Hệ thống điều khiển nên tự động làm gì?`,
      options: [
        r`Đóng kín toàn bộ cửa nhà màng.`,
        r`Bật đèn LED chiếu thêm.`,
        r`Bật quạt thông gió, kéo lưới cắt nắng, phun sương làm mát.`,
        r`Tắt toàn bộ hệ thống tưới.`,
      ],
      answer: 2,
      explain: r`Thông gió, giảm nắng chiếu vào và phun sương đều giúp hạ nhiệt độ. Đóng kín và chiếu thêm đèn làm nóng hơn; tắt tưới làm cây thiếu nước.`,
    },
  ],
};

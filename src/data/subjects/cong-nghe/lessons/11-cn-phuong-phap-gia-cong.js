// Công nghệ 11 (Công nghiệp), chương 3: Khái quát về gia công cơ khí.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Khái quát về gia công cơ khí",
  goals: [
    r`Nêu được gia công cơ khí là gì và phân biệt được gia công không phoi với gia công có phoi.`,
    r`Kể được các phương pháp gia công chính và sản phẩm tiêu biểu của từng phương pháp.`,
    r`Tính được hệ số sử dụng vật liệu để so sánh các cách tạo phôi.`,
  ],
  blocks: [
    { type: "heading", text: "Gia công cơ khí là gì?" },
    {
      type: "text",
      text: r`Gia công cơ khí là dùng máy móc, dụng cụ tác động lên vật liệu để thay đổi hình dạng, kích thước, độ nhẵn bóng của nó, tạo ra phôi hoặc chi tiết đúng yêu cầu của bản vẽ.`,
    },
    {
      type: "key",
      title: "Hai nhóm phương pháp",
      text: r`Gia công không phoi: tạo hình mà không cắt bỏ phần vật liệu thừa thành phoi. Gồm đúc, gia công áp lực (rèn, dập, cán, kéo) và hàn. Gia công có phoi (cắt gọt): dùng dao cắt lấy đi lớp vật liệu dư dưới dạng phoi. Gồm tiện, phay, khoan, bào, mài...`,
    },
    {
      type: "table",
      table: {
        head: ["Phương pháp", "Cách làm", "Sản phẩm tiêu biểu"],
        rows: [
          ["Đúc", "Rót kim loại lỏng vào khuôn, để nguội cho đông đặc", "Thân máy, vỏ bơm, chuông, bánh đà"],
          ["Gia công áp lực", "Dùng lực làm kim loại biến dạng dẻo theo hình mong muốn", "Dao, búa rèn, vỏ nồi dập, thép thanh cán, dây kéo"],
          ["Hàn", "Nung chỗ nối đến chảy rồi để kết tinh, nối các chi tiết thành một khối", "Khung xe, kết cấu thép, đường ống, vỏ tàu"],
          ["Cắt gọt", "Dao cắt lấy đi lớp vật liệu dư thành phoi", "Trục, bánh răng, lỗ, ren, mặt phẳng chính xác"],
        ],
      },
    },
    {
      type: "text",
      text: r`Gia công không phoi thường dùng để tạo phôi hoặc làm chi tiết không cần chính xác cao, vì nó nhanh và ít phí vật liệu. Cắt gọt cho độ chính xác và độ nhẵn cao hơn nên thường dùng để hoàn thiện chi tiết. Ngoài ra còn có các phương pháp mới như cắt bằng laser, gia công bằng tia lửa điện, in 3D kim loại.`,
    },

    { type: "heading", text: "Hệ số sử dụng vật liệu" },
    {
      type: "key",
      title: "Công thức",
      text: r`Hệ số sử dụng vật liệu $K = \dfrac{m_{ct}}{m_{ph}} \times 100\%$, với $m_{ct}$ là khối lượng chi tiết hoàn chỉnh, $m_{ph}$ là khối lượng phôi. $K$ càng gần 100% thì càng ít vật liệu bị bỏ đi thành phoi.`,
    },
    {
      type: "example",
      q: r`Một bánh răng nặng 1,8 kg. Cách 1: cắt phôi từ thép thanh, phôi nặng 3,0 kg. Cách 2: rèn khuôn ra phôi gần đúng hình bánh răng, phôi nặng 2,0 kg. Tính hệ số sử dụng vật liệu của mỗi cách và lượng thép thành phoi.`,
      steps: [
        r`Cách 1: $K_1 = \dfrac{1{,}8}{3{,}0} \times 100\% = 60\%$.`,
        r`Phoi ở cách 1: $3{,}0 - 1{,}8 = 1{,}2$ kg.`,
        r`Cách 2: $K_2 = \dfrac{1{,}8}{2{,}0} \times 100\% = 90\%$.`,
        r`Phoi ở cách 2: $2{,}0 - 1{,}8 = 0{,}2$ kg.`,
        r`Kết luận: cắt từ thanh chỉ dùng 60% vật liệu (bỏ 1,2 kg), rèn khuôn dùng 90% (bỏ 0,2 kg). Khi làm hàng loạt, tạo phôi bằng rèn khuôn tiết kiệm thép hơn nhiều.`,
      ],
    },
    {
      type: "example",
      q: r`Hãy chọn phương pháp gia công chính cho: (a) nắp cống bằng gang; (b) lỗ bắt bulông trên một tấm thép; (c) khung cổng sắt ghép từ nhiều thanh thép hộp.`,
      steps: [
        r`(a) Gang giòn, không rèn được nhưng chảy loãng, dễ đúc: dùng đúc.`,
        r`(b) Tạo lỗ trên tấm thép: dùng khoan, một phương pháp cắt gọt.`,
        r`(c) Nối nhiều thanh thép thành một khung cứng: dùng hàn.`,
        r`Kết luận: (a) đúc, (b) khoan, (c) hàn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Phương pháp nào sau đây là gia công có phoi?`,
      options: [r`Đúc trong khuôn cát.`, r`Rèn tự do.`, r`Hàn hồ quang.`, r`Phay.`],
      answer: 3,
      explain: r`Phay dùng dao cắt lấy đi lớp vật liệu dư thành phoi. Đúc, rèn, hàn đều là gia công không phoi.`,
    },
    {
      kind: "choice",
      q: r`Phôi nặng 5 kg, chi tiết sau gia công nặng 4 kg. Hệ số sử dụng vật liệu là`,
      options: [r`20%.`, r`80%.`, r`125%.`, r`1 kg.`],
      answer: 1,
      steps: [r`$K = \dfrac{m_{ct}}{m_{ph}} \times 100\% = \dfrac{4}{5} \times 100\%$.`, r`$K = 80\%$. Con số 125% là do chia ngược.`],
    },
    {
      kind: "tf",
      q: r`Nhận định về các phương pháp gia công cơ khí.`,
      statements: [
        {
          text: r`Gia công áp lực dùng lực làm kim loại biến dạng dẻo theo hình dạng mong muốn.`,
          answer: true,
          explain: r`Rèn, dập, cán, kéo đều làm kim loại biến dạng dẻo dưới tác dụng của lực.`,
        },
        {
          text: r`Cắt gọt thường cho độ chính xác và độ nhẵn bề mặt thấp hơn đúc.`,
          answer: false,
          explain: r`Ngược lại: cắt gọt cho độ chính xác và độ nhẵn cao hơn, nên thường dùng để hoàn thiện chi tiết.`,
        },
        {
          text: r`Hàn dùng để nối các chi tiết thành một khối không tháo rời được.`,
          answer: true,
          explain: r`Mối hàn là kim loại đã kết tinh liền khối, muốn tách ra phải cắt.`,
        },
        {
          text: r`Gia công không phoi luôn phí vật liệu hơn gia công cắt gọt.`,
          answer: false,
          explain: r`Đúc, rèn khuôn tạo phôi gần đúng hình chi tiết nên ít phí vật liệu. Cắt gọt mới là cách biến phần dư thành phoi.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một chi tiết nặng 0,9 kg. Cách tạo phôi nào cho hệ số sử dụng vật liệu cao nhất?`,
      options: [
        r`Phôi cắt từ thanh, nặng 1,5 kg.`,
        r`Phôi rèn tự do, nặng 1,2 kg.`,
        r`Phôi dập khuôn, nặng 1,0 kg.`,
        r`Phôi cắt từ tấm, nặng 1,8 kg.`,
      ],
      answer: 2,
      steps: [
        r`$K = 0{,}9 : m_{ph} \times 100\%$. Phôi càng nhẹ thì $K$ càng cao.`,
        r`Lần lượt: $0{,}9 : 1{,}5 = 60\%$; $0{,}9 : 1{,}2 = 75\%$; $0{,}9 : 1{,}0 = 90\%$; $0{,}9 : 1{,}8 = 50\%$.`,
        r`Phôi dập khuôn cho $K = 90\%$, cao nhất.`,
      ],
    },
  ],
};

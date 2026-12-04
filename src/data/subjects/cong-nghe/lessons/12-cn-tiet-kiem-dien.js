// Công nghệ 12 (Công nghiệp), chương 4: Tiết kiệm điện năng.
// Mọi con số trong bài đã được tính lại bằng script riêng. Giá điện trong bài là giá giả định, không phải biểu giá thật.
const r = String.raw;

export default {
  title: "Tiết kiệm điện năng",
  goals: [
    r`Tính được điện năng tiêu thụ ($A = P\,t$) theo kWh và tiền điện với một giá điện cho trước.`,
    r`Đọc được nhãn năng lượng để chọn đồ dùng điện tiết kiệm.`,
    r`Đề xuất và tính được lợi ích của các biện pháp tiết kiệm điện trong gia đình.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải tiết kiệm điện?" },
    {
      type: "list",
      items: [
        r`Với gia đình: giảm tiền điện hằng tháng.`,
        r`Với đất nước: giảm áp lực cho các nhà máy và lưới điện, nhất là giờ cao điểm và mùa nắng nóng; bớt phải xây thêm nhà máy.`,
        r`Với môi trường: phần lớn điện vẫn sản xuất từ nhiên liệu hoá thạch, dùng ít điện hơn là bớt khai thác than, khí và bớt thải carbon dioxide.`,
      ],
    },
    { type: "heading", text: "Tính điện năng tiêu thụ" },
    {
      type: "key",
      title: "Điện năng",
      text: r`$A = P\,t$. Nếu $P$ tính bằng kW và $t$ bằng giờ (h) thì $A$ tính bằng kWh. $1$ kWh $= 1\,000\ \mathrm{W} \times 3\,600\ \mathrm{s} = 3{,}6 \times 10^6$ J. Trên hoá đơn, 1 kWh gọi là "1 số điện". Tiền điện = số kWh × giá điện (trong bài này giá là một con số đề bài cho).`,
    },
    {
      type: "text",
      text: r`Lưu ý đổi đơn vị: 75 W $= 0{,}075$ kW; 30 phút $= 0{,}5$ h. Thiết bị có công suất nhỏ nhưng dùng lâu (tủ lạnh, quạt, đèn) có thể tốn điện không kém thiết bị công suất lớn chỉ dùng ít phút.`,
    },
    {
      type: "example",
      q: r`Mỗi ngày nhà Bình dùng: 6 đèn LED 15 W trong 5 giờ; 2 quạt 50 W trong 8 giờ; 1 điều hoà 1 000 W trong 6 giờ; 1 tivi 100 W trong 4 giờ. Tính điện năng một ngày, một tháng (30 ngày) và tiền điện tháng, giả sử giá điện là 2 500 đồng/kWh.`,
      table: {
        head: ["Thiết bị", "Công suất", "Số lượng", "Giờ mỗi ngày"],
        rows: [
          ["Đèn LED", "15 W", "6", "5"],
          ["Quạt", "50 W", "2", "8"],
          ["Điều hoà", "1 000 W", "1", "6"],
          ["Tivi", "100 W", "1", "4"],
        ],
      },
      steps: [
        r`Đèn: $6 \times 15 \times 5 = 450$ Wh $= 0{,}45$ kWh. Quạt: $2 \times 50 \times 8 = 800$ Wh $= 0{,}8$ kWh.`,
        r`Điều hoà: $1 \times 6 = 6$ kWh. Tivi: $0{,}1 \times 4 = 0{,}4$ kWh.`,
        r`Một ngày: $0{,}45 + 0{,}8 + 6 + 0{,}4 = 7{,}65$ kWh.`,
        r`Một tháng: $7{,}65 \times 30 = 229{,}5$ kWh.`,
        r`Tiền điện: $229{,}5 \times 2\,500 = 573\,750$ đồng.`,
        r`Kết luận: 7,65 kWh mỗi ngày, 229,5 kWh mỗi tháng, khoảng 573 750 đồng. Riêng điều hoà chiếm 6 trên 7,65 kWh, nên tiết kiệm ở điều hoà là hiệu quả nhất.`,
      ],
    },
    { type: "heading", text: "Nhãn năng lượng" },
    {
      type: "text",
      text: r`Ở Việt Nam, nhiều loại đồ điện (điều hoà, tủ lạnh, máy giặt, đèn, quạt...) phải dán nhãn năng lượng. Có hai loại nhãn:`,
    },
    {
      type: "list",
      items: [
        r`Nhãn so sánh: có thang từ 1 đến 5 sao. Càng nhiều sao thì thiết bị càng tiết kiệm điện so với các thiết bị cùng loại. Nhãn còn ghi mức tiêu thụ năng lượng hoặc hiệu suất của sản phẩm.`,
        r`Nhãn xác nhận (nhãn tiết kiệm năng lượng): dán cho sản phẩm đạt mức hiệu suất năng lượng cao nhất.`,
      ],
    },
    { type: "heading", text: "Các biện pháp tiết kiệm điện" },
    {
      type: "list",
      items: [
        r`Chọn thiết bị hiệu suất cao: đèn LED thay đèn sợi đốt, đèn huỳnh quang; đồ điện có nhiều sao trên nhãn năng lượng; điều hoà, tủ lạnh loại biến tần (inverter).`,
        r`Tắt đèn, quạt, điều hoà khi ra khỏi phòng; rút phích hoặc tắt hẳn tivi, máy tính, sạc thay vì để chế độ chờ.`,
        r`Đặt điều hoà ở nhiệt độ vừa phải (khoảng 26 °C trở lên), đóng kín cửa khi chạy điều hoà, vệ sinh lưới lọc định kì.`,
        r`Tận dụng ánh sáng và gió tự nhiên; sơn tường màu sáng.`,
        r`Không mở tủ lạnh lâu, không cho thức ăn còn nóng vào tủ; giặt đủ mẻ, dùng bình nóng lạnh vừa đủ thời gian.`,
        r`Hạn chế dùng nhiều thiết bị công suất lớn cùng lúc vào giờ cao điểm.`,
      ],
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Tiết kiệm điện = dùng thiết bị hiệu suất cao (xem nhãn sao) + dùng đúng lúc, đúng mức (tắt khi không dùng, không để chế độ chờ, đặt điều hoà vừa phải). Muốn biết tiết kiệm được bao nhiêu: tính phần công suất giảm được × thời gian dùng.`,
    },
    {
      type: "example",
      q: r`Một lớp học thay 10 bóng đèn huỳnh quang 40 W bằng 10 bóng LED 18 W sáng tương đương. Đèn bật 5 giờ mỗi ngày. Trong 30 ngày, lớp tiết kiệm được bao nhiêu kWh và bao nhiêu tiền, giả sử giá điện 2 500 đồng/kWh?`,
      steps: [
        r`Công suất giảm mỗi bóng: $40 - 18 = 22$ W.`,
        r`Công suất giảm của 10 bóng: $10 \times 22 = 220$ W $= 0{,}22$ kW.`,
        r`Thời gian dùng: $5 \times 30 = 150$ h. Điện năng tiết kiệm: $0{,}22 \times 150 = 33$ kWh.`,
        r`Tiền tiết kiệm: $33 \times 2\,500 = 82\,500$ đồng.`,
        r`Kết luận: mỗi tháng tiết kiệm 33 kWh, tức 82 500 đồng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một nồi cơm điện 800 W dùng mỗi ngày 45 phút. Điện năng nồi dùng trong 30 ngày là`,
      options: [r`24 kWh.`, r`18 kWh.`, r`1 080 kWh.`, r`0,6 kWh.`],
      answer: 1,
      steps: [
        r`Đổi: 800 W $= 0{,}8$ kW; 45 phút $= 0{,}75$ h.`,
        r`Một ngày: $0{,}8 \times 0{,}75 = 0{,}6$ kWh.`,
        r`30 ngày: $0{,}6 \times 30 = 18$ kWh.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trên nhãn năng lượng so sánh, chiếc tủ lạnh nào tiết kiệm điện nhất trong các tủ cùng loại, cùng dung tích?`,
      options: [r`Tủ có nhãn 2 sao.`, r`Tủ có nhãn 3 sao.`, r`Tủ có nhãn 4 sao.`, r`Tủ có nhãn 5 sao.`],
      answer: 3,
      explain: r`Trên nhãn so sánh, càng nhiều sao thì thiết bị càng tiết kiệm điện. 5 sao là mức cao nhất của thang.`,
    },
    {
      kind: "choice",
      q: r`Một gia đình dùng 250 kWh trong tháng. Giả sử giá điện là 2 400 đồng/kWh, tiền điện tháng đó là`,
      options: [r`600 000 đồng.`, r`60 000 đồng.`, r`9 600 đồng.`, r`6 000 000 đồng.`],
      answer: 0,
      steps: [r`Tiền điện = số kWh × giá điện.`, r`$250 \times 2\,400 = 600\,000$ đồng.`, r`Vậy tiền điện là 600 000 đồng.`],
    },
    {
      kind: "tf",
      q: r`Một chiếc điều hoà 1 200 W chạy 8 giờ mỗi ngày. Giả sử giá điện là 2 500 đồng/kWh, mỗi tháng tính 30 ngày.`,
      statements: [
        {
          text: r`Điện năng điều hoà dùng mỗi ngày là 9,6 kWh.`,
          answer: true,
          steps: [r`$A = 1{,}2 \times 8 = 9{,}6$ kWh. Phát biểu đúng.`],
        },
        {
          text: r`Tiền điện của riêng điều hoà trong một tháng là 72 000 đồng.`,
          answer: false,
          steps: [
            r`Một tháng: $9{,}6 \times 30 = 288$ kWh.`,
            r`Tiền: $288 \times 2\,500 = 720\,000$ đồng.`,
            r`Con số 72 000 đồng sai 10 lần. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu giảm thời gian chạy xuống còn 6 giờ mỗi ngày thì mỗi tháng tiết kiệm được 180 000 đồng.`,
          answer: true,
          steps: [
            r`Giảm 2 giờ mỗi ngày: $1{,}2 \times 2 = 2{,}4$ kWh mỗi ngày.`,
            r`Một tháng: $2{,}4 \times 30 = 72$ kWh.`,
            r`Tiền tiết kiệm: $72 \times 2\,500 = 180\,000$ đồng. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Đặt nhiệt độ điều hoà càng thấp thì càng tiết kiệm điện.`,
          answer: false,
          explain: r`Nhiệt độ đặt càng thấp, máy càng phải chạy mạnh và lâu để làm lạnh, nên càng tốn điện. Nên đặt khoảng 26 °C trở lên.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Việc làm nào sau đây giúp tiết kiệm điện?`,
      options: [
        r`Để tivi ở chế độ chờ suốt đêm.`,
        r`Cho nồi canh còn nóng vào tủ lạnh ngay.`,
        r`Tắt điều hoà và đèn khi ra khỏi phòng.`,
        r`Mở cửa sổ khi điều hoà đang chạy.`,
      ],
      answer: 2,
      explain: r`Tắt thiết bị khi không dùng là cách tiết kiệm đơn giản nhất. Chế độ chờ vẫn tốn điện; đồ nóng làm tủ lạnh chạy nhiều; mở cửa làm điều hoà phải chạy mạnh hơn.`,
    },
  ],
};

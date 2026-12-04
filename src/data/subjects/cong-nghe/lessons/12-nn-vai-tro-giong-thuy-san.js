// Công nghệ 12 (Nông nghiệp), chương 6: Vai trò của giống trong nuôi thuỷ sản.
const r = String.raw;

export default {
  title: "Vai trò của giống trong nuôi thuỷ sản",
  goals: [
    r`Trình bày được vai trò của giống đối với năng suất, chất lượng và hiệu quả nuôi thuỷ sản.`,
    r`Nêu được các dấu hiệu của con giống tốt và lí do phải mua giống có nguồn gốc rõ ràng.`,
    r`Tính được sự chênh lệch sản lượng, doanh thu giữa hai lô giống khác nhau.`,
  ],
  blocks: [
    { type: "heading", text: "Giống là yếu tố đầu tiên" },
    {
      type: "text",
      text: r`Một vụ nuôi thành công cần ba thứ: giống tốt, thức ăn tốt và môi trường tốt. Trong đó giống đứng đầu, vì nếu con giống đã yếu, mang bệnh hay chậm lớn thì thức ăn và chăm sóc tốt đến đâu cũng khó bù lại. Ông cha ta có câu "nhất giống, nhì phân", và câu này cũng đúng với nghề nuôi thuỷ sản.`,
    },

    { type: "heading", text: "Vai trò của giống" },
    {
      type: "list",
      items: [
        r`Quyết định năng suất: giống tốt lớn nhanh, tỉ lệ sống cao, nên cùng một ao cho sản lượng cao hơn và rút ngắn thời gian nuôi.`,
        r`Giảm chi phí: giống tốt có hệ số chuyển hoá thức ăn (FCR) thấp, tức cần ít thức ăn hơn để tăng 1 kg; giống sạch bệnh giảm tiền thuốc và rủi ro mất trắng.`,
        r`Quyết định chất lượng sản phẩm: màu sắc, tỉ lệ thịt (phần ăn được), mùi vị, kích cỡ đồng đều, đáp ứng yêu cầu của thị trường và nhà máy chế biến.`,
        r`Giúp chủ động sản xuất: nhờ sản xuất giống nhân tạo, người nuôi có giống đúng lúc cần, không phụ thuộc mùa vụ tự nhiên.`,
        r`Bảo vệ nguồn lợi tự nhiên: có giống nhân tạo thì không phải vớt, bắt giống ngoài sông, biển, giúp đàn cá, tôm tự nhiên phục hồi.`,
        r`Mở rộng đối tượng nuôi: khi cho đẻ nhân tạo được một loài, loài đó mới nuôi được ở quy mô lớn. Ví dụ trước đây cá tra giống chủ yếu được vớt trên sông, nay hầu hết là giống sản xuất nhân tạo.`,
      ],
    },
    {
      type: "key",
      title: "Giống tốt mang lại gì?",
      text: r`Lớn nhanh, tỉ lệ sống cao, ít bệnh, tốn ít thức ăn, sản phẩm đẹp và đồng đều. Tất cả cộng lại thành lợi nhuận cao hơn và rủi ro thấp hơn.`,
    },

    { type: "heading", text: "Nhận biết con giống tốt" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Giống tốt", "Giống kém"],
        rows: [
          ["Nguồn gốc", "Mua ở cơ sở uy tín, có giấy kiểm dịch", "Không rõ nguồn gốc, không kiểm dịch"],
          ["Kích cỡ", "Đồng đều", "Lớn bé lẫn lộn"],
          ["Hình dạng", "Cân đối, đủ vây, vỏ, râu, không xây xát", "Dị hình, cong thân, cụt râu, mất vây"],
          ["Hoạt động", "Bơi nhanh, phản xạ tốt, bám thành, ngược dòng", "Bơi lờ đờ, nổi đầu, tách đàn"],
          ["Màu sắc", "Tươi sáng, đúng màu của loài", "Nhợt nhạt, có đốm lạ"],
        ],
      },
    },
    {
      type: "text",
      text: r`Giống được sinh ra từ đàn bố mẹ cận huyết (họ hàng gần giao phối với nhau qua nhiều thế hệ) thường bị thoái hoá: chậm lớn, dị hình nhiều, sức đề kháng kém. Vì vậy các cơ sở sản xuất giống phải thay mới, bổ sung đàn bố mẹ và chọn lọc chúng qua nhiều thế hệ. Một ví dụ quen thuộc là cá rô phi dòng GIFT, được chọn lọc qua nhiều thế hệ để lớn nhanh hơn các dòng cũ.`,
    },

    {
      type: "example",
      q: r`Một hộ thả 10 000 cá rô phi giống vào mỗi ao trong hai ao giống nhau. Ao 1 dùng giống trôi nổi: tỉ lệ sống 70%, cá thu nặng trung bình 0,5 kg. Ao 2 dùng giống chọn lọc: tỉ lệ sống 85%, cá thu nặng trung bình 0,6 kg. Giá bán 30 000 đồng/kg. Tính sản lượng mỗi ao và chênh lệch doanh thu.`,
      steps: [
        r`Ao 1: số cá thu $10\,000 \times 70\% = 7\,000$ con, sản lượng $7\,000 \times 0{,}5 = 3\,500$ kg.`,
        r`Ao 2: số cá thu $10\,000 \times 85\% = 8\,500$ con, sản lượng $8\,500 \times 0{,}6 = 5\,100$ kg.`,
        r`Chênh lệch sản lượng: $5\,100 - 3\,500 = 1\,600$ kg.`,
        r`Chênh lệch doanh thu: $1\,600 \times 30\,000 = 48\,000\,000$ đồng, tức 48 triệu đồng.`,
        r`Kết luận: ao dùng giống chọn lọc thu hơn 1 600 kg và hơn 48 triệu đồng doanh thu, dù cùng số con giống thả.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Vì sao sản xuất được giống nhân tạo giúp bảo vệ nguồn lợi thuỷ sản tự nhiên?`,
      options: [
        r`Vì giống nhân tạo được thả hết ra sông, biển.`,
        r`Vì giống nhân tạo không cần thức ăn.`,
        r`Vì người nuôi không phải vớt, bắt con giống ngoài tự nhiên nữa.`,
        r`Vì giống nhân tạo ăn hết các loài cá tạp.`,
      ],
      answer: 2,
      explain: r`Khi có đủ giống từ trại sản xuất, người nuôi không cần vớt cá bột, bắt tôm giống ngoài sông, biển. Đàn tự nhiên được để lại sinh sản và phục hồi.`,
    },
    {
      kind: "choice",
      q: r`Dấu hiệu nào sau đây cho thấy một lô tôm giống kém chất lượng?`,
      options: [
        r`Tôm đều cỡ, bơi ngược dòng khi khuấy nước.`,
        r`Tôm có giấy kiểm dịch của cơ sở sản xuất.`,
        r`Tôm có ruột đầy thức ăn, râu thẳng.`,
        r`Tôm lớn bé lẫn lộn, nhiều con cụt râu, bơi lờ đờ.`,
      ],
      answer: 3,
      explain: r`Kích cỡ không đều, dị tật và bơi yếu là dấu hiệu giống kém hoặc đang bệnh. Ba phương án còn lại đều là dấu hiệu của giống tốt.`,
    },
    {
      kind: "choice",
      q: r`Đàn cá bố mẹ cận huyết qua nhiều thế hệ thường cho con giống`,
      options: [
        r`chậm lớn, nhiều con dị hình, sức đề kháng kém.`,
        r`lớn nhanh hơn và kháng mọi loại bệnh.`,
        r`toàn con đực.`,
        r`không cần cho ăn trong tháng đầu.`,
      ],
      answer: 0,
      explain: r`Cận huyết làm lộ ra các gene xấu, giống bị thoái hoá. Vì vậy trại giống phải thay mới và chọn lọc đàn bố mẹ.`,
    },
    {
      kind: "tf",
      q: r`Hai ao nuôi tôm, mỗi ao thả 100 000 con giống. Ao A dùng giống không rõ nguồn gốc: tỉ lệ sống 50%, cỡ thu 60 con/kg. Ao B dùng giống đã kiểm dịch: tỉ lệ sống 75%, cỡ thu 50 con/kg.`,
      statements: [
        {
          text: r`Ao B thu được 75 000 con tôm.`,
          answer: true,
          steps: [r`Số tôm thu ở ao B: $100\,000 \times 75\% = 75\,000$ con.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Mỗi con tôm ở ao A nặng trung bình 20 g.`,
          answer: false,
          steps: [
            r`Cỡ 60 con/kg nghĩa là mỗi con nặng $1\,000 : 60 \approx 16{,}7$ g.`,
            r`20 g/con là cỡ 50 con/kg của ao B. Phát biểu sai.`,
          ],
        },
        {
          text: r`Sản lượng ao B là 1 500 kg.`,
          answer: true,
          steps: [r`Sản lượng ao B: $75\,000 : 50 = 1\,500$ kg.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Sản lượng ao B gấp hơn 2 lần sản lượng ao A.`,
          answer: false,
          steps: [
            r`Ao A thu $100\,000 \times 50\% = 50\,000$ con, sản lượng $50\,000 : 60 \approx 833{,}3$ kg.`,
            r`Tỉ số: $1\,500 : 833{,}3 \approx 1{,}8$.`,
            r`Ao B gấp khoảng 1,8 lần, chưa tới 2 lần. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Giống có hệ số chuyển hoá thức ăn (FCR) thấp mang lại lợi ích trực tiếp nào?`,
      options: [
        r`Tôm, cá không cần thay nước.`,
        r`Cần ít thức ăn hơn để tăng cùng một khối lượng, nên giảm chi phí.`,
        r`Không cần kiểm dịch con giống.`,
        r`Tôm, cá chịu được nhiệt độ thấp hơn.`,
      ],
      answer: 1,
      explain: r`FCR là lượng thức ăn cần để tăng 1 kg. FCR càng thấp thì càng tốn ít thức ăn, mà thức ăn là khoản chi phí lớn nhất khi nuôi.`,
    },
  ],
};

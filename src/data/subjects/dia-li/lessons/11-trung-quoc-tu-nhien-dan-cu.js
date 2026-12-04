// Địa lí 11: Trung Quốc, vị trí địa lí, điều kiện tự nhiên và dân cư.
export default {
  title: "Trung Quốc: vị trí địa lí, tự nhiên và dân cư",
  goals: [
    "Trình bày được vị trí địa lí, phạm vi lãnh thổ của Trung Quốc và ý nghĩa đối với phát triển kinh tế.",
    "So sánh được đặc điểm tự nhiên của miền Đông và miền Tây (ranh giới gần kinh tuyến 105°Đ).",
    "Nêu được đặc điểm dân cư, xã hội và giải thích được sự phân bố dân cư.",
    "Tính được mật độ dân số, tỉ lệ dân thành thị từ bảng số liệu.",
  ],
  blocks: [
    { type: "heading", text: "Vị trí địa lí và lãnh thổ" },
    {
      type: "list",
      items: [
        "Trung Quốc nằm ở phía đông châu Á, diện tích khoảng 9,6 triệu km², thuộc nhóm nước lớn nhất thế giới.",
        "Phía đông giáp biển (Hoàng Hải, biển Hoa Đông, Biển Đông), mở ra Thái Bình Dương. Phía bắc, tây và nam giáp nhiều quốc gia, trong đó có Việt Nam.",
        "Biên giới trên đất liền rất dài, chủ yếu là núi cao và hoang mạc.",
      ],
    },
    {
      type: "key",
      title: "Ý nghĩa của vị trí",
      text: "Đường bờ biển dài và gần các nền kinh tế năng động châu Á - Thái Bình Dương giúp Trung Quốc dễ giao lưu, buôn bán bằng đường biển. Biên giới dài với nhiều nước vừa mở rộng hợp tác, vừa đặt ra nhiệm vụ bảo vệ chủ quyền.",
    },
    { type: "heading", text: "Điều kiện tự nhiên: miền Đông và miền Tây" },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Miền Đông", "Miền Tây"],
        rows: [
          ["Địa hình", "Đồng bằng châu thổ rộng lớn (Đông Bắc, Hoa Bắc, Hoa Trung, Hoa Nam) xen đồi thấp", "Núi cao (Hi-ma-lay-a, Thiên Sơn, Côn Luân), sơn nguyên Tây Tạng, các bồn địa"],
          ["Khí hậu", "Gió mùa: phía bắc ôn đới, phía nam cận nhiệt; mưa khá nhiều", "Ôn đới lục địa khắc nghiệt, khô hạn; nhiều hoang mạc (Tác-la-ma-can, Gô-bi)"],
          ["Sông", "Hạ lưu các sông lớn: Trường Giang, Hoàng Hà, Tây Giang; nhiều phù sa, giá trị giao thông, thuỷ lợi", "Nơi bắt nguồn của nhiều sông lớn; nhiều thác ghềnh, giàu thuỷ năng"],
          ["Khoáng sản", "Nhiều loại: than, sắt, dầu mỏ, kim loại màu", "Dầu mỏ, khí tự nhiên, than, kim loại màu, tập trung ở các bồn địa và vùng núi"],
          ["Tài nguyên khác", "Đất phù sa màu mỡ, thuận lợi cho trồng trọt", "Rừng, đồng cỏ cho chăn nuôi"],
        ],
      },
    },
    {
      type: "key",
      title: "Khó khăn của tự nhiên",
      text: "Miền Tây khô hạn, địa hình hiểm trở, khó khai thác. Miền Đông hay bị lũ lụt (nhất là trên các sông lớn), bão, hạn hán; phía bắc có bão cát.",
    },
    { type: "heading", text: "Dân cư và xã hội" },
    {
      type: "list",
      items: [
        "Số dân khoảng 1,4 tỉ người (số liệu làm tròn), thuộc nhóm đông nhất thế giới.",
        "Trung Quốc từng thực hiện chính sách mỗi gia đình chỉ có một con trong nhiều năm. Nay tỉ suất sinh thấp, dân số bắt đầu giảm và già hoá nhanh; nhà nước đã cho phép, khuyến khích sinh thêm con.",
        "Mất cân bằng giới tính khi sinh: số bé trai nhiều hơn bé gái.",
        "Có 56 dân tộc, người Hán chiếm hơn 90% dân số.",
        "Dân cư tập trung ở miền Đông, nhất là các đồng bằng và ven biển; miền Tây rất thưa dân.",
        "Đô thị hoá nhanh, tỉ lệ dân thành thị đã vượt quá một nửa dân số. Các đô thị lớn: Thượng Hải, Bắc Kinh, Quảng Châu, Thâm Quyến...",
        "Chú trọng giáo dục; có nền văn minh lâu đời với nhiều phát minh và công trình nổi tiếng.",
      ],
    },
    {
      type: "example",
      q: "Cho bảng số liệu về hai miền của một quốc gia (số liệu giả định). Tính mật độ dân số mỗi miền (làm tròn đến hàng đơn vị) và so sánh.",
      table: {
        head: ["Miền", "Diện tích (triệu km²)", "Số dân (triệu người)"],
        rows: [
          ["Miền Đông", "4,0", "1 260"],
          ["Miền Tây", "5,6", "150"],
        ],
      },
      steps: [
        "Mật độ dân số = số dân : diện tích. Cả hai đều tính bằng triệu nên chia thẳng.",
        "Miền Đông: 1 260 : 4,0 = 315 người/km².",
        "Miền Tây: 150 : 5,6 ≈ 26,8, làm tròn được 27 người/km².",
        "So sánh: 315 : 26,8 ≈ 11,8. Miền Đông đông đúc gấp gần 12 lần miền Tây.",
        "Lí do: miền Đông có đồng bằng, khí hậu gió mùa, nước dồi dào và kinh tế phát triển; miền Tây núi cao, khô hạn.",
      ],
    },
    {
      type: "example",
      q: "Chính sách dân số \"mỗi gia đình một con\" để lại những hệ quả gì cho Trung Quốc?",
      steps: [
        "Tích cực: giảm nhanh tốc độ tăng dân số, giảm sức ép lên việc làm, giáo dục, y tế trong thời gian dài.",
        "Tiêu cực 1: dân số già hoá nhanh, nguy cơ thiếu lao động trong tương lai.",
        "Tiêu cực 2: mất cân bằng giới tính, nam nhiều hơn nữ.",
        "Kết luận: Trung Quốc đã thay đổi chính sách, cho phép và khuyến khích các gia đình sinh thêm con.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Ranh giới quy ước giữa miền Đông và miền Tây Trung Quốc là kinh tuyến",
      options: ["95°Đ", "100°Đ", "105°Đ", "110°Đ"],
      answer: 2,
      explain: "Kinh tuyến 105°Đ được dùng làm ranh giới quy ước giữa miền Đông và miền Tây.",
    },
    {
      kind: "choice",
      q: "Dân tộc chiếm hơn 90% dân số Trung Quốc là",
      options: ["Choang", "Hán", "Hồi", "Mông Cổ"],
      answer: 1,
      explain: "Người Hán chiếm hơn 90% dân số; các dân tộc ít người sống chủ yếu ở vùng núi, biên giới phía tây và tây nam.",
    },
    {
      kind: "choice",
      q: "Đặc điểm khí hậu của miền Tây Trung Quốc là",
      options: ["ôn đới lục địa khắc nghiệt, khô hạn", "nhiệt đới ẩm gió mùa", "cận nhiệt gió mùa, mưa nhiều", "xích đạo nóng ẩm quanh năm"],
      answer: 0,
      explain: "Miền Tây nằm sâu trong lục địa, nhiều núi cao chắn gió ẩm nên khí hậu khô hạn, khắc nghiệt, nhiều hoang mạc.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về tự nhiên và dân cư Trung Quốc.",
      statements: [
        { text: "Các đồng bằng châu thổ lớn của Trung Quốc nằm ở miền Đông.", answer: true, explain: "Đồng bằng Đông Bắc, Hoa Bắc, Hoa Trung, Hoa Nam đều ở miền Đông." },
        { text: "Miền Tây là nơi bắt nguồn của nhiều sông lớn như Trường Giang, Hoàng Hà.", answer: true, explain: "Các sông lớn bắt nguồn từ vùng núi, sơn nguyên phía tây rồi chảy về phía đông ra biển." },
        { text: "Dân cư Trung Quốc phân bố đều giữa hai miền Đông và Tây.", answer: false, explain: "Dân cư tập trung rất đông ở miền Đông; miền Tây thưa thớt." },
        { text: "Dân số Trung Quốc đang trẻ hoá do tỉ suất sinh tăng nhanh.", answer: false, explain: "Tỉ suất sinh thấp, dân số Trung Quốc đang già hoá nhanh." },
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có 1 400 triệu dân, trong đó 924 triệu người sống ở thành thị (số liệu giả định). Tỉ lệ dân thành thị là bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)",
      answer: "66",
      steps: [
        "Tỉ lệ dân thành thị = dân thành thị : tổng số dân × 100.",
        "924 : 1 400 = 0,66.",
        "0,66 × 100 = 66.",
        "Đáp số: 66%.",
      ],
    },
  ],
};

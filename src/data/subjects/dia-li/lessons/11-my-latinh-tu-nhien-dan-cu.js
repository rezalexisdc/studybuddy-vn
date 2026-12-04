// Địa lí 11, chương 2: Khu vực Mỹ La-tinh: tự nhiên, dân cư và xã hội. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Mỹ La-tinh: tự nhiên, dân cư và xã hội",
  goals: [
    "Trình bày được vị trí địa lí, phạm vi lãnh thổ của Mỹ La-tinh.",
    "Phân tích được đặc điểm tự nhiên, tài nguyên và ảnh hưởng đến phát triển kinh tế - xã hội.",
    "Trình bày được đặc điểm dân cư, đô thị hoá và các vấn đề xã hội; tính được mật độ dân số, tỉ lệ dân thành thị.",
  ],
  blocks: [
    { type: "heading", text: "Vị trí và phạm vi" },
    {
      type: "list",
      items: [
        "Mỹ La-tinh gồm Mê-hi-cô, vùng eo đất Trung Mỹ, các đảo trong biển Ca-ri-bê và toàn bộ Nam Mỹ.",
        "Lãnh thổ trải dài từ biên giới phía bắc Mê-hi-cô (giáp Hoa Kỳ) xuống tận quần đảo Đất Lửa ở phía nam; phía đông là Đại Tây Dương, phía tây là Thái Bình Dương.",
        "Phần lớn lãnh thổ nằm trong vùng nhiệt đới. Vị trí thuận lợi để giao lưu với Bắc Mỹ, châu Âu và châu Á.",
        "Gọi là Mỹ La-tinh vì phần lớn các nước từng là thuộc địa của Tây Ban Nha và Bồ Đào Nha, dùng ngôn ngữ gốc La-tinh.",
      ],
    },
    { type: "heading", text: "Đặc điểm tự nhiên" },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Đặc điểm chính"],
        rows: [
          ["Địa hình", "Phía tây là dãy An-đét cao, đồ sộ; ở giữa là các đồng bằng rộng: A-ma-dôn (rộng nhất), La Pla-ta, Ô-ri-nô-cô; phía đông là các sơn nguyên (Bra-xin, Guy-a-na); phía bắc có sơn nguyên Mê-hi-cô"],
          ["Khí hậu", "Chủ yếu là xích đạo và nhiệt đới, nóng ẩm; phía nam có khí hậu ôn đới; trên núi cao khí hậu thay đổi theo độ cao"],
          ["Sông ngòi", "Nhiều sông lớn: A-ma-dôn (lưu lượng lớn nhất thế giới), Pa-ra-na, Ô-ri-nô-cô; giàu thuỷ năng"],
          ["Rừng, đất", "Rừng rậm nhiệt đới A-ma-dôn rộng nhất thế giới; đất tốt, đồng cỏ rộng thuận lợi chăn nuôi"],
          ["Khoáng sản", "Giàu và đa dạng: dầu mỏ, khí đốt, đồng, sắt, bạc, bô-xít, vàng..."],
        ],
      },
    },
    {
      type: "key",
      title: "Thuận lợi và khó khăn của tự nhiên",
      text: "Thuận lợi: khoáng sản giàu để phát triển công nghiệp; đất, khí hậu hợp với cây công nghiệp, cây ăn quả nhiệt đới và chăn nuôi; rừng, sông lớn. Khó khăn: động đất, núi lửa ở vùng An-đét; bão, lũ lụt, hạn hán; rừng A-ma-dôn bị chặt phá gây suy thoái môi trường.",
    },
    { type: "heading", text: "Dân cư và xã hội" },
    {
      type: "list",
      items: [
        "Thành phần dân cư đa dạng: người bản địa (người Anh-điêng), người gốc Âu, người gốc Phi và rất nhiều người lai. Ngôn ngữ chủ yếu là tiếng Tây Ban Nha và tiếng Bồ Đào Nha.",
        "Dân số tăng chậm lại, cơ cấu dân số đang già đi nhưng vẫn còn trẻ hơn châu Âu.",
        "Dân cư phân bố không đều: tập trung ở ven biển, cao nguyên khí hậu mát; vùng A-ma-dôn rất thưa dân.",
        "Tỉ lệ dân thành thị rất cao, khoảng 80% (số liệu làm tròn), có nhiều siêu đô thị.",
      ],
    },
    {
      type: "key",
      title: "Đô thị hoá tự phát",
      text: "Ở Mỹ La-tinh, dân nông thôn nghèo đổ ra thành phố quá nhanh, trong khi công nghiệp phát triển chưa kịp. Hậu quả: nhiều khu nhà ổ chuột, thất nghiệp, tội phạm, ô nhiễm. Cùng với chênh lệch giàu nghèo rất lớn, đây là vấn đề xã hội nổi bật của khu vực.",
    },
    {
      type: "example",
      q: "Dựa vào bảng số liệu (số liệu giả định), tính mật độ dân số của ba nước Mỹ La-tinh và nhận xét.",
      table: {
        head: ["Nước", "Số dân (triệu người)", "Diện tích (nghìn km²)"],
        rows: [
          ["A", "52,5", "1 050"],
          ["B", "18", "750"],
          ["C", "216", "8 640"],
        ],
      },
      steps: [
        "Mật độ dân số = số dân : diện tích. Triệu người chia nghìn km² thì nhân kết quả với 1 000 để ra người/km².",
        "Nước A: 52,5 : 1 050 = 0,05; nhân 1 000 được 50 người/km².",
        "Nước B: 18 : 750 = 0,024; nhân 1 000 được 24 người/km².",
        "Nước C: 216 : 8 640 = 0,025; nhân 1 000 được 25 người/km².",
        "Nhận xét: nước C đông dân nhất nhưng mật độ thấp vì lãnh thổ rất rộng. Mật độ dân số chung của khu vực khá thấp.",
      ],
    },
    {
      type: "example",
      q: "Vì sao tỉ lệ dân thành thị ở Mỹ La-tinh rất cao nhưng đời sống nhiều người dân đô thị vẫn khó khăn?",
      steps: [
        "Ở nông thôn, phần lớn đất đai thuộc về một số ít chủ đồn điền; nông dân không có ruộng, rất nghèo.",
        "Họ kéo ra thành phố tìm việc, làm dân thành thị tăng rất nhanh.",
        "Công nghiệp và dịch vụ phát triển chưa đủ để tạo việc làm cho họ.",
        "Kết quả là thất nghiệp, nhà ổ chuột, thiếu điện nước, trường học, y tế.",
        "Kết luận: đây là đô thị hoá tự phát, tốc độ đô thị hoá vượt xa tốc độ công nghiệp hoá.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đồng bằng rộng lớn nhất ở Mỹ La-tinh là đồng bằng",
      options: ["Ô-ri-nô-cô", "La Pla-ta", "A-ma-dôn", "Mi-xi-xi-pi"],
      answer: 2,
      explain: "Đồng bằng A-ma-dôn rộng nhất khu vực, có rừng rậm nhiệt đới lớn nhất thế giới. Mi-xi-xi-pi ở Bắc Mỹ (Hoa Kỳ).",
    },
    {
      kind: "choice",
      q: "Dãy núi trẻ, cao và đồ sộ chạy dọc phía tây Mỹ La-tinh là",
      options: ["An-đét", "An-pơ", "A-pa-lát", "Hi-ma-lay-a"],
      answer: 0,
      explain: "Dãy An-đét chạy dọc bờ tây Nam Mỹ. An-pơ ở châu Âu, A-pa-lát ở Bắc Mỹ, Hi-ma-lay-a ở châu Á.",
    },
    {
      kind: "choice",
      q: "Hậu quả rõ nhất của đô thị hoá tự phát ở Mỹ La-tinh là",
      options: [
        "thiếu lao động ở thành phố",
        "hình thành nhiều khu nhà ổ chuột quanh các đô thị lớn",
        "dân số nông thôn tăng nhanh",
        "công nghiệp phát triển vượt xa đô thị hoá",
      ],
      answer: 1,
      explain: "Dân nghèo kéo ra thành phố quá nhanh, không có việc làm và nhà ở, nên hình thành nhiều khu ổ chuột.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về tự nhiên và dân cư Mỹ La-tinh.",
      statements: [
        { text: "Tỉ lệ dân thành thị của Mỹ La-tinh thuộc loại cao trên thế giới.", answer: true, explain: "Khoảng 80% dân số sống ở đô thị (số liệu làm tròn)." },
        { text: "Mỹ La-tinh nghèo khoáng sản nên công nghiệp khai khoáng kém phát triển.", answer: false, explain: "Khu vực rất giàu khoáng sản như dầu mỏ, đồng, sắt, bạc; khai khoáng là ngành quan trọng." },
        { text: "Ngôn ngữ chính ở phần lớn các nước là tiếng Tây Ban Nha và tiếng Bồ Đào Nha.", answer: true, explain: "Phần lớn các nước từng là thuộc địa của Tây Ban Nha; Bra-xin dùng tiếng Bồ Đào Nha." },
        { text: "Vùng đồng bằng A-ma-dôn là nơi dân cư tập trung đông đúc nhất khu vực.", answer: false, explain: "Vùng A-ma-dôn rừng rậm, nóng ẩm, rất thưa dân. Dân tập trung ở ven biển và các cao nguyên." },
      ],
    },
    {
      kind: "short",
      q: "Một nước Mỹ La-tinh có số dân 33 triệu người, diện tích 1 285 nghìn km² (số liệu giả định). Mật độ dân số là bao nhiêu người/km²? (Làm tròn đến một chữ số thập phân.)",
      answer: "25,7",
      steps: ["Đổi: 33 triệu người = 33 000 000 người; 1 285 nghìn km² = 1 285 000 km².", "Mật độ = 33 000 000 : 1 285 000 ≈ 25,68.", "Làm tròn đến một chữ số thập phân: 25,7 người/km²."],
    },
    {
      kind: "short",
      q: "Một nước có 210 triệu dân, trong đó 171 triệu người sống ở thành thị (số liệu giả định). Tỉ lệ dân thành thị là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "81,4",
      steps: ["Tỉ lệ dân thành thị = dân thành thị : tổng số dân × 100.", "171 : 210 × 100 ≈ 81,43.", "Làm tròn: 81,4%."],
    },
  ],
};

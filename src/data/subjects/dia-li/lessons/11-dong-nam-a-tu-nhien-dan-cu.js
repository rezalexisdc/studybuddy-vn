// Địa lí 11, chương 4: Đông Nam Á: tự nhiên, dân cư và xã hội. Bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Đông Nam Á: tự nhiên, dân cư và xã hội",
  goals: [
    "Trình bày được vị trí địa lí, phạm vi lãnh thổ của Đông Nam Á.",
    "Phân biệt được đặc điểm tự nhiên của Đông Nam Á lục địa và Đông Nam Á biển đảo; nêu được thuận lợi, khó khăn.",
    "Trình bày được đặc điểm dân cư, xã hội; tính được mật độ dân số, cơ cấu dân số theo tuổi.",
  ],
  blocks: [
    { type: "heading", text: "Vị trí và phạm vi" },
    {
      type: "list",
      items: [
        "Đông Nam Á nằm ở phía đông nam châu Á, giữa Trung Quốc, Ấn Độ và Ô-xtrây-li-a; tiếp giáp Thái Bình Dương và Ấn Độ Dương.",
        "Diện tích khoảng 4,5 triệu km² (số liệu làm tròn), gồm 11 quốc gia, chia thành hai bộ phận.",
        "Đông Nam Á lục địa: Việt Nam, Lào, Cam-pu-chia, Thái Lan, Mi-an-ma.",
        "Đông Nam Á biển đảo: In-đô-nê-xi-a, Phi-líp-pin, Ma-lai-xi-a, Xin-ga-po, Bru-nây, Đông Ti-mo. (Ma-lai-xi-a có một phần trên bán đảo Mã Lai và một phần trên đảo Ca-li-man-tan.)",
        "Nằm trên đường hàng hải quốc tế nối Thái Bình Dương với Ấn Độ Dương (eo biển Ma-lắc-ca), là nơi giao thoa của nhiều nền văn hoá lớn.",
      ],
    },
    {
      type: "key",
      title: "Nước duy nhất không giáp biển",
      text: "Trong 11 nước Đông Nam Á, chỉ có Lào không giáp biển. In-đô-nê-xi-a là quốc gia quần đảo lớn nhất thế giới, có hàng chục nghìn đảo.",
    },
    { type: "heading", text: "Đặc điểm tự nhiên" },
    {
      type: "table",
      table: {
        head: ["Thành phần", "Đông Nam Á lục địa", "Đông Nam Á biển đảo"],
        rows: [
          ["Địa hình", "Núi chạy theo hướng bắc - nam hoặc tây bắc - đông nam, xen giữa là các thung lũng; đồng bằng phù sa ven biển và hạ lưu sông", "Nhiều đảo, ít đồng bằng; nhiều núi lửa, thường có động đất"],
          ["Khí hậu", "Nhiệt đới gió mùa; phía bắc Mi-an-ma, Việt Nam có mùa đông lạnh", "Chủ yếu là xích đạo và nhiệt đới gió mùa, nóng ẩm quanh năm"],
          ["Sông ngòi", "Nhiều sông lớn: Mê Công, Mê Nam, I-ra-oa-đi, sông Hồng", "Sông ngắn, dốc"],
          ["Đất, khoáng sản", "Đất phù sa màu mỡ; than, sắt, thiếc, dầu khí", "Đất đỏ ba-dan, đất phù sa núi lửa; dầu mỏ, khí đốt, thiếc, đồng"],
        ],
      },
    },
    {
      type: "key",
      title: "Thuận lợi và khó khăn",
      text: "Thuận lợi: khí hậu nóng ẩm, đất phù sa giúp phát triển nông nghiệp nhiệt đới (lúa gạo, cây công nghiệp); rừng và biển giàu tài nguyên; khoáng sản đa dạng. Khó khăn: động đất, núi lửa, sóng thần (vùng biển đảo); bão, lũ lụt, hạn hán; rừng đang bị thu hẹp.",
    },
    { type: "heading", text: "Dân cư và xã hội" },
    {
      type: "list",
      items: [
        "Dân số đông, gần 700 triệu người (số liệu làm tròn); mật độ dân số cao. In-đô-nê-xi-a đông dân nhất khu vực.",
        "Cơ cấu dân số trẻ ở nhiều nước, nguồn lao động dồi dào; một số nước như Xin-ga-po, Thái Lan đã già hoá dân số.",
        "Dân cư tập trung ở đồng bằng châu thổ, ven biển; vùng núi thưa dân.",
        "Nhiều dân tộc; một số dân tộc phân bố ở nhiều nước. Có nhiều tôn giáo: Phật giáo, Hồi giáo, Thiên Chúa giáo... In-đô-nê-xi-a là nước có số người theo Hồi giáo đông nhất thế giới; Phi-líp-pin phần lớn theo Thiên Chúa giáo.",
        "Các nước có nhiều nét tương đồng về văn hoá, phong tục (văn minh lúa nước), thuận lợi cho hợp tác.",
      ],
    },
    {
      type: "example",
      q: "Dựa vào bảng số liệu (số liệu giả định), tính mật độ dân số của ba nước Đông Nam Á.",
      table: {
        head: ["Nước", "Số dân (triệu người)", "Diện tích (nghìn km²)"],
        rows: [
          ["A", "99", "330"],
          ["B", "7,2", "240"],
          ["C", "5,4", "0,72"],
        ],
      },
      steps: [
        "Mật độ = số dân : diện tích. Triệu người chia nghìn km², nhân kết quả với 1 000 để ra người/km².",
        "Nước A: 99 : 330 = 0,3; nhân 1 000 được 300 người/km².",
        "Nước B: 7,2 : 240 = 0,03; nhân 1 000 được 30 người/km².",
        "Nước C: 5,4 : 0,72 = 7,5; nhân 1 000 được 7 500 người/km².",
        "Nhận xét: mật độ chênh lệch rất lớn. Nước C là một quốc gia đô thị, diện tích rất nhỏ nên mật độ rất cao.",
      ],
    },
    {
      type: "example",
      q: "Một nước Đông Nam Á có 280 triệu dân, trong đó nhóm 0 - 14 tuổi có 64,4 triệu người, nhóm từ 65 tuổi trở lên có 23,6 triệu người (số liệu giả định). Tính tỉ trọng hai nhóm tuổi này và nhận xét.",
      steps: [
        "Nhóm 0 - 14 tuổi: 64,4 : 280 × 100 = 23%.",
        "Nhóm từ 65 tuổi trở lên: 23,6 : 280 × 100 ≈ 8,4%.",
        "Nhóm 15 - 64 tuổi: 280 − 64,4 − 23,6 = 192 triệu người, chiếm 192 : 280 × 100 ≈ 68,6%.",
        "Nhận xét: nhóm tuổi lao động chiếm hơn hai phần ba, nguồn lao động dồi dào, nước này đang ở thời kì cơ cấu dân số vàng.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Quốc gia nào ở Đông Nam Á không giáp biển?",
      options: ["Lào", "Cam-pu-chia", "Mi-an-ma", "Thái Lan"],
      answer: 0,
      explain: "Lào là nước duy nhất ở Đông Nam Á không giáp biển. Ba nước còn lại đều có bờ biển.",
    },
    {
      kind: "choice",
      q: "Khí hậu chủ yếu của Đông Nam Á biển đảo là",
      options: ["ôn đới hải dương", "cận nhiệt đới khô", "xích đạo và nhiệt đới gió mùa", "hoang mạc"],
      answer: 2,
      explain: "Đông Nam Á biển đảo nằm gần xích đạo, có khí hậu xích đạo và nhiệt đới gió mùa, nóng ẩm quanh năm.",
    },
    {
      kind: "choice",
      q: "Con sông chảy qua hoặc làm biên giới của nhiều nước Đông Nam Á nhất là",
      options: ["sông Hồng", "sông I-ra-oa-đi", "sông Mê Nam", "sông Mê Công"],
      answer: 3,
      explain: "Sông Mê Công liên quan đến Mi-an-ma, Lào, Thái Lan, Cam-pu-chia và Việt Nam. Mê Nam chảy trong Thái Lan, I-ra-oa-đi chảy trong Mi-an-ma.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về tự nhiên, dân cư Đông Nam Á.",
      statements: [
        { text: "Đông Nam Á biển đảo thường xảy ra động đất, núi lửa.", answer: true, explain: "Vùng này nằm nơi tiếp giáp các mảng kiến tạo nên có nhiều núi lửa, động đất, sóng thần." },
        { text: "Ma-lai-xi-a là quốc gia nằm hoàn toàn trên lục địa.", answer: false, explain: "Ma-lai-xi-a có phần trên bán đảo Mã Lai và phần trên đảo Ca-li-man-tan, được xếp vào Đông Nam Á biển đảo." },
        { text: "In-đô-nê-xi-a là nước đông dân nhất Đông Nam Á.", answer: true, explain: "In-đô-nê-xi-a đông dân nhất khu vực và thuộc nhóm đông dân nhất thế giới." },
        { text: "Dân cư Đông Nam Á tập trung chủ yếu ở vùng núi cao.", answer: false, explain: "Dân cư tập trung ở đồng bằng châu thổ và ven biển, nơi thuận lợi cho trồng lúa và giao thông." },
      ],
    },
    {
      kind: "short",
      q: "Một nước có số dân 34 triệu người, diện tích 330 nghìn km² (số liệu giả định). Mật độ dân số là bao nhiêu người/km²? (Làm tròn đến hàng đơn vị.)",
      answer: "103",
      steps: ["Đổi: 34 triệu người = 34 000 000 người; 330 nghìn km² = 330 000 km².", "Mật độ = 34 000 000 : 330 000 ≈ 103,03.", "Làm tròn: 103 người/km²."],
    },
    {
      kind: "short",
      q: "Một nước có 150 triệu dân, trong đó nhóm 15 - 64 tuổi có 103,5 triệu người (số liệu giả định). Nhóm 15 - 64 tuổi chiếm bao nhiêu phần trăm dân số? (Làm tròn đến hàng đơn vị.)",
      answer: "69",
      steps: ["Tỉ trọng = 103,5 : 150 × 100.", "103,5 : 150 = 0,69.", "Đáp số: 69%."],
    },
  ],
};

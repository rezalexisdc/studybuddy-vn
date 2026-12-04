// Địa lí 10, chương 2: Nguồn gốc Trái Đất, vỏ Trái Đất và thuyết kiến tạo mảng. Số liệu tốc độ trong bài là số liệu giả định.
const LAYERS =
  '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="12" fill="currentColor">' +
  '<circle cx="85" cy="85" r="78" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="3"/>' +
  '<circle cx="85" cy="85" r="42" fill="currentColor" fill-opacity="0.2" stroke="currentColor"/>' +
  '<circle cx="85" cy="85" r="19" fill="currentColor" fill-opacity="0.45" stroke="currentColor"/>' +
  '<line x1="155" y1="50" x2="200" y2="30" stroke="currentColor"/><text x="204" y="34">Vỏ (5 - 70 km)</text>' +
  '<line x1="140" y1="85" x2="200" y2="70" stroke="currentColor"/><text x="204" y="74">Manti (tới 2 900 km)</text>' +
  '<line x1="120" y1="100" x2="200" y2="110" stroke="currentColor"/><text x="204" y="114">Nhân ngoài (lỏng)</text>' +
  '<line x1="100" y1="90" x2="200" y2="148" stroke="currentColor"/><text x="204" y="152">Nhân trong (rắn)</text>' +
  "</svg>";

export default {
  title: "Nguồn gốc Trái Đất, vỏ Trái Đất và thuyết kiến tạo mảng",
  goals: [
    "Trình bày được nguồn gốc hình thành Trái Đất.",
    "Nêu được cấu trúc của Trái Đất, đặc điểm vỏ Trái Đất và các loại đá chính.",
    "Trình bày được nội dung thuyết kiến tạo mảng và giải thích được sự hình thành núi, vực biển, động đất, núi lửa.",
  ],
  blocks: [
    { type: "heading", text: "Trái Đất ra đời như thế nào?" },
    {
      type: "text",
      text: "Theo giả thuyết được nhiều nhà khoa học chấp nhận, Hệ Mặt Trời hình thành từ một đám mây bụi và khí khổng lồ (tinh vân) xoay tròn. Phần lớn vật chất dồn vào giữa tạo thành Mặt Trời. Phần còn lại va chạm, kết dính dần thành các hành tinh, trong đó có Trái Đất, cách đây khoảng 4,6 tỉ năm.",
    },
    { type: "heading", text: "Cấu trúc của Trái Đất" },
    { type: "figure", svg: LAYERS, caption: "Các lớp của Trái Đất (hình vẽ không theo tỉ lệ)." },
    {
      type: "list",
      items: [
        "Vỏ Trái Đất: lớp ngoài cùng, rắn và mỏng. Vỏ đại dương dày khoảng 5 - 10 km; vỏ lục địa dày trung bình khoảng 35 km, dưới các dãy núi cao tới 70 km.",
        "Manti: từ dưới vỏ xuống độ sâu khoảng 2 900 km. Phần trên của manti có một lớp vật chất quánh dẻo.",
        "Nhân: từ 2 900 km tới tâm Trái Đất (bán kính Trái Đất khoảng 6 370 km). Nhân ngoài ở trạng thái lỏng, nhân trong ở trạng thái rắn, nhiệt độ và áp suất rất cao.",
        "Thạch quyển gồm vỏ Trái Đất và phần trên cùng của manti, dày khoảng 100 km.",
      ],
    },
    {
      type: "key",
      title: "Ba nhóm đá của vỏ Trái Đất",
      text: "Đá mắc-ma: do mắc-ma nóng chảy nguội đi và đông cứng (granit, bazan). Đá trầm tích: do vật liệu vụn lắng đọng thành lớp rồi nén chặt (đá vôi, sa thạch). Đá biến chất: đá cũ bị biến đổi dưới nhiệt độ và áp suất cao (đá hoa, đá phiến).",
    },
    { type: "heading", text: "Thuyết kiến tạo mảng" },
    {
      type: "text",
      text: "Thạch quyển bị gãy thành nhiều mảng, nằm trên lớp quánh dẻo của manti. Các mảng không đứng yên mà di chuyển rất chậm, mỗi năm vài cm. Có 7 mảng lớn: Thái Bình Dương, Âu - Á, Ấn Độ - Ô-xtrây-li-a, Phi, Bắc Mỹ, Nam Mỹ và Nam Cực, cùng nhiều mảng nhỏ hơn.",
    },
    {
      type: "list",
      items: [
        "Hai mảng tách xa nhau: mắc-ma trào lên tạo thành sống núi ngầm giữa đại dương, đáy đại dương mở rộng dần. Ví dụ: sống núi giữa Đại Tây Dương.",
        "Hai mảng lục địa xô vào nhau: đá bị nén ép, dồn lên thành dãy núi cao. Ví dụ: mảng Ấn Độ - Ô-xtrây-li-a xô vào mảng Âu - Á tạo nên dãy Hi-ma-lay-a.",
        "Mảng đại dương xô vào mảng lục địa: mảng đại dương nặng hơn lún xuống dưới, tạo vực biển sâu, ven lục địa có núi lửa và dãy núi.",
        "Hai mảng trượt ngang qua nhau: tạo các đứt gãy lớn, thường có động đất.",
      ],
    },
    {
      type: "key",
      title: "Vì sao động đất, núi lửa tập trung thành vành đai?",
      text: "Ranh giới giữa các mảng là nơi vỏ Trái Đất yếu và chuyển động mạnh nhất. Vì vậy động đất và núi lửa chủ yếu xảy ra dọc ranh giới các mảng, ví dụ vành đai lửa quanh Thái Bình Dương.",
    },
    {
      type: "example",
      q: "Giả sử hai mảng ở giữa Đại Tây Dương tách xa nhau với tốc độ 4 cm mỗi năm. Sau bao nhiêu triệu năm thì đại dương rộng thêm 100 km?",
      steps: [
        "Đổi 100 km ra cm: 100 × 100 000 = 10 000 000 cm.",
        "Thời gian = quãng đường : tốc độ = 10 000 000 : 4 = 2 500 000 năm.",
        "Đổi ra triệu năm: 2,5 triệu năm.",
        "Nhận xét: mỗi năm chỉ vài cm, nhưng qua hàng triệu năm thì bề mặt Trái Đất thay đổi rất lớn.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Dãy Hi-ma-lay-a được hình thành chủ yếu do",
      options: [
        "hai mảng tách xa nhau ở giữa đại dương.",
        "hai mảng trượt ngang qua nhau.",
        "gió và nước bào mòn bề mặt trong thời gian dài.",
        "mảng Ấn Độ - Ô-xtrây-li-a xô vào mảng Âu - Á.",
      ],
      answer: 3,
      explain: "Khi hai mảng lục địa xô vào nhau, đá bị nén ép và dồn lên cao. Hi-ma-lay-a là kết quả của mảng Ấn Độ - Ô-xtrây-li-a xô vào mảng Âu - Á.",
    },
    {
      kind: "short",
      q: "Giả sử hai mảng tách xa nhau với tốc độ không đổi 3 cm mỗi năm. Sau 2 triệu năm, khoảng cách giữa chúng tăng thêm bao nhiêu km?",
      answer: "60",
      steps: [
        "Quãng đường = 3 × 2 000 000 = 6 000 000 cm.",
        "Đổi ra km: 6 000 000 : 100 000 = 60 km.",
        "Đáp số: 60 km.",
      ],
    },
    {
      kind: "short",
      q: "Lấy bán kính Trái Đất là 6 370 km và nhân bắt đầu từ độ sâu 2 900 km. Bán kính của nhân Trái Đất là bao nhiêu km?",
      answer: "3470",
      steps: ["Nhân kéo dài từ độ sâu 2 900 km tới tâm.", "Bán kính nhân = 6 370 − 2 900 = 3 470 km.", "Đáp số: 3 470 km."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về vỏ Trái Đất và thuyết kiến tạo mảng.",
      statements: [
        {
          text: "Vỏ đại dương dày hơn vỏ lục địa.",
          answer: false,
          explain: "Vỏ đại dương chỉ dày khoảng 5 - 10 km, mỏng hơn nhiều so với vỏ lục địa (trung bình khoảng 35 km).",
        },
        {
          text: "Thạch quyển gồm vỏ Trái Đất và phần trên cùng của manti.",
          answer: true,
          explain: "Thạch quyển là lớp cứng ngoài cùng, dày khoảng 100 km, gồm vỏ và phần trên cùng của manti.",
        },
        {
          text: "Đá vôi là một loại đá mắc-ma.",
          answer: false,
          explain: "Đá vôi hình thành do vật liệu lắng đọng thành lớp, nên thuộc nhóm đá trầm tích.",
        },
        {
          text: "Động đất và núi lửa thường xảy ra ở ranh giới giữa các mảng kiến tạo.",
          answer: true,
          explain: "Ranh giới các mảng là nơi vỏ Trái Đất không ổn định, các mảng xô vào, tách ra hoặc trượt qua nhau.",
        },
      ],
    },
  ],
};

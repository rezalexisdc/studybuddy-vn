// Địa lí 10, chương 4: Khí quyển và sự phân bố nhiệt độ không khí. Mọi bảng số liệu trong bài là số liệu giả định.
const MONTHS = ["Tháng", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

export default {
  title: "Khí quyển và sự phân bố nhiệt độ không khí",
  goals: [
    "Nêu được khái niệm khí quyển, thành phần và các tầng của khí quyển.",
    "Trình bày được sự phân bố nhiệt độ không khí theo vĩ độ, theo lục địa - đại dương và theo địa hình.",
    "Tính được nhiệt độ theo độ cao, nhiệt độ trung bình năm và biên độ nhiệt năm.",
  ],
  blocks: [
    { type: "heading", text: "Khí quyển và các tầng" },
    {
      type: "text",
      text: "Khí quyển là lớp không khí bao quanh Trái Đất. Không khí gồm khoảng 78% khí ni-tơ, 21% khí ô-xi, còn lại khoảng 1% là hơi nước, khí các-bô-níc và các khí khác. Khí quyển chia thành năm tầng từ dưới lên.",
    },
    {
      type: "table",
      table: {
        head: ["Tầng", "Độ cao (gần đúng)", "Đặc điểm chính"],
        rows: [
          ["Đối lưu", "Tới 8 km ở cực, 16 - 18 km ở xích đạo", "Tập trung khoảng 80% khối lượng không khí, gần hết hơi nước; có mây, mưa; càng lên cao càng lạnh"],
          ["Bình lưu", "Tới khoảng 50 km", "Có lớp ô-dôn hấp thụ tia tử ngoại; nhiệt độ tăng dần theo độ cao"],
          ["Giữa", "Tới khoảng 80 km", "Nhiệt độ giảm mạnh theo độ cao"],
          ["Nhiệt (I-on)", "Tới khoảng 800 km", "Không khí rất loãng, nhiệt độ tăng theo độ cao"],
          ["Khuếch tán", "Trên 800 km", "Không khí cực loãng, chuyển dần ra khoảng không vũ trụ"],
        ],
      },
    },
    {
      type: "key",
      title: "Nguồn nhiệt của không khí",
      text: "Không khí ở tầng đối lưu nóng lên chủ yếu nhờ mặt đất. Mặt đất hấp thụ bức xạ Mặt Trời rồi toả nhiệt vào không khí. Vì vậy càng xa mặt đất, nhiệt độ càng giảm: trung bình lên cao 100 m giảm khoảng 0,6°C.",
    },
    { type: "heading", text: "Nhiệt độ thay đổi theo đâu?" },
    {
      type: "list",
      items: [
        "Theo vĩ độ: từ xích đạo về hai cực, góc nhập xạ nhỏ dần nên nhiệt độ trung bình năm giảm dần, còn biên độ nhiệt năm tăng dần.",
        "Theo lục địa và đại dương: nước nóng lên chậm và nguội đi chậm hơn đất. Vì vậy đại dương có biên độ nhiệt năm nhỏ; càng vào sâu trong lục địa, biên độ nhiệt năm càng lớn.",
        "Theo địa hình: càng lên cao nhiệt độ càng giảm. Sườn núi đón nắng (nhận được nhiều ánh sáng Mặt Trời) nóng hơn sườn khuất nắng.",
      ],
    },
    {
      type: "example",
      q: "Chân núi ở độ cao 200 m có nhiệt độ 25°C. Tính nhiệt độ tại đỉnh núi cao 2 200 m (nhiệt độ giảm 0,6°C khi lên cao 100 m).",
      steps: [
        "Chênh lệch độ cao: 2 200 − 200 = 2 000 m.",
        "Số lần 100 m: 2 000 : 100 = 20.",
        "Nhiệt độ giảm: 20 × 0,6 = 12°C.",
        "Nhiệt độ ở đỉnh: 25 − 12 = 13°C.",
      ],
    },
    {
      type: "key",
      title: "Hai công thức với bảng nhiệt độ",
      text: "Nhiệt độ trung bình năm = tổng nhiệt độ 12 tháng : 12. Biên độ nhiệt năm = nhiệt độ tháng cao nhất − nhiệt độ tháng thấp nhất.",
    },
    {
      type: "example",
      q: "Dựa vào bảng nhiệt độ trung bình tháng của trạm X, tính nhiệt độ trung bình năm (làm tròn đến một chữ số thập phân) và biên độ nhiệt năm.",
      table: {
        head: MONTHS,
        rows: [["Nhiệt độ (°C)", "16,4", "17,2", "20,1", "23,6", "27,2", "28,8", "29,1", "28,6", "27,4", "24,9", "21,5", "18,0"]],
      },
      steps: [
        "Cộng 12 tháng: 16,4 + 17,2 + 20,1 + 23,6 + 27,2 + 28,8 + 29,1 + 28,6 + 27,4 + 24,9 + 21,5 + 18,0 = 282,8°C.",
        "Nhiệt độ trung bình năm: 282,8 : 12 ≈ 23,57, làm tròn được 23,6°C.",
        "Tháng nóng nhất: tháng 7 (29,1°C). Tháng lạnh nhất: tháng 1 (16,4°C).",
        "Biên độ nhiệt năm: 29,1 − 16,4 = 12,7°C.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Một điểm ở chân núi (độ cao 300 m) có nhiệt độ 24°C. Nhiệt độ ở độ cao 1 800 m trên cùng sườn núi là bao nhiêu °C? (Nhiệt độ giảm 0,6°C khi lên cao 100 m.)",
      answer: "15",
      steps: ["Chênh lệch độ cao: 1 800 − 300 = 1 500 m.", "Nhiệt độ giảm: 1 500 : 100 × 0,6 = 9°C.", "Nhiệt độ ở 1 800 m: 24 − 9 = 15°C."],
    },
    {
      kind: "short",
      q: "Một trạm có nhiệt độ tháng nóng nhất là 28,3°C và tháng lạnh nhất là 3,6°C. Biên độ nhiệt năm của trạm là bao nhiêu °C?",
      answer: "24,7",
      steps: ["Biên độ nhiệt năm = tháng cao nhất − tháng thấp nhất.", "28,3 − 3,6 = 24,7°C."],
    },
    {
      kind: "choice",
      q: "Tầng nào của khí quyển tập trung khoảng 80% khối lượng không khí và có các hiện tượng mây, mưa?",
      options: ["Tầng đối lưu.", "Tầng bình lưu.", "Tầng giữa.", "Tầng nhiệt."],
      answer: 0,
      explain: "Tầng đối lưu nằm sát mặt đất, chứa phần lớn khối lượng không khí và gần như toàn bộ hơi nước, nên mây, mưa đều xảy ra ở đây.",
    },
    {
      kind: "choice",
      q: "Hai địa điểm cùng vĩ độ. Địa điểm A nằm ven biển, địa điểm B nằm sâu trong lục địa. Nhận xét nào đúng?",
      options: [
        "A có biên độ nhiệt năm lớn hơn B.",
        "B có biên độ nhiệt năm lớn hơn A.",
        "Hai nơi có biên độ nhiệt năm bằng nhau vì cùng vĩ độ.",
        "Không thể so sánh vì không biết độ cao.",
      ],
      answer: 1,
      explain: "Biển nóng lên và nguội đi chậm, điều hoà nhiệt độ cho vùng ven biển. Nơi sâu trong lục địa mùa hạ rất nóng, mùa đông rất lạnh, nên biên độ nhiệt năm lớn hơn.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về khí quyển và nhiệt độ không khí.",
      statements: [
        {
          text: "Lớp ô-dôn nằm trong tầng bình lưu.",
          answer: true,
          explain: "Lớp ô-dôn nằm trong tầng bình lưu, hấp thụ phần lớn tia tử ngoại có hại từ Mặt Trời.",
        },
        {
          text: "Không khí ở tầng đối lưu được đốt nóng chủ yếu trực tiếp bởi tia sáng Mặt Trời đi qua.",
          answer: false,
          explain: "Không khí hấp thụ rất ít bức xạ đi qua. Nó nóng lên chủ yếu nhờ nhiệt từ mặt đất toả ra.",
        },
        {
          text: "Càng về phía cực, biên độ nhiệt năm càng lớn.",
          answer: true,
          explain: "Càng về cực, chênh lệch góc nhập xạ và độ dài ngày đêm giữa mùa hạ và mùa đông càng lớn, nên biên độ nhiệt năm càng lớn.",
        },
        {
          text: "Ở cùng một độ cao, sườn khuất nắng thường nóng hơn sườn đón nắng.",
          answer: false,
          explain: "Sườn đón nắng nhận nhiều bức xạ Mặt Trời hơn nên nóng hơn sườn khuất nắng.",
        },
      ],
    },
  ],
};

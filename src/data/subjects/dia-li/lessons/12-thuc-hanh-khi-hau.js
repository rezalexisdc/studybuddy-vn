// Địa lí 12, chương 1: Thực hành - tính toán với số liệu khí hậu và sông ngòi.
const MONTHS = ["Tháng", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

export default {
  title: "Thực hành: tính toán với số liệu khí hậu và sông ngòi",
  goals: [
    "Thuộc và dùng đúng các công thức: nhiệt độ trung bình năm, biên độ nhiệt năm, tổng lượng mưa, cân bằng ẩm, tỉ lệ mưa mùa mưa, lưu lượng trung bình năm, độ che phủ rừng.",
    "Xác định được mùa mưa, mùa lũ từ bảng số liệu.",
    "Làm tròn kết quả đúng yêu cầu của câu trả lời ngắn.",
  ],
  blocks: [
    {
      type: "text",
      text: "Phần III của đề thi gồm 6 câu trả lời ngắn, câu nào cũng phải tính ra một con số. Các câu về tự nhiên chỉ xoay quanh vài công thức dưới đây. Thuộc công thức, bấm máy cẩn thận và làm tròn đúng là lấy trọn điểm.",
    },
    { type: "heading", text: "Bảng công thức" },
    {
      type: "table",
      table: {
        head: ["Đại lượng", "Cách tính", "Đơn vị"],
        rows: [
          ["Nhiệt độ trung bình năm", "Tổng nhiệt độ 12 tháng : 12", "°C"],
          ["Biên độ nhiệt năm", "Nhiệt độ tháng cao nhất - nhiệt độ tháng thấp nhất", "°C"],
          ["Tổng lượng mưa năm", "Cộng lượng mưa 12 tháng", "mm"],
          ["Cân bằng ẩm", "Lượng mưa - lượng bốc hơi", "mm"],
          ["Tỉ lệ mưa mùa mưa", "Lượng mưa các tháng mùa mưa : tổng lượng mưa năm × 100", "%"],
          ["Lưu lượng trung bình năm", "Tổng lưu lượng 12 tháng : 12", "m³/s"],
          ["Độ che phủ rừng", "Diện tích rừng : diện tích tự nhiên × 100", "%"],
          ["Nhiệt độ theo độ cao", "Lên cao 100 m giảm 0,6°C", "°C"],
        ],
      },
    },
    {
      type: "key",
      title: "Quy ước xác định mùa",
      text: "Tháng mưa: tháng có lượng mưa từ 100 mm trở lên. Mùa mưa gồm các tháng mưa liên tiếp. Tháng lũ: tháng có lưu lượng bằng hoặc lớn hơn lưu lượng trung bình năm. Mùa lũ gồm các tháng lũ liên tiếp.",
    },
    {
      type: "key",
      title: "Làm tròn",
      text: "Đọc kĩ yêu cầu: \"làm tròn đến hàng đơn vị\" hay \"đến một chữ số thập phân\". Chữ số bỏ đi từ 5 trở lên thì cộng 1 vào chữ số đứng trước. Chỉ làm tròn ở bước cuối cùng, các bước giữa giữ nguyên số trên máy tính. Phiếu trả lời chỉ có 4 ô, dấu phẩy và dấu trừ cũng chiếm một ô.",
    },
    { type: "heading", text: "Ví dụ 1: nhiệt độ" },
    {
      type: "example",
      q: "Cho bảng nhiệt độ trung bình các tháng tại Hà Nội (°C). Tính nhiệt độ trung bình năm (làm tròn đến một chữ số thập phân) và biên độ nhiệt năm.",
      table: {
        head: MONTHS,
        rows: [["Nhiệt độ", "16,4", "17,0", "20,2", "23,7", "27,3", "28,8", "28,9", "28,2", "27,2", "24,6", "21,4", "18,2"]],
      },
      steps: [
        "Cộng nhiệt độ 12 tháng: 16,4 + 17,0 + 20,2 + 23,7 + 27,3 + 28,8 + 28,9 + 28,2 + 27,2 + 24,6 + 21,4 + 18,2 = 281,9.",
        "Nhiệt độ trung bình năm: 281,9 : 12 = 23,49..., làm tròn được 23,5°C.",
        "Tháng nóng nhất là tháng 7 (28,9°C), tháng lạnh nhất là tháng 1 (16,4°C).",
        "Biên độ nhiệt năm: 28,9 - 16,4 = 12,5°C.",
        "Kết luận: nhiệt độ trung bình năm 23,5°C; biên độ nhiệt năm 12,5°C.",
      ],
    },
    { type: "heading", text: "Ví dụ 2: lượng mưa" },
    {
      type: "example",
      q: "Cho bảng lượng mưa các tháng tại trạm A (mm). Tính tổng lượng mưa năm và tỉ lệ lượng mưa mùa mưa so với cả năm (làm tròn đến một chữ số thập phân).",
      table: {
        head: MONTHS,
        rows: [["Lượng mưa", "20", "25", "45", "90", "190", "240", "290", "320", "260", "130", "45", "20"]],
      },
      steps: [
        "Tổng lượng mưa năm: 20 + 25 + 45 + 90 + 190 + 240 + 290 + 320 + 260 + 130 + 45 + 20 = 1 675 mm.",
        "Các tháng có mưa từ 100 mm trở lên: tháng 5 đến tháng 10. Đó là mùa mưa.",
        "Lượng mưa mùa mưa: 190 + 240 + 290 + 320 + 260 + 130 = 1 430 mm.",
        "Tỉ lệ: 1 430 : 1 675 × 100 = 85,37..., làm tròn được 85,4%.",
        "Kết luận: tổng lượng mưa 1 675 mm; mùa mưa chiếm 85,4% lượng mưa cả năm. Mưa tập trung rất mạnh theo mùa.",
      ],
    },
    { type: "heading", text: "Ví dụ 3: cân bằng ẩm" },
    {
      type: "example",
      q: "Cho bảng số liệu. Tính cân bằng ẩm của ba địa điểm và cho biết nơi nào có cân bằng ẩm lớn nhất.",
      table: {
        head: ["Địa điểm", "Lượng mưa (mm)", "Lượng bốc hơi (mm)"],
        rows: [
          ["Hà Nội", "1 676", "989"],
          ["Huế", "2 868", "1 000"],
          ["TP. Hồ Chí Minh", "1 931", "1 686"],
        ],
      },
      steps: [
        "Cân bằng ẩm = lượng mưa - lượng bốc hơi.",
        "Hà Nội: 1 676 - 989 = 687 mm.",
        "Huế: 2 868 - 1 000 = 1 868 mm.",
        "TP. Hồ Chí Minh: 1 931 - 1 686 = 245 mm.",
        "Kết luận: Huế có cân bằng ẩm lớn nhất vì mưa rất nhiều. TP. Hồ Chí Minh thấp nhất vì nóng quanh năm, mùa khô kéo dài nên bốc hơi mạnh.",
      ],
    },
    { type: "heading", text: "Ví dụ 4: lưu lượng sông" },
    {
      type: "example",
      q: "Cho bảng lưu lượng nước trung bình các tháng của sông A (m³/s). Tính lưu lượng trung bình năm (làm tròn đến hàng đơn vị) và xác định mùa lũ.",
      table: {
        head: MONTHS,
        rows: [["Lưu lượng", "310", "250", "220", "240", "420", "900", "1 500", "2 100", "1 900", "1 200", "700", "420"]],
      },
      steps: [
        "Tổng lưu lượng 12 tháng: 310 + 250 + 220 + 240 + 420 + 900 + 1 500 + 2 100 + 1 900 + 1 200 + 700 + 420 = 10 160.",
        "Lưu lượng trung bình năm: 10 160 : 12 = 846,67, làm tròn được 847 m³/s.",
        "Các tháng có lưu lượng từ 847 m³/s trở lên: tháng 6, 7, 8, 9, 10.",
        "Kết luận: lưu lượng trung bình năm khoảng 847 m³/s; mùa lũ kéo dài 5 tháng, từ tháng 6 đến tháng 10, đỉnh lũ vào tháng 8.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Cho bảng nhiệt độ trung bình các tháng tại TP. Hồ Chí Minh (°C). Tính nhiệt độ trung bình năm. (Làm tròn kết quả đến một chữ số thập phân.)",
      table: {
        head: MONTHS,
        rows: [["Nhiệt độ", "25,8", "26,7", "27,9", "28,9", "28,3", "27,5", "27,1", "27,1", "26,8", "26,7", "26,4", "25,7"]],
      },
      answer: "27,1",
      steps: ["Cộng nhiệt độ 12 tháng được 324,9.", "324,9 : 12 = 27,075.", "Làm tròn đến một chữ số thập phân: 27,1°C."],
    },
    {
      kind: "short",
      q: "Vẫn với bảng nhiệt độ của TP. Hồ Chí Minh ở câu trên (tháng cao nhất 28,9°C, tháng thấp nhất 25,7°C), biên độ nhiệt năm là bao nhiêu °C?",
      answer: "3,2",
      steps: ["Biên độ nhiệt năm = nhiệt độ tháng cao nhất - nhiệt độ tháng thấp nhất.", "28,9 - 25,7 = 3,2°C."],
    },
    {
      kind: "tf",
      q: "Cho bảng lượng mưa các tháng tại trạm B (mm).",
      table: {
        head: MONTHS,
        rows: [["Lượng mưa", "60", "40", "50", "55", "80", "70", "65", "120", "380", "620", "410", "150"]],
      },
      statements: [
        { text: "Tổng lượng mưa năm của trạm B là 2 100 mm.", answer: true, explain: "60 + 40 + 50 + 55 + 80 + 70 + 65 + 120 + 380 + 620 + 410 + 150 = 2 100 mm." },
        { text: "Mùa mưa của trạm B kéo dài từ tháng 5 đến tháng 10.", answer: false, explain: "Các tháng có mưa từ 100 mm trở lên là tháng 8 đến tháng 12. Mùa mưa lệch về thu đông." },
        { text: "Lượng mưa mùa mưa chiếm 80% tổng lượng mưa cả năm.", answer: true, explain: "Mùa mưa (tháng 8 - 12): 120 + 380 + 620 + 410 + 150 = 1 680 mm. 1 680 : 2 100 × 100 = 80%." },
        { text: "Chế độ mưa của trạm B giống với chế độ mưa của Nam Bộ.", answer: false, explain: "Nam Bộ mưa vào mùa hạ (tháng 5 - 10). Mưa lệch về thu đông như trạm B là đặc trưng của ven biển Trung Bộ." },
      ],
    },
    {
      kind: "short",
      q: "Một địa điểm có tổng lượng mưa năm 1 868 mm và lượng bốc hơi 1 395 mm. Cân bằng ẩm của địa điểm đó là bao nhiêu mm?",
      answer: "473",
      steps: ["Cân bằng ẩm = lượng mưa - lượng bốc hơi.", "1 868 - 1 395 = 473 mm."],
    },
    {
      kind: "short",
      q: "Tỉnh B có diện tích tự nhiên 9 400 km², diện tích rừng 357,2 nghìn ha. Độ che phủ rừng của tỉnh là bao nhiêu phần trăm? (Biết 1 km² = 100 ha.)",
      answer: "38",
      steps: [
        "Đổi diện tích rừng ra km²: 357,2 nghìn ha = 357 200 ha = 3 572 km².",
        "Độ che phủ rừng = diện tích rừng : diện tích tự nhiên × 100.",
        "3 572 : 9 400 × 100 = 38.",
        "Độ che phủ rừng của tỉnh B là 38%.",
      ],
    },
    {
      kind: "choice",
      q: "Một con sông có lưu lượng trung bình năm 500 m³/s. Lưu lượng các tháng 6 đến 11 lần lượt là 480, 650, 900, 1 100, 760, 510 m³/s; các tháng còn lại đều dưới 400 m³/s. Mùa lũ của sông kéo dài mấy tháng?",
      options: ["4 tháng.", "6 tháng.", "5 tháng.", "3 tháng."],
      answer: 2,
      steps: [
        "Tháng lũ là tháng có lưu lượng bằng hoặc lớn hơn lưu lượng trung bình năm (500 m³/s).",
        "Tháng 6 có 480 m³/s, nhỏ hơn 500 nên chưa phải tháng lũ.",
        "Các tháng 7, 8, 9, 10, 11 (650; 900; 1 100; 760; 510) đều từ 500 trở lên.",
        "Mùa lũ kéo dài 5 tháng, từ tháng 7 đến tháng 11.",
      ],
    },
  ],
};

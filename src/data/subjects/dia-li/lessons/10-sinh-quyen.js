// Địa lí 10, chương 6: Sinh quyển và sự phân bố sinh vật. Số liệu nhiệt độ trong các bài tính là số liệu giả định.
export default {
  title: "Sinh quyển và sự phân bố sinh vật",
  goals: [
    "Nêu được khái niệm và giới hạn của sinh quyển.",
    "Trình bày được các nhân tố ảnh hưởng đến sự phát triển và phân bố của sinh vật.",
    "Trình bày được sự phân bố các thảm thực vật và nhóm đất chính theo vĩ độ và theo độ cao.",
  ],
  blocks: [
    { type: "heading", text: "Sinh quyển" },
    {
      type: "text",
      text: "Sinh quyển là một quyển của Trái Đất, trong đó có toàn bộ sinh vật sinh sống. Giới hạn phía trên của sinh quyển tới nơi tiếp giáp lớp ô-dôn (khoảng 22 km), phía dưới xuống tới đáy đại dương sâu nhất (hơn 11 km); trên lục địa xuống tới đáy lớp vỏ phong hoá. Tuy vậy, sinh vật tập trung đông nhất chỉ trong lớp dày vài chục mét quanh mặt đất, nơi có thực vật mọc.",
    },
    { type: "heading", text: "Các nhân tố ảnh hưởng đến sinh vật" },
    {
      type: "list",
      items: [
        "Khí hậu: nhiệt độ, nước, độ ẩm và ánh sáng quyết định loài nào sống được ở đâu. Nơi nóng ẩm sinh vật phong phú nhất; hoang mạc khô hạn và vùng cực lạnh giá rất ít loài.",
        "Đất: tính chất của đất (độ phì, độ chua, độ ẩm) ảnh hưởng tới sự phân bố thực vật. Ví dụ rừng ngập mặn chỉ mọc trên đất bùn ven biển.",
        "Địa hình: độ cao và hướng sườn làm nhiệt độ, độ ẩm thay đổi, từ đó sinh vật thay đổi theo vành đai.",
        "Sinh vật: thực vật là nơi ở và thức ăn của động vật, nên nơi có nhiều thực vật thì động vật cũng phong phú.",
        "Con người: trồng rừng, đưa giống cây con đi nơi khác làm mở rộng phạm vi phân bố; phá rừng, săn bắt làm thu hẹp, thậm chí làm tuyệt chủng nhiều loài.",
      ],
    },
    { type: "heading", text: "Sự phân bố theo vĩ độ" },
    {
      type: "table",
      table: {
        head: ["Vùng (từ cực về xích đạo)", "Thảm thực vật", "Nhóm đất chính"],
        rows: [
          ["Cận cực", "Đài nguyên (rêu, địa y, cây bụi thấp)", "Đất đài nguyên"],
          ["Ôn đới lạnh", "Rừng lá kim", "Đất pốt-dôn"],
          ["Ôn đới ấm, ẩm", "Rừng lá rộng và rừng hỗn hợp", "Đất nâu và xám"],
          ["Ôn đới lục địa nửa khô", "Thảo nguyên", "Đất đen"],
          ["Cận nhiệt địa trung hải", "Rừng và cây bụi lá cứng", "Đất đỏ nâu"],
          ["Nhiệt đới khô", "Hoang mạc, bán hoang mạc", "Đất xám hoang mạc"],
          ["Nhiệt đới có mùa khô", "Xa-van", "Đất đỏ, nâu đỏ xa-van"],
          ["Nhiệt đới ẩm, xích đạo", "Rừng nhiệt đới ẩm, rừng xích đạo", "Đất đỏ vàng (fe-ra-lit)"],
        ],
      },
    },
    {
      type: "key",
      title: "Theo độ cao",
      text: "Trên một ngọn núi cao, càng lên cao nhiệt độ càng giảm (khoảng 0,6°C mỗi 100 m), độ ẩm cũng đổi, nên thực vật và đất thay đổi theo từng vành đai, gần giống như đi từ xích đạo về cực. Sườn đón gió ẩm và sườn khuất gió của cùng một ngọn núi cũng có thảm thực vật khác nhau.",
    },
    {
      type: "example",
      q: "Ở chân một ngọn núi (độ cao 0 m), nhiệt độ trung bình năm là 26°C. Giả sử rừng nhiệt đới chỉ mọc tốt nơi nhiệt độ trung bình năm từ 20°C trở lên. Rừng nhiệt đới lên tới độ cao nào thì dừng? (Lấy mức giảm 0,6°C/100 m.)",
      steps: [
        "Nhiệt độ được phép giảm: 26 − 20 = 6°C.",
        "Mỗi 100 m giảm 0,6°C, nên số lần 100 m là 6 : 0,6 = 10.",
        "Độ cao: 10 × 100 = 1 000 m.",
        "Đáp số: khoảng 1 000 m. Cao hơn nữa, rừng nhiệt đới nhường chỗ cho rừng cận nhiệt trên núi.",
      ],
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Chân núi ở độ cao 100 m có nhiệt độ trung bình năm 25°C. Ở độ cao bao nhiêu mét thì nhiệt độ trung bình năm còn 16°C? (Nhiệt độ giảm 0,6°C khi lên cao 100 m.)",
      answer: "1600",
      steps: [
        "Nhiệt độ giảm: 25 − 16 = 9°C.",
        "Độ cao phải lên thêm: 9 : 0,6 × 100 = 1 500 m.",
        "Độ cao cần tìm: 100 + 1 500 = 1 600 m.",
      ],
    },
    {
      kind: "short",
      q: "Lấy giới hạn trên của sinh quyển ở độ cao 22 km và giới hạn dưới ở độ sâu 11 km dưới mực nước biển. Bề dày của sinh quyển là bao nhiêu km?",
      answer: "33",
      steps: ["Bề dày = phần trên mực nước biển + phần dưới mực nước biển.", "22 + 11 = 33 km."],
    },
    {
      kind: "choice",
      q: "Thảm thực vật rừng lá kim gắn với nhóm đất nào?",
      options: ["Đất đen.", "Đất đỏ vàng.", "Đất xám hoang mạc.", "Đất pốt-dôn."],
      answer: 3,
      explain: "Rừng lá kim ở vùng ôn đới lạnh phát triển trên đất pốt-dôn, loại đất chua, nghèo dinh dưỡng.",
    },
    {
      kind: "choice",
      q: "Vì sao hoang mạc nhiệt đới có rất ít loài sinh vật?",
      options: [
        "Vì đất quá giàu dinh dưỡng.",
        "Vì thiếu nước nghiêm trọng, nhiệt độ ngày đêm chênh lệch lớn.",
        "Vì quanh năm băng giá.",
        "Vì có quá nhiều ánh sáng nên cây không quang hợp được.",
      ],
      answer: 1,
      explain: "Nước là nhân tố hạn chế lớn nhất ở hoang mạc. Chỉ những loài chịu hạn giỏi (xương rồng, bò sát) mới sống được.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về sinh quyển.",
      statements: [
        {
          text: "Sinh vật phân bố đều trong toàn bộ bề dày của sinh quyển.",
          answer: false,
          explain: "Sinh vật tập trung đông nhất trong lớp dày vài chục mét quanh mặt đất, nơi có thực vật mọc.",
        },
        {
          text: "Thảo nguyên thường phát triển trên đất đen.",
          answer: true,
          explain: "Thảo nguyên ôn đới với lớp cỏ dày để lại nhiều mùn, tạo nên đất đen màu mỡ.",
        },
        {
          text: "Con người có thể làm mở rộng phạm vi phân bố của một số loài cây trồng.",
          answer: true,
          explain: "Con người đưa giống cây trồng từ nơi này tới nơi khác, ví dụ cao su, cà phê được trồng ở nhiều châu lục.",
        },
        {
          text: "Trên núi cao, thảm thực vật không thay đổi theo độ cao.",
          answer: false,
          explain: "Nhiệt độ và độ ẩm thay đổi theo độ cao nên thực vật thay đổi theo từng vành đai.",
        },
      ],
    },
  ],
};

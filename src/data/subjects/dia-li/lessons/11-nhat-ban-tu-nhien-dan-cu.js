// Địa lí 11: Nhật Bản, vị trí địa lí, điều kiện tự nhiên và dân cư.
export default {
  title: "Nhật Bản: vị trí địa lí, tự nhiên và dân cư",
  goals: [
    "Trình bày được vị trí địa lí, phạm vi lãnh thổ của Nhật Bản và ý nghĩa đối với phát triển kinh tế.",
    "Phân tích được thuận lợi, khó khăn của điều kiện tự nhiên.",
    "Giải thích được vì sao dân số Nhật Bản già hoá và giảm, và hệ quả của nó.",
    "Tính được cơ cấu dân số theo tuổi, tỉ lệ gia tăng tự nhiên, mật độ dân số.",
  ],
  blocks: [
    { type: "heading", text: "Vị trí địa lí và lãnh thổ" },
    {
      type: "list",
      items: [
        "Nhật Bản là quốc gia quần đảo ở phía đông châu Á, trải dài theo hình vòng cung trên Thái Bình Dương.",
        "Gồm bốn đảo lớn, từ bắc xuống nam: Hô-cai-đô, Hôn-su, Xi-cô-cư, Kiu-xiu, cùng hàng nghìn đảo nhỏ. Hôn-su là đảo lớn nhất.",
        "Diện tích khoảng 378 nghìn km² (số liệu làm tròn).",
        "Bao quanh là biển và đại dương nên không có biên giới trên đất liền với nước nào.",
      ],
    },
    {
      type: "key",
      title: "Ý nghĩa của vị trí",
      text: "Là quốc gia biển, Nhật Bản dễ giao lưu với thế giới bằng đường biển, phát triển mạnh kinh tế biển. Nhưng lãnh thổ nằm trên vành đai lửa Thái Bình Dương nên chịu nhiều động đất, núi lửa, sóng thần.",
    },
    { type: "heading", text: "Điều kiện tự nhiên" },
    {
      type: "table",
      table: {
        head: ["Yếu tố", "Đặc điểm", "Ảnh hưởng"],
        rows: [
          ["Địa hình", "Đồi núi chiếm phần lớn diện tích, có nhiều núi lửa; đồng bằng nhỏ, hẹp, nằm ven biển", "Thiếu đất trồng trọt; dân cư, đô thị dồn về đồng bằng ven biển"],
          ["Khí hậu", "Gió mùa, mưa nhiều; phía bắc ôn đới, mùa đông lạnh, có tuyết; phía nam cận nhiệt", "Cơ cấu cây trồng đa dạng; mùa đông lạnh ở phía bắc gây khó khăn"],
          ["Sông ngòi", "Sông ngắn, dốc", "Có giá trị thuỷ điện, ít giá trị giao thông"],
          ["Biển", "Đường bờ biển dài, khúc khuỷu, nhiều vịnh; nơi gặp nhau của dòng biển nóng Cư-rô-si-ô và dòng biển lạnh Ôi-a-si-ô", "Xây cảng tốt; tạo ngư trường giàu hải sản"],
          ["Khoáng sản", "Nghèo khoáng sản, chỉ có than, đồng với trữ lượng nhỏ", "Phải nhập khẩu phần lớn nhiên liệu, nguyên liệu"],
        ],
      },
    },
    {
      type: "key",
      title: "Khó khăn lớn nhất của tự nhiên",
      text: "Nghèo tài nguyên khoáng sản, ít đồng bằng và nhiều thiên tai (động đất, núi lửa, sóng thần, bão). Người Nhật phải xây dựng công trình chống động đất và có hệ thống cảnh báo thiên tai rất tốt.",
    },
    { type: "heading", text: "Dân cư và xã hội" },
    {
      type: "list",
      items: [
        "Dân số khoảng 124 triệu người (số liệu làm tròn), đang giảm dần vì số sinh ít hơn số chết.",
        "Dân số già: tỉ suất sinh rất thấp, tuổi thọ trung bình thuộc nhóm cao nhất thế giới; người từ 65 tuổi trở lên chiếm gần 30% dân số.",
        "Mật độ dân số cao. Dân cư tập trung ở các đồng bằng ven biển, nhất là phía nam đảo Hôn-su (Tô-ky-ô, Ô-xa-ca, Na-gôi-a).",
        "Tỉ lệ dân thành thị rất cao.",
        "Người lao động cần cù, có tinh thần trách nhiệm và kỉ luật cao; giáo dục được chú trọng.",
      ],
    },
    {
      type: "key",
      title: "Hệ quả của già hoá dân số",
      text: "Thiếu lao động, chi phí lương hưu, y tế cho người già tăng, thị trường tiêu dùng thu hẹp. Nhật Bản đang khuyến khích sinh con, dùng robot thay sức người, kéo dài tuổi lao động và nhận thêm lao động nước ngoài.",
    },
    {
      type: "example",
      q: "Cho bảng số liệu dân số theo nhóm tuổi của một quốc gia năm 2023 (số liệu giả định). Tính cơ cấu dân số theo tuổi và nhận xét.",
      table: {
        head: ["Nhóm tuổi", "Số dân (triệu người)"],
        rows: [
          ["0 - 14 tuổi", "14,5"],
          ["15 - 64 tuổi", "74,5"],
          ["Từ 65 tuổi trở lên", "36,0"],
          ["Tổng", "125,0"],
        ],
      },
      steps: [
        "Tỉ trọng mỗi nhóm = số dân của nhóm : tổng số dân × 100.",
        "0 - 14 tuổi: 14,5 : 125 × 100 = 11,6%.",
        "15 - 64 tuổi: 74,5 : 125 × 100 = 59,6%.",
        "Từ 65 tuổi trở lên: 36 : 125 × 100 = 28,8%. Kiểm tra: 11,6 + 59,6 + 28,8 = 100%.",
        "Nhận xét: người già (28,8%) nhiều gấp khoảng 2,5 lần trẻ em (11,6%). Đây là cơ cấu dân số già, giống Nhật Bản hiện nay.",
      ],
    },
    {
      type: "example",
      q: "Nhật Bản có dân số khoảng 124 triệu người, diện tích khoảng 378 nghìn km² (số liệu làm tròn). Tính mật độ dân số (làm tròn đến hàng đơn vị).",
      steps: [
        "Mật độ dân số = số dân : diện tích.",
        "Đổi đơn vị: 124 000 000 người; 378 000 km².",
        "124 000 000 : 378 000 ≈ 328,04.",
        "Làm tròn: khoảng 328 người/km². Vì đồi núi chiếm phần lớn diện tích, mật độ ở các đồng bằng ven biển còn cao hơn nhiều.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Đảo có diện tích lớn nhất trong bốn đảo lớn của Nhật Bản là",
      options: ["Hô-cai-đô", "Xi-cô-cư", "Kiu-xiu", "Hôn-su"],
      answer: 3,
      explain: "Hôn-su là đảo lớn nhất, nơi có thủ đô Tô-ky-ô và phần lớn dân cư, đô thị.",
    },
    {
      kind: "choice",
      q: "Nhật Bản thường xuyên chịu động đất, núi lửa, sóng thần chủ yếu vì",
      options: [
        "có nhiều sông ngắn và dốc",
        "nằm trong vùng khí hậu gió mùa",
        "nằm trên vành đai lửa Thái Bình Dương",
        "có dòng biển nóng và dòng biển lạnh gặp nhau",
      ],
      answer: 2,
      explain: "Lãnh thổ Nhật Bản nằm ở nơi tiếp xúc của các mảng kiến tạo thuộc vành đai lửa Thái Bình Dương nên vỏ Trái Đất không ổn định.",
    },
    {
      kind: "tf",
      q: "Xét các nhận định về tự nhiên và dân cư Nhật Bản.",
      statements: [
        { text: "Nhật Bản giàu khoáng sản nên tự đáp ứng được phần lớn nguyên liệu cho công nghiệp.", answer: false, explain: "Nhật Bản nghèo khoáng sản, phải nhập khẩu phần lớn nhiên liệu, nguyên liệu." },
        { text: "Vùng biển nơi dòng biển nóng và dòng biển lạnh gặp nhau tạo ra ngư trường giàu hải sản.", answer: true, explain: "Nơi gặp nhau của Cư-rô-si-ô và Ôi-a-si-ô có nhiều sinh vật phù du, cá tập trung đông." },
        { text: "Dân số Nhật Bản đang giảm và già hoá.", answer: true, explain: "Tỉ suất sinh rất thấp, tuổi thọ cao nên số người già tăng, số dân giảm dần." },
        { text: "Sông ngòi Nhật Bản dài, chảy chậm, thuận lợi cho giao thông đường thuỷ.", answer: false, explain: "Sông Nhật Bản ngắn và dốc, có giá trị thuỷ điện, ít giá trị giao thông." },
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có 124 triệu dân, trong đó 35,6 triệu người từ 65 tuổi trở lên (số liệu giả định). Tỉ trọng nhóm từ 65 tuổi trở lên là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân.)",
      answer: "28,7",
      steps: [
        "Tỉ trọng = 35,6 : 124 × 100.",
        "35,6 : 124 ≈ 0,2871.",
        "Nhân 100 được khoảng 28,71.",
        "Làm tròn đến một chữ số thập phân: 28,7%.",
      ],
    },
    {
      kind: "short",
      q: "Một quốc gia có tỉ suất sinh thô 6,2‰ và tỉ suất tử thô 13,1‰ (số liệu giả định). Tỉ lệ gia tăng dân số tự nhiên là bao nhiêu phần trăm? (Làm tròn đến một chữ số thập phân; nếu giảm thì ghi dấu trừ.)",
      answer: "-0,7",
      steps: [
        "Tỉ lệ gia tăng tự nhiên = (tỉ suất sinh − tỉ suất tử) : 10.",
        "6,2 − 13,1 = −6,9‰.",
        "Đổi sang %: −6,9 : 10 = −0,69%.",
        "Làm tròn đến một chữ số thập phân: −0,7%. Số âm nghĩa là dân số giảm tự nhiên.",
      ],
    },
  ],
};

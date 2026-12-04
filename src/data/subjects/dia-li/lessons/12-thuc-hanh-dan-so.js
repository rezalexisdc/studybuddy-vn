// Địa lí 12, chương 2: Thực hành tính toán với số liệu dân số. Mọi bảng số liệu trong bài là số liệu giả định.
export default {
  title: "Thực hành: tính toán với số liệu dân số",
  goals: [
    "Thuộc và dùng đúng các công thức: mật độ dân số, tỉ lệ gia tăng tự nhiên, tỉ lệ dân thành thị, tỉ số giới tính, cơ cấu theo tuổi, tỉ lệ thất nghiệp.",
    "Đổi đơn vị và làm tròn đúng yêu cầu của câu trả lời ngắn.",
    "Dự tính được số dân sau một năm khi biết tỉ lệ gia tăng.",
  ],
  blocks: [
    { type: "heading", text: "Bảng công thức cần thuộc" },
    {
      type: "table",
      table: {
        head: ["Đại lượng", "Cách tính", "Đơn vị"],
        rows: [
          ["Mật độ dân số", "Số dân : diện tích", "người/km²"],
          ["Tỉ lệ gia tăng tự nhiên", "(Tỉ suất sinh thô − tỉ suất tử thô) : 10", "%"],
          ["Tỉ lệ dân thành thị", "Dân thành thị : tổng số dân × 100", "%"],
          ["Tỉ số giới tính", "Số nam : số nữ × 100", "nam/100 nữ"],
          ["Tỉ trọng một nhóm tuổi", "Số dân của nhóm : tổng số dân × 100", "%"],
          ["Tỉ lệ thất nghiệp", "Số người thất nghiệp : lực lượng lao động × 100", "%"],
          ["Số dân năm sau", "Số dân năm trước × (1 + tỉ lệ gia tăng : 100)", "người"],
        ],
      },
    },
    {
      type: "key",
      title: "Ba lỗi làm mất điểm",
      text: "Một: quên đổi đơn vị (triệu người, nghìn người, nghìn km²). Hai: tỉ suất sinh và tử cho bằng ‰ nhưng tỉ lệ gia tăng tự nhiên hỏi bằng %, phải chia cho 10. Ba: làm tròn sai yêu cầu. Luôn đọc kĩ câu \"làm tròn đến...\" trước khi ghi đáp án.",
    },
    { type: "heading", text: "Mật độ dân số" },
    {
      type: "example",
      q: "Tỉnh A có diện tích 5 200 km² và dân số 1 638 nghìn người. Tính mật độ dân số của tỉnh A (làm tròn đến hàng đơn vị của người/km²).",
      steps: [
        "Công thức: mật độ dân số = số dân : diện tích.",
        "Đổi đơn vị: 1 638 nghìn người = 1 638 000 người.",
        "Tính: 1 638 000 : 5 200 = 315.",
        "Đáp số: 315 người/km².",
      ],
    },
    {
      type: "key",
      title: "Mẹo đổi đơn vị nhanh",
      text: "Nếu số dân tính bằng nghìn người và diện tích tính bằng nghìn km² thì chia thẳng, kết quả đã là người/km². Nếu số dân tính bằng triệu người và diện tích bằng nghìn km² thì nhân kết quả với 1 000.",
    },
    { type: "heading", text: "Tỉ lệ gia tăng tự nhiên và dự tính dân số" },
    {
      type: "example",
      q: "Năm 2023, tỉnh A có tỉ suất sinh thô 15,6‰ và tỉ suất tử thô 6,1‰. Đầu năm tỉnh có 1 638 nghìn dân. a) Tính tỉ lệ gia tăng tự nhiên (%). b) Nếu chỉ tính gia tăng tự nhiên, cuối năm tỉnh có khoảng bao nhiêu nghìn dân (làm tròn đến hàng đơn vị)?",
      steps: [
        "a) Hiệu số sinh và tử: 15,6 − 6,1 = 9,5‰.",
        "Đổi ‰ sang %: chia cho 10, được 0,95%.",
        "b) Số dân cuối năm = số dân đầu năm × (1 + 0,95 : 100) = 1 638 × 1,0095.",
        "1 638 × 1,0095 ≈ 1 653,6.",
        "Làm tròn: khoảng 1 654 nghìn người. Vậy tỉ lệ gia tăng tự nhiên là 0,95% và số dân cuối năm khoảng 1 654 nghìn người.",
      ],
    },
    { type: "heading", text: "Cơ cấu dân số theo tuổi và giới tính" },
    {
      type: "example",
      q: "Dựa vào bảng số liệu, tính tỉ trọng từng nhóm tuổi và tỉ số giới tính của tỉnh A.",
      table: {
        head: ["Chỉ tiêu", "Số dân (nghìn người)"],
        rows: [
          ["Tổng số dân", "2 000"],
          ["Nhóm 0 - 14 tuổi", "480"],
          ["Nhóm 15 - 64 tuổi", "1 360"],
          ["Nhóm từ 65 tuổi trở lên", "160"],
          ["Nam", "990"],
          ["Nữ", "1 010"],
        ],
      },
      steps: [
        "Tỉ trọng nhóm 0 - 14 tuổi: 480 : 2 000 × 100 = 24%.",
        "Tỉ trọng nhóm 15 - 64 tuổi: 1 360 : 2 000 × 100 = 68%.",
        "Tỉ trọng nhóm từ 65 tuổi trở lên: 160 : 2 000 × 100 = 8%.",
        "Kiểm tra: 24 + 68 + 8 = 100%.",
        "Tỉ số giới tính = 990 : 1 010 × 100 ≈ 98,0, nghĩa là cứ 100 nữ thì có khoảng 98 nam.",
        "Nhận xét: nhóm 15 - 64 tuổi gấp hơn hai lần tổng hai nhóm còn lại (68% so với 32%), tỉnh đang có cơ cấu dân số vàng.",
      ],
    },
    {
      type: "key",
      title: "Tỉ trọng và điểm phần trăm",
      text: "Khi so sánh hai tỉ trọng (ví dụ 30% và 37,5%), mức thay đổi là hiệu của chúng và gọi là điểm phần trăm (tăng 7,5 điểm phần trăm), không nói là \"tăng 7,5%\".",
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Tỉnh B có diện tích 3 850 km², dân số 1 232 nghìn người. Mật độ dân số của tỉnh B là bao nhiêu người/km²? (Làm tròn đến hàng đơn vị.)",
      answer: "320",
      steps: ["Đổi 1 232 nghìn người = 1 232 000 người.", "Mật độ = 1 232 000 : 3 850 = 320.", "Đáp số: 320 người/km²."],
    },
    {
      kind: "short",
      q: "Một địa phương có tỉ suất sinh thô 14,2‰ và tỉ suất tử thô 5,8‰. Tỉ lệ gia tăng tự nhiên là bao nhiêu phần trăm? (Làm tròn đến hai chữ số thập phân.)",
      answer: "0,84",
      steps: ["Hiệu số: 14,2 − 5,8 = 8,4‰.", "Đổi sang %: 8,4 : 10 = 0,84.", "Đáp số: 0,84%."],
    },
    {
      kind: "short",
      q: "Một huyện có 612 nghìn nam và 638 nghìn nữ. Tỉ số giới tính của huyện là bao nhiêu nam trên 100 nữ? (Làm tròn đến một chữ số thập phân.)",
      answer: "95,9",
      steps: ["Tỉ số giới tính = số nam : số nữ × 100.", "612 : 638 × 100 ≈ 95,92.", "Làm tròn đến một chữ số thập phân: 95,9."],
    },
    {
      kind: "tf",
      q: "Cho bảng số liệu về tỉnh C (diện tích 6 000 km²). Xét các nhận định sau.",
      table: {
        head: ["Năm", "2015", "2023"],
        rows: [
          ["Tổng số dân (nghìn người)", "1 800", "1 944"],
          ["Dân thành thị (nghìn người)", "540", "729"],
        ],
      },
      statements: [
        {
          text: "Mật độ dân số năm 2023 là 324 người/km².",
          answer: true,
          steps: ["Đổi 1 944 nghìn người = 1 944 000 người.", "1 944 000 : 6 000 = 324.", "Nhận định đúng."],
        },
        {
          text: "Tỉ lệ dân thành thị năm 2023 cao hơn năm 2015 là 7,5 điểm phần trăm.",
          answer: true,
          steps: ["Năm 2015: 540 : 1 800 × 100 = 30%.", "Năm 2023: 729 : 1 944 × 100 = 37,5%.", "37,5 − 30 = 7,5 điểm phần trăm. Nhận định đúng."],
        },
        {
          text: "Từ năm 2015 đến năm 2023, tổng số dân tăng 10%.",
          answer: false,
          steps: ["Số dân tăng thêm: 1 944 − 1 800 = 144 nghìn người.", "144 : 1 800 × 100 = 8%.", "Dân số tăng 8%, không phải 10%. Nhận định sai."],
        },
        {
          text: "Số dân nông thôn năm 2023 nhiều hơn năm 2015.",
          answer: false,
          steps: ["Năm 2015: 1 800 − 540 = 1 260 nghìn người.", "Năm 2023: 1 944 − 729 = 1 215 nghìn người.", "Dân nông thôn giảm 45 nghìn người. Nhận định sai."],
        },
      ],
    },
    {
      kind: "short",
      q: "Đầu năm, một tỉnh có 2 400 nghìn dân. Tỉ lệ gia tăng dân số trong năm là 1,1%. Cuối năm tỉnh có bao nhiêu nghìn dân? (Làm tròn đến hàng đơn vị.)",
      answer: "2426",
      steps: ["Số dân cuối năm = 2 400 × (1 + 1,1 : 100) = 2 400 × 1,011.", "2 400 × 1,011 = 2 426,4.", "Làm tròn: 2 426 nghìn người."],
    },
    {
      kind: "choice",
      q: "Một tỉnh có lực lượng lao động 1 250 nghìn người, trong đó 1 220 nghìn người có việc làm, số còn lại thất nghiệp. Tỉ lệ thất nghiệp của tỉnh là",
      options: ["2,5%", "3,0%", "2,4%", "1,2%"],
      answer: 2,
      steps: ["Số người thất nghiệp: 1 250 − 1 220 = 30 nghìn người.", "Tỉ lệ thất nghiệp = 30 : 1 250 × 100 = 2,4%.", "Chọn 2,4%."],
    },
  ],
};

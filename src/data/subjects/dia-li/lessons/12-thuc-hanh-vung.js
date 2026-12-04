// Địa lí 12, chương 4: Thực hành so sánh các vùng qua bảng số liệu. Mọi bảng trong bài là số liệu giả định để luyện tính.
export default {
  title: "Thực hành: so sánh các vùng qua bảng số liệu",
  goals: [
    "Tính được mật độ dân số, tỉ trọng của vùng so với cả nước, năng suất lúa, bình quân lương thực đầu người và tốc độ tăng trưởng.",
    "Đổi đúng đơn vị và làm tròn đúng yêu cầu của đề.",
    "Rút ra được nhận xét so sánh giữa các vùng từ kết quả tính.",
  ],
  blocks: [
    { type: "heading", text: "Năm công thức hay gặp" },
    {
      type: "table",
      table: {
        head: ["Đại lượng", "Công thức", "Đơn vị"],
        rows: [
          ["Mật độ dân số", "Số dân : diện tích", "người/km²"],
          ["Tỉ trọng của vùng", "(Giá trị của vùng : giá trị cả nước) × 100", "%"],
          ["Năng suất lúa", "Sản lượng : diện tích gieo trồng", "tạ/ha"],
          ["Bình quân lương thực đầu người", "Sản lượng lương thực : số dân", "kg/người"],
          ["Tốc độ tăng trưởng", "(Giá trị năm sau : giá trị năm gốc) × 100", "%"],
        ],
      },
    },
    {
      type: "key",
      title: "Ba lỗi làm mất điểm",
      text: "Một: quên đổi đơn vị (1 tấn = 10 tạ = 1 000 kg; 1 triệu người = 1 000 nghìn người). Hai: lấy nhầm số chia và số bị chia. Ba: làm tròn sai yêu cầu. Hãy đọc kĩ câu hỏi yêu cầu làm tròn đến hàng nào trước khi ghi đáp án.",
    },
    { type: "heading", text: "Bảng số liệu dùng trong bài" },
    {
      type: "text",
      text: "Bảng dưới đây là số liệu giả định về ba vùng A, B, C và cả nước trong một năm. Các ví dụ phía dưới đều dùng bảng này.",
    },
    {
      type: "table",
      table: {
        head: ["Chỉ tiêu", "Vùng A", "Vùng B", "Vùng C", "Cả nước"],
        rows: [
          ["Diện tích (nghìn km²)", "21,3", "95,2", "40,9", "331,3"],
          ["Dân số (triệu người)", "23,7", "13,2", "17,8", "100,3"],
          ["Diện tích lúa (nghìn ha)", "970", "660", "3 800", "7 120"],
          ["Sản lượng lúa (nghìn tấn)", "6 014", "3 432", "24 320", "43 500"],
        ],
      },
    },
    {
      type: "example",
      q: "Tính mật độ dân số của vùng A (làm tròn đến hàng đơn vị).",
      steps: [
        "Mật độ dân số = số dân : diện tích.",
        "Đổi đơn vị cho khớp: 23,7 triệu người = 23 700 nghìn người; diện tích 21,3 nghìn km².",
        "Hai số cùng có chữ “nghìn” nên chia thẳng: 23 700 : 21,3.",
        "Kết quả ≈ 1 112,7.",
        "Làm tròn đến hàng đơn vị: 1 113 người/km².",
      ],
    },
    {
      type: "example",
      q: "Tính năng suất lúa của vùng C theo đơn vị tạ/ha.",
      steps: [
        "Năng suất = sản lượng : diện tích.",
        "24 320 nghìn tấn : 3 800 nghìn ha = 6,4 tấn/ha.",
        "Đổi: 1 tấn = 10 tạ.",
        "6,4 tấn/ha = 64 tạ/ha.",
        "Mẹo: nếu sản lượng tính bằng nghìn tấn và diện tích bằng nghìn ha, lấy thương nhân 10 là ra tạ/ha.",
      ],
    },
    {
      type: "example",
      q: "Vùng C chiếm bao nhiêu phần trăm sản lượng lúa cả nước (làm tròn đến một chữ số thập phân)? Bình quân sản lượng lúa đầu người của vùng C là bao nhiêu kg/người (làm tròn đến hàng đơn vị)?",
      steps: [
        "Tỉ trọng = 24 320 : 43 500 × 100.",
        "24 320 : 43 500 ≈ 0,5591, tức khoảng 55,9%.",
        "Bình quân đầu người = sản lượng : số dân. Đổi 24 320 nghìn tấn = 24 320 000 tấn = 24 320 000 000 kg; số dân 17 800 000 người.",
        "24 320 000 000 : 17 800 000 ≈ 1 366,3.",
        "Đáp số: vùng C chiếm 55,9% sản lượng lúa cả nước; bình quân khoảng 1 366 kg/người.",
        "Mẹo: nghìn tấn chia cho triệu người thì ra đúng kg/người (24 320 : 17,8 ≈ 1 366).",
      ],
    },
    { type: "heading", text: "Tốc độ tăng trưởng và so sánh các vùng" },
    {
      type: "text",
      text: "Khi so sánh sự thay đổi theo thời gian, ta lấy một năm làm gốc (bằng 100%) rồi tính các năm sau theo năm gốc. Vùng nào có tốc độ tăng trưởng lớn hơn thì tăng nhanh hơn, dù giá trị tuyệt đối có thể nhỏ hơn.",
    },
    {
      type: "table",
      table: {
        head: ["GRDP (nghìn tỉ đồng)", "Năm 2015", "Năm 2023"],
        rows: [
          ["Vùng A", "1 250", "2 500"],
          ["Vùng B", "400", "920"],
        ],
      },
    },
    {
      type: "example",
      q: "Dựa vào bảng GRDP trên (số liệu giả định), lấy năm 2015 = 100%. Vùng nào tăng trưởng nhanh hơn trong giai đoạn 2015 - 2023?",
      steps: [
        "Tốc độ tăng trưởng = (giá trị năm 2023 : giá trị năm 2015) × 100.",
        "Vùng A: 2 500 : 1 250 × 100 = 200%.",
        "Vùng B: 920 : 400 × 100 = 230%.",
        "So sánh: 230% > 200%.",
        "Kết luận: vùng B tăng nhanh hơn, dù GRDP của vùng B nhỏ hơn vùng A.",
      ],
    },
    {
      type: "key",
      title: "Cách viết nhận xét",
      text: "Nêu vùng cao nhất, vùng thấp nhất, kèm số liệu đã tính. Nếu có hai năm, nêu xu hướng tăng hay giảm và vùng nào thay đổi nhanh hơn. Trong câu đúng/sai, hãy tính lại từng ý, đừng ước lượng bằng mắt.",
    },
  ],
  practice: [
    {
      kind: "short",
      q: "Dựa vào bảng số liệu về ba vùng A, B, C trong bài, tính mật độ dân số của vùng B (người/km²). Làm tròn đến hàng đơn vị.",
      answer: "139",
      table: {
        head: ["Chỉ tiêu", "Vùng A", "Vùng B", "Vùng C"],
        rows: [
          ["Diện tích (nghìn km²)", "21,3", "95,2", "40,9"],
          ["Dân số (triệu người)", "23,7", "13,2", "17,8"],
        ],
      },
      steps: [
        "Mật độ dân số = số dân : diện tích.",
        "Đổi: 13,2 triệu người = 13 200 nghìn người.",
        "13 200 : 95,2 ≈ 138,7.",
        "Làm tròn đến hàng đơn vị: 139 người/km².",
      ],
    },
    {
      kind: "short",
      q: "Vùng A có diện tích lúa 970 nghìn ha và sản lượng lúa 6 014 nghìn tấn (số liệu giả định). Năng suất lúa của vùng A là bao nhiêu tạ/ha?",
      answer: "62",
      steps: [
        "Năng suất = sản lượng : diện tích.",
        "6 014 : 970 = 6,2 tấn/ha.",
        "Đổi: 6,2 tấn/ha = 62 tạ/ha.",
        "Đáp số: 62 tạ/ha.",
      ],
    },
    {
      kind: "short",
      q: "Vùng B có sản lượng lúa 3 432 nghìn tấn và dân số 13,2 triệu người (số liệu giả định). Bình quân sản lượng lúa đầu người của vùng B là bao nhiêu kg/người?",
      answer: "260",
      steps: [
        "Bình quân đầu người = sản lượng : số dân.",
        "Nghìn tấn chia cho triệu người ra đúng kg/người.",
        "3 432 : 13,2 = 260.",
        "Đáp số: 260 kg/người.",
      ],
    },
    {
      kind: "choice",
      q: "Vùng A có 23,7 triệu dân, cả nước có 100,3 triệu dân (số liệu giả định). Tỉ trọng dân số của vùng A so với cả nước gần nhất với giá trị nào?",
      options: ["21,2%", "42,3%", "32,6%", "23,6%"],
      answer: 3,
      steps: [
        "Tỉ trọng = (dân số vùng : dân số cả nước) × 100.",
        "23,7 : 100,3 ≈ 0,2363.",
        "Nhân 100 được khoảng 23,6%.",
        "Chọn 23,6%.",
      ],
    },
    {
      kind: "tf",
      q: "Cho bảng số liệu giả định về sản lượng thuỷ sản của hai vùng. Xét các nhận định sau.",
      table: {
        head: ["Sản lượng thuỷ sản (nghìn tấn)", "Năm 2015", "Năm 2023"],
        rows: [
          ["Vùng M", "800", "1 200"],
          ["Vùng N", "250", "450"],
        ],
      },
      statements: [
        {
          text: "Lấy năm 2015 = 100%, tốc độ tăng trưởng sản lượng năm 2023 của vùng M là 150%.",
          answer: true,
          steps: ["Tốc độ tăng trưởng = 1 200 : 800 × 100.", "1 200 : 800 = 1,5.", "Kết quả 150%: nhận định đúng."],
        },
        {
          text: "Sản lượng của vùng N tăng nhanh hơn vùng M.",
          answer: true,
          steps: ["Vùng N: 450 : 250 × 100 = 180%.", "Vùng M: 150%.", "180% > 150% nên vùng N tăng nhanh hơn: nhận định đúng."],
        },
        {
          text: "Năm 2023, sản lượng của vùng M gấp hơn 3 lần vùng N.",
          answer: false,
          steps: ["1 200 : 450 ≈ 2,67.", "2,67 nhỏ hơn 3.", "Nhận định sai: chỉ gấp khoảng 2,7 lần."],
        },
        {
          text: "Giai đoạn 2015 - 2023, sản lượng vùng N tăng thêm nhiều tấn hơn vùng M.",
          answer: false,
          steps: ["Vùng M tăng: 1 200 − 800 = 400 nghìn tấn.", "Vùng N tăng: 450 − 250 = 200 nghìn tấn.", "Vùng M tăng thêm nhiều hơn: nhận định sai."],
        },
      ],
    },
    {
      kind: "short",
      q: "GRDP của một vùng năm 2015 là 640 nghìn tỉ đồng, năm 2023 là 1 120 nghìn tỉ đồng (số liệu giả định). Lấy năm 2015 = 100%, tốc độ tăng trưởng GRDP năm 2023 là bao nhiêu phần trăm?",
      answer: "175",
      steps: [
        "Tốc độ tăng trưởng = (giá trị năm 2023 : giá trị năm 2015) × 100.",
        "1 120 : 640 = 1,75.",
        "Nhân 100 được 175.",
        "Đáp số: 175%.",
      ],
    },
  ],
};

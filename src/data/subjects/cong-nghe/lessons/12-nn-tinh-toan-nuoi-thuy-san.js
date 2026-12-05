// Công nghệ 12 (Nông nghiệp), chương 8: các phép tính trong nuôi thuỷ sản.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Tính toán trong nuôi thuỷ sản: mật độ, tỉ lệ sống, hệ số thức ăn, lợi nhuận",
  goals: [
    r`Tính được số con giống cần thả, tỉ lệ sống, sản lượng và năng suất của một vụ nuôi.`,
    r`Tính được hệ số chuyển hoá thức ăn (FCR) và lượng thức ăn cần cho mỗi ngày.`,
    r`Tính được doanh thu, lợi nhuận và đọc được bảng số liệu của một vụ nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "Vì sao phải thạo bài này?" },
    {
      type: "text",
      text: r`Câu đúng sai về thuỷ sản trong đề thi thường cho một bảng số liệu của một ao hoặc một lồng nuôi, rồi hỏi bốn ý phải tính mới biết đúng hay sai. Các phép tính chỉ là nhân, chia, trừ. Điều khó là nhớ đúng công thức và đổi đúng đơn vị. Bài này đi lần lượt theo một vụ nuôi: thả giống, cho ăn, thu hoạch, tính tiền.`,
    },
    {
      type: "key",
      title: "Đổi đơn vị trước khi tính",
      text: r`1 ha = 10 000 m². 1 tấn = 1 000 kg. 1 kg = 1 000 g. Cỡ tôm "50 con/kg" nghĩa là 50 con nặng 1 kg, tức mỗi con nặng $1\,000 : 50 = 20$ g. Thể tích lồng tính theo phần ngập trong nước: dài × rộng × độ sâu ngập nước.`,
    },

    { type: "heading", text: "1. Thả giống: mật độ và số con giống" },
    {
      type: "text",
      text: r`Mật độ thả là số con giống trên một đơn vị diện tích ao (con/m²) hoặc trên một đơn vị thể tích lồng, bể (con/m³).`,
    },
    {
      type: "key",
      title: "Số con giống cần thả",
      text: r`Nuôi ao: số con giống = mật độ thả (con/m²) × diện tích ao (m²). Nuôi lồng, bể: số con giống = mật độ thả (con/m³) × thể tích nước của lồng, bể (m³). Ngược lại, mật độ = số con thả : diện tích (hoặc thể tích).`,
    },

    { type: "heading", text: "2. Thu hoạch: tỉ lệ sống, sản lượng, năng suất" },
    {
      type: "key",
      title: "Ba công thức lúc thu hoạch",
      text: r`Tỉ lệ sống (%) = số con thu được : số con đã thả × 100. Sản lượng (kg) = số con thu được × khối lượng trung bình một con (kg). Năng suất = sản lượng : diện tích ao (kg/m² hoặc tấn/ha), với lồng là sản lượng : thể tích lồng (kg/m³).`,
    },
    {
      type: "text",
      text: r`Sản lượng là tổng khối lượng thu được của cả ao. Năng suất là sản lượng tính trên một đơn vị diện tích, dùng để so sánh các ao to nhỏ khác nhau. Nếu đề cho tỉ lệ sống thì số con thu được = số con thả × tỉ lệ sống.`,
    },

    { type: "heading", text: "3. Thức ăn: FCR và lượng thức ăn mỗi ngày" },
    {
      type: "key",
      title: "Hệ số chuyển hoá thức ăn (FCR)",
      text: r`FCR = khối lượng thức ăn đã dùng : khối lượng thuỷ sản tăng thêm. Khối lượng tăng thêm = khối lượng lúc thu − khối lượng lúc thả. Viết gọn: $\mathrm{FCR} = \dfrac{m_{\text{ta}}}{m_{\text{thu}} - m_{\text{tha}}}$. FCR không có đơn vị.`,
    },
    {
      type: "text",
      text: r`FCR = 1,5 nghĩa là cần 1,5 kg thức ăn để con vật tăng thêm 1 kg. FCR càng thấp thì càng ít tốn thức ăn, nuôi càng hiệu quả. Với tôm, con giống lúc thả rất nhẹ (cả đàn chỉ vài kg) nên thường coi khối lượng tăng thêm bằng sản lượng thu hoạch. Từ công thức suy ra: lượng thức ăn cần cho cả vụ = FCR × khối lượng tăng thêm.`,
    },
    {
      type: "key",
      title: "Lượng thức ăn mỗi ngày",
      text: r`Tổng khối lượng đàn = số con còn sống × khối lượng trung bình một con. Lượng thức ăn mỗi ngày = tổng khối lượng đàn × tỉ lệ cho ăn (%). Tỉ lệ cho ăn là phần trăm khối lượng thân mà con vật ăn trong một ngày. Con càng lớn thì tỉ lệ này càng giảm.`,
    },

    { type: "heading", text: "4. Tiền: chi phí, doanh thu, lợi nhuận" },
    {
      type: "key",
      title: "Doanh thu và lợi nhuận",
      text: r`Doanh thu = sản lượng (kg) × giá bán (đồng/kg). Tổng chi phí = tiền giống + tiền thức ăn + các khoản khác (điện, thuốc, vôi, công lao động, khấu hao ao lồng...). Lợi nhuận = doanh thu − tổng chi phí. Giá thành 1 kg = tổng chi phí : sản lượng. Lợi nhuận âm nghĩa là lỗ.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Một hộ nuôi cá rô phi trong 4 lồng trên hồ chứa. Mỗi lồng dài 5 m, rộng 4 m, ngập nước sâu 2,5 m. Mật độ thả 60 con/m³, cá giống nặng trung bình 20 g. Sau 5 tháng thu được 10 200 con, trung bình 0,6 kg mỗi con. Cả vụ dùng hết 9 408 kg thức ăn. Tính số cá giống, tỉ lệ sống, sản lượng, năng suất và FCR.`,
      steps: [
        r`Thể tích nước một lồng: $5 \times 4 \times 2{,}5 = 50$ m³. Bốn lồng: $4 \times 50 = 200$ m³.`,
        r`Số cá giống: $60 \times 200 = 12\,000$ con.`,
        r`Tỉ lệ sống: $10\,200 : 12\,000 \times 100 = 85\%$.`,
        r`Sản lượng: $10\,200 \times 0{,}6 = 6\,120$ kg. Năng suất: $6\,120 : 200 = 30{,}6$ kg/m³.`,
        r`Khối lượng lúc thả: $12\,000 \times 0{,}02 = 240$ kg. Khối lượng tăng thêm: $6\,120 - 240 = 5\,880$ kg. FCR $= 9\,408 : 5\,880 = 1{,}6$.`,
        r`Kết luận: thả 12 000 con, tỉ lệ sống 85%, sản lượng 6 120 kg, năng suất 30,6 kg/m³, FCR bằng 1,6.`,
      ],
    },
    {
      type: "example",
      q: r`Bảng dưới đây ghi số liệu một vụ nuôi tôm thẻ chân trắng thâm canh. Coi khối lượng tôm giống lúc thả là không đáng kể. Tính số tôm giống, sản lượng, năng suất (tấn/ha), FCR và lợi nhuận.`,
      table: {
        head: ["Chỉ tiêu", "Số liệu"],
        rows: [
          ["Diện tích ao", "2 000 m²"],
          ["Mật độ thả", "100 con/m²"],
          ["Tỉ lệ sống", "80%"],
          ["Cỡ tôm lúc thu", "50 con/kg"],
          ["Thức ăn đã dùng", "4 160 kg"],
          ["Giá bán", "130 000 đồng/kg"],
          ["Tổng chi phí", "272 triệu đồng"],
        ],
      },
      steps: [
        r`Số tôm giống: $100 \times 2\,000 = 200\,000$ con.`,
        r`Số tôm thu được: $200\,000 \times 80\% = 160\,000$ con.`,
        r`Sản lượng: cứ 50 con nặng 1 kg nên $160\,000 : 50 = 3\,200$ kg.`,
        r`Năng suất: ao rộng $2\,000$ m² $= 0{,}2$ ha, nên năng suất là $3\,200 : 0{,}2 = 16\,000$ kg/ha, tức 16 tấn/ha.`,
        r`FCR $= 4\,160 : 3\,200 = 1{,}3$.`,
        r`Doanh thu: $3\,200 \times 130\,000 = 416\,000\,000$ đồng, tức 416 triệu đồng. Lợi nhuận: $416 - 272 = 144$ triệu đồng.`,
      ],
    },
    {
      type: "example",
      q: r`Một ao nuôi cá rô phi ước còn 5 000 con, cân mẫu được trung bình 200 g mỗi con. Tỉ lệ cho ăn ở cỡ này là 3% khối lượng thân mỗi ngày, chia làm 2 bữa bằng nhau. Một tháng sau, ao còn 4 900 con, trung bình 350 g mỗi con, tỉ lệ cho ăn giảm còn 2,5%. Tính lượng thức ăn mỗi ngày ở hai thời điểm.`,
      steps: [
        r`Lúc đầu, tổng khối lượng đàn: $5\,000 \times 0{,}2 = 1\,000$ kg.`,
        r`Thức ăn mỗi ngày: $1\,000 \times 3\% = 30$ kg, mỗi bữa $30 : 2 = 15$ kg.`,
        r`Một tháng sau, tổng khối lượng đàn: $4\,900 \times 0{,}35 = 1\,715$ kg.`,
        r`Thức ăn mỗi ngày: $1\,715 \times 2{,}5\% = 42{,}875$ kg, làm tròn là khoảng 42,9 kg.`,
        r`Kết luận: lúc đầu 30 kg mỗi ngày (15 kg mỗi bữa), một tháng sau khoảng 42,9 kg mỗi ngày. Tỉ lệ cho ăn giảm nhưng lượng thức ăn vẫn tăng vì đàn cá nặng hơn.`,
      ],
    },

    { type: "heading", text: "Những lỗi hay mắc" },
    {
      type: "list",
      items: [
        r`Tính tỉ lệ sống bằng số con thả chia số con thu. Kết quả lớn hơn 100% là biết ngay đã chia ngược.`,
        r`Lấy sản lượng làm năng suất. Năng suất phải chia cho diện tích hoặc thể tích.`,
        r`Quên đổi m² ra ha, hoặc g ra kg. Ao 2 000 m² là 0,2 ha chứ không phải 2 ha.`,
        r`Tính FCR bằng khối lượng tăng thêm chia cho thức ăn. Thức ăn luôn ở trên tử số.`,
        r`Lấy doanh thu làm lợi nhuận. Lợi nhuận phải trừ đi tổng chi phí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một ao nuôi cá thả 8 000 con giống, cuối vụ thu được 6 800 con. Tỉ lệ sống của vụ nuôi là`,
      options: [r`15%.`, r`80%.`, r`85%.`, r`117,6%.`],
      answer: 2,
      steps: [
        r`Tỉ lệ sống = số con thu được : số con đã thả × 100.`,
        r`$6\,800 : 8\,000 \times 100 = 85\%$.`,
        r`Vậy tỉ lệ sống là 85%. Con số 15% là tỉ lệ hao hụt, còn 117,6% là do chia ngược.`,
      ],
    },
    {
      kind: "short",
      q: r`Một lồng cá thả 150 kg cá giống. Cuối vụ thu được 3 550 kg cá, đã dùng hết 5 100 kg thức ăn. Tính hệ số chuyển hoá thức ăn (FCR) của vụ nuôi.`,
      answer: "1,5",
      steps: [
        r`Khối lượng cá tăng thêm: $3\,550 - 150 = 3\,400$ kg.`,
        r`FCR = khối lượng thức ăn : khối lượng tăng thêm $= 5\,100 : 3\,400$.`,
        r`FCR $= 1{,}5$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một ao tôm ước còn 120 000 con, khối lượng trung bình 10 g mỗi con. Tỉ lệ cho ăn là 4% khối lượng thân mỗi ngày. Mỗi ngày cần bao nhiêu kg thức ăn?`,
      answer: "48",
      steps: [
        r`Đổi 10 g $= 0{,}01$ kg.`,
        r`Tổng khối lượng đàn tôm: $120\,000 \times 0{,}01 = 1\,200$ kg.`,
        r`Thức ăn mỗi ngày: $1\,200 \times 4\% = 48$ kg.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bảng sau ghi số liệu một vụ nuôi cá rô phi trong ao của một hộ gia đình.`,
      table: {
        head: ["Chỉ tiêu", "Số liệu"],
        rows: [
          ["Diện tích ao", "4 000 m²"],
          ["Số cá giống thả", "12 000 con"],
          ["Khối lượng cá giống", "25 g/con"],
          ["Số cá thu được", "10 800 con"],
          ["Khối lượng cá lúc thu", "0,5 kg/con"],
          ["Thức ăn đã dùng", "8 160 kg"],
          ["Giá bán", "40 000 đồng/kg"],
          ["Tổng chi phí", "170 triệu đồng"],
        ],
      },
      statements: [
        {
          text: r`Tỉ lệ sống của vụ nuôi là 90%.`,
          answer: true,
          steps: [r`Tỉ lệ sống $= 10\,800 : 12\,000 \times 100 = 90\%$.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Hệ số chuyển hoá thức ăn (FCR) của vụ nuôi nhỏ hơn 1,5.`,
          answer: false,
          steps: [
            r`Sản lượng: $10\,800 \times 0{,}5 = 5\,400$ kg. Khối lượng lúc thả: $12\,000 \times 0{,}025 = 300$ kg.`,
            r`Khối lượng tăng thêm: $5\,400 - 300 = 5\,100$ kg.`,
            r`FCR $= 8\,160 : 5\,100 = 1{,}6$, lớn hơn 1,5. Phát biểu sai.`,
          ],
        },
        {
          text: r`Năng suất của ao là 13,5 tấn/ha.`,
          answer: true,
          steps: [
            r`Sản lượng: $10\,800 \times 0{,}5 = 5\,400$ kg $= 5{,}4$ tấn.`,
            r`Diện tích: $4\,000$ m² $= 0{,}4$ ha.`,
            r`Năng suất: $5{,}4 : 0{,}4 = 13{,}5$ tấn/ha. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu giá bán chỉ còn 30 000 đồng/kg, các số liệu khác giữ nguyên, thì hộ này vẫn có lãi.`,
          answer: false,
          steps: [
            r`Doanh thu mới: $5\,400 \times 30\,000 = 162\,000\,000$ đồng, tức 162 triệu đồng.`,
            r`Lợi nhuận: $162 - 170 = -8$ triệu đồng.`,
            r`Hộ này lỗ 8 triệu đồng. Phát biểu sai. (Với giá 40 000 đồng/kg thì lãi $216 - 170 = 46$ triệu đồng.)`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một hộ có 3 lồng nuôi cá, mỗi lồng có 36 m³ nước. Mật độ thả 50 con/m³, tỉ lệ sống 90%, cá thu hoạch nặng trung bình 0,7 kg mỗi con. Tính năng suất theo kg/m³ (viết kết quả dạng số thập phân, một chữ số sau dấu phẩy).`,
      answer: "31,5",
      steps: [
        r`Tổng thể tích: $3 \times 36 = 108$ m³. Số cá thả: $50 \times 108 = 5\,400$ con.`,
        r`Số cá thu được: $5\,400 \times 90\% = 4\,860$ con.`,
        r`Sản lượng: $4\,860 \times 0{,}7 = 3\,402$ kg.`,
        r`Năng suất: $3\,402 : 108 = 31{,}5$ kg/m³.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một vụ tôm thu được 2 500 kg, bán với giá 120 000 đồng/kg. Tổng chi phí của vụ nuôi là 215 triệu đồng. Lợi nhuận của vụ nuôi là`,
      options: [r`85 triệu đồng.`, r`215 triệu đồng.`, r`300 triệu đồng.`, r`515 triệu đồng.`],
      answer: 0,
      steps: [
        r`Doanh thu: $2\,500 \times 120\,000 = 300\,000\,000$ đồng, tức 300 triệu đồng.`,
        r`Lợi nhuận = doanh thu − tổng chi phí $= 300 - 215 = 85$ triệu đồng.`,
        r`Vậy lợi nhuận là 85 triệu đồng. Con số 300 triệu đồng là doanh thu, chưa trừ chi phí.`,
      ],
    },
  ],
};

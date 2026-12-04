// Công nghệ 11 (Nông nghiệp), chương 3: Nhu cầu dinh dưỡng, tiêu chuẩn ăn và khẩu phần ăn.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Nhu cầu dinh dưỡng, tiêu chuẩn ăn và khẩu phần ăn",
  goals: [
    r`Phân biệt được nhu cầu duy trì và nhu cầu sản xuất của vật nuôi.`,
    r`Phân biệt được tiêu chuẩn ăn và khẩu phần ăn, nêu được nguyên tắc phối hợp khẩu phần.`,
    r`Tính được tỉ lệ phối trộn hai nguyên liệu để đạt một tỉ lệ protein mong muốn (phương pháp hình vuông Pearson).`,
  ],
  blocks: [
    { type: "heading", text: "1. Nhu cầu dinh dưỡng của vật nuôi" },
    {
      type: "text",
      text: r`Nhu cầu dinh dưỡng là lượng chất dinh dưỡng (năng lượng, protein, khoáng, vitamin, nước) mà vật nuôi cần mỗi ngày để sống và tạo ra sản phẩm. Nhu cầu này chia làm hai phần.`,
    },
    {
      type: "table",
      table: {
        head: ["Loại nhu cầu", "Dùng để làm gì", "Phụ thuộc vào"],
        rows: [
          ["Nhu cầu duy trì", "Giữ cho cơ thể sống bình thường: thở, tim đập, giữ thân nhiệt, đi lại, thay mới tế bào; khối lượng không tăng, không giảm", "Chủ yếu là khối lượng cơ thể; ngoài ra loài, giống, nhiệt độ môi trường"],
          ["Nhu cầu sản xuất", "Tạo ra sản phẩm: tăng khối lượng, nuôi thai, tiết sữa, đẻ trứng, làm việc", "Loại sản phẩm và mức năng suất: con cho càng nhiều sản phẩm thì càng cần nhiều"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Nhu cầu dinh dưỡng = nhu cầu duy trì + nhu cầu sản xuất. Vật nuôi luôn dùng thức ăn cho duy trì trước; chỉ phần dư ra mới thành sản phẩm. Cho ăn thiếu thì con vật không lớn, không đẻ, thậm chí gầy đi.`,
    },

    { type: "heading", text: "2. Tiêu chuẩn ăn" },
    {
      type: "text",
      text: r`Tiêu chuẩn ăn là mức chất dinh dưỡng cần cung cấp cho một vật nuôi trong một ngày đêm, xác định qua nghiên cứu, để đáp ứng nhu cầu của nó. Tiêu chuẩn ăn được biểu thị bằng các chỉ số dinh dưỡng:`,
    },
    {
      type: "list",
      items: [
        r`Năng lượng: thường tính bằng kcal hoặc MJ (năng lượng trao đổi).`,
        r`Protein: tính bằng gam protein trong khẩu phần hoặc % protein thô trong thức ăn; với lợn, gia cầm còn tính riêng các amino acid thiết yếu (như lysine, methionine).`,
        r`Khoáng: khoáng đa lượng (calcium, phosphorus, sodium...) tính bằng g; khoáng vi lượng (sắt, đồng, kẽm...) tính bằng mg.`,
        r`Vitamin: A, D, E, nhóm B...`,
        r`Chất xơ: quan trọng với gia súc nhai lại.`,
      ],
    },

    { type: "heading", text: "3. Khẩu phần ăn" },
    {
      type: "key",
      title: "Khẩu phần ăn",
      text: r`Khẩu phần ăn là tập hợp các loại thức ăn với khối lượng cụ thể cho một vật nuôi trong một ngày đêm, đáp ứng tiêu chuẩn ăn. Tiêu chuẩn ăn nói "cần bao nhiêu chất"; khẩu phần nói "cho ăn những gì, mỗi thứ bao nhiêu".`,
    },
    {
      type: "list",
      items: [
        r`Tính khoa học: đáp ứng đủ tiêu chuẩn ăn; phù hợp với đặc điểm tiêu hoá của loài (trâu bò cần nhiều thức ăn thô xanh, lợn và gà cần thức ăn tinh); thức ăn ngon miệng, vật nuôi ăn hết.`,
        r`Tính kinh tế: tận dụng nguyên liệu sẵn có ở địa phương, giá rẻ, để giảm chi phí.`,
      ],
    },

    { type: "heading", text: "4. Phối trộn hai nguyên liệu bằng hình vuông Pearson" },
    {
      type: "text",
      text: r`Khi cần trộn một nguyên liệu nghèo protein với một nguyên liệu giàu protein để được hỗn hợp có tỉ lệ protein mong muốn, có thể dùng hình vuông Pearson. Điều kiện: tỉ lệ cần đạt phải nằm giữa tỉ lệ protein của hai nguyên liệu.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="110" y="50" width="100" height="100"/><path d="M110 50L210 150M210 50L110 150"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="70" y="45">Ngô 9%</text><text x="70" y="170">Đậu tương 45%</text><text x="160" y="105" font-weight="bold">18%</text><text x="265" y="45">45 − 18 = 27</text><text x="265" y="62">phần ngô</text><text x="265" y="160">18 − 9 = 9</text><text x="265" y="177">phần đậu tương</text></g></svg>`,
      caption: "Hình vuông Pearson: lấy hiệu theo đường chéo, mỗi hiệu là số phần của nguyên liệu cùng hàng",
    },
    {
      type: "key",
      title: "Các bước dùng hình vuông Pearson",
      text: r`Ghi tỉ lệ cần đạt ở giữa, hai nguyên liệu ở hai góc trái. Lấy hiệu theo đường chéo (số lớn trừ số nhỏ) ghi ở hai góc phải. Số ở góc phải là số phần của nguyên liệu nằm cùng hàng. Chia mỗi số phần cho tổng số phần để ra tỉ lệ phần trăm.`,
    },

    {
      type: "example",
      q: r`Cần trộn ngô (9% protein thô) với khô dầu đậu tương (45% protein thô) để được 100 kg hỗn hợp có 18% protein thô. Mỗi nguyên liệu cần bao nhiêu kg?`,
      steps: [
        r`Kiểm tra: 18% nằm giữa 9% và 45%, nên trộn được.`,
        r`Phần ngô: $45 - 18 = 27$ phần. Phần đậu tương: $18 - 9 = 9$ phần. Tổng: $27 + 9 = 36$ phần.`,
        r`Ngô: $27 : 36 = 0{,}75 = 75\%$. Đậu tương: $9 : 36 = 0{,}25 = 25\%$.`,
        r`Với 100 kg hỗn hợp: ngô 75 kg, khô dầu đậu tương 25 kg.`,
        r`Thử lại: $75 \times 9\% + 25 \times 45\% = 6{,}75 + 11{,}25 = 18$ kg protein trong 100 kg, đúng 18%.`,
        r`Kết luận: 75 kg ngô và 25 kg khô dầu đậu tương.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nhu cầu duy trì của vật nuôi là`,
      options: [
        r`lượng dinh dưỡng để con vật tăng khối lượng.`,
        r`lượng dinh dưỡng để con vật tiết sữa, đẻ trứng.`,
        r`lượng dinh dưỡng giữ cho cơ thể sống bình thường, khối lượng không tăng không giảm.`,
        r`lượng thức ăn con vật ăn được trong một bữa.`,
      ],
      answer: 2,
      explain: r`Nhu cầu duy trì phục vụ các hoạt động sống cơ bản. Tăng khối lượng, tiết sữa, đẻ trứng thuộc nhu cầu sản xuất.`,
    },
    {
      kind: "choice",
      q: r`Trộn cám gạo (12% protein thô) với bột cá (52% protein thô) để được hỗn hợp có 20% protein thô. Tỉ lệ cám gạo trong hỗn hợp là`,
      options: [r`80%.`, r`20%.`, r`60%.`, r`40%.`],
      answer: 0,
      steps: [
        r`Phần cám gạo: $52 - 20 = 32$ phần. Phần bột cá: $20 - 12 = 8$ phần.`,
        r`Tổng: $32 + 8 = 40$ phần. Cám gạo: $32 : 40 = 80\%$.`,
        r`Thử lại: $0{,}8 \times 12 + 0{,}2 \times 52 = 9{,}6 + 10{,}4 = 20\%$. Đáp án 80%.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một hộ cần 200 kg thức ăn có 16% protein thô, trộn từ tấm gạo (8% protein thô) và thức ăn đậm đặc (40% protein thô).`,
      statements: [
        {
          text: r`Theo hình vuông Pearson, tấm gạo chiếm 24 phần và thức ăn đậm đặc chiếm 8 phần.`,
          answer: true,
          steps: [r`Tấm gạo: $40 - 16 = 24$ phần.`, r`Đậm đặc: $16 - 8 = 8$ phần. Phát biểu đúng.`],
        },
        {
          text: r`Cần 50 kg thức ăn đậm đặc.`,
          answer: true,
          steps: [
            r`Tổng $24 + 8 = 32$ phần. Đậm đặc chiếm $8 : 32 = 25\%$.`,
            r`$200 \times 25\% = 50$ kg. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Cần 160 kg tấm gạo.`,
          answer: false,
          steps: [r`Tấm gạo chiếm $24 : 32 = 75\%$.`, r`$200 \times 75\% = 150$ kg, không phải 160 kg. Phát biểu sai.`],
        },
        {
          text: r`Với hai nguyên liệu này có thể trộn được hỗn hợp có 45% protein thô.`,
          answer: false,
          explain: r`Hỗn hợp chỉ có tỉ lệ protein nằm giữa 8% và 40%. Muốn đạt 45% phải có nguyên liệu giàu protein hơn 45%.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Phát biểu nào đúng về tiêu chuẩn ăn và khẩu phần ăn?`,
      options: [
        r`Tiêu chuẩn ăn là danh sách các loại thức ăn cho vật nuôi.`,
        r`Khẩu phần ăn là các loại thức ăn với khối lượng cụ thể cho một con trong một ngày đêm, đáp ứng tiêu chuẩn ăn.`,
        r`Mọi loài vật nuôi dùng chung một tiêu chuẩn ăn.`,
        r`Khẩu phần ăn không cần quan tâm đến giá thức ăn.`,
      ],
      answer: 1,
      explain: r`Tiêu chuẩn ăn là mức chất dinh dưỡng cần; khẩu phần là thức ăn cụ thể để đạt mức đó. Mỗi loài, mỗi lứa tuổi có tiêu chuẩn riêng, và khẩu phần phải bảo đảm cả tính kinh tế.`,
    },
    {
      kind: "choice",
      q: r`Hai bò sữa cùng khối lượng. Bò A cho 25 kg sữa mỗi ngày, bò B cho 10 kg sữa mỗi ngày. Nhận định nào đúng?`,
      options: [
        r`Hai con có nhu cầu dinh dưỡng như nhau vì cùng khối lượng.`,
        r`Bò B cần nhiều dinh dưỡng hơn vì cho ít sữa.`,
        r`Hai con chỉ cần nhu cầu duy trì.`,
        r`Nhu cầu duy trì gần như nhau, nhưng bò A có nhu cầu sản xuất cao hơn nên cần nhiều dinh dưỡng hơn.`,
      ],
      answer: 3,
      explain: r`Nhu cầu duy trì phụ thuộc chủ yếu vào khối lượng nên gần như nhau. Nhu cầu sản xuất tăng theo năng suất, bò A cho nhiều sữa hơn nên cần nhiều hơn.`,
    },
  ],
};

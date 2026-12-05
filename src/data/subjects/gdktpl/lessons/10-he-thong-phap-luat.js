// GDKTPL 10, Chủ đề 7. Pháp luật nước Cộng hoà xã hội chủ nghĩa Việt Nam: Hệ thống pháp luật và văn bản pháp luật Việt Nam.
const r = String.raw;

export default {
  title: "Hệ thống pháp luật và văn bản pháp luật Việt Nam",
  goals: [
    r`Nêu được cấu trúc của hệ thống pháp luật: quy phạm pháp luật, chế định pháp luật, ngành luật.`,
    r`Phân biệt được văn bản luật với văn bản dưới luật và kể được các loại văn bản quy phạm pháp luật chính.`,
    r`Xác định được cơ quan nào ban hành một văn bản và văn bản nào có hiệu lực cao hơn.`,
  ],
  blocks: [
    { type: "heading", text: "Hệ thống pháp luật được xếp như thế nào?" },
    {
      type: "text",
      text: r`Pháp luật nước ta có hàng nghìn văn bản và hàng chục nghìn quy định. Để dễ hiểu và dễ dùng, các quy định được sắp xếp thành từng tầng, từ nhỏ đến lớn, giống như chữ ghép thành câu, câu ghép thành đoạn, đoạn ghép thành bài.`,
    },
    {
      type: "key",
      title: "Hệ thống pháp luật",
      text: r`Hệ thống pháp luật là tổng thể các quy phạm pháp luật có mối liên hệ nội tại thống nhất với nhau, được sắp xếp thành các chế định pháp luật và các ngành luật, được thể hiện trong các văn bản do cơ quan nhà nước có thẩm quyền ban hành.`,
    },
    {
      type: "table",
      table: {
        head: ["Tầng", "Là gì", "Ví dụ"],
        rows: [
          [
            "Quy phạm pháp luật",
            "Đơn vị nhỏ nhất: một quy tắc xử sự chung, nói rõ trong hoàn cảnh nào thì ai được làm, phải làm hoặc không được làm gì",
            "Nam từ đủ 20 tuổi, nữ từ đủ 18 tuổi trở lên mới được kết hôn",
          ],
          [
            "Chế định pháp luật",
            "Một nhóm quy phạm cùng điều chỉnh một nhóm quan hệ xã hội có chung tính chất",
            "Chế định kết hôn; chế định thừa kế; chế định hợp đồng",
          ],
          [
            "Ngành luật",
            "Tập hợp các quy phạm, chế định điều chỉnh các quan hệ xã hội cùng loại trong một lĩnh vực của đời sống",
            "Ngành luật hiến pháp, hành chính, dân sự, hình sự, lao động, hôn nhân và gia đình, tố tụng...",
          ],
        ],
      },
    },
    {
      type: "text",
      text: r`Chú ý: "ngành luật" là một nhóm quy định, không phải một văn bản. Ngành luật dân sự gồm quy định trong Bộ luật Dân sự và trong nhiều văn bản khác. "Luật Hiến pháp" là tên một ngành luật; "Hiến pháp" là tên một văn bản.`,
    },
    { type: "heading", text: "Văn bản quy phạm pháp luật" },
    {
      type: "text",
      text: r`Văn bản quy phạm pháp luật là văn bản chứa quy phạm pháp luật, do cơ quan, người có thẩm quyền ban hành đúng hình thức, trình tự, thủ tục luật định. Luật cụ thể là Luật Ban hành văn bản quy phạm pháp luật 2025 (64/2025/QH15), được sửa đổi ngay trong năm 2025 (Luật 87/2025/QH15, từ 1/7/2025) để phù hợp với chính quyền địa phương hai cấp.`,
    },
    {
      type: "key",
      title: "Hai nhóm văn bản",
      text: r`Văn bản luật do Quốc hội ban hành: Hiến pháp, bộ luật, luật, nghị quyết của Quốc hội. Văn bản dưới luật do các cơ quan, người có thẩm quyền khác ban hành, có hiệu lực thấp hơn và không được trái văn bản luật. Hiến pháp có hiệu lực pháp lí cao nhất.`,
    },
    {
      type: "table",
      table: {
        head: ["Cơ quan, người ban hành", "Loại văn bản"],
        rows: [
          ["Quốc hội", "Hiến pháp; bộ luật, luật; nghị quyết"],
          ["Uỷ ban Thường vụ Quốc hội", "Pháp lệnh; nghị quyết"],
          ["Chủ tịch nước", "Lệnh; quyết định"],
          ["Chính phủ", "Nghị định; nghị quyết"],
          ["Thủ tướng Chính phủ", "Quyết định"],
          ["Hội đồng Thẩm phán Toà án nhân dân tối cao", "Nghị quyết"],
          [
            "Chánh án Toà án nhân dân tối cao; Viện trưởng Viện kiểm sát nhân dân tối cao; Bộ trưởng, Thủ trưởng cơ quan ngang bộ",
            "Thông tư",
          ],
          ["Tổng Kiểm toán nhà nước", "Quyết định"],
          ["Hội đồng nhân dân cấp tỉnh, cấp xã", "Nghị quyết"],
          ["Uỷ ban nhân dân cấp tỉnh, cấp xã", "Quyết định"],
          ["Chủ tịch Uỷ ban nhân dân cấp tỉnh", "Quyết định"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ngoài ra còn một số văn bản liên tịch (ví dụ nghị quyết liên tịch giữa Chính phủ và Đoàn Chủ tịch Uỷ ban Trung ương Mặt trận Tổ quốc Việt Nam) và văn bản của chính quyền ở đơn vị hành chính - kinh tế đặc biệt. Nếu sách cũ của em còn ghi văn bản của Hội đồng nhân dân, Uỷ ban nhân dân cấp huyện: từ 1/7/2025 không còn cấp huyện nên không còn các văn bản này.`,
    },
    { type: "heading", text: "Dễ nhầm" },
    {
      type: "list",
      items: [
        r`Nghị định là của Chính phủ; thông tư là của Bộ trưởng (và Chánh án, Viện trưởng tối cao); pháp lệnh là của Uỷ ban Thường vụ Quốc hội. Đề hay đảo các cặp này.`,
        r`Văn bản cấp dưới phải phù hợp với văn bản cấp trên. Nếu một quyết định của Uỷ ban nhân dân tỉnh trái với luật thì quyết định đó phải bị sửa đổi, huỷ bỏ.`,
        r`Công văn, giấy mời, quyết định khen thưởng một học sinh không phải văn bản quy phạm pháp luật vì không chứa quy tắc chung áp dụng nhiều lần.`,
      ],
    },
    {
      type: "example",
      q: r`Trong một bài tập, Lan xếp ba văn bản theo hiệu lực từ cao xuống thấp: (1) Nghị định của Chính phủ hướng dẫn một luật; (2) Bộ luật Dân sự; (3) Thông tư của Bộ trưởng hướng dẫn nghị định đó. Lan xếp: 1, 2, 3. Lan đúng hay sai?`,
      steps: [
        r`Bộ luật Dân sự do Quốc hội ban hành, là văn bản luật.`,
        r`Nghị định của Chính phủ là văn bản dưới luật, được ban hành để quy định chi tiết, thi hành luật.`,
        r`Thông tư của Bộ trưởng thường hướng dẫn nghị định, nên có hiệu lực thấp hơn nghị định.`,
        r`Thứ tự đúng là 2, 1, 3. Lan sai vì đặt nghị định lên trên bộ luật.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bộ phận nhỏ nhất cấu thành hệ thống pháp luật là`,
      options: [r`ngành luật.`, r`quy phạm pháp luật.`, r`chế định pháp luật.`, r`văn bản luật.`],
      answer: 1,
      explain: r`Quy phạm pháp luật là đơn vị nhỏ nhất. Nhiều quy phạm cùng tính chất hợp thành chế định; nhiều chế định hợp thành ngành luật. Văn bản là hình thức chứa quy phạm, không phải tầng cấu trúc nhỏ nhất.`,
    },
    {
      kind: "choice",
      q: r`Văn bản nào sau đây là văn bản dưới luật?`,
      options: [r`Hiến pháp.`, r`Bộ luật Hình sự.`, r`Luật Giáo dục.`, r`Nghị định của Chính phủ.`],
      answer: 3,
      explain: r`Hiến pháp, bộ luật, luật đều do Quốc hội ban hành nên là văn bản luật. Nghị định do Chính phủ ban hành nên là văn bản dưới luật.`,
    },
    {
      kind: "tf",
      q: r`Đọc thông tin sau: Để hướng dẫn một luật mới về giáo dục, Chính phủ ban hành nghị định, sau đó Bộ trưởng Bộ Giáo dục và Đào tạo ban hành thông tư hướng dẫn chi tiết. Hội đồng nhân dân tỉnh K ban hành nghị quyết về mức hỗ trợ học phí cho học sinh của tỉnh. Một bạn học sinh nhận xét: "Nghị quyết của tỉnh chỉ áp dụng ở tỉnh K nên có thể quy định khác với luật".`,
      statements: [
        {
          text: r`Nghị định của Chính phủ có hiệu lực pháp lí cao hơn luật của Quốc hội.`,
          answer: false,
          explain: r`Luật do Quốc hội ban hành là văn bản luật. Nghị định là văn bản dưới luật, được ban hành để thi hành luật nên có hiệu lực thấp hơn.`,
        },
        {
          text: r`Thông tư của Bộ trưởng Bộ Giáo dục và Đào tạo là văn bản quy phạm pháp luật.`,
          answer: true,
          explain: r`Thông tư của Bộ trưởng, Thủ trưởng cơ quan ngang bộ là một loại văn bản quy phạm pháp luật theo Luật Ban hành văn bản quy phạm pháp luật 2025.`,
        },
        {
          text: r`Nhận xét của bạn học sinh là đúng.`,
          answer: false,
          steps: [
            r`Nghị quyết của Hội đồng nhân dân tỉnh là văn bản dưới luật.`,
            r`Văn bản cấp dưới không được trái với văn bản của cơ quan cấp trên, nhất là Hiến pháp và luật.`,
            r`Phạm vi áp dụng hẹp không cho phép quy định trái luật. Nhận định sai.`,
          ],
        },
        {
          text: r`Hội đồng nhân dân cấp tỉnh có thẩm quyền ban hành nghị quyết là văn bản quy phạm pháp luật.`,
          answer: true,
          explain: r`Nghị quyết của Hội đồng nhân dân cấp tỉnh là một loại văn bản quy phạm pháp luật, áp dụng trong phạm vi tỉnh đó.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Các quy định về điều kiện kết hôn, cấm kết hôn, đăng kí kết hôn hợp thành một nhóm điều chỉnh cùng một loại quan hệ. Nhóm quy định đó được gọi là`,
      options: [r`chế định pháp luật.`, r`ngành luật.`, r`văn bản dưới luật.`, r`hệ thống pháp luật.`],
      answer: 0,
      steps: [
        r`Đây là một nhóm quy phạm, không phải một quy phạm đơn lẻ.`,
        r`Cả nhóm cùng điều chỉnh một nhóm quan hệ có chung tính chất: việc kết hôn.`,
        r`Nhóm đó còn nhỏ hơn cả ngành luật hôn nhân và gia đình (ngành này còn chế định về li hôn, quan hệ cha mẹ và con...).`,
        r`Đáp án: chế định pháp luật.`,
      ],
    },
    {
      kind: "choice",
      q: r`Theo Luật Ban hành văn bản quy phạm pháp luật 2025, pháp lệnh do cơ quan nào ban hành?`,
      options: [r`Chính phủ.`, r`Chủ tịch nước.`, r`Uỷ ban Thường vụ Quốc hội.`, r`Thủ tướng Chính phủ.`],
      answer: 2,
      explain: r`Uỷ ban Thường vụ Quốc hội ban hành pháp lệnh và nghị quyết. Chính phủ ban hành nghị định, nghị quyết; Chủ tịch nước ban hành lệnh, quyết định; Thủ tướng ban hành quyết định.`,
    },
  ],
};

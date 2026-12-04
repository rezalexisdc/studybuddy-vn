// Sinh học 10, chương 7 (Virus và ứng dụng): Virus gây bệnh và cách phòng chống.
const r = String.raw;

const vbHiv = `<svg viewBox="0 0 400 235" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g fill="none" stroke-width="1.4"><circle cx="120" cy="120" r="80"/><circle cx="120" cy="120" r="75"/></g>
<g stroke-width="2"><line x1="120" y1="40" x2="120" y2="28"/><line x1="160" y1="50.7" x2="166" y2="40.3"/><line x1="189.3" y1="80" x2="199.7" y2="74"/><line x1="200" y1="120" x2="212" y2="120"/>
<line x1="189.3" y1="160" x2="199.7" y2="166"/><line x1="160" y1="189.3" x2="166" y2="199.7"/><line x1="120" y1="200" x2="120" y2="212"/><line x1="80" y1="189.3" x2="74" y2="199.7"/>
<line x1="50.7" y1="160" x2="40.3" y2="166"/><line x1="40" y1="120" x2="28" y2="120"/><line x1="50.7" y1="80" x2="40.3" y2="74"/><line x1="80" y1="50.7" x2="74" y2="40.3"/></g>
<g stroke="none"><circle cx="120" cy="24" r="5"/><circle cx="168" cy="36.9" r="5"/><circle cx="203.1" cy="72" r="5"/><circle cx="216" cy="120" r="5"/><circle cx="203.1" cy="168" r="5"/><circle cx="168" cy="203.1" r="5"/>
<circle cx="120" cy="216" r="5"/><circle cx="72" cy="203.1" r="5"/><circle cx="36.9" cy="168" r="5"/><circle cx="24" cy="120" r="5"/><circle cx="36.9" cy="72" r="5"/><circle cx="72" cy="36.9" r="5"/></g>
<path d="M96 88 L114 78 L166 146 Q156 168 134 162 Z" fill="none" stroke-width="1.8"/>
<g fill="none" stroke-width="1.8"><path d="M108 92 q8 2 8 10 t8 10 t8 10"/><path d="M118 88 q8 2 8 10 t8 10 t8 10"/></g>
<g stroke="none"><circle cx="140" cy="148" r="3.5"/><circle cx="150" cy="142" r="3.5"/><circle cx="146" cy="154" r="3.5"/></g>
<g stroke-width="0.8"><line x1="234" y1="36" x2="174" y2="37"/><line x1="234" y1="82" x2="199" y2="99"/><line x1="234" y1="120" x2="160" y2="138"/><line x1="234" y1="158" x2="134" y2="112"/><line x1="234" y1="196" x2="148" y2="152"/></g>
<g stroke="none" font-size="11.5"><text x="238" y="40">Gai glycoprotein</text><text x="238" y="84">Vỏ ngoài (lipid kép)</text><text x="238" y="124">Vỏ capsid (protein)</text><text x="238" y="162">2 phân tử RNA</text>
<text x="238" y="200">Enzyme phiên mã ngược</text></g>
</svg>`;

export default {
  title: "Virus gây bệnh và cách phòng chống",
  goals: [
    r`Nêu được một số bệnh do virus gây ra ở người, động vật, thực vật và các con đường lây truyền.`,
    r`Trình bày được cấu tạo của HIV, ba giai đoạn phát triển của bệnh AIDS và các biện pháp phòng tránh.`,
    r`Đề xuất được biện pháp phòng chống bệnh do virus; đọc được số liệu theo dõi bệnh nhân và tính được số ca bệnh lây theo chuỗi.`,
  ],
  blocks: [
    { type: "heading", text: "Virus gây bệnh như thế nào?" },
    {
      type: "text",
      text: r`Virus nhân lên trong tế bào, dùng hết nguyên liệu và năng lượng của tế bào, rồi phá vỡ tế bào để thoát ra. Nhiều tế bào bị phá huỷ, cơ quan bị tổn thương; một số virus còn sinh độc tố hoặc làm tế bào biến đổi thành tế bào ung thư (như virus HPV, virus viêm gan B).`,
    },
    {
      type: "key",
      title: "Hai phương thức lây truyền",
      text: r`Lây truyền ngang: virus đi từ cá thể này sang cá thể khác qua đường hô hấp (giọt bắn), tiêu hoá, tiếp xúc, máu, quan hệ tình dục, vết cắn hoặc vết đốt của côn trùng. Lây truyền dọc: virus đi từ mẹ sang con khi mang thai, khi sinh hoặc qua sữa mẹ.`,
    },
    {
      type: "table",
      table: {
        head: ["Bệnh", "Đối tượng", "Đường lây chính"],
        rows: [
          ["Cúm, COVID-19, sởi", "Người", "Hô hấp (giọt bắn, không khí), tiếp xúc"],
          ["Sốt xuất huyết Dengue", "Người", "Muỗi vằn đốt"],
          ["Viêm gan B", "Người", "Máu, quan hệ tình dục, mẹ sang con"],
          ["Dại", "Người, chó, mèo", "Vết cắn, cào của động vật mắc bệnh"],
          ["Lở mồm long móng, dịch tả lợn châu Phi", "Gia súc", "Tiếp xúc, thức ăn, dụng cụ, phương tiện chăn nuôi"],
          ["Vàng lùn, lùn xoắn lá ở lúa", "Thực vật", "Rầy nâu chích hút"],
          ["Khảm thuốc lá", "Thực vật", "Vết thương cơ giới, dụng cụ, tay người"],
        ],
      },
    },
    {
      type: "text",
      text: r`Virus thực vật không tự chui qua được thành cellulose. Chúng vào cây qua vết thương hoặc nhờ côn trùng chích hút (rầy, rệp, bọ phấn) mang vào; rồi lan sang tế bào bên cạnh qua cầu sinh chất. Cây giống nhân vô tính và hạt giống từ cây bệnh cũng mang virus.`,
    },
    { type: "heading", text: "HIV và bệnh AIDS" },
    {
      type: "figure",
      svg: vbHiv,
      caption: r`Cấu tạo của HIV: vỏ ngoài lipid với các gai glycoprotein bám vào thụ thể CD4; bên trong vỏ capsid hình nón chứa 2 phân tử RNA và enzyme phiên mã ngược.`,
    },
    {
      type: "text",
      text: r`HIV (virus gây suy giảm miễn dịch ở người) tấn công chủ yếu tế bào lympho T hỗ trợ, tế bào "chỉ huy" của hệ miễn dịch. Khi số tế bào này giảm mạnh, cơ thể không chống lại được các vi sinh vật bình thường vốn vô hại; người bệnh mắc các bệnh nhiễm trùng cơ hội như lao, viêm phổi, nấm, và một số bệnh ung thư.`,
    },
    {
      type: "table",
      table: {
        head: ["Giai đoạn", "Thời gian", "Đặc điểm"],
        rows: [
          ["Sơ nhiễm (giai đoạn cửa sổ)", "Khoảng 2 tuần đến 3 tháng", "Thường không có triệu chứng rõ hoặc sốt nhẹ như cảm cúm; xét nghiệm có thể chưa phát hiện được nhưng vẫn lây cho người khác"],
          ["Không triệu chứng", "Khoảng 1 đến 10 năm", "Người nhiễm trông khoẻ mạnh; số tế bào T hỗ trợ (CD4) giảm dần"],
          ["AIDS", "Thường vài năm", r`Số tế bào CD4 dưới $200$ tế bào/µL máu; xuất hiện các bệnh cơ hội, dẫn đến tử vong nếu không điều trị`],
        ],
      },
    },
    {
      type: "key",
      title: "HIV lây và không lây qua đường nào?",
      text: r`HIV lây qua ba con đường: máu (dùng chung kim tiêm, truyền máu không an toàn), quan hệ tình dục không an toàn, mẹ sang con. HIV không lây qua bắt tay, ôm, ăn chung, dùng chung nhà vệ sinh hay muỗi đốt. Vì vậy không kì thị, xa lánh người nhiễm HIV.`,
    },
    {
      type: "example",
      q: r`Vì sao muỗi đốt người nhiễm HIV rồi đốt người khác không làm lây HIV, trong khi muỗi lại truyền được virus sốt xuất huyết?`,
      steps: [
        r`Muỗi hút máu vào ruột và tiêu hoá ở đó; khi đốt người khác, muỗi chỉ tiết nước bọt, không bơm máu đã hút trở lại.`,
        r`HIV không nhân lên được trong tế bào muỗi (không có thụ thể phù hợp) và bị phân huỷ trong ruột muỗi.`,
        r`Virus Dengue thì nhân lên được trong cơ thể muỗi, đi đến tuyến nước bọt, nên theo nước bọt vào người bị đốt.`,
        r`Vậy muỗi là vật trung gian truyền virus Dengue nhưng không truyền HIV.`,
      ],
    },
    { type: "heading", text: "Phòng chống bệnh do virus" },
    {
      type: "list",
      items: [
        r`Tiêm vaccine: cách phòng bệnh do virus hiệu quả nhất (sởi, viêm gan B, dại, cúm, COVID-19, HPV...).`,
        r`Cắt đường lây: rửa tay bằng xà phòng, đeo khẩu trang nơi đông người, ăn chín uống sôi; diệt muỗi và lăng quăng; không dùng chung kim tiêm, dao cạo; quan hệ tình dục an toàn.`,
        r`Phát hiện sớm, cách li và điều trị người bệnh; người nhiễm HIV điều trị ARV đều đặn để giữ tải lượng virus rất thấp.`,
        r`Trong chăn nuôi, trồng trọt: dùng giống sạch bệnh, tiêm phòng cho vật nuôi, vệ sinh chuồng trại, diệt côn trùng truyền bệnh, tiêu huỷ cây và vật nuôi bị bệnh đúng quy định.`,
      ],
    },
    {
      type: "example",
      q: r`Một bệnh do virus lây qua đường hô hấp. Giả sử mỗi người bệnh lây cho 2 người mới trong mỗi "lứa" lây truyền và không ai được phòng bệnh. Bắt đầu từ 1 người bệnh, lứa thứ 5 có bao nhiêu người mới mắc?`,
      steps: [
        r`Lứa 1: $1 \cdot 2 = 2$ người mới mắc.`,
        r`Mỗi lứa sau, số người mới mắc gấp đôi lứa trước: lứa $k$ có $2^k$ người.`,
        r`Lứa 5: $2^5 = 32$ người mới mắc.`,
        r`Nếu đeo khẩu trang, tiêm vaccine làm mỗi người chỉ lây cho dưới 1 người, số ca mới sẽ giảm dần và dịch tắt.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Kháng sinh không chữa được bệnh do virus; thuốc kháng virus là loại thuốc khác.`,
        r`HIV là tên virus, AIDS là tên giai đoạn cuối của bệnh. Người nhiễm HIV chưa chắc đã ở giai đoạn AIDS.`,
        r`Ở giai đoạn cửa sổ, xét nghiệm có thể âm tính nhưng người nhiễm vẫn lây cho người khác.`,
        r`Virus RNA (cúm, HIV) biến đổi rất nhanh, nên vaccine cúm phải cập nhật hằng năm và chưa có vaccine HIV hiệu quả.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Người nhiễm HIV ở giai đoạn AIDS dễ mắc nhiều bệnh nhiễm trùng cơ hội vì`,
      options: [
        r`HIV tiết ra độc tố tiêu diệt các cơ quan.`,
        r`HIV phá huỷ tế bào lympho T hỗ trợ, làm hệ miễn dịch suy giảm.`,
        r`HIV biến các vi khuẩn vô hại thành vi khuẩn gây bệnh.`,
        r`HIV làm hồng cầu không vận chuyển được oxygen.`,
      ],
      answer: 1,
      explain: r`Tế bào T hỗ trợ điều phối đáp ứng miễn dịch. Khi số lượng giảm mạnh, cơ thể không chống được cả những vi sinh vật bình thường vô hại, gây ra bệnh cơ hội.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp nào hiệu quả nhất để hạn chế bệnh vàng lùn, lùn xoắn lá trên lúa?`,
      options: [
        r`Phun thuốc kháng sinh lên ruộng lúa.`,
        r`Bón thật nhiều phân đạm.`,
        r`Tưới nhiều nước cho ruộng.`,
        r`Phòng trừ rầy nâu, dùng giống kháng và tiêu huỷ cây bệnh.`,
      ],
      answer: 3,
      explain: r`Virus gây bệnh này do rầy nâu truyền khi chích hút. Cắt đường lây (phòng trừ rầy), dùng giống kháng và loại bỏ nguồn bệnh là biện pháp hiệu quả. Kháng sinh không diệt được virus.`,
    },
    {
      kind: "choice",
      q: r`HIV không lây truyền qua con đường nào sau đây?`,
      options: [
        r`Dùng chung bơm kim tiêm.`,
        r`Mẹ nhiễm HIV truyền sang con.`,
        r`Bắt tay, ăn chung với người nhiễm HIV.`,
        r`Quan hệ tình dục không an toàn.`,
      ],
      answer: 2,
      explain: r`HIV chỉ lây qua máu, quan hệ tình dục không an toàn và từ mẹ sang con. Tiếp xúc thông thường như bắt tay, ăn chung không làm lây HIV.`,
    },
    {
      kind: "tf",
      q: r`Số tế bào T CD4 (tế bào/µL máu) của một người nhiễm HIV không được điều trị được theo dõi như sau: lúc mới nhiễm: $1000$; sau 2 tháng: $550$; sau 1 năm: $800$; sau 4 năm: $600$; sau 8 năm: $350$; sau 11 năm: $150$. Biết người bệnh chuyển sang giai đoạn AIDS khi số CD4 dưới $200$ tế bào/µL.`,
      statements: [
        {
          text: r`Ở năm thứ 11, người này chưa chuyển sang giai đoạn AIDS.`,
          answer: false,
          explain: r`Số CD4 ở năm 11 là $150 < 200$ tế bào/µL, nên người này đã ở giai đoạn AIDS.`,
        },
        {
          text: r`Số CD4 giảm mạnh trong 2 tháng đầu do HIV nhân lên rất nhanh ở giai đoạn sơ nhiễm.`,
          answer: true,
          explain: r`Ở giai đoạn sơ nhiễm, virus nhân lên mạnh, phá huỷ nhiều tế bào T; sau đó hệ miễn dịch kiềm chế được một phần nên CD4 tăng trở lại (800 ở năm 1).`,
        },
        {
          text: r`Từ năm 1 đến năm 8, số CD4 giảm trung bình khoảng 64 tế bào/µL mỗi năm.`,
          answer: true,
          steps: [r`Số CD4 giảm: $800 - 350 = 450$ tế bào/µL trong $8 - 1 = 7$ năm.`, r`$450 : 7 \approx 64{,}3$ tế bào/µL mỗi năm. Phát biểu đúng.`],
        },
        {
          text: r`Nếu được điều trị ARV từ năm thứ nhất, số CD4 của người này sẽ giảm nhanh hơn.`,
          answer: false,
          explain: r`ARV ngăn HIV nhân lên, nên tế bào T ít bị phá huỷ; số CD4 được giữ ổn định hoặc tăng lên, không giảm nhanh hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bệnh do virus lây theo chuỗi: mỗi người bệnh lây cho đúng 3 người mới ở lứa tiếp theo. Bắt đầu từ 1 người bệnh, tính tổng số người đã mắc bệnh sau 4 lứa lây truyền (kể cả người đầu tiên).`,
      answer: "121",
      steps: [
        r`Người đầu tiên: 1. Lứa 1: 3. Lứa 2: $3^2 = 9$. Lứa 3: $3^3 = 27$. Lứa 4: $3^4 = 81$.`,
        r`Tổng $= 1 + 3 + 9 + 27 + 81 = 121$ người.`,
      ],
    },
    {
      kind: "short",
      q: r`Một người nhiễm HIV không điều trị, sau giai đoạn sơ nhiễm có số tế bào CD4 là $760$ tế bào/µL và giảm đều $70$ tế bào/µL mỗi năm. Sau bao nhiêu năm thì số CD4 giảm xuống còn $200$ tế bào/µL?`,
      answer: "8",
      steps: [
        r`Số CD4 cần giảm: $760 - 200 = 560$ tế bào/µL.`,
        r`Số năm $= 560 : 70 = 8$ năm.`,
      ],
    },
  ],
};

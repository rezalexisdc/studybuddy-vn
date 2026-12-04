// Công nghệ 12 (Nông nghiệp), chương 3: Khai thác tài nguyên rừng bền vững.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Khai thác tài nguyên rừng bền vững",
  goals: [
    r`Phân biệt được ba kiểu khai thác rừng: khai thác trắng, khai thác dần, khai thác chọn; nêu được ưu, nhược điểm và nơi áp dụng của mỗi kiểu.`,
    r`Trình bày được các cách phục hồi rừng sau khai thác.`,
    r`Tính được cường độ khai thác và kiểm tra một kế hoạch khai thác có bền vững hay không.`,
  ],
  blocks: [
    { type: "heading", text: "Khai thác bền vững là gì?" },
    {
      type: "text",
      text: r`Khai thác rừng là lấy gỗ và lâm sản từ rừng. Khai thác bền vững là khai thác sao cho rừng vẫn tồn tại và tự phục hồi được: lượng gỗ lấy ra không vượt quá lượng gỗ rừng lớn thêm, khai thác xong thì phục hồi rừng ngay, và giữ được đất, nước, đa dạng sinh học của khu rừng.`,
    },
    {
      type: "key",
      title: "Nguyên tắc",
      text: r`Lấy ra không nhiều hơn phần rừng tạo thêm. Khai thác đến đâu, phục hồi đến đó. Rừng phòng hộ và rừng đặc dụng chỉ được tác động rất hạn chế, theo đúng quy định.`,
    },

    { type: "heading", text: "Ba kiểu khai thác" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 150 L21 142 L29 142 L29 150"/><path d="M41 150 L41 142 L49 142 L49 150"/><path d="M61 150 L61 142 L69 142 L69 150"/><path d="M81 150 L81 142 L89 142 L89 150"/><path d="M135 150 L135 100"/><circle cx="135" cy="90" r="12"/><path d="M151 150 L151 142 L159 142 L159 150"/><path d="M175 150 L175 100"/><circle cx="175" cy="90" r="12"/><path d="M191 150 L191 142 L199 142 L199 150"/><path d="M241 150 L241 142 L249 142 L249 150"/><path d="M265 150 L265 120"/><circle cx="265" cy="114" r="8"/><path d="M285 150 L285 95"/><circle cx="285" cy="84" r="13"/><path d="M305 150 L305 132"/><circle cx="305" cy="128" r="6"/><path d="M5 150 L335 150"/><path d="M115 20 L115 170" stroke-dasharray="4 4" stroke-width="1"/><path d="M225 20 L225 170" stroke-dasharray="4 4" stroke-width="1"/></g><g fill="currentColor" font-size="11" text-anchor="middle"><text x="60" y="185" font-weight="bold">Khai thác trắng</text><text x="60" y="200" font-size="10">Chặt hết trong một lần</text><text x="170" y="185" font-weight="bold">Khai thác dần</text><text x="170" y="200" font-size="10">Chặt một phần mỗi lần</text><text x="280" y="185" font-weight="bold">Khai thác chọn</text><text x="280" y="200" font-size="10">Chặt cây già, đủ cỡ</text></g></svg>`,
      caption: "Khu rừng ngay sau một lần chặt theo ba kiểu khai thác",
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Khai thác trắng", "Khai thác dần", "Khai thác chọn"],
        rows: [
          ["Cách chặt", "Chặt hết cây trong một lần", "Chặt hết cây qua nhiều lần (thường 3 - 4 lần), mỗi lần cách nhau vài năm", "Chỉ chặt cây già, cây sâu bệnh, cây đã đủ cỡ; giữ lại cây non, cây đang lớn, cây mẹ"],
          ["Ưu điểm", "Đơn giản, dễ tổ chức, dễ cơ giới hoá; năng suất cao, chi phí thấp; trồng lại dễ, thay được giống tốt hơn", "Trong thời gian khai thác đất vẫn có cây che phủ; cây mẹ gieo hạt, cây con mọc dưới tán được che bóng", "Rừng luôn được che phủ, giữ đất, giữ nước và đa dạng sinh học tốt nhất"],
          ["Nhược điểm", "Đất bị trống, dễ xói mòn, lũ, sạt lở; ảnh hưởng xấu đến môi trường và các loài sống trong rừng", "Kĩ thuật phức tạp hơn; chặt cây lớn dễ làm đổ gãy cây con", "Sản lượng mỗi lần ít; kĩ thuật phức tạp, chi phí cao; dễ làm hư hại cây còn lại"],
          ["Áp dụng", "Rừng trồng sản xuất đều tuổi, nơi đất ít dốc", "Rừng có loài cây tái sinh tự nhiên tốt dưới tán", "Rừng tự nhiên nhiều tầng, khác tuổi; rừng cần giữ chức năng phòng hộ"],
          ["Phục hồi", "Trồng lại rừng", "Tái sinh tự nhiên là chính", "Tái sinh tự nhiên là chính"],
        ],
      },
    },

    { type: "heading", text: "Phục hồi rừng sau khai thác" },
    {
      type: "list",
      items: [
        r`Trồng lại rừng: dùng sau khai thác trắng. Xử lí cành nhánh, làm đất và trồng ngay trong mùa trồng tiếp theo để đất không bị bỏ trống lâu.`,
        r`Tái sinh tự nhiên: hạt từ cây mẹ rơi xuống nảy mầm, hoặc gốc cây chặt đâm chồi, tạo thành lớp cây con thay thế. Dùng sau khai thác dần và khai thác chọn.`,
        r`Xúc tiến tái sinh tự nhiên: con người giúp tái sinh diễn ra tốt hơn, như phát dọn cây bụi, dây leo, xới đất quanh cây mẹ cho hạt dễ nảy mầm, trồng bổ sung ở chỗ thiếu cây, bảo vệ cây con.`,
      ],
    },
    {
      type: "text",
      text: r`Dù khai thác kiểu nào, khi khai thác cũng cần chặt cho cây đổ đúng hướng, hạn chế làm gãy cây còn lại, làm đường vận chuyển ít gây xói mòn, và tận dụng hết gỗ để giảm lãng phí.`,
    },

    { type: "heading", text: "Tính cường độ khai thác" },
    {
      type: "key",
      title: "Công thức",
      text: r`Cường độ khai thác (%) = lượng gỗ chặt (m³/ha) : trữ lượng rừng trước khi chặt (m³/ha) × 100. Một kế hoạch khai thác chọn được coi là bền vững về gỗ khi lượng gỗ chặt mỗi lần không vượt quá lượng gỗ rừng lớn thêm giữa hai lần chặt.`,
    },
    {
      type: "example",
      q: r`Một khu rừng tự nhiên có trữ lượng 160 m³/ha. Kế hoạch khai thác chọn 24 m³/ha mỗi lần, hai lần chặt cách nhau 10 năm. Rừng lớn thêm trung bình 2,5 m³/ha mỗi năm. Tính cường độ khai thác và cho biết kế hoạch có bền vững về gỗ không.`,
      steps: [
        r`Cường độ khai thác: $24 : 160 \times 100 = 15\%$.`,
        r`Lượng gỗ rừng lớn thêm trong 10 năm: $2{,}5 \times 10 = 25$ m³/ha.`,
        r`So sánh: lượng chặt mỗi lần 24 m³/ha nhỏ hơn lượng lớn thêm 25 m³/ha.`,
        r`Kết luận: cường độ khai thác 15%; kế hoạch bền vững về gỗ vì sau mỗi 10 năm rừng tạo lại nhiều hơn phần đã lấy ra.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kiểu khai thác nào chặt hết cây rừng trong một lần, sau đó phải trồng lại rừng?`,
      options: [r`Khai thác chọn.`, r`Khai thác dần.`, r`Khai thác trắng.`, r`Tỉa thưa.`],
      answer: 2,
      explain: r`Khai thác trắng chặt toàn bộ cây trong một lần, đất trống nên phải trồng lại rừng. Khai thác dần chặt hết qua nhiều lần, khai thác chọn chỉ chặt một số cây.`,
    },
    {
      kind: "choice",
      q: r`Với một khu rừng tự nhiên nhiều tầng, cây nhiều tuổi khác nhau, ở vùng đầu nguồn, kiểu khai thác phù hợp nhất là`,
      options: [
        r`khai thác chọn.`,
        r`khai thác trắng toàn bộ.`,
        r`khai thác trắng rồi để đất trống.`,
        r`đốt rừng rồi trồng lại.`,
      ],
      answer: 0,
      explain: r`Khai thác chọn chỉ lấy cây già, cây đủ cỡ, rừng luôn có cây che phủ nên vẫn giữ đất, giữ nước. Khai thác trắng ở đầu nguồn gây xói mòn, lũ.`,
    },
    {
      kind: "choice",
      q: r`Việc nào sau đây là xúc tiến tái sinh tự nhiên?`,
      options: [
        r`Chặt toàn bộ cây mẹ để lấy gỗ.`,
        r`Thả trâu bò vào khu rừng vừa khai thác.`,
        r`Đốt sạch thực bì kể cả cây con.`,
        r`Phát dây leo, cây bụi và xới đất quanh cây mẹ để hạt rơi xuống dễ nảy mầm.`,
      ],
      answer: 3,
      explain: r`Xúc tiến tái sinh là giúp hạt và cây con có điều kiện mọc. Chặt cây mẹ, thả trâu bò hay đốt sạch đều phá lớp cây tái sinh.`,
    },
    {
      kind: "tf",
      q: r`Một công ty có 50 ha rừng keo trồng đều tuổi trên đất ít dốc, trữ lượng 140 m³/ha, đã đến tuổi khai thác. Công ty định khai thác trắng rồi trồng lại.`,
      statements: [
        {
          text: r`Khai thác trắng phù hợp với rừng trồng sản xuất đều tuổi, đất ít dốc như rừng này.`,
          answer: true,
          explain: r`Rừng trồng đều tuổi, cây cùng cỡ, đất ít dốc nên khai thác trắng đơn giản, năng suất cao và ít gây xói mòn hơn ở đất dốc.`,
        },
        {
          text: r`Tổng lượng gỗ khai thác được là 7 000 m³.`,
          answer: true,
          steps: [r`Tổng lượng gỗ: $140 \times 50 = 7\,000$ m³.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Sau khai thác, công ty có thể để đất trống vài năm rồi mới trồng lại mà không ảnh hưởng gì.`,
          answer: false,
          explain: r`Đất trống lâu sẽ bị xói mòn, bạc màu, cỏ dại lấn. Phải trồng lại ngay trong mùa trồng tiếp theo.`,
        },
        {
          text: r`Khai thác trắng giữ đa dạng sinh học tốt hơn khai thác chọn.`,
          answer: false,
          explain: r`Khai thác chọn luôn giữ lại một phần rừng nên giữ đa dạng sinh học tốt hơn. Khai thác trắng làm mất toàn bộ tán rừng trong một lần.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một khu rừng có trữ lượng 180 m³/ha. Người ta khai thác chọn 27 m³/ha. Cường độ khai thác là`,
      options: [r`27%.`, r`15%.`, r`153%.`, r`85%.`],
      answer: 1,
      steps: [
        r`Cường độ khai thác = lượng gỗ chặt : trữ lượng × 100.`,
        r`$27 : 180 \times 100 = 15\%$.`,
        r`Vậy cường độ khai thác là 15%. Con số 85% là phần trữ lượng còn lại sau khi chặt, không phải cường độ khai thác.`,
      ],
    },
  ],
};

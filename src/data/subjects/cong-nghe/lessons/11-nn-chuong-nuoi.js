// Công nghệ 11 (Nông nghiệp), chương 5: Chuồng nuôi và vệ sinh trong chăn nuôi.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Chuồng nuôi và vệ sinh trong chăn nuôi",
  goals: [
    r`Nêu được vai trò của chuồng nuôi và các yêu cầu kĩ thuật khi xây chuồng.`,
    r`Phân biệt được chuồng kín và chuồng hở.`,
    r`Trình bày được các biện pháp vệ sinh chuồng trại và vệ sinh trong chăn nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "1. Vai trò của chuồng nuôi" },
    {
      type: "list",
      items: [
        r`Bảo vệ vật nuôi khỏi nắng, mưa, gió rét, thú dữ.`,
        r`Tạo tiểu khí hậu phù hợp (nhiệt độ, độ ẩm, độ thoáng, ánh sáng) để vật nuôi khoẻ, lớn nhanh.`,
        r`Giúp quản lí đàn, cho ăn, chăm sóc, thu gom chất thải thuận tiện; hạn chế lây lan mầm bệnh và ô nhiễm môi trường.`,
      ],
    },

    { type: "heading", text: "2. Yêu cầu kĩ thuật của chuồng nuôi" },
    {
      type: "table",
      table: {
        head: ["Yêu cầu", "Nội dung"],
        rows: [
          ["Địa điểm", "Cao ráo, dễ thoát nước; xa khu dân cư, trường học, nguồn nước sinh hoạt; thuận tiện đường đi, có nguồn điện, nước sạch"],
          ["Hướng chuồng", "Ở nước ta nên chọn hướng nam hoặc đông nam: mùa hè đón gió mát, mùa đông tránh gió bấc lạnh; buổi sáng nắng chiếu vào, buổi chiều tránh nắng gắt hướng tây"],
          ["Nền chuồng", "Cao hơn mặt đất xung quanh, chắc, không trơn, có độ dốc vừa phải để nước tiểu, nước rửa chảy về rãnh thoát"],
          ["Tường, mái", "Tường chắc, dễ cọ rửa; mái che kín mưa, cách nhiệt tốt, có độ cao đủ thoáng"],
          ["Diện tích", "Đủ chỗ cho số vật nuôi, không nhốt quá chật"],
          ["Thiết bị", "Máng ăn, máng uống phù hợp; hệ thống thu gom, xử lí chất thải"],
        ],
      },
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg"><defs><marker id="cn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="105" y="85" width="110" height="60"/><path d="M160 145v40M160 85v-40M105 115h-40M215 115h40" stroke-dasharray="3 3"/><path d="M290 40l-70 40" marker-end="url(#cn-arrow)"/><path d="M290 190l-70-40" marker-end="url(#cn-arrow)"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="160" y="119">Chuồng</text><text x="160" y="135">(mặt trước)</text><text x="160" y="40">Bắc</text><text x="160" y="200">Nam</text><text x="52" y="119">Tây</text><text x="285" y="119">Đông</text><text x="245" y="24">Gió bấc mùa đông</text><text x="245" y="214">Gió mát mùa hè</text></g></svg>`,
      caption: "Chuồng quay mặt về hướng nam hoặc đông nam: mùa hè đón gió mát từ phía đông nam, mùa đông gió bấc thổi vào lưng chuồng",
    },

    { type: "heading", text: "3. Chuồng kín và chuồng hở" },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Chuồng hở (thông thoáng tự nhiên)", "Chuồng kín"],
        rows: [
          ["Cấu tạo", "Xung quanh để thoáng hoặc có rèm che, dùng gió trời", "Kín xung quanh; dùng quạt hút và tấm làm mát (giàn mát) để điều hoà"],
          ["Ưu điểm", "Chi phí xây dựng và vận hành thấp", "Chủ động nhiệt độ, độ ẩm; vật nuôi ít stress, lớn nhanh; hạn chế côn trùng, chim mang mầm bệnh"],
          ["Nhược điểm", "Phụ thuộc thời tiết; khó kiểm soát dịch bệnh", "Đầu tư lớn, tốn điện; mất điện kéo dài rất nguy hiểm nếu không có máy phát dự phòng"],
          ["Phù hợp", "Chăn nuôi nông hộ, quy mô nhỏ", "Trang trại quy mô lớn, chăn nuôi công nghiệp, công nghệ cao"],
        ],
      },
    },

    { type: "heading", text: "4. Vệ sinh trong chăn nuôi" },
    {
      type: "list",
      items: [
        r`Vệ sinh chuồng trại: dọn phân, cọ rửa chuồng hằng ngày; định kì sát trùng chuồng, dụng cụ bằng thuốc sát trùng hoặc vôi.`,
        r`Cùng vào cùng ra: nhập cả lứa cùng lúc, xuất cả lứa cùng lúc; sau mỗi lứa dọn sạch, sát trùng và để trống chuồng một thời gian trước khi nuôi lứa mới.`,
        r`Vệ sinh thức ăn, nước uống: thức ăn không mốc, nước sạch; rửa máng ăn, máng uống thường xuyên.`,
        r`Vệ sinh thân thể vật nuôi: tắm chải cho trâu bò, lợn khi trời nóng; diệt ve, rận.`,
        r`Vệ sinh người và phương tiện: hố sát trùng ở cổng; thay quần áo, ủng trước khi vào chuồng.`,
        r`Thu gom, xử lí chất thải đúng cách: không xả thẳng ra môi trường.`,
      ],
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Chuồng tốt = địa điểm cao ráo, xa dân cư + hướng nam hoặc đông nam + nền khô, dốc thoát nước + mái che tốt + đủ diện tích. Vệ sinh tốt là "phòng bệnh hơn chữa bệnh" bằng cách cắt đường sống của mầm bệnh.`,
    },

    {
      type: "example",
      q: r`Một hộ định nuôi 50 con lợn thịt, mỗi con cần khoảng 1,2 m² diện tích chuồng. Lối đi và rãnh thoát nước chiếm thêm 20% diện tích ô nuôi. Tính tổng diện tích chuồng cần xây, và nêu hướng chuồng nên chọn.`,
      steps: [
        r`Diện tích ô nuôi: $50 \times 1{,}2 = 60$ m².`,
        r`Lối đi và rãnh: $60 \times 20\% = 12$ m².`,
        r`Tổng diện tích: $60 + 12 = 72$ m².`,
        r`Hướng chuồng: nam hoặc đông nam để mát về mùa hè, ấm về mùa đông, tránh nắng chiều.`,
        r`Kết luận: cần khoảng 72 m² chuồng, quay về hướng nam hoặc đông nam.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở Việt Nam, hướng chuồng nuôi nên chọn là`,
      options: [r`hướng tây.`, r`hướng nam hoặc đông nam.`, r`hướng bắc.`, r`hướng tây bắc.`],
      answer: 1,
      explain: r`Hướng nam, đông nam đón gió mát mùa hè, tránh gió bấc mùa đông và nắng chiều gay gắt từ hướng tây.`,
    },
    {
      kind: "choice",
      q: r`Ưu điểm của chuồng kín so với chuồng hở là`,
      options: [
        r`chi phí xây dựng thấp hơn.`,
        r`không cần dùng điện.`,
        r`chủ động điều chỉnh nhiệt độ, độ ẩm, hạn chế mầm bệnh từ bên ngoài.`,
        r`phù hợp nhất với chăn nuôi nông hộ nhỏ lẻ.`,
      ],
      answer: 2,
      explain: r`Chuồng kín dùng quạt, giàn mát để điều khiển tiểu khí hậu và ngăn côn trùng, chim. Đổi lại nó tốn vốn, tốn điện, hợp với trang trại lớn.`,
    },
    {
      kind: "tf",
      q: r`Về yêu cầu kĩ thuật và vệ sinh chuồng nuôi:`,
      statements: [
        {
          text: r`Nền chuồng nên thấp hơn mặt đất xung quanh để giữ ấm.`,
          answer: false,
          explain: r`Nền phải cao hơn mặt đất xung quanh để không bị ngập, ẩm; có độ dốc để nước thoát.`,
        },
        {
          text: r`Chuồng nuôi nên đặt xa khu dân cư và nguồn nước sinh hoạt.`,
          answer: true,
          explain: r`Để tránh mùi, ô nhiễm và lây bệnh cho người.`,
        },
        {
          text: r`Nuôi cùng vào cùng ra giúp có thời gian sát trùng và để trống chuồng giữa các lứa.`,
          answer: true,
          explain: r`Khi cả lứa xuất cùng lúc, chuồng trống hoàn toàn nên làm sạch, sát trùng triệt để được, cắt vòng lây bệnh giữa các lứa.`,
        },
        {
          text: r`Chuồng kín vẫn an toàn khi mất điện kéo dài mà không có máy phát dự phòng.`,
          answer: false,
          explain: r`Mất điện thì quạt ngừng, chuồng kín nóng và thiếu không khí rất nhanh, vật nuôi có thể chết hàng loạt.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một trại gà cần chuồng cho 2 000 con gà thịt, mật độ 8 con/m². Diện tích nền chuồng cần là`,
      options: [r`250 m².`, r`16 000 m².`, r`200 m².`, r`2 008 m².`],
      answer: 0,
      steps: [
        r`Diện tích = số con : mật độ.`,
        r`$2\,000 : 8 = 250$ m².`,
        r`Đáp án 250 m². Con số 16 000 là do nhân thay vì chia.`,
      ],
    },
    {
      kind: "choice",
      q: r`Việc đặt hố sát trùng ở cổng trại nhằm mục đích`,
      options: [
        r`giữ ấm cho vật nuôi.`,
        r`trang trí lối vào.`,
        r`thu gom nước tiểu.`,
        r`diệt mầm bệnh bám ở bánh xe, giày dép trước khi vào trại.`,
      ],
      answer: 3,
      explain: r`Hố sát trùng là một biện pháp an toàn sinh học, ngăn mầm bệnh theo người và xe vào trại.`,
    },
  ],
};

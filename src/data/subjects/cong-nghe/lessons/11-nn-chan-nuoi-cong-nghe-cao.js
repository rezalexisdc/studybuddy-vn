// Công nghệ 11 (Nông nghiệp), chương 5: Chăn nuôi công nghệ cao.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Chăn nuôi công nghệ cao",
  goals: [
    r`Nêu được khái niệm và đặc điểm của chăn nuôi công nghệ cao.`,
    r`Mô tả được một số công nghệ dùng trong chăn nuôi công nghệ cao: chuồng kín điều khiển tự động, cảm biến, cho ăn uống tự động, quản lí bằng phần mềm.`,
    r`Đánh giá được ưu điểm và hạn chế của chăn nuôi công nghệ cao.`,
  ],
  blocks: [
    { type: "heading", text: "1. Chăn nuôi công nghệ cao là gì?" },
    {
      type: "text",
      text: r`Chăn nuôi công nghệ cao là chăn nuôi có ứng dụng các công nghệ hiện đại (tự động hoá, cảm biến, internet kết nối vạn vật, công nghệ sinh học, phần mềm quản lí...) vào nhiều khâu, từ giống, thức ăn, chuồng trại đến xử lí chất thải, nhằm tạo năng suất, chất lượng và hiệu quả cao, giảm sức lao động và thân thiện với môi trường.`,
    },

    { type: "heading", text: "2. Các công nghệ thường dùng" },
    {
      type: "table",
      table: {
        head: ["Công nghệ", "Làm gì", "Lợi ích"],
        rows: [
          ["Chuồng kín, giàn mát và quạt hút", "Không khí được hút qua tấm làm mát ướt rồi qua chuồng", "Giữ nhiệt độ ổn định, vật nuôi không bị sốc nóng"],
          ["Cảm biến", "Đo nhiệt độ, độ ẩm, nồng độ khí ammonia, carbon dioxide trong chuồng", "Tự bật, tắt quạt, sưởi, giàn mát; báo động qua điện thoại khi vượt ngưỡng"],
          ["Cho ăn, uống tự động", "Silo chứa thức ăn, băng tải hoặc ống dẫn tới máng; núm uống tự động", "Cho ăn đúng lượng, đúng giờ; giảm rơi vãi, giảm công"],
          ["Chip, thẻ tai điện tử (RFID)", "Nhận diện từng con, ghi lượng ăn, khối lượng, sức khoẻ", "Theo dõi riêng từng con, phát hiện sớm con bất thường"],
          ["Robot, máy móc", "Vắt sữa tự động, thu trứng bằng băng chuyền, dọn phân tự động", "Năng suất lao động cao, vệ sinh tốt"],
          ["Phần mềm, dữ liệu lớn", "Quản lí đàn, lịch tiêm, thức ăn, xuất nhập; phân tích dữ liệu", "Ra quyết định chính xác; truy xuất nguồn gốc"],
          ["Xử lí chất thải hiện đại", "Biogas, máy ép tách phân, chế phẩm vi sinh", "Giảm ô nhiễm, tạo năng lượng và phân bón"],
        ],
      },
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg"><defs><marker id="cncc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="60" y="40" width="220" height="90"/><path d="M60 50v70" stroke-dasharray="2 3" stroke-width="6"/><circle cx="280" cy="85" r="14"/><path d="M272 85h16M280 77v16"/><path d="M10 85h40" marker-end="url(#cncc-arrow)"/><path d="M110 85h110" marker-end="url(#cncc-arrow)"/><path d="M300 85h34" marker-end="url(#cncc-arrow)"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="30" y="75">Gió</text><text x="60" y="150">Tấm làm mát</text><text x="165" y="75">Không khí mát qua chuồng</text><text x="280" y="150">Quạt hút</text><text x="170" y="28">Chuồng kín</text></g></svg>`,
      caption: "Chuồng kín làm mát: quạt hút ở một đầu kéo không khí qua tấm làm mát ướt ở đầu kia",
    },

    { type: "heading", text: "3. Ưu điểm và hạn chế" },
    {
      type: "table",
      table: {
        head: ["Ưu điểm", "Hạn chế"],
        rows: [
          ["Năng suất, chất lượng cao và đồng đều", "Vốn đầu tư ban đầu rất lớn"],
          ["Tiết kiệm lao động, thức ăn, nước", "Cần người lao động có trình độ kĩ thuật"],
          ["Kiểm soát dịch bệnh tốt, ít dùng thuốc", "Phụ thuộc vào điện và thiết bị; sự cố mất điện rất nguy hiểm"],
          ["Ít ô nhiễm, truy xuất được nguồn gốc", "Thường phù hợp với trang trại quy mô lớn"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Chăn nuôi công nghệ cao = chuồng kín điều khiển tự động + cảm biến và IoT + cho ăn uống tự động + quản lí bằng phần mềm + giống tốt, thức ăn chuẩn + xử lí chất thải hiện đại. Mục tiêu: năng suất cao, sản phẩm an toàn, ít người làm, ít ô nhiễm.`,
    },

    {
      type: "example",
      q: r`Một trại gà đẻ nuôi 20 000 con trong chuồng lồng tầng có băng chuyền thu trứng tự động. Tỉ lệ đẻ trung bình là 85%. Trứng bán 2 000 đồng/quả. Tính số trứng và doanh thu mỗi ngày.`,
      steps: [
        r`Tỉ lệ đẻ 85% nghĩa là mỗi ngày trung bình 85 trên 100 con đẻ một quả.`,
        r`Số trứng mỗi ngày: $20\,000 \times 85\% = 17\,000$ quả.`,
        r`Doanh thu mỗi ngày: $17\,000 \times 2\,000 = 34\,000\,000$ đồng.`,
        r`Băng chuyền thu trứng giúp gom 17 000 quả mỗi ngày nhanh, sạch, ít vỡ mà cần rất ít người.`,
        r`Kết luận: khoảng 17 000 quả trứng, doanh thu 34 triệu đồng mỗi ngày.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong chăn nuôi công nghệ cao, cảm biến trong chuồng dùng để`,
      options: [
        r`thay thế hoàn toàn thức ăn.`,
        r`đo nhiệt độ, độ ẩm, khí độc để tự động điều chỉnh thiết bị và cảnh báo.`,
        r`tiêm vaccine cho vật nuôi.`,
        r`tăng số lứa đẻ mỗi năm của vật nuôi.`,
      ],
      answer: 1,
      explain: r`Cảm biến thu số liệu môi trường chuồng, nối với bộ điều khiển để bật tắt quạt, sưởi, giàn mát và gửi cảnh báo.`,
    },
    {
      kind: "choice",
      q: r`Hạn chế lớn nhất của chăn nuôi công nghệ cao là`,
      options: [
        r`năng suất thấp.`,
        r`khó truy xuất nguồn gốc.`,
        r`tốn nhiều lao động phổ thông.`,
        r`vốn đầu tư lớn và cần người lao động có trình độ kĩ thuật.`,
      ],
      answer: 3,
      explain: r`Chăn nuôi công nghệ cao cho năng suất cao, ít lao động, dễ truy xuất; điểm khó là vốn lớn và đòi hỏi trình độ.`,
    },
    {
      kind: "tf",
      q: r`Một trang trại bò sữa dùng robot vắt sữa và thẻ tai điện tử cho mỗi con bò.`,
      statements: [
        {
          text: r`Thẻ tai điện tử giúp nhận diện và ghi số liệu riêng của từng con bò.`,
          answer: true,
          explain: r`Mỗi thẻ có mã riêng, hệ thống đọc mã để ghi lượng sữa, lượng ăn, sức khoẻ của từng con.`,
        },
        {
          text: r`Nếu một con bò cho sữa giảm đột ngột, hệ thống có thể giúp phát hiện sớm để kiểm tra sức khoẻ.`,
          answer: true,
          explain: r`Số liệu từng ngày được so sánh, con có biểu hiện bất thường sẽ được đánh dấu để kiểm tra.`,
        },
        {
          text: r`Dùng robot vắt sữa thì không cần vệ sinh chuồng trại nữa.`,
          answer: false,
          explain: r`Robot chỉ làm khâu vắt sữa; vệ sinh chuồng trại và an toàn sinh học vẫn bắt buộc.`,
        },
        {
          text: r`Trang trại có 200 con bò, mỗi con cho trung bình 25 kg sữa mỗi ngày thì sản lượng là 500 kg sữa mỗi ngày.`,
          answer: false,
          steps: [r`$200 \times 25 = 5\,000$ kg sữa mỗi ngày.`, r`Không phải 500 kg. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trong chuồng kín làm mát, không khí đi vào chuồng qua`,
      options: [
        r`tấm làm mát ướt ở một đầu, rồi được quạt hút ở đầu kia kéo ra ngoài.`,
        r`mái chuồng mở toang.`,
        r`các cửa sổ mở hai bên.`,
        r`hố sát trùng ở cổng.`,
      ],
      answer: 0,
      explain: r`Quạt hút tạo áp suất thấp trong chuồng, kéo không khí đi qua tấm làm mát ướt; nước bay hơi làm không khí mát hơn.`,
    },
    {
      kind: "choice",
      q: r`Một chuồng gà đẻ có 12 000 con, tỉ lệ đẻ 90%. Số trứng thu được mỗi ngày là`,
      options: [r`1 200 quả.`, r`13 333 quả.`, r`10 800 quả.`, r`10 080 quả.`],
      answer: 2,
      steps: [
        r`Số trứng = số gà × tỉ lệ đẻ.`,
        r`$12\,000 \times 90\% = 10\,800$ quả.`,
        r`Đáp án 10 800 quả.`,
      ],
    },
  ],
};

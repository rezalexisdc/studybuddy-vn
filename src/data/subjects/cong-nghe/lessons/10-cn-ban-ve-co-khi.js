// Công nghệ 10 (Công nghiệp), chương 2: Bản vẽ cơ khí (bản vẽ chi tiết, bản vẽ lắp).
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const BUSH = r`<svg viewBox="0 0 410 200" xmlns="http://www.w3.org/2000/svg" font-size="11">
<line x1="60" y1="54" x2="67" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="60" y1="61" x2="74" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="60" y1="68" x2="81" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="64" y1="71" x2="88" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="71" y1="71" x2="95" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="78" y1="71" x2="102" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="85" y1="71" x2="109" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="92" y1="71" x2="116" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="99" y1="71" x2="123" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="106" y1="71" x2="130" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="113" y1="71" x2="137" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="120" y1="71" x2="144" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="127" y1="71" x2="151" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="134" y1="71" x2="158" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="141" y1="71" x2="165" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="148" y1="71" x2="172" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="155" y1="71" x2="179" y2="47" stroke="currentColor" stroke-width="0.8"/><line x1="162" y1="71" x2="180" y2="53" stroke="currentColor" stroke-width="0.8"/><line x1="169" y1="71" x2="180" y2="60" stroke="currentColor" stroke-width="0.8"/><line x1="176" y1="71" x2="180" y2="67" stroke="currentColor" stroke-width="0.8"/>
<line x1="60" y1="126" x2="67" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="60" y1="133" x2="74" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="60" y1="140" x2="81" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="64" y1="143" x2="88" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="71" y1="143" x2="95" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="78" y1="143" x2="102" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="85" y1="143" x2="109" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="92" y1="143" x2="116" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="99" y1="143" x2="123" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="106" y1="143" x2="130" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="113" y1="143" x2="137" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="120" y1="143" x2="144" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="127" y1="143" x2="151" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="134" y1="143" x2="158" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="141" y1="143" x2="165" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="148" y1="143" x2="172" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="155" y1="143" x2="179" y2="119" stroke="currentColor" stroke-width="0.8"/><line x1="162" y1="143" x2="180" y2="125" stroke="currentColor" stroke-width="0.8"/><line x1="169" y1="143" x2="180" y2="132" stroke="currentColor" stroke-width="0.8"/><line x1="176" y1="143" x2="180" y2="139" stroke="currentColor" stroke-width="0.8"/>
<polygon points="60,47 180,47 180,143 60,143" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>
<line x1="60" y1="71" x2="180" y2="71" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="119" x2="180" y2="119" stroke="currentColor" stroke-width="2"/>
<line x1="52" y1="95" x2="188" y2="95" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/>
<line x1="60" y1="147" x2="60" y2="170" stroke="currentColor" stroke-width="1"/>
<line x1="180" y1="147" x2="180" y2="170" stroke="currentColor" stroke-width="1"/>
<line x1="60" y1="165" x2="180" y2="165" stroke="currentColor" stroke-width="1"/><polygon points="60,165 67.0,162.5 67.0,167.5" fill="currentColor"/><polygon points="180,165 173.0,167.5 173.0,162.5" fill="currentColor"/><text x="120" y="161" fill="currentColor" text-anchor="middle">50</text>
<line x1="56" y1="47" x2="33" y2="47" stroke="currentColor" stroke-width="1"/>
<line x1="56" y1="143" x2="33" y2="143" stroke="currentColor" stroke-width="1"/>
<line x1="38" y1="47" x2="38" y2="143" stroke="currentColor" stroke-width="1"/><polygon points="38,47 40.5,54.0 35.5,54.0" fill="currentColor"/><polygon points="38,143 35.5,136.0 40.5,136.0" fill="currentColor"/><text x="34" y="95" fill="currentColor" text-anchor="middle" transform="rotate(-90 34 95)">Ø40</text>
<line x1="184" y1="71" x2="207" y2="71" stroke="currentColor" stroke-width="1"/>
<line x1="184" y1="119" x2="207" y2="119" stroke="currentColor" stroke-width="1"/>
<line x1="202" y1="71" x2="202" y2="119" stroke="currentColor" stroke-width="1"/><polygon points="202,71 204.5,78.0 199.5,78.0" fill="currentColor"/><polygon points="202,119 199.5,112.0 204.5,112.0" fill="currentColor"/><text x="198" y="95" fill="currentColor" text-anchor="middle" transform="rotate(-90 198 95)">Ø20</text>
<text x="250" y="40" fill="currentColor" font-weight="bold">Yêu cầu kĩ thuật:</text>
<text x="250" y="56" fill="currentColor">1. Làm tù cạnh sắc.</text>
<text x="250" y="72" fill="currentColor">2. Mạ kẽm.</text>
<rect x="246" y="130" width="150" height="54" stroke="currentColor" fill="none" stroke-width="2"/>
<line x1="246" y1="148" x2="396" y2="148" stroke="currentColor" stroke-width="1"/>
<line x1="246" y1="166" x2="396" y2="166" stroke="currentColor" stroke-width="1"/>
<line x1="320" y1="130" x2="320" y2="184" stroke="currentColor" stroke-width="1"/>
<text x="252" y="143" fill="currentColor" font-weight="bold">ỐNG LÓT</text>
<text x="324" y="143" fill="currentColor">Tỉ lệ 1:1</text>
<text x="252" y="161" fill="currentColor">Vật liệu: thép</text>
<text x="324" y="161" fill="currentColor">Số lượng: 1</text>
<text x="252" y="179" fill="currentColor">Người vẽ</text>
<text x="324" y="179" fill="currentColor">Kiểm tra</text>
</svg>`;

export default {
  title: "Bản vẽ cơ khí: bản vẽ chi tiết và bản vẽ lắp",
  goals: [
    r`Nêu được nội dung và công dụng của bản vẽ chi tiết và bản vẽ lắp.`,
    r`Đọc được một bản vẽ chi tiết đơn giản theo đúng trình tự.`,
    r`Nêu được trình tự đọc bản vẽ lắp và vai trò của bảng kê.`,
  ],
  blocks: [
    { type: "heading", text: "Hai loại bản vẽ cơ khí chính" },
    {
      type: "text",
      text: r`Một chiếc máy gồm nhiều chi tiết. Mỗi chi tiết được chế tạo theo bản vẽ chi tiết của nó. Sau đó các chi tiết được lắp lại theo bản vẽ lắp. Vì thế bản vẽ chi tiết dùng để chế tạo và kiểm tra từng chi tiết; bản vẽ lắp dùng để lắp ráp, kiểm tra và sử dụng sản phẩm.`,
    },

    { type: "heading", text: "1. Bản vẽ chi tiết" },
    {
      type: "table",
      table: {
        head: ["Nội dung", "Cho biết điều gì"],
        rows: [
          ["Hình biểu diễn", "Hình dạng chi tiết: các hình chiếu, hình cắt, mặt cắt"],
          ["Kích thước", "Độ lớn của từng phần chi tiết, cần để chế tạo và kiểm tra"],
          ["Yêu cầu kĩ thuật", "Gia công, nhiệt luyện, độ nhẵn bề mặt, xử lí bề mặt (mạ, sơn)..."],
          ["Khung tên", "Tên chi tiết, vật liệu, số lượng, tỉ lệ, cơ sở thiết kế, người vẽ, người kiểm tra"],
        ],
      },
    },
    { type: "figure", svg: BUSH, caption: "Bản vẽ chi tiết rút gọn của một ống lót: hình cắt có ghi kích thước, yêu cầu kĩ thuật và khung tên." },
    {
      type: "key",
      title: "Trình tự đọc bản vẽ chi tiết",
      text: r`Khung tên → hình biểu diễn → kích thước → yêu cầu kĩ thuật → tổng hợp (mô tả hình dạng, công dụng của chi tiết).`,
    },
    {
      type: "example",
      q: r`Đọc bản vẽ ống lót ở trên theo đúng trình tự.`,
      steps: [
        r`Khung tên: tên chi tiết là ống lót, vật liệu thép, số lượng 1, tỉ lệ 1 : 1.`,
        r`Hình biểu diễn: một hình cắt toàn bộ dọc theo trục. Phần gạch gạch là thành ống; khoảng trống giữa là lỗ.`,
        r`Kích thước: dài 50 mm, đường kính ngoài Ø40, đường kính lỗ Ø20. Bề dày thành ống là $(40 - 20) : 2 = 10$ mm.`,
        r`Yêu cầu kĩ thuật: làm tù cạnh sắc, mạ kẽm để chống gỉ.`,
        r`Tổng hợp: ống lót là một ống trụ rỗng dài 50 mm, ngoài Ø40, trong Ø20, bằng thép mạ kẽm, thường lồng vào lỗ để đỡ trục.`,
      ],
    },

    { type: "heading", text: "2. Bản vẽ lắp" },
    {
      type: "text",
      text: r`Bản vẽ lắp diễn tả hình dạng, kết cấu của một sản phẩm (hay một bộ phận) và vị trí tương quan giữa các chi tiết trong đó.`,
    },
    {
      type: "list",
      items: [
        r`Hình biểu diễn: hình chiếu, hình cắt thể hiện các chi tiết lắp với nhau ra sao.`,
        r`Kích thước: kích thước chung của sản phẩm (dài, rộng, cao), kích thước lắp ghép giữa các chi tiết, kích thước lắp đặt.`,
        r`Bảng kê: số thứ tự, tên gọi, số lượng, vật liệu của từng chi tiết. Trên hình, mỗi chi tiết được đánh số đúng với số thứ tự trong bảng kê.`,
        r`Khung tên: tên sản phẩm, tỉ lệ, người vẽ, cơ sở thiết kế.`,
      ],
    },
    {
      type: "key",
      title: "Trình tự đọc bản vẽ lắp",
      text: r`Khung tên → bảng kê → hình biểu diễn → kích thước → phân tích chi tiết (vị trí, hình dạng từng chi tiết) → tổng hợp (trình tự tháo, lắp và công dụng của sản phẩm).`,
    },
    {
      type: "table",
      table: {
        head: ["So sánh", "Bản vẽ chi tiết", "Bản vẽ lắp"],
        rows: [
          ["Biểu diễn", "Một chi tiết", "Một nhóm chi tiết đã lắp với nhau"],
          ["Kích thước", "Đầy đủ để chế tạo chi tiết", "Kích thước chung, lắp ghép, lắp đặt"],
          ["Có bảng kê", "Không", "Có"],
          ["Có yêu cầu kĩ thuật gia công", "Có", "Thường chỉ có yêu cầu về lắp ráp"],
        ],
      },
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nội dung nào có trong bản vẽ lắp nhưng không có trong bản vẽ chi tiết?`,
      options: [r`Khung tên.`, r`Kích thước.`, r`Hình biểu diễn.`, r`Bảng kê.`],
      answer: 3,
      explain: r`Bảng kê liệt kê các chi tiết của sản phẩm nên chỉ có ở bản vẽ lắp. Khung tên, kích thước, hình biểu diễn có ở cả hai loại bản vẽ.`,
    },
    {
      kind: "choice",
      q: r`Trình tự đúng khi đọc bản vẽ chi tiết là`,
      options: [
        r`hình biểu diễn, khung tên, yêu cầu kĩ thuật, kích thước, tổng hợp.`,
        r`khung tên, hình biểu diễn, kích thước, yêu cầu kĩ thuật, tổng hợp.`,
        r`kích thước, khung tên, hình biểu diễn, tổng hợp, yêu cầu kĩ thuật.`,
        r`khung tên, bảng kê, hình biểu diễn, kích thước, tổng hợp.`,
      ],
      answer: 1,
      explain: r`Đọc khung tên trước để biết tên, vật liệu, tỉ lệ; rồi đến hình dạng, kích thước, yêu cầu kĩ thuật và cuối cùng tổng hợp. Bảng kê là của bản vẽ lắp.`,
    },
    {
      kind: "choice",
      q: r`Một ống trụ rỗng trên bản vẽ chi tiết ghi đường kính ngoài Ø36, đường kính lỗ Ø24. Bề dày thành ống là`,
      options: [r`6 mm.`, r`12 mm.`, r`30 mm.`, r`60 mm.`],
      answer: 0,
      steps: [
        r`Hiệu hai đường kính: $36 - 24 = 12$ mm. Hiệu này gồm hai lần bề dày thành (hai bên lỗ).`,
        r`Bề dày thành: $12 : 2 = 6$ mm.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bản vẽ lắp của một bộ giá đỡ có bảng kê như sau.`,
      table: {
        head: ["STT", "Tên gọi", "Số lượng", "Vật liệu"],
        rows: [
          ["1", "Đế", "1", "Gang"],
          ["2", "Trục", "1", "Thép"],
          ["3", "Bu lông M10", "4", "Thép"],
          ["4", "Vòng đệm", "4", "Thép"],
        ],
      },
      statements: [
        {
          text: r`Bộ giá đỡ gồm tất cả 10 chi tiết.`,
          answer: true,
          steps: [r`Cộng số lượng: $1 + 1 + 4 + 4 = 10$.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Trên hình biểu diễn, chi tiết đánh số 2 là trục.`,
          answer: true,
          explain: r`Số ghi trên hình trùng với số thứ tự trong bảng kê; số 2 là trục.`,
        },
        {
          text: r`Muốn biết chính xác cách gia công trục, chỉ cần đọc bản vẽ lắp này là đủ.`,
          answer: false,
          explain: r`Bản vẽ lắp chỉ cho vị trí và cách lắp. Muốn chế tạo trục phải có bản vẽ chi tiết của trục với đầy đủ kích thước và yêu cầu kĩ thuật.`,
        },
        {
          text: r`Khi đọc bản vẽ lắp, bảng kê được đọc sau cùng.`,
          answer: false,
          explain: r`Bảng kê được đọc ngay sau khung tên, để biết sản phẩm gồm những chi tiết nào trước khi xem hình biểu diễn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bản vẽ chi tiết được dùng chủ yếu để`,
      options: [
        r`hướng dẫn lắp ráp cả sản phẩm.`,
        r`quảng cáo sản phẩm.`,
        r`chế tạo và kiểm tra một chi tiết.`,
        r`thống kê vật tư của cả công trình.`,
      ],
      answer: 2,
      explain: r`Bản vẽ chi tiết chứa đủ hình dạng, kích thước, yêu cầu kĩ thuật để chế tạo và kiểm tra chi tiết. Lắp ráp dùng bản vẽ lắp.`,
    },
  ],
};

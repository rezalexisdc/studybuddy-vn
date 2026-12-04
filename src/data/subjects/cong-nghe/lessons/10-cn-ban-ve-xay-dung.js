// Công nghệ 10 (Công nghiệp), chương 2: Bản vẽ xây dựng (mặt bằng, mặt đứng, mặt cắt; bản vẽ nhà).
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

const PLAN = r`<svg viewBox="0 0 330.0 266.0" xmlns="http://www.w3.org/2000/svg" font-size="11">
<rect x="40" y="30" width="171" height="6.6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/>
<rect x="256" y="30" width="24" height="6.6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/>
<rect x="211" y="30" width="45" height="6.6" stroke="currentColor" fill="none" stroke-width="1"/>
<line x1="211" y1="33.3" x2="256" y2="33.3" stroke="currentColor" stroke-width="1"/>
<rect x="40" y="203.4" width="45" height="6.6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/>
<rect x="112" y="203.4" width="168" height="6.6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/>
<rect x="40" y="36.6" width="6.6" height="166.8" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/>
<rect x="273.4" y="36.6" width="6.6" height="166.8" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/>
<rect x="171.7" y="36.6" width="6.6" height="166.8" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/>
<line x1="85" y1="203.4" x2="85" y2="176.4" stroke="currentColor" stroke-width="1.5"/>
<path d="M85 176.4 A27 27 0 0 1 112 203.4" stroke="currentColor" fill="none" stroke-width="1"/>
<text x="107.5" y="120" fill="currentColor" text-anchor="middle">Phòng khách</text>
<text x="227.5" y="120" fill="currentColor" text-anchor="middle">Phòng ngủ</text>
<text x="233.5" y="50.6" fill="currentColor" text-anchor="middle">cửa sổ</text>
<text x="132.5" y="193.4" fill="currentColor" text-anchor="middle">cửa đi</text>
<line x1="40" y1="214" x2="40" y2="237" stroke="currentColor" stroke-width="1"/>
<line x1="175" y1="214" x2="175" y2="237" stroke="currentColor" stroke-width="1"/>
<line x1="280" y1="214" x2="280" y2="237" stroke="currentColor" stroke-width="1"/>
<line x1="40" y1="232" x2="175" y2="232" stroke="currentColor" stroke-width="1"/><polygon points="40,232 47.0,229.5 47.0,234.5" fill="currentColor"/><polygon points="175,232 168.0,234.5 168.0,229.5" fill="currentColor"/><text x="107.5" y="228" fill="currentColor" text-anchor="middle">4500</text>
<line x1="175" y1="232" x2="280" y2="232" stroke="currentColor" stroke-width="1"/><polygon points="175,232 182.0,229.5 182.0,234.5" fill="currentColor"/><polygon points="280,232 273.0,234.5 273.0,229.5" fill="currentColor"/><text x="227.5" y="228" fill="currentColor" text-anchor="middle">3500</text>
<line x1="40" y1="237" x2="40" y2="259" stroke="currentColor" stroke-width="1"/>
<line x1="280" y1="237" x2="280" y2="259" stroke="currentColor" stroke-width="1"/>
<line x1="40" y1="254" x2="280" y2="254" stroke="currentColor" stroke-width="1"/><polygon points="40,254 47.0,251.5 47.0,256.5" fill="currentColor"/><polygon points="280,254 273.0,256.5 273.0,251.5" fill="currentColor"/><text x="160" y="250" fill="currentColor" text-anchor="middle">8000</text>
<line x1="284" y1="30" x2="309" y2="30" stroke="currentColor" stroke-width="1"/>
<line x1="284" y1="210" x2="309" y2="210" stroke="currentColor" stroke-width="1"/>
<line x1="304" y1="30" x2="304" y2="210" stroke="currentColor" stroke-width="1"/><polygon points="304,30 306.5,37.0 301.5,37.0" fill="currentColor"/><polygon points="304,210 301.5,203.0 306.5,203.0" fill="currentColor"/><text x="300" y="120" fill="currentColor" text-anchor="middle" transform="rotate(-90 300 120)">6000</text>
</svg>`;

export default {
  title: "Bản vẽ xây dựng",
  goals: [
    r`Nêu được khái niệm, công dụng của bản vẽ xây dựng và các hình biểu diễn chính của bản vẽ nhà: mặt bằng, mặt đứng, mặt cắt.`,
    r`Nhận biết được một số kí hiệu quy ước trên mặt bằng: tường, cửa đi, cửa sổ.`,
    r`Đọc được bản vẽ nhà đơn giản và tính được kích thước thật, diện tích từ bản vẽ.`,
  ],
  blocks: [
    { type: "heading", text: "Bản vẽ xây dựng là gì?" },
    {
      type: "text",
      text: r`Bản vẽ xây dựng thể hiện hình dạng, kích thước, kết cấu của các công trình như nhà ở, trường học, cầu, đường. Nó dùng để thiết kế, thi công, nghiệm thu và sửa chữa công trình. Trong chương trình lớp 10, ta tập trung vào bản vẽ nhà.`,
    },
    {
      type: "text",
      text: r`Công trình rất lớn nên bản vẽ nhà thường dùng tỉ lệ thu nhỏ như 1 : 50, 1 : 100, 1 : 200. Kích thước ghi bằng milimét (không ghi đơn vị). Riêng cao độ (độ cao so với mặt sàn tầng một được chọn làm mốc) ghi bằng mét.`,
    },

    { type: "heading", text: "Ba hình biểu diễn chính của bản vẽ nhà" },
    {
      type: "table",
      table: {
        head: ["Hình biểu diễn", "Cách tạo", "Thể hiện"],
        rows: [
          ["Mặt bằng", "Hình cắt bằng: mặt phẳng cắt nằm ngang đi qua các cửa sổ, nhìn từ trên xuống", "Vị trí, kích thước tường, cửa, cách bố trí các phòng và đồ đạc. Đây là hình quan trọng nhất"],
          ["Mặt đứng", "Hình chiếu vuông góc mặt ngoài ngôi nhà lên mặt phẳng hình chiếu đứng hoặc cạnh", "Hình dáng bên ngoài, vẻ đẹp kiến trúc; mặt nhìn ra đường gọi là mặt chính"],
          ["Mặt cắt", "Hình cắt bằng mặt phẳng song song với mặt phẳng hình chiếu đứng hoặc cạnh", "Chiều cao các tầng, cửa, kết cấu sàn, mái, cầu thang"],
        ],
      },
    },
    { type: "figure", svg: PLAN, caption: "Mặt bằng đơn giản của một ngôi nhà hai phòng: tường tô đậm, cửa đi một cánh vẽ cung quay, cửa sổ vẽ bằng các nét mảnh song song trong tường." },
    {
      type: "list",
      items: [
        r`Tường bị cắt được vẽ bằng nét liền đậm hoặc tô đậm để nổi bật.`,
        r`Cửa đi một cánh: một nét chỉ cánh cửa cùng cung tròn chỉ chiều mở.`,
        r`Cửa sổ: các nét liền mảnh song song nằm trong bề dày tường.`,
        r`Ngoài ra còn có kí hiệu cầu thang, thiết bị vệ sinh, bếp... theo tiêu chuẩn.`,
      ],
    },
    {
      type: "key",
      title: "Trình tự đọc bản vẽ nhà",
      text: r`Khung tên (tên công trình, tỉ lệ) → hình biểu diễn (tên gọi các hình) → kích thước (kích thước chung, kích thước từng phòng, từng bộ phận) → các bộ phận khác (số phòng, số cửa đi, cửa sổ, cầu thang...).`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Mặt bằng ngôi nhà ở trên được in theo tỉ lệ 1 : 100. Trên giấy, cạnh dài của ngôi nhà dài bao nhiêu milimét? Tính gần đúng diện tích phòng khách theo các kích thước ghi trên bản vẽ (bỏ qua bề dày tường).`,
      steps: [
        r`Chiều dài nhà ghi 8000, tức 8000 mm (con số kích thước là kích thước thật).`,
        r`Trên giấy tỉ lệ 1 : 100: $8000 : 100 = 80$ mm.`,
        r`Phòng khách: chiều dài ghi 4500 mm $= 4{,}5$ m; chiều sâu nhà ghi 6000 mm $= 6$ m.`,
        r`Diện tích gần đúng: $4{,}5 \times 6 = 27$ m².`,
        r`Kết luận: cạnh dài vẽ 80 mm trên giấy; phòng khách rộng khoảng 27 m².`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hình biểu diễn quan trọng nhất của bản vẽ nhà, cho biết cách bố trí các phòng, là`,
      options: [r`mặt đứng.`, r`mặt bằng.`, r`mặt cắt.`, r`hình chiếu phối cảnh.`],
      answer: 1,
      explain: r`Mặt bằng là hình cắt bằng đi qua cửa sổ, cho thấy tường, cửa và cách bố trí các phòng. Mặt đứng cho hình dáng bên ngoài, mặt cắt cho chiều cao.`,
    },
    {
      kind: "choice",
      q: r`Muốn biết chiều cao các tầng và kết cấu mái của ngôi nhà, cần xem hình biểu diễn nào?`,
      options: [r`Mặt bằng.`, r`Mặt đứng.`, r`Bảng kê.`, r`Mặt cắt.`],
      answer: 3,
      explain: r`Mặt cắt là hình cắt bằng mặt phẳng thẳng đứng, thể hiện chiều cao tầng, sàn, mái, cầu thang.`,
    },
    {
      kind: "choice",
      q: r`Trên bản vẽ tỉ lệ 1 : 50, chiều rộng một phòng ngủ đo được 72 mm. Chiều rộng thật của phòng là`,
      options: [r`3,6 m.`, r`1,44 m.`, r`7,2 m.`, r`36 m.`],
      answer: 0,
      steps: [
        r`Kích thước thật = kích thước trên bản vẽ ÷ tỉ lệ $= 72 \times 50 = 3\,600$ mm.`,
        r`$3\,600$ mm $= 3{,}6$ m.`,
      ],
    },
    {
      kind: "tf",
      q: r`Quan sát mặt bằng ngôi nhà hai phòng trong bài.`,
      statements: [
        {
          text: r`Ngôi nhà có một cửa đi và một cửa sổ.`,
          answer: true,
          explain: r`Có một kí hiệu cửa đi một cánh (ở bức tường phía dưới hình, thuộc phòng khách) và một kí hiệu cửa sổ (ở bức tường phía trên hình, thuộc phòng ngủ).`,
        },
        {
          text: r`Phòng ngủ dài 3,5 m theo chiều dài nhà.`,
          answer: true,
          steps: [r`Kích thước ghi 3500 mm.`, r`$3\,500$ mm $= 3{,}5$ m. Phát biểu đúng.`],
        },
        {
          text: r`Con số 8000 trên bản vẽ có nghĩa ngôi nhà dài 8000 m.`,
          answer: false,
          explain: r`Kích thước trên bản vẽ xây dựng tính bằng milimét: 8000 mm = 8 m.`,
        },
        {
          text: r`Mặt bằng này là hình chiếu vuông góc mặt ngoài của ngôi nhà nhìn từ phía trước.`,
          answer: false,
          explain: r`Mặt bằng là hình cắt bằng, nhìn từ trên xuống. Hình chiếu mặt ngoài nhìn từ phía trước là mặt đứng.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Trên mặt bằng, kí hiệu gồm một nét chỉ cánh cửa và một cung tròn thể hiện`,
      options: [r`cửa sổ hai cánh.`, r`cầu thang.`, r`cửa đi một cánh và chiều mở của nó.`, r`cột nhà.`],
      answer: 2,
      explain: r`Cung tròn cho biết cánh cửa quay mở về phía nào. Cửa sổ vẽ bằng các nét mảnh song song trong tường.`,
    },
  ],
};

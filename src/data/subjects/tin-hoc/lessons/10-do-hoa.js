// Tin học 10, chủ đề 4 (chung): Đồ hoạ vectơ và đồ hoạ điểm ảnh.
const r = String.raw;

// Hình tròn phóng to: bên trái là ảnh điểm ảnh (lưới ô vuông), bên phải là ảnh vectơ.
const pixelCircle = (() => {
  const n = 15;
  const size = 8;
  const cells = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const dx = x + 0.5 - n / 2;
      const dy = y + 0.5 - n / 2;
      if (dx * dx + dy * dy <= 6.6 * 6.6) cells.push(`<rect x="${20 + x * size}" y="${20 + y * size}" width="${size}" height="${size}"/>`);
    }
  }
  return cells.join("");
})();

const zoomFigure =
  `<svg viewBox="0 0 320 175" role="img" aria-label="Hình tròn phóng to: ảnh điểm ảnh bị răng cưa, ảnh vectơ vẫn trơn" font-size="12" fill="currentColor">` +
  `<g fill="currentColor" fill-opacity="0.75">${pixelCircle}</g>` +
  `<rect x="20" y="20" width="120" height="120" fill="none" stroke="currentColor" stroke-opacity="0.3"/>` +
  `<circle cx="240" cy="80" r="50" fill="currentColor" fill-opacity="0.75"/>` +
  `<rect x="180" y="20" width="120" height="120" fill="none" stroke="currentColor" stroke-opacity="0.3"/>` +
  `<text x="80" y="160" text-anchor="middle">Điểm ảnh: răng cưa</text>` +
  `<text x="240" y="160" text-anchor="middle">Vectơ: vẫn trơn</text>` +
  `</svg>`;

export default {
  title: "Đồ hoạ vectơ và đồ hoạ điểm ảnh",
  goals: [
    r`Phân biệt được đồ hoạ điểm ảnh và đồ hoạ vectơ: cách lưu, chất lượng khi phóng to.`,
    r`Nhận ra định dạng tệp và phần mềm của mỗi loại.`,
    r`Chọn được loại đồ hoạ phù hợp cho một công việc cụ thể.`,
  ],
  blocks: [
    { type: "heading", text: "Hai cách lưu một bức hình" },
    {
      type: "text",
      text: r`Máy tính có hai cách chính để ghi lại một bức hình. Cách thứ nhất chia hình thành lưới ô vuông nhỏ và ghi màu của từng ô. Cách thứ hai ghi lại các hình tạo nên bức hình: một đường tròn tâm ở đâu, bán kính bao nhiêu, tô màu gì; một đường thẳng nối từ điểm nào đến điểm nào. Hai cách này cho ra hai loại đồ hoạ.`,
    },
    {
      type: "key",
      title: "Đồ hoạ điểm ảnh (raster, bitmap)",
      text: r`Hình là một lưới điểm ảnh (pixel), mỗi điểm một màu. Tệp lưu màu của từng điểm. Ảnh càng nhiều điểm ảnh thì càng nét, tệp càng lớn. Phóng to quá mức thì thấy rõ từng ô vuông: ảnh bị vỡ hạt, đường cong thành răng cưa.`,
    },
    {
      type: "key",
      title: "Đồ hoạ vectơ (vector)",
      text: r`Hình gồm các đối tượng: đoạn thẳng, đường cong, hình chữ nhật, hình tròn, chữ. Tệp lưu mô tả toán học của từng đối tượng (toạ độ, kích thước, màu tô, màu viền). Khi hiển thị, máy tính vẽ lại từ mô tả đó, nên phóng to bao nhiêu lần cũng không vỡ hạt.`,
    },
    {
      type: "figure",
      svg: zoomFigure,
      caption: "Cùng một hình tròn khi phóng to: ảnh điểm ảnh lộ ra các ô vuông, ảnh vectơ được vẽ lại nên vẫn trơn.",
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Đồ hoạ điểm ảnh", "Đồ hoạ vectơ"],
        rows: [
          ["Tệp lưu gì", "Màu của từng điểm ảnh", "Mô tả của từng đối tượng"],
          ["Phóng to", "Bị vỡ hạt, răng cưa", "Vẫn sắc nét"],
          ["Dung lượng tệp phụ thuộc vào", "Số điểm ảnh (kích thước, độ phân giải) và độ sâu màu", "Số lượng và độ phức tạp của các đối tượng"],
          ["Hợp với", "Ảnh chụp, tranh nhiều chi tiết, chuyển màu phức tạp", "Logo, biểu tượng, sơ đồ, bản vẽ kĩ thuật, chữ nghệ thuật"],
          ["Định dạng tệp", "JPG (JPEG), PNG, GIF, BMP", "SVG (và các định dạng riêng của từng phần mềm)"],
          ["Phần mềm", "GIMP, Adobe Photoshop, Paint", "Inkscape, Adobe Illustrator, CorelDRAW"],
        ],
      },
    },
    { type: "heading", text: "Các định dạng điểm ảnh hay gặp" },
    {
      type: "list",
      items: [
        r`JPG (JPEG): nén mạnh, tệp nhỏ, hợp với ảnh chụp. Khi nén, một phần chi tiết bị bỏ đi (nén mất dữ liệu), nên lưu đi lưu lại nhiều lần ảnh xấu dần.`,
        r`PNG: nén không mất dữ liệu, giữ nét chữ và đường viền sắc, cho phép nền trong suốt. Hợp với ảnh chụp màn hình, hình minh hoạ.`,
        r`GIF: chỉ dùng tối đa 256 màu, hỗ trợ ảnh động ngắn. Không hợp với ảnh chụp nhiều màu.`,
        r`BMP: thường không nén, tệp rất lớn, ngày nay ít dùng.`,
      ],
    },
    {
      type: "text",
      text: r`SVG là định dạng vectơ chuẩn trên web: trình duyệt mở được trực tiếp. Bên trong tệp SVG là văn bản mô tả các đối tượng, ví dụ một hình tròn được ghi bằng toạ độ tâm, bán kính và màu tô.
Chú ý: đổi một ảnh chụp từ JPG sang SVG không biến nó thành ảnh vectơ thật; còn ảnh vectơ thì luôn xuất ra được thành ảnh điểm ảnh (PNG, JPG) với kích thước tuỳ chọn.`,
    },
    {
      type: "example",
      q: r`Câu lạc bộ Tin học cần một logo. Logo sẽ in lên huy hiệu nhỏ 3 cm, lên áo đồng phục và lên băng rôn dài 4 m. Nên vẽ logo bằng loại đồ hoạ nào, phần mềm nào và lưu định dạng gì?`,
      steps: [
        r`Logo phải dùng ở nhiều kích thước, từ rất nhỏ đến rất lớn.`,
        r`Ảnh điểm ảnh vừa với huy hiệu sẽ bị vỡ hạt khi phóng lên băng rôn 4 m.`,
        r`Ảnh vectơ được vẽ lại từ mô tả nên sắc nét ở mọi kích thước. Logo lại gồm hình đơn giản, chữ, vài màu: đúng thế mạnh của vectơ.`,
        r`Kết luận: vẽ bằng phần mềm vectơ như Inkscape, lưu tệp gốc dạng SVG. Khi cần gửi ảnh cho ai đó xem nhanh thì xuất thêm một bản PNG.`,
      ],
    },
    {
      type: "example",
      q: r`Chọn định dạng cho ba tệp: (1) ảnh chụp chuyến dã ngoại để gửi qua mạng; (2) ảnh chụp màn hình bài giải có nhiều chữ nhỏ; (3) biểu tượng ngôi nhà cho một trang web, cần hiển thị đẹp trên cả điện thoại lẫn màn hình lớn.`,
      steps: [
        r`(1) Ảnh chụp nhiều màu, nhiều chi tiết, cần tệp nhỏ để gửi: JPG.`,
        r`(2) Chữ nhỏ cần sắc nét, JPG làm nhoè viền chữ, PNG nén không mất dữ liệu: PNG.`,
        r`(3) Biểu tượng đơn giản, cần đẹp ở mọi kích thước màn hình: SVG.`,
        r`Kết quả: JPG, PNG, SVG.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trường cần một biểu tượng để in lên thẻ học sinh và lên tấm biển lớn ở cổng trường. Nên lưu biểu tượng ở dạng nào?`,
      options: [r`JPG`, r`GIF`, r`BMP`, r`SVG`],
      answer: 3,
      explain: r`SVG là định dạng vectơ: phóng to cỡ nào vẫn sắc nét, hợp với biểu tượng in ở nhiều kích thước. JPG, GIF, BMP đều là điểm ảnh, phóng lớn sẽ vỡ hạt.`,
    },
    {
      kind: "choice",
      q: r`Định dạng nào sau đây là định dạng đồ hoạ vectơ?`,
      options: [r`PNG`, r`SVG`, r`JPG`, r`GIF`],
      answer: 1,
      explain: r`SVG lưu mô tả các đối tượng. PNG, JPG, GIF lưu màu của từng điểm ảnh.`,
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu về đồ hoạ điểm ảnh và đồ hoạ vectơ.`,
      statements: [
        {
          text: r`Phóng to một ảnh vectơ lên 10 lần thì đường viền vẫn trơn, không bị răng cưa.`,
          answer: true,
          explain: r`Máy tính vẽ lại ảnh vectơ từ mô tả toán học ở kích thước mới, nên không lộ ô vuông nào.`,
        },
        {
          text: r`Dung lượng tệp vectơ tăng gấp 4 lần khi ta phóng to hình gấp đôi chiều ngang và chiều dọc.`,
          answer: false,
          explain: r`Tệp vectơ chỉ lưu mô tả đối tượng; phóng to chỉ đổi vài con số kích thước. Dung lượng tăng theo số điểm ảnh là đặc điểm của ảnh điểm ảnh.`,
        },
        {
          text: r`Ảnh chụp phong cảnh bằng điện thoại thường được lưu dưới dạng ảnh điểm ảnh.`,
          answer: true,
          explain: r`Máy ảnh ghi màu của từng điểm cảm biến thu được, nên ảnh chụp là ảnh điểm ảnh, thường lưu dạng JPG.`,
        },
        {
          text: r`GIMP là phần mềm chuyên vẽ đồ hoạ vectơ.`,
          answer: false,
          explain: r`GIMP là phần mềm xử lí ảnh điểm ảnh, tương tự Photoshop. Phần mềm vectơ miễn phí hay dùng là Inkscape.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Bạn Quân cần làm mờ phông nền và chỉnh độ sáng cho một bức ảnh chân dung chụp bằng điện thoại. Phần mềm nào phù hợp nhất?`,
      options: [r`GIMP`, r`Inkscape`, r`Microsoft Excel`, r`Trình soạn thảo văn bản`],
      answer: 0,
      explain: r`Ảnh chụp là ảnh điểm ảnh, cần chỉnh màu từng vùng điểm ảnh: dùng phần mềm điểm ảnh như GIMP. Inkscape mạnh về vẽ hình vectơ, không phải để chỉnh ảnh chụp.`,
    },
    {
      kind: "choice",
      q: r`Bạn Hà lưu một ảnh chụp chuyến đi dạng JPG, mở ra sửa một chút rồi lưu lại JPG, cứ thế nhiều lần. Ảnh càng ngày càng mờ, nhoè ở các viền. Vì sao?`,
      options: [
        r`Vì JPG là định dạng vectơ`,
        r`Vì JPG chỉ dùng được 256 màu`,
        r`Vì mỗi lần lưu JPG lại nén mất một phần chi tiết`,
        r`Vì ảnh chụp không được phép lưu nhiều lần`,
      ],
      answer: 2,
      explain: r`JPG nén mất dữ liệu: mỗi lần lưu, một phần chi tiết bị bỏ đi và không lấy lại được. Lưu nhiều lần thì phần mất cộng dồn. Giới hạn 256 màu là của GIF.`,
    },
  ],
};

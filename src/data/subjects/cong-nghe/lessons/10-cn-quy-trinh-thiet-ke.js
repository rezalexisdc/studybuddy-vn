// Công nghệ 10 (Công nghiệp), chương 3: Quy trình thiết kế kĩ thuật.
const r = String.raw;

const PROCESS = r`<svg viewBox="0 0 320 292" xmlns="http://www.w3.org/2000/svg" font-size="12">
<rect x="10" y="10" width="200" height="32" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="110" y="30" fill="currentColor" text-anchor="middle">1. Xác định vấn đề</text>
<line x1="110" y1="42" x2="110" y2="56" stroke="currentColor" stroke-width="1.5"/><polygon points="110,58 107.5,51.0 112.5,51.0" fill="currentColor"/>
<rect x="10" y="58" width="200" height="32" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="110" y="78" fill="currentColor" text-anchor="middle">2. Tìm hiểu tổng quan</text>
<line x1="110" y1="90" x2="110" y2="104" stroke="currentColor" stroke-width="1.5"/><polygon points="110,106 107.5,99.0 112.5,99.0" fill="currentColor"/>
<rect x="10" y="106" width="200" height="32" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="110" y="126" fill="currentColor" text-anchor="middle">3. Đề xuất, chọn giải pháp</text>
<line x1="110" y1="138" x2="110" y2="152" stroke="currentColor" stroke-width="1.5"/><polygon points="110,154 107.5,147.0 112.5,147.0" fill="currentColor"/>
<rect x="10" y="154" width="200" height="32" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="110" y="174" fill="currentColor" text-anchor="middle">4. Xây dựng nguyên mẫu</text>
<line x1="110" y1="186" x2="110" y2="200" stroke="currentColor" stroke-width="1.5"/><polygon points="110,202 107.5,195.0 112.5,195.0" fill="currentColor"/>
<rect x="10" y="202" width="200" height="32" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="110" y="222" fill="currentColor" text-anchor="middle">5. Thử nghiệm, đánh giá</text>
<line x1="110" y1="234" x2="110" y2="248" stroke="currentColor" stroke-width="1.5"/><polygon points="110,250 107.5,243.0 112.5,243.0" fill="currentColor"/>
<rect x="10" y="250" width="200" height="32" stroke="currentColor" fill="none" stroke-width="1.5"/><text x="110" y="270" fill="currentColor" text-anchor="middle">6. Lập hồ sơ kĩ thuật</text>
<polyline points="210,218.0 240,218.0 240,122.0 212,122.0" stroke="currentColor" fill="none" stroke-width="1.2" stroke-dasharray="5 3"/>
<polygon points="210,122 217.0,119.5 217.0,124.5" fill="currentColor"/>
<text x="246" y="164" fill="currentColor">chưa đạt:</text>
<text x="246" y="179" fill="currentColor">điều chỉnh</text>
</svg>`;

export default {
  title: "Quy trình thiết kế kĩ thuật",
  goals: [
    r`Kể được đúng thứ tự các bước của quy trình thiết kế kĩ thuật.`,
    r`Nêu được công việc và kết quả của từng bước.`,
    r`Vận dụng được quy trình để thiết kế một sản phẩm đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Sáu bước của quy trình thiết kế" },
    {
      type: "text",
      text: r`Thiết kế không phải là ngồi chờ một ý tưởng thiên tài. Người thiết kế đi theo một quy trình gồm các bước rõ ràng, có thể quay lại bước trước khi kết quả thử nghiệm chưa đạt.`,
    },
    { type: "figure", svg: PROCESS, caption: "Quy trình thiết kế kĩ thuật. Nếu thử nghiệm chưa đạt, quay lại điều chỉnh giải pháp." },
    {
      type: "table",
      table: {
        head: ["Bước", "Công việc chính", "Kết quả"],
        rows: [
          ["1. Xác định vấn đề, xây dựng tiêu chí", "Tìm hiểu nhu cầu, nêu rõ vấn đề cần giải quyết; đặt ra tiêu chí sản phẩm phải đạt và các ràng buộc", "Phát biểu vấn đề và danh sách tiêu chí"],
          ["2. Tìm hiểu tổng quan", "Tìm hiểu kiến thức liên quan, các sản phẩm, giải pháp đã có, ưu nhược điểm của chúng", "Thông tin làm cơ sở để đề xuất giải pháp"],
          ["3. Đề xuất, đánh giá và lựa chọn giải pháp", "Đưa ra nhiều phương án, so sánh theo tiêu chí, chọn phương án tốt nhất", "Giải pháp được chọn, bản phác thảo"],
          ["4. Xây dựng nguyên mẫu", "Làm mô hình hoặc sản phẩm mẫu đầu tiên theo giải pháp", "Nguyên mẫu (mẫu thử)"],
          ["5. Thử nghiệm, đánh giá", "Dùng thử nguyên mẫu, đo kết quả, so với tiêu chí; nếu chưa đạt thì điều chỉnh", "Nguyên mẫu đạt yêu cầu"],
          ["6. Lập hồ sơ kĩ thuật", "Hoàn thiện bản vẽ, thuyết minh, hướng dẫn sử dụng", "Hồ sơ đủ để sản xuất sản phẩm"],
        ],
      },
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Xác định vấn đề → tìm hiểu tổng quan → đề xuất giải pháp → xây dựng nguyên mẫu → thử nghiệm, đánh giá → lập hồ sơ kĩ thuật. Tiêu chí đặt ra ở bước 1 là thước đo dùng ở bước 3 và bước 5.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Nhóm của Mai muốn thiết kế một chiếc đèn học để bàn cho học sinh ở kí túc xá. Hãy đi qua quy trình thiết kế.`,
      steps: [
        r`Bước 1: Vấn đề là cần ánh sáng đủ để học buổi tối mà không làm phiền bạn cùng phòng. Tiêu chí: ánh sáng đủ cho một mặt bàn, không chói, chỉnh được hướng chiếu, an toàn điện, giá dưới mức nhóm đặt ra, gấp gọn được.`,
        r`Bước 2: Tìm hiểu các loại đèn bàn đang bán, ưu nhược điểm của bóng sợi đốt, huỳnh quang, LED; cách làm cần đèn chỉnh được góc.`,
        r`Bước 3: Đề xuất ba phương án: cần đèn gập bằng khớp, cần đèn uốn dẻo, đèn kẹp cạnh bàn. So theo tiêu chí, chọn đèn LED có cần gập bằng hai khớp vì chắc chắn, chỉnh góc dễ.`,
        r`Bước 4: Làm nguyên mẫu bằng thanh nhôm, khớp bu lông, dải LED và nguồn điện áp thấp.`,
        r`Bước 5: Thử đặt đèn trên bàn, kiểm tra độ sáng, độ vững, nhiệt độ. Phát hiện đèn dễ đổ khi vươn xa, nên làm đế nặng hơn rồi thử lại, lần này đạt.`,
        r`Bước 6: Lập bản vẽ chi tiết, bản vẽ lắp, danh sách vật liệu và hướng dẫn sử dụng.`,
      ],
    },
    {
      type: "text",
      text: r`Chú ý ở bước 5: khi thử nghiệm chưa đạt, nhóm không bỏ cuộc mà quay lại sửa giải pháp. Có khi phải quay lại tận bước 1 nếu phát hiện đã hiểu sai nhu cầu.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bước đầu tiên của quy trình thiết kế kĩ thuật là`,
      options: [
        r`xây dựng nguyên mẫu.`,
        r`lập hồ sơ kĩ thuật.`,
        r`thử nghiệm, đánh giá.`,
        r`xác định vấn đề và xây dựng tiêu chí.`,
      ],
      answer: 3,
      explain: r`Phải biết rõ vấn đề cần giải quyết và tiêu chí cần đạt thì mới tìm được giải pháp phù hợp.`,
    },
    {
      kind: "choice",
      q: r`Bước nào ngay sau bước "đề xuất, đánh giá và lựa chọn giải pháp"?`,
      options: [r`Xây dựng nguyên mẫu.`, r`Tìm hiểu tổng quan.`, r`Lập hồ sơ kĩ thuật.`, r`Xác định vấn đề.`],
      answer: 0,
      explain: r`Chọn được giải pháp thì làm nguyên mẫu để có cái mà thử nghiệm.`,
    },
    {
      kind: "choice",
      q: r`Khi thử nghiệm nguyên mẫu mà kết quả chưa đạt tiêu chí, người thiết kế nên`,
      options: [
        r`lập hồ sơ kĩ thuật ngay để kịp sản xuất.`,
        r`hạ thấp tiêu chí cho vừa với nguyên mẫu.`,
        r`quay lại điều chỉnh giải pháp, làm lại nguyên mẫu rồi thử tiếp.`,
        r`bỏ dự án.`,
      ],
      answer: 2,
      explain: r`Quy trình thiết kế cho phép quay lại bước trước để sửa. Hạ tiêu chí tùy tiện làm sản phẩm không đáp ứng nhu cầu.`,
    },
    {
      kind: "tf",
      q: r`Nhóm của Nam thiết kế hộp đựng bút có ngăn để điện thoại. Họ khảo sát 30 bạn trong lớp xem cần đựng những gì, tìm xem trên thị trường có loại hộp nào, rồi phác thảo ba mẫu.`,
      statements: [
        {
          text: r`Khảo sát các bạn trong lớp giúp xác định đúng nhu cầu ở bước 1.`,
          answer: true,
          explain: r`Hỏi người dùng là cách tốt để nêu đúng vấn đề và đặt tiêu chí.`,
        },
        {
          text: r`Tìm hiểu các loại hộp đựng bút đang bán thuộc bước tìm hiểu tổng quan.`,
          answer: true,
          explain: r`Bước 2 là tìm hiểu các giải pháp đã có và kiến thức liên quan.`,
        },
        {
          text: r`Phác thảo ba mẫu rồi chọn một là việc của bước lập hồ sơ kĩ thuật.`,
          answer: false,
          explain: r`Đưa ra nhiều phương án và chọn phương án tốt nhất là bước 3: đề xuất, đánh giá, lựa chọn giải pháp.`,
        },
        {
          text: r`Nhóm có thể bỏ qua bước thử nghiệm vì hộp đựng bút là sản phẩm đơn giản.`,
          answer: false,
          explain: r`Sản phẩm nào cũng cần thử nghiệm để chắc chắn đạt tiêu chí, ví dụ hộp có vững khi cắm điện thoại không.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Kết quả của bước "lập hồ sơ kĩ thuật" là`,
      options: [
        r`danh sách nhu cầu của người dùng.`,
        r`bản vẽ, thuyết minh, hướng dẫn đủ để sản xuất và sử dụng sản phẩm.`,
        r`nguyên mẫu đầu tiên.`,
        r`ý tưởng ban đầu.`,
      ],
      answer: 1,
      explain: r`Hồ sơ kĩ thuật là bộ tài liệu cuối cùng của quá trình thiết kế, dùng để sản xuất, lắp đặt, sử dụng sản phẩm.`,
    },
  ],
};

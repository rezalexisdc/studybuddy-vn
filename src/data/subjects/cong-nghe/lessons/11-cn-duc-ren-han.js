// Công nghệ 11 (Công nghiệp), chương 3: Đúc, gia công áp lực và hàn.
const r = String.raw;

const MOLD = r`<svg viewBox="0 0 350 170" xmlns="http://www.w3.org/2000/svg" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="40" y="30" width="200" height="120"/>
<path d="M40 90H240" stroke-dasharray="6 4"/>
<rect x="100" y="70" width="100" height="40" rx="4"/>
<path d="M70 30V95H100M84 30V81H100"/>
<path d="M216 30V74H200M228 30V86H200"/>
<path d="M60 22L70 30M84 30L94 22"/>
</g>
<g fill="currentColor">
<text x="246" y="64">hòm khuôn trên</text><text x="246" y="128">hòm khuôn dưới</text>
<text x="118" y="95">lòng khuôn</text>
<text x="40" y="16">ống rót</text><text x="200" y="20">đậu hơi</text>
<text x="246" y="94">mặt phân khuôn</text>
<text x="60" y="164">cát làm khuôn bao quanh</text>
</g>
</svg>`;

export default {
  title: "Đúc, gia công áp lực và hàn",
  goals: [
    r`Trình bày được các bước đúc trong khuôn cát; nêu được ưu, nhược điểm của đúc.`,
    r`Phân biệt được rèn, dập, cán, kéo; nêu được ưu, nhược điểm của gia công áp lực.`,
    r`Giải thích được nguyên lí hàn hồ quang tay và hàn khí; nêu được ưu, nhược điểm của hàn.`,
  ],
  blocks: [
    { type: "heading", text: "1. Đúc" },
    {
      type: "text",
      text: r`Đúc là rót kim loại đã nấu chảy vào lòng khuôn có hình dạng của vật cần làm. Kim loại nguội đi, đông đặc lại, ta được vật đúc. Khuôn cát là loại khuôn phổ biến nhất vì rẻ và làm được vật to, nhỏ đủ cỡ. Mỗi khuôn cát chỉ dùng được một lần.`,
    },
    { type: "figure", svg: MOLD, caption: "Mặt cắt một khuôn cát hai nửa. Kim loại lỏng rót qua ống rót vào lòng khuôn; đậu hơi cho khí thoát ra." },
    {
      type: "key",
      title: "Các bước đúc trong khuôn cát",
      text: r`(1) Làm mẫu (bằng gỗ hoặc nhựa, giống hình vật đúc) và chuẩn bị hỗn hợp cát làm khuôn. (2) Làm khuôn: nén cát quanh mẫu trong hai hòm khuôn, rút mẫu ra được lòng khuôn, làm ống rót, đậu hơi; đặt lõi nếu vật đúc có lỗ. (3) Nấu chảy kim loại. (4) Rót kim loại lỏng vào khuôn. (5) Để nguội, phá khuôn lấy vật đúc, làm sạch, cắt bỏ phần ống rót.`,
    },
    {
      type: "table",
      table: {
        head: ["Ưu điểm của đúc", "Nhược điểm của đúc"],
        rows: [
          ["Đúc được nhiều kim loại và hợp kim, cả gang là vật liệu không rèn được", "Dễ có khuyết tật: rỗ khí, rỗ xỉ, không điền đầy khuôn, nứt"],
          ["Làm được vật có hình dạng phức tạp, có lỗ rỗng bên trong", "Khuôn cát cho độ chính xác và độ nhẵn thấp, thường phải gia công tiếp"],
          ["Vật đúc từ vài gam đến hàng trăm tấn", "Tốn năng lượng nấu chảy kim loại, môi trường làm việc nóng, bụi"],
        ],
      },
    },

    { type: "heading", text: "2. Gia công áp lực" },
    {
      type: "text",
      text: r`Gia công áp lực dùng ngoại lực (búa, máy ép, trục cán) làm kim loại biến dạng dẻo theo hình mong muốn. Khối lượng và thành phần của kim loại không đổi, chỉ hình dạng thay đổi. Kim loại thường được nung nóng cho dẻo hơn.`,
    },
    {
      type: "list",
      items: [
        r`Rèn tự do: dùng búa tay hoặc búa máy đập phôi nóng thành hình. Làm dao, cuốc, rìu, chi tiết đơn chiếc.`,
        r`Dập thể tích (rèn khuôn): ép phôi nóng trong khuôn có lòng khuôn đúng hình chi tiết. Làm hàng loạt chi tiết như cờ lê, thanh truyền.`,
        r`Dập tấm: ép tấm kim loại mỏng thành hình. Làm vỏ nồi, vỏ ô tô, vỏ bình.`,
        r`Cán: cho phôi đi qua khe giữa hai trục quay để làm mỏng, làm dài ra. Làm thép tấm, thép thanh, thép hình, ray.`,
        r`Kéo: kéo phôi qua lỗ khuôn nhỏ hơn để giảm tiết diện. Làm dây kim loại, ống nhỏ.`,
      ],
    },
    {
      type: "text",
      text: r`Ưu điểm: chi tiết có cơ tính cao (bền, dai hơn chi tiết đúc cùng vật liệu), ít phí vật liệu, dập và cán cho năng suất rất cao. Nhược điểm: không gia công được vật liệu giòn như gang; khó làm vật có hình dạng phức tạp; rèn tự do cho độ chính xác thấp và nặng nhọc.`,
    },

    { type: "heading", text: "3. Hàn" },
    {
      type: "text",
      text: r`Hàn là nối các chi tiết kim loại bằng cách nung nóng chỗ nối đến trạng thái chảy. Kim loại chảy ra (của chi tiết và của que hàn) hoà vào nhau, nguội đi, kết tinh thành mối hàn liền khối.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Hàn hồ quang tay", "Hàn khí"],
        rows: [
          ["Nguồn nhiệt", "Hồ quang điện giữa que hàn và vật hàn", "Ngọn lửa đốt khí cháy (thường là acetylene) trong oxygen, nhiệt độ trên 3 000 °C"],
          ["Vật liệu bù", "Que hàn có lõi kim loại, ngoài bọc thuốc; thuốc cháy tạo khí và xỉ bảo vệ mối hàn", "Que hàn phụ (dây kim loại) đưa vào bằng tay"],
          ["Dùng khi", "Hàn thép kết cấu, khung, ống; phổ biến nhất", "Hàn tấm mỏng, hàn kim loại màu, sửa chữa; cũng dùng để cắt thép"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ưu điểm của hàn: nối được các kim loại có tính chất khác nhau, làm được kết cấu lớn từ nhiều phần nhỏ, tiết kiệm kim loại so với tán đinh, mối hàn kín và bền. Nhược điểm: chỗ hàn dễ bị cong vênh, nứt do nung nóng và nguội không đều; cần thợ có tay nghề; khói hàn, tia hồ quang có hại.`,
    },
    {
      type: "example",
      q: r`Một xưởng đúc nắp hố ga bằng gang thấy nhiều vật đúc có lỗ rỗng nhỏ li ti bên trong. Kiểm tra thấy cát làm khuôn còn ẩm và khuôn không có đậu hơi. Hãy giải thích và đề xuất cách khắc phục.`,
      steps: [
        r`Lỗ rỗng nhỏ li ti trong vật đúc là khuyết tật rỗ khí.`,
        r`Cát ẩm gặp kim loại nóng làm nước bay hơi, sinh nhiều khí trong khuôn.`,
        r`Không có đậu hơi nên khí không thoát ra được, bị kim loại bao lại khi đông đặc.`,
        r`Khắc phục: sấy khô khuôn hoặc dùng cát có độ ẩm phù hợp, làm đậu hơi và xiên lỗ thoát khí, rót kim loại đều tay.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong quy trình đúc khuôn cát, bước nào đứng ngay trước bước rót kim loại vào khuôn?`,
      options: [r`Phá khuôn lấy vật đúc.`, r`Làm sạch vật đúc.`, r`Làm mẫu.`, r`Nấu chảy kim loại.`],
      answer: 3,
      explain: r`Thứ tự: làm mẫu và chuẩn bị cát → làm khuôn → nấu chảy kim loại → rót vào khuôn → để nguội, phá khuôn, làm sạch.`,
    },
    {
      kind: "choice",
      q: r`Thép tấm, thép thanh, ray đường sắt thường được làm bằng phương pháp nào?`,
      options: [r`Cán.`, r`Hàn khí.`, r`Đúc trong khuôn cát.`, r`Khoan.`],
      answer: 0,
      explain: r`Cán cho phôi nóng đi qua khe giữa các trục quay để làm mỏng, dài và tạo tiết diện như tấm, thanh, ray, cho năng suất rất cao.`,
    },
    {
      kind: "choice",
      q: r`Vì sao không dùng rèn để tạo hình chi tiết bằng gang?`,
      options: [
        r`Vì gang quá mềm.`,
        r`Vì gang giòn, bị đập sẽ nứt vỡ chứ không biến dạng dẻo.`,
        r`Vì gang không nóng chảy được.`,
        r`Vì gang dẫn điện quá tốt.`,
      ],
      answer: 1,
      explain: r`Gia công áp lực cần vật liệu biến dạng dẻo. Gang giòn nên chỉ đúc được. Gang nóng chảy được, chính vì thế mà đúc gang rất phổ biến.`,
    },
    {
      kind: "tf",
      q: r`Nhận định về hàn.`,
      statements: [
        {
          text: r`Hàn hồ quang tay dùng nhiệt của hồ quang điện giữa que hàn và vật hàn để làm chảy kim loại.`,
          answer: true,
          explain: r`Hồ quang điện có nhiệt độ rất cao, làm chảy cả đầu que hàn và mép chi tiết.`,
        },
        {
          text: r`Lớp thuốc bọc ngoài que hàn chỉ để trang trí, không có tác dụng gì.`,
          answer: false,
          explain: r`Thuốc bọc cháy tạo khí và xỉ che chắn kim loại lỏng khỏi không khí, giúp mối hàn ít rỗ và bền.`,
        },
        {
          text: r`Hàn khí thường dùng ngọn lửa của acetylene cháy trong oxygen.`,
          answer: true,
          explain: r`Ngọn lửa acetylene và oxygen có nhiệt độ trên 3 000 °C, đủ làm chảy thép.`,
        },
        {
          text: r`Chi tiết sau khi hàn không bao giờ bị cong vênh.`,
          answer: false,
          explain: r`Chỗ hàn bị nung nóng rồi nguội không đều nên dễ cong vênh, nứt. Đây là nhược điểm chính của hàn.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ưu điểm nổi bật của đúc so với gia công áp lực là`,
      options: [
        r`chi tiết luôn bền, dai hơn.`,
        r`không bao giờ có khuyết tật.`,
        r`làm được vật có hình dạng phức tạp, có lỗ rỗng bên trong, kể cả bằng gang.`,
        r`độ chính xác luôn cao nhất, không cần gia công tiếp.`,
      ],
      answer: 2,
      explain: r`Kim loại lỏng điền đầy mọi chỗ trong khuôn, kể cả quanh lõi, nên đúc làm được hình phức tạp. Nhưng vật đúc thường kém bền hơn vật rèn, dễ có rỗ khí, rỗ xỉ và thường phải gia công tiếp.`,
    },
  ],
};

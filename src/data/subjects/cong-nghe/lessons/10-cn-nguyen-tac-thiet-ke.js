// Công nghệ 10 (Công nghiệp), chương 3: Nguyên tắc thiết kế kĩ thuật.
// Mọi con số trong bài đã được tính lại bằng script riêng.
const r = String.raw;

export default {
  title: "Nguyên tắc thiết kế kĩ thuật",
  goals: [
    r`Trình bày được các nguyên tắc cơ bản của thiết kế kĩ thuật: đơn giản hoá, tối ưu, thẩm mĩ, bền vững, an toàn, tiêu chuẩn hoá.`,
    r`Nhận ra được nguyên tắc nào đã được áp dụng trong một sản phẩm cụ thể.`,
    r`Vận dụng được nguyên tắc tối ưu để so sánh phương án bằng tính toán đơn giản.`,
  ],
  blocks: [
    { type: "heading", text: "Nguyên tắc thiết kế là gì?" },
    {
      type: "text",
      text: r`Nguyên tắc thiết kế là những điều người thiết kế luôn hướng tới khi đề xuất và chọn giải pháp. Chúng giúp sản phẩm dễ làm, dễ dùng, rẻ, đẹp, an toàn và ít hại cho môi trường.`,
    },
    {
      type: "table",
      table: {
        head: ["Nguyên tắc", "Nội dung", "Ví dụ"],
        rows: [
          ["Đơn giản hoá", "Kết cấu đơn giản, ít chi tiết, dễ chế tạo, lắp ráp, sử dụng, sửa chữa", "Vỏ máy gài khớp thay cho bắt nhiều vít; điều khiển chỉ cần một nút"],
          ["Tối ưu", "Đạt chức năng cần có với ít vật liệu, năng lượng, chi phí nhất", "Chọn hình dạng hộp tốn ít vật liệu nhất cho cùng dung tích"],
          ["Thẩm mĩ", "Hình dáng, màu sắc, tỉ lệ hài hoà, hợp thị hiếu người dùng", "Đồ gia dụng có màu sắc nhẹ nhàng, đường nét mềm mại"],
          ["Bền vững", "Thân thiện với môi trường trong cả vòng đời: vật liệu tái chế, tiết kiệm năng lượng, dùng được lâu, dễ sửa", "Pin thay được thay vì gắn chết; vỏ làm từ nhựa tái chế"],
          ["An toàn", "Không gây hại cho người dùng và người xung quanh, kể cả khi dùng sai", "Máy xay chỉ chạy khi cối đã lắp đúng vị trí"],
          ["Tiêu chuẩn hoá", "Dùng chi tiết, kích thước theo tiêu chuẩn có sẵn", "Dùng bu lông, đai ốc, ổ bi tiêu chuẩn dễ mua, dễ thay"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ nhanh",
      text: r`Đơn giản để dễ làm, dễ dùng. Tối ưu để đỡ tốn. Thẩm mĩ để người dùng thích. Bền vững để bảo vệ môi trường. An toàn là điều bắt buộc. Tiêu chuẩn hoá để dễ thay thế.`,
    },
    {
      type: "text",
      text: r`Các nguyên tắc có khi kéo nhau theo hướng khác nhau, ví dụ thêm chi tiết trang trí tăng thẩm mĩ nhưng làm sản phẩm phức tạp và đắt hơn. Người thiết kế phải cân nhắc, dựa vào tiêu chí đã đặt ra ở bước đầu của quy trình thiết kế.`,
    },

    { type: "heading", text: "Ví dụ mẫu" },
    {
      type: "example",
      q: r`Cần làm một hộp kín bằng tôn có thể tích 1 000 cm³. Phương án A là hộp lập phương cạnh 10 cm. Phương án B là hộp dài 20 cm, rộng 10 cm, cao 5 cm. Theo nguyên tắc tối ưu về vật liệu, nên chọn phương án nào?`,
      steps: [
        r`Kiểm tra thể tích: A là $10 \times 10 \times 10 = 1\,000$ cm³; B là $20 \times 10 \times 5 = 1\,000$ cm³. Hai hộp chứa được như nhau.`,
        r`Hộp kín có 6 mặt. Diện tích tôn của A: $6 \times 10 \times 10 = 600$ cm².`,
        r`Diện tích tôn của B: $2 \times (20 \times 10 + 20 \times 5 + 10 \times 5) = 2 \times (200 + 100 + 50) = 700$ cm².`,
        r`A tốn ít hơn B: $700 - 600 = 100$ cm² tôn mỗi hộp.`,
        r`Kết luận: nếu chỉ xét vật liệu thì chọn phương án A. Nếu hộp phải đặt vừa một ngăn kéo thấp thì có thể phải chọn B; đó là lúc cân nhắc giữa các tiêu chí.`,
      ],
    },
    {
      type: "example",
      q: r`Một chiếc đèn pin mới thay thân bằng nhựa tái chế, dùng pin sạc thay được, bỏ bớt 4 con vít bằng khớp gài. Hãy chỉ ra các nguyên tắc thiết kế được áp dụng.`,
      steps: [
        r`Nhựa tái chế: nguyên tắc bền vững.`,
        r`Pin sạc thay được giúp đèn dùng lâu, ít rác pin: cũng là nguyên tắc bền vững.`,
        r`Bỏ vít, dùng khớp gài: ít chi tiết, lắp nhanh, đó là nguyên tắc đơn giản hoá.`,
        r`Kết luận: thiết kế áp dụng nguyên tắc bền vững và đơn giản hoá.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Thiết kế máy xay sinh tố chỉ hoạt động khi nắp cối đã được khoá đúng vị trí là áp dụng nguyên tắc`,
      options: [r`thẩm mĩ.`, r`tiêu chuẩn hoá.`, r`an toàn.`, r`tối ưu.`],
      answer: 2,
      explain: r`Khoá liên động này ngăn lưỡi dao quay khi tay người còn có thể chạm vào, bảo vệ người dùng.`,
    },
    {
      kind: "choice",
      q: r`Dùng bu lông, đai ốc có kích thước theo tiêu chuẩn thay vì tự chế loại riêng là áp dụng nguyên tắc`,
      options: [r`tiêu chuẩn hoá.`, r`thẩm mĩ.`, r`an toàn.`, r`bền vững.`],
      answer: 0,
      explain: r`Chi tiết tiêu chuẩn có sẵn trên thị trường, rẻ và dễ thay khi hỏng.`,
    },
    {
      kind: "choice",
      q: r`Cần một thùng chứa kín (6 mặt) có thể tích 8 000 cm³. Phương án X: lập phương cạnh 20 cm. Phương án Y: 40 × 20 × 10 cm. Phương án Y tốn nhiều hơn X bao nhiêu cm² vật liệu?`,
      options: [r`800 cm².`, r`2 400 cm².`, r`2 800 cm².`, r`400 cm².`],
      answer: 3,
      steps: [
        r`Kiểm tra thể tích: $20 \times 20 \times 20 = 8\,000$ và $40 \times 20 \times 10 = 8\,000$ cm³, bằng nhau.`,
        r`X: $6 \times 20 \times 20 = 2\,400$ cm².`,
        r`Y: $2 \times (40 \times 20 + 40 \times 10 + 20 \times 10) = 2 \times (800 + 400 + 200) = 2\,800$ cm².`,
        r`Chênh lệch: $2\,800 - 2\,400 = 400$ cm². Con số 2 800 cm² là diện tích của Y, chưa trừ.`,
      ],
    },
    {
      kind: "tf",
      q: r`Nhận xét về thiết kế một chiếc điện thoại có pin gắn chết vào thân máy, vỏ dán keo kín, dùng ốc vít loại đặc biệt mà thợ ngoài không có dụng cụ mở.`,
      statements: [
        {
          text: r`Thiết kế này chưa tốt theo nguyên tắc bền vững vì khó sửa, khó thay pin.`,
          answer: true,
          explain: r`Khi pin chai, người dùng dễ bỏ cả máy, làm tăng rác thải điện tử.`,
        },
        {
          text: r`Dùng ốc vít loại đặc biệt là đúng nguyên tắc tiêu chuẩn hoá.`,
          answer: false,
          explain: r`Ốc vít đặc biệt là đi ngược tiêu chuẩn hoá; chi tiết tiêu chuẩn mới dễ thay thế.`,
        },
        {
          text: r`Vỏ dán kín có thể giúp máy mỏng và chống nước tốt hơn.`,
          answer: true,
          explain: r`Thiết kế nào cũng có mặt lợi; vỏ dán kín đổi lấy độ mỏng và khả năng chống nước, nhưng phải trả giá ở khả năng sửa chữa.`,
        },
        {
          text: r`Nguyên tắc thẩm mĩ quan trọng hơn an toàn nên có thể bỏ qua an toàn của pin để máy đẹp hơn.`,
          answer: false,
          explain: r`An toàn là bắt buộc, không đánh đổi được với bất kì nguyên tắc nào khác.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thay vỏ máy được bắt bằng 8 con vít bằng hai nửa vỏ gài khớp vào nhau là áp dụng chủ yếu nguyên tắc`,
      options: [r`bền vững.`, r`đơn giản hoá.`, r`thẩm mĩ.`, r`an toàn.`],
      answer: 1,
      explain: r`Bớt chi tiết và bớt thao tác lắp ráp là đơn giản hoá kết cấu.`,
    },
  ],
};

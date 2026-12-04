// Địa lí 10, chương 3: Thạch quyển và nội lực. Số liệu tốc độ nâng, hạ trong bài là số liệu giả định.
const FAULT =
  '<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="12" fill="currentColor">' +
  '<path d="M10 40 L100 40 L120 115 L10 115 Z" fill="currentColor" fill-opacity="0.15" stroke="currentColor"/>' +
  '<path d="M100 70 L200 70 L180 115 L120 115 Z" fill="currentColor" fill-opacity="0.4" stroke="currentColor"/>' +
  '<path d="M200 40 L310 40 L310 115 L180 115 Z" fill="currentColor" fill-opacity="0.15" stroke="currentColor"/>' +
  '<text x="150" y="60" text-anchor="middle">Địa hào</text>' +
  '<text x="55" y="30" text-anchor="middle">Địa luỹ</text><text x="255" y="30" text-anchor="middle">Địa luỹ</text>' +
  '<path d="M150 74 L150 96 M144 90 L150 98 L156 90" fill="none" stroke="currentColor" stroke-width="2"/>' +
  "</svg>";

export default {
  title: "Thạch quyển và nội lực",
  goals: [
    "Nêu được khái niệm thạch quyển và phân biệt được thạch quyển với vỏ Trái Đất.",
    "Trình bày được nguồn gốc của nội lực.",
    "Trình bày được tác động của nội lực: vận động theo phương thẳng đứng và theo phương nằm ngang (uốn nếp, đứt gãy).",
  ],
  blocks: [
    { type: "heading", text: "Thạch quyển" },
    {
      type: "text",
      text: "Thạch quyển là lớp vỏ cứng ngoài cùng của Trái Đất, gồm vỏ Trái Đất và phần trên cùng của manti, dày khoảng 100 km. Thạch quyển bị chia thành các mảng kiến tạo, trôi trên lớp vật chất quánh dẻo bên dưới.",
    },
    { type: "heading", text: "Nội lực là gì?" },
    {
      type: "text",
      text: "Nội lực là lực sinh ra ở bên trong Trái Đất. Năng lượng của nó chủ yếu đến từ sự phân huỷ các chất phóng xạ, sự dịch chuyển và sắp xếp lại vật chất theo trọng lực, và các phản ứng hoá học bên trong lòng đất.",
    },
    {
      type: "key",
      title: "Nội lực làm gì với địa hình?",
      text: "Nội lực làm cho vỏ Trái Đất nâng lên, hạ xuống, uốn nếp, đứt gãy, và gây ra động đất, núi lửa. Nói gọn: nội lực có xu hướng làm bề mặt Trái Đất thêm gồ ghề, cao thấp khác nhau.",
    },
    { type: "heading", text: "Vận động theo phương thẳng đứng" },
    {
      type: "list",
      items: [
        "Vỏ Trái Đất nâng lên ở vùng này, hạ xuống ở vùng khác. Vận động xảy ra rất chậm nhưng trên diện tích rộng và kéo dài.",
        "Hệ quả: đường bờ biển thay đổi. Nơi hạ xuống thì biển lấn vào đất liền (biển tiến), nơi nâng lên thì đất liền mở rộng ra (biển thoái).",
      ],
    },
    {
      type: "example",
      q: "Một đoạn bờ biển được nâng lên đều với tốc độ 3 mm mỗi năm. Sau 5 000 năm, đoạn bờ biển đó cao thêm bao nhiêu mét?",
      steps: [
        "Độ cao tăng thêm = tốc độ × thời gian = 3 × 5 000 = 15 000 mm.",
        "Đổi đơn vị: 1 m = 1 000 mm.",
        "15 000 : 1 000 = 15 m.",
        "Đáp số: 15 m. Một vài mm mỗi năm, sau vài nghìn năm đã làm thay đổi rõ đường bờ biển.",
      ],
    },
    { type: "heading", text: "Vận động theo phương nằm ngang" },
    {
      type: "list",
      items: [
        "Uốn nếp: ở nơi đá còn mềm dẻo, khi bị nén ép theo chiều ngang thì các lớp đá bị uốn cong thành nếp. Nén ép mạnh trên diện rộng tạo thành các dãy núi uốn nếp.",
        "Đứt gãy: ở nơi đá cứng, khi bị nén ép hoặc tách dãn quá mạnh thì đá bị gãy vỡ và dịch chuyển. Phần đất sụt xuống gọi là địa hào, phần đất trồi lên gọi là địa luỹ.",
      ],
    },
    { type: "figure", svg: FAULT, caption: "Đứt gãy: khối giữa sụt xuống thành địa hào, hai bên là địa luỹ." },
    {
      type: "example",
      q: "Vì sao cùng chịu lực nén ép theo phương nằm ngang mà nơi này tạo ra nếp uốn, nơi kia lại tạo ra đứt gãy?",
      steps: [
        "Kết quả phụ thuộc vào độ cứng của đá và cường độ lực.",
        "Đá mềm dẻo (ví dụ lớp trầm tích còn mềm) chịu được biến dạng, nên bị uốn cong mà không gãy: tạo nếp uốn.",
        "Đá cứng giòn không uốn được, khi lực vượt quá sức chịu thì bị gãy vỡ: tạo đứt gãy, địa hào, địa luỹ.",
        "Kết luận: lực như nhau nhưng tính chất đá khác nhau sinh ra dạng địa hình khác nhau.",
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: "Nguồn năng lượng chủ yếu sinh ra nội lực là",
      options: [
        "năng lượng bức xạ Mặt Trời.",
        "sự phân huỷ các chất phóng xạ trong lòng Trái Đất.",
        "sức gió và sức nước chảy.",
        "hoạt động sản xuất của con người.",
      ],
      answer: 1,
      explain: "Nội lực lấy năng lượng từ bên trong Trái Đất: phân huỷ chất phóng xạ, dịch chuyển vật chất theo trọng lực, phản ứng hoá học. Bức xạ Mặt Trời là nguồn năng lượng của ngoại lực.",
    },
    {
      kind: "choice",
      q: "Phần đất bị sụt xuống giữa hai đường đứt gãy được gọi là",
      options: ["địa hào.", "địa luỹ.", "nếp uốn.", "sống núi ngầm."],
      answer: 0,
      explain: "Khối đất sụt xuống là địa hào, khối đất trồi lên là địa luỹ.",
    },
    {
      kind: "short",
      q: "Một vùng ven biển bị hạ xuống đều với tốc độ 1,5 mm mỗi năm. Sau bao nhiêu năm thì vùng đó hạ xuống được 6 m?",
      answer: "4000",
      steps: ["Đổi 6 m = 6 000 mm.", "Thời gian = 6 000 : 1,5 = 4 000 năm.", "Đáp số: 4 000 năm."],
    },
    {
      kind: "tf",
      q: "Xét các nhận định sau về nội lực.",
      statements: [
        {
          text: "Vận động theo phương thẳng đứng xảy ra nhanh và trên phạm vi rất hẹp.",
          answer: false,
          explain: "Vận động theo phương thẳng đứng xảy ra chậm, trên diện tích rộng và kéo dài.",
        },
        {
          text: "Hiện tượng biển tiến xảy ra ở nơi vỏ Trái Đất bị hạ xuống.",
          answer: true,
          explain: "Khi đất liền hạ xuống, nước biển tràn vào sâu hơn, đường bờ biển lùi vào đất liền.",
        },
        {
          text: "Nếp uốn thường hình thành ở nơi đá cứng giòn.",
          answer: false,
          explain: "Đá cứng giòn thường bị đứt gãy. Nếp uốn hình thành ở nơi đá còn mềm dẻo.",
        },
        {
          text: "Nội lực có xu hướng làm bề mặt Trái Đất thêm gồ ghề.",
          answer: true,
          explain: "Nội lực nâng cao, hạ thấp, uốn nếp, đứt gãy vỏ Trái Đất, tạo ra núi cao và vùng trũng.",
        },
      ],
    },
  ],
};

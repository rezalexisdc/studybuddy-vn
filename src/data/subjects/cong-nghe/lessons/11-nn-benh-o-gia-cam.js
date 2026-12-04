// Công nghệ 11 (Nông nghiệp), chương 4: Một số bệnh phổ biến ở gia cầm.
const r = String.raw;

export default {
  title: "Một số bệnh phổ biến ở gia cầm",
  goals: [
    r`Nêu được nguyên nhân, triệu chứng chính và biện pháp phòng bệnh Newcastle, bệnh cúm gia cầm, bệnh Gumboro.`,
    r`Nhận biết được bệnh cầu trùng gà và cách phòng, trị.`,
    r`Vận dụng được lịch tiêm phòng và an toàn sinh học trong chăn nuôi gà.`,
  ],
  blocks: [
    { type: "heading", text: "1. Bệnh Newcastle (bệnh gà rù)" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: virus Newcastle. Bệnh lây rất nhanh qua tiếp xúc, qua phân, thức ăn, nước uống, dụng cụ, người và chim hoang.`,
        r`Triệu chứng: gà ủ rũ, bỏ ăn, diều căng chứa nước nhớt; khó thở; tiêu chảy phân xanh hoặc trắng; ở thể kéo dài gà có dấu hiệu thần kinh như ngoẹo đầu, đi vòng tròn. Mổ khám thường thấy xuất huyết ở dạ dày tuyến.`,
        r`Phòng, trị: không có thuốc đặc trị. Phòng bằng vaccine theo lịch (như vaccine Lasota nhỏ mắt, mũi hoặc cho uống lúc gà con; tiêm nhắc lại khi gà lớn), kết hợp vệ sinh, an toàn sinh học.`,
      ],
    },

    { type: "heading", text: "2. Bệnh cúm gia cầm" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: virus cúm A, trong đó các chủng độc lực cao như H5N1, H5N6 gây chết hàng loạt. Một số chủng có thể lây sang người, gây bệnh nặng.`,
        r`Lây lan: qua gia cầm bệnh, chim hoang dã, phân, dụng cụ, xe cộ; buôn bán gia cầm không rõ nguồn gốc.`,
        r`Triệu chứng: gia cầm sốt, ủ rũ, chết đột ngột với tỉ lệ rất cao; mào và tích tím tái, phù đầu và mặt; chảy nước mắt, nước mũi; da chân xuất huyết; gà đẻ giảm đẻ mạnh.`,
        r`Phòng, chống: tiêm vaccine theo hướng dẫn của cơ quan thú y; an toàn sinh học; không nhập gia cầm không rõ nguồn gốc. Khi có dịch phải báo ngay cho thú y, tiêu huỷ gia cầm bệnh theo quy định. Người chăm sóc phải đeo khẩu trang, găng tay, không ăn gia cầm ốm chết.`,
      ],
    },

    { type: "heading", text: "3. Bệnh Gumboro" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: virus Gumboro, tấn công túi Fabricius, một cơ quan miễn dịch của gia cầm non. Gà mắc thường ở giai đoạn khoảng 3 đến 6 tuần tuổi.`,
        r`Triệu chứng: gà ủ rũ, xù lông, tiêu chảy phân trắng loãng; mổ khám thấy túi Fabricius sưng, xuất huyết; cơ đùi, cơ ngực có vệt xuất huyết.`,
        r`Tác hại: ngoài số gà chết, gà khỏi bệnh bị suy giảm miễn dịch, tiêm vaccine bệnh khác kém hiệu quả, dễ mắc bệnh khác.`,
        r`Phòng: không có thuốc đặc trị; dùng vaccine Gumboro cho gà con đúng lịch; vệ sinh, sát trùng chuồng kĩ giữa các lứa nuôi.`,
      ],
    },

    { type: "heading", text: "4. Bệnh cầu trùng gà" },
    {
      type: "text",
      text: r`Bệnh cầu trùng do một loại kí sinh trùng đơn bào (cầu trùng Eimeria) sống ở ruột gà gây ra. Gà ăn phải noãn nang cầu trùng trong chất độn chuồng ẩm, thức ăn, nước. Gà ủ rũ, phân lẫn máu hoặc phân sáp màu nâu đỏ, gầy, thiếu máu. Khác với ba bệnh trên, cầu trùng điều trị được bằng thuốc đặc hiệu trị cầu trùng; phòng bằng giữ chất độn chuồng khô, bổ sung thuốc phòng hoặc vaccine cầu trùng.`,
    },
    {
      type: "table",
      table: {
        head: ["Bệnh", "Tác nhân", "Dấu hiệu dễ nhớ", "Thuốc đặc trị"],
        rows: [
          ["Newcastle", "Virus", "Diều căng nước, ngoẹo đầu, xuất huyết dạ dày tuyến", "Không"],
          ["Cúm gia cầm", "Virus cúm A", "Chết đột ngột hàng loạt, mào tích tím, phù đầu; có thể lây sang người", "Không"],
          ["Gumboro", "Virus", "Gà 3 đến 6 tuần, túi Fabricius sưng, xuất huyết cơ đùi, cơ ngực", "Không"],
          ["Cầu trùng", "Kí sinh trùng đơn bào", "Phân lẫn máu, chuồng ẩm", "Có"],
        ],
      },
    },
    {
      type: "key",
      title: "Phòng bệnh gia cầm hiệu quả",
      text: r`Tiêm vaccine đầy đủ theo lịch (Newcastle, Gumboro, cúm gia cầm...); nuôi cùng vào cùng ra, sát trùng và để trống chuồng giữa các lứa; giữ chất độn chuồng khô; ngăn chim hoang tiếp xúc với đàn; không mua gia cầm không rõ nguồn gốc.`,
    },

    {
      type: "example",
      q: r`Một đàn gà thịt 4 tuần tuổi bỗng ủ rũ, xù lông, tiêu chảy phân trắng loãng. Mổ khám vài con chết thấy túi Fabricius sưng to, xuất huyết, cơ đùi có vệt xuất huyết. Gà đã được tiêm vaccine Newcastle nhưng chưa dùng vaccine Gumboro. Đây có khả năng là bệnh gì? Nên xử lí thế nào?`,
      steps: [
        r`Tuổi gà 4 tuần nằm trong khoảng hay mắc bệnh Gumboro.`,
        r`Túi Fabricius sưng, xuất huyết và xuất huyết cơ đùi là dấu hiệu điển hình của Gumboro.`,
        r`Đàn chưa được dùng vaccine Gumboro, nên nhiều khả năng đây là bệnh Gumboro.`,
        r`Báo thú y để chẩn đoán xác định. Bệnh do virus, không có thuốc đặc trị: tách gà ốm, giữ ấm, cho uống nước sạch có điện giải, chống bội nhiễm theo chỉ định thú y.`,
        r`Rút kinh nghiệm: lứa sau dùng vaccine Gumboro đúng lịch và sát trùng chuồng kĩ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bệnh nào sau đây ở gia cầm có thể lây sang người?`,
      options: [r`Bệnh Gumboro.`, r`Bệnh cúm gia cầm.`, r`Bệnh cầu trùng.`, r`Bệnh Newcastle.`],
      answer: 1,
      explain: r`Một số chủng virus cúm A ở gia cầm (như H5N1) có thể lây sang người, gây bệnh nặng. Vì thế người chăm sóc phải bảo hộ và không ăn gia cầm ốm chết.`,
    },
    {
      kind: "choice",
      q: r`Virus Gumboro tấn công chủ yếu vào cơ quan nào của gà?`,
      options: [r`Túi Fabricius.`, r`Mào và tích.`, r`Diều.`, r`Buồng trứng.`],
      answer: 0,
      explain: r`Túi Fabricius là cơ quan miễn dịch của gia cầm non. Virus phá huỷ cơ quan này nên gà bị suy giảm miễn dịch.`,
    },
    {
      kind: "tf",
      q: r`Về các bệnh phổ biến ở gia cầm:`,
      statements: [
        {
          text: r`Bệnh Newcastle có thuốc kháng sinh đặc trị.`,
          answer: false,
          explain: r`Newcastle do virus, không có thuốc đặc trị; phòng bằng vaccine và an toàn sinh học.`,
        },
        {
          text: r`Bệnh cầu trùng gà do kí sinh trùng đơn bào gây ra và điều trị được bằng thuốc đặc hiệu.`,
          answer: true,
          explain: r`Cầu trùng là kí sinh trùng ở ruột; có thuốc đặc hiệu trị cầu trùng.`,
        },
        {
          text: r`Giữ chất độn chuồng khô ráo giúp hạn chế bệnh cầu trùng.`,
          answer: true,
          explain: r`Noãn nang cầu trùng phát triển tốt trong chất độn ẩm; chuồng khô thì gà ít nhiễm.`,
        },
        {
          text: r`Gà khỏi bệnh Gumboro có hệ miễn dịch khoẻ hơn gà chưa mắc bệnh.`,
          answer: false,
          explain: r`Ngược lại, Gumboro phá túi Fabricius nên gà khỏi bệnh bị suy giảm miễn dịch, dễ mắc bệnh khác.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Gà có dấu hiệu ngoẹo đầu, đi vòng tròn, diều căng chứa nước nhớt, mổ khám thấy xuất huyết ở dạ dày tuyến. Đây là dấu hiệu điển hình của bệnh`,
      options: [r`cầu trùng.`, r`Gumboro.`, r`Newcastle.`, r`thiếu calcium.`],
      answer: 2,
      explain: r`Dấu hiệu thần kinh (ngoẹo đầu), diều căng nước và xuất huyết dạ dày tuyến là những dấu hiệu hay gặp của Newcastle.`,
    },
    {
      kind: "choice",
      q: r`Khi phát hiện dịch cúm gia cầm trong đàn, việc làm đúng là`,
      options: [
        r`giết mổ gia cầm ốm để ăn cho đỡ phí.`,
        r`bán gia cầm còn khoẻ sang vùng khác.`,
        r`tiêm kháng sinh cho cả đàn rồi nuôi tiếp.`,
        r`báo ngay cho thú y và tiêu huỷ gia cầm bệnh theo quy định, người tiếp xúc phải bảo hộ.`,
      ],
      answer: 3,
      explain: r`Cúm gia cầm có thể lây sang người và lây lan rất nhanh. Phải báo thú y, xử lí theo quy định; ăn hoặc bán gia cầm bệnh làm lây lan dịch; kháng sinh không diệt virus.`,
    },
  ],
};

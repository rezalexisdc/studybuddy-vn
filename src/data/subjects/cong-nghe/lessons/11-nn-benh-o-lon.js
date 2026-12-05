// Công nghệ 11 (Nông nghiệp), chương 4: Một số bệnh phổ biến ở lợn.
const r = String.raw;

export default {
  title: "Một số bệnh phổ biến ở lợn",
  goals: [
    r`Nêu được nguyên nhân, đặc điểm lây lan và triệu chứng chính của bệnh dịch tả lợn châu Phi, bệnh tai xanh và bệnh tụ huyết trùng lợn.`,
    r`Nêu được biện pháp phòng, trị cho từng bệnh.`,
    r`Phân biệt được bệnh do virus và bệnh do vi khuẩn trong cách xử lí.`,
  ],
  blocks: [
    { type: "heading", text: "1. Bệnh dịch tả lợn châu Phi" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: virus dịch tả lợn châu Phi (ASFV). Virus sống rất lâu trong thịt, sản phẩm thịt lợn và môi trường.`,
        r`Lây lan: lợn tiếp xúc trực tiếp với lợn bệnh; qua thức ăn thừa có thịt lợn nhiễm virus; qua người, xe, dụng cụ, quần áo dính mầm bệnh; qua ve mềm. Bệnh chỉ mắc ở lợn, không lây sang người.`,
        r`Triệu chứng: lợn sốt cao, bỏ ăn, nằm chồng đống; da vùng tai, bụng, bốn chân đỏ hoặc tím tái, có điểm xuất huyết; có thể nôn, tiêu chảy hoặc táo bón; lợn chết nhanh, tỉ lệ chết rất cao.`,
        r`Phòng, trị: không có thuốc đặc trị. Việt Nam đã nghiên cứu và cấp phép một số vaccine, nhưng biện pháp chủ chốt vẫn là an toàn sinh học: không dùng thức ăn thừa chưa xử lí, sát trùng người và xe ra vào, kiểm soát nguồn lợn giống. Khi có dịch phải báo thú y, tiêu huỷ lợn bệnh theo hướng dẫn.`,
      ],
    },

    { type: "heading", text: "2. Bệnh tai xanh (hội chứng rối loạn hô hấp và sinh sản ở lợn, PRRS)" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: virus PRRS. Virus làm suy giảm miễn dịch nên lợn dễ mắc thêm các bệnh do vi khuẩn khác.`,
        r`Triệu chứng: lợn sốt, bỏ ăn, khó thở; một số con tai chuyển màu tím xanh (vì thế gọi là tai xanh). Lợn nái mang thai dễ sảy thai, đẻ non, thai chết; lợn con yếu, chết nhiều.`,
        r`Phòng, trị: không có thuốc đặc trị virus; dùng vaccine phòng bệnh, an toàn sinh học, nuôi cùng vào cùng ra. Khi lợn bệnh, chăm sóc, hạ sốt, chống bội nhiễm theo chỉ định thú y.`,
      ],
    },

    { type: "heading", text: "3. Bệnh tụ huyết trùng lợn" },
    {
      type: "list",
      items: [
        r`Nguyên nhân: vi khuẩn Pasteurella multocida. Vi khuẩn thường có sẵn ở đường hô hấp; bệnh hay phát khi lợn yếu, thời tiết thay đổi đột ngột, nóng ẩm, vận chuyển xa.`,
        r`Triệu chứng: sốt cao, bỏ ăn, thở khó, ho; vùng hầu có thể sưng; da có những mảng đỏ, xuất huyết; lợn có thể chết nhanh nếu không chữa kịp.`,
        r`Phòng, trị: tiêm vaccine tụ huyết trùng; giữ chuồng ấm, thoáng, tránh để lợn bị lạnh, stress. Vì là bệnh do vi khuẩn nên điều trị được bằng kháng sinh phù hợp nếu phát hiện sớm, theo chỉ định của thú y.`,
      ],
    },

    {
      type: "table",
      table: {
        head: ["Bệnh", "Tác nhân", "Thuốc đặc trị", "Phòng chủ yếu"],
        rows: [
          ["Dịch tả lợn châu Phi", "Virus", "Không có", "An toàn sinh học (kết hợp vaccine được cấp phép)"],
          ["Tai xanh (PRRS)", "Virus", "Không có", "Vaccine, an toàn sinh học"],
          ["Tụ huyết trùng", "Vi khuẩn", "Kháng sinh, nếu chữa sớm", "Vaccine, chăm sóc tốt khi thời tiết thay đổi"],
        ],
      },
    },
    {
      type: "key",
      title: "Nhớ",
      text: r`Bệnh do virus: không có thuốc đặc trị, chủ yếu phòng bằng vaccine và an toàn sinh học. Bệnh do vi khuẩn: chữa được bằng kháng sinh khi phát hiện sớm, nhưng vẫn nên phòng bằng vaccine và chăm sóc tốt.`,
    },

    {
      type: "example",
      q: r`Một hộ nuôi lợn ở xã đang có dịch tả lợn châu Phi. Hộ hàng xóm cho họ thức ăn thừa từ quán ăn có thịt lợn để nuôi lợn cho đỡ tốn. Hộ này nên làm gì để bảo vệ đàn lợn?`,
      steps: [
        r`Nhận định: dịch tả lợn châu Phi do virus, không có thuốc đặc trị; virus sống lâu trong thịt lợn và lây qua thức ăn thừa.`,
        r`Không dùng thức ăn thừa có thịt lợn chưa rõ nguồn gốc, chưa xử lí nhiệt kĩ.`,
        r`Hạn chế người lạ vào chuồng; người nuôi thay quần áo, ủng riêng; sát trùng chuồng, lối đi, xe cộ.`,
        r`Không mua thêm lợn trong thời gian có dịch; theo dõi đàn hằng ngày, thấy lợn sốt, bỏ ăn, da tím đỏ phải cách li và báo thú y ngay.`,
        r`Kết luận: bảo vệ đàn bằng an toàn sinh học, bắt đầu từ việc từ chối thức ăn thừa.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tác nhân gây bệnh dịch tả lợn châu Phi là`,
      options: [r`vi khuẩn.`, r`nấm.`, r`virus.`, r`giun sán.`],
      answer: 2,
      explain: r`Dịch tả lợn châu Phi do virus ASFV gây ra, vì thế không có thuốc kháng sinh nào chữa được.`,
    },
    {
      kind: "choice",
      q: r`Biện pháp chủ chốt để phòng bệnh dịch tả lợn châu Phi hiện nay là`,
      options: [
        r`tiêm kháng sinh định kì cho cả đàn.`,
        r`áp dụng nghiêm ngặt an toàn sinh học.`,
        r`cho lợn ăn nhiều thức ăn thừa để tăng sức đề kháng.`,
        r`thả lợn ra ngoài cho tiếp xúc với lợn nhà khác.`,
      ],
      answer: 1,
      explain: r`Kháng sinh không diệt được virus. Thức ăn thừa và tiếp xúc với lợn khác là đường lây của bệnh. An toàn sinh học là biện pháp chủ chốt.`,
    },
    {
      kind: "tf",
      q: r`Về các bệnh phổ biến ở lợn:`,
      statements: [
        {
          text: r`Bệnh tai xanh làm lợn nái mang thai dễ sảy thai, đẻ non.`,
          answer: true,
          explain: r`Tên đầy đủ là hội chứng rối loạn hô hấp và sinh sản, nên ảnh hưởng mạnh tới lợn nái mang thai.`,
        },
        {
          text: r`Bệnh tụ huyết trùng lợn do virus gây ra nên không chữa được bằng kháng sinh.`,
          answer: false,
          explain: r`Tụ huyết trùng do vi khuẩn Pasteurella multocida, điều trị được bằng kháng sinh phù hợp nếu phát hiện sớm.`,
        },
        {
          text: r`Bệnh dịch tả lợn châu Phi lây sang người khi ăn thịt lợn.`,
          answer: false,
          explain: r`Bệnh chỉ mắc ở lợn, không lây sang người. Tuy vậy không được giết mổ, bán lợn bệnh vì làm lây lan virus sang đàn lợn khác.`,
        },
        {
          text: r`Thời tiết thay đổi đột ngột, lợn bị lạnh là điều kiện thuận lợi cho bệnh tụ huyết trùng phát ra.`,
          answer: true,
          explain: r`Vi khuẩn có thể có sẵn ở đường hô hấp; khi lợn yếu, stress do thời tiết thì bệnh phát ra.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Lợn trong đàn sốt cao, bỏ ăn, da tai và bụng tím đỏ, chết nhanh với tỉ lệ cao; trong vùng đang có dịch tả lợn châu Phi. Việc làm đúng là`,
      options: [
        r`báo ngay cho thú y, cách li đàn, không bán chạy lợn.`,
        r`tiêm kháng sinh liều cao rồi tiếp tục nuôi bình thường.`,
        r`bán ngay số lợn còn khoẻ ra chợ.`,
        r`vứt xác lợn chết xuống mương.`,
      ],
      answer: 0,
      explain: r`Đây là các dấu hiệu nghi dịch tả lợn châu Phi. Phải báo thú y để chẩn đoán và xử lí; bán chạy hay vứt xác làm virus lan rộng; kháng sinh không có tác dụng.`,
    },
    {
      kind: "choice",
      q: r`Bệnh nào sau đây ở lợn có thể điều trị bằng kháng sinh nếu phát hiện sớm?`,
      options: [r`Dịch tả lợn châu Phi.`, r`Tai xanh.`, r`Cả ba bệnh trong bài.`, r`Tụ huyết trùng.`],
      answer: 3,
      explain: r`Chỉ tụ huyết trùng do vi khuẩn nên kháng sinh có tác dụng. Dịch tả lợn châu Phi và tai xanh do virus.`,
    },
  ],
};

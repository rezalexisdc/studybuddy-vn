// Công nghệ 12 (Nông nghiệp), chương 5: Xử lí môi trường nuôi thuỷ sản.
const r = String.raw;

export default {
  title: "Xử lí môi trường nuôi thuỷ sản",
  goals: [
    r`Trình bày được cách xử lí nước trước khi nuôi, trong khi nuôi và xử lí chất thải sau khi nuôi.`,
    r`Giải thích được tác dụng của vôi, chế phẩm vi sinh, thay nước, sục khí và ao lắng.`,
    r`Tính được lượng vôi cần bón và lượng nước cần thay cho một ao nuôi.`,
  ],
  blocks: [
    { type: "heading", text: "Xử lí ở ba thời điểm" },
    {
      type: "text",
      text: r`Bài trước giúp ta phát hiện khi nào nước xấu. Bài này trả lời câu hỏi tiếp theo: làm gì để nước tốt trở lại. Việc xử lí diễn ra ở ba thời điểm: trước khi thả giống, trong lúc nuôi, và với nước thải, bùn thải sau khi nuôi.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="8" y="40" width="96" height="56" rx="8"/><rect x="132" y="40" width="96" height="56" rx="8"/><rect x="256" y="40" width="96" height="56" rx="8"/><path d="M104 68 H128 M122 62 L128 68 L122 74"/><path d="M228 68 H252 M246 62 L252 68 L246 74"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="56" y="64">Ao lắng</text><text x="56" y="81" font-size="11">lắng, khử trùng</text><text x="180" y="64">Ao nuôi</text><text x="180" y="81" font-size="11">vôi, vi sinh, sục khí</text><text x="304" y="64">Ao xử lí thải</text><text x="304" y="81" font-size="11">lắng, xử lí</text><text x="56" y="124" font-size="11">nước cấp vào</text><text x="304" y="124" font-size="11">thải ra khi đã sạch</text></g></svg>`,
      caption: "Nước đi qua ao lắng trước khi vào ao nuôi, và qua ao xử lí trước khi thải ra ngoài.",
    },

    { type: "heading", text: "1. Trước khi thả giống" },
    {
      type: "list",
      items: [
        r`Cải tạo đáy ao: tháo cạn, vét bùn, sửa bờ, bón vôi, phơi đáy.`,
        r`Ao lắng: nước lấy từ sông, kênh được giữ trong ao lắng vài ngày cho phù sa lắng xuống, rồi khử trùng để diệt mầm bệnh và sinh vật tạp. Ao lắng cũng là kho nước sạch dự trữ để thay nước khi cần.`,
        r`Cấp nước vào ao nuôi qua lưới lọc, sau đó gây màu nước cho tảo có lợi phát triển.`,
      ],
    },

    { type: "heading", text: "2. Trong khi nuôi" },
    {
      type: "table",
      table: {
        head: ["Biện pháp", "Tác dụng chính", "Dùng khi nào"],
        rows: [
          [r`Vôi nung ($\mathrm{CaO}$)`, "Gặp nước tạo vôi tôi, làm pH tăng mạnh, diệt mầm bệnh", "Chủ yếu để cải tạo, khử trùng đáy ao khi ao cạn"],
          [r`Đá vôi nghiền ($\mathrm{CaCO_3}$), dolomite`, "Tăng độ kiềm, giữ pH ổn định, khử chua", "Trong lúc nuôi, khi pH hoặc độ kiềm thấp, sau mưa lớn"],
          ["Chế phẩm vi sinh", "Vi khuẩn có lợi phân huỷ chất hữu cơ, chuyển ammonia thành chất ít độc hơn, lấn át vi khuẩn có hại", "Định kì trong suốt vụ nuôi"],
          ["Thay nước", "Pha loãng khí độc, chất hữu cơ và tảo quá dày", "Khi chỉ tiêu xấu; mỗi lần thay một phần, bằng nước đã xử lí"],
          ["Sục khí, quạt nước", "Tăng oxygen, xáo trộn các tầng nước, gom chất thải vào giữa ao", "Ban đêm, gần sáng, ngày nắng nóng, mật độ cao"],
          ["Hút bùn (xi phông)", r`Đưa chất thải ở đáy ra khỏi ao, hạn chế sinh $\mathrm{H_2S}$`, "Định kì, nhất là ao tôm thâm canh"],
        ],
      },
    },
    {
      type: "key",
      title: "Vôi nung và đá vôi khác nhau thế nào?",
      text: r`Vôi nung $\mathrm{CaO}$ gặp nước tạo $\mathrm{Ca(OH)_2}$ và toả nhiệt, làm pH tăng rất nhanh nên diệt khuẩn mạnh nhưng có thể làm cá, tôm bị sốc; vì vậy chủ yếu dùng khi cải tạo ao. Đá vôi $\mathrm{CaCO_3}$ tác dụng chậm, êm, làm tăng độ kiềm và giữ pH ổn định nên dùng được trong lúc đang nuôi.`,
    },
    {
      type: "text",
      text: r`Chế phẩm vi sinh chứa các vi khuẩn có lợi như Bacillus (phân huỷ thức ăn thừa, phân) và vi khuẩn nitrat hoá (chuyển ammonia thành nitrite rồi thành nitrate, ít độc hơn nhiều). Các vi khuẩn này cần oxygen để hoạt động, nên dùng chế phẩm vi sinh phải đi kèm sục khí đầy đủ.`,
    },

    { type: "heading", text: "3. Xử lí nước thải và bùn thải" },
    {
      type: "text",
      text: r`Nước thải và bùn đáy ao chứa nhiều chất hữu cơ và có thể có mầm bệnh. Không được xả thẳng ra sông, kênh vì sẽ làm ô nhiễm và lây bệnh sang các ao khác dùng chung nguồn nước. Nước thải được đưa vào ao xử lí để lắng và xử lí bằng vi sinh hoặc hoá chất, đạt yêu cầu mới thải ra. Bùn thải được gom về nơi riêng, phơi khô hoặc ủ, không đổ ra kênh rạch.`,
    },

    {
      type: "example",
      q: r`Một ao nuôi cá rộng 1 500 m², đáy hơi chua. Theo hướng dẫn, khi cải tạo cần bón 10 kg vôi cho mỗi 100 m² đáy ao. Trong lúc nuôi, mực nước ao là 1,2 m. Tính lượng vôi cần bón và thể tích nước cần thay nếu mỗi lần thay 20% lượng nước trong ao.`,
      steps: [
        r`Số phần 100 m² trong ao: $1\,500 : 100 = 15$.`,
        r`Lượng vôi cần bón: $15 \times 10 = 150$ kg.`,
        r`Thể tích nước trong ao: $1\,500 \times 1{,}2 = 1\,800$ m³.`,
        r`Lượng nước cần thay mỗi lần: $1\,800 \times 20\% = 360$ m³.`,
        r`Kết luận: bón 150 kg vôi khi cải tạo; mỗi lần thay 360 m³ nước, lấy từ ao lắng đã xử lí.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong lúc đang nuôi tôm, sau một trận mưa lớn pH và độ kiềm của ao giảm. Nên dùng chất nào để nâng độ kiềm một cách an toàn?`,
      options: [r`Đá vôi nghiền ($\mathrm{CaCO_3}$) hoặc dolomite.`, r`Phân đạm urea.`, r`Muối ăn.`, r`Đường mía.`],
      answer: 0,
      explain: r`Đá vôi và dolomite tác dụng êm, làm tăng độ kiềm và giữ pH ổn định nên dùng được khi tôm đang trong ao. Urea làm tăng ammonia, muối ăn làm đổi độ mặn, đường không làm tăng độ kiềm.`,
    },
    {
      kind: "choice",
      q: r`Vì sao khi dùng chế phẩm vi sinh để xử lí nước cần sục khí đầy đủ?`,
      options: [
        r`Vì sục khí làm chế phẩm tan nhanh hơn trong nước.`,
        r`Vì các vi khuẩn có lợi cần oxygen để phân huỷ chất hữu cơ và chuyển hoá ammonia.`,
        r`Vì sục khí giết các vi khuẩn có lợi còn thừa.`,
        r`Vì sục khí làm tăng độ mặn của nước.`,
      ],
      answer: 1,
      explain: r`Bacillus và vi khuẩn nitrat hoá hoạt động mạnh khi có oxygen. Thiếu oxygen thì chúng hoạt động kém, chất hữu cơ phân huỷ yếm khí lại sinh ra $\mathrm{H_2S}$.`,
    },
    {
      kind: "choice",
      q: r`Vai trò nào sau đây không phải của ao lắng?`,
      options: [
        r`Cho phù sa lắng xuống trước khi cấp nước vào ao nuôi.`,
        r`Khử trùng nước, diệt mầm bệnh và sinh vật tạp.`,
        r`Dự trữ nước sạch để thay khi cần.`,
        r`Làm nơi nuôi thêm tôm giống với mật độ cao.`,
      ],
      answer: 3,
      explain: r`Ao lắng dùng để lắng, xử lí và dự trữ nước. Nếu thả nuôi trong ao lắng thì nước sẽ bẩn và có thể mang mầm bệnh sang ao nuôi.`,
    },
    {
      kind: "tf",
      q: r`Một hộ nuôi cá có ao rộng 2 500 m², mực nước 1,4 m. Kĩ thuật viên hướng dẫn: khi cải tạo bón vôi 8 kg cho mỗi 100 m²; trong vụ nuôi, khi nước xấu thì mỗi lần thay 15% lượng nước.`,
      statements: [
        {
          text: r`Lượng vôi cần bón khi cải tạo ao là 200 kg.`,
          answer: true,
          steps: [r`Số phần 100 m²: $2\,500 : 100 = 25$.`, r`Lượng vôi: $25 \times 8 = 200$ kg.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Thể tích nước trong ao là 3 500 m³.`,
          answer: true,
          steps: [r`Thể tích nước: $2\,500 \times 1{,}4 = 3\,500$ m³.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Mỗi lần thay nước, hộ này cần thay khoảng 375 m³ nước.`,
          answer: false,
          steps: [
            r`Lượng nước thay: $3\,500 \times 15\% = 525$ m³.`,
            r`Con số 375 m³ là do lấy diện tích nhân 15% ($2\,500 \times 15\%$), quên nhân với độ sâu.`,
            r`Phát biểu sai.`,
          ],
        },
        {
          text: r`Nước thay ra có thể xả thẳng ra kênh chung vì chỉ là nước ao.`,
          answer: false,
          explain: r`Nước thải ao nuôi chứa chất hữu cơ và có thể có mầm bệnh. Phải đưa qua ao xử lí rồi mới thải ra.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Vôi nung ($\mathrm{CaO}$) chủ yếu được dùng khi nào và vì sao?`,
      options: [
        r`Trong lúc nuôi, vì nó làm pH tăng rất chậm.`,
        r`Khi cá đang nổi đầu, vì nó cung cấp oxygen.`,
        r`Khi cải tạo đáy ao lúc ao cạn, vì nó làm pH tăng mạnh và diệt mầm bệnh.`,
        r`Khi thu hoạch, vì nó làm cá tăng khối lượng.`,
      ],
      answer: 2,
      explain: r`Vôi nung gặp nước tạo vôi tôi, toả nhiệt và đẩy pH lên rất nhanh, diệt mầm bệnh mạnh. Vì dễ làm cá, tôm bị sốc nên dùng chủ yếu khi ao cạn, chưa thả giống. Vôi không cung cấp oxygen.`,
    },
  ],
};

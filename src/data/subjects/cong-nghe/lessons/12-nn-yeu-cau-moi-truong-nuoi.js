// Công nghệ 12 (Nông nghiệp), chương 5: Yêu cầu chính của môi trường nuôi thuỷ sản.
const r = String.raw;

export default {
  title: "Yêu cầu chính của môi trường nuôi thuỷ sản",
  goals: [
    r`Nêu được các chỉ tiêu chính của nước nuôi: nhiệt độ, độ trong, màu nước, pH, oxygen hoà tan, khí độc, độ mặn, độ kiềm.`,
    r`Giải thích được vì sao mỗi chỉ tiêu ảnh hưởng tới cá, tôm.`,
    r`Đọc được một bảng kết quả đo và chỉ ra chỉ tiêu nào đang không phù hợp.`,
  ],
  blocks: [
    { type: "heading", text: "Nước là \"nhà\" của cá, tôm" },
    {
      type: "text",
      text: r`Cá, tôm thở, ăn, thải chất bẩn và lớn lên ngay trong nước. Nước xấu thì chúng bị sốc, bỏ ăn, chậm lớn và dễ mắc bệnh. Mỗi loài có một khoảng thích hợp cho từng chỉ tiêu. Điều quan trọng không kém là các chỉ tiêu phải ổn định, không thay đổi đột ngột.`,
    },

    { type: "heading", text: "Các chỉ tiêu vật lí" },
    {
      type: "list",
      items: [
        r`Nhiệt độ: cá, tôm là động vật biến nhiệt, thân nhiệt theo nhiệt độ nước. Các loài nước ấm ở nước ta thường hợp với khoảng 25 °C đến 32 °C. Nước quá lạnh hoặc quá nóng làm chúng ăn kém, chậm lớn. Nhiệt độ càng cao thì nước giữ được càng ít oxygen.`,
        r`Độ trong: cho biết ánh sáng xuống sâu tới đâu, chủ yếu do lượng tảo và phù sa quyết định. Ao nuôi thường cần độ trong khoảng 20 cm đến 40 cm tuỳ loài. Nước quá trong là ít tảo, ít thức ăn tự nhiên. Nước quá đục là tảo quá dày hoặc nhiều bùn, ban đêm dễ thiếu oxygen.`,
        r`Màu nước: nước có màu xanh nõn chuối hoặc vàng nâu nhạt là màu của các loại tảo có lợi, tốt cho ao nuôi. Nước xanh đậm, đen, nâu đen, đỏ hoặc có váng là dấu hiệu tảo phát triển quá mức, tảo độc hoặc nước nhiều chất hữu cơ thối rữa.`,
      ],
    },

    { type: "heading", text: "Các chỉ tiêu hoá học" },
    {
      type: "table",
      table: {
        head: ["Chỉ tiêu", "Yêu cầu", "Vì sao quan trọng"],
        rows: [
          ["pH", "Đa số loài hợp với khoảng 6,5 đến 8,5; dao động trong ngày không quá 0,5", "pH quá thấp hoặc quá cao làm hỏng mang, cá tôm bị sốc; pH còn làm thay đổi độ độc của khí độc"],
          ["Oxygen hoà tan", "Cần đủ, thường từ khoảng 4 mg/L trở lên", "Thiếu oxygen thì cá tôm nổi đầu, ăn kém, nặng thì chết hàng loạt"],
          ["Ammonia, nitrite", "Càng thấp càng tốt", "Sinh ra từ thức ăn thừa, phân; gây độc cho mang và máu"],
          [r`$\mathrm{H_2S}$`, "Gần như bằng 0", "Rất độc, có mùi trứng thối, sinh ra ở đáy ao nhiều bùn thiếu oxygen"],
          ["Độ mặn", "Đúng với nhóm loài (ngọt, lợ, mặn) và ổn định", "Độ mặn đổi đột ngột làm cá tôm sốc, yếu, dễ bệnh"],
          ["Độ kiềm", "Đủ cao và ổn định", "Giữ cho pH ít dao động; giúp tôm cứng vỏ sau khi lột xác"],
        ],
      },
    },
    {
      type: "key",
      title: "Ammonia độc hơn khi pH và nhiệt độ cao",
      text: r`Trong nước, ammonia có hai dạng: $\mathrm{NH_4^+}$ (ít độc) và $\mathrm{NH_3}$ (rất độc). Khi pH và nhiệt độ tăng, phần $\mathrm{NH_3}$ tăng lên nên nước độc hơn dù tổng lượng ammonia không đổi. Ngược lại, $\mathrm{H_2S}$ độc hơn khi pH thấp.`,
    },

    { type: "heading", text: "Oxygen và pH thay đổi trong ngày" },
    {
      type: "text",
      text: r`Ban ngày tảo quang hợp: hấp thụ carbon dioxide và thải oxygen, nên oxygen và pH tăng dần, cao nhất vào buổi chiều. Ban đêm tảo không quang hợp, mọi sinh vật trong ao đều hô hấp: dùng oxygen và thải carbon dioxide, nên oxygen và pH giảm dần, thấp nhất vào lúc gần sáng. Tảo càng dày thì hai đường này lên xuống càng mạnh.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M40 20 V170 H340"/><path d="M40 140 C70 150 95 160 115 160 C150 160 190 45 227 45 C270 45 300 120 340 140" stroke-width="2.5"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="40" y="188">0 giờ</text><text x="115" y="188">6 giờ</text><text x="227" y="188">15 giờ</text><text x="340" y="188">24 giờ</text><text x="115" y="152">thấp nhất</text><text x="227" y="34">cao nhất</text><text x="190" y="205">Thời gian trong ngày</text><text x="22" y="95" transform="rotate(-90 22 95)">Oxygen hoà tan</text></g><g stroke="currentColor" stroke-dasharray="3 3"><path d="M115 160 V170"/><path d="M227 45 V170"/></g></svg>`,
      caption: "Oxygen hoà tan trong ao thấp nhất lúc gần sáng và cao nhất vào buổi chiều. pH thay đổi theo cùng một kiểu.",
    },
    {
      type: "text",
      text: r`Vì vậy cá, tôm thường nổi đầu vào sáng sớm, và người nuôi phải chạy quạt nước, sục khí nhiều nhất vào ban đêm và gần sáng.`,
    },

    {
      type: "example",
      q: r`Kết quả đo nước một ao nuôi tôm thẻ chân trắng lúc 5 giờ sáng: nhiệt độ 29 °C, pH 7,9, oxygen hoà tan 2,5 mg/L, độ mặn 15‰, nước màu xanh đậm, độ trong 15 cm. Chỉ tiêu nào đang không phù hợp và vì sao?`,
      steps: [
        r`Nhiệt độ 29 °C và pH 7,9 nằm trong khoảng thích hợp. Độ mặn 15‰ là nước lợ, tôm thẻ chân trắng sống tốt.`,
        r`Oxygen hoà tan 2,5 mg/L là thấp, dưới mức cần khoảng 4 mg/L. Tôm dễ nổi đầu, bỏ ăn.`,
        r`Nước xanh đậm và độ trong chỉ 15 cm cho thấy tảo quá dày.`,
        r`Liên hệ: tảo dày thì ban đêm hô hấp nhiều, kéo oxygen xuống thấp nhất vào lúc gần sáng, đúng thời điểm đo.`,
        r`Kết luận: oxygen hoà tan quá thấp, màu nước và độ trong cho thấy tảo quá dày. Cần tăng quạt nước, sục khí và giảm mật độ tảo.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong một ao nuôi có nhiều tảo, oxygen hoà tan thường thấp nhất vào lúc`,
      options: [r`gần sáng.`, r`giữa trưa.`, r`đầu giờ chiều.`, r`lúc hoàng hôn.`],
      answer: 0,
      explain: r`Suốt đêm tảo không quang hợp mà mọi sinh vật đều hô hấp, lấy dần oxygen của nước. Đến gần sáng lượng oxygen còn lại ít nhất.`,
    },
    {
      kind: "choice",
      q: r`Ao nuôi có mùi trứng thối bốc lên khi khuấy lớp bùn đáy. Khí độc nào nhiều khả năng đang có trong ao?`,
      options: [r`$\mathrm{O_2}$`, r`$\mathrm{CO_2}$`, r`$\mathrm{H_2S}$`, r`$\mathrm{N_2}$`],
      answer: 2,
      explain: r`$\mathrm{H_2S}$ có mùi trứng thối, sinh ra khi chất hữu cơ ở đáy ao phân huỷ trong điều kiện thiếu oxygen. Đây là khí rất độc với cá, tôm.`,
    },
    {
      kind: "choice",
      q: r`Vì sao cùng một lượng ammonia tổng, nước ao lại độc hơn khi pH tăng cao?`,
      options: [
        r`Vì pH cao làm nước mất hết muối.`,
        r`Vì khi pH cao, phần $\mathrm{NH_3}$ (dạng rất độc) tăng lên.`,
        r`Vì pH cao làm tảo chết hết.`,
        r`Vì pH cao làm nhiệt độ nước giảm.`,
      ],
      answer: 1,
      explain: r`Ammonia tồn tại ở hai dạng $\mathrm{NH_4^+}$ và $\mathrm{NH_3}$. pH và nhiệt độ càng cao thì càng nhiều $\mathrm{NH_3}$, dạng gây độc mạnh cho mang cá, tôm.`,
    },
    {
      kind: "tf",
      q: r`Bạn Lan nhận xét về các chỉ tiêu môi trường của một ao nuôi cá rô phi. Mỗi ý đúng hay sai?`,
      statements: [
        {
          text: r`Nước ao trong vắt nhìn thấy đáy là tốt nhất, vì nước càng trong càng sạch.`,
          answer: false,
          explain: r`Nước quá trong là ít tảo, ít thức ăn tự nhiên, ban ngày cũng ít oxygen do quang hợp. Ao nuôi cần độ trong vừa phải.`,
        },
        {
          text: r`Nước có màu xanh nõn chuối là dấu hiệu tảo có lợi phát triển vừa phải.`,
          answer: true,
          explain: r`Xanh nõn chuối và vàng nâu nhạt là màu nước tốt. Xanh đậm, đen, đỏ mới là dấu hiệu xấu.`,
        },
        {
          text: r`pH sáng sớm là 7,2 và chiều là 8,4 thì dao động trong ngày vẫn ổn định.`,
          answer: false,
          steps: [
            r`Dao động trong ngày: $8{,}4 - 7{,}2 = 1{,}2$.`,
            r`Yêu cầu dao động không quá 0,5. Ở đây $1{,}2 > 0{,}5$ nên pH dao động quá mạnh.`,
            r`Phát biểu sai. Đây thường là dấu hiệu tảo quá dày.`,
          ],
        },
        {
          text: r`Khi nhiệt độ nước tăng cao, nước giữ được ít oxygen hơn.`,
          answer: true,
          explain: r`Khả năng hoà tan oxygen của nước giảm khi nhiệt độ tăng, trong khi cá lại hô hấp mạnh hơn. Vì vậy ngày nắng nóng dễ thiếu oxygen.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Độ kiềm của nước ao nuôi tôm có vai trò chính nào sau đây?`,
      options: [
        r`Làm tăng độ mặn của nước.`,
        r`Làm nước trong hơn.`,
        r`Diệt vi khuẩn gây bệnh.`,
        r`Giữ pH ổn định và giúp tôm cứng vỏ sau khi lột xác.`,
      ],
      answer: 3,
      explain: r`Độ kiềm là khả năng đệm của nước, giúp pH ít lên xuống. Tôm cần các chất khoáng trong nước để tạo vỏ mới sau mỗi lần lột xác. Độ kiềm không phải độ mặn và không có tác dụng diệt khuẩn.`,
    },
  ],
};

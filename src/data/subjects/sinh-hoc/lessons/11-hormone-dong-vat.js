// Sinh học 11, chương 4 (Sinh trưởng và phát triển ở sinh vật): Hormone và các yếu tố ảnh hưởng đến sinh trưởng, phát triển ở động vật.
const r = String.raw;

const hmDvFeedback = `<svg viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="hmdva" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.3">
<rect x="130" y="16" width="140" height="30" rx="6"/><rect x="130" y="98" width="140" height="30" rx="6"/><rect x="130" y="180" width="140" height="30" rx="6"/>
<rect x="150" y="232" width="100" height="28" rx="14"/>
</g>
<g stroke-width="1.4" marker-end="url(#hmdva)">
<line x1="200" y1="46" x2="200" y2="96"/><line x1="200" y1="128" x2="200" y2="178"/><line x1="200" y1="210" x2="200" y2="230"/>
</g>
<g fill="none" stroke-width="1.2" stroke-dasharray="5 3">
<path d="M250 246 H340 V31 H274" marker-end="url(#hmdva)"/>
<path d="M340 113 H274" marker-end="url(#hmdva)"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="200" y="36">Vùng dưới đồi</text><text x="200" y="118">Tuyến yên</text><text x="200" y="200">Tuyến giáp</text><text x="200" y="251">Thyroxine</text>
</g>
<g stroke="none" font-size="11">
<text x="208" y="75">TRH (kích thích)</text><text x="208" y="157">TSH (kích thích)</text>
<text x="300" y="25" text-anchor="middle">(−)</text><text x="300" y="107" text-anchor="middle">(−)</text>
<text x="122" y="199" text-anchor="end">cần iodine</text>
<text x="142" y="250" text-anchor="end">đến các tế bào:</text><text x="142" y="264" text-anchor="end">tăng chuyển hoá</text>
<text x="364" y="140" text-anchor="middle" transform="rotate(-90 364 140)">thyroxine cao: ức chế ngược</text>
</g>
</svg>`;

export default {
  title: "Hormone và các yếu tố ảnh hưởng đến sinh trưởng, phát triển ở động vật",
  goals: [
    r`Nêu được nơi tiết và tác dụng của các hormone chính điều hoà sinh trưởng, phát triển ở động vật có xương sống và ở côn trùng.`,
    r`Giải thích được cơ chế điều hoà ngược của thyroxine và hậu quả của việc thiếu, thừa hormone.`,
    r`Phân tích được ảnh hưởng của thức ăn, nhiệt độ, ánh sáng; tính được thời gian phát triển theo tổng nhiệt hữu hiệu.`,
  ],
  blocks: [
    { type: "heading", text: "Hormone ở động vật có xương sống" },
    {
      type: "table",
      table: {
        head: ["Hormone", "Nơi tiết", "Tác dụng chính"],
        rows: [
          ["Hormone sinh trưởng (GH)", "Tuyến yên", "Kích thích phân chia tế bào và tăng kích thước tế bào (tăng tổng hợp protein); kích thích xương phát triển"],
          ["Thyroxine", "Tuyến giáp", "Tăng tốc độ chuyển hoá cơ bản; kích thích sinh trưởng, phát triển bình thường của cơ thể, nhất là hệ thần kinh; ở lưỡng cư gây biến thái nòng nọc thành ếch"],
          ["Testosterone", "Tinh hoàn", "Kích thích phát triển đặc điểm sinh dục phụ ở con đực; tăng phát triển xương, cơ"],
          ["Estrogen", "Buồng trứng", "Kích thích phát triển đặc điểm sinh dục phụ ở con cái; tăng phát triển xương"],
        ],
      },
    },
    {
      type: "table",
      table: {
        head: ["Rối loạn", "Hậu quả"],
        rows: [
          ["Thiếu GH ở trẻ em", "Chậm lớn, người tí hon"],
          ["Thừa GH ở trẻ em", "Lớn quá mức, người khổng lồ"],
          ["Thừa GH ở người lớn", "Xương không dài thêm nhưng to ra: các xương đầu, mặt, bàn tay, bàn chân to bất thường"],
          ["Thiếu thyroxine ở trẻ em", "Chậm lớn, trí tuệ kém phát triển"],
          ["Thiếu iodine kéo dài", "Thiếu thyroxine, tuyến giáp to ra (bướu cổ)"],
        ],
      },
    },
    { type: "heading", text: "Điều hoà ngược: trục vùng dưới đồi - tuyến yên - tuyến giáp" },
    {
      type: "figure",
      svg: hmDvFeedback,
      caption: r`Vùng dưới đồi tiết TRH kích thích tuyến yên tiết TSH; TSH kích thích tuyến giáp tiết thyroxine. Khi thyroxine trong máu cao, nó ức chế vùng dưới đồi và tuyến yên (đường nét đứt), nên TRH, TSH giảm.`,
    },
    {
      type: "key",
      title: "Điều hoà ngược âm tính",
      text: r`Sản phẩm cuối (thyroxine) quay lại ức chế các cơ quan phía trên. Nhờ vậy nồng độ thyroxine được giữ ổn định. Iodine là nguyên liệu để tuyến giáp tổng hợp thyroxine.`,
    },
    {
      type: "example",
      q: r`Một người sống lâu năm ở vùng núi, khẩu phần thiếu iodine. Giải thích vì sao người này bị bướu cổ.`,
      steps: [
        r`Thiếu iodine nên tuyến giáp không tổng hợp đủ thyroxine; thyroxine trong máu giảm.`,
        r`Thyroxine thấp thì không còn ức chế ngược vùng dưới đồi và tuyến yên.`,
        r`Tuyến yên tăng tiết TSH.`,
        r`TSH kích thích tuyến giáp liên tục, làm các tế bào tuyến giáp tăng sinh, tuyến to ra.`,
        r`Vậy bướu cổ là do TSH tăng cao kéo dài khi thiếu thyroxine. Dùng muối iodine giúp phòng bệnh.`,
      ],
    },
    { type: "heading", text: "Hormone ở côn trùng" },
    {
      type: "list",
      items: [
        r`Ecdysone (do tuyến trước ngực tiết): gây lột xác; kích thích sâu biến thành nhộng và bướm.`,
        r`Juvenile hormone, JH (do thể allata tiết): phối hợp với ecdysone gây lột xác ở sâu, đồng thời ức chế sâu biến thành nhộng và bướm.`,
        r`Khi JH còn cao, mỗi lần lột xác sâu chỉ thành sâu lớn hơn. Khi JH giảm mạnh, lần lột xác sau cùng biến sâu thành nhộng.`,
      ],
    },
    { type: "heading", text: "Các yếu tố bên ngoài" },
    {
      type: "table",
      table: {
        head: ["Yếu tố", "Ảnh hưởng"],
        rows: [
          ["Thức ăn", "Cung cấp nguyên liệu và năng lượng; thiếu protein, calcium, vitamin làm chậm lớn, còi xương"],
          ["Nhiệt độ", "Rất quan trọng với động vật biến nhiệt: nhiệt độ cao (trong giới hạn) làm phát triển nhanh, vòng đời ngắn lại"],
          ["Ánh sáng", "Tia tử ngoại giúp da tạo vitamin D, cần cho hấp thụ calcium và phát triển xương; nên cho trẻ tắm nắng sáng sớm"],
          ["Chất độc hại", "Rượu, thuốc lá, ma tuý làm phôi, thai phát triển bất thường"],
        ],
      },
    },
    {
      type: "key",
      title: "Tổng nhiệt hữu hiệu",
      text: r`Với động vật biến nhiệt, mỗi giai đoạn phát triển cần một lượng nhiệt cố định gọi là tổng nhiệt hữu hiệu $S = (T - C) \cdot n$, trong đó $T$ là nhiệt độ môi trường (°C), $C$ là ngưỡng nhiệt phát triển (dưới $C$ con vật ngừng phát triển), $n$ là số ngày. Vì $S$ không đổi, nhiệt độ càng cao thì $n$ càng nhỏ.`,
    },
    {
      type: "example",
      q: r`Một loài sâu hại có ngưỡng nhiệt phát triển $13$ °C; để hoàn thành giai đoạn sâu cần tổng nhiệt hữu hiệu $360$ độ ngày. Giai đoạn sâu kéo dài bao nhiêu ngày nếu nhiệt độ trung bình là $28$ °C? Là $21$ °C?`,
      steps: [
        r`Từ $S = (T - C) \cdot n$ suy ra $n = \dfrac{S}{T - C}$.`,
        r`Ở $28$ °C: $n = \dfrac{360}{28 - 13} = \dfrac{360}{15} = 24$ ngày.`,
        r`Ở $21$ °C: $n = \dfrac{360}{21 - 13} = \dfrac{360}{8} = 45$ ngày.`,
        r`Vậy giai đoạn sâu kéo dài 24 ngày ở $28$ °C và 45 ngày ở $21$ °C: trời nóng sâu phát triển nhanh hơn, có thể sinh nhiều lứa hơn.`,
      ],
    },
    {
      type: "text",
      text: r`Ứng dụng: dự báo thời điểm sâu hại xuất hiện để phòng trừ đúng lúc; điều chỉnh nhiệt độ trong ấp trứng, nuôi tằm, nuôi cá; cải thiện khẩu phần và môi trường sống của vật nuôi; ở người, dinh dưỡng hợp lí, luyện tập, tránh chất độc hại và chăm sóc thai phụ giúp trẻ phát triển tốt.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`GH thừa ở người lớn không làm cao thêm (xương dài đã ngừng dài) mà làm các xương đầu chi to ra.`,
        r`Thiếu iodine làm tuyến giáp to ra, không phải teo đi: nguyên nhân là TSH tăng do mất ức chế ngược.`,
        r`JH ức chế sâu hoá nhộng; ecdysone mới là hormone gây lột xác. Lột xác thành sâu lớn hơn hay thành nhộng tuỳ vào lượng JH.`,
        r`Trong công thức tổng nhiệt hữu hiệu phải trừ ngưỡng nhiệt $C$: dùng $T - C$, không dùng $T$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Nuôi nòng nọc trong nước thiếu iodine, nòng nọc lớn lên nhưng không biến thành ếch. Nguyên nhân là`,
      options: [
        r`thiếu nguyên liệu tổng hợp thyroxine.`,
        r`thiếu hormone sinh trưởng GH.`,
        r`thừa ecdysone.`,
        r`thiếu estrogen.`,
      ],
      answer: 0,
      explain: r`Iodine là nguyên liệu tổng hợp thyroxine. Thiếu thyroxine thì nòng nọc không biến thái thành ếch được.`,
    },
    {
      kind: "tf",
      q: r`Thí nghiệm trên ba lô nòng nọc cùng lứa. Lô A: nước bình thường, biến thành ếch sau khoảng 60 ngày. Lô B: nước có thêm thyroxine, biến thành ếch sau khoảng 30 ngày, ếch con rất nhỏ. Lô C: nước có chất ức chế tuyến giáp, sau 120 ngày vẫn là nòng nọc và to hơn nòng nọc bình thường.`,
      statements: [
        {
          text: r`Thyroxine thúc đẩy quá trình biến thái của nòng nọc.`,
          answer: true,
          explain: r`Thêm thyroxine (lô B) làm biến thái sớm gấp đôi so với đối chứng (lô A).`,
        },
        {
          text: r`Lô A là lô đối chứng.`,
          answer: true,
          explain: r`Lô A không bị tác động gì, dùng để so sánh với lô B và lô C.`,
        },
        {
          text: r`Kết quả lô C cho thấy thyroxine cần cho sự tăng kích thước của nòng nọc.`,
          answer: false,
          explain: r`Không có thyroxine, nòng nọc vẫn lớn lên, thậm chí to hơn bình thường. Thyroxine cần cho biến thái, không cần cho tăng kích thước nòng nọc.`,
        },
        {
          text: r`Ếch con ở lô B nhỏ vì thyroxine làm giảm tốc độ chuyển hoá.`,
          answer: false,
          explain: r`Thyroxine tăng chuyển hoá. Ếch con nhỏ vì nòng nọc biến thái quá sớm, khi chưa kịp lớn.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Xét trục điều hoà vùng dưới đồi - tuyến yên - tuyến giáp ở người.`,
      statements: [
        {
          text: r`Khi thyroxine trong máu tăng cao, tuyến yên giảm tiết TSH.`,
          answer: true,
          explain: r`Thyroxine cao ức chế ngược tuyến yên và vùng dưới đồi, nên TSH giảm.`,
        },
        {
          text: r`Một người bị cắt bỏ phần lớn tuyến giáp sẽ có nồng độ TSH trong máu giảm.`,
          answer: false,
          steps: [
            r`Cắt tuyến giáp làm thyroxine giảm.`,
            r`Thyroxine giảm thì mất ức chế ngược lên tuyến yên.`,
            r`Tuyến yên tăng tiết TSH, nên TSH tăng chứ không giảm.`,
          ],
        },
        {
          text: r`Uống quá nhiều thuốc chứa thyroxine kéo dài có thể làm tuyến giáp của chính người đó giảm hoạt động.`,
          answer: true,
          explain: r`Thyroxine từ thuốc làm nồng độ trong máu cao, ức chế tiết TRH và TSH; thiếu TSH kích thích, tuyến giáp hoạt động kém đi.`,
        },
        {
          text: r`TRH do tuyến yên tiết ra và tác động trực tiếp lên tuyến giáp.`,
          answer: false,
          explain: r`TRH do vùng dưới đồi tiết, tác động lên tuyến yên. TSH của tuyến yên mới tác động lên tuyến giáp.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ở người trưởng thành, tuyến yên tiết quá nhiều hormone sinh trưởng kéo dài sẽ dẫn đến`,
      options: [
        r`cơ thể tiếp tục cao lên thành người khổng lồ.`,
        r`các xương đầu, mặt, bàn tay, bàn chân to ra bất thường.`,
        r`cơ thể thấp đi do xương bị tiêu.`,
        r`bướu cổ do tuyến giáp to ra.`,
      ],
      answer: 1,
      explain: r`Ở người lớn, đĩa sụn đầu xương dài đã hoá xương, xương không dài thêm. GH thừa làm xương to ra ở đầu chi, mặt.`,
    },
    {
      kind: "choice",
      q: r`Người nuôi tằm phun chất có tác dụng giống juvenile hormone lên tằm ở tuổi cuối. Mục đích là`,
      options: [
        r`làm tằm hoá nhộng sớm hơn.`,
        r`làm tằm lột xác ít hơn.`,
        r`làm ngài đẻ nhiều trứng hơn.`,
        r`kéo dài giai đoạn sâu để tằm ăn nhiều, kén to hơn.`,
      ],
      answer: 3,
      explain: r`JH ức chế sâu biến thành nhộng. Giữ JH cao thì tằm ở giai đoạn sâu lâu hơn, ăn nhiều lá dâu, lớn hơn và nhả nhiều tơ hơn.`,
    },
    {
      kind: "short",
      q: r`Một loài côn trùng có ngưỡng nhiệt phát triển $10$ °C, mỗi thế hệ cần tổng nhiệt hữu hiệu $300$ độ ngày. Ở vùng có nhiệt độ trung bình cả năm là $25$ °C, trong một năm (365 ngày) loài này có tối đa bao nhiêu thế hệ hoàn chỉnh? (Lấy phần nguyên.)`,
      answer: "18",
      steps: [
        r`Thời gian một thế hệ: $n = \dfrac{S}{T - C} = \dfrac{300}{25 - 10} = 20$ ngày.`,
        r`Số thế hệ trong năm: $365 : 20 = 18{,}25$.`,
        r`Chỉ tính thế hệ hoàn chỉnh, lấy phần nguyên: $18$ thế hệ.`,
      ],
    },
  ],
};

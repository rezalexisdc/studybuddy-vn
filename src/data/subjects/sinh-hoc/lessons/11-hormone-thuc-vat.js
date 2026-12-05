// Sinh học 11, chương 4 (Sinh trưởng và phát triển ở sinh vật): Hormone thực vật.
const r = String.raw;

const hmTvAuxinCurve = `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<g stroke-width="1.2"><line x1="50" y1="24" x2="50" y2="200"/><line x1="50" y1="200" x2="385" y2="200"/></g>
<line x1="50" y1="120" x2="385" y2="120" stroke-width="1" stroke-dasharray="4 3"/>
<g stroke-width="1"><line x1="50" y1="200" x2="50" y2="205"/><line x1="116" y1="200" x2="116" y2="205"/><line x1="182" y1="200" x2="182" y2="205"/><line x1="248" y1="200" x2="248" y2="205"/><line x1="314" y1="200" x2="314" y2="205"/><line x1="380" y1="200" x2="380" y2="205"/></g>
<g fill="none" stroke-width="2.2">
<path d="M50 117 C80 60 100 50 116 50 C135 50 160 90 182 120 C200 148 222 180 250 190 C270 196 290 197 305 197"/>
<path d="M149 120 C200 100 250 40 281 40 C310 40 330 90 347 120 C357 140 368 165 378 180" stroke-dasharray="7 4"/>
</g>
<g stroke="none">
<text x="116" y="42" text-anchor="middle">Rễ</text>
<text x="281" y="32" text-anchor="middle">Thân</text>
<text x="44" y="124" text-anchor="end">0</text>
<text x="22" y="72" text-anchor="middle" transform="rotate(-90 22 72)">Kích thích</text>
<text x="22" y="160" text-anchor="middle" transform="rotate(-90 22 160)">Ức chế</text>
<g font-size="11" text-anchor="middle"><text x="50" y="217">10⁻¹²</text><text x="116" y="217">10⁻¹⁰</text><text x="182" y="217">10⁻⁸</text><text x="248" y="217">10⁻⁶</text><text x="314" y="217">10⁻⁴</text><text x="380" y="217" text-anchor="end">10⁻²</text></g>
<text x="218" y="236" text-anchor="middle">Nồng độ auxin (mol/L, thang logarit)</text>
</g>
</svg>`;

export default {
  title: "Hormone thực vật",
  goals: [
    r`Nêu được khái niệm hormone thực vật, nơi tổng hợp và tác dụng chính của auxin, gibberellin, cytokinin, ethylene, abscisic acid.`,
    r`Giải thích được tác dụng phụ thuộc nồng độ của auxin và vai trò của tỉ lệ giữa các hormone.`,
    r`Phân tích được kết quả thí nghiệm về hormone và nêu được ứng dụng trong sản xuất.`,
  ],
  blocks: [
    { type: "heading", text: "Hormone thực vật là gì" },
    {
      type: "key",
      title: "Hormone thực vật",
      text: r`Hormone thực vật là các chất hữu cơ do cây tự tổng hợp, được vận chuyển trong cây và với nồng độ rất thấp đã điều tiết các hoạt động sống: sinh trưởng, phát triển, phản ứng với môi trường. Một hormone có thể có nhiều tác dụng, và tác dụng phụ thuộc vào nồng độ, loại cơ quan và sự có mặt của hormone khác.`,
    },
    {
      type: "text",
      text: r`Người ta chia hormone thực vật thành hai nhóm. Nhóm kích thích sinh trưởng gồm auxin, gibberellin, cytokinin. Nhóm ức chế sinh trưởng gồm abscisic acid và ethylene.`,
    },
    {
      type: "table",
      table: {
        head: ["Hormone", "Nơi tổng hợp chủ yếu", "Tác dụng chính"],
        rows: [
          ["Auxin (IAA)", "Đỉnh chồi, lá non, phôi hạt", "Kéo dài tế bào; gây hướng động; ưu thế ngọn; kích thích ra rễ ở cành giâm; kích thích phát triển quả, tạo quả không hạt"],
          ["Gibberellin (GA)", "Lá non, rễ, phôi hạt", "Kéo dài lóng, làm thân cao; kích thích hạt nảy mầm, phá ngủ của hạt, củ; tạo quả không hạt"],
          ["Cytokinin", "Chủ yếu ở rễ", "Kích thích phân chia tế bào; kích thích chồi bên phát triển; làm chậm sự già hoá của lá"],
          ["Ethylene", "Hầu hết các cơ quan, nhiều ở quả chín, mô già", "Là chất khí; thúc quả chín; gây rụng lá, rụng quả"],
          ["Abscisic acid (ABA)", "Lá già, quả, hạt, chóp rễ", "Gây đóng khí khổng khi thiếu nước; duy trì trạng thái ngủ của hạt, chồi; tăng khi cây gặp bất lợi"],
        ],
      },
    },
    { type: "heading", text: "Auxin: tác dụng phụ thuộc nồng độ" },
    {
      type: "text",
      text: r`Auxin ở nồng độ thích hợp kích thích sinh trưởng, ở nồng độ cao hơn lại ức chế. Các cơ quan có độ nhạy khác nhau: rễ nhạy cảm hơn thân rất nhiều.`,
    },
    {
      type: "figure",
      svg: hmTvAuxinCurve,
      caption: r`Ảnh hưởng của nồng độ auxin đến sinh trưởng của rễ (nét liền) và thân (nét đứt), sơ đồ. Phía trên đường số 0 là kích thích, phía dưới là ức chế. Rễ đạt tối ưu ở khoảng $10^{-10}$ mol/L, thân ở khoảng $10^{-5}$ mol/L.`,
    },
    {
      type: "list",
      items: [
        r`Ở nồng độ khoảng $10^{-6}$ mol/L, auxin kích thích thân nhưng đã ức chế rễ.`,
        r`Ưu thế ngọn: auxin từ chồi ngọn vận chuyển xuống ức chế chồi bên. Cắt ngọn thì chồi bên mọc ra. Cytokinin có tác dụng ngược lại: kích thích chồi bên.`,
        r`Auxin tổng hợp như 2,4-D ở nồng độ cao dùng làm thuốc diệt cỏ dại lá rộng.`,
      ],
    },
    { type: "heading", text: "Các hormone phối hợp với nhau" },
    {
      type: "key",
      title: "Tỉ lệ hormone quyết định kết quả",
      text: r`Trong nuôi cấy mô, tỉ lệ auxin/cytokinin cao thì mô tạo rễ; tỉ lệ thấp (nhiều cytokinin) thì mô tạo chồi; hai chất cân bằng thì mô phân chia thành khối mô sẹo. Ở hạt, tỉ lệ gibberellin/abscisic acid cao thì hạt nảy mầm, thấp thì hạt ngủ.`,
    },
    {
      type: "example",
      q: r`Người ta trồng hai giống đậu: giống thường và giống lùn (đột biến). Mỗi giống chia hai lô, một lô phun nước (đối chứng), một lô phun gibberellin. Chiều cao trung bình sau 6 tuần (cm): giống thường đối chứng 120, phun GA 125; giống lùn đối chứng 30, phun GA 115. Rút ra nhận xét gì?`,
      steps: [
        r`Giống thường: tăng $125 - 120 = 5$ cm, tức khoảng $5 : 120 \approx 4\%$. Gibberellin gần như không làm cây cao thêm.`,
        r`Giống lùn: tăng $115 - 30 = 85$ cm, tức $85 : 30 \approx 283\%$. Cây lùn phun GA cao gần bằng giống thường.`,
        r`Giống thường đã có đủ gibberellin nên thêm vào ít tác dụng. Giống lùn "thiếu" chất này: thêm vào thì lóng dài ra.`,
        r`Kết luận: cây đậu lùn này lùn vì đột biến làm giảm tổng hợp gibberellin, và gibberellin có tác dụng kéo dài lóng, làm thân cao.`,
      ],
    },
    {
      type: "example",
      q: r`Nuôi cấy mẫu mô lá thuốc lá trên ba môi trường (nồng độ tính bằng mg/L): môi trường 1: auxin 2, cytokinin 0,2; môi trường 2: auxin 0,2, cytokinin 2; môi trường 3: auxin 1, cytokinin 1. Dự đoán mô phát triển thế nào trên mỗi môi trường.`,
      steps: [
        r`Tính tỉ lệ auxin/cytokinin: môi trường 1 là $2 : 0{,}2 = 10$; môi trường 2 là $0{,}2 : 2 = 0{,}1$; môi trường 3 là $1 : 1 = 1$.`,
        r`Môi trường 1: tỉ lệ cao, mô tạo rễ.`,
        r`Môi trường 2: tỉ lệ thấp (nhiều cytokinin), mô tạo chồi.`,
        r`Môi trường 3: cân bằng, mô phân chia tạo khối mô sẹo.`,
        r`Vậy: môi trường 1 ra rễ, môi trường 2 ra chồi, môi trường 3 tạo mô sẹo. Chuyển lần lượt sang môi trường 2 rồi 1 sẽ được cây hoàn chỉnh.`,
      ],
    },
    { type: "heading", text: "Ứng dụng trong sản xuất" },
    {
      type: "table",
      table: {
        head: ["Mục đích", "Hormone dùng", "Ví dụ"],
        rows: [
          ["Giâm, chiết cành mau ra rễ", "Auxin tổng hợp (NAA, IBA)", "Nhúng gốc cành giâm hoa hồng, chè vào dung dịch auxin"],
          ["Tạo quả không hạt, tăng kích thước quả", "Auxin, gibberellin", "Phun lên hoa cà chua, nho"],
          ["Kích thích nảy mầm, phá ngủ", "Gibberellin", "Ngâm hạt, xử lí củ khoai tây giống"],
          ["Nhân giống nhanh", "Auxin, cytokinin", "Nuôi cấy mô lan, chuối"],
          ["Thúc quả chín đều", "Ethylene (chất giải phóng ethylene)", "Xử lí chuối, xoài sau thu hoạch"],
        ],
      },
    },
    {
      type: "text",
      text: r`Dùng chất điều hoà sinh trưởng phải đúng loại, đúng nồng độ, đúng thời điểm và bảo đảm thời gian cách li trước khi thu hoạch, vì dư lượng có thể ảnh hưởng đến sức khoẻ người dùng.`,
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Auxin không phải lúc nào cũng kích thích: nồng độ cao ức chế, và nồng độ kích thích thân có thể ức chế rễ.`,
        r`Cytokinin kích thích chồi bên, auxin ức chế chồi bên (ưu thế ngọn). Đừng đảo hai chất này.`,
        r`Ethylene là chất khí, xếp vào nhóm ức chế sinh trưởng, có vai trò chính là thúc quả chín và gây rụng.`,
        r`Abscisic acid làm đóng khí khổng và duy trì ngủ nghỉ; gibberellin làm điều ngược lại với hạt (phá ngủ, cho nảy mầm).`,
        r`Tỉ lệ auxin/cytokinin cao cho rễ, thấp cho chồi. Mẹo nhớ: "cyto" cho chồi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Khi cây bị thiếu nước, hormone nào tăng mạnh trong lá và làm khí khổng đóng lại?`,
      options: [r`Gibberellin.`, r`Abscisic acid.`, r`Cytokinin.`, r`Auxin.`],
      answer: 1,
      explain: r`Abscisic acid (ABA) là "hormone stress": khi thiếu nước, ABA tăng, làm tế bào hạt đậu mất nước, khí khổng đóng lại để giảm thoát hơi nước.`,
    },
    {
      kind: "choice",
      q: r`Người bán hoa quả để chuối xanh chung với vài quả chín trong thùng kín. Chuối xanh chín nhanh hơn chủ yếu nhờ`,
      options: [r`auxin do quả chín tiết ra.`, r`abscisic acid khuếch tán từ quả chín.`, r`carbon dioxide do quả chín thải ra.`, r`khí ethylene do quả chín giải phóng.`],
      answer: 3,
      explain: r`Quả chín giải phóng nhiều ethylene, là chất khí, lan sang các quả xanh trong thùng kín và thúc chúng chín.`,
    },
    {
      kind: "tf",
      q: r`Dựa vào đồ thị ảnh hưởng của nồng độ auxin đến sinh trưởng của rễ và thân trong bài.`,
      statements: [
        {
          text: r`Ở nồng độ khoảng $10^{-10}$ mol/L, auxin kích thích rễ mạnh nhất.`,
          answer: true,
          explain: r`Đỉnh của đường cong rễ nằm ở khoảng $10^{-10}$ mol/L.`,
        },
        {
          text: r`Ở nồng độ $10^{-6}$ mol/L, auxin kích thích cả rễ và thân.`,
          answer: false,
          explain: r`Ở $10^{-6}$ mol/L đường của rễ đã nằm dưới đường số 0 (ức chế), chỉ thân được kích thích.`,
        },
        {
          text: r`Rễ nhạy cảm với auxin hơn thân.`,
          answer: true,
          explain: r`Rễ đạt tối ưu và bị ức chế ở nồng độ thấp hơn thân hàng nghìn đến hàng chục nghìn lần.`,
        },
        {
          text: r`Cùng một nồng độ auxin luôn có tác dụng giống nhau trên mọi cơ quan.`,
          answer: false,
          explain: r`Tác dụng phụ thuộc vào cơ quan: ví dụ $10^{-6}$ mol/L kích thích thân nhưng ức chế rễ.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Thí nghiệm với cây đậu non có một chồi ngọn và nhiều chồi bên. Lô 1: để nguyên. Lô 2: cắt chồi ngọn. Lô 3: cắt chồi ngọn rồi đặt lên vết cắt miếng thạch có auxin. Lô 4: cắt chồi ngọn rồi đặt miếng thạch không có auxin. Sau 1 tuần, chồi bên ở lô 2 và lô 4 mọc dài, ở lô 1 và lô 3 gần như không mọc.`,
      statements: [
        {
          text: r`Chồi ngọn ức chế chồi bên thông qua auxin.`,
          answer: true,
          explain: r`Thay chồi ngọn bằng auxin (lô 3) cũng ức chế chồi bên như khi còn chồi ngọn (lô 1).`,
        },
        {
          text: r`Lô 4 cho thấy bản thân miếng thạch đã đủ ức chế chồi bên.`,
          answer: false,
          explain: r`Lô 4 có thạch không auxin mà chồi bên vẫn mọc, nên thạch không gây ức chế. Lô 4 là đối chứng để loại trừ ảnh hưởng của thạch.`,
        },
        {
          text: r`Bấm ngọn cây ớt, cây chè để cây ra nhiều cành dựa trên hiện tượng ưu thế ngọn.`,
          answer: true,
          explain: r`Bấm ngọn làm mất nguồn auxin ức chế chồi bên, nên chồi bên phát triển thành nhiều cành.`,
        },
        {
          text: r`Nếu bôi thêm auxin lên chồi bên ở lô 2 thì chồi bên sẽ mọc nhanh hơn.`,
          answer: false,
          explain: r`Auxin ở chồi bên là chất ức chế (ưu thế ngọn). Chất kích thích chồi bên phát triển là cytokinin.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Cây lúa lùn đột biến cao trung bình 24 cm. Sau khi phun gibberellin, cây cao trung bình 66 cm. Chiều cao đã tăng bao nhiêu phần trăm so với ban đầu? (Làm tròn đến hàng đơn vị.)`,
      answer: "175",
      steps: [
        r`Chiều cao tăng thêm: $66 - 24 = 42$ cm.`,
        r`Tỉ lệ tăng $= \dfrac{42}{24} \cdot 100\%$.`,
        r`$= 1{,}75 \cdot 100\% = 175\%$.`,
      ],
    },
  ],
};

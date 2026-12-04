// Sinh học 12, chương 6 (Môi trường và sinh thái học quần thể): Môi trường sống và các nhân tố sinh thái.
const r = String.raw;

const toleranceCurve = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="45" y1="170" x2="350" y2="170" stroke-width="1.5"/>
<line x1="45" y1="170" x2="45" y2="20" stroke-width="1.5"/>
<polyline fill="none" stroke-width="2" points="76.4,170 79.8,169.3 83.2,167.7 86.6,165.7 89.9,163.2 93.3,160.3 96.7,157.1 100.1,153.6 103.5,149.8 106.9,145.8 110.3,141.6 113.7,137.2 117.1,132.7 120.5,128.1 123.9,123.4 127.3,118.6 130.7,113.8 134.1,109.1 137.5,104.3 140.9,99.5 144.3,94.9 147.7,90.3 151.1,85.9 154.5,81.6 157.9,77.4 161.3,73.4 164.7,69.6 168.1,66.1 171.5,62.7 174.9,59.7 178.3,56.8 181.7,54.3 185.1,52 188.5,50.1 191.9,48.4 195.3,47.1 198.7,46.1 202.1,45.4 205.5,45.1 208.9,45.1 212.3,45.8 215.7,47.4 219,49.7 222.4,52.8 225.8,56.6 229.2,61.2 232.6,66.4 236,72.2 239.4,78.6 242.8,85.5 246.2,92.8 249.6,100.5 253,108.5 256.4,116.8 259.8,125.1 263.2,133.5 266.6,141.8 270,149.9 273.4,157.6 276.8,164.6 280.2,170"/>
<g stroke-width="1" stroke-dasharray="4 3"><line x1="157" y1="170" x2="157" y2="78.5"/><line x1="241" y1="170" x2="241" y2="81.7"/></g>
<g stroke="none"><circle cx="76.4" cy="170" r="3.5"/><circle cx="280.2" cy="170" r="3.5"/></g>
<g stroke="none" text-anchor="middle"><text x="76.4" y="186">5,6</text><text x="157" y="186">20</text><text x="241" y="186">35</text><text x="280.2" y="186">42</text></g>
<text x="350" y="158" stroke="none" text-anchor="end">Nhiệt độ (°C)</text>
<text x="16" y="95" stroke="none" text-anchor="middle" transform="rotate(-90 16 95)">Mức độ sinh trưởng</text>
<g stroke-width="1"><line x1="78.4" y1="198" x2="155" y2="198"/><line x1="78.4" y1="194" x2="78.4" y2="202"/><line x1="155" y1="194" x2="155" y2="202"/><line x1="159" y1="198" x2="239" y2="198"/><line x1="159" y1="194" x2="159" y2="202"/><line x1="239" y1="194" x2="239" y2="202"/><line x1="243" y1="198" x2="278.2" y2="198"/><line x1="243" y1="194" x2="243" y2="202"/><line x1="278.2" y1="194" x2="278.2" y2="202"/><line x1="78.4" y1="226" x2="278.2" y2="226"/><line x1="78.4" y1="222" x2="78.4" y2="230"/><line x1="278.2" y1="222" x2="278.2" y2="230"/></g>
<g stroke="none" text-anchor="middle"><text x="116.7" y="214">chống chịu</text><text x="199" y="214">thuận lợi</text><text x="272.6" y="214">chống chịu</text><text x="178.3" y="243">Giới hạn sinh thái</text></g>
</svg>`; // SVG:TOL

const salinityCurves = `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="45" y1="165" x2="345" y2="165" stroke-width="1.5"/>
<line x1="45" y1="165" x2="45" y2="20" stroke-width="1.5"/>
<polyline fill="none" stroke-width="2" points="59,165 62.2,162.7 65.3,158.5 68.5,153.2 71.6,147 74.8,140.1 77.9,132.9 81.1,125.3 84.2,117.7 87.4,110 90.5,102.6 93.7,95.4 96.8,88.6 99.9,82.3 103.1,76.7 106.3,71.8 109.4,67.6 112.6,64.3 115.7,61.9 118.9,60.5 122,60 125.2,60.5 128.3,61.9 131.5,64.3 134.6,67.6 137.8,71.8 140.9,76.7 144.1,82.3 147.2,88.6 150.4,95.4 153.5,102.6 156.6,110 159.8,117.7 163,125.3 166.1,132.9 169.3,140.1 172.4,147 175.5,153.2 178.7,158.5 181.9,162.7 185,165"/>
<polyline fill="none" stroke-width="2" stroke-dasharray="6 4" points="115,165 118.5,163.1 122,159.7 125.5,155.3 129,150.1 132.5,144.4 136,138.2 139.5,131.7 143,124.9 146.5,117.9 150,110.9 153.5,103.9 157,97 160.5,90.3 164,83.8 167.5,77.7 171,71.9 174.5,66.6 178,61.7 181.5,57.4 185,53.7 188.5,50.6 192,48.2 195.5,46.4 199,45.4 202.5,45 206,45.4 209.5,46.4 213,48.2 216.5,50.6 220,53.7 223.5,57.4 227,61.7 230.5,66.6 234,71.9 237.5,77.7 241,83.8 244.5,90.3 248,97 251.5,103.9 255,110.9 258.5,117.9 262,124.9 265.5,131.7 269,138.2 272.5,144.4 276,150.1 279.5,155.3 283,159.7 286.5,163.1 290,165"/>
<g stroke-width="1"><line x1="59" y1="165" x2="59" y2="170"/><line x1="115" y1="165" x2="115" y2="170"/><line x1="185" y1="165" x2="185" y2="170"/><line x1="290" y1="165" x2="290" y2="170"/></g>
<g stroke="none" text-anchor="middle"><text x="45" y="183">0</text><text x="62" y="183">2</text><text x="115" y="183">10</text><text x="185" y="183">20</text><text x="290" y="183">35</text><text x="195" y="200">Độ mặn (‰)</text><text x="122" y="50">Loài M</text><text x="213" y="35">Loài N</text></g>
<text x="16" y="92" stroke="none" text-anchor="middle" transform="rotate(-90 16 92)">Mức độ sinh trưởng</text>
</svg>`; // SVG:SAL

export default {
  title: "Môi trường sống và các nhân tố sinh thái",
  goals: [
    r`Kể được các loại môi trường sống và phân biệt nhân tố sinh thái vô sinh với nhân tố hữu sinh.`,
    r`Đọc được giới hạn sinh thái, khoảng thuận lợi, khoảng chống chịu từ đồ thị và bảng số liệu.`,
    r`Phân biệt được ổ sinh thái với nơi ở và giải thích vì sao các loài phân li ổ sinh thái.`,
    r`Nêu được sự thích nghi của sinh vật với ánh sáng, nhiệt độ và nhận ra các ví dụ về nhịp sinh học.`,
  ],
  blocks: [
    { type: "heading", text: "Môi trường sống và nhân tố sinh thái" },
    {
      type: "text",
      text: r`Môi trường sống gồm tất cả những gì bao quanh sinh vật và có tác động trực tiếp hoặc gián tiếp đến sự tồn tại, sinh trưởng, phát triển và sinh sản của nó. Sinh vật không chỉ chịu tác động của môi trường mà còn làm môi trường thay đổi. Ví dụ: cây rừng làm không khí dưới tán ẩm và mát hơn.`,
    },
    {
      type: "list",
      items: [
        r`Môi trường trên cạn: mặt đất và lớp khí quyển gần mặt đất. Phần lớn sinh vật sống ở đây (cây lúa, chim sẻ, con người).`,
        r`Môi trường nước: nước ngọt, nước lợ, nước mặn (cá chép, tôm, san hô).`,
        r`Môi trường đất: các lớp đất (giun đất, dế chũi, vi khuẩn đất).`,
        r`Môi trường sinh vật: cơ thể sinh vật là nơi sống của sinh vật khác (giun đũa trong ruột người, cây tầm gửi trên cây gỗ).`,
      ],
    },
    {
      type: "text",
      text: r`Mỗi yếu tố của môi trường có ảnh hưởng đến đời sống sinh vật được gọi là một nhân tố sinh thái. Người ta chia các nhân tố sinh thái thành hai nhóm.`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Nhân tố vô sinh", "Nhân tố hữu sinh"],
        rows: [
          ["Là gì?", "Các yếu tố vật lí, hoá học của môi trường", "Các sinh vật sống và quan hệ giữa chúng"],
          ["Ví dụ", r`Ánh sáng, nhiệt độ, độ ẩm, độ pH, độ mặn, nồng độ $\mathrm{O_2}$`, "Vật ăn thịt, con mồi, vật kí sinh, cá thể cùng loài, con người"],
          ["Phụ thuộc mật độ?", "Thường không phụ thuộc mật độ quần thể", "Thường phụ thuộc mật độ quần thể"],
        ],
      },
    },
    {
      type: "text",
      text: r`Con người là một nhân tố hữu sinh đặc biệt. Nhờ có ý thức và công cụ lao động, con người có thể làm môi trường thay đổi rất nhanh và trên diện rộng, theo cả hướng tốt (trồng rừng) lẫn hướng xấu (gây ô nhiễm).`,
    },

    { type: "heading", text: "Giới hạn sinh thái" },
    {
      type: "text",
      text: r`Với mỗi nhân tố sinh thái, sinh vật chỉ sống được trong một khoảng giá trị nhất định. Thấp quá hay cao quá đều chết. Khoảng giá trị đó gọi là giới hạn sinh thái. Hình dưới vẽ giới hạn sinh thái về nhiệt độ của cá rô phi nuôi ở Việt Nam.`,
    },
    {
      type: "figure",
      svg: toleranceCurve,
      caption: r`Giới hạn sinh thái về nhiệt độ của cá rô phi ở Việt Nam. Giới hạn dưới là $5{,}6^\circ\mathrm{C}$, giới hạn trên là $42^\circ\mathrm{C}$, khoảng thuận lợi từ $20^\circ\mathrm{C}$ đến $35^\circ\mathrm{C}$.`,
    },
    {
      type: "key",
      title: "Giới hạn sinh thái",
      text: r`Giới hạn sinh thái là khoảng giá trị của một nhân tố sinh thái mà trong đó sinh vật tồn tại và phát triển ổn định theo thời gian. Nó gồm khoảng thuận lợi (sinh vật sống tốt nhất) và hai khoảng chống chịu (hoạt động sống bị ức chế). Ra ngoài giới hạn dưới hoặc giới hạn trên, sinh vật sẽ chết.`,
    },
    {
      type: "list",
      items: [
        r`Loài có giới hạn sinh thái rộng với nhiều nhân tố thường phân bố rộng. Loài có giới hạn hẹp thường phân bố hẹp.`,
        r`Giới hạn sinh thái không cố định suốt đời. Cơ thể non, cơ thể đang sinh sản hoặc đang yếu thường có giới hạn hẹp hơn cơ thể trưởng thành khoẻ mạnh.`,
        r`Ứng dụng: chọn giống cây trồng, vật nuôi hợp với khí hậu từng vùng, gieo trồng đúng thời vụ.`,
      ],
    },
    {
      type: "example",
      q: r`Bảng dưới cho giới hạn sinh thái về nhiệt độ của ba loài cá (số liệu giả định). Một hồ nước có nhiệt độ trong năm dao động từ $8^\circ\mathrm{C}$ đến $34^\circ\mathrm{C}$. Loài nào sống được quanh năm trong hồ? Loài nào có khả năng phân bố rộng nhất?`,
      table: {
        head: ["Loài", "Giới hạn dưới (°C)", "Giới hạn trên (°C)", "Khoảng thuận lợi (°C)"],
        rows: [
          ["A", "2", "44", "20 đến 32"],
          ["B", "6", "42", "22 đến 35"],
          ["C", "12", "30", "18 đến 24"],
        ],
      },
      steps: [
        r`Sống được quanh năm nghĩa là cả khoảng nhiệt độ của hồ (từ $8$ đến $34^\circ\mathrm{C}$) phải nằm trong giới hạn sinh thái của loài.`,
        r`Loài A: giới hạn từ $2$ đến $44^\circ\mathrm{C}$, chứa trọn khoảng $8$ đến $34$. Sống được.`,
        r`Loài B: giới hạn từ $6$ đến $42^\circ\mathrm{C}$, cũng chứa trọn khoảng $8$ đến $34$. Sống được.`,
        r`Loài C: giới hạn dưới $12^\circ\mathrm{C}$ cao hơn $8^\circ\mathrm{C}$, giới hạn trên $30^\circ\mathrm{C}$ thấp hơn $34^\circ\mathrm{C}$. Loài C chết vào lúc lạnh nhất và lúc nóng nhất.`,
        r`Độ rộng giới hạn: A là $44 - 2 = 42$, B là $42 - 6 = 36$, C là $30 - 12 = 18$ (độ C).`,
        r`Kết luận: loài A và B sống được quanh năm trong hồ. Loài A có giới hạn rộng nhất nên có khả năng phân bố rộng nhất.`,
      ],
    },

    { type: "heading", text: "Các quy luật tác động của nhân tố sinh thái" },
    {
      type: "list",
      items: [
        r`Quy luật giới hạn sinh thái: mỗi loài có một giới hạn chịu đựng với từng nhân tố (phần vừa học).`,
        r`Tác động tổng hợp: các nhân tố sinh thái luôn tác động cùng lúc và ảnh hưởng lẫn nhau. Ví dụ: cây chỉ quang hợp tốt khi có đủ cả ánh sáng, nước, $\mathrm{CO_2}$ và nhiệt độ phù hợp. Thiếu nước thì ánh sáng đủ cũng không giúp cây lớn nhanh.`,
        r`Tác động không đồng đều: cùng một nhân tố nhưng tác động khác nhau lên từng giai đoạn sống và từng hoạt động của cơ thể. Một mức nhiệt độ có thể hợp cho cá trưởng thành nhưng làm trứng cá chết.`,
        r`Sinh vật tác động trở lại môi trường: sinh vật cũng làm thay đổi các nhân tố sinh thái. Giun đất làm đất tơi xốp, cây xanh làm tăng độ ẩm không khí.`,
      ],
    },

    { type: "heading", text: "Ổ sinh thái" },
    {
      type: "text",
      text: r`Nơi ở chỉ là địa điểm loài cư trú. Ổ sinh thái rộng hơn: nó cho biết loài cần những điều kiện gì và sống theo cách nào (ăn gì, ăn lúc nào, ở tầng nào, chịu được nhiệt độ bao nhiêu). Có thể ví nơi ở như địa chỉ nhà, còn ổ sinh thái như nghề nghiệp và cách sống.`,
    },
    {
      type: "key",
      title: "Ổ sinh thái",
      text: r`Ổ sinh thái của một loài là một "không gian sinh thái" mà ở đó tất cả các nhân tố sinh thái của môi trường đều nằm trong giới hạn cho phép loài đó tồn tại và phát triển lâu dài. Hai loài có ổ sinh thái trùng nhau càng nhiều thì cạnh tranh càng gay gắt.`,
    },
    {
      type: "example",
      q: r`Trên cùng một cây gỗ lớn có ba loài chim ăn sâu. Loài X kiếm ăn ở ngọn cây, loài Y ở giữa tán, loài Z ở gốc và các cành thấp. Ba loài có cùng nơi ở không, có cùng ổ sinh thái không? Cách sống này có lợi gì?`,
      steps: [
        r`Cả ba loài đều cư trú trên cùng một cây, nên chúng có chung nơi ở.`,
        r`Mỗi loài kiếm ăn ở một tầng khác nhau của cây, tức là dùng một phần nguồn sống khác nhau. Vậy ổ sinh thái (về nơi kiếm ăn) của chúng khác nhau.`,
        r`Nếu cả ba loài cùng kiếm ăn ở một tầng, chúng sẽ tranh nhau cùng một nguồn sâu và cạnh tranh gay gắt.`,
        r`Kết luận: cùng nơi ở nhưng khác ổ sinh thái. Sự phân li ổ sinh thái làm giảm cạnh tranh, nhờ đó nhiều loài cùng sống được trên một cây.`,
      ],
    },

    { type: "heading", text: "Thích nghi với ánh sáng và nhiệt độ" },
    {
      type: "text",
      text: r`Ánh sáng quyết định quang hợp ở thực vật và khả năng nhìn, định hướng ở động vật. Thực vật chia thành cây ưa sáng và cây ưa bóng (ngoài ra còn nhóm cây chịu bóng ở giữa).`,
    },
    {
      type: "table",
      table: {
        head: ["Tiêu chí", "Cây ưa sáng", "Cây ưa bóng"],
        rows: [
          ["Nơi mọc", "Nơi quang đãng, tầng trên của tán rừng", "Dưới tán cây khác, nơi ít ánh sáng"],
          ["Lá", "Phiến dày, màu xanh nhạt, thường xếp nghiêng", "Phiến mỏng, màu xanh đậm, thường xếp ngang"],
          ["Ví dụ", "Bạch đàn, phi lao, lúa, ngô", "Lá lốt, ráy, vạn niên thanh"],
        ],
      },
    },
    {
      type: "text",
      text: r`Động vật cũng chia nhóm theo ánh sáng: nhóm hoạt động ban ngày (gà, ong, thằn lằn) và nhóm hoạt động ban đêm hoặc sống trong hang (cú mèo, dơi, giun đất).`,
    },
    {
      type: "text",
      text: r`Về nhiệt độ, sinh vật gồm hai nhóm. Sinh vật biến nhiệt (vi sinh vật, thực vật, cá, ếch nhái, bò sát, côn trùng) có thân nhiệt thay đổi theo nhiệt độ môi trường. Sinh vật hằng nhiệt (chim và thú) giữ thân nhiệt ổn định nên sống được ở nhiều vùng khí hậu hơn.`,
    },
    {
      type: "list",
      items: [
        r`Thú ở vùng lạnh thường có lông dày, lớp mỡ dưới da dày để giữ nhiệt.`,
        r`Cây ở vùng khô nóng thường có lá nhỏ hoặc biến thành gai, thân mọng nước để giảm mất nước.`,
        r`Nhiều loài tránh nóng, tránh rét bằng tập tính: ngủ đông, di cư, chui vào hang, hoạt động về đêm.`,
      ],
    },

    { type: "heading", text: "Nhịp sinh học" },
    {
      type: "text",
      text: r`Nhiều nhân tố của môi trường thay đổi lặp đi lặp lại: ngày rồi đêm, mùa này sang mùa khác, nước triều lên rồi xuống. Sinh vật đáp lại bằng những thay đổi cũng lặp lại theo chu kì như vậy.`,
    },
    {
      type: "key",
      title: "Nhịp sinh học",
      text: r`Nhịp sinh học là những biến đổi có tính chu kì của sinh vật (về sinh lí, tập tính, sinh sản...) tương ứng với sự thay đổi có chu kì của môi trường. Nhịp sinh học giúp sinh vật chuẩn bị trước cho điều kiện sắp tới, nên có giá trị thích nghi.`,
    },
    {
      type: "list",
      items: [
        r`Nhịp ngày đêm: lá cây họ Đậu xoè ra ban ngày và khép lại ban đêm. Dơi ngủ ngày, kiếm ăn đêm. Người thức ban ngày và ngủ ban đêm.`,
        r`Nhịp theo mùa (nhịp năm): chim di cư tránh rét, gấu ngủ đông, cây bàng rụng lá mùa đông, nhiều loài sinh sản theo mùa.`,
        r`Nhịp theo con nước triều và tuần trăng: nhiều loài sống ở bãi triều kiếm ăn và sinh sản theo chu kì nước lên, nước xuống.`,
        r`Với con người: thức khuya, ngủ ngày kéo dài làm rối nhịp ngày đêm của cơ thể, dễ mệt mỏi và giảm sức học.`,
      ],
    },

    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`Khoảng chống chịu vẫn nằm trong giới hạn sinh thái. Ở đó sinh vật còn sống nhưng hoạt động sống bị ức chế, không phải đã chết.`,
        r`Nơi ở không phải là ổ sinh thái. Hai loài cùng nơi ở vẫn có thể không cạnh tranh nếu ổ sinh thái khác nhau.`,
        r`Phản ứng tức thời với một kích thích bất chợt (lá cây trinh nữ cụp lại khi bị chạm) không phải nhịp sinh học, vì nó không lặp lại theo chu kì của môi trường.`,
        r`Trong đề thi, dạng hay gặp là cho đồ thị hoặc bảng giới hạn sinh thái của vài loài rồi hỏi: loài nào phân bố rộng hơn, loài nào sống được ở một nơi cho trước, hai loài có cạnh tranh không.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đối với một cây lúa trên ruộng, nhân tố nào sau đây là nhân tố sinh thái hữu sinh?`,
      options: [r`Độ pH của đất.`, r`Cường độ ánh sáng.`, r`Sâu đục thân.`, r`Nhiệt độ không khí.`],
      answer: 2,
      explain: r`Sâu đục thân là sinh vật sống tác động lên cây lúa nên là nhân tố hữu sinh. Độ pH, ánh sáng và nhiệt độ là các yếu tố vật lí, hoá học của môi trường, tức là nhân tố vô sinh.`,
    },
    {
      kind: "choice",
      q: r`Trong một ao, cá mè trắng ăn thực vật nổi ở tầng mặt, cá trắm cỏ ăn cỏ và bèo, cá trôi ăn mùn bã ở tầng đáy. Người ta nuôi ghép được ba loài này trong cùng một ao chủ yếu vì chúng`,
      options: [
        r`có ổ sinh thái về dinh dưỡng khác nhau nên ít cạnh tranh.`,
        r`có nơi ở khác nhau nên không bao giờ gặp nhau.`,
        r`có cùng giới hạn sinh thái về nhiệt độ.`,
        r`hỗ trợ nhau tìm thức ăn như các cá thể cùng loài.`,
      ],
      answer: 0,
      explain: r`Ba loài cùng nơi ở (một ao) nhưng ăn thức ăn khác nhau, ở các tầng nước khác nhau, tức là ổ sinh thái dinh dưỡng khác nhau. Nhờ đó chúng ít tranh thức ăn của nhau và người nuôi tận dụng được hết nguồn thức ăn của ao.`,
    },
    {
      kind: "tf",
      q: r`Đồ thị dưới đây biểu diễn mức độ sinh trưởng của hai loài động vật thân mềm M (nét liền) và N (nét đứt) theo độ mặn của nước. Mỗi đường cong chạm trục hoành tại đúng các giá trị ghi trên trục (số liệu giả định).`,
      figure: salinityCurves,
      statements: [
        {
          text: r`Giới hạn sinh thái về độ mặn của loài N rộng hơn của loài M.`,
          answer: true,
          steps: [
            r`Loài M sống được từ $2$‰ đến $20$‰: độ rộng là $20 - 2 = 18$ (‰).`,
            r`Loài N sống được từ $10$‰ đến $35$‰: độ rộng là $35 - 10 = 25$ (‰).`,
            r`$25 > 18$ nên giới hạn của loài N rộng hơn. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Hai loài có thể cùng sống ở vùng nước có độ mặn $15$‰.`,
          answer: true,
          explain: r`$15$‰ nằm trong giới hạn của loài M (từ $2$ đến $20$) và cũng nằm trong giới hạn của loài N (từ $10$ đến $35$).`,
        },
        {
          text: r`Ở vùng nước có độ mặn $5$‰, cả hai loài đều sống được.`,
          answer: false,
          explain: r`$5$‰ thấp hơn giới hạn dưới của loài N ($10$‰) nên loài N không sống được. Chỉ loài M sống được ở đây.`,
        },
        {
          text: r`Ổ sinh thái về độ mặn của hai loài trùng nhau hoàn toàn.`,
          answer: false,
          explain: r`Hai khoảng chỉ trùng nhau ở đoạn từ $10$‰ đến $20$‰. Loài M còn sống được ở nước nhạt hơn, loài N còn sống được ở nước mặn hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một loài cá có giới hạn sinh thái về nhiệt độ từ $12^\circ\mathrm{C}$ đến $32^\circ\mathrm{C}$, khoảng thuận lợi từ $20^\circ\mathrm{C}$ đến $30^\circ\mathrm{C}$. Nhiệt độ nước trung bình từng tháng của một hồ được cho trong bảng. Trong năm có bao nhiêu tháng nhiệt độ nước của hồ nằm trong khoảng thuận lợi của loài cá này?`,
      table: {
        head: ["Tháng", "Nhiệt độ nước (°C)"],
        rows: [
          ["1", "14"],
          ["2", "16"],
          ["3", "19"],
          ["4", "24"],
          ["5", "28"],
          ["6", "31"],
          ["7", "33"],
          ["8", "32"],
          ["9", "29"],
          ["10", "25"],
          ["11", "21"],
          ["12", "17"],
        ],
      },
      answer: "5",
      steps: [
        r`Khoảng thuận lợi là từ $20$ đến $30^\circ\mathrm{C}$. Cần đếm các tháng có nhiệt độ nằm trong khoảng này.`,
        r`Tháng 1, 2, 3 và 12 ($14$, $16$, $19$, $17$): thấp hơn $20$, thuộc khoảng chống chịu.`,
        r`Tháng 6, 7, 8 ($31$, $33$, $32$): cao hơn $30$, không thuộc khoảng thuận lợi. Riêng tháng 7 còn vượt cả giới hạn trên $32^\circ\mathrm{C}$.`,
        r`Các tháng còn lại là 4, 5, 9, 10, 11 ($24$, $28$, $29$, $25$, $21$): đều nằm trong khoảng thuận lợi.`,
        r`Vậy có $5$ tháng.`,
      ],
    },
    {
      kind: "tf",
      q: r`Xét các phát biểu sau về sự thích nghi của sinh vật với ánh sáng, nhiệt độ và về nhịp sinh học.`,
      statements: [
        {
          text: r`Cây ưa bóng thường có phiến lá mỏng, màu xanh đậm.`,
          answer: true,
          explain: r`Lá mỏng, nhiều diệp lục (xanh đậm) giúp cây ưa bóng hấp thụ được nhiều ánh sáng yếu dưới tán cây khác.`,
        },
        {
          text: r`Lá cây trinh nữ cụp lại ngay khi bị chạm vào là một ví dụ về nhịp sinh học.`,
          answer: false,
          explain: r`Đây là phản ứng tức thời với một kích thích bất chợt, không lặp lại theo chu kì của môi trường. Nhịp sinh học phải có tính chu kì, như lá cây họ Đậu khép lại mỗi đêm.`,
        },
        {
          text: r`Thân nhiệt của chim và thú thay đổi theo nhiệt độ môi trường giống như ở ếch nhái và bò sát.`,
          answer: false,
          explain: r`Chim và thú là động vật hằng nhiệt, giữ được thân nhiệt ổn định. Ếch nhái và bò sát là động vật biến nhiệt, thân nhiệt đổi theo môi trường.`,
        },
        {
          text: r`Hằng năm, một loài chim bay về phương nam tránh rét vào mùa đông rồi quay lại vào mùa xuân. Đó là nhịp sinh học theo mùa.`,
          answer: true,
          explain: r`Tập tính di cư lặp lại hằng năm, ứng với sự thay đổi có chu kì của mùa, nên là nhịp sinh học theo mùa.`,
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ở một loài cá (số liệu giả định), trứng chỉ phát triển được khi nhiệt độ nước từ $20^\circ\mathrm{C}$ đến $28^\circ\mathrm{C}$, còn cá trưởng thành sống được từ $6^\circ\mathrm{C}$ đến $40^\circ\mathrm{C}$. Một hồ có nhiệt độ nước quanh năm từ $8^\circ\mathrm{C}$ đến $18^\circ\mathrm{C}$. Nếu thả cá trưởng thành của loài này vào hồ thì điều nào sau đây có khả năng xảy ra nhất?`,
      options: [
        r`Cá chết hết ngay vì nhiệt độ hồ nằm ngoài giới hạn sinh thái của cá trưởng thành.`,
        r`Cá sống và sinh sản bình thường, số lượng tăng nhanh.`,
        r`Cá không sống được vì nhiệt độ hồ thấp hơn giới hạn dưới của cá trưởng thành.`,
        r`Cá trưởng thành sống được nhưng quần thể không tự duy trì vì trứng không phát triển.`,
      ],
      answer: 3,
      steps: [
        r`So nhiệt độ hồ với giới hạn của cá trưởng thành: khoảng $8$ đến $18^\circ\mathrm{C}$ nằm trọn trong khoảng $6$ đến $40^\circ\mathrm{C}$. Cá trưởng thành sống được.`,
        r`So với giới hạn của trứng: nhiệt độ cao nhất của hồ là $18^\circ\mathrm{C}$, thấp hơn $20^\circ\mathrm{C}$. Trứng không phát triển được.`,
        r`Không có thế hệ con thì quần thể không tự duy trì được. Đây là ví dụ cho thấy giới hạn sinh thái thay đổi theo giai đoạn sống (tác động không đồng đều).`,
        r`Vậy chọn: cá trưởng thành sống được nhưng quần thể không tự duy trì vì trứng không phát triển.`,
      ],
    },
  ],
};

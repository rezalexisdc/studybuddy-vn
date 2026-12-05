// Sinh học 11, chương 1 (Trao đổi chất và chuyển hoá năng lượng ở thực vật): Thực vật C3, C4, CAM; các yếu tố ảnh hưởng đến quang hợp và năng suất cây trồng.
const r = String.raw;

const lightCurve = `<svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor">
<defs><marker id="c4-ax" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" stroke="none"/></marker></defs>
<g stroke-width="1.2" marker-end="url(#c4-ax)"><line x1="50" y1="200" x2="50" y2="22"/><line x1="50" y1="150" x2="350" y2="150"/></g>
<path d="M50 180 L130 120 Q190 75 250 55 L340 55" fill="none" stroke-width="2.2"/>
<g stroke-width="1" stroke-dasharray="4 3" opacity="0.7"><line x1="250" y1="55" x2="250" y2="150"/></g>
<circle cx="90" cy="150" r="4" stroke="none"/><circle cx="250" cy="55" r="4" stroke="none"/>
<g stroke="none" font-size="11"><text x="56" y="18">Cường độ quang hợp thuần</text><text x="44" y="154" text-anchor="end">0</text>
<text x="345" y="143" text-anchor="end">Cường độ ánh sáng</text>
<text x="90" y="168" text-anchor="middle">điểm bù ánh sáng</text><text x="250" y="168" text-anchor="middle">điểm bão hoà ánh sáng</text>
<text x="56" y="214">dưới 0: hô hấp mạnh hơn quang hợp</text></g>
</svg>`;

export default {
  title: "Thực vật C3, C4, CAM và quang hợp với năng suất cây trồng",
  goals: [
    r`So sánh được con đường cố định $\mathrm{CO_2}$ ở thực vật C3, C4 và CAM, và giải thích được ý nghĩa thích nghi của từng nhóm.`,
    r`Phân tích được ảnh hưởng của ánh sáng, $\mathrm{CO_2}$, nhiệt độ, nước và khoáng đến quang hợp; đọc được đồ thị với điểm bù và điểm bão hoà ánh sáng.`,
    r`Tính được cường độ quang hợp toàn phần từ số liệu trao đổi khí, và nêu được các biện pháp tăng năng suất cây trồng qua quang hợp.`,
  ],
  blocks: [
    { type: "heading", text: "Ba nhóm thực vật theo cách cố định CO₂" },
    {
      type: "text",
      text: r`Mọi thực vật đều có chu trình Calvin. Khác biệt nằm ở bước cố định $\mathrm{CO_2}$ đầu tiên. Thực vật C4 và CAM có thêm một bước "gom" $\mathrm{CO_2}$ trước khi đưa vào chu trình Calvin, giúp chúng sống tốt ở nơi nóng, khô.`,
    },
    {
      type: "table",
      table: {
        head: ["Đặc điểm", "Thực vật C3", "Thực vật C4", "Thực vật CAM"],
        rows: [
          ["Ví dụ", "Lúa, lúa mì, đậu, khoai, rau, phần lớn cây gỗ", "Ngô, mía, cao lương, kê, rau dền", "Dứa, xương rồng, thanh long, thuốc bỏng"],
          ["Chất nhận $\\mathrm{CO_2}$ đầu tiên", "RuBP", "PEP (ở tế bào mô giậu)", "PEP (ban đêm)"],
          ["Sản phẩm ổn định đầu tiên", "3-PGA (3C)", "Oxaloacetic acid (4C)", "Oxaloacetic acid (4C)"],
          ["Nơi diễn ra", "Tế bào mô giậu", "Gom $\\mathrm{CO_2}$ ở tế bào mô giậu; chu trình Calvin ở tế bào bao bó mạch", "Cả hai giai đoạn trong tế bào mô giậu"],
          ["Cách tách hai giai đoạn", "Không có giai đoạn gom", "Tách về không gian (hai loại tế bào)", "Tách về thời gian (đêm gom, ngày chạy Calvin)"],
          ["Khí khổng", "Mở ban ngày", "Mở ban ngày, có thể mở hẹp hơn", "Đóng ban ngày, mở ban đêm"],
          ["Hô hấp sáng", "Có, mạnh khi nắng nóng", "Gần như không", "Gần như không"],
          ["Năng suất", "Trung bình", "Cao", "Thấp"],
        ],
      },
    },
    {
      type: "key",
      title: "C4 tách theo không gian, CAM tách theo thời gian",
      text: r`Ở C4, tế bào mô giậu dùng PEP gom $\mathrm{CO_2}$ thành acid 4C, chuyển vào tế bào bao bó mạch rồi giải phóng $\mathrm{CO_2}$ cho chu trình Calvin. Ở CAM, ban đêm khí khổng mở, $\mathrm{CO_2}$ được gom thành malic acid cất trong không bào; ban ngày khí khổng đóng để giữ nước, malic acid nhả $\mathrm{CO_2}$ cho chu trình Calvin.`,
    },
    {
      type: "text",
      text: r`Vì nồng độ $\mathrm{CO_2}$ quanh Rubisco luôn cao, C4 và CAM hầu như không bị hô hấp sáng (Rubisco gắn nhầm $\mathrm{O_2}$ thay vì $\mathrm{CO_2}$, gây lãng phí). C4 có cường độ quang hợp cao và dùng nước tiết kiệm. CAM tiết kiệm nước nhất nhưng gom được ít $\mathrm{CO_2}$ nên sinh trưởng chậm.`,
    },
    { type: "heading", text: "Các yếu tố ảnh hưởng đến quang hợp" },
    {
      type: "figure",
      svg: lightCurve,
      caption: r`Ở ánh sáng yếu, hô hấp lớn hơn quang hợp nên cây thải $\mathrm{CO_2}$. Tại điểm bù ánh sáng, quang hợp bằng hô hấp. Từ điểm bão hoà ánh sáng trở đi, tăng ánh sáng không làm quang hợp tăng thêm.`,
    },
    {
      type: "list",
      items: [
        r`Ánh sáng: cường độ ánh sáng tăng thì quang hợp tăng đến điểm bão hoà. Cây ưa bóng có điểm bù và điểm bão hoà ánh sáng thấp hơn cây ưa sáng. Ánh sáng đỏ và xanh tím được dùng hiệu quả nhất.`,
        r`$\mathrm{CO_2}$: dưới điểm bù $\mathrm{CO_2}$ cây không tích luỹ được chất hữu cơ; trên đó, quang hợp tăng theo $\mathrm{CO_2}$ đến điểm bão hoà $\mathrm{CO_2}$. Thực vật C4 có điểm bù $\mathrm{CO_2}$ thấp hơn C3.`,
        r`Nhiệt độ: ảnh hưởng đến hoạt tính enzyme của pha tối. Quang hợp tăng đến nhiệt độ tối ưu (thường khoảng $25 - 35$ °C) rồi giảm mạnh.`,
        r`Nước: thiếu nước làm khí khổng đóng, $\mathrm{CO_2}$ không vào được, quang hợp giảm.`,
        r`Khoáng: N, Mg cần cho diệp lục; P cho ATP, NADPH; K điều chỉnh khí khổng.`,
      ],
    },
    {
      type: "key",
      title: "Quang hợp toàn phần và quang hợp thuần",
      text: r`Khi đo trong sáng, ta chỉ thấy phần chênh lệch: quang hợp thuần $=$ quang hợp toàn phần $-$ hô hấp. Muốn biết quang hợp toàn phần, đo thêm hô hấp trong tối (với cùng nhiệt độ), rồi cộng: quang hợp toàn phần $=$ quang hợp thuần $+$ hô hấp.`,
    },
    {
      type: "example",
      q: r`Một lá đặt trong buồng kín. Dưới ánh sáng, lá hấp thụ thuần $12$ mg $\mathrm{CO_2}$ mỗi giờ. Trong tối (cùng nhiệt độ), lá thải $3$ mg $\mathrm{CO_2}$ mỗi giờ. Tính cường độ quang hợp toàn phần theo mg $\mathrm{CO_2}$/giờ và lượng glucose lá thực sự tổng hợp trong 1 giờ. Cho $\mathrm{CO_2} = 44$, glucose $= 180$.`,
      steps: [
        r`Hô hấp diễn ra cả trong sáng, giả sử với tốc độ như trong tối: $3$ mg $\mathrm{CO_2}$/giờ.`,
        r`Quang hợp toàn phần $= 12 + 3 = 15$ mg $\mathrm{CO_2}$/giờ.`,
        r`$6$ $\mathrm{CO_2}$ ($6 \cdot 44 = 264$ g) tạo $1$ glucose ($180$ g). Glucose tạo ra: $15 \cdot \dfrac{180}{264} \approx 10{,}2$ mg.`,
        r`Vậy quang hợp toàn phần là $15$ mg $\mathrm{CO_2}$/giờ, ứng với khoảng $10{,}2$ mg glucose mỗi giờ.`,
      ],
    },
    { type: "heading", text: "Quang hợp và năng suất cây trồng" },
    {
      type: "text",
      text: r`Khoảng $90 - 95\%$ khối lượng chất khô của cây do quang hợp tạo ra, phần còn lại ($5 - 10\%$) là các nguyên tố khoáng. Vì vậy quang hợp quyết định năng suất cây trồng. Năng suất sinh học là tổng chất khô cây tích luỹ được; năng suất kinh tế là phần chất khô trong bộ phận có giá trị kinh tế (hạt, củ, quả, lá...).`,
    },
    {
      type: "list",
      items: [
        r`Tăng diện tích lá hợp lí (mật độ trồng phù hợp, bón phân, tưới nước) để lá hấp thụ nhiều ánh sáng.`,
        r`Tăng cường độ quang hợp: chọn giống có cường độ quang hợp cao; cung cấp đủ nước, khoáng, ánh sáng.`,
        r`Tăng hệ số kinh tế: chọn giống, bón phân để chất hữu cơ dồn về bộ phận có giá trị.`,
        r`Giảm hô hấp không cần thiết, ví dụ trồng đúng thời vụ, tránh nắng nóng làm hô hấp sáng mạnh.`,
      ],
    },
    {
      type: "example",
      q: r`Đọc đồ thị: một cây A có điểm bù ánh sáng $2$ klux, điểm bão hoà $20$ klux. Cây B có điểm bù $5$ klux, điểm bão hoà $45$ klux. Cây nào thích hợp trồng dưới tán cây khác?`,
      steps: [
        r`Dưới tán, ánh sáng yếu, có khi chỉ vài klux.`,
        r`Cây chỉ tích luỹ chất hữu cơ khi cường độ ánh sáng cao hơn điểm bù của nó.`,
        r`Cây A có điểm bù thấp ($2$ klux) nên tích luỹ được ngay cả ở ánh sáng yếu; cây B cần hơn $5$ klux.`,
        r`Điểm bù và điểm bão hoà thấp là đặc điểm của cây ưa bóng. Vậy cây A thích hợp trồng dưới tán.`,
      ],
    },
    { type: "heading", text: "Những chỗ dễ nhầm" },
    {
      type: "list",
      items: [
        r`C4 và CAM đều dùng PEP và đều có chu trình Calvin; chỉ khác cách tách: C4 theo không gian, CAM theo thời gian.`,
        r`Ở điểm bù ánh sáng cây vẫn quang hợp, chỉ là quang hợp bằng hô hấp nên không tích luỹ được chất hữu cơ.`,
        r`Số đo trong sáng là quang hợp thuần. Muốn tính quang hợp toàn phần phải cộng thêm hô hấp.`,
        r`Ở điểm bão hoà ánh sáng, quang hợp vẫn có thể tăng nếu tăng $\mathrm{CO_2}$ hoặc nhiệt độ về mức tối ưu: ánh sáng chỉ không còn là yếu tố giới hạn.`,
        r`Thực vật CAM đóng khí khổng ban ngày, không phải ban đêm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Ở thực vật CAM, giai đoạn gom $\mathrm{CO_2}$ (tạo acid 4C) và chu trình Calvin được tách nhau về`,
      options: [
        r`không gian: diễn ra ở hai loại tế bào khác nhau.`,
        r`thời gian: gom $\mathrm{CO_2}$ ban đêm, chu trình Calvin ban ngày.`,
        r`cả không gian lẫn thời gian.`,
        r`không tách, hai giai đoạn diễn ra cùng lúc trong cùng tế bào.`,
      ],
      answer: 1,
      explain: r`Cả hai giai đoạn của CAM diễn ra trong tế bào mô giậu, nhưng gom $\mathrm{CO_2}$ vào ban đêm (khí khổng mở) và chạy chu trình Calvin vào ban ngày (khí khổng đóng). Tách theo không gian là đặc điểm của C4.`,
    },
    {
      kind: "choice",
      q: r`Sản phẩm ổn định đầu tiên của giai đoạn cố định $\mathrm{CO_2}$ ở thực vật C4 là`,
      options: [r`3-PGA.`, r`RuBP.`, r`oxaloacetic acid (4C).`, r`G3P.`],
      answer: 2,
      explain: r`Ở C4, PEP nhận $\mathrm{CO_2}$ nhờ PEP carboxylase, tạo oxaloacetic acid 4C. Vì vậy nhóm này được gọi là C4. 3-PGA là sản phẩm đầu tiên ở C3.`,
    },
    {
      kind: "choice",
      q: r`Chất khô của cây trồng được tạo ra từ quang hợp chiếm khoảng`,
      options: [r`$5 - 10\%$.`, r`$30 - 40\%$.`, r`$50 - 60\%$.`, r`$90 - 95\%$.`],
      answer: 3,
      explain: r`Khoảng $90 - 95\%$ chất khô do quang hợp tạo ra; chỉ $5 - 10\%$ là các nguyên tố khoáng. Vì thế quang hợp quyết định năng suất cây trồng.`,
    },
    {
      kind: "tf",
      q: r`Đo cường độ quang hợp thuần (mg $\mathrm{CO_2}$/dm² lá/giờ) của hai loài A và B ở cùng nhiệt độ, theo cường độ ánh sáng.`,
      table: {
        head: ["Ánh sáng (klux)", "0", "2", "5", "10", "20", "40", "60"],
        rows: [
          ["Loài A", "−2", "0", "4", "9", "14", "14", "14"],
          ["Loài B", "−4", "−2", "2", "10", "22", "34", "34"],
        ],
      },
      statements: [
        {
          text: r`Điểm bù ánh sáng của loài A là $2$ klux.`,
          answer: true,
          explain: r`Ở $2$ klux, quang hợp thuần của A bằng $0$: quang hợp bằng hô hấp.`,
        },
        {
          text: r`Loài A ưa sáng hơn loài B.`,
          answer: false,
          explain: r`A có điểm bù thấp hơn và bão hoà sớm (khoảng $20$ klux), còn B bão hoà ở khoảng $40$ klux. A là cây ưa bóng hơn, B ưa sáng hơn.`,
        },
        {
          text: r`Ở $10$ klux, cường độ quang hợp toàn phần của loài B là $14$ mg $\mathrm{CO_2}$/dm²/giờ.`,
          answer: true,
          steps: [
            r`Hô hấp của B đo trong tối ($0$ klux): $4$ mg $\mathrm{CO_2}$/dm²/giờ.`,
            r`Quang hợp thuần của B ở $10$ klux: $10$.`,
            r`Quang hợp toàn phần $= 10 + 4 = 14$ mg $\mathrm{CO_2}$/dm²/giờ. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Ở ánh sáng $5$ klux (như dưới tán rừng), loài B tích luỹ chất hữu cơ nhanh hơn loài A.`,
          answer: false,
          explain: r`Ở $5$ klux, quang hợp thuần của A là $4$, của B chỉ $2$. Loài A tích luỹ nhanh hơn.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một cành lá trong buồng kín hấp thụ thuần $18$ mg $\mathrm{CO_2}$ mỗi giờ khi được chiếu sáng; trong tối (cùng nhiệt độ) thải $4$ mg $\mathrm{CO_2}$ mỗi giờ. Trong $3$ giờ chiếu sáng, cành lá thực sự tổng hợp được bao nhiêu mg glucose? Cho $\mathrm{CO_2} = 44$, glucose $= 180$; coi hô hấp trong sáng bằng trong tối.`,
      answer: "45",
      steps: [
        r`Quang hợp toàn phần mỗi giờ: $18 + 4 = 22$ mg $\mathrm{CO_2}$.`,
        r`Trong $3$ giờ: $22 \cdot 3 = 66$ mg $\mathrm{CO_2}$.`,
        r`$264$ mg $\mathrm{CO_2}$ tạo $180$ mg glucose, nên glucose $= 66 \cdot \dfrac{180}{264} = 45$ mg.`,
        r`Đáp số: $45$.`,
      ],
    },
  ],
};

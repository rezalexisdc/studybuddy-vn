// Vật lí 10, chương 3: Lực cản và lực nâng.
const r = String.raw;

export default {
  title: "Lực cản và lực nâng",
  goals: [
    r`Nêu được đặc điểm của lực cản khi vật chuyển động trong chất lưu (chất lỏng, chất khí).`,
    r`Giải thích được vì sao vật rơi trong không khí đạt tới một tốc độ giới hạn.`,
    r`Tính được lực đẩy Archimedes $F_{\text{A}} = \rho g V$ và dùng nó để giải thích vật nổi, vật chìm.`,
    r`Nêu được lực nâng giúp máy bay bay lên.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Người nhảy dù rời máy bay ở độ cao vài kilômét. Nếu rơi tự do suốt quãng đó, khi chạm đất họ sẽ có tốc độ hàng trăm mét mỗi giây. Thực tế, kể cả trước khi bung dù, tốc độ của họ chỉ tăng đến khoảng $50\ \mathrm{m/s}$ rồi thôi không tăng nữa. Thứ giữ họ lại là lực cản của không khí.`,
    },
    { type: "heading", text: "Lực cản của chất lưu" },
    {
      type: "text",
      text: r`Chất lỏng và chất khí đều chảy được, gọi chung là chất lưu. Khi một vật chuyển động trong chất lưu, chất lưu tác dụng lên vật một lực cản, ngược chiều với chuyển động của vật so với chất lưu.`,
    },
    {
      type: "key",
      title: "Lực cản của chất lưu",
      text: r`Lực cản ngược chiều chuyển động của vật so với chất lưu. Độ lớn lực cản càng lớn khi: tốc độ của vật càng lớn, diện tích mặt cắt của vật (phần "đón" dòng chất lưu) càng lớn, hình dạng vật càng kém thuôn. Lực cản trong nước lớn hơn trong không khí rất nhiều.`,
    },
    {
      type: "list",
      items: [
        r`Ô tô, máy bay, tàu thuỷ có đầu thuôn nhọn (dạng khí động học) để giảm lực cản, tiết kiệm nhiên liệu.`,
        r`Dù được làm rất rộng để tăng lực cản, giảm tốc độ rơi.`,
        r`Vận động viên bơi lội mặc đồ bơi bó sát, đội mũ bơi để giảm lực cản của nước.`,
      ],
    },
    { type: "heading", text: "Tốc độ giới hạn" },
    {
      type: "text",
      text: r`Khi vật bắt đầu rơi, tốc độ nhỏ nên lực cản nhỏ, trọng lực thắng thế và vật rơi nhanh dần. Tốc độ tăng thì lực cản tăng, hợp lực hướng xuống giảm dần, gia tốc giảm dần. Đến lúc lực cản bằng trọng lực thì hợp lực bằng 0. Theo định luật 1 Newton, từ đó vật rơi thẳng đều.`,
    },
    {
      type: "key",
      title: "Tốc độ giới hạn",
      text: r`Tốc độ không đổi mà vật đạt được khi lực cản cân bằng với trọng lực ($F_{\text{c}} = mg$) gọi là tốc độ giới hạn (tốc độ cuối). Vật có khối lượng lớn hoặc ít bị cản (nhỏ gọn, thuôn) thì tốc độ giới hạn lớn.`,
    },
    {
      type: "example",
      q: r`Một người nhảy dù cùng trang bị có tổng khối lượng $80\ \mathrm{kg}$. Lấy $g = 10\ \mathrm{m/s^2}$. a) Tại một thời điểm, lực cản của không khí là $600\ \mathrm{N}$. Tính gia tốc của người. b) Khi đã rơi với tốc độ giới hạn, lực cản bằng bao nhiêu?`,
      steps: [
        r`Trọng lực: $P = mg = 80 \cdot 10 = 800\ \mathrm{N}$, hướng xuống.`,
        r`a) Chọn chiều dương hướng xuống: $P - F_{\text{c}} = ma$, nên $a = \dfrac{800 - 600}{80}$.`,
        r`$a = 2{,}5\ \mathrm{m/s^2}$, hướng xuống: người vẫn rơi nhanh dần nhưng chậm hơn rơi tự do.`,
        r`b) Ở tốc độ giới hạn, hợp lực bằng 0: $F_{\text{c}} = P = 800\ \mathrm{N}$.`,
      ],
    },
    { type: "heading", text: "Lực đẩy Archimedes" },
    {
      type: "text",
      text: r`Nhấc một hòn đá dưới nước thấy nhẹ hơn khi nhấc trên bờ. Đó là vì chất lưu luôn đẩy vật nhúng trong nó một lực hướng lên, gọi là lực đẩy Archimedes. Đây là một loại lực nâng của chất lưu.`,
    },
    {
      type: "key",
      title: "Lực đẩy Archimedes",
      text: r`Vật nhúng trong chất lưu chịu một lực đẩy thẳng đứng, hướng lên, có độ lớn bằng trọng lượng phần chất lưu bị vật chiếm chỗ: $F_{\text{A}} = \rho g V$. Trong đó $\rho$ (kg/m³) là khối lượng riêng của chất lưu, $V$ (m³) là thể tích phần vật chìm trong chất lưu, $g$ (m/s²) là gia tốc rơi tự do.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="60" y="40" width="200" height="140" fill="#38b6ff" fill-opacity="0.12" stroke="none"/><path d="M60 20 V180 H260 V20"/><line x1="60" y1="40" x2="260" y2="40" stroke="#38b6ff" stroke-width="1.6"/><rect x="135" y="100" width="50" height="36"/><line x1="160" y1="100" x2="160" y2="60" stroke="#38b6ff" stroke-width="2.4"/><path d="M160 50 l-4.5 10 h9 z" fill="#38b6ff" stroke="none"/><line x1="160" y1="136" x2="160" y2="166"/><g fill="currentColor" stroke="none"><path d="M160 176 l-4.5 -10 h9 z"/><text x="170" y="74" font-size="15">F<tspan font-size="11" dy="4">A</tspan></text><text x="170" y="168" font-size="15">P</text><text x="80" y="168" font-size="13">nước</text></g></svg>`,
      caption: r`Vật chìm trong nước chịu trọng lực P hướng xuống và lực đẩy Archimedes FA hướng lên.`,
    },
    {
      type: "list",
      items: [
        r`$P > F_{\text{A}}$: vật chìm xuống.`,
        r`$P = F_{\text{A}}$: vật lơ lửng (nếu chìm hoàn toàn) hoặc nổi yên trên mặt chất lỏng.`,
        r`$P < F_{\text{A}}$ khi vật chìm hoàn toàn: vật nổi lên, đến khi phần chìm vừa đủ để $F_{\text{A}} = P$.`,
        r`Với vật đặc, đồng chất: vật nổi nếu khối lượng riêng của vật nhỏ hơn của chất lỏng, chìm nếu lớn hơn.`,
      ],
    },
    {
      type: "example",
      q: r`Một quả cầu sắt đặc có thể tích $200\ \mathrm{cm^3}$ được treo vào lực kế và nhúng chìm hoàn toàn trong nước. Khối lượng riêng của nước là $1000\ \mathrm{kg/m^3}$, của sắt là $7800\ \mathrm{kg/m^3}$. Lấy $g = 10\ \mathrm{m/s^2}$. Tính lực đẩy Archimedes và số chỉ của lực kế.`,
      steps: [
        r`Đổi $V = 200\ \mathrm{cm^3} = 2 \cdot 10^{-4}\ \mathrm{m^3}$.`,
        r`Lực đẩy Archimedes: $F_{\text{A}} = \rho_{\text{n}} g V = 1000 \cdot 10 \cdot 2 \cdot 10^{-4} = 2\ \mathrm{N}$.`,
        r`Trọng lượng quả cầu: $P = \rho_{\text{s}} g V = 7800 \cdot 10 \cdot 2 \cdot 10^{-4} = 15{,}6\ \mathrm{N}$.`,
        r`Quả cầu đứng yên: số chỉ lực kế $= P - F_{\text{A}} = 15{,}6 - 2 = 13{,}6\ \mathrm{N}$.`,
      ],
    },
    { type: "heading", text: "Lực nâng khi vật chuyển động trong chất lưu" },
    {
      type: "text",
      text: r`Cánh máy bay có mặt trên cong, mặt dưới gần phẳng và hơi chếch lên. Khi máy bay lao nhanh, dòng không khí đi qua cánh tạo ra một lực nâng hướng lên, gần vuông góc với hướng chuyển động. Máy bay chạy càng nhanh, lực nâng càng lớn. Khi lực nâng lớn hơn trọng lực, máy bay cất cánh.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Lực cản của chất lưu ngược chiều chuyển động, tăng khi tốc độ và diện tích mặt cắt tăng. Vật rơi đạt tốc độ giới hạn khi lực cản bằng trọng lực. Lực đẩy Archimedes: $F_{\text{A}} = \rho g V$, $\rho$ là của chất lưu, $V$ là thể tích phần chìm. Vật nổi yên: $F_{\text{A}} = P$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: dùng khối lượng riêng của vật thay cho khối lượng riêng của chất lưu trong $F_{\text{A}} = \rho g V$.`,
        r`Lỗi hay gặp: với vật nổi, lấy $V$ là thể tích cả vật. Chỉ tính thể tích phần chìm.`,
        r`Lỗi hay gặp: nghĩ khi đạt tốc độ giới hạn thì vật không còn chịu lực. Vật vẫn chịu trọng lực và lực cản, chỉ là chúng cân bằng.`,
        r`Lỗi hay gặp: nghĩ nhúng vật càng sâu thì lực đẩy Archimedes càng lớn. Khi vật đã chìm hoàn toàn, lực đẩy không đổi theo độ sâu.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một hạt mưa rơi trong không khí đã đạt tốc độ giới hạn. Phát biểu nào sau đây đúng?`,
      options: [
        r`Lực cản của không khí cân bằng với trọng lực của hạt mưa.`,
        r`Hạt mưa không còn chịu tác dụng của lực nào.`,
        r`Lực cản của không khí lớn hơn trọng lực của hạt mưa.`,
        r`Hạt mưa rơi nhanh dần đều với gia tốc $g$.`,
      ],
      answer: 0,
      explain: r`Ở tốc độ giới hạn, hạt mưa rơi thẳng đều, nên theo định luật 1 Newton hợp lực bằng 0: lực cản cân bằng với trọng lực. Hạt mưa vẫn chịu hai lực đó.`,
    },
    {
      kind: "choice",
      q: r`Một khối gỗ có thể tích $400\ \mathrm{cm^3}$ nổi trên mặt nước, một nửa thể tích chìm trong nước. Khối lượng riêng của nước là $1000\ \mathrm{kg/m^3}$, lấy $g = 10\ \mathrm{m/s^2}$. Lực đẩy Archimedes tác dụng lên khối gỗ là`,
      options: [r`$4\ \mathrm{N}$.`, r`$0{,}2\ \mathrm{N}$.`, r`$2000\ \mathrm{N}$.`, r`$2\ \mathrm{N}$.`],
      answer: 3,
      steps: [
        r`Thể tích phần chìm: $V = \dfrac{400}{2} = 200\ \mathrm{cm^3} = 2 \cdot 10^{-4}\ \mathrm{m^3}$.`,
        r`$F_{\text{A}} = \rho g V = 1000 \cdot 10 \cdot 2 \cdot 10^{-4}$.`,
        r`$F_{\text{A}} = 2\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Treo một vật đặc vào lực kế: trong không khí lực kế chỉ $5{,}4\ \mathrm{N}$; khi nhúng chìm hoàn toàn vật trong nước, lực kế chỉ $3{,}4\ \mathrm{N}$. Khối lượng riêng của nước là $1000\ \mathrm{kg/m^3}$, lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua lực đẩy của không khí.`,
      statements: [
        { text: r`Lực đẩy Archimedes tác dụng lên vật là $2\ \mathrm{N}$.`, answer: true, steps: [r`Lực kế chỉ ít đi đúng bằng lực đẩy Archimedes.`, r`$F_{\text{A}} = 5{,}4 - 3{,}4 = 2\ \mathrm{N}$. Phát biểu đúng.`] },
        {
          text: r`Thể tích của vật là $200\ \mathrm{cm^3}$.`,
          answer: true,
          steps: [r`Vật chìm hoàn toàn: $V = \dfrac{F_{\text{A}}}{\rho g} = \dfrac{2}{1000 \cdot 10} = 2 \cdot 10^{-4}\ \mathrm{m^3}$.`, r`$2 \cdot 10^{-4}\ \mathrm{m^3} = 200\ \mathrm{cm^3}$. Phát biểu đúng.`],
        },
        {
          text: r`Khối lượng riêng của vật là $2000\ \mathrm{kg/m^3}$.`,
          answer: false,
          steps: [
            r`Khối lượng vật: $m = \dfrac{P}{g} = \dfrac{5{,}4}{10} = 0{,}54\ \mathrm{kg}$.`,
            r`$\rho_{\text{v}} = \dfrac{m}{V} = \dfrac{0{,}54}{2 \cdot 10^{-4}} = 2700\ \mathrm{kg/m^3}$, không phải $2000\ \mathrm{kg/m^3}$. Phát biểu sai.`,
          ],
        },
        { text: r`Nếu nhúng vật sâu hơn trong nước (vẫn chìm hoàn toàn) thì số chỉ của lực kế giảm.`, answer: false, explain: r`Khi vật đã chìm hoàn toàn, thể tích phần chìm không đổi nên $F_{\text{A}} = \rho g V$ không đổi; số chỉ lực kế vẫn là $3{,}4\ \mathrm{N}$.` },
      ],
    },
    {
      kind: "short",
      q: r`Một người nhảy dù cùng trang bị có tổng khối lượng $75\ \mathrm{kg}$, đang rơi thẳng đứng với tốc độ giới hạn. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Lực cản của không khí tác dụng lên người bằng bao nhiêu niutơn (ghi số nguyên)?`,
      answer: "735",
      steps: [
        r`Ở tốc độ giới hạn, người rơi thẳng đều: hợp lực bằng 0.`,
        r`Lực cản cân bằng với trọng lực: $F_{\text{c}} = mg$.`,
        r`$F_{\text{c}} = 75 \cdot 9{,}8 = 735\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một khối gỗ đặc có khối lượng riêng $600\ \mathrm{kg/m^3}$ nổi yên trên mặt nước có khối lượng riêng $1000\ \mathrm{kg/m^3}$. Phần thể tích khối gỗ chìm trong nước chiếm bao nhiêu phần trăm thể tích khối gỗ (ghi số nguyên)?`,
      answer: "60",
      steps: [
        r`Gọi $V$ là thể tích khối gỗ, $V_{\text{c}}$ là thể tích phần chìm. Gỗ nổi yên: $F_{\text{A}} = P$.`,
        r`$\rho_{\text{n}} g V_{\text{c}} = \rho_{\text{g}} g V$, nên $\dfrac{V_{\text{c}}}{V} = \dfrac{\rho_{\text{g}}}{\rho_{\text{n}}}$.`,
        r`$\dfrac{V_{\text{c}}}{V} = \dfrac{600}{1000} = 0{,}6$, tức là $60\%$.`,
      ],
    },
  ],
};

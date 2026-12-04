// Vật lí 12, chương 3: Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ.
const r = String.raw;

export default {
  title: "Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ",
  goals: [
    r`Xác định được phương, chiều của lực từ lên đoạn dây dẫn mang dòng điện bằng quy tắc bàn tay trái.`,
    r`Nêu được định nghĩa cảm ứng từ $B$ và đơn vị tesla.`,
    r`Tính được lực từ bằng công thức $F = BIL\sin\alpha$.`,
    r`Mô tả được cách đo cảm ứng từ bằng "cân dòng điện".`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Quạt điện, máy bơm, xe máy điện đều quay được nhờ động cơ điện. Bên trong động cơ không có gì đẩy bằng tay cả: chỉ có các cuộn dây mang dòng điện đặt trong từ trường. Lực nào làm chúng quay?`,
    },
    { type: "heading", text: "Thí nghiệm về lực từ" },
    {
      type: "text",
      text: r`Treo một đoạn dây dẫn nằm ngang giữa hai cực của nam châm chữ U, sao cho dây vuông góc với đường sức từ. Khi cho dòng điện chạy qua, đoạn dây bị đẩy lệch sang một bên. Đổi chiều dòng điện hoặc đổi chỗ hai cực nam châm thì dây lệch về phía ngược lại.`,
    },
    {
      type: "text",
      text: r`Vậy từ trường tác dụng lực lên dây dẫn mang dòng điện. Lực này gọi là lực từ. Lực từ có phương vuông góc với cả đoạn dây và đường sức từ.`,
    },
    { type: "heading", text: "Cảm ứng từ" },
    {
      type: "text",
      text: r`Thí nghiệm cho thấy: khi đoạn dây vuông góc với đường sức, lực từ $F$ tỉ lệ thuận với cường độ dòng điện $I$ và chiều dài $L$ của đoạn dây. Tỉ số $\dfrac{F}{IL}$ không phụ thuộc vào $I$ và $L$, chỉ phụ thuộc vào từ trường tại nơi đặt dây. Ta dùng tỉ số này để đo độ mạnh yếu của từ trường.`,
    },
    {
      type: "key",
      title: "Cảm ứng từ",
      text: r`Cảm ứng từ $\vec{B}$ là đại lượng đặc trưng cho từ trường về mặt tác dụng lực. Độ lớn: $B = \dfrac{F}{IL}$, với $F$ (N) là lực từ lên đoạn dây dài $L$ (m) mang dòng điện $I$ (A) đặt vuông góc với đường sức. Đơn vị của $B$ là tesla (T): $1\ \mathrm{T} = 1\ \mathrm{N/(A \cdot m)}$. Vectơ $\vec{B}$ tại một điểm có phương tiếp tuyến với đường sức từ và có chiều của đường sức tại điểm đó.`,
    },
    {
      type: "text",
      text: r`Để dễ hình dung: từ trường Trái Đất ở mặt đất cỡ $5 \cdot 10^{-5}\ \mathrm{T}$, nam châm dán tủ lạnh cỡ vài phần nghìn tesla, nam châm của máy chụp cộng hưởng từ (MRI) cỡ $1{,}5\ \mathrm{T}$ đến $3\ \mathrm{T}$.`,
    },
    { type: "heading", text: "Công thức tính lực từ" },
    {
      type: "key",
      title: "Lực từ lên đoạn dây dẫn mang dòng điện",
      text: r`$F = BIL\sin\alpha$. Trong đó $B$ (T) là cảm ứng từ, $I$ (A) là cường độ dòng điện, $L$ (m) là chiều dài đoạn dây nằm trong từ trường, $\alpha$ là góc giữa chiều dòng điện và vectơ $\vec{B}$. Dây vuông góc với đường sức ($\alpha = 90^\circ$): lực từ lớn nhất, $F = BIL$. Dây song song với đường sức ($\alpha = 0^\circ$ hoặc $180^\circ$): $F = 0$.`,
    },
    { type: "heading", text: "Chiều của lực từ: quy tắc bàn tay trái" },
    {
      type: "key",
      title: "Quy tắc bàn tay trái",
      text: r`Đặt bàn tay trái sao cho các đường sức từ hướng vào lòng bàn tay, chiều từ cổ tay đến bốn ngón tay duỗi thẳng là chiều dòng điện. Khi đó ngón cái choãi ra $90^\circ$ chỉ chiều của lực từ.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><g stroke-width="1.2"><path d="M55 35 l10 10 M65 35 l-10 10 M125 35 l10 10 M135 35 l-10 10 M195 35 l10 10 M205 35 l-10 10 M265 35 l10 10 M275 35 l-10 10"/><path d="M55 155 l10 10 M65 155 l-10 10 M125 155 l10 10 M135 155 l-10 10 M195 155 l10 10 M205 155 l-10 10 M265 155 l10 10 M275 155 l-10 10"/><path d="M55 80 l10 10 M65 80 l-10 10 M265 80 l10 10 M275 80 l-10 10"/></g><line x1="40" y1="120" x2="290" y2="120" stroke-width="3"/><line x1="165" y1="120" x2="165" y2="62" stroke="#38b6ff" stroke-width="2.5"/><path d="M165 54 l-5 10 h10 z" fill="#38b6ff" stroke="none"/><g fill="currentColor" stroke="none"><path d="M240 120 l-11 -5 v10 z"/><text x="236" y="140" font-size="14" text-anchor="middle">I</text><text x="180" y="66" font-size="14">F</text><text x="92" y="66" font-size="13" text-anchor="middle">B hướng vào</text><text x="92" y="82" font-size="13" text-anchor="middle">trang giấy</text></g></svg>`,
      caption: r`Dấu chéo: đường sức từ hướng vào trang giấy. Dòng điện chạy sang phải. Ngửa lòng bàn tay trái về phía em (đường sức đi vào lòng bàn tay), bốn ngón chỉ sang phải: ngón cái chỉ lên. Lực từ hướng lên trên.`,
    },
    {
      type: "example",
      q: r`Một đoạn dây dẫn dài $20\ \mathrm{cm}$ mang dòng điện $4\ \mathrm{A}$ đặt trong từ trường đều có $B = 0{,}05\ \mathrm{T}$. Dây hợp với đường sức từ góc $30^\circ$. Tính độ lớn lực từ tác dụng lên đoạn dây.`,
      steps: [
        r`Đổi đơn vị: $L = 20\ \mathrm{cm} = 0{,}2\ \mathrm{m}$.`,
        r`Công thức: $F = BIL\sin\alpha$.`,
        r`Thay số: $F = 0{,}05 \cdot 4 \cdot 0{,}2 \cdot \sin 30^\circ = 0{,}04 \cdot 0{,}5$.`,
        r`Kết quả: $F = 0{,}02\ \mathrm{N}$.`,
      ],
    },
    { type: "heading", text: "Đo cảm ứng từ bằng cân dòng điện" },
    {
      type: "text",
      text: r`Đặt một nam châm chữ U lên cân điện tử. Giữ cố định một đoạn dây dẫn nằm ngang trong khe giữa hai cực, vuông góc với đường sức. Khi cho dòng điện chạy qua, nam châm tác dụng lực từ $F$ lên dây. Theo định luật 3 Newton, dây tác dụng lại nam châm một lực cùng độ lớn, ngược chiều, nên số chỉ của cân thay đổi.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 210" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="60" y="150" width="200" height="40" rx="4"/><rect x="125" y="162" width="70" height="18"/><text x="160" y="176" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">153,20 g</text><line x1="75" y1="150" x2="75" y2="143"/><line x1="245" y1="150" x2="245" y2="143"/><line x1="65" y1="143" x2="255" y2="143" stroke-width="2.5"/><path d="M100 143 V50 H135 V115 H185 V50 H220 V143 Z"/><text x="117" y="72" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">N</text><text x="203" y="72" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">S</text><g stroke-width="1.1"><line x1="137" y1="62" x2="183" y2="62"/><line x1="137" y1="80" x2="183" y2="80"/><line x1="137" y1="98" x2="183" y2="98"/></g><circle cx="160" cy="80" r="7" fill="currentColor" stroke="none"/><line x1="160" y1="72" x2="160" y2="25" stroke-dasharray="4 3"/><line x1="130" y1="25" x2="190" y2="25" stroke-width="2.5"/><g fill="currentColor" stroke="none"><path d="M181 62 l-8 -3.500 v7 z"/><path d="M181 98 l-8 -3.500 v7 z"/><text x="160" y="17" font-size="12" text-anchor="middle">giá giữ dây cố định</text><text x="266" y="84" font-size="12" text-anchor="middle">dây dẫn</text><text x="266" y="100" font-size="12" text-anchor="middle">(nhìn từ đầu dây)</text><text x="290" y="175" font-size="12" text-anchor="middle">cân</text></g><line x1="232" y1="80" x2="170" y2="80" stroke-width="1" stroke-dasharray="2 3"/></svg>`,
      caption: r`Cân dòng điện: nam châm chữ U đặt trên cân điện tử, đoạn dây dẫn (vuông góc với trang giấy) được giữ cố định trong khe từ. Số chỉ của cân thay đổi khi có dòng điện chạy qua dây.`,
    },
    {
      type: "list",
      items: [
        r`Đọc số chỉ $m_1$ của cân khi chưa có dòng điện, và $m_2$ khi có dòng điện $I$.`,
        r`Lực từ: $F = |m_2 - m_1| \cdot g$ (đổi khối lượng ra kg).`,
        r`Cảm ứng từ trong khe: $B = \dfrac{F}{IL}$, với $L$ là chiều dài đoạn dây nằm trong từ trường.`,
        r`Lặp lại với vài giá trị $I$ khác nhau rồi lấy trung bình để giảm sai số.`,
      ],
    },
    {
      type: "example",
      q: r`Trong thí nghiệm cân dòng điện, đoạn dây nằm trong từ trường dài $5\ \mathrm{cm}$ và vuông góc với đường sức. Khi chưa có dòng điện cân chỉ $210{,}0\ \mathrm{g}$. Khi dòng điện trong dây là $3\ \mathrm{A}$ cân chỉ $211{,}5\ \mathrm{g}$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Tính cảm ứng từ trong khe nam châm.`,
      steps: [
        r`Số chỉ cân thay đổi: $\Delta m = 211{,}5 - 210{,}0 = 1{,}5\ \mathrm{g} = 1{,}5 \cdot 10^{-3}\ \mathrm{kg}$.`,
        r`Lực từ: $F = \Delta m \cdot g = 1{,}5 \cdot 10^{-3} \cdot 9{,}8 = 0{,}0147\ \mathrm{N}$.`,
        r`Đổi $L = 5\ \mathrm{cm} = 0{,}05\ \mathrm{m}$.`,
        r`Dây vuông góc với đường sức nên $B = \dfrac{F}{IL} = \dfrac{0{,}0147}{3 \cdot 0{,}05}$.`,
        r`Kết quả: $B = 0{,}098\ \mathrm{T}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Cảm ứng từ $B$ đo độ mạnh của từ trường, đơn vị tesla, $1\ \mathrm{T} = 1\ \mathrm{N/(A \cdot m)}$. Lực từ lên đoạn dây mang dòng điện: $F = BIL\sin\alpha$, với $\alpha$ là góc giữa dòng điện và $\vec{B}$. Lực từ vuông góc với cả dây và đường sức, chiều tìm bằng quy tắc bàn tay trái. Cân dòng điện đo $B$ qua độ thay đổi số chỉ của cân: $B = \dfrac{\Delta m \cdot g}{IL}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên đổi $\mathrm{cm}$ sang $\mathrm{m}$, $\mathrm{g}$ sang $\mathrm{kg}$, $\mathrm{mA}$ sang $\mathrm{A}$.`,
        r`Lỗi hay gặp: lấy $\alpha$ là góc giữa dây và pháp tuyến hay một góc nào khác. $\alpha$ là góc giữa chiều dòng điện và đường sức từ.`,
        r`Lỗi hay gặp: dùng nhầm tay. Tay phải (nắm) để tìm chiều đường sức của dòng điện. Tay trái (xoè) để tìm chiều lực từ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một đoạn dây dẫn nằm ngang mang dòng điện chạy từ tây sang đông, đặt trong từ trường đều có đường sức thẳng đứng hướng từ trên xuống. Lực từ tác dụng lên đoạn dây hướng về phía nào?`,
      options: [r`Phía nam.`, r`Phía bắc.`, r`Thẳng đứng lên trên.`, r`Phía tây.`],
      answer: 1,
      steps: [
        r`Lực từ vuông góc với cả dây (đông tây) và đường sức (thẳng đứng), nên lực nằm theo phương bắc nam.`,
        r`Đặt bàn tay trái: lòng bàn tay ngửa lên trời để đường sức đi từ trên xuống đâm vào lòng bàn tay.`,
        r`Xoay bàn tay để bốn ngón chỉ về phía đông (chiều dòng điện).`,
        r`Ngón cái choãi ra chỉ về phía bắc. Lực từ hướng về phía bắc.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một đoạn dây dẫn dài $25\ \mathrm{cm}$ mang dòng điện $6\ \mathrm{A}$ đặt vuông góc với đường sức của từ trường đều có $B = 0{,}04\ \mathrm{T}$. Độ lớn lực từ tác dụng lên đoạn dây là`,
      options: [r`$6\ \mathrm{N}$.`, r`$0{,}6\ \mathrm{N}$.`, r`$0{,}06\ \mathrm{N}$.`, r`$0{,}03\ \mathrm{N}$.`],
      answer: 2,
      steps: [
        r`Đổi $L = 25\ \mathrm{cm} = 0{,}25\ \mathrm{m}$.`,
        r`Dây vuông góc với đường sức: $\alpha = 90^\circ$, $\sin\alpha = 1$.`,
        r`$F = BIL = 0{,}04 \cdot 6 \cdot 0{,}25 = 0{,}06\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong thí nghiệm cân dòng điện, một nam châm chữ U đặt trên cân điện tử. Một đoạn dây dẫn nằm ngang được giữ cố định trong khe nam châm, vuông góc với đường sức; phần dây nằm trong từ trường dài $4\ \mathrm{cm}$. Khi chưa có dòng điện, cân chỉ $152{,}40\ \mathrm{g}$. Khi cho dòng điện $2{,}5\ \mathrm{A}$ chạy qua dây, cân chỉ $153{,}20\ \mathrm{g}$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$.`,
      statements: [
        {
          text: r`Lực từ do nam châm tác dụng lên đoạn dây hướng thẳng đứng lên trên.`,
          answer: true,
          explain: r`Số chỉ cân tăng nghĩa là nam châm bị dây đẩy xuống. Theo định luật 3 Newton, nam châm đẩy dây bằng lực ngược chiều, tức là hướng lên.`,
        },
        {
          text: r`Độ lớn lực từ tác dụng lên đoạn dây là $7{,}84 \cdot 10^{-3}\ \mathrm{N}$.`,
          answer: true,
          steps: [
            r`$\Delta m = 153{,}20 - 152{,}40 = 0{,}80\ \mathrm{g} = 8 \cdot 10^{-4}\ \mathrm{kg}$.`,
            r`$F = \Delta m \cdot g = 8 \cdot 10^{-4} \cdot 9{,}8 = 7{,}84 \cdot 10^{-3}\ \mathrm{N}$.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Cảm ứng từ trong khe nam châm có độ lớn khoảng $0{,}78\ \mathrm{T}$.`,
          answer: false,
          steps: [
            r`$L = 4\ \mathrm{cm} = 0{,}04\ \mathrm{m}$.`,
            r`$B = \dfrac{F}{IL} = \dfrac{7{,}84 \cdot 10^{-3}}{2{,}5 \cdot 0{,}04} = 0{,}0784\ \mathrm{T}$.`,
            r`Giá trị $0{,}78\ \mathrm{T}$ là do đổi nhầm $4\ \mathrm{cm} = 0{,}004\ \mathrm{m}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu đổi chiều dòng điện và giữ nguyên cường độ thì cân chỉ $151{,}60\ \mathrm{g}$.`,
          answer: true,
          steps: [
            r`Đổi chiều dòng điện thì lực từ đổi chiều, độ lớn không đổi.`,
            r`Khi đó dây kéo nam châm lên, số chỉ cân giảm $0{,}80\ \mathrm{g}$ so với lúc chưa có dòng điện.`,
            r`Số chỉ: $152{,}40 - 0{,}80 = 151{,}60\ \mathrm{g}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một đoạn dây dẫn thẳng dài $0{,}5\ \mathrm{m}$ mang dòng điện $8\ \mathrm{A}$ đặt trong từ trường đều có cảm ứng từ $0{,}2\ \mathrm{T}$. Chiều dòng điện hợp với vectơ cảm ứng từ góc $30^\circ$. Lực từ tác dụng lên đoạn dây có độ lớn bao nhiêu newton?`,
      answer: "0,4",
      steps: [
        r`$F = BIL\sin\alpha$.`,
        r`$F = 0{,}2 \cdot 8 \cdot 0{,}5 \cdot \sin 30^\circ = 0{,}8 \cdot 0{,}5$.`,
        r`$F = 0{,}4\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một thanh kim loại khối lượng $10\ \mathrm{g}$, dài $20\ \mathrm{cm}$ được treo nằm ngang bằng hai sợi dây dẫn mảnh, nhẹ trong từ trường đều $B = 0{,}25\ \mathrm{T}$. Đường sức từ nằm ngang và vuông góc với thanh. Cho dòng điện chạy qua thanh theo chiều sao cho lực từ hướng lên. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Cường độ dòng điện bằng bao nhiêu ampe thì lực căng của hai dây treo bằng 0? (Làm tròn đến hàng phần trăm.)`,
      answer: "1,96",
      steps: [
        r`Lực căng bằng 0 khi lực từ cân bằng với trọng lực: $BIL = mg$.`,
        r`Đổi đơn vị: $m = 0{,}01\ \mathrm{kg}$, $L = 0{,}2\ \mathrm{m}$.`,
        r`$I = \dfrac{mg}{BL} = \dfrac{0{,}01 \cdot 9{,}8}{0{,}25 \cdot 0{,}2} = \dfrac{0{,}098}{0{,}05}$.`,
        r`$I = 1{,}96\ \mathrm{A}$.`,
      ],
    },
  ],
};

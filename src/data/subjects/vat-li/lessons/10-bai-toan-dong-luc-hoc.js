// Vật lí 10, chương 3: Cách giải các bài toán động lực học (mặt phẳng nghiêng, hệ vật).
const r = String.raw;

export default {
  title: "Cách giải các bài toán động lực học",
  goals: [
    r`Giải được bài toán động lực học theo năm bước: chọn vật, vẽ lực, chọn trục, viết định luật 2 Newton, chiếu và giải.`,
    r`Giải được bài toán vật trên mặt phẳng nghiêng, có và không có ma sát.`,
    r`Giải được bài toán hệ hai vật nối với nhau bằng dây: tìm gia tốc và lực căng dây.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Em đã có đủ "đồ nghề": ba định luật Newton, trọng lực, lực căng, lực ma sát. Nhưng gặp một bài có mặt phẳng nghiêng, ròng rọc, hai vật nối dây, nhiều bạn vẫn lúng túng không biết bắt đầu từ đâu. Bài này cho em một quy trình cố định. Làm đúng từng bước, bài nào cũng gỡ được.`,
    },
    { type: "heading", text: "Năm bước giải bài toán động lực học" },
    {
      type: "list",
      items: [
        r`Bước 1: chọn vật (hoặc từng vật) cần khảo sát.`,
        r`Bước 2: vẽ hình, biểu diễn tất cả các lực tác dụng lên vật: trọng lực, phản lực $N$, lực căng $T$, ma sát, lực kéo...`,
        r`Bước 3: chọn hệ trục toạ độ: thường trục $Ox$ theo hướng chuyển động, trục $Oy$ vuông góc với nó.`,
        r`Bước 4: viết định luật 2 Newton dạng vectơ: $\vec{P} + \vec{N} + \vec{F}_{\text{ms}} + \dots = m\vec{a}$.`,
        r`Bước 5: chiếu phương trình lên $Ox$ (có gia tốc) và $Oy$ (thường cân bằng), rồi giải ra đại lượng cần tìm.`,
      ],
    },
    {
      type: "text",
      text: r`Khi đã có gia tốc, dùng các công thức chuyển động biến đổi đều để tìm vận tốc, quãng đường, thời gian. Và ngược lại: nếu đề cho dữ kiện về chuyển động, tìm gia tốc trước rồi suy ra lực.`,
    },
    { type: "heading", text: "Vật trên mặt phẳng nghiêng" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M30 170 H290 V20 Z"/><path d="M70 170 A40 40 0 0 0 64.6 150" stroke-width="1.2"/><polygon points="144.3,104 175.5,86 157.5,54.8 126.3,72.8"/><line x1="150.9" y1="79.4" x2="150.9" y2="134.4"/><line x1="150.9" y1="79.4" x2="128.4" y2="40.4"/><line x1="150.9" y1="79.4" x2="185.5" y2="59.4" stroke="#38b6ff" stroke-width="2.4"/><path d="M194.2 54.4 L187.8 63.3 L183.3 55.5 z" fill="#38b6ff" stroke="none"/><g fill="currentColor" stroke="none"><path d="M150.9 144.4 L146.4 134.4 L155.4 134.4 z"/><path d="M123.4 31.8 L132.3 38.2 L124.5 42.7 z"/><text x="160" y="146" font-size="15">P</text><text x="108" y="38" font-size="15">N</text><text x="196" y="48" font-size="15">F<tspan font-size="11" dy="4">ms</tspan></text><text x="76" y="164" font-size="13">α</text></g></svg>`,
      caption: r`Vật trượt xuống mặt phẳng nghiêng góc α: trọng lực P, phản lực N vuông góc với mặt nghiêng, ma sát Fms hướng lên dọc mặt nghiêng (ngược chiều trượt).`,
    },
    {
      type: "text",
      text: r`Chọn $Ox$ dọc theo mặt nghiêng, hướng xuống (chiều trượt), $Oy$ vuông góc với mặt nghiêng. Phân tích trọng lực: thành phần $P\sin\alpha$ kéo vật trượt xuống dọc mặt nghiêng, thành phần $P\cos\alpha$ ép vật vào mặt nghiêng.`,
    },
    {
      type: "key",
      title: "Vật trượt xuống mặt phẳng nghiêng",
      text: r`Trục $Oy$: $N = mg\cos\alpha$, nên $F_{\text{ms}} = \mu mg\cos\alpha$. Trục $Ox$: $mg\sin\alpha - \mu mg\cos\alpha = ma$, suy ra $a = g(\sin\alpha - \mu\cos\alpha)$. Không có ma sát: $a = g\sin\alpha$.`,
    },
    {
      type: "example",
      q: r`Một vật được thả không vận tốc đầu từ đỉnh một mặt phẳng nghiêng dài $5\ \mathrm{m}$, nghiêng góc $30^\circ$ so với phương ngang. Hệ số ma sát trượt là $0{,}2$. Lấy $g = 10\ \mathrm{m/s^2}$. Tính gia tốc của vật và tốc độ của vật ở chân mặt nghiêng (làm tròn đến hàng phần trăm).`,
      steps: [
        r`Các lực: $\vec{P}$, $\vec{N}$, $\vec{F}_{\text{ms}}$. Chọn $Ox$ dọc mặt nghiêng hướng xuống, $Oy$ vuông góc mặt nghiêng.`,
        r`Chiếu lên $Oy$: $N = mg\cos 30^\circ$, nên $F_{\text{ms}} = \mu mg\cos 30^\circ$.`,
        r`Chiếu lên $Ox$: $a = g(\sin 30^\circ - \mu\cos 30^\circ) = 10 \cdot (0{,}5 - 0{,}2 \cdot 0{,}866)$.`,
        r`$a \approx 3{,}27\ \mathrm{m/s^2}$.`,
        r`Tốc độ ở chân dốc: $v = \sqrt{2as} = \sqrt{2 \cdot 3{,}268 \cdot 5} \approx 5{,}72\ \mathrm{m/s}$.`,
      ],
    },
    { type: "heading", text: "Hệ vật nối với nhau bằng dây" },
    {
      type: "text",
      text: r`Khi hai vật nối với nhau bằng một sợi dây nhẹ, không dãn, chúng chuyển động cùng nhau với cùng độ lớn gia tốc. Dây vắt qua ròng rọc nhẹ thì lực căng ở hai đầu dây bằng nhau. Ta viết định luật 2 Newton cho từng vật, rồi giải hệ phương trình. Mẹo: cộng các phương trình lại thì lực căng triệt tiêu, tìm ngay được $a$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="80" x2="226" y2="80"/><line x1="40" y1="80" x2="40" y2="180"/><line x1="210" y1="80" x2="210" y2="180"/><line x1="222" y1="80" x2="230" y2="75"/><circle cx="230" cy="75" r="10"/><rect x="100" y="50" width="50" height="30"/><line x1="150" y1="65" x2="230" y2="65"/><line x1="240" y1="75" x2="240" y2="130"/><rect x="225" y="130" width="30" height="30"/><line x1="105" y1="36" x2="140" y2="36" stroke="#38b6ff" stroke-width="2.2"/><line x1="272" y1="132" x2="272" y2="160" stroke="#38b6ff" stroke-width="2.2"/><g fill="#38b6ff" stroke="none"><path d="M150 36 l-10 -4.5 v9 z"/><path d="M272 170 l-4.5 -10 h9 z"/></g><g fill="currentColor" stroke="none"><text x="125" y="71" font-size="14" text-anchor="middle">m₁</text><text x="240" y="150" font-size="13" text-anchor="middle">m₂</text><text x="122" y="28" font-size="14" text-anchor="middle">a</text><text x="284" y="152" font-size="14">a</text></g></svg>`,
      caption: r`Vật m₁ trên mặt bàn nằm ngang nối với vật m₂ treo bằng dây vắt qua ròng rọc ở mép bàn. Hai vật có cùng độ lớn gia tốc a.`,
    },
    {
      type: "example",
      q: r`Trong hệ như hình trên, $m_1 = 4\ \mathrm{kg}$, $m_2 = 1\ \mathrm{kg}$. Hệ số ma sát trượt giữa $m_1$ và mặt bàn là $0{,}1$. Dây và ròng rọc nhẹ, dây không dãn, bỏ qua ma sát ở ròng rọc. Thả cho hệ chuyển động, $m_1$ trượt trên bàn. Lấy $g = 10\ \mathrm{m/s^2}$. Tính gia tốc của hệ và lực căng dây.`,
      steps: [
        r`Vật $m_1$ (chiều dương sang phải): $T - \mu m_1 g = m_1 a$.`,
        r`Vật $m_2$ (chiều dương hướng xuống): $m_2 g - T = m_2 a$.`,
        r`Cộng hai phương trình: $m_2 g - \mu m_1 g = (m_1 + m_2)a$, nên $a = \dfrac{1 \cdot 10 - 0{,}1 \cdot 4 \cdot 10}{4 + 1} = \dfrac{6}{5}$.`,
        r`$a = 1{,}2\ \mathrm{m/s^2}$.`,
        r`Lực căng: $T = m_2(g - a) = 1 \cdot (10 - 1{,}2) = 8{,}8\ \mathrm{N}$. Kiểm tra với $m_1$: $8{,}8 - 4 = 4{,}8 = 4 \cdot 1{,}2$, đúng.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Năm bước: chọn vật, vẽ lực, chọn trục, viết $\sum\vec{F} = m\vec{a}$, chiếu và giải. Mặt phẳng nghiêng: $N = mg\cos\alpha$, thành phần kéo xuống dốc $mg\sin\alpha$; trượt xuống có ma sát: $a = g(\sin\alpha - \mu\cos\alpha)$. Hệ vật nối dây: viết phương trình cho từng vật, cộng lại để tìm $a$, rồi thay vào một phương trình để tìm $T$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: trên mặt phẳng nghiêng vẫn lấy $N = mg$. Đúng phải là $N = mg\cos\alpha$.`,
        r`Lỗi hay gặp: vẽ ma sát cùng chiều chuyển động, hoặc vẫn để ma sát hướng lên dốc khi vật được kéo đi lên. Ma sát luôn ngược chiều chuyển động.`,
        r`Lỗi hay gặp: với vật treo đang tăng tốc, lấy $T = m_2 g$. Vật treo có gia tốc nên $T = m_2(g - a)$, nhỏ hơn $m_2 g$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một vật trượt không ma sát trên mặt phẳng nghiêng góc $30^\circ$ so với phương ngang. Lấy $g = 10\ \mathrm{m/s^2}$. Gia tốc của vật là`,
      options: [r`$10\ \mathrm{m/s^2}$.`, r`$5\ \mathrm{m/s^2}$.`, r`$8{,}66\ \mathrm{m/s^2}$.`, r`$2{,}5\ \mathrm{m/s^2}$.`],
      answer: 1,
      steps: [
        r`Không ma sát, theo trục dọc mặt nghiêng chỉ còn thành phần $mg\sin\alpha$.`,
        r`$a = g\sin 30^\circ = 10 \cdot 0{,}5 = 5\ \mathrm{m/s^2}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hai vật $m_1 = 1\ \mathrm{kg}$ và $m_2 = 4\ \mathrm{kg}$ đặt trên mặt bàn nằm ngang nhẵn, nối với nhau bằng một sợi dây nhẹ không dãn. Kéo vật $m_2$ bằng lực $F = 10\ \mathrm{N}$ nằm ngang, hướng ra xa $m_1$. Lực căng của dây nối là`,
      options: [r`$10\ \mathrm{N}$.`, r`$8\ \mathrm{N}$.`, r`$2\ \mathrm{N}$.`, r`$5\ \mathrm{N}$.`],
      answer: 2,
      steps: [
        r`Cả hệ có cùng gia tốc: $a = \dfrac{F}{m_1 + m_2} = \dfrac{10}{1 + 4} = 2\ \mathrm{m/s^2}$.`,
        r`Vật $m_1$ chỉ được dây kéo: $T = m_1 a = 1 \cdot 2$.`,
        r`$T = 2\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một thùng hàng $10\ \mathrm{kg}$ được kéo lên dọc một mặt phẳng nghiêng góc $30^\circ$ so với phương ngang, bằng lực $F$ song song với mặt nghiêng. Hệ số ma sát trượt là $0{,}1$. Lấy $g = 10\ \mathrm{m/s^2}$.`,
      statements: [
        { text: r`Thành phần của trọng lực song song với mặt nghiêng có độ lớn $50\ \mathrm{N}$.`, answer: true, steps: [r`$mg\sin 30^\circ = 10 \cdot 10 \cdot 0{,}5 = 50\ \mathrm{N}$. Phát biểu đúng.`] },
        {
          text: r`Phản lực của mặt nghiêng tác dụng lên thùng có độ lớn $100\ \mathrm{N}$.`,
          answer: false,
          steps: [r`Theo phương vuông góc mặt nghiêng: $N = mg\cos 30^\circ = 100 \cdot 0{,}866$.`, r`$N \approx 86{,}6\ \mathrm{N}$, không phải $100\ \mathrm{N}$. Phát biểu sai.`],
        },
        { text: r`Lực ma sát trượt tác dụng lên thùng có độ lớn khoảng $8{,}66\ \mathrm{N}$.`, answer: true, steps: [r`$F_{\text{ms}} = \mu N = 0{,}1 \cdot 86{,}6 \approx 8{,}66\ \mathrm{N}$. Phát biểu đúng.`] },
        {
          text: r`Để thùng đi lên thẳng đều, lực kéo phải có độ lớn khoảng $41{,}3\ \mathrm{N}$.`,
          answer: false,
          steps: [
            r`Thùng đi lên nên ma sát hướng xuống dốc, cùng chiều với $mg\sin\alpha$.`,
            r`Đi thẳng đều: $F = mg\sin 30^\circ + F_{\text{ms}} = 50 + 8{,}66 \approx 58{,}7\ \mathrm{N}$.`,
            r`$41{,}3\ \mathrm{N}$ là kết quả khi vẽ ma sát sai chiều. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một vật được thả không vận tốc đầu từ đỉnh một mặt phẳng nghiêng dài $2\ \mathrm{m}$, nghiêng góc $30^\circ$ so với phương ngang. Hệ số ma sát trượt là $0{,}1$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Tốc độ của vật ở chân mặt nghiêng bằng bao nhiêu m/s (làm tròn đến hàng phần trăm)?`,
      answer: "4,03",
      steps: [
        r`$a = g(\sin 30^\circ - \mu\cos 30^\circ) = 9{,}8 \cdot (0{,}5 - 0{,}1 \cdot 0{,}866)$.`,
        r`$a \approx 9{,}8 \cdot 0{,}4134 \approx 4{,}051\ \mathrm{m/s^2}$.`,
        r`$v = \sqrt{2as} = \sqrt{2 \cdot 4{,}051 \cdot 2} \approx \sqrt{16{,}21}$.`,
        r`$v \approx 4{,}03\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật $m_1 = 3\ \mathrm{kg}$ đặt trên mặt bàn nằm ngang nhẵn, nối bằng dây nhẹ không dãn vắt qua ròng rọc nhẹ ở mép bàn với vật $m_2 = 2\ \mathrm{kg}$ treo thẳng đứng. Bỏ qua mọi ma sát, lấy $g = 10\ \mathrm{m/s^2}$. Lực căng dây bằng bao nhiêu niutơn (ghi số nguyên)?`,
      answer: "12",
      steps: [
        r`Vật $m_1$: $T = m_1 a$. Vật $m_2$: $m_2 g - T = m_2 a$.`,
        r`Cộng lại: $a = \dfrac{m_2 g}{m_1 + m_2} = \dfrac{2 \cdot 10}{3 + 2} = 4\ \mathrm{m/s^2}$.`,
        r`$T = m_1 a = 3 \cdot 4 = 12\ \mathrm{N}$ (nhỏ hơn trọng lượng $20\ \mathrm{N}$ của $m_2$).`,
      ],
    },
  ],
};

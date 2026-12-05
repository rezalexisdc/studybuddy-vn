// Vật lí 10, chương 2: Chuyển động ném.
const r = String.raw;

export default {
  title: "Chuyển động ném",
  goals: [
    r`Phân tích được chuyển động ném thành hai chuyển động thành phần: theo phương ngang (thẳng đều) và theo phương thẳng đứng (biến đổi đều với gia tốc $g$).`,
    r`Tính được thời gian rơi, tầm xa và vận tốc khi chạm đất của vật ném ngang.`,
    r`Tính được thời gian bay, độ cao cực đại và tầm xa của vật ném xiên từ mặt đất.`,
    r`Giải thích được vì sao ném xiên góc $45^\circ$ thì tầm xa lớn nhất.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Cầu thủ sút bóng bổng, vận động viên ném tạ, vòi nước phun lên trời: đường đi của chúng đều cong thành hình parabol. Bí quyết để tính những chuyển động này là tách chúng làm hai: một chuyển động theo phương ngang và một chuyển động theo phương thẳng đứng. Trong bài này ta bỏ qua sức cản của không khí.`,
    },
    { type: "heading", text: "Ý tưởng chính: tách thành hai chuyển động" },
    {
      type: "key",
      title: "Hai chuyển động thành phần",
      text: r`Sau khi rời tay, vật chỉ chịu trọng lực, hướng thẳng đứng xuống. Theo phương ngang: không có lực, vật chuyển động thẳng đều, $v_x$ không đổi. Theo phương thẳng đứng: vật chuyển động biến đổi đều với gia tốc $g$ hướng xuống. Hai chuyển động xảy ra đồng thời và độc lập với nhau.`,
    },
    { type: "heading", text: "Ném ngang" },
    {
      type: "text",
      text: r`Vật được ném từ độ cao $h$ với vận tốc $v_0$ theo phương ngang. Chọn gốc O tại điểm ném, trục $Ox$ nằm ngang theo hướng ném, trục $Oy$ thẳng đứng hướng xuống. Theo phương ngang: $x = v_0t$. Theo phương thẳng đứng, vật rơi tự do: $y = \dfrac{1}{2}gt^2$, $v_y = gt$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="10" y1="40" x2="40" y2="40"/><line x1="40" y1="40" x2="40" y2="160"/><line x1="10" y1="160" x2="310" y2="160"/><path d="M40 40 Q130 40 220 160" stroke="#38b6ff" stroke-width="2.4"/><line x1="40" y1="40" x2="92" y2="40" stroke-width="2"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="176" x2="220" y2="176"/><line x1="220" y1="160" x2="220" y2="180"/><line x1="26" y1="40" x2="26" y2="160"/></g><circle cx="40" cy="40" r="5" fill="currentColor"/><g fill="currentColor" stroke="none"><path d="M100 40 l-10 -4.500 v9 z"/><text x="72" y="32" font-size="13">v₀</text><text x="20" y="104" font-size="13" text-anchor="end">h</text><text x="130" y="192" font-size="13" text-anchor="middle">L</text><text x="160" y="80" font-size="12">quỹ đạo parabol</text></g></svg>`,
      caption: r`Vật ném ngang từ độ cao h: quỹ đạo là một nhánh parabol, chạm đất cách chân điểm ném một đoạn L (tầm xa). Hình vẽ theo đúng tỉ lệ của ví dụ bên dưới: h = 20 m, L = 30 m.`,
    },
    {
      type: "key",
      title: "Công thức ném ngang",
      text: r`Thời gian rơi: $t = \sqrt{\dfrac{2h}{g}}$, chỉ phụ thuộc độ cao, bằng thời gian rơi tự do từ cùng độ cao. Tầm xa: $L = v_0t = v_0\sqrt{\dfrac{2h}{g}}$. Vận tốc khi chạm đất: $v = \sqrt{v_0^2 + (gt)^2} = \sqrt{v_0^2 + 2gh}$.`,
    },
    {
      type: "example",
      q: r`Từ độ cao $20\ \mathrm{m}$, một hòn bi được ném theo phương ngang với vận tốc $15\ \mathrm{m/s}$. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua sức cản không khí. Tính thời gian bay, tầm xa và vận tốc của hòn bi khi chạm đất.`,
      steps: [
        r`Thời gian bay: $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2 \cdot 20}{10}} = \sqrt{4} = 2\ \mathrm{s}$.`,
        r`Tầm xa: $L = v_0t = 15 \cdot 2 = 30\ \mathrm{m}$.`,
        r`Lúc chạm đất: $v_x = v_0 = 15\ \mathrm{m/s}$; $v_y = gt = 10 \cdot 2 = 20\ \mathrm{m/s}$.`,
        r`$v = \sqrt{v_x^2 + v_y^2} = \sqrt{15^2 + 20^2} = \sqrt{625}$.`,
        r`Bay $2\ \mathrm{s}$, tầm xa $30\ \mathrm{m}$, chạm đất với vận tốc $25\ \mathrm{m/s}$.`,
      ],
    },
    { type: "heading", text: "Ném xiên" },
    {
      type: "text",
      text: r`Vật được ném từ mặt đất với vận tốc $v_0$ hợp với phương ngang góc $\alpha$. Chọn trục $Ox$ nằm ngang, trục $Oy$ thẳng đứng hướng lên. Phân tích vận tốc đầu: $v_{0x} = v_0\cos\alpha$, $v_{0y} = v_0\sin\alpha$. Theo phương ngang: $x = v_0\cos\alpha \cdot t$. Theo phương thẳng đứng, vật như được ném lên: $v_y = v_0\sin\alpha - gt$, $y = v_0\sin\alpha \cdot t - \dfrac{1}{2}gt^2$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="10" y1="170" x2="310" y2="170"/><path d="M40 170 Q160 50 280 170" stroke="#38b6ff" stroke-width="2.4"/><line x1="40" y1="170" x2="82" y2="128" stroke-width="2"/><path d="M68 170 a28 28 0 0 0 -8.200 -19.800" stroke-width="1.2"/><line x1="160" y1="110" x2="200" y2="110" stroke-width="2"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="160" y1="110" x2="160" y2="170"/><line x1="40" y1="186" x2="280" y2="186"/><line x1="280" y1="170" x2="280" y2="190"/><line x1="40" y1="170" x2="40" y2="190"/></g><g fill="currentColor" stroke="none"><path d="M88 122 l-3.200 9.500 l-6.300 -6.300 z"/><path d="M208 110 l-10 -4.500 v9 z"/><text x="62" y="124" font-size="13" text-anchor="end">v₀</text><text x="76" y="164" font-size="12">α</text><text x="166" y="146" font-size="13">H</text><text x="204" y="100" font-size="12">chỉ còn vₓ</text><text x="160" y="198" font-size="13" text-anchor="middle">L</text></g></svg>`,
      caption: r`Ném xiên từ mặt đất: vật lên tới độ cao cực đại H rồi rơi xuống, chạm đất cách điểm ném một đoạn L. Ở điểm cao nhất, vận tốc nằm ngang và bằng vₓ = v₀cos α, không bằng 0.`,
    },
    {
      type: "key",
      title: "Công thức ném xiên từ mặt đất",
      text: r`Vật lên tới điểm cao nhất khi $v_y = 0$, sau thời gian $t_1 = \dfrac{v_0\sin\alpha}{g}$. Độ cao cực đại: $H = \dfrac{v_0^2\sin^2\alpha}{2g}$. Thời gian bay (lên và xuống bằng nhau): $T = \dfrac{2v_0\sin\alpha}{g}$. Tầm xa: $L = v_0\cos\alpha \cdot T = \dfrac{v_0^2\sin 2\alpha}{g}$. Với cùng $v_0$, tầm xa lớn nhất khi $\sin 2\alpha = 1$, tức là $\alpha = 45^\circ$.`,
    },
    {
      type: "example",
      q: r`Một quả bóng được đá từ mặt đất với vận tốc $20\ \mathrm{m/s}$ hợp với phương ngang góc $30^\circ$. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua sức cản không khí. Tính thời gian bay, độ cao cực đại và tầm xa của quả bóng.`,
      steps: [
        r`$v_{0x} = 20\cos 30^\circ = 10\sqrt{3} \approx 17{,}3\ \mathrm{m/s}$; $v_{0y} = 20\sin 30^\circ = 10\ \mathrm{m/s}$.`,
        r`Thời gian bay: $T = \dfrac{2v_{0y}}{g} = \dfrac{2 \cdot 10}{10} = 2\ \mathrm{s}$.`,
        r`Độ cao cực đại: $H = \dfrac{v_{0y}^2}{2g} = \dfrac{10^2}{2 \cdot 10} = 5\ \mathrm{m}$.`,
        r`Tầm xa: $L = v_{0x} \cdot T = 10\sqrt{3} \cdot 2 = 20\sqrt{3} \approx 34{,}6\ \mathrm{m}$.`,
        r`Bóng bay $2\ \mathrm{s}$, lên cao nhất $5\ \mathrm{m}$, rơi cách điểm đá khoảng $34{,}6\ \mathrm{m}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Tách chuyển động ném thành hai phần: phương ngang thẳng đều, phương thẳng đứng biến đổi đều với gia tốc $g$. Ném ngang: $t = \sqrt{\dfrac{2h}{g}}$, $L = v_0t$. Ném xiên từ mặt đất: $T = \dfrac{2v_0\sin\alpha}{g}$, $H = \dfrac{v_0^2\sin^2\alpha}{2g}$, $L = \dfrac{v_0^2\sin 2\alpha}{g}$, lớn nhất khi $\alpha = 45^\circ$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ vật ném ngang nhanh hơn thì rơi lâu hơn. Thời gian rơi chỉ phụ thuộc độ cao $h$, không phụ thuộc $v_0$.`,
        r`Lỗi hay gặp: cho rằng ở điểm cao nhất vận tốc bằng 0. Chỉ $v_y = 0$; vật vẫn bay ngang với $v_x = v_0\cos\alpha$.`,
        r`Lỗi hay gặp: nhầm $\sin$ với $\cos$. Thành phần ngang dùng $\cos\alpha$, thành phần thẳng đứng dùng $\sin\alpha$ ($\alpha$ đo từ phương ngang).`,
        r`Lỗi hay gặp: dùng công thức $T$, $H$, $L$ của ném xiên khi điểm ném và điểm rơi không cùng độ cao. Các công thức đó chỉ đúng khi vật được ném từ mặt đất và rơi xuống mặt đất.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bỏ qua sức cản không khí, thời gian rơi của một vật được ném ngang từ độ cao $h$ phụ thuộc vào`,
      options: [r`vận tốc ném $v_0$.`, r`khối lượng của vật.`, r`cả $v_0$ và $h$.`, r`chỉ độ cao $h$ (và $g$).`],
      answer: 3,
      explain: r`Theo phương thẳng đứng, vật ném ngang rơi tự do: $t = \sqrt{\dfrac{2h}{g}}$. Vận tốc ném theo phương ngang không ảnh hưởng đến chuyển động theo phương thẳng đứng, khối lượng cũng không.`,
    },
    {
      kind: "short",
      q: r`Từ độ cao $45\ \mathrm{m}$, một vật được ném theo phương ngang với vận tốc $12\ \mathrm{m/s}$. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua sức cản không khí. Tầm xa của vật bằng bao nhiêu mét?`,
      answer: "36",
      steps: [
        r`Thời gian rơi: $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2 \cdot 45}{10}} = \sqrt{9} = 3\ \mathrm{s}$.`,
        r`Tầm xa: $L = v_0t = 12 \cdot 3$.`,
        r`$L = 36\ \mathrm{m}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một vật được ném xiên từ mặt đất với vận tốc $20\ \mathrm{m/s}$ hợp với phương ngang góc $45^\circ$. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua sức cản không khí.`,
      statements: [
        {
          text: r`Độ cao cực đại vật đạt được là $10\ \mathrm{m}$.`,
          answer: true,
          steps: [r`$\sin^2 45^\circ = \dfrac{1}{2}$.`, r`$H = \dfrac{v_0^2\sin^2\alpha}{2g} = \dfrac{400 \cdot 0{,}5}{20} = 10\ \mathrm{m}$. Phát biểu đúng.`],
        },
        {
          text: r`Tầm xa của vật là $40\ \mathrm{m}$.`,
          answer: true,
          steps: [r`$\sin 2\alpha = \sin 90^\circ = 1$.`, r`$L = \dfrac{v_0^2\sin 2\alpha}{g} = \dfrac{400 \cdot 1}{10} = 40\ \mathrm{m}$. Phát biểu đúng.`],
        },
        {
          text: r`Tại điểm cao nhất của quỹ đạo, vận tốc của vật bằng 0.`,
          answer: false,
          steps: [r`Tại điểm cao nhất chỉ có $v_y = 0$.`, r`Vật vẫn có $v_x = 20\cos 45^\circ = 10\sqrt{2} \approx 14{,}1\ \mathrm{m/s}$. Phát biểu sai.`],
        },
        {
          text: r`Nếu giữ nguyên tốc độ ném và đổi góc ném thành $60^\circ$ thì tầm xa lớn hơn $40\ \mathrm{m}$.`,
          answer: false,
          steps: [
            r`$L = \dfrac{v_0^2\sin 120^\circ}{g} = \dfrac{400 \cdot 0{,}866}{10} \approx 34{,}6\ \mathrm{m}$.`,
            r`$34{,}6\ \mathrm{m} < 40\ \mathrm{m}$: với cùng $v_0$, góc $45^\circ$ cho tầm xa lớn nhất. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Ném xiên một vật từ mặt đất với tốc độ không đổi, bỏ qua sức cản không khí. Để vật rơi xa nhất, góc ném so với phương ngang phải bằng`,
      options: [r`$45^\circ$.`, r`$30^\circ$.`, r`$60^\circ$.`, r`$90^\circ$.`],
      answer: 0,
      explain: r`$L = \dfrac{v_0^2\sin 2\alpha}{g}$ lớn nhất khi $\sin 2\alpha = 1$, tức là $2\alpha = 90^\circ$, $\alpha = 45^\circ$. Hai góc $30^\circ$ và $60^\circ$ cho cùng tầm xa nhưng nhỏ hơn; ném thẳng đứng ($90^\circ$) thì tầm xa bằng 0.`,
    },
    {
      kind: "choice",
      q: r`Một quả bóng được đá từ mặt đất với vận tốc $20\ \mathrm{m/s}$ hợp với phương ngang góc $30^\circ$. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua sức cản không khí. Thời gian quả bóng bay trong không khí là`,
      options: [r`$1\ \mathrm{s}$.`, r`$2\ \mathrm{s}$.`, r`$4\ \mathrm{s}$.`, r`$3{,}46\ \mathrm{s}$.`],
      answer: 1,
      steps: [
        r`Thành phần thẳng đứng: $v_{0y} = 20\sin 30^\circ = 10\ \mathrm{m/s}$.`,
        r`Thời gian lên tới điểm cao nhất: $\dfrac{v_{0y}}{g} = 1\ \mathrm{s}$; thời gian rơi xuống bằng thời gian đi lên.`,
        r`Thời gian bay: $T = \dfrac{2v_0\sin\alpha}{g} = \dfrac{2 \cdot 10}{10} = 2\ \mathrm{s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật được ném theo phương ngang với vận tốc $8\ \mathrm{m/s}$ từ độ cao $1{,}8\ \mathrm{m}$. Lấy $g = 10\ \mathrm{m/s^2}$, bỏ qua sức cản không khí. Tốc độ của vật ngay trước khi chạm đất bằng bao nhiêu $\mathrm{m/s}$?`,
      answer: "10",
      steps: [
        r`Thời gian rơi: $t = \sqrt{\dfrac{2 \cdot 1{,}8}{10}} = \sqrt{0{,}36} = 0{,}6\ \mathrm{s}$.`,
        r`Lúc chạm đất: $v_x = 8\ \mathrm{m/s}$; $v_y = gt = 10 \cdot 0{,}6 = 6\ \mathrm{m/s}$.`,
        r`$v = \sqrt{8^2 + 6^2} = \sqrt{100} = 10\ \mathrm{m/s}$.`,
      ],
    },
  ],
};

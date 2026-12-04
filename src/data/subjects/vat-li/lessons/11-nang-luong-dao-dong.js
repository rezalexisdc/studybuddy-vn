// Vật lí 11, chương 1: Động năng, thế năng và cơ năng trong dao động điều hoà.
const r = String.raw;

export default {
  title: "Động năng, thế năng và cơ năng trong dao động điều hoà",
  goals: [
    r`Viết được công thức động năng $W_{\text{đ}} = \dfrac{1}{2}mv^2$ và thế năng $W_{\text{t}} = \dfrac{1}{2}m\omega^2x^2$ của vật dao động điều hoà.`,
    r`Nêu được cơ năng $W = \dfrac{1}{2}m\omega^2A^2$ được bảo toàn khi bỏ qua ma sát.`,
    r`Mô tả được sự chuyển hoá qua lại giữa động năng và thế năng trong một chu kì.`,
    r`Tính được động năng, thế năng, tốc độ của vật ở một li độ cho trước.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Kéo quả nặng của con lắc lò xo ra rồi thả, em đã "nạp" cho nó một ít năng lượng. Nếu không có ma sát, năng lượng ấy không mất đi đâu cả, nó chỉ đổi qua lại giữa hai dạng. Bài này theo dõi cuộc trao đổi đó.`,
    },
    { type: "heading", text: "Động năng và thế năng" },
    {
      type: "key",
      title: "Động năng",
      text: r`Động năng của vật khối lượng $m$ (kg) có tốc độ $v$ (m/s): $W_{\text{đ}} = \dfrac{1}{2}mv^2$ (J). Động năng lớn nhất ở vị trí cân bằng và bằng 0 ở hai biên.`,
    },
    {
      type: "key",
      title: "Thế năng",
      text: r`Thế năng của vật dao động điều hoà ở li độ $x$ (m): $W_{\text{t}} = \dfrac{1}{2}m\omega^2x^2$. Với con lắc lò xo, $m\omega^2 = k$ nên $W_{\text{t}} = \dfrac{1}{2}kx^2$ (thế năng đàn hồi). Thế năng bằng 0 ở vị trí cân bằng và lớn nhất ở hai biên.`,
    },
    { type: "heading", text: "Cơ năng được bảo toàn" },
    {
      type: "text",
      text: r`Cộng hai năng lượng lại và dùng $v^2 = \omega^2(A^2 - x^2)$ từ bài trước, phần chứa $x$ triệt tiêu. Tổng không phụ thuộc thời gian.`,
    },
    {
      type: "key",
      title: "Cơ năng",
      text: r`$W = W_{\text{đ}} + W_{\text{t}} = \dfrac{1}{2}m\omega^2A^2 = \dfrac{1}{2}mv_{\max}^2$. Với con lắc lò xo: $W = \dfrac{1}{2}kA^2$. Khi bỏ qua ma sát, cơ năng không đổi và tỉ lệ với bình phương biên độ.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 182" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="30" y1="160" x2="310" y2="160"/><line x1="165" y1="168" x2="165" y2="20"/><line x1="45" y1="40" x2="285" y2="40" stroke-width="1.4" stroke-dasharray="6 4"/><polyline stroke="#38b6ff" stroke-width="2.4" points="45,40 50,49.8 55,59.2 60,68.1 65,76.7 70,84.8 75,92.5 80,99.8 85,106.7 90,113.1 95,119.2 100,124.8 105,130 110,134.8 115,139.2 120,143.1 125,146.7 130,149.8 135,152.5 140,154.8 145,156.7 150,158.1 155,159.2 160,159.8 165,160 170,159.8 175,159.2 180,158.1 185,156.7 190,154.8 195,152.5 200,149.8 205,146.7 210,143.1 215,139.2 220,134.8 225,130 230,124.8 235,119.2 240,113.1 245,106.7 250,99.8 255,92.5 260,84.8 265,76.7 270,68.1 275,59.2 280,49.8 285,40"/><polyline stroke-width="2" points="45,160 50,150.2 55,140.8 60,131.9 65,123.3 70,115.2 75,107.5 80,100.2 85,93.3 90,86.9 95,80.8 100,75.2 105,70 110,65.2 115,60.8 120,56.9 125,53.3 130,50.2 135,47.5 140,45.2 145,43.3 150,41.9 155,40.8 160,40.2 165,40 170,40.2 175,40.8 180,41.9 185,43.3 190,45.2 195,47.5 200,50.2 205,53.3 210,56.9 215,60.8 220,65.2 225,70 230,75.2 235,80.8 240,86.9 245,93.3 250,100.2 255,107.5 260,115.2 265,123.3 270,131.9 275,140.8 280,150.2 285,160"/><g stroke-width="1" stroke-dasharray="3 3"><line x1="80.1" y1="100.0" x2="80.1" y2="160"/><line x1="249.9" y1="100.0" x2="249.9" y2="160"/><line x1="45" y1="40" x2="45" y2="160"/><line x1="285" y1="40" x2="285" y2="160"/></g><g fill="currentColor" stroke="none"><path d="M317 160 l-10 -4.5 v9 z"/><path d="M165 13 l-4.5 10 h9 z"/><text x="45" y="176" font-size="11" text-anchor="middle">−A</text><text x="285" y="176" font-size="11" text-anchor="middle">A</text><text x="159" y="176" font-size="11" text-anchor="end">0</text><text x="80.1" y="176" font-size="11" text-anchor="middle">−A/√2</text><text x="249.9" y="176" font-size="11" text-anchor="middle">A/√2</text><text x="312" y="154" font-size="12" text-anchor="end">x</text><text x="289" y="34" font-size="12" text-anchor="start">W</text><text x="257" y="68" font-size="12" text-anchor="end" fill="#38b6ff">Wt</text><text x="175" y="56" font-size="12" text-anchor="start">Wđ</text></g></svg>`,
      caption: r`Thế năng Wt (parabol đi qua gốc) và động năng Wđ theo li độ x. Tổng của chúng luôn bằng cơ năng W (đường nằm ngang). Tại x = ±A/√2, động năng bằng thế năng và bằng W/2.`,
    },
    {
      type: "text",
      text: r`Trong một chu kì, vật đi qua vị trí cân bằng 2 lần và đến biên 2 lần. Vì vậy động năng và thế năng biến thiên tuần hoàn với chu kì $\dfrac{T}{2}$, tức là tần số $2f$. Khi vật ra biên, động năng chuyển dần thành thế năng; khi vật về vị trí cân bằng, thế năng chuyển dần thành động năng.`,
    },
    {
      type: "example",
      q: r`Một con lắc lò xo gồm lò xo có độ cứng $50\ \mathrm{N/m}$ và vật nặng $0{,}5\ \mathrm{kg}$, dao động với biên độ $4\ \mathrm{cm}$. Bỏ qua ma sát. Tính cơ năng, thế năng và động năng khi vật ở li độ $2\ \mathrm{cm}$, rồi tính tốc độ của vật lúc đó.`,
      steps: [
        r`Đổi $A = 0{,}04\ \mathrm{m}$, $x = 0{,}02\ \mathrm{m}$.`,
        r`Cơ năng: $W = \dfrac{1}{2}kA^2 = \dfrac{1}{2} \cdot 50 \cdot 0{,}04^2 = 0{,}04\ \mathrm{J}$.`,
        r`Thế năng: $W_{\text{t}} = \dfrac{1}{2}kx^2 = \dfrac{1}{2} \cdot 50 \cdot 0{,}02^2 = 0{,}01\ \mathrm{J}$.`,
        r`Động năng: $W_{\text{đ}} = W - W_{\text{t}} = 0{,}04 - 0{,}01 = 0{,}03\ \mathrm{J}$.`,
        r`Tốc độ: $v = \sqrt{\dfrac{2W_{\text{đ}}}{m}} = \sqrt{\dfrac{2 \cdot 0{,}03}{0{,}5}} = \sqrt{0{,}12} \approx 0{,}35\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một vật dao động điều hoà với biên độ $6\ \mathrm{cm}$. Tìm li độ của vật tại những vị trí mà động năng gấp 3 lần thế năng.`,
      steps: [
        r`$W_{\text{đ}} = 3W_{\text{t}}$ nên $W = W_{\text{đ}} + W_{\text{t}} = 4W_{\text{t}}$.`,
        r`$\dfrac{1}{2}m\omega^2A^2 = 4 \cdot \dfrac{1}{2}m\omega^2x^2$, suy ra $x^2 = \dfrac{A^2}{4}$.`,
        r`$x = \pm\dfrac{A}{2} = \pm 3\ \mathrm{cm}$.`,
      ],
    },
    { type: "heading", text: "Con lắc đơn" },
    {
      type: "text",
      text: r`Với con lắc đơn, thế năng là thế năng trọng trường. Chọn mốc thế năng ở vị trí cân bằng, khi dây lệch góc $\alpha$ thì vật ở cao hơn $h = l(1 - \cos\alpha)$, nên $W_{\text{t}} = mgl(1 - \cos\alpha)$. Bỏ qua lực cản, cơ năng của con lắc đơn cũng được bảo toàn.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$W_{\text{đ}} = \dfrac{1}{2}mv^2$, $W_{\text{t}} = \dfrac{1}{2}m\omega^2x^2$ (lò xo: $\dfrac{1}{2}kx^2$). Cơ năng $W = \dfrac{1}{2}m\omega^2A^2 = \dfrac{1}{2}kA^2$ không đổi khi bỏ qua ma sát. Động năng và thế năng biến thiên với tần số $2f$, chu kì $\dfrac{T}{2}$. Tại $x = \pm\dfrac{A}{\sqrt{2}}$ thì $W_{\text{đ}} = W_{\text{t}}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: để $x$, $A$ ở đơn vị cm khi tính năng lượng. Phải đổi ra mét thì kết quả mới ra jun.`,
        r`Lỗi hay gặp: nghĩ động năng biến thiên cùng tần số $f$ với li độ. Động năng và thế năng biến thiên với tần số $2f$.`,
        r`Lỗi hay gặp: nghĩ $W_{\text{đ}} = W_{\text{t}}$ tại $x = \pm\dfrac{A}{2}$. Thực ra tại đó $W_{\text{t}} = \dfrac{W}{4}$; hai năng lượng bằng nhau tại $x = \pm\dfrac{A}{\sqrt{2}}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một vật dao động điều hoà với tần số $f$. Động năng của vật biến thiên tuần hoàn với tần số`,
      options: [r`$\dfrac{f}{2}$.`, r`$f$.`, r`$2f$.`, r`$4f$.`],
      answer: 2,
      explain: r`Trong một chu kì, động năng đạt cực đại 2 lần (khi vật qua vị trí cân bằng) và bằng 0 hai lần (ở hai biên). Vì vậy chu kì của động năng là $\dfrac{T}{2}$, tần số là $2f$.`,
    },
    {
      kind: "choice",
      q: r`Một vật nhỏ khối lượng $100\ \mathrm{g}$ dao động điều hoà với tần số góc $10\ \mathrm{rad/s}$ và biên độ $5\ \mathrm{cm}$. Cơ năng của vật là`,
      options: [r`$1{,}25\ \mathrm{mJ}$.`, r`$25\ \mathrm{mJ}$.`, r`$125\ \mathrm{mJ}$.`, r`$12{,}5\ \mathrm{mJ}$.`],
      answer: 3,
      steps: [
        r`Đổi $m = 0{,}1\ \mathrm{kg}$, $A = 0{,}05\ \mathrm{m}$.`,
        r`$W = \dfrac{1}{2}m\omega^2A^2 = \dfrac{1}{2} \cdot 0{,}1 \cdot 10^2 \cdot 0{,}05^2$.`,
        r`$W = 0{,}0125\ \mathrm{J} = 12{,}5\ \mathrm{mJ}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một con lắc lò xo gồm lò xo có độ cứng $100\ \mathrm{N/m}$ và vật nặng $1\ \mathrm{kg}$, dao động điều hoà với biên độ $10\ \mathrm{cm}$. Bỏ qua ma sát.`,
      statements: [
        { text: r`Cơ năng của con lắc là $0{,}5\ \mathrm{J}$.`, answer: true, explain: r`$W = \dfrac{1}{2}kA^2 = \dfrac{1}{2} \cdot 100 \cdot 0{,}1^2 = 0{,}5\ \mathrm{J}$.` },
        {
          text: r`Tốc độ cực đại của vật là $0{,}5\ \mathrm{m/s}$.`,
          answer: false,
          steps: [r`$\omega = \sqrt{\dfrac{k}{m}} = \sqrt{100} = 10\ \mathrm{rad/s}$.`, r`$v_{\max} = \omega A = 10 \cdot 0{,}1 = 1\ \mathrm{m/s}$, không phải $0{,}5\ \mathrm{m/s}$.`],
        },
        { text: r`Khi vật ở li độ $5\ \mathrm{cm}$, thế năng của con lắc là $0{,}125\ \mathrm{J}$.`, answer: true, explain: r`$W_{\text{t}} = \dfrac{1}{2}kx^2 = \dfrac{1}{2} \cdot 100 \cdot 0{,}05^2 = 0{,}125\ \mathrm{J}$.` },
        { text: r`Khi vật ở li độ $5\ \mathrm{cm}$, động năng của vật là $0{,}25\ \mathrm{J}$.`, answer: false, explain: r`$W_{\text{đ}} = W - W_{\text{t}} = 0{,}5 - 0{,}125 = 0{,}375\ \mathrm{J}$.` },
      ],
    },
    {
      kind: "short",
      q: r`Một con lắc lò xo có độ cứng $40\ \mathrm{N/m}$, vật nặng $100\ \mathrm{g}$. Khi vật ở li độ $3\ \mathrm{cm}$ thì tốc độ của vật là $40\ \mathrm{cm/s}$. Cơ năng của con lắc bằng bao nhiêu mJ?`,
      answer: "26",
      steps: [
        r`Đổi $m = 0{,}1\ \mathrm{kg}$, $x = 0{,}03\ \mathrm{m}$, $v = 0{,}4\ \mathrm{m/s}$.`,
        r`Thế năng: $W_{\text{t}} = \dfrac{1}{2}kx^2 = \dfrac{1}{2} \cdot 40 \cdot 0{,}03^2 = 0{,}018\ \mathrm{J}$.`,
        r`Động năng: $W_{\text{đ}} = \dfrac{1}{2}mv^2 = \dfrac{1}{2} \cdot 0{,}1 \cdot 0{,}4^2 = 0{,}008\ \mathrm{J}$.`,
        r`$W = 0{,}018 + 0{,}008 = 0{,}026\ \mathrm{J} = 26\ \mathrm{mJ}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vật dao động điều hoà với biên độ $9\ \mathrm{cm}$. Ở vị trí có li độ dương mà động năng gấp 8 lần thế năng, li độ của vật bằng bao nhiêu xentimét?`,
      answer: "3",
      steps: [
        r`$W_{\text{đ}} = 8W_{\text{t}}$ nên $W = 9W_{\text{t}}$.`,
        r`$\dfrac{1}{2}m\omega^2A^2 = 9 \cdot \dfrac{1}{2}m\omega^2x^2$, suy ra $x^2 = \dfrac{A^2}{9}$.`,
        r`$x = \dfrac{A}{3} = \dfrac{9}{3} = 3\ \mathrm{cm}$.`,
      ],
    },
  ],
};

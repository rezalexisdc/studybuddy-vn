// Vật lí 11, chương 1: Con lắc lò xo và con lắc đơn.
const r = String.raw;

export default {
  title: "Con lắc lò xo và con lắc đơn",
  goals: [
    r`Mô tả được con lắc lò xo và con lắc đơn, chỉ ra lực kéo về trong mỗi con lắc.`,
    r`Tính được tần số góc, chu kì, tần số của con lắc lò xo: $\omega = \sqrt{\dfrac{k}{m}}$, $T = 2\pi\sqrt{\dfrac{m}{k}}$.`,
    r`Tính được chu kì của con lắc đơn dao động nhỏ: $T = 2\pi\sqrt{\dfrac{l}{g}}$.`,
    r`Nêu được chu kì của mỗi con lắc phụ thuộc và không phụ thuộc vào những đại lượng nào.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Đồng hồ quả lắc cổ đi đúng giờ nhờ một điều kì lạ: dù quả lắc đưa xa hay gần, mỗi lần đưa vẫn mất đúng một khoảng thời gian. Bài này cho em biết chu kì của con lắc phụ thuộc vào gì, và vì sao chỉnh độ dài dây lại chỉnh được đồng hồ.`,
    },
    { type: "heading", text: "Con lắc lò xo" },
    {
      type: "text",
      text: r`Con lắc lò xo gồm một vật nhỏ khối lượng $m$ gắn vào đầu một lò xo có độ cứng $k$, khối lượng không đáng kể. Đầu kia của lò xo cố định. Ta xét con lắc nằm ngang, bỏ qua ma sát.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 160" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="30" x2="20" y2="110"/><g stroke-width="1"><line x1="20" y1="34" x2="12" y2="42"/><line x1="20" y1="46" x2="12" y2="54"/><line x1="20" y1="58" x2="12" y2="66"/><line x1="20" y1="70" x2="12" y2="78"/><line x1="20" y1="82" x2="12" y2="90"/><line x1="20" y1="94" x2="12" y2="102"/></g><polyline points="20,80 40,70 50,90 60,70 70,90 80,70 90,90 100,70 110,90 120,70 130,90 140,80 150,80"/><rect x="150" y="60" width="50" height="40" stroke="#38b6ff" stroke-width="2.2"/><line x1="10" y1="110" x2="320" y2="110"/><line x1="175" y1="128" x2="300" y2="128"/><line x1="175" y1="122" x2="175" y2="134"/><line x1="230" y1="122" x2="230" y2="134"/><line x1="285" y1="122" x2="285" y2="134"/><g fill="currentColor" stroke="none"><text x="175" y="85" font-size="14" text-anchor="middle">m</text><text x="90" y="58" font-size="14" text-anchor="middle">k</text><path d="M310 128 l-10 -4.5 v9 z"/><text x="175" y="148" font-size="12" text-anchor="middle">O</text><text x="230" y="148" font-size="12" text-anchor="middle">x</text><text x="285" y="148" font-size="12" text-anchor="middle">A</text><text x="310" y="148" font-size="12" text-anchor="middle">x</text></g></svg>`,
      caption: r`Con lắc lò xo nằm ngang. Gốc O là vị trí cân bằng, tại đó lò xo không biến dạng. Kéo vật ra đến li độ A rồi thả nhẹ, vật dao động quanh O.`,
    },
    {
      type: "text",
      text: r`Khi vật ở li độ $x$, lò xo tác dụng lên vật lực đàn hồi $F = -kx$. Lực này luôn kéo vật về vị trí cân bằng nên gọi là lực kéo về. Theo định luật II Newton, $ma = -kx$, tức là $a = -\dfrac{k}{m}x$. So với $a = -\omega^2 x$, ta thấy vật dao động điều hoà với $\omega^2 = \dfrac{k}{m}$.`,
    },
    {
      type: "key",
      title: "Con lắc lò xo",
      text: r`Tần số góc $\omega = \sqrt{\dfrac{k}{m}}$, chu kì $T = 2\pi\sqrt{\dfrac{m}{k}}$, tần số $f = \dfrac{1}{2\pi}\sqrt{\dfrac{k}{m}}$. Trong đó $m$ tính bằng kg, $k$ tính bằng N/m. Chu kì chỉ phụ thuộc $m$ và $k$, không phụ thuộc biên độ.`,
    },
    {
      type: "example",
      q: r`Một con lắc lò xo gồm vật nặng $200\ \mathrm{g}$ và lò xo có độ cứng $80\ \mathrm{N/m}$. Tính tần số góc, chu kì và tần số dao động. (Lấy $\pi \approx 3{,}14$.)`,
      steps: [
        r`Đổi $m = 200\ \mathrm{g} = 0{,}2\ \mathrm{kg}$.`,
        r`$\omega = \sqrt{\dfrac{k}{m}} = \sqrt{\dfrac{80}{0{,}2}} = \sqrt{400} = 20\ \mathrm{rad/s}$.`,
        r`$T = \dfrac{2\pi}{\omega} = \dfrac{2 \cdot 3{,}14}{20} \approx 0{,}314\ \mathrm{s}$.`,
        r`$f = \dfrac{1}{T} \approx 3{,}18\ \mathrm{Hz}$.`,
      ],
    },
    { type: "heading", text: "Con lắc đơn" },
    {
      type: "text",
      text: r`Con lắc đơn gồm một vật nhỏ khối lượng $m$ treo vào đầu một sợi dây nhẹ, không dãn, dài $l$. Đầu kia của dây cố định. Ở vị trí cân bằng, dây thẳng đứng.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 188" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="70" y1="25" x2="170" y2="25"/><g stroke-width="1"><line x1="80" y1="25" x2="72" y2="17"/><line x1="92" y1="25" x2="84" y2="17"/><line x1="104" y1="25" x2="96" y2="17"/><line x1="116" y1="25" x2="108" y2="17"/><line x1="128" y1="25" x2="120" y2="17"/><line x1="140" y1="25" x2="132" y2="17"/><line x1="152" y1="25" x2="144" y2="17"/><line x1="164" y1="25" x2="156" y2="17"/></g><line x1="120" y1="25" x2="120" y2="165" stroke-width="1" stroke-dasharray="4 3"/><line x1="120" y1="25" x2="165" y2="136.3"/><path d="M120 65 A40 40 0 0 0 135 62.1" stroke-width="1.2"/><path d="M75 136.3 A120 120 0 0 0 165 136.3" stroke-width="1" stroke-dasharray="4 3"/><circle cx="165" cy="136.3" r="10" stroke="#38b6ff" stroke-width="2.2"/><g fill="currentColor" stroke="none"><text x="128" y="81" font-size="13" text-anchor="start">α</text><text x="152.5" y="80.6" font-size="14" text-anchor="start">l</text><text x="120" y="179" font-size="12" text-anchor="middle">O</text><text x="181" y="140.3" font-size="14" text-anchor="start">m</text><text x="200" y="70" font-size="12" text-anchor="start">Vị trí cân bằng O:</text><text x="200" y="86" font-size="12" text-anchor="start">dây thẳng đứng</text></g></svg>`,
      caption: r`Con lắc đơn: vật nhỏ m treo ở đầu sợi dây dài l. Kéo dây lệch góc α khỏi phương thẳng đứng rồi thả nhẹ, vật đi qua lại trên một cung tròn quanh O.`,
    },
    {
      type: "text",
      text: r`Khi dây lệch góc $\alpha$, thành phần của trọng lực theo phương tiếp tuyến với quỹ đạo kéo vật về vị trí cân bằng. Nếu góc lệch nhỏ (khoảng dưới $10^\circ$), lực kéo về gần đúng tỉ lệ với li độ và con lắc dao động điều hoà với $\omega^2 = \dfrac{g}{l}$.`,
    },
    {
      type: "key",
      title: "Con lắc đơn dao động nhỏ",
      text: r`Tần số góc $\omega = \sqrt{\dfrac{g}{l}}$, chu kì $T = 2\pi\sqrt{\dfrac{l}{g}}$, với $l$ (m) là chiều dài dây và $g$ ($\mathrm{m/s^2}$) là gia tốc rơi tự do. Chu kì không phụ thuộc khối lượng vật và không phụ thuộc biên độ (khi biên độ nhỏ).`,
    },
    {
      type: "example",
      q: r`Một con lắc đơn có dây dài $64\ \mathrm{cm}$ dao động nhỏ tại nơi có $g = \pi^2\ \mathrm{m/s^2}$. Tính chu kì dao động.`,
      steps: [
        r`Đổi $l = 64\ \mathrm{cm} = 0{,}64\ \mathrm{m}$.`,
        r`$T = 2\pi\sqrt{\dfrac{l}{g}} = 2\pi\sqrt{\dfrac{0{,}64}{\pi^2}} = 2\pi \cdot \dfrac{0{,}8}{\pi}$.`,
        r`$T = 1{,}6\ \mathrm{s}$.`,
      ],
    },
    {
      type: "text",
      text: r`Đồng hồ quả lắc chạy chậm nghĩa là chu kì quá lớn. Muốn đồng hồ chạy nhanh lên, ta rút ngắn chiều dài con lắc. Vì $T$ tỉ lệ với $\sqrt{l}$, chiều dài giảm 4 lần thì chu kì giảm 2 lần.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Con lắc lò xo: $T = 2\pi\sqrt{\dfrac{m}{k}}$, vật càng nặng dao động càng chậm, lò xo càng cứng dao động càng nhanh. Con lắc đơn dao động nhỏ: $T = 2\pi\sqrt{\dfrac{l}{g}}$, không phụ thuộc khối lượng. Chu kì của cả hai con lắc không phụ thuộc biên độ.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: để khối lượng ở đơn vị gam. Trong $T = 2\pi\sqrt{\dfrac{m}{k}}$, $m$ phải tính bằng kg.`,
        r`Lỗi hay gặp: nghĩ con lắc đơn nặng hơn thì dao động chậm hơn. Chu kì con lắc đơn không phụ thuộc $m$.`,
        r`Lỗi hay gặp: viết ngược $\sqrt{\dfrac{k}{m}}$ thành $\sqrt{\dfrac{m}{k}}$ khi tính $\omega$. Nhớ: $\omega = \sqrt{\dfrac{k}{m}}$ còn $T = 2\pi\sqrt{\dfrac{m}{k}}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chu kì dao động nhỏ của một con lắc đơn không phụ thuộc vào`,
      options: [r`chiều dài dây treo.`, r`gia tốc rơi tự do tại nơi đặt con lắc.`, r`vị trí địa lí của con lắc trên Trái Đất.`, r`khối lượng của vật nặng.`],
      answer: 3,
      explain: r`$T = 2\pi\sqrt{\dfrac{l}{g}}$ chỉ chứa $l$ và $g$. Vị trí địa lí ảnh hưởng đến $g$ nên cũng ảnh hưởng đến chu kì. Khối lượng vật không có trong công thức.`,
    },
    {
      kind: "choice",
      q: r`Một con lắc lò xo gồm vật nặng $100\ \mathrm{g}$ và lò xo có độ cứng $100\ \mathrm{N/m}$. Lấy $\pi^2 \approx 10$. Chu kì dao động của con lắc là`,
      options: [r`$0{,}1\ \mathrm{s}$.`, r`$0{,}2\ \mathrm{s}$.`, r`$0{,}4\ \mathrm{s}$.`, r`$2\ \mathrm{s}$.`],
      answer: 1,
      steps: [
        r`Đổi $m = 100\ \mathrm{g} = 0{,}1\ \mathrm{kg}$.`,
        r`$\omega = \sqrt{\dfrac{k}{m}} = \sqrt{\dfrac{100}{0{,}1}} = \sqrt{1\,000} = \sqrt{100 \cdot 10} \approx \sqrt{100\pi^2} = 10\pi\ \mathrm{rad/s}$.`,
        r`$T = \dfrac{2\pi}{\omega} = \dfrac{2\pi}{10\pi} = 0{,}2\ \mathrm{s}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một con lắc đơn có dây dài $1\ \mathrm{m}$ dao động nhỏ tại nơi có $g = \pi^2\ \mathrm{m/s^2}$.`,
      statements: [
        { text: r`Chu kì dao động của con lắc là $2\ \mathrm{s}$.`, answer: true, explain: r`$T = 2\pi\sqrt{\dfrac{l}{g}} = 2\pi\sqrt{\dfrac{1}{\pi^2}} = 2\pi \cdot \dfrac{1}{\pi} = 2\ \mathrm{s}$.` },
        { text: r`Nếu thay vật nặng bằng vật có khối lượng gấp đôi thì chu kì tăng gấp đôi.`, answer: false, explain: r`Chu kì con lắc đơn không phụ thuộc khối lượng vật, nên chu kì vẫn là $2\ \mathrm{s}$.` },
        {
          text: r`Nếu tăng chiều dài dây lên $4\ \mathrm{m}$ thì chu kì là $4\ \mathrm{s}$.`,
          answer: true,
          steps: [r`$T$ tỉ lệ với $\sqrt{l}$. Chiều dài tăng 4 lần thì chu kì tăng $\sqrt{4} = 2$ lần.`, r`$T' = 2 \cdot 2 = 4\ \mathrm{s}$. Phát biểu đúng.`],
        },
        { text: r`Mang con lắc lên Mặt Trăng, nơi gia tốc rơi tự do nhỏ hơn trên Trái Đất, thì chu kì dao động giảm.`, answer: false, explain: r`$T = 2\pi\sqrt{\dfrac{l}{g}}$: $g$ nhỏ hơn thì $T$ lớn hơn. Trên Mặt Trăng con lắc dao động chậm hơn.` },
      ],
    },
    {
      kind: "short",
      q: r`Một lò xo gắn lần lượt với vật $m_1$ thì con lắc dao động với chu kì $0{,}6\ \mathrm{s}$, gắn với vật $m_2$ thì chu kì là $0{,}8\ \mathrm{s}$. Nếu gắn cả hai vật (khối lượng $m_1 + m_2$) vào lò xo đó thì chu kì dao động bằng bao nhiêu giây?`,
      answer: "1",
      steps: [
        r`Từ $T = 2\pi\sqrt{\dfrac{m}{k}}$ ta có $T^2 = \dfrac{4\pi^2}{k}m$: $T^2$ tỉ lệ với $m$.`,
        r`Vì vậy $T^2 = T_1^2 + T_2^2 = 0{,}6^2 + 0{,}8^2 = 0{,}36 + 0{,}64 = 1$.`,
        r`$T = 1\ \mathrm{s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một con lắc đơn dao động nhỏ thực hiện 10 dao động toàn phần trong $18\ \mathrm{s}$ tại nơi có $g = \pi^2\ \mathrm{m/s^2}$. Chiều dài dây treo bằng bao nhiêu mét? (Làm tròn đến hàng phần trăm.)`,
      answer: "0,81",
      steps: [
        r`Chu kì: $T = \dfrac{18}{10} = 1{,}8\ \mathrm{s}$.`,
        r`Từ $T = 2\pi\sqrt{\dfrac{l}{g}}$ suy ra $l = \dfrac{gT^2}{4\pi^2}$.`,
        r`$l = \dfrac{\pi^2 \cdot 1{,}8^2}{4\pi^2} = \dfrac{3{,}24}{4} = 0{,}81\ \mathrm{m}$.`,
      ],
    },
  ],
};

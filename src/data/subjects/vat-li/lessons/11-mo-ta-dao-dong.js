// Vật lí 11, chương 1: Mô tả dao động điều hoà: biên độ, chu kì, tần số, pha.
const r = String.raw;

export default {
  title: "Mô tả dao động điều hoà: biên độ, chu kì, tần số, pha",
  goals: [
    r`Nêu được ý nghĩa của biên độ, chu kì, tần số, tần số góc của dao động điều hoà.`,
    r`Dùng được các hệ thức $T = \dfrac{2\pi}{\omega}$, $f = \dfrac{1}{T}$, $\omega = 2\pi f$.`,
    r`Nêu được pha, độ lệch pha; nhận ra hai dao động cùng pha, ngược pha, vuông pha.`,
    r`Đọc được biên độ, chu kì và độ lệch pha từ đồ thị li độ – thời gian.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Hai bạn cùng đánh đu. Một bạn đưa xa hơn, một bạn đưa nhanh hơn, có lúc hai bạn lên cao cùng lúc, có lúc lại ngược nhau. Để nói chính xác những khác biệt đó, vật lí dùng bốn đại lượng: biên độ, chu kì, tần số và pha.`,
    },
    { type: "heading", text: "Biên độ" },
    {
      type: "key",
      title: "Biên độ",
      text: r`Biên độ $A$ là độ lớn cực đại của li độ, tức là khoảng cách từ vị trí cân bằng đến vị trí biên. Biên độ luôn dương, đơn vị là đơn vị độ dài (m, cm). Quỹ đạo của vật dài $L = 2A$.`,
    },
    { type: "heading", text: "Chu kì, tần số, tần số góc" },
    {
      type: "key",
      title: "Chu kì và tần số",
      text: r`Chu kì $T$ (s) là thời gian vật thực hiện một dao động toàn phần. Nếu trong thời gian $t$ vật thực hiện $N$ dao động thì $T = \dfrac{t}{N}$. Tần số $f$ (Hz) là số dao động toàn phần vật thực hiện trong một giây: $f = \dfrac{1}{T}$.`,
    },
    {
      type: "key",
      title: "Tần số góc",
      text: r`Tần số góc $\omega$ (rad/s) cho biết dao động diễn ra nhanh hay chậm: $\omega = \dfrac{2\pi}{T} = 2\pi f$. Sau mỗi chu kì, pha tăng thêm đúng $2\pi$ rad.`,
    },
    {
      type: "text",
      text: r`Một dao động toàn phần là khi vật đi từ một vị trí, qua hết quỹ đạo, rồi trở lại đúng vị trí đó theo đúng hướng cũ. Ví dụ: đi từ biên dương về biên âm rồi quay lại biên dương.`,
    },
    {
      type: "example",
      q: r`Một vật dao động điều hoà trên quỹ đạo dài $12\ \mathrm{cm}$. Trong $10\ \mathrm{s}$, vật thực hiện được 20 dao động toàn phần. Tìm biên độ, chu kì, tần số và tần số góc.`,
      steps: [
        r`Biên độ: $A = \dfrac{L}{2} = \dfrac{12}{2} = 6\ \mathrm{cm}$.`,
        r`Chu kì: $T = \dfrac{t}{N} = \dfrac{10}{20} = 0{,}5\ \mathrm{s}$.`,
        r`Tần số: $f = \dfrac{1}{T} = \dfrac{1}{0{,}5} = 2\ \mathrm{Hz}$.`,
        r`Tần số góc: $\omega = 2\pi f = 4\pi\ \mathrm{rad/s} \approx 12{,}6\ \mathrm{rad/s}$.`,
      ],
    },
    { type: "heading", text: "Pha và độ lệch pha" },
    {
      type: "text",
      text: r`Trong $x = A\cos(\omega t + \varphi)$, đại lượng $(\omega t + \varphi)$ là pha của dao động. Biết pha, ta biết vật đang ở đâu và đi theo hướng nào. Pha ban đầu $\varphi$ cho biết trạng thái của vật lúc bắt đầu tính thời gian.`,
    },
    {
      type: "key",
      title: "Độ lệch pha của hai dao động cùng chu kì",
      text: r`Hai dao động $x_1 = A_1\cos(\omega t + \varphi_1)$ và $x_2 = A_2\cos(\omega t + \varphi_2)$ có độ lệch pha $\Delta\varphi = \varphi_2 - \varphi_1$, không đổi theo thời gian. Nếu $\Delta\varphi > 0$, dao động 2 sớm pha hơn dao động 1. Cùng pha: $\Delta\varphi = 2k\pi$. Ngược pha: $\Delta\varphi = (2k + 1)\pi$. Vuông pha: $\Delta\varphi = \dfrac{\pi}{2} + k\pi$ ($k$ nguyên).`,
    },
    {
      type: "text",
      text: r`Trên đồ thị, nếu dao động 2 đạt cực đại chậm hơn dao động 1 một khoảng thời gian $\Delta t$ thì dao động 2 trễ pha hơn dao động 1 một góc $\Delta\varphi = 2\pi\dfrac{\Delta t}{T}$. Chậm một chu kì ứng với lệch $2\pi$, chậm nửa chu kì ứng với lệch $\pi$.`,
    },
    {
      type: "example",
      q: r`Đồ thị bên biểu diễn li độ của hai dao động điều hoà $x_1$ và $x_2$ có cùng biên độ, cùng chu kì. Tìm chu kì và độ lệch pha giữa hai dao động.`,
      figure: r`<svg viewBox="0 0 330 190" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="95" x2="318" y2="95"/><line x1="40" y1="170" x2="40" y2="14"/><g stroke-width="1.2"><line x1="84" y1="92" x2="84" y2="98"/><line x1="128" y1="92" x2="128" y2="98"/><line x1="172" y1="92" x2="172" y2="98"/><line x1="216" y1="92" x2="216" y2="98"/><line x1="260" y1="92" x2="260" y2="98"/><line x1="304" y1="92" x2="304" y2="98"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="84" y1="40" x2="84" y2="95"/><line x1="40" y1="40" x2="304" y2="40"/></g><polyline stroke-width="2" points="40,67.5 42.8,64.4 45.5,61.5 48.2,58.7 51,56.1 53.8,53.6 56.5,51.4 59.2,49.3 62,47.4 64.8,45.7 67.5,44.2 70.2,42.9 73,41.9 75.8,41.1 78.5,40.5 81.2,40.1 84,40 86.8,40.1 89.5,40.5 92.2,41.1 95,41.9 97.8,42.9 100.5,44.2 103.2,45.7 106,47.4 108.8,49.3 111.5,51.4 114.2,53.6 117,56.1 119.8,58.7 122.5,61.5 125.2,64.4 128,67.5 130.8,70.7 133.5,74 136.2,77.3 139,80.8 141.8,84.3 144.5,87.8 147.2,91.4 150,95 152.8,98.6 155.5,102.2 158.2,105.7 161,109.2 163.8,112.7 166.5,116 169.2,119.3 172,122.5 174.7,125.6 177.5,128.5 180.2,131.3 183,133.9 185.8,136.4 188.5,138.6 191.2,140.7 194,142.6 196.7,144.3 199.5,145.8 202.2,147.1 205,148.1 207.8,148.9 210.5,149.5 213.2,149.9 216,150 218.8,149.9 221.5,149.5 224.2,148.9 227,148.1 229.7,147.1 232.5,145.8 235.3,144.3 238,142.6 240.8,140.7 243.5,138.6 246.2,136.4 249,133.9 251.7,131.3 254.5,128.5 257.2,125.6 260,122.5 262.8,119.3 265.5,116 268.2,112.7 271,109.2 273.8,105.7 276.5,102.2 279.2,98.6 282,95 284.8,91.4 287.5,87.8 290.2,84.3 293,80.8 295.8,77.3 298.5,74 301.2,70.7 304,67.5"/><polyline stroke="#38b6ff" stroke-width="2.4" points="40,40 42.8,40.1 45.5,40.5 48.2,41.1 51,41.9 53.8,42.9 56.5,44.2 59.2,45.7 62,47.4 64.8,49.3 67.5,51.4 70.2,53.6 73,56.1 75.8,58.7 78.5,61.5 81.2,64.4 84,67.5 86.8,70.7 89.5,74 92.2,77.3 95,80.8 97.8,84.3 100.5,87.8 103.2,91.4 106,95 108.8,98.6 111.5,102.2 114.2,105.7 117,109.2 119.8,112.7 122.5,116 125.2,119.3 128,122.5 130.8,125.6 133.5,128.5 136.2,131.3 139,133.9 141.8,136.4 144.5,138.6 147.2,140.7 150,142.6 152.8,144.3 155.5,145.8 158.2,147.1 161,148.1 163.8,148.9 166.5,149.5 169.2,149.9 172,150 174.7,149.9 177.5,149.5 180.2,148.9 183,148.1 185.8,147.1 188.5,145.8 191.2,144.3 194,142.6 196.7,140.7 199.5,138.6 202.2,136.4 205,133.9 207.8,131.3 210.5,128.5 213.2,125.6 216,122.5 218.8,119.3 221.5,116 224.2,112.7 227,109.2 229.7,105.7 232.5,102.2 235.3,98.6 238,95 240.8,91.4 243.5,87.8 246.2,84.3 249,80.8 251.7,77.3 254.5,74 257.2,70.7 260,67.5 262.8,64.4 265.5,61.5 268.2,58.7 271,56.1 273.8,53.6 276.5,51.4 279.2,49.3 282,47.4 284.8,45.7 287.5,44.2 290.2,42.9 293,41.9 295.8,41.1 298.5,40.5 301.2,40.1 304,40"/><g fill="currentColor" stroke="none"><path d="M325 95 l-10 -4.5 v9 z"/><path d="M40 7 l-4.5 10 h9 z"/><text x="84" y="112" font-size="11" text-anchor="middle">0,2</text><text x="128" y="112" font-size="11" text-anchor="middle">0,4</text><text x="172" y="112" font-size="11" text-anchor="middle">0,6</text><text x="216" y="112" font-size="11" text-anchor="middle">0,8</text><text x="260" y="112" font-size="11" text-anchor="middle">1,0</text><text x="304" y="112" font-size="11" text-anchor="middle">1,2</text><text x="32" y="99" font-size="11" text-anchor="end">0</text><text x="32" y="44" font-size="11" text-anchor="end">A</text><text x="318" y="128" font-size="11" text-anchor="end">t (s)</text><text x="50" y="16" font-size="12" text-anchor="start">x</text><text x="70" y="32" font-size="12" text-anchor="start" fill="#38b6ff">x₁</text><text x="90" y="32" font-size="12" text-anchor="start">x₂</text></g></svg>`,
      steps: [
        r`Đọc đồ thị: $x_1$ đạt cực đại lúc $t = 0$ và lúc $t = 1{,}2\ \mathrm{s}$, nên $T = 1{,}2\ \mathrm{s}$.`,
        r`$x_2$ đạt cực đại lúc $t = 0{,}2\ \mathrm{s}$, chậm hơn $x_1$ một khoảng $\Delta t = 0{,}2\ \mathrm{s}$.`,
        r`$\Delta\varphi = 2\pi\dfrac{\Delta t}{T} = 2\pi \cdot \dfrac{0{,}2}{1{,}2} = \dfrac{\pi}{3}\ \mathrm{rad}$.`,
        r`Vậy $T = 1{,}2\ \mathrm{s}$, dao động $x_2$ trễ pha $\dfrac{\pi}{3}$ so với dao động $x_1$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Biên độ $A$: li độ cực đại, quỹ đạo dài $2A$. Chu kì $T = \dfrac{t}{N}$, tần số $f = \dfrac{1}{T}$, tần số góc $\omega = \dfrac{2\pi}{T} = 2\pi f$. Pha $(\omega t + \varphi)$ cho biết trạng thái dao động. Độ lệch pha $\Delta\varphi = \varphi_2 - \varphi_1 = 2\pi\dfrac{\Delta t}{T}$: cùng pha ($2k\pi$), ngược pha ($(2k+1)\pi$), vuông pha ($\dfrac{\pi}{2} + k\pi$).`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nhầm $f$ với $\omega$. Với $\omega = 10\pi\ \mathrm{rad/s}$ thì $f = 5\ \mathrm{Hz}$, không phải $10\pi\ \mathrm{Hz}$.`,
        r`Lỗi hay gặp: đếm sai số dao động. Vật đi từ biên này sang biên kia mới chỉ là nửa dao động.`,
        r`Lỗi hay gặp: so sánh pha của hai dao động có chu kì khác nhau. Độ lệch pha chỉ không đổi khi hai dao động có cùng tần số.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong hệ SI, đơn vị của tần số góc là`,
      options: [r`héc (Hz).`, r`giây (s).`, r`radian (rad).`, r`radian trên giây (rad/s).`],
      answer: 3,
      explain: r`Tần số góc $\omega = \dfrac{2\pi}{T}$ là góc pha (rad) tăng thêm trong mỗi giây, nên đơn vị là rad/s. Héc (Hz) là đơn vị của tần số $f$.`,
    },
    {
      kind: "choice",
      q: r`Một con lắc thực hiện 30 dao động toàn phần trong 1 phút. Tần số dao động của con lắc là`,
      options: [r`$0{,}5\ \mathrm{Hz}$.`, r`$2\ \mathrm{Hz}$.`, r`$30\ \mathrm{Hz}$.`, r`$\pi\ \mathrm{Hz}$.`],
      answer: 0,
      steps: [
        r`Đổi $t = 1\ \text{phút} = 60\ \mathrm{s}$.`,
        r`$T = \dfrac{t}{N} = \dfrac{60}{30} = 2\ \mathrm{s}$.`,
        r`$f = \dfrac{1}{T} = 0{,}5\ \mathrm{Hz}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một vật dao động điều hoà theo phương trình $x = 5\cos\left(10\pi t - \dfrac{\pi}{4}\right)\ \mathrm{cm}$ ($t$ tính bằng giây).`,
      statements: [
        { text: r`Tần số dao động là $5\ \mathrm{Hz}$.`, answer: true, explain: r`$f = \dfrac{\omega}{2\pi} = \dfrac{10\pi}{2\pi} = 5\ \mathrm{Hz}$.` },
        { text: r`Chu kì dao động là $0{,}1\ \mathrm{s}$.`, answer: false, explain: r`$T = \dfrac{1}{f} = \dfrac{1}{5} = 0{,}2\ \mathrm{s}$.` },
        { text: r`Quỹ đạo của vật dài $5\ \mathrm{cm}$.`, answer: false, explain: r`Biên độ $A = 5\ \mathrm{cm}$, quỹ đạo dài $2A = 10\ \mathrm{cm}$.` },
        {
          text: r`Pha của dao động lúc $t = 0{,}1\ \mathrm{s}$ là $\dfrac{3\pi}{4}\ \mathrm{rad}$.`,
          answer: true,
          steps: [r`Pha lúc $t = 0{,}1\ \mathrm{s}$: $10\pi \cdot 0{,}1 - \dfrac{\pi}{4} = \pi - \dfrac{\pi}{4}$.`, r`$= \dfrac{3\pi}{4}\ \mathrm{rad}$. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Hai vật dao động điều hoà cùng chu kì $T = 2\ \mathrm{s}$. Vật thứ hai đạt li độ cực đại muộn hơn vật thứ nhất $0{,}25\ \mathrm{s}$. Độ lệch pha giữa hai dao động bằng bao nhiêu độ?`,
      answer: "45",
      steps: [
        r`Một chu kì ứng với độ lệch pha $360^\circ$.`,
        r`$\Delta\varphi = 360^\circ \cdot \dfrac{\Delta t}{T} = 360^\circ \cdot \dfrac{0{,}25}{2}$.`,
        r`$\Delta\varphi = 45^\circ$ (vật thứ hai trễ pha hơn).`,
      ],
    },
    {
      kind: "short",
      q: r`Tim của một người đập 72 lần mỗi phút. Coi nhịp đập là dao động tuần hoàn, chu kì của nó bằng bao nhiêu giây? (Làm tròn đến hàng phần trăm.)`,
      answer: "0,83",
      steps: [r`Đổi $t = 1\ \text{phút} = 60\ \mathrm{s}$, $N = 72$.`, r`$T = \dfrac{t}{N} = \dfrac{60}{72} \approx 0{,}833\ \mathrm{s}$.`, r`Làm tròn: $T \approx 0{,}83\ \mathrm{s}$.`],
    },
  ],
};

// Vật lí 11, chương 2: Sóng dừng.
const r = String.raw;

export default {
  title: "Sóng dừng",
  goals: [
    r`Nêu được sự phản xạ sóng ở đầu cố định và đầu tự do.`,
    r`Nêu được sóng dừng là gì, chỉ ra nút sóng và bụng sóng.`,
    r`Nêu được khoảng cách giữa hai nút liên tiếp là $\dfrac{\lambda}{2}$, giữa nút và bụng gần nhất là $\dfrac{\lambda}{4}$.`,
    r`Vận dụng được điều kiện có sóng dừng trên dây: $l = k\dfrac{\lambda}{2}$ (hai đầu cố định) và $l = (2k + 1)\dfrac{\lambda}{4}$ (một đầu tự do).`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Gảy một dây đàn ghi-ta, em thấy dây rung thành một "múi" mờ, nhưng hai đầu dây thì đứng yên. Sóng chạy tới đầu dây, dội lại, rồi gặp chính nó. Kết quả là một sóng như "đứng yên tại chỗ", gọi là sóng dừng. Mọi nhạc cụ dây và nhạc cụ hơi đều phát âm nhờ sóng dừng.`,
    },
    { type: "heading", text: "Sóng phản xạ" },
    {
      type: "list",
      items: [
        r`Khi sóng truyền tới một đầu cố định (đầu dây buộc chặt), nó bị phản xạ và sóng phản xạ ngược pha với sóng tới tại điểm phản xạ.`,
        r`Khi sóng truyền tới một đầu tự do (đầu dây để lơ lửng, chuyển động được), sóng phản xạ cùng pha với sóng tới tại điểm phản xạ.`,
      ],
    },
    { type: "heading", text: "Sóng dừng" },
    {
      type: "key",
      title: "Sóng dừng",
      text: r`Sóng dừng là sóng tạo thành do sự giao thoa giữa sóng tới và sóng phản xạ truyền ngược chiều nhau trên cùng một phương. Trong sóng dừng có những điểm luôn đứng yên, gọi là nút sóng, và những điểm luôn dao động với biên độ cực đại, gọi là bụng sóng.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 196" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="40" x2="40" y2="120" stroke-width="3"/><line x1="280" y1="40" x2="280" y2="120" stroke-width="3"/><polyline stroke="#38b6ff" stroke-width="2.4" points="40,80 42.5,76.7 45,73.4 47.5,70.1 50,67 52.5,64 55,61.1 57.5,58.4 60,56 62.5,53.7 65,51.7 67.5,50 70,48.6 72.5,47.5 75,46.7 77.5,46.2 80,46 82.5,46.2 85,46.7 87.5,47.5 90,48.6 92.5,50 95,51.7 97.5,53.7 100,56 102.5,58.4 105,61.1 107.5,64 110,67 112.5,70.1 115,73.4 117.5,76.7 120,80 122.5,83.3 125,86.6 127.5,89.9 130,93 132.5,96 135,98.9 137.5,101.6 140,104 142.5,106.3 145,108.3 147.5,110 150,111.4 152.5,112.5 155,113.3 157.5,113.8 160,114 162.5,113.8 165,113.3 167.5,112.5 170,111.4 172.5,110 175,108.3 177.5,106.3 180,104 182.5,101.6 185,98.9 187.5,96 190,93 192.5,89.9 195,86.6 197.5,83.3 200,80 202.5,76.7 205,73.4 207.5,70.1 210,67 212.5,64 215,61.1 217.5,58.4 220,56 222.5,53.7 225,51.7 227.5,50 230,48.6 232.5,47.5 235,46.7 237.5,46.2 240,46 242.5,46.2 245,46.7 247.5,47.5 250,48.6 252.5,50 255,51.7 257.5,53.7 260,56 262.5,58.4 265,61.1 267.5,64 270,67 272.5,70.1 275,73.4 277.5,76.7 280,80"/><polyline stroke-width="1.4" stroke-dasharray="5 4" points="40,80 42.5,83.3 45,86.6 47.5,89.9 50,93 52.5,96 55,98.9 57.5,101.6 60,104 62.5,106.3 65,108.3 67.5,110 70,111.4 72.5,112.5 75,113.3 77.5,113.8 80,114 82.5,113.8 85,113.3 87.5,112.5 90,111.4 92.5,110 95,108.3 97.5,106.3 100,104 102.5,101.6 105,98.9 107.5,96 110,93 112.5,89.9 115,86.6 117.5,83.3 120,80 122.5,76.7 125,73.4 127.5,70.1 130,67 132.5,64 135,61.1 137.5,58.4 140,56 142.5,53.7 145,51.7 147.5,50 150,48.6 152.5,47.5 155,46.7 157.5,46.2 160,46 162.5,46.2 165,46.7 167.5,47.5 170,48.6 172.5,50 175,51.7 177.5,53.7 180,56 182.5,58.4 185,61.1 187.5,64 190,67 192.5,70.1 195,73.4 197.5,76.7 200,80 202.5,83.3 205,86.6 207.5,89.9 210,93 212.5,96 215,98.9 217.5,101.6 220,104 222.5,106.3 225,108.3 227.5,110 230,111.4 232.5,112.5 235,113.3 237.5,113.8 240,114 242.5,113.8 245,113.3 247.5,112.5 250,111.4 252.5,110 255,108.3 257.5,106.3 260,104 262.5,101.6 265,98.9 267.5,96 270,93 272.5,89.9 275,86.6 277.5,83.3 280,80"/><g fill="currentColor" stroke="none"><circle cx="40" cy="80" r="4"/><text x="48" y="132" font-size="11" text-anchor="middle">N</text><circle cx="120" cy="80" r="4"/><text x="120" y="102" font-size="11" text-anchor="middle">N</text><circle cx="200" cy="80" r="4"/><text x="200" y="102" font-size="11" text-anchor="middle">N</text><circle cx="280" cy="80" r="4"/><text x="272" y="132" font-size="11" text-anchor="middle">N</text><text x="80" y="38" font-size="11" text-anchor="middle">B</text><text x="160" y="38" font-size="11" text-anchor="middle">B</text><text x="240" y="38" font-size="11" text-anchor="middle">B</text></g><line x1="44" y1="145" x2="116" y2="145" stroke-width="1.2"/><line x1="44" y1="172" x2="276" y2="172" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M40 145 l10 -4.5 v9 z"/><path d="M120 145 l-10 -4.5 v9 z"/><text x="80" y="162" font-size="11" text-anchor="middle">λ/2</text><path d="M40 172 l10 -4.5 v9 z"/><path d="M280 172 l-10 -4.5 v9 z"/><text x="160" y="188" font-size="11" text-anchor="middle">l = 3 · λ/2</text></g></svg>`,
      caption: r`Sóng dừng trên dây hai đầu cố định với 3 bụng (B) và 4 nút (N). Đường liền và đường nét đứt là hình dạng sợi dây ở hai thời điểm cách nhau nửa chu kì. Hai nút liên tiếp cách nhau λ/2.`,
    },
    {
      type: "key",
      title: "Khoảng cách giữa nút và bụng",
      text: r`Hai nút liên tiếp (hoặc hai bụng liên tiếp) cách nhau $\dfrac{\lambda}{2}$. Một nút và bụng gần nó nhất cách nhau $\dfrac{\lambda}{4}$. Các điểm trong cùng một bó sóng (giữa hai nút liên tiếp) dao động cùng pha; hai bó liền nhau dao động ngược pha.`,
    },
    { type: "heading", text: "Điều kiện có sóng dừng trên dây" },
    {
      type: "key",
      title: "Dây có hai đầu cố định",
      text: r`Hai đầu dây là hai nút. Chiều dài dây phải bằng một số nguyên lần nửa bước sóng: $l = k\dfrac{\lambda}{2}$ ($k = 1, 2, 3, \ldots$). Khi đó trên dây có $k$ bụng và $(k + 1)$ nút. Tần số: $f = k\dfrac{v}{2l}$; tần số nhỏ nhất $f_1 = \dfrac{v}{2l}$.`,
    },
    {
      type: "key",
      title: "Dây có một đầu cố định, một đầu tự do",
      text: r`Đầu cố định là nút, đầu tự do là bụng. Chiều dài dây bằng một số lẻ lần một phần tư bước sóng: $l = (2k + 1)\dfrac{\lambda}{4}$ ($k = 0, 1, 2, \ldots$). Số nút bằng số bụng và bằng $(k + 1)$. Tần số nhỏ nhất $f_1 = \dfrac{v}{4l}$.`,
    },
    {
      type: "example",
      q: r`Một sợi dây dài $1{,}2\ \mathrm{m}$, hai đầu cố định, đang có sóng dừng với 4 bụng sóng. Tần số dao động của dây là $50\ \mathrm{Hz}$. Tính bước sóng và tốc độ truyền sóng trên dây.`,
      steps: [
        r`Hai đầu cố định, 4 bụng nên $k = 4$: $l = 4 \cdot \dfrac{\lambda}{2} = 2\lambda$.`,
        r`$\lambda = \dfrac{l}{2} = \dfrac{1{,}2}{2} = 0{,}6\ \mathrm{m}$.`,
        r`$v = \lambda f = 0{,}6 \cdot 50 = 30\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "example",
      q: r`Phần dây đàn dao động được giữa hai điểm cố định dài $65\ \mathrm{cm}$. Sóng truyền trên dây với tốc độ $260\ \mathrm{m/s}$. Tính tần số thấp nhất (âm cơ bản) mà dây có thể phát ra.`,
      steps: [
        r`Âm cơ bản ứng với sóng dừng có 1 bụng: $l = \dfrac{\lambda}{2}$.`,
        r`$\lambda = 2l = 2 \cdot 0{,}65 = 1{,}3\ \mathrm{m}$.`,
        r`$f_1 = \dfrac{v}{\lambda} = \dfrac{260}{1{,}3} = 200\ \mathrm{Hz}$.`,
      ],
    },
    {
      type: "text",
      text: r`Sóng dừng giúp đo tốc độ truyền sóng: chỉ cần đo khoảng cách giữa các nút để biết bước sóng, rồi nhân với tần số. Bài thực hành đo tốc độ truyền âm dùng chính cách này với sóng dừng trong cột không khí.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Sóng dừng do sóng tới và sóng phản xạ giao thoa; có nút (đứng yên) và bụng (biên độ cực đại). Nút – nút: $\dfrac{\lambda}{2}$; nút – bụng gần nhất: $\dfrac{\lambda}{4}$. Hai đầu cố định: $l = k\dfrac{\lambda}{2}$, $k$ bụng, $(k + 1)$ nút. Một đầu cố định, một đầu tự do: $l = (2k + 1)\dfrac{\lambda}{4}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ hai nút liên tiếp cách nhau một bước sóng. Chúng cách nhau $\dfrac{\lambda}{2}$.`,
        r`Lỗi hay gặp: đếm sai số nút. Dây hai đầu cố định có $k$ bụng thì có $(k + 1)$ nút, vì hai đầu dây cũng là nút.`,
        r`Lỗi hay gặp: dùng $l = k\dfrac{\lambda}{2}$ cho dây có một đầu tự do. Khi đó phải dùng $l = (2k + 1)\dfrac{\lambda}{4}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong sóng dừng, khoảng cách giữa hai nút sóng liên tiếp bằng`,
      options: [r`nửa bước sóng.`, r`một bước sóng.`, r`một phần tư bước sóng.`, r`hai lần bước sóng.`],
      answer: 0,
      explain: r`Hai nút liên tiếp cách nhau $\dfrac{\lambda}{2}$. Khoảng $\dfrac{\lambda}{4}$ là từ một nút đến bụng gần nhất.`,
    },
    {
      kind: "choice",
      q: r`Một sợi dây dài $90\ \mathrm{cm}$, hai đầu cố định, có sóng dừng với 3 bụng sóng. Bước sóng trên dây là`,
      options: [r`$30\ \mathrm{cm}$.`, r`$45\ \mathrm{cm}$.`, r`$60\ \mathrm{cm}$.`, r`$90\ \mathrm{cm}$.`],
      answer: 2,
      steps: [r`Hai đầu cố định, 3 bụng: $l = 3 \cdot \dfrac{\lambda}{2}$.`, r`$\lambda = \dfrac{2l}{3} = \dfrac{2 \cdot 90}{3} = 60\ \mathrm{cm}$.`],
    },
    {
      kind: "tf",
      q: r`Một sợi dây dài $1\ \mathrm{m}$, hai đầu cố định, dao động với tần số $100\ \mathrm{Hz}$. Tốc độ truyền sóng trên dây là $40\ \mathrm{m/s}$, trên dây có sóng dừng.`,
      statements: [
        { text: r`Bước sóng trên dây là $0{,}4\ \mathrm{m}$.`, answer: true, explain: r`$\lambda = \dfrac{v}{f} = \dfrac{40}{100} = 0{,}4\ \mathrm{m}$.` },
        {
          text: r`Trên dây có 5 bụng sóng.`,
          answer: true,
          steps: [r`$l = k\dfrac{\lambda}{2}$, suy ra $k = \dfrac{2l}{\lambda} = \dfrac{2 \cdot 1}{0{,}4} = 5$.`, r`Có 5 bụng sóng. Phát biểu đúng.`],
        },
        { text: r`Trên dây có 5 nút sóng, kể cả hai đầu dây.`, answer: false, explain: r`5 bụng thì có $5 + 1 = 6$ nút, kể cả hai đầu dây.` },
        { text: r`Khoảng cách từ một nút đến bụng gần nhất là $20\ \mathrm{cm}$.`, answer: false, explain: r`Nút và bụng gần nhất cách nhau $\dfrac{\lambda}{4} = \dfrac{40}{4} = 10\ \mathrm{cm}$.` },
      ],
    },
    {
      kind: "short",
      q: r`Một sợi dây dài $0{,}75\ \mathrm{m}$ có một đầu gắn vào cần rung (coi là nút), đầu còn lại để tự do. Tốc độ truyền sóng trên dây là $24\ \mathrm{m/s}$. Tần số nhỏ nhất của cần rung để trên dây có sóng dừng bằng bao nhiêu héc?`,
      answer: "8",
      steps: [
        r`Một đầu cố định, một đầu tự do: $l = (2k + 1)\dfrac{\lambda}{4}$. Tần số nhỏ nhất ứng với $k = 0$: $l = \dfrac{\lambda}{4}$.`,
        r`$\lambda = 4l = 4 \cdot 0{,}75 = 3\ \mathrm{m}$.`,
        r`$f = \dfrac{v}{\lambda} = \dfrac{24}{3} = 8\ \mathrm{Hz}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một sợi dây dài $1{,}2\ \mathrm{m}$, hai đầu cố định. Khi thay đổi tần số, người ta thấy hai tần số liên tiếp tạo được sóng dừng trên dây là $150\ \mathrm{Hz}$ và $200\ \mathrm{Hz}$. Tốc độ truyền sóng trên dây bằng bao nhiêu m/s?`,
      answer: "120",
      steps: [
        r`Hai đầu cố định: $f = k\dfrac{v}{2l} = kf_1$. Hai tần số liên tiếp hơn kém nhau đúng $f_1$.`,
        r`$f_1 = 200 - 150 = 50\ \mathrm{Hz}$.`,
        r`$v = 2lf_1 = 2 \cdot 1{,}2 \cdot 50 = 120\ \mathrm{m/s}$.`,
      ],
    },
  ],
};

// Vật lí 11, chương 2: Giao thoa sóng.
const r = String.raw;

export default {
  title: "Giao thoa sóng",
  goals: [
    r`Nêu được hiện tượng giao thoa và điều kiện để có giao thoa: hai nguồn kết hợp.`,
    r`Viết được điều kiện cực đại $d_2 - d_1 = k\lambda$ và cực tiểu $d_2 - d_1 = \left(k + \dfrac{1}{2}\right)\lambda$ khi hai nguồn cùng pha.`,
    r`Xác định được một điểm là cực đại hay cực tiểu, và đếm được số cực đại trên đoạn nối hai nguồn.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Thả hai hòn sỏi cùng lúc xuống mặt hồ phẳng lặng. Hai hệ vòng tròn gặp nhau và tạo ra một hình rất lạ: có những đường nước dao động rất mạnh, xen giữa là những đường nước gần như đứng yên. Hiện tượng đó gọi là giao thoa.`,
    },
    { type: "heading", text: "Hiện tượng giao thoa" },
    {
      type: "text",
      text: r`Trong thí nghiệm, một cần rung gắn hai mũi nhọn chạm nhẹ vào mặt nước tại $S_1$ và $S_2$. Hai mũi nhọn dao động cùng tần số, cùng pha, tạo ra hai sóng tròn. Ở vùng hai sóng gặp nhau, mỗi điểm nhận được cả hai dao động và dao động tổng hợp của nó phụ thuộc vào vị trí.`,
    },
    {
      type: "key",
      title: "Giao thoa sóng",
      text: r`Giao thoa là hiện tượng hai sóng kết hợp gặp nhau, tạo nên những điểm mà ở đó chúng luôn tăng cường nhau (dao động với biên độ cực đại) và những điểm mà ở đó chúng luôn làm yếu nhau (dao động với biên độ cực tiểu). Hai nguồn kết hợp là hai nguồn dao động cùng tần số, cùng phương và có độ lệch pha không đổi theo thời gian.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 185" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="165" x2="310" y2="165" stroke-width="1"/><g stroke-width="0.8" opacity="0.6"><path d="M110 165 A20 20 0 0 1 150 165"/><path d="M170 165 A20 20 0 0 1 210 165"/><path d="M90 165 A40 40 0 0 1 170 165"/><path d="M150 165 A40 40 0 0 1 230 165"/><path d="M70 165 A60 60 0 0 1 190 165"/><path d="M130 165 A60 60 0 0 1 250 165"/><path d="M50 165 A80 80 0 0 1 210 165"/><path d="M110 165 A80 80 0 0 1 270 165"/><path d="M30 165 A100 100 0 0 1 230 165"/><path d="M90 165 A100 100 0 0 1 290 165"/><path d="M10 165 A120 120 0 0 1 250 165"/><path d="M70 165 A120 120 0 0 1 310 165"/></g><line x1="160.0" y1="165" x2="160.0" y2="15" stroke="#38b6ff" stroke-width="2.2"/><polyline stroke="#38b6ff" stroke-width="2.2" points="170,165 170,163.6 170.1,162.2 170.1,160.7 170.2,159.3 170.3,157.9 170.5,156.4 170.6,154.9 170.8,153.4 171,151.8 171.3,150.3 171.6,148.6 171.9,147 172.2,145.3 172.6,143.5 172.9,141.7 173.4,139.9 173.8,138 174.3,136 174.9,133.9 175.4,131.8 176,129.5 176.7,127.2 177.4,124.8 178.1,122.3 178.9,119.7 179.7,117 180.6,114.1 181.5,111.1 182.5,108 183.5,104.8 184.6,101.4 185.8,97.8 187,94.1 188.3,90.2 189.6,86.1 191.1,81.8 192.6,77.3 194.2,72.6 195.9,67.6 197.6,62.4 199.5,57 201.4,51.2 203.5,45.2 205.7,38.9 208,32.3 210.4,25.4 212.9,18.1"/><polyline stroke="#38b6ff" stroke-width="2.2" points="150,165 150,163.6 149.9,162.2 149.9,160.7 149.8,159.3 149.7,157.9 149.5,156.4 149.4,154.9 149.2,153.4 149,151.8 148.7,150.3 148.4,148.6 148.1,147 147.8,145.3 147.4,143.5 147.1,141.7 146.6,139.9 146.2,138 145.7,136 145.1,133.9 144.6,131.8 144,129.5 143.3,127.2 142.6,124.8 141.9,122.3 141.1,119.7 140.3,117 139.4,114.1 138.5,111.1 137.5,108 136.5,104.8 135.4,101.4 134.2,97.8 133,94.1 131.7,90.2 130.4,86.1 128.9,81.8 127.4,77.3 125.8,72.6 124.1,67.6 122.4,62.4 120.5,57 118.6,51.2 116.5,45.2 114.3,38.9 112,32.3 109.6,25.4 107.1,18.1"/><polyline stroke="#38b6ff" stroke-width="2.2" points="180,165 180,163.9 180.1,162.8 180.2,161.6 180.4,160.5 180.6,159.4 180.9,158.2 181.2,157 181.6,155.8 182.1,154.6 182.6,153.3 183.1,152.1 183.7,150.8 184.4,149.4 185.1,148 185.9,146.6 186.7,145.1 187.7,143.6 188.7,142 189.7,140.4 190.9,138.7 192.1,137 193.4,135.1 194.7,133.2 196.2,131.2 197.8,129.2 199.4,127 201.2,124.8 203,122.4 205,120 207,117.4 209.2,114.7 211.5,111.9 214,108.9 216.6,105.8 219.3,102.6 222.1,99.2 225.2,95.7 228.4,91.9 231.7,88 235.2,83.9 239,79.6 242.9,75.1 247,70.3 251.4,65.3 255.9,60.1 260.7,54.6 265.8,48.8 271.1,42.8 276.7,36.4 282.6,29.7 288.9,22.7 295.4,15.3"/><polyline stroke="#38b6ff" stroke-width="2.2" points="140,165 140,163.9 139.9,162.8 139.8,161.6 139.6,160.5 139.4,159.4 139.1,158.2 138.8,157 138.4,155.8 137.9,154.6 137.4,153.3 136.9,152.1 136.3,150.8 135.6,149.4 134.9,148 134.1,146.6 133.3,145.1 132.3,143.6 131.3,142 130.3,140.4 129.1,138.7 127.9,137 126.6,135.1 125.3,133.2 123.8,131.2 122.2,129.2 120.6,127 118.8,124.8 117,122.4 115,120 113,117.4 110.8,114.7 108.5,111.9 106,108.9 103.4,105.8 100.7,102.6 97.9,99.2 94.8,95.7 91.6,91.9 88.3,88 84.8,83.9 81,79.6 77.1,75.1 73,70.3 68.6,65.3 64.1,60.1 59.3,54.6 54.2,48.8 48.9,42.8 43.3,36.4 37.4,29.7 31.1,22.7 24.6,15.3"/><g fill="currentColor" stroke="none"><circle cx="130" cy="165" r="4"/><circle cx="190" cy="165" r="4"/><text x="130" y="181" font-size="12" text-anchor="middle">S₁</text><text x="190" y="181" font-size="12" text-anchor="middle">S₂</text><text x="164" y="14" font-size="11" text-anchor="start" fill="#38b6ff">k = 0</text></g></svg>`,
      caption: r`Hai nguồn kết hợp S₁, S₂ phát sóng tròn (các vòng tròn mảnh là đỉnh sóng). Các đường màu là những đường cực đại có dạng hypebol; đường trung trực của S₁S₂ là cực đại ứng với k = 0. Xen giữa các đường cực đại là các đường cực tiểu.`,
    },
    { type: "heading", text: "Vị trí cực đại và cực tiểu" },
    {
      type: "text",
      text: r`Xét điểm $M$ cách hai nguồn lần lượt $d_1$ và $d_2$. Hai sóng tới $M$ đi những quãng đường khác nhau nên lệch pha nhau $\Delta\varphi = \dfrac{2\pi(d_2 - d_1)}{\lambda}$. Nếu hai sóng tới cùng pha, chúng tăng cường nhau. Nếu tới ngược pha, chúng triệt tiêu nhau.`,
    },
    {
      type: "key",
      title: "Điều kiện cực đại, cực tiểu (hai nguồn cùng pha)",
      text: r`Cực đại giao thoa: $d_2 - d_1 = k\lambda$ ($k = 0, \pm 1, \pm 2, \ldots$), hiệu đường đi bằng một số nguyên lần bước sóng. Cực tiểu giao thoa: $d_2 - d_1 = \left(k + \dfrac{1}{2}\right)\lambda$, hiệu đường đi bằng một số bán nguyên lần bước sóng. Trên đoạn $S_1S_2$, hai cực đại (hoặc hai cực tiểu) liên tiếp cách nhau $\dfrac{\lambda}{2}$.`,
    },
    {
      type: "example",
      q: r`Hai nguồn kết hợp $S_1$, $S_2$ trên mặt nước dao động cùng pha với tần số $20\ \mathrm{Hz}$. Tốc độ truyền sóng là $40\ \mathrm{cm/s}$. Điểm $M$ cách hai nguồn $12\ \mathrm{cm}$ và $16\ \mathrm{cm}$; điểm $N$ cách hai nguồn $10\ \mathrm{cm}$ và $13\ \mathrm{cm}$. Mỗi điểm dao động cực đại hay cực tiểu?`,
      steps: [
        r`Bước sóng: $\lambda = \dfrac{v}{f} = \dfrac{40}{20} = 2\ \mathrm{cm}$.`,
        r`Tại $M$: $d_2 - d_1 = 16 - 12 = 4\ \mathrm{cm} = 2\lambda$. Số nguyên lần bước sóng nên $M$ là cực đại (ứng với $k = 2$).`,
        r`Tại $N$: $d_2 - d_1 = 13 - 10 = 3\ \mathrm{cm} = 1{,}5\lambda$. Số bán nguyên lần bước sóng nên $N$ là cực tiểu.`,
        r`Vậy $M$ dao động với biên độ cực đại, $N$ dao động với biên độ cực tiểu.`,
      ],
    },
    {
      type: "example",
      q: r`Hai nguồn kết hợp cùng pha $S_1$, $S_2$ cách nhau $9\ \mathrm{cm}$ trên mặt nước, bước sóng $2\ \mathrm{cm}$. Trên đoạn $S_1S_2$ có bao nhiêu điểm dao động với biên độ cực đại?`,
      steps: [
        r`Điểm $M$ trên đoạn $S_1S_2$ có $d_1 + d_2 = 9\ \mathrm{cm}$, nên $-9 < d_2 - d_1 < 9$ (không tính hai nguồn).`,
        r`Cực đại: $d_2 - d_1 = 2k$, suy ra $-9 < 2k < 9$, tức là $-4{,}5 < k < 4{,}5$.`,
        r`$k$ nguyên nhận các giá trị $-4, -3, \ldots, 3, 4$: có 9 giá trị.`,
        r`Trên đoạn $S_1S_2$ có 9 điểm dao động cực đại.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Giao thoa cần hai nguồn kết hợp: cùng tần số, độ lệch pha không đổi. Hai nguồn cùng pha: cực đại khi $d_2 - d_1 = k\lambda$, cực tiểu khi $d_2 - d_1 = \left(k + \dfrac{1}{2}\right)\lambda$. Đường trung trực của $S_1S_2$ là cực đại. Trên $S_1S_2$, hai cực đại liên tiếp cách nhau $\dfrac{\lambda}{2}$. Số cực đại trên $S_1S_2$ là số giá trị nguyên $k$ thoả $-\dfrac{S_1S_2}{\lambda} < k < \dfrac{S_1S_2}{\lambda}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ hai cực đại liên tiếp trên $S_1S_2$ cách nhau một bước sóng. Chúng cách nhau $\dfrac{\lambda}{2}$.`,
        r`Lỗi hay gặp: dùng điều kiện cực đại $d_2 - d_1 = k\lambda$ cho hai nguồn ngược pha. Khi hai nguồn ngược pha, điều kiện cực đại và cực tiểu đổi chỗ cho nhau.`,
        r`Lỗi hay gặp: nghĩ điểm cực tiểu luôn đứng yên. Điểm cực tiểu chỉ đứng yên khi hai sóng tới có biên độ bằng nhau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hai nguồn sóng kết hợp là hai nguồn dao động`,
      options: [
        r`cùng phương, cùng tần số và có độ lệch pha không đổi theo thời gian.`,
        r`cùng biên độ nhưng tần số khác nhau.`,
        r`cùng tần số và độ lệch pha thay đổi liên tục theo thời gian.`,
        r`đặt rất gần nhau trong cùng một môi trường.`,
      ],
      answer: 0,
      explain: r`Hai nguồn kết hợp phải dao động cùng phương, cùng tần số và có độ lệch pha không đổi. Biên độ không cần bằng nhau, khoảng cách giữa hai nguồn không quyết định.`,
    },
    {
      kind: "choice",
      q: r`Trên mặt nước có hai nguồn kết hợp dao động cùng pha, bước sóng $3\ \mathrm{cm}$. Điểm $M$ cách hai nguồn lần lượt $10\ \mathrm{cm}$ và $17{,}5\ \mathrm{cm}$. Điểm $M$`,
      options: [
        r`dao động cực đại, ứng với $k = 2$.`,
        r`dao động cực đại, ứng với $k = 3$.`,
        r`dao động cực tiểu.`,
        r`dao động với biên độ bằng tổng biên độ hai sóng.`,
      ],
      answer: 2,
      steps: [
        r`$d_2 - d_1 = 17{,}5 - 10 = 7{,}5\ \mathrm{cm}$.`,
        r`$\dfrac{d_2 - d_1}{\lambda} = \dfrac{7{,}5}{3} = 2{,}5$: số bán nguyên.`,
        r`Vậy $M$ là điểm cực tiểu (ứng với $k = 2$ trong $\left(k + \dfrac{1}{2}\right)\lambda$).`,
      ],
    },
    {
      kind: "tf",
      q: r`Hai nguồn kết hợp $S_1$, $S_2$ trên mặt nước cách nhau $7\ \mathrm{cm}$, dao động cùng pha với tần số $25\ \mathrm{Hz}$. Tốc độ truyền sóng là $50\ \mathrm{cm/s}$.`,
      statements: [
        { text: r`Bước sóng là $2\ \mathrm{cm}$.`, answer: true, explain: r`$\lambda = \dfrac{v}{f} = \dfrac{50}{25} = 2\ \mathrm{cm}$.` },
        { text: r`Trung điểm của $S_1S_2$ là một điểm cực tiểu.`, answer: false, explain: r`Tại trung điểm $d_2 - d_1 = 0 = 0 \cdot \lambda$, nên đó là cực đại ($k = 0$).` },
        { text: r`Trên đoạn $S_1S_2$, hai điểm cực đại liên tiếp cách nhau $2\ \mathrm{cm}$.`, answer: false, explain: r`Hai cực đại liên tiếp trên $S_1S_2$ cách nhau $\dfrac{\lambda}{2} = 1\ \mathrm{cm}$.` },
        {
          text: r`Trên đoạn $S_1S_2$ có 7 điểm dao động cực đại.`,
          answer: true,
          steps: [r`$-\dfrac{7}{2} < k < \dfrac{7}{2}$, tức là $-3{,}5 < k < 3{,}5$.`, r`$k = -3, -2, \ldots, 3$: có 7 giá trị. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Trong thí nghiệm giao thoa sóng nước với hai nguồn cùng pha có tần số $15\ \mathrm{Hz}$, trên đoạn nối hai nguồn, khoảng cách giữa 5 điểm cực đại liên tiếp là $6\ \mathrm{cm}$. Tốc độ truyền sóng bằng bao nhiêu cm/s?`,
      answer: "45",
      steps: [
        r`Giữa 5 cực đại liên tiếp có 4 khoảng, mỗi khoảng $\dfrac{\lambda}{2}$: $4 \cdot \dfrac{\lambda}{2} = 6\ \mathrm{cm}$.`,
        r`$\lambda = 3\ \mathrm{cm}$.`,
        r`$v = \lambda f = 3 \cdot 15 = 45\ \mathrm{cm/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hai nguồn kết hợp cùng pha trên mặt nước cách nhau $10\ \mathrm{cm}$, bước sóng $1{,}6\ \mathrm{cm}$. Trên đoạn nối hai nguồn có bao nhiêu điểm dao động với biên độ cực đại?`,
      answer: "13",
      steps: [
        r`Điều kiện: $-\dfrac{10}{1{,}6} < k < \dfrac{10}{1{,}6}$, tức là $-6{,}25 < k < 6{,}25$.`,
        r`$k$ nguyên: $-6, -5, \ldots, 5, 6$.`,
        r`Có $2 \cdot 6 + 1 = 13$ điểm cực đại.`,
      ],
    },
  ],
};

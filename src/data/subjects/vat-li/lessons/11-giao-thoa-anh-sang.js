// Vật lí 11, chương 2: Giao thoa ánh sáng: thí nghiệm Young.
const r = String.raw;

export default {
  title: "Giao thoa ánh sáng: thí nghiệm Young",
  goals: [
    r`Mô tả được thí nghiệm Young về giao thoa ánh sáng và nêu được ý nghĩa: ánh sáng có tính chất sóng.`,
    r`Viết được công thức khoảng vân $i = \dfrac{\lambda D}{a}$.`,
    r`Xác định được vị trí vân sáng $x = ki$ và vân tối trên màn.`,
    r`Tính được bước sóng ánh sáng từ số liệu đo khoảng vân.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ánh sáng cộng ánh sáng có thể ra bóng tối không? Năm 1801, Thomas Young chiếu ánh sáng qua hai khe hẹp và thấy trên màn những vạch sáng, tối xen kẽ đều đặn. Thí nghiệm đơn giản đó chứng tỏ ánh sáng là sóng, và còn cho phép đo được bước sóng của nó.`,
    },
    { type: "heading", text: "Thí nghiệm Young" },
    {
      type: "text",
      text: r`Ánh sáng đơn sắc (một màu, một bước sóng) từ nguồn chiếu vào một tấm chắn có hai khe hẹp $S_1$, $S_2$ song song, rất gần nhau. Hai khe nhận ánh sáng từ cùng một nguồn nên trở thành hai nguồn kết hợp. Trên màn đặt cách tấm chắn một khoảng $D$, ta thấy các vạch sáng và vạch tối xen kẽ, cách đều nhau, gọi là vân giao thoa.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 215" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="110" y1="20" x2="110" y2="83"/><line x1="110" y1="89" x2="110" y2="111"/><line x1="110" y1="117" x2="110" y2="180"/><line x1="290" y1="20" x2="290" y2="180"/><circle cx="40" cy="100" r="6"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="46" y1="100" x2="110" y2="86"/><line x1="46" y1="100" x2="110" y2="114"/><line x1="110" y1="100" x2="290" y2="100"/></g><line x1="110" y1="86" x2="290" y2="52" stroke="#38b6ff" stroke-width="1.6"/><line x1="110" y1="114" x2="290" y2="52" stroke="#38b6ff" stroke-width="1.6"/><g fill="currentColor" stroke="none"><rect x="291" y="24" width="8" height="8"/><rect x="291" y="48" width="8" height="8"/><rect x="291" y="72" width="8" height="8"/><rect x="291" y="96" width="8" height="8"/><rect x="291" y="120" width="8" height="8"/><rect x="291" y="144" width="8" height="8"/><rect x="291" y="168" width="8" height="8"/></g><line x1="120" y1="190" x2="280" y2="190" stroke-width="1.2"/><line x1="306" y1="56" x2="306" y2="96" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M110 190 l10 -4.5 v9 z"/><path d="M290 190 l-10 -4.5 v9 z"/><path d="M306 52 l-4.5 10 h9 z"/><path d="M306 100 l-4.5 -10 h9 z"/><text x="200" y="205" font-size="13" text-anchor="middle">D</text><text x="316" y="80" font-size="13" text-anchor="start">x</text><text x="122" y="80" font-size="11" text-anchor="start">S₁</text><text x="122" y="128" font-size="11" text-anchor="start">S₂</text><text x="100" y="104" font-size="12" text-anchor="end">a</text><text x="40" y="124" font-size="11" text-anchor="middle">nguồn</text><text x="276" y="48" font-size="12" text-anchor="end">M</text><text x="304" y="118" font-size="11" text-anchor="start">O</text><text x="290" y="14" font-size="11" text-anchor="middle">màn</text></g></svg>`,
      caption: r`Sơ đồ thí nghiệm Young: hai khe S₁, S₂ cách nhau a, màn cách hai khe D. Ánh sáng từ hai khe gặp nhau tại M trên màn. O là vân sáng trung tâm, x là khoảng cách từ O đến M. Các ô đậm trên màn là vân sáng.`,
    },
    {
      type: "text",
      text: r`Giống giao thoa sóng nước: tại $M$, nếu hiệu đường đi $d_2 - d_1 = k\lambda$ thì hai sóng ánh sáng tăng cường nhau, ta có vân sáng. Nếu $d_2 - d_1 = \left(k + \dfrac{1}{2}\right)\lambda$ thì chúng triệt tiêu nhau, ta có vân tối. Khi $a$ rất nhỏ so với $D$, hiệu đường đi xấp xỉ $d_2 - d_1 \approx \dfrac{ax}{D}$.`,
    },
    { type: "heading", text: "Khoảng vân và vị trí vân" },
    {
      type: "key",
      title: "Khoảng vân",
      text: r`Khoảng vân $i$ là khoảng cách giữa hai vân sáng (hoặc hai vân tối) liên tiếp: $i = \dfrac{\lambda D}{a}$. Trong đó $\lambda$ là bước sóng ánh sáng, $D$ là khoảng cách từ hai khe đến màn, $a$ là khoảng cách giữa hai khe, tất cả cùng đơn vị độ dài.`,
    },
    {
      type: "key",
      title: "Vị trí vân sáng, vân tối",
      text: r`Vân sáng: $x = ki$ ($k = 0, \pm 1, \pm 2, \ldots$). Vân sáng trung tâm ở $x = 0$; $|k|$ là bậc của vân sáng. Vân tối: $x = \left(k + \dfrac{1}{2}\right)i$; vân tối thứ $n$ tính từ vân trung tâm ($n = 1, 2, \ldots$) cách vân trung tâm $\left(n - \dfrac{1}{2}\right)i$.`,
    },
    {
      type: "example",
      q: r`Trong thí nghiệm Young, khoảng cách giữa hai khe là $1\ \mathrm{mm}$, khoảng cách từ hai khe đến màn là $2\ \mathrm{m}$, ánh sáng có bước sóng $0{,}6\ \mu\mathrm{m}$. Tính khoảng vân, khoảng cách từ vân trung tâm đến vân sáng bậc 3 và đến vân tối thứ 3.`,
      steps: [
        r`Đổi: $a = 10^{-3}\ \mathrm{m}$, $\lambda = 0{,}6 \cdot 10^{-6}\ \mathrm{m}$, $D = 2\ \mathrm{m}$.`,
        r`$i = \dfrac{\lambda D}{a} = \dfrac{0{,}6 \cdot 10^{-6} \cdot 2}{10^{-3}} = 1{,}2 \cdot 10^{-3}\ \mathrm{m} = 1{,}2\ \mathrm{mm}$.`,
        r`Vân sáng bậc 3: $x = 3i = 3 \cdot 1{,}2 = 3{,}6\ \mathrm{mm}$.`,
        r`Vân tối thứ 3: $x = (3 - 0{,}5)i = 2{,}5 \cdot 1{,}2 = 3\ \mathrm{mm}$.`,
      ],
    },
    { type: "heading", text: "Đo bước sóng ánh sáng" },
    {
      type: "text",
      text: r`Từ $i = \dfrac{\lambda D}{a}$ suy ra $\lambda = \dfrac{ia}{D}$. Khoảng vân rất nhỏ, nên người ta đo khoảng cách giữa nhiều vân sáng liên tiếp rồi chia cho số khoảng vân để giảm sai số. Giữa $n$ vân sáng liên tiếp có $(n - 1)$ khoảng vân.`,
    },
    {
      type: "example",
      q: r`Trong thí nghiệm Young, hai khe cách nhau $0{,}6\ \mathrm{mm}$, màn cách hai khe $1{,}2\ \mathrm{m}$. Khoảng cách giữa 6 vân sáng liên tiếp đo được là $5\ \mathrm{mm}$. Tính bước sóng ánh sáng.`,
      steps: [
        r`6 vân sáng liên tiếp có 5 khoảng vân: $5i = 5\ \mathrm{mm}$, nên $i = 1\ \mathrm{mm} = 10^{-3}\ \mathrm{m}$.`,
        r`$\lambda = \dfrac{ia}{D} = \dfrac{10^{-3} \cdot 0{,}6 \cdot 10^{-3}}{1{,}2}$.`,
        r`$\lambda = 5 \cdot 10^{-7}\ \mathrm{m} = 0{,}5\ \mu\mathrm{m}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Thí nghiệm Young chứng tỏ ánh sáng có tính chất sóng. Khoảng vân $i = \dfrac{\lambda D}{a}$. Vân sáng: $x = ki$, vân trung tâm là vân sáng. Vân tối: $x = \left(k + \dfrac{1}{2}\right)i$. Đo bước sóng: $\lambda = \dfrac{ia}{D}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: không đổi đơn vị. $a$ thường cho bằng mm, $\lambda$ bằng $\mu\mathrm{m}$ (bằng $10^{-6}\ \mathrm{m}$), $D$ bằng m. Đổi hết ra mét trước khi tính.`,
        r`Lỗi hay gặp: đếm $n$ vân sáng liên tiếp rồi chia cho $n$. Phải chia cho $(n - 1)$ khoảng vân.`,
        r`Lỗi hay gặp: nghĩ vân trung tâm là vân tối. Tại $O$, hiệu đường đi bằng 0 nên đó luôn là vân sáng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong thí nghiệm Young về giao thoa ánh sáng, khoảng vân được tính bằng công thức`,
      options: [r`$i = \dfrac{\lambda a}{D}$.`, r`$i = \dfrac{\lambda D}{a}$.`, r`$i = \dfrac{aD}{\lambda}$.`, r`$i = \dfrac{a}{\lambda D}$.`],
      answer: 1,
      explain: r`Khoảng vân $i = \dfrac{\lambda D}{a}$: tỉ lệ thuận với bước sóng và khoảng cách đến màn, tỉ lệ nghịch với khoảng cách giữa hai khe.`,
    },
    {
      kind: "choice",
      q: r`Trong thí nghiệm Young, khoảng vân là $1{,}5\ \mathrm{mm}$. Vân sáng bậc 4 cách vân sáng trung tâm`,
      options: [r`$4{,}5\ \mathrm{mm}$.`, r`$5{,}25\ \mathrm{mm}$.`, r`$7{,}5\ \mathrm{mm}$.`, r`$6\ \mathrm{mm}$.`],
      answer: 3,
      steps: [r`Vân sáng bậc $k$ cách vân trung tâm $x = ki$.`, r`$x = 4 \cdot 1{,}5 = 6\ \mathrm{mm}$.`],
    },
    {
      kind: "tf",
      q: r`Trong thí nghiệm Young, hai khe cách nhau $1{,}2\ \mathrm{mm}$, màn cách hai khe $1{,}8\ \mathrm{m}$, ánh sáng có bước sóng $0{,}5\ \mu\mathrm{m}$.`,
      statements: [
        {
          text: r`Khoảng vân là $0{,}75\ \mathrm{mm}$.`,
          answer: true,
          steps: [r`$i = \dfrac{\lambda D}{a} = \dfrac{0{,}5 \cdot 10^{-6} \cdot 1{,}8}{1{,}2 \cdot 10^{-3}}$.`, r`$i = 7{,}5 \cdot 10^{-4}\ \mathrm{m} = 0{,}75\ \mathrm{mm}$. Phát biểu đúng.`],
        },
        { text: r`Vân trung tâm là một vân tối.`, answer: false, explain: r`Tại vân trung tâm, hiệu đường đi bằng 0, hai sóng tới cùng pha nên đó là vân sáng.` },
        { text: r`Điểm trên màn cách vân trung tâm $2{,}25\ \mathrm{mm}$ là vân sáng bậc 3.`, answer: true, explain: r`$\dfrac{x}{i} = \dfrac{2{,}25}{0{,}75} = 3$: số nguyên, nên đó là vân sáng bậc 3.` },
        { text: r`Nếu dời màn ra xa để $D$ tăng gấp đôi thì khoảng vân giảm còn một nửa.`, answer: false, explain: r`$i$ tỉ lệ thuận với $D$: $D$ tăng gấp đôi thì khoảng vân cũng tăng gấp đôi.` },
      ],
    },
    {
      kind: "short",
      q: r`Trong thí nghiệm Young, hai khe cách nhau $0{,}8\ \mathrm{mm}$, màn cách hai khe $2\ \mathrm{m}$. Khoảng cách giữa 7 vân sáng liên tiếp là $9\ \mathrm{mm}$. Bước sóng ánh sáng bằng bao nhiêu micrômét?`,
      answer: "0,6",
      steps: [
        r`7 vân sáng liên tiếp có 6 khoảng vân: $6i = 9\ \mathrm{mm}$, nên $i = 1{,}5\ \mathrm{mm}$.`,
        r`$\lambda = \dfrac{ia}{D} = \dfrac{1{,}5 \cdot 10^{-3} \cdot 0{,}8 \cdot 10^{-3}}{2}$.`,
        r`$\lambda = 6 \cdot 10^{-7}\ \mathrm{m} = 0{,}6\ \mu\mathrm{m}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong thí nghiệm Young, khoảng vân là $1{,}2\ \mathrm{mm}$. Khoảng cách giữa vân sáng bậc 2 và vân tối thứ 5 nằm cùng một phía so với vân trung tâm bằng bao nhiêu milimét?`,
      answer: "3",
      steps: [
        r`Vân sáng bậc 2: $x_1 = 2i = 2{,}4\ \mathrm{mm}$.`,
        r`Vân tối thứ 5: $x_2 = (5 - 0{,}5)i = 4{,}5 \cdot 1{,}2 = 5{,}4\ \mathrm{mm}$.`,
        r`Cùng phía nên khoảng cách là $x_2 - x_1 = 5{,}4 - 2{,}4 = 3\ \mathrm{mm}$.`,
      ],
    },
  ],
};

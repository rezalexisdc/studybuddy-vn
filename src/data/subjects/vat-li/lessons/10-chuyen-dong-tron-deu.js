// Vật lí 10, chương 6: Động học của chuyển động tròn đều.
const r = String.raw;

export default {
  title: "Động học của chuyển động tròn đều",
  goals: [
    r`Đổi được số đo góc giữa độ và radian; tính được độ dài cung $s = r\theta$.`,
    r`Nêu được chuyển động tròn đều và các đại lượng tốc độ góc $\omega$, chu kì $T$, tần số $f$.`,
    r`Dùng được các công thức $\omega = \dfrac{2\pi}{T} = 2\pi f$ và $v = \omega r$.`,
    r`Nêu được vận tốc trong chuyển động tròn đều có hướng tiếp tuyến với quỹ đạo.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Cánh quạt quay, bánh xe đạp quay, Trái Đất tự quay quanh trục. Trên cánh quạt, điểm ở mép ngoài và điểm gần trục cùng quay hết một vòng trong cùng một thời gian, nhưng điểm ở mép đi được quãng đường dài hơn nhiều. Bài này giúp em mô tả cả hai kiểu "nhanh" đó.`,
    },
    { type: "heading", text: "Radian" },
    {
      type: "key",
      title: "Radian",
      text: r`Góc ở tâm $\theta$ chắn một cung có độ dài $s$ trên đường tròn bán kính $r$ có số đo $\theta = \dfrac{s}{r}$ (rad). Góc $1\ \mathrm{rad}$ chắn cung dài đúng bằng bán kính. Cả vòng tròn: $360^\circ = 2\pi\ \mathrm{rad}$, nên $180^\circ = \pi\ \mathrm{rad}$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="110" cy="118" r="70"/><path d="M180 118 A70 70 0 0 0 145.0 57.4" stroke="#38b6ff" stroke-width="3"/><line x1="110" y1="118" x2="180" y2="118"/><line x1="110" y1="118" x2="145.0" y2="57.4"/><path d="M132 118 A22 22 0 0 0 121.0 98.9" stroke-width="1.2"/><circle cx="145.0" cy="57.4" r="3.5" fill="currentColor"/><line x1="145.0" y1="57.4" x2="108.6" y2="36.4" stroke-width="2.2"/><path d="M101.7 32.4 L112.6 33.5 L108.1 41.3 z" fill="currentColor" stroke="none"/><text x="104" y="134" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">O</text><text x="144" y="110" font-size="13" text-anchor="start" fill="currentColor" stroke="none">θ</text><text x="145.0" y="134" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">r</text><text x="181.80633150012488" y="85.13699060498764" font-size="14" text-anchor="start" fill="currentColor" stroke="none">s</text><text x="95.69872981077808" y="36.37822173508929" font-size="14" text-anchor="end" fill="currentColor" stroke="none">v</text><text x="240" y="100" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">cung s = rθ</text><text x="240" y="122" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">v tiếp tuyến</text></svg>`,
      caption: r`Chất điểm chuyển động ngược chiều kim đồng hồ trên đường tròn tâm O, bán kính r. Bán kính quét góc θ thì chất điểm đi được cung s = rθ. Vận tốc v luôn tiếp tuyến với đường tròn.`,
    },
    {
      type: "example",
      q: r`Đổi góc $60^\circ$ ra radian. Tính độ dài cung mà góc ở tâm đó chắn trên đường tròn bán kính $2\ \mathrm{m}$.`,
      steps: [
        r`$\theta = 60^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{\pi}{3} \approx 1{,}05\ \mathrm{rad}$.`,
        r`$s = r\theta = 2 \cdot \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.`,
        r`$s \approx 2{,}09\ \mathrm{m}$.`,
      ],
    },
    { type: "heading", text: "Chuyển động tròn đều" },
    {
      type: "text",
      text: r`Chuyển động tròn đều là chuyển động có quỹ đạo tròn và tốc độ không đổi. Trong những khoảng thời gian bằng nhau, vật đi được những cung bằng nhau, và bán kính nối vật với tâm quét được những góc bằng nhau.`,
    },
    {
      type: "key",
      title: "Các đại lượng đặc trưng",
      text: r`Tốc độ góc: $\omega = \dfrac{\Delta\theta}{\Delta t}$ (rad/s). Chu kì $T$ (s): thời gian đi hết một vòng, $T = \dfrac{2\pi}{\omega}$. Tần số $f$ (Hz): số vòng đi được trong một giây, $f = \dfrac{1}{T}$, nên $\omega = 2\pi f$. Tốc độ (tốc độ dài): $v = \omega r$ (m/s).`,
    },
    {
      type: "text",
      text: r`Mọi điểm trên một vật rắn quay đều có cùng $\omega$, $T$, $f$. Nhưng tốc độ dài $v = \omega r$ tỉ lệ với khoảng cách $r$ tới trục quay: điểm càng xa trục, chạy càng nhanh. Vận tốc có độ lớn không đổi nhưng hướng luôn thay đổi, luôn tiếp tuyến với quỹ đạo.`,
    },
    {
      type: "example",
      q: r`Một chiếc quạt quay đều 300 vòng/phút. Cánh quạt dài $25\ \mathrm{cm}$ tính từ trục. Tính tần số, chu kì, tốc độ góc của cánh quạt và tốc độ dài của điểm ở đầu cánh.`,
      steps: [
        r`Tần số: $f = \dfrac{300}{60} = 5\ \mathrm{Hz}$ (5 vòng mỗi giây).`,
        r`Chu kì: $T = \dfrac{1}{f} = 0{,}2\ \mathrm{s}$.`,
        r`Tốc độ góc: $\omega = 2\pi f = 10\pi \approx 31{,}4\ \mathrm{rad/s}$.`,
        r`Tốc độ dài ở đầu cánh: $v = \omega r = 10\pi \cdot 0{,}25 \approx 7{,}85\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$\theta = \dfrac{s}{r}$; $180^\circ = \pi\ \mathrm{rad}$. Chuyển động tròn đều: $\omega = \dfrac{2\pi}{T} = 2\pi f$, $v = \omega r$. Các điểm trên cùng vật quay có cùng $\omega$; điểm xa trục có $v$ lớn hơn. Vận tốc luôn tiếp tuyến với quỹ đạo.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: để góc ở độ khi dùng $s = r\theta$ hay $v = \omega r$. Góc phải ở radian.`,
        r`Lỗi hay gặp: nhầm "vòng/phút" với "vòng/giây". Muốn có tần số (Hz) thì chia số vòng/phút cho 60.`,
        r`Lỗi hay gặp: nghĩ chuyển động tròn đều có vận tốc không đổi. Chỉ tốc độ (độ lớn) không đổi; hướng của vận tốc luôn thay đổi.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Góc $1\ \mathrm{rad}$ là góc ở tâm của đường tròn chắn một cung có độ dài`,
      options: [r`bằng bán kính đường tròn.`, r`bằng đường kính đường tròn.`, r`bằng $\dfrac{1}{360}$ chu vi đường tròn.`, r`bằng $\pi$ lần bán kính.`],
      answer: 0,
      explain: r`Từ $\theta = \dfrac{s}{r}$: $\theta = 1\ \mathrm{rad}$ khi $s = r$. Góc chắn cung bằng $\dfrac{1}{360}$ chu vi là $1^\circ$; góc chắn cung bằng $\pi r$ là $\pi\ \mathrm{rad} = 180^\circ$.`,
    },
    {
      kind: "choice",
      q: r`Góc $135^\circ$ đổi ra radian là`,
      options: [r`$\dfrac{2\pi}{3}$.`, r`$\dfrac{3\pi}{2}$.`, r`$\dfrac{3\pi}{4}$.`, r`$\dfrac{5\pi}{6}$.`],
      answer: 2,
      steps: [r`$\theta = 135^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{135}{180}\pi$.`, r`Rút gọn $\dfrac{135}{180} = \dfrac{3}{4}$, nên $\theta = \dfrac{3\pi}{4}\ \mathrm{rad}$.`],
    },
    {
      kind: "tf",
      q: r`Trái Đất tự quay đều quanh trục với chu kì 24 giờ. Bán kính Trái Đất khoảng $6400\ \mathrm{km}$. Xét một điểm trên đường xích đạo.`,
      statements: [
        { text: r`Chu kì quay của điểm đó là $86\,400\ \mathrm{s}$.`, answer: true, steps: [r`$T = 24 \cdot 3600 = 86\,400\ \mathrm{s}$. Phát biểu đúng.`] },
        { text: r`Tốc độ góc của điểm đó xấp xỉ $7{,}27 \cdot 10^{-5}\ \mathrm{rad/s}$.`, answer: true, steps: [r`$\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{86\,400}$.`, r`$\omega \approx 7{,}27 \cdot 10^{-5}\ \mathrm{rad/s}$. Phát biểu đúng.`] },
        {
          text: r`Tốc độ dài của điểm đó xấp xỉ $465\ \mathrm{km/h}$.`,
          answer: false,
          steps: [
            r`$v = \omega r = 7{,}27 \cdot 10^{-5} \cdot 6{,}4 \cdot 10^6 \approx 465\ \mathrm{m/s}$.`,
            r`Đổi: $465 \cdot 3{,}6 \approx 1675\ \mathrm{km/h}$.`,
            r`$465$ là tốc độ tính bằng m/s, không phải km/h. Phát biểu sai.`,
          ],
        },
        { text: r`Một điểm ở Hà Nội có cùng tốc độ góc nhưng tốc độ dài lớn hơn một điểm ở xích đạo.`, answer: false, explain: r`Mọi điểm trên Trái Đất có cùng tốc độ góc. Nhưng Hà Nội ở gần trục quay hơn xích đạo (bán kính vòng tròn nó vạch ra nhỏ hơn), nên $v = \omega r$ nhỏ hơn.` },
      ],
    },
    {
      kind: "short",
      q: r`Một xe đạp chạy đều với tốc độ $7\ \mathrm{m/s}$, bánh xe có bán kính $0{,}35\ \mathrm{m}$ lăn không trượt. Khi đó tốc độ dài của một điểm trên vành bánh (so với trục bánh xe) bằng tốc độ của xe. Tốc độ góc của bánh xe bằng bao nhiêu rad/s?`,
      answer: "20",
      steps: [r`$v = \omega r$, nên $\omega = \dfrac{v}{r}$.`, r`$\omega = \dfrac{7}{0{,}35} = 20\ \mathrm{rad/s}$.`],
    },
    {
      kind: "short",
      q: r`Một đĩa than quay đều 45 vòng/phút. Tốc độ dài của một điểm trên đĩa cách tâm $10\ \mathrm{cm}$ bằng bao nhiêu m/s? (Làm tròn đến hai chữ số thập phân.)`,
      answer: "0,47",
      steps: [
        r`Tần số: $f = \dfrac{45}{60} = 0{,}75\ \mathrm{Hz}$.`,
        r`Tốc độ góc: $\omega = 2\pi f = 1{,}5\pi \approx 4{,}712\ \mathrm{rad/s}$.`,
        r`$v = \omega r = 4{,}712 \cdot 0{,}1 \approx 0{,}471\ \mathrm{m/s}$.`,
        r`Làm tròn: $v \approx 0{,}47\ \mathrm{m/s}$.`,
      ],
    },
  ],
};

// Vật lí 12, chương 3: Đại cương về dòng điện xoay chiều.
const r = String.raw;

export default {
  title: "Đại cương về dòng điện xoay chiều",
  goals: [
    r`Nêu được dòng điện xoay chiều là gì và viết được biểu thức $i = I_0\cos(\omega t + \varphi)$.`,
    r`Đọc được biên độ, tần số góc, chu kì, tần số, pha ban đầu từ biểu thức hoặc đồ thị.`,
    r`Tính được giá trị hiệu dụng $I = \dfrac{I_0}{\sqrt{2}}$, $U = \dfrac{U_0}{\sqrt{2}}$ và công suất toả nhiệt trên điện trở.`,
    r`Giải thích được vì sao khung dây quay đều trong từ trường tạo ra suất điện động xoay chiều.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ổ điện trong nhà em ghi "220 V – 50 Hz". Con số 220 V không phải là điện áp lúc nào cũng có: điện áp ở ổ cắm đổi chiều 100 lần mỗi giây và có lúc lên tới hơn 310 V. Bài này giải thích 220 V và 50 Hz nghĩa là gì.`,
    },
    { type: "heading", text: "Dòng điện xoay chiều" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Dòng điện xoay chiều (hình sin) là dòng điện có cường độ biến thiên điều hoà theo thời gian: $i = I_0\cos(\omega t + \varphi)$. Trong đó $i$ là cường độ tức thời, $I_0 > 0$ là cường độ cực đại, $\omega$ (rad/s) là tần số góc, $\varphi$ là pha ban đầu. Chu kì $T = \dfrac{2\pi}{\omega}$, tần số $f = \dfrac{1}{T} = \dfrac{\omega}{2\pi}$.`,
    },
    {
      type: "text",
      text: r`Điện áp xoay chiều cũng có dạng tương tự: $u = U_0\cos(\omega t + \varphi_u)$. Trong mỗi chu kì, dòng điện đổi chiều hai lần. Điện lưới Việt Nam có tần số $f = 50\ \mathrm{Hz}$, nên dòng điện đổi chiều 100 lần mỗi giây.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 190" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="95" x2="315" y2="95"/><line x1="40" y1="175" x2="40" y2="12"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="35" x2="280" y2="35"/><line x1="40" y1="155" x2="280" y2="155"/><line x1="280" y1="35" x2="280" y2="95"/></g><polyline stroke="#38b6ff" stroke-width="2.4" points="40,35 50,43 60,65 70,95 80,125 90,147 100,155 110,147 120,125 130,95 140,65 150,43 160,35 170,43 180,65 190,95 200,125 210,147 220,155 230,147 240,125 250,95 260,65 270,43 280,35"/><g fill="currentColor" stroke="none"><path d="M322 95 l-10 -4.500 v9 z"/><path d="M40 5 l-4.500 10 h9 z"/><text x="32" y="39" font-size="12" text-anchor="end">I₀</text><text x="32" y="159" font-size="12" text-anchor="end">−I₀</text><text x="32" y="99" font-size="12" text-anchor="end">0</text><text x="160" y="112" font-size="12" text-anchor="middle">T</text><text x="280" y="112" font-size="12" text-anchor="middle">2T</text><text x="312" y="115" font-size="12" text-anchor="end">t</text><text x="50" y="14" font-size="12">i</text></g></svg>`,
      caption: r`Đồ thị $i = I_0\cos\omega t$: sau mỗi chu kì $T$, dòng điện lặp lại như cũ. Phần đồ thị nằm dưới trục $t$ ứng với dòng điện chạy theo chiều ngược lại.`,
    },
    { type: "heading", text: "Tạo ra suất điện động xoay chiều" },
    {
      type: "text",
      text: r`Cho một khung dây phẳng gồm $N$ vòng, diện tích mỗi vòng $S$, quay đều với tốc độ góc $\omega$ quanh một trục nằm trong mặt khung và vuông góc với từ trường đều $\vec{B}$. Góc giữa pháp tuyến của khung và $\vec{B}$ là $\alpha = \omega t$, nên từ thông qua mỗi vòng là $\Phi = BS\cos\omega t$ luôn biến thiên. Theo định luật Faraday, trong khung xuất hiện suất điện động cảm ứng $e = N\omega BS\sin\omega t$.`,
    },
    {
      type: "key",
      title: "Suất điện động của khung dây quay",
      text: r`$e = E_0\sin\omega t$ với $E_0 = N\omega BS$. Suất điện động biến thiên điều hoà cùng tần số với chuyển động quay của khung. Đây là nguyên tắc của máy phát điện xoay chiều.`,
    },
    {
      type: "example",
      q: r`Một khung dây có 200 vòng, mỗi vòng diện tích $50\ \mathrm{cm^2}$, quay đều với tốc độ 50 vòng/giây quanh trục vuông góc với từ trường đều $B = 0{,}1\ \mathrm{T}$. Tính suất điện động cực đại trong khung (lấy $\pi \approx 3{,}14$).`,
      steps: [
        r`Đổi $S = 50\ \mathrm{cm^2} = 5 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`Tần số quay $f = 50$ vòng/s nên $\omega = 2\pi f = 100\pi \approx 314\ \mathrm{rad/s}$.`,
        r`$E_0 = N\omega BS = 200 \cdot 314 \cdot 0{,}1 \cdot 5 \cdot 10^{-3}$.`,
        r`$E_0 \approx 31{,}4\ \mathrm{V}$.`,
      ],
    },
    { type: "heading", text: "Giá trị hiệu dụng" },
    {
      type: "text",
      text: r`Cho dòng điện xoay chiều và dòng điện không đổi lần lượt chạy qua cùng một điện trở trong cùng một khoảng thời gian dài. Nếu nhiệt lượng toả ra bằng nhau thì cường độ dòng điện không đổi đó gọi là cường độ hiệu dụng $I$ của dòng điện xoay chiều. Tính toán cho dòng điện hình sin cho kết quả $I = \dfrac{I_0}{\sqrt{2}}$.`,
    },
    {
      type: "key",
      title: "Giá trị hiệu dụng",
      text: r`$I = \dfrac{I_0}{\sqrt{2}}$, $U = \dfrac{U_0}{\sqrt{2}}$, $E = \dfrac{E_0}{\sqrt{2}}$. Các số ghi trên thiết bị điện, số chỉ của ampe kế và vôn kế xoay chiều đều là giá trị hiệu dụng. Công suất toả nhiệt trung bình trên điện trở $R$: $P = I^2R = \dfrac{U^2}{R}$, dùng giá trị hiệu dụng giống như với dòng điện không đổi.`,
    },
    {
      type: "example",
      q: r`Điện áp ở ổ cắm có biểu thức $u = 220\sqrt{2}\cos(100\pi t)\ \mathrm{V}$. Mắc vào ổ cắm một bàn là coi như điện trở $R = 55\ \Omega$. Tìm điện áp hiệu dụng, tần số, cường độ dòng điện hiệu dụng và công suất của bàn là.`,
      steps: [
        r`Đọc biểu thức: $U_0 = 220\sqrt{2}\ \mathrm{V}$, $\omega = 100\pi\ \mathrm{rad/s}$.`,
        r`Điện áp hiệu dụng: $U = \dfrac{U_0}{\sqrt{2}} = 220\ \mathrm{V}$. Tần số: $f = \dfrac{\omega}{2\pi} = 50\ \mathrm{Hz}$.`,
        r`Cường độ hiệu dụng: $I = \dfrac{U}{R} = \dfrac{220}{55} = 4\ \mathrm{A}$.`,
        r`Công suất: $P = UI = 220 \cdot 4 = 880\ \mathrm{W}$.`,
      ],
    },
    {
      type: "text",
      text: r`Dòng điện xoay chiều có thể gây các tác dụng nhiệt, quang, từ, sinh lí giống dòng điện không đổi. Vì điện áp tức thời có thể lớn hơn nhiều so với điện áp hiệu dụng ($U_0 = 220\sqrt{2} \approx 311\ \mathrm{V}$ ở điện lưới), cần tuân thủ quy tắc an toàn: không chạm vào dây trần, dùng cầu dao, aptomat và dây nối đất.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$i = I_0\cos(\omega t + \varphi)$, $\omega = 2\pi f = \dfrac{2\pi}{T}$. Khung dây quay đều: $E_0 = N\omega BS$. Hiệu dụng = cực đại chia $\sqrt{2}$. Công suất trên điện trở: $P = I^2R = \dfrac{U^2}{R}$ (giá trị hiệu dụng). Mỗi chu kì dòng điện đổi chiều 2 lần.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: lấy $f = \omega$. Với $\omega = 100\pi\ \mathrm{rad/s}$ thì $f = 50\ \mathrm{Hz}$, không phải $100\pi\ \mathrm{Hz}$.`,
        r`Lỗi hay gặp: dùng giá trị cực đại để tính công suất, ra kết quả gấp đôi.`,
        r`Lỗi hay gặp: nghĩ vôn kế xoay chiều chỉ giá trị cực đại. Vôn kế và ampe kế xoay chiều chỉ giá trị hiệu dụng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cường độ dòng điện $i = 4\cos(120\pi t)\ \mathrm{A}$ có tần số là`,
      options: [r`$120\ \mathrm{Hz}$.`, r`$60\ \mathrm{Hz}$.`, r`$120\pi\ \mathrm{Hz}$.`, r`$30\ \mathrm{Hz}$.`],
      answer: 1,
      steps: [r`Tần số góc $\omega = 120\pi\ \mathrm{rad/s}$.`, r`$f = \dfrac{\omega}{2\pi} = \dfrac{120\pi}{2\pi} = 60\ \mathrm{Hz}$.`],
    },
    {
      kind: "choice",
      q: r`Một ampe kế xoay chiều mắc nối tiếp trong mạch chỉ $2\ \mathrm{A}$. Cường độ dòng điện cực đại trong mạch là`,
      options: [r`$1\ \mathrm{A}$.`, r`$\sqrt{2}\ \mathrm{A}$.`, r`$2\ \mathrm{A}$.`, r`$2\sqrt{2}\ \mathrm{A}$.`],
      answer: 3,
      explain: r`Ampe kế xoay chiều chỉ giá trị hiệu dụng $I = 2\ \mathrm{A}$, nên $I_0 = I\sqrt{2} = 2\sqrt{2}\ \mathrm{A}$.`,
    },
    {
      kind: "tf",
      q: r`Điện áp xoay chiều $u = 100\sqrt{2}\cos(100\pi t)\ \mathrm{V}$ được đặt vào hai đầu một điện trở $R = 50\ \Omega$.`,
      statements: [
        { text: r`Điện áp hiệu dụng giữa hai đầu điện trở là $100\ \mathrm{V}$.`, answer: true, explain: r`$U = \dfrac{U_0}{\sqrt{2}} = \dfrac{100\sqrt{2}}{\sqrt{2}} = 100\ \mathrm{V}$.` },
        { text: r`Chu kì của điện áp là $0{,}02\ \mathrm{s}$.`, answer: true, explain: r`$T = \dfrac{2\pi}{\omega} = \dfrac{2\pi}{100\pi} = 0{,}02\ \mathrm{s}$.` },
        {
          text: r`Công suất toả nhiệt trên điện trở là $400\ \mathrm{W}$.`,
          answer: false,
          steps: [r`Dùng giá trị hiệu dụng: $P = \dfrac{U^2}{R} = \dfrac{100^2}{50} = 200\ \mathrm{W}$.`, r`$400\ \mathrm{W}$ là kết quả sai khi dùng $U_0$ thay cho $U$. Phát biểu sai.`],
        },
        { text: r`Trong một giây, dòng điện qua điện trở đổi chiều 50 lần.`, answer: false, explain: r`$f = 50\ \mathrm{Hz}$, mỗi chu kì đổi chiều 2 lần nên mỗi giây đổi chiều 100 lần.` },
      ],
    },
    {
      kind: "short",
      q: r`Một khung dây gồm 100 vòng, mỗi vòng có diện tích $400\ \mathrm{cm^2}$, quay đều quanh trục vuông góc với từ trường đều $B = 0{,}2\ \mathrm{T}$ với tốc độ góc $50\ \mathrm{rad/s}$. Suất điện động hiệu dụng trong khung bằng bao nhiêu vôn? (Làm tròn đến hàng đơn vị.)`,
      answer: "28",
      steps: [
        r`Đổi $S = 400\ \mathrm{cm^2} = 0{,}04\ \mathrm{m^2}$.`,
        r`$E_0 = N\omega BS = 100 \cdot 50 \cdot 0{,}2 \cdot 0{,}04 = 40\ \mathrm{V}$.`,
        r`$E = \dfrac{E_0}{\sqrt{2}} = \dfrac{40}{\sqrt{2}} \approx 28{,}3\ \mathrm{V}$.`,
        r`Làm tròn: $28\ \mathrm{V}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một ấm điện coi như điện trở thuần, ghi $220\ \mathrm{V} - 1\,100\ \mathrm{W}$, được dùng ở điện áp đúng định mức. Cường độ dòng điện cực đại qua ấm bằng bao nhiêu ampe? (Làm tròn đến hàng phần mười.)`,
      answer: "7,1",
      steps: [
        r`Cường độ hiệu dụng: $I = \dfrac{P}{U} = \dfrac{1\,100}{220} = 5\ \mathrm{A}$.`,
        r`Cường độ cực đại: $I_0 = I\sqrt{2} = 5\sqrt{2} \approx 7{,}07\ \mathrm{A}$.`,
        r`Làm tròn: $7{,}1\ \mathrm{A}$.`,
      ],
    },
  ],
};

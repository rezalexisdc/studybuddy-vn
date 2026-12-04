// Vật lí 11, chương 1: Dao động điều hoà.
const r = String.raw;

export default {
  title: "Dao động điều hoà",
  goals: [
    r`Nêu được thế nào là dao động cơ, dao động tuần hoàn.`,
    r`Nêu được định nghĩa dao động điều hoà và viết được phương trình $x = A\cos(\omega t + \varphi)$.`,
    r`Tính được li độ của vật ở một thời điểm cho trước và đọc được đồ thị li độ – thời gian.`,
    r`Liên hệ được dao động điều hoà với hình chiếu của chuyển động tròn đều.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Chiếc xích đu đung đưa, dây đàn rung, quả tim đập, mặt trống phập phồng. Tất cả đều chuyển động qua lại quanh một vị trí. Bài này cho em cách mô tả loại chuyển động ấy bằng một công thức duy nhất.`,
    },
    { type: "heading", text: "Dao động cơ và dao động tuần hoàn" },
    {
      type: "key",
      title: "Dao động cơ",
      text: r`Dao động cơ là chuyển động qua lại của vật quanh một vị trí đặc biệt, gọi là vị trí cân bằng. Nếu sau những khoảng thời gian bằng nhau vật trở lại vị trí cũ theo hướng cũ thì dao động đó là dao động tuần hoàn.`,
    },
    {
      type: "text",
      text: r`Ví dụ: quả nặng treo dưới lò xo, bị kéo xuống rồi thả ra, sẽ lên xuống quanh vị trí cân bằng. Con lắc đồng hồ đi qua đi lại đều đặn là dao động tuần hoàn. Chiếc lá rung trong gió là dao động, nhưng thường không tuần hoàn.`,
    },
    { type: "heading", text: "Dao động điều hoà" },
    {
      type: "text",
      text: r`Để mô tả vị trí của vật, ta chọn trục $Ox$ dọc theo quỹ đạo, gốc $O$ tại vị trí cân bằng. Toạ độ $x$ của vật gọi là li độ. Li độ có thể dương, âm hoặc bằng 0.`,
    },
    {
      type: "key",
      title: "Định nghĩa dao động điều hoà",
      text: r`Dao động điều hoà là dao động trong đó li độ của vật là một hàm côsin (hoặc sin) của thời gian: $x = A\cos(\omega t + \varphi)$. Trong đó $x$ là li độ, $A > 0$ là biên độ (li độ cực đại), $\omega$ (rad/s) là tần số góc, $(\omega t + \varphi)$ là pha của dao động ở thời điểm $t$, $\varphi$ là pha ban đầu (pha lúc $t = 0$).`,
    },
    {
      type: "text",
      text: r`Vì $-1 \le \cos(\omega t + \varphi) \le 1$ nên li độ luôn nằm trong khoảng $-A \le x \le A$. Vật đi qua lại giữa hai vị trí biên $x = -A$ và $x = A$, quỹ đạo là một đoạn thẳng dài $2A$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 190" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="95" x2="315" y2="95"/><line x1="40" y1="175" x2="40" y2="12"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="35" x2="280" y2="35"/><line x1="40" y1="155" x2="280" y2="155"/><line x1="160" y1="35" x2="160" y2="95"/></g><polyline stroke="#38b6ff" stroke-width="2.4" points="40,35 42.5,35.5 45,37 47.5,39.6 50,43 52.5,47.4 55,52.6 57.5,58.5 60,65 62.5,72 65,79.5 67.5,87.2 70,95 72.5,102.8 75,110.5 77.5,118 80,125 82.5,131.5 85,137.4 87.5,142.6 90,147 92.5,150.4 95,153 97.5,154.5 100,155 102.5,154.5 105,153 107.5,150.4 110,147 112.5,142.6 115,137.4 117.5,131.5 120,125 122.5,118 125,110.5 127.5,102.8 130,95 132.5,87.2 135,79.5 137.5,72 140,65 142.5,58.5 145,52.6 147.5,47.4 150,43 152.5,39.6 155,37 157.5,35.5 160,35 162.5,35.5 165,37 167.5,39.6 170,43 172.5,47.4 175,52.6 177.5,58.5 180,65 182.5,72 185,79.5 187.5,87.2 190,95 192.5,102.8 195,110.5 197.5,118 200,125 202.5,131.5 205,137.4 207.5,142.6 210,147 212.5,150.4 215,153 217.5,154.5 220,155 222.5,154.5 225,153 227.5,150.4 230,147 232.5,142.6 235,137.4 237.5,131.5 240,125 242.5,118 245,110.5 247.5,102.8 250,95 252.5,87.2 255,79.5 257.5,72 260,65 262.5,58.5 265,52.6 267.5,47.4 270,43 272.5,39.6 275,37 277.5,35.5 280,35"/><g fill="currentColor" stroke="none"><path d="M322 95 l-10 -4.5 v9 z"/><path d="M40 5 l-4.5 10 h9 z"/><text x="32" y="39" font-size="12" text-anchor="end">A</text><text x="32" y="159" font-size="12" text-anchor="end">−A</text><text x="32" y="99" font-size="12" text-anchor="end">0</text><text x="160" y="112" font-size="12" text-anchor="middle">T</text><text x="280" y="112" font-size="12" text-anchor="middle">2T</text><text x="312" y="115" font-size="12" text-anchor="end">t</text><text x="50" y="14" font-size="12" text-anchor="start">x</text></g></svg>`,
      caption: r`Đồ thị li độ – thời gian của dao động điều hoà x = A cos ωt là một đường hình sin. Sau mỗi khoảng thời gian T, đồ thị lặp lại như cũ.`,
    },
    {
      type: "example",
      q: r`Một vật dao động điều hoà theo phương trình $x = 6\cos\left(2\pi t + \dfrac{\pi}{3}\right)\ \mathrm{cm}$ ($t$ tính bằng giây). Tìm biên độ, tần số góc, pha ban đầu và li độ của vật lúc $t = 0$ và lúc $t = 0{,}25\ \mathrm{s}$.`,
      steps: [
        r`So sánh với $x = A\cos(\omega t + \varphi)$: $A = 6\ \mathrm{cm}$, $\omega = 2\pi\ \mathrm{rad/s}$, $\varphi = \dfrac{\pi}{3}\ \mathrm{rad}$.`,
        r`Lúc $t = 0$: $x = 6\cos\dfrac{\pi}{3} = 6 \cdot 0{,}5 = 3\ \mathrm{cm}$.`,
        r`Lúc $t = 0{,}25\ \mathrm{s}$: pha là $2\pi \cdot 0{,}25 + \dfrac{\pi}{3} = \dfrac{\pi}{2} + \dfrac{\pi}{3} = \dfrac{5\pi}{6}$.`,
        r`$x = 6\cos\dfrac{5\pi}{6} = 6 \cdot \left(-\dfrac{\sqrt{3}}{2}\right) = -3\sqrt{3} \approx -5{,}2\ \mathrm{cm}$.`,
        r`Vậy $A = 6\ \mathrm{cm}$, $\omega = 2\pi\ \mathrm{rad/s}$, $\varphi = \dfrac{\pi}{3}$; $x(0) = 3\ \mathrm{cm}$, $x(0{,}25) \approx -5{,}2\ \mathrm{cm}$.`,
      ],
    },
    { type: "heading", text: "Liên hệ với chuyển động tròn đều" },
    {
      type: "text",
      text: r`Cho điểm $M$ chuyển động tròn đều trên đường tròn tâm $O$, bán kính $A$, tốc độ góc $\omega$. Gọi $P$ là hình chiếu của $M$ lên trục $Ox$ đi qua tâm. Khi $M$ quay, $P$ chạy qua lại trên đoạn từ $-A$ đến $A$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 190" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="120" cy="100" r="62"/><line x1="40" y1="100" x2="215" y2="100"/><line x1="120" y1="100" x2="159.9" y2="52.5"/><line x1="159.9" y1="52.5" x2="159.9" y2="100" stroke-width="1" stroke-dasharray="4 3"/><path d="M142 100 A22 22 0 0 0 134.1 83.1" stroke-width="1.2"/><line x1="120" y1="100" x2="159.9" y2="100" stroke="#38b6ff" stroke-width="3.2"/><path d="M188.3 28.3 A72 72 0 0 0 84 37.6" stroke-width="1.2"/><g fill="currentColor" stroke="none"><circle cx="159.9" cy="52.5" r="4"/><circle cx="159.9" cy="100" r="4" fill="#38b6ff"/><path d="M78 42.6 l2 -10 l7 7 z"/><text x="167.9" y="46.5" font-size="13" text-anchor="start">M</text><text x="159.9" y="118" font-size="13" text-anchor="middle">P</text><text x="116" y="118" font-size="13" text-anchor="middle">O</text><text x="150" y="92" font-size="11" text-anchor="start">ωt + φ</text><text x="52" y="118" font-size="12" text-anchor="end">−A</text><text x="190" y="118" font-size="12" text-anchor="middle">A</text><text x="222" y="104" font-size="12" text-anchor="start">x</text><text x="86" y="28" font-size="13" text-anchor="middle">ω</text><text x="250" y="60" font-size="12" text-anchor="start">M quay đều,</text><text x="250" y="76" font-size="12" text-anchor="start">P dao động</text><text x="250" y="92" font-size="12" text-anchor="start">điều hoà</text><text x="141.9" y="118" font-size="12" text-anchor="middle">x</text></g></svg>`,
      caption: r`Bán kính OM hợp với trục Ox góc ωt + φ. Hình chiếu P có toạ độ x = A cos(ωt + φ), nên P dao động điều hoà.`,
    },
    {
      type: "key",
      title: "Hình chiếu của chuyển động tròn đều",
      text: r`Hình chiếu của một điểm chuyển động tròn đều lên một đường thẳng nằm trong mặt phẳng quỹ đạo là một dao động điều hoà. Biên độ bằng bán kính đường tròn, tần số góc bằng tốc độ góc của chuyển động tròn, pha ban đầu bằng góc giữa $OM$ và trục $Ox$ lúc $t = 0$.`,
    },
    {
      type: "example",
      q: r`Điểm $M$ chuyển động tròn đều ngược chiều kim đồng hồ trên đường tròn bán kính $5\ \mathrm{cm}$ với tốc độ góc $\pi\ \mathrm{rad/s}$. Lúc $t = 0$, $M$ nằm trên trục $Ox$ ở phía dương. Viết phương trình dao động của hình chiếu $P$ và tính li độ của $P$ lúc $t = \dfrac{1}{3}\ \mathrm{s}$.`,
      steps: [
        r`Biên độ bằng bán kính: $A = 5\ \mathrm{cm}$. Tần số góc bằng tốc độ góc: $\omega = \pi\ \mathrm{rad/s}$.`,
        r`Lúc $t = 0$, $OM$ trùng với chiều dương của $Ox$ nên $\varphi = 0$. Phương trình: $x = 5\cos(\pi t)\ \mathrm{cm}$.`,
        r`Lúc $t = \dfrac{1}{3}\ \mathrm{s}$: $x = 5\cos\dfrac{\pi}{3} = 5 \cdot 0{,}5$.`,
        r`$x = 2{,}5\ \mathrm{cm}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Dao động điều hoà: $x = A\cos(\omega t + \varphi)$. Li độ $x$ đo từ vị trí cân bằng, biên độ $A$ luôn dương, quỹ đạo dài $2A$. Pha $(\omega t + \varphi)$ cho biết trạng thái của vật ở thời điểm $t$. Đồ thị $x$ theo $t$ là đường hình sin. Hình chiếu của chuyển động tròn đều là một dao động điều hoà.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: bấm máy tính ở chế độ độ (D) khi pha tính bằng radian. Với $\cos\left(\dfrac{5\pi}{6}\right)$, máy phải ở chế độ radian (R).`,
        r`Lỗi hay gặp: nhầm biên độ với chiều dài quỹ đạo. Quỹ đạo dài $2A$, không phải $A$.`,
        r`Lỗi hay gặp: đọc sai pha ban đầu khi phương trình có dấu trừ. Với $x = 4\cos\left(\pi t - \dfrac{\pi}{2}\right)$ thì $\varphi = -\dfrac{\pi}{2}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một vật dao động điều hoà khi li độ của vật`,
      options: [
        r`tỉ lệ thuận với thời gian.`,
        r`luôn dương và không đổi theo thời gian.`,
        r`là một hàm côsin (hoặc sin) của thời gian.`,
        r`tăng đều rồi giảm đều theo thời gian.`,
      ],
      answer: 2,
      explain: r`Theo định nghĩa, dao động điều hoà là dao động có li độ biến thiên theo quy luật côsin (hoặc sin) của thời gian: $x = A\cos(\omega t + \varphi)$.`,
    },
    {
      kind: "choice",
      q: r`Một vật dao động điều hoà theo phương trình $x = 5\cos\left(4\pi t - \dfrac{\pi}{6}\right)\ \mathrm{cm}$. Pha ban đầu của dao động là`,
      options: [r`$\dfrac{\pi}{6}\ \mathrm{rad}$.`, r`$-\dfrac{\pi}{6}\ \mathrm{rad}$.`, r`$4\pi\ \mathrm{rad}$.`, r`$\left(4\pi t - \dfrac{\pi}{6}\right)\ \mathrm{rad}$.`],
      answer: 1,
      explain: r`Pha ban đầu là pha lúc $t = 0$: $\varphi = -\dfrac{\pi}{6}\ \mathrm{rad}$. Còn $\left(4\pi t - \dfrac{\pi}{6}\right)$ là pha ở thời điểm $t$, $4\pi$ là tần số góc.`,
    },
    {
      kind: "tf",
      q: r`Một vật dao động điều hoà theo phương trình $x = 10\cos\left(\pi t + \dfrac{\pi}{3}\right)\ \mathrm{cm}$ ($t$ tính bằng giây).`,
      statements: [
        { text: r`Biên độ dao động của vật là $10\ \mathrm{cm}$.`, answer: true, explain: r`So sánh với $x = A\cos(\omega t + \varphi)$ ta có $A = 10\ \mathrm{cm}$.` },
        { text: r`Lúc $t = 0$, li độ của vật là $-5\ \mathrm{cm}$.`, answer: false, explain: r`$x(0) = 10\cos\dfrac{\pi}{3} = 10 \cdot 0{,}5 = 5\ \mathrm{cm}$, không phải $-5\ \mathrm{cm}$.` },
        { text: r`Quỹ đạo của vật là một đoạn thẳng dài $10\ \mathrm{cm}$.`, answer: false, explain: r`Vật đi từ $-10\ \mathrm{cm}$ đến $10\ \mathrm{cm}$, nên quỹ đạo dài $2A = 20\ \mathrm{cm}$.` },
        {
          text: r`Lúc $t = \dfrac{1}{6}\ \mathrm{s}$, vật đi qua vị trí cân bằng.`,
          answer: true,
          steps: [
            r`Pha lúc $t = \dfrac{1}{6}\ \mathrm{s}$: $\pi \cdot \dfrac{1}{6} + \dfrac{\pi}{3} = \dfrac{\pi}{6} + \dfrac{2\pi}{6} = \dfrac{\pi}{2}$.`,
            r`$x = 10\cos\dfrac{\pi}{2} = 0$: vật ở vị trí cân bằng. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một vật dao động điều hoà theo phương trình $x = 4\cos\left(2\pi t + \dfrac{\pi}{3}\right)\ \mathrm{cm}$ ($t$ tính bằng giây). Li độ của vật lúc $t = 0{,}5\ \mathrm{s}$ bằng bao nhiêu xentimét?`,
      answer: "-2",
      steps: [
        r`Pha lúc $t = 0{,}5\ \mathrm{s}$: $2\pi \cdot 0{,}5 + \dfrac{\pi}{3} = \pi + \dfrac{\pi}{3} = \dfrac{4\pi}{3}$.`,
        r`$\cos\dfrac{4\pi}{3} = -0{,}5$.`,
        r`$x = 4 \cdot (-0{,}5) = -2\ \mathrm{cm}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một điểm $M$ chuyển động tròn đều trên đường tròn đường kính $16\ \mathrm{cm}$, mỗi giây quay được 2 vòng. Hình chiếu của $M$ lên một đường kính dao động điều hoà với tần số góc bằng bao nhiêu rad/s? (Lấy $\pi \approx 3{,}14$, làm tròn đến hàng phần mười.)`,
      answer: "12,6",
      steps: [
        r`Mỗi vòng ứng với góc $2\pi\ \mathrm{rad}$. Mỗi giây quay 2 vòng, tức là quay được góc $2 \cdot 2\pi = 4\pi\ \mathrm{rad}$.`,
        r`Tốc độ góc của $M$: $\omega = 4\pi\ \mathrm{rad/s}$. Tần số góc của hình chiếu bằng tốc độ góc này (đường kính $16\ \mathrm{cm}$ chỉ cho biên độ $8\ \mathrm{cm}$, không cần dùng).`,
        r`$\omega = 4 \cdot 3{,}14 = 12{,}56 \approx 12{,}6\ \mathrm{rad/s}$.`,
      ],
    },
  ],
};

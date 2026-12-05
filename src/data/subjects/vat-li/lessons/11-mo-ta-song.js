// Vật lí 11, chương 2: Mô tả sóng.
const r = String.raw;

export default {
  title: "Mô tả sóng",
  goals: [
    r`Nêu được sóng cơ là gì và hiểu rằng các phần tử môi trường chỉ dao động tại chỗ.`,
    r`Nêu được ý nghĩa của biên độ, chu kì, tần số, bước sóng, tốc độ truyền sóng và cường độ sóng.`,
    r`Dùng được hệ thức $v = \lambda f = \dfrac{\lambda}{T}$ và độ lệch pha $\Delta\varphi = \dfrac{2\pi d}{\lambda}$.`,
    r`Đọc được bước sóng, biên độ từ đồ thị hình dạng sóng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ném một hòn sỏi xuống hồ, những vòng tròn lan ra xa. Nhưng chiếc lá nổi trên mặt nước chỉ nhấp nhô lên xuống, không trôi theo vòng tròn. Vậy cái gì đã đi ra xa? Câu trả lời là: dao động và năng lượng, chứ không phải nước.`,
    },
    { type: "heading", text: "Sóng cơ" },
    {
      type: "key",
      title: "Sóng cơ",
      text: r`Sóng cơ là dao động cơ lan truyền trong một môi trường vật chất. Khi sóng truyền qua, mỗi phần tử môi trường chỉ dao động quanh vị trí cân bằng của nó; trạng thái dao động và năng lượng được truyền đi, còn các phần tử thì không bị cuốn theo sóng.`,
    },
    {
      type: "text",
      text: r`Sóng cơ cần môi trường để truyền: rắn, lỏng hoặc khí. Sóng cơ không truyền được trong chân không. Nơi bắt đầu dao động gọi là nguồn sóng.`,
    },
    { type: "heading", text: "Các đại lượng đặc trưng của sóng" },
    {
      type: "list",
      items: [
        r`Biên độ sóng $A$: biên độ dao động của một phần tử môi trường khi sóng truyền qua.`,
        r`Chu kì $T$ và tần số $f = \dfrac{1}{T}$: chu kì, tần số dao động của mỗi phần tử, bằng chu kì, tần số của nguồn sóng.`,
        r`Tốc độ truyền sóng $v$: quãng đường sóng truyền được trong một đơn vị thời gian. Nó phụ thuộc vào môi trường, không phải tốc độ dao động của phần tử.`,
        r`Bước sóng $\lambda$ (m): quãng đường sóng truyền được trong một chu kì. Đó cũng là khoảng cách giữa hai điểm gần nhau nhất trên cùng một phương truyền sóng dao động cùng pha, ví dụ hai đỉnh sóng liên tiếp.`,
      ],
    },
    {
      type: "key",
      title: "Liên hệ giữa bước sóng, tốc độ và tần số",
      text: r`$\lambda = vT = \dfrac{v}{f}$, hay $v = \lambda f$. Trong đó $v$ (m/s), $f$ (Hz), $T$ (s), $\lambda$ (m).`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 330 180" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="30" y1="95" x2="315" y2="95"/><line x1="30" y1="160" x2="30" y2="25"/><polyline stroke="#38b6ff" stroke-width="2.4" points="30,95 32.5,89.8 35,84.6 37.5,79.7 40,75 42.5,70.6 45,66.7 47.5,63.3 50,60.4 52.5,58 55,56.4 57.5,55.3 60,55 62.5,55.3 65,56.4 67.5,58 70,60.4 72.5,63.3 75,66.7 77.5,70.6 80,75 82.5,79.7 85,84.6 87.5,89.8 90,95 92.5,100.2 95,105.4 97.5,110.3 100,115 102.5,119.4 105,123.3 107.5,126.7 110,129.6 112.5,132 115,133.6 117.5,134.7 120,135 122.5,134.7 125,133.6 127.5,132 130,129.6 132.5,126.7 135,123.3 137.5,119.4 140,115 142.5,110.3 145,105.4 147.5,100.2 150,95 152.5,89.8 155,84.6 157.5,79.7 160,75 162.5,70.6 165,66.7 167.5,63.3 170,60.4 172.5,58 175,56.4 177.5,55.3 180,55 182.5,55.3 185,56.4 187.5,58 190,60.4 192.5,63.3 195,66.7 197.5,70.6 200,75 202.5,79.7 205,84.6 207.5,89.8 210,95 212.5,100.2 215,105.4 217.5,110.3 220,115 222.5,119.4 225,123.3 227.5,126.7 230,129.6 232.5,132 235,133.6 237.5,134.7 240,135 242.5,134.7 245,133.6 247.5,132 250,129.6 252.5,126.7 255,123.3 257.5,119.4 260,115 262.5,110.3 265,105.4 267.5,100.2 270,95 272.5,89.8 275,84.6 277.5,79.7 280,75 282.5,70.6 285,66.7 287.5,63.3 290,60.4 292.5,58 295,56.4 297.5,55.3 300,55"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="60" y1="55" x2="60" y2="35"/><line x1="180" y1="55" x2="180" y2="35"/><line x1="180" y1="55" x2="220" y2="55"/></g><line x1="64" y1="40" x2="176" y2="40" stroke-width="1.2"/><line x1="210" y1="59" x2="210" y2="91" stroke-width="1.2"/><line x1="220" y1="150" x2="290" y2="150" stroke="#38b6ff" stroke-width="2"/><g fill="currentColor" stroke="none"><path d="M60 40 l10 -4.5 v9 z"/><path d="M180 40 l-10 -4.5 v9 z"/><path d="M210 55 l-4.5 10 h9 z"/><path d="M210 95 l-4.5 -10 h9 z"/><path d="M298 150 l-10 -4.5 v9 z" fill="#38b6ff"/><text x="120" y="33" font-size="13" text-anchor="middle">λ</text><text x="216" y="79" font-size="12" text-anchor="start">A</text><text x="255" y="168" font-size="11" text-anchor="middle">chiều truyền sóng</text><path d="M322 95 l-10 -4.5 v9 z"/><path d="M30 18 l-4.5 10 h9 z"/><text x="312" y="112" font-size="12" text-anchor="end">x</text><text x="40" y="26" font-size="12" text-anchor="start">u</text><text x="22" y="99" font-size="11" text-anchor="end">O</text></g></svg>`,
      caption: r`Hình dạng sợi dây (hoặc mặt cắt mặt nước) ở một thời điểm: u là li độ của các phần tử tại vị trí x. Khoảng cách giữa hai đỉnh liên tiếp là một bước sóng λ, độ cao của đỉnh so với vị trí cân bằng là biên độ A.`,
    },
    {
      type: "text",
      text: r`Hai điểm trên cùng một phương truyền, cách nhau $d$, dao động lệch pha nhau $\Delta\varphi = \dfrac{2\pi d}{\lambda}$. Nếu $d = k\lambda$ thì hai điểm dao động cùng pha. Nếu $d = \left(k + \dfrac{1}{2}\right)\lambda$ thì hai điểm dao động ngược pha. Hai điểm gần nhất dao động ngược pha cách nhau $\dfrac{\lambda}{2}$.`,
    },
    {
      type: "example",
      q: r`Một cái phao trên mặt hồ nhô lên cao nhất 11 lần trong $10\ \mathrm{s}$. Khoảng cách giữa 6 đỉnh sóng liên tiếp là $1{,}5\ \mathrm{m}$. Tính chu kì, bước sóng và tốc độ truyền sóng.`,
      steps: [
        r`Nhô lên 11 lần là trải qua 10 khoảng giữa các lần nhô lên, tức là 10 chu kì: $T = \dfrac{10}{10} = 1\ \mathrm{s}$.`,
        r`6 đỉnh liên tiếp có 5 khoảng, mỗi khoảng là một bước sóng: $5\lambda = 1{,}5\ \mathrm{m}$.`,
        r`$\lambda = \dfrac{1{,}5}{5} = 0{,}3\ \mathrm{m}$.`,
        r`$v = \dfrac{\lambda}{T} = \dfrac{0{,}3}{1} = 0{,}3\ \mathrm{m/s}$.`,
      ],
    },
    { type: "heading", text: "Cường độ sóng" },
    {
      type: "key",
      title: "Cường độ sóng",
      text: r`Cường độ sóng $I$ là năng lượng sóng truyền qua một đơn vị diện tích đặt vuông góc với phương truyền sóng trong một đơn vị thời gian: $I = \dfrac{E}{S\Delta t} = \dfrac{P}{S}$, đơn vị $\mathrm{W/m^2}$. Với nguồn điểm công suất $P$ phát đều mọi hướng: $I = \dfrac{P}{4\pi r^2}$.`,
    },
    {
      type: "text",
      text: r`Năng lượng từ nguồn điểm toả ra trên mặt cầu ngày càng lớn. Vì vậy càng xa nguồn, cường độ sóng càng nhỏ: khoảng cách tăng 2 lần thì cường độ giảm 4 lần. Đó là lí do loa nghe nhỏ dần khi em đi xa.`,
    },
    {
      type: "example",
      q: r`Một loa nhỏ coi như nguồn điểm phát âm đều theo mọi hướng với công suất $12{,}56\ \mathrm{W}$. Bỏ qua sự hấp thụ âm. Tính cường độ âm tại điểm cách loa $2\ \mathrm{m}$. (Lấy $\pi \approx 3{,}14$.)`,
      steps: [
        r`Âm toả đều trên mặt cầu bán kính $r = 2\ \mathrm{m}$, diện tích $S = 4\pi r^2 = 4 \cdot 3{,}14 \cdot 4 = 50{,}24\ \mathrm{m^2}$.`,
        r`$I = \dfrac{P}{S} = \dfrac{12{,}56}{50{,}24}$.`,
        r`$I = 0{,}25\ \mathrm{W/m^2}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Sóng cơ là dao động lan truyền trong môi trường; phần tử chỉ dao động tại chỗ. Bước sóng là quãng đường sóng đi trong một chu kì: $\lambda = vT = \dfrac{v}{f}$. Hai điểm cách nhau $d$ lệch pha $\dfrac{2\pi d}{\lambda}$. Cường độ sóng $I = \dfrac{P}{S}$; nguồn điểm: $I = \dfrac{P}{4\pi r^2}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: đếm $n$ đỉnh sóng liên tiếp rồi lấy $n\lambda$. Giữa $n$ đỉnh chỉ có $(n - 1)$ bước sóng.`,
        r`Lỗi hay gặp: nhầm tốc độ truyền sóng với tốc độ dao động của phần tử. Hai đại lượng này khác nhau hoàn toàn.`,
        r`Lỗi hay gặp: nghĩ sóng mang các phần tử môi trường đi theo. Sóng chỉ truyền dao động và năng lượng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bước sóng là`,
      options: [
        r`quãng đường mỗi phần tử môi trường đi được trong một giây.`,
        r`quãng đường sóng truyền được trong một chu kì.`,
        r`khoảng cách giữa hai điểm dao động ngược pha bất kì.`,
        r`khoảng cách từ nguồn sóng đến điểm xa nhất mà sóng tới được.`,
      ],
      answer: 1,
      explain: r`Bước sóng $\lambda = vT$ là quãng đường sóng truyền được trong một chu kì, cũng là khoảng cách giữa hai điểm gần nhất trên phương truyền dao động cùng pha.`,
    },
    {
      kind: "choice",
      q: r`Một sóng cơ có tần số $50\ \mathrm{Hz}$ truyền trên mặt nước với tốc độ $2\ \mathrm{m/s}$. Bước sóng là`,
      options: [r`$25\ \mathrm{cm}$.`, r`$100\ \mathrm{cm}$.`, r`$2\ \mathrm{cm}$.`, r`$4\ \mathrm{cm}$.`],
      answer: 3,
      steps: [r`$\lambda = \dfrac{v}{f} = \dfrac{2}{50} = 0{,}04\ \mathrm{m}$.`, r`$\lambda = 4\ \mathrm{cm}$.`],
    },
    {
      kind: "tf",
      q: r`Một sóng ngang có tần số $10\ \mathrm{Hz}$ truyền trên một sợi dây dài với tốc độ $4\ \mathrm{m/s}$.`,
      statements: [
        { text: r`Bước sóng là $40\ \mathrm{cm}$.`, answer: true, explain: r`$\lambda = \dfrac{v}{f} = \dfrac{4}{10} = 0{,}4\ \mathrm{m} = 40\ \mathrm{cm}$.` },
        { text: r`Các phần tử dây chuyển động dọc theo dây với tốc độ $4\ \mathrm{m/s}$.`, answer: false, explain: r`$4\ \mathrm{m/s}$ là tốc độ truyền sóng. Các phần tử dây chỉ dao động tại chỗ, vuông góc với sợi dây.` },
        {
          text: r`Hai điểm trên dây cách nhau $20\ \mathrm{cm}$ dao động ngược pha.`,
          answer: true,
          steps: [r`$\Delta\varphi = \dfrac{2\pi d}{\lambda} = \dfrac{2\pi \cdot 20}{40} = \pi$.`, r`Độ lệch pha bằng $\pi$ nên hai điểm dao động ngược pha. Phát biểu đúng.`],
        },
        { text: r`Trong $0{,}5\ \mathrm{s}$, sóng truyền được $4\ \mathrm{m}$.`, answer: false, explain: r`Quãng đường sóng truyền: $s = vt = 4 \cdot 0{,}5 = 2\ \mathrm{m}$.` },
      ],
    },
    {
      kind: "short",
      q: r`Một sóng cơ có tần số $20\ \mathrm{Hz}$ truyền dọc theo một sợi dây. Hai điểm gần nhau nhất trên dây dao động ngược pha cách nhau $15\ \mathrm{cm}$. Tốc độ truyền sóng bằng bao nhiêu m/s?`,
      answer: "6",
      steps: [
        r`Hai điểm gần nhất dao động ngược pha cách nhau $\dfrac{\lambda}{2}$: $\dfrac{\lambda}{2} = 15\ \mathrm{cm}$.`,
        r`$\lambda = 30\ \mathrm{cm} = 0{,}3\ \mathrm{m}$.`,
        r`$v = \lambda f = 0{,}3 \cdot 20 = 6\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nguồn âm điểm phát âm đều theo mọi hướng, bỏ qua sự hấp thụ âm. Tại điểm cách nguồn $2\ \mathrm{m}$, cường độ âm là $0{,}9\ \mathrm{W/m^2}$. Cường độ âm tại điểm cách nguồn $6\ \mathrm{m}$ bằng bao nhiêu $\mathrm{W/m^2}$?`,
      answer: "0,1",
      steps: [
        r`Với nguồn điểm, $I = \dfrac{P}{4\pi r^2}$ nên $I$ tỉ lệ nghịch với $r^2$.`,
        r`$\dfrac{I_2}{I_1} = \left(\dfrac{r_1}{r_2}\right)^2 = \left(\dfrac{2}{6}\right)^2 = \dfrac{1}{9}$.`,
        r`$I_2 = \dfrac{0{,}9}{9} = 0{,}1\ \mathrm{W/m^2}$.`,
      ],
    },
  ],
};

// Vật lí 11, chương 4: Cường độ dòng điện.
const r = String.raw;

export default {
  title: "Cường độ dòng điện",
  goals: [
    r`Nêu được dòng điện là gì và chiều quy ước của dòng điện.`,
    r`Định nghĩa được cường độ dòng điện $I = \dfrac{\Delta q}{\Delta t}$, đơn vị ampe (A).`,
    r`Tính được điện lượng, số electron chuyển qua tiết diện dây dẫn.`,
    r`Dùng được công thức $I = Snve$ để tính tốc độ trôi của electron trong dây kim loại.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Bấm công tắc, đèn sáng gần như tức thì. Vậy chắc electron phải chạy trong dây rất nhanh? Thật ra electron trong dây đồng chỉ "bò" chậm hơn cả một con kiến. Bài này giải thích vì sao, và cho em cách đo "lượng điện" chạy qua dây.`,
    },
    { type: "heading", text: "Dòng điện" },
    {
      type: "text",
      text: r`Dòng điện là dòng chuyển dời có hướng của các hạt mang điện. Trong kim loại, hạt mang điện là các electron tự do. Trong dung dịch điện phân, đó là các ion dương và ion âm. Khi chưa có điện trường, electron tự do vẫn chuyển động hỗn loạn nhưng không có hướng chung, nên không có dòng điện.`,
    },
    {
      type: "key",
      title: "Chiều của dòng điện",
      text: r`Chiều quy ước của dòng điện là chiều chuyển dời có hướng của các điện tích dương. Trong kim loại, electron chuyển động ngược chiều với chiều quy ước của dòng điện.`,
    },
    { type: "heading", text: "Cường độ dòng điện" },
    {
      type: "key",
      title: "Cường độ dòng điện",
      text: r`Cường độ dòng điện đặc trưng cho tác dụng mạnh hay yếu của dòng điện, được xác định bằng điện lượng $\Delta q$ chuyển qua tiết diện thẳng của vật dẫn trong một đơn vị thời gian: $I = \dfrac{\Delta q}{\Delta t}$. Đơn vị ampe (A): $1\ \mathrm{A} = 1\ \mathrm{C/s}$.`,
    },
    {
      type: "text",
      text: r`Dòng điện có chiều và cường độ không đổi theo thời gian gọi là dòng điện không đổi, khi đó $I = \dfrac{q}{t}$. Cường độ dòng điện được đo bằng ampe kế mắc nối tiếp với đoạn mạch. Số electron đi qua tiết diện trong thời gian $t$ là $N = \dfrac{q}{e} = \dfrac{It}{e}$.`,
    },
    {
      type: "example",
      q: r`Trong $3\ \mathrm{s}$ có một điện lượng $0{,}9\ \mathrm{C}$ chuyển qua tiết diện thẳng của một dây dẫn. Tính cường độ dòng điện và số electron đi qua tiết diện trong mỗi giây. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
      steps: [
        r`$I = \dfrac{\Delta q}{\Delta t} = \dfrac{0{,}9}{3} = 0{,}3\ \mathrm{A}$.`,
        r`Mỗi giây có điện lượng $0{,}3\ \mathrm{C}$ đi qua tiết diện.`,
        r`Số electron mỗi giây: $N = \dfrac{0{,}3}{1{,}6 \cdot 10^{-19}} \approx 1{,}875 \cdot 10^{18}$ electron.`,
      ],
    },
    { type: "heading", text: "Tốc độ trôi của electron" },
    {
      type: "text",
      text: r`Xét dây dẫn có tiết diện $S$, mỗi mét khối chứa $n$ electron tự do (mật độ electron). Dưới tác dụng của điện trường, các electron trôi với tốc độ trung bình $v$. Trong thời gian $\Delta t$, mọi electron nằm trong đoạn dây dài $v\Delta t$ sẽ đi qua tiết diện $S$. Số electron đó là $nSv\Delta t$, mang điện lượng $\Delta q = nSv\Delta t \cdot e$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 170" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="30" y1="60" x2="290" y2="60"/><line x1="30" y1="130" x2="290" y2="130"/><ellipse cx="200" cy="95" rx="12" ry="35" stroke="#38b6ff" stroke-width="2"/><g stroke="#38b6ff" stroke-width="1.6"><line x1="62" y1="85" x2="46" y2="85"/><line x1="122" y1="112" x2="106" y2="112"/><line x1="162" y1="78" x2="146" y2="78"/><line x1="242" y1="108" x2="226" y2="108"/><line x1="272" y1="80" x2="256" y2="80"/></g><g fill="#38b6ff" stroke="none"><path d="M40 85 l8 -3.500 v7 z"/><path d="M100 112 l8 -3.500 v7 z"/><path d="M140 78 l8 -3.500 v7 z"/><path d="M220 108 l8 -3.500 v7 z"/><path d="M250 80 l8 -3.500 v7 z"/></g><circle cx="70" cy="85" r="6"/><circle cx="130" cy="112" r="6"/><circle cx="170" cy="78" r="6"/><circle cx="250" cy="108" r="6"/><circle cx="280" cy="80" r="6"/><line x1="110" y1="35" x2="200" y2="35"/><g fill="currentColor" stroke="none"><path d="M210 35 l-10 -4.500 v9 z"/><text x="70" y="89" font-size="11" text-anchor="middle">−</text><text x="130" y="116" font-size="11" text-anchor="middle">−</text><text x="170" y="82" font-size="11" text-anchor="middle">−</text><text x="250" y="112" font-size="11" text-anchor="middle">−</text><text x="280" y="84" font-size="11" text-anchor="middle">−</text><text x="225" y="40" font-size="14">I</text><text x="200" y="152" font-size="14" text-anchor="middle">S</text><text x="160" y="160" font-size="13" text-anchor="end">electron trôi với tốc độ v</text></g></svg>`,
      caption: r`Electron tự do trôi sang trái, ngược chiều dòng điện I quy ước (sang phải). Điện lượng đi qua tiết diện S trong mỗi giây chính là cường độ dòng điện.`,
    },
    {
      type: "key",
      title: "Cường độ dòng điện và tốc độ trôi",
      text: r`$I = Snve$, trong đó $S$ ($\mathrm{m^2}$) là tiết diện dây, $n$ ($\mathrm{m^{-3}}$) là mật độ electron tự do, $v$ (m/s) là tốc độ trôi, $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
    },
    {
      type: "example",
      q: r`Dây đồng có tiết diện $1\ \mathrm{mm^2}$, mật độ electron tự do $n = 8{,}5 \cdot 10^{28}\ \mathrm{m^{-3}}$, có dòng điện $2\ \mathrm{A}$ chạy qua. Tính tốc độ trôi của electron. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
      steps: [
        r`Đổi $S = 1\ \mathrm{mm^2} = 10^{-6}\ \mathrm{m^2}$.`,
        r`Từ $I = Snve$: $v = \dfrac{I}{Sne}$.`,
        r`$v = \dfrac{2}{10^{-6} \cdot 8{,}5 \cdot 10^{28} \cdot 1{,}6 \cdot 10^{-19}} = \dfrac{2}{13\,600}$.`,
        r`$v \approx 1{,}5 \cdot 10^{-4}\ \mathrm{m/s} = 0{,}15\ \mathrm{mm/s}$.`,
      ],
    },
    {
      type: "text",
      text: r`Electron trôi rất chậm, vậy mà đèn vẫn sáng ngay. Lí do: khi đóng mạch, điện trường lan dọc dây dẫn với tốc độ gần bằng tốc độ ánh sáng. Electron tự do ở mọi chỗ trong dây, kể cả trong dây tóc bóng đèn, gần như cùng lúc bắt đầu trôi.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Dòng điện là dòng chuyển dời có hướng của hạt mang điện; chiều quy ước là chiều chuyển động của điện tích dương. $I = \dfrac{\Delta q}{\Delta t}$, $1\ \mathrm{A} = 1\ \mathrm{C/s}$. Số electron: $N = \dfrac{It}{e}$. Tốc độ trôi: $I = Snve$, rất nhỏ (cỡ phần mười milimét mỗi giây).`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên đổi phút ra giây, hay $\mathrm{mm^2}$ ra $\mathrm{m^2}$ ($1\ \mathrm{mm^2} = 10^{-6}\ \mathrm{m^2}$).`,
        r`Lỗi hay gặp: cho rằng electron chạy cùng chiều dòng điện. Electron chạy ngược chiều quy ước.`,
        r`Lỗi hay gặp: nghĩ electron chạy nhanh như ánh sáng. Cái lan truyền nhanh là điện trường, không phải electron.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Chiều quy ước của dòng điện là`,
      options: [
        r`chiều chuyển động của các electron.`,
        r`chiều chuyển dời có hướng của các điện tích dương.`,
        r`chiều chuyển động hỗn loạn của các hạt mang điện.`,
        r`chiều chuyển động của các ion âm.`,
      ],
      answer: 1,
      explain: r`Người ta quy ước chiều dòng điện là chiều chuyển dời có hướng của điện tích dương. Electron và ion âm chuyển động ngược chiều quy ước.`,
    },
    {
      kind: "choice",
      q: r`Dòng điện không đổi có cường độ $0{,}5\ \mathrm{A}$ chạy qua một dây dẫn trong 2 phút. Điện lượng chuyển qua tiết diện thẳng của dây là`,
      options: [r`$1\ \mathrm{C}$.`, r`$4{,}2 \cdot 10^{-3}\ \mathrm{C}$.`, r`$30\ \mathrm{C}$.`, r`$60\ \mathrm{C}$.`],
      answer: 3,
      steps: [r`Đổi $t = 2\ \text{phút} = 120\ \mathrm{s}$.`, r`$q = It = 0{,}5 \cdot 120 = 60\ \mathrm{C}$.`],
    },
    {
      kind: "tf",
      q: r`Một dây dẫn kim loại có dòng điện không đổi $3{,}2\ \mathrm{A}$ chạy qua. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
      statements: [
        { text: r`Mỗi giây có điện lượng $3{,}2\ \mathrm{C}$ chuyển qua tiết diện thẳng của dây.`, answer: true, explain: r`$I = 3{,}2\ \mathrm{A} = 3{,}2\ \mathrm{C/s}$: mỗi giây có $3{,}2\ \mathrm{C}$ đi qua tiết diện.` },
        {
          text: r`Số electron đi qua tiết diện thẳng trong mỗi giây là $5 \cdot 10^{18}$.`,
          answer: false,
          steps: [r`$N = \dfrac{q}{e} = \dfrac{3{,}2}{1{,}6 \cdot 10^{-19}} = 2 \cdot 10^{19}$.`, r`Không phải $5 \cdot 10^{18}$. Phát biểu sai.`],
        },
        { text: r`Các electron tự do trong dây chuyển động cùng chiều với chiều dòng điện.`, answer: false, explain: r`Electron mang điện âm nên chuyển động ngược chiều quy ước của dòng điện.` },
        { text: r`Nếu thay bằng dây cùng chất có tiết diện nhỏ bằng một nửa mà cường độ dòng điện vẫn như cũ thì tốc độ trôi của electron tăng gấp đôi.`, answer: true, explain: r`$v = \dfrac{I}{Sne}$: $I$, $n$, $e$ không đổi, $S$ giảm một nửa thì $v$ tăng gấp đôi.` },
      ],
    },
    {
      kind: "short",
      q: r`Một dây kim loại có tiết diện $0{,}5\ \mathrm{mm^2}$, mật độ electron tự do $6 \cdot 10^{28}\ \mathrm{m^{-3}}$, có dòng điện $1{,}2\ \mathrm{A}$ chạy qua. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$. Tốc độ trôi của electron là bao nhiêu milimét trên giây?`,
      answer: "0,25",
      steps: [
        r`Đổi $S = 0{,}5\ \mathrm{mm^2} = 5 \cdot 10^{-7}\ \mathrm{m^2}$.`,
        r`$v = \dfrac{I}{Sne} = \dfrac{1{,}2}{5 \cdot 10^{-7} \cdot 6 \cdot 10^{28} \cdot 1{,}6 \cdot 10^{-19}} = \dfrac{1{,}2}{4\,800}$.`,
        r`$v = 2{,}5 \cdot 10^{-4}\ \mathrm{m/s} = 0{,}25\ \mathrm{mm/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Pin của một điện thoại ghi dung lượng $3\,000\ \mathrm{mAh}$, nghĩa là pin có thể cấp dòng $3\,000\ \mathrm{mA}$ trong 1 giờ. Điện lượng pin dự trữ là bao nhiêu kilôculông (kC)? (Làm tròn đến hàng phần mười.)`,
      answer: "10,8",
      steps: [
        r`$3\,000\ \mathrm{mA} = 3\ \mathrm{A}$; 1 giờ $= 3\,600\ \mathrm{s}$.`,
        r`$q = It = 3 \cdot 3\,600 = 10\,800\ \mathrm{C}$.`,
        r`$q = 10{,}8\ \mathrm{kC}$.`,
      ],
    },
  ],
};

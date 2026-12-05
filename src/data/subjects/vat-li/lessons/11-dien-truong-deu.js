// Vật lí 11, chương 3: Điện trường đều.
const r = String.raw;

export default {
  title: "Điện trường đều",
  goals: [
    r`Mô tả được điện trường đều giữa hai bản phẳng song song tích điện trái dấu.`,
    r`Tính được cường độ điện trường đều $E = \dfrac{U}{d}$ và lực điện $F = |q|E$.`,
    r`Mô tả được chuyển động của điện tích bay vào điện trường đều theo phương vuông góc với đường sức.`,
    r`Nêu được vài ứng dụng của điện trường đều: máy lọc bụi tĩnh điện, máy in phun.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ống khói nhà máy nhiệt điện có thể thải ra rất nhiều bụi than. Nhiều nhà máy đặt trong ống khói những tấm kim loại tích điện: bụi nhiễm điện bay qua thì bị kéo dạt vào tấm kim loại và ở lại đó. Bí quyết là một loại điện trường rất đơn giản: điện trường đều.`,
    },
    { type: "heading", text: "Điện trường đều là gì" },
    {
      type: "key",
      title: "Điện trường đều",
      text: r`Điện trường đều là điện trường mà vectơ cường độ điện trường $\vec{E}$ tại mọi điểm đều như nhau: cùng phương, cùng chiều, cùng độ lớn. Đường sức của điện trường đều là những đường thẳng song song, cách đều nhau.`,
    },
    {
      type: "text",
      text: r`Hai tấm kim loại phẳng đặt song song, cách nhau một khoảng nhỏ và nối với hai cực của nguồn điện. Một bản tích điện dương, một bản tích điện âm. Điện trường ở khoảng giữa hai bản (trừ chỗ sát mép) là điện trường đều, có chiều từ bản dương sang bản âm.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="60" y1="40" x2="260" y2="40" stroke-width="4"/><line x1="60" y1="160" x2="260" y2="160" stroke-width="4"/><g stroke="#38b6ff" stroke-width="1.8"><line x1="80" y1="44" x2="80" y2="156"/><line x1="120" y1="44" x2="120" y2="156"/><line x1="160" y1="44" x2="160" y2="156"/><line x1="200" y1="44" x2="200" y2="156"/><line x1="240" y1="44" x2="240" y2="156"/></g><g fill="#38b6ff" stroke="none"><path d="M80 106 l-4.500 -10 h9 z"/><path d="M120 106 l-4.500 -10 h9 z"/><path d="M160 106 l-4.500 -10 h9 z"/><path d="M200 106 l-4.500 -10 h9 z"/><path d="M240 106 l-4.500 -10 h9 z"/></g><line x1="40" y1="40" x2="40" y2="160" stroke-width="1"/><line x1="35" y1="40" x2="45" y2="40" stroke-width="1"/><line x1="35" y1="160" x2="45" y2="160" stroke-width="1"/><g fill="currentColor" stroke="none"><text x="160" y="28" font-size="16" text-anchor="middle">+   +   +   +   +</text><text x="160" y="182" font-size="16" text-anchor="middle">−   −   −   −   −</text><text x="30" y="105" font-size="14" text-anchor="middle">d</text><text x="275" y="105" font-size="14" text-anchor="middle">E</text></g></svg>`,
      caption: r`Giữa hai bản phẳng tích điện trái dấu, đường sức là những đoạn thẳng song song, cách đều, hướng từ bản dương sang bản âm.`,
    },
    {
      type: "key",
      title: "Cường độ điện trường giữa hai bản phẳng",
      text: r`$E = \dfrac{U}{d}$, trong đó $U$ (V) là hiệu điện thế giữa hai bản, $d$ (m) là khoảng cách giữa hai bản. Điện tích $q$ đặt ở bất kì đâu giữa hai bản cũng chịu cùng một lực $F = |q|E$.`,
    },
    {
      type: "example",
      q: r`Hai bản kim loại phẳng song song cách nhau $2\ \mathrm{cm}$, hiệu điện thế giữa hai bản là $200\ \mathrm{V}$. Tính cường độ điện trường giữa hai bản, lực điện và gia tốc của một electron ở giữa hai bản (bỏ qua trọng lực). Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$, $m_e = 9{,}1 \cdot 10^{-31}\ \mathrm{kg}$.`,
      steps: [
        r`Đổi $d = 2\ \mathrm{cm} = 0{,}02\ \mathrm{m}$. $E = \dfrac{U}{d} = \dfrac{200}{0{,}02} = 10^4\ \mathrm{V/m}$.`,
        r`Lực điện: $F = eE = 1{,}6 \cdot 10^{-19} \cdot 10^4 = 1{,}6 \cdot 10^{-15}\ \mathrm{N}$. Electron mang điện âm nên lực hướng về bản dương.`,
        r`Gia tốc: $a = \dfrac{F}{m_e} = \dfrac{1{,}6 \cdot 10^{-15}}{9{,}1 \cdot 10^{-31}}$.`,
        r`$a \approx 1{,}76 \cdot 10^{15}\ \mathrm{m/s^2}$, lớn gấp rất nhiều lần gia tốc trọng trường. Vì vậy với electron, ta bỏ qua trọng lực.`,
      ],
    },
    { type: "heading", text: "Điện tích bay vào điện trường đều" },
    {
      type: "text",
      text: r`Một hạt mang điện bay vào khoảng giữa hai bản với vận tốc $\vec{v}_0$ vuông góc với đường sức. Lực điện không đổi và vuông góc với $\vec{v}_0$, giống như trọng lực tác dụng lên vật bị ném ngang. Vì vậy chuyển động của hạt giống chuyển động ném ngang:`,
    },
    {
      type: "list",
      items: [
        r`Theo phương song song với hai bản: hạt chuyển động thẳng đều, $x = v_0t$.`,
        r`Theo phương đường sức: hạt chuyển động nhanh dần đều từ trạng thái nghỉ với gia tốc $a = \dfrac{|q|E}{m}$, độ lệch $y = \dfrac{1}{2}at^2$.`,
        r`Quỹ đạo trong điện trường là một đoạn parabol, lệch về phía bản âm nếu hạt mang điện dương, lệch về phía bản dương nếu hạt mang điện âm. Ra khỏi hai bản, hạt bay thẳng.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="60" y1="40" x2="260" y2="40" stroke-width="4"/><line x1="60" y1="160" x2="260" y2="160" stroke-width="4"/><path d="M25 100 L60 100 Q160 100 260 60 L305 42" stroke="#38b6ff" stroke-width="2.2"/><circle cx="20" cy="100" r="6"/><line x1="20" y1="82" x2="48" y2="82"/><line x1="160" y1="90" x2="160" y2="64"/><line x1="285" y1="110" x2="285" y2="142"/><g fill="currentColor" stroke="none"><path d="M56 82 l-10 -4.500 v9 z"/><path d="M160 56 l-4.500 10 h9 z"/><path d="M285 150 l-4.500 -10 h9 z"/><text x="20" y="104" font-size="11" text-anchor="middle">−</text><text x="34" y="74" font-size="13" text-anchor="middle">v₀</text><text x="170" y="74" font-size="13">F</text><text x="296" y="132" font-size="13">E</text><text x="160" y="28" font-size="16" text-anchor="middle">+   +   +   +   +</text><text x="160" y="182" font-size="16" text-anchor="middle">−   −   −   −   −</text></g></svg>`,
      caption: r`Electron bay vào theo phương song song với hai bản. Lực điện hướng về bản dương nên quỹ đạo là đoạn parabol cong về phía bản dương.`,
    },
    {
      type: "example",
      q: r`Một electron bay vào chính giữa hai bản phẳng ở ví dụ trên ($E = 10^4\ \mathrm{V/m}$, $d = 2\ \mathrm{cm}$) với vận tốc $v_0 = 2 \cdot 10^7\ \mathrm{m/s}$ song song với hai bản. Hai bản dài $5\ \mathrm{cm}$. Tính độ lệch của electron theo phương đường sức khi ra khỏi hai bản. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$, $m_e = 9{,}1 \cdot 10^{-31}\ \mathrm{kg}$.`,
      steps: [
        r`Thời gian bay giữa hai bản: $t = \dfrac{l}{v_0} = \dfrac{0{,}05}{2 \cdot 10^7} = 2{,}5 \cdot 10^{-9}\ \mathrm{s}$.`,
        r`Gia tốc theo phương đường sức (ví dụ trên): $a \approx 1{,}76 \cdot 10^{15}\ \mathrm{m/s^2}$.`,
        r`Độ lệch: $y = \dfrac{1}{2}at^2 = \dfrac{1}{2} \cdot 1{,}76 \cdot 10^{15} \cdot (2{,}5 \cdot 10^{-9})^2 \approx 5{,}5 \cdot 10^{-3}\ \mathrm{m}$.`,
        r`$y \approx 5{,}5\ \mathrm{mm}$, nhỏ hơn nửa khoảng cách hai bản ($10\ \mathrm{mm}$) nên electron ra khỏi hai bản mà không chạm bản, lệch $5{,}5\ \mathrm{mm}$ về phía bản dương.`,
      ],
    },
    { type: "heading", text: "Ứng dụng" },
    {
      type: "list",
      items: [
        r`Máy lọc bụi tĩnh điện: khói đi qua vùng làm bụi nhiễm điện, rồi đi giữa các tấm kim loại tích điện. Lực điện kéo hạt bụi về tấm kim loại, khí thoát ra sạch hơn.`,
        r`Máy in phun: giọt mực nhỏ được tích điện rồi bay qua điện trường đều giữa hai bản. Thay đổi điện tích hoặc hiệu điện thế thì giọt mực bị lệch nhiều hay ít, rơi đúng chỗ cần in trên giấy.`,
        r`Ống phóng điện tử trong màn hình kiểu cũ (CRT), máy dao động kí: chùm electron bị lệch giữa hai cặp bản phẳng để vẽ hình trên màn huỳnh quang.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Điện trường đều: $\vec{E}$ như nhau ở mọi điểm, đường sức thẳng song song cách đều, hướng từ bản dương sang bản âm. $E = \dfrac{U}{d}$, $F = |q|E$, $a = \dfrac{|q|E}{m}$. Điện tích bay vào vuông góc với đường sức thì chuyển động giống ném ngang: quỹ đạo parabol.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: để $d$ theo xentimét hay milimét trong $E = \dfrac{U}{d}$.`,
        r`Lỗi hay gặp: cho rằng electron lệch về phía bản âm. Electron mang điện âm nên bị bản dương hút.`,
        r`Lỗi hay gặp: nghĩ lực điện ở gần bản lớn hơn ở giữa hai bản. Trong điện trường đều, lực như nhau ở mọi điểm.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đường sức điện của một điện trường đều là`,
      options: [
        r`những đường cong khép kín.`,
        r`những đường thẳng song song, cách đều nhau.`,
        r`những đường tròn đồng tâm.`,
        r`những đường thẳng xuất phát từ cùng một điểm.`,
      ],
      answer: 1,
      explain: r`Trong điện trường đều, $\vec{E}$ cùng phương, cùng chiều, cùng độ lớn ở mọi điểm, nên đường sức là những đường thẳng song song và cách đều. Đường thẳng xuất phát từ một điểm là đường sức của điện tích điểm.`,
    },
    {
      kind: "choice",
      q: r`Hai bản kim loại phẳng song song cách nhau $4\ \mathrm{mm}$ được nối với nguồn có hiệu điện thế $120\ \mathrm{V}$. Cường độ điện trường giữa hai bản là`,
      options: [r`$30\ \mathrm{V/m}$.`, r`$300\ \mathrm{V/m}$.`, r`$480\ \mathrm{V/m}$.`, r`$3 \cdot 10^4\ \mathrm{V/m}$.`],
      answer: 3,
      steps: [r`Đổi $d = 4\ \mathrm{mm} = 4 \cdot 10^{-3}\ \mathrm{m}$.`, r`$E = \dfrac{U}{d} = \dfrac{120}{4 \cdot 10^{-3}} = 3 \cdot 10^4\ \mathrm{V/m}$.`],
    },
    {
      kind: "tf",
      q: r`Hai bản kim loại phẳng đặt nằm ngang, cách nhau $2\ \mathrm{cm}$; bản trên tích điện dương, hiệu điện thế giữa hai bản là $600\ \mathrm{V}$. Một giọt dầu tích điện có khối lượng $4{,}8 \cdot 10^{-15}\ \mathrm{kg}$ nằm lơ lửng đứng yên giữa hai bản. Lấy $g = 10\ \mathrm{m/s^2}$, $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
      statements: [
        {
          text: r`Cường độ điện trường giữa hai bản là $300\ \mathrm{V/m}$.`,
          answer: false,
          steps: [r`Đổi $d = 0{,}02\ \mathrm{m}$: $E = \dfrac{600}{0{,}02} = 3 \cdot 10^4\ \mathrm{V/m}$.`, r`$300\ \mathrm{V/m}$ là kết quả khi để $d = 2$ (xentimét). Phát biểu sai.`],
        },
        { text: r`Lực điện tác dụng lên giọt dầu hướng thẳng đứng lên trên.`, answer: true, explain: r`Giọt dầu đứng yên nên lực điện cân bằng với trọng lực, mà trọng lực hướng xuống, vậy lực điện hướng lên.` },
        { text: r`Giọt dầu mang điện tích dương.`, answer: false, explain: r`Bản trên dương nên $\vec{E}$ hướng xuống. Lực điện hướng lên, ngược chiều $\vec{E}$, nên giọt dầu mang điện tích âm.` },
        {
          text: r`Giọt dầu thừa 10 electron.`,
          answer: true,
          steps: [
            r`Cân bằng lực: $|q|E = mg$, suy ra $|q| = \dfrac{mg}{E} = \dfrac{4{,}8 \cdot 10^{-15} \cdot 10}{3 \cdot 10^4} = 1{,}6 \cdot 10^{-18}\ \mathrm{C}$.`,
            r`Số electron thừa: $n = \dfrac{|q|}{e} = \dfrac{1{,}6 \cdot 10^{-18}}{1{,}6 \cdot 10^{-19}} = 10$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một proton được thả không vận tốc đầu trong điện trường đều có cường độ $5 \cdot 10^3\ \mathrm{V/m}$. Bỏ qua trọng lực. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$, $m_p = 1{,}67 \cdot 10^{-27}\ \mathrm{kg}$. Gia tốc của proton là $x \cdot 10^{11}\ \mathrm{m/s^2}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "4,8",
      steps: [
        r`Lực điện: $F = eE = 1{,}6 \cdot 10^{-19} \cdot 5 \cdot 10^3 = 8 \cdot 10^{-16}\ \mathrm{N}$.`,
        r`$a = \dfrac{F}{m_p} = \dfrac{8 \cdot 10^{-16}}{1{,}67 \cdot 10^{-27}} \approx 4{,}79 \cdot 10^{11}\ \mathrm{m/s^2}$.`,
        r`Làm tròn: $x = 4{,}8$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hai bản phẳng song song dài $4\ \mathrm{cm}$, cách nhau $1\ \mathrm{cm}$, hiệu điện thế giữa hai bản là $200\ \mathrm{V}$. Một electron bay vào chính giữa hai bản với vận tốc $4 \cdot 10^7\ \mathrm{m/s}$ song song với hai bản. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$, $m_e = 9{,}1 \cdot 10^{-31}\ \mathrm{kg}$. Khi ra khỏi hai bản, electron bị lệch theo phương đường sức bao nhiêu milimét? (Làm tròn đến hàng phần mười.)`,
      answer: "1,8",
      steps: [
        r`$E = \dfrac{U}{d} = \dfrac{200}{0{,}01} = 2 \cdot 10^4\ \mathrm{V/m}$.`,
        r`$a = \dfrac{eE}{m_e} = \dfrac{1{,}6 \cdot 10^{-19} \cdot 2 \cdot 10^4}{9{,}1 \cdot 10^{-31}} \approx 3{,}52 \cdot 10^{15}\ \mathrm{m/s^2}$.`,
        r`Thời gian bay: $t = \dfrac{0{,}04}{4 \cdot 10^7} = 10^{-9}\ \mathrm{s}$.`,
        r`$y = \dfrac{1}{2}at^2 \approx \dfrac{1}{2} \cdot 3{,}52 \cdot 10^{15} \cdot 10^{-18} \approx 1{,}76 \cdot 10^{-3}\ \mathrm{m}$.`,
        r`$y \approx 1{,}8\ \mathrm{mm}$, nhỏ hơn $5\ \mathrm{mm}$ nên electron không chạm bản.`,
      ],
    },
  ],
};

// Vật lí 11, chương 3: Khái niệm điện trường. Cường độ điện trường.
const r = String.raw;

export default {
  title: "Khái niệm điện trường. Cường độ điện trường",
  goals: [
    r`Nêu được điện trường là gì và cường độ điện trường $\vec{E} = \dfrac{\vec{F}}{q}$ đặc trưng cho điều gì.`,
    r`Tính được cường độ điện trường của một điện tích điểm $E = k\dfrac{|Q|}{\varepsilon r^2}$ và vẽ được chiều của nó.`,
    r`Tổng hợp được điện trường do hai điện tích điểm gây ra tại một điểm.`,
    r`Mô tả được đường sức điện của điện tích dương và điện tích âm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ở bài trước, hai điện tích hút hay đẩy nhau dù không chạm vào nhau. Vậy lực truyền qua khoảng không bằng cách nào? Câu trả lời: quanh mỗi điện tích có một "vùng ảnh hưởng" gọi là điện trường. Điện tích khác đi vào vùng này thì bị lực tác dụng.`,
    },
    { type: "heading", text: "Điện trường" },
    {
      type: "text",
      text: r`Điện trường là dạng vật chất bao quanh điện tích. Tính chất cơ bản của điện trường là tác dụng lực điện lên điện tích khác đặt trong nó. Muốn biết một chỗ có điện trường hay không, ta đặt vào đó một điện tích nhỏ, gọi là điện tích thử, và xem nó có chịu lực điện không.`,
    },
    { type: "heading", text: "Cường độ điện trường" },
    {
      type: "key",
      title: "Cường độ điện trường",
      text: r`Cường độ điện trường tại một điểm đặc trưng cho tác dụng lực của điện trường tại điểm đó: $\vec{E} = \dfrac{\vec{F}}{q}$, độ lớn $E = \dfrac{F}{|q|}$. Đơn vị: vôn trên mét (V/m), cũng bằng N/C. Ngược lại, điện tích $q$ đặt tại điểm có cường độ $\vec{E}$ chịu lực $\vec{F} = q\vec{E}$.`,
    },
    {
      type: "text",
      text: r`Nếu $q > 0$ thì lực $\vec{F}$ cùng chiều $\vec{E}$. Nếu $q < 0$ thì $\vec{F}$ ngược chiều $\vec{E}$. Cường độ điện trường tại một điểm không phụ thuộc vào điện tích thử, chỉ phụ thuộc vào điện tích gây ra điện trường và vị trí của điểm đó.`,
    },
    {
      type: "key",
      title: "Điện trường của một điện tích điểm Q",
      text: r`Tại điểm cách $Q$ một khoảng $r$: $E = k\dfrac{|Q|}{\varepsilon r^2}$, với $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$. Vectơ $\vec{E}$ nằm trên đường thẳng nối $Q$ với điểm đó. $Q > 0$: $\vec{E}$ hướng ra xa $Q$. $Q < 0$: $\vec{E}$ hướng về phía $Q$.`,
    },
    {
      type: "example",
      q: r`Điện tích điểm $Q = 4 \cdot 10^{-9}\ \mathrm{C}$ đặt trong chân không. Tính cường độ điện trường tại điểm $M$ cách $Q$ một khoảng $2\ \mathrm{cm}$. Đặt tại $M$ điện tích $q = -2 \cdot 10^{-9}\ \mathrm{C}$ thì lực điện tác dụng lên $q$ có độ lớn và chiều thế nào? Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
      steps: [
        r`Đổi $r = 2\ \mathrm{cm} = 0{,}02\ \mathrm{m}$, $r^2 = 4 \cdot 10^{-4}\ \mathrm{m^2}$.`,
        r`$E = k\dfrac{|Q|}{r^2} = 9 \cdot 10^9 \cdot \dfrac{4 \cdot 10^{-9}}{4 \cdot 10^{-4}} = 9 \cdot 10^4\ \mathrm{V/m}$. Vì $Q > 0$, $\vec{E}$ hướng ra xa $Q$.`,
        r`Lực điện: $F = |q|E = 2 \cdot 10^{-9} \cdot 9 \cdot 10^4 = 1{,}8 \cdot 10^{-4}\ \mathrm{N}$.`,
        r`$q < 0$ nên $\vec{F}$ ngược chiều $\vec{E}$, tức là hướng về phía $Q$ (hai điện tích trái dấu hút nhau). Đáp số: $E = 9 \cdot 10^4\ \mathrm{V/m}$, $F = 1{,}8 \cdot 10^{-4}\ \mathrm{N}$.`,
      ],
    },
    { type: "heading", text: "Nguyên lí chồng chất điện trường" },
    {
      type: "text",
      text: r`Khi có nhiều điện tích, mỗi điện tích gây ra tại điểm $M$ một vectơ cường độ điện trường riêng. Điện trường tổng hợp là tổng các vectơ đó: $\vec{E} = \vec{E}_1 + \vec{E}_2 + \ldots$ Cùng chiều thì cộng độ lớn, ngược chiều thì trừ, vuông góc thì dùng định lí Pythagore.`,
    },
    {
      type: "example",
      q: r`Trong chân không, tại $A$ đặt $Q_1 = 3{,}6 \cdot 10^{-9}\ \mathrm{C}$, tại $B$ đặt $Q_2 = 4{,}8 \cdot 10^{-9}\ \mathrm{C}$. Điểm $M$ cách $A$ $3\ \mathrm{cm}$, cách $B$ $4\ \mathrm{cm}$, $AB = 5\ \mathrm{cm}$. Tính cường độ điện trường tổng hợp tại $M$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
      figure: r`<svg viewBox="0 0 300 215" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="110" y1="50" x2="110" y2="140" stroke-width="1"/><line x1="110" y1="140" x2="230" y2="140" stroke-width="1"/><line x1="110" y1="50" x2="230" y2="140" stroke-width="1"/><g stroke-width="1" stroke-dasharray="4 3"><line x1="110" y1="194" x2="69.5" y2="194"/><line x1="69.5" y1="140" x2="69.5" y2="194"/></g><circle cx="110" cy="50" r="8"/><circle cx="230" cy="140" r="8"/><line x1="110" y1="140" x2="110" y2="186"/><line x1="110" y1="140" x2="78" y2="140"/><line x1="110" y1="140" x2="75.5" y2="186" stroke="#38b6ff" stroke-width="2.2"/><path d="M69.5 194 L79.1 188.7 L71.9 183.3 z" fill="#38b6ff" stroke="none"/><g fill="currentColor" stroke="none"><path d="M110 194 l-4.500 -10 h9 z"/><path d="M70 140 l10 -4.500 v9 z"/><text x="110" y="55" font-size="12" text-anchor="middle">+</text><text x="230" y="145" font-size="12" text-anchor="middle">+</text><text x="122" y="44" font-size="13">A (Q₁)</text><text x="230" y="166" font-size="13" text-anchor="middle">B (Q₂)</text><text x="118" y="156" font-size="13">M</text><text x="104" y="98" font-size="12" text-anchor="end">3 cm</text><text x="170" y="134" font-size="12" text-anchor="middle">4 cm</text><text x="176" y="86" font-size="12">5 cm</text><text x="118" y="196" font-size="13">E₁</text><text x="74" y="132" font-size="13" text-anchor="middle">E₂</text><text x="58" y="208" font-size="13" text-anchor="middle">E</text></g></svg>`,
      steps: [
        r`$3^2 + 4^2 = 5^2$ nên tam giác $AMB$ vuông tại $M$: $MA \perp MB$.`,
        r`$E_1 = 9 \cdot 10^9 \cdot \dfrac{3{,}6 \cdot 10^{-9}}{0{,}03^2} = 3{,}6 \cdot 10^4\ \mathrm{V/m}$, hướng ra xa $A$.`,
        r`$E_2 = 9 \cdot 10^9 \cdot \dfrac{4{,}8 \cdot 10^{-9}}{0{,}04^2} = 2{,}7 \cdot 10^4\ \mathrm{V/m}$, hướng ra xa $B$.`,
        r`$\vec{E}_1 \perp \vec{E}_2$ nên $E = \sqrt{E_1^2 + E_2^2} = \sqrt{3{,}6^2 + 2{,}7^2} \cdot 10^4$.`,
        r`$E = 4{,}5 \cdot 10^4\ \mathrm{V/m}$.`,
      ],
    },
    { type: "heading", text: "Đường sức điện" },
    {
      type: "text",
      text: r`Đường sức điện là đường mà tiếp tuyến tại mỗi điểm trùng với phương của $\vec{E}$ tại điểm đó, chiều của đường sức là chiều của $\vec{E}$. Các đường sức điện không cắt nhau. Chỗ nào đường sức dày thì điện trường mạnh, chỗ thưa thì điện trường yếu. Đường sức điện bắt đầu ở điện tích dương và kết thúc ở điện tích âm (hoặc ở vô cực).`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="99.8" y1="91.1" x2="142.3" y2="108.7"/><line x1="91.1" y1="99.8" x2="108.7" y2="142.3"/><line x1="78.9" y1="99.8" x2="61.3" y2="142.3"/><line x1="70.2" y1="91.1" x2="27.7" y2="108.7"/><line x1="70.2" y1="78.9" x2="27.7" y2="61.3"/><line x1="78.9" y1="70.2" x2="61.3" y2="27.7"/><line x1="91.1" y1="70.2" x2="108.7" y2="27.7"/><line x1="99.8" y1="78.9" x2="142.3" y2="61.3"/><line x1="249.8" y1="91.1" x2="292.3" y2="108.7"/><line x1="241.1" y1="99.8" x2="258.7" y2="142.3"/><line x1="228.9" y1="99.8" x2="211.3" y2="142.3"/><line x1="220.2" y1="91.1" x2="177.7" y2="108.7"/><line x1="220.2" y1="78.9" x2="177.7" y2="61.3"/><line x1="228.9" y1="70.2" x2="211.3" y2="27.7"/><line x1="241.1" y1="70.2" x2="258.7" y2="27.7"/><line x1="249.8" y1="78.9" x2="292.3" y2="61.3"/><circle cx="85" cy="85" r="14" stroke="#38b6ff" stroke-width="2"/><circle cx="235" cy="85" r="14" stroke="#38b6ff" stroke-width="2"/><g fill="currentColor" stroke="none"><path d="M129.3 103.4 L118.4 103.7 L121.8 95.4 z"/><path d="M103.4 129.3 L95.4 121.8 L103.7 118.4 z"/><path d="M66.6 129.3 L66.3 118.4 L74.6 121.8 z"/><path d="M40.7 103.4 L48.2 95.4 L51.6 103.7 z"/><path d="M40.7 66.6 L51.6 66.3 L48.2 74.6 z"/><path d="M66.6 40.7 L74.6 48.2 L66.3 51.6 z"/><path d="M103.4 40.7 L103.7 51.6 L95.4 48.2 z"/><path d="M129.3 66.6 L121.8 74.6 L118.4 66.3 z"/><path d="M262.7 96.5 L270.2 104.5 L273.7 96.1 z"/><path d="M246.5 112.7 L246.1 123.7 L254.5 120.2 z"/><path d="M223.5 112.7 L215.5 120.2 L223.9 123.7 z"/><path d="M207.3 96.5 L196.3 96.1 L199.8 104.5 z"/><path d="M207.3 73.5 L199.8 65.5 L196.3 73.9 z"/><path d="M223.5 57.3 L223.9 46.3 L215.5 49.8 z"/><path d="M246.5 57.3 L254.5 49.8 L246.1 46.3 z"/><path d="M262.7 73.5 L273.7 73.9 L270.2 65.5 z"/><text x="85" y="91" font-size="18" text-anchor="middle">+</text><text x="235" y="91" font-size="18" text-anchor="middle">−</text><text x="85" y="180" font-size="13" text-anchor="middle">Q &gt; 0</text><text x="235" y="180" font-size="13" text-anchor="middle">Q &lt; 0</text></g></svg>`,
      caption: r`Đường sức điện của điện tích điểm là các đường thẳng hướng tâm: đi ra khỏi điện tích dương, đi vào điện tích âm. Càng gần điện tích, đường sức càng dày, điện trường càng mạnh.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$\vec{F} = q\vec{E}$: điện tích dương chịu lực cùng chiều $\vec{E}$, điện tích âm chịu lực ngược chiều $\vec{E}$. Điện tích điểm: $E = k\dfrac{|Q|}{\varepsilon r^2}$, hướng ra xa $Q$ nếu $Q > 0$, hướng về $Q$ nếu $Q < 0$. Nhiều điện tích: cộng vectơ $\vec{E} = \vec{E}_1 + \vec{E}_2 + \ldots$ Đơn vị V/m.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ chiều của $\vec{E}$ phụ thuộc vào dấu của điện tích thử $q$. Chiều $\vec{E}$ chỉ do $Q$ quyết định; dấu của $q$ chỉ quyết định chiều của lực.`,
        r`Lỗi hay gặp: cộng độ lớn $E_1 + E_2$ khi hai vectơ không cùng chiều.`,
        r`Lỗi hay gặp: dùng $r$ (không bình phương) trong công thức $E = k\dfrac{|Q|}{r^2}$, hoặc quên đổi xentimét ra mét.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị của cường độ điện trường là`,
      options: [r`V·m.`, r`C/N.`, r`N·C.`, r`V/m.`],
      answer: 3,
      explain: r`$E = \dfrac{F}{|q|}$ nên đơn vị là N/C, bằng V/m. Trong sách và đề thi thường dùng V/m.`,
    },
    {
      kind: "choice",
      q: r`Điện tích điểm $Q = 5 \cdot 10^{-9}\ \mathrm{C}$ đặt trong một chất lỏng có hằng số điện môi $\varepsilon = 2{,}5$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$. Cường độ điện trường tại điểm cách $Q$ một khoảng $3\ \mathrm{cm}$ là`,
      options: [r`$5 \cdot 10^4\ \mathrm{V/m}$.`, r`$2 \cdot 10^4\ \mathrm{V/m}$.`, r`$600\ \mathrm{V/m}$.`, r`$2\ \mathrm{V/m}$.`],
      answer: 1,
      steps: [
        r`Đổi $r = 0{,}03\ \mathrm{m}$, $r^2 = 9 \cdot 10^{-4}\ \mathrm{m^2}$.`,
        r`$E = k\dfrac{|Q|}{\varepsilon r^2} = \dfrac{9 \cdot 10^9 \cdot 5 \cdot 10^{-9}}{2{,}5 \cdot 9 \cdot 10^{-4}} = \dfrac{45}{2{,}25 \cdot 10^{-3}}$.`,
        r`$E = 2 \cdot 10^4\ \mathrm{V/m}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Điện tích điểm $Q = -2 \cdot 10^{-8}\ \mathrm{C}$ đặt trong chân không. Điểm $M$ cách $Q$ một khoảng $10\ \mathrm{cm}$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$.`,
      statements: [
        { text: r`Vectơ cường độ điện trường tại $M$ hướng ra xa $Q$.`, answer: false, explain: r`$Q < 0$ nên $\vec{E}$ tại $M$ hướng về phía $Q$.` },
        {
          text: r`Cường độ điện trường tại $M$ có độ lớn $1{,}8 \cdot 10^4\ \mathrm{V/m}$.`,
          answer: true,
          steps: [r`$r = 0{,}1\ \mathrm{m}$, $r^2 = 0{,}01\ \mathrm{m^2}$.`, r`$E = 9 \cdot 10^9 \cdot \dfrac{2 \cdot 10^{-8}}{0{,}01} = 1{,}8 \cdot 10^4\ \mathrm{V/m}$. Phát biểu đúng.`],
        },
        { text: r`Lực điện tác dụng lên một electron đặt tại $M$ hướng ra xa $Q$.`, answer: true, explain: r`Electron mang điện âm nên chịu lực ngược chiều $\vec{E}$. $\vec{E}$ hướng về $Q$ nên lực hướng ra xa $Q$ (hai điện tích âm đẩy nhau).` },
        {
          text: r`Tại điểm cách $Q$ $20\ \mathrm{cm}$, cường độ điện trường là $9 \cdot 10^3\ \mathrm{V/m}$.`,
          answer: false,
          steps: [r`Khoảng cách tăng 2 lần thì $E$ giảm $2^2 = 4$ lần.`, r`$E' = \dfrac{1{,}8 \cdot 10^4}{4} = 4{,}5 \cdot 10^3\ \mathrm{V/m}$, không phải $9 \cdot 10^3\ \mathrm{V/m}$. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Hai điện tích điểm $q_1 = 4 \cdot 10^{-9}\ \mathrm{C}$ và $q_2 = -4 \cdot 10^{-9}\ \mathrm{C}$ đặt tại $A$ và $B$ trong không khí, $AB = 6\ \mathrm{cm}$. Lấy $k = 9 \cdot 10^9\ \mathrm{N \cdot m^2/C^2}$. Cường độ điện trường tại trung điểm $M$ của $AB$ là $x \cdot 10^4\ \mathrm{V/m}$. Tìm $x$.`,
      answer: "8",
      steps: [
        r`$MA = MB = 0{,}03\ \mathrm{m}$. Mỗi điện tích gây ra tại $M$: $E_1 = E_2 = 9 \cdot 10^9 \cdot \dfrac{4 \cdot 10^{-9}}{0{,}03^2} = 4 \cdot 10^4\ \mathrm{V/m}$.`,
        r`$q_1 > 0$: $\vec{E}_1$ hướng ra xa $A$, tức là về phía $B$. $q_2 < 0$: $\vec{E}_2$ hướng về $B$. Hai vectơ cùng chiều.`,
        r`$E = E_1 + E_2 = 8 \cdot 10^4\ \mathrm{V/m}$, nên $x = 8$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hai điện tích điểm $q_1 = 9 \cdot 10^{-9}\ \mathrm{C}$ và $q_2 = 4 \cdot 10^{-9}\ \mathrm{C}$ đặt tại $A$ và $B$ trong không khí, $AB = 10\ \mathrm{cm}$. Điểm $M$ trên đoạn $AB$ có cường độ điện trường tổng hợp bằng 0. Khoảng cách $MA$ bằng bao nhiêu xentimét?`,
      answer: "6",
      steps: [
        r`Trên đoạn $AB$, hai điện tích cùng dấu gây ra hai vectơ ngược chiều. $E = 0$ khi $E_1 = E_2$.`,
        r`Đặt $MA = x$ (cm) thì $MB = 10 - x$. $k\dfrac{q_1}{x^2} = k\dfrac{q_2}{(10 - x)^2}$, tức là $\dfrac{9}{x^2} = \dfrac{4}{(10 - x)^2}$.`,
        r`Lấy căn hai vế: $\dfrac{3}{x} = \dfrac{2}{10 - x}$, suy ra $30 - 3x = 2x$.`,
        r`$x = 6\ \mathrm{cm}$.`,
      ],
    },
  ],
};

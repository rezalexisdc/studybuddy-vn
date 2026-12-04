// Vật lí 11, chương 4: Điện trở. Định luật Ohm.
const r = String.raw;

export default {
  title: "Điện trở. Định luật Ohm",
  goals: [
    r`Định nghĩa được điện trở $R = \dfrac{U}{I}$, đơn vị ôm ($\Omega$), và phát biểu được định luật Ohm.`,
    r`Tính được điện trở của dây dẫn $R = \rho\dfrac{l}{S}$.`,
    r`Đọc được đặc tuyến vôn – ampe ($I$ theo $U$) của điện trở kim loại và của đèn sợi đốt.`,
    r`Nêu được điện trở kim loại tăng khi nhiệt độ tăng, điện trở nhiệt NTC giảm khi nhiệt độ tăng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Bóng đèn sợi đốt hay cháy đúng lúc vừa bật công tắc. Lí do: khi còn nguội, dây tóc có điện trở nhỏ hơn nhiều so với lúc nóng sáng, nên trong khoảnh khắc đầu dòng điện qua nó rất lớn. Bài này cho em biết điện trở là gì và nó thay đổi thế nào.`,
    },
    { type: "heading", text: "Điện trở" },
    {
      type: "key",
      title: "Điện trở",
      text: r`Điện trở của một vật dẫn đặc trưng cho mức độ cản trở dòng điện của vật dẫn đó: $R = \dfrac{U}{I}$, với $U$ (V) là hiệu điện thế giữa hai đầu vật dẫn, $I$ (A) là cường độ dòng điện qua nó. Đơn vị ôm: $1\ \Omega = 1\ \mathrm{V/A}$.`,
    },
    {
      type: "key",
      title: "Định luật Ohm",
      text: r`Cường độ dòng điện chạy qua một đoạn dây dẫn kim loại (ở nhiệt độ không đổi) tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của dây: $I = \dfrac{U}{R}$.`,
    },
    {
      type: "text",
      text: r`Đồ thị biểu diễn $I$ theo $U$ gọi là đường đặc trưng vôn – ampe (đặc tuyến vôn – ampe). Với vật dẫn tuân theo định luật Ohm, $R$ không đổi nên đường này là một đoạn thẳng đi qua gốc toạ độ. Đường càng dốc thì điện trở càng nhỏ.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="300" y2="170"/><line x1="40" y1="170" x2="40" y2="20"/><line x1="40" y1="170" x2="200" y2="30" stroke-width="2.2"/><path d="M40 170 Q120 110 285 90" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M308 170 l-10 -4.500 v9 z"/><path d="M40 12 l-4.500 10 h9 z"/><text x="300" y="190" font-size="13" text-anchor="end">U</text><text x="50" y="22" font-size="13">I</text><text x="30" y="184" font-size="12" text-anchor="middle">O</text><text x="206" y="36" font-size="13">vật dẫn kim loại</text><text x="285" y="112" font-size="13" text-anchor="end">đèn sợi đốt</text></g></svg>`,
      caption: r`Đặc tuyến vôn – ampe. Vật dẫn kim loại ở nhiệt độ không đổi: đoạn thẳng qua gốc toạ độ. Đèn sợi đốt: đường cong thoải dần, vì dây tóc càng nóng thì điện trở càng lớn.`,
    },
    {
      type: "example",
      q: r`Đặt hiệu điện thế $6\ \mathrm{V}$ vào hai đầu một điện trở thì dòng điện qua nó là $0{,}4\ \mathrm{A}$. Tính điện trở. Nếu tăng hiệu điện thế lên $9\ \mathrm{V}$ (điện trở không đổi) thì dòng điện bằng bao nhiêu?`,
      steps: [
        r`$R = \dfrac{U}{I} = \dfrac{6}{0{,}4} = 15\ \Omega$.`,
        r`Điện trở không đổi, theo định luật Ohm: $I' = \dfrac{U'}{R} = \dfrac{9}{15}$.`,
        r`$I' = 0{,}6\ \mathrm{A}$. ($U$ tăng 1,5 lần thì $I$ cũng tăng 1,5 lần.)`,
      ],
    },
    { type: "heading", text: "Điện trở của dây dẫn" },
    {
      type: "key",
      title: "Điện trở của dây dẫn đồng chất",
      text: r`$R = \rho\dfrac{l}{S}$, với $l$ (m) là chiều dài dây, $S$ ($\mathrm{m^2}$) là tiết diện, $\rho$ ($\Omega \cdot \mathrm{m}$) là điện trở suất của chất làm dây. Dây càng dài, càng mảnh thì điện trở càng lớn.`,
    },
    {
      type: "example",
      q: r`Một cuộn dây đồng dài $50\ \mathrm{m}$, tiết diện $0{,}5\ \mathrm{mm^2}$. Điện trở suất của đồng là $1{,}7 \cdot 10^{-8}\ \Omega \cdot \mathrm{m}$. Tính điện trở của cuộn dây.`,
      steps: [
        r`Đổi $S = 0{,}5\ \mathrm{mm^2} = 5 \cdot 10^{-7}\ \mathrm{m^2}$.`,
        r`$R = \rho\dfrac{l}{S} = 1{,}7 \cdot 10^{-8} \cdot \dfrac{50}{5 \cdot 10^{-7}}$.`,
        r`$R = 1{,}7\ \Omega$.`,
      ],
    },
    { type: "heading", text: "Điện trở thay đổi theo nhiệt độ" },
    {
      type: "list",
      items: [
        r`Kim loại: khi nhiệt độ tăng, các ion trong mạng tinh thể dao động mạnh hơn, cản trở electron nhiều hơn, nên điện trở tăng. Dây tóc đèn nóng sáng (khoảng $2\,500\ ^\circ\mathrm{C}$) có điện trở lớn gấp hơn chục lần lúc nguội.`,
        r`Đèn sợi đốt không tuân theo định luật Ohm: $U$ tăng thì dây tóc nóng lên, $R$ tăng, nên $I$ tăng chậm dần. Đặc tuyến là đường cong thoải dần (hình trên).`,
        r`Điện trở nhiệt (thermistor) làm từ chất bán dẫn. Loại NTC có điện trở giảm mạnh khi nhiệt độ tăng; loại PTC có điện trở tăng khi nhiệt độ tăng. Chúng được dùng làm cảm biến nhiệt độ trong nhiệt kế điện tử, tủ lạnh, nồi cơm điện, và để bảo vệ mạch.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="50" y1="170" x2="300" y2="170"/><line x1="50" y1="170" x2="50" y2="20"/><path d="M60 38 Q100 150 290 158" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M308 170 l-10 -4.500 v9 z"/><path d="M50 12 l-4.500 10 h9 z"/><text x="300" y="190" font-size="13" text-anchor="end">t (°C)</text><text x="60" y="22" font-size="13">R</text><text x="40" y="184" font-size="12" text-anchor="middle">O</text><text x="150" y="110" font-size="13">điện trở nhiệt NTC</text></g></svg>`,
      caption: r`Điện trở của điện trở nhiệt NTC giảm mạnh khi nhiệt độ tăng. Đo điện trở là biết được nhiệt độ.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$R = \dfrac{U}{I}$, định luật Ohm $I = \dfrac{U}{R}$ (vật dẫn kim loại, nhiệt độ không đổi): đặc tuyến là đường thẳng qua gốc. $R = \rho\dfrac{l}{S}$. Kim loại nóng lên thì $R$ tăng; đèn sợi đốt có đặc tuyến cong. NTC: nhiệt độ tăng thì $R$ giảm.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ điện trở phụ thuộc vào $U$ và $I$ vì $R = \dfrac{U}{I}$. Với vật dẫn kim loại ở nhiệt độ không đổi, $U$ tăng thì $I$ tăng theo, $R$ giữ nguyên.`,
        r`Lỗi hay gặp: quên đổi $\mathrm{mm^2}$ ra $\mathrm{m^2}$ khi dùng $R = \rho\dfrac{l}{S}$.`,
        r`Lỗi hay gặp: đọc đặc tuyến $I$ theo $U$ mà nghĩ đường dốc hơn là điện trở lớn hơn. Ngược lại: cùng $U$, dòng điện lớn hơn thì điện trở nhỏ hơn.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đặc tuyến vôn – ampe của đèn sợi đốt là một đường cong (không phải đường thẳng) vì`,
      options: [
        r`điện trở của dây tóc tăng khi nhiệt độ của nó tăng.`,
        r`điện trở của dây tóc giảm khi nhiệt độ của nó tăng.`,
        r`dây tóc bóng đèn không có điện trở.`,
        r`hiệu điện thế giữa hai đầu đèn luôn không đổi.`,
      ],
      answer: 0,
      explain: r`Hiệu điện thế càng lớn, dòng điện càng lớn, dây tóc càng nóng nên điện trở càng tăng. $R$ không cố định nên $I$ không tỉ lệ thuận với $U$, đặc tuyến cong thoải dần.`,
    },
    {
      kind: "choice",
      q: r`Một điện trở nhiệt loại NTC được dùng làm cảm biến nhiệt độ. Khi nhiệt độ môi trường tăng, điện trở của nó`,
      options: [r`tăng.`, r`không đổi.`, r`giảm.`, r`tăng rồi giảm.`],
      answer: 2,
      explain: r`NTC là điện trở nhiệt có hệ số nhiệt điện trở âm: nhiệt độ tăng thì điện trở giảm. Loại có điện trở tăng theo nhiệt độ là PTC.`,
    },
    {
      kind: "tf",
      q: r`Hình bên là đặc tuyến vôn – ampe của hai điện trở $R_1$ và $R_2$ ở nhiệt độ không đổi.`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="25"/><g stroke-width="1.2"><line x1="120" y1="167" x2="120" y2="173"/><line x1="200" y1="167" x2="200" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/><line x1="37" y1="150" x2="43" y2="150"/><line x1="37" y1="130" x2="43" y2="130"/><line x1="37" y1="110" x2="43" y2="110"/><line x1="37" y1="90" x2="43" y2="90"/><line x1="37" y1="70" x2="43" y2="70"/><line x1="37" y1="50" x2="43" y2="50"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="280" y1="50" x2="280" y2="170"/><line x1="40" y1="50" x2="280" y2="50"/><line x1="40" y1="110" x2="280" y2="110"/></g><line x1="40" y1="170" x2="280" y2="50" stroke="#38b6ff" stroke-width="2.4"/><line x1="40" y1="170" x2="280" y2="110" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 17 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="120" y="186" font-size="12" text-anchor="middle">2</text><text x="200" y="186" font-size="12" text-anchor="middle">4</text><text x="280" y="186" font-size="12" text-anchor="middle">6</text><text x="34" y="154" font-size="11" text-anchor="end">0,1</text><text x="34" y="134" font-size="11" text-anchor="end">0,2</text><text x="34" y="114" font-size="11" text-anchor="end">0,3</text><text x="34" y="94" font-size="11" text-anchor="end">0,4</text><text x="34" y="74" font-size="11" text-anchor="end">0,5</text><text x="34" y="54" font-size="11" text-anchor="end">0,6</text><text x="304" y="198" font-size="12" text-anchor="end">U (V)</text><text x="50" y="25" font-size="12">I (A)</text><text x="288" y="46" font-size="13">R₁</text><text x="288" y="106" font-size="13">R₂</text></g></svg>`,
      statements: [
        { text: r`$R_1 = 10\ \Omega$.`, answer: true, steps: [r`Đọc đồ thị: tại $U = 6\ \mathrm{V}$, dòng qua $R_1$ là $0{,}6\ \mathrm{A}$.`, r`$R_1 = \dfrac{6}{0{,}6} = 10\ \Omega$. Phát biểu đúng.`] },
        { text: r`$R_2$ nhỏ hơn $R_1$ vì đường của $R_2$ nằm thấp hơn.`, answer: false, explain: r`Tại $U = 6\ \mathrm{V}$, dòng qua $R_2$ chỉ $0{,}3\ \mathrm{A}$, nên $R_2 = \dfrac{6}{0{,}3} = 20\ \Omega > R_1$. Cùng hiệu điện thế mà dòng nhỏ hơn thì điện trở lớn hơn.` },
        { text: r`Khi đặt hiệu điện thế $4\ \mathrm{V}$ vào $R_2$, dòng điện qua nó là $0{,}2\ \mathrm{A}$.`, answer: true, explain: r`$I = \dfrac{U}{R_2} = \dfrac{4}{20} = 0{,}2\ \mathrm{A}$, khớp với đồ thị tại $U = 4\ \mathrm{V}$.` },
        {
          text: r`Mắc $R_1$ nối tiếp $R_2$ rồi đặt vào hiệu điện thế $12\ \mathrm{V}$ thì dòng điện trong mạch là $0{,}6\ \mathrm{A}$.`,
          answer: false,
          steps: [r`Nối tiếp: $R = R_1 + R_2 = 10 + 20 = 30\ \Omega$.`, r`$I = \dfrac{12}{30} = 0{,}4\ \mathrm{A}$, không phải $0{,}6\ \mathrm{A}$. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cần quấn một dây nicrom có tiết diện $0{,}1\ \mathrm{mm^2}$ để làm điện trở $33\ \Omega$. Điện trở suất của nicrom là $1{,}1 \cdot 10^{-6}\ \Omega \cdot \mathrm{m}$. Chiều dài dây cần dùng là bao nhiêu mét?`,
      answer: "3",
      steps: [
        r`Đổi $S = 0{,}1\ \mathrm{mm^2} = 10^{-7}\ \mathrm{m^2}$.`,
        r`Từ $R = \rho\dfrac{l}{S}$: $l = \dfrac{RS}{\rho} = \dfrac{33 \cdot 10^{-7}}{1{,}1 \cdot 10^{-6}}$.`,
        r`$l = 3\ \mathrm{m}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hình bên là đặc tuyến vôn – ampe của một bóng đèn sợi đốt nhỏ. Khi hiệu điện thế tăng từ $2\ \mathrm{V}$ lên $6\ \mathrm{V}$, điện trở của đèn tăng thêm bao nhiêu ôm?`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="25"/><g stroke-width="1.2"><line x1="120" y1="167" x2="120" y2="173"/><line x1="200" y1="167" x2="200" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/><line x1="37" y1="120" x2="43" y2="120"/><line x1="37" y1="70" x2="43" y2="70"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="120" y1="120" x2="120" y2="170"/><line x1="40" y1="120" x2="120" y2="120"/><line x1="280" y1="70" x2="280" y2="170"/><line x1="40" y1="70" x2="280" y2="70"/></g><polyline stroke="#38b6ff" stroke-width="2.4" points="40.0,170.0 48.0,164.2 56.0,158.7 64.0,153.2 72.0,148.0 80.0,142.9 88.0,138.0 96.0,133.2 104.0,128.7 112.0,124.2 120.0,120.0 128.0,115.9 136.0,112.0 144.0,108.2 152.0,104.7 160.0,101.2 168.0,98.0 176.0,94.9 184.0,92.0 192.0,89.2 200.0,86.7 208.0,84.2 216.0,82.0 224.0,79.9 232.0,78.0 240.0,76.2 248.0,74.7 256.0,73.2 264.0,72.0 272.0,70.9 280.0,70.0"/><circle cx="120" cy="120" r="3" fill="currentColor"/><circle cx="280" cy="70" r="3" fill="currentColor"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 17 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="120" y="186" font-size="12" text-anchor="middle">2</text><text x="200" y="186" font-size="12" text-anchor="middle">4</text><text x="280" y="186" font-size="12" text-anchor="middle">6</text><text x="34" y="124" font-size="11" text-anchor="end">0,25</text><text x="34" y="74" font-size="11" text-anchor="end">0,5</text><text x="304" y="198" font-size="12" text-anchor="end">U (V)</text><text x="50" y="25" font-size="12">I (A)</text></g></svg>`,
      answer: "4",
      steps: [
        r`Đọc đồ thị: tại $U_1 = 2\ \mathrm{V}$, $I_1 = 0{,}25\ \mathrm{A}$; tại $U_2 = 6\ \mathrm{V}$, $I_2 = 0{,}5\ \mathrm{A}$.`,
        r`$R_1 = \dfrac{U_1}{I_1} = \dfrac{2}{0{,}25} = 8\ \Omega$.`,
        r`$R_2 = \dfrac{U_2}{I_2} = \dfrac{6}{0{,}5} = 12\ \Omega$.`,
        r`Điện trở tăng thêm $12 - 8 = 4\ \Omega$ (dây tóc nóng hơn).`,
      ],
    },
  ],
};

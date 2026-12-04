// Vật lí 11, chương 3: Thế năng điện, điện thế và hiệu điện thế.
const r = String.raw;

export default {
  title: "Thế năng điện, điện thế và hiệu điện thế",
  goals: [
    r`Tính được công của lực điện trong điện trường đều $A = qEd$ và biết công này không phụ thuộc hình dạng đường đi.`,
    r`Nêu được thế năng điện và điện thế tại một điểm: $W_M = qV_M$.`,
    r`Tính được hiệu điện thế $U_{MN} = V_M - V_N = \dfrac{A_{MN}}{q}$ và dùng được $U = Ed$.`,
    r`Tính được động năng, tốc độ của hạt mang điện được tăng tốc bởi hiệu điện thế.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Một hòn đá ở trên cao có thế năng trọng trường; thả ra, nó rơi và thế năng chuyển thành động năng. Điện tích trong điện trường cũng vậy: nó có thế năng điện, và lực điện có thể làm nó tăng tốc. Màn hình CRT ngày xưa, máy chụp X quang, máy gia tốc hạt đều dùng ý tưởng này.`,
    },
    { type: "heading", text: "Công của lực điện" },
    {
      type: "text",
      text: r`Điện tích $q$ di chuyển từ $M$ đến $N$ trong điện trường đều $\vec{E}$. Lực điện $\vec{F} = q\vec{E}$ không đổi, giống trọng lực. Vì vậy công của nó chỉ phụ thuộc vào vị trí điểm đầu và điểm cuối, không phụ thuộc vào hình dạng đường đi.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 210" fill="none" stroke="currentColor" stroke-width="1.6"><g stroke-width="1.2"><line x1="20" y1="40" x2="292" y2="40"/><line x1="20" y1="80" x2="292" y2="80"/><line x1="20" y1="120" x2="292" y2="120"/><line x1="20" y1="160" x2="292" y2="160"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="80" y1="140" x2="80" y2="190"/><line x1="230" y1="60" x2="230" y2="190"/></g><line x1="80" y1="190" x2="222" y2="190" stroke-width="1.2"/><line x1="80" y1="140" x2="230" y2="60" stroke="#38b6ff" stroke-width="2.2"/><path d="M80 140 Q100 30 230 60" stroke="#38b6ff" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="80" cy="140" r="4" fill="currentColor"/><circle cx="230" cy="60" r="4" fill="currentColor"/><g fill="currentColor" stroke="none"><path d="M300 40 l-10 -4.500 v9 z"/><path d="M300 80 l-10 -4.500 v9 z"/><path d="M300 120 l-10 -4.500 v9 z"/><path d="M300 160 l-10 -4.500 v9 z"/><path d="M230 190 l-10 -4.500 v9 z"/><text x="70" y="146" font-size="14" text-anchor="end">M</text><text x="240" y="54" font-size="14">N</text><text x="155" y="205" font-size="13" text-anchor="middle">d</text><text x="296" y="30" font-size="14" text-anchor="end">E</text></g></svg>`,
      caption: r`Đi thẳng từ M đến N hay đi theo đường cong, công của lực điện vẫn như nhau. Chỉ cần d: hình chiếu của đoạn MN lên một đường sức.`,
    },
    {
      type: "key",
      title: "Công của lực điện trong điện trường đều",
      text: r`$A_{MN} = qEd$. Trong đó $d$ (m) là độ dài đại số của hình chiếu đoạn $MN$ lên một đường sức: $d > 0$ nếu hình chiếu cùng chiều đường sức, $d < 0$ nếu ngược chiều. Chú ý giữ dấu của $q$.`,
    },
    { type: "heading", text: "Thế năng điện" },
    {
      type: "text",
      text: r`Thế năng điện $W_M$ của điện tích $q$ tại điểm $M$ đặc trưng cho khả năng sinh công của điện trường khi đặt $q$ tại $M$. Nó bằng công của lực điện khi $q$ đi từ $M$ đến vị trí được chọn làm mốc thế năng (thường chọn ở vô cực, hoặc ở bản âm với điện trường giữa hai bản phẳng).`,
    },
    {
      type: "key",
      title: "Công và độ giảm thế năng",
      text: r`$A_{MN} = W_M - W_N$. Lực điện sinh công dương thì thế năng điện giảm; lực điện sinh công âm thì thế năng điện tăng.`,
    },
    {
      type: "example",
      q: r`Một electron di chuyển dọc theo một đường sức của điện trường đều có $E = 1\,000\ \mathrm{V/m}$, từ $M$ đến $N$ cùng chiều đường sức, $MN = 5\ \mathrm{cm}$. Tính công của lực điện. Thế năng điện của electron tăng hay giảm bao nhiêu? Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
      steps: [
        r`Electron có $q = -e = -1{,}6 \cdot 10^{-19}\ \mathrm{C}$. Đi cùng chiều đường sức nên $d = +0{,}05\ \mathrm{m}$.`,
        r`$A_{MN} = qEd = -1{,}6 \cdot 10^{-19} \cdot 1\,000 \cdot 0{,}05$.`,
        r`$A_{MN} = -8 \cdot 10^{-18}\ \mathrm{J}$: lực điện sinh công âm (lực điện hướng ngược chiều chuyển động).`,
        r`$W_M - W_N = A_{MN} < 0$ nên thế năng điện tăng thêm $8 \cdot 10^{-18}\ \mathrm{J}$.`,
      ],
    },
    { type: "heading", text: "Điện thế và hiệu điện thế" },
    {
      type: "text",
      text: r`Thế năng $W_M$ tỉ lệ với $q$. Chia cho $q$, ta được một đại lượng chỉ phụ thuộc vào điện trường và vị trí điểm $M$, gọi là điện thế.`,
    },
    {
      type: "key",
      title: "Điện thế, hiệu điện thế",
      text: r`Điện thế tại $M$: $V_M = \dfrac{W_M}{q}$, đơn vị vôn (V), $1\ \mathrm{V} = 1\ \mathrm{J/C}$. Hiệu điện thế giữa $M$ và $N$: $U_{MN} = V_M - V_N = \dfrac{A_{MN}}{q}$. Suy ra $A_{MN} = qU_{MN}$ và $W_M = qV_M$.`,
    },
    {
      type: "text",
      text: r`Đi theo chiều đường sức thì điện thế giảm. Trong điện trường đều, hai điểm cách nhau $d$ dọc theo đường sức có hiệu điện thế $U = Ed$, đó chính là công thức $E = \dfrac{U}{d}$ của bài trước. Người ta chỉ đo được hiệu điện thế; điện thế tại một điểm phụ thuộc vào chỗ chọn làm mốc (mặt đất, vô cực).`,
    },
    {
      type: "example",
      q: r`Một electron bắt đầu chuyển động từ trạng thái nghỉ, được tăng tốc bởi hiệu điện thế $100\ \mathrm{V}$. Tính động năng và tốc độ của electron sau khi tăng tốc. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$, $m_e = 9{,}1 \cdot 10^{-31}\ \mathrm{kg}$.`,
      steps: [
        r`Công của lực điện chuyển hết thành động năng: $W_{\text{đ}} = A = eU$.`,
        r`$W_{\text{đ}} = 1{,}6 \cdot 10^{-19} \cdot 100 = 1{,}6 \cdot 10^{-17}\ \mathrm{J}$.`,
        r`$\dfrac{1}{2}m_ev^2 = W_{\text{đ}}$ nên $v = \sqrt{\dfrac{2W_{\text{đ}}}{m_e}} = \sqrt{\dfrac{2 \cdot 1{,}6 \cdot 10^{-17}}{9{,}1 \cdot 10^{-31}}}$.`,
        r`$v \approx 5{,}9 \cdot 10^6\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Công lực điện không phụ thuộc đường đi: $A_{MN} = qEd = qU_{MN} = W_M - W_N$. Điện thế $V_M = \dfrac{W_M}{q}$, hiệu điện thế $U_{MN} = V_M - V_N$. Điện thế giảm theo chiều đường sức. Hạt được tăng tốc từ nghỉ qua hiệu điện thế $U$: $\dfrac{1}{2}mv^2 = |q|U$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: bỏ dấu âm của electron khi tính $A = qEd$ hoặc $A = qU$.`,
        r`Lỗi hay gặp: lấy $d$ là độ dài đường đi. $d$ là hình chiếu của đoạn thẳng nối điểm đầu và điểm cuối lên đường sức.`,
        r`Lỗi hay gặp: viết $U_{MN} = V_N - V_M$. Đúng là $U_{MN} = V_M - V_N$, và $U_{NM} = -U_{MN}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị vôn (V) bằng`,
      options: [r`$1\ \mathrm{J/C}$.`, r`$1\ \mathrm{C/J}$.`, r`$1\ \mathrm{N/C}$.`, r`$1\ \mathrm{J \cdot C}$.`],
      answer: 0,
      explain: r`$V_M = \dfrac{W_M}{q}$: thế năng (J) chia điện tích (C), nên $1\ \mathrm{V} = 1\ \mathrm{J/C}$. Còn N/C là đơn vị của cường độ điện trường.`,
    },
    {
      kind: "choice",
      q: r`Điện tích $q = 2 \cdot 10^{-6}\ \mathrm{C}$ di chuyển từ $M$ đến $N$, biết $U_{MN} = 50\ \mathrm{V}$. Công của lực điện là`,
      options: [r`$2{,}5 \cdot 10^7\ \mathrm{J}$.`, r`$4 \cdot 10^{-8}\ \mathrm{J}$.`, r`$10^{-4}\ \mathrm{J}$.`, r`$-10^{-4}\ \mathrm{J}$.`],
      answer: 2,
      steps: [r`$A_{MN} = qU_{MN} = 2 \cdot 10^{-6} \cdot 50$.`, r`$A_{MN} = 10^{-4}\ \mathrm{J}$ (dương vì $q > 0$ và $U_{MN} > 0$).`],
    },
    {
      kind: "tf",
      q: r`Một điện trường đều có $E = 2\,000\ \mathrm{V/m}$, đường sức hướng từ $A$ đến $B$, $AB = 4\ \mathrm{cm}$ nằm dọc theo một đường sức. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$.`,
      statements: [
        { text: r`Điện thế tại $A$ lớn hơn điện thế tại $B$.`, answer: true, explain: r`Đi theo chiều đường sức thì điện thế giảm. Đường sức hướng từ $A$ đến $B$ nên $V_A > V_B$.` },
        {
          text: r`Hiệu điện thế $U_{AB} = 50\ \mathrm{V}$.`,
          answer: false,
          steps: [r`$U_{AB} = Ed = 2\,000 \cdot 0{,}04 = 80\ \mathrm{V}$.`, r`Không phải $50\ \mathrm{V}$. Phát biểu sai.`],
        },
        {
          text: r`Khi một proton đi từ $A$ đến $B$, lực điện sinh công dương.`,
          answer: true,
          steps: [r`$A_{AB} = eU_{AB} = 1{,}6 \cdot 10^{-19} \cdot 80 = 1{,}28 \cdot 10^{-17}\ \mathrm{J} > 0$.`, r`Lực điện sinh công dương. Phát biểu đúng.`],
        },
        { text: r`Khi một electron đi từ $A$ đến $B$, thế năng điện của nó giảm.`, answer: false, explain: r`Với electron, $A_{AB} = -eU_{AB} < 0$: lực điện sinh công âm nên thế năng điện tăng.` },
      ],
    },
    {
      kind: "short",
      q: r`Một electron bay với tốc độ $4 \cdot 10^6\ \mathrm{m/s}$ dọc theo một đường sức của điện trường đều, cùng chiều đường sức, nên bị lực điện hãm lại. Lấy $e = 1{,}6 \cdot 10^{-19}\ \mathrm{C}$, $m_e = 9{,}1 \cdot 10^{-31}\ \mathrm{kg}$, bỏ qua trọng lực. Hiệu điện thế giữa điểm đầu và điểm electron dừng lại có độ lớn bao nhiêu vôn? (Làm tròn đến hàng phần mười.)`,
      answer: "45,5",
      steps: [
        r`Động năng ban đầu bị lực điện triệt tiêu hết: $\dfrac{1}{2}m_ev^2 = eU$.`,
        r`$U = \dfrac{m_ev^2}{2e} = \dfrac{9{,}1 \cdot 10^{-31} \cdot (4 \cdot 10^6)^2}{2 \cdot 1{,}6 \cdot 10^{-19}}$.`,
        r`$U = \dfrac{1{,}456 \cdot 10^{-17}}{3{,}2 \cdot 10^{-19}} = 45{,}5\ \mathrm{V}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Điện thế tại $M$ là $120\ \mathrm{V}$, tại $N$ là $40\ \mathrm{V}$. Một điện tích $q = -3 \cdot 10^{-8}\ \mathrm{C}$ di chuyển từ $M$ đến $N$. Thế năng điện của $q$ tăng thêm bao nhiêu microjun ($\mu\mathrm{J}$)? (Làm tròn đến hàng phần mười.)`,
      answer: "2,4",
      steps: [
        r`$U_{MN} = V_M - V_N = 120 - 40 = 80\ \mathrm{V}$.`,
        r`$A_{MN} = qU_{MN} = -3 \cdot 10^{-8} \cdot 80 = -2{,}4 \cdot 10^{-6}\ \mathrm{J}$.`,
        r`$W_M - W_N = A_{MN} < 0$ nên thế năng tăng $2{,}4 \cdot 10^{-6}\ \mathrm{J} = 2{,}4\ \mu\mathrm{J}$.`,
      ],
    },
  ],
};

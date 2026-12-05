// Toán 12, chương 2: Vectơ trong không gian.
const r = String.raw;

const figHop = `<svg viewBox="0 0 330 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hình hộp ABCD.A′B′C′D′"><line x1="105" y1="160" x2="50" y2="205" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="105" y1="160" x2="270" y2="160" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="105" y1="160" x2="130" y2="50" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="50" y1="205" x2="215" y2="205" stroke="currentColor" stroke-width="1.5"/><line x1="215" y1="205" x2="270" y2="160" stroke="currentColor" stroke-width="1.5"/><line x1="50" y1="205" x2="75" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="215" y1="205" x2="240" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="270" y1="160" x2="295" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="130" y1="50" x2="75" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="75" y1="95" x2="240" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="240" y1="95" x2="295" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="295" y1="50" x2="130" y2="50" stroke="currentColor" stroke-width="1.5"/><text x="93" y="162" font-size="13" fill="currentColor" text-anchor="middle">A</text><text x="40" y="219" font-size="13" fill="currentColor" text-anchor="middle">B</text><text x="282" y="165" font-size="13" fill="currentColor" text-anchor="middle">D</text><text x="223" y="220" font-size="13" fill="currentColor" text-anchor="middle">C</text><text x="120" y="44" font-size="13" fill="currentColor" text-anchor="middle">A′</text><text x="62" y="97" font-size="13" fill="currentColor" text-anchor="middle">B′</text><text x="252" y="107" font-size="13" fill="currentColor" text-anchor="middle">C′</text><text x="307" y="46" font-size="13" fill="currentColor" text-anchor="middle">D′</text></svg>`;
const figQuyTac = `<svg viewBox="0 0 330 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quy tắc hình hộp: vectơ AC′ là tổng của ba vectơ AB, AD, AA′"><line x1="50" y1="205" x2="215" y2="205" stroke="currentColor" stroke-width="1.5"/><line x1="215" y1="205" x2="270" y2="160" stroke="currentColor" stroke-width="1.5"/><line x1="50" y1="205" x2="75" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="215" y1="205" x2="240" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="270" y1="160" x2="295" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="130" y1="50" x2="75" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="75" y1="95" x2="240" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="240" y1="95" x2="295" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="295" y1="50" x2="130" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="105" y1="160" x2="50" y2="205" stroke="currentColor" stroke-width="2.2" stroke-dasharray="5 4"/><path d="M50.0 205.0L54.7 196.5L59.2 202.1Z" fill="currentColor" stroke="none"/><line x1="105" y1="160" x2="270" y2="160" stroke="currentColor" stroke-width="2.2" stroke-dasharray="5 4"/><path d="M270.0 160.0L261.0 163.6L261.0 156.4Z" fill="currentColor" stroke="none"/><line x1="105" y1="160" x2="130" y2="50" stroke="currentColor" stroke-width="2.2" stroke-dasharray="5 4"/><path d="M130.0 50.0L131.5 59.6L124.5 58.0Z" fill="currentColor" stroke="none"/><line x1="105" y1="160" x2="240" y2="95" stroke="currentColor" stroke-width="2.6" stroke-dasharray="5 4"/><path d="M240.0 95.0L233.5 102.1L230.3 95.7Z" fill="currentColor" stroke="none"/><text x="93" y="162" font-size="13" fill="currentColor" text-anchor="middle">A</text><text x="40" y="219" font-size="13" fill="currentColor" text-anchor="middle">B</text><text x="282" y="165" font-size="13" fill="currentColor" text-anchor="middle">D</text><text x="223" y="220" font-size="13" fill="currentColor" text-anchor="middle">C</text><text x="120" y="44" font-size="13" fill="currentColor" text-anchor="middle">A′</text><text x="62" y="97" font-size="13" fill="currentColor" text-anchor="middle">B′</text><text x="252" y="107" font-size="13" fill="currentColor" text-anchor="middle">C′</text><text x="307" y="46" font-size="13" fill="currentColor" text-anchor="middle">D′</text></svg>`;
const figLapPhuong = `<svg viewBox="0 0 310 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hình lập phương ABCD.A′B′C′D′ với các vectơ AC, DA′ và CB′"><line x1="105" y1="180" x2="55" y2="218" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="105" y1="180" x2="240" y2="180" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="105" y1="180" x2="105" y2="45" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="55" y1="218" x2="190" y2="218" stroke="currentColor" stroke-width="1.5"/><line x1="190" y1="218" x2="240" y2="180" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="218" x2="55" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="190" y1="218" x2="190" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="240" y1="180" x2="240" y2="45" stroke="currentColor" stroke-width="1.5"/><line x1="105" y1="45" x2="55" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="83" x2="190" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="190" y1="83" x2="240" y2="45" stroke="currentColor" stroke-width="1.5"/><line x1="240" y1="45" x2="105" y2="45" stroke="currentColor" stroke-width="1.5"/><line x1="105" y1="180" x2="190" y2="218" stroke="currentColor" stroke-width="2.2" stroke-dasharray="5 4"/><path d="M190.0 218.0L180.3 217.6L183.3 211.0Z" fill="currentColor" stroke="none"/><line x1="240" y1="180" x2="105" y2="45" stroke="currentColor" stroke-width="2.2" stroke-dasharray="5 4"/><path d="M105.0 45.0L113.9 48.8L108.8 53.9Z" fill="currentColor" stroke="none"/><line x1="190" y1="218" x2="55" y2="83" stroke="currentColor" stroke-width="2.2"/><path d="M55.0 83.0L63.9 86.8L58.8 91.9Z" fill="currentColor" stroke="none"/><text x="93" y="182" font-size="13" fill="currentColor" text-anchor="middle">A</text><text x="45" y="232" font-size="13" fill="currentColor" text-anchor="middle">B</text><text x="252" y="185" font-size="13" fill="currentColor" text-anchor="middle">D</text><text x="198" y="233" font-size="13" fill="currentColor" text-anchor="middle">C</text><text x="95" y="39" font-size="13" fill="currentColor" text-anchor="middle">A′</text><text x="42" y="85" font-size="13" fill="currentColor" text-anchor="middle">B′</text><text x="202" y="95" font-size="13" fill="currentColor" text-anchor="middle">C′</text><text x="252" y="41" font-size="13" fill="currentColor" text-anchor="middle">D′</text></svg>`;
const figLapPhuongTron = `<svg viewBox="0 0 310 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hình lập phương ABCD.A′B′C′D′"><line x1="105" y1="180" x2="55" y2="218" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="105" y1="180" x2="240" y2="180" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="105" y1="180" x2="105" y2="45" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="55" y1="218" x2="190" y2="218" stroke="currentColor" stroke-width="1.5"/><line x1="190" y1="218" x2="240" y2="180" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="218" x2="55" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="190" y1="218" x2="190" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="240" y1="180" x2="240" y2="45" stroke="currentColor" stroke-width="1.5"/><line x1="105" y1="45" x2="55" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="83" x2="190" y2="83" stroke="currentColor" stroke-width="1.5"/><line x1="190" y1="83" x2="240" y2="45" stroke="currentColor" stroke-width="1.5"/><line x1="240" y1="45" x2="105" y2="45" stroke="currentColor" stroke-width="1.5"/><text x="93" y="182" font-size="13" fill="currentColor" text-anchor="middle">A</text><text x="45" y="232" font-size="13" fill="currentColor" text-anchor="middle">B</text><text x="252" y="185" font-size="13" fill="currentColor" text-anchor="middle">D</text><text x="198" y="233" font-size="13" fill="currentColor" text-anchor="middle">C</text><text x="95" y="39" font-size="13" fill="currentColor" text-anchor="middle">A′</text><text x="42" y="85" font-size="13" fill="currentColor" text-anchor="middle">B′</text><text x="202" y="95" font-size="13" fill="currentColor" text-anchor="middle">C′</text><text x="252" y="41" font-size="13" fill="currentColor" text-anchor="middle">D′</text></svg>`;
const figTuDien = `<svg viewBox="0 0 320 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tứ diện đều ABCD, M là trung điểm của CD"><line x1="150" y1="28" x2="38" y2="168" stroke="currentColor" stroke-width="1.5"/><line x1="150" y1="28" x2="172" y2="212" stroke="currentColor" stroke-width="1.5"/><line x1="150" y1="28" x2="282" y2="160" stroke="currentColor" stroke-width="1.5"/><line x1="38" y1="168" x2="172" y2="212" stroke="currentColor" stroke-width="1.5"/><line x1="172" y1="212" x2="282" y2="160" stroke="currentColor" stroke-width="1.5"/><line x1="38" y1="168" x2="282" y2="160" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="150" y1="28" x2="227" y2="186" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="227" cy="186" r="2.5" fill="currentColor"/><text x="150" y="20" font-size="13" fill="currentColor" text-anchor="middle">A</text><text x="27" y="173" font-size="13" fill="currentColor" text-anchor="middle">B</text><text x="172" y="229" font-size="13" fill="currentColor" text-anchor="middle">C</text><text x="293" y="165" font-size="13" fill="currentColor" text-anchor="middle">D</text><text x="235" y="202" font-size="13" fill="currentColor" text-anchor="middle">M</text></svg>`;

export default {
  title: "Vectơ trong không gian",
  goals: [
    r`Cộng, trừ vectơ trong không gian bằng quy tắc ba điểm, quy tắc hình bình hành và quy tắc hình hộp.`,
    r`Tính được tích vô hướng và góc giữa hai vectơ trên hình lập phương, hình hộp, tứ diện.`,
  ],
  blocks: [
    { type: "heading", text: "Vectơ trong không gian" },
    {
      type: "text",
      text: r`Vectơ trong không gian là một đoạn thẳng có hướng, giống hệt trong mặt phẳng. Các khái niệm giá, độ dài, cùng phương, cùng hướng, hai vectơ bằng nhau, vectơ-không $\vec{0}$ đều được hiểu như cũ. Điểm mới: các vectơ không còn nằm chung trong một mặt phẳng.`,
    },
    {
      type: "figure",
      svg: figHop,
      caption: r`Trong hình hộp $ABCD.A'B'C'D'$, các cạnh song song và bằng nhau cho ta các vectơ bằng nhau: $\overrightarrow{AB} = \overrightarrow{DC} = \overrightarrow{A'B'} = \overrightarrow{D'C'}$ và $\overrightarrow{AA'} = \overrightarrow{BB'} = \overrightarrow{CC'} = \overrightarrow{DD'}$.`,
    },
    { type: "heading", text: "Tổng và hiệu của hai vectơ" },
    {
      type: "key",
      title: "Ba quy tắc quen thuộc vẫn đúng",
      text: r`Quy tắc ba điểm: $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. Quy tắc hình bình hành: nếu $ABCD$ là hình bình hành thì $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$. Quy tắc hiệu: $\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB}$.`,
    },
    {
      type: "key",
      title: "Quy tắc hình hộp",
      text: r`Cho hình hộp $ABCD.A'B'C'D'$. Tổng ba vectơ nằm trên ba cạnh chung đỉnh $A$ là vectơ nằm trên đường chéo xuất phát từ $A$: $\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AA'} = \overrightarrow{AC'}$.`,
    },
    {
      type: "figure",
      svg: figQuyTac,
      caption: r`Quy tắc hình hộp: $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$, rồi $\overrightarrow{AC} + \overrightarrow{AA'} = \overrightarrow{AC} + \overrightarrow{CC'} = \overrightarrow{AC'}$.`,
    },
    {
      type: "example",
      q: r`Cho hình hộp $ABCD.A'B'C'D'$. Tìm vectơ $\vec{u} = \overrightarrow{AB} + \overrightarrow{B'C'} + \overrightarrow{DD'}$.`,
      figure: figHop,
      steps: [
        r`Ý tưởng: thay mỗi vectơ bằng một vectơ bằng nó để các vectơ nối đuôi nhau.`,
        r`$BCC'B'$ là hình bình hành nên $\overrightarrow{B'C'} = \overrightarrow{BC}$.`,
        r`Các cạnh bên song song và bằng nhau nên $\overrightarrow{DD'} = \overrightarrow{CC'}$.`,
        r`Vậy $\vec{u} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CC'} = \overrightarrow{AC} + \overrightarrow{CC'}$.`,
        r`Theo quy tắc ba điểm, $\vec{u} = \overrightarrow{AC'}$.`,
      ],
    },
    { type: "heading", text: "Tích của một số với một vectơ" },
    {
      type: "key",
      title: "Nhân vectơ với một số",
      text: r`Với $k \ne 0$ và $\vec{a} \ne \vec{0}$, vectơ $k\vec{a}$ cùng hướng với $\vec{a}$ nếu $k > 0$, ngược hướng với $\vec{a}$ nếu $k < 0$, và có độ dài $|k| \cdot |\vec{a}|$. Hai hệ thức hay dùng: nếu $I$ là trung điểm của $AB$ thì $\overrightarrow{OA} + \overrightarrow{OB} = 2\overrightarrow{OI}$; nếu $G$ là trọng tâm tam giác $ABC$ thì $\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = 3\overrightarrow{OG}$ (với mọi điểm $O$).`,
    },
    { type: "heading", text: "Góc giữa hai vectơ và tích vô hướng" },
    {
      type: "key",
      title: "Góc và tích vô hướng",
      text: r`Cho $\vec{a}, \vec{b}$ khác $\vec{0}$. Từ một điểm $O$ bất kì vẽ $\overrightarrow{OA} = \vec{a}$, $\overrightarrow{OB} = \vec{b}$. Góc $\widehat{AOB}$ (từ $0^\circ$ đến $180^\circ$) là góc giữa hai vectơ, kí hiệu $(\vec{a}, \vec{b})$. Tích vô hướng: $\vec{a} \cdot \vec{b} = |\vec{a}| \cdot |\vec{b}| \cdot \cos(\vec{a}, \vec{b})$. Hệ quả: $\vec{a} \perp \vec{b} \Leftrightarrow \vec{a} \cdot \vec{b} = 0$; $\vec{a}^2 = |\vec{a}|^2$; $\cos(\vec{a}, \vec{b}) = \dfrac{\vec{a} \cdot \vec{b}}{|\vec{a}| \cdot |\vec{b}|}$.`,
    },
    {
      type: "list",
      items: [
        r`Cách 1: đưa hai vectơ về chung gốc (thay bằng vectơ bằng nó), tìm góc rồi dùng định nghĩa.`,
        r`Cách 2: viết mỗi vectơ theo ba vectơ trên ba cạnh chung một đỉnh, rồi nhân phân phối. Trong hình lập phương, hình hộp chữ nhật, ba vectơ này đôi một vuông góc nên các tích chéo bằng $0$.`,
      ],
    },
    {
      type: "example",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $2$. Tính $\overrightarrow{AB} \cdot \overrightarrow{A'C'}$ và góc giữa hai vectơ $\overrightarrow{AC}$, $\overrightarrow{DA'}$.`,
      figure: figLapPhuong,
      steps: [
        r`$ACC'A'$ là hình chữ nhật nên $\overrightarrow{A'C'} = \overrightarrow{AC}$. Do đó $\overrightarrow{AB} \cdot \overrightarrow{A'C'} = \overrightarrow{AB} \cdot \overrightarrow{AC}$.`,
        r`$ABCD$ là hình vuông cạnh $2$ nên $AC = 2\sqrt{2}$ và $(\overrightarrow{AB}, \overrightarrow{AC}) = 45^\circ$.`,
        r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 2 \cdot 2\sqrt{2} \cdot \cos 45^\circ = 4$.`,
        r`Góc: $\overrightarrow{DC} = \overrightarrow{A'B'}$ nên $DCB'A'$ là hình bình hành, suy ra $\overrightarrow{DA'} = \overrightarrow{CB'}$. Vậy $(\overrightarrow{AC}, \overrightarrow{DA'}) = (\overrightarrow{AC}, \overrightarrow{CB'})$.`,
        r`Tam giác $ACB'$ có ba cạnh đều là đường chéo của mặt hình vuông (bằng $2\sqrt{2}$) nên là tam giác đều: $\widehat{ACB'} = 60^\circ$. Đây là góc giữa $\overrightarrow{CA}$ và $\overrightarrow{CB'}$.`,
        r`$\overrightarrow{AC}$ ngược hướng với $\overrightarrow{CA}$ nên $(\overrightarrow{AC}, \overrightarrow{CB'}) = 180^\circ - 60^\circ = 120^\circ$.`,
        r`Kết luận: $\overrightarrow{AB} \cdot \overrightarrow{A'C'} = 4$ và $(\overrightarrow{AC}, \overrightarrow{DA'}) = 120^\circ$.`,
      ],
    },
    {
      type: "text",
      text: r`Lỗi hay gặp: đọc luôn góc $\widehat{ACB'} = 60^\circ$ làm góc giữa $\overrightarrow{AC}$ và $\overrightarrow{CB'}$. Hai vectơ phải chung gốc thì mới đọc góc được. Góc giữa hai vectơ có thể tù (đến $180^\circ$), còn góc giữa hai đường thẳng thì không quá $90^\circ$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hình hộp $ABCD.A'B'C'D'$. Vectơ nào dưới đây bằng vectơ $\overrightarrow{AD}$?`,
      figure: figHop,
      options: [r`$\overrightarrow{CB}$`, r`$\overrightarrow{B'C'}$`, r`$\overrightarrow{A'B'}$`, r`$\overrightarrow{DD'}$`],
      answer: 1,
      explain: r`$AD$, $BC$, $B'C'$, $A'D'$ là bốn cạnh song song và bằng nhau của hình hộp, nên $\overrightarrow{AD} = \overrightarrow{BC} = \overrightarrow{B'C'}$. Vectơ $\overrightarrow{CB}$ ngược hướng với $\overrightarrow{AD}$; hai vectơ còn lại không cùng phương với $\overrightarrow{AD}$.`,
    },
    {
      kind: "choice",
      q: r`Cho hình hộp $ABCD.A'B'C'D'$. Tổng $\overrightarrow{BA} + \overrightarrow{BC} + \overrightarrow{BB'}$ bằng vectơ nào?`,
      figure: figHop,
      options: [r`$\overrightarrow{BD'}$`, r`$\overrightarrow{AC'}$`, r`$\overrightarrow{B'D}$`, r`$\overrightarrow{BD}$`],
      answer: 0,
      steps: [
        r`$BA$, $BC$, $BB'$ là ba cạnh chung đỉnh $B$ của hình hộp.`,
        r`$ABCD$ là hình bình hành nên $\overrightarrow{BA} + \overrightarrow{BC} = \overrightarrow{BD}$.`,
        r`$\overrightarrow{BB'} = \overrightarrow{DD'}$ nên tổng bằng $\overrightarrow{BD} + \overrightarrow{DD'} = \overrightarrow{BD'}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $\overrightarrow{AB'}$ và $\overrightarrow{BC'}$ bằng`,
      figure: figLapPhuongTron,
      options: [r`$45^\circ$`, r`$90^\circ$`, r`$60^\circ$`, r`$120^\circ$`],
      answer: 2,
      steps: [
        r`$\overrightarrow{AB} = \overrightarrow{D'C'}$ nên $ABC'D'$ là hình bình hành, suy ra $\overrightarrow{BC'} = \overrightarrow{AD'}$.`,
        r`Vậy góc cần tìm là $(\overrightarrow{AB'}, \overrightarrow{AD'}) = \widehat{B'AD'}$ (hai vectơ đã chung gốc $A$).`,
        r`Tam giác $AB'D'$ có ba cạnh đều là đường chéo của mặt hình vuông nên là tam giác đều.`,
        r`Do đó góc giữa hai vectơ bằng $60^\circ$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho tứ diện đều $ABCD$ có cạnh bằng $4$. Gọi $M$ là trung điểm của $CD$.`,
      figure: figTuDien,
      statements: [
        {
          text: r`$\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{AD}$.`,
          answer: true,
          explain: r`Quy tắc ba điểm dùng hai lần: $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, rồi $\overrightarrow{AC} + \overrightarrow{CD} = \overrightarrow{AD}$.`,
        },
        {
          text: r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 8$.`,
          answer: true,
          steps: [
            r`Tam giác $ABC$ đều nên $(\overrightarrow{AB}, \overrightarrow{AC}) = 60^\circ$.`,
            r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \cdot 4 \cdot \cos 60^\circ$.`,
            r`$= 16 \cdot \dfrac{1}{2} = 8$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Góc giữa hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{CD}$ bằng $60^\circ$.`,
          answer: false,
          steps: [
            r`Viết $\overrightarrow{CD} = \overrightarrow{AD} - \overrightarrow{AC}$.`,
            r`$\overrightarrow{AB} \cdot \overrightarrow{CD} = \overrightarrow{AB} \cdot \overrightarrow{AD} - \overrightarrow{AB} \cdot \overrightarrow{AC} = 8 - 8 = 0$.`,
            r`Tích vô hướng bằng $0$ nên hai vectơ vuông góc: góc bằng $90^\circ$, không phải $60^\circ$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$\cos(\overrightarrow{AB}, \overrightarrow{AM}) = \dfrac{\sqrt{3}}{3}$.`,
          answer: true,
          steps: [
            r`$M$ là trung điểm $CD$ nên $\overrightarrow{AM} = \dfrac{1}{2}(\overrightarrow{AC} + \overrightarrow{AD})$.`,
            r`$\overrightarrow{AB} \cdot \overrightarrow{AM} = \dfrac{1}{2}(8 + 8) = 8$.`,
            r`$AM$ là đường cao của tam giác đều $ACD$ cạnh $4$: $AM = \dfrac{4\sqrt{3}}{2} = 2\sqrt{3}$.`,
            r`$\cos(\overrightarrow{AB}, \overrightarrow{AM}) = \dfrac{8}{4 \cdot 2\sqrt{3}} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $3$. Tính $\overrightarrow{AC'} \cdot \overrightarrow{AB'}$.`,
      answer: "18",
      steps: [
        r`Đặt $\vec{a} = \overrightarrow{AB}$, $\vec{b} = \overrightarrow{AD}$, $\vec{c} = \overrightarrow{AA'}$. Ba vectơ này đôi một vuông góc và cùng có độ dài $3$.`,
        r`$\overrightarrow{AC'} = \vec{a} + \vec{b} + \vec{c}$ (quy tắc hình hộp), $\overrightarrow{AB'} = \vec{a} + \vec{c}$ (quy tắc hình bình hành).`,
        r`Nhân phân phối, các tích $\vec{a} \cdot \vec{b}$, $\vec{a} \cdot \vec{c}$, $\vec{b} \cdot \vec{c}$ đều bằng $0$ nên chỉ còn $\vec{a}^2 + \vec{c}^2$.`,
        r`$\overrightarrow{AC'} \cdot \overrightarrow{AB'} = 3^2 + 3^2 = 18$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ba lực $\overrightarrow{F_1}, \overrightarrow{F_2}, \overrightarrow{F_3}$ cùng tác dụng vào một vật tại điểm $O$ và đôi một vuông góc với nhau. Độ lớn của ba lực lần lượt là $2$ N, $3$ N và $6$ N. Hợp lực của ba lực có độ lớn bằng bao nhiêu niutơn?`,
      answer: "7",
      steps: [
        r`Hợp lực là $\overrightarrow{F} = \overrightarrow{F_1} + \overrightarrow{F_2} + \overrightarrow{F_3}$.`,
        r`Ba lực chung gốc $O$, đôi một vuông góc: dựng hình hộp chữ nhật có ba cạnh chung đỉnh $O$ dài $2$, $3$, $6$. Theo quy tắc hình hộp, $\overrightarrow{F}$ nằm trên đường chéo xuất phát từ $O$.`,
        r`Tính bằng tích vô hướng: $|\overrightarrow{F}|^2 = F_1^2 + F_2^2 + F_3^2$, vì các tích $\overrightarrow{F_1} \cdot \overrightarrow{F_2}$, $\overrightarrow{F_1} \cdot \overrightarrow{F_3}$, $\overrightarrow{F_2} \cdot \overrightarrow{F_3}$ đều bằng $0$.`,
        r`$|\overrightarrow{F}|^2 = 4 + 9 + 36 = 49$.`,
        r`Vậy hợp lực có độ lớn $7$ N.`,
      ],
    },
  ],
};

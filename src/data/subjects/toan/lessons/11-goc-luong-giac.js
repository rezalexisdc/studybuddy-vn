// Toán 11, chương 1: Góc lượng giác và giá trị lượng giác.
const r = String.raw;

// Đường tròn lượng giác tâm (150; 138), bán kính 90; điểm M ứng với góc 55°.
const unitCircle = `<svg viewBox="0 0 300 270" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M30 138L278 138M272 134L278 138L272 142M150 258L150 14M146 20L150 14L154 20" stroke-width="1"/>
<circle cx="150" cy="138" r="90"/>
<path d="M150 138L201.6 64.3"/>
<path d="M201.6 64.3L201.6 138M201.6 64.3L150 64.3" stroke-dasharray="4 4" stroke-width="1"/>
<path d="M174 138A24 24 0 0 0 163.8 118.3" stroke-width="1"/>
<circle cx="201.6" cy="64.3" r="3" fill="currentColor"/>
<circle cx="240" cy="138" r="3" fill="currentColor"/>
<g fill="currentColor" stroke="none">
<text x="207" y="58">M(x; y)</text>
<text x="245" y="155">A(1; 0)</text>
<text x="143" y="155" text-anchor="end" font-style="italic">O</text>
<text x="181" y="129">α</text>
<text x="199" y="155" text-anchor="middle">cos α</text>
<text x="144" y="60" text-anchor="end">sin α</text>
<text x="284" y="130" text-anchor="end" font-style="italic">x</text>
<text x="142" y="22" text-anchor="end" font-style="italic">y</text>
</g>
</svg>`;

export default {
  title: "Góc lượng giác và giá trị lượng giác",
  goals: [
    r`Hiểu góc lượng giác, đổi được số đo giữa độ và rađian, tính được độ dài cung tròn.`,
    r`Xác định được dấu và tính được các giá trị lượng giác của một góc nhờ đường tròn lượng giác và các hệ thức cơ bản.`,
    r`Dùng được công thức của các góc liên quan đặc biệt (đối, bù, phụ, hơn kém $\pi$) để đưa về góc quen thuộc.`,
  ],
  blocks: [
    { type: "heading", text: "Góc lượng giác" },
    {
      type: "text",
      text: r`Ở lớp dưới, góc chỉ có số đo từ $0^\circ$ đến $180^\circ$. Nhưng kim đồng hồ hay bánh xe có thể quay nhiều vòng, và quay theo hai chiều. Để mô tả chuyển động quay đó, ta dùng góc lượng giác: cho tia $Om$ quay quanh điểm $O$ từ tia $Oa$ đến tia $Ob$, ta được góc lượng giác $(Oa, Ob)$ với tia đầu $Oa$, tia cuối $Ob$.`,
    },
    {
      type: "key",
      title: "Số đo của góc lượng giác",
      text: r`Chiều quay ngược chiều kim đồng hồ là chiều dương, cùng chiều kim đồng hồ là chiều âm. Quay một vòng theo chiều dương được góc $360^\circ$. Số đo của góc lượng giác có thể là một số thực bất kì, ví dụ $450^\circ$ hay $-90^\circ$. Các góc lượng giác có cùng tia đầu và tia cuối thì hơn kém nhau một số nguyên lần $360^\circ$: nếu một góc có số đo $\alpha$ thì các góc còn lại có số đo $\alpha + k360^\circ$ $(k \in \mathbb{Z})$.`,
    },
    { type: "heading", text: "Độ và rađian" },
    {
      type: "key",
      title: "Đổi đơn vị và độ dài cung tròn",
      text: r`$180^\circ = \pi$ rad. Vậy $a^\circ = \dfrac{a\pi}{180}$ rad và $\alpha$ rad $= \left(\dfrac{180\alpha}{\pi}\right)^\circ$. Khi viết số đo bằng rađian, ta thường bỏ chữ "rad": $\dfrac{\pi}{2}$ nghĩa là $\dfrac{\pi}{2}$ rad. Trên đường tròn bán kính $R$, cung có số đo $\alpha$ rad dài $l = R\alpha$.`,
    },
    {
      type: "table",
      table: {
        head: ["Độ", r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`, r`$180^\circ$`, r`$360^\circ$`],
        rows: [["Rađian", r`$\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{2}$`, r`$\pi$`, r`$2\pi$`]],
      },
    },
    {
      type: "example",
      q: r`Một đường tròn có bán kính $15$ cm. Tính độ dài cung có số đo $108^\circ$ (làm tròn đến hàng phần mười).`,
      steps: [
        r`Công thức $l = R\alpha$ cần $\alpha$ tính bằng rađian, nên đổi đơn vị trước.`,
        r`$108^\circ = \dfrac{108\pi}{180} = \dfrac{3\pi}{5}$ rad.`,
        r`$l = R\alpha = 15 \cdot \dfrac{3\pi}{5} = 9\pi$ (cm).`,
        r`$9\pi \approx 28{,}3$. Vậy cung dài khoảng $28{,}3$ cm.`,
      ],
    },
    { type: "heading", text: "Đường tròn lượng giác và giá trị lượng giác" },
    {
      type: "text",
      text: r`Đường tròn lượng giác là đường tròn tâm $O$, bán kính $1$, lấy $A(1; 0)$ làm điểm gốc. Với mỗi góc $\alpha$, có đúng một điểm $M$ trên đường tròn sao cho góc lượng giác $(OA, OM)$ có số đo $\alpha$. Ta nói $M$ là điểm biểu diễn góc $\alpha$.`,
    },
    {
      type: "figure",
      svg: unitCircle,
      caption: r`Hoành độ của $M$ là $\cos\alpha$, tung độ của $M$ là $\sin\alpha$.`,
    },
    {
      type: "key",
      title: "Giá trị lượng giác của góc α",
      text: r`Nếu điểm $M(x; y)$ biểu diễn góc $\alpha$ thì $\cos\alpha = x$, $\sin\alpha = y$. Khi $\cos\alpha \ne 0$: $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$. Khi $\sin\alpha \ne 0$: $\cot\alpha = \dfrac{\cos\alpha}{\sin\alpha}$. Vì $M$ nằm trên đường tròn bán kính $1$ nên $-1 \le \sin\alpha \le 1$ và $-1 \le \cos\alpha \le 1$. Quay thêm một vòng thì $M$ về chỗ cũ: $\sin(\alpha + k2\pi) = \sin\alpha$, $\cos(\alpha + k2\pi) = \cos\alpha$.`,
    },
    {
      type: "text",
      text: r`Dấu của các giá trị lượng giác phụ thuộc vào góc phần tư chứa điểm $M$:`,
    },
    {
      type: "table",
      table: {
        head: ["Góc phần tư", "I", "II", "III", "IV"],
        rows: [
          [r`$\sin\alpha$`, r`$+$`, r`$+$`, r`$-$`, r`$-$`],
          [r`$\cos\alpha$`, r`$+$`, r`$-$`, r`$-$`, r`$+$`],
          [r`$\tan\alpha$, $\cot\alpha$`, r`$+$`, r`$-$`, r`$+$`, r`$-$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Giá trị lượng giác của các góc đặc biệt (cần thuộc). Ở cột $\dfrac{\pi}{2}$, $\tan\alpha$ không xác định.`,
    },
    {
      type: "table",
      table: {
        head: [r`$\alpha$`, r`$0$`, r`$\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{2}$`],
        rows: [
          [r`$\sin\alpha$`, r`$0$`, r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`, r`$1$`],
          [r`$\cos\alpha$`, r`$1$`, r`$\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$\dfrac{1}{2}$`, r`$0$`],
          [r`$\tan\alpha$`, r`$0$`, r`$\dfrac{\sqrt{3}}{3}$`, r`$1$`, r`$\sqrt{3}$`, "không có"],
        ],
      },
    },
    { type: "heading", text: "Hệ thức cơ bản" },
    {
      type: "key",
      title: "Bốn hệ thức cần nhớ",
      text: r`$\sin^2\alpha + \cos^2\alpha = 1$. $\tan\alpha \cdot \cot\alpha = 1$. $1 + \tan^2\alpha = \dfrac{1}{\cos^2\alpha}$. $1 + \cot^2\alpha = \dfrac{1}{\sin^2\alpha}$. Mỗi hệ thức chỉ dùng khi các biểu thức trong đó có nghĩa.`,
    },
    {
      type: "example",
      q: r`Cho $\sin\alpha = \dfrac{3}{5}$ với $\dfrac{\pi}{2} < \alpha < \pi$. Tính $\cos\alpha$, $\tan\alpha$ và $\cot\alpha$.`,
      steps: [
        r`Từ $\sin^2\alpha + \cos^2\alpha = 1$ suy ra $\cos^2\alpha = 1 - \dfrac{9}{25} = \dfrac{16}{25}$.`,
        r`Vì $\dfrac{\pi}{2} < \alpha < \pi$ nên điểm biểu diễn $\alpha$ thuộc góc phần tư II, do đó $\cos\alpha < 0$.`,
        r`Vậy $\cos\alpha = -\dfrac{4}{5}$.`,
        r`$\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} = \dfrac{3}{5} : \left(-\dfrac{4}{5}\right) = -\dfrac{3}{4}$.`,
        r`$\cot\alpha = \dfrac{1}{\tan\alpha} = -\dfrac{4}{3}$.`,
      ],
    },
    { type: "heading", text: "Góc liên quan đặc biệt" },
    {
      type: "key",
      title: "Đối, bù, phụ, hơn kém π",
      text: r`Hai góc đối nhau ($\alpha$ và $-\alpha$): $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$, $\tan(-\alpha) = -\tan\alpha$. Hai góc bù nhau ($\alpha$ và $\pi - \alpha$): $\sin(\pi - \alpha) = \sin\alpha$, $\cos(\pi - \alpha) = -\cos\alpha$, $\tan(\pi - \alpha) = -\tan\alpha$. Hai góc phụ nhau ($\alpha$ và $\dfrac{\pi}{2} - \alpha$): $\sin\left(\dfrac{\pi}{2} - \alpha\right) = \cos\alpha$, $\cos\left(\dfrac{\pi}{2} - \alpha\right) = \sin\alpha$, $\tan\left(\dfrac{\pi}{2} - \alpha\right) = \cot\alpha$. Hai góc hơn kém $\pi$: $\sin(\alpha + \pi) = -\sin\alpha$, $\cos(\alpha + \pi) = -\cos\alpha$, $\tan(\alpha + \pi) = \tan\alpha$, $\cot(\alpha + \pi) = \cot\alpha$.`,
    },
    {
      type: "text",
      text: r`Câu dễ nhớ: "cos đối, sin bù, phụ chéo, hơn kém $\pi$ tan và cot". Nghĩa là: hai góc đối nhau thì cos bằng nhau; hai góc bù nhau thì sin bằng nhau; hai góc phụ nhau thì sin góc này bằng cos góc kia; hai góc hơn kém $\pi$ thì tan bằng nhau, cot bằng nhau. Với góc đối, góc bù và góc hơn kém $\pi$, các giá trị còn lại đổi dấu.`,
    },
    {
      type: "example",
      q: r`Tính $A = \sin\dfrac{17\pi}{6} - \cos\left(-\dfrac{2\pi}{3}\right)$.`,
      steps: [
        r`Bỏ bớt số vòng: $\dfrac{17\pi}{6} = 2\pi + \dfrac{5\pi}{6}$ nên $\sin\dfrac{17\pi}{6} = \sin\dfrac{5\pi}{6}$.`,
        r`Góc bù: $\sin\dfrac{5\pi}{6} = \sin\left(\pi - \dfrac{\pi}{6}\right) = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$.`,
        r`Góc đối: $\cos\left(-\dfrac{2\pi}{3}\right) = \cos\dfrac{2\pi}{3}$.`,
        r`Góc bù: $\cos\dfrac{2\pi}{3} = \cos\left(\pi - \dfrac{\pi}{3}\right) = -\cos\dfrac{\pi}{3} = -\dfrac{1}{2}$.`,
        r`Vậy $A = \dfrac{1}{2} - \left(-\dfrac{1}{2}\right) = 1$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Khi tính $\cos\alpha$ từ $\sin\alpha$ (hoặc ngược lại), nhiều bạn lấy luôn giá trị dương mà quên xét dấu theo góc phần tư. Lỗi thứ hai: dùng $l = R\alpha$ khi $\alpha$ còn tính bằng độ. Hãy đổi sang rađian trước.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Góc có số đo $\dfrac{5\pi}{12}$ rad đổi sang độ là`,
      options: [r`$65^\circ$`, r`$75^\circ$`, r`$85^\circ$`, r`$150^\circ$`],
      answer: 1,
      steps: [
        r`$\pi$ rad $= 180^\circ$.`,
        r`$\dfrac{5\pi}{12}$ rad $= \dfrac{5 \cdot 180^\circ}{12}$.`,
        r`$\dfrac{900^\circ}{12} = 75^\circ$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho $\cos\alpha = -\dfrac{5}{13}$ với $\pi < \alpha < \dfrac{3\pi}{2}$. Giá trị của $\tan\alpha$ là`,
      options: [r`$-\dfrac{12}{5}$`, r`$\dfrac{5}{12}$`, r`$-\dfrac{12}{13}$`, r`$\dfrac{12}{5}$`],
      answer: 3,
      steps: [
        r`$\sin^2\alpha = 1 - \cos^2\alpha = 1 - \dfrac{25}{169} = \dfrac{144}{169}$.`,
        r`Vì $\pi < \alpha < \dfrac{3\pi}{2}$ (góc phần tư III) nên $\sin\alpha < 0$, do đó $\sin\alpha = -\dfrac{12}{13}$.`,
        r`$\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} = \left(-\dfrac{12}{13}\right) : \left(-\dfrac{5}{13}\right) = \dfrac{12}{5}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Giá trị của biểu thức $\sin\dfrac{13\pi}{6} + \cos\left(-\dfrac{7\pi}{3}\right) + \tan\dfrac{5\pi}{4}$ là`,
      options: [r`$2$`, r`$1$`, r`$0$`, r`$1 + \sqrt{3}$`],
      answer: 0,
      steps: [
        r`$\sin\dfrac{13\pi}{6} = \sin\left(2\pi + \dfrac{\pi}{6}\right) = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$.`,
        r`$\cos\left(-\dfrac{7\pi}{3}\right) = \cos\dfrac{7\pi}{3} = \cos\left(2\pi + \dfrac{\pi}{3}\right) = \cos\dfrac{\pi}{3} = \dfrac{1}{2}$.`,
        r`$\tan\dfrac{5\pi}{4} = \tan\left(\pi + \dfrac{\pi}{4}\right) = \tan\dfrac{\pi}{4} = 1$.`,
        r`Tổng: $\dfrac{1}{2} + \dfrac{1}{2} + 1 = 2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho góc $\alpha$ thoả mãn $\cos\alpha = \dfrac{1}{3}$ và $-\dfrac{\pi}{2} < \alpha < 0$.`,
      statements: [
        {
          text: r`Điểm biểu diễn góc $\alpha$ trên đường tròn lượng giác thuộc góc phần tư III.`,
          answer: false,
          explain: r`Với $-\dfrac{\pi}{2} < \alpha < 0$, điểm biểu diễn nằm bên phải trục tung và phía dưới trục hoành: đó là góc phần tư IV.`,
        },
        {
          text: r`$\sin\alpha = -\dfrac{2\sqrt{2}}{3}$.`,
          answer: true,
          steps: [
            r`$\sin^2\alpha = 1 - \cos^2\alpha = 1 - \dfrac{1}{9} = \dfrac{8}{9}$.`,
            r`Góc phần tư IV nên $\sin\alpha < 0$.`,
            r`Vậy $\sin\alpha = -\dfrac{\sqrt{8}}{3} = -\dfrac{2\sqrt{2}}{3}$. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`$\tan\alpha = 2\sqrt{2}$.`,
          answer: false,
          steps: [
            r`$\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$.`,
            r`$\tan\alpha = \left(-\dfrac{2\sqrt{2}}{3}\right) : \dfrac{1}{3} = -2\sqrt{2}$.`,
            r`Kết quả là $-2\sqrt{2}$, không phải $2\sqrt{2}$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`$\sin\left(\dfrac{\pi}{2} - \alpha\right) + \cos(\pi + \alpha) = 0$.`,
          answer: true,
          steps: [
            r`Góc phụ: $\sin\left(\dfrac{\pi}{2} - \alpha\right) = \cos\alpha$.`,
            r`Hơn kém $\pi$: $\cos(\pi + \alpha) = -\cos\alpha$.`,
            r`Tổng: $\cos\alpha - \cos\alpha = 0$. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho $\tan\alpha = 2$. Tính giá trị của biểu thức $P = \dfrac{3\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha}$.`,
      answer: "7",
      steps: [
        r`Vì $\tan\alpha$ xác định nên $\cos\alpha \ne 0$. Chia cả tử và mẫu cho $\cos\alpha$.`,
        r`$P = \dfrac{3\tan\alpha + 1}{\tan\alpha - 1}$.`,
        r`Thay $\tan\alpha = 2$: $P = \dfrac{3 \cdot 2 + 1}{2 - 1} = 7$.`,
      ],
    },
    {
      kind: "short",
      q: r`Kim phút của một đồng hồ treo tường dài $12$ cm. Trong $25$ phút, đầu mũi kim phút vạch nên một cung tròn dài bao nhiêu xentimét? (Làm tròn kết quả đến hàng phần mười.)`,
      answer: "31,4",
      steps: [
        r`Kim phút quay một vòng ($2\pi$ rad) trong $60$ phút.`,
        r`Trong $25$ phút, kim quay được góc có độ lớn $\alpha = \dfrac{25}{60} \cdot 2\pi = \dfrac{5\pi}{6}$ (rad).`,
        r`Độ dài cung: $l = R\alpha = 12 \cdot \dfrac{5\pi}{6} = 10\pi$ (cm).`,
        r`$10\pi \approx 31{,}42$. Làm tròn đến hàng phần mười: $31{,}4$ cm.`,
      ],
    },
  ],
};

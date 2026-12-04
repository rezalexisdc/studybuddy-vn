// Toán 10, chương 3: Giá trị lượng giác của một góc từ 0° đến 180°.
const r = String.raw;

// Nửa đường tròn đơn vị tâm O(160; 150), bán kính 110; điểm M ứng với góc α = 130°.
const halfCircle = `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M20 150L304 150M298 146L304 150L298 154M160 178L160 14M156 20L160 14L164 20" stroke-width="1"/>
<path d="M270 150A110 110 0 0 0 50 150"/>
<path d="M160 150L89.3 65.7"/>
<path d="M89.3 65.7L89.3 150M89.3 65.7L160 65.7" stroke-dasharray="4 4" stroke-width="1"/>
<path d="M182 150A22 22 0 0 0 145.9 133.1" stroke-width="1"/>
<circle cx="89.3" cy="65.7" r="3" fill="currentColor"/>
<circle cx="270" cy="150" r="3" fill="currentColor"/>
<circle cx="50" cy="150" r="3" fill="currentColor"/>
<g fill="currentColor" stroke="none">
<text x="83" y="58" text-anchor="end">M(x₀; y₀)</text>
<text x="272" y="168">A(1; 0)</text>
<text x="48" y="168" text-anchor="end">A′(−1; 0)</text>
<text x="154" y="168" text-anchor="end" font-style="italic">O</text>
<text x="176" y="136">α</text>
<text x="89" y="168" text-anchor="middle">x₀</text>
<text x="166" y="70">y₀</text>
<text x="300" y="142" text-anchor="end" font-style="italic">x</text>
<text x="152" y="22" text-anchor="end" font-style="italic">y</text>
</g>
</svg>`;

export default {
  title: "Giá trị lượng giác của một góc từ 0° đến 180°",
  goals: [
    r`Hiểu định nghĩa $\sin\alpha$, $\cos\alpha$, $\tan\alpha$, $\cot\alpha$ của góc $\alpha$ từ $0^\circ$ đến $180^\circ$ nhờ nửa đường tròn đơn vị.`,
    r`Nhớ giá trị lượng giác của các góc đặc biệt và dấu của chúng khi góc nhọn hay góc tù.`,
    r`Dùng được quan hệ giữa hai góc bù nhau, hai góc phụ nhau và hệ thức $\sin^2\alpha + \cos^2\alpha = 1$.`,
  ],
  blocks: [
    { type: "heading", text: "Từ góc nhọn đến góc tù" },
    {
      type: "text",
      text: r`Ở lớp 9, $\sin$, $\cos$, $\tan$ được định nghĩa bằng tỉ số các cạnh của tam giác vuông, nên chỉ dùng cho góc nhọn. Nhưng một tam giác có thể có góc tù. Để tính được với mọi góc từ $0^\circ$ đến $180^\circ$, ta dùng nửa đường tròn đơn vị.`,
    },
    {
      type: "figure",
      svg: halfCircle,
      caption: r`Nửa đường tròn đơn vị: tâm $O$, bán kính $1$, nằm phía trên trục hoành. Điểm $M$ trên nửa đường tròn sao cho $\widehat{xOM} = \alpha$.`,
    },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Với $0^\circ \le \alpha \le 180^\circ$, lấy điểm $M(x_0; y_0)$ trên nửa đường tròn đơn vị sao cho $\widehat{xOM} = \alpha$. Khi đó $\sin\alpha = y_0$, $\cos\alpha = x_0$, $\tan\alpha = \dfrac{y_0}{x_0}$ (khi $x_0 \ne 0$, tức $\alpha \ne 90^\circ$), $\cot\alpha = \dfrac{x_0}{y_0}$ (khi $y_0 \ne 0$, tức $\alpha \ne 0^\circ$ và $\alpha \ne 180^\circ$).`,
    },
    {
      type: "key",
      title: "Dấu của các giá trị lượng giác",
      text: r`$M$ luôn ở phía trên trục hoành nên $0 \le \sin\alpha \le 1$. Nếu $\alpha$ nhọn thì $M$ ở bên phải trục tung: $\cos\alpha > 0$, $\tan\alpha > 0$. Nếu $\alpha$ tù thì $M$ ở bên trái trục tung: $\cos\alpha < 0$, $\tan\alpha < 0$, $\cot\alpha < 0$. Luôn có $-1 \le \cos\alpha \le 1$.`,
    },
    { type: "heading", text: "Bảng giá trị đặc biệt" },
    {
      type: "table",
      table: {
        head: [r`$\alpha$`, r`$0^\circ$`, r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`, r`$180^\circ$`],
        rows: [
          [r`$\sin\alpha$`, r`$0$`, r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`, r`$1$`, r`$0$`],
          [r`$\cos\alpha$`, r`$1$`, r`$\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$\dfrac{1}{2}$`, r`$0$`, r`$-1$`],
          [r`$\tan\alpha$`, r`$0$`, r`$\dfrac{\sqrt{3}}{3}$`, r`$1$`, r`$\sqrt{3}$`, "không có", r`$0$`],
        ],
      },
    },
    { type: "heading", text: "Hai góc bù nhau, hai góc phụ nhau" },
    {
      type: "key",
      title: "Hai góc bù nhau",
      text: r`Hai góc $\alpha$ và $180^\circ - \alpha$ cho hai điểm $M$, $M'$ đối xứng nhau qua trục tung. Do đó: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$, $\tan(180^\circ - \alpha) = -\tan\alpha$, $\cot(180^\circ - \alpha) = -\cot\alpha$.`,
    },
    {
      type: "key",
      title: "Hai góc phụ nhau và hệ thức cơ bản",
      text: r`Với $0^\circ \le \alpha \le 90^\circ$: $\sin(90^\circ - \alpha) = \cos\alpha$, $\cos(90^\circ - \alpha) = \sin\alpha$, $\tan(90^\circ - \alpha) = \cot\alpha$. Với mọi $\alpha$: $\sin^2\alpha + \cos^2\alpha = 1$ (vì $OM = 1$). Khi các biểu thức có nghĩa: $\tan\alpha \cdot \cot\alpha = 1$, $1 + \tan^2\alpha = \dfrac{1}{\cos^2\alpha}$.`,
    },
    {
      type: "example",
      q: r`Tính $\sin 120^\circ$, $\cos 135^\circ$ và $\tan 150^\circ$.`,
      steps: [
        r`$120^\circ = 180^\circ - 60^\circ$ nên $\sin 120^\circ = \sin 60^\circ = \dfrac{\sqrt{3}}{2}$.`,
        r`$135^\circ = 180^\circ - 45^\circ$ nên $\cos 135^\circ = -\cos 45^\circ = -\dfrac{\sqrt{2}}{2}$.`,
        r`$150^\circ = 180^\circ - 30^\circ$ nên $\tan 150^\circ = -\tan 30^\circ = -\dfrac{\sqrt{3}}{3}$.`,
        r`Kiểm tra dấu: góc tù có $\sin > 0$, $\cos < 0$, $\tan < 0$. Khớp với kết quả.`,
      ],
    },
    {
      type: "example",
      q: r`Cho góc $\alpha$ với $0^\circ \le \alpha \le 180^\circ$ và $\cos\alpha = -\dfrac{1}{3}$. Tính $\sin\alpha$ và $\tan\alpha$.`,
      steps: [
        r`$\sin^2\alpha = 1 - \cos^2\alpha = 1 - \dfrac{1}{9} = \dfrac{8}{9}$.`,
        r`Với $0^\circ \le \alpha \le 180^\circ$ thì $\sin\alpha \ge 0$, nên $\sin\alpha = \dfrac{\sqrt{8}}{3} = \dfrac{2\sqrt{2}}{3}$.`,
        r`$\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} = \dfrac{2\sqrt{2}}{3} : \left(-\dfrac{1}{3}\right) = -2\sqrt{2}$.`,
        r`Vì $\cos\alpha < 0$ nên $\alpha$ là góc tù, và $\tan\alpha < 0$ là hợp lí.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Với góc từ $0^\circ$ đến $180^\circ$, $\sin\alpha$ không bao giờ âm, nên khi tính $\sin\alpha$ từ $\cos\alpha$ chỉ lấy giá trị không âm. Ngược lại, khi tính $\cos\alpha$ từ $\sin\alpha$ thì phải xem góc nhọn hay tù để chọn dấu.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Giá trị của biểu thức $\cos 150^\circ + \sin 120^\circ$ là`,
      options: [r`$0$`, r`$\sqrt{3}$`, r`$-\sqrt{3}$`, r`$1$`],
      answer: 0,
      steps: [
        r`$\cos 150^\circ = -\cos 30^\circ = -\dfrac{\sqrt{3}}{2}$.`,
        r`$\sin 120^\circ = \sin 60^\circ = \dfrac{\sqrt{3}}{2}$.`,
        r`Tổng: $-\dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{3}}{2} = 0$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho $\sin\alpha = \dfrac{3}{5}$ với $90^\circ < \alpha < 180^\circ$. Giá trị của $\cos\alpha$ là`,
      options: [r`$\dfrac{4}{5}$`, r`$-\dfrac{4}{5}$`, r`$-\dfrac{3}{4}$`, r`$\dfrac{3}{4}$`],
      answer: 1,
      steps: [
        r`$\cos^2\alpha = 1 - \sin^2\alpha = 1 - \dfrac{9}{25} = \dfrac{16}{25}$.`,
        r`$\alpha$ là góc tù nên $\cos\alpha < 0$.`,
        r`Vậy $\cos\alpha = -\dfrac{4}{5}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho góc $\alpha$ với $0^\circ < \alpha < 180^\circ$ và $\tan\alpha = -2$.`,
      statements: [
        {
          text: r`$\sin\alpha = -\dfrac{2\sqrt{5}}{5}$.`,
          answer: false,
          explain: r`Với $0^\circ < \alpha < 180^\circ$ thì $\sin\alpha > 0$, nên $\sin\alpha$ không thể âm. Thực ra $\sin\alpha = \tan\alpha \cdot \cos\alpha = (-2) \cdot \left(-\dfrac{\sqrt{5}}{5}\right) = \dfrac{2\sqrt{5}}{5}$.`,
        },
        {
          text: r`$\alpha$ là góc tù.`,
          answer: true,
          explain: r`$\tan\alpha < 0$ nên $\cos\alpha$ và $\sin\alpha$ trái dấu. Mà $\sin\alpha > 0$, nên $\cos\alpha < 0$: $\alpha$ là góc tù.`,
        },
        {
          text: r`$\cot\alpha = -2$.`,
          answer: false,
          explain: r`$\cot\alpha = \dfrac{1}{\tan\alpha} = -\dfrac{1}{2}$, không phải $-2$.`,
        },
        {
          text: r`$\cos\alpha = -\dfrac{\sqrt{5}}{5}$.`,
          answer: true,
          steps: [
            r`$\dfrac{1}{\cos^2\alpha} = 1 + \tan^2\alpha = 1 + 4 = 5$, nên $\cos^2\alpha = \dfrac{1}{5}$.`,
            r`$\alpha$ tù nên $\cos\alpha < 0$: $\cos\alpha = -\dfrac{1}{\sqrt{5}} = -\dfrac{\sqrt{5}}{5}$.`,
            r`Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính giá trị của biểu thức $P = \sin^2 25^\circ + \sin^2 65^\circ + \tan 40^\circ \cdot \tan 50^\circ$.`,
      answer: "2",
      steps: [
        r`$25^\circ$ và $65^\circ$ phụ nhau: $\sin 65^\circ = \cos 25^\circ$.`,
        r`Nên $\sin^2 25^\circ + \sin^2 65^\circ = \sin^2 25^\circ + \cos^2 25^\circ = 1$.`,
        r`$40^\circ$ và $50^\circ$ phụ nhau: $\tan 50^\circ = \cot 40^\circ$, nên $\tan 40^\circ \cdot \tan 50^\circ = \tan 40^\circ \cdot \cot 40^\circ = 1$.`,
        r`Vậy $P = 1 + 1 = 2$.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho góc tù $\alpha$ có $\sin\alpha = 0{,}6$. Tính $Q = 5\cos\alpha + 4\tan\alpha$.`,
      answer: "-7",
      steps: [
        r`$\cos^2\alpha = 1 - 0{,}36 = 0{,}64$.`,
        r`$\alpha$ tù nên $\cos\alpha = -0{,}8$.`,
        r`$\tan\alpha = \dfrac{0{,}6}{-0{,}8} = -0{,}75$.`,
        r`$Q = 5 \cdot (-0{,}8) + 4 \cdot (-0{,}75) = -4 - 3 = -7$.`,
      ],
    },
  ],
};

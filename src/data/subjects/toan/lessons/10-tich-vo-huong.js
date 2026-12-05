// Toán 10, chương 4: Tích vô hướng của hai vectơ (góc giữa hai vectơ, định nghĩa, biểu thức toạ độ, ứng dụng).
const r = String.raw;

const n1 = (v) => Math.round(v * 10) / 10;
// A segment from (x1, y1) to (x2, y2) with an arrow head at the end.
function arrow(x1, y1, x2, y2, width = 2) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const s = 10;
  const bx = x2 - ux * s;
  const by = y2 - uy * s;
  const px = -uy * s * 0.45;
  const py = ux * s * 0.45;
  return `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke-width="${width}"/><path d="M${n1(bx + px)} ${n1(by + py)}L${n1(x2)} ${n1(y2)}L${n1(bx - px)} ${n1(by - py)}" stroke-width="${width}"/>`;
}
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

// Góc giữa hai vectơ: đặt chung điểm đầu O, OA→ = a→, OB→ = b→, góc AOB.
const figAngle = svg(
  300,
  150,
  arrow(70, 120, 270, 120) +
    arrow(70, 120, 150, 25) +
    `<path d="M105 120A35 35 0 0 0 92.5 93.2" stroke-width="1"/>` +
    `<circle cx="70" cy="120" r="3" fill="currentColor"/>` +
    `<g fill="currentColor" stroke="none" font-style="italic"><text x="62" y="138" text-anchor="end">O</text><text x="276" y="138">A</text><text x="156" y="22">B</text><text x="236" y="112">a</text><text x="128" y="50" text-anchor="end">b</text><text x="112" y="108">α</text></g>`,
);

// Công của lực: lực F→ kéo thùng hàng, hợp với hướng chuyển động góc α; thùng dời theo s→.
const figWork = svg(
  300,
  150,
  `<path d="M10 120L290 120" stroke-width="1"/>` +
    `<rect x="40" y="80" width="60" height="40" stroke-width="1.5"/>` +
    arrow(100, 100, 210, 36, 2.4) +
    arrow(110, 140, 270, 140, 1.6) +
    `<path d="M100 100L200 100" stroke-width="1" stroke-dasharray="4 4"/>` +
    `<path d="M140 100A40 40 0 0 0 134.6 80" stroke-width="1"/>` +
    `<g fill="currentColor" stroke="none" font-style="italic"><text x="216" y="36">F</text><text x="276" y="145">s</text><text x="146" y="94">α</text></g>`,
);

export default {
  title: "Tích vô hướng của hai vectơ",
  goals: [
    r`Xác định được góc giữa hai vectơ và tính được tích vô hướng $\vec{a} \cdot \vec{b} = |\vec{a}| \cdot |\vec{b}| \cdot \cos(\vec{a}, \vec{b})$.`,
    r`Tính được tích vô hướng, độ dài, góc bằng toạ độ; kiểm tra được hai vectơ vuông góc.`,
    r`Vận dụng tích vô hướng để tính công của một lực và giải các bài toán hình học.`,
  ],
  blocks: [
    { type: "heading", text: "Góc giữa hai vectơ" },
    {
      type: "key",
      title: "Góc giữa hai vectơ",
      text: r`Cho hai vectơ $\vec{a}$, $\vec{b}$ khác $\vec{0}$. Từ một điểm $O$ bất kì, vẽ $\overrightarrow{OA} = \vec{a}$ và $\overrightarrow{OB} = \vec{b}$. Góc $\widehat{AOB}$ (từ $0^\circ$ đến $180^\circ$) gọi là góc giữa hai vectơ, kí hiệu $(\vec{a}, \vec{b})$. Nếu $(\vec{a}, \vec{b}) = 90^\circ$ ta nói hai vectơ vuông góc: $\vec{a} \perp \vec{b}$.`,
    },
    { type: "figure", svg: figAngle, caption: r`Hai vectơ phải có chung điểm đầu thì mới đọc được góc giữa chúng.` },
    {
      type: "text",
      text: r`Chú ý: trong tam giác đều $ABC$, góc giữa $\overrightarrow{AB}$ và $\overrightarrow{AC}$ là $60^\circ$, nhưng góc giữa $\overrightarrow{AB}$ và $\overrightarrow{BC}$ là $120^\circ$. Muốn đọc góc, phải "dời" hai vectơ về chung điểm đầu: $\overrightarrow{BC}$ có điểm đầu $B$, còn $\overrightarrow{AB}$ thì kết thúc ở $B$.`,
    },
    { type: "heading", text: "Tích vô hướng" },
    {
      type: "key",
      title: "Định nghĩa",
      text: r`Tích vô hướng của hai vectơ $\vec{a}$, $\vec{b}$ khác $\vec{0}$ là một số: $\vec{a} \cdot \vec{b} = |\vec{a}| \cdot |\vec{b}| \cdot \cos(\vec{a}, \vec{b})$. Nếu một trong hai vectơ là $\vec{0}$ thì $\vec{a} \cdot \vec{b} = 0$. Đặc biệt: $\vec{a} \perp \vec{b} \Leftrightarrow \vec{a} \cdot \vec{b} = 0$, và $\vec{a} \cdot \vec{a} = \vec{a}^2 = |\vec{a}|^2$.`,
    },
    {
      type: "key",
      title: "Tính chất",
      text: r`$\vec{a} \cdot \vec{b} = \vec{b} \cdot \vec{a}$; $\vec{a} \cdot (\vec{b} + \vec{c}) = \vec{a} \cdot \vec{b} + \vec{a} \cdot \vec{c}$; $(k\vec{a}) \cdot \vec{b} = k(\vec{a} \cdot \vec{b})$. Nhờ đó các hằng đẳng thức vẫn dùng được: $(\vec{a} + \vec{b})^2 = \vec{a}^2 + 2\vec{a} \cdot \vec{b} + \vec{b}^2$.`,
    },
    {
      type: "example",
      q: r`Cho tam giác đều $ABC$ cạnh $4$. Tính $\overrightarrow{AB} \cdot \overrightarrow{AC}$ và $\overrightarrow{AB} \cdot \overrightarrow{BC}$.`,
      steps: [
        r`$\overrightarrow{AB}$ và $\overrightarrow{AC}$ chung điểm đầu $A$, góc giữa chúng là $\widehat{BAC} = 60^\circ$.`,
        r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \cdot 4 \cdot \cos 60^\circ = 16 \cdot \dfrac{1}{2} = 8$.`,
        r`Dời $\overrightarrow{AB}$ về điểm đầu $B$: được vectơ $\overrightarrow{BD}$ với $D$ nằm trên tia đối của tia $BA$. Góc giữa $\overrightarrow{BD}$ và $\overrightarrow{BC}$ là $180^\circ - 60^\circ = 120^\circ$.`,
        r`$\overrightarrow{AB} \cdot \overrightarrow{BC} = 4 \cdot 4 \cdot \cos 120^\circ = 16 \cdot \left(-\dfrac{1}{2}\right) = -8$.`,
      ],
    },
    { type: "heading", text: "Biểu thức toạ độ" },
    {
      type: "key",
      title: "Tích vô hướng theo toạ độ",
      text: r`Với $\vec{a} = (x; y)$ và $\vec{b} = (x'; y')$: $\vec{a} \cdot \vec{b} = xx' + yy'$. Suy ra $\vec{a} \perp \vec{b} \Leftrightarrow xx' + yy' = 0$, và khi hai vectơ khác $\vec{0}$: $\cos(\vec{a}, \vec{b}) = \dfrac{xx' + yy'}{\sqrt{x^2 + y^2} \cdot \sqrt{x'^2 + y'^2}}$.`,
    },
    {
      type: "example",
      q: r`Cho $\vec{a} = (3; 1)$ và $\vec{b} = (1; 2)$. Tính $\vec{a} \cdot \vec{b}$ và góc giữa hai vectơ.`,
      steps: [
        r`$\vec{a} \cdot \vec{b} = 3 \cdot 1 + 1 \cdot 2 = 5$.`,
        r`$|\vec{a}| = \sqrt{9 + 1} = \sqrt{10}$ và $|\vec{b}| = \sqrt{1 + 4} = \sqrt{5}$.`,
        r`$\cos(\vec{a}, \vec{b}) = \dfrac{5}{\sqrt{10} \cdot \sqrt{5}} = \dfrac{5}{\sqrt{50}} = \dfrac{5}{5\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.`,
        r`Vậy $(\vec{a}, \vec{b}) = 45^\circ$.`,
      ],
    },
    { type: "heading", text: "Ứng dụng: công của một lực" },
    {
      type: "text",
      text: r`Trong Vật lí, khi một lực $\vec{F}$ (đơn vị N) làm vật dời theo vectơ $\vec{s}$ (đơn vị m), công của lực là $A = \vec{F} \cdot \vec{s} = |\vec{F}| \cdot |\vec{s}| \cdot \cos\alpha$ (đơn vị J), với $\alpha$ là góc giữa lực và hướng dời. Chỉ phần lực theo hướng chuyển động mới sinh công.`,
    },
    { type: "figure", svg: figWork, caption: r`Lực $\vec{F}$ kéo thùng hàng, hợp với hướng dời $\vec{s}$ một góc $\alpha$.` },
    {
      type: "example",
      q: r`Một bạn kéo xe bằng lực có độ lớn $50$ N, dây kéo hợp với hướng chuyển động góc $30^\circ$. Xe đi được $20$ m. Tính công của lực kéo (làm tròn đến hàng đơn vị).`,
      steps: [
        r`$A = |\vec{F}| \cdot |\vec{s}| \cdot \cos 30^\circ$.`,
        r`$A = 50 \cdot 20 \cdot \dfrac{\sqrt{3}}{2} = 500\sqrt{3}$ (J).`,
        r`$500\sqrt{3} \approx 866$ J.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Đọc sai góc giữa hai vectơ không chung điểm đầu (như $\overrightarrow{AB}$ và $\overrightarrow{BC}$). Nhầm tích vô hướng là một vectơ: nó là một số, có thể âm. Và $\vec{a}^2 = |\vec{a}|^2$, nhưng $\vec{a} \cdot \vec{b}$ nói chung khác $|\vec{a}| \cdot |\vec{b}|$.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Cho hai vectơ $\vec{a}$, $\vec{b}$ có $|\vec{a}| = 3$, $|\vec{b}| = 4$ và $(\vec{a}, \vec{b}) = 120^\circ$. Tích vô hướng $\vec{a} \cdot \vec{b}$ bằng`,
      options: [r`$6$`, r`$-6$`, r`$6\sqrt{3}$`, r`$-12$`],
      answer: 1,
      steps: [
        r`$\vec{a} \cdot \vec{b} = |\vec{a}| \cdot |\vec{b}| \cdot \cos 120^\circ$.`,
        r`$\cos 120^\circ = -\dfrac{1}{2}$.`,
        r`$\vec{a} \cdot \vec{b} = 3 \cdot 4 \cdot \left(-\dfrac{1}{2}\right) = -6$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho $\vec{a} = (2; -3)$ và $\vec{b} = (m; 4)$. Giá trị của $m$ để $\vec{a} \perp \vec{b}$ là`,
      options: [r`$-6$`, r`$-\dfrac{8}{3}$`, r`$\dfrac{2}{3}$`, r`$6$`],
      answer: 3,
      steps: [
        r`$\vec{a} \perp \vec{b} \Leftrightarrow \vec{a} \cdot \vec{b} = 0$.`,
        r`$\vec{a} \cdot \vec{b} = 2m + (-3) \cdot 4 = 2m - 12$.`,
        r`$2m - 12 = 0 \Leftrightarrow m = 6$. ($m = -\dfrac{8}{3}$ là giá trị làm hai vectơ cùng phương, không phải vuông góc.)`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(1; 1)$, $B(4; 2)$, $C(2; 4)$.`,
      statements: [
        {
          text: r`Tam giác $ABC$ vuông tại $A$.`,
          answer: false,
          explain: r`$\overrightarrow{AB} = (3; 1)$, $\overrightarrow{AC} = (1; 3)$, nên $\overrightarrow{AB} \cdot \overrightarrow{AC} = 3 + 3 = 6 \ne 0$. Hai vectơ không vuông góc, tam giác không vuông tại $A$.`,
        },
        {
          text: r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 6$.`,
          answer: true,
          steps: [r`$\overrightarrow{AB} = (3; 1)$ và $\overrightarrow{AC} = (1; 3)$.`, r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 3 \cdot 1 + 1 \cdot 3 = 6$. Mệnh đề đúng.`],
        },
        {
          text: r`$BC = 2\sqrt{2}$.`,
          answer: true,
          explain: r`$\overrightarrow{BC} = (2 - 4; 4 - 2) = (-2; 2)$, nên $BC = \sqrt{4 + 4} = 2\sqrt{2}$.`,
        },
        {
          text: r`$\cos\widehat{BAC} = 0{,}8$.`,
          answer: false,
          steps: [
            r`$AB = \sqrt{9 + 1} = \sqrt{10}$, $AC = \sqrt{1 + 9} = \sqrt{10}$.`,
            r`$\cos\widehat{BAC} = \dfrac{\overrightarrow{AB} \cdot \overrightarrow{AC}}{AB \cdot AC} = \dfrac{6}{10} = 0{,}6$.`,
            r`Kết quả là $0{,}6$, không phải $0{,}8$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một người kéo một thùng hàng trên mặt sàn bằng sợi dây với lực có độ lớn $80$ N. Dây hợp với phương ngang góc $40^\circ$ và thùng di chuyển $15$ m theo phương ngang. Tính công của lực kéo theo jun (làm tròn đến hàng đơn vị).`,
      answer: "919",
      steps: [
        r`Công: $A = |\vec{F}| \cdot |\vec{s}| \cdot \cos\alpha$ với $\alpha = 40^\circ$.`,
        r`$A = 80 \cdot 15 \cdot \cos 40^\circ = 1200 \cos 40^\circ$.`,
        r`$\cos 40^\circ \approx 0{,}76604$, nên $A \approx 919{,}25$ J.`,
        r`Làm tròn: $919$ J.`,
      ],
    },
    {
      kind: "short",
      q: r`Cho tam giác $ABC$ có $AB = 5$, $AC = 8$, $\widehat{BAC} = 60^\circ$. Tính $\overrightarrow{AB} \cdot \overrightarrow{BC}$.`,
      answer: "-5",
      steps: [
        r`Phân tích $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$.`,
        r`$\overrightarrow{AB} \cdot \overrightarrow{BC} = \overrightarrow{AB} \cdot \overrightarrow{AC} - \overrightarrow{AB}^2$.`,
        r`$\overrightarrow{AB} \cdot \overrightarrow{AC} = 5 \cdot 8 \cdot \cos 60^\circ = 20$ và $\overrightarrow{AB}^2 = AB^2 = 25$.`,
        r`$\overrightarrow{AB} \cdot \overrightarrow{BC} = 20 - 25 = -5$.`,
      ],
    },
  ],
};

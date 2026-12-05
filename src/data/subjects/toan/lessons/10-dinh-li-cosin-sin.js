// Toán 10, chương 3: Định lí côsin, định lí sin và các công thức tính diện tích tam giác.
const r = String.raw;

// Tam giác ABC với các cạnh a = BC, b = CA, c = AB.
const triangle = `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
<path d="M100 28L30 172L272 172Z"/>
<g fill="currentColor" stroke="none" font-style="italic">
<text x="100" y="20" text-anchor="middle">A</text>
<text x="22" y="186" text-anchor="end">B</text>
<text x="280" y="186">C</text>
<text x="151" y="190" text-anchor="middle">a</text>
<text x="194" y="94">b</text>
<text x="52" y="98" text-anchor="end">c</text>
</g>
</svg>`;

export default {
  title: "Định lí côsin và định lí sin",
  goals: [
    r`Phát biểu và dùng được định lí côsin để tính một cạnh hoặc một góc của tam giác.`,
    r`Phát biểu và dùng được định lí sin, tính được bán kính đường tròn ngoại tiếp $R$.`,
    r`Tính được diện tích tam giác bằng các công thức $S = \dfrac{1}{2}ab\sin C$, công thức Heron, $S = \dfrac{abc}{4R}$ và $S = pr$.`,
  ],
  blocks: [
    { type: "heading", text: "Kí hiệu trong tam giác" },
    {
      type: "figure",
      svg: triangle,
      caption: r`Trong tam giác $ABC$: $a = BC$, $b = CA$, $c = AB$; cạnh $a$ đối diện góc $A$, cạnh $b$ đối diện góc $B$, cạnh $c$ đối diện góc $C$.`,
    },
    {
      type: "text",
      text: r`Ta còn dùng: $R$ là bán kính đường tròn ngoại tiếp, $r$ là bán kính đường tròn nội tiếp, $p = \dfrac{a + b + c}{2}$ là nửa chu vi và $S$ là diện tích tam giác.`,
    },
    { type: "heading", text: "Định lí côsin" },
    {
      type: "key",
      title: "Định lí côsin",
      text: r`Trong tam giác $ABC$: $a^2 = b^2 + c^2 - 2bc\cos A$, $b^2 = c^2 + a^2 - 2ca\cos B$, $c^2 = a^2 + b^2 - 2ab\cos C$. Hệ quả (tính góc khi biết ba cạnh): $\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`,
    },
    {
      type: "text",
      text: r`Khi $A = 90^\circ$ thì $\cos A = 0$ và ta được định lí Pythagore $a^2 = b^2 + c^2$. Định lí côsin là định lí Pythagore "mở rộng" cho mọi tam giác. Dùng nó khi biết hai cạnh và góc xen giữa, hoặc khi biết cả ba cạnh.`,
    },
    {
      type: "example",
      q: r`Cho tam giác $ABC$ có $b = 5$, $c = 8$, $\widehat{A} = 60^\circ$. Tính cạnh $a$, diện tích $S$ và bán kính $R$.`,
      steps: [
        r`Định lí côsin: $a^2 = 5^2 + 8^2 - 2 \cdot 5 \cdot 8 \cdot \cos 60^\circ = 25 + 64 - 40 = 49$.`,
        r`Vậy $a = 7$.`,
        r`Diện tích: $S = \dfrac{1}{2}bc\sin A = \dfrac{1}{2} \cdot 5 \cdot 8 \cdot \dfrac{\sqrt{3}}{2} = 10\sqrt{3}$.`,
        r`Định lí sin: $2R = \dfrac{a}{\sin A} = \dfrac{7}{\frac{\sqrt{3}}{2}} = \dfrac{14}{\sqrt{3}}$, nên $R = \dfrac{7}{\sqrt{3}} = \dfrac{7\sqrt{3}}{3}$.`,
      ],
    },
    { type: "heading", text: "Định lí sin" },
    {
      type: "key",
      title: "Định lí sin",
      text: r`Trong tam giác $ABC$: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = 2R$. Suy ra $a = 2R\sin A$, $b = 2R\sin B$, $c = 2R\sin C$. Dùng định lí sin khi biết hai góc và một cạnh, hoặc khi cần tính $R$.`,
    },
    {
      type: "example",
      q: r`Cho tam giác $ABC$ có $\widehat{A} = 45^\circ$, $\widehat{B} = 60^\circ$ và $a = 10$. Tính góc $C$ và cạnh $b$.`,
      steps: [
        r`$\widehat{C} = 180^\circ - 45^\circ - 60^\circ = 75^\circ$.`,
        r`Định lí sin: $\dfrac{b}{\sin B} = \dfrac{a}{\sin A}$, nên $b = \dfrac{a\sin B}{\sin A} = \dfrac{10 \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}}$.`,
        r`$b = \dfrac{10\sqrt{3}}{\sqrt{2}} = 5\sqrt{6}$.`,
        r`$5\sqrt{6} \approx 12{,}25$.`,
      ],
    },
    { type: "heading", text: "Các công thức tính diện tích" },
    {
      type: "key",
      title: "Diện tích tam giác",
      text: r`$S = \dfrac{1}{2}ab\sin C = \dfrac{1}{2}bc\sin A = \dfrac{1}{2}ca\sin B$. Công thức Heron: $S = \sqrt{p(p - a)(p - b)(p - c)}$. Ngoài ra $S = \dfrac{abc}{4R}$ và $S = pr$.`,
    },
    {
      type: "example",
      q: r`Tam giác $ABC$ có $a = 13$, $b = 14$, $c = 15$. Tính diện tích $S$, bán kính $r$ và $R$.`,
      steps: [
        r`Nửa chu vi: $p = \dfrac{13 + 14 + 15}{2} = 21$.`,
        r`Heron: $S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$.`,
        r`$S = pr$ nên $r = \dfrac{S}{p} = \dfrac{84}{21} = 4$.`,
        r`$S = \dfrac{abc}{4R}$ nên $R = \dfrac{abc}{4S} = \dfrac{13 \cdot 14 \cdot 15}{4 \cdot 84} = \dfrac{2730}{336} = \dfrac{65}{8}$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Quên dấu trừ trong định lí côsin, hoặc quên rằng góc tù có $\cos$ âm: với $\widehat{C} = 120^\circ$ thì $-2ab\cos C = +ab$, cạnh $c$ lớn lên chứ không nhỏ đi. Lỗi thứ hai: tính $\cos A$ nhưng đặt nhầm cạnh, nhớ rằng ở tử số, cạnh đối diện góc cần tìm mang dấu trừ.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tam giác $ABC$ có $a = 6$, $b = 8$, $\widehat{C} = 120^\circ$. Độ dài cạnh $c$ là`,
      options: [r`$10$`, r`$2\sqrt{13}$`, r`$2\sqrt{37}$`, r`$2\sqrt{7}$`],
      answer: 2,
      steps: [
        r`Định lí côsin: $c^2 = a^2 + b^2 - 2ab\cos C$.`,
        r`$\cos 120^\circ = -\dfrac{1}{2}$, nên $-2ab\cos C = -2 \cdot 6 \cdot 8 \cdot \left(-\dfrac{1}{2}\right) = 48$.`,
        r`$c^2 = 36 + 64 + 48 = 148$.`,
        r`$c = \sqrt{148} = 2\sqrt{37}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tam giác $ABC$ có $a = 7$, $b = 5$, $c = 3$. Số đo góc $A$ là`,
      options: [r`$60^\circ$`, r`$150^\circ$`, r`$135^\circ$`, r`$120^\circ$`],
      answer: 3,
      steps: [
        r`$\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`,
        r`$\cos A = \dfrac{25 + 9 - 49}{2 \cdot 5 \cdot 3} = \dfrac{-15}{30} = -\dfrac{1}{2}$.`,
        r`Vậy $\widehat{A} = 120^\circ$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho tam giác $ABC$ có $BC = 6$, $\widehat{A} = 30^\circ$, $\widehat{B} = 45^\circ$.`,
      statements: [
        {
          text: r`$\widehat{C} = 105^\circ$.`,
          answer: true,
          explain: r`$\widehat{C} = 180^\circ - 30^\circ - 45^\circ = 105^\circ$.`,
        },
        {
          text: r`$AC = 6\sqrt{3}$.`,
          answer: false,
          steps: [
            r`$AC = b$, cạnh đối diện góc $B$.`,
            r`Định lí sin: $b = \dfrac{a\sin B}{\sin A} = \dfrac{6 \cdot \frac{\sqrt{2}}{2}}{\frac{1}{2}} = 6\sqrt{2}$.`,
            r`$AC = 6\sqrt{2}$, không phải $6\sqrt{3}$. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Bán kính đường tròn ngoại tiếp tam giác bằng $6$.`,
          answer: true,
          steps: [r`$2R = \dfrac{a}{\sin A} = \dfrac{6}{\frac{1}{2}} = 12$.`, r`Vậy $R = 6$. Mệnh đề đúng.`],
        },
        {
          text: r`Diện tích tam giác lớn hơn $25$.`,
          answer: false,
          steps: [
            r`$S = \dfrac{1}{2}ab\sin C = \dfrac{1}{2} \cdot 6 \cdot 6\sqrt{2} \cdot \sin 105^\circ$.`,
            r`$\sin 105^\circ = \sin 75^\circ \approx 0{,}9659$.`,
            r`$S \approx 18\sqrt{2} \cdot 0{,}9659 \approx 24{,}59$. (Giá trị đúng là $9 + 9\sqrt{3}$.)`,
            r`$24{,}59 < 25$. Mệnh đề sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một tam giác có ba cạnh dài $5$, $7$, $8$. Góc đối diện với cạnh dài $7$ có số đo bao nhiêu độ?`,
      answer: "60",
      steps: [
        r`Gọi góc cần tìm là $\alpha$, đối diện cạnh $7$; hai cạnh kề là $5$ và $8$.`,
        r`$\cos\alpha = \dfrac{5^2 + 8^2 - 7^2}{2 \cdot 5 \cdot 8} = \dfrac{25 + 64 - 49}{80}$.`,
        r`$\cos\alpha = \dfrac{40}{80} = \dfrac{1}{2}$.`,
        r`Vậy $\alpha = 60^\circ$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính diện tích tam giác có ba cạnh dài $5$ cm, $7$ cm, $8$ cm (đơn vị $\mathrm{cm^2}$, làm tròn đến hàng phần mười).`,
      answer: "17,3",
      steps: [
        r`Nửa chu vi: $p = \dfrac{5 + 7 + 8}{2} = 10$.`,
        r`Heron: $S = \sqrt{10 \cdot (10 - 5)(10 - 7)(10 - 8)} = \sqrt{10 \cdot 5 \cdot 3 \cdot 2}$.`,
        r`$S = \sqrt{300} = 10\sqrt{3}$.`,
        r`$10\sqrt{3} \approx 17{,}32$. Làm tròn: $17{,}3\ \mathrm{cm^2}$.`,
      ],
    },
  ],
};

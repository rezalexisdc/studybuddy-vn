// Toán 12, chương 4: Ứng dụng hình học của tích phân.
const r = String.raw;

export default {
  title: "Ứng dụng hình học của tích phân",
  goals: [
    r`Tính được diện tích hình phẳng giới hạn bởi đồ thị và trục hoành, hoặc bởi hai đồ thị.`,
    r`Tính được thể tích vật thể khi biết diện tích thiết diện.`,
    r`Tính được thể tích khối tròn xoay khi quay hình phẳng quanh trục $Ox$.`,
  ],
  blocks: [
    { type: "heading", text: "Diện tích hình phẳng giới hạn bởi đồ thị và trục hoành" },
    {
      type: "text",
      text: r`Nếu $f(x) \ge 0$ trên $[a; b]$ thì $\displaystyle\int_a^b f(x)\,dx$ là diện tích phần nằm dưới đồ thị. Nhưng ở chỗ đồ thị nằm dưới trục hoành, tích phân ra số âm, còn diện tích thì luôn dương. Vì vậy công thức diện tích có dấu giá trị tuyệt đối.`,
    },
    {
      type: "key",
      title: "Diện tích với trục hoành",
      text: r`Cho $f(x)$ liên tục trên $[a; b]$. Diện tích hình phẳng giới hạn bởi đồ thị $y = f(x)$, trục hoành và hai đường thẳng $x = a$, $x = b$ là $S = \displaystyle\int_a^b |f(x)|\,dx$.`,
    },
    {
      type: "list",
      items: [
        r`Giải $f(x) = 0$, lấy các nghiệm nằm trong $(a; b)$.`,
        r`Tách tích phân tại các nghiệm đó và xét dấu $f(x)$ trên từng đoạn.`,
        r`Bỏ dấu giá trị tuyệt đối, tính từng phần rồi cộng lại.`,
      ],
    },
    {
      type: "example",
      q: r`Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = x^2 - 2x$, trục hoành và hai đường thẳng $x = 0$, $x = 3$.`,
      figure: r`<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg"><path d="M90.8 150.7 L93.6 154.3 L96.5 157.7 L99.4 160.9 L102.2 164.0 L105.1 166.8 L107.9 169.5 L110.8 172.0 L113.6 174.3 L116.5 176.4 L119.3 178.4 L122.2 180.1 L125.0 181.7 L127.9 183.1 L130.8 184.3 L133.6 185.3 L136.5 186.1 L139.3 186.7 L142.2 187.2 L145.0 187.5 L147.9 187.6 L150.7 187.5 L153.6 187.2 L156.4 186.7 L159.3 186.1 L162.1 185.3 L165.0 184.3 L167.9 183.1 L170.7 181.7 L173.6 180.1 L176.4 178.4 L179.3 176.4 L182.1 174.3 L185.0 172.0 L187.8 169.5 L190.7 166.8 L193.5 164.0 L196.4 160.9 L199.2 157.7 L202.1 154.3 L205.0 150.7 L207.8 146.9 L210.7 143.0 L213.5 138.8 L216.4 134.5 L219.2 130.0 L222.1 125.3 L224.9 120.4 L227.8 115.3 L230.6 110.1 L233.5 104.6 L236.4 99.0 L239.2 93.2 L242.1 87.2 L244.9 81.0 L247.8 74.7 L250.6 68.1 L253.5 61.4 L256.3 54.5 L259.2 47.4 L262.0 40.1 L262.0 150.7 L259.2 150.7 L256.3 150.7 L253.5 150.7 L250.6 150.7 L247.8 150.7 L244.9 150.7 L242.1 150.7 L239.2 150.7 L236.4 150.7 L233.5 150.7 L230.6 150.7 L227.8 150.7 L224.9 150.7 L222.1 150.7 L219.2 150.7 L216.4 150.7 L213.5 150.7 L210.7 150.7 L207.8 150.7 L205.0 150.7 L202.1 150.7 L199.2 150.7 L196.4 150.7 L193.5 150.7 L190.7 150.7 L187.8 150.7 L185.0 150.7 L182.1 150.7 L179.3 150.7 L176.4 150.7 L173.6 150.7 L170.7 150.7 L167.9 150.7 L165.0 150.7 L162.1 150.7 L159.3 150.7 L156.4 150.7 L153.6 150.7 L150.7 150.7 L147.9 150.7 L145.0 150.7 L142.2 150.7 L139.3 150.7 L136.5 150.7 L133.6 150.7 L130.8 150.7 L127.9 150.7 L125.0 150.7 L122.2 150.7 L119.3 150.7 L116.5 150.7 L113.6 150.7 L110.8 150.7 L107.9 150.7 L105.1 150.7 L102.2 150.7 L99.4 150.7 L96.5 150.7 L93.6 150.7 L90.8 150.7 Z" fill="currentColor" opacity="0.15" stroke="none"/><path d="M22 150.7 H310 M90.8 212 V10" stroke="currentColor" fill="none"/><path d="M304 146.7 L310 150.7 L304 154.7 M86.8 16 L90.8 10 L94.8 16" stroke="currentColor" fill="none"/><text x="308" y="166.7" fill="currentColor" font-size="13" text-anchor="end">x</text><text x="98.8" y="17" fill="currentColor" font-size="13" text-anchor="start">y</text><text x="84.8" y="165.7" fill="currentColor" font-size="13" text-anchor="end">O</text><path d="M42.3 61.4 L46.0 70.3 L49.8 78.8 L53.6 87.0 L57.4 94.9 L61.2 102.5 L64.9 109.7 L68.7 116.7 L72.5 123.3 L76.3 129.6 L80.0 135.5 L83.8 141.1 L87.6 146.5 L91.4 151.5 L95.1 156.1 L98.9 160.5 L102.7 164.5 L106.5 168.2 L110.3 171.6 L114.0 174.6 L117.8 177.3 L121.6 179.8 L125.4 181.8 L129.1 183.6 L132.9 185.0 L136.7 186.2 L140.5 186.9 L144.3 187.4 L148.0 187.6 L151.8 187.4 L155.6 186.9 L159.4 186.1 L163.1 184.9 L166.9 183.5 L170.7 181.7 L174.5 179.6 L178.2 177.1 L182.0 174.4 L185.8 171.3 L189.6 167.9 L193.4 164.2 L197.1 160.1 L200.9 155.8 L204.7 151.1 L208.5 146.0 L212.2 140.7 L216.0 135.0 L219.8 129.1 L223.6 122.8 L227.3 116.1 L231.1 109.2 L234.9 101.9 L238.7 94.3 L242.5 86.4 L246.2 78.1 L250.0 69.6 L253.8 60.7 L257.6 51.5 L261.3 41.9 L265.1 32.1 L268.9 21.9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M262.0 150.7 L262.0 40.1" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><path d="M147.9 147.7 v6" stroke="currentColor" fill="none"/><text x="147.9" y="142.7" fill="currentColor" font-size="13" text-anchor="middle">1</text><path d="M205.0 147.7 v6" stroke="currentColor" fill="none"/><text x="212.0" y="165.7" fill="currentColor" font-size="13" text-anchor="middle">2</text><path d="M262.0 147.7 v6" stroke="currentColor" fill="none"/><text x="262.0" y="165.7" fill="currentColor" font-size="13" text-anchor="middle">3</text><path d="M87.8 40.1 h6" stroke="currentColor" fill="none"/><text x="83.8" y="44.1" fill="currentColor" font-size="13" text-anchor="end">3</text><path d="M87.8 187.6 h6" stroke="currentColor" fill="none"/><text x="83.8" y="191.6" fill="currentColor" font-size="13" text-anchor="end">−1</text><path d="M90.8 187.6 L147.9 187.6" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><text x="107.9" y="51.2" fill="currentColor" font-size="13" text-anchor="start">y = x² − 2x</text></svg>`,
      steps: [
        r`$S = \displaystyle\int_0^3 |x^2 - 2x|\,dx$.`,
        r`$x^2 - 2x = 0 \Leftrightarrow x = 0$ hoặc $x = 2$. Tách tại $x = 2$.`,
        r`Trên $[0; 2]$: $x^2 - 2x \le 0$ (đồ thị nằm dưới trục hoành). Trên $[2; 3]$: $x^2 - 2x \ge 0$.`,
        r`$\displaystyle\int_0^2 (2x - x^2)\,dx = \left(x^2 - \dfrac{x^3}{3}\right)\Big|_0^2 = 4 - \dfrac{8}{3} = \dfrac{4}{3}$.`,
        r`$\displaystyle\int_2^3 (x^2 - 2x)\,dx = \left(\dfrac{x^3}{3} - x^2\right)\Big|_2^3 = (9 - 9) - \left(\dfrac{8}{3} - 4\right) = \dfrac{4}{3}$.`,
        r`$S = \dfrac{4}{3} + \dfrac{4}{3} = \dfrac{8}{3}$.`,
      ],
    },
    { type: "heading", text: "Diện tích hình phẳng giới hạn bởi hai đồ thị" },
    {
      type: "key",
      title: "Diện tích giữa hai đồ thị",
      text: r`Cho $f(x)$, $g(x)$ liên tục trên $[a; b]$. Diện tích hình phẳng giới hạn bởi hai đồ thị $y = f(x)$, $y = g(x)$ và hai đường thẳng $x = a$, $x = b$ là $S = \displaystyle\int_a^b |f(x) - g(x)|\,dx$. Nếu đề không cho $x = a$, $x = b$ thì hai cận là hoành độ giao điểm của hai đồ thị (nghiệm của $f(x) = g(x)$).`,
    },
    {
      type: "example",
      q: r`Tính diện tích hình phẳng giới hạn bởi parabol $y = x^2$ và đường thẳng $y = x + 2$.`,
      figure: r`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><path d="M96.5 160.8 L98.6 159.2 L100.8 157.6 L102.9 156.0 L105.1 154.3 L107.2 152.7 L109.3 151.1 L111.5 149.5 L113.6 147.8 L115.8 146.2 L117.9 144.6 L120.0 143.0 L122.2 141.3 L124.3 139.7 L126.5 138.1 L128.6 136.5 L130.8 134.9 L132.9 133.2 L135.0 131.6 L137.2 130.0 L139.3 128.4 L141.5 126.7 L143.6 125.1 L145.7 123.5 L147.9 121.9 L150.0 120.2 L152.2 118.6 L154.3 117.0 L156.4 115.4 L158.6 113.8 L160.7 112.1 L162.9 110.5 L165.0 108.9 L167.1 107.3 L169.3 105.6 L171.4 104.0 L173.6 102.4 L175.7 100.8 L177.8 99.1 L180.0 97.5 L182.1 95.9 L184.3 94.3 L186.4 92.7 L188.5 91.0 L190.7 89.4 L192.8 87.8 L195.0 86.2 L197.1 84.5 L199.2 82.9 L201.4 81.3 L203.5 79.7 L205.7 78.0 L207.8 76.4 L210.0 74.8 L212.1 73.2 L214.2 71.6 L216.4 69.9 L218.5 68.3 L220.7 66.7 L222.8 65.1 L224.9 63.4 L224.9 63.4 L222.8 69.9 L220.7 76.1 L218.5 82.2 L216.4 88.1 L214.2 93.9 L212.1 99.5 L210.0 104.9 L207.8 110.2 L205.7 115.3 L203.5 120.2 L201.4 125.0 L199.2 129.7 L197.1 134.1 L195.0 138.4 L192.8 142.6 L190.7 146.5 L188.5 150.4 L186.4 154.0 L184.3 157.5 L182.1 160.8 L180.0 164.0 L177.8 167.0 L175.7 169.8 L173.6 172.5 L171.4 175.0 L169.3 177.4 L167.1 179.6 L165.0 181.6 L162.9 183.5 L160.7 185.2 L158.6 186.7 L156.4 188.1 L154.3 189.3 L152.2 190.4 L150.0 191.2 L147.9 192.0 L145.7 192.5 L143.6 193.0 L141.5 193.2 L139.3 193.3 L137.2 193.2 L135.0 193.0 L132.9 192.5 L130.8 192.0 L128.6 191.2 L126.5 190.4 L124.3 189.3 L122.2 188.1 L120.0 186.7 L117.9 185.2 L115.8 183.5 L113.6 181.6 L111.5 179.6 L109.3 177.4 L107.2 175.0 L105.1 172.5 L102.9 169.8 L100.8 167.0 L98.6 164.0 L96.5 160.8 Z" fill="currentColor" opacity="0.15" stroke="none"/><path d="M22 193.3 H310 M139.3 222 V10" stroke="currentColor" fill="none"/><path d="M304 189.3 L310 193.3 L304 197.3 M135.3 16 L139.3 10 L143.3 16" stroke="currentColor" fill="none"/><text x="308" y="209.3" fill="currentColor" font-size="13" text-anchor="end">x</text><text x="147.3" y="17" fill="currentColor" font-size="13" text-anchor="start">y</text><text x="133.3" y="208.3" fill="currentColor" font-size="13" text-anchor="end">O</text><path d="M41.7 24.5 L45.0 35.6 L48.2 46.3 L51.5 56.6 L54.7 66.5 L58.0 76.1 L61.2 85.3 L64.5 94.1 L67.7 102.5 L71.0 110.6 L74.2 118.3 L77.5 125.6 L80.7 132.5 L84.0 139.1 L87.3 145.3 L90.5 151.1 L93.8 156.5 L97.0 161.6 L100.3 166.3 L103.5 170.6 L106.8 174.5 L110.0 178.1 L113.3 181.3 L116.5 184.1 L119.8 186.5 L123.0 188.6 L126.3 190.3 L129.6 191.6 L132.8 192.5 L136.1 193.1 L139.3 193.3 L142.6 193.1 L145.8 192.5 L149.1 191.6 L152.3 190.3 L155.6 188.6 L158.8 186.5 L162.1 184.1 L165.3 181.3 L168.6 178.1 L171.8 174.5 L175.1 170.6 L178.4 166.3 L181.6 161.6 L184.9 156.5 L188.1 151.1 L191.4 145.3 L194.6 139.1 L197.9 132.5 L201.1 125.6 L204.4 118.3 L207.6 110.6 L210.9 102.5 L214.1 94.1 L217.4 85.3 L220.7 76.1 L223.9 66.5 L227.2 56.6 L230.4 46.3 L233.7 35.6 L236.9 24.5" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M32.3 209.5 L36.2 206.5 L40.1 203.6 L44.1 200.6 L48.0 197.6 L51.9 194.6 L55.8 191.7 L59.8 188.7 L63.7 185.7 L67.6 182.7 L71.5 179.8 L75.5 176.8 L79.4 173.8 L83.3 170.8 L87.2 167.9 L91.1 164.9 L95.1 161.9 L99.0 158.9 L102.9 156.0 L106.8 153.0 L110.8 150.0 L114.7 147.0 L118.6 144.0 L122.5 141.1 L126.5 138.1 L130.4 135.1 L134.3 132.1 L138.2 129.2 L142.2 126.2 L146.1 123.2 L150.0 120.2 L153.9 117.3 L157.9 114.3 L161.8 111.3 L165.7 108.3 L169.6 105.4 L173.6 102.4 L177.5 99.4 L181.4 96.4 L185.3 93.5 L189.3 90.5 L193.2 87.5 L197.1 84.5 L201.0 81.6 L205.0 78.6 L208.9 75.6 L212.8 72.6 L216.7 69.7 L220.7 66.7 L224.6 63.7 L228.5 60.7 L232.4 57.8 L236.4 54.8 L240.3 51.8 L244.2 48.8 L248.1 45.9 L252.1 42.9 L256.0 39.9 L259.9 36.9 L263.8 34.0 L267.8 31.0" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M96.5 193.3 L96.5 160.8" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><path d="M224.9 193.3 L224.9 63.4" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><path d="M96.5 190.3 v6" stroke="currentColor" fill="none"/><text x="96.5" y="208.3" fill="currentColor" font-size="13" text-anchor="middle">−1</text><path d="M224.9 190.3 v6" stroke="currentColor" fill="none"/><text x="224.9" y="208.3" fill="currentColor" font-size="13" text-anchor="middle">2</text><path d="M136.3 128.4 h6" stroke="currentColor" fill="none"/><text x="132.3" y="132.4" fill="currentColor" font-size="13" text-anchor="end"></text><text x="134.2" y="117.0" fill="currentColor" font-size="13" text-anchor="end">2</text><path d="M139.3 63.4 L224.9 63.4" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><path d="M136.3 63.4 h6" stroke="currentColor" fill="none"/><text x="132.3" y="67.4" fill="currentColor" font-size="13" text-anchor="end">4</text><text x="64.4" y="40.7" fill="currentColor" font-size="13" text-anchor="start">y = x²</text><text x="233.5" y="89.4" fill="currentColor" font-size="13" text-anchor="start">y = x + 2</text></svg>`,
      steps: [
        r`Hoành độ giao điểm: $x^2 = x + 2 \Leftrightarrow x^2 - x - 2 = 0 \Leftrightarrow x = -1$ hoặc $x = 2$.`,
        r`$S = \displaystyle\int_{-1}^2 |x^2 - (x + 2)|\,dx$.`,
        r`Trên $[-1; 2]$: $x^2 - x - 2 \le 0$, tức là đường thẳng nằm trên parabol. Vậy $S = \displaystyle\int_{-1}^2 (x + 2 - x^2)\,dx$.`,
        r`Một nguyên hàm: $F(x) = \dfrac{x^2}{2} + 2x - \dfrac{x^3}{3}$. Ta có $F(2) = 2 + 4 - \dfrac{8}{3} = \dfrac{10}{3}$ và $F(-1) = \dfrac{1}{2} - 2 + \dfrac{1}{3} = -\dfrac{7}{6}$.`,
        r`$S = \dfrac{10}{3} - \left(-\dfrac{7}{6}\right) = \dfrac{9}{2}$.`,
      ],
    },
    { type: "heading", text: "Thể tích vật thể theo thiết diện" },
    {
      type: "key",
      title: "Thể tích vật thể",
      text: r`Một vật thể nằm giữa hai mặt phẳng vuông góc với trục $Ox$ tại $x = a$ và $x = b$ ($a < b$). Mặt phẳng vuông góc với $Ox$ tại điểm có hoành độ $x$ ($a \le x \le b$) cắt vật thể theo một thiết diện có diện tích $S(x)$, với $S(x)$ liên tục trên $[a; b]$. Khi đó thể tích vật thể là $V = \displaystyle\int_a^b S(x)\,dx$.`,
    },
    {
      type: "example",
      q: r`Một vật thể nằm giữa hai mặt phẳng $x = 0$ và $x = 2$. Mặt phẳng vuông góc với $Ox$ tại điểm có hoành độ $x$ ($0 \le x \le 2$) cắt vật thể theo một hình vuông cạnh $x + 1$. Tính thể tích vật thể.`,
      steps: [
        r`Diện tích thiết diện: $S(x) = (x + 1)^2 = x^2 + 2x + 1$.`,
        r`$V = \displaystyle\int_0^2 (x^2 + 2x + 1)\,dx = \left(\dfrac{x^3}{3} + x^2 + x\right)\Big|_0^2$.`,
        r`$= \dfrac{8}{3} + 4 + 2 = \dfrac{26}{3}$.`,
        r`Vậy $V = \dfrac{26}{3}$.`,
      ],
    },
    { type: "heading", text: "Thể tích khối tròn xoay" },
    {
      type: "text",
      text: r`Quay hình phẳng giới hạn bởi đồ thị $y = f(x)$, trục hoành và hai đường thẳng $x = a$, $x = b$ quanh trục $Ox$, ta được một khối tròn xoay. Thiết diện vuông góc với $Ox$ tại $x$ là hình tròn bán kính $|f(x)|$, có diện tích $S(x) = \pi f^2(x)$. Thay vào công thức thể tích ở trên, ta được công thức sau.`,
    },
    {
      type: "key",
      title: "Khối tròn xoay quanh trục Ox",
      text: r`$V = \pi\displaystyle\int_a^b f^2(x)\,dx$.`,
    },
    {
      type: "example",
      q: r`Cho hình phẳng giới hạn bởi đồ thị hàm số $y = \sqrt{x}$, trục hoành và đường thẳng $x = 4$. Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$.`,
      figure: r`<svg viewBox="0 0 330 230" xmlns="http://www.w3.org/2000/svg"><path d="M62.3 117.1 L65.5 108.3 L68.8 104.6 L72.1 101.8 L75.3 99.5 L78.6 97.4 L81.9 95.5 L85.1 93.8 L88.4 92.2 L91.7 90.7 L94.9 89.2 L98.2 87.9 L101.4 86.6 L104.7 85.3 L108.0 84.1 L111.2 82.9 L114.5 81.8 L117.8 80.7 L121.0 79.7 L124.3 78.7 L127.6 77.7 L130.8 76.7 L134.1 75.7 L137.4 74.8 L140.6 73.9 L143.9 73.0 L147.1 72.1 L150.4 71.3 L153.7 70.4 L156.9 69.6 L160.2 68.8 L163.5 68.0 L166.7 67.2 L170.0 66.4 L173.3 65.7 L176.5 64.9 L179.8 64.2 L183.1 63.4 L186.3 62.7 L189.6 62.0 L192.9 61.3 L196.1 60.6 L199.4 59.9 L202.6 59.3 L205.9 58.6 L209.2 57.9 L212.4 57.3 L215.7 56.6 L219.0 56.0 L222.2 55.3 L225.5 54.7 L228.8 54.1 L232.0 53.5 L235.3 52.9 L238.6 52.3 L241.8 51.7 L245.1 51.1 L248.3 50.5 L251.6 49.9 L254.9 49.3 L258.1 48.8 L258.1 117.1 L254.9 117.1 L251.6 117.1 L248.3 117.1 L245.1 117.1 L241.8 117.1 L238.6 117.1 L235.3 117.1 L232.0 117.1 L228.8 117.1 L225.5 117.1 L222.2 117.1 L219.0 117.1 L215.7 117.1 L212.4 117.1 L209.2 117.1 L205.9 117.1 L202.6 117.1 L199.4 117.1 L196.1 117.1 L192.9 117.1 L189.6 117.1 L186.3 117.1 L183.1 117.1 L179.8 117.1 L176.5 117.1 L173.3 117.1 L170.0 117.1 L166.7 117.1 L163.5 117.1 L160.2 117.1 L156.9 117.1 L153.7 117.1 L150.4 117.1 L147.1 117.1 L143.9 117.1 L140.6 117.1 L137.4 117.1 L134.1 117.1 L130.8 117.1 L127.6 117.1 L124.3 117.1 L121.0 117.1 L117.8 117.1 L114.5 117.1 L111.2 117.1 L108.0 117.1 L104.7 117.1 L101.4 117.1 L98.2 117.1 L94.9 117.1 L91.7 117.1 L88.4 117.1 L85.1 117.1 L81.9 117.1 L78.6 117.1 L75.3 117.1 L72.1 117.1 L68.8 117.1 L65.5 117.1 L62.3 117.1 Z" fill="currentColor" opacity="0.15" stroke="none"/><path d="M22 117.1 H320 M62.3 212 V10" stroke="currentColor" fill="none"/><path d="M314 113.1 L320 117.1 L314 121.1 M58.3 16 L62.3 10 L66.3 16" stroke="currentColor" fill="none"/><text x="318" y="133.1" fill="currentColor" font-size="13" text-anchor="end">x</text><text x="70.3" y="17" fill="currentColor" font-size="13" text-anchor="start">y</text><text x="56.3" y="132.1" fill="currentColor" font-size="13" text-anchor="end">O</text><path d="M62.3 117.1 L66.1 107.6 L69.9 103.6 L73.8 100.6 L77.6 98.0 L81.5 95.7 L85.3 93.7 L89.1 91.8 L93.0 90.1 L96.8 88.4 L100.6 86.9 L104.5 85.4 L108.3 84.0 L112.1 82.6 L116.0 81.3 L119.8 80.1 L123.6 78.9 L127.5 77.7 L131.3 76.5 L135.2 75.4 L139.0 74.3 L142.8 73.3 L146.7 72.3 L150.5 71.2 L154.3 70.3 L158.2 69.3 L162.0 68.3 L165.8 67.4 L169.7 66.5 L173.5 65.6 L177.3 64.7 L181.2 63.9 L185.0 63.0 L188.9 62.2 L192.7 61.3 L196.5 60.5 L200.4 59.7 L204.2 58.9 L208.0 58.2 L211.9 57.4 L215.7 56.6 L219.5 55.9 L223.4 55.1 L227.2 54.4 L231.0 53.7 L234.9 53.0 L238.7 52.2 L242.6 51.5 L246.4 50.8 L250.2 50.2 L254.1 49.5 L257.9 48.8 L261.7 48.1 L265.6 47.5 L269.4 46.8 L273.2 46.2 L277.1 45.5 L280.9 44.9 L284.7 44.3 L288.6 43.6 L292.4 43.0" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M62.3 117.1 L65.5 126.0 L68.8 129.6 L72.1 132.4 L75.3 134.8 L78.6 136.9 L81.9 138.7 L85.1 140.5 L88.4 142.1 L91.7 143.6 L94.9 145.0 L98.2 146.4 L101.4 147.7 L104.7 148.9 L108.0 150.2 L111.2 151.3 L114.5 152.4 L117.8 153.5 L121.0 154.6 L124.3 155.6 L127.6 156.6 L130.8 157.6 L134.1 158.5 L137.4 159.5 L140.6 160.4 L143.9 161.3 L147.1 162.1 L150.4 163.0 L153.7 163.8 L156.9 164.7 L160.2 165.5 L163.5 166.3 L166.7 167.1 L170.0 167.8 L173.3 168.6 L176.5 169.3 L179.8 170.1 L183.1 170.8 L186.3 171.5 L189.6 172.2 L192.9 172.9 L196.1 173.6 L199.4 174.3 L202.6 175.0 L205.9 175.7 L209.2 176.3 L212.4 177.0 L215.7 177.6 L219.0 178.3 L222.2 178.9 L225.5 179.5 L228.8 180.2 L232.0 180.8 L235.3 181.4 L238.6 182.0 L241.8 182.6 L245.1 183.2 L248.3 183.8 L251.6 184.3 L254.9 184.9 L258.1 185.5" stroke="currentColor" stroke-width="1.2" fill="none" stroke-dasharray="4 3"/><ellipse cx="258.1" cy="117.1" rx="13" ry="68.3" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><path d="M258.1 114.1 v6" stroke="currentColor" fill="none"/><text x="280.1" y="132.1" fill="currentColor" font-size="13" text-anchor="middle">4</text><path d="M59.3 48.8 h6" stroke="currentColor" fill="none"/><text x="55.3" y="52.8" fill="currentColor" font-size="13" text-anchor="end">2</text><path d="M62.3 48.8 L258.1 48.8" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><text x="81.9" y="68.6" fill="currentColor" font-size="13" text-anchor="start">y = √x</text></svg>`,
      steps: [
        r`Đồ thị $y = \sqrt{x}$ cắt trục hoành tại $x = 0$, nên hai cận là $0$ và $4$.`,
        r`$V = \pi\displaystyle\int_0^4 (\sqrt{x})^2\,dx = \pi\displaystyle\int_0^4 x\,dx$.`,
        r`$\displaystyle\int_0^4 x\,dx = \dfrac{x^2}{2}\Big|_0^4 = 8$.`,
        r`Vậy $V = 8\pi$.`,
      ],
    },
    {
      type: "key",
      title: "Lỗi hay gặp",
      text: r`Tính diện tích mà quên dấu giá trị tuyệt đối, nên phần dưới trục hoành bị trừ đi. Tính thể tích khối tròn xoay mà quên $\pi$ hoặc quên bình phương. Bình phương sai chỗ: phải bình phương $f(x)$ rồi mới lấy tích phân, không phải lấy tích phân rồi mới bình phương.`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = 3x^2$, trục hoành và hai đường thẳng $x = 1$, $x = 2$ bằng`,
      options: [r`$7$`, r`$9$`, r`$21$`, r`$3$`],
      answer: 0,
      steps: [
        r`Trên $[1; 2]$: $3x^2 > 0$ nên $S = \displaystyle\int_1^2 3x^2\,dx$.`,
        r`$\displaystyle\int_1^2 3x^2\,dx = x^3\Big|_1^2 = 8 - 1$.`,
        r`Vậy $S = 7$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Cho hình phẳng giới hạn bởi parabol $y = 2x - x^2$ và trục hoành. Thể tích khối tròn xoay tạo thành khi quay hình phẳng đó quanh trục $Ox$ bằng`,
      options: [r`$\dfrac{16}{15}$`, r`$\dfrac{4\pi}{3}$`, r`$\dfrac{16\pi}{15}$`, r`$\dfrac{8\pi}{15}$`],
      answer: 2,
      steps: [
        r`$2x - x^2 = 0 \Leftrightarrow x = 0$ hoặc $x = 2$. Hai cận là $0$ và $2$.`,
        r`$V = \pi\displaystyle\int_0^2 (2x - x^2)^2\,dx = \pi\displaystyle\int_0^2 (4x^2 - 4x^3 + x^4)\,dx$.`,
        r`$\displaystyle\int_0^2 (4x^2 - 4x^3 + x^4)\,dx = \left(\dfrac{4x^3}{3} - x^4 + \dfrac{x^5}{5}\right)\Big|_0^2 = \dfrac{32}{3} - 16 + \dfrac{32}{5}$.`,
        r`$= \dfrac{160 - 240 + 96}{15} = \dfrac{16}{15}$.`,
        r`Vậy $V = \dfrac{16\pi}{15}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hình phẳng $(H)$ giới hạn bởi parabol $y = x^2 - 4x$ và trục hoành.`,
      statements: [
        {
          text: r`Parabol cắt trục hoành tại hai điểm có hoành độ $x = 0$ và $x = 4$.`,
          answer: true,
          explain: r`$x^2 - 4x = 0 \Leftrightarrow x(x - 4) = 0 \Leftrightarrow x = 0$ hoặc $x = 4$.`,
        },
        {
          text: r`Diện tích của $(H)$ bằng $\displaystyle\int_0^4 (x^2 - 4x)\,dx$.`,
          answer: false,
          explain: r`Trên $[0; 4]$ có $x^2 - 4x \le 0$ nên tích phân này âm. Diện tích là $\displaystyle\int_0^4 |x^2 - 4x|\,dx = \displaystyle\int_0^4 (4x - x^2)\,dx$.`,
        },
        {
          text: r`Diện tích của $(H)$ bằng $\dfrac{32}{3}$.`,
          answer: true,
          steps: [
            r`$S = \displaystyle\int_0^4 (4x - x^2)\,dx = \left(2x^2 - \dfrac{x^3}{3}\right)\Big|_0^4$.`,
            r`$= 32 - \dfrac{64}{3}$.`,
            r`$= \dfrac{32}{3}$.`,
          ],
        },
        {
          text: r`Quay $(H)$ quanh trục $Ox$ được khối tròn xoay có thể tích $\dfrac{512\pi}{15}$.`,
          answer: true,
          steps: [
            r`$V = \pi\displaystyle\int_0^4 (x^2 - 4x)^2\,dx = \pi\displaystyle\int_0^4 (x^4 - 8x^3 + 16x^2)\,dx$.`,
            r`$\displaystyle\int_0^4 (x^4 - 8x^3 + 16x^2)\,dx = \left(\dfrac{x^5}{5} - 2x^4 + \dfrac{16x^3}{3}\right)\Big|_0^4 = \dfrac{1024}{5} - 512 + \dfrac{1024}{3}$.`,
            r`$= \dfrac{3072 - 7680 + 5120}{15} = \dfrac{512}{15}$.`,
            r`Vậy $V = \dfrac{512\pi}{15}$.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Tính diện tích hình phẳng giới hạn bởi hai đồ thị $y = x^3 - x$ và $y = 3x$.`,
      answer: "8",
      steps: [
        r`Hoành độ giao điểm: $x^3 - x = 3x \Leftrightarrow x^3 - 4x = 0 \Leftrightarrow x = -2$, $x = 0$ hoặc $x = 2$.`,
        r`$S = \displaystyle\int_{-2}^2 |x^3 - 4x|\,dx$. Tách tại $x = 0$.`,
        r`Trên $[-2; 0]$: $x^3 - 4x \ge 0$. Trên $[0; 2]$: $x^3 - 4x \le 0$.`,
        r`$\displaystyle\int_{-2}^0 (x^3 - 4x)\,dx = \left(\dfrac{x^4}{4} - 2x^2\right)\Big|_{-2}^0 = 0 - (4 - 8) = 4$.`,
        r`$\displaystyle\int_0^2 (4x - x^3)\,dx = \left(2x^2 - \dfrac{x^4}{4}\right)\Big|_0^2 = 8 - 4 = 4$.`,
        r`$S = 4 + 4 = 8$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một chậu cây cao $4$ dm. Mặt phẳng nằm ngang ở độ cao $x$ (dm) tính từ đáy chậu ($0 \le x \le 4$) cắt lòng chậu theo một hình tròn bán kính $1 + \dfrac{\sqrt{x}}{2}$ (dm). Chậu chứa được tối đa bao nhiêu lít đất (làm tròn kết quả đến hàng phần mười, biết $1\ \text{dm}^3 = 1$ lít)?`,
      answer: "35,6",
      steps: [
        r`Diện tích thiết diện ở độ cao $x$: $S(x) = \pi\left(1 + \dfrac{\sqrt{x}}{2}\right)^2 = \pi\left(1 + \sqrt{x} + \dfrac{x}{4}\right)$.`,
        r`$V = \displaystyle\int_0^4 S(x)\,dx = \pi\displaystyle\int_0^4 \left(1 + x^{\frac{1}{2}} + \dfrac{x}{4}\right) dx$.`,
        r`Một nguyên hàm: $F(x) = x + \dfrac{2}{3}x\sqrt{x} + \dfrac{x^2}{8}$.`,
        r`$F(4) - F(0) = 4 + \dfrac{16}{3} + 2 = \dfrac{34}{3}$.`,
        r`$V = \dfrac{34\pi}{3} \approx 35{,}6\ \text{dm}^3$, tức là khoảng $35{,}6$ lít.`,
      ],
    },
  ],
};

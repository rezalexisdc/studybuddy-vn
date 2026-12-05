// Toán 12, chương 1: Đường tiệm cận của đồ thị hàm số (đứng, ngang, xiên).
const r = String.raw;

// Đồ thị y = (2x − 1)/(x + 1) với hai đường tiệm cận (đường cong tính từ hàm số).
const graphHyperbola = `<svg viewBox="0 0 312 312" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1" opacity="0.15"><line x1="0" y1="0" x2="0" y2="312"/><line x1="26" y1="0" x2="26" y2="312"/><line x1="52" y1="0" x2="52" y2="312"/><line x1="78" y1="0" x2="78" y2="312"/><line x1="104" y1="0" x2="104" y2="312"/><line x1="130" y1="0" x2="130" y2="312"/><line x1="156" y1="0" x2="156" y2="312"/><line x1="182" y1="0" x2="182" y2="312"/><line x1="208" y1="0" x2="208" y2="312"/><line x1="234" y1="0" x2="234" y2="312"/><line x1="260" y1="0" x2="260" y2="312"/><line x1="286" y1="0" x2="286" y2="312"/><line x1="312" y1="0" x2="312" y2="312"/><line x1="0" y1="312" x2="312" y2="312"/><line x1="0" y1="286" x2="312" y2="286"/><line x1="0" y1="260" x2="312" y2="260"/><line x1="0" y1="234" x2="312" y2="234"/><line x1="0" y1="208" x2="312" y2="208"/><line x1="0" y1="182" x2="312" y2="182"/><line x1="0" y1="156" x2="312" y2="156"/><line x1="0" y1="130" x2="312" y2="130"/><line x1="0" y1="104" x2="312" y2="104"/><line x1="0" y1="78" x2="312" y2="78"/><line x1="0" y1="52" x2="312" y2="52"/><line x1="0" y1="26" x2="312" y2="26"/><line x1="0" y1="0" x2="312" y2="0"/></g><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="208" x2="311" y2="208"/><polyline points="305.6,205.4 311,208 305.6,210.6"/><line x1="182" y1="312" x2="182" y2="1"/><polyline points="179.4,6.4 182,1 184.6,6.4"/><line x1="208" y1="205" x2="208" y2="211"/><line x1="179" y1="182" x2="185" y2="182"/></g><g stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="5 4"><line x1="156" y1="0" x2="156" y2="312"/><line x1="0" y1="156" x2="312" y2="156"/></g><g stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><path d="M0 143L1.4 142.9L2.8 142.8L4.3 142.6L5.7 142.5L7.1 142.4L8.5 142.2L9.9 142.1L11.3 142L12.8 141.8L14.2 141.7L15.6 141.6L17 141.4L18.4 141.3L19.9 141.1L21.3 140.9L22.7 140.8L24.1 140.6L25.5 140.5L26.9 140.3L28.4 140.1L29.8 139.9L31.2 139.8L32.6 139.6L34 139.4L35.5 139.2L36.9 139L38.3 138.8L39.7 138.6L41.1 138.3L42.5 138.1L44 137.9L45.4 137.7L46.8 137.4L48.2 137.2L49.6 136.9L51.1 136.7L52.5 136.4L53.9 136.1L55.3 135.9L56.7 135.6L58.1 135.3L59.6 135L61 134.7L62.4 134.3L63.8 134L65.2 133.7L66.7 133.3L68.1 132.9L69.5 132.6L70.9 132.2L72.3 131.8L73.7 131.3L75.2 130.9L76.6 130.5L78 130L79.4 129.5L80.8 129L82.3 128.5L83.7 128L85.1 127.4L86.5 126.8L87.9 126.2L89.3 125.6L90.8 124.9L92.2 124.2L93.6 123.5L95 122.7L96.4 122L97.9 121.1L99.3 120.2L100.7 119.3L102.1 118.4L103.5 117.4L104.9 116.3L106.4 115.1L107.8 113.9L109.2 112.7L110.6 111.3L112 109.9L113.5 108.3L114.9 106.7L116.3 104.9L117.7 103L119.1 101L120.5 98.8L122 96.4L123.4 93.8L124.8 91L126.2 87.9L127.6 84.5L129.1 80.7L130.5 76.6L131.9 71.9L133.3 66.6L134.7 60.7L136.1 53.9L137.6 46L139 36.8L140.4 26L141.8 13"/><path d="M170.2 299L171.6 286L173 275.2L174.4 266L175.9 258.1L177.3 251.3L178.7 245.4L180.1 240.1L181.5 235.4L182.9 231.3L184.4 227.5L185.8 224.1L187.2 221L188.6 218.2L190 215.6L191.5 213.2L192.9 211L194.3 209L195.7 207.1L197.1 205.3L198.5 203.7L200 202.1L201.4 200.7L202.8 199.3L204.2 198.1L205.6 196.9L207.1 195.7L208.5 194.6L209.9 193.6L211.3 192.7L212.7 191.8L214.1 190.9L215.6 190L217 189.3L218.4 188.5L219.8 187.8L221.2 187.1L222.7 186.4L224.1 185.8L225.5 185.2L226.9 184.6L228.3 184L229.7 183.5L231.2 183L232.6 182.5L234 182L235.4 181.5L236.8 181.1L238.3 180.7L239.7 180.2L241.1 179.8L242.5 179.4L243.9 179.1L245.3 178.7L246.8 178.3L248.2 178L249.6 177.7L251 177.3L252.4 177L253.9 176.7L255.3 176.4L256.7 176.1L258.1 175.9L259.5 175.6L260.9 175.3L262.4 175.1L263.8 174.8L265.2 174.6L266.6 174.3L268 174.1L269.5 173.9L270.9 173.7L272.3 173.4L273.7 173.2L275.1 173L276.5 172.8L278 172.6L279.4 172.4L280.8 172.2L282.2 172.1L283.6 171.9L285.1 171.7L286.5 171.5L287.9 171.4L289.3 171.2L290.7 171.1L292.1 170.9L293.6 170.7L295 170.6L296.4 170.4L297.8 170.3L299.2 170.2L300.7 170L302.1 169.9L303.5 169.8L304.9 169.6L306.3 169.5L307.7 169.4L309.2 169.2L310.6 169.1L312 169"/></g><g fill="currentColor"></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="304" y="224">x</text><text x="172" y="12">y</text><text x="173" y="223">O</text><text x="208" y="224">1</text><text x="171" y="186">1</text><text x="275.6" y="144.3">y = 2</text><text x="122.2" y="293.8">x = −1</text></g></svg>`;
// Đồ thị y = (x² − 3x + 4)/(x − 1) với tiệm cận đứng và tiệm cận xiên.
const graphOblique = `<svg viewBox="0 0 264 360" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1" opacity="0.15"><line x1="12" y1="0" x2="12" y2="360"/><line x1="36" y1="0" x2="36" y2="360"/><line x1="60" y1="0" x2="60" y2="360"/><line x1="84" y1="0" x2="84" y2="360"/><line x1="108" y1="0" x2="108" y2="360"/><line x1="132" y1="0" x2="132" y2="360"/><line x1="156" y1="0" x2="156" y2="360"/><line x1="180" y1="0" x2="180" y2="360"/><line x1="204" y1="0" x2="204" y2="360"/><line x1="228" y1="0" x2="228" y2="360"/><line x1="252" y1="0" x2="252" y2="360"/><line x1="0" y1="360" x2="264" y2="360"/><line x1="0" y1="336" x2="264" y2="336"/><line x1="0" y1="312" x2="264" y2="312"/><line x1="0" y1="288" x2="264" y2="288"/><line x1="0" y1="264" x2="264" y2="264"/><line x1="0" y1="240" x2="264" y2="240"/><line x1="0" y1="216" x2="264" y2="216"/><line x1="0" y1="192" x2="264" y2="192"/><line x1="0" y1="168" x2="264" y2="168"/><line x1="0" y1="144" x2="264" y2="144"/><line x1="0" y1="120" x2="264" y2="120"/><line x1="0" y1="96" x2="264" y2="96"/><line x1="0" y1="72" x2="264" y2="72"/><line x1="0" y1="48" x2="264" y2="48"/><line x1="0" y1="24" x2="264" y2="24"/><line x1="0" y1="0" x2="264" y2="0"/></g><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="168" x2="263" y2="168"/><polyline points="257.6,165.4 263,168 257.6,170.6"/><line x1="108" y1="360" x2="108" y2="1"/><polyline points="105.4,6.4 108,1 110.6,6.4"/><line x1="60" y1="165" x2="60" y2="171"/><line x1="180" y1="165" x2="180" y2="171"/><line x1="105" y1="120" x2="111" y2="120"/></g><g stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="5 4"><line x1="132" y1="0" x2="132" y2="360"/><line x1="0" y1="324" x2="264" y2="60"/></g><g stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><path d="M0 332.7L1.2 331.6L2.4 330.5L3.6 329.4L4.8 328.3L6 327.1L7.2 326L8.4 324.9L9.6 323.8L10.8 322.7L12 321.6L13.2 320.5L14.4 319.4L15.6 318.3L16.8 317.2L18 316.1L19.2 315L20.4 313.9L21.6 312.8L22.8 311.7L24 310.7L25.2 309.6L26.4 308.5L27.6 307.4L28.8 306.4L30 305.3L31.2 304.2L32.4 303.2L33.6 302.1L34.8 301.1L36 300L37.2 299L38.4 297.9L39.6 296.9L40.8 295.8L42 294.8L43.2 293.8L44.4 292.8L45.6 291.7L46.8 290.7L48 289.7L49.2 288.7L50.4 287.7L51.6 286.7L52.8 285.7L54 284.8L55.2 283.8L56.4 282.8L57.6 281.9L58.8 280.9L60 280L61.2 279.1L62.4 278.2L63.6 277.2L64.8 276.3L66 275.5L67.2 274.6L68.4 273.7L69.6 272.9L70.8 272L72 271.2L73.2 270.4L74.4 269.6L75.6 268.8L76.8 268.1L78 267.3L79.2 266.6L80.4 265.9L81.6 265.3L82.8 264.6L84 264L85.2 263.4L86.4 262.9L87.6 262.3L88.8 261.9L90 261.4L91.2 261L92.4 260.7L93.6 260.4L94.8 260.2L96 260L97.2 259.9L98.4 259.9L99.6 260L100.8 260.1L102 260.4L103.2 260.8L104.4 261.3L105.6 262L106.8 262.9L108 264L109.2 265.3L110.4 266.9L111.6 268.9L112.8 271.2L114 274L115.2 277.4L116.4 281.4L117.6 286.4L118.8 292.5L120 300L121.2 309.5L122.4 321.6L123.6 337.5L124.8 359.2"/><path d="M139.2 24.8L140.4 46.5L141.6 62.4L142.8 74.5L144 84L145.2 91.5L146.4 97.6L147.6 102.6L148.8 106.6L150 110L151.2 112.8L152.4 115.1L153.6 117.1L154.8 118.7L156 120L157.2 121.1L158.4 122L159.6 122.7L160.8 123.2L162 123.6L163.2 123.9L164.4 124L165.6 124.1L166.8 124.1L168 124L169.2 123.8L170.4 123.6L171.6 123.3L172.8 123L174 122.6L175.2 122.1L176.4 121.7L177.6 121.1L178.8 120.6L180 120L181.2 119.4L182.4 118.7L183.6 118.1L184.8 117.4L186 116.7L187.2 115.9L188.4 115.2L189.6 114.4L190.8 113.6L192 112.8L193.2 112L194.4 111.1L195.6 110.3L196.8 109.4L198 108.5L199.2 107.7L200.4 106.8L201.6 105.8L202.8 104.9L204 104L205.2 103.1L206.4 102.1L207.6 101.2L208.8 100.2L210 99.2L211.2 98.3L212.4 97.3L213.6 96.3L214.8 95.3L216 94.3L217.2 93.3L218.4 92.3L219.6 91.2L220.8 90.2L222 89.2L223.2 88.2L224.4 87.1L225.6 86.1L226.8 85L228 84L229.2 82.9L230.4 81.9L231.6 80.8L232.8 79.8L234 78.7L235.2 77.6L236.4 76.6L237.6 75.5L238.8 74.4L240 73.3L241.2 72.3L242.4 71.2L243.6 70.1L244.8 69L246 67.9L247.2 66.8L248.4 65.7L249.6 64.6L250.8 63.5L252 62.4L253.2 61.3L254.4 60.2L255.6 59.1L256.8 58L258 56.9L259.2 55.7L260.4 54.6L261.6 53.5L262.8 52.4L264 51.3"/></g><g fill="currentColor"></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="256" y="184">x</text><text x="98" y="12">y</text><text x="99" y="183">O</text><text x="60" y="184">−2</text><text x="180" y="184">3</text><text x="97" y="124">2</text><text x="228" y="153.6">y = x − 2</text><text x="163.2" y="343.2">x = 1</text></g></svg>`;
// Bảng biến thiên cho câu luyện tập 4.
const bbtPractice = `<svg viewBox="0 0 340 152" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1"><line x1="0" y1="30" x2="340" y2="30"/><line x1="0" y1="60" x2="340" y2="60"/><line x1="52" y1="0" x2="52" y2="152"/><line x1="156" y1="30" x2="156" y2="152"/><line x1="160" y1="30" x2="160" y2="152"/></g><g stroke="currentColor" fill="none" stroke-width="1.3"><line x1="93" y1="91.8" x2="126" y2="122.2"/><polyline points="123.8,116.6 126,122.2 120.3,120.5"/><line x1="190" y1="91.8" x2="223" y2="122.2"/><polyline points="220.8,116.6 223,122.2 217.3,120.5"/><line x1="253" y1="128.4" x2="303" y2="103"/><polyline points="297,103.1 303,103 299.4,107.8"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="26" y="20">x</text><text x="26" y="50">f′(x)</text><text x="26" y="110">f(x)</text><text x="78" y="20">−∞</text><text x="78" y="82">3</text><text x="158" y="20">−1</text><text x="141" y="140">−∞</text><text x="175" y="82">+∞</text><text x="238" y="20">2</text><text x="238" y="50">0</text><text x="238" y="140">1</text><text x="318" y="20">+∞</text><text x="318" y="99.4">5</text><text x="118" y="50">−</text><text x="198" y="50">−</text><text x="278" y="50">+</text></g></svg>`;

export default {
  title: "Đường tiệm cận của đồ thị hàm số",
  goals: [
    r`Hiểu tiệm cận ngang, tiệm cận đứng, tiệm cận xiên của đồ thị hàm số qua giới hạn.`,
    r`Tìm được các đường tiệm cận của đồ thị hàm phân thức thường gặp.`,
    r`Đọc được tiệm cận từ bảng biến thiên và hiểu ý nghĩa của tiệm cận trong bài toán thực tế.`,
  ],
  blocks: [
    { type: "heading", text: "Tiệm cận là gì?" },
    {
      type: "text",
      text: r`Có những đồ thị càng kéo ra xa thì càng áp sát một đường thẳng, nhưng không nhập hẳn vào nó. Đường thẳng đó gọi là đường tiệm cận của đồ thị. Muốn tìm tiệm cận, ta tính giới hạn của hàm số khi $x \to \pm\infty$ và khi $x$ tiến đến điểm mà hàm số không xác định.`,
    },
    {
      type: "key",
      title: "Tiệm cận ngang",
      text: r`Đường thẳng $y = y_0$ là tiệm cận ngang của đồ thị hàm số $y = f(x)$ nếu $\lim\limits_{x \to +\infty} f(x) = y_0$ hoặc $\lim\limits_{x \to -\infty} f(x) = y_0$. Chỉ cần một trong hai giới hạn. Nếu hai giới hạn là hai số khác nhau thì đồ thị có hai tiệm cận ngang.`,
    },
    {
      type: "key",
      title: "Tiệm cận đứng",
      text: r`Đường thẳng $x = x_0$ là tiệm cận đứng của đồ thị hàm số $y = f(x)$ nếu có ít nhất một trong các giới hạn $\lim\limits_{x \to x_0^+} f(x)$, $\lim\limits_{x \to x_0^-} f(x)$ bằng $+\infty$ hoặc $-\infty$.`,
    },
    {
      type: "example",
      q: r`Tìm tiệm cận ngang và tiệm cận đứng của đồ thị hàm số $y = \dfrac{2x - 1}{x + 1}$.`,
      steps: [
        r`Tập xác định: $\mathbb{R} \setminus \{-1\}$.`,
        r`Chia cả tử và mẫu cho $x$: $y = \dfrac{2 - \dfrac{1}{x}}{1 + \dfrac{1}{x}}$. Khi $x \to \pm\infty$ thì $\dfrac{1}{x} \to 0$ nên $\lim\limits_{x \to \pm\infty} y = 2$.`,
        r`Vậy $y = 2$ là tiệm cận ngang.`,
        r`Khi $x \to -1^+$: tử tiến đến $-3 < 0$, mẫu tiến đến $0$ và mẫu dương, nên $\lim\limits_{x \to -1^+} y = -\infty$.`,
        { text: r`Vậy $x = -1$ là tiệm cận đứng. Đồ thị có hai đường tiệm cận: $y = 2$ và $x = -1$.`, figure: graphHyperbola },
      ],
    },
    {
      type: "key",
      title: "Nhớ nhanh cho hàm bậc nhất trên bậc nhất",
      text: r`Đồ thị hàm số $y = \dfrac{ax + b}{cx + d}$ (với $c \ne 0$, $ad - bc \ne 0$) có tiệm cận đứng $x = -\dfrac{d}{c}$ (nghiệm của mẫu) và tiệm cận ngang $y = \dfrac{a}{c}$ (tỉ số hai hệ số của $x$).`,
    },
    { type: "heading", text: "Tiệm cận xiên" },
    {
      type: "key",
      title: "Tiệm cận xiên",
      text: r`Đường thẳng $y = ax + b$ ($a \ne 0$) là tiệm cận xiên của đồ thị hàm số $y = f(x)$ nếu $\lim\limits_{x \to +\infty} \left[f(x) - (ax + b)\right] = 0$ hoặc $\lim\limits_{x \to -\infty} \left[f(x) - (ax + b)\right] = 0$. Có thể tìm $a$, $b$ bằng công thức $a = \lim\limits_{x \to \pm\infty} \dfrac{f(x)}{x}$ và $b = \lim\limits_{x \to \pm\infty} \left[f(x) - ax\right]$.`,
    },
    {
      type: "text",
      text: r`Với hàm phân thức có tử bậc hai, mẫu bậc nhất thì nhanh nhất là chia tử cho mẫu: $f(x) = ax + b + \dfrac{k}{x - x_0}$ với $k \ne 0$. Phần $\dfrac{k}{x - x_0}$ tiến đến $0$ khi $x \to \pm\infty$, nên $y = ax + b$ là tiệm cận xiên. Đồ thị loại này không có tiệm cận ngang.`,
    },
    {
      type: "example",
      q: r`Tìm các đường tiệm cận của đồ thị hàm số $y = \dfrac{x^2 - 3x + 4}{x - 1}$.`,
      steps: [
        r`Tập xác định: $\mathbb{R} \setminus \{1\}$.`,
        r`Chia tử cho mẫu: $x^2 - 3x + 4 = (x - 1)(x - 2) + 2$, nên $y = x - 2 + \dfrac{2}{x - 1}$.`,
        r`$\lim\limits_{x \to \pm\infty} \left[y - (x - 2)\right] = \lim\limits_{x \to \pm\infty} \dfrac{2}{x - 1} = 0$. Vậy $y = x - 2$ là tiệm cận xiên.`,
        r`Khi $x \to 1^+$: $\dfrac{2}{x - 1} \to +\infty$ nên $\lim\limits_{x \to 1^+} y = +\infty$. Vậy $x = 1$ là tiệm cận đứng.`,
        { text: r`Kết luận: đồ thị có tiệm cận đứng $x = 1$ và tiệm cận xiên $y = x - 2$, không có tiệm cận ngang.`, figure: graphOblique },
      ],
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "text",
      text: r`Nghiệm của mẫu chưa chắc cho tiệm cận đứng. Nếu số đó cũng là nghiệm của tử thì phải rút gọn rồi tính giới hạn mới kết luận được.`,
    },
    {
      type: "example",
      q: r`Đồ thị hàm số $y = \dfrac{x - 1}{x^2 - 3x + 2}$ có bao nhiêu đường tiệm cận?`,
      steps: [
        r`Mẫu: $x^2 - 3x + 2 = (x - 1)(x - 2)$. Tập xác định: $\mathbb{R} \setminus \{1; 2\}$.`,
        r`Với $x \ne 1$, rút gọn được $y = \dfrac{1}{x - 2}$.`,
        r`$\lim\limits_{x \to 1} y = \dfrac{1}{1 - 2} = -1$ là một số hữu hạn, nên $x = 1$ không phải tiệm cận đứng.`,
        r`$\lim\limits_{x \to 2^+} y = +\infty$ nên $x = 2$ là tiệm cận đứng.`,
        r`$\lim\limits_{x \to \pm\infty} y = 0$ nên $y = 0$ là tiệm cận ngang.`,
        r`Vậy đồ thị có $2$ đường tiệm cận: $x = 2$ và $y = 0$.`,
      ],
    },
    { type: "heading", text: "Đọc tiệm cận từ bảng biến thiên" },
    {
      type: "list",
      items: [
        r`Nhìn hai cột $-\infty$ và $+\infty$ của dòng $x$: nếu ở dòng $f(x)$ ghi một số $y_0$ thì $y = y_0$ là tiệm cận ngang. Nếu ghi $\pm\infty$ thì phía đó không có tiệm cận ngang.`,
        r`Nhìn các điểm $x_0$ có hai gạch dọc (hàm số không xác định): nếu sát bên trái hoặc bên phải ghi $+\infty$ hay $-\infty$ thì $x = x_0$ là tiệm cận đứng.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \dfrac{3x + 2}{x - 4}$ lần lượt là`,
      options: [r`$x = -4$ và $y = 3$`, r`$x = 3$ và $y = 4$`, r`$x = 4$ và $y = 3$`, r`$x = 4$ và $y = -\dfrac{1}{2}$`],
      answer: 2,
      steps: [
        r`Mẫu bằng $0$ khi $x = 4$, lúc đó tử bằng $14 \ne 0$, nên $\lim\limits_{x \to 4^+} y = +\infty$: tiệm cận đứng là $x = 4$.`,
        r`$\lim\limits_{x \to \pm\infty} \dfrac{3x + 2}{x - 4} = \dfrac{3}{1} = 3$: tiệm cận ngang là $y = 3$.`,
        r`Vậy chọn $x = 4$ và $y = 3$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Tiệm cận xiên của đồ thị hàm số $y = \dfrac{2x^2 + 3x - 1}{x + 1}$ là đường thẳng`,
      options: [r`$y = 2x + 3$`, r`$y = 2x + 1$`, r`$y = 2x - 1$`, r`$y = x + 2$`],
      answer: 1,
      steps: [
        r`Chia tử cho mẫu: $2x^2 + 3x - 1 = (x + 1)(2x + 1) - 2$.`,
        r`Nên $y = 2x + 1 - \dfrac{2}{x + 1}$.`,
        r`$\lim\limits_{x \to \pm\infty} \left[y - (2x + 1)\right] = \lim\limits_{x \to \pm\infty} \dfrac{-2}{x + 1} = 0$.`,
        r`Vậy tiệm cận xiên là $y = 2x + 1$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Cho hàm số $f(x) = \dfrac{x^2 - 4x + 5}{x - 2}$ có đồ thị $(C)$.`,
      statements: [
        {
          text: r`Đường thẳng $x = 2$ là tiệm cận đứng của $(C)$.`,
          answer: true,
          steps: [
            r`Tại $x = 2$: mẫu bằng $0$, tử bằng $4 - 8 + 5 = 1 > 0$.`,
            r`Khi $x \to 2^+$ thì mẫu dương và tiến đến $0$, nên $\lim\limits_{x \to 2^+} f(x) = +\infty$.`,
            r`Vậy $x = 2$ là tiệm cận đứng. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Đường thẳng $y = 1$ là tiệm cận ngang của $(C)$.`,
          answer: false,
          steps: [
            r`Chia tử cho mẫu: $x^2 - 4x + 5 = (x - 2)(x - 2) + 1$, nên $f(x) = x - 2 + \dfrac{1}{x - 2}$.`,
            r`Khi $x \to +\infty$ thì $f(x) \to +\infty$; khi $x \to -\infty$ thì $f(x) \to -\infty$.`,
            r`Không có giới hạn hữu hạn nào ở vô cực nên $(C)$ không có tiệm cận ngang. Mệnh đề sai.`,
          ],
        },
        {
          text: r`Đường thẳng $y = x - 2$ là tiệm cận xiên của $(C)$.`,
          answer: true,
          steps: [
            r`$f(x) = x - 2 + \dfrac{1}{x - 2}$.`,
            r`$\lim\limits_{x \to \pm\infty} \left[f(x) - (x - 2)\right] = \lim\limits_{x \to \pm\infty} \dfrac{1}{x - 2} = 0$.`,
            r`Vậy $y = x - 2$ là tiệm cận xiên. Mệnh đề đúng.`,
          ],
        },
        {
          text: r`Giao điểm của hai đường tiệm cận của $(C)$ nằm trên trục hoành.`,
          answer: true,
          steps: [
            r`Hai tiệm cận: $x = 2$ và $y = x - 2$.`,
            r`Thay $x = 2$ vào $y = x - 2$: $y = 0$.`,
            r`Giao điểm là $I(2; 0)$, có tung độ bằng $0$ nên nằm trên trục hoành. Mệnh đề đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho hàm số $y = f(x)$ xác định trên $\mathbb{R} \setminus \{-1\}$ và có bảng biến thiên như hình. Đồ thị hàm số có tổng cộng bao nhiêu đường tiệm cận đứng và tiệm cận ngang?`,
      figure: bbtPractice,
      answer: "3",
      steps: [
        r`$\lim\limits_{x \to -\infty} f(x) = 3$ nên $y = 3$ là tiệm cận ngang.`,
        r`$\lim\limits_{x \to +\infty} f(x) = 5$ nên $y = 5$ cũng là tiệm cận ngang.`,
        r`$\lim\limits_{x \to -1^-} f(x) = -\infty$ (và $\lim\limits_{x \to -1^+} f(x) = +\infty$) nên $x = -1$ là tiệm cận đứng.`,
        r`Tổng cộng có $2 + 1 = 3$ đường.`,
      ],
    },
    {
      kind: "short",
      q: r`Một xưởng in áo tốn $4200$ nghìn đồng chi phí cố định và $35$ nghìn đồng cho mỗi chiếc áo. Chi phí trung bình cho một chiếc áo khi in $x$ chiếc là $f(x) = \dfrac{35x + 4200}{x}$ (nghìn đồng), với $x > 0$. Đồ thị hàm số $f$ có tiệm cận ngang $y = a$: khi in càng nhiều áo, chi phí trung bình càng gần $a$ nghìn đồng. Tìm $a$.`,
      answer: "35",
      steps: [
        r`Viết lại: $f(x) = 35 + \dfrac{4200}{x}$.`,
        r`Khi $x \to +\infty$ thì $\dfrac{4200}{x} \to 0$.`,
        r`$\lim\limits_{x \to +\infty} f(x) = 35$ nên tiệm cận ngang là $y = 35$.`,
        r`Vậy $a = 35$: chi phí trung bình giảm dần về $35$ nghìn đồng mỗi áo nhưng không bao giờ thấp hơn mức đó.`,
      ],
    },
    {
      kind: "short",
      q: r`Biết tiệm cận xiên của đồ thị hàm số $y = \dfrac{x^2 + mx + 1}{x - 1}$ đi qua điểm $A(2; 5)$. Tìm $m$.`,
      answer: "2",
      steps: [
        r`Chia tử cho mẫu: $x^2 + mx + 1 = (x - 1)(x + m + 1) + (m + 2)$.`,
        r`Nên $y = x + m + 1 + \dfrac{m + 2}{x - 1}$. Khi $m \ne -2$, tiệm cận xiên là $y = x + m + 1$.`,
        r`Tiệm cận xiên qua $A(2; 5)$: $5 = 2 + m + 1$.`,
        r`Suy ra $m = 2$ (thoả mãn $m \ne -2$).`,
      ],
    },
  ],
};

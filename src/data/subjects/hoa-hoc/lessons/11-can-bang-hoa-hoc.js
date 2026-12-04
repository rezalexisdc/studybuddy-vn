// Hóa học 11, chương 1: Phản ứng một chiều, phản ứng thuận nghịch, trạng thái cân bằng và hằng số cân bằng Kc.
const r = String.raw;

export default {
  title: "Phản ứng thuận nghịch và hằng số cân bằng",
  goals: [
    r`Phân biệt được phản ứng một chiều và phản ứng thuận nghịch.`,
    r`Hiểu trạng thái cân bằng hóa học là cân bằng động: tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.`,
    r`Viết được biểu thức hằng số cân bằng $K_C$, biết bỏ qua chất rắn và chất lỏng nguyên chất.`,
    r`Tính được $K_C$ từ nồng độ các chất lúc cân bằng.`,
  ],
  blocks: [
    { type: "heading", text: "Phản ứng một chiều và phản ứng thuận nghịch" },
    {
      type: "text",
      text: r`Phản ứng một chiều chỉ xảy ra theo một hướng, các chất sản phẩm không phản ứng ngược lại để tạo thành chất đầu. Ví dụ đốt cháy than: $\mathrm{C + O_2 \to CO_2}$. Phương trình viết bằng mũi tên một chiều $\to$.`,
    },
    {
      type: "text",
      text: r`Phản ứng thuận nghịch xảy ra theo hai chiều ngược nhau trong cùng điều kiện. Chiều từ trái sang phải là chiều thuận, chiều từ phải sang trái là chiều nghịch. Phương trình viết bằng hai nửa mũi tên ngược chiều $\rightleftharpoons$. Ví dụ: $\mathrm{H_2(g) + I_2(g) \rightleftharpoons 2HI(g)}$.`,
    },
    { type: "heading", text: "Trạng thái cân bằng" },
    {
      type: "text",
      text: r`Lúc đầu chỉ có chất phản ứng nên tốc độ phản ứng thuận ($v_t$) lớn nhất. Chất phản ứng hết dần nên $v_t$ giảm. Sản phẩm sinh ra dần nên tốc độ phản ứng nghịch ($v_n$) tăng. Đến một lúc $v_t = v_n$: hệ đạt trạng thái cân bằng.`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 190" font-family="sans-serif" font-size="12"><line x1="40" y1="160" x2="300" y2="160" stroke="currentColor" stroke-width="1.5"/><path d="M306 160 L296 155 L296 165 Z" fill="currentColor"/><line x1="40" y1="160" x2="40" y2="20" stroke="currentColor" stroke-width="1.5"/><path d="M40 14 L35 24 L45 24 Z" fill="currentColor"/><text x="48" y="22" fill="currentColor">Tốc độ</text><text x="300" y="180" text-anchor="end" fill="currentColor">Thời gian</text><path d="M42 30 C90 70 130 92 175 95 L295 95" fill="none" stroke="currentColor" stroke-width="2"/><path d="M42 158 C90 125 130 100 175 97 L295 97" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><text x="72" y="44" fill="currentColor">tốc độ thuận</text><text x="72" y="148" fill="currentColor">tốc độ nghịch</text><line x1="175" y1="60" x2="175" y2="160" stroke="currentColor" stroke-dasharray="2 3"/><text x="236" y="84" text-anchor="middle" fill="currentColor">cân bằng: thuận = nghịch</text></svg>`,
      caption: "Tốc độ phản ứng thuận giảm dần, tốc độ phản ứng nghịch tăng dần, đến khi bằng nhau thì hệ đạt cân bằng.",
    },
    {
      type: "key",
      title: "Cân bằng hóa học là cân bằng động",
      text: r`Ở trạng thái cân bằng, phản ứng không dừng lại. Phản ứng thuận và phản ứng nghịch vẫn xảy ra với tốc độ bằng nhau, nên nồng độ các chất không đổi nữa. Lúc cân bằng, trong hệ luôn có mặt cả chất phản ứng lẫn sản phẩm.`,
    },
    { type: "heading", text: "Hằng số cân bằng Kc" },
    {
      type: "key",
      title: "Biểu thức hằng số cân bằng",
      text: r`Với phản ứng $a\mathrm{A} + b\mathrm{B} \rightleftharpoons c\mathrm{C} + d\mathrm{D}$, ở nhiệt độ xác định: $K_C = \dfrac{[\mathrm{C}]^c \cdot [\mathrm{D}]^d}{[\mathrm{A}]^a \cdot [\mathrm{B}]^b}$. Trong đó $[\mathrm{A}]$, $[\mathrm{B}]$, $[\mathrm{C}]$, $[\mathrm{D}]$ là nồng độ mol (M) của các chất lúc cân bằng. Sản phẩm ở trên tử số, chất phản ứng ở dưới mẫu số, mỗi nồng độ có số mũ bằng hệ số của chất trong phương trình.`,
    },
    {
      type: "list",
      items: [
        r`Chất rắn và chất lỏng nguyên chất không có mặt trong biểu thức $K_C$. Ví dụ $\mathrm{CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)}$ có $K_C = [\mathrm{CO_2}]$.`,
        r`Ví dụ khác: $\mathrm{C(s) + H_2O(g) \rightleftharpoons CO(g) + H_2(g)}$ có $K_C = \dfrac{[\mathrm{CO}] \cdot [\mathrm{H_2}]}{[\mathrm{H_2O}]}$. Hơi nước ở đây là chất khí nên vẫn có mặt.`,
        r`$K_C$ chỉ phụ thuộc vào nhiệt độ và bản chất của phản ứng. Đổi nồng độ hay áp suất không làm thay đổi $K_C$.`,
        r`$K_C$ càng lớn thì lúc cân bằng càng nhiều sản phẩm, phản ứng thuận xảy ra càng nhiều. $K_C$ rất nhỏ thì phản ứng thuận xảy ra rất ít.`,
        r`Phản ứng nghịch có hằng số cân bằng bằng $\dfrac{1}{K_C}$ của phản ứng thuận.`,
      ],
    },
    {
      type: "example",
      q: r`Ở nhiệt độ T, xét cân bằng $\mathrm{H_2(g) + I_2(g) \rightleftharpoons 2HI(g)}$. Lúc cân bằng, $[\mathrm{H_2}] = 0{,}02$ M, $[\mathrm{I_2}] = 0{,}02$ M, $[\mathrm{HI}] = 0{,}16$ M. Tính hằng số cân bằng $K_C$ ở nhiệt độ T.`,
      steps: [
        r`Biểu thức: $K_C = \dfrac{[\mathrm{HI}]^2}{[\mathrm{H_2}] \cdot [\mathrm{I_2}]}$.`,
        r`Tử số: $0{,}16^2 = 0{,}0256$.`,
        r`Mẫu số: $0{,}02 \cdot 0{,}02 = 0{,}0004$.`,
        r`$K_C = 0{,}0256 : 0{,}0004 = 64$.`,
      ],
    },
    {
      type: "text",
      text: r`Nếu đề chỉ cho lượng chất ban đầu, ta lập bảng ba dòng: ban đầu, phản ứng, cân bằng. Lượng chất phản ứng luôn theo đúng tỉ lệ hệ số trong phương trình.`,
    },
    {
      type: "example",
      q: r`Cho 0,5 mol $\mathrm{N_2O_4}$ vào một bình kín dung tích 1 L, giữ ở nhiệt độ T. Xảy ra cân bằng $\mathrm{N_2O_4(g) \rightleftharpoons 2NO_2(g)}$. Lúc cân bằng, trong bình có 0,2 mol $\mathrm{NO_2}$. Tính $K_C$ ở nhiệt độ T.`,
      steps: [
        r`Tạo ra 0,2 mol $\mathrm{NO_2}$ thì $\mathrm{N_2O_4}$ đã phản ứng $0{,}2 : 2 = 0{,}1$ mol.`,
        r`Lúc cân bằng còn $0{,}5 - 0{,}1 = 0{,}4$ mol $\mathrm{N_2O_4}$.`,
        r`Bình 1 L nên $[\mathrm{N_2O_4}] = 0{,}4$ M, $[\mathrm{NO_2}] = 0{,}2$ M.`,
        r`$K_C = \dfrac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]} = \dfrac{0{,}2^2}{0{,}4} = \dfrac{0{,}04}{0{,}4}$.`,
        r`Vậy $K_C = 0{,}1$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Biểu thức hằng số cân bằng của phản ứng $\mathrm{CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)}$ là`,
      options: [
        r`$K_C = \dfrac{[\mathrm{CaO}] \cdot [\mathrm{CO_2}]}{[\mathrm{CaCO_3}]}$.`,
        r`$K_C = \dfrac{[\mathrm{CaCO_3}]}{[\mathrm{CaO}] \cdot [\mathrm{CO_2}]}$.`,
        r`$K_C = [\mathrm{CO_2}]$.`,
        r`$K_C = \dfrac{1}{[\mathrm{CO_2}]}$.`,
      ],
      answer: 2,
      explain: r`$\mathrm{CaCO_3}$ và $\mathrm{CaO}$ là chất rắn nên không có mặt trong biểu thức $K_C$. Chỉ còn sản phẩm khí $\mathrm{CO_2}$ ở tử số: $K_C = [\mathrm{CO_2}]$.`,
    },
    {
      kind: "choice",
      q: r`Hằng số cân bằng $K_C$ của một phản ứng xác định chỉ thay đổi khi thay đổi yếu tố nào sau đây?`,
      options: [r`Nhiệt độ.`, r`Nồng độ chất phản ứng.`, r`Áp suất chung của hệ.`, r`Chất xúc tác.`],
      answer: 0,
      explain: r`$K_C$ chỉ phụ thuộc vào bản chất phản ứng và nhiệt độ. Nồng độ, áp suất có thể làm cân bằng chuyển dịch nhưng $K_C$ giữ nguyên. Chất xúc tác không ảnh hưởng đến $K_C$.`,
    },
    {
      kind: "tf",
      q: r`Ở nhiệt độ T, xét cân bằng $\mathrm{2SO_2(g) + O_2(g) \rightleftharpoons 2SO_3(g)}$. Lúc cân bằng: $[\mathrm{SO_2}] = 0{,}2$ M, $[\mathrm{O_2}] = 0{,}1$ M, $[\mathrm{SO_3}] = 0{,}4$ M.`,
      statements: [
        {
          text: r`Khi hệ đạt cân bằng, phản ứng thuận và phản ứng nghịch đều dừng lại.`,
          answer: false,
          explain: r`Cân bằng hóa học là cân bằng động. Hai phản ứng vẫn xảy ra với tốc độ bằng nhau, nên nồng độ các chất không đổi.`,
        },
        {
          text: r`Biểu thức hằng số cân bằng là $K_C = \dfrac{[\mathrm{SO_3}]^2}{[\mathrm{SO_2}]^2 \cdot [\mathrm{O_2}]}$.`,
          answer: true,
          explain: r`Sản phẩm $\mathrm{SO_3}$ ở tử số, chất phản ứng ở mẫu số, số mũ bằng hệ số trong phương trình: $\mathrm{SO_3}$ và $\mathrm{SO_2}$ mũ 2, $\mathrm{O_2}$ mũ 1.`,
        },
        {
          text: r`Ở nhiệt độ T, hằng số cân bằng $K_C = 40$.`,
          answer: true,
          steps: [
            r`Tử số: $0{,}4^2 = 0{,}16$.`,
            r`Mẫu số: $0{,}2^2 \cdot 0{,}1 = 0{,}04 \cdot 0{,}1 = 0{,}004$.`,
            r`$K_C = 0{,}16 : 0{,}004 = 40$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Ở nhiệt độ T, phản ứng $\mathrm{2SO_3(g) \rightleftharpoons 2SO_2(g) + O_2(g)}$ cũng có $K_C = 40$.`,
          answer: false,
          steps: [
            r`Đây là phản ứng nghịch của phản ứng đã cho.`,
            r`Hằng số cân bằng của nó bằng nghịch đảo: $\dfrac{1}{40} = 0{,}025$.`,
            r`$0{,}025 \ne 40$. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Cho 0,6 mol $\mathrm{CO}$ và 0,6 mol hơi nước vào một bình kín dung tích 2 L, giữ ở nhiệt độ T. Xảy ra cân bằng $\mathrm{CO(g) + H_2O(g) \rightleftharpoons CO_2(g) + H_2(g)}$. Lúc cân bằng, trong bình có 0,4 mol $\mathrm{CO_2}$. Hằng số cân bằng $K_C$ ở nhiệt độ T bằng bao nhiêu?`,
      answer: "4",
      steps: [
        r`Tạo ra 0,4 mol $\mathrm{CO_2}$ thì cũng tạo ra 0,4 mol $\mathrm{H_2}$, và đã dùng 0,4 mol $\mathrm{CO}$, 0,4 mol $\mathrm{H_2O}$.`,
        r`Lúc cân bằng còn $0{,}6 - 0{,}4 = 0{,}2$ mol $\mathrm{CO}$ và 0,2 mol $\mathrm{H_2O}$.`,
        r`Nồng độ (chia cho 2 L): $[\mathrm{CO}] = [\mathrm{H_2O}] = 0{,}1$ M, $[\mathrm{CO_2}] = [\mathrm{H_2}] = 0{,}2$ M.`,
        r`$K_C = \dfrac{0{,}2 \cdot 0{,}2}{0{,}1 \cdot 0{,}1} = \dfrac{0{,}04}{0{,}01}$.`,
        r`Vậy $K_C = 4$.`,
      ],
    },
    {
      kind: "short",
      q: r`Ở nhiệt độ T, cân bằng $\mathrm{N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)}$ có nồng độ lúc cân bằng: $[\mathrm{N_2}] = 0{,}5$ M, $[\mathrm{H_2}] = 0{,}6$ M, $[\mathrm{NH_3}] = 0{,}3$ M. Tính $K_C$ ở nhiệt độ T. (Làm tròn kết quả đến hàng phần trăm.)`,
      answer: "0,83",
      steps: [
        r`Biểu thức: $K_C = \dfrac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}] \cdot [\mathrm{H_2}]^3}$.`,
        r`Tử số: $0{,}3^2 = 0{,}09$.`,
        r`Mẫu số: $0{,}5 \cdot 0{,}6^3 = 0{,}5 \cdot 0{,}216 = 0{,}108$.`,
        r`$K_C = 0{,}09 : 0{,}108 \approx 0{,}8333$.`,
        r`Làm tròn đến hàng phần trăm: $K_C \approx 0{,}83$.`,
      ],
    },
  ],
};

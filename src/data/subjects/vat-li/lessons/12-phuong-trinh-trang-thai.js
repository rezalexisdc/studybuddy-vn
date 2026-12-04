// Vật lí 12, chương 2: Phương trình trạng thái của khí lí tưởng.
const r = String.raw;

export default {
  title: "Phương trình trạng thái của khí lí tưởng",
  goals: [
    r`Viết được phương trình trạng thái $\dfrac{pV}{T} = \text{hằng số}$ và phương trình $pV = nRT$.`,
    r`Nhận ra quá trình đẳng tích, viết được hệ thức $\dfrac{p}{T} = \text{hằng số}$ và đọc được đồ thị $p$ theo $T$.`,
    r`Đổi được các đơn vị thể tích, áp suất, nhiệt độ để tính đúng với $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Trong xilanh của động cơ xe máy, khí bị nén rất nhanh: thể tích giảm, áp suất tăng và nhiệt độ cũng tăng. Cả ba thông số cùng thay đổi nên định luật Boyle hay định luật Charles đều không dùng riêng được. Ta cần một hệ thức nối cả $p$, $V$ và $T$.`,
    },
    { type: "heading", text: "Ghép hai định luật thành một phương trình" },
    {
      type: "text",
      text: r`Cho một lượng khí đi từ trạng thái (1) có $p_1, V_1, T_1$ sang trạng thái (2) có $p_2, V_2, T_2$ qua một trạng thái trung gian. Bước một, biến đổi đẳng nhiệt ở $T_1$ đến áp suất $p_2$, thể tích khi đó là $V'$: $p_1V_1 = p_2V'$. Bước hai, biến đổi đẳng áp ở $p_2$ đến nhiệt độ $T_2$: $\dfrac{V'}{T_1} = \dfrac{V_2}{T_2}$. Khử $V'$ ta được $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$.`,
    },
    {
      type: "key",
      title: "Phương trình trạng thái của khí lí tưởng",
      text: r`Với một lượng khí lí tưởng xác định: $\dfrac{pV}{T} = \text{hằng số}$, tức $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$. Nhiệt độ $T$ tính theo kelvin; $p_1$ và $p_2$ cùng đơn vị, $V_1$ và $V_2$ cùng đơn vị.`,
    },
    { type: "heading", text: "Phương trình có số mol" },
    {
      type: "text",
      text: r`Hằng số ở trên tỉ lệ thuận với lượng khí: gấp đôi số mol khí (cùng $p$, cùng $T$) thì thể tích gấp đôi. Thí nghiệm cho thấy với mọi khí lí tưởng, $\dfrac{pV}{T} = nR$, trong đó $n$ là số mol và $R$ là một hằng số chung cho mọi chất khí.`,
    },
    {
      type: "key",
      title: "Phương trình pV = nRT",
      text: r`$pV = nRT$, với $n = \dfrac{m}{M}$ là số mol khí và $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$ là hằng số khí lí tưởng. Khi dùng giá trị $R$ này, phải lấy $p$ theo $\mathrm{Pa}$, $V$ theo $\mathrm{m^3}$ và $T$ theo $\mathrm{K}$.`,
    },
    { type: "heading", text: "Quá trình đẳng tích" },
    {
      type: "text",
      text: r`Quá trình biến đổi trạng thái khi thể tích không đổi gọi là quá trình đẳng tích, ví dụ khí trong một bình kín cứng bị nung nóng. Cho $V_1 = V_2$ trong phương trình trạng thái, ta thấy áp suất tỉ lệ thuận với nhiệt độ tuyệt đối.`,
    },
    {
      type: "key",
      title: "Quá trình đẳng tích",
      text: r`Với một lượng khí xác định có thể tích không đổi: $\dfrac{p}{T} = \text{hằng số}$, tức $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="40" y1="170" x2="305" y2="170"/><path d="M307 170l-9 -4v8z" fill="currentColor"/><line x1="40" y1="170" x2="40" y2="8"/><path d="M40 6l-4 9h8z" fill="currentColor"/><line x1="40" y1="170" x2="85" y2="128" stroke-dasharray="6 4"/><line x1="85" y1="128" x2="190" y2="30" stroke-width="2"/><line x1="40" y1="170" x2="88" y2="152" stroke-dasharray="6 4"/><line x1="88" y1="152" x2="280" y2="80" stroke-width="2"/><g stroke-width="1" stroke-dasharray="3 3"><line x1="160" y1="170" x2="160" y2="58"/><line x1="40" y1="58" x2="160" y2="58"/><line x1="40" y1="125" x2="160" y2="125"/></g><g fill="currentColor" stroke="none"><circle cx="160" cy="58" r="3.5"/><circle cx="160" cy="125" r="3.5"/></g><g font-size="13" fill="currentColor" stroke="none"><text x="28" y="186">0</text><text x="156" y="188">T</text><text x="20" y="62">p₁</text><text x="20" y="129">p₂</text><text x="196" y="30">V₁</text><text x="286" y="80">V₂</text><text x="266" y="160">T (K)</text><text x="48" y="14">p</text></g></svg>`,
      caption: r`Hai đường đẳng tích của cùng một lượng khí trong hệ $(p, T)$. Ở cùng nhiệt độ $T$, đường $V_1$ có áp suất lớn hơn nên $V_1 < V_2$: đường càng dốc ứng với thể tích càng nhỏ.`,
    },
    {
      type: "table",
      table: {
        head: ["Quá trình", "Không đổi", "Hệ thức", "Đồ thị"],
        rows: [
          ["Đẳng nhiệt", r`$T$`, r`$p_1V_1 = p_2V_2$`, r`Hypebol trong hệ $(p, V)$`],
          ["Đẳng áp", r`$p$`, r`$\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$`, r`Đường thẳng kéo dài qua gốc trong hệ $(V, T)$`],
          ["Đẳng tích", r`$V$`, r`$\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$`, r`Đường thẳng kéo dài qua gốc trong hệ $(p, T)$`],
        ],
      },
    },
    { type: "heading", text: "Đổi đơn vị" },
    {
      type: "table",
      table: {
        head: ["Đại lượng", "Đổi đơn vị"],
        rows: [
          ["Thể tích", r`$1$ lít $= 1\ \mathrm{dm^3} = 10^{-3}\ \mathrm{m^3}$; $1\ \mathrm{cm^3} = 1\ \mathrm{ml} = 10^{-6}\ \mathrm{m^3}$`],
          ["Áp suất", r`$1\ \mathrm{atm} = 1{,}013 \cdot 10^5\ \mathrm{Pa} = 760\ \mathrm{mmHg}$; $1\ \mathrm{bar} = 10^5\ \mathrm{Pa}$; $1\ \mathrm{mmHg} \approx 133{,}3\ \mathrm{Pa}$`],
          ["Nhiệt độ", r`$T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Khi dùng dạng tỉ số $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$, em chỉ cần đổi nhiệt độ sang kelvin, còn $p$ và $V$ giữ đơn vị đề cho, miễn là hai vế cùng đơn vị. Khi dùng $pV = nRT$, em phải đổi tất cả về $\mathrm{Pa}$, $\mathrm{m^3}$, $\mathrm{K}$. Các hệ số đổi áp suất thường được cho sẵn trong đề.`,
    },
    {
      type: "example",
      q: r`Trong xilanh của một động cơ, hỗn hợp khí lúc đầu có thể tích $2{,}0$ lít, áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$, nhiệt độ $27\ ^\circ\mathrm{C}$. Pit-tông nén hỗn hợp khí đến thể tích $0{,}2$ lít, áp suất khi đó là $18 \cdot 10^5\ \mathrm{Pa}$. Tính nhiệt độ của khí cuối quá trình nén theo độ C.`,
      steps: [
        r`Cả $p$, $V$, $T$ đều thay đổi nên dùng $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$.`,
        r`Đổi nhiệt độ: $T_1 = 27 + 273 = 300\ \mathrm{K}$. Thể tích để nguyên theo lít, áp suất để nguyên theo $\mathrm{Pa}$.`,
        r`$T_2 = T_1 \cdot \dfrac{p_2V_2}{p_1V_1} = 300 \cdot \dfrac{18 \cdot 10^5 \cdot 0{,}2}{1{,}0 \cdot 10^5 \cdot 2{,}0}$.`,
        r`$T_2 = 300 \cdot 1{,}8 = 540\ \mathrm{K}$.`,
        r`Đổi về độ C: $t_2 = 540 - 273 = 267\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một bình dung tích $20$ lít chứa khí oxygen ($M = 32\ \mathrm{g/mol}$) ở $27\ ^\circ\mathrm{C}$ và áp suất $5{,}0 \cdot 10^5\ \mathrm{Pa}$. Lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$. Tính khối lượng khí oxygen trong bình.`,
      steps: [
        r`Đổi đơn vị: $V = 20$ lít $= 0{,}020\ \mathrm{m^3}$; $T = 27 + 273 = 300\ \mathrm{K}$.`,
        r`Từ $pV = nRT$ suy ra $n = \dfrac{pV}{RT} = \dfrac{5{,}0 \cdot 10^5 \cdot 0{,}020}{8{,}31 \cdot 300}$.`,
        r`$n \approx 4{,}01\ \mathrm{mol}$.`,
        r`Khối lượng khí: $m = nM = 4{,}01 \cdot 32 \approx 128\ \mathrm{g}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Với một lượng khí xác định, $\dfrac{pV}{T} = \text{hằng số}$. Phương trình đầy đủ: $pV = nRT$ với $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$, khi đó $p$ tính theo $\mathrm{Pa}$, $V$ theo $\mathrm{m^3}$, $T$ theo $\mathrm{K}$. Quá trình đẳng tích: $\dfrac{p}{T} = \text{hằng số}$, đồ thị trong hệ $(p, T)$ là đường thẳng có đường kéo dài đi qua gốc toạ độ. Ba định luật đẳng nhiệt, đẳng áp, đẳng tích đều là trường hợp riêng của phương trình trạng thái.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên đổi nhiệt độ sang kelvin. Đây là lỗi mất điểm nhiều nhất của chương.`,
        r`Lỗi hay gặp: dùng $pV = nRT$ với $V$ theo lít hoặc $p$ theo atm trong khi lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$.`,
        r`Lỗi hay gặp: dùng $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$ khi lượng khí thay đổi (bình bị rò, bơm thêm khí). Khi đó hãy viết $pV = nRT$ riêng cho từng trạng thái.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một bình thép kín chứa khí ở $27\ ^\circ\mathrm{C}$, áp suất $2{,}0\ \mathrm{bar}$. Để bình ngoài nắng, nhiệt độ khí trong bình tăng lên $57\ ^\circ\mathrm{C}$. Coi thể tích bình không đổi. Áp suất khí trong bình khi đó xấp xỉ bằng`,
      options: [r`$4{,}2\ \mathrm{bar}$.`, r`$1{,}8\ \mathrm{bar}$.`, r`$2{,}4\ \mathrm{bar}$.`, r`$2{,}2\ \mathrm{bar}$.`],
      answer: 3,
      steps: [
        r`Bình kín, thể tích không đổi: quá trình đẳng tích, $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$.`,
        r`$T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 57 + 273 = 330\ \mathrm{K}$.`,
        r`$p_2 = p_1 \cdot \dfrac{T_2}{T_1} = 2{,}0 \cdot \dfrac{330}{300} = 2{,}2\ \mathrm{bar}$.`,
        r`Nếu quên đổi sang kelvin sẽ ra $4{,}2\ \mathrm{bar}$, là kết quả sai. Đáp án là $2{,}2\ \mathrm{bar}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hình bên vẽ hai đường đẳng tích (1) và (2) của cùng một lượng khí lí tưởng trong hệ toạ độ $(p, T)$, ứng với các thể tích $V_1$ và $V_2$. Kết luận nào sau đây đúng?`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="40" y1="170" x2="305" y2="170"/><path d="M307 170l-9 -4v8z" fill="currentColor"/><line x1="40" y1="170" x2="40" y2="8"/><path d="M40 6l-4 9h8z" fill="currentColor"/><line x1="40" y1="170" x2="85" y2="128" stroke-dasharray="6 4"/><line x1="85" y1="128" x2="190" y2="30" stroke-width="2"/><line x1="40" y1="170" x2="88" y2="152" stroke-dasharray="6 4"/><line x1="88" y1="152" x2="280" y2="80" stroke-width="2"/><g font-size="13" fill="currentColor" stroke="none"><text x="28" y="186">0</text><text x="196" y="30">(1)</text><text x="286" y="80">(2)</text><text x="266" y="160">T (K)</text><text x="48" y="14">p</text></g></svg>`,
      options: [r`$V_1 < V_2$.`, r`$V_1 > V_2$.`, r`$V_1 = V_2$.`, r`$V_1 = 2V_2$.`],
      answer: 0,
      steps: [
        r`Kẻ một đường thẳng đứng cắt hai đồ thị: hai trạng thái có cùng nhiệt độ $T$.`,
        r`Ở cùng $T$, điểm trên đường (1) nằm cao hơn nên $p_1 > p_2$.`,
        r`Cùng nhiệt độ thì $p_1V_1 = p_2V_2$, áp suất lớn hơn ứng với thể tích nhỏ hơn.`,
        r`Vậy $V_1 < V_2$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một bóng thám không kín chứa khí helium. Lúc thả ở mặt đất, khí trong bóng có thể tích $4{,}0\ \mathrm{m^3}$, áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$, nhiệt độ $300\ \mathrm{K}$. Khi lên đến một độ cao nhất định, khí trong bóng có áp suất $0{,}25 \cdot 10^5\ \mathrm{Pa}$ và nhiệt độ $225\ \mathrm{K}$. Coi helium là khí lí tưởng, lượng khí trong bóng không đổi. Lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$.`,
      statements: [
        {
          text: r`Lượng khí helium trong bóng xấp xỉ $160\ \mathrm{mol}$.`,
          answer: true,
          steps: [
            r`Dùng số liệu ở mặt đất: $n = \dfrac{pV}{RT}$.`,
            r`$n = \dfrac{1{,}0 \cdot 10^5 \cdot 4{,}0}{8{,}31 \cdot 300} \approx 160{,}4\ \mathrm{mol}$.`,
            r`Xấp xỉ $160\ \mathrm{mol}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trong khi bóng bay lên, tỉ số $\dfrac{pV}{T}$ của khí trong bóng giảm dần.`,
          answer: false,
          explain: r`Lượng khí không đổi nên $\dfrac{pV}{T} = nR$ không đổi, dù $p$, $V$, $T$ đều thay đổi.`,
        },
        {
          text: r`Ở độ cao đó, thể tích khí trong bóng là $12\ \mathrm{m^3}$.`,
          answer: true,
          steps: [
            r`$\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$ nên $V_2 = V_1 \cdot \dfrac{p_1}{p_2} \cdot \dfrac{T_2}{T_1}$.`,
            r`$V_2 = 4{,}0 \cdot \dfrac{1{,}0 \cdot 10^5}{0{,}25 \cdot 10^5} \cdot \dfrac{225}{300} = 4{,}0 \cdot 4 \cdot 0{,}75$.`,
            r`$V_2 = 12\ \mathrm{m^3}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu ở độ cao đó nhiệt độ khí vẫn là $300\ \mathrm{K}$ (áp suất vẫn là $0{,}25 \cdot 10^5\ \mathrm{Pa}$) thì thể tích khí trong bóng sẽ nhỏ hơn $12\ \mathrm{m^3}$.`,
          answer: false,
          steps: [
            r`Nhiệt độ không đổi: $p_1V_1 = p_2V_2$.`,
            r`$V_2 = 4{,}0 \cdot \dfrac{1{,}0 \cdot 10^5}{0{,}25 \cdot 10^5} = 16\ \mathrm{m^3}$.`,
            r`$16\ \mathrm{m^3}$ lớn hơn $12\ \mathrm{m^3}$: khí ấm hơn thì nở nhiều hơn. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bình kín dung tích $4{,}0$ lít chứa $0{,}5\ \mathrm{mol}$ khí lí tưởng ở $47\ ^\circ\mathrm{C}$. Lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$. Áp suất khí trong bình là $x \cdot 10^5\ \mathrm{Pa}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "3,3",
      steps: [
        r`Đổi đơn vị: $V = 4{,}0$ lít $= 4{,}0 \cdot 10^{-3}\ \mathrm{m^3}$; $T = 47 + 273 = 320\ \mathrm{K}$.`,
        r`$p = \dfrac{nRT}{V} = \dfrac{0{,}5 \cdot 8{,}31 \cdot 320}{4{,}0 \cdot 10^{-3}}$.`,
        r`$p = 332\,400\ \mathrm{Pa} \approx 3{,}32 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Làm tròn đến hàng phần mười: $x = 3{,}3$.`,
      ],
    },
    {
      kind: "short",
      q: r`Trong một thí nghiệm, người ta thu được $2{,}0$ lít khí ở $27\ ^\circ\mathrm{C}$ và áp suất $750\ \mathrm{mmHg}$. Nếu đưa lượng khí này về $0\ ^\circ\mathrm{C}$ và áp suất $760\ \mathrm{mmHg}$ thì thể tích của nó là bao nhiêu lít (làm tròn đến hàng phần mười)? Lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
      answer: "1,8",
      steps: [
        r`$T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 0 + 273 = 273\ \mathrm{K}$. Áp suất để nguyên theo $\mathrm{mmHg}$ vì hai vế cùng đơn vị.`,
        r`$\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$ nên $V_2 = V_1 \cdot \dfrac{p_1}{p_2} \cdot \dfrac{T_2}{T_1}$.`,
        r`$V_2 = 2{,}0 \cdot \dfrac{750}{760} \cdot \dfrac{273}{300} \approx 1{,}796$ lít.`,
        r`Làm tròn đến hàng phần mười: $1{,}8$ lít.`,
      ],
    },
    {
      kind: "short",
      q: r`Một bình dung tích $10$ lít chứa khí nitrogen ($M = 28\ \mathrm{g/mol}$) ở $27\ ^\circ\mathrm{C}$ và áp suất $2{,}5\ \mathrm{atm}$. Biết $1\ \mathrm{atm} = 1{,}013 \cdot 10^5\ \mathrm{Pa}$, $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$. Khối lượng khí nitrogen trong bình là bao nhiêu gam (làm tròn đến hàng đơn vị)?`,
      answer: "28",
      steps: [
        r`Đổi đơn vị: $p = 2{,}5 \cdot 1{,}013 \cdot 10^5 = 2{,}5325 \cdot 10^5\ \mathrm{Pa}$; $V = 0{,}010\ \mathrm{m^3}$; $T = 300\ \mathrm{K}$.`,
        r`$n = \dfrac{pV}{RT} = \dfrac{2{,}5325 \cdot 10^5 \cdot 0{,}010}{8{,}31 \cdot 300} \approx 1{,}016\ \mathrm{mol}$.`,
        r`$m = nM = 1{,}016 \cdot 28 \approx 28{,}4\ \mathrm{g}$.`,
        r`Làm tròn đến hàng đơn vị: $28\ \mathrm{g}$.`,
      ],
    },
  ],
};

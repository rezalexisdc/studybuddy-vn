// Hóa học 11, chương 3: Công thức phân tử hợp chất hữu cơ (công thức đơn giản nhất, phổ khối lượng MS).
const r = String.raw;

const massSpectrum = `<svg viewBox="0 0 330 200" font-family="sans-serif" font-size="11"><g fill="none" stroke="currentColor" stroke-width="1.2"><line x1="40" y1="25" x2="40" y2="160"/><line x1="40" y1="160" x2="315" y2="160"/></g><g stroke="currentColor" stroke-width="4"><line x1="73.8" y1="160" x2="73.8" y2="147"/><line x1="154.8" y1="160" x2="154.8" y2="134"/><line x1="168.3" y1="160" x2="168.3" y2="127.5"/><line x1="181.8" y1="160" x2="181.8" y2="30"/><line x1="276.3" y1="160" x2="276.3" y2="95"/><line x1="283" y1="160" x2="283" y2="131.4"/></g><g fill="currentColor"><text x="73.8" y="174" text-anchor="middle">15</text><text x="160" y="174" text-anchor="middle">29</text><text x="181.8" y="26" text-anchor="middle">31</text><text x="270" y="88" text-anchor="middle">45</text><text x="292" y="124">46</text><text x="250" y="60">[M⁺]: m/z = 46</text><text x="178" y="194" text-anchor="middle">m/z</text><text x="22" y="95" text-anchor="middle" transform="rotate(-90 22 95)">Cường độ tương đối</text></g><line x1="283" y1="66" x2="283" y2="122" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2"/></svg>`;

export default {
  title: "Công thức phân tử hợp chất hữu cơ",
  goals: [
    r`Phân biệt công thức đơn giản nhất và công thức phân tử.`,
    r`Lập được công thức đơn giản nhất từ phần trăm khối lượng các nguyên tố hoặc từ kết quả đốt cháy.`,
    r`Dùng peak ion phân tử trên phổ khối lượng để tìm phân tử khối, từ đó lập công thức phân tử.`,
  ],
  blocks: [
    { type: "heading", text: "Hai loại công thức" },
    {
      type: "list",
      items: [
        r`Công thức phân tử cho biết số nguyên tử của mỗi nguyên tố trong phân tử. Ví dụ glucose: $\mathrm{C_6H_{12}O_6}$.`,
        r`Công thức đơn giản nhất cho biết tỉ lệ tối giản giữa số nguyên tử các nguyên tố. Ví dụ glucose: $\mathrm{CH_2O}$.`,
        r`Công thức phân tử gấp n lần công thức đơn giản nhất (n nguyên dương), ví dụ $\mathrm{C_6H_{12}O_6} = (\mathrm{CH_2O})_6$. Có chất hai công thức trùng nhau, ví dụ ethanol $\mathrm{C_2H_6O}$.`,
      ],
    },
    { type: "heading", text: "Tìm phân tử khối bằng phổ khối lượng" },
    {
      type: "text",
      text: r`Trong máy khối phổ (MS), phân tử bị bắn phá thành các ion mang điện dương rồi được phân tách theo tỉ số khối lượng trên điện tích (m/z). Ion phân tử $\mathrm{[M^+]}$ là phân tử chỉ mất một electron, nên có m/z đúng bằng phân tử khối.`,
    },
    {
      type: "figure",
      svg: massSpectrum,
      caption: "Phổ khối lượng (vẽ đơn giản) của ethanol. Peak có m/z lớn nhất là 46, đó là ion phân tử, nên M = 46.",
    },
    {
      type: "key",
      title: "Đọc phổ khối lượng",
      text: r`Với các hợp chất đơn giản, peak ion phân tử $\mathrm{[M^+]}$ thường là peak có giá trị m/z lớn nhất. Giá trị m/z của nó bằng phân tử khối M. Peak cao nhất chưa chắc là peak ion phân tử.`,
    },
    { type: "heading", text: "Lập công thức đơn giản nhất" },
    {
      type: "key",
      title: "Tỉ lệ số nguyên tử",
      text: r`Với hợp chất $\mathrm{C_xH_yO_z}$: $x : y : z = \dfrac{\%\mathrm{C}}{12} : \dfrac{\%\mathrm{H}}{1} : \dfrac{\%\mathrm{O}}{16}$. Chia cho số nhỏ nhất rồi đưa về các số nguyên tối giản. Có thể dùng khối lượng mỗi nguyên tố thay cho phần trăm.`,
    },
    {
      type: "example",
      q: r`Chất X chứa 40,00% C; 6,67% H; còn lại là O (theo khối lượng). Trên phổ khối lượng của X, peak ion phân tử có m/z = 60. Lập công thức phân tử của X. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      steps: [
        r`Phần trăm O: $100 - 40 - 6{,}67 = 53{,}33\%$.`,
        r`$x : y : z = \dfrac{40}{12} : \dfrac{6{,}67}{1} : \dfrac{53{,}33}{16} = 3{,}33 : 6{,}67 : 3{,}33 = 1 : 2 : 1$.`,
        r`Công thức đơn giản nhất: $\mathrm{CH_2O}$, có khối lượng $12 + 2 + 16 = 30$.`,
        r`Từ phổ, M = 60, nên $30n = 60$, $n = 2$.`,
        r`Công thức phân tử của X: $\mathrm{C_2H_4O_2}$.`,
      ],
    },
    { type: "heading", text: "Khi đề cho kết quả đốt cháy" },
    {
      type: "text",
      text: r`Đốt cháy hoàn toàn chất hữu cơ, toàn bộ C chuyển vào $\mathrm{CO_2}$, toàn bộ H chuyển vào $\mathrm{H_2O}$. Vì vậy $n_\mathrm{C} = n_\mathrm{CO_2}$ và $n_\mathrm{H} = 2n_\mathrm{H_2O}$. Lấy khối lượng chất trừ đi khối lượng C và H: nếu còn dư thì phần dư là khối lượng O (với chất chỉ chứa C, H, O).`,
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hydrocarbon X chứa 85,71% C và 14,29% H theo khối lượng. Trên phổ khối lượng của X, peak ion phân tử có m/z = 56. Công thức phân tử của X là (cho H = 1; C = 12)`,
      options: [r`$\mathrm{C_4H_8}$`, r`$\mathrm{C_3H_6}$`, r`$\mathrm{C_2H_4}$`, r`$\mathrm{C_5H_{10}}$`],
      answer: 0,
      steps: [
        r`$x : y = \dfrac{85{,}71}{12} : \dfrac{14{,}29}{1} = 7{,}14 : 14{,}29 = 1 : 2$.`,
        r`Công thức đơn giản nhất: $\mathrm{CH_2}$, khối lượng 14.`,
        r`$14n = 56$, nên $n = 4$. Công thức phân tử: $\mathrm{C_4H_8}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một hợp chất có tỉ lệ khối lượng $m_\mathrm{C} : m_\mathrm{H} : m_\mathrm{O} = 6 : 1 : 8$. Công thức đơn giản nhất của hợp chất là (cho H = 1; C = 12; O = 16)`,
      options: [r`$\mathrm{CHO}$`, r`$\mathrm{CH_2O}$`, r`$\mathrm{C_2H_2O}$`, r`$\mathrm{CH_4O}$`],
      answer: 1,
      steps: [
        r`$x : y : z = \dfrac{6}{12} : \dfrac{1}{1} : \dfrac{8}{16} = 0{,}5 : 1 : 0{,}5$.`,
        r`Chia cho 0,5: $x : y : z = 1 : 2 : 1$.`,
        r`Công thức đơn giản nhất: $\mathrm{CH_2O}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trên phổ khối lượng của một hợp chất hữu cơ đơn giản, peak nào thường cho biết phân tử khối của chất?`,
      options: [
        "Peak cao nhất",
        "Peak có m/z nhỏ nhất",
        "Peak nằm giữa phổ",
        "Peak có m/z lớn nhất",
      ],
      answer: 3,
      explain: r`Peak có m/z lớn nhất thường là peak ion phân tử $\mathrm{[M^+]}$, có m/z bằng phân tử khối. Peak cao nhất thường là một mảnh vỡ bền của phân tử.`,
    },
    {
      kind: "tf",
      q: r`Đốt cháy hoàn toàn 4,6 g chất hữu cơ X (chứa C, H và có thể có O), thu được 8,8 g $\mathrm{CO_2}$ và 5,4 g $\mathrm{H_2O}$. Phổ khối lượng của X có peak ion phân tử ở m/z = 46. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      statements: [
        {
          text: r`X có chứa nguyên tố oxygen.`,
          answer: true,
          steps: [
            r`$n_\mathrm{C} = n_\mathrm{CO_2} = 8{,}8 : 44 = 0{,}2$ mol, nên $m_\mathrm{C} = 2{,}4$ g.`,
            r`$n_\mathrm{H} = 2n_\mathrm{H_2O} = 2 \cdot (5{,}4 : 18) = 0{,}6$ mol, nên $m_\mathrm{H} = 0{,}6$ g.`,
            r`$m_\mathrm{C} + m_\mathrm{H} = 3$ g, nhỏ hơn 4,6 g. Phần còn lại 1,6 g là oxygen. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Phần trăm khối lượng carbon trong X là khoảng 52,17%.`,
          answer: true,
          steps: [
            r`Trong 4,6 g X có 2,4 g C.`,
            r`$\%\mathrm{C} = \dfrac{2{,}4}{4{,}6} \cdot 100\% \approx 52{,}17\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Công thức đơn giản nhất của X là $\mathrm{CH_3O}$.`,
          answer: false,
          steps: [
            r`$n_\mathrm{O} = 1{,}6 : 16 = 0{,}1$ mol.`,
            r`$x : y : z = 0{,}2 : 0{,}6 : 0{,}1 = 2 : 6 : 1$.`,
            r`Công thức đơn giản nhất là $\mathrm{C_2H_6O}$, không phải $\mathrm{CH_3O}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Công thức phân tử của X khác công thức đơn giản nhất của X.`,
          answer: false,
          steps: [
            r`Công thức đơn giản nhất $\mathrm{C_2H_6O}$ có khối lượng 46.`,
            r`M = 46 nên $n = 1$: công thức phân tử cũng là $\mathrm{C_2H_6O}$. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Chất Y chứa 54,55% C; 9,09% H; còn lại là O (theo khối lượng). Phổ khối lượng của Y có peak ion phân tử ở m/z = 88. Một phân tử Y có tổng cộng bao nhiêu nguyên tử? Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      answer: "14",
      steps: [
        r`Phần trăm O: $100 - 54{,}55 - 9{,}09 = 36{,}36\%$.`,
        r`$x : y : z = \dfrac{54{,}55}{12} : \dfrac{9{,}09}{1} : \dfrac{36{,}36}{16} = 4{,}55 : 9{,}09 : 2{,}27 = 2 : 4 : 1$.`,
        r`Công thức đơn giản nhất $\mathrm{C_2H_4O}$ có khối lượng 44. $44n = 88$ nên $n = 2$.`,
        r`Công thức phân tử $\mathrm{C_4H_8O_2}$ có $4 + 8 + 2 = 14$ nguyên tử.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính phần trăm khối lượng carbon trong benzene $\mathrm{C_6H_6}$. Làm tròn kết quả đến hàng phần mười. Cho nguyên tử khối: H = 1; C = 12.`,
      answer: "92,3",
      steps: [
        r`Phân tử khối của benzene: $6 \cdot 12 + 6 \cdot 1 = 78$.`,
        r`Khối lượng carbon trong một phân tử: $6 \cdot 12 = 72$.`,
        r`$\%\mathrm{C} = \dfrac{72}{78} \cdot 100\% \approx 92{,}31\%$, làm tròn: 92,3.`,
      ],
    },
  ],
};

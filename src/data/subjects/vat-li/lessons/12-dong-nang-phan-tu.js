// Vật lí 12, chương 2: Động năng phân tử và nhiệt độ.
const r = String.raw;

export default {
  title: "Động năng phân tử và nhiệt độ",
  goals: [
    r`Viết được hệ thức $\overline{E_\text{đ}} = \dfrac{3}{2}kT$ và nói được ý nghĩa của nhiệt độ ở mức phân tử.`,
    r`Tính được hằng số Boltzmann từ $R$ và $N_A$, dùng được công thức $p = nkT$.`,
    r`Tính được tốc độ căn quân phương của phân tử khí ở một nhiệt độ cho trước.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Nhiệt kế cho ta biết một cốc nước nóng hay lạnh, nhưng nó không cho biết "nóng" nghĩa là gì ở mức phân tử. Bài trước cho thấy áp suất khí phụ thuộc vào chuyển động của phân tử, còn phương trình trạng thái lại nối áp suất với nhiệt độ. Ghép hai điều này lại, ta sẽ thấy nhiệt độ thật ra đo cái gì.`,
    },
    { type: "heading", text: "Hằng số Boltzmann và công thức p = nkT" },
    {
      type: "text",
      text: r`Một khối khí có $N$ phân tử thì có $\dfrac{N}{N_A}$ mol. Phương trình trạng thái trở thành $pV = \dfrac{N}{N_A}RT$, hay $p = \dfrac{N}{V} \cdot \dfrac{R}{N_A} \cdot T$. Ở đây $\dfrac{N}{V}$ chính là mật độ phân tử $n$, còn $\dfrac{R}{N_A}$ là tỉ số của hai hằng số nên cũng là một hằng số.`,
    },
    {
      type: "key",
      title: "Hằng số Boltzmann",
      text: r`$k = \dfrac{R}{N_A} = \dfrac{8{,}31}{6{,}02 \cdot 10^{23}} \approx 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$. Áp suất khí lí tưởng: $p = nkT$, với $n$ là mật độ phân tử ($\mathrm{m^{-3}}$) và $T$ là nhiệt độ tuyệt đối ($\mathrm{K}$).`,
    },
    { type: "heading", text: "Động năng trung bình của phân tử" },
    {
      type: "text",
      text: r`Động năng tịnh tiến trung bình của một phân tử là $\overline{E_\text{đ}} = \dfrac{1}{2}m\overline{v^2}$. Công thức áp suất ở bài trước viết lại được thành $p = \dfrac{1}{3}nm\overline{v^2} = \dfrac{2}{3}n\overline{E_\text{đ}}$. So sánh với $p = nkT$ ta có $\dfrac{2}{3}\overline{E_\text{đ}} = kT$.`,
    },
    {
      type: "key",
      title: "Động năng trung bình và nhiệt độ",
      text: r`$\overline{E_\text{đ}} = \dfrac{3}{2}kT$. Trong đó $\overline{E_\text{đ}}$ là động năng tịnh tiến trung bình của một phân tử khí ($\mathrm{J}$), $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$, $T$ là nhiệt độ tuyệt đối ($\mathrm{K}$).`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="40" y1="170" x2="305" y2="170"/><path d="M307 170l-9 -4v8z" fill="currentColor"/><line x1="40" y1="170" x2="40" y2="8"/><path d="M40 6l-4 9h8z" fill="currentColor"/><line x1="100" y1="170" x2="100" y2="175"/><line x1="160" y1="170" x2="160" y2="175"/><line x1="220" y1="170" x2="220" y2="175"/><line x1="280" y1="170" x2="280" y2="175"/><line x1="35" y1="120" x2="40" y2="120"/><line x1="35" y1="70" x2="40" y2="70"/><line x1="40" y1="170" x2="80" y2="149.3" stroke-dasharray="6 4"/><line x1="80" y1="149.3" x2="290" y2="40.6" stroke-width="2"/><g stroke-width="1" stroke-dasharray="3 3"><line x1="160" y1="170" x2="160" y2="107.9"/><line x1="40" y1="107.9" x2="160" y2="107.9"/><line x1="280" y1="170" x2="280" y2="45.8"/><line x1="40" y1="45.8" x2="280" y2="45.8"/></g><g fill="currentColor" stroke="none"><circle cx="160" cy="107.9" r="3.5"/><circle cx="280" cy="45.8" r="3.5"/></g><g font-size="12" fill="currentColor" stroke="none"><text x="24" y="124">5</text><text x="18" y="74">10</text><text x="8" y="104">6,21</text><text x="2" y="42">12,42</text><text x="28" y="186">0</text><text x="90" y="188">150</text><text x="150" y="188">300</text><text x="210" y="188">450</text><text x="270" y="188">600</text><text x="266" y="160">T (K)</text><text x="48" y="14">Động năng trung bình (10⁻²¹ J)</text></g></svg>`,
      caption: r`Động năng tịnh tiến trung bình của phân tử tỉ lệ thuận với nhiệt độ tuyệt đối: $T$ tăng gấp đôi (từ $300\ \mathrm{K}$ lên $600\ \mathrm{K}$) thì $\overline{E_\text{đ}}$ cũng tăng gấp đôi.`,
    },
    {
      type: "list",
      items: [
        r`Nhiệt độ tuyệt đối là số đo động năng tịnh tiến trung bình của các phân tử: khí càng nóng, phân tử chuyển động càng nhanh.`,
        r`$\overline{E_\text{đ}}$ chỉ phụ thuộc nhiệt độ, không phụ thuộc loại khí, áp suất hay thể tích. Ở cùng nhiệt độ, phân tử hydrogen và phân tử oxygen có động năng trung bình như nhau.`,
        r`Đây là giá trị trung bình của rất nhiều phân tử. Từng phân tử riêng lẻ có động năng lớn hơn hoặc nhỏ hơn giá trị này và thay đổi liên tục sau mỗi va chạm.`,
      ],
    },
    { type: "heading", text: "Tốc độ căn quân phương" },
    {
      type: "text",
      text: r`Từ $\dfrac{1}{2}m\overline{v^2} = \dfrac{3}{2}kT$ suy ra $\overline{v^2} = \dfrac{3kT}{m}$. Căn bậc hai của $\overline{v^2}$ gọi là tốc độ căn quân phương, cho ta biết cỡ tốc độ của các phân tử khí. Nhân cả tử và mẫu với $N_A$ thì $kN_A = R$ và $mN_A = M$, nên có thể tính theo khối lượng mol.`,
    },
    {
      type: "key",
      title: "Tốc độ căn quân phương",
      text: r`$\sqrt{\overline{v^2}} = \sqrt{\dfrac{3kT}{m}} = \sqrt{\dfrac{3RT}{M}}$. Trong đó $m$ là khối lượng một phân tử ($\mathrm{kg}$), $M$ là khối lượng mol tính theo $\mathrm{kg/mol}$, $T$ tính theo $\mathrm{K}$, kết quả theo $\mathrm{m/s}$.`,
    },
    {
      type: "table",
      table: {
        head: [r`Khí ở $300\ \mathrm{K}$`, r`$\mathrm{H_2}$`, "He", r`$\mathrm{N_2}$`, r`$\mathrm{O_2}$`, r`$\mathrm{CO_2}$`],
        rows: [
          [r`$M$ ($\mathrm{g/mol}$)`, "2", "4", "28", "32", "44"],
          [r`Tốc độ căn quân phương ($\mathrm{m/s}$)`, r`$1\,934$`, r`$1\,367$`, "517", "483", "412"],
        ],
      },
    },
    {
      type: "text",
      text: r`Ở cùng nhiệt độ, các phân tử có cùng động năng trung bình, nên phân tử càng nhẹ thì chuyển động càng nhanh. Phân tử hydrogen nhẹ hơn phân tử oxygen $16$ lần nên nhanh hơn $\sqrt{16} = 4$ lần.`,
    },
    {
      type: "example",
      q: r`Tính động năng tịnh tiến trung bình của một phân tử không khí ở $27\ ^\circ\mathrm{C}$. Lấy $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$.`,
      steps: [
        r`Đổi nhiệt độ: $T = 27 + 273 = 300\ \mathrm{K}$.`,
        r`$\overline{E_\text{đ}} = \dfrac{3}{2}kT = \dfrac{3}{2} \cdot 1{,}38 \cdot 10^{-23} \cdot 300$.`,
        r`Kết quả: $\overline{E_\text{đ}} = 6{,}21 \cdot 10^{-21}\ \mathrm{J}$. Kết quả này đúng cho mọi chất khí ở $27\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      type: "example",
      q: r`Tính tốc độ căn quân phương của phân tử nitrogen ($M = 28\ \mathrm{g/mol}$) ở $27\ ^\circ\mathrm{C}$. Lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$.`,
      steps: [
        r`Đổi đơn vị: $T = 300\ \mathrm{K}$; $M = 28\ \mathrm{g/mol} = 0{,}028\ \mathrm{kg/mol}$.`,
        r`$\overline{v^2} = \dfrac{3RT}{M} = \dfrac{3 \cdot 8{,}31 \cdot 300}{0{,}028} \approx 2{,}67 \cdot 10^5\ \mathrm{m^2/s^2}$.`,
        r`Lấy căn bậc hai: $\sqrt{\overline{v^2}} \approx 517\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "example",
      q: r`Không khí trong phòng có áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$ và nhiệt độ $300\ \mathrm{K}$. Lấy $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$. Trong $1\ \mathrm{cm^3}$ không khí có khoảng bao nhiêu phân tử?`,
      steps: [
        r`Từ $p = nkT$ suy ra mật độ phân tử $n = \dfrac{p}{kT}$.`,
        r`$n = \dfrac{1{,}0 \cdot 10^5}{1{,}38 \cdot 10^{-23} \cdot 300} \approx 2{,}4 \cdot 10^{25}\ \mathrm{m^{-3}}$.`,
        r`$1\ \mathrm{cm^3} = 10^{-6}\ \mathrm{m^3}$, nên số phân tử trong $1\ \mathrm{cm^3}$ là $2{,}4 \cdot 10^{25} \cdot 10^{-6}$.`,
        r`Kết quả: khoảng $2{,}4 \cdot 10^{19}$ phân tử.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Hằng số Boltzmann $k = \dfrac{R}{N_A} \approx 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$. Áp suất khí lí tưởng $p = nkT$ với $n$ là mật độ phân tử. Động năng tịnh tiến trung bình của phân tử $\overline{E_\text{đ}} = \dfrac{3}{2}kT$, chỉ phụ thuộc nhiệt độ tuyệt đối. Tốc độ căn quân phương $\sqrt{\overline{v^2}} = \sqrt{\dfrac{3kT}{m}} = \sqrt{\dfrac{3RT}{M}}$, với $M$ tính theo $\mathrm{kg/mol}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: thay nhiệt độ Celsius vào $\dfrac{3}{2}kT$. Nhiệt độ từ $27\ ^\circ\mathrm{C}$ lên $54\ ^\circ\mathrm{C}$ không làm động năng trung bình tăng gấp đôi.`,
        r`Lỗi hay gặp: để $M$ theo $\mathrm{g/mol}$ khi tính tốc độ. Phải đổi sang $\mathrm{kg/mol}$, ví dụ $32\ \mathrm{g/mol} = 0{,}032\ \mathrm{kg/mol}$.`,
        r`Lỗi hay gặp: cho rằng nhiệt độ tăng $4$ lần thì tốc độ tăng $4$ lần. Tốc độ tỉ lệ với $\sqrt{T}$ nên chỉ tăng $2$ lần.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Động năng tịnh tiến trung bình của phân tử khí lí tưởng phụ thuộc vào`,
      options: [
        r`nhiệt độ tuyệt đối của khí.`,
        r`áp suất và thể tích của khí.`,
        r`khối lượng của mỗi phân tử khí.`,
        r`số phân tử khí trong bình.`,
      ],
      answer: 0,
      explain: r`$\overline{E_\text{đ}} = \dfrac{3}{2}kT$ với $k$ là hằng số, nên động năng tịnh tiến trung bình chỉ phụ thuộc nhiệt độ tuyệt đối $T$, không phụ thuộc loại khí hay lượng khí.`,
    },
    {
      kind: "choice",
      q: r`Nung nóng một lượng khí lí tưởng từ $27\ ^\circ\mathrm{C}$ lên $327\ ^\circ\mathrm{C}$. Động năng tịnh tiến trung bình của phân tử khí tăng xấp xỉ bao nhiêu lần?`,
      options: [r`$12{,}1$ lần.`, r`$1{,}41$ lần.`, r`$4$ lần.`, r`$2$ lần.`],
      answer: 3,
      steps: [
        r`Đổi sang kelvin: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 327 + 273 = 600\ \mathrm{K}$.`,
        r`$\overline{E_\text{đ}}$ tỉ lệ thuận với $T$, nên tỉ số động năng bằng $\dfrac{T_2}{T_1} = \dfrac{600}{300} = 2$.`,
        r`Động năng trung bình tăng $2$ lần. Lấy $\dfrac{327}{27} \approx 12{,}1$ là sai vì chưa đổi sang kelvin; $1{,}41$ là số lần tăng của tốc độ căn quân phương.`,
      ],
    },
    {
      kind: "tf",
      q: r`Bình thứ nhất chứa khí helium ($M = 4\ \mathrm{g/mol}$), bình thứ hai chứa khí oxygen ($M = 32\ \mathrm{g/mol}$). Khí trong hai bình có cùng nhiệt độ $300\ \mathrm{K}$ và cùng áp suất. Coi cả hai là khí lí tưởng.`,
      statements: [
        {
          text: r`Mật độ phân tử khí trong hai bình bằng nhau.`,
          answer: true,
          explain: r`Từ $p = nkT$ suy ra $n = \dfrac{p}{kT}$. Hai bình cùng $p$ và cùng $T$ nên có cùng mật độ phân tử, dù là hai khí khác nhau.`,
        },
        {
          text: r`Động năng tịnh tiến trung bình của một nguyên tử helium bằng của một phân tử oxygen.`,
          answer: true,
          explain: r`$\overline{E_\text{đ}} = \dfrac{3}{2}kT$ chỉ phụ thuộc nhiệt độ. Hai khí cùng ở $300\ \mathrm{K}$ nên động năng trung bình bằng nhau.`,
        },
        {
          text: r`Tốc độ căn quân phương của nguyên tử helium bằng của phân tử oxygen.`,
          answer: false,
          explain: r`$\sqrt{\overline{v^2}} = \sqrt{\dfrac{3RT}{M}}$. Cùng nhiệt độ nhưng $M$ khác nhau nên tốc độ khác nhau: nguyên tử helium nhẹ hơn nên nhanh hơn.`,
        },
        {
          text: r`Tốc độ căn quân phương của nguyên tử helium lớn gấp $8$ lần của phân tử oxygen.`,
          answer: false,
          steps: [
            r`Cùng $T$: tốc độ căn quân phương tỉ lệ với $\dfrac{1}{\sqrt{M}}$.`,
            r`Tỉ số tốc độ của helium so với oxygen: $\sqrt{\dfrac{32}{4}} = \sqrt{8} \approx 2{,}83$.`,
            r`Helium nhanh gấp khoảng $2{,}83$ lần, không phải $8$ lần. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Nhiệt độ cơ thể người khoảng $37\ ^\circ\mathrm{C}$. Lấy $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$ và $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Động năng tịnh tiến trung bình của một phân tử khí trong phổi ở nhiệt độ này là $x \cdot 10^{-21}\ \mathrm{J}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "6,4",
      steps: [
        r`Đổi nhiệt độ: $T = 37 + 273 = 310\ \mathrm{K}$.`,
        r`$\overline{E_\text{đ}} = \dfrac{3}{2}kT = \dfrac{3}{2} \cdot 1{,}38 \cdot 10^{-23} \cdot 310$.`,
        r`$\overline{E_\text{đ}} = 6{,}417 \cdot 10^{-21}\ \mathrm{J}$.`,
        r`Làm tròn đến hàng phần mười: $x = 6{,}4$.`,
      ],
    },
    {
      kind: "short",
      q: r`Tính tốc độ căn quân phương của phân tử oxygen ($M = 32\ \mathrm{g/mol}$) ở $47\ ^\circ\mathrm{C}$ theo đơn vị m/s (làm tròn đến hàng đơn vị). Lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$ và $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
      answer: "499",
      steps: [
        r`Đổi đơn vị: $T = 47 + 273 = 320\ \mathrm{K}$; $M = 0{,}032\ \mathrm{kg/mol}$.`,
        r`$\overline{v^2} = \dfrac{3RT}{M} = \dfrac{3 \cdot 8{,}31 \cdot 320}{0{,}032} = 249\,300\ \mathrm{m^2/s^2}$.`,
        r`Lấy căn bậc hai: $\sqrt{249\,300} \approx 499{,}3\ \mathrm{m/s}$.`,
        r`Làm tròn đến hàng đơn vị: $499\ \mathrm{m/s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một buồng chân không trong phòng thí nghiệm được hút đến áp suất $1{,}0 \cdot 10^{-5}\ \mathrm{Pa}$ ở nhiệt độ $300\ \mathrm{K}$. Lấy $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$. Số phân tử khí còn lại trong mỗi $\mathrm{cm^3}$ của buồng là $x \cdot 10^9$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "2,4",
      steps: [
        r`Từ $p = nkT$ suy ra $n = \dfrac{p}{kT} = \dfrac{1{,}0 \cdot 10^{-5}}{1{,}38 \cdot 10^{-23} \cdot 300}$.`,
        r`$n \approx 2{,}415 \cdot 10^{15}\ \mathrm{m^{-3}}$.`,
        r`$1\ \mathrm{cm^3} = 10^{-6}\ \mathrm{m^3}$, nên trong $1\ \mathrm{cm^3}$ có $2{,}415 \cdot 10^{15} \cdot 10^{-6} = 2{,}415 \cdot 10^9$ phân tử.`,
        r`Làm tròn đến hàng phần mười: $x = 2{,}4$. Dù là chân không cao, mỗi $\mathrm{cm^3}$ vẫn còn hàng tỉ phân tử.`,
      ],
    },
  ],
};

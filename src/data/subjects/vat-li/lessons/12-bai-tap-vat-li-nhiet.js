// Vật lí 12, chương 1: Bài tập tổng hợp về vật lí nhiệt: cân bằng nhiệt và đồ thị.
const r = String.raw;

export default {
  title: "Bài tập tổng hợp về vật lí nhiệt: cân bằng nhiệt và đồ thị",
  goals: [
    r`Lập và giải được phương trình cân bằng nhiệt cho hai vật trao đổi nhiệt với nhau.`,
    r`Tính được nhiệt lượng trong quá trình có nhiều giai đoạn: làm nóng, nóng chảy, hoá hơi.`,
    r`Đọc được đồ thị nhiệt độ theo thời gian để tìm nhiệt dung riêng, nhiệt nóng chảy riêng.`,
    r`Tính được hiệu suất của một thiết bị đun nóng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Pha nước tắm cho em bé, mẹ đổ nước sôi vào chậu nước lạnh rồi lấy tay thử. Nếu biết khối lượng và nhiệt độ của từng phần nước, em có thể tính trước nhiệt độ của chậu nước mà không cần thử. Bài này gom các công thức của cả chương để giải những bài toán như vậy.`,
    },
    { type: "heading", text: "Phương trình cân bằng nhiệt" },
    {
      type: "key",
      title: "Phương trình cân bằng nhiệt",
      text: r`Khi các vật chỉ trao đổi nhiệt với nhau (không trao đổi nhiệt với môi trường), tổng nhiệt lượng các vật nóng toả ra ($Q_{\text{ra}}$) bằng tổng nhiệt lượng các vật lạnh thu vào ($Q_{\text{thu}}$): $Q_{\text{ra}} = Q_{\text{thu}}$. Quá trình dừng lại khi các vật có cùng nhiệt độ $t$, gọi là nhiệt độ cân bằng.`,
    },
    {
      type: "list",
      items: [
        r`Bước 1: xác định vật nào toả nhiệt (nhiệt độ đầu cao hơn), vật nào thu nhiệt.`,
        r`Bước 2: viết nhiệt lượng của từng vật, luôn lấy nhiệt độ cao trừ nhiệt độ thấp để được số dương. Vật toả: $Q_{\text{ra}} = m_1c_1(t_1 - t)$. Vật thu: $Q_{\text{thu}} = m_2c_2(t - t_2)$.`,
        r`Bước 3: nếu có vật chuyển thể thì cộng thêm $\lambda m$ hoặc $Lm$ vào đúng vế.`,
        r`Bước 4: cho $Q_{\text{ra}} = Q_{\text{thu}}$ rồi giải tìm ẩn. Kiểm tra lại: nhiệt độ cân bằng phải nằm giữa hai nhiệt độ ban đầu.`,
      ],
    },
    {
      type: "example",
      q: r`Để xác định nhiệt dung riêng của nhôm, người ta thả một miếng nhôm khối lượng $0{,}21\ \mathrm{kg}$ đã được nung đến $100\ ^\circ\mathrm{C}$ vào bình cách nhiệt chứa $0{,}22\ \mathrm{kg}$ nước ở $16\ ^\circ\mathrm{C}$. Nhiệt độ khi cân bằng là $30\ ^\circ\mathrm{C}$. Bỏ qua nhiệt lượng truyền cho bình. Nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Tính nhiệt dung riêng của nhôm.`,
      steps: [
        r`Nhôm toả nhiệt (từ $100\ ^\circ\mathrm{C}$ xuống $30\ ^\circ\mathrm{C}$), nước thu nhiệt (từ $16\ ^\circ\mathrm{C}$ lên $30\ ^\circ\mathrm{C}$).`,
        r`$Q_{\text{thu}} = 0{,}22 \cdot 4\,200 \cdot (30 - 16) = 12\,936\ \mathrm{J}$.`,
        r`$Q_{\text{ra}} = 0{,}21 \cdot c \cdot (100 - 30) = 14{,}7c$.`,
        r`Cân bằng nhiệt: $14{,}7c = 12\,936$.`,
        r`$c = \dfrac{12\,936}{14{,}7} = 880\ \mathrm{J/(kg \cdot K)}$.`,
      ],
    },
    { type: "heading", text: "Bài toán nhiều giai đoạn" },
    {
      type: "text",
      text: r`Khi một vật vừa thay đổi nhiệt độ vừa chuyển thể, ta chia quá trình thành từng giai đoạn. Giai đoạn nhiệt độ thay đổi dùng $Q = mc\Delta T$ (với nhiệt dung riêng của đúng thể đang xét). Giai đoạn chuyển thể, nhiệt độ không đổi, dùng $Q = \lambda m$ hoặc $Q = Lm$. Nhiệt lượng tổng cộng bằng tổng nhiệt lượng các giai đoạn.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,180 H322"/><path d="M46,180 V14"/><path d="M43,150 h6 M43,50 h6"/></g><path d="M328,180 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M46,50 H170"/></g><polyline points="46,170 70,150 125,150 170,50 300,50" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><g text-anchor="end"><text x="39" y="174">−20</text><text x="39" y="154">0</text><text x="39" y="54">100</text></g><text x="330" y="200" text-anchor="end">Thời gian</text><text x="56" y="18">T (°C)</text><text x="66" y="170">Q₁ = mc₁Δt</text><text x="98" y="143" text-anchor="middle">Q₂ = λm</text><text x="156" y="104">Q₃ = mc₂Δt</text><text x="235" y="43" text-anchor="middle">Q₄ = Lm</text></svg>`,
      caption: r`Nước đá ở −20 °C được cấp nhiệt đều cho đến khi hoá hơi hết. Hai đoạn nằm ngang là hai lần chuyển thể. Ở đây c₁ là nhiệt dung riêng của nước đá, c₂ là của nước.`,
    },
    {
      type: "example",
      q: r`Tính nhiệt lượng cần cung cấp để $0{,}2\ \mathrm{kg}$ nước đá ở $-10\ ^\circ\mathrm{C}$ biến hoàn toàn thành hơi nước ở $100\ ^\circ\mathrm{C}$. Biết nhiệt dung riêng của nước đá là $2\,100\ \mathrm{J/(kg \cdot K)}$, của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$; nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$; nhiệt hoá hơi riêng của nước là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$.`,
      steps: [
        r`Nước đá nóng lên đến $0\ ^\circ\mathrm{C}$: $Q_1 = 0{,}2 \cdot 2\,100 \cdot 10 = 4\,200\ \mathrm{J}$.`,
        r`Nước đá nóng chảy ở $0\ ^\circ\mathrm{C}$: $Q_2 = 3{,}34 \cdot 10^5 \cdot 0{,}2 = 66\,800\ \mathrm{J}$.`,
        r`Nước nóng lên từ $0\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$: $Q_3 = 0{,}2 \cdot 4\,200 \cdot 100 = 84\,000\ \mathrm{J}$.`,
        r`Nước hoá hơi ở $100\ ^\circ\mathrm{C}$: $Q_4 = 2{,}26 \cdot 10^6 \cdot 0{,}2 = 452\,000\ \mathrm{J}$.`,
        r`Tổng: $Q = 4\,200 + 66\,800 + 84\,000 + 452\,000 = 607\,000\ \mathrm{J}$.`,
        r`Vậy cần $607\ \mathrm{kJ}$, trong đó phần hoá hơi chiếm nhiều nhất.`,
      ],
    },
    { type: "heading", text: "Đọc đồ thị nhiệt độ theo thời gian" },
    {
      type: "text",
      text: r`Khi nguồn nhiệt có công suất $\mathcal{P}$ không đổi, nhiệt lượng vật nhận trong thời gian $\tau$ là $Q = \mathcal{P}\tau$. Nhờ đó, trục thời gian của đồ thị cho ta biết nhiệt lượng.`,
    },
    {
      type: "list",
      items: [
        r`Đoạn đi lên: vật đang nóng lên, $\mathcal{P}\tau = mc\Delta T$. Đọc $\tau$ và $\Delta T$ của đoạn đó để tìm $c$. Đoạn càng dốc thì $mc$ càng nhỏ.`,
        r`Đoạn nằm ngang: vật đang chuyển thể, $\mathcal{P}\tau = \lambda m$ (nóng chảy) hoặc $\mathcal{P}\tau = Lm$ (sôi). Độ cao của đoạn này cho nhiệt độ nóng chảy hoặc nhiệt độ sôi.`,
        r`Luôn lấy $\tau$ là độ dài của riêng đoạn đang xét, không phải thời điểm cuối đoạn. Đổi phút sang giây trước khi tính.`,
      ],
    },
    {
      type: "example",
      q: r`Một lò nung nhỏ có công suất $200\ \mathrm{W}$ nung $0{,}5\ \mathrm{kg}$ một chất rắn kết tinh. Đồ thị nhiệt độ theo thời gian như hình. Coi chất nhận toàn bộ nhiệt lượng của lò. Tính nhiệt dung riêng của chất ở thể rắn và nhiệt nóng chảy riêng của chất.`,
      figure: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1.5"><path d="M71.4,169 v6"/><path d="M96.8,169 v6"/><path d="M122.2,169 v6"/><path d="M147.6,169 v6"/><path d="M173,169 v6"/><path d="M198.4,169 v6"/><path d="M223.8,169 v6"/><path d="M249.2,169 v6"/><path d="M274.6,169 v6"/><path d="M300,169 v6"/><path d="M43,148.3 h6"/><path d="M43,124.7 h6"/><path d="M43,101 h6"/><path d="M43,77.3 h6"/><path d="M43,53.7 h6"/><path d="M43,30 h6"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M46,77.3 H96.8 V172"/><path d="M46,77.3 H223.8 V172"/><path d="M46,41.8 H274.6 V172"/></g><g text-anchor="middle"><text x="46" y="188">0</text><text x="71.4" y="188">1</text><text x="96.8" y="188">2</text><text x="122.2" y="188">3</text><text x="147.6" y="188">4</text><text x="173" y="188">5</text><text x="198.4" y="188">6</text><text x="223.8" y="188">7</text><text x="249.2" y="188">8</text><text x="274.6" y="188">9</text><text x="300" y="188">10</text></g><g text-anchor="end"><text x="39" y="152.3">20</text><text x="39" y="128.7">40</text><text x="39" y="105">60</text><text x="39" y="81.3">80</text><text x="39" y="57.7">100</text><text x="39" y="34">120</text></g><text x="330" y="204" text-anchor="end">t (phút)</text><text x="56" y="18">T (°C)</text><polyline points="46,148.3 96.8,77.3 223.8,77.3 274.6,41.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="148.3" r="3"/><circle cx="96.8" cy="77.3" r="3"/><circle cx="223.8" cy="77.3" r="3"/><circle cx="274.6" cy="41.8" r="3"/></svg>`,
      steps: [
        r`Đoạn đi lên đầu tiên (thể rắn): từ phút 0 đến phút 2, tức $\tau_1 = 120\ \mathrm{s}$; nhiệt độ tăng từ $20\ ^\circ\mathrm{C}$ lên $80\ ^\circ\mathrm{C}$, tức $\Delta T = 60\ \mathrm{K}$.`,
        r`Nhiệt lượng nhận trong đoạn này: $Q_1 = \mathcal{P}\tau_1 = 200 \cdot 120 = 24\,000\ \mathrm{J}$.`,
        r`$c = \dfrac{Q_1}{m\Delta T} = \dfrac{24\,000}{0{,}5 \cdot 60} = 800\ \mathrm{J/(kg \cdot K)}$.`,
        r`Đoạn nằm ngang (đang nóng chảy ở $80\ ^\circ\mathrm{C}$): từ phút 2 đến phút 7, tức $\tau_2 = 5$ phút $= 300\ \mathrm{s}$.`,
        r`Nhiệt lượng nhận trong đoạn này: $Q_2 = \mathcal{P}\tau_2 = 200 \cdot 300 = 60\,000\ \mathrm{J}$.`,
        r`$\lambda = \dfrac{Q_2}{m} = \dfrac{60\,000}{0{,}5} = 120\,000\ \mathrm{J/kg} = 1{,}2 \cdot 10^5\ \mathrm{J/kg}$.`,
      ],
    },
    { type: "heading", text: "Hiệu suất" },
    {
      type: "key",
      title: "Hiệu suất của thiết bị đun nóng",
      text: r`Hiệu suất là tỉ số giữa nhiệt lượng có ích và năng lượng toàn phần mà thiết bị tiêu thụ: $H = \dfrac{Q_{\text{ích}}}{Q_{\text{tp}}} \cdot 100\%$. Với ấm điện, bếp điện: $Q_{\text{tp}} = \mathcal{P}\tau$ là điện năng tiêu thụ, $Q_{\text{ích}}$ là nhiệt lượng nước nhận được. Hiệu suất luôn nhỏ hơn $100\%$ vì một phần năng lượng làm nóng vỏ ấm và toả ra không khí.`,
    },
    {
      type: "example",
      q: r`Một ấm điện có công suất $1\,500\ \mathrm{W}$ đun $1{,}2\ \mathrm{kg}$ nước từ $25\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$ hết 5 phút. Nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Tính hiệu suất của ấm.`,
      steps: [
        r`Nhiệt lượng có ích: $Q_{\text{ích}} = mc\Delta T = 1{,}2 \cdot 4\,200 \cdot 75 = 378\,000\ \mathrm{J}$.`,
        r`Đổi $\tau = 5$ phút $= 300\ \mathrm{s}$.`,
        r`Điện năng tiêu thụ: $Q_{\text{tp}} = \mathcal{P}\tau = 1\,500 \cdot 300 = 450\,000\ \mathrm{J}$.`,
        r`$H = \dfrac{378\,000}{450\,000} \cdot 100\% = 84\%$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Hệ không trao đổi nhiệt với môi trường: $Q_{\text{ra}} = Q_{\text{thu}}$, các vật cuối cùng có cùng nhiệt độ. Quá trình nhiều giai đoạn: nhiệt độ thay đổi dùng $mc\Delta T$, chuyển thể dùng $\lambda m$ hoặc $Lm$, rồi cộng lại. Nguồn nhiệt công suất không đổi: $Q = \mathcal{P}\tau$; trên đồ thị, đoạn đi lên cho $c$, đoạn nằm ngang cho $\lambda$ hoặc $L$. Hiệu suất: $H = \dfrac{Q_{\text{ích}}}{Q_{\text{tp}}} \cdot 100\%$.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Lấy trung bình cộng hai nhiệt độ làm nhiệt độ cân bằng. Cách này chỉ đúng khi hai vật có $mc$ bằng nhau.`,
        r`Quên nhiệt lượng nóng chảy khi thả nước đá vào nước: nước đá phải tan ($\lambda m$) rồi phần nước mới tan còn nóng lên tiếp ($mc\Delta T$).`,
        r`Đọc đồ thị lấy thời điểm cuối đoạn thay cho độ dài đoạn.`,
        r`Đảo ngược tỉ số hiệu suất. Nếu tính ra $H > 100\%$ thì chắc chắn đã chia ngược.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đổ $3\ \mathrm{kg}$ nước ở $80\ ^\circ\mathrm{C}$ vào $5\ \mathrm{kg}$ nước ở $20\ ^\circ\mathrm{C}$. Bỏ qua sự trao đổi nhiệt với bình chứa và môi trường. Nhiệt độ của nước khi cân bằng nhiệt là`,
      options: [r`$50\ ^\circ\mathrm{C}$.`, r`$42{,}5\ ^\circ\mathrm{C}$.`, r`$57{,}5\ ^\circ\mathrm{C}$.`, r`$60\ ^\circ\mathrm{C}$.`],
      answer: 1,
      steps: [
        r`Gọi $t$ là nhiệt độ cân bằng. Nước nóng toả: $Q_{\text{ra}} = 3c(80 - t)$. Nước lạnh thu: $Q_{\text{thu}} = 5c(t - 20)$.`,
        r`Cân bằng nhiệt: $3(80 - t) = 5(t - 20)$.`,
        r`$240 - 3t = 5t - 100 \Rightarrow 8t = 340$.`,
        r`$t = 42{,}5\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Nhiệt lượng cần cung cấp để $0{,}1\ \mathrm{kg}$ nước đá ở $0\ ^\circ\mathrm{C}$ tan hết rồi nóng lên thành nước ở $50\ ^\circ\mathrm{C}$ là bao nhiêu? Biết nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$, nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$.`,
      options: [r`$21{,}0\ \mathrm{kJ}$.`, r`$33{,}4\ \mathrm{kJ}$.`, r`$54{,}4\ \mathrm{kJ}$.`, r`$12{,}4\ \mathrm{kJ}$.`],
      answer: 2,
      steps: [
        r`Nóng chảy ở $0\ ^\circ\mathrm{C}$: $Q_1 = \lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}1 = 33\,400\ \mathrm{J}$.`,
        r`Nước nóng lên từ $0\ ^\circ\mathrm{C}$ đến $50\ ^\circ\mathrm{C}$: $Q_2 = mc\Delta T = 0{,}1 \cdot 4\,200 \cdot 50 = 21\,000\ \mathrm{J}$.`,
        r`$Q = Q_1 + Q_2 = 54\,400\ \mathrm{J} = 54{,}4\ \mathrm{kJ}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một dây nung có công suất không đổi $120\ \mathrm{W}$ cấp nhiệt cho $0{,}2\ \mathrm{kg}$ một chất rắn kết tinh Y đặt trong bình cách nhiệt. Đồ thị nhiệt độ của Y theo thời gian như hình. Coi Y nhận toàn bộ nhiệt lượng dây nung toả ra.`,
      figure: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1.5"><path d="M96.8,169 v6"/><path d="M147.6,169 v6"/><path d="M198.4,169 v6"/><path d="M249.2,169 v6"/><path d="M300,169 v6"/><path d="M43,143.6 h6"/><path d="M43,115.2 h6"/><path d="M43,86.8 h6"/><path d="M43,58.4 h6"/><path d="M43,30 h6"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M46,58.4 H96.8 V172"/><path d="M46,58.4 H249.2 V172"/><path d="M46,30 H300 V172"/></g><g text-anchor="middle"><text x="46" y="188">0</text><text x="96.8" y="188">100</text><text x="147.6" y="188">200</text><text x="198.4" y="188">300</text><text x="249.2" y="188">400</text><text x="300" y="188">500</text></g><g text-anchor="end"><text x="39" y="147.6">20</text><text x="39" y="119.2">40</text><text x="39" y="90.8">60</text><text x="39" y="62.4">80</text><text x="39" y="34">100</text></g><text x="330" y="204" text-anchor="end">t (s)</text><text x="56" y="18">T (°C)</text><polyline points="46,129.4 96.8,58.4 249.2,58.4 300,30" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="129.4" r="3"/><circle cx="96.8" cy="58.4" r="3"/><circle cx="249.2" cy="58.4" r="3"/><circle cx="300" cy="30" r="3"/></svg>`,
      statements: [
        {
          text: r`Nhiệt độ nóng chảy của Y là $80\ ^\circ\mathrm{C}$.`,
          answer: true,
          explain: r`Đoạn nằm ngang của đồ thị ở $80\ ^\circ\mathrm{C}$ là lúc Y đang nóng chảy.`,
        },
        {
          text: r`Nhiệt dung riêng của Y ở thể rắn là $1\,200\ \mathrm{J/(kg \cdot K)}$.`,
          answer: true,
          steps: [
            r`Thể rắn: từ $0$ đến $100\ \mathrm{s}$, nhiệt độ tăng từ $30\ ^\circ\mathrm{C}$ lên $80\ ^\circ\mathrm{C}$, $\Delta T = 50\ \mathrm{K}$.`,
            r`$Q = \mathcal{P}\tau = 120 \cdot 100 = 12\,000\ \mathrm{J}$.`,
            r`$c = \dfrac{Q}{m\Delta T} = \dfrac{12\,000}{0{,}2 \cdot 50} = 1\,200\ \mathrm{J/(kg \cdot K)}$.`,
          ],
        },
        {
          text: r`Nhiệt nóng chảy riêng của Y là $2{,}4 \cdot 10^5\ \mathrm{J/kg}$.`,
          answer: false,
          steps: [
            r`Y nóng chảy từ $100\ \mathrm{s}$ đến $400\ \mathrm{s}$, tức là trong $\tau = 300\ \mathrm{s}$ (không phải $400\ \mathrm{s}$).`,
            r`$Q = \mathcal{P}\tau = 120 \cdot 300 = 36\,000\ \mathrm{J}$.`,
            r`$\lambda = \dfrac{Q}{m} = \dfrac{36\,000}{0{,}2} = 1{,}8 \cdot 10^5\ \mathrm{J/kg}$.`,
          ],
        },
        {
          text: r`Nhiệt dung riêng của Y ở thể lỏng nhỏ hơn ở thể rắn.`,
          answer: false,
          steps: [
            r`Thể lỏng: từ $400\ \mathrm{s}$ đến $500\ \mathrm{s}$, nhiệt độ tăng từ $80\ ^\circ\mathrm{C}$ lên $100\ ^\circ\mathrm{C}$, $\Delta T = 20\ \mathrm{K}$.`,
            r`Nhiệt dung riêng của Y ở thể lỏng: $c = \dfrac{120 \cdot 100}{0{,}2 \cdot 20} = 3\,000\ \mathrm{J/(kg \cdot K)}$.`,
            r`$3\,000 > 1\,200$ nên nhiệt dung riêng ở thể lỏng lớn hơn ở thể rắn. Nhìn đồ thị cũng thấy: đoạn thể lỏng kém dốc hơn.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bếp điện có công suất $1\,000\ \mathrm{W}$ đun $1{,}5\ \mathrm{kg}$ nước từ $20\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$ hết 10 phút 30 giây. Nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Hiệu suất của bếp là bao nhiêu phần trăm?`,
      answer: "80",
      steps: [
        r`Nhiệt lượng có ích: $Q_{\text{ích}} = mc\Delta T = 1{,}5 \cdot 4\,200 \cdot 80 = 504\,000\ \mathrm{J}$.`,
        r`Đổi $\tau = 10$ phút $30$ giây $= 630\ \mathrm{s}$.`,
        r`Điện năng tiêu thụ: $Q_{\text{tp}} = \mathcal{P}\tau = 1\,000 \cdot 630 = 630\,000\ \mathrm{J}$.`,
        r`$H = \dfrac{504\,000}{630\,000} \cdot 100\% = 80\%$.`,
      ],
    },
    {
      kind: "short",
      q: r`Thả $0{,}1\ \mathrm{kg}$ nước đá ở $0\ ^\circ\mathrm{C}$ vào bình cách nhiệt chứa $0{,}5\ \mathrm{kg}$ nước ở $40\ ^\circ\mathrm{C}$. Nước đá tan hết. Bỏ qua nhiệt lượng truyền cho bình. Biết nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$, nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Nhiệt độ của nước trong bình khi cân bằng nhiệt là bao nhiêu $^\circ\mathrm{C}$? Làm tròn kết quả đến hàng phần mười.`,
      answer: "20,1",
      steps: [
        r`Gọi $t$ là nhiệt độ cân bằng. Nước ấm toả: $Q_{\text{ra}} = 0{,}5 \cdot 4\,200 \cdot (40 - t) = 84\,000 - 2\,100t$.`,
        r`Nước đá thu để tan hết: $\lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}1 = 33\,400\ \mathrm{J}$.`,
        r`Phần nước vừa tan nóng lên từ $0\ ^\circ\mathrm{C}$ đến $t$: $0{,}1 \cdot 4\,200 \cdot t = 420t$.`,
        r`Cân bằng nhiệt: $84\,000 - 2\,100t = 33\,400 + 420t$.`,
        r`$2\,520t = 50\,600 \Rightarrow t \approx 20{,}08\ ^\circ\mathrm{C}$.`,
        r`Làm tròn: $t \approx 20{,}1\ ^\circ\mathrm{C}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Dùng cùng một bếp có công suất không đổi lần lượt đun hai chất lỏng X và Y có cùng khối lượng, cùng nhiệt độ ban đầu (chưa chất nào sôi, bỏ qua hao phí). Trên đồ thị nhiệt độ theo thời gian vẽ trên cùng một hệ trục, đường của X dốc hơn đường của Y. Kết luận nào sau đây đúng?`,
      options: [
        r`Nhiệt dung riêng của X lớn hơn của Y.`,
        r`Mỗi giây X nhận được nhiệt lượng nhiều hơn Y.`,
        r`Nhiệt độ sôi của X cao hơn của Y.`,
        r`Nhiệt dung riêng của X nhỏ hơn của Y.`,
      ],
      answer: 3,
      explain: r`Cùng bếp nên mỗi giây hai chất nhận nhiệt lượng như nhau. Từ $\mathcal{P}\tau = mc\Delta T$, cùng $\mathcal{P}$, $\tau$ và $m$ thì chất có $c$ nhỏ hơn nóng lên nhiều hơn, tức là đường dốc hơn. Vậy nhiệt dung riêng của X nhỏ hơn của Y. Đồ thị này chưa cho biết gì về nhiệt độ sôi.`,
    },
  ],
};

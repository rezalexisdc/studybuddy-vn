// Vật lí 12, chương 1: Nhiệt dung riêng.
const r = String.raw;

export default {
  title: "Nhiệt dung riêng",
  goals: [
    r`Nêu được định nghĩa và đơn vị của nhiệt dung riêng.`,
    r`Tính được nhiệt lượng bằng công thức $Q = mc\Delta T$.`,
    r`Mô tả được thí nghiệm đo nhiệt dung riêng của nước và xử lí được số liệu của thí nghiệm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Trưa hè ở bãi biển, cát nóng bỏng chân trong khi nước biển vẫn mát. Cả hai cùng nhận nắng như nhau. Vậy vì sao cát nóng lên nhanh hơn nước nhiều đến thế?`,
    },
    { type: "heading", text: "Nhiệt lượng làm nóng một vật phụ thuộc vào gì?" },
    {
      type: "text",
      text: r`Đun một ấm nước đầy lâu hơn đun nửa ấm: nhiệt lượng cần cung cấp tỉ lệ với khối lượng $m$. Đun đến sôi lâu hơn đun cho ấm: nhiệt lượng tỉ lệ với độ tăng nhiệt độ $\Delta T$. Ngoài ra, nhiệt lượng còn phụ thuộc vào chất làm nên vật. Đại lượng đặc trưng cho điều thứ ba này là nhiệt dung riêng.`,
    },
    {
      type: "key",
      title: "Nhiệt dung riêng",
      text: r`Nhiệt dung riêng $c$ của một chất là nhiệt lượng cần cung cấp để $1\ \mathrm{kg}$ chất đó tăng thêm $1\ \mathrm{K}$ (hay $1\ ^\circ\mathrm{C}$). Đơn vị: $\mathrm{J/(kg \cdot K)}$. Nhiệt lượng để làm thay đổi nhiệt độ của một vật: $Q = mc\Delta T$, trong đó $Q$ là nhiệt lượng ($\mathrm{J}$), $m$ là khối lượng ($\mathrm{kg}$), $c$ là nhiệt dung riêng ($\mathrm{J/(kg \cdot K)}$), $\Delta T$ là độ thay đổi nhiệt độ ($\mathrm{K}$ hoặc $^\circ\mathrm{C}$).`,
    },
    {
      type: "text",
      text: r`Công thức này dùng khi vật không chuyển thể. Khi vật nguội đi $\Delta T$ độ, nó toả ra nhiệt lượng cũng bằng $mc\Delta T$. Vì $\Delta T(\mathrm{K}) = \Delta t(^\circ\mathrm{C})$ nên em không cần đổi nhiệt độ sang kelvin khi tính độ thay đổi nhiệt độ.`,
    },
    {
      type: "table",
      table: {
        head: ["Chất", r`Nhiệt dung riêng ($\mathrm{J/(kg \cdot K)}$)`],
        rows: [
          ["Nước", r`$4\,180$ (bài tập thường lấy $4\,200$)`],
          ["Nước đá", r`$2\,100$`],
          ["Nhôm", r`$880$`],
          ["Sắt", r`$460$`],
          ["Đồng", r`$380$`],
          ["Chì", r`$130$`],
        ],
      },
    },
    {
      type: "text",
      text: r`Chất có nhiệt dung riêng lớn thì khó nóng lên và cũng khó nguội đi. Nước có nhiệt dung riêng lớn hơn hẳn cát và các kim loại, nên ban ngày nước biển nóng lên chậm hơn cát. Cũng vì thế, nước được dùng để làm mát động cơ và giữ ấm trong túi chườm.`,
    },
    { type: "heading", text: "Thí nghiệm đo nhiệt dung riêng của nước" },
    {
      type: "text",
      text: r`Ý tưởng: dùng dây nung cấp cho nước một nhiệt lượng đo được, rồi đo xem nước nóng thêm bao nhiêu độ. Nhiệt lượng dây nung toả ra trong thời gian $\tau$ là $Q = \mathcal{P}\tau$, với $\mathcal{P}$ là công suất điện đọc trên oát kế.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M110,60 V180 H230 V60"/><path d="M120,60 V172 H220 V60"/><path d="M120,95 H220" stroke-dasharray="6 4"/><path d="M140,150 l6,-9 l6,18 l6,-18 l6,18 l6,-18 l6,18 l6,-18 l6,18 l6,-18 l6,9"/><path d="M140,150 V45 H80"/><path d="M200,150 V35 H80"/><rect x="20" y="25" width="60" height="30" rx="3"/><rect x="20" y="90" width="60" height="30" rx="3"/><path d="M40,55 V90 M60,55 V90"/><rect x="174" y="18" width="7" height="112" rx="3"/><path d="M160,22 V135 M153,135 H167"/><path d="M181,28 H248 M220,105 H240 M196,150 H240"/></g><circle cx="177.5" cy="132" r="5"/><text x="50" y="44" text-anchor="middle">Oát kế</text><text x="50" y="109" text-anchor="middle">Nguồn</text><text x="252" y="32">Nhiệt kế</text><text x="244" y="109">Nước</text><text x="244" y="154">Dây nung</text><text x="158" y="14" text-anchor="end">Que khuấy</text><text x="170" y="200" text-anchor="middle">Bình nhiệt lượng kế (cách nhiệt)</text></svg>`,
      caption: r`Bộ thí nghiệm: bình nhiệt lượng kế có dây nung và que khuấy, nhiệt kế, oát kế, nguồn điện. Cần thêm cân và đồng hồ bấm giây.`,
    },
    {
      type: "list",
      items: [
        r`Cân để biết khối lượng $m$ của nước rồi đổ nước vào bình nhiệt lượng kế, sao cho dây nung ngập hoàn toàn.`,
        r`Cắm nhiệt kế, đọc nhiệt độ ban đầu $t_1$ của nước.`,
        r`Bật nguồn và bấm đồng hồ. Đọc công suất $\mathcal{P}$ trên oát kế. Khuấy nhẹ, liên tục để nước nóng đều.`,
        r`Sau thời gian $\tau$, đọc nhiệt độ $t_2$ (hoặc ghi nhiệt độ sau mỗi phút để vẽ đồ thị).`,
        r`Tính nhiệt dung riêng từ số liệu đo.`,
      ],
    },
    {
      type: "key",
      title: "Công thức xử lí số liệu",
      text: r`Coi toàn bộ nhiệt lượng dây nung toả ra đều làm nóng nước: $\mathcal{P}\tau = mc(t_2 - t_1)$, suy ra $c = \dfrac{\mathcal{P}\tau}{m(t_2 - t_1)}$. Nếu vẽ đồ thị nhiệt độ theo thời gian, ta được một đường thẳng đi lên; đường càng dốc thì nước nóng lên càng nhanh.`,
    },
    {
      type: "text",
      text: r`Thực tế, một phần nhiệt lượng làm nóng bình, que khuấy và toả ra không khí. Nước nhận ít hơn $\mathcal{P}\tau$ nên nóng lên ít hơn, và giá trị $c$ tính theo công thức trên thường lớn hơn giá trị đúng. Để giảm sai số, người ta dùng bình cách nhiệt tốt, đậy nắp và khuấy đều.`,
    },
    {
      type: "example",
      q: r`Tính nhiệt lượng cần cung cấp để đun $1{,}5\ \mathrm{kg}$ nước từ $25\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$. Lấy nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$.`,
      steps: [
        r`Độ tăng nhiệt độ: $\Delta T = 100 - 25 = 75\ \mathrm{K}$.`,
        r`$Q = mc\Delta T = 1{,}5 \cdot 4\,200 \cdot 75$.`,
        r`$Q = 472\,500\ \mathrm{J} = 472{,}5\ \mathrm{kJ}$.`,
      ],
    },
    {
      type: "example",
      q: r`Trong thí nghiệm đo nhiệt dung riêng của nước, oát kế chỉ $18\ \mathrm{W}$, khối lượng nước là $0{,}15\ \mathrm{kg}$. Sau $210\ \mathrm{s}$ đun, nhiệt độ của nước tăng từ $24\ ^\circ\mathrm{C}$ lên $30\ ^\circ\mathrm{C}$. Bỏ qua nhiệt lượng truyền cho bình và môi trường. Tính nhiệt dung riêng của nước theo số liệu này.`,
      steps: [
        r`Nhiệt lượng dây nung toả ra: $Q = \mathcal{P}\tau = 18 \cdot 210 = 3\,780\ \mathrm{J}$.`,
        r`Độ tăng nhiệt độ: $\Delta T = 30 - 24 = 6\ \mathrm{K}$.`,
        r`$c = \dfrac{Q}{m\Delta T} = \dfrac{3\,780}{0{,}15 \cdot 6}$.`,
        r`$c = 4\,200\ \mathrm{J/(kg \cdot K)}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Nhiệt dung riêng $c$ là nhiệt lượng cần để $1\ \mathrm{kg}$ chất tăng thêm $1\ \mathrm{K}$, đơn vị $\mathrm{J/(kg \cdot K)}$. Nhiệt lượng làm thay đổi nhiệt độ của vật (không chuyển thể): $Q = mc\Delta T$. Chất có $c$ lớn thì khó nóng, khó nguội. Đo $c$ bằng dây nung: $c = \dfrac{\mathcal{P}\tau}{m\Delta T}$, với $\mathcal{P}$ đọc trên oát kế, $m$ đo bằng cân, $\Delta T$ đo bằng nhiệt kế.`,
    },
    { type: "heading", text: "Lỗi hay gặp" },
    {
      type: "list",
      items: [
        r`Thay nhiệt độ cuối vào chỗ của $\Delta T$. Phải lấy nhiệt độ cuối trừ nhiệt độ đầu.`,
        r`Quên đổi gam sang kilôgam, phút sang giây.`,
        r`Cộng 273 vào $\Delta T$. Độ thay đổi nhiệt độ tính theo $\mathrm{K}$ hay $^\circ\mathrm{C}$ đều như nhau.`,
        r`Dùng $Q = mc\Delta T$ cho cả lúc vật đang nóng chảy hay đang sôi. Lúc đó nhiệt độ không đổi, phải dùng công thức của hai bài sau.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Bốn khối sắt, chì, nhôm, đồng có cùng khối lượng và cùng nhiệt độ ban đầu. Cung cấp cho mỗi khối cùng một nhiệt lượng (không khối nào nóng chảy). Biết nhiệt dung riêng của sắt, chì, nhôm, đồng lần lượt là $460$; $130$; $880$; $380\ \mathrm{J/(kg \cdot K)}$. Khối nào có nhiệt độ cuối cao nhất?`,
      options: [r`Khối sắt.`, r`Khối chì.`, r`Khối nhôm.`, r`Khối đồng.`],
      answer: 1,
      explain: r`Từ $Q = mc\Delta T$ suy ra $\Delta T = \dfrac{Q}{mc}$. Cùng $Q$ và $m$ thì chất có $c$ nhỏ nhất nóng lên nhiều nhất. Chì có nhiệt dung riêng nhỏ nhất nên khối chì có nhiệt độ cuối cao nhất.`,
    },
    {
      kind: "choice",
      q: r`Nhiệt lượng cần cung cấp để $2\ \mathrm{kg}$ nhôm tăng nhiệt độ từ $20\ ^\circ\mathrm{C}$ đến $70\ ^\circ\mathrm{C}$ là bao nhiêu? Biết nhiệt dung riêng của nhôm là $880\ \mathrm{J/(kg \cdot K)}$.`,
      options: [r`$88\ \mathrm{kJ}$.`, r`$123{,}2\ \mathrm{kJ}$.`, r`$35{,}2\ \mathrm{kJ}$.`, r`$44\ \mathrm{kJ}$.`],
      answer: 0,
      steps: [
        r`$\Delta T = 70 - 20 = 50\ \mathrm{K}$.`,
        r`$Q = mc\Delta T = 2 \cdot 880 \cdot 50 = 88\,000\ \mathrm{J}$.`,
        r`$Q = 88\ \mathrm{kJ}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Trong thí nghiệm đo nhiệt dung riêng của nước, một học sinh dùng dây nung đun $0{,}2\ \mathrm{kg}$ nước trong bình nhiệt lượng kế. Oát kế chỉ công suất không đổi $21\ \mathrm{W}$. Đồ thị nhiệt độ của nước theo thời gian như hình. Khi tính toán, học sinh coi toàn bộ nhiệt lượng dây nung toả ra đều truyền cho nước.`,
      figure: r`<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M46,172 H322"/><path d="M46,172 V14"/></g><path d="M328,172 l-8,-4 v8 z"/><path d="M46,8 l-4,8 h8 z"/><g stroke="currentColor" stroke-width="1.5"><path d="M109.5,169 v6"/><path d="M173,169 v6"/><path d="M236.5,169 v6"/><path d="M300,169 v6"/><path d="M43,143.6 h6"/><path d="M43,115.2 h6"/><path d="M43,86.8 h6"/><path d="M43,58.4 h6"/><path d="M43,30 h6"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M46,30 H300 V172"/></g><g text-anchor="middle"><text x="46" y="188">0</text><text x="109.5" y="188">100</text><text x="173" y="188">200</text><text x="236.5" y="188">300</text><text x="300" y="188">400</text></g><g text-anchor="end"><text x="39" y="176">20</text><text x="39" y="147.6">22</text><text x="39" y="119.2">24</text><text x="39" y="90.8">26</text><text x="39" y="62.4">28</text><text x="39" y="34">30</text></g><text x="330" y="204" text-anchor="end">t (s)</text><text x="56" y="18">T (°C)</text><polyline points="46,172 300,30" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="172" r="3"/><circle cx="300" cy="30" r="3"/></svg>`,
      statements: [
        {
          text: r`Trong $400\ \mathrm{s}$, dây nung toả ra nhiệt lượng $8\,400\ \mathrm{J}$.`,
          answer: true,
          explain: r`$Q = \mathcal{P}\tau = 21 \cdot 400 = 8\,400\ \mathrm{J}$.`,
        },
        {
          text: r`Trong $400\ \mathrm{s}$, nhiệt độ của nước tăng thêm $30\ \mathrm{K}$.`,
          answer: false,
          explain: r`Đồ thị đi từ $20\ ^\circ\mathrm{C}$ lên $30\ ^\circ\mathrm{C}$, tức là nước chỉ tăng thêm $10\ \mathrm{K}$. $30\ ^\circ\mathrm{C}$ là nhiệt độ cuối, không phải độ tăng.`,
        },
        {
          text: r`Nhiệt dung riêng của nước tính được từ thí nghiệm này là $4\,200\ \mathrm{J/(kg \cdot K)}$.`,
          answer: true,
          steps: [
            r`$Q = 21 \cdot 400 = 8\,400\ \mathrm{J}$.`,
            r`$\Delta T = 30 - 20 = 10\ \mathrm{K}$.`,
            r`$c = \dfrac{Q}{m\Delta T} = \dfrac{8\,400}{0{,}2 \cdot 10} = 4\,200\ \mathrm{J/(kg \cdot K)}$.`,
          ],
        },
        {
          text: r`Nếu thực tế có một phần nhiệt lượng thất thoát ra môi trường thì giá trị nhiệt dung riêng tính theo cách trên nhỏ hơn giá trị đúng.`,
          answer: false,
          explain: r`Khi có thất thoát, nước nhận ít hơn $\mathcal{P}\tau$ nhưng học sinh vẫn lấy cả $\mathcal{P}\tau$ để tính. Tử số bị lấy lớn hơn thực tế nên giá trị $c$ tính được lớn hơn giá trị đúng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ấm điện có công suất $1\,000\ \mathrm{W}$ đun $1{,}5\ \mathrm{kg}$ nước từ $20\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$. Lấy nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, coi toàn bộ điện năng chuyển thành nhiệt lượng làm nóng nước. Thời gian đun là bao nhiêu giây?`,
      answer: "504",
      steps: [
        r`$\Delta T = 100 - 20 = 80\ \mathrm{K}$.`,
        r`Nhiệt lượng nước cần nhận: $Q = mc\Delta T = 1{,}5 \cdot 4\,200 \cdot 80 = 504\,000\ \mathrm{J}$.`,
        r`Ấm cấp nhiệt lượng $Q = \mathcal{P}\tau$ nên $\tau = \dfrac{Q}{\mathcal{P}} = \dfrac{504\,000}{1\,000}$.`,
        r`$\tau = 504\ \mathrm{s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một miếng kim loại có khối lượng $500\ \mathrm{g}$ nhận nhiệt lượng $9\,500\ \mathrm{J}$ thì nhiệt độ tăng từ $25\ ^\circ\mathrm{C}$ lên $75\ ^\circ\mathrm{C}$ (không chuyển thể). Nhiệt dung riêng của kim loại này là bao nhiêu $\mathrm{J/(kg \cdot K)}$?`,
      answer: "380",
      steps: [
        r`Đổi $m = 500\ \mathrm{g} = 0{,}5\ \mathrm{kg}$.`,
        r`$\Delta T = 75 - 25 = 50\ \mathrm{K}$.`,
        r`$c = \dfrac{Q}{m\Delta T} = \dfrac{9\,500}{0{,}5 \cdot 50}$.`,
        r`$c = 380\ \mathrm{J/(kg \cdot K)}$.`,
      ],
    },
  ],
};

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
      svg: r`@@FIG:nhiet-luong-ke@@`,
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
      figure: r`@@FIG:do-thi-do-c@@`,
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

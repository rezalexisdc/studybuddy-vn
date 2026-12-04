// Vật lí 10, chương 4: Năng lượng. Công cơ học.
const r = String.raw;

export default {
  title: "Năng lượng. Công cơ học",
  goals: [
    r`Kể được các dạng năng lượng thường gặp và nêu được: năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển hoá hoặc truyền từ vật này sang vật khác.`,
    r`Nêu được: thực hiện công là một cách truyền năng lượng.`,
    r`Tính được công của một lực không đổi bằng $A = Fs\cos\alpha$.`,
    r`Phân biệt được công phát động ($A > 0$), công cản ($A < 0$) và trường hợp lực không sinh công ($A = 0$).`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Kéo một chiếc vali đi 10 mét, em thấy mỏi tay. Đứng yên xách vali 10 phút, em cũng mỏi tay. Trong đời thường, cả hai đều là "làm việc". Nhưng trong Vật lí, chỉ trường hợp đầu mới có công. Bài này cho em biết vì sao.`,
    },
    { type: "heading", text: "Năng lượng" },
    {
      type: "text",
      text: r`Mọi hoạt động đều cần năng lượng: xe chạy cần năng lượng của xăng, đèn sáng cần điện năng, em chạy nhảy cần năng lượng từ thức ăn. Năng lượng có nhiều dạng: động năng, thế năng, nhiệt năng, điện năng, hoá năng, quang năng, năng lượng hạt nhân...`,
    },
    {
      type: "key",
      title: "Định luật bảo toàn năng lượng",
      text: r`Năng lượng không tự sinh ra và không tự mất đi. Nó chỉ chuyển hoá từ dạng này sang dạng khác, hoặc truyền từ vật này sang vật khác. Đơn vị năng lượng là jun (J).`,
    },
    {
      type: "text",
      text: r`Có hai cách truyền năng lượng: thực hiện công (đẩy, kéo, nâng vật...) và truyền nhiệt (đun nóng). Ví dụ: khi em đẩy xe, năng lượng truyền từ em sang xe bằng cách thực hiện công. Khi đặt nồi lên bếp, năng lượng truyền từ bếp sang nồi bằng truyền nhiệt.`,
    },
    { type: "heading", text: "Công cơ học" },
    {
      type: "text",
      text: r`Một lực sinh công khi điểm đặt của lực dịch chuyển. Xách vali đứng yên thì vali không dịch chuyển, nên lực của tay không sinh công. Nếu lực hợp với hướng dịch chuyển một góc $\alpha$, chỉ phần lực dọc theo hướng dịch chuyển, $F\cos\alpha$, mới sinh công.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 175" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="15" y1="120" x2="305" y2="120"/><rect x="60" y="80" width="60" height="40"/><line x1="120" y1="95" x2="245" y2="95" stroke-width="1" stroke-dasharray="4 3"/><line x1="120.0" y1="95.0" x2="199.5" y2="39.4" stroke="#38b6ff" stroke-width="2.4"/><path d="M206.0 34.8 L200.4 44.2 L195.2 36.8 z" fill="#38b6ff" stroke="none"/><path d="M160.0 95 A40 40 0 0 0 152.8 72.1" stroke-width="1.2"/><line x1="60.0" y1="145.0" x2="232.0" y2="145.0"/><path d="M240.0 145.0 L230.0 149.5 L230.0 140.5 z" fill="currentColor" stroke="none"/><text x="218.01096465034414" y="38.774474183140164" font-size="14" text-anchor="start" fill="currentColor" stroke="none">F</text><text x="176" y="86" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">α</text><text x="150" y="165" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">độ dịch chuyển s</text></svg>`,
      caption: r`Lực F kéo vật, hợp với hướng dịch chuyển một góc α. Chỉ thành phần F·cos α theo hướng dịch chuyển mới sinh công.`,
    },
    {
      type: "key",
      title: "Công của lực không đổi",
      text: r`$A = Fs\cos\alpha$. Trong đó $F$ (N) là độ lớn lực, $s$ (m) là độ dịch chuyển của điểm đặt lực, $\alpha$ là góc giữa hướng của lực và hướng dịch chuyển. Công $A$ tính bằng jun: $1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$.`,
    },
    {
      type: "list",
      items: [
        r`$0^\circ \le \alpha < 90^\circ$: $\cos\alpha > 0$, $A > 0$. Lực giúp vật chuyển động, gọi là công phát động.`,
        r`$\alpha = 90^\circ$: $\cos\alpha = 0$, $A = 0$. Lực vuông góc với hướng dịch chuyển thì không sinh công.`,
        r`$90^\circ < \alpha \le 180^\circ$: $\cos\alpha < 0$, $A < 0$. Lực cản trở chuyển động, gọi là công cản. Lực ma sát trượt thường sinh công cản.`,
      ],
    },
    {
      type: "example",
      q: r`Một bạn kéo thùng hàng trượt trên sàn nằm ngang bằng một sợi dây. Lực kéo $50\ \mathrm{N}$, dây hợp với phương ngang góc $60^\circ$. Thùng dịch chuyển $10\ \mathrm{m}$. Tính công của lực kéo.`,
      steps: [
        r`Thùng dịch chuyển theo phương ngang, nên góc giữa lực kéo và hướng dịch chuyển là $\alpha = 60^\circ$.`,
        r`$A = Fs\cos\alpha = 50 \cdot 10 \cdot \cos 60^\circ = 50 \cdot 10 \cdot 0{,}5$.`,
        r`$A = 250\ \mathrm{J}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một vật khối lượng $2\ \mathrm{kg}$ trượt $5\ \mathrm{m}$ trên mặt bàn nằm ngang. Lực ma sát trượt có độ lớn $4\ \mathrm{N}$. Tính công của lực ma sát và công của trọng lực trên đoạn đường đó.`,
      steps: [
        r`Lực ma sát ngược hướng chuyển động: $\alpha = 180^\circ$, $\cos 180^\circ = -1$.`,
        r`$A_{ms} = 4 \cdot 5 \cdot (-1) = -20\ \mathrm{J}$. Đây là công cản.`,
        r`Trọng lực thẳng đứng, vuông góc với hướng dịch chuyển: $\alpha = 90^\circ$.`,
        r`$A_P = 0$. Vậy $A_{ms} = -20\ \mathrm{J}$, trọng lực không sinh công.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển hoá hoặc truyền đi. Thực hiện công là một cách truyền năng lượng. $A = Fs\cos\alpha$, đơn vị J. $A > 0$: công phát động; $A < 0$: công cản; lực vuông góc với hướng dịch chuyển thì $A = 0$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: lấy góc giữa lực và phương thẳng đứng thay vì góc giữa lực và hướng dịch chuyển.`,
        r`Lỗi hay gặp: nghĩ cứ có lực là có công. Vật không dịch chuyển, hoặc lực vuông góc với hướng dịch chuyển, thì lực không sinh công.`,
        r`Lỗi hay gặp: quên dấu trừ của công cản, viết công của lực ma sát là số dương.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công của một lực không đổi là công cản khi góc $\alpha$ giữa lực và hướng dịch chuyển thoả mãn`,
      options: [r`$\alpha = 0^\circ$.`, r`$0^\circ < \alpha < 90^\circ$.`, r`$90^\circ < \alpha \le 180^\circ$.`, r`$\alpha = 90^\circ$.`],
      answer: 2,
      explain: r`Công cản là công âm, tức là $\cos\alpha < 0$. Điều đó xảy ra khi $90^\circ < \alpha \le 180^\circ$. Với $\alpha = 90^\circ$ thì công bằng 0, không phải công cản.`,
    },
    {
      kind: "choice",
      q: r`Một người đẩy xe hàng bằng lực $40\ \mathrm{N}$ hướng chếch xuống, hợp với phương ngang góc $30^\circ$. Xe đi được $5\ \mathrm{m}$ trên đường nằm ngang. Công của lực đẩy xấp xỉ bằng`,
      options: [r`$173\ \mathrm{J}$.`, r`$200\ \mathrm{J}$.`, r`$100\ \mathrm{J}$.`, r`$346\ \mathrm{J}$.`],
      answer: 0,
      steps: [
        r`Góc giữa lực đẩy và hướng dịch chuyển (nằm ngang) là $\alpha = 30^\circ$.`,
        r`$A = Fs\cos\alpha = 40 \cdot 5 \cdot \cos 30^\circ = 200 \cdot 0{,}866$.`,
        r`$A \approx 173\ \mathrm{J}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một bạn xách túi gạo khối lượng $5\ \mathrm{kg}$. Lấy $g = 10\ \mathrm{m/s^2}$. Xét các phát biểu sau.`,
      statements: [
        {
          text: r`Khi bạn xách túi đi đều $20\ \mathrm{m}$ trên đường nằm ngang, lực xách của tay không sinh công.`,
          answer: true,
          explain: r`Lực xách hướng thẳng đứng lên, vuông góc với hướng dịch chuyển nằm ngang, nên $\alpha = 90^\circ$ và $A = 0$.`,
        },
        {
          text: r`Trên đoạn đường nằm ngang $20\ \mathrm{m}$ đó, trọng lực của túi sinh công $1000\ \mathrm{J}$.`,
          answer: false,
          explain: r`Trọng lực thẳng đứng, cũng vuông góc với hướng dịch chuyển nằm ngang, nên công của trọng lực bằng 0. Số $1000\ \mathrm{J}$ là $P \cdot s = 50 \cdot 20$, tính sai vì bỏ quên góc.`,
        },
        {
          text: r`Nâng đều túi gạo lên cao $0{,}8\ \mathrm{m}$ theo phương thẳng đứng thì lực nâng của tay sinh công $40\ \mathrm{J}$.`,
          answer: true,
          steps: [
            r`Nâng đều nên lực nâng bằng trọng lượng: $F = mg = 5 \cdot 10 = 50\ \mathrm{N}$, hướng lên, cùng hướng dịch chuyển.`,
            r`$A = Fs\cos 0^\circ = 50 \cdot 0{,}8 = 40\ \mathrm{J}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khi nâng túi gạo lên, công của trọng lực là công phát động.`,
          answer: false,
          explain: r`Trọng lực hướng xuống, ngược hướng dịch chuyển ($\alpha = 180^\circ$), nên công của trọng lực âm: $-40\ \mathrm{J}$. Đó là công cản.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một quả tạ khối lượng $3\ \mathrm{kg}$ rơi từ độ cao $4\ \mathrm{m}$ xuống đất. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Công của trọng lực trong quá trình rơi bằng bao nhiêu jun? (Làm tròn đến hàng đơn vị.)`,
      answer: "118",
      steps: [
        r`Trọng lực $P = mg = 3 \cdot 9{,}8 = 29{,}4\ \mathrm{N}$, hướng xuống, cùng hướng dịch chuyển: $\alpha = 0^\circ$.`,
        r`$A = Ps = 29{,}4 \cdot 4 = 117{,}6\ \mathrm{J}$.`,
        r`Làm tròn: $A \approx 118\ \mathrm{J}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Kéo một chiếc xe trượt tuyết bằng sợi dây hợp với phương ngang góc $45^\circ$, lực kéo $120\ \mathrm{N}$. Lực kéo sinh công $600\ \mathrm{J}$. Xe đã đi được bao nhiêu mét trên mặt tuyết nằm ngang? (Làm tròn đến một chữ số thập phân.)`,
      answer: "7,1",
      steps: [
        r`Từ $A = Fs\cos\alpha$ suy ra $s = \dfrac{A}{F\cos\alpha}$.`,
        r`$F\cos 45^\circ = 120 \cdot 0{,}7071 \approx 84{,}85\ \mathrm{N}$.`,
        r`$s = \dfrac{600}{84{,}85} \approx 7{,}07\ \mathrm{m}$.`,
        r`Làm tròn: $s \approx 7{,}1\ \mathrm{m}$.`,
      ],
    },
  ],
};

// Vật lí 10, chương 3: Tổng hợp và phân tích lực. Cân bằng lực.
const r = String.raw;

export default {
  title: "Tổng hợp và phân tích lực. Cân bằng lực",
  goals: [
    r`Tổng hợp được hai lực đồng quy bằng quy tắc hình bình hành.`,
    r`Tính được độ lớn hợp lực khi hai lực cùng chiều, ngược chiều, vuông góc hoặc hợp với nhau góc $\alpha$.`,
    r`Phân tích được một lực thành hai thành phần vuông góc: $F_x = F\cos\alpha$, $F_y = F\sin\alpha$.`,
    r`Nêu được điều kiện cân bằng của một vật chịu nhiều lực: hợp lực bằng 0.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Hai bạn cùng kéo một thùng hàng bằng hai sợi dây, mỗi bạn kéo một hướng. Thùng không đi theo hướng của bạn nào cả, mà đi theo một hướng "ở giữa". Như thể chỉ có một lực duy nhất kéo nó. Lực "thay thế" đó gọi là hợp lực, và bài này dạy em cách tìm nó.`,
    },
    { type: "heading", text: "Tổng hợp lực" },
    {
      type: "text",
      text: r`Lực là một đại lượng vectơ: có độ lớn, có hướng. Vì vậy, khi cộng hai lực, ta không cộng độ lớn như cộng hai số, mà cộng hai vectơ.`,
    },
    {
      type: "key",
      title: "Tổng hợp lực",
      text: r`Tổng hợp lực là thay thế các lực tác dụng đồng thời vào một vật bằng một lực có tác dụng giống hệt như các lực ấy. Lực thay thế gọi là hợp lực: $\vec{F} = \vec{F}_1 + \vec{F}_2$. Với hai lực đồng quy (giá cắt nhau tại một điểm), hợp lực là đường chéo của hình bình hành có hai cạnh là hai lực thành phần.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><g stroke-width="1.1" stroke-dasharray="5 4"><line x1="220" y1="150" x2="280" y2="55"/><line x1="120" y1="55" x2="280" y2="55"/></g><line x1="60" y1="150" x2="210" y2="150"/><line x1="60" y1="150" x2="114.7" y2="63.5"/><line x1="60" y1="150" x2="270.8" y2="59" stroke="#38b6ff" stroke-width="2.4"/><path d="M280 55 L272.6 63.1 L269 54.8 z" fill="#38b6ff" stroke="none"/><path d="M85 150 A25 25 0 0 0 73.3 128.9" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M220 150 l-10 -4.5 v9 z"/><path d="M120 55 L118.5 65.9 L110.9 61.1 z"/><circle cx="60" cy="150" r="3"/><text x="48" y="168" font-size="14">O</text><text x="140" y="172" font-size="15" text-anchor="middle">F₁</text><text x="72" y="95" font-size="15" text-anchor="end">F₂</text><text x="182" y="86" font-size="15" text-anchor="middle">F</text><text x="96" y="140" font-size="13">α</text></g></svg>`,
      caption: r`Quy tắc hình bình hành: từ điểm đặt O, vẽ hai lực F₁ và F₂, dựng hình bình hành. Đường chéo xuất phát từ O là hợp lực F.`,
    },
    {
      type: "key",
      title: "Độ lớn hợp lực của hai lực",
      text: r`Hai lực hợp với nhau góc $\alpha$: $F^2 = F_1^2 + F_2^2 + 2F_1F_2\cos\alpha$. Các trường hợp đặc biệt: cùng chiều $(\alpha = 0^\circ)$: $F = F_1 + F_2$; ngược chiều $(\alpha = 180^\circ)$: $F = |F_1 - F_2|$; vuông góc $(\alpha = 90^\circ)$: $F = \sqrt{F_1^2 + F_2^2}$. Luôn có $|F_1 - F_2| \le F \le F_1 + F_2$.`,
    },
    {
      type: "example",
      q: r`Hai lực $F_1 = 6\ \mathrm{N}$ và $F_2 = 8\ \mathrm{N}$ cùng tác dụng vào một vật, phương của chúng vuông góc với nhau. Tính độ lớn hợp lực và góc giữa hợp lực với $\vec{F}_1$.`,
      steps: [
        r`Hai lực vuông góc nên hình bình hành là hình chữ nhật, hợp lực là đường chéo.`,
        r`$F = \sqrt{F_1^2 + F_2^2} = \sqrt{6^2 + 8^2} = \sqrt{100}$.`,
        r`$F = 10\ \mathrm{N}$.`,
        r`Góc $\theta$ giữa $\vec{F}$ và $\vec{F}_1$: $\tan\theta = \dfrac{F_2}{F_1} = \dfrac{8}{6}$, nên $\theta \approx 53^\circ$.`,
      ],
    },
    { type: "heading", text: "Phân tích lực" },
    {
      type: "text",
      text: r`Phân tích lực là việc ngược lại: thay một lực bằng hai lực thành phần có tác dụng giống hệt nó. Thường ta chọn hai phương vuông góc, ví dụ phương ngang và phương thẳng đứng, vì khi đó tính toán rất gọn.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 300 190" fill="none" stroke="currentColor" stroke-width="1.6"><g stroke-width="1.1" stroke-dasharray="5 4"><line x1="230" y1="160" x2="230" y2="56"/><line x1="50" y1="56" x2="230" y2="56"/></g><line x1="50" y1="160" x2="220" y2="160"/><line x1="50" y1="160" x2="50" y2="66"/><line x1="50" y1="160" x2="221.3" y2="61" stroke="#38b6ff" stroke-width="2.4"/><path d="M230 56 L223.6 64.9 L219.1 57.1 z" fill="#38b6ff" stroke="none"/><path d="M80 160 A30 30 0 0 0 76 145" stroke-width="1.2"/><g fill="currentColor" stroke="none"><path d="M230 160 l-10 -4.5 v9 z"/><path d="M50 56 l-4.5 10 h9 z"/><text x="36" y="176" font-size="14">O</text><text x="140" y="180" font-size="15" text-anchor="middle">Fx</text><text x="38" y="112" font-size="15" text-anchor="end">Fy</text><text x="130" y="96" font-size="15" text-anchor="middle">F</text><text x="88" y="154" font-size="13">α</text></g></svg>`,
      caption: r`Lực F hợp với phương ngang góc α được phân tích thành thành phần nằm ngang Fx và thành phần thẳng đứng Fy.`,
    },
    {
      type: "key",
      title: "Phân tích lực theo hai phương vuông góc",
      text: r`Lực $F$ hợp với trục $Ox$ góc $\alpha$: $F_x = F\cos\alpha$ (thành phần trên $Ox$), $F_y = F\sin\alpha$ (thành phần trên $Oy$). Kiểm tra: $F_x^2 + F_y^2 = F^2$.`,
    },
    {
      type: "example",
      q: r`Bạn Lan kéo vali bằng một lực $50\ \mathrm{N}$ dọc theo tay kéo, tay kéo hợp với phương ngang góc $60^\circ$. Tính thành phần nằm ngang (làm vali tiến lên) và thành phần thẳng đứng (nâng vali lên) của lực kéo.`,
      steps: [
        r`Chọn $Ox$ nằm ngang, $Oy$ thẳng đứng; lực kéo hợp với $Ox$ góc $\alpha = 60^\circ$.`,
        r`Thành phần nằm ngang: $F_x = F\cos 60^\circ = 50 \cdot 0{,}5 = 25\ \mathrm{N}$.`,
        r`Thành phần thẳng đứng: $F_y = F\sin 60^\circ = 50 \cdot 0{,}866 \approx 43{,}3\ \mathrm{N}$.`,
        r`Vậy chỉ $25\ \mathrm{N}$ làm vali tiến lên, còn khoảng $43{,}3\ \mathrm{N}$ nâng bớt vali khỏi mặt đất.`,
      ],
    },
    { type: "heading", text: "Cân bằng lực" },
    {
      type: "text",
      text: r`Một vật chịu nhiều lực nhưng các lực "triệt tiêu" nhau thì như không chịu lực nào. Ta nói các lực đó cân bằng nhau. Hai lực cân bằng là hai lực cùng tác dụng vào một vật, cùng giá, cùng độ lớn, ngược chiều.`,
    },
    {
      type: "key",
      title: "Điều kiện cân bằng lực",
      text: r`Các lực tác dụng lên vật cân bằng nhau khi hợp lực của chúng bằng 0: $\vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n = \vec{0}$. Với ba lực cân bằng, lực thứ ba có cùng độ lớn và ngược chiều với hợp lực của hai lực kia: $\vec{F}_3 = -(\vec{F}_1 + \vec{F}_2)$.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Cộng lực là cộng vectơ, dùng quy tắc hình bình hành. $F^2 = F_1^2 + F_2^2 + 2F_1F_2\cos\alpha$, và $|F_1 - F_2| \le F \le F_1 + F_2$. Phân tích lực: $F_x = F\cos\alpha$, $F_y = F\sin\alpha$. Các lực cân bằng khi hợp lực bằng 0.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: cộng thẳng độ lớn $F = F_1 + F_2$ trong mọi trường hợp. Chỉ đúng khi hai lực cùng chiều.`,
        r`Lỗi hay gặp: nhầm $\sin$ và $\cos$. Thành phần nằm trên cạnh kề với góc $\alpha$ luôn dùng $\cos\alpha$.`,
        r`Lỗi hay gặp: nghĩ hai lực cân bằng có thể đặt vào hai vật khác nhau. Hai lực cân bằng phải cùng tác dụng vào một vật.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Hai lực có độ lớn $3\ \mathrm{N}$ và $5\ \mathrm{N}$ cùng tác dụng vào một vật. Hợp lực của chúng KHÔNG thể có độ lớn nào sau đây?`,
      options: [r`$2\ \mathrm{N}$.`, r`$5\ \mathrm{N}$.`, r`$8\ \mathrm{N}$.`, r`$9\ \mathrm{N}$.`],
      answer: 3,
      steps: [
        r`Hợp lực luôn thoả mãn $|F_1 - F_2| \le F \le F_1 + F_2$.`,
        r`$|5 - 3| = 2\ \mathrm{N}$ và $5 + 3 = 8\ \mathrm{N}$, nên $2\ \mathrm{N} \le F \le 8\ \mathrm{N}$.`,
        r`$9\ \mathrm{N}$ nằm ngoài khoảng này, nên hợp lực không thể bằng $9\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Hai lực có cùng độ lớn $10\ \mathrm{N}$, hợp với nhau góc $120^\circ$. Độ lớn hợp lực của chúng là`,
      options: [r`$0\ \mathrm{N}$.`, r`$10\ \mathrm{N}$.`, r`$17{,}3\ \mathrm{N}$.`, r`$20\ \mathrm{N}$.`],
      answer: 1,
      steps: [
        r`$F^2 = F_1^2 + F_2^2 + 2F_1F_2\cos\alpha = 10^2 + 10^2 + 2 \cdot 10 \cdot 10 \cdot \cos 120^\circ$.`,
        r`$\cos 120^\circ = -0{,}5$ nên $F^2 = 100 + 100 - 100 = 100$.`,
        r`$F = 10\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một thùng hàng đặt trên mặt sàn nằm ngang. Lực $\vec{F}_1$ có độ lớn $12\ \mathrm{N}$ kéo thùng về phía đông, lực $\vec{F}_2$ có độ lớn $5\ \mathrm{N}$ kéo thùng về phía bắc. Chỉ xét hai lực này.`,
      statements: [
        {
          text: r`Hợp lực của $\vec{F}_1$ và $\vec{F}_2$ có độ lớn $13\ \mathrm{N}$.`,
          answer: true,
          steps: [r`Hai lực vuông góc: $F = \sqrt{12^2 + 5^2} = \sqrt{169}$.`, r`$F = 13\ \mathrm{N}$. Phát biểu đúng.`],
        },
        {
          text: r`Hợp lực hợp với hướng đông một góc nhỏ hơn $45^\circ$.`,
          answer: true,
          steps: [r`$\tan\theta = \dfrac{F_2}{F_1} = \dfrac{5}{12} \approx 0{,}42$.`, r`$\tan\theta < 1 = \tan 45^\circ$ nên $\theta \approx 22{,}6^\circ < 45^\circ$. Phát biểu đúng.`],
        },
        {
          text: r`Muốn thùng cân bằng chỉ với một lực thứ ba, lực đó phải có độ lớn $13\ \mathrm{N}$ và cùng hướng với hợp lực của $\vec{F}_1$, $\vec{F}_2$.`,
          answer: false,
          explain: r`Lực thứ ba phải có độ lớn $13\ \mathrm{N}$ nhưng ngược chiều với hợp lực, để tổng ba lực bằng 0. Cùng hướng thì hợp lực thành $26\ \mathrm{N}$.`,
        },
        {
          text: r`Nếu thay $\vec{F}_2$ bằng một lực $5\ \mathrm{N}$ hướng về phía tây thì hợp lực có độ lớn $17\ \mathrm{N}$.`,
          answer: false,
          steps: [r`Khi đó hai lực ngược chiều nhau.`, r`$F = |F_1 - F_2| = 12 - 5 = 7\ \mathrm{N}$, không phải $17\ \mathrm{N}$. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một sợi dây kéo xe trượt với lực $20\ \mathrm{N}$, dây hợp với phương ngang góc $30^\circ$. Thành phần nằm ngang của lực kéo bằng bao nhiêu niutơn (làm tròn đến hàng phần mười)?`,
      answer: "17,3",
      steps: [
        r`Thành phần nằm ngang nằm trên cạnh kề với góc $30^\circ$, nên dùng $\cos$.`,
        r`$F_x = F\cos 30^\circ = 20 \cdot 0{,}866$.`,
        r`$F_x \approx 17{,}32\ \mathrm{N} \approx 17{,}3\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Hai lực cùng có độ lớn $5\ \mathrm{N}$ tác dụng vào một vật, hợp với nhau góc $60^\circ$. Độ lớn hợp lực bằng bao nhiêu niutơn (làm tròn đến hàng phần mười)?`,
      answer: "8,7",
      steps: [
        r`$F^2 = 5^2 + 5^2 + 2 \cdot 5 \cdot 5 \cdot \cos 60^\circ$.`,
        r`$F^2 = 25 + 25 + 25 = 75$.`,
        r`$F = \sqrt{75} \approx 8{,}66\ \mathrm{N} \approx 8{,}7\ \mathrm{N}$.`,
      ],
    },
  ],
};

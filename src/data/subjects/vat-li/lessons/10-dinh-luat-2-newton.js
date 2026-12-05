// Vật lí 10, chương 3: Định luật 2 Newton.
const r = String.raw;

export default {
  title: "Định luật 2 Newton",
  goals: [
    r`Phát biểu được định luật 2 Newton và viết được biểu thức $\vec{a} = \dfrac{\vec{F}}{m}$.`,
    r`Nêu được đơn vị lực niutơn: $1\ \mathrm{N} = 1\ \mathrm{kg \cdot m/s^2}$.`,
    r`Dùng $F = ma$ cùng các công thức chuyển động biến đổi đều để tính lực, gia tốc, vận tốc, quãng đường.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Đẩy một chiếc xe đạp trống thì xe lao đi rất nhanh. Cũng lực đẩy đó, nhưng xe chở thêm một bao gạo thì chỉ nhích dần lên. Bài này cho em một công thức nối ba thứ: lực, khối lượng và gia tốc. Đó là công thức được dùng nhiều nhất trong cả phần cơ học.`,
    },
    { type: "heading", text: "Gia tốc phụ thuộc vào lực và khối lượng" },
    {
      type: "list",
      items: [
        r`Cùng một vật, lực tác dụng càng lớn thì gia tốc càng lớn: gia tốc tỉ lệ thuận với lực.`,
        r`Cùng một lực, vật có khối lượng càng lớn thì gia tốc càng nhỏ: gia tốc tỉ lệ nghịch với khối lượng.`,
      ],
    },
    {
      type: "key",
      title: "Định luật 2 Newton",
      text: r`Gia tốc của một vật cùng hướng với lực tác dụng lên vật. Độ lớn của gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật: $\vec{a} = \dfrac{\vec{F}}{m}$, hay $\vec{F} = m\vec{a}$. Khi vật chịu nhiều lực, $\vec{F}$ là hợp lực của các lực đó.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 170" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="150" x2="300" y2="150"/><rect x="100" y="80" width="100" height="50"/><circle cx="125" cy="140" r="10"/><circle cx="175" cy="140" r="10"/><line x1="200" y1="105" x2="270" y2="105" stroke="#38b6ff" stroke-width="2.4"/><path d="M280 105 l-10 -4.5 v9 z" fill="#38b6ff" stroke="none"/><line x1="115" y1="55" x2="180" y2="55"/><g fill="currentColor" stroke="none"><path d="M190 55 l-10 -4.5 v9 z"/><text x="240" y="95" font-size="15" text-anchor="middle">F</text><text x="152" y="45" font-size="15" text-anchor="middle">a</text><text x="150" y="111" font-size="15" text-anchor="middle">m</text></g></svg>`,
      caption: r`Hợp lực F tác dụng lên xe khối lượng m gây ra gia tốc a cùng hướng với F.`,
    },
    {
      type: "key",
      title: "Đơn vị lực và khối lượng",
      text: r`Đơn vị lực là niutơn (N). $1\ \mathrm{N}$ là lực truyền cho vật khối lượng $1\ \mathrm{kg}$ gia tốc $1\ \mathrm{m/s^2}$: $1\ \mathrm{N} = 1\ \mathrm{kg \cdot m/s^2}$. Khối lượng là số đo mức quán tính: cùng lực, vật nặng hơn thì thay đổi vận tốc chậm hơn.`,
    },
    {
      type: "text",
      text: r`Định luật 1 là trường hợp riêng của định luật 2: nếu hợp lực bằng 0 thì $a = 0$, vận tốc không đổi. Khi giải bài, ta thường dùng $F = ma$ để tìm gia tốc, rồi dùng các công thức chuyển động thẳng biến đổi đều: $v = v_0 + at$, $s = v_0t + \dfrac{1}{2}at^2$, $v^2 - v_0^2 = 2as$.`,
    },
    {
      type: "example",
      q: r`Một ô tô khối lượng $1200\ \mathrm{kg}$ bắt đầu chuyển động từ trạng thái đứng yên, sau $10\ \mathrm{s}$ đạt vận tốc $20\ \mathrm{m/s}$. Coi chuyển động là nhanh dần đều. Tính hợp lực tác dụng lên ô tô.`,
      steps: [
        r`Gia tốc: $a = \dfrac{v - v_0}{t} = \dfrac{20 - 0}{10} = 2\ \mathrm{m/s^2}$.`,
        r`Theo định luật 2 Newton: $F = ma = 1200 \cdot 2$.`,
        r`$F = 2400\ \mathrm{N}$, hướng theo chiều chuyển động.`,
      ],
    },
    {
      type: "example",
      q: r`Một thùng hàng $5\ \mathrm{kg}$ đang đứng yên trên sàn nhẵn nằm ngang (bỏ qua ma sát) thì được đẩy bằng lực nằm ngang không đổi $20\ \mathrm{N}$. Tính gia tốc của thùng, vận tốc và quãng đường thùng đi được sau $3\ \mathrm{s}$.`,
      steps: [
        r`Trọng lực và lực đỡ của sàn cân bằng nhau, nên hợp lực chính là lực đẩy $F = 20\ \mathrm{N}$.`,
        r`$a = \dfrac{F}{m} = \dfrac{20}{5} = 4\ \mathrm{m/s^2}$.`,
        r`Vận tốc sau $3\ \mathrm{s}$: $v = at = 4 \cdot 3 = 12\ \mathrm{m/s}$.`,
        r`Quãng đường: $s = \dfrac{1}{2}at^2 = \dfrac{1}{2} \cdot 4 \cdot 3^2 = 18\ \mathrm{m}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$\vec{F} = m\vec{a}$: gia tốc cùng hướng với hợp lực, tỉ lệ thuận với hợp lực, tỉ lệ nghịch với khối lượng. $1\ \mathrm{N} = 1\ \mathrm{kg \cdot m/s^2}$. Cách làm quen thuộc: tìm $a$ từ lực, rồi dùng công thức chuyển động biến đổi đều (hoặc ngược lại).`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: dùng một lực riêng lẻ thay cho hợp lực trong $F = ma$. Khi có lực cản, ma sát, phải lấy hợp lực.`,
        r`Lỗi hay gặp: quên đổi đơn vị: khối lượng ra kg (1 tấn = 1000 kg, 1 g = 0,001 kg), vận tốc ra m/s.`,
        r`Lỗi hay gặp: nghĩ vật luôn chuyển động theo hướng của hợp lực. Gia tốc mới cùng hướng với hợp lực; vận tốc có thể ngược hướng (ví dụ xe đang phanh).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một lực không đổi truyền cho vật khối lượng $m$ gia tốc $a$. Cũng lực đó tác dụng vào vật khối lượng $2m$ thì gia tốc của vật là`,
      options: [r`$\dfrac{a}{2}$.`, r`$2a$.`, r`$a$.`, r`$\dfrac{a}{4}$.`],
      answer: 0,
      explain: r`Theo định luật 2 Newton, $a = \dfrac{F}{m}$: cùng lực, gia tốc tỉ lệ nghịch với khối lượng. Khối lượng gấp đôi thì gia tốc giảm một nửa, còn $\dfrac{a}{2}$.`,
    },
    {
      kind: "choice",
      q: r`Hợp lực $30\ \mathrm{N}$ truyền cho một vật gia tốc $1{,}5\ \mathrm{m/s^2}$. Khối lượng của vật là`,
      options: [r`$45\ \mathrm{kg}$.`, r`$0{,}05\ \mathrm{kg}$.`, r`$20\ \mathrm{kg}$.`, r`$15\ \mathrm{kg}$.`],
      answer: 2,
      steps: [r`Từ $F = ma$ suy ra $m = \dfrac{F}{a}$.`, r`$m = \dfrac{30}{1{,}5} = 20\ \mathrm{kg}$.`],
    },
    {
      kind: "tf",
      q: r`Một xe đẩy khối lượng $2\ \mathrm{kg}$ đang đứng yên trên mặt bàn nằm ngang. Kéo xe bằng một lực nằm ngang không đổi $6\ \mathrm{N}$. Bỏ qua mọi ma sát và lực cản.`,
      statements: [
        { text: r`Gia tốc của xe là $3\ \mathrm{m/s^2}$.`, answer: true, steps: [r`$a = \dfrac{F}{m} = \dfrac{6}{2} = 3\ \mathrm{m/s^2}$. Phát biểu đúng.`] },
        {
          text: r`Sau $2\ \mathrm{s}$, vận tốc của xe là $12\ \mathrm{m/s}$.`,
          answer: false,
          steps: [r`$v = at = 3 \cdot 2 = 6\ \mathrm{m/s}$.`, r`$12\ \mathrm{m/s}$ là kết quả khi nhầm $v = Ft$. Phát biểu sai.`],
        },
        {
          text: r`Quãng đường xe đi được trong $2\ \mathrm{s}$ đầu là $12\ \mathrm{m}$.`,
          answer: false,
          steps: [r`$s = \dfrac{1}{2}at^2 = \dfrac{1}{2} \cdot 3 \cdot 2^2 = 6\ \mathrm{m}$.`, r`Không phải $12\ \mathrm{m}$ (quên hệ số $\dfrac{1}{2}$). Phát biểu sai.`],
        },
        {
          text: r`Nếu đặt thêm lên xe một vật $1\ \mathrm{kg}$ và vẫn kéo bằng lực $6\ \mathrm{N}$ thì gia tốc của xe là $2\ \mathrm{m/s^2}$.`,
          answer: true,
          steps: [r`Khối lượng mới: $m' = 2 + 1 = 3\ \mathrm{kg}$.`, r`$a' = \dfrac{6}{3} = 2\ \mathrm{m/s^2}$. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ô tô khối lượng $1{,}5$ tấn đang chạy với tốc độ $54\ \mathrm{km/h}$ thì hãm phanh, chuyển động chậm dần đều và dừng lại sau khi đi thêm được $25\ \mathrm{m}$. Độ lớn hợp lực hãm tác dụng lên xe bằng bao nhiêu niutơn (ghi số nguyên)?`,
      answer: "6750",
      steps: [
        r`Đổi: $m = 1500\ \mathrm{kg}$, $v_0 = 54\ \mathrm{km/h} = 15\ \mathrm{m/s}$, $v = 0$.`,
        r`Từ $v^2 - v_0^2 = 2as$: $a = \dfrac{0 - 15^2}{2 \cdot 25} = -4{,}5\ \mathrm{m/s^2}$.`,
        r`Độ lớn hợp lực hãm: $F = m|a| = 1500 \cdot 4{,}5$.`,
        r`$F = 6750\ \mathrm{N}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một quả bóng khối lượng $0{,}4\ \mathrm{kg}$ đang nằm yên thì bị đá bằng một lực $200\ \mathrm{N}$, thời gian chân chạm bóng là $0{,}02\ \mathrm{s}$. Coi lực không đổi trong thời gian đó. Tốc độ quả bóng khi bay đi bằng bao nhiêu m/s (ghi số nguyên)?`,
      answer: "10",
      steps: [
        r`Gia tốc của bóng: $a = \dfrac{F}{m} = \dfrac{200}{0{,}4} = 500\ \mathrm{m/s^2}$.`,
        r`Bóng bắt đầu từ đứng yên: $v = at = 500 \cdot 0{,}02$.`,
        r`$v = 10\ \mathrm{m/s}$.`,
      ],
    },
  ],
};

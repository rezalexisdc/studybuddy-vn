// Vật lí 10, chương 2: Chuyển động thẳng biến đổi đều.
const r = String.raw;

export default {
  title: "Chuyển động thẳng biến đổi đều",
  goals: [
    r`Nêu được chuyển động thẳng biến đổi đều là chuyển động thẳng có gia tốc không đổi.`,
    r`Dùng được các công thức $v = v_0 + at$, $d = v_0t + \dfrac{1}{2}at^2$ và $v^2 - v_0^2 = 2ad$.`,
    r`Đọc được đồ thị vận tốc – thời gian: độ dốc là gia tốc, diện tích dưới đồ thị là độ dịch chuyển.`,
    r`Tính được quãng đường phanh của xe.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Tài xế thấy chướng ngại vật và đạp phanh. Xe còn trượt bao xa nữa mới dừng? Nếu xe chạy nhanh gấp đôi thì quãng đường phanh dài gấp mấy lần? Ba công thức trong bài này trả lời được những câu hỏi đó, và lời giải có thể làm em bất ngờ.`,
    },
    { type: "heading", text: "Gia tốc không đổi" },
    {
      type: "text",
      text: r`Chuyển động thẳng biến đổi đều là chuyển động thẳng có gia tốc $a$ không đổi: cứ mỗi giây, vận tốc tăng (hoặc giảm) một lượng như nhau. Có hai loại: nhanh dần đều ($a$ cùng dấu $v$) và chậm dần đều ($a$ trái dấu $v$).`,
    },
    {
      type: "key",
      title: "Ba công thức của chuyển động thẳng biến đổi đều",
      text: r`Chọn chiều dương, gốc thời gian lúc vật có vận tốc $v_0$. Vận tốc: $v = v_0 + at$. Độ dịch chuyển: $d = v_0t + \dfrac{1}{2}at^2$. Liên hệ không chứa thời gian: $v^2 - v_0^2 = 2ad$. Nếu vật không đổi chiều chuyển động thì quãng đường $s = |d|$.`,
    },
    {
      type: "example",
      q: r`Một ô tô đang chạy thẳng với vận tốc $10\ \mathrm{m/s}$ thì tăng tốc nhanh dần đều với gia tốc $2\ \mathrm{m/s^2}$. Tính vận tốc của xe và quãng đường xe đi được sau $5\ \mathrm{s}$ tăng tốc.`,
      steps: [
        r`Chọn chiều dương là chiều chuyển động: $v_0 = 10\ \mathrm{m/s}$, $a = 2\ \mathrm{m/s^2}$, $t = 5\ \mathrm{s}$.`,
        r`$v = v_0 + at = 10 + 2 \cdot 5 = 20\ \mathrm{m/s}$.`,
        r`$d = v_0t + \dfrac{1}{2}at^2 = 10 \cdot 5 + \dfrac{1}{2} \cdot 2 \cdot 5^2 = 50 + 25$.`,
        r`Sau $5\ \mathrm{s}$: vận tốc $20\ \mathrm{m/s}$, quãng đường $75\ \mathrm{m}$.`,
      ],
    },
    { type: "heading", text: "Đồ thị vận tốc – thời gian" },
    {
      type: "text",
      text: r`Vì $v = v_0 + at$ là hàm bậc nhất của $t$, đồ thị vận tốc – thời gian là một đoạn thẳng. Đồ thị này cho em hai thông tin.`,
    },
    {
      type: "key",
      title: "Đọc đồ thị vận tốc – thời gian",
      text: r`Độ dốc của đồ thị bằng gia tốc: $a = \dfrac{\Delta v}{\Delta t}$. Diện tích hình giới hạn bởi đồ thị, trục thời gian và hai đường thẳng đứng tại $t_1$, $t_2$ bằng độ dịch chuyển trong khoảng thời gian đó.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M40 170 L40 100 L290 30 L290 170 z" fill="#38b6ff" fill-opacity="0.18" stroke="none"/><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="14"/><g stroke-width="1.2"><line x1="90" y1="167" x2="90" y2="173"/><line x1="140" y1="167" x2="140" y2="173"/><line x1="190" y1="167" x2="190" y2="173"/><line x1="240" y1="167" x2="240" y2="173"/><line x1="290" y1="167" x2="290" y2="173"/><line x1="37" y1="100" x2="43" y2="100"/><line x1="37" y1="30" x2="43" y2="30"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="30" x2="290" y2="30"/><line x1="290" y1="30" x2="290" y2="170"/></g><line x1="40" y1="100" x2="290" y2="30" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 6 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="90" y="186" font-size="12" text-anchor="middle">1</text><text x="140" y="186" font-size="12" text-anchor="middle">2</text><text x="190" y="186" font-size="12" text-anchor="middle">3</text><text x="240" y="186" font-size="12" text-anchor="middle">4</text><text x="290" y="186" font-size="12" text-anchor="middle">5</text><text x="32" y="104" font-size="12" text-anchor="end">10</text><text x="32" y="34" font-size="12" text-anchor="end">20</text><text x="306" y="198" font-size="12" text-anchor="end">t (s)</text><text x="48" y="14" font-size="12">v (m/s)</text><text x="165" y="140" font-size="13" text-anchor="middle">diện tích = d</text></g></svg>`,
      caption: r`Đồ thị vận tốc – thời gian của ô tô trong ví dụ trên. Phần tô màu là hình thang có diện tích (10 + 20) · 5 : 2 = 75, đúng bằng độ dịch chuyển 75 m.`,
    },
    {
      type: "example",
      q: r`Một ô tô đang chạy với tốc độ $72\ \mathrm{km/h}$ thì phanh, chuyển động chậm dần đều với gia tốc có độ lớn $4\ \mathrm{m/s^2}$. Tính thời gian từ lúc phanh đến khi dừng và quãng đường phanh.`,
      steps: [
        r`Chọn chiều dương là chiều chuyển động: $v_0 = 72 : 3{,}6 = 20\ \mathrm{m/s}$, $a = -4\ \mathrm{m/s^2}$ (chậm dần nên $a$ trái dấu $v_0$), $v = 0$.`,
        r`Thời gian: $0 = 20 - 4t$, suy ra $t = 5\ \mathrm{s}$.`,
        r`Quãng đường: $v^2 - v_0^2 = 2ad$, nên $0 - 20^2 = 2 \cdot (-4) \cdot d$.`,
        r`$d = \dfrac{400}{8} = 50\ \mathrm{m}$. Kiểm tra: $d = 20 \cdot 5 - \dfrac{1}{2} \cdot 4 \cdot 5^2 = 100 - 50 = 50\ \mathrm{m}$.`,
        r`Xe dừng sau $5\ \mathrm{s}$, quãng đường phanh $50\ \mathrm{m}$.`,
      ],
    },
    {
      type: "text",
      text: r`Từ $d = \dfrac{v_0^2}{2|a|}$, quãng đường phanh tỉ lệ với bình phương tốc độ: chạy nhanh gấp đôi thì quãng đường phanh dài gấp bốn. Đó là lí do phải giảm tốc độ khi trời mưa hay đi vào khu đông người.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$a$ không đổi. $v = v_0 + at$; $d = v_0t + \dfrac{1}{2}at^2$; $v^2 - v_0^2 = 2ad$. Chậm dần thì $a$ trái dấu $v_0$. Đồ thị $v$ – $t$ là đoạn thẳng: độ dốc là $a$, diện tích bên dưới là $d$. Quãng đường phanh tỉ lệ với $v_0^2$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: khi xe phanh vẫn lấy $a > 0$. Với chiều dương là chiều chuyển động, chậm dần thì $a < 0$.`,
        r`Lỗi hay gặp: quên số $\dfrac{1}{2}$ trong $\dfrac{1}{2}at^2$.`,
        r`Lỗi hay gặp: tính quãng đường trong giây thứ $n$ bằng $d(n)$. Quãng đường trong giây thứ $n$ là $d(n) - d(n - 1)$.`,
        r`Lỗi hay gặp: dùng công thức cho cả khoảng thời gian sau khi xe đã dừng. Xe dừng rồi thì không chạy lùi nữa.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Công thức nào sau đây liên hệ vận tốc, gia tốc và độ dịch chuyển trong chuyển động thẳng biến đổi đều?`,
      options: [r`$v^2 - v_0^2 = 2ad$.`, r`$v - v_0 = 2ad$.`, r`$v^2 + v_0^2 = 2ad$.`, r`$v^2 - v_0^2 = ad$.`],
      answer: 0,
      explain: r`Công thức không chứa thời gian là $v^2 - v_0^2 = 2ad$. Nó suy ra từ $v = v_0 + at$ và $d = v_0t + \dfrac{1}{2}at^2$ bằng cách khử $t$.`,
    },
    {
      kind: "short",
      q: r`Đồ thị vận tốc – thời gian của một vật chuyển động thẳng như hình. Độ dịch chuyển của vật trong $4\ \mathrm{s}$ đầu bằng bao nhiêu mét?`,
      figure: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="170" x2="305" y2="170"/><line x1="40" y1="170" x2="40" y2="14"/><g stroke-width="1.2"><line x1="100" y1="167" x2="100" y2="173"/><line x1="160" y1="167" x2="160" y2="173"/><line x1="220" y1="167" x2="220" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/><line x1="37" y1="142" x2="43" y2="142"/><line x1="37" y1="30" x2="43" y2="30"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="30" x2="280" y2="30"/><line x1="280" y1="30" x2="280" y2="170"/></g><line x1="40" y1="142" x2="280" y2="30" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M312 170 l-10 -4.500 v9 z"/><path d="M40 6 l-4.500 10 h9 z"/><text x="30" y="186" font-size="12" text-anchor="middle">0</text><text x="100" y="186" font-size="12" text-anchor="middle">1</text><text x="160" y="186" font-size="12" text-anchor="middle">2</text><text x="220" y="186" font-size="12" text-anchor="middle">3</text><text x="280" y="186" font-size="12" text-anchor="middle">4</text><text x="32" y="146" font-size="12" text-anchor="end">2</text><text x="32" y="34" font-size="12" text-anchor="end">10</text><text x="306" y="198" font-size="12" text-anchor="end">t (s)</text><text x="48" y="14" font-size="12">v (m/s)</text></g></svg>`,
      answer: "24",
      steps: [
        r`Đọc đồ thị: $v_0 = 2\ \mathrm{m/s}$; lúc $t = 4\ \mathrm{s}$, $v = 10\ \mathrm{m/s}$.`,
        r`Độ dịch chuyển bằng diện tích hình thang dưới đồ thị: $d = \dfrac{(2 + 10) \cdot 4}{2}$.`,
        r`$d = 24\ \mathrm{m}$. Kiểm tra: $a = \dfrac{10 - 2}{4} = 2\ \mathrm{m/s^2}$, $d = 2 \cdot 4 + \dfrac{1}{2} \cdot 2 \cdot 4^2 = 24\ \mathrm{m}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một xe bắt đầu chuyển động thẳng nhanh dần đều từ trạng thái đứng yên. Sau $10\ \mathrm{s}$, xe đi được $50\ \mathrm{m}$.`,
      statements: [
        { text: r`Gia tốc của xe là $1\ \mathrm{m/s^2}$.`, answer: true, steps: [r`$v_0 = 0$ nên $d = \dfrac{1}{2}at^2$, suy ra $a = \dfrac{2d}{t^2} = \dfrac{2 \cdot 50}{10^2}$.`, r`$a = 1\ \mathrm{m/s^2}$. Phát biểu đúng.`] },
        { text: r`Vận tốc của xe lúc $t = 10\ \mathrm{s}$ là $10\ \mathrm{m/s}$.`, answer: true, steps: [r`$v = v_0 + at = 0 + 1 \cdot 10 = 10\ \mathrm{m/s}$. Phát biểu đúng.`] },
        {
          text: r`Trong giây thứ 10, xe đi được $10\ \mathrm{m}$.`,
          answer: false,
          steps: [
            r`Giây thứ 10 là khoảng từ $t = 9\ \mathrm{s}$ đến $t = 10\ \mathrm{s}$.`,
            r`$d(9) = \dfrac{1}{2} \cdot 1 \cdot 9^2 = 40{,}5\ \mathrm{m}$; $d(10) = 50\ \mathrm{m}$.`,
            r`Quãng đường trong giây thứ 10: $50 - 40{,}5 = 9{,}5\ \mathrm{m}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Quãng đường xe đi trong $5\ \mathrm{s}$ đầu bằng một nửa quãng đường đi trong $10\ \mathrm{s}$ đầu.`,
          answer: false,
          steps: [r`$d(5) = \dfrac{1}{2} \cdot 1 \cdot 5^2 = 12{,}5\ \mathrm{m}$.`, r`$12{,}5\ \mathrm{m}$ chỉ bằng một phần tư của $50\ \mathrm{m}$, vì $d$ tỉ lệ với $t^2$. Phát biểu sai.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Một ô tô đang chạy với tốc độ $54\ \mathrm{km/h}$ thì hãm phanh, chuyển động chậm dần đều với gia tốc có độ lớn $3\ \mathrm{m/s^2}$. Quãng đường từ lúc phanh đến khi xe dừng là`,
      options: [r`$75\ \mathrm{m}$.`, r`$5\ \mathrm{m}$.`, r`$486\ \mathrm{m}$.`, r`$37{,}5\ \mathrm{m}$.`],
      answer: 3,
      steps: [
        r`$v_0 = 54 : 3{,}6 = 15\ \mathrm{m/s}$, $v = 0$, $a = -3\ \mathrm{m/s^2}$.`,
        r`$v^2 - v_0^2 = 2ad$: $0 - 15^2 = 2 \cdot (-3) \cdot d$.`,
        r`$d = \dfrac{225}{6} = 37{,}5\ \mathrm{m}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một xe máy đang chạy thẳng với vận tốc $10\ \mathrm{m/s}$ thì tăng tốc nhanh dần đều. Sau khi đi thêm $75\ \mathrm{m}$, vận tốc của xe là $20\ \mathrm{m/s}$. Gia tốc của xe bằng bao nhiêu $\mathrm{m/s^2}$?`,
      answer: "2",
      steps: [
        r`Không biết thời gian nên dùng $v^2 - v_0^2 = 2ad$.`,
        r`$20^2 - 10^2 = 2 \cdot a \cdot 75$, tức là $300 = 150a$.`,
        r`$a = 2\ \mathrm{m/s^2}$.`,
      ],
    },
  ],
};

// Vật lí 10, chương 2: Sự rơi tự do.
const r = String.raw;

export default {
  title: "Sự rơi tự do",
  goals: [
    r`Nêu được sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực, và giải thích vì sao trong không khí các vật rơi nhanh chậm khác nhau.`,
    r`Nêu được đặc điểm của chuyển động rơi tự do: thẳng đứng, hướng xuống, nhanh dần đều với gia tốc $g$.`,
    r`Dùng được các công thức $v = gt$, $h = \dfrac{1}{2}gt^2$, $v^2 = 2gh$.`,
    r`Xác định được gia tốc rơi tự do từ số liệu thí nghiệm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Thả cùng lúc một viên bi và một tờ giấy phẳng: viên bi chạm đất trước. Vo tròn tờ giấy lại rồi thả lần nữa: hai vật chạm đất gần như cùng lúc. Vậy vật nặng có thật sự rơi nhanh hơn vật nhẹ không? Câu trả lời nằm ở không khí.`,
    },
    { type: "heading", text: "Rơi trong không khí và rơi tự do" },
    {
      type: "text",
      text: r`Trong không khí, vật rơi nhanh hay chậm không phải vì nặng hay nhẹ, mà vì lực cản của không khí. Tờ giấy phẳng bị không khí cản nhiều nên rơi chậm; vo tròn lại thì bị cản ít hơn nên rơi nhanh hơn. Trong ống đã hút hết không khí, hòn bi và chiếc lông chim rơi nhanh như nhau. Galileo là người đầu tiên dùng thí nghiệm (thả vật, cho bi lăn trên máng nghiêng) để bác bỏ ý cho rằng vật nặng rơi nhanh hơn vật nhẹ; thí nghiệm với ống chân không được làm sau đó.`,
    },
    {
      type: "key",
      title: "Sự rơi tự do",
      text: r`Sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực. Nếu lực cản của không khí rất nhỏ so với trọng lực (vật nhỏ, nặng, rơi không quá xa) thì sự rơi trong không khí được coi là rơi tự do.`,
    },
    { type: "heading", text: "Đặc điểm của chuyển động rơi tự do" },
    {
      type: "list",
      items: [
        r`Phương thẳng đứng (phương của dây dọi), chiều từ trên xuống dưới.`,
        r`Là chuyển động thẳng nhanh dần đều. Trong những khoảng thời gian bằng nhau liên tiếp, quãng đường rơi tăng theo tỉ lệ $1 : 3 : 5 : 7 : \dots$`,
        r`Ở cùng một nơi gần mặt đất, mọi vật rơi tự do với cùng một gia tốc $g$, gọi là gia tốc rơi tự do. $g$ thay đổi chút ít theo vĩ độ và độ cao: khoảng $9{,}78\ \mathrm{m/s^2}$ ở xích đạo, $9{,}83\ \mathrm{m/s^2}$ ở hai cực. Thường lấy $g \approx 9{,}8\ \mathrm{m/s^2}$, hoặc $g \approx 10\ \mathrm{m/s^2}$ khi đề bài cho phép.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 260 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="90" y1="10" x2="90" y2="190" stroke-dasharray="4 3" stroke-width="1"/><circle cx="90" cy="20" r="7" stroke="#38b6ff" stroke-width="2"/><circle cx="90" cy="29" r="7" stroke="#38b6ff" stroke-width="2"/><circle cx="90" cy="56" r="7" stroke="#38b6ff" stroke-width="2"/><circle cx="90" cy="101" r="7" stroke="#38b6ff" stroke-width="2"/><circle cx="90" cy="164" r="7" stroke="#38b6ff" stroke-width="2"/><g stroke-width="1.2"><line x1="110" y1="20" x2="150" y2="20"/><line x1="110" y1="29" x2="150" y2="29"/><line x1="110" y1="56" x2="150" y2="56"/><line x1="110" y1="101" x2="150" y2="101"/><line x1="110" y1="164" x2="150" y2="164"/></g><g fill="currentColor" stroke="none"><text x="70" y="24" font-size="12" text-anchor="end">0</text><text x="70" y="33" font-size="12" text-anchor="end">τ</text><text x="70" y="60" font-size="12" text-anchor="end">2τ</text><text x="70" y="105" font-size="12" text-anchor="end">3τ</text><text x="70" y="168" font-size="12" text-anchor="end">4τ</text><text x="158" y="44" font-size="12">3 phần</text><text x="158" y="82" font-size="12">5 phần</text><text x="158" y="136" font-size="12">7 phần</text><text x="158" y="28" font-size="10">1 phần</text></g></svg>`,
      caption: r`Ảnh chụp hoạt nghiệm một viên bi rơi tự do, cứ sau mỗi khoảng thời gian τ chụp một lần. Quãng đường rơi trong các khoảng liên tiếp tăng theo tỉ lệ 1 : 3 : 5 : 7.`,
    },
    {
      type: "key",
      title: "Công thức rơi tự do",
      text: r`Vật được thả rơi không vận tốc đầu ($v_0 = 0$), chọn chiều dương hướng xuống, gốc thời gian lúc thả. Vận tốc: $v = gt$. Quãng đường rơi: $h = \dfrac{1}{2}gt^2$. Liên hệ: $v^2 = 2gh$. Thời gian rơi từ độ cao $h$: $t = \sqrt{\dfrac{2h}{g}}$.`,
    },
    {
      type: "example",
      q: r`Thả một hòn đá từ độ cao $45\ \mathrm{m}$ so với mặt đất. Bỏ qua sức cản của không khí, lấy $g = 10\ \mathrm{m/s^2}$. Tính thời gian rơi, vận tốc khi chạm đất và quãng đường hòn đá rơi được trong giây cuối cùng.`,
      steps: [
        r`Thời gian rơi: $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2 \cdot 45}{10}} = \sqrt{9} = 3\ \mathrm{s}$.`,
        r`Vận tốc khi chạm đất: $v = gt = 10 \cdot 3 = 30\ \mathrm{m/s}$. Kiểm tra: $v^2 = 2gh = 2 \cdot 10 \cdot 45 = 900$, $v = 30\ \mathrm{m/s}$.`,
        r`Quãng đường rơi trong $2\ \mathrm{s}$ đầu: $h_2 = \dfrac{1}{2} \cdot 10 \cdot 2^2 = 20\ \mathrm{m}$.`,
        r`Giây cuối là từ $t = 2\ \mathrm{s}$ đến $t = 3\ \mathrm{s}$: $\Delta h = 45 - 20 = 25\ \mathrm{m}$.`,
        r`Rơi mất $3\ \mathrm{s}$, chạm đất với vận tốc $30\ \mathrm{m/s}$, giây cuối rơi được $25\ \mathrm{m}$.`,
      ],
    },
    { type: "heading", text: "Đo gia tốc rơi tự do" },
    {
      type: "text",
      text: r`Trong phòng thí nghiệm, thả một viên bi thép từ một nam châm điện, đo độ cao rơi $h$ bằng thước và thời gian rơi $t$ bằng đồng hồ đo thời gian hiện số với cổng quang điện. Từ $h = \dfrac{1}{2}gt^2$ suy ra $g = \dfrac{2h}{t^2}$. Đo nhiều lần ở nhiều độ cao khác nhau rồi lấy trung bình để giảm sai số.`,
    },
    {
      type: "example",
      q: r`Thả viên bi rơi từ độ cao $h = 0{,}800\ \mathrm{m}$, đồng hồ đo được thời gian rơi trung bình $t = 0{,}404\ \mathrm{s}$. Tính gia tốc rơi tự do tại nơi làm thí nghiệm.`,
      steps: [
        r`Từ $h = \dfrac{1}{2}gt^2$ suy ra $g = \dfrac{2h}{t^2}$.`,
        r`$t^2 = 0{,}404^2 \approx 0{,}1632\ \mathrm{s^2}$.`,
        r`$g = \dfrac{2 \cdot 0{,}800}{0{,}1632} \approx 9{,}80\ \mathrm{m/s^2}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Rơi tự do là rơi chỉ dưới tác dụng của trọng lực: thẳng đứng, hướng xuống, nhanh dần đều với gia tốc $g \approx 9{,}8\ \mathrm{m/s^2}$. Mọi vật rơi tự do như nhau, không phụ thuộc khối lượng. $v = gt$; $h = \dfrac{1}{2}gt^2$; $v^2 = 2gh$. Quãng đường trong giây thứ $n$ bằng $h(n) - h(n - 1)$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ vật nặng rơi nhanh hơn vật nhẹ. Khác nhau trong không khí là do lực cản, không phải do khối lượng.`,
        r`Lỗi hay gặp: quên số $\dfrac{1}{2}$, tính $h = gt^2$.`,
        r`Lỗi hay gặp: dùng $g = 10\ \mathrm{m/s^2}$ khi đề bài cho $g = 9{,}8\ \mathrm{m/s^2}$. Luôn dùng đúng giá trị đề bài cho.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong một ống thuỷ tinh đã hút hết không khí, thả cùng lúc từ cùng một độ cao một hòn bi chì và một chiếc lông chim. Kết quả là`,
      options: [
        r`hai vật rơi nhanh như nhau.`,
        r`hòn bi chì rơi nhanh hơn vì nặng hơn.`,
        r`lông chim rơi nhanh hơn vì nhẹ hơn.`,
        r`lông chim lơ lửng, không rơi.`,
      ],
      answer: 0,
      explain: r`Trong chân không không có lực cản, cả hai vật chỉ chịu trọng lực và rơi tự do với cùng gia tốc $g$, nên rơi nhanh như nhau.`,
    },
    {
      kind: "short",
      q: r`Thả rơi tự do một vật nhỏ. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Quãng đường vật rơi được trong $2\ \mathrm{s}$ đầu tiên là bao nhiêu mét?`,
      answer: "19,6",
      steps: [
        r`Vật thả rơi không vận tốc đầu: $h = \dfrac{1}{2}gt^2$.`,
        r`$h = \dfrac{1}{2} \cdot 9{,}8 \cdot 2^2 = 4{,}9 \cdot 4$.`,
        r`$h = 19{,}6\ \mathrm{m}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một vật nhỏ được thả rơi tự do từ độ cao $80\ \mathrm{m}$ so với mặt đất. Lấy $g = 10\ \mathrm{m/s^2}$.`,
      statements: [
        {
          text: r`Thời gian rơi của vật là $8\ \mathrm{s}$.`,
          answer: false,
          steps: [r`$t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2 \cdot 80}{10}} = \sqrt{16} = 4\ \mathrm{s}$.`, r`$8\ \mathrm{s}$ là kết quả sai khi lấy $\dfrac{h}{g}$. Phát biểu sai.`],
        },
        { text: r`Vận tốc của vật khi chạm đất là $40\ \mathrm{m/s}$.`, answer: true, steps: [r`$v = gt = 10 \cdot 4 = 40\ \mathrm{m/s}$. Phát biểu đúng.`] },
        {
          text: r`Sau $2\ \mathrm{s}$ (nửa thời gian rơi), vật đã rơi được một nửa độ cao, tức là $40\ \mathrm{m}$.`,
          answer: false,
          steps: [r`$h_2 = \dfrac{1}{2} \cdot 10 \cdot 2^2 = 20\ \mathrm{m}$.`, r`$20\ \mathrm{m}$ chỉ bằng một phần tư độ cao, vì $h$ tỉ lệ với $t^2$. Phát biểu sai.`],
        },
        {
          text: r`Quãng đường vật rơi được trong giây cuối cùng là $35\ \mathrm{m}$.`,
          answer: true,
          steps: [r`Trong $3\ \mathrm{s}$ đầu: $h_3 = \dfrac{1}{2} \cdot 10 \cdot 3^2 = 45\ \mathrm{m}$.`, r`Giây cuối (từ $3\ \mathrm{s}$ đến $4\ \mathrm{s}$): $80 - 45 = 35\ \mathrm{m}$. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Thả rơi tự do vật A từ độ cao $h$ và vật B từ độ cao $4h$. Thời gian rơi của vật B gấp mấy lần thời gian rơi của vật A?`,
      options: [r`4 lần.`, r`2 lần.`, r`16 lần.`, r`8 lần.`],
      answer: 1,
      steps: [
        r`$t = \sqrt{\dfrac{2h}{g}}$: thời gian rơi tỉ lệ với $\sqrt{h}$.`,
        r`$\dfrac{t_B}{t_A} = \sqrt{\dfrac{4h}{h}} = \sqrt{4}$.`,
        r`$t_B = 2t_A$: gấp 2 lần.`,
      ],
    },
    {
      kind: "choice",
      q: r`Gia tốc rơi tự do của một vật gần mặt đất phụ thuộc vào`,
      options: [r`khối lượng của vật.`, r`hình dạng của vật.`, r`vĩ độ địa lí và độ cao của nơi thả vật.`, r`vận tốc lúc bắt đầu thả vật.`],
      answer: 2,
      explain: r`Ở cùng một nơi, mọi vật rơi tự do với cùng gia tốc $g$, không phụ thuộc khối lượng, hình dạng hay vận tốc đầu. $g$ chỉ thay đổi theo vị trí: theo vĩ độ (khoảng $9{,}78\ \mathrm{m/s^2}$ ở xích đạo, $9{,}83\ \mathrm{m/s^2}$ ở cực) và giảm khi lên cao.`,
    },
    {
      kind: "short",
      q: r`Trong thí nghiệm đo gia tốc rơi tự do, một viên bi rơi từ độ cao $1{,}000\ \mathrm{m}$ mất thời gian $0{,}452\ \mathrm{s}$. Gia tốc rơi tự do đo được bằng bao nhiêu $\mathrm{m/s^2}$? (Làm tròn đến hai chữ số sau dấu phẩy.)`,
      answer: "9,79",
      steps: [
        r`Từ $h = \dfrac{1}{2}gt^2$ suy ra $g = \dfrac{2h}{t^2}$.`,
        r`$t^2 = 0{,}452^2 = 0{,}204304\ \mathrm{s^2}$.`,
        r`$g = \dfrac{2 \cdot 1{,}000}{0{,}204304} \approx 9{,}789\ \mathrm{m/s^2}$.`,
        r`Làm tròn: $g \approx 9{,}79\ \mathrm{m/s^2}$.`,
      ],
    },
  ],
};

// Vật lí 10, chương 2: Chuyển động biến đổi. Gia tốc.
const r = String.raw;

export default {
  title: "Chuyển động biến đổi. Gia tốc",
  goals: [
    r`Nêu được chuyển động biến đổi là chuyển động có vận tốc thay đổi.`,
    r`Định nghĩa được gia tốc $\vec{a} = \dfrac{\Delta\vec{v}}{\Delta t}$ và tính được gia tốc, đơn vị $\mathrm{m/s^2}$.`,
    r`Dựa vào chiều của gia tốc và vận tốc, phân biệt được chuyển động nhanh dần và chậm dần.`,
    r`Xác định được gia tốc từ số liệu đo bằng cổng quang điện.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Quảng cáo ô tô hay ghi: "tăng tốc từ 0 lên $100\ \mathrm{km/h}$ trong 6 giây". Con số này không nói xe chạy nhanh bao nhiêu, mà nói vận tốc của xe thay đổi nhanh bao nhiêu. Đại lượng đo điều đó gọi là gia tốc.`,
    },
    { type: "heading", text: "Chuyển động biến đổi" },
    {
      type: "text",
      text: r`Hầu hết chuyển động quanh ta có vận tốc thay đổi: xe buýt rời bến chạy nhanh dần, xe đạp phanh trước đèn đỏ chạy chậm dần, quả bóng ném lên chậm dần rồi rơi xuống nhanh dần. Chuyển động có vận tốc thay đổi gọi là chuyển động biến đổi.`,
    },
    {
      type: "key",
      title: "Gia tốc",
      text: r`Gia tốc cho biết vận tốc thay đổi nhanh hay chậm. Nó bằng độ biến thiên vận tốc chia cho thời gian xảy ra biến thiên đó: $\vec{a} = \dfrac{\Delta\vec{v}}{\Delta t} = \dfrac{\vec{v} - \vec{v}_0}{t - t_0}$. Trên đường thẳng: $a = \dfrac{v - v_0}{\Delta t}$. Đơn vị: $\mathrm{m/s^2}$. Gia tốc là một vectơ, có hướng.`,
    },
    {
      type: "text",
      text: r`Gia tốc $2\ \mathrm{m/s^2}$ nghĩa là cứ mỗi giây, vận tốc tăng thêm $2\ \mathrm{m/s}$. Gia tốc $-2\ \mathrm{m/s^2}$ (khi vật chạy theo chiều dương) nghĩa là mỗi giây vận tốc giảm $2\ \mathrm{m/s}$.`,
    },
    {
      type: "example",
      q: r`Một ô tô đang đứng yên thì tăng tốc trên đường thẳng, sau $8\ \mathrm{s}$ đạt vận tốc $72\ \mathrm{km/h}$. Tính gia tốc của ô tô.`,
      steps: [
        r`Đổi đơn vị: $v = 72\ \mathrm{km/h} = \dfrac{72}{3{,}6} = 20\ \mathrm{m/s}$; $v_0 = 0$.`,
        r`$a = \dfrac{v - v_0}{\Delta t} = \dfrac{20 - 0}{8}$.`,
        r`$a = 2{,}5\ \mathrm{m/s^2}$: mỗi giây vận tốc tăng thêm $2{,}5\ \mathrm{m/s}$.`,
      ],
    },
    { type: "heading", text: "Nhanh dần hay chậm dần?" },
    {
      type: "key",
      title: "Chiều của gia tốc",
      text: r`Chuyển động nhanh dần: $\vec{a}$ cùng chiều với $\vec{v}$; trên trục toạ độ, $a$ và $v$ cùng dấu ($a \cdot v > 0$). Chuyển động chậm dần: $\vec{a}$ ngược chiều với $\vec{v}$; $a$ và $v$ trái dấu ($a \cdot v < 0$). Dấu của riêng $a$ không cho biết vật nhanh dần hay chậm dần.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 160" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="30" y="30" width="50" height="26" rx="5"/><line x1="90" y1="36" x2="160" y2="36" stroke-width="2"/><line x1="90" y1="52" x2="135" y2="52" stroke="#38b6ff" stroke-width="2.4"/><rect x="30" y="100" width="50" height="26" rx="5"/><line x1="90" y1="106" x2="160" y2="106" stroke-width="2"/><line x1="135" y1="122" x2="90" y2="122" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M168 36 l-10 -4.500 v9 z"/><path d="M143 52 l-10 -4.500 v9 z" fill="#38b6ff"/><path d="M168 106 l-10 -4.500 v9 z"/><path d="M82 122 l10 -4.500 v9 z" fill="#38b6ff"/><text x="174" y="40" font-size="13">v</text><text x="150" y="56" font-size="13">a</text><text x="174" y="110" font-size="13">v</text><text x="142" y="126" font-size="13">a</text><text x="200" y="50" font-size="13">nhanh dần</text><text x="200" y="120" font-size="13">chậm dần</text></g></svg>`,
      caption: r`Trên: gia tốc cùng chiều vận tốc, xe chạy nhanh dần. Dưới: gia tốc ngược chiều vận tốc, xe chạy chậm dần.`,
    },
    {
      type: "example",
      q: r`Một bạn đang đạp xe với vận tốc $6\ \mathrm{m/s}$ thì phanh, xe chạy chậm dần đều và dừng lại sau $3\ \mathrm{s}$. Chọn chiều dương là chiều chuyển động. Tính gia tốc của xe và cho biết hướng của gia tốc.`,
      steps: [
        r`$v_0 = 6\ \mathrm{m/s}$, $v = 0$ (xe dừng), $\Delta t = 3\ \mathrm{s}$.`,
        r`$a = \dfrac{v - v_0}{\Delta t} = \dfrac{0 - 6}{3}$.`,
        r`$a = -2\ \mathrm{m/s^2}$.`,
        r`$a < 0$ còn $v > 0$: gia tốc ngược chiều chuyển động, đúng với chuyển động chậm dần. Độ lớn gia tốc là $2\ \mathrm{m/s^2}$.`,
      ],
    },
    { type: "heading", text: "Đo gia tốc bằng cổng quang điện" },
    {
      type: "text",
      text: r`Trong phòng thí nghiệm, xe trượt có gắn tấm chắn sáng bề rộng $b$ đi qua hai cổng quang điện. Đồng hồ đo thời gian chắn sáng ở mỗi cổng ($t_1$, $t_2$) và thời gian xe đi từ cổng 1 đến cổng 2 ($\Delta t$). Vì $b$ rất nhỏ, vận tốc tại mỗi cổng gần bằng $v_1 = \dfrac{b}{t_1}$, $v_2 = \dfrac{b}{t_2}$. Gia tốc: $a = \dfrac{v_2 - v_1}{\Delta t}$.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Gia tốc $a = \dfrac{\Delta v}{\Delta t}$, đơn vị $\mathrm{m/s^2}$, cho biết vận tốc thay đổi nhanh hay chậm. $a$ và $v$ cùng dấu: nhanh dần. $a$ và $v$ trái dấu: chậm dần. Nhớ đổi km/h sang m/s trước khi tính.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nghĩ "gia tốc âm là chậm dần". Một vật chạy theo chiều âm với gia tốc âm thì đang nhanh dần.`,
        r`Lỗi hay gặp: dùng km/h cùng với giây, ra đơn vị lẫn lộn. Đổi hết sang m/s và s.`,
        r`Lỗi hay gặp: nhầm gia tốc lớn với vận tốc lớn. Xe chạy rất nhanh nhưng đều thì gia tốc bằng 0.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị của gia tốc trong hệ SI là`,
      options: [r`$\mathrm{m/s}$.`, r`$\mathrm{m/s^2}$.`, r`$\mathrm{m^2/s}$.`, r`$\mathrm{km/h}$.`],
      answer: 1,
      explain: r`$a = \dfrac{\Delta v}{\Delta t}$: đơn vị của vận tốc ($\mathrm{m/s}$) chia cho đơn vị thời gian ($\mathrm{s}$), được $\mathrm{m/s^2}$.`,
    },
    {
      kind: "choice",
      q: r`Một xe máy đang chạy thẳng với tốc độ $36\ \mathrm{km/h}$ thì tăng tốc, sau $5\ \mathrm{s}$ đạt $54\ \mathrm{km/h}$. Gia tốc của xe là`,
      options: [r`$3{,}6\ \mathrm{m/s^2}$.`, r`$18\ \mathrm{m/s^2}$.`, r`$1\ \mathrm{m/s^2}$.`, r`$0{,}2\ \mathrm{m/s^2}$.`],
      answer: 2,
      steps: [
        r`Đổi đơn vị: $v_0 = 36 : 3{,}6 = 10\ \mathrm{m/s}$; $v = 54 : 3{,}6 = 15\ \mathrm{m/s}$.`,
        r`$a = \dfrac{v - v_0}{\Delta t} = \dfrac{15 - 10}{5}$.`,
        r`$a = 1\ \mathrm{m/s^2}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một viên bi được đẩy lên một máng nghiêng thẳng với vận tốc ban đầu $4\ \mathrm{m/s}$. Sau $2\ \mathrm{s}$ viên bi dừng lại, rồi lăn ngược xuống; lúc $t = 4\ \mathrm{s}$ vận tốc của nó có độ lớn $4\ \mathrm{m/s}$. Chọn chiều dương hướng lên theo máng.`,
      statements: [
        { text: r`Trong $2\ \mathrm{s}$ đầu, viên bi chuyển động chậm dần.`, answer: true, explain: r`Vận tốc giảm từ $4\ \mathrm{m/s}$ về 0 nên viên bi chuyển động chậm dần.` },
        {
          text: r`Gia tốc của viên bi trong $2\ \mathrm{s}$ đầu là $2\ \mathrm{m/s^2}$.`,
          answer: false,
          steps: [r`$a = \dfrac{v - v_0}{\Delta t} = \dfrac{0 - 4}{2} = -2\ \mathrm{m/s^2}$.`, r`Gia tốc âm, hướng xuống theo máng, không phải $2\ \mathrm{m/s^2}$. Phát biểu sai.`],
        },
        {
          text: r`Từ $t = 2\ \mathrm{s}$ đến $t = 4\ \mathrm{s}$, gia tốc của viên bi vẫn là $-2\ \mathrm{m/s^2}$.`,
          answer: true,
          steps: [
            r`Bi lăn xuống, ngược chiều dương: lúc $t = 4\ \mathrm{s}$ thì $v = -4\ \mathrm{m/s}$.`,
            r`$a = \dfrac{-4 - 0}{4 - 2} = -2\ \mathrm{m/s^2}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Vì gia tốc âm nên từ $t = 2\ \mathrm{s}$ đến $t = 4\ \mathrm{s}$ viên bi chuyển động chậm dần.`,
          answer: false,
          explain: r`Trong khoảng này $v < 0$ và $a < 0$, cùng dấu, nên viên bi chuyển động nhanh dần (độ lớn vận tốc tăng từ 0 lên $4\ \mathrm{m/s}$).`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một xe trượt có gắn tấm chắn sáng rộng $2\ \mathrm{cm}$ chuyển động nhanh dần qua hai cổng quang điện. Thời gian chắn sáng ở cổng 1 là $0{,}040\ \mathrm{s}$, ở cổng 2 là $0{,}016\ \mathrm{s}$. Thời gian xe đi từ cổng 1 đến cổng 2 là $0{,}30\ \mathrm{s}$. Gia tốc của xe bằng bao nhiêu $\mathrm{m/s^2}$?`,
      answer: "2,5",
      steps: [
        r`Đổi $b = 2\ \mathrm{cm} = 0{,}02\ \mathrm{m}$.`,
        r`$v_1 = \dfrac{b}{t_1} = \dfrac{0{,}02}{0{,}040} = 0{,}5\ \mathrm{m/s}$.`,
        r`$v_2 = \dfrac{b}{t_2} = \dfrac{0{,}02}{0{,}016} = 1{,}25\ \mathrm{m/s}$.`,
        r`$a = \dfrac{v_2 - v_1}{\Delta t} = \dfrac{1{,}25 - 0{,}5}{0{,}30} = 2{,}5\ \mathrm{m/s^2}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Trên một trục toạ độ, vật nào sau đây đang chuyển động nhanh dần?`,
      options: [
        r`$v = 5\ \mathrm{m/s}$, $a = -2\ \mathrm{m/s^2}$.`,
        r`$v = -5\ \mathrm{m/s}$, $a = 2\ \mathrm{m/s^2}$.`,
        r`$v = 5\ \mathrm{m/s}$, $a = 0$.`,
        r`$v = -5\ \mathrm{m/s}$, $a = -2\ \mathrm{m/s^2}$.`,
      ],
      answer: 3,
      explain: r`Nhanh dần khi $a$ và $v$ cùng dấu. Chỉ phương án cuối có $v$ và $a$ cùng âm. Hai phương án đầu có $a$, $v$ trái dấu nên chậm dần; phương án $a = 0$ là chuyển động đều.`,
    },
  ],
};

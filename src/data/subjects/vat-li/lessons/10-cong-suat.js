// Vật lí 10, chương 4: Công suất.
const r = String.raw;

export default {
  title: "Công suất",
  goals: [
    r`Nêu được ý nghĩa của công suất: đại lượng cho biết công được thực hiện nhanh hay chậm.`,
    r`Tính được công suất bằng $P = \dfrac{A}{t}$, đơn vị oát (W).`,
    r`Chứng minh và dùng được $P = Fv$ khi lực cùng hướng với vận tốc.`,
    r`Giải thích được vì sao xe lên dốc phải về số nhỏ, đi chậm lại.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Em và bạn cùng xách một xô nước lên tầng 3. Em đi mất 30 giây, bạn đi mất 1 phút. Công hai người làm như nhau, nhưng em làm nhanh gấp đôi. Đại lượng đo "làm nhanh hay chậm" ấy gọi là công suất.`,
    },
    { type: "heading", text: "Công suất là gì" },
    {
      type: "key",
      title: "Công suất",
      text: r`Công suất là công thực hiện được trong một đơn vị thời gian: $P = \dfrac{A}{t}$. Trong đó $A$ (J) là công thực hiện trong thời gian $t$ (s). Đơn vị công suất là oát (W): $1\ \mathrm{W} = 1\ \mathrm{J/s}$.`,
    },
    {
      type: "list",
      items: [
        r`Bội số hay dùng: $1\ \mathrm{kW} = 1000\ \mathrm{W}$, $1\ \mathrm{MW} = 10^6\ \mathrm{W}$.`,
        r`Mã lực (HP) là đơn vị cũ còn dùng cho động cơ: $1\ \mathrm{HP} \approx 746\ \mathrm{W}$.`,
        r`Kilôoát giờ ($\mathrm{kW \cdot h}$) là đơn vị của công (năng lượng), không phải công suất: $1\ \mathrm{kW \cdot h} = 3{,}6 \cdot 10^6\ \mathrm{J}$. Đây là "số điện" trên hoá đơn tiền điện.`,
      ],
    },
    {
      type: "example",
      q: r`Một cần cẩu nâng đều một kiện hàng $500\ \mathrm{kg}$ lên cao $12\ \mathrm{m}$ trong $20\ \mathrm{s}$. Lấy $g = 10\ \mathrm{m/s^2}$. Tính công suất của cần cẩu.`,
      steps: [
        r`Nâng đều nên lực nâng bằng trọng lượng: $F = mg = 500 \cdot 10 = 5000\ \mathrm{N}$.`,
        r`Công của lực nâng: $A = Fh = 5000 \cdot 12 = 60\,000\ \mathrm{J}$.`,
        r`$P = \dfrac{A}{t} = \dfrac{60\,000}{20}$.`,
        r`$P = 3000\ \mathrm{W} = 3\ \mathrm{kW}$.`,
      ],
    },
    { type: "heading", text: "Công suất và vận tốc" },
    {
      type: "text",
      text: r`Khi lực $F$ không đổi và cùng hướng với chuyển động, trong thời gian $t$ vật đi được $s$ thì $A = Fs$. Chia cho $t$: $P = \dfrac{Fs}{t} = Fv$, với $v = \dfrac{s}{t}$ là tốc độ của vật.`,
    },
    {
      type: "key",
      title: "Công suất theo lực và tốc độ",
      text: r`Lực $F$ cùng hướng với vận tốc thì $P = Fv$. Trong đó $F$ (N), $v$ (m/s), $P$ (W). Nếu $v$ thay đổi, $P = Fv$ cho công suất tức thời tại lúc vật có tốc độ $v$.`,
    },
    {
      type: "text",
      text: r`Công suất tối đa của động cơ xe là có hạn. Từ $F = \dfrac{P}{v}$: muốn lực kéo lớn (để leo dốc), xe phải chạy chậm lại. Vì vậy khi lên dốc, người lái về số nhỏ: xe đi chậm hơn nhưng lực kéo lớn hơn.`,
    },
    {
      type: "example",
      q: r`Một ô tô chạy đều trên đường thẳng với tốc độ $72\ \mathrm{km/h}$. Lực kéo của động cơ là $2000\ \mathrm{N}$. Tính công suất của động cơ.`,
      steps: [
        r`Đổi $v = 72\ \mathrm{km/h} = \dfrac{72}{3{,}6} = 20\ \mathrm{m/s}$.`,
        r`Lực kéo cùng hướng chuyển động: $P = Fv = 2000 \cdot 20$.`,
        r`$P = 40\,000\ \mathrm{W} = 40\ \mathrm{kW}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Công suất cho biết công được thực hiện nhanh hay chậm: $P = \dfrac{A}{t}$, đơn vị W ($1\ \mathrm{W} = 1\ \mathrm{J/s}$). Lực cùng hướng vận tốc: $P = Fv$. Cùng công suất, đi càng chậm thì lực kéo càng lớn.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: để tốc độ ở km/h khi dùng $P = Fv$. Phải đổi ra m/s (chia cho 3,6).`,
        r`Lỗi hay gặp: để thời gian ở phút. Trong $P = \dfrac{A}{t}$, $t$ phải tính bằng giây.`,
        r`Lỗi hay gặp: nhầm kW (công suất) với $\mathrm{kW \cdot h}$ (năng lượng).`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị nào sau đây là đơn vị của công suất?`,
      options: [r`Jun (J).`, r`Oát (W).`, r`Kilôoát giờ ($\mathrm{kW \cdot h}$).`, r`Niutơn (N).`],
      answer: 1,
      explain: r`Công suất tính bằng oát: $1\ \mathrm{W} = 1\ \mathrm{J/s}$. Jun và kilôoát giờ là đơn vị của công (năng lượng); niutơn là đơn vị của lực.`,
    },
    {
      kind: "choice",
      q: r`Một máy bơm đưa $300\ \mathrm{kg}$ nước lên bể cao $6\ \mathrm{m}$ trong 1 phút. Lấy $g = 10\ \mathrm{m/s^2}$. Công suất có ích của máy bơm là`,
      options: [r`$30\ \mathrm{W}$.`, r`$3000\ \mathrm{W}$.`, r`$18\,000\ \mathrm{W}$.`, r`$300\ \mathrm{W}$.`],
      answer: 3,
      steps: [
        r`Công đưa nước lên cao: $A = mgh = 300 \cdot 10 \cdot 6 = 18\,000\ \mathrm{J}$.`,
        r`Đổi $t = 1\ \text{phút} = 60\ \mathrm{s}$.`,
        r`$P = \dfrac{A}{t} = \dfrac{18\,000}{60} = 300\ \mathrm{W}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một xe máy chạy đều trên đường thẳng nằm ngang với tốc độ $36\ \mathrm{km/h}$ trong 10 phút. Lực kéo của động cơ là $300\ \mathrm{N}$.`,
      statements: [
        { text: r`Tốc độ của xe là $10\ \mathrm{m/s}$.`, answer: true, steps: [r`$v = \dfrac{36}{3{,}6} = 10\ \mathrm{m/s}$. Phát biểu đúng.`] },
        { text: r`Công suất của động cơ là $3\ \mathrm{kW}$.`, answer: true, steps: [r`$P = Fv = 300 \cdot 10 = 3000\ \mathrm{W}$.`, r`$3000\ \mathrm{W} = 3\ \mathrm{kW}$. Phát biểu đúng.`] },
        {
          text: r`Công của lực kéo trong 10 phút là $18\ \mathrm{kJ}$.`,
          answer: false,
          steps: [
            r`Đổi $t = 10\ \text{phút} = 600\ \mathrm{s}$.`,
            r`$A = Pt = 3000 \cdot 600 = 1\,800\,000\ \mathrm{J} = 1800\ \mathrm{kJ}$.`,
            r`$18\ \mathrm{kJ}$ là kết quả khi để $t = 6$ hoặc quên đổi đơn vị. Phát biểu sai.`,
          ],
        },
        {
          text: r`Khi lên dốc, nếu giữ nguyên công suất mà cần lực kéo lớn hơn thì xe phải chạy nhanh hơn.`,
          answer: false,
          explain: r`Từ $F = \dfrac{P}{v}$: giữ $P$ không đổi, muốn $F$ lớn hơn thì $v$ phải nhỏ hơn. Xe phải chạy chậm lại.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một người kéo đều một thùng nước $12\ \mathrm{kg}$ từ đáy giếng sâu $8\ \mathrm{m}$ lên miệng giếng trong $16\ \mathrm{s}$. Lấy $g = 10\ \mathrm{m/s^2}$. Công suất của người đó là bao nhiêu oát?`,
      answer: "60",
      steps: [
        r`Kéo đều nên lực kéo bằng trọng lượng: $F = mg = 12 \cdot 10 = 120\ \mathrm{N}$.`,
        r`$A = Fh = 120 \cdot 8 = 960\ \mathrm{J}$.`,
        r`$P = \dfrac{A}{t} = \dfrac{960}{16} = 60\ \mathrm{W}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Động cơ ô tô có công suất $60\ \mathrm{kW}$, xe chạy đều trên đường nằm ngang. Tổng lực cản tác dụng lên xe là $2400\ \mathrm{N}$. Tốc độ của xe là bao nhiêu km/h?`,
      answer: "90",
      steps: [
        r`Xe chạy đều nên lực kéo bằng lực cản: $F = 2400\ \mathrm{N}$.`,
        r`$v = \dfrac{P}{F} = \dfrac{60\,000}{2400} = 25\ \mathrm{m/s}$.`,
        r`Đổi: $25 \cdot 3{,}6 = 90\ \mathrm{km/h}$.`,
      ],
    },
  ],
};

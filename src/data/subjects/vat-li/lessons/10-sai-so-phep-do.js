// Vật lí 10, chương 1: Sai số trong phép đo các đại lượng vật lí.
const r = String.raw;

export default {
  title: "Sai số trong phép đo các đại lượng vật lí",
  goals: [
    r`Phân biệt được phép đo trực tiếp và phép đo gián tiếp; sai số hệ thống và sai số ngẫu nhiên.`,
    r`Tính được giá trị trung bình $\overline{A}$, sai số tuyệt đối $\Delta A$ và sai số tương đối $\delta A$ của một đại lượng đo nhiều lần.`,
    r`Viết đúng kết quả đo dưới dạng $A = \overline{A} \pm \Delta A$.`,
    r`Tính được sai số của một tổng, một hiệu, một tích hay một thương.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Ba bạn cùng bấm đồng hồ đo thời gian một viên bi lăn xuống máng nghiêng và được ba số khác nhau: $1{,}52\ \mathrm{s}$, $1{,}48\ \mathrm{s}$, $1{,}55\ \mathrm{s}$. Không ai đo "sai" cả: mọi phép đo đều có sai số. Bài này dạy em cách tính sai số và viết kết quả đo cho đúng.`,
    },
    { type: "heading", text: "Phép đo trực tiếp và gián tiếp" },
    {
      type: "list",
      items: [
        r`Phép đo trực tiếp: đọc giá trị ngay trên dụng cụ đo. Ví dụ: đo chiều dài bằng thước, đo thời gian bằng đồng hồ.`,
        r`Phép đo gián tiếp: tính giá trị qua công thức từ các đại lượng đo trực tiếp. Ví dụ: tốc độ $v = \dfrac{s}{t}$ tính từ quãng đường $s$ và thời gian $t$ đã đo.`,
      ],
    },
    { type: "heading", text: "Hai loại sai số" },
    {
      type: "list",
      items: [
        r`Sai số hệ thống: do dụng cụ đo hoặc cách đo, làm kết quả luôn lệch về một phía. Ví dụ: cân chưa chỉnh kim về số 0, thước bị mòn đầu. Mỗi dụng cụ có sai số dụng cụ, thường lấy bằng một nửa hoặc một độ chia nhỏ nhất. Khắc phục bằng cách hiệu chỉnh dụng cụ trước khi đo.`,
        r`Sai số ngẫu nhiên: do nhiều yếu tố ngẫu nhiên như phản xạ của người bấm đồng hồ, gió, rung động. Kết quả lúc lớn lúc nhỏ hơn giá trị thật. Giảm bằng cách đo nhiều lần rồi lấy trung bình.`,
      ],
    },
    { type: "heading", text: "Cách tính sai số" },
    {
      type: "key",
      title: "Giá trị trung bình và sai số",
      text: r`Đo $n$ lần được $A_1, A_2, \dots, A_n$. Giá trị trung bình: $\overline{A} = \dfrac{A_1 + A_2 + \dots + A_n}{n}$. Sai số của từng lần đo: $\Delta A_i = |\overline{A} - A_i|$. Sai số ngẫu nhiên (sai số tuyệt đối trung bình): $\overline{\Delta A} = \dfrac{\Delta A_1 + \Delta A_2 + \dots + \Delta A_n}{n}$. Sai số tuyệt đối của phép đo: $\Delta A = \overline{\Delta A} + \Delta A_{dc}$, với $\Delta A_{dc}$ là sai số dụng cụ.`,
    },
    {
      type: "key",
      title: "Sai số tương đối và cách viết kết quả",
      text: r`Sai số tương đối: $\delta A = \dfrac{\Delta A}{\overline{A}} \cdot 100\%$. Sai số tương đối càng nhỏ thì phép đo càng chính xác. Kết quả đo viết là $A = \overline{A} \pm \Delta A$. Sai số tuyệt đối thường làm tròn lấy một chữ số có nghĩa, và $\overline{A}$ được viết đến cùng hàng thập phân với $\Delta A$.`,
    },
    {
      type: "example",
      q: r`Đo thời gian rơi của một viên bi 5 lần bằng đồng hồ có sai số dụng cụ $0{,}001\ \mathrm{s}$, được: $0{,}402$; $0{,}398$; $0{,}405$; $0{,}399$; $0{,}396$ (đơn vị giây). Tính giá trị trung bình, sai số tuyệt đối, sai số tương đối và viết kết quả đo.`,
      table: {
        head: ["Lần đo", "1", "2", "3", "4", "5"],
        rows: [
          ["$t\\ (\\mathrm{s})$", "0,402", "0,398", "0,405", "0,399", "0,396"],
          ["$\\Delta t_i\\ (\\mathrm{s})$", "0,002", "0,002", "0,005", "0,001", "0,004"],
        ],
      },
      steps: [
        r`$\overline{t} = \dfrac{0{,}402 + 0{,}398 + 0{,}405 + 0{,}399 + 0{,}396}{5} = \dfrac{2{,}000}{5} = 0{,}400\ \mathrm{s}$.`,
        r`Sai số từng lần $\Delta t_i = |\overline{t} - t_i|$: $0{,}002$; $0{,}002$; $0{,}005$; $0{,}001$; $0{,}004$ (s).`,
        r`$\overline{\Delta t} = \dfrac{0{,}002 + 0{,}002 + 0{,}005 + 0{,}001 + 0{,}004}{5} = \dfrac{0{,}014}{5} = 0{,}0028\ \mathrm{s}$.`,
        r`$\Delta t = \overline{\Delta t} + \Delta t_{dc} = 0{,}0028 + 0{,}001 = 0{,}0038\ \mathrm{s}$, làm tròn thành $0{,}004\ \mathrm{s}$.`,
        r`$\delta t = \dfrac{0{,}004}{0{,}400} \cdot 100\% = 1\%$.`,
        r`Kết quả: $t = 0{,}400 \pm 0{,}004\ \mathrm{s}$.`,
      ],
    },
    { type: "heading", text: "Sai số của phép đo gián tiếp" },
    {
      type: "key",
      title: "Sai số của tổng, hiệu, tích, thương",
      text: r`Tổng hoặc hiệu: nếu $F = X + Y$ hoặc $F = X - Y$ thì $\Delta F = \Delta X + \Delta Y$ (các sai số tuyệt đối luôn cộng lại). Tích hoặc thương: nếu $F = X \cdot Y$ hoặc $F = \dfrac{X}{Y}$ thì $\delta F = \delta X + \delta Y$ (các sai số tương đối cộng lại). Luỹ thừa: nếu $F = X^n$ thì $\delta F = n\,\delta X$.`,
    },
    {
      type: "example",
      q: r`Một xe trượt đi quãng đường $s = 0{,}800 \pm 0{,}004\ \mathrm{m}$ trong thời gian $t = 0{,}400 \pm 0{,}004\ \mathrm{s}$. Tính tốc độ trung bình $v = \dfrac{s}{t}$ và viết kết quả kèm sai số.`,
      steps: [
        r`$\overline{v} = \dfrac{\overline{s}}{\overline{t}} = \dfrac{0{,}800}{0{,}400} = 2{,}00\ \mathrm{m/s}$.`,
        r`$\delta s = \dfrac{0{,}004}{0{,}800} = 0{,}5\%$; $\delta t = \dfrac{0{,}004}{0{,}400} = 1\%$.`,
        r`$v$ là một thương nên $\delta v = \delta s + \delta t = 0{,}5\% + 1\% = 1{,}5\%$.`,
        r`$\Delta v = \delta v \cdot \overline{v} = 0{,}015 \cdot 2{,}00 = 0{,}03\ \mathrm{m/s}$.`,
        r`Kết quả: $v = 2{,}00 \pm 0{,}03\ \mathrm{m/s}$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Sai số hệ thống làm kết quả lệch về một phía, khắc phục bằng hiệu chỉnh dụng cụ; sai số ngẫu nhiên giảm bằng cách đo nhiều lần. $\Delta A = \overline{\Delta A} + \Delta A_{dc}$, $\delta A = \dfrac{\Delta A}{\overline{A}} \cdot 100\%$, kết quả $A = \overline{A} \pm \Delta A$. Tổng, hiệu: cộng sai số tuyệt đối. Tích, thương: cộng sai số tương đối.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: với một hiệu $F = X - Y$, lấy $\Delta F = \Delta X - \Delta Y$. Sai số luôn cộng lại, không bao giờ trừ đi.`,
        r`Lỗi hay gặp: với tích, thương lại cộng sai số tuyệt đối. Phải cộng sai số tương đối.`,
        r`Lỗi hay gặp: viết kết quả có quá nhiều chữ số, như $0{,}4000 \pm 0{,}0038\ \mathrm{s}$. Làm tròn sai số trước, rồi viết giá trị trung bình đến cùng hàng với sai số.`,
        r`Lỗi hay gặp: quên cộng sai số dụng cụ vào sai số ngẫu nhiên.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một cái cân, khi chưa đặt vật đã chỉ $0{,}2\ \mathrm{kg}$. Dùng cân này đo khối lượng mà không chỉnh lại thì sai số mắc phải là`,
      options: [r`sai số ngẫu nhiên.`, r`sai số tương đối.`, r`sai số hệ thống.`, r`sai số do phản xạ của người đo.`],
      answer: 2,
      explain: r`Mọi kết quả đều lớn hơn giá trị thật $0{,}2\ \mathrm{kg}$, tức là lệch về một phía do dụng cụ. Đó là sai số hệ thống, khắc phục bằng cách chỉnh kim cân về 0 trước khi đo.`,
    },
    {
      kind: "short",
      q: r`Đo chiều dài một cuốn sách 4 lần được: $26{,}2$; $26{,}6$; $26{,}4$; $26{,}4$ (đơn vị cm). Lấy sai số dụng cụ là $0{,}1\ \mathrm{cm}$. Sai số tuyệt đối $\Delta L$ của phép đo bằng bao nhiêu xentimét?`,
      answer: "0,2",
      steps: [
        r`$\overline{L} = \dfrac{26{,}2 + 26{,}6 + 26{,}4 + 26{,}4}{4} = \dfrac{105{,}6}{4} = 26{,}4\ \mathrm{cm}$.`,
        r`Sai số từng lần: $0{,}2$; $0{,}2$; $0$; $0$ (cm).`,
        r`$\overline{\Delta L} = \dfrac{0{,}2 + 0{,}2 + 0 + 0}{4} = 0{,}1\ \mathrm{cm}$.`,
        r`$\Delta L = \overline{\Delta L} + \Delta L_{dc} = 0{,}1 + 0{,}1 = 0{,}2\ \mathrm{cm}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một tấm bìa hình chữ nhật có chiều dài $a = 20{,}0 \pm 0{,}1\ \mathrm{cm}$ và chiều rộng $b = 10{,}0 \pm 0{,}1\ \mathrm{cm}$.`,
      statements: [
        {
          text: r`Sai số tương đối của phép đo chiều dài là $0{,}5\%$.`,
          answer: true,
          steps: [r`$\delta a = \dfrac{\Delta a}{\overline{a}} = \dfrac{0{,}1}{20{,}0} = 0{,}005 = 0{,}5\%$. Phát biểu đúng.`],
        },
        {
          text: r`Chu vi $P = 2(a + b)$ có sai số tuyệt đối $0{,}2\ \mathrm{cm}$.`,
          answer: false,
          steps: [
            r`$P = a + a + b + b$ là một tổng của bốn số đo.`,
            r`$\Delta P = \Delta a + \Delta a + \Delta b + \Delta b = 4 \cdot 0{,}1 = 0{,}4\ \mathrm{cm}$, không phải $0{,}2\ \mathrm{cm}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Diện tích $S = ab$ có sai số tương đối $1{,}5\%$.`,
          answer: true,
          steps: [
            r`$\delta b = \dfrac{0{,}1}{10{,}0} = 1\%$.`,
            r`$S$ là một tích nên $\delta S = \delta a + \delta b = 0{,}5\% + 1\% = 1{,}5\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Diện tích tấm bìa viết là $S = 200 \pm 0{,}2\ \mathrm{cm^2}$.`,
          answer: false,
          steps: [
            r`$\overline{S} = 20{,}0 \cdot 10{,}0 = 200\ \mathrm{cm^2}$.`,
            r`$\Delta S = \delta S \cdot \overline{S} = 0{,}015 \cdot 200 = 3\ \mathrm{cm^2}$.`,
            r`Kết quả đúng là $S = 200 \pm 3\ \mathrm{cm^2}$. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      kind: "choice",
      q: r`Để giảm sai số ngẫu nhiên khi đo thời gian rơi của một vật, cách làm hợp lí nhất là`,
      options: [
        r`đo nhiều lần rồi lấy giá trị trung bình.`,
        r`chỉ đo một lần thật cẩn thận.`,
        r`dùng đồng hồ có độ chia nhỏ nhất lớn hơn.`,
        r`làm tròn kết quả đến hàng đơn vị.`,
      ],
      answer: 0,
      explain: r`Sai số ngẫu nhiên làm kết quả lúc lớn lúc nhỏ hơn giá trị thật. Đo nhiều lần rồi lấy trung bình thì các sai lệch này bù trừ một phần cho nhau.`,
    },
    {
      kind: "short",
      q: r`Đo hai đoạn thẳng được $l_1 = 12{,}50 \pm 0{,}05\ \mathrm{cm}$ và $l_2 = 7{,}30 \pm 0{,}10\ \mathrm{cm}$. Hiệu $l = l_1 - l_2$ có sai số tuyệt đối bằng bao nhiêu xentimét? (Viết đủ hai chữ số thập phân.)`,
      answer: "0,15",
      steps: [
        r`$\overline{l} = 12{,}50 - 7{,}30 = 5{,}20\ \mathrm{cm}$.`,
        r`Với một hiệu, các sai số tuyệt đối cộng lại: $\Delta l = \Delta l_1 + \Delta l_2$.`,
        r`$\Delta l = 0{,}05 + 0{,}10 = 0{,}15\ \mathrm{cm}$. Kết quả: $l = 5{,}20 \pm 0{,}15\ \mathrm{cm}$.`,
      ],
    },
  ],
};

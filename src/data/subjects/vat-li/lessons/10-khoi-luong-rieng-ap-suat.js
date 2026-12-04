// Vật lí 10, chương 3: Khối lượng riêng. Áp suất chất lỏng.
const r = String.raw;

export default {
  title: "Khối lượng riêng. Áp suất chất lỏng",
  goals: [
    r`Tính được khối lượng riêng $\rho = \dfrac{m}{V}$ và đổi được giữa $\mathrm{g/cm^3}$ và $\mathrm{kg/m^3}$.`,
    r`Tính được áp suất $p = \dfrac{F}{S}$ và giải thích được cách tăng, giảm áp suất.`,
    r`Tính được áp suất chất lỏng ở độ sâu $h$: $p = p_0 + \rho g h$.`,
    r`Giải thích được vì sao càng lặn sâu, áp suất càng lớn.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Một tấm ván mỏng nằm trên tuyết thì không lún, nhưng một người đi giày thường lại lún sâu đến đầu gối. Thợ lặn xuống sâu vài chục mét thì tai đau nhức. Cả hai chuyện đều liên quan đến một đại lượng: áp suất. Trước hết, ta cần biết một vật "đặc" đến mức nào: khối lượng riêng.`,
    },
    { type: "heading", text: "Khối lượng riêng" },
    {
      type: "key",
      title: "Khối lượng riêng",
      text: r`Khối lượng riêng của một chất là khối lượng của một đơn vị thể tích chất đó: $\rho = \dfrac{m}{V}$, với $m$ (kg) là khối lượng, $V$ (m³) là thể tích. Đơn vị: $\mathrm{kg/m^3}$; hay dùng thêm $\mathrm{g/cm^3}$, với $1\ \mathrm{g/cm^3} = 1000\ \mathrm{kg/m^3}$.`,
    },
    {
      type: "table",
      table: {
        head: ["Chất", r`$\rho$ (kg/m³)`],
        rows: [
          ["Nước", "1000"],
          ["Dầu ăn", r`khoảng $900$`],
          ["Nhôm", "2700"],
          ["Sắt", "7800"],
          ["Không khí (0 °C, áp suất 1 atm)", r`khoảng $1{,}29$`],
        ],
      },
    },
    { type: "heading", text: "Áp suất" },
    {
      type: "key",
      title: "Áp suất",
      text: r`Áp suất là độ lớn của áp lực (lực ép vuông góc với mặt bị ép) trên một đơn vị diện tích: $p = \dfrac{F}{S}$, với $F$ (N) là áp lực, $S$ (m²) là diện tích bị ép. Đơn vị là paxcan: $1\ \mathrm{Pa} = 1\ \mathrm{N/m^2}$.`,
    },
    {
      type: "text",
      text: r`Cùng một áp lực, diện tích bị ép càng nhỏ thì áp suất càng lớn. Vì vậy mũi đinh, lưỡi dao được làm thật nhọn, sắc. Ngược lại, xe tăng có bánh xích rộng, ván trượt tuyết dài và rộng để giảm áp suất, không bị lún.`,
    },
    {
      type: "example",
      q: r`Một khối nhôm đặc hình hộp chữ nhật kích thước $5\ \mathrm{cm} \times 4\ \mathrm{cm} \times 10\ \mathrm{cm}$ có khối lượng $540\ \mathrm{g}$. Lấy $g = 10\ \mathrm{m/s^2}$. a) Tính khối lượng riêng của nhôm. b) Tính áp suất khối nhôm gây ra trên mặt bàn nằm ngang khi đặt mặt $5\ \mathrm{cm} \times 10\ \mathrm{cm}$ xuống, và khi đặt mặt $5\ \mathrm{cm} \times 4\ \mathrm{cm}$ xuống.`,
      steps: [
        r`Thể tích: $V = 5 \cdot 4 \cdot 10 = 200\ \mathrm{cm^3}$. Khối lượng riêng: $\rho = \dfrac{540}{200} = 2{,}7\ \mathrm{g/cm^3} = 2700\ \mathrm{kg/m^3}$.`,
        r`Áp lực bằng trọng lượng: $F = mg = 0{,}54 \cdot 10 = 5{,}4\ \mathrm{N}$.`,
        r`Mặt lớn: $S_1 = 50\ \mathrm{cm^2} = 5 \cdot 10^{-3}\ \mathrm{m^2}$, nên $p_1 = \dfrac{5{,}4}{5 \cdot 10^{-3}} = 1080\ \mathrm{Pa}$.`,
        r`Mặt nhỏ: $S_2 = 20\ \mathrm{cm^2} = 2 \cdot 10^{-3}\ \mathrm{m^2}$, nên $p_2 = \dfrac{5{,}4}{2 \cdot 10^{-3}} = 2700\ \mathrm{Pa}$.`,
        r`Cùng khối nhôm, đặt mặt nhỏ xuống thì áp suất lớn gấp $2{,}5$ lần.`,
      ],
    },
    { type: "heading", text: "Áp suất chất lỏng" },
    {
      type: "text",
      text: r`Chất lỏng có trọng lượng, nên lớp chất lỏng phía trên đè lên lớp phía dưới. Vì vậy chất lỏng gây áp suất lên đáy bình, thành bình và lên mọi vật ở trong nó, theo mọi hướng. Xét một cột chất lỏng cao $h$, tiết diện $S$: trọng lượng của nó là $\rho S h g$, chia cho diện tích $S$ được áp suất $\rho g h$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 185" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="60" y="60" width="200" height="110" fill="#38b6ff" fill-opacity="0.12" stroke="none"/><path d="M60 30 V170 H260 V30"/><line x1="60" y1="60" x2="260" y2="60" stroke="#38b6ff" stroke-width="1.6"/><g stroke-width="1.1"><line x1="120" y1="70" x2="120" y2="120"/><line x1="128" y1="130" x2="196" y2="130" stroke-dasharray="4 3"/><line x1="90" y1="18" x2="90" y2="48"/><line x1="230" y1="18" x2="230" y2="48"/></g><g fill="currentColor" stroke="none"><path d="M120 60 l-4 9 h8 z"/><path d="M120 130 l-4 -9 h8 z"/><path d="M90 58 l-4 -10 h8 z"/><path d="M230 58 l-4 -10 h8 z"/><circle cx="200" cy="130" r="4"/><text x="108" y="100" font-size="15" text-anchor="end">h</text><text x="210" y="134" font-size="14">M</text><text x="102" y="34" font-size="14">p₀</text><text x="242" y="34" font-size="14">p₀</text></g></svg>`,
      caption: r`Điểm M nằm ở độ sâu h so với mặt thoáng. Áp suất khí quyển p₀ tác dụng lên mặt thoáng và được truyền xuống mọi điểm trong chất lỏng.`,
    },
    {
      type: "key",
      title: "Áp suất chất lỏng",
      text: r`Tại điểm ở độ sâu $h$ (m) trong chất lỏng có khối lượng riêng $\rho$ (kg/m³) đứng yên, áp suất là $p = p_0 + \rho g h$, trong đó $p_0$ là áp suất khí quyển ở mặt thoáng (khoảng $1{,}013 \cdot 10^5\ \mathrm{Pa}$), $\rho g h$ là áp suất do riêng cột chất lỏng gây ra. Hai điểm chênh nhau độ sâu $\Delta h$: $\Delta p = \rho g \Delta h$.`,
    },
    {
      type: "list",
      items: [
        r`Áp suất chất lỏng chỉ phụ thuộc độ sâu và khối lượng riêng của chất lỏng, không phụ thuộc hình dạng bình hay diện tích đáy.`,
        r`Các điểm cùng độ sâu trong cùng một chất lỏng đứng yên có áp suất bằng nhau.`,
        r`Trong nước, cứ xuống sâu thêm khoảng $10\ \mathrm{m}$ thì áp suất tăng thêm khoảng $1$ atm.`,
      ],
    },
    {
      type: "example",
      q: r`Một thợ lặn ở độ sâu $20\ \mathrm{m}$ dưới mặt biển. Khối lượng riêng của nước biển là $1030\ \mathrm{kg/m^3}$, áp suất khí quyển $p_0 = 1{,}01 \cdot 10^5\ \mathrm{Pa}$, lấy $g = 9{,}8\ \mathrm{m/s^2}$. Tính áp suất tại độ sâu đó.`,
      steps: [
        r`Áp suất do cột nước biển: $\rho g h = 1030 \cdot 9{,}8 \cdot 20 = 201\ 880\ \mathrm{Pa}$.`,
        r`Áp suất toàn phần: $p = p_0 + \rho g h = 101\ 000 + 201\ 880 = 302\ 880\ \mathrm{Pa}$.`,
        r`$p \approx 3{,}03 \cdot 10^5\ \mathrm{Pa}$, gấp khoảng 3 lần áp suất khí quyển. Vì vậy thợ lặn thấy tai bị ép mạnh.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$\rho = \dfrac{m}{V}$; $1\ \mathrm{g/cm^3} = 1000\ \mathrm{kg/m^3}$. $p = \dfrac{F}{S}$, đơn vị $\mathrm{Pa} = \mathrm{N/m^2}$. Trong chất lỏng: $p = p_0 + \rho g h$, càng sâu áp suất càng lớn; $\Delta p = \rho g \Delta h$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên đổi đơn vị diện tích, thể tích: $1\ \mathrm{cm^2} = 10^{-4}\ \mathrm{m^2}$, $1\ \mathrm{cm^3} = 10^{-6}\ \mathrm{m^3}$.`,
        r`Lỗi hay gặp: đo $h$ từ đáy bình lên. $h$ là độ sâu, đo từ mặt thoáng xuống.`,
        r`Lỗi hay gặp: quên cộng $p_0$ khi đề hỏi áp suất toàn phần (áp suất tuyệt đối), hoặc cộng $p_0$ khi đề chỉ hỏi áp suất do chất lỏng gây ra.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị paxcan (Pa) của áp suất bằng`,
      options: [r`$1\ \mathrm{N \cdot m^2}$.`, r`$1\ \mathrm{kg/m^3}$.`, r`$1\ \mathrm{N/m^2}$.`, r`$1\ \mathrm{N/m}$.`],
      answer: 2,
      explain: r`Từ $p = \dfrac{F}{S}$: lực (N) chia diện tích (m²), nên $1\ \mathrm{Pa} = 1\ \mathrm{N/m^2}$.`,
    },
    {
      kind: "choice",
      q: r`Hai điểm A và B trong một hồ nước đứng yên, B sâu hơn A $2\ \mathrm{m}$. Khối lượng riêng của nước là $1000\ \mathrm{kg/m^3}$, lấy $g = 10\ \mathrm{m/s^2}$. Áp suất tại B lớn hơn tại A`,
      options: [r`$2000\ \mathrm{Pa}$.`, r`$20\ 000\ \mathrm{Pa}$.`, r`$200\ 000\ \mathrm{Pa}$.`, r`$5000\ \mathrm{Pa}$.`],
      answer: 1,
      steps: [r`$\Delta p = \rho g \Delta h = 1000 \cdot 10 \cdot 2$.`, r`$\Delta p = 20\ 000\ \mathrm{Pa}$.`],
    },
    {
      kind: "tf",
      q: r`Một bể bơi chứa nước sâu $1{,}5\ \mathrm{m}$. Khối lượng riêng của nước là $1000\ \mathrm{kg/m^3}$, áp suất khí quyển $p_0 = 1{,}01 \cdot 10^5\ \mathrm{Pa}$, lấy $g = 9{,}8\ \mathrm{m/s^2}$.`,
      statements: [
        { text: r`Áp suất do nước gây ra tại đáy bể là $14\ 700\ \mathrm{Pa}$.`, answer: true, steps: [r`$\rho g h = 1000 \cdot 9{,}8 \cdot 1{,}5 = 14\ 700\ \mathrm{Pa}$. Phát biểu đúng.`] },
        {
          text: r`Áp suất toàn phần tại đáy bể là $1{,}157 \cdot 10^5\ \mathrm{Pa}$.`,
          answer: true,
          steps: [r`$p = p_0 + \rho g h = 101\ 000 + 14\ 700 = 115\ 700\ \mathrm{Pa}$.`, r`$115\ 700\ \mathrm{Pa} = 1{,}157 \cdot 10^5\ \mathrm{Pa}$. Phát biểu đúng.`],
        },
        {
          text: r`Áp suất do nước gây ra tại một điểm cách đáy bể $0{,}5\ \mathrm{m}$ là $4900\ \mathrm{Pa}$.`,
          answer: false,
          steps: [r`Điểm cách đáy $0{,}5\ \mathrm{m}$ thì ở độ sâu $h = 1{,}5 - 0{,}5 = 1\ \mathrm{m}$.`, r`$\rho g h = 1000 \cdot 9{,}8 \cdot 1 = 9800\ \mathrm{Pa}$, không phải $4900\ \mathrm{Pa}$. Phát biểu sai.`],
        },
        { text: r`Nếu bể có đáy rộng gấp đôi mà vẫn sâu $1{,}5\ \mathrm{m}$ thì áp suất tại đáy bể lớn gấp đôi.`, answer: false, explain: r`Áp suất chất lỏng $p = p_0 + \rho g h$ chỉ phụ thuộc độ sâu, không phụ thuộc diện tích đáy. Đáy rộng hơn thì áp lực lên đáy lớn hơn, nhưng áp suất không đổi.` },
      ],
    },
    {
      kind: "short",
      q: r`Một chai chứa $1{,}5$ lít dầu ăn. Khối lượng dầu trong chai là $1{,}38\ \mathrm{kg}$. Khối lượng riêng của dầu ăn bằng bao nhiêu $\mathrm{kg/m^3}$ (ghi số nguyên)?`,
      answer: "920",
      steps: [
        r`Đổi $V = 1{,}5\ \text{lít} = 1{,}5\ \mathrm{dm^3} = 1{,}5 \cdot 10^{-3}\ \mathrm{m^3}$.`,
        r`$\rho = \dfrac{m}{V} = \dfrac{1{,}38}{1{,}5 \cdot 10^{-3}}$.`,
        r`$\rho = 920\ \mathrm{kg/m^3}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một người khối lượng $60\ \mathrm{kg}$ đứng bằng hai chân trên sàn nhà nằm ngang. Diện tích tiếp xúc của mỗi bàn chân với sàn là $150\ \mathrm{cm^2}$. Lấy $g = 10\ \mathrm{m/s^2}$. Áp suất người đó gây ra trên sàn bằng bao nhiêu kilôpaxcan (kPa) (ghi số nguyên)?`,
      answer: "20",
      steps: [
        r`Áp lực bằng trọng lượng: $F = mg = 60 \cdot 10 = 600\ \mathrm{N}$.`,
        r`Diện tích hai bàn chân: $S = 2 \cdot 150 = 300\ \mathrm{cm^2} = 0{,}03\ \mathrm{m^2}$.`,
        r`$p = \dfrac{F}{S} = \dfrac{600}{0{,}03} = 20\ 000\ \mathrm{Pa}$.`,
        r`$p = 20\ \mathrm{kPa}$.`,
      ],
    },
  ],
};

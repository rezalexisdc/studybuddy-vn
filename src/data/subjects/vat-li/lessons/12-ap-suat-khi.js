// Vật lí 12, chương 2: Áp suất khí theo mô hình động học phân tử.
const r = String.raw;

export default {
  title: "Áp suất khí theo mô hình động học phân tử",
  goals: [
    r`Giải thích được vì sao chất khí gây áp suất lên thành bình bằng chuyển động của các phân tử.`,
    r`Viết và dùng được công thức $p = \dfrac{1}{3} n m \overline{v^2}$, với $n$ là mật độ phân tử.`,
    r`Dùng mô hình phân tử để giải thích định tính sự thay đổi áp suất khi nén khí hoặc nung nóng khí.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Bơm căng một quả bóng, vỏ bóng bị đẩy căng ra về mọi phía. Bên trong chỉ có không khí, không có gì "tì" vào vỏ bóng cả. Vậy cái gì đã đẩy vỏ bóng? Đó là vô số phân tử khí đang va chạm vào nó.`,
    },
    { type: "heading", text: "Vì sao chất khí gây áp suất?" },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="250" y1="20" x2="250" y2="180" stroke-width="3"/><g stroke-width="1"><line x1="250" y1="40" x2="264" y2="26"/><line x1="250" y1="65" x2="264" y2="51"/><line x1="250" y1="90" x2="264" y2="76"/><line x1="250" y1="115" x2="264" y2="101"/><line x1="250" y1="140" x2="264" y2="126"/><line x1="250" y1="165" x2="264" y2="151"/></g><circle cx="110" cy="70" r="8" fill="currentColor"/><line x1="124" y1="70" x2="196" y2="70" stroke-width="2"/><path d="M204 70l-10 -5v10z" fill="currentColor"/><circle cx="170" cy="140" r="8" fill="currentColor"/><line x1="156" y1="140" x2="84" y2="140" stroke-width="2"/><path d="M76 140l10 -5v10z" fill="currentColor"/><g font-size="13" fill="currentColor" stroke="none"><text x="24" y="40">Trước va chạm</text><text x="24" y="112">Sau va chạm</text><text x="150" y="60">v</text><text x="112" y="130">v</text><text x="270" y="100" transform="rotate(90 270 100)">thành bình</text></g></svg>`,
      caption: r`Một phân tử khối lượng $m$ bay vuông góc tới thành bình với tốc độ $v$ rồi bật ngược lại với cùng tốc độ. Động lượng của nó đổi chiều, độ biến thiên có độ lớn $2mv$.`,
    },
    {
      type: "text",
      text: r`Mỗi phân tử khí khi va chạm vào thành bình thì bật ngược lại, động lượng của nó thay đổi. Theo định luật II và III Newton, thành bình tác dụng lực lên phân tử thì phân tử cũng tác dụng lên thành bình một lực. Lực của một phân tử thì vô cùng nhỏ, nhưng mỗi giây có một số rất lớn phân tử va chạm vào thành bình. Tổng cộng chúng tạo ra một lực đẩy đáng kể và đều đặn, đó chính là áp suất của khí.`,
    },
    {
      type: "list",
      items: [
        r`Mật độ phân tử càng lớn (càng nhiều phân tử trong một đơn vị thể tích) thì mỗi giây càng có nhiều va chạm, áp suất càng lớn.`,
        r`Phân tử chuyển động càng nhanh thì va chạm càng nhiều và mỗi va chạm càng mạnh, áp suất càng lớn.`,
        r`Phân tử có khối lượng càng lớn thì ở cùng tốc độ, mỗi va chạm càng mạnh, áp suất càng lớn.`,
      ],
    },
    { type: "heading", text: "Công thức áp suất" },
    {
      type: "text",
      text: r`Các phân tử có tốc độ khác nhau, nên ta dùng giá trị trung bình của bình phương tốc độ, kí hiệu $\overline{v^2}$. Các phân tử chuyển động hỗn loạn, không ưu tiên phương nào trong ba phương vuông góc của không gian. Vì vậy chỉ có $\dfrac{1}{3}$ của $\overline{v^2}$ ứng với chuyển động theo phương vuông góc với một thành bình. Tính tổng lực của các va chạm lên một đơn vị diện tích, ta được công thức sau.`,
    },
    {
      type: "key",
      title: "Áp suất khí theo mô hình động học phân tử",
      text: r`$p = \dfrac{1}{3} n m \overline{v^2}$. Trong đó: $p$ là áp suất khí ($\mathrm{Pa}$); $n = \dfrac{N}{V}$ là mật độ phân tử, tức số phân tử trong một đơn vị thể tích ($\mathrm{m^{-3}}$); $m$ là khối lượng một phân tử ($\mathrm{kg}$); $\overline{v^2}$ là trung bình của bình phương tốc độ các phân tử ($\mathrm{m^2/s^2}$).`,
    },
    {
      type: "text",
      text: r`Chú ý: trong bài này và bài sau, $n$ là mật độ phân tử chứ không phải số mol như trong $pV = nRT$. Tích $nm$ là khối lượng của các phân tử trong một đơn vị thể tích, tức là khối lượng riêng $\rho$ của khí. Vì vậy công thức còn viết được là $p = \dfrac{1}{3} \rho \overline{v^2}$.`,
    },
    { type: "heading", text: "Dùng mô hình để giải thích" },
    {
      type: "table",
      table: {
        head: ["Tác động", "Ở mức phân tử", "Kết quả"],
        rows: [
          ["Nén khí, giữ nguyên nhiệt độ", r`Mật độ phân tử $n$ tăng, $\overline{v^2}$ không đổi: mỗi giây có nhiều va chạm hơn lên mỗi đơn vị diện tích.`, "Áp suất tăng (định luật Boyle)."],
          ["Nung nóng khí trong bình kín", r`$n$ không đổi, $\overline{v^2}$ tăng: va chạm nhiều hơn và mạnh hơn.`, "Áp suất tăng (quá trình đẳng tích)."],
          ["Nung nóng khí, pit-tông tự do", r`$\overline{v^2}$ tăng, khí giãn ra nên $n$ giảm, hai thay đổi bù nhau.`, "Áp suất không đổi (quá trình đẳng áp)."],
        ],
      },
    },
    {
      type: "example",
      q: r`Khí nitrogen trong một bình có mật độ phân tử $2{,}5 \cdot 10^{25}\ \mathrm{m^{-3}}$. Khối lượng một phân tử nitrogen là $4{,}65 \cdot 10^{-26}\ \mathrm{kg}$ và trung bình của bình phương tốc độ các phân tử là $2{,}6 \cdot 10^5\ \mathrm{m^2/s^2}$. Tính áp suất khí trong bình.`,
      steps: [
        r`Công thức: $p = \dfrac{1}{3} n m \overline{v^2}$. Các số liệu đã ở đơn vị SI.`,
        r`Tính $nm$ trước: $2{,}5 \cdot 10^{25} \cdot 4{,}65 \cdot 10^{-26} = 1{,}1625\ \mathrm{kg/m^3}$ (đây là khối lượng riêng của khí).`,
        r`$p = \dfrac{1}{3} \cdot 1{,}1625 \cdot 2{,}6 \cdot 10^5 \approx 1{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Áp suất khí trong bình khoảng $1{,}0 \cdot 10^5\ \mathrm{Pa}$, xấp xỉ áp suất khí quyển.`,
      ],
    },
    {
      type: "example",
      q: r`Ở áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$, một lượng khí oxygen có khối lượng riêng $1{,}3\ \mathrm{kg/m^3}$. Tính trung bình của bình phương tốc độ các phân tử oxygen, rồi lấy căn bậc hai để ước lượng tốc độ của chúng.`,
      steps: [
        r`Có khối lượng riêng nên dùng $p = \dfrac{1}{3} \rho \overline{v^2}$.`,
        r`Suy ra $\overline{v^2} = \dfrac{3p}{\rho} = \dfrac{3 \cdot 1{,}0 \cdot 10^5}{1{,}3}$.`,
        r`$\overline{v^2} \approx 2{,}3 \cdot 10^5\ \mathrm{m^2/s^2}$.`,
        r`Lấy căn bậc hai: $\sqrt{\overline{v^2}} \approx 480\ \mathrm{m/s}$. Phân tử khí chuyển động nhanh hơn cả tốc độ âm thanh trong không khí (khoảng $340\ \mathrm{m/s}$).`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Khí gây áp suất vì các phân tử khí va chạm vào thành bình. Công thức: $p = \dfrac{1}{3} n m \overline{v^2} = \dfrac{1}{3} \rho \overline{v^2}$, với $n$ là mật độ phân tử, $m$ là khối lượng một phân tử, $\rho$ là khối lượng riêng của khí. Áp suất tăng khi mật độ phân tử tăng hoặc khi các phân tử chuyển động nhanh hơn.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: lấy $n$ là số mol. Trong công thức này $n = \dfrac{N}{V}$ là số phân tử trong $1\ \mathrm{m^3}$.`,
        r`Lỗi hay gặp: lấy $m$ là khối lượng cả khối khí. Ở đây $m$ là khối lượng một phân tử, tính bằng $\dfrac{M}{N_A}$ và đổi ra kg.`,
        r`Lỗi hay gặp: nhầm $\overline{v^2}$ (trung bình của bình phương tốc độ) với bình phương của tốc độ trung bình. Hai giá trị này khác nhau.`,
        r`Lỗi hay gặp: quên đổi mật độ từ $\mathrm{cm^{-3}}$ sang $\mathrm{m^{-3}}$: $1\ \mathrm{cm^{-3}} = 10^6\ \mathrm{m^{-3}}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Theo mô hình động học phân tử, nguyên nhân gây ra áp suất của chất khí lên thành bình là`,
      options: [
        r`trọng lượng của các phân tử khí đè lên thành bình.`,
        r`lực hút giữa các phân tử khí và thành bình.`,
        r`các phân tử khí chuyển động hỗn loạn va chạm vào thành bình.`,
        r`các phân tử khí nở ra khi chúng nóng lên.`,
      ],
      answer: 2,
      explain: r`Mỗi va chạm của phân tử lên thành bình tác dụng một lực nhỏ; số va chạm rất lớn tạo ra áp suất. Khí ép lên cả nắp bình phía trên, nên áp suất không phải do trọng lượng. Phân tử cũng không nở ra khi nóng, chúng chỉ chuyển động nhanh hơn.`,
    },
    {
      kind: "choice",
      q: r`Một lượng khí lí tưởng biến đổi sao cho mật độ phân tử giảm còn một nửa, đồng thời trung bình của bình phương tốc độ các phân tử tăng gấp $4$ lần. Áp suất của khí`,
      options: [r`tăng $8$ lần.`, r`tăng $2$ lần.`, r`không đổi.`, r`tăng $4$ lần.`],
      answer: 1,
      steps: [
        r`$p = \dfrac{1}{3} n m \overline{v^2}$, khối lượng phân tử $m$ không đổi nên $p$ tỉ lệ với tích $n \overline{v^2}$.`,
        r`$n$ nhân với $\dfrac{1}{2}$, $\overline{v^2}$ nhân với $4$: tích nhân với $\dfrac{1}{2} \cdot 4 = 2$.`,
        r`Vậy áp suất tăng $2$ lần.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một bình thép kín, cứng, chứa một lượng khí lí tưởng. Người ta nung nóng bình. Xét khí trong bình theo mô hình động học phân tử.`,
      statements: [
        {
          text: r`Mật độ phân tử khí trong bình không đổi.`,
          answer: true,
          explain: r`Bình kín nên số phân tử $N$ không đổi, bình cứng nên thể tích $V$ không đổi. Do đó $n = \dfrac{N}{V}$ không đổi.`,
        },
        {
          text: r`Mỗi giây, số va chạm của các phân tử khí lên $1\ \mathrm{cm^2}$ thành bình tăng lên.`,
          answer: true,
          explain: r`Nhiệt độ tăng thì các phân tử chuyển động nhanh hơn. Mật độ không đổi nhưng phân tử bay nhanh hơn nên mỗi giây có nhiều phân tử kịp tới thành bình hơn.`,
        },
        {
          text: r`Áp suất tăng chỉ do số va chạm tăng, còn lực trung bình của mỗi va chạm lên thành bình không đổi.`,
          answer: false,
          explain: r`Phân tử bay nhanh hơn thì độ biến thiên động lượng $2mv$ trong mỗi va chạm cũng lớn hơn, nên mỗi va chạm mạnh hơn. Áp suất tăng do cả hai nguyên nhân: va chạm nhiều hơn và mạnh hơn.`,
        },
        {
          text: r`Khối lượng của mỗi phân tử khí tăng lên khi nhiệt độ tăng.`,
          answer: false,
          explain: r`Khối lượng phân tử là đặc trưng của chất khí, không phụ thuộc nhiệt độ. Khi nung nóng chỉ có $\overline{v^2}$ tăng.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bình chứa khí helium có mật độ nguyên tử $3{,}0 \cdot 10^{25}\ \mathrm{m^{-3}}$ ở áp suất $1{,}2 \cdot 10^5\ \mathrm{Pa}$. Khối lượng một nguyên tử helium là $6{,}64 \cdot 10^{-27}\ \mathrm{kg}$. Trung bình của bình phương tốc độ các nguyên tử helium là $x \cdot 10^6\ \mathrm{m^2/s^2}$. Tìm $x$ (làm tròn đến hàng phần mười).`,
      answer: "1,8",
      steps: [
        r`Từ $p = \dfrac{1}{3} n m \overline{v^2}$ suy ra $\overline{v^2} = \dfrac{3p}{nm}$.`,
        r`Tính $nm = 3{,}0 \cdot 10^{25} \cdot 6{,}64 \cdot 10^{-27} = 0{,}1992\ \mathrm{kg/m^3}$.`,
        r`$\overline{v^2} = \dfrac{3 \cdot 1{,}2 \cdot 10^5}{0{,}1992} \approx 1{,}807 \cdot 10^6\ \mathrm{m^2/s^2}$.`,
        r`Làm tròn đến hàng phần mười: $x = 1{,}8$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một bình dung tích $5{,}0$ lít chứa $8{,}0\ \mathrm{g}$ khí. Trung bình của bình phương tốc độ các phân tử khí trong bình là $1{,}8 \cdot 10^5\ \mathrm{m^2/s^2}$. Áp suất khí trong bình là bao nhiêu kPa?`,
      answer: "96",
      steps: [
        r`Đổi đơn vị: khối lượng khí $8{,}0\ \mathrm{g} = 8{,}0 \cdot 10^{-3}\ \mathrm{kg}$; $V = 5{,}0$ lít $= 5{,}0 \cdot 10^{-3}\ \mathrm{m^3}$.`,
        r`Khối lượng riêng của khí: $\rho = \dfrac{8{,}0 \cdot 10^{-3}}{5{,}0 \cdot 10^{-3}} = 1{,}6\ \mathrm{kg/m^3}$.`,
        r`$p = \dfrac{1}{3} \rho \overline{v^2} = \dfrac{1}{3} \cdot 1{,}6 \cdot 1{,}8 \cdot 10^5 = 96\,000\ \mathrm{Pa}$.`,
        r`Đổi sang kPa: $p = 96\ \mathrm{kPa}$.`,
      ],
    },
  ],
};

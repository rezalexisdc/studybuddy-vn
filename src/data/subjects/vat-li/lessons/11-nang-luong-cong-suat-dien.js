// Vật lí 11, chương 4: Năng lượng điện và công suất điện.
const r = String.raw;

export default {
  title: "Năng lượng điện và công suất điện",
  goals: [
    r`Tính được năng lượng điện tiêu thụ $A = UIt$ và công suất điện $P = UI$ của một đoạn mạch.`,
    r`Dùng được định luật Joule – Lenz $Q = I^2Rt$ và các công thức $P = I^2R = \dfrac{U^2}{R}$.`,
    r`Đổi được giữa jun và kilôoát giờ, tính được tiền điện.`,
    r`Tính được công suất của nguồn $P_{ng} = \xi I$ và hiệu suất của nguồn $H = \dfrac{U}{\xi}$.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Cuối tháng, gia đình em nhận hoá đơn tiền điện tính theo "số điện". Một "số" là gì, và vì sao chiếc bình nóng lạnh tốn điện hơn hẳn bóng đèn? Bài này giúp em tự tính được.`,
    },
    { type: "heading", text: "Năng lượng điện tiêu thụ" },
    {
      type: "text",
      text: r`Khi có dòng điện $I$ chạy qua đoạn mạch có hiệu điện thế $U$ trong thời gian $t$, điện lượng $q = It$ dịch chuyển qua mạch. Lực điện thực hiện công $A = qU = UIt$. Công này chính là năng lượng điện mà đoạn mạch tiêu thụ, chuyển thành nhiệt, ánh sáng, cơ năng...`,
    },
    {
      type: "key",
      title: "Năng lượng điện và công suất điện",
      text: r`Năng lượng điện tiêu thụ: $A = UIt$ (J). Công suất điện là năng lượng điện tiêu thụ trong một đơn vị thời gian: $P = \dfrac{A}{t} = UI$, đơn vị oát (W). Đơn vị năng lượng thường dùng trong đời sống: $1\ \mathrm{kWh} = 3{,}6 \cdot 10^6\ \mathrm{J}$ (một "số điện").`,
    },
    {
      type: "text",
      text: r`Trên mỗi thiết bị điện có ghi hiệu điện thế định mức và công suất định mức, ví dụ "220 V – 1000 W". Dùng đúng hiệu điện thế định mức thì thiết bị hoạt động bình thường và tiêu thụ đúng công suất định mức.`,
    },
    { type: "heading", text: "Định luật Joule – Lenz" },
    {
      type: "key",
      title: "Định luật Joule – Lenz",
      text: r`Nhiệt lượng toả ra ở một vật dẫn tỉ lệ thuận với điện trở của vật dẫn, với bình phương cường độ dòng điện và với thời gian dòng điện chạy qua: $Q = I^2Rt$. Với vật dẫn chỉ toả nhiệt (điện trở, dây đốt nóng): $P = UI = I^2R = \dfrac{U^2}{R}$.`,
    },
    {
      type: "example",
      q: r`Một ấm điện ghi $220\ \mathrm{V} - 1\,000\ \mathrm{W}$ được dùng ở hiệu điện thế $220\ \mathrm{V}$ trong 15 phút. Tính năng lượng điện ấm tiêu thụ (theo kWh và theo J), cường độ dòng điện và điện trở của ấm.`,
      steps: [
        r`Dùng đúng định mức nên $P = 1\,000\ \mathrm{W} = 1\ \mathrm{kW}$. 15 phút $= 0{,}25$ giờ $= 900\ \mathrm{s}$.`,
        r`$A = Pt = 1 \cdot 0{,}25 = 0{,}25\ \mathrm{kWh}$, hay $A = 1\,000 \cdot 900 = 9 \cdot 10^5\ \mathrm{J}$.`,
        r`$I = \dfrac{P}{U} = \dfrac{1\,000}{220} \approx 4{,}55\ \mathrm{A}$.`,
        r`$R = \dfrac{U^2}{P} = \dfrac{220^2}{1\,000} = 48{,}4\ \Omega$.`,
      ],
    },
    { type: "heading", text: "Năng lượng và công suất của nguồn điện" },
    {
      type: "text",
      text: r`Nguồn điện cũng thực hiện công: lực lạ đưa điện lượng $q = It$ qua nguồn, sinh công $A_{ng} = \xi q = \xi It$. Một phần năng lượng này đưa ra mạch ngoài, phần còn lại toả nhiệt ngay trong nguồn trên điện trở trong $r$ (vì thế pin, acquy nóng lên khi dùng).`,
    },
    {
      type: "key",
      title: "Công suất và hiệu suất của nguồn",
      text: r`Công suất nguồn: $P_{ng} = \xi I$. Công suất có ích (mạch ngoài): $P = UI$. Hao phí trong nguồn: $I^2r$. Ta có $\xi I = UI + I^2r$. Hiệu suất của nguồn: $H = \dfrac{UI}{\xi I} = \dfrac{U}{\xi}$; nếu mạch ngoài chỉ có điện trở $R$ thì $H = \dfrac{R}{R + r}$.`,
    },
    {
      type: "example",
      q: r`Nguồn điện có suất điện động $9\ \mathrm{V}$, điện trở trong $1\ \Omega$, được nối với điện trở $R = 8\ \Omega$. Tính công suất toả nhiệt trên $R$, công suất của nguồn và hiệu suất của nguồn.`,
      steps: [
        r`$I = \dfrac{\xi}{R + r} = \dfrac{9}{8 + 1} = 1\ \mathrm{A}$.`,
        r`Công suất trên $R$: $P = I^2R = 1^2 \cdot 8 = 8\ \mathrm{W}$.`,
        r`Công suất nguồn: $P_{ng} = \xi I = 9 \cdot 1 = 9\ \mathrm{W}$ (hao phí trong nguồn $I^2r = 1\ \mathrm{W}$).`,
        r`Hiệu suất: $H = \dfrac{P}{P_{ng}} = \dfrac{8}{9} \approx 0{,}889 = 88{,}9\,\%$.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$A = UIt$, $P = UI$. Vật dẫn toả nhiệt: $Q = I^2Rt$, $P = I^2R = \dfrac{U^2}{R}$. $1\ \mathrm{kWh} = 3{,}6 \cdot 10^6\ \mathrm{J}$. Nguồn: $P_{ng} = \xi I$, $H = \dfrac{U}{\xi}$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: tính kWh mà để thời gian theo giây, hoặc tính J mà để công suất theo kW.`,
        r`Lỗi hay gặp: dùng thiết bị ở hiệu điện thế khác định mức mà vẫn lấy công suất định mức. Phải tính $R = \dfrac{U_{\text{đm}}^2}{P_{\text{đm}}}$ trước, rồi $P = \dfrac{U^2}{R}$.`,
        r`Lỗi hay gặp: nghĩ hiệu điện thế giảm một nửa thì công suất giảm một nửa. Với điện trở không đổi, công suất giảm 4 lần.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một bóng đèn ghi $220\ \mathrm{V} - 60\ \mathrm{W}$ được mắc vào hiệu điện thế $110\ \mathrm{V}$. Coi điện trở của đèn không đổi. Công suất tiêu thụ của đèn là`,
      options: [r`$30\ \mathrm{W}$.`, r`$60\ \mathrm{W}$.`, r`$15\ \mathrm{W}$.`, r`$120\ \mathrm{W}$.`],
      answer: 2,
      steps: [
        r`Điện trở đèn: $R = \dfrac{U_{\text{đm}}^2}{P_{\text{đm}}} = \dfrac{220^2}{60}$.`,
        r`Ở $110\ \mathrm{V}$: $P = \dfrac{110^2}{R} = 60 \cdot \left(\dfrac{110}{220}\right)^2 = \dfrac{60}{4}$.`,
        r`$P = 15\ \mathrm{W}$.`,
      ],
    },
    {
      kind: "choice",
      q: r`Một "số điện" ($1\ \mathrm{kWh}$) bằng`,
      options: [r`$3{,}6 \cdot 10^6\ \mathrm{J}$.`, r`$3{,}6 \cdot 10^3\ \mathrm{J}$.`, r`$1\,000\ \mathrm{J}$.`, r`$6 \cdot 10^4\ \mathrm{J}$.`],
      answer: 0,
      explain: r`$1\ \mathrm{kWh} = 1\,000\ \mathrm{W} \cdot 3\,600\ \mathrm{s} = 3{,}6 \cdot 10^6\ \mathrm{J}$.`,
    },
    {
      kind: "tf",
      q: r`Một bàn là ghi $220\ \mathrm{V} - 1\,100\ \mathrm{W}$. Coi điện trở của bàn là không đổi.`,
      statements: [
        { text: r`Cường độ dòng điện định mức của bàn là bằng $0{,}2\ \mathrm{A}$.`, answer: false, explain: r`$I = \dfrac{P}{U} = \dfrac{1\,100}{220} = 5\ \mathrm{A}$. Số $0{,}2$ là kết quả chia ngược $\dfrac{220}{1\,100}$.` },
        {
          text: r`Dùng đúng định mức, nhiệt lượng bàn là toả ra trong 1 phút là $1\,100\ \mathrm{J}$.`,
          answer: false,
          steps: [r`1 phút $= 60\ \mathrm{s}$.`, r`$Q = Pt = 1\,100 \cdot 60 = 66\,000\ \mathrm{J}$, không phải $1\,100\ \mathrm{J}$. Phát biểu sai.`],
        },
        {
          text: r`Dùng đúng định mức 30 phút mỗi ngày, trong 30 ngày bàn là tiêu thụ $16{,}5\ \mathrm{kWh}$.`,
          answer: true,
          steps: [r`Tổng thời gian: $30 \cdot 0{,}5 = 15$ giờ.`, r`$A = Pt = 1{,}1\ \mathrm{kW} \cdot 15\ \mathrm{h} = 16{,}5\ \mathrm{kWh}$. Phát biểu đúng.`],
        },
        {
          text: r`Mắc bàn là vào hiệu điện thế $110\ \mathrm{V}$ thì công suất của nó là $275\ \mathrm{W}$.`,
          answer: true,
          steps: [r`$R = \dfrac{220^2}{1\,100} = 44\ \Omega$.`, r`$P = \dfrac{110^2}{44} = 275\ \mathrm{W}$. Phát biểu đúng.`],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một ấm điện $1\,000\ \mathrm{W}$ được dùng đúng định mức để đun $1{,}5\ \mathrm{kg}$ nước từ $25\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$. Nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, hiệu suất của ấm là $90\,\%$. Thời gian đun là bao nhiêu giây?`,
      answer: "525",
      steps: [
        r`Nhiệt lượng nước cần thu: $Q = mc\Delta t = 1{,}5 \cdot 4\,200 \cdot 75 = 472\,500\ \mathrm{J}$.`,
        r`Chỉ $90\,\%$ điện năng thành nhiệt có ích: $0{,}9Pt = Q$.`,
        r`$t = \dfrac{Q}{0{,}9P} = \dfrac{472\,500}{0{,}9 \cdot 1\,000} = 525\ \mathrm{s}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nguồn điện có suất điện động $12\ \mathrm{V}$, điện trở trong $1\ \Omega$, được nối với điện trở $5\ \Omega$. Hiệu suất của nguồn là bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)`,
      answer: "83",
      steps: [
        r`$I = \dfrac{12}{5 + 1} = 2\ \mathrm{A}$.`,
        r`$U = \xi - Ir = 12 - 2 \cdot 1 = 10\ \mathrm{V}$.`,
        r`$H = \dfrac{U}{\xi} = \dfrac{10}{12} \approx 0{,}833 = 83{,}3\,\%$.`,
        r`Làm tròn: $83\,\%$.`,
      ],
    },
  ],
};

// Vật lí 11, chương 4: Thực hành: đo suất điện động và điện trở trong của pin.
const r = String.raw;

export default {
  title: "Thực hành: đo suất điện động và điện trở trong của pin",
  goals: [
    r`Nêu được cơ sở của phép đo: $U = \xi - Ir$ là một hàm bậc nhất của $I$.`,
    r`Vẽ được sơ đồ mạch và mắc đúng ampe kế, vôn kế, biến trở, điện trở bảo vệ.`,
    r`Từ bảng số liệu, vẽ được đồ thị $U$ theo $I$ và suy ra $\xi$, $r$.`,
    r`Nêu được các nguyên nhân gây sai số và quy tắc an toàn khi làm thí nghiệm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Trên vỏ pin chỉ ghi $1{,}5\ \mathrm{V}$, không ghi điện trở trong. Mà điện trở trong mới cho biết pin còn "khoẻ" hay đã yếu: pin cũ thường có $r$ lớn hơn hẳn pin mới. Bài thực hành này chỉ em cách đo cả hai đại lượng chỉ bằng một ampe kế và một vôn kế.`,
    },
    { type: "heading", text: "Cơ sở của phép đo" },
    {
      type: "key",
      title: "Ý tưởng chính",
      text: r`Hiệu điện thế giữa hai cực pin: $U = \xi - Ir$. Đây là hàm bậc nhất của $I$, nên đồ thị $U$ theo $I$ là một đường thẳng đi xuống. Đường thẳng cắt trục $U$ (tại $I = 0$) ở giá trị $\xi$. Độ dốc của đường thẳng cho điện trở trong: $r = \dfrac{U_1 - U_2}{I_2 - I_1}$.`,
    },
    {
      type: "text",
      text: r`Ta thay đổi điện trở mạch ngoài bằng một biến trở để có nhiều cặp giá trị $(I, U)$, rồi vẽ đồ thị. Dùng nhiều điểm đo và kẻ đường thẳng đi gần các điểm nhất sẽ chính xác hơn chỉ đo hai lần.`,
    },
    { type: "heading", text: "Dụng cụ và sơ đồ" },
    {
      type: "list",
      items: [
        r`Pin cần đo (ví dụ pin $1{,}5\ \mathrm{V}$) đặt trong đế pin.`,
        r`Biến trở để thay đổi dòng điện trong mạch.`,
        r`Điện trở bảo vệ $R_0$ (vài ôm) mắc nối tiếp, để dòng điện không quá lớn khi biến trở về gần 0.`,
        r`Ampe kế (hoặc đồng hồ đa năng để ở thang đo dòng một chiều) mắc nối tiếp trong mạch.`,
        r`Vôn kế (hoặc đồng hồ đa năng thang đo điện áp một chiều) mắc song song với hai cực pin.`,
        r`Công tắc K và các dây nối.`,
      ],
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="40" y1="60" x2="100" y2="60"/><line x1="100" y1="46" x2="100" y2="74"/><line x1="110" y1="52" x2="110" y2="68" stroke-width="4"/><line x1="110" y1="60" x2="188" y2="60"/><circle cx="200" cy="60" r="12"/><line x1="212" y1="60" x2="280" y2="60"/><polyline points="80,60 80,25 93,25"/><circle cx="105" cy="25" r="12"/><polyline points="117,25 130,25 130,60"/><circle cx="80" cy="60" r="2.5" fill="currentColor"/><circle cx="130" cy="60" r="2.5" fill="currentColor"/><line x1="40" y1="60" x2="40" y2="170"/><line x1="280" y1="60" x2="280" y2="100"/><line x1="280" y1="100" x2="268" y2="126"/><circle cx="280" cy="100" r="2.5" fill="currentColor"/><circle cx="280" cy="130" r="2.5" fill="currentColor"/><line x1="280" y1="130" x2="280" y2="170"/><line x1="40" y1="170" x2="80" y2="170"/><rect x="80" y="162" width="50" height="16"/><line x1="130" y1="170" x2="180" y2="170"/><rect x="180" y="162" width="60" height="16" stroke="#38b6ff" stroke-width="2"/><line x1="172" y1="188" x2="244" y2="154" stroke="#38b6ff" stroke-width="1.6"/><line x1="240" y1="170" x2="280" y2="170"/><g fill="currentColor" stroke="none"><path d="M250 150 l-10.200 1.400 l4 8.200 z" fill="#38b6ff"/><text x="105" y="30" font-size="13" text-anchor="middle">V</text><text x="200" y="65" font-size="13" text-anchor="middle">A</text><text x="105" y="94" font-size="13" text-anchor="middle">ξ, r</text><text x="105" y="198" font-size="13" text-anchor="middle">R₀</text><text x="210" y="152" font-size="13" text-anchor="middle">biến trở</text><text x="296" y="118" font-size="13" text-anchor="middle">K</text></g></svg>`,
      caption: r`Sơ đồ mạch: pin (ξ, r), ampe kế A, công tắc K, biến trở và điện trở bảo vệ R₀ mắc nối tiếp. Vôn kế V mắc song song với hai cực pin, đo U = ξ − Ir.`,
    },
    { type: "heading", text: "Tiến hành" },
    {
      type: "list",
      items: [
        r`Bước 1: mắc mạch theo sơ đồ, để công tắc mở. Chỉnh biến trở về giá trị lớn nhất. Chọn thang đo phù hợp: thang dòng cỡ 1 A, thang điện áp cỡ 2 V; nối đúng cực dương, cực âm của đồng hồ.`,
        r`Bước 2: đóng K, đọc số chỉ $I$ của ampe kế và $U$ của vôn kế, ghi vào bảng. Mở K ngay sau khi đọc để pin không nóng lên.`,
        r`Bước 3: giảm dần giá trị biến trở, lặp lại bước 2 để có 5 đến 6 cặp $(I, U)$.`,
        r`Bước 4: vẽ các điểm lên hệ trục $I$ (trục ngang), $U$ (trục đứng). Kẻ một đường thẳng đi gần các điểm nhất, kéo dài cắt trục $U$ để đọc $\xi$, rồi tính $r$ từ độ dốc.`,
      ],
    },
    {
      type: "example",
      q: r`Một nhóm học sinh đo được bảng số liệu dưới đây. Hãy xác định suất điện động và điện trở trong của pin.`,
      table: {
        head: ["Lần đo", "1", "2", "3", "4", "5"],
        rows: [
          ["I (A)", "0,10", "0,20", "0,30", "0,40", "0,50"],
          ["U (V)", "1,42", "1,34", "1,26", "1,18", "1,10"],
        ],
      },
      figure: r`<svg viewBox="0 0 320 205" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="50" y1="180" x2="305" y2="180"/><line x1="50" y1="180" x2="50" y2="15"/><g stroke-width="1.2"><line x1="90" y1="177" x2="90" y2="183"/><line x1="130" y1="177" x2="130" y2="183"/><line x1="170" y1="177" x2="170" y2="183"/><line x1="210" y1="177" x2="210" y2="183"/><line x1="250" y1="177" x2="250" y2="183"/><line x1="290" y1="177" x2="290" y2="183"/><line x1="47" y1="130" x2="53" y2="130"/><line x1="47" y1="80" x2="53" y2="80"/><line x1="47" y1="30" x2="53" y2="30"/></g><line x1="50" y1="30" x2="290" y2="78" stroke="#38b6ff" stroke-width="2.2"/><g fill="currentColor" stroke="none"><circle cx="90" cy="38" r="3.5"/><circle cx="130" cy="46" r="3.5"/><circle cx="170" cy="54" r="3.5"/><circle cx="210" cy="62" r="3.5"/><circle cx="250" cy="70" r="3.5"/><path d="M312 180 l-10 -4.500 v9 z"/><path d="M50 7 l-4.500 10 h9 z"/><text x="40" y="194" font-size="12" text-anchor="middle">0</text><text x="90" y="196" font-size="11" text-anchor="middle">0,1</text><text x="130" y="196" font-size="11" text-anchor="middle">0,2</text><text x="170" y="196" font-size="11" text-anchor="middle">0,3</text><text x="210" y="196" font-size="11" text-anchor="middle">0,4</text><text x="250" y="196" font-size="11" text-anchor="middle">0,5</text><text x="290" y="196" font-size="11" text-anchor="middle">0,6</text><text x="44" y="134" font-size="11" text-anchor="end">0,5</text><text x="44" y="84" font-size="11" text-anchor="end">1,0</text><text x="44" y="34" font-size="11" text-anchor="end">1,5</text><text x="304" y="170" font-size="12" text-anchor="end">I (A)</text><text x="60" y="15" font-size="12">U (V)</text></g></svg>`,
      steps: [
        r`Vẽ 5 điểm lên đồ thị: chúng nằm trên một đường thẳng đi xuống, đúng như $U = \xi - Ir$.`,
        r`Lấy hai điểm trên đường thẳng: $(0{,}10;\ 1{,}42)$ và $(0{,}50;\ 1{,}10)$.`,
        r`Điện trở trong: $r = \dfrac{U_1 - U_2}{I_2 - I_1} = \dfrac{1{,}42 - 1{,}10}{0{,}50 - 0{,}10} = \dfrac{0{,}32}{0{,}40} = 0{,}8\ \Omega$.`,
        r`Suất điện động (kéo dài đường thẳng tới $I = 0$): $\xi = U_1 + I_1r = 1{,}42 + 0{,}10 \cdot 0{,}8 = 1{,}50\ \mathrm{V}$.`,
        r`Kết quả: $\xi = 1{,}50\ \mathrm{V}$, $r = 0{,}8\ \Omega$.`,
      ],
    },
    {
      type: "example",
      q: r`Với pin ở ví dụ trên, nếu kéo dài đường thẳng $U$ theo $I$ cho tới khi cắt trục $I$ thì giao điểm ứng với dòng điện bao nhiêu? Vì sao không nên đo trực tiếp điểm này?`,
      steps: [
        r`Đường thẳng cắt trục $I$ khi $U = 0$: $\xi - Ir = 0$.`,
        r`$I = \dfrac{\xi}{r} = \dfrac{1{,}5}{0{,}8} \approx 1{,}9\ \mathrm{A}$: đây là dòng đoản mạch.`,
        r`Muốn có $U = 0$ phải nối tắt hai cực pin. Dòng lớn làm pin nóng, $r$ thay đổi, pin nhanh hỏng. Vì vậy ta chỉ đo ở dòng nhỏ và kéo dài đồ thị, đồng thời luôn có $R_0$ trong mạch.`,
      ],
    },
    { type: "heading", text: "Sai số và an toàn" },
    {
      type: "list",
      items: [
        r`Sai số do dụng cụ: độ chia nhỏ nhất của đồng hồ; vôn kế không lí tưởng nên có một dòng nhỏ đi qua nó.`,
        r`Sai số do pin: khi cấp dòng lâu, pin nóng lên, $\xi$ và $r$ thay đổi. Vì thế cần đọc nhanh và mở công tắc sau mỗi lần đo.`,
        r`Dùng nhiều cặp số liệu và kẻ đường thẳng "đi giữa" các điểm để giảm sai số ngẫu nhiên.`,
        r`An toàn: không nối tắt hai cực pin; không để đồng hồ ở thang đo điện trở hay thang dòng khi đo điện áp; kiểm tra mạch trước khi đóng công tắc.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`$U = \xi - Ir$: đồ thị $U$ theo $I$ là đường thẳng đi xuống. Giao với trục $U$ cho $\xi$; độ dốc cho $r = \dfrac{\Delta U}{\Delta I}$ (lấy độ lớn). Ampe kế mắc nối tiếp, vôn kế mắc song song với hai cực pin. Luôn có điện trở bảo vệ, đo nhanh, mở công tắc sau mỗi lần đọc.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: mắc vôn kế nối tiếp hoặc ampe kế song song với pin (ampe kế song song sẽ làm đoản mạch pin).`,
        r`Lỗi hay gặp: tính $r$ bằng $\dfrac{U}{I}$ của một lần đo. $\dfrac{U}{I}$ là điện trở mạch ngoài, không phải điện trở trong.`,
        r`Lỗi hay gặp: nối hai điểm đo đầu và cuối thay vì kẻ đường thẳng đi gần mọi điểm khi số liệu bị lệch.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Trong thí nghiệm đo suất điện động và điện trở trong của pin, vôn kế được mắc`,
      options: [r`nối tiếp với pin.`, r`song song với hai cực của pin.`, r`nối tiếp với ampe kế.`, r`song song với ampe kế.`],
      answer: 1,
      explain: r`Vôn kế đo hiệu điện thế giữa hai điểm nên phải mắc song song với đoạn cần đo, ở đây là hai cực của pin.`,
    },
    {
      kind: "choice",
      q: r`Trên đồ thị biểu diễn hiệu điện thế $U$ giữa hai cực pin theo cường độ dòng điện $I$, suất điện động của pin bằng`,
      options: [
        r`độ dốc của đường thẳng.`,
        r`giá trị $I$ tại giao điểm của đường thẳng với trục $I$.`,
        r`tỉ số $\dfrac{U}{I}$ tại một điểm bất kì.`,
        r`giá trị $U$ tại giao điểm của đường thẳng với trục $U$.`,
      ],
      answer: 3,
      explain: r`Tại giao điểm với trục $U$ thì $I = 0$, nên $U = \xi - 0 \cdot r = \xi$. Độ dốc (về độ lớn) cho điện trở trong $r$.`,
    },
    {
      kind: "tf",
      q: r`Đo một viên pin, một nhóm học sinh được: khi $I_1 = 0{,}2\ \mathrm{A}$ thì $U_1 = 1{,}4\ \mathrm{V}$; khi $I_2 = 0{,}6\ \mathrm{A}$ thì $U_2 = 1{,}0\ \mathrm{V}$.`,
      statements: [
        { text: r`Suất điện động của pin là $1{,}4\ \mathrm{V}$.`, answer: false, steps: [r`$\xi = U_1 + I_1r$ với $r = 1\ \Omega$ (xem ý sau).`, r`$\xi = 1{,}4 + 0{,}2 \cdot 1 = 1{,}6\ \mathrm{V}$. $1{,}4\ \mathrm{V}$ chỉ là hiệu điện thế khi có dòng $0{,}2\ \mathrm{A}$. Phát biểu sai.`] },
        { text: r`Điện trở trong của pin là $1\ \Omega$.`, answer: true, steps: [r`$r = \dfrac{U_1 - U_2}{I_2 - I_1} = \dfrac{1{,}4 - 1{,}0}{0{,}6 - 0{,}2} = \dfrac{0{,}4}{0{,}4}$.`, r`$r = 1\ \Omega$. Phát biểu đúng.`] },
        { text: r`Khi dòng điện qua pin là $0{,}4\ \mathrm{A}$, vôn kế chỉ $1{,}2\ \mathrm{V}$.`, answer: true, steps: [r`$U = \xi - Ir = 1{,}6 - 0{,}4 \cdot 1$.`, r`$U = 1{,}2\ \mathrm{V}$. Phát biểu đúng.`] },
        { text: r`Đồ thị $U$ theo $I$ của pin này là một đường thẳng đi lên.`, answer: false, explain: r`$U = \xi - Ir$ với $r > 0$: $I$ tăng thì $U$ giảm, nên đường thẳng đi xuống.` },
      ],
    },
    {
      kind: "short",
      q: r`Hình bên là đồ thị $U$ theo $I$ đo được với một viên pin. Điện trở trong của pin là bao nhiêu ôm?`,
      figure: r`<svg viewBox="0 0 320 205" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="50" y1="180" x2="305" y2="180"/><line x1="50" y1="180" x2="50" y2="15"/><g stroke-width="1.2"><line x1="250" y1="177" x2="250" y2="183"/><line x1="47" y1="90" x2="53" y2="90"/><line x1="47" y1="30" x2="53" y2="30"/></g><g stroke-width="1" stroke-dasharray="4 3"><line x1="250" y1="90" x2="250" y2="180"/><line x1="50" y1="90" x2="250" y2="90"/></g><line x1="50" y1="30" x2="290" y2="102" stroke="#38b6ff" stroke-width="2.2"/><circle cx="250" cy="90" r="3" fill="currentColor"/><g fill="currentColor" stroke="none"><path d="M312 180 l-10 -4.500 v9 z"/><path d="M50 7 l-4.500 10 h9 z"/><text x="40" y="194" font-size="12" text-anchor="middle">0</text><text x="250" y="196" font-size="11" text-anchor="middle">0,5</text><text x="44" y="94" font-size="11" text-anchor="end">0,9</text><text x="44" y="34" font-size="11" text-anchor="end">1,5</text><text x="304" y="170" font-size="12" text-anchor="end">I (A)</text><text x="60" y="15" font-size="12">U (V)</text></g></svg>`,
      answer: "1,2",
      steps: [
        r`Đọc đồ thị: tại $I = 0$, $U = 1{,}5\ \mathrm{V}$, nên $\xi = 1{,}5\ \mathrm{V}$.`,
        r`Tại $I = 0{,}5\ \mathrm{A}$, $U = 0{,}9\ \mathrm{V}$.`,
        r`$r = \dfrac{\xi - U}{I} = \dfrac{1{,}5 - 0{,}9}{0{,}5} = 1{,}2\ \Omega$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nhóm mắc điện trở bảo vệ $R_0 = 4\ \Omega$ nối tiếp với pin, rồi mắc vôn kế vào hai đầu đoạn gồm pin và $R_0$. Khi $I = 0{,}10\ \mathrm{A}$, vôn kế chỉ $1{,}05\ \mathrm{V}$; khi $I = 0{,}20\ \mathrm{A}$, vôn kế chỉ $0{,}60\ \mathrm{V}$. Điện trở trong của pin là bao nhiêu ôm?`,
      answer: "0,5",
      steps: [
        r`Đoạn gồm pin và $R_0$ giống một nguồn có điện trở trong $r + R_0$: $U = \xi - I(r + R_0)$.`,
        r`$r + R_0 = \dfrac{1{,}05 - 0{,}60}{0{,}20 - 0{,}10} = \dfrac{0{,}45}{0{,}10} = 4{,}5\ \Omega$.`,
        r`$r = 4{,}5 - 4 = 0{,}5\ \Omega$ (và $\xi = 1{,}05 + 0{,}10 \cdot 4{,}5 = 1{,}5\ \mathrm{V}$).`,
      ],
    },
  ],
};

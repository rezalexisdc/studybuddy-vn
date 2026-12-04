// Vật lí 11, chương 4: Nguồn điện: suất điện động và điện trở trong.
const r = String.raw;

export default {
  title: "Nguồn điện: suất điện động và điện trở trong",
  goals: [
    r`Nêu được vai trò của nguồn điện và của lực lạ bên trong nguồn.`,
    r`Định nghĩa được suất điện động $\xi = \dfrac{A}{q}$ và điện trở trong $r$ của nguồn.`,
    r`Dùng được $I = \dfrac{\xi}{R + r}$ và $U = \xi - Ir$ để tính dòng điện, hiệu điện thế mạch ngoài.`,
    r`Giải thích được vì sao hiệu điện thế giữa hai cực pin giảm khi pin cấp dòng lớn, và vì sao đoản mạch nguy hiểm.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Lấy vôn kế đo một viên pin mới, em thấy khoảng $1{,}5\ \mathrm{V}$. Lắp pin vào đồ chơi đang chạy rồi đo lại hai cực pin, số chỉ lại nhỏ hơn một chút. Phần hiệu điện thế "biến mất" đó nằm ở bên trong viên pin. Bài này giải thích vì sao.`,
    },
    { type: "heading", text: "Nguồn điện và lực lạ" },
    {
      type: "text",
      text: r`Muốn có dòng điện chạy lâu dài, cần duy trì một hiệu điện thế giữa hai đầu mạch. Đó là việc của nguồn điện: pin, acquy, máy phát điện, pin mặt trời. Nguồn điện có hai cực: cực dương $(+)$ và cực âm $(-)$.`,
    },
    {
      type: "text",
      text: r`Ở mạch ngoài, lực điện đẩy điện tích dương từ cực dương sang cực âm. Bên trong nguồn, phải có một lực khác đưa điện tích dương ngược lại, từ cực âm về cực dương, chống lại lực điện. Lực đó gọi là lực lạ. Trong pin và acquy, lực lạ là lực hoá học; trong máy phát điện, lực lạ là lực từ.`,
    },
    {
      type: "key",
      title: "Suất điện động",
      text: r`Suất điện động $\xi$ của nguồn điện đặc trưng cho khả năng thực hiện công của lực lạ bên trong nguồn. Nó bằng công $A$ của lực lạ khi dịch chuyển một điện tích dương $q$ từ cực âm đến cực dương, chia cho $q$: $\xi = \dfrac{A}{q}$. Đơn vị vôn (V).`,
    },
    {
      type: "text",
      text: r`Ví dụ: lực lạ trong một viên pin thực hiện công $3\ \mathrm{J}$ để đưa $2\ \mathrm{C}$ điện tích qua pin, thì $\xi = \dfrac{3}{2} = 1{,}5\ \mathrm{V}$. Khi mạch hở (không có dòng điện), hiệu điện thế giữa hai cực của nguồn bằng suất điện động của nó.`,
    },
    { type: "heading", text: "Điện trở trong" },
    {
      type: "text",
      text: r`Nguồn điện cũng là một vật dẫn, nên nó có điện trở, gọi là điện trở trong $r$. Khi có dòng điện $I$ chạy qua, một phần hiệu điện thế bị "tiêu" ngay bên trong nguồn, bằng $Ir$. Phần còn lại mới đặt lên mạch ngoài.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="60" y1="50" x2="155" y2="50"/><line x1="165" y1="50" x2="260" y2="50"/><line x1="155" y1="34" x2="155" y2="66"/><line x1="165" y1="42" x2="165" y2="58" stroke-width="4"/><line x1="60" y1="50" x2="60" y2="150"/><line x1="260" y1="50" x2="260" y2="150"/><line x1="60" y1="150" x2="130" y2="150"/><line x1="190" y1="150" x2="260" y2="150"/><rect x="130" y="141" width="60" height="18" stroke="#38b6ff" stroke-width="2"/><g fill="currentColor" stroke="none"><path d="M60 108 l-4.500 -10 h9 z"/><path d="M260 92 l-4.500 10 h9 z"/><text x="160" y="26" font-size="14" text-anchor="middle">ξ, r</text><text x="146" y="78" font-size="13" text-anchor="middle">+</text><text x="174" y="78" font-size="13" text-anchor="middle">−</text><text x="160" y="182" font-size="14" text-anchor="middle">R</text><text x="44" y="105" font-size="14" text-anchor="middle">I</text></g></svg>`,
      caption: r`Mạch kín gồm nguồn (suất điện động ξ, điện trở trong r) và điện trở ngoài R. Ở mạch ngoài, dòng điện đi ra từ cực dương (vạch dài) và đi vào cực âm (vạch ngắn).`,
    },
    {
      type: "key",
      title: "Định luật Ohm cho toàn mạch",
      text: r`$\xi = I(R + r)$, tức là $I = \dfrac{\xi}{R + r}$. Hiệu điện thế giữa hai cực nguồn (cũng là hiệu điện thế mạch ngoài): $U = IR = \xi - Ir$. Khi $I = 0$ (mạch hở) thì $U = \xi$.`,
    },
    {
      type: "example",
      q: r`Một nguồn điện có suất điện động $12\ \mathrm{V}$, điện trở trong $1\ \Omega$, được nối với điện trở $R = 5\ \Omega$. Tính cường độ dòng điện trong mạch và hiệu điện thế giữa hai cực của nguồn.`,
      steps: [
        r`$I = \dfrac{\xi}{R + r} = \dfrac{12}{5 + 1} = 2\ \mathrm{A}$.`,
        r`Độ giảm thế bên trong nguồn: $Ir = 2 \cdot 1 = 2\ \mathrm{V}$.`,
        r`$U = \xi - Ir = 12 - 2 = 10\ \mathrm{V}$. Kiểm tra: $U = IR = 2 \cdot 5 = 10\ \mathrm{V}$.`,
      ],
    },
    {
      type: "example",
      q: r`Mắc vôn kế (điện trở rất lớn) vào hai cực của một bộ pin khi mạch ngoài hở, vôn kế chỉ $4{,}5\ \mathrm{V}$. Nối bộ pin với điện trở $8\ \Omega$ thì vôn kế chỉ $4\ \mathrm{V}$. Tìm suất điện động và điện trở trong của bộ pin.`,
      steps: [
        r`Mạch hở thì $U = \xi$, nên $\xi = 4{,}5\ \mathrm{V}$.`,
        r`Khi nối $R = 8\ \Omega$: $I = \dfrac{U}{R} = \dfrac{4}{8} = 0{,}5\ \mathrm{A}$.`,
        r`Từ $U = \xi - Ir$: $r = \dfrac{\xi - U}{I} = \dfrac{4{,}5 - 4}{0{,}5}$.`,
        r`$r = 1\ \Omega$.`,
      ],
    },
    { type: "heading", text: "Đoản mạch" },
    {
      type: "text",
      text: r`Nếu nối hai cực nguồn bằng một dây có điện trở gần bằng 0 thì $R \approx 0$, dòng điện $I = \dfrac{\xi}{r}$ rất lớn. Đó là hiện tượng đoản mạch (chập mạch). Dây nóng rất nhanh, có thể cháy, pin hay acquy bị hỏng, thậm chí nổ. Vì vậy mạch điện cần có cầu chì hoặc aptomat, và không bao giờ được nối thẳng hai cực pin bằng dây dẫn.`,
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Nguồn điện duy trì hiệu điện thế nhờ lực lạ. $\xi = \dfrac{A}{q}$, đơn vị V. $I = \dfrac{\xi}{R + r}$; $U = \xi - Ir$: dòng càng lớn thì $U$ càng nhỏ. Mạch hở: $U = \xi$. Đoản mạch: $I = \dfrac{\xi}{r}$, rất nguy hiểm.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: quên điện trở trong, tính $I = \dfrac{\xi}{R}$.`,
        r`Lỗi hay gặp: coi hiệu điện thế hai cực nguồn luôn bằng $\xi$. Chỉ đúng khi mạch hở.`,
        r`Lỗi hay gặp: nghĩ tăng $R$ thì $U$ giảm. Tăng $R$ thì $I$ giảm, $Ir$ giảm, nên $U = \xi - Ir$ tăng, tiến dần tới $\xi$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Suất điện động của nguồn điện đặc trưng cho`,
      options: [
        r`khả năng tích điện cho hai cực của nguồn.`,
        r`khả năng tạo ra điện tích mới của nguồn.`,
        r`tác dụng mạnh hay yếu của dòng điện trong mạch.`,
        r`khả năng thực hiện công của lực lạ bên trong nguồn.`,
      ],
      answer: 3,
      explain: r`$\xi = \dfrac{A}{q}$: công của lực lạ trên mỗi culông điện tích dịch chuyển qua nguồn. Nguồn không tạo ra điện tích mới, nó chỉ đẩy điện tích có sẵn đi vòng quanh mạch.`,
    },
    {
      kind: "choice",
      q: r`Nguồn điện có suất điện động $9\ \mathrm{V}$, điện trở trong $1\ \Omega$, nối với điện trở ngoài $17\ \Omega$. Hiệu điện thế giữa hai cực của nguồn là`,
      options: [r`$9\ \mathrm{V}$.`, r`$8{,}5\ \mathrm{V}$.`, r`$0{,}5\ \mathrm{V}$.`, r`$9{,}5\ \mathrm{V}$.`],
      answer: 1,
      steps: [
        r`$I = \dfrac{\xi}{R + r} = \dfrac{9}{17 + 1} = 0{,}5\ \mathrm{A}$.`,
        r`$U = \xi - Ir = 9 - 0{,}5 \cdot 1 = 8{,}5\ \mathrm{V}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một acquy có suất điện động $6\ \mathrm{V}$, điện trở trong $0{,}5\ \Omega$ được nối với một điện trở $R = 2{,}5\ \Omega$.`,
      statements: [
        {
          text: r`Cường độ dòng điện trong mạch là $2{,}4\ \mathrm{A}$.`,
          answer: false,
          steps: [r`$I = \dfrac{\xi}{R + r} = \dfrac{6}{2{,}5 + 0{,}5} = 2\ \mathrm{A}$.`, r`$2{,}4\ \mathrm{A}$ là kết quả khi quên điện trở trong ($\dfrac{6}{2{,}5}$). Phát biểu sai.`],
        },
        { text: r`Hiệu điện thế giữa hai cực acquy là $5\ \mathrm{V}$.`, answer: true, steps: [r`$U = \xi - Ir = 6 - 2 \cdot 0{,}5 = 5\ \mathrm{V}$.`, r`Kiểm tra: $U = IR = 2 \cdot 2{,}5 = 5\ \mathrm{V}$. Phát biểu đúng.`] },
        { text: r`Nếu hai cực acquy bị nối tắt bằng một dây có điện trở không đáng kể, dòng điện qua acquy là $12\ \mathrm{A}$.`, answer: true, steps: [r`Đoản mạch: $R \approx 0$.`, r`$I = \dfrac{\xi}{r} = \dfrac{6}{0{,}5} = 12\ \mathrm{A}$. Phát biểu đúng.`] },
        { text: r`Thay $R$ bằng một điện trở lớn hơn thì hiệu điện thế giữa hai cực acquy giảm.`, answer: false, explain: r`$R$ lớn hơn thì $I$ nhỏ hơn, độ giảm thế $Ir$ nhỏ hơn, nên $U = \xi - Ir$ tăng.` },
      ],
    },
    {
      kind: "short",
      q: r`Một viên pin có suất điện động $1{,}5\ \mathrm{V}$ được nối với điện trở $2{,}5\ \Omega$ thì dòng điện trong mạch là $0{,}5\ \mathrm{A}$. Điện trở trong của pin là bao nhiêu ôm?`,
      answer: "0,5",
      steps: [
        r`$I = \dfrac{\xi}{R + r}$ nên $R + r = \dfrac{\xi}{I} = \dfrac{1{,}5}{0{,}5} = 3\ \Omega$.`,
        r`$r = 3 - 2{,}5 = 0{,}5\ \Omega$.`,
      ],
    },
    {
      kind: "short",
      q: r`Nối một nguồn điện với điện trở $4\ \Omega$ thì dòng điện là $1\ \mathrm{A}$; thay bằng điện trở $10\ \Omega$ thì dòng điện là $0{,}5\ \mathrm{A}$. Suất điện động của nguồn là bao nhiêu vôn?`,
      answer: "6",
      steps: [
        r`Viết $\xi = I(R + r)$ cho hai lần đo: $\xi = 1 \cdot (4 + r)$ và $\xi = 0{,}5 \cdot (10 + r)$.`,
        r`Cho bằng nhau: $4 + r = 5 + 0{,}5r$, suy ra $0{,}5r = 1$, $r = 2\ \Omega$.`,
        r`$\xi = 4 + 2 = 6\ \mathrm{V}$.`,
      ],
    },
  ],
};

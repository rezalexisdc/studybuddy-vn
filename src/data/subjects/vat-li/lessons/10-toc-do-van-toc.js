// Vật lí 10, chương 2: Tốc độ và vận tốc.
const r = String.raw;

export default {
  title: "Tốc độ và vận tốc",
  goals: [
    r`Phân biệt được tốc độ trung bình $v = \dfrac{s}{t}$ và vận tốc trung bình $\vec{v} = \dfrac{\vec{d}}{t}$.`,
    r`Nêu được ý nghĩa của tốc độ tức thời, vận tốc tức thời và đổi được đơn vị giữa m/s và km/h.`,
    r`Dùng được công thức cộng vận tốc $\vec{v}_{13} = \vec{v}_{12} + \vec{v}_{23}$ khi hai vận tốc cùng phương hoặc vuông góc.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Hai bạn cùng đạp xe $2$ tiếng. Bạn A đi thẳng một mạch ra ngoại thành. Bạn B đạp nhanh như vậy nhưng chỉ vòng quanh hồ rồi về nhà. Hai bạn nhanh như nhau, nhưng chỉ bạn A thực sự đi xa khỏi nhà. Đó là khác biệt giữa tốc độ và vận tốc.`,
    },
    { type: "heading", text: "Tốc độ" },
    {
      type: "key",
      title: "Tốc độ trung bình",
      text: r`Tốc độ trung bình cho biết vật đi nhanh hay chậm: $v_{tb} = \dfrac{s}{t}$, với $s$ là quãng đường đi được trong thời gian $t$. Đơn vị: m/s hoặc km/h; $1\ \mathrm{m/s} = 3{,}6\ \mathrm{km/h}$.`,
    },
    {
      type: "text",
      text: r`Tốc độ tức thời là tốc độ tại một thời điểm, tính trong một khoảng thời gian rất ngắn. Đồng hồ tốc độ trên xe máy, ô tô chỉ tốc độ tức thời. Muốn đổi từ km/h sang m/s, chia cho 3,6; ví dụ $72\ \mathrm{km/h} = \dfrac{72}{3{,}6} = 20\ \mathrm{m/s}$.`,
    },
    { type: "heading", text: "Vận tốc" },
    {
      type: "key",
      title: "Vận tốc trung bình",
      text: r`Vận tốc là đại lượng vectơ, cho biết cả độ nhanh chậm và hướng của chuyển động. Vận tốc trung bình: $\vec{v}_{tb} = \dfrac{\vec{d}}{t}$, cùng hướng với độ dịch chuyển $\vec{d}$. Trên trục $Ox$: $v_{tb} = \dfrac{d}{t} = \dfrac{x_2 - x_1}{t_2 - t_1}$, có thể âm. Vận tốc tức thời là vận tốc tại một thời điểm; độ lớn của nó bằng tốc độ tức thời.`,
    },
    {
      type: "example",
      q: r`Một ô tô chạy trên đường thẳng, đi $60\ \mathrm{km}$ về phía bắc trong $1{,}5\ \mathrm{h}$, rồi quay đầu đi $20\ \mathrm{km}$ về phía nam trong $0{,}5\ \mathrm{h}$. Tính tốc độ trung bình và vận tốc trung bình của ô tô trên cả hành trình.`,
      steps: [
        r`Thời gian cả hành trình: $t = 1{,}5 + 0{,}5 = 2\ \mathrm{h}$.`,
        r`Quãng đường: $s = 60 + 20 = 80\ \mathrm{km}$. Tốc độ trung bình $v_{tb} = \dfrac{80}{2} = 40\ \mathrm{km/h}$.`,
        r`Độ dịch chuyển: $d = 60 - 20 = 40\ \mathrm{km}$, hướng bắc.`,
        r`Vận tốc trung bình: $v_{tb} = \dfrac{d}{t} = \dfrac{40}{2} = 20\ \mathrm{km/h}$.`,
        r`Tốc độ trung bình $40\ \mathrm{km/h}$; vận tốc trung bình $20\ \mathrm{km/h}$, hướng bắc.`,
      ],
    },
    { type: "heading", text: "Tổng hợp vận tốc" },
    {
      type: "text",
      text: r`Em ngồi trên thuyền, thuyền chạy so với nước, nước lại chảy so với bờ. Vận tốc của thuyền so với bờ là tổng của hai vận tốc đó. Gọi vật 1 là thuyền, vật 2 là nước, vật 3 là bờ.`,
    },
    {
      type: "key",
      title: "Công thức cộng vận tốc",
      text: r`$\vec{v}_{13} = \vec{v}_{12} + \vec{v}_{23}$. Trong đó $\vec{v}_{13}$ là vận tốc tuyệt đối (vật so với vật đứng yên), $\vec{v}_{12}$ là vận tốc tương đối (vật so với vật chuyển động), $\vec{v}_{23}$ là vận tốc kéo theo. Cùng chiều: $v_{13} = v_{12} + v_{23}$. Ngược chiều: $v_{13} = |v_{12} - v_{23}|$. Vuông góc: $v_{13} = \sqrt{v_{12}^2 + v_{23}^2}$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 210" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="20" y1="185" x2="300" y2="185"/><line x1="20" y1="25" x2="300" y2="25"/><line x1="80" y1="185" x2="80" y2="73" stroke-width="2"/><line x1="80" y1="185" x2="162" y2="185" stroke-width="2"/><line x1="80" y1="65" x2="170" y2="65" stroke-dasharray="4 3" stroke-width="1.2"/><line x1="170" y1="185" x2="170" y2="65" stroke-dasharray="4 3" stroke-width="1.2"/><line x1="80" y1="185" x2="164" y2="73" stroke="#38b6ff" stroke-width="2.4"/><g fill="currentColor" stroke="none"><path d="M80 65 l-4.500 10 h9 z"/><path d="M170 185 l-10 -4.500 v9 z"/><path d="M170 65 L167.600 75.700 L160.400 70.300 z" fill="#38b6ff"/><text x="70" y="130" font-size="13" text-anchor="end">v₁₂ = 4 m/s</text><text x="125" y="202" font-size="13" text-anchor="middle">v₂₃ = 3 m/s</text><text x="138" y="118" font-size="13">v₁₃</text><text x="240" y="45" font-size="12" text-anchor="middle">bờ bên kia</text><text x="240" y="178" font-size="12" text-anchor="middle">nước chảy sang phải</text></g></svg>`,
      caption: r`Thuyền hướng mũi vuông góc với bờ, nước đẩy thuyền trôi theo dòng. Vận tốc của thuyền so với bờ là đường chéo của hình chữ nhật.`,
    },
    {
      type: "example",
      q: r`Một chiếc thuyền hướng mũi vuông góc với bờ, chạy với vận tốc $4\ \mathrm{m/s}$ so với nước. Nước chảy với vận tốc $3\ \mathrm{m/s}$ so với bờ. Sông rộng $100\ \mathrm{m}$. Tính vận tốc của thuyền so với bờ, thời gian sang sông và khoảng cách thuyền bị trôi theo dòng.`,
      steps: [
        r`$\vec{v}_{12}$ (thuyền so với nước) vuông góc với $\vec{v}_{23}$ (nước so với bờ).`,
        r`$v_{13} = \sqrt{v_{12}^2 + v_{23}^2} = \sqrt{4^2 + 3^2} = 5\ \mathrm{m/s}$.`,
        r`Theo phương vuông góc với bờ, thuyền đi với $4\ \mathrm{m/s}$: thời gian sang sông $t = \dfrac{100}{4} = 25\ \mathrm{s}$.`,
        r`Trong $25\ \mathrm{s}$, nước đẩy thuyền trôi: $3 \cdot 25 = 75\ \mathrm{m}$.`,
        r`Vận tốc so với bờ $5\ \mathrm{m/s}$; sang sông mất $25\ \mathrm{s}$; điểm cập bờ cách điểm đối diện $75\ \mathrm{m}$ về phía hạ lưu.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Tốc độ trung bình bằng quãng đường chia thời gian, $v_{tb} = \dfrac{s}{t}$, không có hướng. Vận tốc trung bình bằng độ dịch chuyển chia thời gian, $\vec{v}_{tb} = \dfrac{\vec{d}}{t}$, là vectơ. $1\ \mathrm{m/s} = 3{,}6\ \mathrm{km/h}$. Cộng vận tốc: $\vec{v}_{13} = \vec{v}_{12} + \vec{v}_{23}$; cùng chiều thì cộng, ngược chiều thì trừ, vuông góc thì dùng Pythagore.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: tính tốc độ trung bình bằng trung bình cộng các tốc độ. Phải lấy tổng quãng đường chia tổng thời gian.`,
        r`Lỗi hay gặp: đổi km/h sang m/s bằng cách nhân với 3,6. Từ km/h sang m/s thì chia cho 3,6.`,
        r`Lỗi hay gặp: khi hai vận tốc vuông góc lại cộng trực tiếp $4 + 3 = 7\ \mathrm{m/s}$. Phải cộng vectơ.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Tốc độ $72\ \mathrm{km/h}$ bằng`,
      options: [r`$20\ \mathrm{m/s}$.`, r`$7{,}2\ \mathrm{m/s}$.`, r`$259{,}2\ \mathrm{m/s}$.`, r`$2\ \mathrm{m/s}$.`],
      answer: 0,
      steps: [r`$1\ \mathrm{m/s} = 3{,}6\ \mathrm{km/h}$, nên đổi từ km/h sang m/s ta chia cho 3,6.`, r`$72 : 3{,}6 = 20\ \mathrm{m/s}$.`],
    },
    {
      kind: "choice",
      q: r`Số chỉ trên đồng hồ tốc độ của xe máy đang chạy cho biết`,
      options: [r`tốc độ trung bình của cả chuyến đi.`, r`vận tốc trung bình của xe.`, r`tốc độ tức thời của xe.`, r`quãng đường xe đã đi.`],
      answer: 2,
      explain: r`Đồng hồ tốc độ chỉ tốc độ của xe tại từng thời điểm, tức là tốc độ tức thời. Nó không cho biết hướng chuyển động, nên không phải vận tốc.`,
    },
    {
      kind: "tf",
      q: r`Một ô tô chạy trên đường thẳng từ A đến B dài $120\ \mathrm{km}$, không đổi chiều. Nửa quãng đường đầu xe chạy với tốc độ $40\ \mathrm{km/h}$, nửa sau với tốc độ $60\ \mathrm{km/h}$.`,
      statements: [
        { text: r`Thời gian xe chạy nửa quãng đường đầu là $1{,}5\ \mathrm{h}$.`, answer: true, steps: [r`Nửa quãng đường dài $60\ \mathrm{km}$.`, r`$t_1 = \dfrac{60}{40} = 1{,}5\ \mathrm{h}$. Phát biểu đúng.`] },
        {
          text: r`Tốc độ trung bình trên cả quãng đường là $50\ \mathrm{km/h}$.`,
          answer: false,
          steps: [
            r`$t_2 = \dfrac{60}{60} = 1\ \mathrm{h}$, tổng thời gian $t = 1{,}5 + 1 = 2{,}5\ \mathrm{h}$.`,
            r`$v_{tb} = \dfrac{120}{2{,}5} = 48\ \mathrm{km/h}$.`,
            r`$50\ \mathrm{km/h}$ là trung bình cộng hai tốc độ, cách tính sai. Phát biểu sai.`,
          ],
        },
        { text: r`Tốc độ trung bình trên cả quãng đường xấp xỉ $13{,}3\ \mathrm{m/s}$.`, answer: true, steps: [r`$v_{tb} = 48\ \mathrm{km/h}$.`, r`$48 : 3{,}6 \approx 13{,}3\ \mathrm{m/s}$. Phát biểu đúng.`] },
        { text: r`Độ lớn vận tốc trung bình của xe nhỏ hơn tốc độ trung bình.`, answer: false, explain: r`Xe chạy thẳng và không đổi chiều nên độ dịch chuyển bằng quãng đường, độ lớn vận tốc trung bình bằng tốc độ trung bình.` },
      ],
    },
    {
      kind: "choice",
      q: r`Một đoàn tàu chạy thẳng với vận tốc $10\ \mathrm{m/s}$ so với đường ray. Một hành khách đi trên tàu về phía đuôi tàu với vận tốc $1\ \mathrm{m/s}$ so với tàu. Vận tốc của hành khách so với đường ray có độ lớn`,
      options: [r`$11\ \mathrm{m/s}$.`, r`$10\ \mathrm{m/s}$.`, r`$1\ \mathrm{m/s}$.`, r`$9\ \mathrm{m/s}$.`],
      answer: 3,
      steps: [
        r`Gọi 1 là hành khách, 2 là tàu, 3 là đường ray: $v_{12} = 1\ \mathrm{m/s}$, $v_{23} = 10\ \mathrm{m/s}$.`,
        r`Người đi về phía đuôi tàu, tức là ngược chiều chuyển động của tàu.`,
        r`$v_{13} = |v_{12} - v_{23}| = |1 - 10| = 9\ \mathrm{m/s}$, cùng chiều chuyển động của tàu.`,
      ],
    },
    {
      kind: "short",
      q: r`Một ca nô chạy với tốc độ $18\ \mathrm{km/h}$ so với nước, trên một dòng sông thẳng có nước chảy với tốc độ $3\ \mathrm{km/h}$ so với bờ. Ca nô chạy xuôi dòng từ bến A đến bến B cách nhau $42\ \mathrm{km}$, rồi ngay lập tức chạy ngược dòng về A. Tổng thời gian đi và về là bao nhiêu giờ?`,
      answer: "4,8",
      steps: [
        r`Xuôi dòng, hai vận tốc cùng chiều: $v_x = 18 + 3 = 21\ \mathrm{km/h}$.`,
        r`Ngược dòng, hai vận tốc ngược chiều: $v_n = 18 - 3 = 15\ \mathrm{km/h}$.`,
        r`$t_x = \dfrac{42}{21} = 2\ \mathrm{h}$; $t_n = \dfrac{42}{15} = 2{,}8\ \mathrm{h}$.`,
        r`Tổng thời gian: $t = 2 + 2{,}8 = 4{,}8\ \mathrm{h}$.`,
      ],
    },
  ],
};

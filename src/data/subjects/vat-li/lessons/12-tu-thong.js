// Vật lí 12, chương 3: Từ thông. Hiện tượng cảm ứng điện từ.
const r = String.raw;

export default {
  title: "Từ thông. Hiện tượng cảm ứng điện từ",
  goals: [
    r`Tính được từ thông qua một mặt phẳng bằng công thức $\Phi = BS\cos\alpha$ và nêu được đơn vị weber.`,
    r`Mô tả được thí nghiệm của Faraday về hiện tượng cảm ứng điện từ.`,
    r`Chỉ ra được khi nào trong mạch kín xuất hiện dòng điện cảm ứng.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Đặt điện thoại lên đế sạc không dây, pin được nạp dù không có sợi dây nào nối hai bên. Quẹt thẻ từ qua cổng soát vé, cổng mở dù thẻ không có pin. Cả hai đều dựa vào một hiện tượng do Faraday tìm ra năm 1831: từ trường thay đổi có thể sinh ra dòng điện.`,
    },
    { type: "heading", text: "Từ thông" },
    {
      type: "text",
      text: r`Xét một mặt phẳng diện tích $S$ đặt trong từ trường đều $\vec{B}$. Vẽ vectơ pháp tuyến $\vec{n}$ vuông góc với mặt đó. Từ thông cho biết có "nhiều hay ít" đường sức từ xuyên qua mặt $S$.`,
    },
    {
      type: "key",
      title: "Từ thông",
      text: r`$\Phi = BS\cos\alpha$. Trong đó $B$ (T) là cảm ứng từ, $S$ ($\mathrm{m^2}$) là diện tích mặt, $\alpha$ là góc giữa vectơ pháp tuyến $\vec{n}$ của mặt và vectơ $\vec{B}$. Đơn vị của từ thông là weber (Wb): $1\ \mathrm{Wb} = 1\ \mathrm{T \cdot m^2}$. Với khung dây gồm $N$ vòng giống nhau, từ thông qua cả khung là $\Phi = NBS\cos\alpha$.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M60 160 H220 L270 110 H110 Z"/><line x1="165" y1="135" x2="165" y2="48"/><line x1="165" y1="135" x2="219.600" y2="69.900" stroke="#38b6ff" stroke-width="2.2"/><g stroke="#38b6ff" stroke-width="1.2"><line x1="120" y1="140" x2="174.600" y2="74.900"/><line x1="212" y1="130" x2="266.600" y2="64.900"/></g><path d="M165 105 A30 30 0 0 1 184.300 112"/><g fill="#38b6ff" stroke="none"><path d="M0 0 l-5 10 h10 z" transform="translate(224.800 63.800) rotate(40)"/><path d="M0 0 l-4 8 h8 z" transform="translate(178.500 70.300) rotate(40)"/><path d="M0 0 l-4 8 h8 z" transform="translate(270.500 60.300) rotate(40)"/></g><g fill="currentColor" stroke="none"><path d="M165 40 l-5 10 h10 z"/><text x="150" y="50" font-size="14" text-anchor="middle">n</text><text x="238" y="58" font-size="14">B</text><text x="179" y="98" font-size="14" text-anchor="middle">α</text><text x="90" y="152" font-size="14" text-anchor="middle">S</text></g></svg>`,
      caption: r`Góc $\alpha$ trong công thức từ thông là góc giữa pháp tuyến $\vec{n}$ của mặt và cảm ứng từ $\vec{B}$, không phải góc giữa mặt phẳng và $\vec{B}$.`,
    },
    {
      type: "list",
      items: [
        r`Mặt vuông góc với đường sức ($\alpha = 0^\circ$): từ thông lớn nhất, $\Phi = BS$.`,
        r`Mặt song song với đường sức ($\alpha = 90^\circ$): không có đường sức nào xuyên qua, $\Phi = 0$.`,
        r`$\alpha > 90^\circ$: $\cos\alpha < 0$ nên $\Phi < 0$. Từ thông là đại lượng đại số, dấu của nó phụ thuộc cách chọn chiều của $\vec{n}$.`,
      ],
    },
    {
      type: "example",
      q: r`Một khung dây phẳng hình chữ nhật kích thước $10\ \mathrm{cm} \times 20\ \mathrm{cm}$ đặt trong từ trường đều có $B = 0{,}5\ \mathrm{T}$. Pháp tuyến của khung hợp với $\vec{B}$ góc $60^\circ$. Tính từ thông qua khung.`,
      steps: [
        r`Diện tích khung: $S = 0{,}1 \cdot 0{,}2 = 0{,}02\ \mathrm{m^2}$.`,
        r`Góc giữa pháp tuyến và $\vec{B}$: $\alpha = 60^\circ$, $\cos 60^\circ = 0{,}5$.`,
        r`$\Phi = BS\cos\alpha = 0{,}5 \cdot 0{,}02 \cdot 0{,}5$.`,
        r`$\Phi = 0{,}005\ \mathrm{Wb} = 5\ \mathrm{mWb}$.`,
      ],
    },
    { type: "heading", text: "Thí nghiệm của Faraday" },
    {
      type: "text",
      text: r`Nối hai đầu một ống dây với điện kế nhạy thành mạch kín. Trong mạch không có pin hay nguồn điện nào. Đưa một thanh nam châm lại gần hoặc ra xa ống dây và quan sát kim điện kế.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 190" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="20" y="70" width="100" height="30"/><line x1="70" y1="70" x2="70" y2="100"/><line x1="40" y1="48" x2="100" y2="48"/><rect x="180" y="60" width="110" height="50"/><line x1="190" y1="60" x2="198" y2="110"/><line x1="205" y1="60" x2="213" y2="110"/><line x1="220" y1="60" x2="228" y2="110"/><line x1="235" y1="60" x2="243" y2="110"/><line x1="250" y1="60" x2="258" y2="110"/><line x1="265" y1="60" x2="273" y2="110"/><path d="M186 110 V160 H219"/><path d="M284 110 V160 H251"/><circle cx="235" cy="160" r="16"/><g fill="currentColor" stroke="none"><path d="M108 48 l-10 -4.500 v9 z"/><text x="45" y="90" font-size="14" text-anchor="middle">S</text><text x="95" y="90" font-size="14" text-anchor="middle">N</text><text x="70" y="38" font-size="13" text-anchor="middle">đưa lại gần</text><text x="235" y="165" font-size="14" text-anchor="middle">G</text><text x="235" y="48" font-size="13" text-anchor="middle">ống dây</text><text x="300" y="165" font-size="13" text-anchor="middle">điện kế</text></g></svg>`,
      caption: r`Thí nghiệm Faraday: nam châm chuyển động so với ống dây kín thì kim điện kế G lệch, dù trong mạch không có nguồn điện.`,
    },
    {
      type: "list",
      items: [
        r`Đưa nam châm lại gần ống dây: kim điện kế lệch về một phía.`,
        r`Giữ nam châm đứng yên (dù ở rất gần hay nằm trong ống dây): kim chỉ số 0.`,
        r`Kéo nam châm ra xa: kim lệch về phía ngược lại.`,
        r`Di chuyển càng nhanh, kim lệch càng nhiều. Giữ nam châm, di chuyển ống dây cũng cho kết quả tương tự.`,
      ],
    },
    {
      type: "text",
      text: r`Thay nam châm bằng một ống dây thứ hai có dòng điện (nam châm điện) đặt cạnh ống dây nối với điện kế. Kim điện kế chỉ lệch vào lúc đóng mạch, ngắt mạch, hoặc khi đang thay đổi cường độ dòng điện của nam châm điện. Khi dòng điện đã ổn định, kim trở về số 0.`,
    },
    { type: "heading", text: "Khi nào có dòng điện cảm ứng?" },
    {
      type: "key",
      title: "Hiện tượng cảm ứng điện từ",
      text: r`Khi từ thông qua một mạch kín biến thiên thì trong mạch xuất hiện dòng điện, gọi là dòng điện cảm ứng. Hiện tượng này gọi là hiện tượng cảm ứng điện từ. Dòng điện cảm ứng chỉ tồn tại trong khoảng thời gian từ thông qua mạch biến thiên.`,
    },
    {
      type: "list",
      items: [
        r`Vì $\Phi = BS\cos\alpha$, có ba cách làm từ thông qua mạch biến thiên.`,
        r`Thay đổi $B$: đưa nam châm lại gần hay ra xa, thay đổi dòng điện của nam châm điện.`,
        r`Thay đổi diện tích $S$ của phần mạch nằm trong từ trường: kéo dãn hay bóp méo vòng dây, kéo khung ra khỏi vùng có từ trường.`,
        r`Thay đổi góc $\alpha$: quay khung dây trong từ trường.`,
      ],
    },
    {
      type: "example",
      q: r`Một khung dây hình vuông cạnh $5\ \mathrm{cm}$ đặt trong từ trường đều $B = 0{,}4\ \mathrm{T}$. Mặt phẳng khung hợp với các đường sức từ góc $30^\circ$. Tính từ thông qua khung. Sau đó quay khung đến vị trí mặt phẳng khung song song với đường sức. Từ thông qua khung đã thay đổi một lượng có độ lớn bao nhiêu?`,
      steps: [
        r`Diện tích: $S = 0{,}05^2 = 2{,}5 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`Mặt phẳng khung hợp với đường sức góc $30^\circ$ nên pháp tuyến hợp với $\vec{B}$ góc $\alpha = 90^\circ - 30^\circ = 60^\circ$.`,
        r`$\Phi_1 = BS\cos 60^\circ = 0{,}4 \cdot 2{,}5 \cdot 10^{-3} \cdot 0{,}5 = 5 \cdot 10^{-4}\ \mathrm{Wb}$.`,
        r`Khi mặt phẳng khung song song với đường sức: $\alpha = 90^\circ$, $\Phi_2 = 0$.`,
        r`Độ lớn độ biến thiên từ thông: $|\Delta\Phi| = |\Phi_2 - \Phi_1| = 5 \cdot 10^{-4}\ \mathrm{Wb}$. Trong lúc quay, từ thông biến thiên nên nếu khung kín thì có dòng điện cảm ứng.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Từ thông $\Phi = BS\cos\alpha$, đơn vị weber, $1\ \mathrm{Wb} = 1\ \mathrm{T \cdot m^2}$; $\alpha$ là góc giữa pháp tuyến của mặt và $\vec{B}$. Khung $N$ vòng: $\Phi = NBS\cos\alpha$. Dòng điện cảm ứng xuất hiện trong mạch kín khi và chỉ khi từ thông qua mạch đang biến thiên. Muốn từ thông biến thiên, thay đổi $B$, $S$ hoặc $\alpha$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: đề cho góc giữa mặt phẳng khung và đường sức, nhưng thay luôn vào công thức. Phải đổi sang góc giữa pháp tuyến và $\vec{B}$ (lấy $90^\circ$ trừ đi).`,
        r`Lỗi hay gặp: nghĩ từ thông lớn thì có dòng điện cảm ứng. Từ thông lớn nhưng không đổi thì không có dòng điện cảm ứng.`,
        r`Lỗi hay gặp: quên đổi $\mathrm{cm^2}$ sang $\mathrm{m^2}$: $1\ \mathrm{cm^2} = 10^{-4}\ \mathrm{m^2}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Đơn vị weber (Wb) của từ thông tương đương với`,
      options: [r`$\mathrm{T/m^2}$.`, r`$\mathrm{T \cdot m^2}$.`, r`$\mathrm{T \cdot m}$.`, r`$\mathrm{N/(A \cdot m)}$.`],
      answer: 1,
      explain: r`Từ $\Phi = BS\cos\alpha$ suy ra $1\ \mathrm{Wb} = 1\ \mathrm{T} \cdot 1\ \mathrm{m^2}$. Còn $\mathrm{N/(A \cdot m)}$ là tesla.`,
    },
    {
      kind: "choice",
      q: r`Một vòng dây dẫn kín, phẳng đặt trong từ trường. Trường hợp nào sau đây trong vòng dây không xuất hiện dòng điện cảm ứng?`,
      options: [
        r`Đưa một cực của thanh nam châm lại gần mặt vòng dây.`,
        r`Quay vòng dây quanh một đường kính vuông góc với đường sức của từ trường đều.`,
        r`Tăng dần cường độ dòng điện trong một ống dây đặt đồng trục, sát vòng dây.`,
        r`Cho vòng dây chuyển động tịnh tiến trong từ trường đều, mặt vòng dây luôn vuông góc với đường sức.`,
      ],
      answer: 3,
      explain: r`Khi vòng dây tịnh tiến trong từ trường đều và giữ nguyên hướng, $B$, $S$ và $\alpha$ đều không đổi nên từ thông không đổi, không có dòng điện cảm ứng. Ba trường hợp còn lại từ thông đều biến thiên (do $B$ hoặc $\alpha$ thay đổi).`,
    },
    {
      kind: "tf",
      q: r`Một học sinh nối hai đầu ống dây với một điện kế nhạy thành mạch kín, rồi dùng một thanh nam châm thẳng để làm thí nghiệm về hiện tượng cảm ứng điện từ.`,
      statements: [
        { text: r`Khi đưa nam châm lại gần ống dây, số đường sức từ xuyên qua ống dây tăng lên.`, answer: true, explain: r`Càng gần nam châm, từ trường càng mạnh nên từ thông qua ống dây có độ lớn tăng.` },
        { text: r`Khi giữ nam châm đứng yên trong lòng ống dây, kim điện kế vẫn lệch vì từ thông qua ống dây lúc này rất lớn.`, answer: false, explain: r`Dòng điện cảm ứng chỉ xuất hiện khi từ thông biến thiên. Nam châm đứng yên thì từ thông không đổi, kim chỉ số 0.` },
        { text: r`Khi kéo nam châm ra xa, kim điện kế lệch ngược chiều so với khi đưa nam châm lại gần.`, answer: true, explain: r`Từ thông tăng và từ thông giảm tạo ra dòng điện cảm ứng có chiều ngược nhau.` },
        { text: r`Nếu giữ nam châm đứng yên và di chuyển ống dây lại gần nam châm thì kim điện kế không lệch.`, answer: false, explain: r`Chỉ cần nam châm và ống dây chuyển động tương đối với nhau thì từ thông qua ống dây biến thiên và có dòng điện cảm ứng.` },
      ],
    },
    {
      kind: "short",
      q: r`Một khung dây phẳng gồm 200 vòng, mỗi vòng có diện tích $50\ \mathrm{cm^2}$, đặt trong từ trường đều có $B = 0{,}06\ \mathrm{T}$. Pháp tuyến của khung hợp với vectơ cảm ứng từ góc $60^\circ$. Từ thông qua cả khung dây bằng bao nhiêu mWb?`,
      answer: "30",
      steps: [
        r`Đổi $S = 50\ \mathrm{cm^2} = 5 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`$\Phi = NBS\cos\alpha = 200 \cdot 0{,}06 \cdot 5 \cdot 10^{-3} \cdot \cos 60^\circ$.`,
        r`$\Phi = 0{,}06 \cdot 0{,}5 = 0{,}03\ \mathrm{Wb}$.`,
        r`Đổi ra mWb: $\Phi = 30\ \mathrm{mWb}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một vòng dây phẳng diện tích $40\ \mathrm{cm^2}$ đặt trong từ trường đều $B = 0{,}25\ \mathrm{T}$, ban đầu pháp tuyến của vòng dây cùng chiều với vectơ cảm ứng từ. Quay vòng dây $180^\circ$ quanh một đường kính của nó. Độ lớn độ biến thiên từ thông qua vòng dây bằng bao nhiêu mWb?`,
      answer: "2",
      steps: [
        r`Đổi $S = 40\ \mathrm{cm^2} = 4 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`Ban đầu $\alpha = 0^\circ$: $\Phi_1 = BS = 0{,}25 \cdot 4 \cdot 10^{-3} = 10^{-3}\ \mathrm{Wb}$.`,
        r`Sau khi quay $180^\circ$, pháp tuyến ngược chiều $\vec{B}$, $\alpha = 180^\circ$: $\Phi_2 = -BS = -10^{-3}\ \mathrm{Wb}$.`,
        r`$|\Delta\Phi| = |\Phi_2 - \Phi_1| = 2 \cdot 10^{-3}\ \mathrm{Wb} = 2\ \mathrm{mWb}$.`,
      ],
    },
  ],
};

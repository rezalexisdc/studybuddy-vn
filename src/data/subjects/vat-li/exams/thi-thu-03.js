// Đề thi thử tốt nghiệp THPT môn Vật lí, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Một khối chất rắn kết tinh đang nóng chảy ở áp suất không đổi. Trong suốt thời gian nóng chảy, nhiệt độ của khối chất`,
      options: [r`tăng dần`, r`giảm dần`, r`không đổi`, r`lúc đầu tăng, sau đó giảm`],
      answer: 2,
      explain: r`Chất rắn kết tinh nóng chảy ở một nhiệt độ xác định. Nhiệt lượng nhận vào lúc này dùng để phá vỡ mạng tinh thể, không làm tăng nhiệt độ. Nhiệt độ chỉ tăng tiếp khi cả khối đã chảy lỏng hết, nên các phương án còn lại sai.`,
    },
    {
      q: r`Nội năng của một vật là`,
      options: [
        r`tổng động năng và thế năng của các phân tử cấu tạo nên vật`,
        r`tổng động năng và thế năng trọng trường của cả vật`,
        r`nhiệt lượng mà vật nhận được khi được làm nóng`,
        r`tổng động năng chuyển động của vật và của Trái Đất`,
      ],
      answer: 0,
      explain: r`Nội năng là tổng động năng (do chuyển động nhiệt) và thế năng tương tác của các phân tử cấu tạo nên vật. Động năng và thế năng của cả vật là cơ năng, không phải nội năng. Nhiệt lượng chỉ là phần nội năng trao đổi khi truyền nhiệt.`,
    },
    {
      q: r`Một vật được làm nóng từ $25\ ^\circ\mathrm{C}$ đến $80\ ^\circ\mathrm{C}$. Độ tăng nhiệt độ của vật tính theo thang Kelvin là`,
      options: [r`$328\ \mathrm{K}$`, r`$353\ \mathrm{K}$`, r`$218\ \mathrm{K}$`, r`$55\ \mathrm{K}$`],
      answer: 3,
      explain: r`Một độ chia của thang Kelvin bằng một độ chia của thang Celsius nên $\Delta T = \Delta t = 80 - 25 = 55\ \mathrm{K}$. Cộng thêm $273$ chỉ dùng khi đổi một nhiệt độ, không dùng cho độ tăng nhiệt độ ($328\ \mathrm{K}$ là lỗi này; $353\ \mathrm{K}$ là nhiệt độ cuối).`,
    },
    {
      q: r`Người ta đun $0{,}20\ \mathrm{kg}$ một chất rắn kết tinh bằng nguồn nhiệt có công suất không đổi $100\ \mathrm{W}$. Coi toàn bộ nhiệt lượng nguồn toả ra đều truyền cho chất đó. Đồ thị nhiệt độ theo thời gian như hình bên. Nhiệt nóng chảy riêng của chất này là`,
      figure: r`<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M45 185H324M45 185V22"/><path d="M317 181l7 4-7 4M41 29l4-8 4 8"/><path d="M71 185v4M97 185v4M123 185v4M149 185v4M175 185v4M201 185v4M227 185v4M253 185v4M279 185v4M305 185v4"/><path d="M41 160h4M41 135h4M41 110h4M41 85h4M41 60h4"/></g><path d="M45 85H97V185M227 85V185" stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="4 3"/><path d="M45 160L97 85H227L279 47.5" stroke="currentColor" fill="none" stroke-width="2"/><g fill="currentColor"><g text-anchor="middle"><text x="45" y="202">0</text><text x="97" y="202">2</text><text x="149" y="202">4</text><text x="201" y="202">6</text><text x="227" y="202">7</text><text x="253" y="202">8</text><text x="305" y="202">10</text></g><g text-anchor="end"><text x="37" y="164">20</text><text x="37" y="139">40</text><text x="37" y="114">60</text><text x="37" y="89">80</text><text x="37" y="64">100</text></g><text x="54" y="18">Nhiệt độ (°C)</text><text x="324" y="217" text-anchor="end">Thời gian (phút)</text></g></svg>`,
      options: [
        r`$0{,}6 \cdot 10^5\ \mathrm{J/kg}$`,
        r`$2{,}1 \cdot 10^5\ \mathrm{J/kg}$`,
        r`$0{,}3 \cdot 10^5\ \mathrm{J/kg}$`,
        r`$1{,}5 \cdot 10^5\ \mathrm{J/kg}$`,
      ],
      answer: 3,
      steps: [
        r`Đoạn nằm ngang ở $80\ ^\circ\mathrm{C}$ là lúc chất đang nóng chảy: từ phút thứ $2$ đến phút thứ $7$.`,
        r`Thời gian nóng chảy: $\Delta \tau = 7 - 2 = 5$ phút $= 300\ \mathrm{s}$.`,
        r`Nhiệt lượng chất nhận trong thời gian này: $Q = P \cdot \Delta \tau = 100 \cdot 300 = 30\,000\ \mathrm{J}$.`,
        r`Nhiệt nóng chảy riêng: $\lambda = \dfrac{Q}{m} = \dfrac{30\,000}{0{,}20} = 1{,}5 \cdot 10^5\ \mathrm{J/kg}$.`,
        r`Chọn D. Dùng $2$ phút hay $7$ phút thay cho $5$ phút sẽ ra $0{,}6 \cdot 10^5$ hoặc $2{,}1 \cdot 10^5$; quên chia cho khối lượng sẽ ra $0{,}3 \cdot 10^5$.`,
      ],
    },
    {
      q: r`Khí trong một xilanh nhận nhiệt lượng $250\ \mathrm{J}$ và dãn nở, thực hiện công $90\ \mathrm{J}$ đẩy pit-tông. Độ biến thiên nội năng của khí là`,
      options: [r`$340\ \mathrm{J}$`, r`$160\ \mathrm{J}$`, r`$-160\ \mathrm{J}$`, r`$-340\ \mathrm{J}$`],
      answer: 1,
      steps: [
        r`Định luật I nhiệt động lực học: $\Delta U = A + Q$, với $Q > 0$ khi khí nhận nhiệt và $A < 0$ khi khí thực hiện công.`,
        r`Khí nhận nhiệt nên $Q = 250\ \mathrm{J}$. Khí thực hiện công nên $A = -90\ \mathrm{J}$.`,
        r`$\Delta U = -90 + 250 = 160\ \mathrm{J}$. Chọn B.`,
      ],
    },
    {
      q: r`Theo mô hình động học phân tử chất khí, khí gây ra áp suất lên thành bình là do`,
      options: [
        r`các phân tử khí va chạm vào thành bình`,
        r`các phân tử khí hút thành bình rất mạnh`,
        r`các phân tử khí nở ra khi chuyển động`,
        r`các phân tử khí đứng yên ép lên thành bình`,
      ],
      answer: 0,
      explain: r`Các phân tử khí chuyển động hỗn loạn không ngừng. Khi va chạm vào thành bình, chúng tác dụng lực lên thành bình và gây ra áp suất. Phân tử khí không đứng yên, không tự nở ra, và lực hút giữa phân tử khí với thành bình là không đáng kể.`,
    },
    {
      q: r`Một lượng khí lí tưởng có thể tích $3{,}0$ lít ở áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$. Nén khí thật chậm để nhiệt độ không đổi cho đến khi thể tích còn $1{,}2$ lít. Áp suất của khí khi đó là`,
      options: [
        r`$0{,}4 \cdot 10^5\ \mathrm{Pa}$`,
        r`$1{,}8 \cdot 10^5\ \mathrm{Pa}$`,
        r`$2{,}5 \cdot 10^5\ \mathrm{Pa}$`,
        r`$3{,}6 \cdot 10^5\ \mathrm{Pa}$`,
      ],
      answer: 2,
      steps: [
        r`Nhiệt độ không đổi nên dùng định luật Boyle: $p_1 V_1 = p_2 V_2$.`,
        r`$p_2 = \dfrac{p_1 V_1}{V_2} = \dfrac{1{,}0 \cdot 10^5 \cdot 3{,}0}{1{,}2}$.`,
        r`$p_2 = 2{,}5 \cdot 10^5\ \mathrm{Pa}$. Chọn C. Lấy $V_2 : V_1$ thay cho $V_1 : V_2$ sẽ ra $0{,}4 \cdot 10^5\ \mathrm{Pa}$, vô lí vì nén khí thì áp suất phải tăng.`,
      ],
    },
    {
      q: r`Hình bên là đồ thị thể tích $V$ theo nhiệt độ tuyệt đối $T$ của cùng một lượng khí lí tưởng trong hai quá trình đẳng áp: đường (1) ứng với áp suất $p_1$, đường (2) ứng với áp suất $p_2$. Kết luận nào sau đây đúng?`,
      figure: r`<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" font-size="13"><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M40 170H300M40 170V20"/><path d="M293 166l7 4-7 4M36 27l4-8 4 8"/></g><g stroke="currentColor" fill="none" stroke-width="2"><path d="M40 170L80 137.5M40 170L97.5 150" stroke-dasharray="5 4"/><path d="M80 137.5L200 40M97.5 150L270 90"/></g><g fill="currentColor"><text x="24" y="186">O</text><text x="18" y="28">V</text><text x="272" y="190">T (K)</text><text x="206" y="38">(1)</text><text x="276" y="88">(2)</text></g></svg>`,
      options: [r`$p_1 > p_2$`, r`$p_1 < p_2$`, r`$p_1 = p_2$`, r`$p_1 = 2p_2$`],
      answer: 1,
      steps: [
        r`Với một lượng khí xác định: $\dfrac{pV}{T}$ không đổi, nên ở cùng nhiệt độ, thể tích càng lớn thì áp suất càng nhỏ.`,
        r`Kẻ một đường thẳng đứng (cùng $T$) cắt hai đồ thị: điểm trên đường (1) nằm cao hơn, tức là $V_1 > V_2$.`,
        r`Vậy $p_1 < p_2$. Chọn B. Đường đẳng áp càng dốc thì áp suất càng nhỏ. Hình không có số liệu nên không thể kết luận $p_1 = 2p_2$.`,
      ],
    },
    {
      q: r`Ở nhiệt độ $27\ ^\circ\mathrm{C}$, động năng tịnh tiến trung bình của mỗi phân tử khí lí tưởng là $E$. Để động năng tịnh tiến trung bình của mỗi phân tử bằng $2E$ thì nhiệt độ của khí phải là`,
      options: [r`$327\ ^\circ\mathrm{C}$`, r`$54\ ^\circ\mathrm{C}$`, r`$600\ ^\circ\mathrm{C}$`, r`$150\ ^\circ\mathrm{C}$`],
      answer: 0,
      steps: [
        r`Động năng tịnh tiến trung bình của phân tử khí: $E_\mathrm{d} = \dfrac{3}{2}kT$, tỉ lệ thuận với nhiệt độ tuyệt đối $T$ (không phải nhiệt độ Celsius).`,
        r`Ban đầu: $T_1 = 27 + 273 = 300\ \mathrm{K}$.`,
        r`Động năng tăng gấp đôi thì $T_2 = 2T_1 = 600\ \mathrm{K}$.`,
        r`$t_2 = 600 - 273 = 327\ ^\circ\mathrm{C}$. Chọn A. Nhân đôi nhiệt độ Celsius ($54\ ^\circ\mathrm{C}$) hoặc quên đổi về độ Celsius ($600$) là các lỗi hay gặp.`,
      ],
    },
    {
      q: r`Một đoạn dây dẫn thẳng $MN$ nằm trong mặt phẳng hình vẽ, mang dòng điện $I$ có chiều từ $M$ đến $N$ (từ trái sang phải). Dây đặt trong từ trường đều có các đường sức từ vuông góc với mặt phẳng hình vẽ và hướng từ ngoài vào trong (kí hiệu bằng các dấu ×). Lực từ tác dụng lên đoạn dây có hướng`,
      figure: r`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" font-size="13"><g fill="currentColor" text-anchor="middle" font-size="18"><text x="60" y="46">×</text><text x="110" y="46">×</text><text x="160" y="46">×</text><text x="210" y="46">×</text><text x="260" y="46">×</text><text x="60" y="146">×</text><text x="110" y="146">×</text><text x="160" y="146">×</text><text x="210" y="146">×</text><text x="260" y="146">×</text></g><g stroke="currentColor" fill="none" stroke-width="2"><path d="M50 92H270"/><path d="M150 85l12 7-12 7"/></g><g fill="currentColor"><circle cx="50" cy="92" r="3"/><circle cx="270" cy="92" r="3"/><text x="32" y="97">M</text><text x="278" y="97">N</text><text x="152" y="78">I</text><text x="284" y="46">B</text></g></svg>`,
      options: [
        r`sang trái, dọc theo dây dẫn`,
        r`xuống phía dưới của hình vẽ`,
        r`vuông góc với hình vẽ, từ ngoài vào trong`,
        r`lên phía trên của hình vẽ`,
      ],
      answer: 3,
      steps: [
        r`Lực từ luôn vuông góc với cả dây dẫn và đường sức từ, nên nó nằm trong mặt phẳng hình vẽ và vuông góc với $MN$: chỉ có thể hướng lên hoặc hướng xuống.`,
        r`Dùng quy tắc bàn tay trái: đường sức từ đâm vào lòng bàn tay (lòng bàn tay ngửa về phía người nhìn), bốn ngón tay chỉ theo chiều dòng điện (sang phải).`,
        r`Ngón cái choãi ra $90^\circ$ chỉ lên phía trên của hình vẽ.`,
        r`Lực từ hướng lên phía trên của hình vẽ. Chọn D.`,
      ],
    },
    {
      q: r`Một đoạn dây dẫn thẳng dài $20\ \mathrm{cm}$ mang dòng điện $5{,}0\ \mathrm{A}$, đặt trong từ trường đều có cảm ứng từ $0{,}040\ \mathrm{T}$. Dây hợp với các đường sức từ một góc $30^\circ$. Độ lớn lực từ tác dụng lên đoạn dây là`,
      options: [r`$0{,}040\ \mathrm{N}$`, r`$0{,}035\ \mathrm{N}$`, r`$0{,}020\ \mathrm{N}$`, r`$2{,}0\ \mathrm{N}$`],
      answer: 2,
      steps: [
        r`Công thức: $F = BIL\sin\alpha$, với $\alpha$ là góc giữa dây dẫn và đường sức từ.`,
        r`Đổi $L = 20\ \mathrm{cm} = 0{,}20\ \mathrm{m}$.`,
        r`$F = 0{,}040 \cdot 5{,}0 \cdot 0{,}20 \cdot \sin 30^\circ = 0{,}020\ \mathrm{N}$. Chọn C.`,
        r`Quên $\sin\alpha$ sẽ ra $0{,}040\ \mathrm{N}$, dùng $\cos\alpha$ ra $0{,}035\ \mathrm{N}$, quên đổi $\mathrm{cm}$ ra $2{,}0\ \mathrm{N}$.`,
      ],
    },
    {
      q: r`Trong một mạch điện kín, dòng điện cảm ứng xuất hiện khi`,
      options: [
        r`từ thông qua mạch biến thiên theo thời gian`,
        r`từ thông qua mạch có giá trị rất lớn`,
        r`mạch được đặt cố định trong từ trường đều`,
        r`mạch được đặt gần một nam châm mạnh đứng yên`,
      ],
      answer: 0,
      explain: r`Dòng điện cảm ứng chỉ xuất hiện khi từ thông qua mạch kín biến thiên. Từ thông lớn nhưng không đổi (mạch đứng yên trong từ trường đều, hay ở gần nam châm đứng yên) thì không có dòng điện cảm ứng.`,
    },
    {
      q: r`Một khung dây gồm $200$ vòng, mỗi vòng có diện tích $50\ \mathrm{cm^2}$, quay đều $50$ vòng mỗi giây quanh một trục nằm trong mặt phẳng khung và vuông góc với các đường sức của từ trường đều có cảm ứng từ $0{,}10\ \mathrm{T}$. Suất điện động cực đại trong khung dây gần nhất với giá trị nào sau đây?`,
      options: [r`$5{,}0\ \mathrm{V}$`, r`$31{,}4\ \mathrm{V}$`, r`$22{,}2\ \mathrm{V}$`, r`$314\ \mathrm{V}$`],
      answer: 1,
      steps: [
        r`Suất điện động cực đại của khung dây quay đều trong từ trường đều: $E_0 = NBS\omega$.`,
        r`Tốc độ góc: $\omega = 2\pi f = 2\pi \cdot 50 = 100\pi\ \mathrm{rad/s}$.`,
        r`Đổi $S = 50\ \mathrm{cm^2} = 5{,}0 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`$E_0 = 200 \cdot 0{,}10 \cdot 5{,}0 \cdot 10^{-3} \cdot 100\pi \approx 31{,}4\ \mathrm{V}$. Chọn B.`,
        r`Dùng $f$ thay cho $\omega$ sẽ ra $5{,}0\ \mathrm{V}$; $22{,}2\ \mathrm{V}$ là giá trị hiệu dụng, không phải cực đại.`,
      ],
    },
    {
      q: r`Khi sóng điện từ lan truyền, tại mỗi điểm trên phương truyền sóng, vectơ cường độ điện trường $\vec{E}$ và vectơ cảm ứng từ $\vec{B}$`,
      options: [
        r`dao động ngược pha và cùng phương với nhau`,
        r`dao động lệch pha nhau $\dfrac{\pi}{2}$ và vuông góc với nhau`,
        r`dao động cùng pha và có phương vuông góc với nhau`,
        r`dao động cùng pha và cùng song song với phương truyền sóng`,
      ],
      answer: 2,
      explain: r`Trong sóng điện từ, $\vec{E}$ và $\vec{B}$ tại một điểm luôn dao động cùng pha, có phương vuông góc với nhau và cùng vuông góc với phương truyền sóng (sóng điện từ là sóng ngang). Vì vậy các phương án nói ngược pha, lệch pha $\dfrac{\pi}{2}$ hay song song với phương truyền sóng đều sai.`,
    },
    {
      q: r`Số neutron trong hạt nhân $^{60}_{27}\mathrm{Co}$ là`,
      options: [r`$27$`, r`$60$`, r`$87$`, r`$33$`],
      answer: 3,
      explain: r`Hạt nhân $^{A}_{Z}\mathrm{X}$ có $Z$ proton và $N = A - Z$ neutron. Ở đây $N = 60 - 27 = 33$. Số $27$ là số proton, $60$ là số nucleon.`,
    },
    {
      q: r`Cho các tia phóng xạ $\alpha$, $\beta^-$, $\beta^+$ và $\gamma$ bay vào vùng có điện trường đều theo phương vuông góc với các đường sức điện. Tia không bị lệch trong điện trường là`,
      options: [r`tia $\alpha$`, r`tia $\gamma$`, r`tia $\beta^-$`, r`tia $\beta^+$`],
      answer: 1,
      explain: r`Tia $\gamma$ là sóng điện từ có bước sóng rất ngắn, không mang điện nên không bị lệch trong điện trường. Tia $\alpha$ (hạt nhân $^{4}_{2}\mathrm{He}$) và tia $\beta^+$ (positron) mang điện dương, tia $\beta^-$ (electron) mang điện âm nên đều bị lệch.`,
    },
    {
      q: r`Hạt nhân $^{56}_{26}\mathrm{Fe}$ có khối lượng $55{,}9207\ \mathrm{amu}$. Biết khối lượng của proton là $1{,}00728\ \mathrm{amu}$, của neutron là $1{,}00866\ \mathrm{amu}$ và $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Năng lượng liên kết riêng của hạt nhân này gần nhất với giá trị nào sau đây?`,
      options: [
        r`$8{,}79\ \mathrm{MeV/nucleon}$`,
        r`$492\ \mathrm{MeV/nucleon}$`,
        r`$18{,}9\ \mathrm{MeV/nucleon}$`,
        r`$16{,}4\ \mathrm{MeV/nucleon}$`,
      ],
      answer: 0,
      steps: [
        r`Hạt nhân có $26$ proton và $56 - 26 = 30$ neutron.`,
        r`Độ hụt khối: $\Delta m = 26 \cdot 1{,}00728 + 30 \cdot 1{,}00866 - 55{,}9207 = 0{,}52838\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_\mathrm{lk} = \Delta m \cdot c^2 = 0{,}52838 \cdot 931{,}5 \approx 492{,}2\ \mathrm{MeV}$.`,
        r`Năng lượng liên kết riêng: $\dfrac{E_\mathrm{lk}}{A} = \dfrac{492{,}2}{56} \approx 8{,}79\ \mathrm{MeV/nucleon}$. Chọn A.`,
        r`$492$ là năng lượng liên kết (chưa chia cho $A$); chia cho số proton hay số neutron thay vì số nucleon sẽ ra $18{,}9$ hoặc $16{,}4$.`,
      ],
    },
    {
      q: r`Đồng vị phóng xạ $^{131}_{53}\mathrm{I}$ dùng trong y học có chu kì bán rã khoảng $8$ ngày. Sau $24$ ngày, số hạt nhân $^{131}_{53}\mathrm{I}$ đã phân rã chiếm bao nhiêu phần trăm số hạt nhân ban đầu của mẫu?`,
      options: [r`$12{,}5\,\%$`, r`$33{,}3\,\%$`, r`$87{,}5\,\%$`, r`$75{,}0\,\%$`],
      answer: 2,
      steps: [
        r`Số chu kì bán rã đã trôi qua: $\dfrac{t}{T} = \dfrac{24}{8} = 3$.`,
        r`Phần hạt nhân còn lại: $\dfrac{N}{N_0} = 2^{-3} = \dfrac{1}{8} = 12{,}5\,\%$.`,
        r`Phần đã phân rã: $100\,\% - 12{,}5\,\% = 87{,}5\,\%$. Chọn C. $12{,}5\,\%$ là phần còn lại, không phải phần đã phân rã.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Để xác định nhiệt dung riêng của một kim loại, một nhóm học sinh dùng nhiệt lượng kế như hình bên. Bình trong của nhiệt lượng kế làm bằng đồng, có khối lượng $0{,}10\ \mathrm{kg}$, chứa $0{,}25\ \mathrm{kg}$ nước ở $20\ ^\circ\mathrm{C}$. Các bạn đun một khối kim loại có khối lượng $0{,}20\ \mathrm{kg}$ trong nước đang sôi đến $100\ ^\circ\mathrm{C}$ rồi thả nhanh vào nhiệt lượng kế, đậy nắp và khuấy nhẹ. Nhiệt độ khi cân bằng nhiệt là $31\ ^\circ\mathrm{C}$. Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, của đồng là $380\ \mathrm{J/(kg \cdot K)}$.`,
      figure: r`<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1.5"><rect x="105" y="52" width="140" height="150"/><path d="M120 52V190H230V52"/><path d="M98 52H252" stroke-width="4"/><path d="M120 95H230" stroke-dasharray="6 4"/><path d="M140 18V140"/><path d="M210 22V150M200 150H220"/><path d="M56 26H138M92 106H112M64 156H120M212 30H260M222 120H260M196 176H260" stroke-width="1"/></g><rect x="155" y="160" width="40" height="30" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><g fill="currentColor"><circle cx="140" cy="143" r="4"/><text x="5" y="30">Nhiệt kế</text><text x="5" y="110">Lớp cách nhiệt</text><text x="5" y="160">Bình đồng</text><text x="264" y="34">Que khuấy</text><text x="264" y="124">Nước</text><text x="264" y="180">Khối kim loại</text></g></svg>`,
      statements: [
        {
          text: r`Khi đã cân bằng nhiệt, khối kim loại và nước trong bình có nội năng bằng nhau.`,
          answer: false,
          explain: r`Cân bằng nhiệt nghĩa là các vật có cùng nhiệt độ, không phải cùng nội năng. Nội năng còn phụ thuộc vào khối lượng và chất cấu tạo nên vật.`,
        },
        {
          text: r`Từ lúc thả khối kim loại đến lúc cân bằng nhiệt, nước và bình đồng thu vào tổng nhiệt lượng $11\,968\ \mathrm{J}$.`,
          answer: true,
          steps: [
            r`Nước và bình đồng cùng tăng nhiệt độ từ $20\ ^\circ\mathrm{C}$ lên $31\ ^\circ\mathrm{C}$: $\Delta t = 11\ \mathrm{K}$.`,
            r`Nước thu: $0{,}25 \cdot 4\,200 \cdot 11 = 11\,550\ \mathrm{J}$.`,
            r`Bình đồng thu: $0{,}10 \cdot 380 \cdot 11 = 418\ \mathrm{J}$.`,
            r`Tổng: $11\,550 + 418 = 11\,968\ \mathrm{J}$. Ý này đúng.`,
          ],
        },
        {
          text: r`Nếu bỏ qua sự trao đổi nhiệt với môi trường thì nhiệt dung riêng của kim loại tính được là khoảng $867\ \mathrm{J/(kg \cdot K)}$.`,
          answer: true,
          steps: [
            r`Không có hao phí: nhiệt lượng kim loại toả ra bằng nhiệt lượng nước và bình đồng thu vào, $Q = 11\,968\ \mathrm{J}$.`,
            r`Khối kim loại hạ nhiệt độ từ $100\ ^\circ\mathrm{C}$ xuống $31\ ^\circ\mathrm{C}$: $\Delta t = 69\ \mathrm{K}$.`,
            r`$c = \dfrac{Q}{m \Delta t} = \dfrac{11\,968}{0{,}20 \cdot 69} \approx 867\ \mathrm{J/(kg \cdot K)}$. Ý này đúng.`,
          ],
        },
        {
          text: r`Thực tế, có $5\,\%$ nhiệt lượng do khối kim loại toả ra đã truyền ra môi trường. Khi tính đến hao phí này, nhiệt dung riêng của kim loại là khoảng $824\ \mathrm{J/(kg \cdot K)}$.`,
          answer: false,
          steps: [
            r`Chỉ $95\,\%$ nhiệt lượng kim loại toả ra được nước và bình đồng thu vào: $0{,}95 \cdot Q_\mathrm{toa} = 11\,968\ \mathrm{J}$.`,
            r`$Q_\mathrm{toa} = \dfrac{11\,968}{0{,}95} \approx 12\,598\ \mathrm{J}$, lớn hơn giá trị khi bỏ qua hao phí.`,
            r`$c = \dfrac{12\,598}{0{,}20 \cdot 69} \approx 913\ \mathrm{J/(kg \cdot K)}$.`,
            r`Giá trị đúng là khoảng $913$, lớn hơn $867$. Số $824$ là do nhân nhầm $867$ với $0{,}95$. Ý này sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một học sinh kiểm chứng định luật Charles bằng một ống thuỷ tinh nhỏ, tiết diện đều, đầu dưới kín, đầu trên hở. Trong ống có một giọt thuỷ ngân dài $20\ \mathrm{mm}$ giam một cột không khí dài $l$. Ống được giữ thẳng đứng, nhúng trong cốc nước nóng (hình bên trái). Khi nước nguội dần, bạn ấy đo nhiệt độ $t$ của nước và chiều dài $l$ của cột khí, được bảng số liệu và đồ thị bên. Áp suất khí quyển là $760\ \mathrm{mmHg}$. Coi nhiệt độ của cột khí bằng nhiệt độ của nước và lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
      table: {
        head: [r`Nhiệt độ $t$ ($^\circ\mathrm{C}$)`, r`$20$`, r`$35$`, r`$50$`, r`$65$`, r`$80$`],
        rows: [[r`Chiều dài $l$ ($\mathrm{mm}$)`, r`$150$`, r`$158$`, r`$165$`, r`$173$`, r`$181$`]],
      },
      figure: r`<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M20 50V200H80V50"/><path d="M20 65H45M55 65H80" stroke-dasharray="5 3"/><path d="M45 25V190H55V25"/><path d="M66 110V190M62 110H70M62 190H70" stroke-width="1"/><path d="M57 104L72 92" stroke-width="1"/></g><rect x="45" y="100" width="10" height="10" fill="currentColor"/><g fill="currentColor"><text x="71" y="155">l</text><text x="74" y="90">thuỷ ngân</text><text x="50" y="215" text-anchor="middle">nước nóng</text></g><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M160 190H350M160 190V30"/><path d="M343 186l7 4-7 4M156 37l4-8 4 8"/><path d="M194 190v4M228 190v4M262 190v4M296 190v4M330 190v4"/><path d="M156 162h4M156 134h4M156 106h4M156 78h4M156 50h4"/><path d="M168.5 183.5L321.5 54.5" stroke-width="2"/></g><g fill="currentColor"><circle cx="194" cy="162" r="3"/><circle cx="219.5" cy="139.6" r="3"/><circle cx="245" cy="120" r="3"/><circle cx="270.5" cy="97.6" r="3"/><circle cx="296" cy="75.2" r="3"/><g text-anchor="middle"><text x="194" y="207">20</text><text x="228" y="207">40</text><text x="262" y="207">60</text><text x="296" y="207">80</text><text x="330" y="207">100</text></g><g text-anchor="end"><text x="152" y="194">140</text><text x="152" y="166">150</text><text x="152" y="138">160</text><text x="152" y="110">170</text><text x="152" y="82">180</text><text x="152" y="54">190</text></g><text x="166" y="24">l (mm)</text><text x="350" y="178" text-anchor="end">t (°C)</text></g></svg>`,
      statements: [
        {
          text: r`Trong thí nghiệm này, áp suất của cột khí bị giam gần như không đổi.`,
          answer: true,
          explain: r`Giọt thuỷ ngân nằm cân bằng nên áp suất khí bị giam luôn bằng áp suất khí quyển cộng với áp suất do giọt thuỷ ngân gây ra: $760 + 20 = 780\ \mathrm{mmHg}$. Giá trị này không phụ thuộc nhiệt độ, nên đây là quá trình đẳng áp.`,
        },
        {
          text: r`Số liệu cho thấy chiều dài $l$ của cột khí tỉ lệ thuận với nhiệt độ Celsius $t$.`,
          answer: false,
          steps: [
            r`Nếu $l$ tỉ lệ thuận với $t$ thì tỉ số $\dfrac{l}{t}$ phải không đổi.`,
            r`Ở $20\ ^\circ\mathrm{C}$: $\dfrac{150}{20} = 7{,}5$. Ở $80\ ^\circ\mathrm{C}$: $\dfrac{181}{80} \approx 2{,}3$. Hai tỉ số khác xa nhau.`,
            r`$l$ tăng đều theo $t$ (đồ thị là đường thẳng) nhưng đường thẳng này không đi qua gốc $t = 0$, $l = 0$. $l$ chỉ tỉ lệ thuận với nhiệt độ tuyệt đối $T$. Ý này sai.`,
          ],
        },
        {
          text: r`Tỉ số $\dfrac{l}{T}$ (với $T$ là nhiệt độ tuyệt đối) trong cả năm lần đo đều xấp xỉ $0{,}51\ \mathrm{mm/K}$.`,
          answer: true,
          steps: [
            r`Đổi nhiệt độ: $T = 293$; $308$; $323$; $338$; $353\ \mathrm{K}$.`,
            r`$\dfrac{150}{293} \approx 0{,}512$; $\dfrac{158}{308} \approx 0{,}513$; $\dfrac{165}{323} \approx 0{,}511$.`,
            r`$\dfrac{173}{338} \approx 0{,}512$; $\dfrac{181}{353} \approx 0{,}513$.`,
            r`Cả năm tỉ số đều xấp xỉ $0{,}51\ \mathrm{mm/K}$. Ống có tiết diện đều nên $V$ tỉ lệ với $l$, vậy $\dfrac{V}{T}$ không đổi: phù hợp với định luật Charles. Ý này đúng.`,
          ],
        },
        {
          text: r`Ở $20\ ^\circ\mathrm{C}$, nếu đặt ống nằm ngang thì cột khí dài khoảng $146\ \mathrm{mm}$.`,
          answer: false,
          steps: [
            r`Ống thẳng đứng: $p_1 = 760 + 20 = 780\ \mathrm{mmHg}$, $l_1 = 150\ \mathrm{mm}$.`,
            r`Ống nằm ngang: giọt thuỷ ngân không còn đè lên cột khí nên $p_2 = 760\ \mathrm{mmHg}$.`,
            r`Nhiệt độ không đổi, dùng định luật Boyle: $p_1 l_1 = p_2 l_2$ (tiết diện ống không đổi).`,
            r`$l_2 = \dfrac{780 \cdot 150}{760} \approx 154\ \mathrm{mm}$.`,
            r`Áp suất giảm nên cột khí phải dài ra (khoảng $154\ \mathrm{mm}$), không thể ngắn lại còn $146\ \mathrm{mm}$. Ý này sai.`,
          ],
        },
      ],
    },
    {
      q: r`Đế sạc không dây của điện thoại có một cuộn dây phát. Dòng điện xoay chiều tần số $150\ \mathrm{kHz}$ chạy trong cuộn phát tạo ra từ trường xuyên qua cuộn dây thu đặt ở mặt lưng điện thoại. Cuộn thu có $20$ vòng, mỗi vòng có diện tích $12\ \mathrm{cm^2}$. Coi từ trường qua cuộn thu là đều, có các đường sức vuông góc với mặt phẳng các vòng dây và cảm ứng từ biến thiên điều hoà theo thời gian với giá trị cực đại $B_0 = 0{,}50\ \mathrm{mT}$.`,
      statements: [
        {
          text: r`Trong cuộn thu xuất hiện suất điện động cảm ứng vì từ thông qua cuộn thu biến thiên theo thời gian.`,
          answer: true,
          explain: r`Dòng điện xoay chiều trong cuộn phát tạo ra từ trường biến thiên, nên từ thông qua cuộn thu biến thiên liên tục. Theo định luật Faraday, trong cuộn thu xuất hiện suất điện động cảm ứng. Đây là hiện tượng cảm ứng điện từ.`,
        },
        {
          text: r`Nếu để quên một chiếc chìa khoá bằng kim loại trên đế sạc đang hoạt động thì chìa khoá có thể nóng lên do dòng điện Foucault.`,
          answer: true,
          explain: r`Từ trường biến thiên xuyên qua khối kim loại làm xuất hiện các dòng điện cảm ứng chạy khép kín trong khối kim loại, gọi là dòng điện Foucault. Các dòng điện này toả nhiệt làm vật nóng lên. Bếp từ làm nóng đáy nồi cũng theo cách này.`,
        },
        {
          text: r`Nếu tăng tần số của dòng điện trong cuộn phát lên gấp đôi và giữ nguyên $B_0$ thì suất điện động cực đại trong cuộn thu không đổi.`,
          answer: false,
          steps: [
            r`Từ thông qua cuộn thu: $\Phi = N B_0 S \cos(\omega t)$.`,
            r`Suất điện động cảm ứng $e = -\dfrac{\Delta \Phi}{\Delta t}$ có giá trị cực đại $E_0 = N B_0 S \omega = N B_0 S \cdot 2\pi f$.`,
            r`$E_0$ tỉ lệ thuận với tần số $f$: từ thông biến thiên càng nhanh thì suất điện động càng lớn.`,
            r`Tần số tăng gấp đôi thì $E_0$ cũng tăng gấp đôi. Ý này sai.`,
          ],
        },
        {
          text: r`Suất điện động cực đại trong cuộn thu là khoảng $11{,}3\ \mathrm{V}$.`,
          answer: true,
          steps: [
            r`Đổi đơn vị: $S = 12\ \mathrm{cm^2} = 1{,}2 \cdot 10^{-3}\ \mathrm{m^2}$; $B_0 = 5{,}0 \cdot 10^{-4}\ \mathrm{T}$; $f = 1{,}5 \cdot 10^5\ \mathrm{Hz}$.`,
            r`Từ thông cực đại qua một vòng dây: $\Phi_0 = B_0 S = 5{,}0 \cdot 10^{-4} \cdot 1{,}2 \cdot 10^{-3} = 6{,}0 \cdot 10^{-7}\ \mathrm{Wb}$.`,
            r`Tần số góc: $\omega = 2\pi f = 2\pi \cdot 1{,}5 \cdot 10^5 \approx 9{,}42 \cdot 10^5\ \mathrm{rad/s}$.`,
            r`$E_0 = N \Phi_0 \omega = 20 \cdot 6{,}0 \cdot 10^{-7} \cdot 9{,}42 \cdot 10^5 \approx 11{,}3\ \mathrm{V}$. Ý này đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Lò phản ứng nhiệt hạch thử nghiệm dùng phản ứng giữa hai đồng vị của hydrogen là deuterium và tritium: $^{2}_{1}\mathrm{H} + {}^{3}_{1}\mathrm{H} \rightarrow {}^{4}_{2}\mathrm{He} + \mathrm{X}$. Cho khối lượng các hạt nhân: $m_\mathrm{D} = 2{,}01355\ \mathrm{amu}$; $m_\mathrm{T} = 3{,}01550\ \mathrm{amu}$; $m_\mathrm{He} = 4{,}00151\ \mathrm{amu}$; khối lượng neutron $m_\mathrm{n} = 1{,}00866\ \mathrm{amu}$; $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Mỗi phản ứng phân hạch một hạt nhân $^{235}_{92}\mathrm{U}$ toả ra khoảng $200\ \mathrm{MeV}$. Khi so sánh theo khối lượng nhiên liệu, coi khối lượng mỗi hạt nhân tính theo $\mathrm{amu}$ xấp xỉ bằng số khối của nó.`,
      statements: [
        {
          text: r`Hạt $\mathrm{X}$ trong phản ứng trên là neutron.`,
          answer: true,
          explain: r`Bảo toàn số nucleon: $2 + 3 = 4 + A$ nên $A = 1$. Bảo toàn điện tích: $1 + 1 = 2 + Z$ nên $Z = 0$. Hạt có $A = 1$, $Z = 0$ là neutron $^{1}_{0}\mathrm{n}$.`,
        },
        {
          text: r`Đây là phản ứng thu năng lượng, vì phải nung nhiên liệu đến nhiệt độ rất cao thì phản ứng mới xảy ra.`,
          answer: false,
          explain: r`Tổng khối lượng các hạt trước phản ứng lớn hơn tổng khối lượng các hạt sau phản ứng nên đây là phản ứng toả năng lượng. Nhiệt độ rất cao (hàng trăm triệu độ) chỉ để các hạt nhân có đủ động năng thắng lực đẩy tĩnh điện và đến đủ gần nhau, không có nghĩa là phản ứng thu năng lượng.`,
        },
        {
          text: r`Mỗi phản ứng trên toả ra năng lượng khoảng $17{,}6\ \mathrm{MeV}$.`,
          answer: true,
          steps: [
            r`Khối lượng trước phản ứng: $2{,}01355 + 3{,}01550 = 5{,}02905\ \mathrm{amu}$.`,
            r`Khối lượng sau phản ứng: $4{,}00151 + 1{,}00866 = 5{,}01017\ \mathrm{amu}$.`,
            r`Khối lượng giảm: $\Delta m = 5{,}02905 - 5{,}01017 = 0{,}01888\ \mathrm{amu}$.`,
            r`Năng lượng toả ra: $E = \Delta m \cdot c^2 = 0{,}01888 \cdot 931{,}5 \approx 17{,}6\ \mathrm{MeV}$. Ý này đúng.`,
          ],
        },
        {
          text: r`Với cùng một khối lượng nhiên liệu, năng lượng toả ra khi nhiệt hạch hết hỗn hợp deuterium – tritium (số hạt hai loại bằng nhau) lớn gấp khoảng $4$ lần năng lượng toả ra khi phân hạch hết $^{235}_{92}\mathrm{U}$.`,
          answer: true,
          steps: [
            r`Cùng khối lượng nhiên liệu nghĩa là cùng tổng số nucleon, nên ta so sánh năng lượng toả ra tính trên một nucleon.`,
            r`Nhiệt hạch: mỗi phản ứng dùng $2 + 3 = 5$ nucleon, toả $17{,}6\ \mathrm{MeV}$, tức là $\dfrac{17{,}6}{5} \approx 3{,}52\ \mathrm{MeV}$ mỗi nucleon.`,
            r`Phân hạch: mỗi phản ứng dùng $235$ nucleon, toả $200\ \mathrm{MeV}$, tức là $\dfrac{200}{235} \approx 0{,}85\ \mathrm{MeV}$ mỗi nucleon.`,
            r`Tỉ số: $\dfrac{3{,}52}{0{,}85} \approx 4{,}1$.`,
            r`Nhiệt hạch toả năng lượng gấp khoảng $4$ lần phân hạch với cùng khối lượng nhiên liệu, dù mỗi phản ứng phân hạch toả nhiều năng lượng hơn. Ý này đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Không khí trong một xilanh đặt nằm ngang được đậy bằng pit-tông chuyển động không ma sát, nên áp suất khí luôn bằng $2{,}0 \cdot 10^5\ \mathrm{Pa}$. Truyền cho khí nhiệt lượng $840\ \mathrm{J}$ thì khí dãn nở, thể tích tăng từ $1{,}0$ lít lên $2{,}2$ lít. Độ biến thiên nội năng của khí là bao nhiêu $\mathrm{J}$?`,
      answer: "600",
      steps: [
        r`Độ tăng thể tích: $\Delta V = 2{,}2 - 1{,}0 = 1{,}2$ lít $= 1{,}2 \cdot 10^{-3}\ \mathrm{m^3}$.`,
        r`Công khí thực hiện khi dãn nở đẳng áp: $A' = p \Delta V = 2{,}0 \cdot 10^5 \cdot 1{,}2 \cdot 10^{-3} = 240\ \mathrm{J}$.`,
        r`Khí thực hiện công nên công khí nhận là $A = -240\ \mathrm{J}$; khí nhận nhiệt nên $Q = 840\ \mathrm{J}$.`,
        r`$\Delta U = A + Q = -240 + 840 = 600\ \mathrm{J}$.`,
        r`Đáp án: $600$.`,
      ],
    },
    {
      q: r`Một ấm điện có công suất $1\,600\ \mathrm{W}$ chứa $1{,}2\ \mathrm{kg}$ nước ở $25\ ^\circ\mathrm{C}$. Hiệu suất của ấm là $80\,\%$ (tức là $80\,\%$ điện năng tiêu thụ chuyển thành nhiệt lượng truyền cho nước). Do quên tắt ấm, nước sôi ở $100\ ^\circ\mathrm{C}$ rồi tiếp tục hoá hơi cho đến khi trong ấm chỉ còn $1{,}0\ \mathrm{kg}$ nước. Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, nhiệt hoá hơi riêng của nước ở $100\ ^\circ\mathrm{C}$ là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Bỏ qua lượng nước bay hơi trước khi sôi. Thời gian từ lúc bật ấm đến lúc đó là bao nhiêu phút (làm tròn đến hàng phần mười)?`,
      answer: "10,8",
      steps: [
        r`Nhiệt lượng làm $1{,}2\ \mathrm{kg}$ nước nóng từ $25\ ^\circ\mathrm{C}$ đến $100\ ^\circ\mathrm{C}$: $Q_1 = 1{,}2 \cdot 4\,200 \cdot 75 = 378\,000\ \mathrm{J}$.`,
        r`Khối lượng nước hoá hơi: $1{,}2 - 1{,}0 = 0{,}2\ \mathrm{kg}$. Nhiệt lượng hoá hơi: $Q_2 = 0{,}2 \cdot 2{,}26 \cdot 10^6 = 452\,000\ \mathrm{J}$.`,
        r`Nhiệt lượng nước cần nhận: $Q = Q_1 + Q_2 = 830\,000\ \mathrm{J}$.`,
        r`Điện năng ấm tiêu thụ: $W = \dfrac{Q}{0{,}80} = 1\,037\,500\ \mathrm{J}$.`,
        r`Thời gian: $\tau = \dfrac{W}{P} = \dfrac{1\,037\,500}{1\,600} \approx 648\ \mathrm{s} \approx 10{,}8$ phút.`,
        r`Đáp án: $10{,}8$.`,
      ],
    },
    {
      q: r`Một bình thép có thể tích $50$ lít chứa khí oxygen ở nhiệt độ $27\ ^\circ\mathrm{C}$ và áp suất $2{,}0 \cdot 10^5\ \mathrm{Pa}$. Người ta nạp thêm oxygen vào bình cho đến khi áp suất trong bình là $1{,}0 \cdot 10^6\ \mathrm{Pa}$; lúc đó nhiệt độ khí trong bình là $47\ ^\circ\mathrm{C}$. Coi oxygen là khí lí tưởng có khối lượng mol $32\ \mathrm{g/mol}$, thể tích bình không đổi. Lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$ và $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Khối lượng oxygen đã nạp thêm vào bình là bao nhiêu gam (làm tròn đến hàng đơn vị)?`,
      answer: "473",
      steps: [
        r`Từ $pV = \dfrac{m}{M}RT$ suy ra khối lượng khí trong bình: $m = \dfrac{pVM}{RT}$, với $V = 50$ lít $= 0{,}050\ \mathrm{m^3}$.`,
        r`Lúc đầu ($T_1 = 300\ \mathrm{K}$): $m_1 = \dfrac{2{,}0 \cdot 10^5 \cdot 0{,}050 \cdot 32}{8{,}31 \cdot 300} \approx 128{,}4\ \mathrm{g}$.`,
        r`Lúc sau ($T_2 = 320\ \mathrm{K}$): $m_2 = \dfrac{1{,}0 \cdot 10^6 \cdot 0{,}050 \cdot 32}{8{,}31 \cdot 320} \approx 601{,}7\ \mathrm{g}$.`,
        r`Khối lượng nạp thêm: $\Delta m = m_2 - m_1 \approx 601{,}7 - 128{,}4 = 473{,}3\ \mathrm{g}$.`,
        r`Đáp án: $473$.`,
      ],
    },
    {
      q: r`Hai bình A và B nối với nhau bằng một ống nhỏ có khoá, thể tích ống không đáng kể. Lúc đầu khoá đóng, cả hai bình ở $27\ ^\circ\mathrm{C}$: bình A có thể tích $3{,}0$ lít chứa khí ở áp suất $2{,}0 \cdot 10^5\ \mathrm{Pa}$, bình B có thể tích $5{,}0$ lít chứa cùng loại khí ở áp suất $4{,}0 \cdot 10^5\ \mathrm{Pa}$. Mở khoá, sau đó giữ bình A ở $27\ ^\circ\mathrm{C}$ và nung bình B đến $127\ ^\circ\mathrm{C}$. Coi khí là khí lí tưởng, thể tích các bình không đổi, lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Khi đã ổn định, áp suất khí trong hai bình là $x \cdot 10^5\ \mathrm{Pa}$. Tìm $x$ (làm tròn đến hàng phần trăm).`,
      answer: "3,85",
      steps: [
        r`Số mol khí trong một bình: $n = \dfrac{pV}{RT}$. Khi mở khoá, khí chuyển qua lại giữa hai bình nhưng tổng số mol không đổi.`,
        r`Trước khi mở khoá (cả hai bình ở $300\ \mathrm{K}$): $n \cdot R = \dfrac{2{,}0 \cdot 3{,}0}{300} + \dfrac{4{,}0 \cdot 5{,}0}{300} = \dfrac{26}{300}$ (áp suất tính theo $10^5\ \mathrm{Pa}$, thể tích theo lít).`,
        r`Khi ổn định, hai bình thông nhau nên có cùng áp suất $p$, nhưng nhiệt độ khác nhau: $T_\mathrm{A} = 300\ \mathrm{K}$, $T_\mathrm{B} = 400\ \mathrm{K}$.`,
        r`Lúc này: $n \cdot R = p\left(\dfrac{3{,}0}{300} + \dfrac{5{,}0}{400}\right) = 0{,}0225\,p$.`,
        r`Cho hai biểu thức bằng nhau: $0{,}0225\,p = \dfrac{26}{300}$, suy ra $p \approx 3{,}85$ (đơn vị $10^5\ \mathrm{Pa}$).`,
        r`Đáp án: $3{,}85$.`,
      ],
    },
    {
      q: r`Để đo cảm ứng từ trong khe của một nam châm chữ U, người ta đặt nam châm lên cân điện tử, rồi giữ cố định một đoạn dây dẫn thẳng nằm ngang trong khe, vuông góc với các đường sức từ. Phần dây nằm trong từ trường dài $5{,}0\ \mathrm{cm}$. Cho dòng điện cường độ $I$ chạy qua dây; từ độ thay đổi số chỉ của cân, tính được độ lớn lực từ $F$ tác dụng lên dây. Đồ thị của $F$ theo $I$ như hình bên. Coi từ trường trong khe là đều. Cảm ứng từ trong khe nam châm là bao nhiêu $\mathrm{mT}$?`,
      figure: r`<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" font-size="12"><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M45 175H312M45 175V22"/><path d="M305 171l7 4-7 4M41 29l4-8 4 8"/><path d="M95 175v4M145 175v4M195 175v4M245 175v4M295 175v4"/><path d="M41 148h4M41 121h4M41 94h4M41 67h4M41 40h4"/><path d="M45 175L295 40" stroke-width="2"/><path d="M245 175V67H45" stroke-width="1" stroke-dasharray="4 3"/></g><g fill="currentColor"><circle cx="95" cy="148" r="3"/><circle cx="145" cy="121" r="3"/><circle cx="195" cy="94" r="3"/><circle cx="245" cy="67" r="3"/><circle cx="295" cy="40" r="3"/><g text-anchor="middle"><text x="45" y="192">0</text><text x="95" y="192">1</text><text x="145" y="192">2</text><text x="195" y="192">3</text><text x="245" y="192">4</text><text x="295" y="192">5</text></g><g text-anchor="end"><text x="37" y="152">3</text><text x="37" y="125">6</text><text x="37" y="98">9</text><text x="37" y="71">12</text><text x="37" y="44">15</text></g><text x="54" y="18">F (mN)</text><text x="312" y="207" text-anchor="end">I (A)</text></g></svg>`,
      answer: "60",
      steps: [
        r`Dây vuông góc với đường sức từ nên $F = BIL$. Đồ thị $F$ theo $I$ là đường thẳng qua gốc toạ độ, đúng với công thức này.`,
        r`Đọc một điểm trên đồ thị: khi $I = 4\ \mathrm{A}$ thì $F = 12\ \mathrm{mN} = 0{,}012\ \mathrm{N}$.`,
        r`Đổi $L = 5{,}0\ \mathrm{cm} = 0{,}050\ \mathrm{m}$.`,
        r`$B = \dfrac{F}{IL} = \dfrac{0{,}012}{4 \cdot 0{,}050} = 0{,}060\ \mathrm{T} = 60\ \mathrm{mT}$.`,
        r`Đáp án: $60$.`,
      ],
    },
    {
      q: r`Một máy xạ trị dùng nguồn phóng xạ $^{60}_{27}\mathrm{Co}$ có chu kì bán rã $5{,}27$ năm. Vào ngày lắp đặt, nguồn phải có độ phóng xạ $2{,}0 \cdot 10^{14}\ \mathrm{Bq}$. Nguồn được chế tạo trước ngày lắp đặt đúng $2{,}0$ năm. Lấy $1$ năm $= 365$ ngày, khối lượng mol của $^{60}_{27}\mathrm{Co}$ là $60\ \mathrm{g/mol}$, $N_\mathrm{A} = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$, $\ln 2 \approx 0{,}693$. Lúc vừa chế tạo, nguồn phải chứa bao nhiêu gam $^{60}_{27}\mathrm{Co}$ (làm tròn đến hàng phần mười)?`,
      answer: "6,2",
      steps: [
        r`Đổi chu kì bán rã ra giây: $T = 5{,}27 \cdot 365 \cdot 86\,400 \approx 1{,}662 \cdot 10^8\ \mathrm{s}$.`,
        r`Hằng số phóng xạ: $\lambda = \dfrac{\ln 2}{T} = \dfrac{0{,}693}{1{,}662 \cdot 10^8} \approx 4{,}17 \cdot 10^{-9}\ \mathrm{s^{-1}}$.`,
        r`Số hạt nhân vào ngày lắp đặt, từ $H = \lambda N$: $N = \dfrac{H}{\lambda} = \dfrac{2{,}0 \cdot 10^{14}}{4{,}17 \cdot 10^{-9}} \approx 4{,}80 \cdot 10^{22}$ hạt.`,
        r`Khối lượng $^{60}_{27}\mathrm{Co}$ vào ngày lắp đặt: $m = \dfrac{N}{N_\mathrm{A}} \cdot 60 = \dfrac{4{,}80 \cdot 10^{22}}{6{,}02 \cdot 10^{23}} \cdot 60 \approx 4{,}78\ \mathrm{g}$.`,
        r`Trong $2{,}0$ năm trước đó, khối lượng chất phóng xạ giảm theo $m = m_0 \cdot 2^{-t/T}$, nên $m_0 = m \cdot 2^{t/T} = 4{,}78 \cdot 2^{2{,}0/5{,}27}$.`,
        r`$2^{2{,}0/5{,}27} \approx 1{,}30$ nên $m_0 \approx 4{,}78 \cdot 1{,}30 \approx 6{,}2\ \mathrm{g}$.`,
        r`Đáp án: $6{,}2$.`,
      ],
    },
  ],
};

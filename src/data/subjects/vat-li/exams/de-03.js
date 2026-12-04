// Đề luyện thi tốt nghiệp THPT môn Vật lí, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Nội năng của một vật là`,
      options: [
        r`tổng động năng và thế năng của vật khi vật chuyển động.`,
        r`tổng động năng của các phân tử cấu tạo nên vật.`,
        r`tổng động năng và thế năng của các phân tử cấu tạo nên vật.`,
        r`nhiệt lượng mà vật nhận được trong quá trình truyền nhiệt.`,
      ],
      answer: 2,
      explain: r`Nội năng gồm cả động năng (do chuyển động nhiệt) và thế năng tương tác của các phân tử cấu tạo nên vật. Chỉ kể động năng phân tử là thiếu. Động năng và thế năng của cả vật là cơ năng. Nhiệt lượng chỉ là phần nội năng trao đổi khi truyền nhiệt, không phải nội năng.`,
    },
    {
      q: r`Nhiệt độ của một miếng kim loại tăng từ $25\,^\circ\mathrm{C}$ lên $80\,^\circ\mathrm{C}$. Tính theo thang nhiệt độ Kelvin, nhiệt độ của miếng kim loại đã tăng thêm`,
      options: [r`$55\ \mathrm{K}$.`, r`$328\ \mathrm{K}$.`, r`$353\ \mathrm{K}$.`, r`$298\ \mathrm{K}$.`],
      answer: 0,
      explain: r`Một độ chia trên thang Kelvin bằng một độ chia trên thang Celsius, nên độ tăng nhiệt độ là $\Delta T = \Delta t = 80 - 25 = 55\ \mathrm{K}$. Số $328\ \mathrm{K}$ là do cộng nhầm $273$ vào độ tăng; $298\ \mathrm{K}$ và $353\ \mathrm{K}$ là nhiệt độ lúc đầu và lúc sau, không phải độ tăng.`,
    },
    {
      q: r`Khối khí trong một xilanh nhận nhiệt lượng $250\ \mathrm{J}$ và giãn nở, thực hiện công $90\ \mathrm{J}$ lên pit-tông. Độ biến thiên nội năng của khối khí là`,
      options: [r`$340\ \mathrm{J}$.`, r`$-160\ \mathrm{J}$.`, r`$-340\ \mathrm{J}$.`, r`$160\ \mathrm{J}$.`],
      answer: 3,
      steps: [
        r`Định luật 1 của nhiệt động lực học: $\Delta U = A + Q$.`,
        r`Khí nhận nhiệt nên $Q = +250\ \mathrm{J}$.`,
        r`Khí thực hiện công nên $A = -90\ \mathrm{J}$.`,
        r`$\Delta U = -90 + 250 = 160\ \mathrm{J}$. Nội năng của khí tăng $160\ \mathrm{J}$.`,
      ],
    },
    {
      q: r`Một dây đun có công suất không đổi $500\ \mathrm{W}$ làm nóng $0{,}40\ \mathrm{kg}$ một chất lỏng. Đồ thị bên cho biết nhiệt độ của chất lỏng theo thời gian đun. Coi toàn bộ nhiệt lượng dây đun toả ra đều truyền cho chất lỏng. Nhiệt dung riêng của chất lỏng này là`,
      figure: r`<svg viewBox="0 0 320 205" font-size="12"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 170H300M50 170V20"/><path d="M294 166l6 4-6 4M46 26l4-6 4 6"/><path d="M98 170v4M146 170v4M194 170v4M242 170v4M46 142h4M46 114h4M46 86h4M46 58h4"/><path d="M50 142L242 58" stroke-width="2"/><path d="M242 58V170M50 58H242" stroke-dasharray="4 3" stroke-width="1"/></g><g fill="currentColor"><circle cx="50" cy="142" r="3"/><circle cx="242" cy="58" r="3"/><g text-anchor="middle"><text x="50" y="188">0</text><text x="98" y="188">30</text><text x="146" y="188">60</text><text x="194" y="188">90</text><text x="242" y="188">120</text></g><g text-anchor="end"><text x="42" y="146">20</text><text x="42" y="118">40</text><text x="42" y="90">60</text><text x="42" y="62">80</text></g><text x="58" y="18">T (°C)</text><text x="272" y="200">t (s)</text></g></svg>`,
      options: [
        r`$1\,875\ \mathrm{J/(kg \cdot K)}$.`,
        r`$2\,500\ \mathrm{J/(kg \cdot K)}$.`,
        r`$1\,000\ \mathrm{J/(kg \cdot K)}$.`,
        r`$7\,500\ \mathrm{J/(kg \cdot K)}$.`,
      ],
      answer: 1,
      steps: [
        r`Đọc đồ thị: trong $120\ \mathrm{s}$, nhiệt độ tăng từ $20\,^\circ\mathrm{C}$ lên $80\,^\circ\mathrm{C}$, tức là $\Delta T = 60\ \mathrm{K}$.`,
        r`Nhiệt lượng dây đun toả ra: $Q = \mathscr{P}t = 500 \cdot 120 = 60\,000\ \mathrm{J}$.`,
        r`Chất lỏng nhận hết nhiệt lượng này: $Q = mc\Delta T$.`,
        r`$c = \dfrac{Q}{m\Delta T} = \dfrac{60\,000}{0{,}40 \cdot 60} = 2\,500\ \mathrm{J/(kg \cdot K)}$.`,
        r`Lưu ý: phải dùng độ tăng nhiệt độ $60\ \mathrm{K}$. Dùng nhầm nhiệt độ cuối $80$ sẽ ra $1\,875$; dùng nhầm nhiệt độ đầu $20$ sẽ ra $7\,500$.`,
      ],
    },
    {
      q: r`Một khối nước đá ở $0\,^\circ\mathrm{C}$ nhận nhiệt từ không khí và đang tan dần ở áp suất khí quyển. Trong lúc nước đá đang tan, hỗn hợp nước đá và nước có`,
      options: [
        r`nhiệt độ không đổi, nội năng tăng.`,
        r`nhiệt độ tăng dần, nội năng tăng.`,
        r`nhiệt độ không đổi, nội năng không đổi.`,
        r`nhiệt độ không đổi, nội năng giảm.`,
      ],
      answer: 0,
      explain: r`Chất rắn kết tinh nóng chảy ở một nhiệt độ xác định, nên nhiệt độ vẫn là $0\,^\circ\mathrm{C}$ cho đến khi tan hết. Hỗn hợp vẫn nhận nhiệt lượng nên nội năng tăng: phần năng lượng này làm tăng thế năng tương tác của các phân tử (phá vỡ mạng tinh thể), không làm tăng động năng của chúng.`,
    },
    {
      q: r`Theo mô hình động học phân tử chất khí, chất khí gây áp suất lên thành bình là do`,
      options: [
        r`trọng lượng của các phân tử khí đè lên thành bình.`,
        r`các phân tử khí hút các phân tử của thành bình.`,
        r`các phân tử khí đẩy nhau rất mạnh khi ở xa nhau.`,
        r`các phân tử khí chuyển động hỗn loạn va chạm vào thành bình.`,
      ],
      answer: 3,
      explain: r`Các phân tử khí chuyển động hỗn loạn không ngừng. Mỗi lần va chạm vào thành bình, phân tử tác dụng một lực lên thành bình; rất nhiều va chạm tạo ra áp suất. Áp suất này có ở mọi phía của bình (cả mặt trên), nên không phải do trọng lượng. Với khí lí tưởng, các phân tử chỉ tương tác khi va chạm, nên không phải do lực hút hay lực đẩy từ xa.`,
    },
    {
      q: r`Một lượng khí lí tưởng xác định biến đổi từ trạng thái (1) sang trạng thái (2). Đồ thị bên biểu diễn áp suất $p$ của khí theo thể tích $V$. Ở trạng thái (1), nhiệt độ của khí là $300\ \mathrm{K}$. Nhiệt độ của khí ở trạng thái (2) là`,
      figure: r`<svg viewBox="0 0 320 205" font-size="12"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 170H300M50 170V20"/><path d="M294 166l6 4-6 4M46 26l4-6 4 6"/><path d="M105 170v4M160 170v4M215 170v4M270 170v4M46 125h4M46 80h4M46 35h4"/><path d="M215 80L270 35" stroke-width="2"/><path d="M238 55l8-1-2 8" stroke-width="1.5"/><path d="M215 80V170M50 80H215M270 35V170M50 35H270" stroke-dasharray="4 3" stroke-width="1"/></g><g fill="currentColor"><circle cx="215" cy="80" r="3"/><circle cx="270" cy="35" r="3"/><g text-anchor="middle"><text x="50" y="188">0</text><text x="105" y="188">1</text><text x="160" y="188">2</text><text x="215" y="188">3</text><text x="270" y="188">4</text></g><g text-anchor="end"><text x="42" y="129">1</text><text x="42" y="84">2</text><text x="42" y="39">3</text></g><text x="222" y="96">(1)</text><text x="278" y="32">(2)</text><text x="58" y="18">p (10⁵ Pa)</text><text x="300" y="202" text-anchor="end">V (lít)</text></g></svg>`,
      options: [r`$400\ \mathrm{K}$.`, r`$600\ \mathrm{K}$.`, r`$450\ \mathrm{K}$.`, r`$150\ \mathrm{K}$.`],
      answer: 1,
      steps: [
        r`Đọc đồ thị: trạng thái (1) có $p_1 = 2 \cdot 10^5\ \mathrm{Pa}$, $V_1 = 3$ lít; trạng thái (2) có $p_2 = 3 \cdot 10^5\ \mathrm{Pa}$, $V_2 = 4$ lít.`,
        r`Cả áp suất, thể tích và nhiệt độ đều thay đổi nên dùng phương trình trạng thái của một lượng khí xác định: $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$.`,
        r`$T_2 = T_1 \cdot \dfrac{p_2V_2}{p_1V_1} = 300 \cdot \dfrac{3 \cdot 4}{2 \cdot 3}$. Áp suất cùng đơn vị, thể tích cùng đơn vị nên không cần đổi.`,
        r`$T_2 = 600\ \mathrm{K}$. (Chỉ xét áp suất tăng sẽ ra $450\ \mathrm{K}$; chỉ xét thể tích tăng sẽ ra $400\ \mathrm{K}$; lấy ngược tỉ số sẽ ra $150\ \mathrm{K}$.)`,
      ],
    },
    {
      q: r`Một xilanh chứa $60\ \mathrm{cm^3}$ khí lí tưởng ở áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$. Đẩy pit-tông thật chậm để nén khí đến thể tích $24\ \mathrm{cm^3}$, nhiệt độ khí không đổi. Áp suất của khí sau khi nén là`,
      options: [
        r`$0{,}4 \cdot 10^5\ \mathrm{Pa}$.`,
        r`$1{,}6 \cdot 10^5\ \mathrm{Pa}$.`,
        r`$2{,}5 \cdot 10^5\ \mathrm{Pa}$.`,
        r`$3{,}6 \cdot 10^5\ \mathrm{Pa}$.`,
      ],
      answer: 2,
      steps: [
        r`Nhiệt độ không đổi nên dùng định luật Boyle: $p_1V_1 = p_2V_2$.`,
        r`$p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1{,}0 \cdot 10^5 \cdot 60}{24}$. Hai thể tích cùng đơn vị $\mathrm{cm^3}$ nên không cần đổi.`,
        r`$p_2 = 2{,}5 \cdot 10^5\ \mathrm{Pa}$. (Thể tích giảm thì áp suất phải tăng, nên $0{,}4 \cdot 10^5\ \mathrm{Pa}$ là do lấy ngược tỉ số.)`,
      ],
    },
    {
      q: r`Một lượng khí lí tưởng được làm nóng từ $27\,^\circ\mathrm{C}$ lên $327\,^\circ\mathrm{C}$. Động năng tịnh tiến trung bình của mỗi phân tử khí tăng lên`,
      options: [r`$2$ lần.`, r`$\sqrt{2}$ lần.`, r`$4$ lần.`, r`khoảng $12$ lần.`],
      answer: 0,
      steps: [
        r`Động năng tịnh tiến trung bình của phân tử khí: $E_\mathrm{d} = \dfrac{3}{2}kT$, tỉ lệ thuận với nhiệt độ tuyệt đối $T$.`,
        r`Đổi sang Kelvin: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 327 + 273 = 600\ \mathrm{K}$.`,
        r`$\dfrac{E_{\mathrm{d}2}}{E_{\mathrm{d}1}} = \dfrac{T_2}{T_1} = \dfrac{600}{300} = 2$.`,
        r`Động năng tăng $2$ lần. (Lấy $\dfrac{327}{27} \approx 12$ là sai vì chưa đổi sang Kelvin; $\sqrt{2}$ lần là mức tăng của tốc độ, không phải của động năng.)`,
      ],
    },
    {
      q: r`Một đoạn dây dẫn thẳng có dòng điện chạy qua được đặt trong từ trường đều. Lực từ tác dụng lên đoạn dây bằng $0$ khi đoạn dây`,
      options: [
        r`vuông góc với các đường sức từ.`,
        r`hợp với các đường sức từ góc $45^\circ$.`,
        r`song song với các đường sức từ.`,
        r`hợp với các đường sức từ góc $30^\circ$.`,
      ],
      answer: 2,
      explain: r`Lực từ có độ lớn $F = BIL\sin\alpha$, với $\alpha$ là góc giữa đoạn dây (chiều dòng điện) và đường sức từ. Khi đoạn dây song song với đường sức thì $\alpha = 0^\circ$ hoặc $180^\circ$, $\sin\alpha = 0$ nên $F = 0$. Khi vuông góc ($\alpha = 90^\circ$) lực từ lại lớn nhất; với $30^\circ$ và $45^\circ$ lực từ khác $0$.`,
    },
    {
      q: r`Một khung dây phẳng có diện tích $20\ \mathrm{cm^2}$ đặt trong từ trường đều có cảm ứng từ $0{,}30\ \mathrm{T}$. Vectơ pháp tuyến của mặt phẳng khung hợp với vectơ cảm ứng từ góc $60^\circ$. Từ thông qua khung dây có độ lớn là`,
      options: [
        r`$5{,}2 \cdot 10^{-4}\ \mathrm{Wb}$.`,
        r`$6{,}0 \cdot 10^{-4}\ \mathrm{Wb}$.`,
        r`$3{,}0\ \mathrm{Wb}$.`,
        r`$3{,}0 \cdot 10^{-4}\ \mathrm{Wb}$.`,
      ],
      answer: 3,
      steps: [
        r`Từ thông: $\Phi = BS\cos\alpha$, với $\alpha$ là góc giữa vectơ pháp tuyến và vectơ cảm ứng từ.`,
        r`Đổi đơn vị: $S = 20\ \mathrm{cm^2} = 20 \cdot 10^{-4}\ \mathrm{m^2} = 2{,}0 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`$\Phi = 0{,}30 \cdot 2{,}0 \cdot 10^{-3} \cdot \cos 60^\circ = 0{,}30 \cdot 2{,}0 \cdot 10^{-3} \cdot 0{,}5$.`,
        r`$\Phi = 3{,}0 \cdot 10^{-4}\ \mathrm{Wb}$. (Dùng $\sin 60^\circ$ sẽ ra $5{,}2 \cdot 10^{-4}$; quên $\cos\alpha$ sẽ ra $6{,}0 \cdot 10^{-4}$; quên đổi $\mathrm{cm^2}$ sẽ ra $3{,}0$.)`,
      ],
    },
    {
      q: r`Phát biểu nào sau đây về sóng điện từ là đúng?`,
      options: [
        r`Sóng điện từ là sóng dọc, truyền được trong chân không.`,
        r`Tại mỗi điểm, vectơ cường độ điện trường và vectơ cảm ứng từ vuông góc với nhau và cùng vuông góc với phương truyền sóng.`,
        r`Sóng điện từ là sóng ngang, không truyền được trong chân không.`,
        r`Tại mỗi điểm, điện trường và từ trường của sóng dao động lệch pha nhau $\dfrac{\pi}{2}$.`,
      ],
      answer: 1,
      explain: r`Sóng điện từ là sóng ngang: tại mỗi điểm, $\vec{E}$ và $\vec{B}$ vuông góc với nhau và cùng vuông góc với phương truyền sóng. Sóng điện từ truyền được trong chân không (ánh sáng Mặt Trời đến được Trái Đất). Tại một điểm, điện trường và từ trường dao động cùng pha, không lệch pha $\dfrac{\pi}{2}$.`,
    },
    {
      q: r`Dòng điện xoay chiều chạy qua một điện trở có cường độ $i = 4\cos(100\pi t)\ \mathrm{(A)}$, với $t$ tính bằng giây. Cường độ hiệu dụng và tần số của dòng điện này lần lượt là`,
      options: [
        r`$2\sqrt{2}\ \mathrm{A}$ và $50\ \mathrm{Hz}$.`,
        r`$4\ \mathrm{A}$ và $50\ \mathrm{Hz}$.`,
        r`$2\sqrt{2}\ \mathrm{A}$ và $100\ \mathrm{Hz}$.`,
        r`$4\sqrt{2}\ \mathrm{A}$ và $100\ \mathrm{Hz}$.`,
      ],
      answer: 0,
      steps: [
        r`So với $i = I_0\cos(\omega t)$: cường độ cực đại $I_0 = 4\ \mathrm{A}$, tần số góc $\omega = 100\pi\ \mathrm{rad/s}$.`,
        r`Cường độ hiệu dụng: $I = \dfrac{I_0}{\sqrt{2}} = \dfrac{4}{\sqrt{2}} = 2\sqrt{2}\ \mathrm{A} \approx 2{,}83\ \mathrm{A}$.`,
        r`Tần số: $f = \dfrac{\omega}{2\pi} = \dfrac{100\pi}{2\pi} = 50\ \mathrm{Hz}$.`,
        r`Vậy $I = 2\sqrt{2}\ \mathrm{A}$ và $f = 50\ \mathrm{Hz}$. ($4\ \mathrm{A}$ là giá trị cực đại; $100$ là hệ số của $\pi t$, chưa chia cho $2$.)`,
      ],
    },
    {
      q: r`Một cuộn dây có $200$ vòng. Từ thông qua mỗi vòng dây giảm đều từ $6{,}0\ \mathrm{mWb}$ xuống $2{,}0\ \mathrm{mWb}$ trong $0{,}050\ \mathrm{s}$. Suất điện động cảm ứng trong cuộn dây có độ lớn là`,
      options: [r`$0{,}08\ \mathrm{V}$.`, r`$8\ \mathrm{V}$.`, r`$24\ \mathrm{V}$.`, r`$16\ \mathrm{V}$.`],
      answer: 3,
      steps: [
        r`Định luật Faraday cho cuộn dây $N$ vòng: $|e| = N\left|\dfrac{\Delta\Phi}{\Delta t}\right|$.`,
        r`Độ biến thiên từ thông qua mỗi vòng: $|\Delta\Phi| = 6{,}0 - 2{,}0 = 4{,}0\ \mathrm{mWb} = 4{,}0 \cdot 10^{-3}\ \mathrm{Wb}$.`,
        r`$|e| = 200 \cdot \dfrac{4{,}0 \cdot 10^{-3}}{0{,}050}$.`,
        r`$|e| = 16\ \mathrm{V}$. (Quên nhân số vòng sẽ ra $0{,}08\ \mathrm{V}$; dùng $2{,}0$ hoặc $6{,}0\ \mathrm{mWb}$ thay cho độ biến thiên sẽ ra $8\ \mathrm{V}$ hoặc $24\ \mathrm{V}$.)`,
      ],
    },
    {
      q: r`Hạt nhân cobalt $^{60}_{27}\mathrm{Co}$ có`,
      options: [
        r`$27$ proton và $60$ neutron.`,
        r`$27$ proton và $33$ neutron.`,
        r`$33$ proton và $27$ neutron.`,
        r`$60$ proton và $27$ neutron.`,
      ],
      answer: 1,
      explain: r`Trong kí hiệu $^{A}_{Z}\mathrm{X}$, số ở dưới $Z = 27$ là số proton, số ở trên $A = 60$ là số nucleon (proton và neutron). Số neutron là $N = A - Z = 60 - 27 = 33$. Số $60$ là tổng số nucleon, không phải số neutron hay số proton.`,
    },
    {
      q: r`Hạt nhân carbon $^{14}_{6}\mathrm{C}$ phóng xạ theo phương trình $^{14}_{6}\mathrm{C} \to {}^{14}_{7}\mathrm{N} + \mathrm{X}$ (bỏ qua hạt có khối lượng không đáng kể và không mang điện đi kèm). Hạt $\mathrm{X}$ là`,
      options: [r`positron.`, r`hạt nhân helium.`, r`electron.`, r`neutron.`],
      answer: 2,
      steps: [
        r`Bảo toàn số khối: $14 = 14 + A_\mathrm{X} \Rightarrow A_\mathrm{X} = 0$.`,
        r`Bảo toàn điện tích: $6 = 7 + Z_\mathrm{X} \Rightarrow Z_\mathrm{X} = -1$.`,
        r`Hạt có $A = 0$, $Z = -1$ là electron $^{0}_{-1}\mathrm{e}$. Đây là phóng xạ $\beta^-$.`,
        r`Positron có $Z = +1$, hạt nhân helium có $A = 4$, neutron có $A = 1$ nên đều không thoả mãn.`,
      ],
    },
    {
      q: r`Hạt nhân helium $^{4}_{2}\mathrm{He}$ có độ hụt khối $0{,}0304\ \mathrm{amu}$. Lấy $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Năng lượng liên kết riêng của hạt nhân này xấp xỉ bằng`,
      options: [
        r`$7{,}08\ \mathrm{MeV/nucleon}$.`,
        r`$28{,}3\ \mathrm{MeV/nucleon}$.`,
        r`$14{,}2\ \mathrm{MeV/nucleon}$.`,
        r`$4{,}72\ \mathrm{MeV/nucleon}$.`,
      ],
      answer: 0,
      steps: [
        r`Năng lượng liên kết: $W_\mathrm{lk} = \Delta m \cdot c^2 = 0{,}0304 \cdot 931{,}5 \approx 28{,}3\ \mathrm{MeV}$.`,
        r`Hạt nhân $^{4}_{2}\mathrm{He}$ có $A = 4$ nucleon.`,
        r`Năng lượng liên kết riêng: $\dfrac{W_\mathrm{lk}}{A} = \dfrac{28{,}3}{4} \approx 7{,}08\ \mathrm{MeV/nucleon}$.`,
        r`Lưu ý: $28{,}3\ \mathrm{MeV}$ là năng lượng liên kết, chưa chia cho số nucleon. Chia cho $Z = 2$ (ra $14{,}2$) là sai, phải chia cho $A = 4$.`,
      ],
    },
    {
      q: r`Đồng vị phóng xạ iodine $^{131}_{53}\mathrm{I}$ dùng trong y học có chu kì bán rã khoảng $8$ ngày. Sau $24$ ngày, số hạt nhân $^{131}_{53}\mathrm{I}$ còn lại trong một mẫu bằng bao nhiêu phần trăm số hạt nhân ban đầu?`,
      options: [r`$33{,}3\%$.`, r`$87{,}5\%$.`, r`$12{,}5\%$.`, r`$25\%$.`],
      answer: 2,
      steps: [
        r`Số chu kì bán rã đã trôi qua: $\dfrac{t}{T} = \dfrac{24}{8} = 3$.`,
        r`Số hạt nhân còn lại: $N = N_0 \cdot 2^{-t/T} = N_0 \cdot 2^{-3} = \dfrac{N_0}{8}$.`,
        r`$\dfrac{N}{N_0} = \dfrac{1}{8} = 12{,}5\%$.`,
        r`Lưu ý: $87{,}5\%$ là phần đã phân rã. Sau mỗi chu kì số hạt giảm một nửa (không phải giảm đều), nên không lấy $\dfrac{1}{3}$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Để đo nhiệt hoá hơi riêng của nước, một nhóm học sinh đặt bình nước lên cân điện tử, nhúng dây đun vào nước rồi cấp điện (hình bên). Oát kế cho biết công suất của dây đun luôn bằng $400\ \mathrm{W}$. Khi nước đã sôi đều ở $100\,^\circ\mathrm{C}$, các bạn bắt đầu bấm đồng hồ và ghi số chỉ của cân theo thời gian như bảng dưới đây.`,
      figure: r`<svg viewBox="0 0 320 200" font-size="12"><g stroke="currentColor" stroke-width="1.5" fill="none"><rect x="105" y="8" width="110" height="26"/><rect x="90" y="160" width="140" height="24"/><path d="M120 66V158H200V66" stroke-width="2"/><path d="M120 96H200" stroke-width="1"/><path d="M150 34V134h4v-14h4v14h4v-14h4v14h4V34"/><path d="M134 60q-5-5 0-10q5-5 0-10M186 60q-5-5 0-10q5-5 0-10"/><path d="M82 128H150M200 112h18M190 46h24" stroke-width="1"/></g><g fill="currentColor"><text x="160" y="26" text-anchor="middle">Nguồn điện, oát kế</text><text x="160" y="177" text-anchor="middle">Cân điện tử</text><text x="78" y="132" text-anchor="end">dây đun</text><text x="222" y="116">nước đang sôi</text><text x="218" y="50">hơi nước</text></g></svg>`,
      table: {
        head: [r`Thời gian (s)`, r`0`, r`60`, r`120`, r`180`, r`240`],
        rows: [[r`Số chỉ của cân (g)`, r`350,0`, r`339,8`, r`329,5`, r`319,2`, r`309,0`]],
      },
      statements: [
        {
          text: r`Trong lúc nước đang sôi, nhiệt lượng nước nhận được làm tăng động năng trung bình của các phân tử nước.`,
          answer: false,
          explain: r`Khi nước sôi, nhiệt độ của nước không đổi ($100\,^\circ\mathrm{C}$) nên động năng trung bình của các phân tử nước không đổi. Nhiệt lượng nhận được dùng để thắng lực liên kết giữa các phân tử, chuyển nước từ thể lỏng sang thể hơi.`,
        },
        {
          text: r`Trong $240\ \mathrm{s}$ kể từ lúc bấm đồng hồ, có $41{,}0\ \mathrm{g}$ nước đã hoá hơi.`,
          answer: true,
          explain: r`Số chỉ của cân giảm vì hơi nước bay ra khỏi bình. Khối lượng nước hoá hơi là $350{,}0 - 309{,}0 = 41{,}0\ \mathrm{g}$.`,
        },
        {
          text: r`Nếu coi toàn bộ nhiệt lượng dây đun toả ra đều dùng để hoá hơi nước thì nhiệt hoá hơi riêng của nước tính được từ thí nghiệm này xấp xỉ $2{,}34 \cdot 10^6\ \mathrm{J/kg}$.`,
          answer: true,
          steps: [
            r`Nhiệt lượng dây đun toả ra trong $240\ \mathrm{s}$: $Q = \mathscr{P}t = 400 \cdot 240 = 96\,000\ \mathrm{J}$.`,
            r`Khối lượng nước hoá hơi: $m = 41{,}0\ \mathrm{g} = 0{,}0410\ \mathrm{kg}$.`,
            r`Nhiệt hoá hơi riêng: $L = \dfrac{Q}{m} = \dfrac{96\,000}{0{,}0410}$.`,
            r`$L \approx 2{,}34 \cdot 10^6\ \mathrm{J/kg}$. Ý này đúng.`,
          ],
        },
        {
          text: r`Thực tế, mỗi giây bình nước toả ra môi trường $14\ \mathrm{J}$ nhiệt lượng. Khi tính đến phần hao phí này, nhiệt hoá hơi riêng của nước tính được xấp xỉ $2{,}43 \cdot 10^6\ \mathrm{J/kg}$.`,
          answer: false,
          steps: [
            r`Phần công suất thật sự dùng để hoá hơi nước: $400 - 14 = 386\ \mathrm{W}$ (phải trừ phần hao phí, không cộng).`,
            r`Nhiệt lượng dùng để hoá hơi trong $240\ \mathrm{s}$: $Q' = 386 \cdot 240 = 92\,640\ \mathrm{J}$.`,
            r`$L' = \dfrac{Q'}{m} = \dfrac{92\,640}{0{,}0410} \approx 2{,}26 \cdot 10^6\ \mathrm{J/kg}$.`,
            r`Kết quả đúng là khoảng $2{,}26 \cdot 10^6\ \mathrm{J/kg}$, nhỏ hơn giá trị tính khi bỏ qua hao phí. Ý này sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một lốp xe ô tô chứa không khí (coi là khí lí tưởng; các áp suất trong câu này đều là áp suất tuyệt đối), thể tích lốp luôn bằng $30$ lít. Buổi sáng, khí trong lốp ở trạng thái (1). Xe đỗ ngoài nắng nên đến trưa khí nóng lên, chuyển sang trạng thái (2). Lúc này người lái xe xả bớt khí ra ngoài cho đến khi áp suất trong lốp trở về giá trị ban đầu (trạng thái (3)); coi nhiệt độ của khí trong lốp không đổi khi xả. Đồ thị bên biểu diễn áp suất $p$ của khí trong lốp theo nhiệt độ tuyệt đối $T$ (hai trục không bắt đầu từ $0$). Lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$.`,
      figure: r`<svg viewBox="0 0 320 205" font-size="12"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 170H62l3-5 5 10 3-5H300M50 170V160l-5-3 10-5-5-3V20"/><path d="M294 166l6 4-6 4M46 26l4-6 4 6"/><path d="M130 170v4M250 170v4M46 110h4M46 62h4"/><path d="M130 110L250 62V110" stroke-width="2"/><path d="M186 82l10 1-6 8M246 90l4 8 4-8" stroke-width="1.5"/><path d="M130 110V170M50 110H250M250 110V170M50 62H250" stroke-dasharray="4 3" stroke-width="1"/></g><g fill="currentColor"><circle cx="130" cy="110" r="3"/><circle cx="250" cy="62" r="3"/><circle cx="250" cy="110" r="3"/><g text-anchor="middle"><text x="130" y="188">300</text><text x="250" y="188">330</text></g><g text-anchor="end"><text x="42" y="114">2,4</text><text x="42" y="66">p₂</text></g><text x="112" y="102">(1)</text><text x="256" y="56">(2)</text><text x="258" y="126">(3)</text><text x="58" y="18">p (10⁵ Pa)</text><text x="268" y="200">T (K)</text></g></svg>`,
      statements: [
        {
          text: r`Quá trình (1) → (2) là quá trình đẳng tích, trong đó áp suất của khí tỉ lệ thuận với nhiệt độ tuyệt đối.`,
          answer: true,
          explain: r`Từ (1) đến (2) lượng khí và thể tích lốp đều không đổi, nên đây là quá trình đẳng tích: $\dfrac{p}{T}$ không đổi, tức là $p$ tỉ lệ thuận với $T$.`,
        },
        {
          text: r`Áp suất của khí trong lốp ở trạng thái (2) là $p_2 = 2{,}64 \cdot 10^5\ \mathrm{Pa}$.`,
          answer: true,
          steps: [
            r`Đọc đồ thị: $p_1 = 2{,}4 \cdot 10^5\ \mathrm{Pa}$, $T_1 = 300\ \mathrm{K}$, $T_2 = 330\ \mathrm{K}$.`,
            r`Quá trình đẳng tích: $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$.`,
            r`$p_2 = p_1 \cdot \dfrac{T_2}{T_1} = 2{,}4 \cdot 10^5 \cdot \dfrac{330}{300}$.`,
            r`$p_2 = 2{,}64 \cdot 10^5\ \mathrm{Pa}$. Ý này đúng.`,
          ],
        },
        {
          text: r`Trong quá trình xả khí (2) → (3), động năng tịnh tiến trung bình của mỗi phân tử khí còn lại trong lốp giảm vì áp suất giảm.`,
          answer: false,
          explain: r`Động năng tịnh tiến trung bình của phân tử khí chỉ phụ thuộc nhiệt độ tuyệt đối: $E_\mathrm{d} = \dfrac{3}{2}kT$. Từ (2) đến (3) nhiệt độ không đổi ($330\ \mathrm{K}$) nên động năng này không đổi. Áp suất giảm là do số phân tử khí trong lốp giảm.`,
        },
        {
          text: r`Lượng khí đã thoát ra khỏi lốp khi xả xấp xỉ $0{,}26\ \mathrm{mol}$.`,
          answer: true,
          steps: [
            r`Đổi $V = 30$ lít $= 0{,}030\ \mathrm{m^3}$. Dùng phương trình trạng thái $pV = nRT$.`,
            r`Trước khi xả, số mol khí bằng số mol ở trạng thái (1): $n_1 = \dfrac{p_1V}{RT_1} = \dfrac{2{,}4 \cdot 10^5 \cdot 0{,}030}{8{,}31 \cdot 300} \approx 2{,}888\ \mathrm{mol}$.`,
            r`Sau khi xả (trạng thái (3): $p_3 = 2{,}4 \cdot 10^5\ \mathrm{Pa}$, $T_3 = 330\ \mathrm{K}$): $n_3 = \dfrac{p_3V}{RT_3} = \dfrac{2{,}4 \cdot 10^5 \cdot 0{,}030}{8{,}31 \cdot 330} \approx 2{,}626\ \mathrm{mol}$.`,
            r`Lượng khí thoát ra: $n_1 - n_3 \approx 2{,}888 - 2{,}626 \approx 0{,}26\ \mathrm{mol}$. Ý này đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một nhóm học sinh thả một thanh nam châm rơi thẳng đứng dọc theo trục của một cuộn dây có $500$ vòng. Hai đầu cuộn dây nối với một điện trở thành mạch kín, một cảm biến điện áp đo điện áp $u$ giữa hai đầu điện trở. Đồ thị bên cho biết $u$ theo thời gian $t$ khi nam châm rơi xuyên qua cuộn dây. Điện trở của cuộn dây rất nhỏ so với điện trở mắc vào, nên coi độ lớn của $u$ bằng độ lớn suất điện động cảm ứng trong cuộn dây.`,
      figure: r`<svg viewBox="0 0 320 210" font-size="12"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M40 100H305M40 190V12"/><path d="M299 96l6 4-6 4M36 18l4-6 4 6"/><path d="M36 52h4M36 172h4"/><path d="M40 100H95C120 100 128 52 140 52C152 52 160 80 170 100C178 116 188 172 200 172C206 172 206 100 216 100H290" stroke-width="2"/><path d="M40 52H140V100M170 100V186M40 172H200V100M140 100V186M200 172V186" stroke-dasharray="4 3" stroke-width="1"/></g><g fill="currentColor"><g text-anchor="middle"><text x="140" y="202">0,10</text><text x="170" y="202">0,13</text><text x="200" y="202">0,16</text></g><g text-anchor="end"><text x="34" y="56">0,60</text><text x="34" y="104">0</text><text x="34" y="176">−0,90</text></g><text x="48" y="16">u (V)</text><text x="280" y="92">t (s)</text></g></svg>`,
      statements: [
        {
          text: r`Điện áp $u$ xuất hiện là do từ thông qua cuộn dây biến thiên khi nam châm chuyển động (hiện tượng cảm ứng điện từ).`,
          answer: true,
          explain: r`Khi nam châm rơi lại gần rồi ra xa cuộn dây, từ thông qua cuộn dây thay đổi theo thời gian. Theo định luật Faraday, trong cuộn dây xuất hiện suất điện động cảm ứng. Mạch kín nên có dòng điện cảm ứng chạy qua điện trở, cảm biến đo được điện áp.`,
        },
        {
          text: r`Khi nam châm đang rơi lại gần cuộn dây, dòng điện cảm ứng trong cuộn dây tạo ra từ trường cùng chiều với từ trường của nam châm ở trong lòng cuộn dây, nên cuộn dây hút nam châm.`,
          answer: false,
          explain: r`Định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường của nó chống lại sự biến thiên từ thông đã sinh ra nó. Khi nam châm lại gần, từ thông qua cuộn dây tăng, nên từ trường của dòng điện cảm ứng ngược chiều với từ trường của nam châm ở trong lòng cuộn dây. Khi đó cuộn dây đẩy nam châm (cản nam châm lại gần), không hút.`,
        },
        {
          text: r`Tại $t = 0{,}13\ \mathrm{s}$, điện áp bằng $0$ vì ở thời điểm đó tốc độ biến thiên của từ thông qua cuộn dây bằng $0$: từ thông đang có độ lớn lớn nhất, vừa hết tăng và sắp giảm.`,
          answer: true,
          explain: r`Suất điện động cảm ứng tỉ lệ với tốc độ biến thiên của từ thông, không tỉ lệ với từ thông. Trên đồ thị, $u$ đổi dấu tại $t = 0{,}13\ \mathrm{s}$: trước đó độ lớn từ thông tăng (nam châm đi vào cuộn dây), sau đó giảm (nam châm đi ra). Đúng lúc đổi chiều biến thiên, từ thông có độ lớn lớn nhất và tốc độ biến thiên bằng $0$ nên $u = 0$.`,
        },
        {
          text: r`Trong cả quá trình nam châm rơi qua cuộn dây, tốc độ biến thiên của từ thông qua mỗi vòng dây có độ lớn lớn nhất là $1{,}2 \cdot 10^{-3}\ \mathrm{Wb/s}$.`,
          answer: false,
          steps: [
            r`Đọc đồ thị: hai đỉnh có độ lớn $0{,}60\ \mathrm{V}$ và $0{,}90\ \mathrm{V}$. Độ lớn lớn nhất của điện áp là $0{,}90\ \mathrm{V}$ (tại $t = 0{,}16\ \mathrm{s}$), khi đó từ thông biến thiên nhanh nhất.`,
            r`Định luật Faraday cho cuộn dây $N$ vòng: $|e| = N\left|\dfrac{\Delta\Phi}{\Delta t}\right|$, với $\Phi$ là từ thông qua mỗi vòng.`,
            r`$\left|\dfrac{\Delta\Phi}{\Delta t}\right| = \dfrac{|e|}{N} = \dfrac{0{,}90}{500} = 1{,}8 \cdot 10^{-3}\ \mathrm{Wb/s}$.`,
            r`Giá trị $1{,}2 \cdot 10^{-3}\ \mathrm{Wb/s}$ chỉ ứng với đỉnh nhỏ hơn ($0{,}60\ \mathrm{V}$, lúc nam châm đi vào và còn rơi chậm hơn). Ý này sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một tổ máy của nhà máy điện hạt nhân có công suất phát điện $900\ \mathrm{MW}$. Hiệu suất chuyển đổi từ năng lượng toả ra trong lò phản ứng thành điện năng là $30\%$. Nhiên liệu là uranium $^{235}_{92}\mathrm{U}$; trung bình mỗi phân hạch toả ra năng lượng $200\ \mathrm{MeV}$. Lấy $1\ \mathrm{MeV} = 1{,}6 \cdot 10^{-13}\ \mathrm{J}$; $N_\mathrm{A} = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$; khối lượng mol của $^{235}_{92}\mathrm{U}$ là $235\ \mathrm{g/mol}$; một ngày có $86\,400\ \mathrm{s}$.`,
      statements: [
        {
          text: r`Phân hạch là phản ứng trong đó một hạt nhân nặng vỡ thành hai hạt nhân có khối lượng trung bình, kèm theo vài neutron và toả năng lượng.`,
          answer: true,
          explain: r`Đây là định nghĩa phản ứng phân hạch. Ví dụ: hạt nhân $^{235}_{92}\mathrm{U}$ hấp thụ một neutron chậm rồi vỡ thành hai hạt nhân trung bình, phát ra $2$ đến $3$ neutron và toả khoảng $200\ \mathrm{MeV}$.`,
        },
        {
          text: r`Trong phản ứng phân hạch $^{1}_{0}\mathrm{n} + {}^{235}_{92}\mathrm{U} \to {}^{144}_{56}\mathrm{Ba} + {}^{89}_{36}\mathrm{Kr} + k\,^{1}_{0}\mathrm{n}$, số neutron sinh ra là $k = 2$.`,
          answer: false,
          steps: [
            r`Bảo toàn số khối: $1 + 235 = 144 + 89 + k \cdot 1$.`,
            r`$236 = 233 + k \Rightarrow k = 3$.`,
            r`Kiểm tra điện tích: $0 + 92 = 56 + 36 + 0$, thoả mãn.`,
            r`Phản ứng này sinh ra $3$ neutron, không phải $2$. Ý này sai.`,
          ],
        },
        {
          text: r`Công suất toả nhiệt của lò phản ứng (năng lượng phân hạch toả ra mỗi giây) là $270\ \mathrm{MW}$.`,
          answer: false,
          steps: [
            r`Gọi $\mathscr{P}_\mathrm{e}$ là công suất phát điện, $\mathscr{P}_\mathrm{n}$ là công suất toả nhiệt của lò. Hiệu suất: $H = \dfrac{\mathscr{P}_\mathrm{e}}{\mathscr{P}_\mathrm{n}}$.`,
            r`$\mathscr{P}_\mathrm{n} = \dfrac{\mathscr{P}_\mathrm{e}}{H} = \dfrac{900}{0{,}30} = 3\,000\ \mathrm{MW}$.`,
            r`Công suất của lò phải lớn hơn công suất điện. Số $270\ \mathrm{MW}$ là do nhân nhầm $900 \cdot 0{,}30$. Ý này sai.`,
          ],
        },
        {
          text: r`Mỗi ngày, khối lượng $^{235}_{92}\mathrm{U}$ bị phân hạch trong lò xấp xỉ $3{,}16\ \mathrm{kg}$.`,
          answer: true,
          steps: [
            r`Năng lượng lò toả ra trong một ngày: $E = \mathscr{P}_\mathrm{n} \cdot t = 3{,}0 \cdot 10^9 \cdot 86\,400 = 2{,}592 \cdot 10^{14}\ \mathrm{J}$.`,
            r`Năng lượng mỗi phân hạch: $200\ \mathrm{MeV} = 200 \cdot 1{,}6 \cdot 10^{-13} = 3{,}2 \cdot 10^{-11}\ \mathrm{J}$.`,
            r`Số hạt nhân bị phân hạch trong một ngày: $N = \dfrac{2{,}592 \cdot 10^{14}}{3{,}2 \cdot 10^{-11}} = 8{,}1 \cdot 10^{24}$.`,
            r`Khối lượng: $m = \dfrac{N}{N_\mathrm{A}} \cdot 235 = \dfrac{8{,}1 \cdot 10^{24}}{6{,}02 \cdot 10^{23}} \cdot 235 \approx 3\,162\ \mathrm{g}$.`,
            r`$m \approx 3{,}16\ \mathrm{kg}$. Ý này đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cần cung cấp nhiệt lượng bao nhiêu kilôjun (kJ) để làm nóng $0{,}20\ \mathrm{kg}$ nước từ $25\,^\circ\mathrm{C}$ đến $100\,^\circ\mathrm{C}$ rồi làm toàn bộ lượng nước đó hoá hơi ở $100\,^\circ\mathrm{C}$? Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, nhiệt hoá hơi riêng của nước là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Làm tròn kết quả đến hàng đơn vị.`,
      answer: "515",
      steps: [
        r`Nhiệt lượng làm nóng nước đến $100\,^\circ\mathrm{C}$: $Q_1 = mc\Delta T = 0{,}20 \cdot 4\,200 \cdot (100 - 25) = 63\,000\ \mathrm{J}$.`,
        r`Nhiệt lượng làm nước hoá hơi hoàn toàn: $Q_2 = Lm = 2{,}26 \cdot 10^6 \cdot 0{,}20 = 452\,000\ \mathrm{J}$.`,
        r`Tổng: $Q = Q_1 + Q_2 = 63\,000 + 452\,000 = 515\,000\ \mathrm{J}$.`,
        r`Đổi đơn vị: $Q = 515\ \mathrm{kJ}$. Đáp án: $515$.`,
      ],
    },
    {
      q: r`Một ấm điện có công suất $1\,500\ \mathrm{W}$ đun $1{,}2\ \mathrm{kg}$ nước từ $24\,^\circ\mathrm{C}$ đến lúc bắt đầu sôi ở $100\,^\circ\mathrm{C}$ hết $5$ phút. Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Hiệu suất của ấm (tỉ số giữa nhiệt lượng nước nhận được và điện năng ấm tiêu thụ) là bao nhiêu phần trăm? Làm tròn kết quả đến hàng đơn vị.`,
      answer: "85",
      steps: [
        r`Nhiệt lượng nước nhận được: $Q = mc\Delta T = 1{,}2 \cdot 4\,200 \cdot (100 - 24) = 383\,040\ \mathrm{J}$.`,
        r`Đổi thời gian: $t = 5$ phút $= 300\ \mathrm{s}$.`,
        r`Điện năng ấm tiêu thụ: $W = \mathscr{P}t = 1\,500 \cdot 300 = 450\,000\ \mathrm{J}$.`,
        r`Hiệu suất: $H = \dfrac{Q}{W} = \dfrac{383\,040}{450\,000} \approx 0{,}851 = 85{,}1\%$.`,
        r`Làm tròn đến hàng đơn vị: $85\%$. Đáp án: $85$.`,
      ],
    },
    {
      q: r`Một bình thép có dung tích $40$ lít chứa khí oxygen ở áp suất $1{,}5 \cdot 10^7\ \mathrm{Pa}$ và nhiệt độ $27\,^\circ\mathrm{C}$. Sau một thời gian sử dụng, áp suất khí trong bình còn $6{,}0 \cdot 10^6\ \mathrm{Pa}$ và nhiệt độ là $17\,^\circ\mathrm{C}$. Coi oxygen là khí lí tưởng có khối lượng mol $32\ \mathrm{g/mol}$; lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$ và $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Khối lượng oxygen đã được lấy ra khỏi bình là bao nhiêu kilôgam? Làm tròn kết quả đến hàng phần mười.`,
      answer: "4,5",
      steps: [
        r`Đổi đơn vị: $V = 40$ lít $= 0{,}040\ \mathrm{m^3}$; $T_1 = 27 + 273 = 300\ \mathrm{K}$; $T_2 = 17 + 273 = 290\ \mathrm{K}$.`,
        r`Số mol khí lúc đầu: $n_1 = \dfrac{p_1V}{RT_1} = \dfrac{1{,}5 \cdot 10^7 \cdot 0{,}040}{8{,}31 \cdot 300} \approx 240{,}7\ \mathrm{mol}$.`,
        r`Số mol khí còn lại: $n_2 = \dfrac{p_2V}{RT_2} = \dfrac{6{,}0 \cdot 10^6 \cdot 0{,}040}{8{,}31 \cdot 290} \approx 99{,}6\ \mathrm{mol}$.`,
        r`Số mol khí đã lấy ra: $\Delta n = n_1 - n_2 \approx 240{,}7 - 99{,}6 = 141{,}1\ \mathrm{mol}$.`,
        r`Khối lượng khí đã lấy ra: $\Delta m = \Delta n \cdot M = 141{,}1 \cdot 32 \approx 4\,515\ \mathrm{g} \approx 4{,}5\ \mathrm{kg}$.`,
        r`Đáp án: $4{,}5$.`,
      ],
    },
    {
      q: r`Động năng tịnh tiến trung bình của một phân tử khí lí tưởng là $E_\mathrm{d} = \dfrac{1}{2}m\overline{v^2} = \dfrac{3}{2}kT$, trong đó $m$ là khối lượng một phân tử và $\sqrt{\overline{v^2}}$ được gọi là tốc độ căn quân phương. Tính tốc độ căn quân phương của phân tử oxygen ở $27\,^\circ\mathrm{C}$ theo đơn vị $\mathrm{m/s}$. Biết khối lượng mol của oxygen là $32\ \mathrm{g/mol}$; $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$; $N_\mathrm{A} = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$. Làm tròn kết quả đến hàng đơn vị.`,
      answer: "483",
      steps: [
        r`Nhiệt độ tuyệt đối: $T = 27 + 273 = 300\ \mathrm{K}$.`,
        r`Khối lượng một phân tử oxygen: $m = \dfrac{M}{N_\mathrm{A}} = \dfrac{0{,}032}{6{,}02 \cdot 10^{23}} \approx 5{,}316 \cdot 10^{-26}\ \mathrm{kg}$ (nhớ đổi $32\ \mathrm{g} = 0{,}032\ \mathrm{kg}$).`,
        r`Từ $\dfrac{1}{2}m\overline{v^2} = \dfrac{3}{2}kT$ suy ra $\overline{v^2} = \dfrac{3kT}{m}$.`,
        r`$\overline{v^2} = \dfrac{3 \cdot 1{,}38 \cdot 10^{-23} \cdot 300}{5{,}316 \cdot 10^{-26}} \approx 2{,}337 \cdot 10^5\ \mathrm{m^2/s^2}$.`,
        r`$\sqrt{\overline{v^2}} \approx 483\ \mathrm{m/s}$. Đáp án: $483$.`,
      ],
    },
    {
      q: r`Một máy biến áp lí tưởng có cuộn sơ cấp $1\,100$ vòng và cuộn thứ cấp $60$ vòng. Đặt vào hai đầu cuộn sơ cấp điện áp xoay chiều có giá trị hiệu dụng $220\ \mathrm{V}$. Điện áp hiệu dụng giữa hai đầu cuộn thứ cấp để hở là bao nhiêu vôn?`,
      answer: "12",
      steps: [
        r`Máy biến áp lí tưởng: $\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1}$.`,
        r`$U_2 = U_1 \cdot \dfrac{N_2}{N_1} = 220 \cdot \dfrac{60}{1\,100}$.`,
        r`$U_2 = 12\ \mathrm{V}$. Đáp án: $12$.`,
      ],
    },
    {
      q: r`Trong cây đang sống, mỗi gam carbon có độ phóng xạ $0{,}23\ \mathrm{Bq}$ do chứa đồng vị $^{14}_{6}\mathrm{C}$. Khi cây chết, lượng $^{14}_{6}\mathrm{C}$ trong cây giảm dần với chu kì bán rã $5\,730$ năm. Một mẩu than gỗ cổ chứa $20\ \mathrm{g}$ carbon có độ phóng xạ $2{,}76\ \mathrm{Bq}$. Tuổi của mẩu than này là bao nhiêu nghìn năm? Làm tròn kết quả đến hàng phần mười.`,
      answer: "4,2",
      steps: [
        r`Độ phóng xạ ban đầu của $20\ \mathrm{g}$ carbon (lúc cây vừa chết): $H_0 = 0{,}23 \cdot 20 = 4{,}6\ \mathrm{Bq}$.`,
        r`Độ phóng xạ hiện nay: $H = 2{,}76\ \mathrm{Bq}$, nên $\dfrac{H}{H_0} = \dfrac{2{,}76}{4{,}6} = 0{,}6$.`,
        r`Độ phóng xạ giảm theo quy luật $H = H_0 \cdot 2^{-t/T}$, suy ra $2^{t/T} = \dfrac{H_0}{H} = \dfrac{1}{0{,}6}$.`,
        r`$\dfrac{t}{T} = \log_2 \dfrac{1}{0{,}6} = \dfrac{\ln(1/0{,}6)}{\ln 2} \approx 0{,}737$.`,
        r`$t \approx 0{,}737 \cdot 5\,730 \approx 4\,223$ năm $\approx 4{,}2$ nghìn năm. Đáp án: $4{,}2$.`,
      ],
    },
  ],
};

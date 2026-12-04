// Đề thi thử tốt nghiệp THPT môn Vật lí, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Nội năng của một vật là`,
      options: [
        r`tổng động năng và thế năng trọng trường của vật.`,
        r`tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật.`,
        r`nhiệt lượng mà vật nhận được trong quá trình truyền nhiệt.`,
        r`tổng động năng chuyển động nhiệt của các phân tử cấu tạo nên vật.`,
      ],
      answer: 1,
      explain: r`Nội năng gồm cả động năng chuyển động nhiệt lẫn thế năng tương tác của các phân tử. Tổng động năng và thế năng trọng trường của cả vật là cơ năng. Nhiệt lượng chỉ là phần nội năng trao đổi khi truyền nhiệt. Chỉ tính động năng phân tử là thiếu phần thế năng tương tác.`,
    },
    {
      q: r`Trong một lò sấy, nhiệt độ của một khay nông sản tăng từ $25\,^\circ\mathrm{C}$ lên $80\,^\circ\mathrm{C}$. Tính theo thang Kelvin, nhiệt độ của khay đã tăng thêm`,
      options: [r`$328\ \mathrm{K}$`, r`$353\ \mathrm{K}$`, r`$105\ \mathrm{K}$`, r`$55\ \mathrm{K}$`],
      answer: 3,
      explain: r`Một độ chia của thang Kelvin bằng một độ chia của thang Celsius, nên độ tăng nhiệt độ là $\Delta T = \Delta t = 80 - 25 = 55\ \mathrm{K}$. Số $328\ \mathrm{K}$ là do cộng thêm $273$ vào độ tăng (chỉ cộng $273$ khi đổi một nhiệt độ, không cộng khi đổi một độ chênh lệch); $353\ \mathrm{K}$ là nhiệt độ lúc sau.`,
    },
    {
      q: r`Khí trong một xilanh nhận nhiệt lượng $250\ \mathrm{J}$, giãn nở và thực hiện công $90\ \mathrm{J}$ đẩy pit-tông đi lên. Độ biến thiên nội năng của khí là`,
      options: [r`$160\ \mathrm{J}$`, r`$340\ \mathrm{J}$`, r`$-160\ \mathrm{J}$`, r`$-340\ \mathrm{J}$`],
      answer: 0,
      steps: [
        r`Định luật I nhiệt động lực học: $\Delta U = A + Q$, với $Q > 0$ khi khí nhận nhiệt và $A > 0$ khi khí nhận công.`,
        r`Khí nhận nhiệt nên $Q = +250\ \mathrm{J}$. Khí thực hiện công nên $A = -90\ \mathrm{J}$.`,
        r`$\Delta U = -90 + 250 = 160\ \mathrm{J}$. Nội năng của khí tăng $160\ \mathrm{J}$.`,
      ],
    },
    {
      q: r`Nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$. Nhiệt lượng cần cung cấp để làm nóng chảy hoàn toàn $200\ \mathrm{g}$ nước đá ở $0\,^\circ\mathrm{C}$ là`,
      options: [r`$1\,670\ \mathrm{kJ}$`, r`$6{,}68\ \mathrm{kJ}$`, r`$66{,}8\ \mathrm{kJ}$`, r`$66\,800\ \mathrm{kJ}$`],
      answer: 2,
      steps: [
        r`Đổi $m = 200\ \mathrm{g} = 0{,}2\ \mathrm{kg}$.`,
        r`$Q = \lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}2 = 6{,}68 \cdot 10^4\ \mathrm{J}$.`,
        r`$Q = 66{,}8\ \mathrm{kJ}$. (Nếu quên đổi gam ra kilôgam sẽ ra $66\,800\ \mathrm{kJ}$; nếu lấy $\lambda$ chia cho $m$ sẽ ra $1\,670\ \mathrm{kJ}$.)`,
      ],
    },
    {
      q: r`Một ấm điện có công suất $1\,000\ \mathrm{W}$ đun $1{,}2\ \mathrm{kg}$ nước từ $25\,^\circ\mathrm{C}$ đến khi bắt đầu sôi ở $100\,^\circ\mathrm{C}$ hết $7{,}5$ phút. Nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Hiệu suất của ấm (tỉ số giữa nhiệt lượng nước nhận được và điện năng ấm tiêu thụ) là`,
      options: [r`$84\,\%$`, r`$28\,\%$`, r`$16\,\%$`, r`$72\,\%$`],
      answer: 0,
      steps: [
        r`Nhiệt lượng nước nhận: $Q = mc\Delta t = 1{,}2 \cdot 4\,200 \cdot (100 - 25) = 378\,000\ \mathrm{J}$.`,
        r`Thời gian đun: $7{,}5$ phút $= 450\ \mathrm{s}$.`,
        r`Điện năng tiêu thụ: $W = \mathcal{P}t = 1\,000 \cdot 450 = 450\,000\ \mathrm{J}$.`,
        r`Hiệu suất: $H = \dfrac{Q}{W} = \dfrac{378\,000}{450\,000} = 0{,}84 = 84\,\%$.`,
      ],
    },
    {
      q: r`Theo mô hình động học phân tử chất khí, áp suất của chất khí tác dụng lên thành bình là do`,
      options: [
        r`trọng lượng của các phân tử khí đè lên thành bình.`,
        r`lực hút giữa các phân tử khí với nhau.`,
        r`các phân tử khí chuyển động hỗn loạn va chạm vào thành bình.`,
        r`các phân tử khí nở ra khi nhiệt độ tăng.`,
      ],
      answer: 2,
      explain: r`Các phân tử khí chuyển động hỗn loạn không ngừng. Mỗi lần va chạm, phân tử tác dụng lên thành bình một lực rất nhỏ; vô số va chạm tạo ra áp suất. Áp suất có ở mọi phía thành bình (kể cả nắp) nên không phải do trọng lượng. Trong mô hình khí lí tưởng, các phân tử không hút nhau khi ở xa nhau và kích thước phân tử không đổi theo nhiệt độ.`,
    },
    {
      q: r`Một lượng khí xác định có thể tích $2{,}0$ lít ở áp suất $1{,}5 \cdot 10^5\ \mathrm{Pa}$. Nén khí đẳng nhiệt đến thể tích $0{,}6$ lít. Áp suất của khí khi đó là`,
      options: [
        r`$0{,}45 \cdot 10^5\ \mathrm{Pa}$`,
        r`$1{,}8 \cdot 10^5\ \mathrm{Pa}$`,
        r`$2{,}1 \cdot 10^5\ \mathrm{Pa}$`,
        r`$5{,}0 \cdot 10^5\ \mathrm{Pa}$`,
      ],
      answer: 3,
      steps: [
        r`Quá trình đẳng nhiệt, dùng định luật Boyle: $p_1V_1 = p_2V_2$.`,
        r`$p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1{,}5 \cdot 10^5 \cdot 2{,}0}{0{,}6}$.`,
        r`$p_2 = 5{,}0 \cdot 10^5\ \mathrm{Pa}$. Thể tích giảm thì áp suất phải tăng, nên $0{,}45 \cdot 10^5\ \mathrm{Pa}$ (đặt nhầm tỉ lệ) là sai.`,
      ],
    },
    {
      q: r`Một lượng khí xác định chứa trong bình kín có thể tích không đổi. Đồ thị biểu diễn áp suất $p$ của khí theo nhiệt độ tuyệt đối $T$ như hình bên. Khi nhiệt độ của khí là $127\,^\circ\mathrm{C}$ thì áp suất của khí là`,
      figure: r`<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 180H296"/><path d="M290 176l8 4-8 4"/><path d="M50 180V26"/><path d="M46 32l4-8 4 8"/><path d="M94 180v4M138 180v4M182 180v4M226 180v4M270 180v4"/><path d="M46 156h4M46 132h4M46 108h4M46 84h4M46 60h4"/><path d="M50 180L116 144" stroke-dasharray="4 4"/><path d="M116 144L259 66" stroke-width="2"/><path d="M182 180V108H50" stroke-dasharray="3 4" stroke-width="1"/></g><circle cx="182" cy="108" r="3"/><text x="94" y="198" text-anchor="middle">100</text><text x="138" y="198" text-anchor="middle">200</text><text x="182" y="198" text-anchor="middle">300</text><text x="226" y="198" text-anchor="middle">400</text><text x="270" y="198" text-anchor="middle">500</text><text x="316" y="168" text-anchor="end">T (K)</text><text x="40" y="160" text-anchor="end">0,4</text><text x="40" y="136" text-anchor="end">0,8</text><text x="40" y="112" text-anchor="end">1,2</text><text x="40" y="194" text-anchor="end">0</text><text x="58" y="22">p (10⁵ Pa)</text></svg>`,
      options: [
        r`$5{,}64 \cdot 10^5\ \mathrm{Pa}$`,
        r`$1{,}6 \cdot 10^5\ \mathrm{Pa}$`,
        r`$0{,}9 \cdot 10^5\ \mathrm{Pa}$`,
        r`$1{,}71 \cdot 10^5\ \mathrm{Pa}$`,
      ],
      answer: 1,
      steps: [
        r`Đọc đồ thị: khi $T_1 = 300\ \mathrm{K}$ thì $p_1 = 1{,}2 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Đổi nhiệt độ: $T_2 = 127 + 273 = 400\ \mathrm{K}$.`,
        r`Thể tích không đổi nên $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$ (đồ thị là đường thẳng có đường kéo dài đi qua gốc toạ độ).`,
        r`$p_2 = p_1 \cdot \dfrac{T_2}{T_1} = 1{,}2 \cdot 10^5 \cdot \dfrac{400}{300} = 1{,}6 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Nếu dùng nhiệt độ Celsius ($127$ và $27$) sẽ ra $5{,}64 \cdot 10^5\ \mathrm{Pa}$: sai, vì áp suất chỉ tỉ lệ thuận với nhiệt độ tuyệt đối.`,
      ],
    },
    {
      q: r`Một bình kín dung tích $20$ lít chứa khí oxygen ở nhiệt độ $27\,^\circ\mathrm{C}$ và áp suất $2{,}5 \cdot 10^5\ \mathrm{Pa}$. Coi oxygen là khí lí tưởng, khối lượng mol của oxygen là $32\ \mathrm{g/mol}$, lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$. Khối lượng khí oxygen trong bình xấp xỉ bằng`,
      options: [r`$713\ \mathrm{g}$`, r`$32\ \mathrm{g}$`, r`$128\ \mathrm{g}$`, r`$64\ \mathrm{g}$`],
      answer: 3,
      steps: [
        r`Đổi đơn vị: $V = 20$ lít $= 0{,}02\ \mathrm{m^3}$; $T = 27 + 273 = 300\ \mathrm{K}$.`,
        r`Phương trình trạng thái: $pV = nRT$ nên $n = \dfrac{pV}{RT}$.`,
        r`$n = \dfrac{2{,}5 \cdot 10^5 \cdot 0{,}02}{8{,}31 \cdot 300} = \dfrac{5\,000}{2\,493} \approx 2{,}0\ \mathrm{mol}$.`,
        r`$m = nM \approx 2{,}0 \cdot 32 = 64\ \mathrm{g}$. (Nếu để nguyên $27\,^\circ\mathrm{C}$ mà không đổi sang kelvin sẽ ra khoảng $713\ \mathrm{g}$.)`,
      ],
    },
    {
      q: r`Một đoạn dây dẫn thẳng nằm ngang trong mặt phẳng hình vẽ, mang dòng điện $I$ chạy từ trái sang phải. Dây đặt trong từ trường đều có vectơ cảm ứng từ $\vec{B}$ vuông góc với mặt phẳng hình vẽ, hướng từ ngoài vào trong (kí hiệu bằng các dấu ×). Lực từ tác dụng lên đoạn dây`,
      figure: r`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M65 35l10 10M75 35l-10 10M125 35l10 10M135 35l-10 10M185 35l10 10M195 35l-10 10M245 35l10 10M255 35l-10 10"/><path d="M65 135l10 10M75 135l-10 10M125 135l10 10M135 135l-10 10M185 135l10 10M195 135l-10 10M245 135l10 10M255 135l-10 10"/><path d="M65 68l10 10M75 68l-10 10M245 68l10 10M255 68l-10 10M65 102l10 10M75 102l-10 10M245 102l10 10M255 102l-10 10"/><path d="M40 90H280" stroke-width="3"/><path d="M150 82l14 8-14 8" stroke-width="2"/></g><text x="150" y="74" text-anchor="middle" font-style="italic">I</text><text x="288" y="44">B</text></svg>`,
      options: [
        r`nằm trong mặt phẳng hình vẽ, vuông góc với dây và hướng lên trên.`,
        r`nằm trong mặt phẳng hình vẽ, vuông góc với dây và hướng xuống dưới.`,
        r`nằm dọc theo dây, cùng chiều với dòng điện.`,
        r`vuông góc với mặt phẳng hình vẽ, hướng từ ngoài vào trong.`,
      ],
      answer: 0,
      steps: [
        r`Lực từ luôn vuông góc với cả dây dẫn và $\vec{B}$. Vì thế lực không thể nằm dọc theo dây, cũng không thể cùng hướng với $\vec{B}$: lực nằm trong mặt phẳng hình vẽ và vuông góc với dây.`,
        r`Quy tắc bàn tay trái: đặt bàn tay trái sao cho các đường sức từ đâm vào lòng bàn tay (lòng bàn tay ngửa về phía người nhìn, vì $\vec{B}$ hướng vào trong hình).`,
        r`Chiều từ cổ tay đến các ngón tay chỉ theo chiều dòng điện (sang phải).`,
        r`Khi đó ngón cái choãi ra chỉ lên phía trên của hình. Lực từ hướng lên trên.`,
      ],
    },
    {
      q: r`Một khung dây phẳng có diện tích $50\ \mathrm{cm^2}$ đặt trong từ trường đều có cảm ứng từ $0{,}20\ \mathrm{T}$. Vectơ pháp tuyến của mặt phẳng khung hợp với vectơ cảm ứng từ một góc $60^\circ$. Từ thông qua khung dây có độ lớn là`,
      options: [
        r`$8{,}7 \cdot 10^{-4}\ \mathrm{Wb}$`,
        r`$1{,}0 \cdot 10^{-3}\ \mathrm{Wb}$`,
        r`$5{,}0 \cdot 10^{-4}\ \mathrm{Wb}$`,
        r`$5{,}0\ \mathrm{Wb}$`,
      ],
      answer: 2,
      steps: [
        r`Đổi $S = 50\ \mathrm{cm^2} = 5{,}0 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`$\Phi = BS\cos\alpha$, với $\alpha = 60^\circ$ là góc giữa pháp tuyến và $\vec{B}$.`,
        r`$\Phi = 0{,}20 \cdot 5{,}0 \cdot 10^{-3} \cdot \cos 60^\circ = 5{,}0 \cdot 10^{-4}\ \mathrm{Wb}$.`,
        r`Dùng $\sin 60^\circ$ sẽ ra $8{,}7 \cdot 10^{-4}\ \mathrm{Wb}$; quên đổi $\mathrm{cm^2}$ sẽ ra $5{,}0\ \mathrm{Wb}$: đều sai.`,
      ],
    },
    {
      q: r`Theo định luật Faraday về cảm ứng điện từ, độ lớn của suất điện động cảm ứng trong một mạch kín tỉ lệ với`,
      options: [
        r`độ lớn của từ thông qua mạch.`,
        r`tốc độ biến thiên của từ thông qua mạch.`,
        r`độ lớn của cảm ứng từ tại nơi đặt mạch.`,
        r`điện trở của mạch.`,
      ],
      answer: 1,
      explain: r`$|e_c| = \left|\dfrac{\Delta\Phi}{\Delta t}\right|$: suất điện động cảm ứng chỉ phụ thuộc từ thông thay đổi nhanh hay chậm. Từ thông hay cảm ứng từ dù rất lớn nhưng không đổi thì không có suất điện động cảm ứng. Điện trở của mạch chỉ ảnh hưởng đến cường độ dòng điện cảm ứng.`,
    },
    {
      q: r`Phát biểu nào sau đây về sóng điện từ là đúng?`,
      options: [
        r`Sóng điện từ chỉ truyền được trong môi trường vật chất, không truyền được trong chân không.`,
        r`Sóng điện từ là sóng dọc.`,
        r`Tại mỗi điểm, cường độ điện trường và cảm ứng từ dao động cùng pha, theo hai phương vuông góc với nhau.`,
        r`Trong chân không, sóng điện từ có tần số càng lớn thì truyền càng nhanh.`,
      ],
      answer: 2,
      explain: r`Trong sóng điện từ, $\vec{E}$ và $\vec{B}$ tại mỗi điểm luôn dao động cùng pha, vuông góc với nhau và cùng vuông góc với phương truyền sóng, nên sóng điện từ là sóng ngang. Sóng điện từ truyền được trong chân không, và trong chân không mọi sóng điện từ đều truyền với cùng tốc độ $c \approx 3 \cdot 10^8\ \mathrm{m/s}$.`,
    },
    {
      q: r`Một cuộn dây dẫn phẳng gồm $200$ vòng, mỗi vòng có diện tích $20\ \mathrm{cm^2}$, đặt trong từ trường đều có các đường sức từ vuông góc với mặt phẳng các vòng dây. Cảm ứng từ giảm đều từ $0{,}50\ \mathrm{T}$ xuống $0{,}10\ \mathrm{T}$ trong $0{,}040\ \mathrm{s}$. Độ lớn suất điện động cảm ứng xuất hiện trong cuộn dây là`,
      options: [r`$4{,}0\ \mathrm{V}$`, r`$0{,}020\ \mathrm{V}$`, r`$5{,}0\ \mathrm{V}$`, r`$40\ \mathrm{V}$`],
      answer: 0,
      steps: [
        r`Đổi $S = 20\ \mathrm{cm^2} = 2{,}0 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`Độ biến thiên cảm ứng từ: $|\Delta B| = 0{,}50 - 0{,}10 = 0{,}40\ \mathrm{T}$.`,
        r`Độ biến thiên từ thông qua cả cuộn dây: $|\Delta\Phi| = N|\Delta B|S = 200 \cdot 0{,}40 \cdot 2{,}0 \cdot 10^{-3} = 0{,}16\ \mathrm{Wb}$.`,
        r`$|e_c| = \dfrac{|\Delta\Phi|}{\Delta t} = \dfrac{0{,}16}{0{,}040} = 4{,}0\ \mathrm{V}$.`,
        r`Quên nhân số vòng sẽ ra $0{,}020\ \mathrm{V}$; lấy $B = 0{,}50\ \mathrm{T}$ thay cho độ biến thiên sẽ ra $5{,}0\ \mathrm{V}$.`,
      ],
    },
    {
      q: r`Số neutron có trong một hạt nhân $^{60}_{27}\mathrm{Co}$ là`,
      options: [r`$27$`, r`$60$`, r`$87$`, r`$33$`],
      answer: 3,
      explain: r`Hạt nhân $^{A}_{Z}\mathrm{X}$ có $Z$ proton và $A - Z$ neutron. Với $^{60}_{27}\mathrm{Co}$: số neutron là $60 - 27 = 33$. Số $27$ là số proton, $60$ là tổng số nucleon.`,
    },
    {
      q: r`Đại lượng đặc trưng cho mức độ bền vững của một hạt nhân là`,
      options: [r`năng lượng liên kết.`, r`năng lượng liên kết riêng.`, r`độ hụt khối.`, r`số khối.`],
      answer: 1,
      explain: r`Năng lượng liên kết riêng là năng lượng liên kết tính cho một nucleon. Hạt nhân có năng lượng liên kết riêng càng lớn thì càng bền vững. Năng lượng liên kết và độ hụt khối lớn chưa chắc bền hơn, vì hạt nhân nặng có nhiều nucleon nên hai đại lượng này lớn sẵn.`,
    },
    {
      q: r`Cho khối lượng của proton, neutron và hạt nhân $^{7}_{3}\mathrm{Li}$ lần lượt là $1{,}00728\ \mathrm{amu}$; $1{,}00866\ \mathrm{amu}$ và $7{,}01436\ \mathrm{amu}$. Lấy $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Năng lượng liên kết riêng của hạt nhân $^{7}_{3}\mathrm{Li}$ xấp xỉ bằng`,
      options: [
        r`$5{,}60\ \mathrm{MeV/nucleon}$`,
        r`$39{,}2\ \mathrm{MeV/nucleon}$`,
        r`$13{,}1\ \mathrm{MeV/nucleon}$`,
        r`$9{,}81\ \mathrm{MeV/nucleon}$`,
      ],
      answer: 0,
      steps: [
        r`Hạt nhân $^{7}_{3}\mathrm{Li}$ có $3$ proton và $7 - 3 = 4$ neutron.`,
        r`Độ hụt khối: $\Delta m = 3 \cdot 1{,}00728 + 4 \cdot 1{,}00866 - 7{,}01436 = 0{,}04212\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_{lk} = \Delta m c^2 = 0{,}04212 \cdot 931{,}5 \approx 39{,}2\ \mathrm{MeV}$.`,
        r`Năng lượng liên kết riêng: chia cho số nucleon $A = 7$, được $\dfrac{39{,}2}{7} \approx 5{,}60\ \mathrm{MeV/nucleon}$.`,
        r`$39{,}2$ là năng lượng liên kết (chưa chia); chia cho $3$ proton hay $4$ neutron (ra $13{,}1$ và $9{,}81$) đều sai.`,
      ],
    },
    {
      q: r`Đồng vị phóng xạ $^{131}_{53}\mathrm{I}$ dùng trong y học có chu kì bán rã khoảng $8$ ngày. Sau $24$ ngày, số hạt nhân $^{131}_{53}\mathrm{I}$ đã bị phân rã chiếm bao nhiêu phần trăm số hạt nhân ban đầu của mẫu?`,
      options: [r`$12{,}5\,\%$`, r`$75\,\%$`, r`$87{,}5\,\%$`, r`$33{,}3\,\%$`],
      answer: 2,
      steps: [
        r`$24$ ngày bằng $3$ chu kì bán rã.`,
        r`Phần còn lại: $\dfrac{N}{N_0} = \dfrac{1}{2^3} = \dfrac{1}{8} = 12{,}5\,\%$.`,
        r`Phần đã phân rã: $100\,\% - 12{,}5\,\% = 87{,}5\,\%$. Chú ý đề hỏi phần đã phân rã, không phải phần còn lại.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Một nhóm học sinh nung một mẫu thiếc rắn có khối lượng $0{,}50\ \mathrm{kg}$ trong một lò điện nhỏ có công suất toả nhiệt không đổi $100\ \mathrm{W}$. Coi toàn bộ nhiệt lượng lò toả ra đều truyền cho mẫu thiếc. Đồ thị biểu diễn nhiệt độ của mẫu theo thời gian như hình bên: nhiệt độ tăng đều từ $32\,^\circ\mathrm{C}$ đến $232\,^\circ\mathrm{C}$ trong $4$ phút đầu, giữ nguyên đến hết phút thứ $9$ rồi lại tăng.`,
      figure: r`<svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 190H326"/><path d="M320 186l8 4-8 4"/><path d="M50 190V22"/><path d="M46 28l4-8 4 8"/><path d="M72 190v4M94 190v4M116 190v4M138 190v4M160 190v4M182 190v4M204 190v4M226 190v4M248 190v4M270 190v4M292 190v4M314 190v4"/><path d="M46 145h4M46 100h4M46 55h4"/><path d="M50 175.6L138 85.6H248L292 42.4" stroke-width="2"/><path d="M50 85.6H138V190M248 85.6V190" stroke-dasharray="3 4" stroke-width="1"/></g><circle cx="50" cy="175.6" r="3"/><circle cx="138" cy="85.6" r="3"/><circle cx="248" cy="85.6" r="3"/><text x="50" y="208" text-anchor="middle">0</text><text x="94" y="208" text-anchor="middle">2</text><text x="138" y="208" text-anchor="middle">4</text><text x="182" y="208" text-anchor="middle">6</text><text x="226" y="208" text-anchor="middle">8</text><text x="248" y="208" text-anchor="middle">9</text><text x="270" y="208" text-anchor="middle">10</text><text x="314" y="208" text-anchor="middle">12</text><text x="334" y="224" text-anchor="end">t (phút)</text><text x="42" y="180" text-anchor="end">32</text><text x="42" y="149" text-anchor="end">100</text><text x="42" y="104" text-anchor="end">200</text><text x="42" y="82" text-anchor="end">232</text><text x="42" y="59" text-anchor="end">300</text><text x="58" y="20">T (°C)</text></svg>`,
      statements: [
        {
          text: r`Từ phút thứ $4$ đến phút thứ $9$, thiếc đang nóng chảy; nhiệt độ nóng chảy của thiếc là $232\,^\circ\mathrm{C}$.`,
          answer: true,
          explain: r`Thiếc là chất rắn kết tinh nên nóng chảy ở một nhiệt độ xác định. Đoạn nằm ngang của đồ thị (từ phút $4$ đến phút $9$) ứng với quá trình nóng chảy, ở nhiệt độ $232\,^\circ\mathrm{C}$.`,
        },
        {
          text: r`Trong thời gian thiếc nóng chảy, nội năng của mẫu thiếc không đổi vì nhiệt độ của nó không đổi.`,
          answer: false,
          explain: r`Mẫu vẫn nhận nhiệt lượng từ lò nên nội năng vẫn tăng. Nhiệt độ không đổi chỉ cho biết động năng trung bình của các phân tử không đổi; phần năng lượng nhận thêm làm tăng thế năng tương tác giữa các phân tử (phá vỡ mạng tinh thể).`,
        },
        {
          text: r`Từ đồ thị tính được nhiệt dung riêng của thiếc rắn là $240\ \mathrm{J/(kg \cdot K)}$.`,
          answer: true,
          steps: [
            r`Giai đoạn nung thiếc rắn dài $4$ phút $= 240\ \mathrm{s}$.`,
            r`Nhiệt lượng mẫu nhận: $Q_1 = \mathcal{P}t_1 = 100 \cdot 240 = 24\,000\ \mathrm{J}$.`,
            r`Độ tăng nhiệt độ: $\Delta T = 232 - 32 = 200\ \mathrm{K}$.`,
            r`$c = \dfrac{Q_1}{m\Delta T} = \dfrac{24\,000}{0{,}50 \cdot 200} = 240\ \mathrm{J/(kg \cdot K)}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Từ đồ thị tính được nhiệt nóng chảy riêng của thiếc là $3{,}0 \cdot 10^4\ \mathrm{J/kg}$.`,
          answer: false,
          steps: [
            r`Thời gian nóng chảy: $9 - 4 = 5$ phút $= 300\ \mathrm{s}$.`,
            r`Nhiệt lượng mẫu nhận khi nóng chảy: $Q_2 = \mathcal{P}t_2 = 100 \cdot 300 = 30\,000\ \mathrm{J}$.`,
            r`Nhiệt nóng chảy riêng: $\lambda = \dfrac{Q_2}{m} = \dfrac{30\,000}{0{,}50} = 6{,}0 \cdot 10^4\ \mathrm{J/kg}$.`,
            r`Giá trị $3{,}0 \cdot 10^4$ là nhiệt lượng $Q_2$ (tính bằng jun) chưa chia cho khối lượng. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một bình kín có dung tích $10$ lít chứa $0{,}50\ \mathrm{mol}$ khí heli ở nhiệt độ $27\,^\circ\mathrm{C}$. Coi heli là khí lí tưởng đơn nguyên tử, nội năng của khí bằng tổng động năng tịnh tiến của các phân tử. Cho $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$; $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$; khối lượng mol của heli là $4{,}0\ \mathrm{g/mol}$.`,
      statements: [
        {
          text: r`Động năng tịnh tiến trung bình của mỗi phân tử heli trong bình là $6{,}21 \cdot 10^{-21}\ \mathrm{J}$.`,
          answer: true,
          steps: [
            r`Đổi $T = 27 + 273 = 300\ \mathrm{K}$.`,
            r`Động năng tịnh tiến trung bình: $\overline{E} = \dfrac{3}{2}kT = \dfrac{3}{2} \cdot 1{,}38 \cdot 10^{-23} \cdot 300$.`,
            r`$\overline{E} = 6{,}21 \cdot 10^{-21}\ \mathrm{J}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu nhiệt độ tuyệt đối của khí tăng gấp đôi thì tốc độ căn quân phương của các phân tử heli cũng tăng gấp đôi.`,
          answer: false,
          explain: r`Động năng tịnh tiến trung bình $\dfrac{1}{2}m\overline{v^2} = \dfrac{3}{2}kT$ tỉ lệ thuận với $T$, nên tốc độ căn quân phương $\sqrt{\overline{v^2}}$ tỉ lệ với $\sqrt{T}$. Khi $T$ tăng gấp đôi, tốc độ căn quân phương chỉ tăng $\sqrt{2} \approx 1{,}41$ lần.`,
        },
        {
          text: r`Áp suất của khí heli tác dụng lên thành bình khoảng $1{,}12 \cdot 10^4\ \mathrm{Pa}$.`,
          answer: false,
          steps: [
            r`Đổi $V = 10$ lít $= 0{,}010\ \mathrm{m^3}$; $T = 300\ \mathrm{K}$.`,
            r`$p = \dfrac{nRT}{V} = \dfrac{0{,}50 \cdot 8{,}31 \cdot 300}{0{,}010}$.`,
            r`$p \approx 1{,}25 \cdot 10^5\ \mathrm{Pa}$.`,
            r`Giá trị $1{,}12 \cdot 10^4\ \mathrm{Pa}$ là do thay $27$ (độ C) vào chỗ nhiệt độ tuyệt đối. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nung nóng bình để nhiệt độ của khí tăng đến $127\,^\circ\mathrm{C}$ (thể tích bình không đổi) thì nội năng của khí tăng thêm khoảng $623\ \mathrm{J}$.`,
          answer: true,
          steps: [
            r`Tổng động năng tịnh tiến của $N$ phân tử: $U = N \cdot \dfrac{3}{2}kT = \dfrac{3}{2}nRT$ (vì $Nk = nR$).`,
            r`Nhiệt độ tăng thêm $\Delta T = 127 - 27 = 100\ \mathrm{K}$.`,
            r`$\Delta U = \dfrac{3}{2}nR\Delta T = \dfrac{3}{2} \cdot 0{,}50 \cdot 8{,}31 \cdot 100$.`,
            r`$\Delta U \approx 623\ \mathrm{J}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một bàn là điện (coi như một điện trở thuần) được cắm vào ổ điện xoay chiều có điện áp hiệu dụng $220\ \mathrm{V}$. Đồ thị biểu diễn cường độ dòng điện $i$ chạy qua bàn là theo thời gian $t$ như hình bên.`,
      figure: r`<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 110H326"/><path d="M320 106l8 4-8 4"/><path d="M50 200V18"/><path d="M46 24l4-8 4 8"/><path d="M82.5 107v6M115 107v6M147.5 107v6M180 107v6M212.5 107v6M245 107v6M277.5 107v6M310 107v6"/><path d="M46 50h4M46 80h4M46 140h4M46 170h4"/><path d="M50 50H310M50 170H310" stroke-dasharray="3 4" stroke-width="1"/><polyline stroke-width="2" points="50.0,110.0 56.5,91.5 63.0,74.7 69.5,61.5 76.0,52.9 82.5,50.0 89.0,52.9 95.5,61.5 102.0,74.7 108.5,91.5 115.0,110.0 121.5,128.5 128.0,145.3 134.5,158.5 141.0,167.1 147.5,170.0 154.0,167.1 160.5,158.5 167.0,145.3 173.5,128.5 180.0,110.0 186.5,91.5 193.0,74.7 199.5,61.5 206.0,52.9 212.5,50.0 219.0,52.9 225.5,61.5 232.0,74.7 238.5,91.5 245.0,110.0 251.5,128.5 258.0,145.3 264.5,158.5 271.0,167.1 277.5,170.0 284.0,167.1 290.5,158.5 297.0,145.3 303.5,128.5 310.0,110.0"/></g><text x="112" y="126" text-anchor="end">10</text><text x="184" y="126">20</text><text x="242" y="126" text-anchor="end">30</text><text x="314" y="126">40</text><text x="298" y="100">t (ms)</text><text x="42" y="54" text-anchor="end">4</text><text x="42" y="84" text-anchor="end">2</text><text x="42" y="114" text-anchor="end">0</text><text x="42" y="144" text-anchor="end">−2</text><text x="42" y="174" text-anchor="end">−4</text><text x="58" y="16">i (A)</text></svg>`,
      statements: [
        {
          text: r`Cường độ dòng điện hiệu dụng chạy qua bàn là bằng $4\ \mathrm{A}$.`,
          answer: false,
          explain: r`Đồ thị cho biết cường độ dòng điện cực đại là $I_0 = 4\ \mathrm{A}$. Cường độ hiệu dụng là $I = \dfrac{I_0}{\sqrt{2}} = \dfrac{4}{\sqrt{2}} \approx 2{,}83\ \mathrm{A}$.`,
        },
        {
          text: r`Dòng điện này có chu kì $20\ \mathrm{ms}$ và tần số $50\ \mathrm{Hz}$.`,
          answer: true,
          explain: r`Trên đồ thị, dòng điện lặp lại như cũ sau mỗi $20\ \mathrm{ms}$ nên $T = 0{,}020\ \mathrm{s}$. Tần số $f = \dfrac{1}{T} = \dfrac{1}{0{,}020} = 50\ \mathrm{Hz}$.`,
        },
        {
          text: r`Biểu thức của cường độ dòng điện là $i = 4\cos\left(100\pi t - \dfrac{\pi}{2}\right)$ ($i$ tính bằng $\mathrm{A}$, $t$ tính bằng $\mathrm{s}$).`,
          answer: true,
          steps: [
            r`Biên độ: $I_0 = 4\ \mathrm{A}$. Tần số góc: $\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{0{,}020} = 100\pi\ \mathrm{rad/s}$.`,
            r`Tại $t = 0$: $i = 0$ và $i$ đang tăng, nên $\cos\varphi = 0$ và pha ban đầu là $\varphi = -\dfrac{\pi}{2}$.`,
            r`Thử lại: tại $t = 5\ \mathrm{ms}$, $i = 4\cos\left(\dfrac{\pi}{2} - \dfrac{\pi}{2}\right) = 4\ \mathrm{A}$, khớp với đồ thị.`,
            r`Vậy $i = 4\cos\left(100\pi t - \dfrac{\pi}{2}\right)\ \mathrm{A}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nhiệt lượng bàn là toả ra trong $10$ phút khoảng $528\ \mathrm{kJ}$.`,
          answer: false,
          steps: [
            r`Cường độ hiệu dụng: $I = \dfrac{4}{\sqrt{2}} \approx 2{,}83\ \mathrm{A}$.`,
            r`Bàn là là điện trở thuần nên công suất toả nhiệt: $\mathcal{P} = UI = 220 \cdot 2{,}83 \approx 622\ \mathrm{W}$.`,
            r`Trong $10$ phút $= 600\ \mathrm{s}$: $Q = \mathcal{P}t \approx 622 \cdot 600 \approx 373\,000\ \mathrm{J} = 373\ \mathrm{kJ}$.`,
            r`Giá trị $528\ \mathrm{kJ}$ là do lấy cường độ cực đại $4\ \mathrm{A}$ thay cho cường độ hiệu dụng. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Polonium $^{210}_{84}\mathrm{Po}$ là chất phóng xạ $\alpha$ có chu kì bán rã $138{,}4$ ngày, biến đổi thành hạt nhân chì bền. Ban đầu có một mẫu $^{210}_{84}\mathrm{Po}$ nguyên chất khối lượng $42\ \mathrm{mg}$. Lấy khối lượng mol của các hạt nhân tính theo $\mathrm{g/mol}$ bằng số khối của chúng. Coi toàn bộ chì tạo thành đều nằm lại trong mẫu.`,
      statements: [
        {
          text: r`Phương trình phân rã là $^{210}_{84}\mathrm{Po} \to {}^{4}_{2}\mathrm{He} + {}^{206}_{82}\mathrm{Pb}$.`,
          answer: true,
          explain: r`Hạt $\alpha$ là hạt nhân $^{4}_{2}\mathrm{He}$. Bảo toàn số khối: $210 = 4 + 206$. Bảo toàn điện tích: $84 = 2 + 82$. Hạt nhân con là $^{206}_{82}\mathrm{Pb}$.`,
        },
        {
          text: r`Sau $276{,}8$ ngày, số hạt nhân $^{210}_{84}\mathrm{Po}$ còn lại bằng $25\,\%$ số hạt nhân ban đầu.`,
          answer: true,
          steps: [
            r`$276{,}8$ ngày $= 2 \cdot 138{,}4$ ngày, tức là $2$ chu kì bán rã.`,
            r`$\dfrac{N}{N_0} = \dfrac{1}{2^2} = \dfrac{1}{4} = 25\,\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Sau $415{,}2$ ngày, tỉ số giữa số hạt nhân chì tạo thành và số hạt nhân $^{210}_{84}\mathrm{Po}$ còn lại trong mẫu bằng $8$.`,
          answer: false,
          steps: [
            r`$415{,}2$ ngày $= 3 \cdot 138{,}4$ ngày, tức là $3$ chu kì bán rã.`,
            r`Số hạt Po còn lại: $N = \dfrac{N_0}{2^3} = \dfrac{N_0}{8}$.`,
            r`Mỗi hạt Po phân rã tạo ra một hạt chì, nên số hạt chì là $N_0 - \dfrac{N_0}{8} = \dfrac{7N_0}{8}$.`,
            r`Tỉ số: $\dfrac{7N_0/8}{N_0/8} = 7$, không phải $8$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Sau $415{,}2$ ngày, khối lượng chì tạo thành trong mẫu khoảng $36{,}1\ \mathrm{mg}$.`,
          answer: true,
          steps: [
            r`Sau $3$ chu kì, phần Po đã phân rã là $1 - \dfrac{1}{8} = \dfrac{7}{8}$, ứng với khối lượng Po $\dfrac{7}{8} \cdot 42 = 36{,}75\ \mathrm{mg}$.`,
            r`Số mol chì tạo thành bằng số mol Po đã phân rã: $n = \dfrac{36{,}75 \cdot 10^{-3}}{210} = 1{,}75 \cdot 10^{-4}\ \mathrm{mol}$.`,
            r`Mỗi hạt chì nhẹ hơn hạt Po (số khối $206$ so với $210$): $m_{Pb} = 1{,}75 \cdot 10^{-4} \cdot 206 \approx 0{,}03605\ \mathrm{g}$.`,
            r`$m_{Pb} \approx 36{,}1\ \mathrm{mg}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Một bình nước nóng có công suất $2\,500\ \mathrm{W}$ chứa $30\ \mathrm{kg}$ nước ở $20\,^\circ\mathrm{C}$. Nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Bỏ qua mọi hao phí nhiệt. Sau bao nhiêu phút kể từ khi bật bình thì nước trong bình đạt $60\,^\circ\mathrm{C}$ (làm tròn kết quả đến hàng phần mười)?`,
      answer: "33,6",
      steps: [
        r`Nhiệt lượng nước cần nhận: $Q = mc\Delta t = 30 \cdot 4\,200 \cdot (60 - 20) = 5{,}04 \cdot 10^6\ \mathrm{J}$.`,
        r`Không có hao phí nên $Q = \mathcal{P}t$.`,
        r`$t = \dfrac{Q}{\mathcal{P}} = \dfrac{5{,}04 \cdot 10^6}{2\,500} = 2\,016\ \mathrm{s}$.`,
        r`Đổi ra phút: $t = \dfrac{2\,016}{60} = 33{,}6$ phút.`,
      ],
    },
    {
      q: r`Một lượng khí lí tưởng xác định biến đổi từ trạng thái (1) sang trạng thái (2) theo đồ thị $p$ – $V$ như hình bên. Nhiệt độ của khí ở trạng thái (1) là $300\ \mathrm{K}$. Nhiệt độ của khí ở trạng thái (2) là bao nhiêu độ C?`,
      figure: r`<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 185H306"/><path d="M300 181l8 4-8 4"/><path d="M50 185V22"/><path d="M46 28l4-8 4 8"/><path d="M90 185v4M130 185v4M170 185v4M210 185v4M250 185v4"/><path d="M46 145h4M46 105h4M46 65h4"/><path d="M170 105L250 65" stroke-width="2"/><path d="M203 82.5l11 0.5-7 8.5" stroke-width="1.5"/><path d="M50 105H170V185M50 65H250V185" stroke-dasharray="3 4" stroke-width="1"/></g><circle cx="170" cy="105" r="3"/><circle cx="250" cy="65" r="3"/><text x="50" y="203" text-anchor="middle">0</text><text x="90" y="203" text-anchor="middle">1</text><text x="130" y="203" text-anchor="middle">2</text><text x="170" y="203" text-anchor="middle">3</text><text x="210" y="203" text-anchor="middle">4</text><text x="250" y="203" text-anchor="middle">5</text><text x="282" y="203">V (lít)</text><text x="40" y="149" text-anchor="end">1</text><text x="40" y="109" text-anchor="end">2</text><text x="40" y="69" text-anchor="end">3</text><text x="58" y="20">p (10⁵ Pa)</text><text x="176" y="122">(1)</text><text x="256" y="60">(2)</text></svg>`,
      answer: "477",
      steps: [
        r`Đọc đồ thị: trạng thái (1) có $p_1 = 2 \cdot 10^5\ \mathrm{Pa}$, $V_1 = 3$ lít; trạng thái (2) có $p_2 = 3 \cdot 10^5\ \mathrm{Pa}$, $V_2 = 5$ lít.`,
        r`Lượng khí không đổi nên $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$.`,
        r`$T_2 = T_1 \cdot \dfrac{p_2V_2}{p_1V_1} = 300 \cdot \dfrac{3 \cdot 5}{2 \cdot 3} = 750\ \mathrm{K}$.`,
        r`Đổi sang độ C: $t_2 = 750 - 273 = 477\,^\circ\mathrm{C}$.`,
      ],
    },
    {
      q: r`Một ống thuỷ tinh dài, tiết diện đều, một đầu kín, một đầu hở. Trong ống có một cột thuỷ ngân dài $15\ \mathrm{cm}$ giam một cột không khí. Khi ống đặt thẳng đứng, miệng ống hướng lên, cột không khí dài $24\ \mathrm{cm}$ (hình a). Áp suất khí quyển là $75\ \mathrm{cmHg}$. Lật ống thật chậm để miệng ống hướng xuống (hình b); thuỷ ngân không chảy ra ngoài và nhiệt độ không đổi. Khi đó cột không khí trong ống dài bao nhiêu cm?`,
      figure: r`<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none"><rect x="80" y="102" width="20" height="38" opacity="0.55"/><rect x="220" y="110" width="20" height="38" opacity="0.55"/><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M80 40V200H100V40"/><path d="M220 190V20H240V190"/><path d="M80 102H100M80 140H100M220 110H240M220 148H240"/><path d="M112 102V140M108 102h8M108 140h8M112 140V200M108 200h8" stroke-width="1"/><path d="M252 110V148M248 110h8M248 148h8M252 20V110M248 20h8" stroke-width="1"/></g><text x="120" y="125">15 cm</text><text x="120" y="174">24 cm</text><text x="260" y="133">15 cm</text><text x="260" y="69">? cm</text><text x="14" y="125">thuỷ ngân</text><text x="50" y="174">khí</text><text x="196" y="69">khí</text><text x="90" y="222" text-anchor="middle">Hình a</text><text x="230" y="222" text-anchor="middle">Hình b</text></svg>`,
      answer: "36",
      steps: [
        r`Miệng ống hướng lên: khí bị cột thuỷ ngân đè thêm, $p_1 = 75 + 15 = 90\ \mathrm{cmHg}$, chiều dài $l_1 = 24\ \mathrm{cm}$.`,
        r`Miệng ống hướng xuống: khí quyển phải đỡ cả cột thuỷ ngân, $p_2 = 75 - 15 = 60\ \mathrm{cmHg}$.`,
        r`Nhiệt độ không đổi, tiết diện ống đều nên thể tích tỉ lệ với chiều dài. Định luật Boyle: $p_1l_1 = p_2l_2$.`,
        r`$l_2 = \dfrac{p_1l_1}{p_2} = \dfrac{90 \cdot 24}{60} = 36\ \mathrm{cm}$.`,
      ],
    },
    {
      q: r`Đồng vị $^{24}_{11}\mathrm{Na}$ phóng xạ $\beta^-$ với chu kì bán rã $15{,}0$ giờ, tạo thành hạt nhân $^{24}_{12}\mathrm{Mg}$ bền. Ban đầu có một mẫu $^{24}_{11}\mathrm{Na}$ nguyên chất. Sau bao nhiêu giờ thì số hạt nhân $^{24}_{12}\mathrm{Mg}$ tạo thành gấp $4$ lần số hạt nhân $^{24}_{11}\mathrm{Na}$ còn lại trong mẫu (làm tròn kết quả đến hàng phần mười)?`,
      answer: "34,8",
      steps: [
        r`Số hạt Na còn lại: $N = N_0 \cdot 2^{-t/T}$. Số hạt Mg tạo thành bằng số hạt Na đã phân rã: $N_0 - N$.`,
        r`Điều kiện: $N_0 - N = 4N$, suy ra $N_0 = 5N$, tức là $2^{t/T} = 5$.`,
        r`$\dfrac{t}{T} = \log_2 5 \approx 2{,}322$.`,
        r`$t \approx 2{,}322 \cdot 15{,}0 \approx 34{,}8$ giờ.`,
      ],
    },
    {
      q: r`Một thanh kim loại thẳng dài $25\ \mathrm{cm}$, khối lượng $14\ \mathrm{g}$, được treo nằm ngang bằng hai sợi dây dẫn mảnh, nhẹ, dài bằng nhau, trong một từ trường đều có vectơ cảm ứng từ thẳng đứng, độ lớn $0{,}20\ \mathrm{T}$. Khi cho dòng điện không đổi chạy qua thanh, thanh lệch sang một bên và nằm cân bằng ở vị trí mà hai dây treo hợp với phương thẳng đứng một góc $35^\circ$ (hình bên vẽ nhìn dọc theo thanh). Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Cường độ dòng điện chạy qua thanh là bao nhiêu ampe (làm tròn kết quả đến hàng phần trăm)?`,
      figure: r`<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor" stroke="none"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M90 28H210" stroke-width="3"/><path d="M150 28V180" stroke-dasharray="4 4" stroke-width="1"/><path d="M150 28L224.6 134.5" stroke-width="2"/><circle cx="230" cy="142" r="9"/><path d="M224 136l12 12M236 136l-12 12"/><path d="M150 76A48 48 0 0 0 177.5 67.3" stroke-width="1"/><path d="M50 190V60M46 68l4-8 4 8M290 190V60M286 68l4-8 4 8" /></g><text x="158" y="92">35°</text><text x="58" y="76">B</text><text x="298" y="76">B</text><text x="230" y="172" text-anchor="middle">thanh</text><text x="200" y="80">dây treo</text></svg>`,
      answer: "1,92",
      steps: [
        r`Thanh chịu ba lực: trọng lực $P = mg$ thẳng đứng hướng xuống; lực từ $F = BIL$ nằm ngang (vuông góc với thanh và với $\vec{B}$ thẳng đứng); lực căng của hai dây dọc theo dây.`,
        r`Thanh cân bằng nên hợp lực của $\vec{P}$ và $\vec{F}$ phải nằm dọc theo dây treo. Suy ra $\tan\alpha = \dfrac{F}{P} = \dfrac{BIL}{mg}$.`,
        r`Trọng lực: $P = mg = 0{,}014 \cdot 9{,}8 = 0{,}1372\ \mathrm{N}$.`,
        r`Lực từ: $F = P\tan 35^\circ = 0{,}1372 \cdot 0{,}7002 \approx 0{,}0961\ \mathrm{N}$.`,
        r`$I = \dfrac{F}{BL} = \dfrac{0{,}0961}{0{,}20 \cdot 0{,}25} \approx 1{,}92\ \mathrm{A}$.`,
      ],
    },
    {
      q: r`Một bình cách nhiệt chứa $300\ \mathrm{g}$ nước và $50\ \mathrm{g}$ nước đá đang cân bằng nhiệt ở $0\,^\circ\mathrm{C}$. Người ta dẫn từ từ hơi nước ở $100\,^\circ\mathrm{C}$ vào bình. Toàn bộ hơi nước dẫn vào đều ngưng tụ thành nước. Nước đá tan hết, sau đó nước trong bình nóng dần lên. Khi nhiệt độ của nước trong bình đạt $30\,^\circ\mathrm{C}$ thì ngừng dẫn hơi. Cho nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$, nhiệt hoá hơi riêng của nước ở $100\,^\circ\mathrm{C}$ là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Bỏ qua nhiệt lượng bình hấp thụ. Khối lượng hơi nước đã dẫn vào bình là bao nhiêu gam (làm tròn kết quả đến hàng phần mười)?`,
      answer: "23,8",
      steps: [
        r`Nước đá tan hết ở $0\,^\circ\mathrm{C}$ cần: $Q_1 = \lambda m_1 = 3{,}34 \cdot 10^5 \cdot 0{,}050 = 16\,700\ \mathrm{J}$.`,
        r`Sau đó cả $0{,}300 + 0{,}050 = 0{,}350\ \mathrm{kg}$ nước nóng từ $0\,^\circ\mathrm{C}$ lên $30\,^\circ\mathrm{C}$: $Q_2 = 0{,}350 \cdot 4\,200 \cdot 30 = 44\,100\ \mathrm{J}$.`,
        r`Tổng nhiệt lượng thu vào: $Q_{thu} = 16\,700 + 44\,100 = 60\,800\ \mathrm{J}$.`,
        r`Mỗi kilôgam hơi toả nhiệt khi ngưng tụ rồi nguội từ $100\,^\circ\mathrm{C}$ xuống $30\,^\circ\mathrm{C}$: $L + c \cdot 70 = 2{,}26 \cdot 10^6 + 4\,200 \cdot 70 = 2{,}554 \cdot 10^6\ \mathrm{J}$.`,
        r`Cân bằng nhiệt: $m_h \cdot 2{,}554 \cdot 10^6 = 60\,800$, suy ra $m_h \approx 0{,}0238\ \mathrm{kg}$.`,
        r`Khối lượng hơi nước đã dẫn vào khoảng $23{,}8\ \mathrm{g}$.`,
      ],
    },
  ],
};

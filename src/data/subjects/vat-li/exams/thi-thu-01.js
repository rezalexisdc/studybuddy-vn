// Đề thi thử tốt nghiệp THPT môn Vật lí, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

export default {
  part1: [
    {
      q: r`Quá trình một chất chuyển trực tiếp từ thể rắn sang thể khí (không qua thể lỏng) được gọi là`,
      options: [r`sự ngưng tụ.`, r`sự thăng hoa.`, r`sự nóng chảy.`, r`sự bay hơi.`],
      answer: 1,
      explain: r`Rắn chuyển thẳng sang khí là sự thăng hoa (ví dụ viên băng phiến nhỏ dần trong tủ quần áo). Nóng chảy là rắn sang lỏng, bay hơi là lỏng sang khí, ngưng tụ là khí sang lỏng.`,
    },
    {
      q: r`Cách làm nào sau đây làm tăng nội năng của một miếng kim loại bằng cách thực hiện công?`,
      options: [
        r`Thả miếng kim loại vào cốc nước nóng.`,
        r`Hơ miếng kim loại trên ngọn lửa.`,
        r`Phơi miếng kim loại ngoài trời nắng.`,
        r`Cọ xát miếng kim loại nhiều lần lên mặt bàn nhám.`,
      ],
      answer: 3,
      explain: r`Khi cọ xát, lực ma sát thực hiện công làm miếng kim loại nóng lên: đây là thực hiện công. Ba cách còn lại đều là truyền nhiệt (từ nước nóng, từ ngọn lửa, từ ánh nắng), không có lực nào thực hiện công.`,
    },
    {
      q: r`Một mẫu chì đang ở thể lỏng, có khối lượng $0{,}48\ \mathrm{kg}$, được để nguội trong không khí. Coi mẫu chì toả nhiệt ra môi trường với công suất không đổi $50\ \mathrm{W}$. Đồ thị bên cho biết nhiệt độ của mẫu chì theo thời gian. Nhiệt nóng chảy riêng của chì là`,
      figure: r`<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" font-size="12"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M45 185H332M45 185V10"/><path d="M326 181l6 4-6 4M41 16l4-6 4 6"/><path d="M75 185v4M105 185v4M135 185v4M165 185v4M195 185v4M225 185v4M255 185v4M285 185v4M315 185v4M41 153h4M41 121h4M41 89h4M41 57h4M41 25h4"/><path d="M135 80.4V185M255 80.4V185" stroke-dasharray="4 3" stroke-width="1"/><path d="M45 40.4L135 80.4H255L315 111.1" stroke-width="2"/></g><g fill="currentColor"><text x="75" y="203" text-anchor="middle">1</text><text x="105" y="203" text-anchor="middle">2</text><text x="135" y="203" text-anchor="middle">3</text><text x="165" y="203" text-anchor="middle">4</text><text x="195" y="203" text-anchor="middle">5</text><text x="225" y="203" text-anchor="middle">6</text><text x="255" y="203" text-anchor="middle">7</text><text x="285" y="203" text-anchor="middle">8</text><text x="315" y="203" text-anchor="middle">9</text><text x="36" y="189" text-anchor="end">0</text><text x="36" y="157" text-anchor="end">100</text><text x="36" y="125" text-anchor="end">200</text><text x="36" y="93" text-anchor="end">300</text><text x="36" y="61" text-anchor="end">400</text><text x="36" y="29" text-anchor="end">500</text><text x="195" y="72" text-anchor="middle">327 °C</text><text x="54" y="14">T (°C)</text><text x="336" y="217" text-anchor="end">t (phút)</text></g></svg>`,
      options: [
        r`$2{,}5 \cdot 10^4\ \mathrm{J/kg}$.`,
        r`$4{,}4 \cdot 10^4\ \mathrm{J/kg}$.`,
        r`$4{,}2 \cdot 10^2\ \mathrm{J/kg}$.`,
        r`$5{,}8 \cdot 10^3\ \mathrm{J/kg}$.`,
      ],
      answer: 0,
      steps: [
        r`Chì là chất rắn kết tinh nên đông đặc ở nhiệt độ không đổi: đoạn nằm ngang ($327\,^\circ\mathrm{C}$) là lúc chì đang đông đặc.`,
        r`Đọc đồ thị: đoạn nằm ngang kéo dài từ phút thứ $3$ đến phút thứ $7$, tức là $4$ phút $= 240\ \mathrm{s}$.`,
        r`Nhiệt lượng chì toả ra trong lúc đông đặc: $Q = Pt = 50 \cdot 240 = 12\,000\ \mathrm{J}$.`,
        r`Nhiệt lượng toả ra khi đông đặc bằng nhiệt lượng cần để làm nóng chảy: $Q = \lambda m$, nên $\lambda = \dfrac{Q}{m} = \dfrac{12\,000}{0{,}48} = 2{,}5 \cdot 10^4\ \mathrm{J/kg}$.`,
        r`Chọn $2{,}5 \cdot 10^4\ \mathrm{J/kg}$. (Lấy cả $7$ phút đầu sẽ ra $4{,}4 \cdot 10^4$; quên đổi phút ra giây sẽ ra $4{,}2 \cdot 10^2$; nhân với $m$ thay vì chia sẽ ra $5{,}8 \cdot 10^3$.)`,
      ],
    },
    {
      q: r`Nhiệt độ của một vật tăng từ $25\,^\circ\mathrm{C}$ lên $60\,^\circ\mathrm{C}$. Độ tăng nhiệt độ của vật tính theo thang Kelvin là`,
      options: [r`$308\ \mathrm{K}$.`, r`$333\ \mathrm{K}$.`, r`$35\ \mathrm{K}$.`, r`$238\ \mathrm{K}$.`],
      answer: 2,
      explain: r`Một độ chia của thang Kelvin bằng một độ chia của thang Celsius, nên độ tăng nhiệt độ là $\Delta T = \Delta t = 60 - 25 = 35\ \mathrm{K}$. Cộng thêm $273$ chỉ dùng khi đổi một nhiệt độ, không dùng cho độ chênh lệch nhiệt độ ($308\ \mathrm{K}$ là kết quả của lỗi này; $333\ \mathrm{K}$ là nhiệt độ lúc sau).`,
    },
    {
      q: r`Một ấm điện có công suất $1\,000\ \mathrm{W}$ đun $1{,}5\ \mathrm{kg}$ nước từ $20\,^\circ\mathrm{C}$ đến $100\,^\circ\mathrm{C}$. Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, bỏ qua nhiệt lượng làm nóng ấm và toả ra môi trường. Thời gian đun là`,
      options: [r`$126\ \mathrm{s}$.`, r`$630\ \mathrm{s}$.`, r`$504\ \mathrm{s}$.`, r`$336\ \mathrm{s}$.`],
      answer: 2,
      steps: [
        r`Độ tăng nhiệt độ: $\Delta t = 100 - 20 = 80\ \mathrm{K}$.`,
        r`Nhiệt lượng nước cần nhận: $Q = mc\Delta t = 1{,}5 \cdot 4\,200 \cdot 80 = 504\,000\ \mathrm{J}$.`,
        r`Thời gian đun: $t = \dfrac{Q}{P} = \dfrac{504\,000}{1\,000} = 504\ \mathrm{s}$.`,
        r`Chọn $504\ \mathrm{s}$. (Lấy $\Delta t = 100$ sẽ ra $630\ \mathrm{s}$, lấy $\Delta t = 20$ sẽ ra $126\ \mathrm{s}$.)`,
      ],
    },
    {
      q: r`Theo mô hình động học phân tử chất khí, chất khí gây ra áp suất lên thành bình là do`,
      options: [
        r`các phân tử khí chuyển động hỗn loạn va chạm vào thành bình.`,
        r`các phân tử khí hút nhau rất mạnh ở mọi khoảng cách.`,
        r`các phân tử khí đứng yên và đè lên thành bình.`,
        r`kích thước mỗi phân tử khí lớn dần khi bị nén.`,
      ],
      answer: 0,
      explain: r`Các phân tử khí chuyển động hỗn loạn không ngừng. Mỗi lần va chạm, phân tử tác dụng lực lên thành bình; rất nhiều va chạm tạo ra áp suất. Phân tử khí không đứng yên, lực hút giữa chúng rất yếu (khí lí tưởng coi như bằng không trừ lúc va chạm), và kích thước phân tử không đổi.`,
    },
    {
      q: r`Một lượng khí lí tưởng xác định có thể tích $3{,}0$ lít ở $27\,^\circ\mathrm{C}$. Đun nóng đẳng áp lượng khí này đến $127\,^\circ\mathrm{C}$ thì thể tích của nó là`,
      options: [r`$14{,}1$ lít.`, r`$2{,}25$ lít.`, r`$0{,}64$ lít.`, r`$4{,}0$ lít.`],
      answer: 3,
      steps: [
        r`Đổi nhiệt độ: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 127 + 273 = 400\ \mathrm{K}$.`,
        r`Quá trình đẳng áp (định luật Charles): $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.`,
        r`$V_2 = V_1 \cdot \dfrac{T_2}{T_1} = 3{,}0 \cdot \dfrac{400}{300} = 4{,}0$ lít.`,
        r`Chọn $4{,}0$ lít. (Dùng nhiệt độ Celsius sẽ ra $14{,}1$ lít; lật ngược tỉ số sẽ ra $2{,}25$ lít.)`,
      ],
    },
    {
      q: r`Một khối khí lí tưởng được đun nóng từ $27\,^\circ\mathrm{C}$ đến $327\,^\circ\mathrm{C}$. So với lúc đầu, động năng tịnh tiến trung bình của một phân tử khí`,
      options: [r`tăng khoảng $12$ lần.`, r`tăng $2$ lần.`, r`tăng $4$ lần.`, r`tăng $\sqrt{2}$ lần.`],
      answer: 1,
      steps: [
        r`Động năng tịnh tiến trung bình của phân tử khí: $E_\mathrm{d} = \dfrac{3}{2}kT$, tỉ lệ thuận với nhiệt độ tuyệt đối $T$.`,
        r`Đổi nhiệt độ: $T_1 = 300\ \mathrm{K}$, $T_2 = 327 + 273 = 600\ \mathrm{K}$.`,
        r`$\dfrac{E_{\mathrm{d}2}}{E_{\mathrm{d}1}} = \dfrac{T_2}{T_1} = \dfrac{600}{300} = 2$.`,
        r`Chọn tăng $2$ lần. (Lấy $327 : 27 \approx 12$ là quên đổi sang Kelvin; $\sqrt{2}$ lần là độ tăng của tốc độ, không phải của động năng.)`,
      ],
    },
    {
      q: r`Một bình thép có thể tích không đổi chứa khí (coi là khí lí tưởng) ở $27\,^\circ\mathrm{C}$, áp suất $4{,}0 \cdot 10^5\ \mathrm{Pa}$. Sau khi dùng hết một nửa lượng khí, nhiệt độ của khí trong bình là $12\,^\circ\mathrm{C}$. Áp suất của khí còn lại trong bình là`,
      options: [
        r`$1{,}9 \cdot 10^5\ \mathrm{Pa}$.`,
        r`$2{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
        r`$0{,}89 \cdot 10^5\ \mathrm{Pa}$.`,
        r`$3{,}8 \cdot 10^5\ \mathrm{Pa}$.`,
      ],
      answer: 0,
      steps: [
        r`Lượng khí thay đổi nên dùng phương trình $pV = nRT$ cho từng trạng thái.`,
        r`Lúc đầu: $p_1 V = nRT_1$ với $T_1 = 300\ \mathrm{K}$. Lúc sau: $p_2 V = \dfrac{n}{2} R T_2$ với $T_2 = 12 + 273 = 285\ \mathrm{K}$.`,
        r`Chia hai phương trình: $\dfrac{p_2}{p_1} = \dfrac{1}{2} \cdot \dfrac{T_2}{T_1} = \dfrac{1}{2} \cdot \dfrac{285}{300} = 0{,}475$.`,
        r`$p_2 = 0{,}475 \cdot 4{,}0 \cdot 10^5 = 1{,}9 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Chọn $1{,}9 \cdot 10^5\ \mathrm{Pa}$. (Bỏ qua thay đổi nhiệt độ sẽ ra $2{,}0 \cdot 10^5$; quên rằng lượng khí còn một nửa sẽ ra $3{,}8 \cdot 10^5$.)`,
      ],
    },
    {
      q: r`Một đoạn dây dẫn thẳng dài $10\ \mathrm{cm}$ mang dòng điện $5\ \mathrm{A}$ đặt trong từ trường đều có cảm ứng từ $0{,}2\ \mathrm{T}$. Đoạn dây hợp với các đường sức từ một góc $30^\circ$. Lực từ tác dụng lên đoạn dây có độ lớn là`,
      options: [r`$0{,}1\ \mathrm{N}$.`, r`$0{,}087\ \mathrm{N}$.`, r`$5\ \mathrm{N}$.`, r`$0{,}05\ \mathrm{N}$.`],
      answer: 3,
      steps: [
        r`Đổi đơn vị: $L = 10\ \mathrm{cm} = 0{,}1\ \mathrm{m}$.`,
        r`Lực từ: $F = BIL\sin\alpha$, với $\alpha = 30^\circ$ là góc giữa dây và đường sức từ.`,
        r`$F = 0{,}2 \cdot 5 \cdot 0{,}1 \cdot \sin 30^\circ = 0{,}05\ \mathrm{N}$.`,
        r`Chọn $0{,}05\ \mathrm{N}$. (Quên $\sin\alpha$ sẽ ra $0{,}1\ \mathrm{N}$; dùng $\cos 30^\circ$ sẽ ra $0{,}087\ \mathrm{N}$; quên đổi cm sẽ ra $5\ \mathrm{N}$.)`,
      ],
    },
    {
      q: r`Một dây dẫn thẳng đặt vuông góc với mặt phẳng hình vẽ, nằm giữa cực N (bên trái) và cực S (bên phải) của một nam châm. Dòng điện trong dây có chiều đi vào trong mặt phẳng hình vẽ (kí hiệu vòng tròn có dấu chéo). Lực từ tác dụng lên dây dẫn`,
      figure: r`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" font-size="14"><g stroke="currentColor" stroke-width="1.5" fill="none"><rect x="20" y="40" width="70" height="100"/><rect x="230" y="40" width="70" height="100"/><path d="M90 60H230M90 120H230" stroke-width="1"/><path d="M156 55l8 5-8 5M156 115l8 5-8 5" stroke-width="1"/><circle cx="160" cy="90" r="11" stroke-width="2"/><path d="M152 82l16 16M168 82l-16 16" stroke-width="2"/></g><g fill="currentColor"><text x="55" y="95" text-anchor="middle" font-size="18">N</text><text x="265" y="95" text-anchor="middle" font-size="18">S</text><text x="178" y="86">I</text><text x="160" y="24" text-anchor="middle">phía trên</text><text x="160" y="170" text-anchor="middle">phía dưới</text></g></svg>`,
      options: [
        r`hướng lên phía trên của hình vẽ.`,
        r`hướng xuống phía dưới của hình vẽ.`,
        r`hướng sang trái, về phía cực N.`,
        r`hướng sang phải, về phía cực S.`,
      ],
      answer: 1,
      steps: [
        r`Bên ngoài nam châm, đường sức từ đi ra từ cực N và đi vào cực S, nên ở chỗ đặt dây, cảm ứng từ $\vec{B}$ hướng từ trái sang phải.`,
        r`Lực từ luôn vuông góc với cả dây dẫn và $\vec{B}$, nên nó chỉ có thể hướng lên trên hoặc xuống dưới. Loại hai phương án sang trái và sang phải.`,
        r`Dùng quy tắc bàn tay trái: để lòng bàn tay hướng sang trái (đường sức từ đâm vào lòng bàn tay), bốn ngón tay chỉ vào trong mặt phẳng hình vẽ (chiều dòng điện).`,
        r`Khi đó ngón cái choãi ra chỉ xuống dưới. Vậy lực từ hướng xuống phía dưới của hình vẽ.`,
      ],
    },
    {
      q: r`Điện áp giữa hai đầu một đoạn mạch là $u = 220\sqrt{2}\cos(100\pi t)\ (\mathrm{V})$, với $t$ tính bằng giây. Giá trị hiệu dụng và tần số của điện áp này lần lượt là`,
      options: [
        r`$220\sqrt{2}\ \mathrm{V}$ và $100\ \mathrm{Hz}$.`,
        r`$220\ \mathrm{V}$ và $100\ \mathrm{Hz}$.`,
        r`$220\ \mathrm{V}$ và $50\ \mathrm{Hz}$.`,
        r`$220\sqrt{2}\ \mathrm{V}$ và $50\ \mathrm{Hz}$.`,
      ],
      answer: 2,
      explain: r`Giá trị cực đại là $U_0 = 220\sqrt{2}\ \mathrm{V}$ nên giá trị hiệu dụng là $U = \dfrac{U_0}{\sqrt{2}} = 220\ \mathrm{V}$. Tần số góc $\omega = 100\pi\ \mathrm{rad/s}$ nên $f = \dfrac{\omega}{2\pi} = 50\ \mathrm{Hz}$. $220\sqrt{2}\ \mathrm{V}$ là giá trị cực đại, không phải hiệu dụng; $100\ \mathrm{Hz}$ là nhầm $\omega = 100\pi$ với $\pi f$.`,
    },
    {
      q: r`Phát biểu nào sau đây về sóng điện từ là đúng?`,
      options: [
        r`Sóng điện từ truyền được trong chân không.`,
        r`Sóng điện từ là sóng dọc.`,
        r`Tại mỗi điểm, điện trường và từ trường của sóng dao động vuông pha với nhau.`,
        r`Sóng điện từ không mang năng lượng.`,
      ],
      answer: 0,
      explain: r`Sóng điện từ là điện từ trường lan truyền trong không gian, không cần môi trường vật chất nên truyền được trong chân không. Nó là sóng ngang (vectơ cường độ điện trường và vectơ cảm ứng từ đều vuông góc với phương truyền), tại mỗi điểm điện trường và từ trường dao động cùng pha, và sóng có mang năng lượng (ví dụ ánh nắng làm nóng mặt đất).`,
    },
    {
      q: r`Một cuộn dây có $200$ vòng, mỗi vòng có diện tích $20\ \mathrm{cm^2}$, đặt trong từ trường đều sao cho các đường sức từ vuông góc với mặt phẳng các vòng dây. Cảm ứng từ giảm đều từ $0{,}5\ \mathrm{T}$ xuống $0{,}1\ \mathrm{T}$ trong $0{,}04\ \mathrm{s}$. Suất điện động cảm ứng trong cuộn dây có độ lớn là`,
      options: [r`$5\ \mathrm{V}$.`, r`$4\ \mathrm{V}$.`, r`$0{,}02\ \mathrm{V}$.`, r`$0{,}16\ \mathrm{V}$.`],
      answer: 1,
      steps: [
        r`Đổi đơn vị: $S = 20\ \mathrm{cm^2} = 20 \cdot 10^{-4}\ \mathrm{m^2}$.`,
        r`Độ biến thiên cảm ứng từ có độ lớn: $|\Delta B| = 0{,}5 - 0{,}1 = 0{,}4\ \mathrm{T}$.`,
        r`Độ biến thiên từ thông qua cả cuộn dây: $|\Delta\Phi| = N S |\Delta B| = 200 \cdot 20 \cdot 10^{-4} \cdot 0{,}4 = 0{,}16\ \mathrm{Wb}$.`,
        r`Suất điện động cảm ứng: $|e| = \dfrac{|\Delta\Phi|}{\Delta t} = \dfrac{0{,}16}{0{,}04} = 4\ \mathrm{V}$.`,
        r`Chọn $4\ \mathrm{V}$. (Lấy $0{,}5\ \mathrm{T}$ thay cho độ biến thiên sẽ ra $5\ \mathrm{V}$; quên số vòng dây sẽ ra $0{,}02\ \mathrm{V}$.)`,
      ],
    },
    {
      q: r`Số neutron trong hạt nhân $^{226}_{88}\mathrm{Ra}$ là`,
      options: [r`$88$.`, r`$226$.`, r`$314$.`, r`$138$.`],
      answer: 3,
      explain: r`Hạt nhân $^{A}_{Z}\mathrm{X}$ có $Z$ proton và $N = A - Z$ neutron. Ở đây $N = 226 - 88 = 138$. Số $88$ là số proton, $226$ là số nucleon.`,
    },
    {
      q: r`Hạt nhân polonium phóng xạ theo phương trình $^{210}_{84}\mathrm{Po} \to {}^{206}_{82}\mathrm{Pb} + \mathrm{X}$. Hạt $\mathrm{X}$ là`,
      options: [r`electron.`, r`positron.`, r`hạt nhân $^{4}_{2}\mathrm{He}$.`, r`neutron.`],
      answer: 2,
      explain: r`Bảo toàn số nucleon: $A = 210 - 206 = 4$. Bảo toàn điện tích: $Z = 84 - 82 = 2$. Vậy $\mathrm{X}$ là $^{4}_{2}\mathrm{He}$ (hạt $\alpha$). Electron, positron và neutron đều không có số nucleon bằng $4$.`,
    },
    {
      q: r`Đồng vị phóng xạ $^{131}_{53}\mathrm{I}$ dùng trong y học có chu kì bán rã khoảng $8$ ngày. Sau $24$ ngày, số hạt nhân $^{131}_{53}\mathrm{I}$ đã phân rã gấp bao nhiêu lần số hạt nhân $^{131}_{53}\mathrm{I}$ còn lại trong mẫu?`,
      options: [r`$3$ lần.`, r`$8$ lần.`, r`$6$ lần.`, r`$7$ lần.`],
      answer: 3,
      steps: [
        r`Số chu kì bán rã đã trôi qua: $\dfrac{t}{T} = \dfrac{24}{8} = 3$.`,
        r`Số hạt nhân còn lại: $N = N_0 \cdot 2^{-3} = \dfrac{N_0}{8}$.`,
        r`Số hạt nhân đã phân rã: $\Delta N = N_0 - \dfrac{N_0}{8} = \dfrac{7N_0}{8}$.`,
        r`Tỉ số: $\dfrac{\Delta N}{N} = 7$. Chọn $7$ lần. ($8$ lần là tỉ số giữa số hạt ban đầu và số hạt còn lại; $3$ chỉ là số chu kì.)`,
      ],
    },
    {
      q: r`Đại lượng đặc trưng cho mức độ bền vững của hạt nhân là`,
      options: [
        r`năng lượng liên kết riêng.`,
        r`năng lượng liên kết.`,
        r`độ hụt khối.`,
        r`số nucleon.`,
      ],
      answer: 0,
      explain: r`Năng lượng liên kết riêng (năng lượng liên kết tính cho một nucleon) càng lớn thì hạt nhân càng bền vững. Năng lượng liên kết và độ hụt khối của hạt nhân nặng thường lớn chỉ vì có nhiều nucleon, nên không dùng để so sánh độ bền: ví dụ $^{235}_{92}\mathrm{U}$ có năng lượng liên kết lớn hơn $^{56}_{26}\mathrm{Fe}$ nhưng kém bền hơn.`,
    },
  ],

  part2: [
    {
      q: r`Một lượng không khí (coi là khí lí tưởng) được giữ trong một xilanh nằm ngang nhờ một pit-tông có diện tích $S = 50\ \mathrm{cm^2}$, pit-tông trượt không ma sát. Áp suất khí quyển bên ngoài là $1{,}0 \cdot 10^5\ \mathrm{Pa}$. Ban đầu cột khí dài $24\ \mathrm{cm}$ và có nhiệt độ $27\,^\circ\mathrm{C}$. Dùng dây đốt truyền cho khí nhiệt lượng $140\ \mathrm{J}$ thì khí giãn nở chậm, đẩy pit-tông dịch ra $8\ \mathrm{cm}$ rồi dừng lại (hình bên). Trong quá trình đó áp suất của khí luôn bằng áp suất khí quyển.`,
      figure: r`<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" font-size="13"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M300 50H40V120H300"/><rect x="190" y="52" width="14" height="66" fill="currentColor" fill-opacity="0.35"/><path d="M204 85H280" stroke-width="3"/><rect x="240" y="52" width="14" height="66" stroke-dasharray="4 3" stroke-width="1.2"/><path d="M40 78h14l4-8 6 16 6-16 6 16 6-16 4 8M40 96h46v-18" stroke-width="1.5"/><path d="M190 134H240M234 130l6 4-6 4M190 128v12M240 128v12" stroke-width="1.2"/><path d="M40 134H190M46 130l-6 4 6 4M184 130l6 4-6 4M40 128v12" stroke-width="1.2"/><path d="M318 85H286M292 81l-6 4 6 4" stroke-width="1.2"/></g><g fill="currentColor"><text x="120" y="76" text-anchor="middle">khí</text><text x="46" y="66" font-size="12">dây đốt</text><text x="197" y="40" text-anchor="middle">pit-tông</text><text x="115" y="156" text-anchor="middle">24 cm</text><text x="215" y="156" text-anchor="middle">8 cm</text><text x="310" y="74" text-anchor="middle">p₀</text></g></svg>`,
      statements: [
        {
          text: r`Trong quá trình giãn nở, khí trong xilanh nhận công từ pit-tông.`,
          answer: false,
          explain: r`Khí giãn nở, đẩy pit-tông dịch ra ngoài, nên chính khí thực hiện công lên pit-tông. Khí chỉ nhận công khi bị nén.`,
        },
        {
          text: r`Công mà khí thực hiện khi đẩy pit-tông có độ lớn $40\ \mathrm{J}$.`,
          answer: true,
          steps: [
            r`Đổi đơn vị: $S = 50\ \mathrm{cm^2} = 5{,}0 \cdot 10^{-3}\ \mathrm{m^2}$, $d = 8\ \mathrm{cm} = 0{,}08\ \mathrm{m}$.`,
            r`Lực khí đẩy pit-tông: $F = pS = 1{,}0 \cdot 10^5 \cdot 5{,}0 \cdot 10^{-3} = 500\ \mathrm{N}$.`,
            r`Công khí thực hiện: $A' = Fd = 500 \cdot 0{,}08 = 40\ \mathrm{J}$.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nội năng của khí tăng thêm $180\ \mathrm{J}$.`,
          answer: false,
          steps: [
            r`Định luật 1 của nhiệt động lực học: $\Delta U = Q + A$, với $Q$ là nhiệt lượng khí nhận, $A$ là công khí nhận.`,
            r`Khí nhận nhiệt: $Q = +140\ \mathrm{J}$. Khí thực hiện công $40\ \mathrm{J}$ nên $A = -40\ \mathrm{J}$.`,
            r`$\Delta U = 140 - 40 = 100\ \mathrm{J}$.`,
            r`Nội năng tăng $100\ \mathrm{J}$, không phải $180\ \mathrm{J}$ (cộng nhầm công khí thực hiện). Phát biểu sai.`,
          ],
        },
        {
          text: r`Khi pit-tông dừng lại, nhiệt độ của khí trong xilanh là $127\,^\circ\mathrm{C}$.`,
          answer: true,
          steps: [
            r`Áp suất khí không đổi nên đây là quá trình đẳng áp: $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.`,
            r`Tiết diện xilanh không đổi nên thể tích tỉ lệ với chiều dài cột khí: $l_1 = 24\ \mathrm{cm}$, $l_2 = 24 + 8 = 32\ \mathrm{cm}$.`,
            r`$T_1 = 27 + 273 = 300\ \mathrm{K}$ nên $T_2 = T_1 \cdot \dfrac{l_2}{l_1} = 300 \cdot \dfrac{32}{24} = 400\ \mathrm{K}$.`,
            r`$t_2 = 400 - 273 = 127\,^\circ\mathrm{C}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một bọt khí nhỏ hình thành ở đáy một hồ nước sâu $20\ \mathrm{m}$ rồi nổi dần lên mặt nước. Ở đáy hồ, bọt khí có thể tích $2{,}0\ \mathrm{mm^3}$ và nhiệt độ của nước là $7\,^\circ\mathrm{C}$; ở sát mặt hồ, nhiệt độ của nước là $27\,^\circ\mathrm{C}$. Áp suất khí quyển là $1{,}0 \cdot 10^5\ \mathrm{Pa}$, khối lượng riêng của nước là $1\,000\ \mathrm{kg/m^3}$, lấy $g = 10\ \mathrm{m/s^2}$. Coi khí trong bọt là khí lí tưởng có lượng không đổi, luôn có nhiệt độ bằng nhiệt độ của nước xung quanh và có áp suất bằng áp suất của nước ở cùng độ sâu.`,
      statements: [
        {
          text: r`Áp suất của khí trong bọt khi ở đáy hồ là $3{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
          answer: true,
          steps: [
            r`Áp suất ở độ sâu $h$: $p = p_0 + \rho g h$.`,
            r`$\rho g h = 1\,000 \cdot 10 \cdot 20 = 2{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
            r`$p_1 = 1{,}0 \cdot 10^5 + 2{,}0 \cdot 10^5 = 3{,}0 \cdot 10^5\ \mathrm{Pa}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trong lúc bọt khí nổi lên, mật độ phân tử khí (số phân tử trong một đơn vị thể tích) trong bọt tăng dần.`,
          answer: false,
          explain: r`Càng lên cao, áp suất càng giảm và nhiệt độ càng tăng, nên thể tích bọt khí tăng dần. Số phân tử khí không đổi mà thể tích tăng, nên mật độ phân tử giảm dần chứ không tăng.`,
        },
        {
          text: r`Nếu nhiệt độ của nước ở mọi độ sâu đều là $7\,^\circ\mathrm{C}$ thì khi lên đến sát mặt hồ, bọt khí có thể tích $6{,}0\ \mathrm{mm^3}$.`,
          answer: true,
          steps: [
            r`Nhiệt độ không đổi nên dùng định luật Boyle: $p_1 V_1 = p_2 V_2$.`,
            r`Ở đáy: $p_1 = 3{,}0 \cdot 10^5\ \mathrm{Pa}$, $V_1 = 2{,}0\ \mathrm{mm^3}$. Ở sát mặt hồ: $p_2 = p_0 = 1{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
            r`$V_2 = V_1 \cdot \dfrac{p_1}{p_2} = 2{,}0 \cdot 3 = 6{,}0\ \mathrm{mm^3}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Với nhiệt độ của nước như đề bài cho ($7\,^\circ\mathrm{C}$ ở đáy, $27\,^\circ\mathrm{C}$ ở sát mặt hồ), thể tích của bọt khí khi lên đến sát mặt hồ xấp xỉ $5{,}6\ \mathrm{mm^3}$.`,
          answer: false,
          steps: [
            r`Cả áp suất và nhiệt độ đều thay đổi nên dùng phương trình trạng thái: $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$.`,
            r`$T_1 = 7 + 273 = 280\ \mathrm{K}$, $T_2 = 27 + 273 = 300\ \mathrm{K}$.`,
            r`$V_2 = V_1 \cdot \dfrac{p_1}{p_2} \cdot \dfrac{T_2}{T_1} = 2{,}0 \cdot 3 \cdot \dfrac{300}{280} \approx 6{,}4\ \mathrm{mm^3}$.`,
            r`Nước ở mặt hồ ấm hơn nên bọt khí phải nở to hơn $6{,}0\ \mathrm{mm^3}$. Kết quả $5{,}6\ \mathrm{mm^3}$ là do lật ngược tỉ số nhiệt độ. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Hai thanh ray kim loại song song, nằm ngang, cách nhau $0{,}4\ \mathrm{m}$, hai đầu bên trái nối với một điện trở $R = 2\ \Omega$. Thanh kim loại MN đặt vuông góc với hai ray và luôn tiếp xúc với chúng. Cả hệ đặt trong từ trường đều có cảm ứng từ $B = 0{,}5\ \mathrm{T}$, các đường sức từ thẳng đứng (vuông góc với mặt phẳng chứa hai ray, hình bên nhìn từ trên xuống). Người ta kéo thanh MN trượt đều sang phải với tốc độ $5\ \mathrm{m/s}$. Bỏ qua điện trở của thanh MN, của hai ray và bỏ qua ma sát.`,
      figure: r`<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" font-size="13"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M50 50H310M50 150H310" stroke-width="2"/><path d="M50 50V82M50 118V150"/><rect x="42" y="82" width="16" height="36"/><path d="M200 36V164" stroke-width="5"/><path d="M204 100H250M243 95l7 5-7 5" stroke-width="2"/><g stroke-width="1.2"><path d="M96 71l8 8M104 71l-8 8M146 71l8 8M154 71l-8 8M266 71l8 8M274 71l-8 8M96 121l8 8M104 121l-8 8M146 121l8 8M154 121l-8 8M266 121l8 8M274 121l-8 8"/></g></g><g fill="currentColor"><text x="28" y="105" text-anchor="middle">R</text><text x="200" y="28" text-anchor="middle">M</text><text x="200" y="182" text-anchor="middle">N</text><text x="256" y="96">v</text><text x="125" y="105" text-anchor="middle">B</text><text x="300" y="40" text-anchor="end" font-size="12">ray</text><text x="300" y="170" text-anchor="end" font-size="12">ray</text></g></svg>`,
      statements: [
        {
          text: r`Khi thanh MN chuyển động, từ thông qua mạch kín tạo bởi thanh MN, hai ray và điện trở $R$ biến thiên, nên trong mạch có dòng điện cảm ứng.`,
          answer: true,
          explain: r`Thanh MN trượt sang phải làm diện tích của mạch kín tăng dần, nên từ thông $\Phi = BS$ qua mạch tăng dần. Từ thông qua mạch kín biến thiên thì trong mạch xuất hiện dòng điện cảm ứng.`,
        },
        {
          text: r`Suất điện động cảm ứng trong mạch có độ lớn $1{,}0\ \mathrm{V}$.`,
          answer: true,
          steps: [
            r`Trong thời gian $\Delta t$, thanh đi được $v\Delta t$ nên diện tích mạch tăng $\Delta S = l v \Delta t$, với $l = 0{,}4\ \mathrm{m}$.`,
            r`Độ biến thiên từ thông: $\Delta\Phi = B\Delta S = B l v \Delta t$.`,
            r`Suất điện động cảm ứng: $|e| = \dfrac{\Delta\Phi}{\Delta t} = Blv = 0{,}5 \cdot 0{,}4 \cdot 5 = 1{,}0\ \mathrm{V}$.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Lực từ tác dụng lên thanh MN có độ lớn $0{,}1\ \mathrm{N}$ và cùng chiều với chiều chuyển động của thanh.`,
          answer: false,
          steps: [
            r`Cường độ dòng điện cảm ứng: $I = \dfrac{|e|}{R} = \dfrac{1{,}0}{2} = 0{,}5\ \mathrm{A}$.`,
            r`Độ lớn lực từ lên thanh MN (thanh vuông góc với $\vec{B}$): $F = BIl = 0{,}5 \cdot 0{,}5 \cdot 0{,}4 = 0{,}1\ \mathrm{N}$. Độ lớn này đúng.`,
            r`Theo định luật Lenz, dòng điện cảm ứng có tác dụng chống lại nguyên nhân sinh ra nó, tức là chống lại chuyển động của thanh.`,
            r`Vậy lực từ ngược chiều chuyển động của thanh (hướng sang trái), không phải cùng chiều. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu kéo thanh MN trượt đều với tốc độ $10\ \mathrm{m/s}$ thì công suất toả nhiệt trên điện trở $R$ là $1{,}0\ \mathrm{W}$.`,
          answer: false,
          steps: [
            r`Suất điện động mới: $|e| = Blv = 0{,}5 \cdot 0{,}4 \cdot 10 = 2{,}0\ \mathrm{V}$.`,
            r`Cường độ dòng điện: $I = \dfrac{2{,}0}{2} = 1{,}0\ \mathrm{A}$.`,
            r`Công suất toả nhiệt: $P = I^2 R = 1{,}0^2 \cdot 2 = 2{,}0\ \mathrm{W}$.`,
            r`Lúc tốc độ là $5\ \mathrm{m/s}$, công suất là $0{,}5^2 \cdot 2 = 0{,}5\ \mathrm{W}$. Tốc độ tăng $2$ lần thì công suất tăng $4$ lần (thành $2{,}0\ \mathrm{W}$), không phải $2$ lần. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một máy xạ trị dùng nguồn phóng xạ $^{60}_{27}\mathrm{Co}$. Lúc mới lắp ($t = 0$), nguồn có độ phóng xạ $H_0 = 2{,}0 \cdot 10^{14}\ \mathrm{Bq}$. Đồ thị bên cho biết độ phóng xạ $H$ của nguồn theo thời gian $t$. Lấy $\ln 2 \approx 0{,}693$.`,
      figure: r`<svg viewBox="0 0 340 225" xmlns="http://www.w3.org/2000/svg" font-size="12"><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M45 185H326M45 185V20"/><path d="M320 181l6 4-6 4M41 26l4-6 4 6"/><path d="M129.3 185v4M213.6 185v4M298 185v4M41 150h4M41 115h4M41 80h4M41 45h4"/><path d="M45 115H129.3V185M45 150H213.6V185M45 167.5H298V185" stroke-dasharray="4 3" stroke-width="1"/><path d="M45 45L61 62.3L77 77.4L93 90.6L109 102.3L125 112.5L141 121.4L157 129.2L173 136.1L189 142.1L205 147.4L221 152.1L237 156.1L253 159.7L269 162.8L285 165.5L301 167.9" stroke-width="2" stroke-linejoin="round"/></g><g fill="currentColor"><text x="36" y="189" text-anchor="end">0</text><text x="36" y="171" text-anchor="end">0,25</text><text x="36" y="154" text-anchor="end">0,5</text><text x="36" y="119" text-anchor="end">1,0</text><text x="36" y="84" text-anchor="end">1,5</text><text x="36" y="49" text-anchor="end">2,0</text><text x="129.3" y="203" text-anchor="middle">5,27</text><text x="213.6" y="203" text-anchor="middle">10,54</text><text x="298" y="203" text-anchor="middle">15,81</text><text x="52" y="16">H (10¹⁴ Bq)</text><text x="336" y="220" text-anchor="end">t (năm)</text></g></svg>`,
      statements: [
        {
          text: r`Tại mỗi thời điểm, độ phóng xạ của nguồn tỉ lệ thuận với số hạt nhân $^{60}_{27}\mathrm{Co}$ còn lại trong nguồn ở thời điểm đó.`,
          answer: true,
          explain: r`Độ phóng xạ $H = \lambda N$, trong đó hằng số phóng xạ $\lambda$ không đổi với một đồng vị. Vì vậy $H$ tỉ lệ thuận với số hạt nhân $N$ chưa phân rã.`,
        },
        {
          text: r`Từ đồ thị suy ra chu kì bán rã của $^{60}_{27}\mathrm{Co}$ là $5{,}27$ năm.`,
          answer: true,
          steps: [
            r`Chu kì bán rã là thời gian để độ phóng xạ giảm còn một nửa.`,
            r`Lúc đầu $H_0 = 2{,}0 \cdot 10^{14}\ \mathrm{Bq}$, một nửa là $1{,}0 \cdot 10^{14}\ \mathrm{Bq}$.`,
            r`Gióng trên đồ thị: $H = 1{,}0 \cdot 10^{14}\ \mathrm{Bq}$ ứng với $t = 5{,}27$ năm. (Kiểm tra: sau $10{,}54$ năm, $H$ còn $0{,}5 \cdot 10^{14}\ \mathrm{Bq}$, lại giảm một nửa.)`,
            r`Vậy $T = 5{,}27$ năm. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Hằng số phóng xạ của $^{60}_{27}\mathrm{Co}$ xấp xỉ $0{,}19\ \text{năm}^{-1}$.`,
          answer: false,
          steps: [
            r`Hằng số phóng xạ: $\lambda = \dfrac{\ln 2}{T}$.`,
            r`$\lambda = \dfrac{0{,}693}{5{,}27} \approx 0{,}13\ \text{năm}^{-1}$.`,
            r`Giá trị $0{,}19\ \text{năm}^{-1}$ là $\dfrac{1}{T}$, tức là quên nhân $\ln 2$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Thời gian mỗi lần chiếu xạ phải tỉ lệ nghịch với độ phóng xạ của nguồn để người bệnh nhận cùng một liều. Nếu lúc nguồn mới lắp, mỗi lần chiếu kéo dài $2{,}0$ phút thì sau $3{,}1$ năm sử dụng, mỗi lần chiếu phải kéo dài khoảng $3{,}0$ phút (làm tròn đến hàng phần mười).`,
          answer: true,
          steps: [
            r`Độ phóng xạ sau thời gian $t$: $H = H_0 \cdot 2^{-t/T}$.`,
            r`Sau $3{,}1$ năm: $\dfrac{H}{H_0} = 2^{-3{,}1/5{,}27} \approx 2^{-0{,}588} \approx 0{,}665$.`,
            r`Thời gian chiếu tỉ lệ nghịch với $H$: $\Delta t = 2{,}0 \cdot \dfrac{H_0}{H} = \dfrac{2{,}0}{0{,}665} \approx 3{,}01$ phút.`,
            r`Làm tròn đến hàng phần mười được $3{,}0$ phút. Phát biểu đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Một bạn học sinh tự làm nhiệt kế bằng một ống thuỷ tinh nhỏ chứa chất lỏng màu. Cột chất lỏng dài $4{,}0\ \mathrm{cm}$ khi nhúng nhiệt kế vào nước đá đang tan ($0\,^\circ\mathrm{C}$) và dài $24{,}0\ \mathrm{cm}$ khi đặt trong hơi nước đang sôi ($100\,^\circ\mathrm{C}$). Coi chiều dài cột chất lỏng tăng đều theo nhiệt độ. Khi cột chất lỏng dài $11{,}5\ \mathrm{cm}$ thì nhiệt độ đo được là bao nhiêu $^\circ\mathrm{C}$? (Kết quả làm tròn đến hàng phần mười.)`,
      answer: "37,5",
      steps: [
        r`Từ $0\,^\circ\mathrm{C}$ đến $100\,^\circ\mathrm{C}$, cột chất lỏng dài thêm $24{,}0 - 4{,}0 = 20{,}0\ \mathrm{cm}$.`,
        r`Vậy mỗi $1\ \mathrm{cm}$ ứng với $\dfrac{100}{20{,}0} = 5\,^\circ\mathrm{C}$.`,
        r`Khi cột dài $11{,}5\ \mathrm{cm}$, nó dài hơn mức $0\,^\circ\mathrm{C}$ là $11{,}5 - 4{,}0 = 7{,}5\ \mathrm{cm}$.`,
        r`Nhiệt độ: $t = 7{,}5 \cdot 5 = 37{,}5\,^\circ\mathrm{C}$. Đáp án: $37{,}5$.`,
      ],
    },
    {
      q: r`Một cốc cách nhiệt chứa $300\ \mathrm{g}$ nước ở $30\,^\circ\mathrm{C}$. Thả vào cốc $150\ \mathrm{g}$ nước đá ở $-10\,^\circ\mathrm{C}$. Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$, của nước đá là $2\,100\ \mathrm{J/(kg \cdot K)}$, nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$. Bỏ qua sự trao đổi nhiệt với cốc và môi trường. Khi có cân bằng nhiệt, khối lượng nước đá còn lại trong cốc là bao nhiêu gam? (Kết quả làm tròn đến hàng đơn vị.)`,
      answer: "46",
      steps: [
        r`Nhiệt lượng lớn nhất mà nước có thể toả ra (khi nguội đến $0\,^\circ\mathrm{C}$): $Q_1 = 0{,}3 \cdot 4\,200 \cdot 30 = 37\,800\ \mathrm{J}$.`,
        r`Nhiệt lượng để nước đá nóng từ $-10\,^\circ\mathrm{C}$ lên $0\,^\circ\mathrm{C}$: $Q_2 = 0{,}15 \cdot 2\,100 \cdot 10 = 3\,150\ \mathrm{J}$.`,
        r`Nhiệt lượng để toàn bộ nước đá tan hết: $Q_3 = 0{,}15 \cdot 3{,}34 \cdot 10^5 = 50\,100\ \mathrm{J}$.`,
        r`Vì $Q_2 < Q_1 < Q_2 + Q_3$ nên nước đá chỉ tan một phần, nhiệt độ cân bằng là $0\,^\circ\mathrm{C}$.`,
        r`Nhiệt lượng dùng để làm tan đá: $Q_1 - Q_2 = 37\,800 - 3\,150 = 34\,650\ \mathrm{J}$.`,
        r`Khối lượng đá đã tan: $m = \dfrac{34\,650}{3{,}34 \cdot 10^5} \approx 0{,}1037\ \mathrm{kg} = 103{,}7\ \mathrm{g}$.`,
        r`Khối lượng đá còn lại: $150 - 103{,}7 = 46{,}3\ \mathrm{g} \approx 46\ \mathrm{g}$. Đáp án: $46$.`,
      ],
    },
    {
      q: r`Một quả bóng có dung tích $2{,}5$ lít đang chứa không khí ở áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$. Dùng một bơm tay để bơm thêm không khí vào bóng: mỗi lần bơm đưa được $125\ \mathrm{cm^3}$ không khí ở áp suất $1{,}0 \cdot 10^5\ \mathrm{Pa}$ vào bóng. Coi dung tích của bóng và nhiệt độ của không khí không đổi trong lúc bơm. Cần bơm bao nhiêu lần để áp suất không khí trong bóng đạt $2{,}5 \cdot 10^5\ \mathrm{Pa}$?`,
      answer: "30",
      steps: [
        r`Xét toàn bộ lượng khí cuối cùng nằm trong bóng: gồm khí có sẵn ($2{,}5$ lít) và khí của $n$ lần bơm ($n \cdot 0{,}125$ lít), đều ở áp suất $p_0 = 1{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Lượng khí này bị nén đẳng nhiệt vào thể tích $V = 2{,}5$ lít với áp suất $p = 2{,}5 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Định luật Boyle: $p_0 (2{,}5 + 0{,}125n) = p \cdot 2{,}5$.`,
        r`$2{,}5 + 0{,}125n = 2{,}5 \cdot 2{,}5 = 6{,}25$ nên $0{,}125n = 3{,}75$.`,
        r`$n = \dfrac{3{,}75}{0{,}125} = 30$ lần. Đáp án: $30$.`,
      ],
    },
    {
      q: r`Một khung dây dẫn phẳng gồm $100$ vòng, mỗi vòng có diện tích $50\ \mathrm{cm^2}$, quay đều $50$ vòng mỗi giây quanh một trục nằm trong mặt phẳng khung và vuông góc với các đường sức của một từ trường đều có cảm ứng từ $0{,}2\ \mathrm{T}$. Suất điện động cực đại trong khung dây là bao nhiêu vôn? (Lấy $\pi \approx 3{,}14$; kết quả làm tròn đến hàng phần mười.)`,
      answer: "31,4",
      steps: [
        r`Đổi đơn vị: $S = 50\ \mathrm{cm^2} = 5{,}0 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`Tần số góc: $\omega = 2\pi f = 2\pi \cdot 50 = 100\pi\ \mathrm{rad/s}$.`,
        r`Từ thông cực đại qua khung: $\Phi_0 = NBS = 100 \cdot 0{,}2 \cdot 5{,}0 \cdot 10^{-3} = 0{,}1\ \mathrm{Wb}$.`,
        r`Suất điện động cực đại: $E_0 = \omega\Phi_0 = 100\pi \cdot 0{,}1 = 10\pi \approx 31{,}4\ \mathrm{V}$. Đáp án: $31{,}4$.`,
      ],
    },
    {
      q: r`Hạt nhân neon $^{20}_{10}\mathrm{Ne}$ có khối lượng $19{,}98695\ \mathrm{amu}$. Biết khối lượng của proton là $1{,}00728\ \mathrm{amu}$, của neutron là $1{,}00866\ \mathrm{amu}$ và $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Năng lượng liên kết riêng của hạt nhân $^{20}_{10}\mathrm{Ne}$ là bao nhiêu MeV/nucleon? (Kết quả làm tròn đến hàng phần trăm.)`,
      answer: "8,03",
      steps: [
        r`Hạt nhân $^{20}_{10}\mathrm{Ne}$ có $10$ proton và $20 - 10 = 10$ neutron.`,
        r`Tổng khối lượng các nucleon riêng rẽ: $10 \cdot 1{,}00728 + 10 \cdot 1{,}00866 = 10{,}0728 + 10{,}0866 = 20{,}1594\ \mathrm{amu}$.`,
        r`Độ hụt khối: $\Delta m = 20{,}1594 - 19{,}98695 = 0{,}17245\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_\mathrm{lk} = \Delta m c^2 = 0{,}17245 \cdot 931{,}5 \approx 160{,}6\ \mathrm{MeV}$.`,
        r`Năng lượng liên kết riêng: $\dfrac{E_\mathrm{lk}}{A} = \dfrac{160{,}6}{20} \approx 8{,}03\ \mathrm{MeV/nucleon}$. Đáp án: $8{,}03$.`,
      ],
    },
    {
      q: r`Trong một thiết kế nhà máy điện nhiệt hạch, mỗi phản ứng $^{2}_{1}\mathrm{H} + {}^{3}_{1}\mathrm{H} \to {}^{4}_{2}\mathrm{He} + {}^{1}_{0}\mathrm{n}$ toả ra năng lượng $17{,}6\ \mathrm{MeV}$. Nhà máy có công suất phát điện $600\ \mathrm{MW}$ và $30\%$ năng lượng toả ra từ các phản ứng được chuyển thành điện năng. Biết $1\ \mathrm{MeV} = 1{,}6 \cdot 10^{-13}\ \mathrm{J}$, $N_\mathrm{A} = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$, khối lượng mol của $^{2}_{1}\mathrm{H}$ là $2\ \mathrm{g/mol}$ và của $^{3}_{1}\mathrm{H}$ là $3\ \mathrm{g/mol}$. Tổng khối lượng $^{2}_{1}\mathrm{H}$ và $^{3}_{1}\mathrm{H}$ mà nhà máy tiêu thụ trong một ngày ($86\,400\ \mathrm{s}$) là bao nhiêu kilôgam? (Kết quả làm tròn đến hàng phần trăm.)`,
      answer: "0,51",
      steps: [
        r`Điện năng phát ra trong một ngày: $W = Pt = 600 \cdot 10^6 \cdot 86\,400 = 5{,}184 \cdot 10^{13}\ \mathrm{J}$.`,
        r`Năng lượng các phản ứng phải toả ra: $E = \dfrac{W}{0{,}30} = 1{,}728 \cdot 10^{14}\ \mathrm{J}$.`,
        r`Năng lượng của một phản ứng: $17{,}6 \cdot 1{,}6 \cdot 10^{-13} = 2{,}816 \cdot 10^{-12}\ \mathrm{J}$.`,
        r`Số phản ứng trong một ngày: $N = \dfrac{1{,}728 \cdot 10^{14}}{2{,}816 \cdot 10^{-12}} \approx 6{,}136 \cdot 10^{25}$.`,
        r`Số mol phản ứng: $\dfrac{N}{N_\mathrm{A}} = \dfrac{6{,}136 \cdot 10^{25}}{6{,}02 \cdot 10^{23}} \approx 101{,}9\ \mathrm{mol}$.`,
        r`Mỗi phản ứng dùng một hạt nhân $^{2}_{1}\mathrm{H}$ và một hạt nhân $^{3}_{1}\mathrm{H}$, nên mỗi mol phản ứng tiêu thụ $2 + 3 = 5\ \mathrm{g}$ nhiên liệu.`,
        r`Khối lượng nhiên liệu: $m = 101{,}9 \cdot 5 \approx 510\ \mathrm{g} = 0{,}51\ \mathrm{kg}$. Đáp án: $0{,}51$.`,
      ],
    },
  ],
};

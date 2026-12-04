// Đề luyện thi tốt nghiệp THPT môn Vật lí, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

// Đồ thị nhiệt độ – thời gian khi đun băng phiến (dùng cho câu 3 và câu 4 phần I).
// Gốc (50,180); 20 px = 1 phút; 1,4 px = 1 °C. Các điểm: (0;20) (4;80) (10;80) (12;100).
const meltGraph = r`<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none">
<g stroke="currentColor" stroke-width="1.5" fill="none">
<path d="M50 180H322M50 180V22"/>
<path d="M90 180v4M130 180v4M170 180v4M210 180v4M250 180v4M290 180v4M46 152h4M46 124h4M46 96h4M46 68h4M46 40h4"/>
<path d="M50 68H130M130 68V180M250 68V180M290 40V180M50 40H290" stroke-dasharray="4 4" stroke-width="1"/>
<path d="M50 152L130 68H250L290 40" stroke-width="2.2"/>
</g>
<path d="M322 176l8 4-8 4zM46 22l4-8 4 8z"/>
<g text-anchor="middle"><text x="90" y="198">2</text><text x="130" y="198">4</text><text x="170" y="198">6</text><text x="210" y="198">8</text><text x="250" y="198">10</text><text x="290" y="198">12</text><text x="300" y="214">t (phút)</text></g>
<g text-anchor="end"><text x="42" y="184">0</text><text x="42" y="156">20</text><text x="42" y="128">40</text><text x="42" y="100">60</text><text x="42" y="72">80</text><text x="42" y="44">100</text></g>
<text x="60" y="18">Nhiệt độ (°C)</text>
</svg>`;

// Đồ thị V – T: gốc (50,180); 0,5 px = 1 K; 40 px = 1 lít. (1) = (300 K; 2 L), (2) = (450 K; 3 L).
const vtGraph = r`<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none">
<g stroke="currentColor" stroke-width="1.5" fill="none">
<path d="M50 180H322M50 180V22"/>
<path d="M125 180v4M200 180v4M275 180v4M46 140h4M46 100h4M46 60h4"/>
<path d="M50 100H200M200 100V180M50 60H275M275 60V180" stroke-dasharray="4 4" stroke-width="1"/>
<path d="M50 180L200 100" stroke-dasharray="6 4"/>
<path d="M200 100L275 60" stroke-width="2.2"/>
</g>
<circle cx="200" cy="100" r="3.5"/><circle cx="275" cy="60" r="3.5"/>
<path d="M322 176l8 4-8 4zM46 22l4-8 4 8z"/>
<g text-anchor="middle"><text x="125" y="198">150</text><text x="200" y="198">300</text><text x="275" y="198">450</text><text x="305" y="214">T (K)</text><text x="196" y="90">(1)</text><text x="275" y="48">(2)</text></g>
<g text-anchor="end"><text x="42" y="194">0</text><text x="42" y="144">1</text><text x="42" y="104">2</text><text x="42" y="64">3</text></g>
<text x="60" y="18">V (lít)</text>
</svg>`;

// Đồ thị u – t: gốc (40,100); 6,5 px = 1 ms; 5 px = 1 V. u = 12 sin(2πt/20 ms).
const acGraph = r`<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none">
<g stroke="currentColor" stroke-width="1.5" fill="none">
<path d="M40 100H322M40 186V22"/>
<path d="M105 96v8M170 96v8M235 96v8M300 96v8M36 40h4M36 160h4"/>
<path d="M40 40H300M40 160H300" stroke-dasharray="4 4" stroke-width="1"/>
<polyline stroke-width="2.2" points="40,100 43.3,90.6 46.5,81.5 49.8,72.8 53,64.7 56.3,57.6 59.5,51.5 62.8,46.5 66,42.9 69.3,40.7 72.5,40 75.8,40.7 79,42.9 82.3,46.5 85.5,51.5 88.8,57.6 92,64.7 95.3,72.8 98.5,81.5 101.8,90.6 105,100 108.3,109.4 111.5,118.5 114.8,127.2 118,135.3 121.3,142.4 124.5,148.5 127.8,153.5 131,157.1 134.3,159.3 137.5,160 140.8,159.3 144,157.1 147.3,153.5 150.5,148.5 153.8,142.4 157,135.3 160.3,127.2 163.5,118.5 166.8,109.4 170,100 173.3,90.6 176.5,81.5 179.8,72.8 183,64.7 186.3,57.6 189.5,51.5 192.8,46.5 196,42.9 199.3,40.7 202.5,40 205.8,40.7 209,42.9 212.3,46.5 215.5,51.5 218.8,57.6 222,64.7 225.3,72.8 228.5,81.5 231.8,90.6 235,100 238.3,109.4 241.5,118.5 244.8,127.2 248,135.3 251.3,142.4 254.5,148.5 257.8,153.5 261,157.1 264.3,159.3 267.5,160 270.8,159.3 274,157.1 277.3,153.5 280.5,148.5 283.8,142.4 287,135.3 290.3,127.2 293.5,118.5 296.8,109.4 300,100"/>
</g>
<path d="M322 96l8 4-8 4zM36 22l4-8 4 8z"/>
<g text-anchor="middle"><text x="114" y="91">10</text><text x="177" y="118">20</text><text x="244" y="91">30</text><text x="307" y="118">40</text><text x="308" y="88">t (ms)</text></g>
<g text-anchor="end"><text x="32" y="44">12</text><text x="32" y="104">0</text><text x="32" y="164">−12</text></g>
<text x="50" y="18">u (V)</text>
</svg>`;

// Sơ đồ "cân dòng điện": nam châm chữ U đặt trên cân, đoạn dây dẫn vuông góc với mặt phẳng hình vẽ.
const balanceFig = r`<svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="currentColor" stroke="none">
<g stroke="currentColor" stroke-width="1.8" fill="none">
<rect x="60" y="182" width="190" height="36" rx="4"/>
<rect x="125" y="191" width="60" height="18" rx="2" stroke-width="1.2"/>
<rect x="80" y="172" width="150" height="10"/>
<path d="M95 72H125V142H185V72H215V172H95Z"/>
<path d="M131 100H145M165 100H179M131 118H172" stroke-width="1.3"/>
<path d="M161 97L250 62M215 150L262 158M250 195L260 195" stroke-width="1"/>
</g>
<path d="M171 114l9 4-9 4z"/>
<circle cx="155" cy="100" r="6"/>
<g text-anchor="middle" font-size="14" font-weight="bold"><text x="110" y="112">N</text><text x="200" y="112">S</text></g>
<text x="155" y="135" text-anchor="middle">B</text>
<text x="155" y="205" text-anchor="middle" font-size="11">g</text>
<text x="254" y="60">đoạn dây dẫn</text>
<text x="254" y="74">(giữ cố định)</text>
<text x="266" y="158">nam châm</text>
<text x="266" y="172">chữ U</text>
<text x="264" y="199">cân điện tử</text>
</svg>`;

export default {
  part1: [
    {
      q: r`Ở thể rắn, các phân tử`,
      options: [
        r`chuyển động hỗn loạn, không có vị trí cân bằng.`,
        r`dao động quanh các vị trí cân bằng xác định.`,
        r`dao động quanh các vị trí cân bằng luôn dịch chuyển.`,
        r`đứng yên hoàn toàn tại vị trí của mình.`,
      ],
      answer: 1,
      explain: r`Trong chất rắn, lực liên kết giữa các phân tử rất mạnh nên mỗi phân tử chỉ dao động quanh một vị trí cân bằng xác định. Vị trí cân bằng luôn dịch chuyển là đặc điểm của chất lỏng; chuyển động hỗn loạn là của chất khí. Phân tử không bao giờ đứng yên hoàn toàn.`,
    },
    {
      q: r`Một lượng khí trong xilanh nhận nhiệt lượng $250\ \mathrm{J}$ và giãn nở, thực hiện công $100\ \mathrm{J}$ đẩy pit-tông. Độ biến thiên nội năng của lượng khí là`,
      options: [r`$150\ \mathrm{J}$.`, r`$350\ \mathrm{J}$.`, r`$-150\ \mathrm{J}$.`, r`$-350\ \mathrm{J}$.`],
      answer: 0,
      steps: [
        r`Định luật 1 của nhiệt động lực học: $\Delta U = A + Q$.`,
        r`Khí nhận nhiệt nên $Q = +250\ \mathrm{J}$.`,
        r`Khí thực hiện công (không phải nhận công) nên $A = -100\ \mathrm{J}$.`,
        r`$\Delta U = -100 + 250 = 150\ \mathrm{J}$. Nếu quên dấu trừ của $A$ sẽ ra $350\ \mathrm{J}$, là sai.`,
      ],
    },
    {
      q: r`Người ta đun nóng đều một lượng băng phiến (một chất rắn kết tinh). Đồ thị bên cho biết nhiệt độ của băng phiến theo thời gian. Nhiệt độ nóng chảy của băng phiến là`,
      figure: meltGraph,
      options: [r`$20\,^\circ\mathrm{C}$.`, r`$100\,^\circ\mathrm{C}$.`, r`$80\,^\circ\mathrm{C}$.`, r`$60\,^\circ\mathrm{C}$.`],
      answer: 2,
      explain: r`Chất rắn kết tinh nóng chảy ở một nhiệt độ xác định: trong lúc nóng chảy, nhiệt độ không đổi dù vẫn được đun. Trên đồ thị, đó là đoạn nằm ngang ở $80\,^\circ\mathrm{C}$. Còn $20\,^\circ\mathrm{C}$ là nhiệt độ lúc bắt đầu đun, $100\,^\circ\mathrm{C}$ là nhiệt độ lúc ngừng đo.`,
    },
    {
      q: r`Người ta đun nóng đều một lượng băng phiến (một chất rắn kết tinh). Đồ thị bên cho biết nhiệt độ của băng phiến theo thời gian. Quá trình nóng chảy của băng phiến kéo dài trong`,
      figure: meltGraph,
      options: [r`$4$ phút.`, r`$6$ phút.`, r`$10$ phút.`, r`$12$ phút.`],
      answer: 1,
      steps: [
        r`Băng phiến nóng chảy trong lúc nhiệt độ không đổi, tức là trên đoạn nằm ngang của đồ thị.`,
        r`Đoạn nằm ngang bắt đầu ở phút thứ $4$ và kết thúc ở phút thứ $10$.`,
        r`Thời gian nóng chảy: $10 - 4 = 6$ phút. ($10$ phút là thời điểm nóng chảy xong, không phải thời gian nóng chảy.)`,
      ],
    },
    {
      q: r`Nhiệt hoá hơi riêng của nước ở $100\,^\circ\mathrm{C}$ là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Nhiệt lượng cần cung cấp để $200\ \mathrm{g}$ nước ở $100\,^\circ\mathrm{C}$ hoá hơi hoàn toàn ở nhiệt độ đó là`,
      options: [
        r`$1{,}13 \cdot 10^4\ \mathrm{J}$.`,
        r`$4{,}52 \cdot 10^8\ \mathrm{J}$.`,
        r`$1{,}13 \cdot 10^7\ \mathrm{J}$.`,
        r`$4{,}52 \cdot 10^5\ \mathrm{J}$.`,
      ],
      answer: 3,
      steps: [
        r`Đổi đơn vị: $m = 200\ \mathrm{g} = 0{,}2\ \mathrm{kg}$.`,
        r`Nhiệt lượng hoá hơi: $Q = Lm$.`,
        r`$Q = 2{,}26 \cdot 10^6 \cdot 0{,}2 = 4{,}52 \cdot 10^5\ \mathrm{J}$. Nếu quên đổi gam ra kilôgam sẽ ra $4{,}52 \cdot 10^8\ \mathrm{J}$; nếu lấy $L$ chia cho $m$ sẽ ra $1{,}13 \cdot 10^7\ \mathrm{J}$.`,
      ],
    },
    {
      q: r`Phát biểu nào sau đây không đúng với mô hình động học phân tử chất khí?`,
      options: [
        r`Kích thước phân tử khí rất nhỏ so với khoảng cách giữa chúng.`,
        r`Các phân tử khí chuyển động hỗn loạn không ngừng.`,
        r`Nhiệt độ của khí càng cao thì các phân tử khí chuyển động càng chậm.`,
        r`Các phân tử khí va chạm vào thành bình, gây ra áp suất lên thành bình.`,
      ],
      answer: 2,
      explain: r`Nhiệt độ càng cao thì các phân tử chuyển động nhiệt càng nhanh, nên phát biểu "càng chậm" là sai. Ba phát biểu còn lại đều là nội dung của mô hình động học phân tử chất khí.`,
    },
    {
      q: r`Một lượng khí lí tưởng xác định biến đổi từ trạng thái (1) sang trạng thái (2). Đồ thị thể tích $V$ theo nhiệt độ tuyệt đối $T$ là đoạn thẳng có đường kéo dài đi qua gốc toạ độ như hình bên. Đây là quá trình`,
      figure: vtGraph,
      options: [
        r`đẳng áp.`,
        r`đẳng nhiệt.`,
        r`đẳng tích.`,
        r`có cả áp suất, thể tích và nhiệt độ đều thay đổi.`,
      ],
      answer: 0,
      explain: r`Đường thẳng kéo dài qua gốc toạ độ trong hệ $(V, T)$ cho thấy $V$ tỉ lệ thuận với $T$: $\dfrac{V_1}{T_1} = \dfrac{2}{300} = \dfrac{3}{450} = \dfrac{V_2}{T_2}$. Theo phương trình trạng thái $\dfrac{pV}{T}$ không đổi nên áp suất $p$ không đổi: đây là quá trình đẳng áp (định luật Charles). Không phải đẳng nhiệt vì $T$ tăng từ $300\ \mathrm{K}$ lên $450\ \mathrm{K}$; không phải đẳng tích vì $V$ tăng từ $2$ lít lên $3$ lít.`,
    },
    {
      q: r`Một lượng khí lí tưởng có thể tích $6{,}0$ lít ở $27\,^\circ\mathrm{C}$. Đun nóng đẳng áp lượng khí này đến $127\,^\circ\mathrm{C}$. Lấy $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Thể tích của khí khi đó là`,
      options: [r`$4{,}5$ lít.`, r`$28{,}2$ lít.`, r`$1{,}3$ lít.`, r`$8{,}0$ lít.`],
      answer: 3,
      steps: [
        r`Đổi sang nhiệt độ tuyệt đối: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 127 + 273 = 400\ \mathrm{K}$.`,
        r`Quá trình đẳng áp (định luật Charles): $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.`,
        r`$V_2 = V_1 \cdot \dfrac{T_2}{T_1} = 6{,}0 \cdot \dfrac{400}{300} = 8{,}0$ lít.`,
        r`Nếu quên đổi sang kelvin sẽ ra $6{,}0 \cdot \dfrac{127}{27} \approx 28{,}2$ lít, là sai.`,
      ],
    },
    {
      q: r`Nhiệt độ tuyệt đối của một khối khí lí tưởng tăng từ $300\ \mathrm{K}$ lên $600\ \mathrm{K}$. Động năng tịnh tiến trung bình của phân tử khí`,
      options: [r`tăng $2$ lần.`, r`tăng $4$ lần.`, r`tăng $\sqrt{2}$ lần.`, r`không đổi.`],
      answer: 0,
      explain: r`Động năng tịnh tiến trung bình của phân tử khí tỉ lệ thuận với nhiệt độ tuyệt đối: $E_\mathrm{d} = \dfrac{3}{2}kT$. Khi $T$ tăng $2$ lần thì $E_\mathrm{d}$ tăng $2$ lần. Tăng $\sqrt{2}$ lần là tốc độ của phân tử, không phải động năng.`,
    },
    {
      q: r`Một đoạn dây dẫn thẳng mang dòng điện đặt trong từ trường đều, không song song với các đường sức từ. Lực từ tác dụng lên đoạn dây có phương`,
      options: [
        r`song song với đoạn dây.`,
        r`song song với các đường sức từ.`,
        r`vuông góc với cả đoạn dây và các đường sức từ.`,
        r`vuông góc với đoạn dây và song song với các đường sức từ.`,
      ],
      answer: 2,
      explain: r`Lực từ luôn vuông góc với mặt phẳng chứa đoạn dây và vectơ cảm ứng từ, nên nó vuông góc với cả đoạn dây lẫn các đường sức từ (chiều xác định bằng quy tắc bàn tay trái). Lực từ không bao giờ cùng phương với đường sức từ: đó là nhầm lẫn với lực điện trong điện trường.`,
    },
    {
      q: r`Một khung dây phẳng có diện tích $20\ \mathrm{cm^2}$ đặt trong từ trường đều có cảm ứng từ $0{,}5\ \mathrm{T}$. Mặt phẳng khung dây vuông góc với các đường sức từ. Từ thông qua khung dây có độ lớn là`,
      options: [
        r`$10\ \mathrm{Wb}$.`,
        r`$1{,}0 \cdot 10^{-3}\ \mathrm{Wb}$.`,
        r`$0\ \mathrm{Wb}$.`,
        r`$1{,}0 \cdot 10^{-1}\ \mathrm{Wb}$.`,
      ],
      answer: 1,
      steps: [
        r`Đổi đơn vị: $S = 20\ \mathrm{cm^2} = 20 \cdot 10^{-4}\ \mathrm{m^2} = 2 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`Mặt phẳng khung vuông góc với đường sức từ nên pháp tuyến của khung song song với đường sức: $\alpha = 0$, $\cos\alpha = 1$.`,
        r`$\Phi = BS\cos\alpha = 0{,}5 \cdot 2 \cdot 10^{-3} \cdot 1 = 1{,}0 \cdot 10^{-3}\ \mathrm{Wb}$.`,
        r`Nếu quên đổi $\mathrm{cm^2}$ sẽ ra $10\ \mathrm{Wb}$; nếu lấy nhầm $\alpha = 90^\circ$ sẽ ra $0$.`,
      ],
    },
    {
      q: r`Một cuộn dây dẫn kín đặt gần một nam châm thẳng. Trường hợp nào sau đây không xuất hiện dòng điện cảm ứng trong cuộn dây?`,
      options: [
        r`Đưa nam châm lại gần cuộn dây đang đứng yên.`,
        r`Kéo nam châm ra xa cuộn dây đang đứng yên.`,
        r`Đưa cuộn dây lại gần nam châm đang đứng yên.`,
        r`Giữ nam châm và cuộn dây cùng đứng yên.`,
      ],
      answer: 3,
      explain: r`Dòng điện cảm ứng chỉ xuất hiện khi từ thông qua cuộn dây kín biến thiên. Khi nam châm và cuộn dây cùng đứng yên, từ thông qua cuộn dây không đổi nên không có dòng điện cảm ứng, dù từ trường của nam châm vẫn xuyên qua cuộn dây. Ở ba trường hợp còn lại, khoảng cách giữa nam châm và cuộn dây thay đổi nên từ thông biến thiên.`,
    },
    {
      q: r`Đồ thị bên biểu diễn điện áp xoay chiều $u$ giữa hai cực của một máy phát điện nhỏ theo thời gian $t$. Tần số của điện áp này là`,
      figure: acGraph,
      options: [r`$50\ \mathrm{Hz}$.`, r`$20\ \mathrm{Hz}$.`, r`$100\ \mathrm{Hz}$.`, r`$25\ \mathrm{Hz}$.`],
      answer: 0,
      steps: [
        r`Chu kì là thời gian của một dao động toàn phần. Trên đồ thị, điện áp lặp lại như cũ sau mỗi $20\ \mathrm{ms}$.`,
        r`$T = 20\ \mathrm{ms} = 0{,}02\ \mathrm{s}$.`,
        r`Tần số: $f = \dfrac{1}{T} = \dfrac{1}{0{,}02} = 50\ \mathrm{Hz}$.`,
        r`Nếu lấy nhầm nửa chu kì ($10\ \mathrm{ms}$) sẽ ra $100\ \mathrm{Hz}$; nếu lấy cả $40\ \mathrm{ms}$ (hai chu kì) sẽ ra $25\ \mathrm{Hz}$.`,
      ],
    },
    {
      q: r`Một máy biến áp lí tưởng có cuộn sơ cấp gồm $1\,000$ vòng dây, cuộn thứ cấp gồm $50$ vòng dây. Đặt vào hai đầu cuộn sơ cấp điện áp xoay chiều có giá trị hiệu dụng $220\ \mathrm{V}$. Điện áp hiệu dụng giữa hai đầu cuộn thứ cấp để hở là`,
      options: [r`$4\,400\ \mathrm{V}$.`, r`$20\ \mathrm{V}$.`, r`$11\ \mathrm{V}$.`, r`$110\ \mathrm{V}$.`],
      answer: 2,
      steps: [
        r`Máy biến áp lí tưởng: $\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1}$.`,
        r`$U_2 = U_1 \cdot \dfrac{N_2}{N_1} = 220 \cdot \dfrac{50}{1\,000}$.`,
        r`$U_2 = 11\ \mathrm{V}$. Nếu lật ngược tỉ số vòng dây sẽ ra $4\,400\ \mathrm{V}$, là sai: cuộn thứ cấp ít vòng hơn nên đây là máy hạ áp.`,
      ],
    },
    {
      q: r`Hạt nhân $^{60}_{27}\mathrm{Co}$ có`,
      options: [
        r`$60$ proton và $27$ neutron.`,
        r`$27$ proton và $60$ neutron.`,
        r`$33$ proton và $27$ neutron.`,
        r`$27$ proton và $33$ neutron.`,
      ],
      answer: 3,
      explain: r`Trong kí hiệu $^{A}_{Z}\mathrm{X}$, $Z = 27$ là số proton, $A = 60$ là số nucleon (proton và neutron). Số neutron là $A - Z = 60 - 27 = 33$. Số $60$ là tổng số nucleon, không phải số neutron.`,
    },
    {
      q: r`Cho phản ứng hạt nhân $^{14}_{7}\mathrm{N} + {}^{4}_{2}\mathrm{He} \rightarrow {}^{17}_{8}\mathrm{O} + \mathrm{X}$. Hạt $\mathrm{X}$ là`,
      options: [r`neutron.`, r`proton.`, r`electron.`, r`hạt $\alpha$.`],
      answer: 1,
      steps: [
        r`Bảo toàn số nucleon: $14 + 4 = 17 + A$ nên $A = 1$.`,
        r`Bảo toàn điện tích: $7 + 2 = 8 + Z$ nên $Z = 1$.`,
        r`Hạt có $A = 1$, $Z = 1$ là $^{1}_{1}\mathrm{H}$, tức là proton. Neutron cũng có $A = 1$ nhưng $Z = 0$ nên không thoả mãn bảo toàn điện tích.`,
      ],
    },
    {
      q: r`Cho các tia phóng xạ đi qua vùng điện trường giữa hai bản kim loại tích điện trái dấu. Tia nào sau đây không bị lệch?`,
      options: [r`Tia $\alpha$.`, r`Tia $\beta^-$.`, r`Tia $\gamma$.`, r`Tia $\beta^+$.`],
      answer: 2,
      explain: r`Tia $\gamma$ là sóng điện từ có bước sóng rất ngắn (dòng photon), không mang điện nên không bị lệch trong điện trường. Tia $\alpha$ (hạt nhân $^{4}_{2}\mathrm{He}$) và tia $\beta^+$ (positron) mang điện dương, tia $\beta^-$ (electron) mang điện âm nên đều bị lệch.`,
    },
    {
      q: r`Sau khoảng thời gian bằng $3$ chu kì bán rã, số hạt nhân chưa phân rã của một mẫu chất phóng xạ bằng bao nhiêu phần trăm số hạt nhân ban đầu?`,
      options: [r`$12{,}5\%$.`, r`$87{,}5\%$.`, r`$33{,}3\%$.`, r`$25\%$.`],
      answer: 0,
      steps: [
        r`Cứ sau mỗi chu kì bán rã, số hạt nhân chưa phân rã giảm còn một nửa.`,
        r`Sau $3$ chu kì: $\dfrac{N}{N_0} = \dfrac{1}{2^3} = \dfrac{1}{8}$.`,
        r`$\dfrac{1}{8} = 12{,}5\%$. Còn $87{,}5\%$ là phần đã phân rã; $33{,}3\%$ là do chia nhầm cho $3$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Để đo nhiệt dung riêng của nước, một nhóm học sinh đổ $0{,}15\ \mathrm{kg}$ nước vào nhiệt lượng kế rồi nhúng một dây nung vào nước. Dây nung nối với nguồn điện qua một oát kế. Trong suốt thí nghiệm, oát kế chỉ $18{,}0\ \mathrm{W}$. Các bạn khuấy nhẹ nước và ghi nhiệt độ của nước theo thời gian như bảng dưới. Khi tính toán, nhóm coi toàn bộ nhiệt lượng dây nung toả ra đều làm nóng nước.`,
      table: {
        head: [r`Thời gian (s)`, "0", "60", "120", "180", "240"],
        rows: [[r`Nhiệt độ ($^\circ\mathrm{C}$)`, "24,0", "25,7", "27,4", "29,1", "30,8"]],
      },
      statements: [
        {
          text: r`Nhiệt lượng dây nung toả ra trong thời gian $t$ được tính bằng công thức $Q = \mathcal{P}t$, với $\mathcal{P}$ là số chỉ của oát kế.`,
          answer: true,
          explain: r`Oát kế đo công suất điện của dây nung. Điện năng dây nung tiêu thụ chuyển hết thành nhiệt nên $Q = \mathcal{P}t$.`,
        },
        {
          text: r`Trong $240\ \mathrm{s}$, nhiệt lượng dây nung toả ra là $1\,080\ \mathrm{J}$.`,
          answer: false,
          steps: [
            r`$Q = \mathcal{P}t$ với $\mathcal{P} = 18{,}0\ \mathrm{W}$, $t = 240\ \mathrm{s}$.`,
            r`$Q = 18{,}0 \cdot 240 = 4\,320\ \mathrm{J}$.`,
            r`$1\,080\ \mathrm{J}$ chỉ là nhiệt lượng toả ra trong $60\ \mathrm{s}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Thực tế có một phần nhiệt lượng truyền cho nhiệt lượng kế và môi trường. Vì vậy giá trị nhiệt dung riêng mà nhóm tính được nhỏ hơn giá trị thực của nước.`,
          answer: false,
          steps: [
            r`Nhóm tính $c = \dfrac{\mathcal{P}t}{m\,\Delta T}$, tức là coi nước nhận toàn bộ $\mathcal{P}t$.`,
            r`Thực tế nước chỉ nhận một phần của $\mathcal{P}t$, phần còn lại truyền cho nhiệt lượng kế và môi trường.`,
            r`Vậy tử số $\mathcal{P}t$ lớn hơn nhiệt lượng nước thực sự nhận, nên $c$ tính được lớn hơn giá trị thực. Phát biểu sai.`,
          ],
        },
        {
          text: r`Từ số liệu của cả $240\ \mathrm{s}$, nhiệt dung riêng của nước tính được xấp xỉ $4\,235\ \mathrm{J/(kg \cdot K)}$.`,
          answer: true,
          steps: [
            r`Độ tăng nhiệt độ sau $240\ \mathrm{s}$: $\Delta T = 30{,}8 - 24{,}0 = 6{,}8\ \mathrm{K}$.`,
            r`Nhiệt lượng dây nung toả ra: $Q = 18{,}0 \cdot 240 = 4\,320\ \mathrm{J}$.`,
            r`Từ $Q = mc\,\Delta T$ suy ra $c = \dfrac{Q}{m\,\Delta T} = \dfrac{4\,320}{0{,}15 \cdot 6{,}8}$.`,
            r`$c = \dfrac{4\,320}{1{,}02} \approx 4\,235\ \mathrm{J/(kg \cdot K)}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Để kiểm chứng định luật Boyle, một học sinh dùng một xilanh chứa không khí, đầu xilanh nối kín với một áp kế. Bạn đẩy pit-tông thật chậm để thay đổi thể tích $V$ của khí và đọc áp suất $p$ tương ứng. Nhiệt độ phòng luôn là $27\,^\circ\mathrm{C}$. Kết quả ghi trong bảng dưới. Coi không khí trong xilanh là khí lí tưởng, lượng khí không đổi; lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$ và $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$.`,
      table: {
        head: [r`$V$ ($\mathrm{cm^3}$)`, "40", "32", "25", "20", "16"],
        rows: [[r`$p$ ($10^5\ \mathrm{Pa}$)`, "1,00", "1,25", "1,60", "2,00", "2,50"]],
      },
      statements: [
        {
          text: r`Phải đẩy pit-tông thật chậm để nhiệt độ của khí trong xilanh coi như không đổi.`,
          answer: true,
          explain: r`Định luật Boyle chỉ đúng cho quá trình đẳng nhiệt. Nén nhanh làm khí nóng lên; nén chậm thì khí kịp trao đổi nhiệt với môi trường nên nhiệt độ giữ bằng nhiệt độ phòng.`,
        },
        {
          text: r`Số liệu trong bảng cho thấy áp suất của khí tỉ lệ thuận với thể tích của nó.`,
          answer: false,
          steps: [
            r`Nhìn bảng: thể tích giảm từ $40$ xuống $16\ \mathrm{cm^3}$ thì áp suất tăng từ $1{,}00$ lên $2{,}50$ (đơn vị $10^5\ \mathrm{Pa}$).`,
            r`Tính tích $pV$ cho từng cột: $1{,}00 \cdot 40 = 1{,}25 \cdot 32 = 1{,}60 \cdot 25 = 2{,}00 \cdot 20 = 2{,}50 \cdot 16 = 40$.`,
            r`Tích $pV$ không đổi nên $p$ tỉ lệ nghịch với $V$, không phải tỉ lệ thuận. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu tiếp tục nén chậm đến khi thể tích khí còn $10\ \mathrm{cm^3}$ thì áp suất của khí là $4{,}0 \cdot 10^5\ \mathrm{Pa}$.`,
          answer: true,
          steps: [
            r`Quá trình đẳng nhiệt: $p_1V_1 = p_2V_2$.`,
            r`Lấy trạng thái đầu: $p_1 = 1{,}00 \cdot 10^5\ \mathrm{Pa}$, $V_1 = 40\ \mathrm{cm^3}$; trạng thái sau: $V_2 = 10\ \mathrm{cm^3}$.`,
            r`$p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1{,}00 \cdot 10^5 \cdot 40}{10} = 4{,}0 \cdot 10^5\ \mathrm{Pa}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Lượng khí trong xilanh xấp xỉ $0{,}018\ \mathrm{mol}$.`,
          answer: false,
          steps: [
            r`Dùng phương trình $pV = nRT$ với trạng thái đầu.`,
            r`Đổi đơn vị: $V = 40\ \mathrm{cm^3} = 40 \cdot 10^{-6}\ \mathrm{m^3}$, $T = 27 + 273 = 300\ \mathrm{K}$.`,
            r`$n = \dfrac{pV}{RT} = \dfrac{1{,}00 \cdot 10^5 \cdot 40 \cdot 10^{-6}}{8{,}31 \cdot 300} = \dfrac{4}{2\,493}$.`,
            r`$n \approx 1{,}6 \cdot 10^{-3}\ \mathrm{mol}$. Giá trị $0{,}018\ \mathrm{mol}$ là do thay nhầm $T = 27$ thay vì $300\ \mathrm{K}$. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Để đo cảm ứng từ giữa hai cực của một nam châm chữ U, một học sinh đặt nam châm lên cân điện tử như hình bên. Các đường sức từ giữa hai cực nằm ngang, hướng từ cực N sang cực S. Một đoạn dây dẫn thẳng, nằm ngang, được giữ cố định trên giá (không chạm vào nam châm và cân), vuông góc với các đường sức từ. Phần dây nằm trong từ trường dài $5{,}0\ \mathrm{cm}$; coi từ trường giữa hai cực là đều. Khi chưa có dòng điện, cân chỉ $150{,}00\ \mathrm{g}$. Khi cho dòng điện $2{,}0\ \mathrm{A}$ chạy qua dây, cân chỉ $151{,}00\ \mathrm{g}$. Lấy $g = 9{,}8\ \mathrm{m/s^2}$.`,
      figure: balanceFig,
      statements: [
        {
          text: r`Lực từ tác dụng lên đoạn dây có phương thẳng đứng.`,
          answer: true,
          explain: r`Đường sức từ giữa hai cực nằm ngang (từ cực N sang cực S). Đoạn dây cũng nằm ngang và vuông góc với đường sức. Lực từ vuông góc với cả dây và đường sức nên có phương thẳng đứng.`,
        },
        {
          text: r`Số chỉ của cân tăng lên chứng tỏ lực từ do nam châm tác dụng lên đoạn dây hướng xuống.`,
          answer: false,
          steps: [
            r`Cân chỉ tăng nghĩa là nam châm bị ép xuống mặt cân mạnh hơn: đoạn dây tác dụng lên nam châm một lực hướng xuống.`,
            r`Theo định luật 3 Newton, nam châm tác dụng lại lên đoạn dây một lực cùng độ lớn, ngược chiều.`,
            r`Vậy lực từ tác dụng lên đoạn dây hướng lên. Phát biểu sai.`,
          ],
        },
        {
          text: r`Cảm ứng từ giữa hai cực của nam châm có độ lớn $0{,}098\ \mathrm{T}$.`,
          answer: true,
          steps: [
            r`Số chỉ cân tăng thêm $\Delta m = 151{,}00 - 150{,}00 = 1{,}00\ \mathrm{g} = 1{,}00 \cdot 10^{-3}\ \mathrm{kg}$.`,
            r`Độ lớn lực từ: $F = \Delta m \cdot g = 1{,}00 \cdot 10^{-3} \cdot 9{,}8 = 9{,}8 \cdot 10^{-3}\ \mathrm{N}$.`,
            r`Dây vuông góc với đường sức nên $F = BIL$, với $L = 5{,}0\ \mathrm{cm} = 0{,}050\ \mathrm{m}$.`,
            r`$B = \dfrac{F}{IL} = \dfrac{9{,}8 \cdot 10^{-3}}{2{,}0 \cdot 0{,}050} = 0{,}098\ \mathrm{T}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu tăng cường độ dòng điện lên $3{,}0\ \mathrm{A}$ (giữ nguyên chiều dòng điện) thì cân chỉ $151{,}50\ \mathrm{g}$.`,
          answer: true,
          steps: [
            r`$F = BIL$ nên lực từ tỉ lệ thuận với cường độ dòng điện $I$.`,
            r`$I$ tăng từ $2{,}0\ \mathrm{A}$ lên $3{,}0\ \mathrm{A}$, tức là tăng $1{,}5$ lần, nên lực từ cũng tăng $1{,}5$ lần.`,
            r`Độ tăng số chỉ của cân: $1{,}00 \cdot 1{,}5 = 1{,}50\ \mathrm{g}$.`,
            r`Cân chỉ $150{,}00 + 1{,}50 = 151{,}50\ \mathrm{g}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Đồng vị phóng xạ $^{131}_{53}\mathrm{I}$ được dùng trong y tế để chẩn đoán và điều trị bệnh tuyến giáp. $^{131}_{53}\mathrm{I}$ phóng xạ $\beta^-$ với chu kì bán rã $8{,}02$ ngày. Một bệnh viện nhận về một mẫu $^{131}_{53}\mathrm{I}$ có độ phóng xạ $2{,}0 \cdot 10^8\ \mathrm{Bq}$ và cất trong hộp chì. Lấy $\ln 2 \approx 0{,}693$; $1$ ngày $= 86\,400\ \mathrm{s}$.`,
      statements: [
        {
          text: r`Hạt nhân $^{131}_{53}\mathrm{I}$ có $53$ proton và $131$ neutron.`,
          answer: false,
          explain: r`Số proton là $Z = 53$. Số $131$ là số nucleon $A$. Số neutron là $A - Z = 131 - 53 = 78$.`,
        },
        {
          text: r`Hạt nhân con tạo thành sau phóng xạ có $54$ proton và số khối $131$.`,
          answer: true,
          steps: [
            r`Tia $\beta^-$ là dòng electron $^{0}_{-1}\mathrm{e}$. Phương trình: $^{131}_{53}\mathrm{I} \rightarrow {}^{A}_{Z}\mathrm{X} + {}^{0}_{-1}\mathrm{e}$ (kèm một phản neutrino không mang điện, khối lượng không đáng kể).`,
            r`Bảo toàn số nucleon: $131 = A + 0$ nên $A = 131$.`,
            r`Bảo toàn điện tích: $53 = Z - 1$ nên $Z = 54$.`,
            r`Hạt nhân con có $54$ proton, số khối $131$ (đó là $^{131}_{54}\mathrm{Xe}$). Phát biểu đúng.`,
          ],
        },
        {
          text: r`Sau $16{,}04$ ngày, độ phóng xạ của mẫu còn $5{,}0 \cdot 10^7\ \mathrm{Bq}$.`,
          answer: true,
          steps: [
            r`Số chu kì bán rã đã trôi qua: $\dfrac{t}{T} = \dfrac{16{,}04}{8{,}02} = 2$.`,
            r`Độ phóng xạ giảm theo quy luật $H = \dfrac{H_0}{2^{t/T}} = \dfrac{H_0}{2^2} = \dfrac{H_0}{4}$.`,
            r`$H = \dfrac{2{,}0 \cdot 10^8}{4} = 5{,}0 \cdot 10^7\ \mathrm{Bq}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Lúc bệnh viện nhận về, mẫu chứa khoảng $2{,}3 \cdot 10^9$ hạt nhân $^{131}_{53}\mathrm{I}$.`,
          answer: false,
          steps: [
            r`Độ phóng xạ $H_0 = \lambda N_0$, với $\lambda = \dfrac{\ln 2}{T}$ và $T$ phải tính bằng giây.`,
            r`$T = 8{,}02 \cdot 86\,400 \approx 6{,}93 \cdot 10^5\ \mathrm{s}$.`,
            r`$\lambda = \dfrac{0{,}693}{6{,}93 \cdot 10^5} \approx 1{,}0 \cdot 10^{-6}\ \mathrm{s^{-1}}$.`,
            r`$N_0 = \dfrac{H_0}{\lambda} = \dfrac{2{,}0 \cdot 10^8}{1{,}0 \cdot 10^{-6}} \approx 2{,}0 \cdot 10^{14}$ hạt nhân.`,
            r`Giá trị $2{,}3 \cdot 10^9$ là do để $T$ theo đơn vị ngày. Phát biểu sai.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cần cung cấp nhiệt lượng bao nhiêu kilôjun (kJ) để đun nóng $2{,}0\ \mathrm{kg}$ nước từ $20\,^\circ\mathrm{C}$ lên $100\,^\circ\mathrm{C}$? Biết nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$; bỏ qua nhiệt lượng truyền cho ấm và môi trường.`,
      answer: "672",
      steps: [
        r`Độ tăng nhiệt độ: $\Delta T = 100 - 20 = 80\ \mathrm{K}$ (độ tăng tính theo $^\circ\mathrm{C}$ và theo $\mathrm{K}$ bằng nhau).`,
        r`Nhiệt lượng cần cung cấp: $Q = mc\,\Delta T = 2{,}0 \cdot 4\,200 \cdot 80$.`,
        r`$Q = 672\,000\ \mathrm{J} = 672\ \mathrm{kJ}$.`,
        r`Đáp án: $672$.`,
      ],
    },
    {
      q: r`Lấy $0{,}40\ \mathrm{kg}$ nước đá ở $-10\,^\circ\mathrm{C}$ ra khỏi tủ lạnh. Tính nhiệt lượng (theo đơn vị kJ, làm tròn đến hàng đơn vị) mà lượng nước đá này phải nhận để tan hết rồi nóng lên thành nước ở $20\,^\circ\mathrm{C}$. Biết nhiệt dung riêng của nước đá là $2\,100\ \mathrm{J/(kg \cdot K)}$, nhiệt nóng chảy riêng của nước đá là $3{,}34 \cdot 10^5\ \mathrm{J/kg}$, nhiệt dung riêng của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$; nước đá nóng chảy ở $0\,^\circ\mathrm{C}$.`,
      answer: "176",
      steps: [
        r`Chia làm ba giai đoạn: nước đá nóng lên đến $0\,^\circ\mathrm{C}$, nước đá tan ở $0\,^\circ\mathrm{C}$, nước nóng lên đến $20\,^\circ\mathrm{C}$.`,
        r`Nước đá từ $-10\,^\circ\mathrm{C}$ lên $0\,^\circ\mathrm{C}$: $Q_1 = 0{,}40 \cdot 2\,100 \cdot 10 = 8\,400\ \mathrm{J}$.`,
        r`Nước đá tan hết ở $0\,^\circ\mathrm{C}$: $Q_2 = \lambda m = 3{,}34 \cdot 10^5 \cdot 0{,}40 = 133\,600\ \mathrm{J}$.`,
        r`Nước từ $0\,^\circ\mathrm{C}$ lên $20\,^\circ\mathrm{C}$: $Q_3 = 0{,}40 \cdot 4\,200 \cdot 20 = 33\,600\ \mathrm{J}$.`,
        r`Tổng: $Q = 8\,400 + 133\,600 + 33\,600 = 175\,600\ \mathrm{J} = 175{,}6\ \mathrm{kJ}$.`,
        r`Làm tròn đến hàng đơn vị: $176$.`,
      ],
    },
    {
      q: r`Một lượng khí lí tưởng có thể tích $3{,}0$ lít ở áp suất $1{,}2 \cdot 10^5\ \mathrm{Pa}$. Nén đẳng nhiệt lượng khí này đến thể tích $0{,}80$ lít thì áp suất của khí là $x \cdot 10^5\ \mathrm{Pa}$. Tìm $x$.`,
      answer: "4,5",
      steps: [
        r`Quá trình đẳng nhiệt (định luật Boyle): $p_1V_1 = p_2V_2$.`,
        r`$p_2 = \dfrac{p_1V_1}{V_2} = \dfrac{1{,}2 \cdot 10^5 \cdot 3{,}0}{0{,}80}$ (hai thể tích cùng đơn vị lít nên không cần đổi).`,
        r`$p_2 = 4{,}5 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Vậy $x = 4{,}5$.`,
      ],
    },
    {
      q: r`Một bình thép có thể tích $10$ lít chứa khí oxygen dùng trong y tế. Lúc đầu, khí trong bình có áp suất $1{,}5 \cdot 10^7\ \mathrm{Pa}$ ở nhiệt độ $27\,^\circ\mathrm{C}$. Sau một thời gian sử dụng, áp suất trong bình còn $0{,}9 \cdot 10^7\ \mathrm{Pa}$ và nhiệt độ là $17\,^\circ\mathrm{C}$. Coi oxygen là khí lí tưởng có khối lượng mol $32\ \mathrm{g/mol}$; lấy $R = 8{,}31\ \mathrm{J/(mol \cdot K)}$ và $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273$. Khối lượng oxygen đã lấy ra khỏi bình là bao nhiêu kilôgam (làm tròn đến hàng phần trăm)?`,
      answer: "0,73",
      steps: [
        r`Đổi đơn vị: $V = 10$ lít $= 0{,}010\ \mathrm{m^3}$; $T_1 = 27 + 273 = 300\ \mathrm{K}$; $T_2 = 17 + 273 = 290\ \mathrm{K}$.`,
        r`Số mol khí lúc đầu: $n_1 = \dfrac{p_1V}{RT_1} = \dfrac{1{,}5 \cdot 10^7 \cdot 0{,}010}{8{,}31 \cdot 300} \approx 60{,}17\ \mathrm{mol}$.`,
        r`Số mol khí lúc sau: $n_2 = \dfrac{p_2V}{RT_2} = \dfrac{0{,}9 \cdot 10^7 \cdot 0{,}010}{8{,}31 \cdot 290} \approx 37{,}35\ \mathrm{mol}$.`,
        r`Số mol khí đã lấy ra: $\Delta n = 60{,}17 - 37{,}35 = 22{,}82\ \mathrm{mol}$.`,
        r`Khối lượng khí đã lấy ra: $\Delta m = 22{,}82 \cdot 32 \approx 730\ \mathrm{g} = 0{,}73\ \mathrm{kg}$.`,
        r`Đáp án: $0{,}73$.`,
      ],
    },
    {
      q: r`Một thanh kim loại thẳng dài $25\ \mathrm{cm}$, khối lượng $20\ \mathrm{g}$ được treo nằm ngang bằng hai sợi dây dẫn mảnh, nhẹ trong một từ trường đều có cảm ứng từ $0{,}40\ \mathrm{T}$. Các đường sức từ nằm ngang và vuông góc với thanh. Cho dòng điện chạy qua thanh theo chiều sao cho lực từ hướng thẳng đứng lên trên. Lấy $g = 9{,}8\ \mathrm{m/s^2}$. Cường độ dòng điện phải bằng bao nhiêu ampe để lực căng của hai dây treo bằng $0$ (làm tròn đến hàng phần trăm)?`,
      answer: "1,96",
      steps: [
        r`Lực căng dây bằng $0$ khi lực từ (hướng lên) cân bằng với trọng lực (hướng xuống): $F = P$.`,
        r`Thanh vuông góc với đường sức từ nên $F = BIL$. Điều kiện cân bằng: $BIL = mg$.`,
        r`Đổi đơn vị: $L = 25\ \mathrm{cm} = 0{,}25\ \mathrm{m}$; $m = 20\ \mathrm{g} = 0{,}020\ \mathrm{kg}$.`,
        r`$I = \dfrac{mg}{BL} = \dfrac{0{,}020 \cdot 9{,}8}{0{,}40 \cdot 0{,}25} = \dfrac{0{,}196}{0{,}10}$.`,
        r`$I = 1{,}96\ \mathrm{A}$. Đáp án: $1{,}96$.`,
      ],
    },
    {
      q: r`Hạt nhân $^{56}_{26}\mathrm{Fe}$ có khối lượng $55{,}9207\ \mathrm{amu}$. Biết khối lượng của proton là $1{,}007276\ \mathrm{amu}$, của neutron là $1{,}008665\ \mathrm{amu}$ và $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$. Năng lượng liên kết riêng của hạt nhân $^{56}_{26}\mathrm{Fe}$ là bao nhiêu MeV/nucleon (làm tròn đến hàng phần trăm)?`,
      answer: "8,79",
      steps: [
        r`Hạt nhân $^{56}_{26}\mathrm{Fe}$ có $Z = 26$ proton và $N = 56 - 26 = 30$ neutron.`,
        r`Tổng khối lượng các nucleon riêng rẽ: $26 \cdot 1{,}007276 + 30 \cdot 1{,}008665 = 26{,}189176 + 30{,}259950 = 56{,}449126\ \mathrm{amu}$.`,
        r`Độ hụt khối: $\Delta m = 56{,}449126 - 55{,}9207 = 0{,}528426\ \mathrm{amu}$.`,
        r`Năng lượng liên kết: $E_\mathrm{lk} = \Delta m c^2 = 0{,}528426 \cdot 931{,}5 \approx 492{,}23\ \mathrm{MeV}$.`,
        r`Năng lượng liên kết riêng: $\dfrac{E_\mathrm{lk}}{A} = \dfrac{492{,}23}{56} \approx 8{,}79\ \mathrm{MeV/nucleon}$.`,
        r`Đáp án: $8{,}79$.`,
      ],
    },
  ],
};

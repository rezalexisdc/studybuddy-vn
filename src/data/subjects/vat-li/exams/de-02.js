// Đề luyện thi tốt nghiệp THPT môn Vật lí, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

// Đồ thị nhiệt độ theo nhiệt lượng nhận được của hai chất lỏng X và Y (phần I, câu 3).
// Gốc (40;180), 4 px/kJ, 1,75 px/°C. X: (0;20) đến (60;80). Y: (0;20) đến (60;50).
const FIG_HEAT = r`<svg viewBox="0 0 340 210" fill="none" stroke="currentColor" stroke-width="1.5" font-size="12">
<line x1="40" y1="180" x2="316" y2="180"/><polygon points="316,176 324,180 316,184" fill="currentColor"/>
<line x1="40" y1="180" x2="40" y2="20"/><polygon points="36,20 40,12 44,20" fill="currentColor"/>
<g stroke-width="1"><line x1="80" y1="177" x2="80" y2="183"/><line x1="120" y1="177" x2="120" y2="183"/><line x1="160" y1="177" x2="160" y2="183"/><line x1="200" y1="177" x2="200" y2="183"/><line x1="240" y1="177" x2="240" y2="183"/><line x1="280" y1="177" x2="280" y2="183"/>
<line x1="37" y1="162.5" x2="43" y2="162.5"/><line x1="37" y1="145" x2="43" y2="145"/><line x1="37" y1="127.5" x2="43" y2="127.5"/><line x1="37" y1="110" x2="43" y2="110"/><line x1="37" y1="92.5" x2="43" y2="92.5"/><line x1="37" y1="75" x2="43" y2="75"/><line x1="37" y1="57.5" x2="43" y2="57.5"/><line x1="37" y1="40" x2="43" y2="40"/></g>
<g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="40" x2="280" y2="40"/><line x1="40" y1="92.5" x2="280" y2="92.5"/><line x1="280" y1="40" x2="280" y2="180"/></g>
<line x1="40" y1="145" x2="280" y2="40" stroke-width="2"/><line x1="40" y1="145" x2="280" y2="92.5" stroke-width="2"/>
<g fill="currentColor" stroke="none"><circle cx="40" cy="145" r="2.5"/><circle cx="280" cy="40" r="2.5"/><circle cx="280" cy="92.5" r="2.5"/>
<g text-anchor="middle"><text x="80" y="197">10</text><text x="120" y="197">20</text><text x="160" y="197">30</text><text x="200" y="197">40</text><text x="240" y="197">50</text><text x="280" y="197">60</text></g>
<g text-anchor="end"><text x="33" y="184">0</text><text x="33" y="166.5">10</text><text x="33" y="149">20</text><text x="33" y="131.5">30</text><text x="33" y="114">40</text><text x="33" y="96.5">50</text><text x="33" y="79">60</text><text x="33" y="61.5">70</text><text x="33" y="44">80</text></g>
<text x="287" y="38">X</text><text x="287" y="97">Y</text>
<text x="48" y="16">Nhiệt độ (°C)</text><text x="334" y="170" text-anchor="end">Q (kJ)</text></g>
</svg>`;

// Đoạn dây dẫn mang dòng điện trong từ trường đều hướng vào trong mặt phẳng hình (phần I, câu 10).
const FIG_FORCE = r`<svg viewBox="0 0 320 180" fill="none" stroke="currentColor" stroke-width="1.5" font-size="14">
<g stroke-width="1.5"><path d="M55,30 l12,12 m0,-12 l-12,12"/><path d="M121,30 l12,12 m0,-12 l-12,12"/><path d="M187,30 l12,12 m0,-12 l-12,12"/><path d="M253,30 l12,12 m0,-12 l-12,12"/>
<path d="M55,138 l12,12 m0,-12 l-12,12"/><path d="M121,138 l12,12 m0,-12 l-12,12"/><path d="M187,138 l12,12 m0,-12 l-12,12"/><path d="M253,138 l12,12 m0,-12 l-12,12"/>
<path d="M88,62 l12,12 m0,-12 l-12,12"/><path d="M220,62 l12,12 m0,-12 l-12,12"/><path d="M88,106 l12,12 m0,-12 l-12,12"/><path d="M220,106 l12,12 m0,-12 l-12,12"/></g>
<line x1="40" y1="90" x2="280" y2="90" stroke-width="3"/>
<polygon points="152,82 170,90 152,98" fill="currentColor"/>
<g fill="currentColor" stroke="none"><text x="156" y="74" font-style="italic">I</text><text x="24" y="95">M</text><text x="286" y="95">N</text><text x="272" y="42" font-style="italic">B</text></g>
</svg>`;

// Sơ đồ thí nghiệm đo nhiệt nóng chảy riêng của nước đá (phần II, câu 1).
const FIG_ICE = r`<svg viewBox="0 0 320 225" fill="none" stroke="currentColor" stroke-width="1.5" font-size="12">
<path d="M95,45 L148,125 L148,150 M225,45 L172,125 L172,150" stroke-width="2"/>
<g stroke-width="1"><rect x="112" y="52" width="14" height="12"/><rect x="194" y="52" width="14" height="12"/><rect x="128" y="70" width="13" height="12"/><rect x="180" y="72" width="13" height="12"/><rect x="143" y="96" width="12" height="11"/><rect x="166" y="98" width="11" height="10"/><rect x="152" y="50" width="13" height="11"/></g>
<path d="M146,22 L146,60 l8,5 l-8,5 l8,5 l-8,5 l8,5 l-8,5 L174,90 L174,22" stroke-width="2"/>
<rect x="120" y="6" width="80" height="18"/>
<circle cx="160" cy="158" r="2.5" fill="currentColor" stroke="none"/>
<path d="M128,165 L128,203 L192,203 L192,165" stroke-width="2"/>
<line x1="129" y1="190" x2="191" y2="190" stroke-width="1"/>
<rect x="108" y="205" width="104" height="14"/>
<g stroke-width="1"><line x1="70" y1="70" x2="112" y2="60"/><line x1="176" y1="78" x2="246" y2="88"/><line x1="192" y1="182" x2="232" y2="170"/></g>
<g fill="currentColor" stroke="none"><text x="160" y="19" text-anchor="middle">Nguồn điện</text><text x="66" y="74" text-anchor="end">Nước đá</text><text x="250" y="92">Dây nung</text><text x="236" y="168">Cốc hứng</text><text x="236" y="182">nước</text><text x="218" y="217">Cân</text><text x="58" y="48" text-anchor="end">Phễu</text></g>
<line x1="62" y1="44" x2="96" y2="48" stroke-width="1"/>
</svg>`;

// Đồ thị V–T của quá trình đẳng áp (phần II, câu 2). Gốc (40;180), 0,5 px/K, 40 px/lít.
const FIG_VT = r`<svg viewBox="0 0 320 210" fill="none" stroke="currentColor" stroke-width="1.5" font-size="12">
<line x1="40" y1="180" x2="300" y2="180"/><polygon points="300,176 308,180 300,184" fill="currentColor"/>
<line x1="40" y1="180" x2="40" y2="20"/><polygon points="36,20 40,12 44,20" fill="currentColor"/>
<g stroke-width="1"><line x1="90" y1="177" x2="90" y2="183"/><line x1="140" y1="177" x2="140" y2="183"/><line x1="190" y1="177" x2="190" y2="183"/><line x1="240" y1="177" x2="240" y2="183"/>
<line x1="37" y1="148" x2="43" y2="148"/><line x1="37" y1="116" x2="43" y2="116"/><line x1="37" y1="84" x2="43" y2="84"/><line x1="37" y1="52" x2="43" y2="52"/></g>
<g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="180" x2="190" y2="84"/><line x1="40" y1="84" x2="190" y2="84"/><line x1="190" y1="84" x2="190" y2="180"/><line x1="40" y1="52" x2="240" y2="52"/><line x1="240" y1="52" x2="240" y2="180"/></g>
<line x1="190" y1="84" x2="240" y2="52" stroke-width="2.5"/>
<polygon points="210,65 220,64.8 214.6,73.2" fill="currentColor" stroke="none"/>
<g fill="currentColor" stroke="none"><circle cx="190" cy="84" r="3"/><circle cx="240" cy="52" r="3"/>
<g text-anchor="middle"><text x="90" y="197">100</text><text x="140" y="197">200</text><text x="190" y="197">300</text><text x="240" y="197">400</text></g>
<g text-anchor="end"><text x="33" y="184">0</text><text x="33" y="152">0,8</text><text x="33" y="120">1,6</text><text x="33" y="88">2,4</text><text x="33" y="56">3,2</text></g>
<text x="196" y="100">(1)</text><text x="246" y="48">(2)</text>
<text x="48" y="16">V (lít)</text><text x="312" y="170" text-anchor="end">T (K)</text></g>
</svg>`;

// Đồ thị suất điện động – thời gian (phần II, câu 3). Trục t ở y = 105, 6 px/ms, biên độ 70 px = 31,4 V.
const FIG_EMF = r`<svg viewBox="0 0 340 210" fill="none" stroke="currentColor" stroke-width="1.5" font-size="12">
<line x1="45" y1="105" x2="316" y2="105"/><polygon points="316,101 324,105 316,109" fill="currentColor"/>
<line x1="45" y1="195" x2="45" y2="20"/><polygon points="41,20 45,12 49,20" fill="currentColor"/>
<g stroke-width="1"><line x1="75" y1="102" x2="75" y2="108"/><line x1="105" y1="102" x2="105" y2="108"/><line x1="135" y1="102" x2="135" y2="108"/><line x1="165" y1="102" x2="165" y2="108"/><line x1="195" y1="102" x2="195" y2="108"/><line x1="225" y1="102" x2="225" y2="108"/><line x1="255" y1="102" x2="255" y2="108"/><line x1="285" y1="102" x2="285" y2="108"/></g>
<g stroke-width="1" stroke-dasharray="4 3"><line x1="45" y1="35" x2="285" y2="35"/><line x1="45" y1="175" x2="285" y2="175"/></g>
<polyline stroke-width="2" points="45,105.0 48,94.0 51,83.4 54,73.2 57,63.9 60,55.5 63,48.4 66,42.6 69,38.4 72,35.9 75,35.0 78,35.9 81,38.4 84,42.6 87,48.4 90,55.5 93,63.9 96,73.2 99,83.4 102,94.0 105,105.0 108,116.0 111,126.6 114,136.8 117,146.1 120,154.5 123,161.6 126,167.4 129,171.6 132,174.1 135,175.0 138,174.1 141,171.6 144,167.4 147,161.6 150,154.5 153,146.1 156,136.8 159,126.6 162,116.0 165,105.0 168,94.0 171,83.4 174,73.2 177,63.9 180,55.5 183,48.4 186,42.6 189,38.4 192,35.9 195,35.0 198,35.9 201,38.4 204,42.6 207,48.4 210,55.5 213,63.9 216,73.2 219,83.4 222,94.0 225,105.0 228,116.0 231,126.6 234,136.8 237,146.1 240,154.5 243,161.6 246,167.4 249,171.6 252,174.1 255,175.0 258,174.1 261,171.6 264,167.4 267,161.6 270,154.5 273,146.1 276,136.8 279,126.6 282,116.0 285,105.0"/>
<g fill="currentColor" stroke="none"><text x="109" y="99">10</text><text x="169" y="120">20</text><text x="229" y="99">30</text><text x="289" y="120">40</text>
<g text-anchor="end"><text x="40" y="39">31,4</text><text x="40" y="109">0</text><text x="40" y="179">−31,4</text></g>
<text x="53" y="16">e (V)</text><text x="334" y="95" text-anchor="end">t (ms)</text></g>
</svg>`;

export default {
  part1: [
    {
      q: r`Theo mô hình động học phân tử, các phân tử của một chất rắn kết tinh`,
      options: [
        r`chuyển động hỗn loạn, tự do về mọi phía.`,
        r`dao động quanh các vị trí cân bằng luôn dịch chuyển.`,
        r`dao động quanh các vị trí cân bằng cố định.`,
        r`đứng yên tại các vị trí cố định.`,
      ],
      answer: 2,
      explain: r`Ở thể rắn, lực liên kết giữa các phân tử rất mạnh nên mỗi phân tử chỉ dao động quanh một vị trí cân bằng cố định. Phân tử không bao giờ đứng yên. Chuyển động tự do về mọi phía là của chất khí, còn vị trí cân bằng luôn dịch chuyển là của chất lỏng.`,
    },
    {
      q: r`Một cốc nước được đun nóng từ $25\,^\circ\mathrm{C}$ đến $80\,^\circ\mathrm{C}$. Độ tăng nhiệt độ của nước tính theo thang Kelvin là`,
      options: [r`$55\ \mathrm{K}$`, r`$328\ \mathrm{K}$`, r`$353\ \mathrm{K}$`, r`$218\ \mathrm{K}$`],
      answer: 0,
      steps: [
        r`Độ tăng nhiệt độ theo thang Celsius: $\Delta t = 80 - 25 = 55\,^\circ\mathrm{C}$.`,
        r`Vì $T = t + 273$ nên $\Delta T = (80 + 273) - (25 + 273) = 55\ \mathrm{K}$: một độ chia của hai thang bằng nhau.`,
        r`Vậy độ tăng nhiệt độ là $55\ \mathrm{K}$. Cộng thêm $273$ vào độ tăng (ra $328\ \mathrm{K}$) là sai, vì $273$ chỉ cộng khi đổi một nhiệt độ, không cộng khi đổi một hiệu nhiệt độ.`,
      ],
    },
    {
      q: r`Người ta đun nóng hai chất lỏng X và Y, mỗi chất có khối lượng $0{,}50\ \mathrm{kg}$ và ban đầu cùng ở $20\,^\circ\mathrm{C}$. Đồ thị trên hình cho biết nhiệt độ của mỗi chất lỏng theo nhiệt lượng $Q$ mà nó nhận được (chưa chất nào sôi). Nhiệt dung riêng của chất lỏng X là`,
      figure: FIG_HEAT,
      options: [
        r`$1\,500\ \mathrm{J/(kg \cdot K)}$`,
        r`$2\,000\ \mathrm{J/(kg \cdot K)}$`,
        r`$4\,000\ \mathrm{J/(kg \cdot K)}$`,
        r`$1\,000\ \mathrm{J/(kg \cdot K)}$`,
      ],
      answer: 1,
      steps: [
        r`Đọc đồ thị của X: khi nhận $Q = 60\ \mathrm{kJ} = 60\,000\ \mathrm{J}$, nhiệt độ tăng từ $20\,^\circ\mathrm{C}$ lên $80\,^\circ\mathrm{C}$.`,
        r`Độ tăng nhiệt độ: $\Delta T = 80 - 20 = 60\ \mathrm{K}$.`,
        r`Từ $Q = mc\,\Delta T$ suy ra $c = \dfrac{Q}{m\,\Delta T} = \dfrac{60\,000}{0{,}50 \cdot 60}$.`,
        r`$c = 2\,000\ \mathrm{J/(kg \cdot K)}$. Số $4\,000$ là của chất lỏng Y (chỉ tăng $30\ \mathrm{K}$); số $1\,500$ là do lấy $80$ thay cho độ tăng nhiệt độ $60$; số $1\,000$ là do quên chia cho khối lượng.`,
      ],
    },
    {
      q: r`Nhiệt hoá hơi riêng của nước ở $100\,^\circ\mathrm{C}$ là $2{,}26 \cdot 10^6\ \mathrm{J/kg}$. Một ấm nước đang sôi ở $100\,^\circ\mathrm{C}$ nhận thêm nhiệt lượng $9{,}04 \cdot 10^4\ \mathrm{J}$. Coi toàn bộ nhiệt lượng này dùng để làm nước hoá hơi. Khối lượng nước đã hoá hơi là`,
      options: [r`$25\ \mathrm{g}$`, r`$4{,}0\ \mathrm{g}$`, r`$400\ \mathrm{g}$`, r`$40\ \mathrm{g}$`],
      answer: 3,
      steps: [
        r`Nước đang sôi nên nhiệt lượng nhận thêm chỉ làm nước hoá hơi: $Q = Lm$.`,
        r`$m = \dfrac{Q}{L} = \dfrac{9{,}04 \cdot 10^4}{2{,}26 \cdot 10^6} = 0{,}040\ \mathrm{kg}$.`,
        r`Đổi ra gam: $m = 40\ \mathrm{g}$. Lấy $L$ chia cho $Q$ sẽ ra số $25$; đổi sai $0{,}040\ \mathrm{kg}$ sẽ ra $4{,}0\ \mathrm{g}$ hoặc $400\ \mathrm{g}$.`,
      ],
    },
    {
      q: r`Trong trường hợp nào sau đây, nội năng của miếng đồng thay đổi chủ yếu do thực hiện công?`,
      options: [
        r`Cọ xát miếng đồng nhiều lần lên mặt bàn nhám.`,
        r`Thả miếng đồng vào một cốc nước nóng.`,
        r`Đặt miếng đồng ngoài trời nắng.`,
        r`Hơ miếng đồng trên ngọn lửa đèn cồn.`,
      ],
      answer: 0,
      explain: r`Khi cọ xát, lực ma sát thực hiện công làm miếng đồng nóng lên: nội năng tăng do thực hiện công. Ba trường hợp còn lại (nước nóng, ánh nắng, ngọn lửa) đều là truyền nhiệt: không có lực nào thực hiện công lên miếng đồng.`,
    },
    {
      q: r`Theo mô hình động học phân tử chất khí, chất khí gây ra áp suất lên thành bình là do`,
      options: [
        r`trọng lượng của các phân tử khí đè lên thành bình.`,
        r`các phân tử khí hút các phân tử của thành bình.`,
        r`các phân tử khí đẩy nhau ra xa và ép vào thành bình.`,
        r`các phân tử khí chuyển động hỗn loạn va chạm vào thành bình.`,
      ],
      answer: 3,
      explain: r`Các phân tử khí chuyển động hỗn loạn không ngừng. Mỗi lần va chạm, phân tử tác dụng một lực lên thành bình; rất nhiều va chạm tạo ra áp suất lên mọi phía của bình. Khí lí tưởng coi như các phân tử chỉ tương tác khi va chạm, nên không phải do lực hút hay lực đẩy; trọng lượng phân tử thì rất nhỏ và không giải thích được áp suất lên nắp bình.`,
    },
    {
      q: r`Một lượng khí lí tưởng có thể tích $2{,}0$ lít ở áp suất $1{,}5 \cdot 10^5\ \mathrm{Pa}$. Nén khí thật chậm để nhiệt độ không đổi, đến khi thể tích còn $0{,}50$ lít. Áp suất của khí lúc đó là`,
      options: [
        r`$3{,}75 \cdot 10^4\ \mathrm{Pa}$`,
        r`$6{,}0 \cdot 10^5\ \mathrm{Pa}$`,
        r`$3{,}0 \cdot 10^5\ \mathrm{Pa}$`,
        r`$4{,}5 \cdot 10^5\ \mathrm{Pa}$`,
      ],
      answer: 1,
      steps: [
        r`Nhiệt độ không đổi nên dùng định luật Boyle: $p_1 V_1 = p_2 V_2$.`,
        r`$p_2 = \dfrac{p_1 V_1}{V_2} = \dfrac{1{,}5 \cdot 10^5 \cdot 2{,}0}{0{,}50}$.`,
        r`$p_2 = 6{,}0 \cdot 10^5\ \mathrm{Pa}$. Thể tích giảm $4$ lần thì áp suất tăng $4$ lần. Đáp án $3{,}75 \cdot 10^4\ \mathrm{Pa}$ là do lập tỉ số ngược.`,
      ],
    },
    {
      q: r`Trong hệ toạ độ $(p, T)$, với $T$ là nhiệt độ tuyệt đối, đường đẳng tích của một lượng khí lí tưởng xác định là`,
      options: [
        r`một nhánh đường hypebol.`,
        r`đường thẳng song song với trục $T$.`,
        r`đường thẳng có đường kéo dài đi qua gốc toạ độ.`,
        r`đường thẳng song song với trục $p$.`,
      ],
      answer: 2,
      explain: r`Khi thể tích không đổi, $\dfrac{p}{T}$ là hằng số nên $p$ tỉ lệ thuận với $T$: đồ thị là đường thẳng có đường kéo dài đi qua gốc toạ độ. Đường hypebol là đường đẳng nhiệt trong hệ $(p, V)$. Đường song song với trục $T$ nghĩa là $p$ không đổi (đẳng áp), còn song song với trục $p$ nghĩa là $T$ không đổi (đẳng nhiệt).`,
    },
    {
      q: r`Một bình kín, thể tích không đổi, chứa khí lí tưởng ở $27\,^\circ\mathrm{C}$ và áp suất $1{,}2 \cdot 10^5\ \mathrm{Pa}$. Nung nóng bình đến $127\,^\circ\mathrm{C}$ thì áp suất của khí là`,
      options: [
        r`$1{,}6 \cdot 10^5\ \mathrm{Pa}$`,
        r`$0{,}9 \cdot 10^5\ \mathrm{Pa}$`,
        r`$1{,}8 \cdot 10^5\ \mathrm{Pa}$`,
        r`$5{,}6 \cdot 10^5\ \mathrm{Pa}$`,
      ],
      answer: 0,
      steps: [
        r`Đổi nhiệt độ ra Kelvin: $T_1 = 27 + 273 = 300\ \mathrm{K}$, $T_2 = 127 + 273 = 400\ \mathrm{K}$.`,
        r`Thể tích không đổi nên $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$.`,
        r`$p_2 = p_1 \cdot \dfrac{T_2}{T_1} = 1{,}2 \cdot 10^5 \cdot \dfrac{400}{300} = 1{,}6 \cdot 10^5\ \mathrm{Pa}$.`,
        r`Nếu quên đổi ra Kelvin (lấy $\dfrac{127}{27}$) sẽ ra khoảng $5{,}6 \cdot 10^5\ \mathrm{Pa}$: sai.`,
      ],
    },
    {
      q: r`Đoạn dây dẫn thẳng $MN$ nằm trong mặt phẳng hình vẽ, mang dòng điện $I$ chạy từ $M$ đến $N$. Dây đặt trong từ trường đều có các đường sức từ vuông góc với mặt phẳng hình vẽ, hướng từ ngoài vào trong (các dấu $\times$ trên hình). Lực từ tác dụng lên đoạn dây $MN$`,
      figure: FIG_FORCE,
      options: [
        r`nằm trong mặt phẳng hình vẽ, hướng xuống phía dưới.`,
        r`nằm trong mặt phẳng hình vẽ, hướng lên phía trên.`,
        r`nằm trong mặt phẳng hình vẽ, hướng từ $N$ về $M$.`,
        r`vuông góc với mặt phẳng hình vẽ, hướng vào trong.`,
      ],
      answer: 1,
      steps: [
        r`Lực từ luôn vuông góc với cả dây dẫn và đường sức từ. Dây nằm ngang, đường sức vuông góc với hình, nên lực từ nằm trong mặt phẳng hình vẽ và hướng lên hoặc hướng xuống.`,
        r`Dùng quy tắc bàn tay trái: đường sức từ đi vào trong hình nên lòng bàn tay trái ngửa về phía người nhìn để đường sức xuyên vào lòng bàn tay.`,
        r`Chiều từ cổ tay đến các ngón tay chỉ theo chiều dòng điện (từ $M$ sang $N$, sang phải).`,
        r`Ngón cái choãi ra $90^\circ$ chỉ lên phía trên. Vậy lực từ hướng lên phía trên của hình.`,
      ],
    },
    {
      q: r`Một đoạn dây dẫn thẳng dài $20\ \mathrm{cm}$ mang dòng điện $4\ \mathrm{A}$, đặt trong từ trường đều có cảm ứng từ $0{,}05\ \mathrm{T}$. Dây hợp với các đường sức từ một góc $30^\circ$. Độ lớn lực từ tác dụng lên đoạn dây là`,
      options: [r`$0{,}04\ \mathrm{N}$`, r`$0{,}035\ \mathrm{N}$`, r`$2\ \mathrm{N}$`, r`$0{,}02\ \mathrm{N}$`],
      answer: 3,
      steps: [
        r`Đổi chiều dài: $L = 20\ \mathrm{cm} = 0{,}2\ \mathrm{m}$.`,
        r`Công thức: $F = BIL\sin\alpha$, với $\alpha = 30^\circ$ là góc giữa dây và đường sức từ.`,
        r`$F = 0{,}05 \cdot 4 \cdot 0{,}2 \cdot \sin 30^\circ = 0{,}04 \cdot 0{,}5 = 0{,}02\ \mathrm{N}$.`,
        r`Quên nhân $\sin 30^\circ$ sẽ ra $0{,}04\ \mathrm{N}$; dùng $\cos 30^\circ$ sẽ ra $0{,}035\ \mathrm{N}$; quên đổi $\mathrm{cm}$ ra $\mathrm{m}$ sẽ ra $2\ \mathrm{N}$.`,
      ],
    },
    {
      q: r`Một khung dây phẳng có diện tích $S$ đặt trong từ trường đều có cảm ứng từ $B$. Vectơ pháp tuyến của mặt phẳng khung hợp với vectơ cảm ứng từ một góc $\alpha$. Từ thông qua khung dây là`,
      options: [
        r`$\Phi = BS\sin\alpha$`,
        r`$\Phi = BS\tan\alpha$`,
        r`$\Phi = BS\cos\alpha$`,
        r`$\Phi = \dfrac{B\cos\alpha}{S}$`,
      ],
      answer: 2,
      explain: r`Theo định nghĩa, $\Phi = BS\cos\alpha$ với $\alpha$ là góc giữa vectơ pháp tuyến và vectơ cảm ứng từ. Khi đường sức vuông góc với mặt khung ($\alpha = 0$) thì từ thông lớn nhất, bằng $BS$. Công thức có $\sin\alpha$ chỉ đúng nếu $\alpha$ là góc giữa mặt phẳng khung và đường sức từ.`,
    },
    {
      q: r`Đưa cực Bắc của một nam châm thẳng lại gần một vòng dây dẫn kín, dọc theo trục của vòng dây. Dòng điện cảm ứng trong vòng dây sinh ra từ trường (ở phía trong vòng dây)`,
      options: [
        r`ngược chiều với từ trường của nam châm, chống lại sự tăng của từ thông.`,
        r`cùng chiều với từ trường của nam châm, làm từ thông tăng nhanh hơn.`,
        r`ngược chiều với từ trường của nam châm, chống lại sự giảm của từ thông.`,
        r`cùng chiều với từ trường của nam châm, chống lại sự giảm của từ thông.`,
      ],
      answer: 0,
      explain: r`Nam châm lại gần nên từ thông qua vòng dây tăng (không phải giảm). Theo định luật Lenz, dòng điện cảm ứng có chiều sao cho từ trường của nó chống lại sự biến thiên từ thông đã sinh ra nó. Từ thông đang tăng nên từ trường cảm ứng phải ngược chiều với từ trường của nam châm.`,
    },
    {
      q: r`Phát biểu nào sau đây về sóng điện từ là đúng?`,
      options: [
        r`Sóng điện từ là sóng dọc.`,
        r`Sóng điện từ không truyền được trong chân không.`,
        r`Tại mỗi điểm, điện trường và từ trường dao động lệch pha nhau $90^\circ$.`,
        r`Tại mỗi điểm, vectơ cường độ điện trường và vectơ cảm ứng từ vuông góc với nhau.`,
      ],
      answer: 3,
      explain: r`Trong sóng điện từ, vectơ cường độ điện trường và vectơ cảm ứng từ luôn vuông góc với nhau và cùng vuông góc với phương truyền sóng, nên sóng điện từ là sóng ngang. Hai vectơ này dao động cùng pha. Sóng điện từ truyền được trong chân không với tốc độ $c \approx 3 \cdot 10^8\ \mathrm{m/s}$.`,
    },
    {
      q: r`Số neutron trong hạt nhân $^{90}_{38}\mathrm{Sr}$ là`,
      options: [r`$38$`, r`$52$`, r`$90$`, r`$128$`],
      answer: 1,
      explain: r`Hạt nhân $^{A}_{Z}\mathrm{X}$ có $Z$ proton và $A - Z$ neutron. Với $^{90}_{38}\mathrm{Sr}$: số neutron là $90 - 38 = 52$. Số $38$ là số proton, $90$ là số nucleon (proton và neutron cộng lại).`,
    },
    {
      q: r`Cho phản ứng hạt nhân $^{4}_{2}\mathrm{He} + {}^{9}_{4}\mathrm{Be} \rightarrow {}^{12}_{6}\mathrm{C} + \mathrm{X}$. Hạt $\mathrm{X}$ là`,
      options: [r`proton.`, r`electron.`, r`neutron.`, r`positron.`],
      answer: 2,
      steps: [
        r`Bảo toàn số nucleon: $4 + 9 = 12 + A$ nên $A = 1$.`,
        r`Bảo toàn điện tích: $2 + 4 = 6 + Z$ nên $Z = 0$.`,
        r`Hạt có $A = 1$, $Z = 0$ là neutron $^{1}_{0}\mathrm{n}$. (Proton có $Z = 1$; electron và positron có $A = 0$.)`,
      ],
    },
    {
      q: r`Trong phóng xạ $\beta^-$, so với hạt nhân mẹ thì hạt nhân con có`,
      options: [
        r`số khối giảm $4$, số proton giảm $2$.`,
        r`số khối không đổi, số proton giảm $1$.`,
        r`số khối giảm $1$, số proton không đổi.`,
        r`số khối không đổi, số proton tăng $1$.`,
      ],
      answer: 3,
      explain: r`Trong phóng xạ $\beta^-$, một neutron trong hạt nhân biến thành một proton và phát ra một electron: $^{A}_{Z}\mathrm{X} \rightarrow {}^{A}_{Z+1}\mathrm{Y} + {}^{0}_{-1}\mathrm{e}$ (kèm một phản neutrino). Số khối không đổi, số proton tăng $1$. Số khối giảm $4$, số proton giảm $2$ là phóng xạ $\alpha$; số proton giảm $1$ là phóng xạ $\beta^+$.`,
    },
    {
      q: r`Đồng vị phóng xạ $^{131}_{53}\mathrm{I}$ dùng trong y học có chu kì bán rã khoảng $8$ ngày. Một mẫu ban đầu chứa $16\ \mathrm{mg}$ $^{131}_{53}\mathrm{I}$. Sau $24$ ngày, khối lượng $^{131}_{53}\mathrm{I}$ còn lại trong mẫu là`,
      options: [r`$2{,}0\ \mathrm{mg}$`, r`$4{,}0\ \mathrm{mg}$`, r`$5{,}3\ \mathrm{mg}$`, r`$8{,}0\ \mathrm{mg}$`],
      answer: 0,
      steps: [
        r`Số chu kì bán rã đã trôi qua: $\dfrac{t}{T} = \dfrac{24}{8} = 3$.`,
        r`Sau mỗi chu kì, lượng chất còn lại giảm một nửa: $m = m_0 \cdot 2^{-t/T} = \dfrac{16}{2^3}$.`,
        r`$m = \dfrac{16}{8} = 2{,}0\ \mathrm{mg}$. Chia $16$ cho $3$ (ra $5{,}3\ \mathrm{mg}$) là sai, vì khối lượng không giảm đều theo thời gian.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Một nhóm học sinh đo nhiệt nóng chảy riêng của nước đá. Các bạn cho nước đá đập nhỏ đang tan ở $0\,^\circ\mathrm{C}$ vào phễu, đặt một dây nung ngập trong nước đá (hình vẽ). Nước chảy ra khỏi phễu được hứng vào cốc đặt trên cân. Trong $4$ phút đầu, dây nung chưa bật. Từ phút thứ $4$ đến phút thứ $10$, dây nung hoạt động với công suất không đổi $28\ \mathrm{W}$. Bảng dưới ghi khối lượng nước $m$ trong cốc theo thời gian $t$. Coi nhiệt lượng nước đá nhận từ môi trường trong mỗi phút là như nhau suốt thí nghiệm, và toàn bộ nhiệt lượng dây nung toả ra đều truyền cho nước đá.`,
      figure: FIG_ICE,
      table: {
        head: [r`$t$ (phút)`, r`$0$`, r`$2$`, r`$4$`, r`$6$`, r`$8$`, r`$10$`],
        rows: [[r`$m$ (g)`, r`$0$`, r`$2{,}0$`, r`$4{,}0$`, r`$16{,}0$`, r`$28{,}0$`, r`$40{,}0$`]],
      },
      statements: [
        {
          text: r`Trong khi nước đá đang nóng chảy, nhiệt độ của nước đá không thay đổi.`,
          answer: true,
          explain: r`Nước đá là chất rắn kết tinh. Trong suốt quá trình nóng chảy, nhiệt độ của nó giữ ở $0\,^\circ\mathrm{C}$; nhiệt lượng nhận vào dùng để phá vỡ liên kết giữa các phân tử chứ không làm tăng nhiệt độ.`,
        },
        {
          text: r`Khi chưa bật dây nung, mỗi phút có $1{,}0\ \mathrm{g}$ nước đá tan do nhận nhiệt từ môi trường.`,
          answer: true,
          steps: [
            r`Trong $4$ phút đầu dây nung chưa bật, nước đá chỉ nhận nhiệt từ môi trường (không khí, phễu).`,
            r`Theo bảng, trong $4$ phút đó có $4{,}0\ \mathrm{g}$ nước chảy ra.`,
            r`Mỗi phút: $\dfrac{4{,}0}{4} = 1{,}0\ \mathrm{g}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trong $6$ phút bật dây nung, khối lượng nước đá tan do nhiệt lượng của dây nung cung cấp là $36\ \mathrm{g}$.`,
          answer: false,
          steps: [
            r`Từ phút $4$ đến phút $10$, khối lượng nước chảy ra thêm: $40{,}0 - 4{,}0 = 36{,}0\ \mathrm{g}$.`,
            r`Trong $6$ phút này nước đá vẫn nhận nhiệt từ môi trường, làm tan $1{,}0 \cdot 6 = 6{,}0\ \mathrm{g}$.`,
            r`Phần tan do dây nung: $36{,}0 - 6{,}0 = 30{,}0\ \mathrm{g}$.`,
            r`Phát biểu sai: $36\ \mathrm{g}$ là tổng lượng tan do cả dây nung và môi trường.`,
          ],
        },
        {
          text: r`Nhiệt nóng chảy riêng của nước đá tính được từ thí nghiệm này là $3{,}36 \cdot 10^5\ \mathrm{J/kg}$.`,
          answer: true,
          steps: [
            r`Thời gian bật dây nung: $6$ phút $= 360\ \mathrm{s}$.`,
            r`Nhiệt lượng dây nung toả ra: $Q = Pt = 28 \cdot 360 = 10\,080\ \mathrm{J}$.`,
            r`Khối lượng nước đá tan do dây nung: $m = 36{,}0 - 6{,}0 = 30{,}0\ \mathrm{g} = 0{,}030\ \mathrm{kg}$.`,
            r`$\lambda = \dfrac{Q}{m} = \dfrac{10\,080}{0{,}030} = 3{,}36 \cdot 10^5\ \mathrm{J/kg}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một lượng khí xác định được giữ trong xilanh đặt thẳng đứng nhờ một pit-tông rất nhẹ, trượt không ma sát. Vì thế áp suất của khí trong xilanh luôn bằng áp suất khí quyển, là $1{,}0 \cdot 10^5\ \mathrm{Pa}$. Đun nóng chậm, khí biến đổi từ trạng thái (1) sang trạng thái (2). Hình vẽ là đồ thị thể tích $V$ của khí theo nhiệt độ tuyệt đối $T$. Coi khí là khí lí tưởng.`,
      figure: FIG_VT,
      statements: [
        {
          text: r`Trong quá trình từ (1) đến (2), thể tích của khí tỉ lệ thuận với nhiệt độ tuyệt đối của nó.`,
          answer: true,
          explain: r`Áp suất của khí không đổi nên đây là quá trình đẳng áp. Theo định luật Charles, $\dfrac{V}{T}$ là hằng số. Đồ thị cũng cho thấy điều đó: đường kéo dài của đoạn (1)–(2) đi qua gốc toạ độ, và $\dfrac{2{,}4}{300} = \dfrac{3{,}2}{400}$.`,
        },
        {
          text: r`Khi khí nóng lên từ (1) đến (2), mật độ phân tử khí (số phân tử trong một đơn vị thể tích) tăng.`,
          answer: false,
          explain: r`Lượng khí xác định nên số phân tử $N$ không đổi, trong khi thể tích tăng từ $2{,}4$ lít lên $3{,}2$ lít. Mật độ phân tử $\dfrac{N}{V}$ vì thế giảm, không tăng.`,
        },
        {
          text: r`Khi nhiệt độ của khí là $77\,^\circ\mathrm{C}$ thì thể tích của khí là $2{,}8$ lít.`,
          answer: true,
          steps: [
            r`Đổi nhiệt độ: $T = 77 + 273 = 350\ \mathrm{K}$, nằm giữa trạng thái (1) và (2).`,
            r`Đọc đồ thị ở trạng thái (1): $T_1 = 300\ \mathrm{K}$, $V_1 = 2{,}4$ lít.`,
            r`Định luật Charles: $\dfrac{V}{T} = \dfrac{V_1}{T_1}$ nên $V = 2{,}4 \cdot \dfrac{350}{300}$.`,
            r`$V = 2{,}8$ lít. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Biết trong quá trình từ (1) đến (2) khí nhận nhiệt lượng $280\ \mathrm{J}$. Nội năng của khí tăng $360\ \mathrm{J}$.`,
          answer: false,
          steps: [
            r`Độ tăng thể tích: $\Delta V = 3{,}2 - 2{,}4 = 0{,}8$ lít $= 0{,}8 \cdot 10^{-3}\ \mathrm{m^3}$.`,
            r`Khí dãn đẳng áp nên thực hiện công có độ lớn $p\Delta V = 1{,}0 \cdot 10^5 \cdot 0{,}8 \cdot 10^{-3} = 80\ \mathrm{J}$.`,
            r`Định luật 1 nhiệt động lực học: $\Delta U = A + Q$. Khí nhận nhiệt nên $Q = 280\ \mathrm{J}$; khí thực hiện công nên $A = -80\ \mathrm{J}$.`,
            r`$\Delta U = -80 + 280 = 200\ \mathrm{J}$.`,
            r`Phát biểu sai: nội năng tăng $200\ \mathrm{J}$. Số $360\ \mathrm{J}$ là do cộng công vào thay vì trừ đi.`,
          ],
        },
      ],
    },
    {
      q: r`Mô hình máy phát điện xoay chiều gồm một khung dây dẫn phẳng có $200$ vòng, quay đều quanh một trục nằm trong mặt phẳng khung. Khung đặt trong từ trường đều có vectơ cảm ứng từ vuông góc với trục quay. Suất điện động $e$ xuất hiện trong khung biến thiên theo thời gian $t$ như đồ thị trên hình. Lấy $\pi = 3{,}14$.`,
      figure: FIG_EMF,
      statements: [
        {
          text: r`Chu kì của suất điện động là $0{,}02\ \mathrm{s}$.`,
          answer: true,
          explain: r`Trên đồ thị, suất điện động lặp lại như cũ sau mỗi $20\ \mathrm{ms}$ (ví dụ từ $t = 0$ đến $t = 20\ \mathrm{ms}$ là trọn một dao động). Vậy $T = 20\ \mathrm{ms} = 0{,}02\ \mathrm{s}$.`,
        },
        {
          text: r`Tại thời điểm $t = 0$, từ thông qua khung dây bằng $0$.`,
          answer: false,
          steps: [
            r`Suất điện động cảm ứng cho biết tốc độ biến thiên của từ thông: $e = -\dfrac{\Delta\Phi}{\Delta t}$.`,
            r`Đồ thị cho thấy tại $t = 0$ thì $e = 0$, tức là lúc đó từ thông tạm thời không biến thiên.`,
            r`Từ thông biến thiên điều hoà, nó chỉ ngừng biến thiên khi đang ở giá trị cực đại hoặc cực tiểu (mặt phẳng khung vuông góc với đường sức từ).`,
            r`Vậy tại $t = 0$ từ thông có độ lớn cực đại chứ không bằng $0$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Suất điện động hiệu dụng của máy phát xấp xỉ $22{,}2\ \mathrm{V}$.`,
          answer: true,
          steps: [
            r`Đọc đồ thị: suất điện động cực đại $E_0 = 31{,}4\ \mathrm{V}$.`,
            r`Suất điện động hiệu dụng: $E = \dfrac{E_0}{\sqrt{2}} = \dfrac{31{,}4}{\sqrt{2}}$.`,
            r`$E \approx 22{,}2\ \mathrm{V}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Từ thông cực đại qua mỗi vòng dây của khung là $5 \cdot 10^{-4}\ \mathrm{Wb}$.`,
          answer: true,
          steps: [
            r`Tốc độ góc của khung: $\omega = \dfrac{2\pi}{T} = \dfrac{2 \cdot 3{,}14}{0{,}02} = 314\ \mathrm{rad/s}$.`,
            r`Suất điện động cực đại của khung có $N$ vòng: $E_0 = N\Phi_0\omega$, với $\Phi_0$ là từ thông cực đại qua một vòng.`,
            r`$\Phi_0 = \dfrac{E_0}{N\omega} = \dfrac{31{,}4}{200 \cdot 314}$.`,
            r`$\Phi_0 = 5 \cdot 10^{-4}\ \mathrm{Wb}$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Cây xanh hấp thụ carbon từ không khí, trong đó có một lượng rất nhỏ đồng vị phóng xạ $^{14}_{6}\mathrm{C}$ (chu kì bán rã $5\,730$ năm). Khi cây còn sống, mỗi gam carbon trong cây có độ phóng xạ $0{,}23\ \mathrm{Bq}$. Khi cây chết, nó không hấp thụ carbon nữa, lượng $^{14}_{6}\mathrm{C}$ trong gỗ chỉ còn giảm dần do phóng xạ. Các nhà khảo cổ đo được mỗi gam carbon lấy từ một mẫu gỗ cổ có độ phóng xạ $0{,}0575\ \mathrm{Bq}$.`,
      statements: [
        {
          text: r`Hạt nhân $^{14}_{6}\mathrm{C}$ có $6$ proton và $8$ neutron.`,
          answer: true,
          explain: r`Số proton là $Z = 6$. Số neutron là $A - Z = 14 - 6 = 8$.`,
        },
        {
          text: r`Sau khi cây chết, độ phóng xạ của mẫu gỗ giảm đều theo thời gian: cứ mỗi năm giảm đi một lượng như nhau.`,
          answer: false,
          explain: r`Độ phóng xạ giảm theo hàm số mũ: $H = H_0 \cdot 2^{-t/T}$. Cứ sau mỗi chu kì bán rã, độ phóng xạ giảm còn một nửa, nên lượng giảm trong mỗi năm ngày càng nhỏ dần chứ không bằng nhau.`,
        },
        {
          text: r`Tuổi của mẫu gỗ cổ (thời gian từ khi cây chết) là $11\,460$ năm.`,
          answer: true,
          steps: [
            r`Tỉ số độ phóng xạ hiện nay và ban đầu của mỗi gam carbon: $\dfrac{H}{H_0} = \dfrac{0{,}0575}{0{,}23} = \dfrac{1}{4}$.`,
            r`$H = H_0 \cdot 2^{-t/T}$ nên $2^{-t/T} = \dfrac{1}{4} = 2^{-2}$, suy ra $t = 2T$.`,
            r`$t = 2 \cdot 5\,730 = 11\,460$ năm. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Một mẫu gỗ khác mà mỗi gam carbon có độ phóng xạ bằng $80\%$ so với cây đang sống thì có tuổi khoảng $1\,146$ năm.`,
          answer: false,
          steps: [
            r`Ta có $\dfrac{H}{H_0} = 2^{-t/T} = 0{,}8$.`,
            r`Lấy logarit: $\dfrac{t}{T} = \log_2 \dfrac{1}{0{,}8} = \log_2 1{,}25 \approx 0{,}322$.`,
            r`$t \approx 0{,}322 \cdot 5\,730 \approx 1\,845$ năm.`,
            r`Phát biểu sai. Số $1\,146$ năm ($20\%$ của $5\,730$ năm) có được khi coi độ phóng xạ giảm đều theo thời gian, mà điều đó không đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Người ta ấn pit-tông để nén khí trong một xilanh, thực hiện công $250\ \mathrm{J}$ lên khí. Trong lúc đó khí nóng lên và truyền ra môi trường nhiệt lượng $90\ \mathrm{J}$. Nội năng của khí tăng thêm bao nhiêu jun?`,
      answer: "160",
      steps: [
        r`Định luật 1 nhiệt động lực học: $\Delta U = A + Q$, với $A$ và $Q$ là công và nhiệt lượng mà khí nhận được.`,
        r`Khí bị nén, tức là nhận công, nên $A = +250\ \mathrm{J}$.`,
        r`Khí truyền nhiệt ra ngoài (không phải nhận nhiệt) nên $Q = -90\ \mathrm{J}$.`,
        r`$\Delta U = 250 - 90 = 160\ \mathrm{J}$. Đáp án: 160.`,
      ],
    },
    {
      q: r`Thả một miếng nhôm khối lượng $0{,}20\ \mathrm{kg}$ đang ở $100\,^\circ\mathrm{C}$ vào một cốc chứa $0{,}50\ \mathrm{kg}$ nước ở $20\,^\circ\mathrm{C}$. Nhiệt dung riêng của nhôm là $880\ \mathrm{J/(kg \cdot K)}$, của nước là $4\,200\ \mathrm{J/(kg \cdot K)}$. Bỏ qua sự trao đổi nhiệt với cốc và môi trường. Nhiệt độ của nước khi có cân bằng nhiệt là bao nhiêu độ Celsius? Làm tròn kết quả đến hàng phần mười.`,
      answer: "26,2",
      steps: [
        r`Gọi $t$ là nhiệt độ khi cân bằng. Nhôm toả nhiệt: $Q_1 = 0{,}20 \cdot 880 \cdot (100 - t) = 176(100 - t)$.`,
        r`Nước thu nhiệt: $Q_2 = 0{,}50 \cdot 4\,200 \cdot (t - 20) = 2\,100(t - 20)$.`,
        r`Cân bằng nhiệt: $Q_1 = Q_2$ nên $176(100 - t) = 2\,100(t - 20)$.`,
        r`$17\,600 + 42\,000 = 2\,276\,t$, suy ra $t = \dfrac{59\,600}{2\,276} \approx 26{,}19\,^\circ\mathrm{C}$.`,
        r`Làm tròn đến hàng phần mười: 26,2.`,
      ],
    },
    {
      q: r`Một bình chứa khí lí tưởng ở nhiệt độ $27\,^\circ\mathrm{C}$. Động năng tịnh tiến trung bình của một phân tử khí trong bình là $x \cdot 10^{-21}\ \mathrm{J}$. Cho hằng số Boltzmann $k = 1{,}38 \cdot 10^{-23}\ \mathrm{J/K}$ và $T = t + 273$. Tìm $x$, làm tròn đến hàng phần trăm.`,
      answer: "6,21",
      steps: [
        r`Đổi nhiệt độ: $T = 27 + 273 = 300\ \mathrm{K}$.`,
        r`Động năng tịnh tiến trung bình của phân tử: $E_\mathrm{d} = \dfrac{3}{2}kT$.`,
        r`$E_\mathrm{d} = \dfrac{3}{2} \cdot 1{,}38 \cdot 10^{-23} \cdot 300 = 6{,}21 \cdot 10^{-21}\ \mathrm{J}$.`,
        r`Vậy $x = 6{,}21$. Đáp án: 6,21.`,
      ],
    },
    {
      q: r`Buổi sáng, không khí trong một lốp xe ô tô có áp suất $3{,}0 \cdot 10^5\ \mathrm{Pa}$, nhiệt độ $22\,^\circ\mathrm{C}$ và thể tích $30{,}0$ lít. Sau khi xe chạy đường dài, không khí trong lốp nóng lên đến $57\,^\circ\mathrm{C}$ và lốp nở ra, thể tích tăng thành $30{,}6$ lít. Coi không khí trong lốp là khí lí tưởng, lượng khí trong lốp không đổi; lấy $T = t + 273$. Áp suất của không khí trong lốp lúc đó là $x \cdot 10^5\ \mathrm{Pa}$. Tìm $x$, làm tròn đến hàng phần trăm.`,
      answer: "3,29",
      steps: [
        r`Đổi nhiệt độ: $T_1 = 22 + 273 = 295\ \mathrm{K}$; $T_2 = 57 + 273 = 330\ \mathrm{K}$.`,
        r`Lượng khí không đổi, cả ba thông số đều thay đổi nên dùng phương trình trạng thái: $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$.`,
        r`$p_2 = p_1 \cdot \dfrac{V_1}{V_2} \cdot \dfrac{T_2}{T_1} = 3{,}0 \cdot 10^5 \cdot \dfrac{30{,}0}{30{,}6} \cdot \dfrac{330}{295}$ (hai thể tích cùng đơn vị lít nên không cần đổi).`,
        r`$p_2 \approx 3{,}29 \cdot 10^5\ \mathrm{Pa}$. Đáp án: 3,29.`,
      ],
    },
    {
      q: r`Một cuộn dây dẫn kín gồm $500$ vòng, mỗi vòng có diện tích $20\ \mathrm{cm^2}$, điện trở của cả cuộn dây là $16\ \Omega$. Cuộn dây đặt trong từ trường đều có các đường sức từ vuông góc với mặt phẳng các vòng dây. Trong $0{,}05\ \mathrm{s}$, độ lớn cảm ứng từ giảm đều từ $0{,}6\ \mathrm{T}$ xuống $0{,}2\ \mathrm{T}$. Cường độ dòng điện cảm ứng trong cuộn dây trong thời gian đó là bao nhiêu ampe?`,
      answer: "0,5",
      steps: [
        r`Đổi diện tích: $S = 20\ \mathrm{cm^2} = 2 \cdot 10^{-3}\ \mathrm{m^2}$.`,
        r`Độ biến thiên từ thông qua mỗi vòng dây có độ lớn: $|\Delta\Phi| = |\Delta B| \cdot S = (0{,}6 - 0{,}2) \cdot 2 \cdot 10^{-3} = 8 \cdot 10^{-4}\ \mathrm{Wb}$.`,
        r`Suất điện động cảm ứng trong cuộn dây $N$ vòng: $|e| = N\dfrac{|\Delta\Phi|}{\Delta t} = 500 \cdot \dfrac{8 \cdot 10^{-4}}{0{,}05} = 8\ \mathrm{V}$.`,
        r`Cường độ dòng điện cảm ứng: $I = \dfrac{|e|}{R} = \dfrac{8}{16} = 0{,}5\ \mathrm{A}$. Đáp án: 0,5.`,
      ],
    },
    {
      q: r`Xét phản ứng tổng hợp hạt nhân $^{2}_{1}\mathrm{H} + {}^{3}_{1}\mathrm{H} \rightarrow {}^{4}_{2}\mathrm{He} + {}^{1}_{0}\mathrm{n}$. Khối lượng của các hạt nhân $^{2}_{1}\mathrm{H}$, $^{3}_{1}\mathrm{H}$, $^{4}_{2}\mathrm{He}$ và của neutron lần lượt là $2{,}01355\ \mathrm{amu}$; $3{,}01550\ \mathrm{amu}$; $4{,}00151\ \mathrm{amu}$ và $1{,}00867\ \mathrm{amu}$. Cho $1\ \mathrm{amu} = 931{,}5\ \mathrm{MeV}/c^2$; $1\ \mathrm{MeV} = 1{,}6 \cdot 10^{-13}\ \mathrm{J}$; $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$. Năng lượng toả ra khi có $2{,}0\ \mathrm{mol}$ hạt nhân $^{4}_{2}\mathrm{He}$ được tạo thành là $x \cdot 10^{12}\ \mathrm{J}$. Tìm $x$, làm tròn đến hàng phần mười.`,
      answer: "3,4",
      steps: [
        r`Tổng khối lượng trước phản ứng: $2{,}01355 + 3{,}01550 = 5{,}02905\ \mathrm{amu}$.`,
        r`Tổng khối lượng sau phản ứng: $4{,}00151 + 1{,}00867 = 5{,}01018\ \mathrm{amu}$.`,
        r`Độ hụt khối lượng: $\Delta m = 5{,}02905 - 5{,}01018 = 0{,}01887\ \mathrm{amu}$.`,
        r`Năng lượng toả ra của một phản ứng: $\Delta E = 0{,}01887 \cdot 931{,}5 \approx 17{,}58\ \mathrm{MeV}$.`,
        r`Mỗi phản ứng tạo ra một hạt nhân heli, nên số phản ứng là $N = 2{,}0 \cdot 6{,}02 \cdot 10^{23} = 1{,}204 \cdot 10^{24}$.`,
        r`Năng lượng toả ra: $E = N \cdot \Delta E = 1{,}204 \cdot 10^{24} \cdot 17{,}58 \cdot 1{,}6 \cdot 10^{-13} \approx 3{,}39 \cdot 10^{12}\ \mathrm{J}$.`,
        r`Vậy $x \approx 3{,}4$. Đáp án: 3,4.`,
      ],
    },
  ],
};

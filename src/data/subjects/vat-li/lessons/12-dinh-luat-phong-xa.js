// Vật lí 12, chương 4: Định luật phóng xạ. Chu kì bán rã và độ phóng xạ.
const r = String.raw;

export default {
  title: "Định luật phóng xạ. Chu kì bán rã và độ phóng xạ",
  goals: [
    r`Phát biểu được định nghĩa chu kì bán rã, hằng số phóng xạ và độ phóng xạ.`,
    r`Dùng được định luật phóng xạ $N = N_0 e^{-\lambda t} = N_0 \cdot 2^{-t/T}$ để tính số hạt nhân, khối lượng còn lại và đã phân rã.`,
    r`Tính được độ phóng xạ $H = \lambda N$ của một mẫu từ khối lượng của nó, đọc được đồ thị phóng xạ.`,
  ],
  blocks: [
    {
      type: "text",
      text: r`Sau một lần chụp xạ hình, bác sĩ dặn bệnh nhân rằng chất phóng xạ trong người sẽ gần hết sau một hai ngày. Còn chất thải của nhà máy điện hạt nhân thì phải cất giữ hàng nghìn năm. Vì sao có chất hết phóng xạ rất nhanh, có chất lại rất lâu? Câu trả lời nằm ở một con số riêng của mỗi đồng vị: chu kì bán rã.`,
    },
    { type: "heading", text: "Chu kì bán rã" },
    {
      type: "text",
      text: r`Ta không biết trước hạt nhân nào sẽ phân rã lúc nào. Nhưng với một số rất lớn hạt nhân cùng loại thì có quy luật rõ ràng: cứ sau một khoảng thời gian nhất định, số hạt nhân chưa phân rã lại giảm còn một nửa.`,
    },
    {
      type: "key",
      title: "Chu kì bán rã",
      text: r`Chu kì bán rã $T$ là thời gian để một nửa số hạt nhân phóng xạ ban đầu của mẫu bị phân rã. Mỗi đồng vị phóng xạ có một chu kì bán rã riêng, không phụ thuộc vào nhiệt độ, áp suất hay lượng chất.`,
    },
    {
      type: "table",
      table: {
        head: ["Đồng vị", "Chu kì bán rã"],
        rows: [
          [r`$^{222}_{86}\mathrm{Rn}$`, "3,82 ngày"],
          [r`$^{131}_{53}\mathrm{I}$`, "8,02 ngày"],
          [r`$^{210}_{84}\mathrm{Po}$`, "138,4 ngày"],
          [r`$^{60}_{27}\mathrm{Co}$`, "5,27 năm"],
          [r`$^{137}_{55}\mathrm{Cs}$`, "30,1 năm"],
          [r`$^{14}_{6}\mathrm{C}$`, "5 730 năm"],
          [r`$^{238}_{92}\mathrm{U}$`, r`$4{,}47 \cdot 10^{9}$ năm`],
        ],
      },
    },
    { type: "heading", text: "Định luật phóng xạ" },
    {
      type: "key",
      title: "Định luật phóng xạ",
      text: r`Số hạt nhân chưa phân rã của một mẫu phóng xạ giảm theo thời gian theo quy luật hàm số mũ: $N = N_0 e^{-\lambda t} = N_0 \cdot 2^{-t/T}$. Trong đó $N_0$ là số hạt nhân lúc đầu ($t = 0$), $N$ là số hạt nhân còn lại ở thời điểm $t$, $T$ là chu kì bán rã, $\lambda$ là hằng số phóng xạ.`,
    },
    {
      type: "key",
      title: "Hằng số phóng xạ",
      text: r`$\lambda = \dfrac{\ln 2}{T} \approx \dfrac{0{,}693}{T}$, đơn vị là $\mathrm{s^{-1}}$ khi $T$ tính bằng giây. Hằng số phóng xạ đặc trưng cho từng đồng vị: $\lambda$ càng lớn (tức $T$ càng ngắn) thì chất phân rã càng nhanh.`,
    },
    {
      type: "figure",
      svg: r`<svg viewBox="0 0 340 215" xmlns="http://www.w3.org/2000/svg"><defs><marker id="dlpx-m" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M45 180H330" marker-end="url(#dlpx-m)"/><path d="M45 180V12" marker-end="url(#dlpx-m)"/><path d="M110 180v5M175 180v5M240 180v5M305 180v5M45 30h-5M45 105h-5M45 142.5h-5M45 161.3h-5"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M45 105H110V180"/><path d="M45 142.5H175V180"/><path d="M45 161.3H240V180"/></g><polyline points="45.0,30.0 53.1,42.4 61.2,53.9 69.4,64.3 77.5,73.9 85.6,82.7 93.8,90.8 101.9,98.2 110.0,105.0 118.1,111.2 126.2,116.9 134.4,122.2 142.5,127.0 150.6,131.4 158.8,135.4 166.9,139.1 175.0,142.5 183.1,145.6 191.2,148.5 199.4,151.1 207.5,153.5 215.6,155.7 223.8,157.7 231.9,159.6 240.0,161.2 248.1,162.8 256.2,164.2 264.4,165.5 272.5,166.7 280.6,167.8 288.8,168.9 296.9,169.8 305.0,170.6" fill="none" stroke="#38b6ff" stroke-width="2.2"/><g font-size="12" fill="currentColor"><text x="110" y="200" text-anchor="middle">T</text><text x="175" y="200" text-anchor="middle">2T</text><text x="240" y="200" text-anchor="middle">3T</text><text x="305" y="200" text-anchor="middle">4T</text><text x="326" y="200" text-anchor="middle">t</text><text x="36" y="34" text-anchor="end">N₀</text><text x="36" y="109" text-anchor="end">N₀/2</text><text x="36" y="146" text-anchor="end">N₀/4</text><text x="36" y="166" text-anchor="end">N₀/8</text><text x="41" y="198" text-anchor="end">0</text><text x="54" y="16">N</text></g></svg>`,
      caption: r`Số hạt nhân còn lại theo thời gian. Cứ sau mỗi chu kì bán rã T, số hạt nhân giảm còn một nửa.`,
    },
    {
      type: "list",
      items: [
        r`Sau thời gian $t = T$ còn lại $\dfrac{N_0}{2}$. Sau $2T$ còn $\dfrac{N_0}{4}$. Sau $3T$ còn $\dfrac{N_0}{8}$. Sau $kT$ còn $\dfrac{N_0}{2^k}$.`,
        r`Số hạt nhân đã phân rã sau thời gian $t$: $\Delta N = N_0 - N = N_0 \left(1 - 2^{-t/T}\right)$.`,
        r`Khối lượng chất phóng xạ còn lại cũng giảm theo cùng quy luật: $m = m_0 \cdot 2^{-t/T}$.`,
        r`Số hạt nhân có trong khối lượng $m$ (gam) của một đồng vị: $N = \dfrac{m}{M} N_A$, với $M$ là khối lượng mol ($\mathrm{g/mol}$, có giá trị xấp xỉ bằng số nucleon $A$) và $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$.`,
      ],
    },
    {
      type: "example",
      q: r`Iodine $^{131}_{53}\mathrm{I}$ dùng trong điều trị bệnh tuyến giáp có chu kì bán rã $8{,}02$ ngày. Một mẫu ban đầu chứa $4{,}0 \cdot 10^{12}$ hạt nhân $^{131}_{53}\mathrm{I}$. Sau $24{,}06$ ngày, mẫu còn lại bao nhiêu hạt nhân $^{131}_{53}\mathrm{I}$ và đã có bao nhiêu hạt nhân bị phân rã?`,
      steps: [
        r`Tính số chu kì: $\dfrac{t}{T} = \dfrac{24{,}06}{8{,}02} = 3$.`,
        r`Số hạt nhân còn lại: $N = N_0 \cdot 2^{-3} = \dfrac{4{,}0 \cdot 10^{12}}{8} = 5{,}0 \cdot 10^{11}$.`,
        r`Số hạt nhân đã phân rã: $\Delta N = N_0 - N = 4{,}0 \cdot 10^{12} - 0{,}5 \cdot 10^{12} = 3{,}5 \cdot 10^{12}$.`,
        r`Vậy còn lại $5{,}0 \cdot 10^{11}$ hạt nhân (bằng $\dfrac{1}{8}$ ban đầu), đã phân rã $3{,}5 \cdot 10^{12}$ hạt nhân.`,
      ],
    },
    { type: "heading", text: "Độ phóng xạ" },
    {
      type: "text",
      text: r`Hai mẫu có cùng số hạt nhân phóng xạ chưa chắc đã "mạnh" như nhau: mẫu nào phân rã nhanh hơn thì phát ra nhiều tia hơn trong mỗi giây. Để đo mức độ mạnh yếu đó, ta dùng độ phóng xạ.`,
    },
    {
      type: "key",
      title: "Độ phóng xạ",
      text: r`Độ phóng xạ $H$ của một mẫu là số hạt nhân phân rã trong một giây: $H = \lambda N$. Đơn vị là becquerel ($\mathrm{Bq}$): $1\ \mathrm{Bq}$ là 1 phân rã trong 1 giây. Còn dùng đơn vị curie: $1\ \mathrm{Ci} = 3{,}7 \cdot 10^{10}\ \mathrm{Bq}$. Vì $N$ giảm theo thời gian nên độ phóng xạ cũng giảm theo cùng quy luật: $H = H_0 e^{-\lambda t} = H_0 \cdot 2^{-t/T}$, với $H_0 = \lambda N_0$ là độ phóng xạ ban đầu.`,
    },
    {
      type: "list",
      items: [
        r`Khi tính $H$ theo $\mathrm{Bq}$, phải đổi chu kì bán rã $T$ ra giây để $\lambda$ có đơn vị $\mathrm{s^{-1}}$.`,
        r`Khi chỉ tính tỉ số $\dfrac{t}{T}$ thì không cần đổi ra giây, chỉ cần $t$ và $T$ cùng đơn vị.`,
        r`Độ phóng xạ tỉ lệ với số hạt nhân chưa phân rã, nên đo độ phóng xạ là cách thường dùng để theo dõi lượng chất phóng xạ còn lại.`,
      ],
    },
    {
      type: "example",
      q: r`Tính độ phóng xạ của $1{,}0\ \mathrm{mg}$ cobalt $^{60}_{27}\mathrm{Co}$. Biết chu kì bán rã của $^{60}_{27}\mathrm{Co}$ là $5{,}27$ năm, 1 năm có 365 ngày, khối lượng mol của $^{60}_{27}\mathrm{Co}$ là $60\ \mathrm{g/mol}$, $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$.`,
      steps: [
        r`Số hạt nhân: $N = \dfrac{m}{M} N_A = \dfrac{1{,}0 \cdot 10^{-3}}{60} \cdot 6{,}02 \cdot 10^{23} \approx 1{,}00 \cdot 10^{19}$.`,
        r`Đổi chu kì bán rã ra giây: $T = 5{,}27 \cdot 365 \cdot 86\,400 \approx 1{,}66 \cdot 10^{8}\ \mathrm{s}$.`,
        r`Hằng số phóng xạ: $\lambda = \dfrac{\ln 2}{T} = \dfrac{0{,}693}{1{,}66 \cdot 10^{8}} \approx 4{,}17 \cdot 10^{-9}\ \mathrm{s^{-1}}$.`,
        r`Độ phóng xạ: $H = \lambda N = 4{,}17 \cdot 10^{-9} \cdot 1{,}00 \cdot 10^{19} \approx 4{,}2 \cdot 10^{10}\ \mathrm{Bq}$.`,
        r`Đổi ra curie: $H \approx \dfrac{4{,}2 \cdot 10^{10}}{3{,}7 \cdot 10^{10}} \approx 1{,}1\ \mathrm{Ci}$. Chỉ 1 miligam cobalt-60 đã có hơn 40 tỉ phân rã mỗi giây.`,
      ],
    },
    {
      type: "key",
      title: "Ghi nhớ",
      text: r`Chu kì bán rã $T$ là thời gian để một nửa số hạt nhân của mẫu phân rã. Định luật phóng xạ: $N = N_0 e^{-\lambda t} = N_0 \cdot 2^{-t/T}$, với $\lambda = \dfrac{\ln 2}{T}$. Khối lượng và độ phóng xạ giảm theo cùng quy luật: $m = m_0 \cdot 2^{-t/T}$, $H = H_0 \cdot 2^{-t/T}$. Độ phóng xạ $H = \lambda N$ là số phân rã trong một giây, đơn vị $\mathrm{Bq}$, $1\ \mathrm{Ci} = 3{,}7 \cdot 10^{10}\ \mathrm{Bq}$. Số hạt nhân trong khối lượng $m$: $N = \dfrac{m}{M} N_A$.`,
    },
    {
      type: "list",
      items: [
        r`Lỗi hay gặp: nhầm số hạt còn lại với số hạt đã phân rã. Đề hỏi "đã phân rã" thì lấy $N_0 - N$.`,
        r`Lỗi hay gặp: cho rằng sau $2T$ chất phóng xạ hết hẳn. Sau $2T$ vẫn còn $\dfrac{1}{4}$ lượng ban đầu.`,
        r`Lỗi hay gặp: tính $H = \lambda N$ mà để $T$ theo ngày hoặc năm. Khi đó kết quả không phải là $\mathrm{Bq}$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một mẫu chất phóng xạ có chu kì bán rã $T$. Sau thời gian $2T$ kể từ lúc đầu, bao nhiêu phần trăm số hạt nhân ban đầu đã bị phân rã?`,
      options: ["25%", "50%", "75%", "87,5%"],
      answer: 2,
      steps: [
        r`Số hạt nhân còn lại: $N = N_0 \cdot 2^{-2} = \dfrac{N_0}{4}$, tức còn 25%.`,
        r`Số hạt nhân đã phân rã: $N_0 - \dfrac{N_0}{4} = \dfrac{3N_0}{4}$.`,
        r`Vậy 75% số hạt nhân ban đầu đã phân rã.`,
      ],
    },
    {
      kind: "choice",
      q: r`Khí radon $^{222}_{86}\mathrm{Rn}$ có chu kì bán rã $3{,}82$ ngày. Lấy $\ln 2 = 0{,}693$ và 1 ngày bằng $86\,400\ \mathrm{s}$. Hằng số phóng xạ của $^{222}_{86}\mathrm{Rn}$ xấp xỉ bằng`,
      options: [r`$2{,}1 \cdot 10^{-6}\ \mathrm{s^{-1}}$.`, r`$3{,}0 \cdot 10^{-6}\ \mathrm{s^{-1}}$.`, r`$0{,}18\ \mathrm{s^{-1}}$.`, r`$4{,}8 \cdot 10^{5}\ \mathrm{s^{-1}}$.`],
      answer: 0,
      steps: [
        r`Đổi chu kì bán rã ra giây: $T = 3{,}82 \cdot 86\,400 \approx 3{,}30 \cdot 10^{5}\ \mathrm{s}$.`,
        r`$\lambda = \dfrac{\ln 2}{T} = \dfrac{0{,}693}{3{,}30 \cdot 10^{5}}$.`,
        r`$\lambda \approx 2{,}1 \cdot 10^{-6}\ \mathrm{s^{-1}}$.`,
        r`Chọn $2{,}1 \cdot 10^{-6}\ \mathrm{s^{-1}}$. (Nếu quên đổi ngày ra giây sẽ ra $0{,}18$.)`,
      ],
    },
    {
      kind: "choice",
      q: r`Hình bên là đồ thị số hạt nhân chưa phân rã $N$ của một mẫu chất phóng xạ theo thời gian $t$. Chu kì bán rã của chất này là`,
      figure: r`<svg viewBox="0 0 340 215" xmlns="http://www.w3.org/2000/svg"><defs><marker id="dlpx-n" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M45 180H318" marker-end="url(#dlpx-n)"/><path d="M45 180V14" marker-end="url(#dlpx-n)"/><path d="M105 180v5M165 180v5M225 180v5M285 180v5M45 144h-5M45 108h-5M45 72h-5M45 36h-5"/></g><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M45 108H105V180"/><path d="M45 144H165V180"/><path d="M45 162H225V180"/></g><polyline points="45.0,36.0 57.0,54.6 69.0,70.9 81.0,85.0 93.0,97.3 105.0,108.0 117.0,117.3 129.0,125.4 141.0,132.5 153.0,138.6 165.0,144.0 177.0,148.7 189.0,152.7 201.0,156.2 213.0,159.3 225.0,162.0 237.0,164.3 249.0,166.4 261.0,168.1 273.0,169.7 285.0,171.0" fill="none" stroke="#38b6ff" stroke-width="2.2"/><g font-size="12" fill="currentColor"><text x="105" y="200" text-anchor="middle">15</text><text x="165" y="200" text-anchor="middle">30</text><text x="225" y="200" text-anchor="middle">45</text><text x="285" y="200" text-anchor="middle">60</text><text x="318" y="204" text-anchor="middle">t (giờ)</text><text x="36" y="148" text-anchor="end">2</text><text x="36" y="112" text-anchor="end">4</text><text x="36" y="76" text-anchor="end">6</text><text x="36" y="40" text-anchor="end">8</text><text x="41" y="198" text-anchor="end">0</text><text x="54" y="18">N (10²⁰ hạt)</text></g></svg>`,
      options: [r`$30$ giờ.`, r`$45$ giờ.`, r`$7{,}5$ giờ.`, r`$15$ giờ.`],
      answer: 3,
      steps: [
        r`Lúc $t = 0$, đồ thị cho $N_0 = 8 \cdot 10^{20}$ hạt.`,
        r`Chu kì bán rã là thời gian để $N$ giảm còn một nửa, tức còn $4 \cdot 10^{20}$ hạt.`,
        r`Gióng từ $N = 4 \cdot 10^{20}$ sang đồ thị rồi xuống trục thời gian, ta được $t = 15$ giờ.`,
        r`Vậy $T = 15$ giờ. Kiểm tra: lúc $t = 30$ giờ còn $2 \cdot 10^{20}$ hạt, đúng bằng $\dfrac{N_0}{4}$.`,
      ],
    },
    {
      kind: "tf",
      q: r`Một mẫu ban đầu chứa $1{,}00\ \mathrm{mg}$ polonium $^{210}_{84}\mathrm{Po}$ nguyên chất. Đồng vị này phóng xạ $\alpha$ tạo thành chì $^{206}_{82}\mathrm{Pb}$ bền, chu kì bán rã $138{,}4$ ngày. Lấy khối lượng mol của $^{210}_{84}\mathrm{Po}$ là $210\ \mathrm{g/mol}$, $N_A = 6{,}02 \cdot 10^{23}\ \mathrm{mol^{-1}}$, $\ln 2 = 0{,}693$, 1 ngày bằng $86\,400\ \mathrm{s}$.`,
      statements: [
        {
          text: r`Số hạt nhân $^{210}_{84}\mathrm{Po}$ ban đầu trong mẫu xấp xỉ $2{,}87 \cdot 10^{18}$.`,
          answer: true,
          steps: [r`$N_0 = \dfrac{m}{M} N_A = \dfrac{1{,}00 \cdot 10^{-3}}{210} \cdot 6{,}02 \cdot 10^{23}$.`, r`$N_0 \approx 2{,}87 \cdot 10^{18}$ hạt nhân.`, r`Phát biểu đúng.`],
        },
        {
          text: r`Sau $276{,}8$ ngày, trong mẫu còn lại $0{,}50\ \mathrm{mg}$ $^{210}_{84}\mathrm{Po}$.`,
          answer: false,
          steps: [r`$\dfrac{t}{T} = \dfrac{276{,}8}{138{,}4} = 2$.`, r`$m = m_0 \cdot 2^{-2} = \dfrac{1{,}00}{4} = 0{,}25\ \mathrm{mg}$.`, r`Còn lại $0{,}25\ \mathrm{mg}$, không phải $0{,}50\ \mathrm{mg}$. Phát biểu sai.`],
        },
        {
          text: r`Độ phóng xạ ban đầu của mẫu xấp xỉ $1{,}66 \cdot 10^{11}\ \mathrm{Bq}$.`,
          answer: true,
          steps: [
            r`$T = 138{,}4 \cdot 86\,400 \approx 1{,}196 \cdot 10^{7}\ \mathrm{s}$.`,
            r`$\lambda = \dfrac{0{,}693}{1{,}196 \cdot 10^{7}} \approx 5{,}80 \cdot 10^{-8}\ \mathrm{s^{-1}}$.`,
            r`$H_0 = \lambda N_0 = 5{,}80 \cdot 10^{-8} \cdot 2{,}87 \cdot 10^{18} \approx 1{,}66 \cdot 10^{11}\ \mathrm{Bq}$.`,
            r`Phát biểu đúng.`,
          ],
        },
        {
          text: r`Nếu giữ mẫu ở nhiệt độ thấp thì chu kì bán rã của $^{210}_{84}\mathrm{Po}$ sẽ dài hơn $138{,}4$ ngày.`,
          answer: false,
          explain: r`Chu kì bán rã là đặc trưng của từng đồng vị, không phụ thuộc vào nhiệt độ, áp suất hay các điều kiện bên ngoài khác.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một liều thuốc chứa iodine $^{131}_{53}\mathrm{I}$ lúc sản xuất có độ phóng xạ $400\ \mathrm{MBq}$. Chu kì bán rã của $^{131}_{53}\mathrm{I}$ là $8{,}02$ ngày. Sau 12 ngày, độ phóng xạ của liều thuốc còn bao nhiêu $\mathrm{MBq}$ (làm tròn đến hàng đơn vị)?`,
      answer: "142",
      steps: [
        r`Độ phóng xạ giảm theo quy luật $H = H_0 \cdot 2^{-t/T}$.`,
        r`$\dfrac{t}{T} = \dfrac{12}{8{,}02} \approx 1{,}496$.`,
        r`$2^{-1{,}496} \approx 0{,}3545$.`,
        r`$H = 400 \cdot 0{,}3545 \approx 141{,}8\ \mathrm{MBq}$.`,
        r`Làm tròn đến hàng đơn vị: $142\ \mathrm{MBq}$.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nguồn cobalt $^{60}_{27}\mathrm{Co}$ dùng để chiếu xạ có chu kì bán rã $5{,}27$ năm. Nguồn phải được thay khi độ phóng xạ của nó giảm còn 10% giá trị ban đầu. Sau bao nhiêu năm thì phải thay nguồn (làm tròn đến hàng phần mười)?`,
      answer: "17,5",
      steps: [
        r`$H = H_0 \cdot 2^{-t/T} = 0{,}1 H_0$, suy ra $2^{t/T} = 10$.`,
        r`$\dfrac{t}{T} = \log_2 10 = \dfrac{\ln 10}{\ln 2} \approx 3{,}322$.`,
        r`$t = 3{,}322 \cdot 5{,}27 \approx 17{,}51$ năm.`,
        r`Làm tròn đến hàng phần mười: $17{,}5$ năm.`,
      ],
    },
  ],
};

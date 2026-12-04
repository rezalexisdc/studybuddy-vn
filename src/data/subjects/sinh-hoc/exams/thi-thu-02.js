// Đề thi thử tốt nghiệp THPT môn Sinh học, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

// Phả hệ: bệnh máu khó đông (gene lặn trên X) và nhóm máu ABO (chữ trong ngoặc).
const pedigree = `<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<g stroke="none" text-anchor="middle" font-weight="bold"><text x="12" y="44">I</text><text x="12" y="124">II</text><text x="12" y="204">III</text></g>
<g fill="none" stroke-width="1.5">
<line x1="61" y1="40" x2="109" y2="40"/><line x1="85" y1="40" x2="85" y2="80"/><line x1="50" y1="80" x2="120" y2="80"/><line x1="50" y1="80" x2="50" y2="109"/><line x1="120" y1="80" x2="120" y2="109"/>
<line x1="251" y1="40" x2="299" y2="40"/><line x1="275" y1="40" x2="275" y2="109"/>
<line x1="131" y1="120" x2="264" y2="120"/><line x1="197.5" y1="120" x2="197.5" y2="165"/><line x1="160" y1="165" x2="235" y2="165"/><line x1="160" y1="165" x2="160" y2="189"/><line x1="235" y1="165" x2="235" y2="187"/>
<rect x="39" y="29" width="22" height="22"/><circle cx="120" cy="40" r="11"/>
<circle cx="310" cy="40" r="11"/>
<circle cx="120" cy="120" r="11"/><rect x="264" y="109" width="22" height="22"/>
<circle cx="160" cy="200" r="11"/><polygon points="235,187 248,200 235,213 222,200"/>
</g>
<rect x="229" y="29" width="22" height="22" stroke-width="1.5"/><rect x="39" y="109" width="22" height="22" stroke-width="1.5"/>
<g stroke="none" text-anchor="middle">
<text x="50" y="67">1 (A)</text><text x="120" y="67">2 (B)</text><text x="240" y="67">3 (O)</text><text x="310" y="67">4 (AB)</text>
<text x="50" y="147">5 (O)</text><text x="120" y="147">6 (A)</text><text x="275" y="147">7 (B)</text>
<text x="160" y="227">8 (O)</text><text x="235" y="204">?</text><text x="235" y="227">9</text>
</g>
<rect x="10" y="246" width="12" height="12" fill="none" stroke-width="1.5"/><rect x="125" y="246" width="12" height="12" stroke-width="1.5"/><circle cx="226" cy="252" r="6" fill="none" stroke-width="1.5"/>
<g stroke="none"><text x="27" y="256">Nam bình thường</text><text x="142" y="256">Nam bị bệnh</text><text x="237" y="256">Nữ bình thường</text></g>
</svg>`;

// Sơ đồ tạo plasmid tái tổ hợp mang gene hGH và chuyển vào E. coli.
const plasmidScheme = `<svg viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<defs><marker id="tt02arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" stroke="none"/></marker></defs>
<g fill="none" stroke-width="1.5">
<circle cx="55" cy="58" r="30"/><line x1="55" y1="21" x2="55" y2="35"/>
<rect x="30" y="126" width="50" height="10"/>
<circle cx="200" cy="85" r="34"/>
<rect x="286" y="55" width="66" height="60" rx="28"/><circle cx="319" cy="85" r="11"/>
<line x1="96" y1="62" x2="152" y2="80" marker-end="url(#tt02arrow)"/><line x1="90" y1="128" x2="152" y2="96" marker-end="url(#tt02arrow)"/><line x1="242" y1="85" x2="280" y2="85" marker-end="url(#tt02arrow)"/>
</g>
<g fill="none" stroke-width="6">
<path d="M70 84 A30 30 0 0 1 40 84"/><path d="M217 114.4 A34 34 0 0 1 183 114.4"/><path d="M183 55.6 A34 34 0 0 1 217 55.6"/><path d="M313.5 75.5 A11 11 0 0 1 324.5 75.5"/>
</g>
<g stroke="none" text-anchor="middle">
<text x="55" y="14">Vị trí cắt</text><text x="55" y="68">ampR</text><text x="55" y="108">Plasmid</text>
<text x="55" y="152">cDNA của gene hGH</text>
<text x="200" y="76">hGH</text><text x="200" y="102">ampR</text><text x="200" y="138">Plasmid tái tổ hợp</text>
<text x="319" y="132">Tế bào E. coli</text>
<text x="122" y="46">Enzyme cắt</text><text x="130" y="136">+ ligase</text>
</g>
</svg>`;

// Đồ thị số lượng thỏ (nét liền, chấm đặc) và mèo rừng (nét đứt, ô vuông rỗng) qua 10 năm.
const predatorPreyGraph = `<svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="40" y1="180" x2="345" y2="180" stroke-width="1.5"/>
<line x1="40" y1="180" x2="40" y2="24" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="40" y1="130" x2="340" y2="130"/><line x1="40" y1="80" x2="340" y2="80"/><line x1="40" y1="30" x2="340" y2="30"/></g>
<g stroke="none" text-anchor="end"><text x="34" y="184">0</text><text x="34" y="134">20</text><text x="34" y="84">40</text><text x="34" y="34">60</text></g>
<g stroke="none" text-anchor="middle"><text x="50" y="196">1</text><text x="81" y="196">2</text><text x="112" y="196">3</text><text x="143" y="196">4</text><text x="174" y="196">5</text><text x="205" y="196">6</text><text x="236" y="196">7</text><text x="267" y="196">8</text><text x="298" y="196">9</text><text x="329" y="196">10</text><text x="190" y="214">Năm</text></g>
<text x="10" y="105" stroke="none" text-anchor="middle" transform="rotate(-90 10 105)">Số lượng</text>
<polyline fill="none" stroke-width="2" points="50,130 81,100 112,60 143,40 174,75 205,115 236,140 267,135 298,105 329,65"/>
<g stroke="none"><circle cx="50" cy="130" r="3.5"/><circle cx="81" cy="100" r="3.5"/><circle cx="112" cy="60" r="3.5"/><circle cx="143" cy="40" r="3.5"/><circle cx="174" cy="75" r="3.5"/><circle cx="205" cy="115" r="3.5"/><circle cx="236" cy="140" r="3.5"/><circle cx="267" cy="135" r="3.5"/><circle cx="298" cy="105" r="3.5"/><circle cx="329" cy="65" r="3.5"/></g>
<polyline fill="none" stroke-width="2" stroke-dasharray="6 4" points="50,130 81,120 112,95 143,65 174,40 205,55 236,90 267,125 298,120 329,105"/>
<g fill="none" stroke-width="1.5"><rect x="46.5" y="126.5" width="7" height="7"/><rect x="77.5" y="116.5" width="7" height="7"/><rect x="108.5" y="91.5" width="7" height="7"/><rect x="139.5" y="61.5" width="7" height="7"/><rect x="170.5" y="36.5" width="7" height="7"/><rect x="201.5" y="51.5" width="7" height="7"/><rect x="232.5" y="86.5" width="7" height="7"/><rect x="263.5" y="121.5" width="7" height="7"/><rect x="294.5" y="116.5" width="7" height="7"/><rect x="325.5" y="101.5" width="7" height="7"/></g>
<line x1="50" y1="10" x2="78" y2="10" stroke-width="2"/><circle cx="64" cy="10" r="3.5" stroke="none"/>
<line x1="200" y1="10" x2="228" y2="10" stroke-width="2" stroke-dasharray="6 4"/><rect x="210.5" y="6.5" width="7" height="7" fill="none" stroke-width="1.5"/>
<g stroke="none"><text x="84" y="14">Thỏ (trăm con)</text><text x="234" y="14">Mèo rừng (con)</text></g>
</svg>`;

export default {
  part1: [
    {
      q: r`Trong quá trình dịch mã, phân tử nào sau đây mang amino acid đến ribosome?`,
      options: [r`mRNA.`, r`rRNA.`, r`tRNA.`, r`DNA.`],
      answer: 2,
      explain: r`Mỗi tRNA gắn với một amino acid và có bộ ba đối mã khớp bổ sung với codon trên mRNA, nhờ đó đưa đúng amino acid vào chuỗi polypeptide. mRNA là khuôn, còn rRNA là thành phần cấu tạo ribosome.`,
    },
    {
      q: r`Người ta phân tích tỉ lệ phần trăm các loại base trong nucleic acid tách từ bốn mẫu virus khác nhau và thu được bảng dưới đây. Mẫu nào có thành phần phù hợp với DNA mạch kép?`,
      table: {
        head: ["Mẫu", "A", "T", "U", "G", "C"],
        rows: [
          ["Mẫu 1", "28", "28", "0", "22", "22"],
          ["Mẫu 2", "31", "0", "19", "27", "23"],
          ["Mẫu 3", "24", "33", "0", "21", "22"],
          ["Mẫu 4", "20", "0", "20", "30", "30"],
        ],
      },
      options: [r`Mẫu 1.`, r`Mẫu 2.`, r`Mẫu 3.`, r`Mẫu 4.`],
      answer: 0,
      explain: r`DNA có T, không có U. Ở DNA mạch kép, A liên kết với T và G liên kết với C nên $A = T$ và $G = C$: chỉ mẫu 1 thoả mãn. Mẫu 3 là DNA nhưng $A \ne T$ (mạch đơn). Mẫu 2 và mẫu 4 có U nên là RNA.`,
    },
    {
      q: r`Ở người, bệnh hồng cầu hình liềm xuất hiện khi một codon trên mRNA của gene mã hoá chuỗi $\beta$-hemoglobin đổi từ $5'$-GAG-$3'$ thành $5'$-GUG-$3'$. Trên mạch mã gốc của gene, đột biến này là`,
      options: [
        r`thay bộ ba $3'$-GAG-$5'$ bằng $3'$-GTG-$5'$.`,
        r`mất một cặp nucleotide ở bộ ba $3'$-CTC-$5'$.`,
        r`thay bộ ba $3'$-CTC-$5'$ bằng $3'$-CTT-$5'$.`,
        r`thay bộ ba $3'$-CTC-$5'$ bằng $3'$-CAC-$5'$.`,
      ],
      answer: 3,
      steps: [
        r`Mạch mã gốc bổ sung và ngược chiều với mRNA: codon $5'$-GAG-$3'$ ứng với bộ ba $3'$-CTC-$5'$.`,
        r`Codon đột biến $5'$-GUG-$3'$ ứng với bộ ba $3'$-CAC-$5'$ trên mạch mã gốc.`,
        r`So sánh: CTC thành CAC, tức là T ở giữa bị thay bằng A. Đây là đột biến thay thế một cặp nucleotide.`,
        r`Vậy trên mạch mã gốc, $3'$-CTC-$5'$ bị thay bằng $3'$-CAC-$5'$.`,
      ],
    },
    {
      q: r`Một nhiễm sắc thể có trình tự các đoạn là A B C D E ● F G H (dấu ● là tâm động). Sau đột biến, nhiễm sắc thể này có trình tự A D C B E ● F G H. Dạng đột biến đã xảy ra là`,
      options: [r`mất đoạn.`, r`đảo đoạn.`, r`lặp đoạn.`, r`chuyển đoạn giữa hai nhiễm sắc thể.`],
      answer: 1,
      explain: r`Số đoạn không đổi, chỉ có đoạn B C D bị đứt ra, quay $180^\circ$ rồi nối lại thành D C B. Đó là đột biến đảo đoạn. Mất đoạn làm thiếu đoạn, lặp đoạn làm một đoạn xuất hiện hai lần.`,
    },
    {
      q: r`Lúa trồng có bộ nhiễm sắc thể $2n = 24$. Một tế bào sinh dưỡng của cây lúa thể một đang ở kì sau của nguyên phân. Số nhiễm sắc thể trong tế bào này là`,
      options: [r`$46$.`, r`$23$.`, r`$48$.`, r`$50$.`],
      answer: 0,
      steps: [
        r`Thể một có bộ nhiễm sắc thể $2n - 1 = 24 - 1 = 23$.`,
        r`Trước nguyên phân, mỗi nhiễm sắc thể nhân đôi thành nhiễm sắc thể kép: tế bào có 23 nhiễm sắc thể kép.`,
        r`Ở kì sau, hai chromatid của mỗi nhiễm sắc thể kép tách nhau thành hai nhiễm sắc thể đơn, đi về hai cực.`,
        r`Số nhiễm sắc thể trong tế bào lúc này: $23 \cdot 2 = 46$.`,
      ],
    },
    {
      q: r`Ở ruồi giấm, allele $A$ (thân xám) trội hoàn toàn so với $a$ (thân đen); allele $B$ (cánh dài) trội hoàn toàn so với $b$ (cánh cụt). Hai gene cùng nằm trên một nhiễm sắc thể thường. Lai ruồi cái thân xám, cánh dài dị hợp hai cặp gene với ruồi đực thân đen, cánh cụt, thu được: 440 con xám, dài; 440 con đen, cụt; 60 con xám, cụt; 60 con đen, dài. Tần số hoán vị gene ở ruồi cái là`,
      options: [r`$6\%$.`, r`$44\%$.`, r`$12\%$.`, r`$24\%$.`],
      answer: 2,
      steps: [
        r`Ruồi đực $\dfrac{ab}{ab}$ chỉ cho giao tử $ab$, nên kiểu hình đời con cho biết loại giao tử của ruồi cái.`,
        r`Hai kiểu hình chiếm ít (xám, cụt và đen, dài) sinh ra từ giao tử hoán vị: $60 + 60 = 120$ con.`,
        r`Tổng số con: $440 + 440 + 60 + 60 = 1000$.`,
        r`Tần số hoán vị: $\dfrac{120}{1000} = 12\%$. ($6\%$ chỉ là tỉ lệ của một loại giao tử hoán vị.)`,
      ],
    },
    {
      q: r`Các cây hoa cẩm tú cầu được giâm cành từ cùng một cây mẹ (có cùng kiểu gene) nhưng trồng ở những chậu đất có độ pH khác nhau thì cho hoa có màu khác nhau, từ lam đến hồng. Hiện tượng này là ví dụ về`,
      options: [
        r`đột biến gene.`,
        r`sự mềm dẻo kiểu hình (thường biến).`,
        r`biến dị tổ hợp.`,
        r`di truyền ngoài nhân.`,
      ],
      answer: 1,
      explain: r`Kiểu gene không đổi, chỉ kiểu hình thay đổi theo điều kiện môi trường (độ pH của đất). Đó là sự mềm dẻo kiểu hình, không di truyền được. Đột biến gene và biến dị tổ hợp đều làm thay đổi kiểu gene.`,
    },
    {
      q: r`Ở một quần thể thú giao phối ngẫu nhiên đang cân bằng di truyền, allele $A$ (lông đen) trội hoàn toàn so với allele $a$ (lông trắng), gene nằm trên nhiễm sắc thể thường. Số con lông trắng chiếm $9\%$. Chọn ngẫu nhiên một con lông đen, xác suất con này có kiểu gene dị hợp là`,
      options: [r`$\dfrac{21}{50}$.`, r`$\dfrac{3}{7}$.`, r`$\dfrac{7}{13}$.`, r`$\dfrac{6}{13}$.`],
      answer: 3,
      steps: [
        r`Lông trắng có kiểu gene $aa$: $q^2 = 0{,}09$ nên $q = 0{,}3$ và $p = 0{,}7$.`,
        r`$AA = p^2 = 0{,}49$; $Aa = 2pq = 2 \cdot 0{,}7 \cdot 0{,}3 = 0{,}42$.`,
        r`Con lông đen chiếm $0{,}49 + 0{,}42 = 0{,}91$.`,
        r`Xác suất dị hợp trong số con lông đen: $\dfrac{0{,}42}{0{,}91} = \dfrac{6}{13}$. ($\dfrac{21}{50} = 0{,}42$ là tỉ lệ $Aa$ trong cả quần thể.)`,
      ],
    },
    {
      q: r`Kết quả lập bộ nhiễm sắc thể từ tế bào của một thai nhi cho thấy mỗi tế bào có 47 nhiễm sắc thể, trong đó có 3 nhiễm sắc thể số 21. Thai nhi này mắc`,
      options: [r`hội chứng Down.`, r`hội chứng Turner.`, r`hội chứng Klinefelter.`, r`bệnh phenylketonuria.`],
      answer: 0,
      explain: r`Thừa một nhiễm sắc thể số 21 (thể ba ở cặp số 21) gây hội chứng Down. Turner (XO) và Klinefelter (XXY) là lệch bội ở nhiễm sắc thể giới tính. Phenylketonuria là bệnh do đột biến gene, bộ nhiễm sắc thể vẫn có 46 chiếc.`,
    },
    {
      q: r`Người ta so sánh trình tự amino acid của cùng một loại protein ở loài X với bốn loài khác. Số amino acid khác với loài X được ghi ở bảng dưới đây. Theo bằng chứng này, thứ tự các loài có quan hệ họ hàng từ gần đến xa so với loài X là`,
      table: {
        head: ["Loài", "Loài 1", "Loài 2", "Loài 3", "Loài 4"],
        rows: [["Số amino acid khác với loài X", "11", "1", "23", "6"]],
      },
      options: [
        r`loài 3, loài 1, loài 4, loài 2.`,
        r`loài 1, loài 2, loài 3, loài 4.`,
        r`loài 2, loài 4, loài 1, loài 3.`,
        r`loài 2, loài 1, loài 4, loài 3.`,
      ],
      answer: 2,
      explain: r`Hai loài tách nhau từ tổ tiên chung càng gần đây thì càng ít sai khác về trình tự amino acid. Xếp số sai khác từ nhỏ đến lớn: loài 2 (1), loài 4 (6), loài 1 (11), loài 3 (23).`,
    },
    {
      q: r`Một trận lũ quét làm chết phần lớn cá thể của một quần thể bọ cánh cứng nhỏ sống ven suối, không phân biệt con cánh nâu hay cánh đen. Ở nhóm ít ỏi còn sống sót, tần số allele quy định cánh nâu là $0{,}6$, trong khi trước lũ là $0{,}3$. Nhân tố tiến hoá chủ yếu gây ra thay đổi này là`,
      options: [r`chọn lọc tự nhiên.`, r`phiêu bạt di truyền.`, r`dòng gene.`, r`đột biến.`],
      answer: 1,
      explain: r`Cá thể sống sót là do may rủi, không phải do kiểu hình thích nghi hơn, và quần thể còn lại rất nhỏ. Tần số allele thay đổi mạnh do yếu tố ngẫu nhiên: đó là phiêu bạt di truyền. Chọn lọc tự nhiên thì phải giữ lại kiểu hình có lợi.`,
    },
    {
      q: r`Loài thực vật A có bộ nhiễm sắc thể $2n = 18$, loài B có $2n = 16$. Con lai giữa hai loài bất thụ, nhưng khi được đa bội hoá thì trở thành một loài mới hữu thụ. Tế bào sinh dưỡng của loài mới có số nhiễm sắc thể là`,
      options: [r`$17$.`, r`$36$.`, r`$68$.`, r`$34$.`],
      answer: 3,
      steps: [
        r`Giao tử của loài A có $n = 9$ nhiễm sắc thể, giao tử của loài B có $n = 8$.`,
        r`Con lai có $9 + 8 = 17$ nhiễm sắc thể, không xếp được thành cặp tương đồng nên bất thụ.`,
        r`Đa bội hoá làm nhân đôi toàn bộ số nhiễm sắc thể: $17 \cdot 2 = 34$.`,
        r`Loài mới mang cả hai bộ lưỡng bội của A và B: $18 + 16 = 34$ nhiễm sắc thể.`,
      ],
    },
    {
      q: r`Bảng dưới đây cho biết tỉ lệ phần trăm số cá thể thuộc ba nhóm tuổi của bốn quần thể cá cùng loài ở bốn hồ. Nếu điều kiện sống không thay đổi, quần thể nào có nguy cơ suy giảm số lượng rõ nhất trong những năm tới?`,
      table: {
        head: ["Quần thể", "Trước sinh sản", "Đang sinh sản", "Sau sinh sản"],
        rows: [
          ["Quần thể 1", "55", "35", "10"],
          ["Quần thể 2", "30", "45", "25"],
          ["Quần thể 3", "15", "40", "45"],
          ["Quần thể 4", "40", "45", "15"],
        ],
      },
      options: [r`Quần thể 1.`, r`Quần thể 2.`, r`Quần thể 3.`, r`Quần thể 4.`],
      answer: 2,
      explain: r`Quần thể 3 có nhóm trước sinh sản ít nhất ($15\%$) và ít hơn hẳn nhóm sau sinh sản ($45\%$): lớp cá con không đủ thay thế lớp cá già, nên đây là quần thể suy thoái. Quần thể 1 có nhiều cá thể non nhất, là quần thể đang phát triển.`,
    },
    {
      q: r`Ở một vùng biển, tảo giáp phát triển quá mạnh ("nở hoa") và tiết ra chất độc làm chết nhiều tôm, cá sống quanh đó. Tảo giáp không lấy thức ăn từ tôm, cá và cũng không được lợi gì khi chúng chết. Quan hệ giữa tảo giáp với tôm, cá là`,
      options: [r`ức chế - cảm nhiễm.`, r`cạnh tranh.`, r`kí sinh.`, r`hội sinh.`],
      answer: 0,
      explain: r`Một loài trong lúc sống đã vô tình gây hại cho loài khác, còn bản thân không được lợi: đó là ức chế - cảm nhiễm. Kí sinh thì loài gây hại phải lấy chất dinh dưỡng từ vật chủ; hội sinh thì không loài nào bị hại.`,
    },
    {
      q: r`Trên cùng một cây gỗ lớn trong rừng, loài chim A chủ yếu bắt sâu ở tầng tán cao, loài chim B chủ yếu bắt sâu ở các cành thấp và thân cây. Sự khác nhau về nơi kiếm ăn này có ý nghĩa gì?`,
      options: [
        r`Làm hai loài cạnh tranh với nhau gay gắt hơn.`,
        r`Giảm cạnh tranh giữa hai loài nhờ phân li ổ sinh thái.`,
        r`Làm hai loài chuyển sang quan hệ cộng sinh.`,
        r`Làm ổ sinh thái của hai loài trùng nhau hoàn toàn.`,
      ],
      answer: 1,
      explain: r`Hai loài cùng ăn sâu nhưng kiếm ăn ở hai vị trí khác nhau, nên ổ sinh thái dinh dưỡng chỉ trùng nhau một phần. Nhờ đó cạnh tranh giảm và hai loài cùng sống được trên một cây.`,
    },
    {
      q: r`Một người chạy bộ đường dài dưới trời nắng, ra nhiều mồ hôi và chưa kịp uống nước. Khi đó, cơ thể người này điều hoà lượng nước như thế nào?`,
      options: [
        r`Hormone ADH trong máu giảm, thận tái hấp thụ ít nước hơn, lượng nước tiểu tăng.`,
        r`Hormone ADH trong máu tăng, thận tái hấp thụ ít nước hơn, lượng nước tiểu tăng.`,
        r`Hormone ADH trong máu giảm, thận tái hấp thụ nhiều nước hơn, lượng nước tiểu giảm.`,
        r`Hormone ADH trong máu tăng, thận tái hấp thụ nhiều nước hơn, lượng nước tiểu giảm.`,
      ],
      answer: 3,
      explain: r`Mất nước làm áp suất thẩm thấu của máu tăng. Vùng dưới đồi nhận biết và làm tăng lượng ADH giải phóng vào máu. ADH làm ống thận tái hấp thụ nhiều nước hơn, nên nước tiểu ít đi và đặc hơn, cơ thể giữ được nước.`,
    },
    {
      q: r`Nhiều loại vaccine cần tiêm mũi nhắc lại. Sau mũi nhắc lại, cơ thể tạo kháng thể nhanh hơn và nhiều hơn so với sau mũi đầu. Điều này chủ yếu nhờ`,
      options: [
        r`các tế bào nhớ được tạo ra sau mũi tiêm đầu.`,
        r`da và niêm mạc ngăn cản kháng nguyên tốt hơn.`,
        r`toàn bộ kháng thể của mũi đầu vẫn còn nguyên trong máu.`,
        r`phản ứng viêm và sốt mạnh hơn lần đầu.`,
      ],
      answer: 0,
      explain: r`Lần tiếp xúc đầu với kháng nguyên tạo ra các tế bào nhớ (lympho B và T nhớ) tồn tại lâu dài. Khi gặp lại đúng kháng nguyên đó, tế bào nhớ nhân lên rất nhanh và tạo nhiều kháng thể: đó là đáp ứng miễn dịch thứ phát của miễn dịch đặc hiệu.`,
    },
    {
      q: r`Một người bán hàng đặt vài quả chuối đã chín vào thùng cà chua còn xanh rồi đậy kín. Vài ngày sau, cà chua trong thùng chín nhanh và đều hơn thùng không có chuối. Hormone thực vật gây ra hiện tượng này là`,
      options: [r`auxin.`, r`gibberellin.`, r`ethylene.`, r`cytokinin.`],
      answer: 2,
      explain: r`Quả chín giải phóng khí ethylene. Ethylene khuếch tán trong thùng kín và thúc đẩy các quả xanh chín theo. Auxin, gibberellin và cytokinin chủ yếu kích thích sinh trưởng.`,
    },
  ],

  part2: [
    {
      q: r`Ở người, bệnh máu khó đông do allele lặn $h$ nằm trên vùng không tương đồng của nhiễm sắc thể X quy định, allele $H$ quy định máu đông bình thường. Nhóm máu hệ ABO do một gene trên nhiễm sắc thể thường có 3 allele quy định: $I^A$ và $I^B$ đồng trội, cùng trội hoàn toàn so với $I^O$. Phả hệ dưới đây theo dõi hai tính trạng này trong một gia đình; chữ trong ngoặc là nhóm máu. Người số 9 là đứa con thứ hai mà cặp vợ chồng 6 - 7 sắp sinh, chưa biết giới tính. Không có đột biến mới phát sinh.`,
      figure: pedigree,
      statements: [
        {
          text: r`Người số 5 nhận allele gây bệnh máu khó đông từ bố (người số 1).`,
          answer: false,
          explain: r`Con trai nhận nhiễm sắc thể Y từ bố và nhiễm sắc thể X từ mẹ. Người số 5 có kiểu gene $X^hY$, nên $X^h$ đến từ mẹ (người số 2, có kiểu gene $X^HX^h$). Bố (người số 1) bình thường, có kiểu gene $X^HY$.`,
        },
        {
          text: r`Về nhóm máu, người số 6 có kiểu gene $I^AI^O$ và người số 7 có kiểu gene $I^BI^O$.`,
          answer: true,
          steps: [
            r`Người số 5 có nhóm máu O ($I^OI^O$), nên cả bố và mẹ đều mang $I^O$: người số 1 là $I^AI^O$, người số 2 là $I^BI^O$.`,
            r`Người số 6 có nhóm máu A: nhận $I^A$ từ bố. Từ mẹ chỉ có thể nhận $I^B$ hoặc $I^O$; vì không phải nhóm AB nên đã nhận $I^O$. Vậy người số 6 là $I^AI^O$.`,
            r`Người số 3 có nhóm máu O ($I^OI^O$) nên luôn truyền $I^O$ cho con.`,
            r`Người số 7 có nhóm máu B và nhận $I^O$ từ bố, nên có kiểu gene $I^BI^O$.`,
          ],
        },
        {
          text: r`Xác suất để người số 9 là con trai và mắc bệnh máu khó đông là $\dfrac{1}{8}$.`,
          answer: true,
          steps: [
            r`Người số 2 có kiểu gene $X^HX^h$ (vì sinh con trai số 5 bị bệnh), người số 1 là $X^HY$.`,
            r`Người số 6 là con gái bình thường của họ: $\frac{1}{2}X^HX^H$ hoặc $\frac{1}{2}X^HX^h$. Con gái số 8 bình thường không cho thêm thông tin, vì bố (số 7, $X^HY$) luôn truyền $X^H$ cho con gái.`,
            r`Con trai bị bệnh ($X^hY$) chỉ sinh ra khi người số 6 là $X^HX^h$ và truyền $X^h$, còn bố truyền Y.`,
            r`Xác suất: $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}$.`,
          ],
        },
        {
          text: r`Xác suất để người số 9 là con trai, không mắc bệnh máu khó đông và có nhóm máu O là $\dfrac{1}{16}$.`,
          answer: false,
          steps: [
            r`Xác suất là con trai: $\frac{1}{2}$. Xác suất con trai bị bệnh là $\frac{1}{8}$ (ý trước), nên con trai không bệnh: $\frac{1}{2} - \frac{1}{8} = \frac{3}{8}$.`,
            r`Nhóm máu: $I^AI^O \times I^BI^O$ cho con nhóm máu O ($I^OI^O$) với xác suất $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
            r`Hai gene nằm trên hai cặp nhiễm sắc thể khác nhau nên nhân xác suất: $\frac{3}{8} \cdot \frac{1}{4} = \frac{3}{32}$.`,
            r`$\frac{3}{32}$ khác $\frac{1}{16}$. Kết quả $\frac{1}{16}$ là do coi người số 6 chắc chắn mang allele bệnh.`,
          ],
        },
      ],
    },
    {
      q: r`Hormone sinh trưởng của người (hGH) được dùng để chữa bệnh lùn do thiếu hormone này. Để sản xuất hGH bằng vi khuẩn E. coli, người ta làm như sau (sơ đồ bên dưới). Bước 1: tách mRNA trưởng thành của gene hGH từ tế bào tuyến yên người rồi phiên mã ngược thành DNA mạch kép, gọi là cDNA. Bước 2: cắt plasmid (có gene ampR giúp vi khuẩn kháng thuốc kháng sinh ampicillin) và hai đầu đoạn cDNA bằng cùng một loại enzyme cắt giới hạn. Bước 3: trộn plasmid đã cắt với cDNA và enzyme ligase; thu được hỗn hợp gồm plasmid tái tổ hợp và cả những plasmid tự đóng vòng lại, không mang gene hGH. Bước 4: chuyển hỗn hợp plasmid này vào một chủng E. coli không kháng ampicillin, rồi cấy vi khuẩn lên môi trường có ampicillin.`,
      figure: plasmidScheme,
      statements: [
        {
          text: r`Ở bước 2, dùng cùng một loại enzyme cắt giới hạn để plasmid và đoạn cDNA có các đầu dính bổ sung với nhau.`,
          answer: true,
          explain: r`Mỗi loại enzyme cắt giới hạn nhận biết và cắt ở một trình tự nucleotide xác định. Cắt bằng cùng một enzyme thì các đầu dính của plasmid và của cDNA bắt cặp bổ sung được với nhau, nên mới ghép được hai đoạn DNA.`,
        },
        {
          text: r`Ở bước 3, enzyme ligase có vai trò cắt mở vòng plasmid để đoạn cDNA chèn vào.`,
          answer: false,
          explain: r`Việc cắt mở vòng plasmid là của enzyme cắt giới hạn ở bước 2. Ligase làm việc ngược lại: nối các đầu DNA lại với nhau bằng liên kết cộng hoá trị, tạo thành plasmid tái tổ hợp.`,
        },
        {
          text: r`Người ta dùng cDNA thay cho gene hGH lấy trực tiếp từ nhiễm sắc thể người vì gene của người có các đoạn intron, mà vi khuẩn không cắt bỏ được intron khi tạo mRNA.`,
          answer: true,
          explain: r`Gene của sinh vật nhân thực là gene phân mảnh, có các đoạn intron không mã hoá xen giữa các đoạn exon. Vi khuẩn không có bộ máy cắt intron, nối exon. mRNA trưởng thành đã được cắt bỏ intron, nên cDNA tạo từ nó chỉ mang trình tự mã hoá và vi khuẩn dịch mã được đúng protein.`,
        },
        {
          text: r`Mọi khuẩn lạc mọc được trên môi trường có ampicillin ở bước 4 đều tổng hợp được hGH.`,
          answer: false,
          steps: [
            r`Vi khuẩn không nhận plasmid nào thì không có gene ampR nên bị ampicillin tiêu diệt.`,
            r`Vi khuẩn nhận plasmid tái tổ hợp có gene ampR nên mọc được và có gene hGH.`,
            r`Nhưng vi khuẩn nhận plasmid tự đóng vòng cũng có gene ampR nên vẫn mọc được, dù không có gene hGH.`,
            r`Vậy môi trường có ampicillin chỉ loại được vi khuẩn không nhận plasmid. Phải sàng lọc tiếp mới tìm ra khuẩn lạc tạo hGH.`,
          ],
        },
      ],
    },
    {
      q: r`Tại một khu bảo tồn, các nhà sinh thái học theo dõi số lượng thỏ và mèo rừng (loài chuyên ăn thịt thỏ) trong 10 năm liên tiếp. Kết quả được ghi ở bảng và đồ thị dưới đây (nét liền: thỏ, đơn vị trăm con; nét đứt: mèo rừng, đơn vị con).`,
      figure: predatorPreyGraph,
      table: {
        head: ["Năm", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
        rows: [
          ["Thỏ (trăm con)", "20", "32", "48", "56", "42", "26", "16", "18", "30", "46"],
          ["Mèo rừng (con)", "20", "24", "34", "46", "56", "50", "36", "22", "24", "30"],
        ],
      },
      statements: [
        {
          text: r`Số lượng mèo rừng đạt giá trị lớn nhất muộn hơn 1 năm so với số lượng thỏ.`,
          answer: true,
          explain: r`Thỏ nhiều nhất ở năm 4 (56 trăm con), mèo rừng nhiều nhất ở năm 5 (56 con). Khi thỏ nhiều, mèo rừng có nhiều thức ăn, sinh sản tốt nên số lượng tăng theo, nhưng chậm hơn một nhịp.`,
        },
        {
          text: r`Trong 10 năm theo dõi, cứ năm nào số thỏ giảm so với năm trước thì số mèo rừng cũng giảm so với năm trước.`,
          answer: false,
          steps: [
            r`Số thỏ giảm so với năm trước ở các năm 5, 6 và 7 ($56 \to 42 \to 26 \to 16$).`,
            r`Ở năm 6 và năm 7, số mèo rừng cũng giảm ($56 \to 50 \to 36$).`,
            r`Nhưng ở năm 5, số mèo rừng vẫn tăng từ 46 lên 56 con trong khi số thỏ đã giảm.`,
            r`Vậy nhận định sai. Số mèo rừng thay đổi chậm hơn số thỏ.`,
          ],
        },
        {
          text: r`Nếu mèo rừng bị loại bỏ hoàn toàn khỏi khu bảo tồn thì số lượng thỏ sẽ tăng liên tục, không có giới hạn.`,
          answer: false,
          explain: r`Không còn vật ăn thịt thì lúc đầu thỏ tăng nhanh, nhưng thức ăn và nơi ở có hạn. Khi mật độ cao, cạnh tranh cùng loài và dịch bệnh tăng lên, nên số lượng thỏ không vượt mãi được sức chứa của môi trường.`,
        },
        {
          text: r`Ở năm 7, số thỏ tính trung bình cho một con mèo rừng ít hơn một nửa so với ở năm 4; điều này phù hợp với việc số mèo rừng tiếp tục giảm ở năm 8.`,
          answer: true,
          steps: [
            r`Năm 4: có $5600$ con thỏ và 46 con mèo rừng, trung bình $\dfrac{5600}{46} \approx 122$ con thỏ cho một con mèo rừng.`,
            r`Năm 7: có $1600$ con thỏ và 36 con mèo rừng, trung bình $\dfrac{1600}{36} \approx 44$ con thỏ cho một con mèo rừng.`,
            r`$44$ nhỏ hơn một nửa của $122$ (là $61$).`,
            r`Thức ăn cho mỗi con mèo rừng ít đi nhiều, nên chúng sinh sản kém, chết nhiều hơn: số mèo rừng giảm từ 36 xuống 22 con ở năm 8. Nhận định đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Một nhóm học sinh cắm một cành cây còn nguyên lá vào một dụng cụ đo sự hút nước (potometer). Cành cây hút nước từ một ống mao quản nằm ngang có tiết diện trong $1\ \mathrm{mm^2}$; trong ống có một bọt khí, cành hút nước đến đâu thì bọt khí dịch chuyển theo đến đó. Các em đo quãng đường bọt khí đi được trong 5 phút ở bốn điều kiện, nhiệt độ phòng giữ như nhau.`,
      table: {
        head: ["Điều kiện", "Quãng đường bọt khí đi trong 5 phút (mm)"],
        rows: [
          ["A: ngoài sáng, lặng gió", "24"],
          ["B: ngoài sáng, bật quạt", "41"],
          ["C: ngoài sáng, lặng gió, trùm kín cành bằng túi nylon trong đã phun ẩm", "7"],
          ["D: trong tối, lặng gió", "6"],
        ],
      },
      statements: [
        {
          text: r`Quãng đường bọt khí dịch chuyển cho biết lượng nước cành cây hút vào, và lượng này gần bằng lượng nước thoát ra qua lá.`,
          answer: true,
          explain: r`Thoát hơi nước ở lá tạo lực kéo nước lên qua mạch gỗ. Phần lớn lượng nước cành hút vào thoát ra ngoài qua lá, chỉ một phần rất nhỏ được giữ lại, nên tốc độ hút nước phản ánh gần đúng tốc độ thoát hơi nước.`,
        },
        {
          text: r`So sánh A với B và A với C cho thấy: gió làm tăng, còn độ ẩm không khí cao làm giảm tốc độ thoát hơi nước.`,
          answer: true,
          explain: r`B chỉ khác A ở chỗ có gió và bọt khí đi xa hơn ($41 > 24$): gió cuốn lớp không khí ẩm sát mặt lá đi nên hơi nước khuếch tán ra nhanh hơn. C chỉ khác A ở chỗ không khí quanh lá rất ẩm và bọt khí đi ít hơn hẳn ($7 < 24$): chênh lệch độ ẩm giữa trong lá và ngoài lá nhỏ nên hơi nước thoát ra chậm.`,
        },
        {
          text: r`Để kết luận về ảnh hưởng của gió, cần so sánh kết quả ở điều kiện B với kết quả ở điều kiện D.`,
          answer: false,
          explain: r`B và D khác nhau cùng lúc ở hai yếu tố (ánh sáng và gió), nên không biết khác biệt do yếu tố nào gây ra. Muốn xét riêng ảnh hưởng của gió phải so sánh B với A, vì hai điều kiện này chỉ khác nhau về gió.`,
        },
        {
          text: r`Ở điều kiện A, nếu tốc độ hút nước không đổi thì trong 1 giờ cành cây hút khoảng $0{,}29\ \mathrm{mL}$ nước (biết $1\ \mathrm{mL} = 1000\ \mathrm{mm^3}$).`,
          answer: true,
          steps: [
            r`Thể tích nước hút trong 5 phút = quãng đường nhân tiết diện ống: $24 \cdot 1 = 24\ \mathrm{mm^3}$.`,
            r`1 giờ có $60 : 5 = 12$ lần 5 phút.`,
            r`Thể tích nước hút trong 1 giờ: $24 \cdot 12 = 288\ \mathrm{mm^3}$.`,
            r`Đổi đơn vị: $288\ \mathrm{mm^3} = 0{,}288\ \mathrm{mL} \approx 0{,}29\ \mathrm{mL}$. Nhận định đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Ở một cơ thể đực, xét $2000$ tế bào sinh tinh tham gia giảm phân. Trong đó có $160$ tế bào mà cặp nhiễm sắc thể số 3 không phân li trong giảm phân I, giảm phân II diễn ra bình thường; các tế bào còn lại giảm phân bình thường. Theo lí thuyết, loại giao tử thừa một nhiễm sắc thể ($n + 1$) chiếm bao nhiêu phần trăm tổng số giao tử được tạo ra?`,
      answer: "4",
      steps: [
        r`Mỗi tế bào sinh tinh tạo 4 giao tử, nên tổng số giao tử là $2000 \cdot 4 = 8000$.`,
        r`Ở tế bào có cặp số 3 không phân li trong giảm phân I: cả hai nhiễm sắc thể kép của cặp đi về một tế bào con, tế bào con kia không nhận chiếc nào.`,
        r`Sau giảm phân II, tế bào đó cho 2 giao tử $n + 1$ và 2 giao tử $n - 1$.`,
        r`Số giao tử $n + 1$: $160 \cdot 2 = 320$.`,
        r`Tỉ lệ: $\dfrac{320}{8000} = 0{,}04 = 4\%$.`,
      ],
    },
    {
      q: r`Để ước tính số lượng chuột đồng trên một cánh đồng rộng 40 ha, người ta đặt bẫy bắt được 120 con, đánh dấu rồi thả lại. Một tuần sau, đặt bẫy lần hai bắt được 150 con, trong đó có 30 con mang dấu. Coi tỉ lệ chuột mang dấu trong lần bắt thứ hai bằng tỉ lệ chuột mang dấu trong cả quần thể, và trong tuần đó quần thể không thay đổi số lượng. Mật độ chuột đồng trên cánh đồng là bao nhiêu con/ha?`,
      answer: "15",
      steps: [
        r`Gọi $N$ là số chuột của quần thể. Sau lần bắt đầu, trong quần thể có 120 con mang dấu, chiếm tỉ lệ $\dfrac{120}{N}$.`,
        r`Ở lần bắt thứ hai, tỉ lệ chuột mang dấu là $\dfrac{30}{150} = \dfrac{1}{5}$.`,
        r`Hai tỉ lệ bằng nhau: $\dfrac{120}{N} = \dfrac{1}{5}$, suy ra $N = 120 \cdot 5 = 600$ con.`,
        r`Mật độ: $\dfrac{600}{40} = 15$ con/ha.`,
      ],
    },
    {
      q: r`Một gene ở vi khuẩn có $1500$ cặp nucleotide và $3900$ liên kết hydrogen. Gene này bị đột biến thay thế một cặp G-C bằng một cặp A-T. Gene đột biến tái bản liên tiếp 3 lần. Môi trường nội bào đã cung cấp bao nhiêu nucleotide loại A cho quá trình tái bản này?`,
      answer: "4207",
      steps: [
        r`Gene ban đầu: $A + G = 1500$ và $2A + 3G = 3900$.`,
        r`Trừ hai lần phương trình đầu khỏi phương trình sau: $G = 3900 - 3000 = 900$, nên $A = 1500 - 900 = 600$.`,
        r`Gene đột biến mất một cặp G-C, thêm một cặp A-T: $A = T = 601$, $G = C = 899$.`,
        r`Tái bản 3 lần tạo $2^3 = 8$ gene con, trong đó nguyên liệu mới tương đương $8 - 1 = 7$ gene.`,
        r`Số nucleotide loại A môi trường cung cấp: $601 \cdot 7 = 4207$.`,
      ],
    },
    {
      q: r`Một quần thể hươu trong khu bảo tồn có $2000$ con. Mỗi năm, tính theo số cá thể có ở đầu năm: tỉ lệ sinh là $12\%$, tỉ lệ tử vong là $8\%$, tỉ lệ nhập cư là $1\%$ và tỉ lệ xuất cư là $2\%$. Nếu các tỉ lệ này không đổi thì sau 2 năm quần thể có bao nhiêu con? (Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "2122",
      steps: [
        r`Tỉ lệ tăng trưởng mỗi năm = sinh + nhập cư - tử vong - xuất cư $= 12\% + 1\% - 8\% - 2\% = 3\%$.`,
        r`Sau năm thứ nhất: $2000 \cdot 1{,}03 = 2060$ con.`,
        r`Sau năm thứ hai: $2060 \cdot 1{,}03 = 2121{,}8$ con.`,
        r`Làm tròn đến hàng đơn vị: $2122$ con.`,
      ],
    },
    {
      q: r`Ở một loài thực vật tự thụ phấn nghiêm ngặt, allele $A$ (hoa đỏ) trội hoàn toàn so với allele $a$ (hoa trắng). Thế hệ xuất phát (P) của một quần thể có cấu trúc di truyền $0{,}3AA : 0{,}6Aa : 0{,}1aa$. Các kiểu gene có sức sống và khả năng sinh sản như nhau. Theo lí thuyết, ở thế hệ F2, cây hoa đỏ chiếm bao nhiêu phần trăm?`,
      answer: "67,5",
      steps: [
        r`Tự thụ phấn: cây $AA$ và cây $aa$ cho đời con giống mình; cây $Aa$ cho đời con $\frac{1}{4}AA : \frac{1}{2}Aa : \frac{1}{4}aa$. Mỗi thế hệ, tỉ lệ $Aa$ giảm đi một nửa.`,
        r`Ở F2 (sau 2 thế hệ tự thụ phấn): $Aa = 0{,}6 \cdot \left(\frac{1}{2}\right)^2 = 0{,}15$.`,
        r`Phần $Aa$ mất đi là $0{,}6 - 0{,}15 = 0{,}45$, chia đều cho $AA$ và $aa$, mỗi bên $0{,}225$.`,
        r`$aa = 0{,}1 + 0{,}225 = 0{,}325$.`,
        r`Cây hoa đỏ: $1 - 0{,}325 = 0{,}675 = 67{,}5\%$.`,
      ],
    },
    {
      q: r`Ở một loài thực vật, mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn. Hai gene $A, a$ và $B, b$ cùng nằm trên một cặp nhiễm sắc thể; gene $D, d$ nằm trên cặp nhiễm sắc thể khác. Cho phép lai P: $\dfrac{AB}{ab}Dd \times \dfrac{AB}{ab}Dd$. Hoán vị gene xảy ra ở cả hai bên bố mẹ với tần số $40\%$. Theo lí thuyết, đời con có kiểu hình trội về tính trạng do gene $A$ quy định, lặn về tính trạng do gene $B$ quy định và trội về tính trạng do gene $D$ quy định chiếm bao nhiêu phần trăm?`,
      answer: "12",
      steps: [
        r`Xét cặp $\dfrac{AB}{ab}$ với tần số hoán vị $40\%$: giao tử liên kết $AB = ab = 0{,}3$; giao tử hoán vị $Ab = aB = 0{,}2$.`,
        r`Đời con $\dfrac{ab}{ab} = 0{,}3 \cdot 0{,}3 = 0{,}09$.`,
        r`Kiểu hình trội A, lặn b (kí hiệu $A\text{-}bb$): $0{,}25 - 0{,}09 = 0{,}16$. Kiểm tra: $\dfrac{Ab}{Ab} + 2 \cdot \dfrac{Ab}{ab} = 0{,}2 \cdot 0{,}2 + 2 \cdot 0{,}2 \cdot 0{,}3 = 0{,}16$.`,
        r`$Dd \times Dd$ cho $\frac{3}{4}$ đời con có kiểu hình trội về D.`,
        r`Hai nhóm gene phân li độc lập: $0{,}16 \cdot \frac{3}{4} = 0{,}12 = 12\%$.`,
      ],
    },
  ],
};

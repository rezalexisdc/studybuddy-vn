// Đề luyện thi tốt nghiệp THPT môn Sinh học, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md.
const r = String.raw;

const growthGraph = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="50" y1="180" x2="345" y2="180" stroke-width="1.5"/>
<line x1="50" y1="180" x2="50" y2="15" stroke-width="1.5"/>
<g stroke-width="0.5" stroke-dasharray="3 3" opacity="0.5"><line x1="50" y1="142.5" x2="340" y2="142.5"/><line x1="50" y1="105" x2="340" y2="105"/><line x1="50" y1="67.5" x2="340" y2="67.5"/><line x1="50" y1="30" x2="340" y2="30"/></g>
<g stroke="none" text-anchor="end"><text x="44" y="184">0</text><text x="44" y="146">50</text><text x="44" y="109">100</text><text x="44" y="71">150</text><text x="44" y="34">200</text></g>
<g stroke="none" text-anchor="middle"><text x="50" y="196">0</text><text x="90" y="196">1</text><text x="130" y="196">2</text><text x="170" y="196">3</text><text x="210" y="196">4</text><text x="250" y="196">5</text><text x="290" y="196">6</text><text x="330" y="196">7</text><text x="200" y="213">Năm</text></g>
<text x="12" y="100" stroke="none" text-anchor="middle" transform="rotate(-90 12 100)">Số cá thể</text>
<polyline fill="none" stroke-width="2" points="50,165 90,151.5 130,127.5 170,91.5 210,60 250,41.25 290,33 330,30.75"/>
<g stroke="none"><circle cx="50" cy="165" r="3.5"/><circle cx="90" cy="151.5" r="3.5"/><circle cx="130" cy="127.5" r="3.5"/><circle cx="170" cy="91.5" r="3.5"/><circle cx="210" cy="60" r="3.5"/><circle cx="250" cy="41.25" r="3.5"/><circle cx="290" cy="33" r="3.5"/><circle cx="330" cy="30.75" r="3.5"/></g>
</svg>`;

export default {
  part1: [
    {
      q: r`Đơn phân cấu tạo nên phân tử DNA là`,
      options: [r`amino acid.`, r`nucleotide.`, r`glucose.`, r`acid béo.`],
      answer: 1,
      explain: r`DNA là đại phân tử cấu tạo theo nguyên tắc đa phân, đơn phân là 4 loại nucleotide A, T, G, C.`,
    },
    {
      q: r`Enzyme trực tiếp tổng hợp mạch RNA trong quá trình phiên mã là`,
      options: [r`DNA polymerase.`, r`ligase.`, r`helicase.`, r`RNA polymerase.`],
      answer: 3,
      explain: r`RNA polymerase bám vào vùng khởi động, tháo xoắn DNA và lắp các ribonucleotide theo mạch khuôn để tạo RNA.`,
    },
    {
      q: r`Ở operon lac của vi khuẩn E. coli, khi môi trường có lactose, chất cảm ứng (allolactose) liên kết với`,
      options: [r`protein ức chế.`, r`vùng vận hành (operator).`, r`vùng khởi động (promoter).`, r`enzyme RNA polymerase.`],
      answer: 0,
      explain: r`Allolactose gắn vào protein ức chế làm protein này đổi cấu hình, không bám được vào vùng vận hành, nên các gene cấu trúc được phiên mã.`,
    },
    {
      q: r`Một gene bị đột biến thay thế một cặp A-T bằng một cặp G-C. So với gene ban đầu, số liên kết hydrogen của gene đột biến`,
      options: [r`giảm 1.`, r`không đổi.`, r`tăng 1.`, r`tăng 2.`],
      answer: 2,
      explain: r`Cặp A-T có 2 liên kết hydrogen, cặp G-C có 3 liên kết hydrogen, nên thay A-T bằng G-C làm tăng 1 liên kết.`,
    },
    {
      q: r`Một loài thực vật có bộ nhiễm sắc thể $2n = 14$. Tế bào sinh dưỡng của thể ba thuộc loài này có số nhiễm sắc thể là`,
      options: [r`$15$.`, r`$13$.`, r`$21$.`, r`$16$.`],
      answer: 0,
      explain: r`Thể ba có bộ nhiễm sắc thể $2n + 1 = 14 + 1 = 15$. ($13$ là thể một, $21$ là thể tam bội, $16$ là thể bốn.)`,
    },
    {
      q: r`Theo quy luật phân li, phép lai $Aa \times Aa$ cho đời con có tỉ lệ kiểu gene là`,
      options: [r`$3 : 1$.`, r`$1 : 1$.`, r`$100\%$ $Aa$.`, r`$1 : 2 : 1$.`],
      answer: 3,
      explain: r`Mỗi bên cho giao tử $\frac{1}{2}A : \frac{1}{2}a$, nên đời con có $\frac{1}{4}AA : \frac{2}{4}Aa : \frac{1}{4}aa$, tức $1 : 2 : 1$. Tỉ lệ $3 : 1$ là tỉ lệ kiểu hình khi trội hoàn toàn.`,
    },
    {
      q: r`Hai cặp gene $A, a$ và $B, b$ phân li độc lập, mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn. Phép lai $AaBb \times aabb$ cho đời con có kiểu hình trội về cả hai tính trạng chiếm tỉ lệ`,
      options: [r`$\dfrac{1}{2}$.`, r`$\dfrac{1}{4}$.`, r`$\dfrac{1}{8}$.`, r`$\dfrac{3}{4}$.`],
      answer: 1,
      steps: [
        r`Tách riêng từng cặp gene: $Aa \times aa$ cho $\frac{1}{2}$ trội ($Aa$); $Bb \times bb$ cho $\frac{1}{2}$ trội ($Bb$).`,
        r`Hai cặp phân li độc lập nên nhân xác suất: $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
        r`Vậy kiểu hình trội cả hai tính trạng chiếm $\frac{1}{4}$.`,
      ],
    },
    {
      q: r`Ở người, bệnh mù màu đỏ - lục do allele lặn $a$ nằm trên vùng không tương đồng của nhiễm sắc thể X quy định, allele $A$ quy định nhìn màu bình thường. Một cặp vợ chồng có kiểu gene $X^AX^a$ và $X^AY$. Xác suất để một người con trai của họ bị mù màu là`,
      options: [r`$0$.`, r`$\dfrac{1}{4}$.`, r`$\dfrac{1}{2}$.`, r`$1$.`],
      answer: 2,
      steps: [
        r`Con trai nhận nhiễm sắc thể Y từ bố và một nhiễm sắc thể X từ mẹ.`,
        r`Mẹ $X^AX^a$ cho hai loại trứng: $\frac{1}{2}X^A$ và $\frac{1}{2}X^a$.`,
        r`Con trai bị mù màu có kiểu gene $X^aY$, tức là nhận $X^a$ từ mẹ: xác suất $\frac{1}{2}$.`,
        r`Lưu ý: đề hỏi trong số con trai nên đáp án là $\frac{1}{2}$, không phải $\frac{1}{4}$.`,
      ],
    },
    {
      q: r`Ở cây hoa phấn (Mirabilis jalapa), dù lai thuận hay lai nghịch thì màu lá của đời con luôn giống màu lá của cây mẹ. Gene quy định tính trạng này nằm ở`,
      options: [r`tế bào chất (trong lục lạp).`, r`nhiễm sắc thể thường.`, r`nhiễm sắc thể X.`, r`nhiễm sắc thể Y.`],
      answer: 0,
      explain: r`Hợp tử nhận hầu hết tế bào chất từ trứng, nên tính trạng do gene trong lục lạp hoặc ti thể quy định được di truyền theo dòng mẹ.`,
    },
    {
      q: r`Một quần thể có cấu trúc di truyền $0{,}36AA : 0{,}48Aa : 0{,}16aa$. Tần số allele $A$ của quần thể là`,
      options: [r`$0{,}36$.`, r`$0{,}48$.`, r`$0{,}4$.`, r`$0{,}6$.`],
      answer: 3,
      explain: r`$p(A) = 0{,}36 + \dfrac{0{,}48}{2} = 0{,}6$.`,
    },
    {
      q: r`Cặp cơ quan nào sau đây là cơ quan tương đồng?`,
      options: [
        r`Cánh chim và cánh côn trùng.`,
        r`Gai xương rồng và gai hoa hồng.`,
        r`Chi trước của mèo và cánh dơi.`,
        r`Mang cá và mang tôm.`,
      ],
      answer: 2,
      explain: r`Chi trước của mèo và cánh dơi có cùng nguồn gốc (chi trước của thú), cấu tạo xương giống nhau dù chức năng khác nhau. Các cặp còn lại khác nguồn gốc nhưng cùng chức năng, là cơ quan tương tự.`,
    },
    {
      q: r`Theo thuyết tiến hoá tổng hợp hiện đại, nhân tố tiến hoá nào sau đây làm thay đổi tần số allele của quần thể theo một hướng xác định?`,
      options: [r`Đột biến.`, r`Chọn lọc tự nhiên.`, r`Phiêu bạt di truyền.`, r`Dòng gene.`],
      answer: 1,
      explain: r`Chọn lọc tự nhiên giữ lại các cá thể mang kiểu gene thích nghi nên là nhân tố tiến hoá có hướng. Đột biến, phiêu bạt di truyền và dòng gene đều không có hướng xác định.`,
    },
    {
      q: r`Hiện tượng nào sau đây là ví dụ về cách li sau hợp tử?`,
      options: [
        r`Hai loài ếch có tiếng kêu gọi bạn tình khác nhau nên không giao phối với nhau.`,
        r`Hai loài cây cùng khu vực nhưng ra hoa vào hai mùa khác nhau.`,
        r`Hạt phấn của loài này không nảy mầm được trên đầu nhuỵ của loài kia.`,
        r`Lừa đực giao phối với ngựa cái sinh ra con la không có khả năng sinh sản.`,
      ],
      answer: 3,
      explain: r`Con la đã được tạo thành (đã có hợp tử) nhưng bất thụ: đó là cách li sau hợp tử. Ba trường hợp còn lại ngăn cản giao phối hoặc thụ tinh, là cách li trước hợp tử.`,
    },
    {
      q: r`Đặc điểm nào sau đây không phải là đặc trưng cơ bản của quần thể sinh vật?`,
      options: [r`Độ đa dạng loài.`, r`Mật độ cá thể.`, r`Tỉ lệ giới tính.`, r`Nhóm tuổi.`],
      answer: 0,
      explain: r`Quần thể chỉ gồm các cá thể cùng loài. Độ đa dạng loài là đặc trưng của quần xã.`,
    },
    {
      q: r`Mối quan hệ nào sau đây là quan hệ kí sinh?`,
      options: [
        r`Ong hút mật và thụ phấn cho hoa.`,
        r`Cá ép bám vào cá lớn để được mang đi xa.`,
        r`Giun đũa sống trong ruột lợn.`,
        r`Hổ săn bắt hươu.`,
      ],
      answer: 2,
      explain: r`Giun đũa sống trong cơ thể lợn và lấy chất dinh dưỡng của lợn: một loài có lợi, loài kia bị hại nhưng không bị giết ngay. Ong và hoa: hai bên cùng có lợi. Cá ép và cá lớn: hội sinh. Hổ và hươu: vật ăn thịt và con mồi.`,
    },
    {
      q: r`Cho chuỗi thức ăn: Cỏ $\to$ châu chấu $\to$ ếch $\to$ rắn $\to$ đại bàng. Trong chuỗi này, ếch thuộc bậc dinh dưỡng`,
      options: [r`cấp 2.`, r`cấp 3.`, r`cấp 4.`, r`cấp 1.`],
      answer: 1,
      explain: r`Cỏ là bậc dinh dưỡng cấp 1, châu chấu cấp 2, ếch cấp 3 (đồng thời là sinh vật tiêu thụ bậc 2).`,
    },
    {
      q: r`Ở cây trưởng thành, phần lớn lượng nước thoát ra khỏi lá đi qua`,
      options: [r`lớp cutin trên bề mặt lá.`, r`tế bào mô giậu.`, r`mạch gỗ của gân lá.`, r`khí khổng.`],
      answer: 3,
      explain: r`Thoát hơi nước qua khí khổng là con đường chủ yếu và được điều chỉnh bằng sự đóng mở khí khổng. Thoát hơi nước qua cutin chỉ chiếm phần nhỏ.`,
    },
    {
      q: r`Ở tim người, máu giàu $\mathrm{O_2}$ từ tâm thất trái được bơm vào`,
      options: [r`động mạch chủ.`, r`động mạch phổi.`, r`tĩnh mạch phổi.`, r`tĩnh mạch chủ.`],
      answer: 0,
      explain: r`Tâm thất trái bơm máu vào động mạch chủ để đi nuôi cơ thể (vòng tuần hoàn lớn). Tâm thất phải bơm máu nghèo $\mathrm{O_2}$ vào động mạch phổi.`,
    },
  ],

  part2: [
    {
      q: r`Một đoạn mạch mã gốc ở vùng mã hoá của một gene vi khuẩn có trình tự: $3'$-TAC AAG CCT GTA ATT-$5'$. Biết các codon: AUG (Met, mở đầu), UUU và UUC (Phe), GGA (Gly), CAU (His), UAA (kết thúc).`,
      statements: [
        {
          text: r`Đoạn mRNA được phiên mã từ đoạn gene này là $5'$-AUG UUC GGA CAU UAA-$3'$.`,
          answer: true,
          explain: r`mRNA bổ sung với mạch mã gốc (A-U, T-A, G-C, C-G) và ngược chiều: TAC $\to$ AUG, AAG $\to$ UUC, CCT $\to$ GGA, GTA $\to$ CAU, ATT $\to$ UAA.`,
        },
        {
          text: r`Chuỗi polypeptide được dịch mã từ đoạn mRNA này (tính cả amino acid mở đầu) có 5 amino acid.`,
          answer: false,
          explain: r`Có 5 codon nhưng UAA là codon kết thúc, không mã hoá amino acid. Chuỗi polypeptide có 4 amino acid: Met - Phe - Gly - His.`,
        },
        {
          text: r`Nếu bộ ba AAG trên mạch mã gốc bị đột biến thành AAA thì trình tự amino acid của chuỗi polypeptide không thay đổi.`,
          answer: true,
          explain: r`Codon UUC trở thành UUU, vẫn mã hoá Phe. Đây là đột biến đồng nghĩa, nhờ tính thoái hoá của mã di truyền.`,
        },
        {
          text: r`Đột biến mất một cặp nucleotide ở bộ ba thứ hai chỉ làm thay đổi một amino acid của chuỗi polypeptide.`,
          answer: false,
          explain: r`Mất một cặp nucleotide làm khung đọc bị dịch chuyển từ điểm đột biến, nên các codon phía sau đều thay đổi (đột biến dịch khung).`,
        },
      ],
    },
    {
      q: r`Ở một loài thực vật, allele $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); allele $B$ (hoa đỏ) trội hoàn toàn so với $b$ (hoa trắng). Hai cặp gene nằm trên hai cặp nhiễm sắc thể khác nhau. Cho phép lai P: $AaBb \times Aabb$, thu được F1.`,
      statements: [
        {
          text: r`F1 có 8 loại kiểu gene.`,
          answer: false,
          steps: [
            r`$Aa \times Aa$ cho 3 kiểu gene: $AA$, $Aa$, $aa$.`,
            r`$Bb \times bb$ cho 2 kiểu gene: $Bb$, $bb$.`,
            r`Số kiểu gene ở F1: $3 \cdot 2 = 6$, không phải 8.`,
          ],
        },
        {
          text: r`Cây thân cao, hoa đỏ chiếm $\dfrac{3}{8}$ số cây F1.`,
          answer: true,
          steps: [
            r`$Aa \times Aa$ cho $\frac{3}{4}$ thân cao.`,
            r`$Bb \times bb$ cho $\frac{1}{2}$ hoa đỏ.`,
            r`Thân cao, hoa đỏ: $\frac{3}{4} \cdot \frac{1}{2} = \frac{3}{8}$.`,
          ],
        },
        {
          text: r`Cây thân thấp, hoa trắng chiếm $\dfrac{1}{4}$ số cây F1.`,
          answer: false,
          explain: r`Thân thấp $\frac{1}{4}$, hoa trắng $\frac{1}{2}$, nên thân thấp, hoa trắng chiếm $\frac{1}{4} \cdot \frac{1}{2} = \frac{1}{8}$.`,
        },
        {
          text: r`Trong số các cây thân cao, hoa đỏ ở F1, cây có kiểu gene $AaBb$ chiếm $\dfrac{2}{3}$.`,
          answer: true,
          steps: [
            r`Cây thân cao, hoa đỏ gồm $AABb$ và $AaBb$.`,
            r`$AABb = \frac{1}{4} \cdot \frac{1}{2} = \frac{1}{8}$; $AaBb = \frac{2}{4} \cdot \frac{1}{2} = \frac{2}{8}$.`,
            r`Tỉ lệ $AaBb$ trong nhóm này: $\dfrac{2/8}{3/8} = \dfrac{2}{3}$.`,
          ],
        },
      ],
    },
    {
      q: r`Người ta thả 20 con thỏ vào một hòn đảo chưa có thỏ và đếm số cá thể vào cuối mỗi năm. Kết quả được biểu diễn ở đồ thị và bảng dưới đây.`,
      figure: growthGraph,
      table: {
        head: ["Năm", "0", "1", "2", "3", "4", "5", "6", "7"],
        rows: [["Số cá thể", "20", "38", "70", "118", "160", "185", "196", "199"]],
      },
      statements: [
        {
          text: r`Quần thể thỏ tăng trưởng theo đường cong hình chữ S (tăng trưởng trong môi trường có nguồn sống giới hạn).`,
          answer: true,
          explain: r`Số cá thể tăng chậm lúc đầu, tăng nhanh ở giữa rồi chậm lại và gần như đứng yên: đó là dạng đường cong chữ S (logistic).`,
        },
        {
          text: r`Sức chứa của môi trường đối với quần thể thỏ trên đảo vào khoảng 200 cá thể.`,
          answer: true,
          explain: r`Từ năm thứ 6, số cá thể gần như không tăng nữa và tiến sát giá trị 200. Đó là kích thước tối đa mà nguồn sống của đảo nuôi được.`,
        },
        {
          text: r`Số cá thể tăng thêm trong một năm đạt giá trị lớn nhất ở giai đoạn từ năm thứ 6 đến năm thứ 7.`,
          answer: false,
          steps: [
            r`Tính số cá thể tăng thêm từng năm: $18$; $32$; $48$; $42$; $25$; $11$; $3$.`,
            r`Giá trị lớn nhất là $48$, ở giai đoạn từ năm thứ 2 đến năm thứ 3 ($70 \to 118$).`,
            r`Từ năm thứ 6 đến năm thứ 7 quần thể chỉ tăng thêm 3 cá thể, là giai đoạn tăng chậm nhất.`,
          ],
        },
        {
          text: r`Khi số cá thể tiến gần sức chứa của môi trường, cạnh tranh cùng loài tăng lên làm quần thể tăng trưởng chậm lại.`,
          answer: true,
          explain: r`Mật độ cao làm thức ăn và nơi ở thiếu dần, cạnh tranh cùng loài gay gắt, mức sinh sản giảm và mức tử vong tăng, nên tốc độ tăng trưởng giảm.`,
        },
      ],
    },
    {
      q: r`Một nhóm học sinh đặt một cành rong đuôi chó trong ống nghiệm chứa nước, chiếu sáng bằng một bóng đèn và đếm số bọt khí thoát ra từ cành rong trong một phút. Các em thay đổi khoảng cách từ đèn đến ống nghiệm, các điều kiện khác giữ nguyên.`,
      table: {
        head: ["Khoảng cách đèn (cm)", "10", "20", "30", "40"],
        rows: [["Số bọt khí trong 1 phút", "40", "22", "12", "6"]],
      },
      statements: [
        {
          text: r`Khí trong các bọt thoát ra chủ yếu là $\mathrm{O_2}$.`,
          answer: true,
          explain: r`Quang hợp giải phóng $\mathrm{O_2}$. Số bọt khí trong một phút phản ánh cường độ quang hợp của cành rong.`,
        },
        {
          text: r`$\mathrm{O_2}$ do cành rong thải ra có nguồn gốc từ phân tử $\mathrm{CO_2}$.`,
          answer: false,
          explain: r`$\mathrm{O_2}$ sinh ra từ quá trình quang phân li nước ở pha sáng, tức là có nguồn gốc từ $\mathrm{H_2O}$.`,
        },
        {
          text: r`Khi đưa đèn từ khoảng cách 10 cm ra 20 cm, số bọt khí trong một phút giảm đi đúng một nửa.`,
          answer: false,
          explain: r`Một nửa của 40 là 20, trong khi số đo được là 22. Số bọt khí giảm nhưng không giảm đúng một nửa.`,
        },
        {
          text: r`Trong thí nghiệm này, khoảng cách đèn (cường độ ánh sáng) là biến độc lập, số bọt khí trong một phút là biến phụ thuộc.`,
          answer: true,
          explain: r`Yếu tố được chủ động thay đổi là khoảng cách đèn; yếu tố được đo để xem kết quả là số bọt khí.`,
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Một gene ở sinh vật nhân sơ có $2400$ nucleotide, trong đó adenine (A) chiếm $20\%$. Gene này có bao nhiêu liên kết hydrogen?`,
      answer: "3120",
      steps: [
        r`$A = T = 20\% \cdot 2400 = 480$ nucleotide.`,
        r`$G = C = \dfrac{2400}{2} - 480 = 720$ nucleotide.`,
        r`Số liên kết hydrogen: $H = 2A + 3G = 2 \cdot 480 + 3 \cdot 720$.`,
        r`$H = 960 + 2160 = 3120$.`,
      ],
    },
    {
      q: r`Một phân tử DNA tái bản liên tiếp 3 lần. Trong các phân tử DNA con tạo ra, có bao nhiêu phân tử mà cả hai mạch đều được tổng hợp từ nguyên liệu của môi trường?`,
      answer: "6",
      steps: [
        r`Sau 3 lần tái bản có $2^3 = 8$ phân tử DNA con.`,
        r`DNA tái bản theo nguyên tắc bán bảo toàn: hai mạch của phân tử ban đầu nằm trong 2 phân tử con khác nhau.`,
        r`Số phân tử có cả hai mạch mới: $8 - 2 = 6$.`,
      ],
    },
    {
      q: r`Ba cặp gene phân li độc lập, mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn. Phép lai $AaBbDd \times AaBbdd$ cho đời con có kiểu hình trội về cả ba tính trạng chiếm tỉ lệ bao nhiêu? (Viết dưới dạng số thập phân, làm tròn đến hàng phần trăm.)`,
      answer: "0,28",
      steps: [
        r`$Aa \times Aa$ cho $\frac{3}{4}$ trội.`,
        r`$Bb \times Bb$ cho $\frac{3}{4}$ trội.`,
        r`$Dd \times dd$ cho $\frac{1}{2}$ trội.`,
        r`Trội cả ba tính trạng: $\frac{3}{4} \cdot \frac{3}{4} \cdot \frac{1}{2} = \frac{9}{32} = 0{,}28125$.`,
        r`Làm tròn đến hàng phần trăm: $0{,}28$.`,
      ],
    },
    {
      q: r`Một cơ thể có kiểu gene $\dfrac{AB}{ab}$ giảm phân bình thường, xảy ra hoán vị gene với tần số $20\%$. Giao tử $Ab$ chiếm bao nhiêu phần trăm tổng số giao tử?`,
      answer: "10",
      steps: [
        r`Kiểu gene $\dfrac{AB}{ab}$: giao tử liên kết là $AB$ và $ab$; giao tử hoán vị là $Ab$ và $aB$.`,
        r`Tổng tỉ lệ hai loại giao tử hoán vị bằng tần số hoán vị: $20\%$.`,
        r`Hai loại giao tử hoán vị có tỉ lệ bằng nhau: $Ab = aB = \dfrac{20\%}{2} = 10\%$.`,
      ],
    },
    {
      q: r`Trong một quần thể người đang cân bằng di truyền, cứ $10\,000$ người thì có 4 người mắc một bệnh do allele lặn $a$ trên nhiễm sắc thể thường quy định. Người mang allele gây bệnh nhưng không biểu hiện bệnh chiếm bao nhiêu phần trăm quần thể?`,
      answer: "3,92",
      steps: [
        r`Tần số người bệnh: $q^2 = \dfrac{4}{10\,000} = 0{,}0004$.`,
        r`Tần số allele $a$: $q = \sqrt{0{,}0004} = 0{,}02$; tần số allele $A$: $p = 1 - 0{,}02 = 0{,}98$.`,
        r`Người mang allele bệnh nhưng không bệnh có kiểu gene $Aa$: $2pq = 2 \cdot 0{,}98 \cdot 0{,}02 = 0{,}0392$.`,
        r`Đổi ra phần trăm: $3{,}92\%$.`,
      ],
    },
    {
      q: r`Trong một hệ sinh thái đồng cỏ, năng lượng tích luỹ ở các bậc dinh dưỡng trong một năm như sau: sinh vật sản xuất $12\,000$ kcal; sinh vật tiêu thụ bậc 1 là $1500$ kcal; sinh vật tiêu thụ bậc 2 là $180$ kcal. Hiệu suất sinh thái giữa sinh vật tiêu thụ bậc 2 và sinh vật tiêu thụ bậc 1 là bao nhiêu phần trăm?`,
      answer: "12",
      steps: [
        r`Hiệu suất sinh thái = năng lượng tích luỹ ở bậc sau chia cho năng lượng tích luỹ ở bậc liền trước, nhân $100\%$.`,
        r`$H = \dfrac{180}{1500} \cdot 100\%$.`,
        r`$H = 12\%$.`,
      ],
    },
  ],
};

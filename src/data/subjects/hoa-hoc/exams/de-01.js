// Đề luyện thi tốt nghiệp THPT môn Hóa học, số 1. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Quy ước môn Hóa học: xem NOTES.md cùng thư mục.
const r = String.raw;

const PIN_ZN_CU = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M30 90 V185 H130 V90"/><path d="M190 90 V185 H290 V90"/>
<path d="M32 120 H128 M192 120 H288" stroke-dasharray="4 3" stroke-width="1"/>
<rect x="60" y="60" width="14" height="110"/><rect x="246" y="60" width="14" height="110"/>
<path d="M105 150 V75 Q105 55 125 55 H195 Q215 55 215 75 V150" stroke-width="7" opacity="0.45"/>
<path d="M67 60 V25 H140 M180 25 H253 V60"/><circle cx="160" cy="25" r="20"/>
<g fill="currentColor" stroke="none">
<text x="160" y="30" text-anchor="middle">V</text>
<text x="46" y="80" text-anchor="middle">Zn</text><text x="274" y="80" text-anchor="middle">Cu</text>
<text x="160" y="75" text-anchor="middle" font-size="12">cầu muối</text>
<text x="80" y="203" text-anchor="middle" font-size="12">dung dịch ZnSO<tspan baseline-shift="sub" font-size="9">4</tspan></text>
<text x="240" y="203" text-anchor="middle" font-size="12">dung dịch CuSO<tspan baseline-shift="sub" font-size="9">4</tspan></text>
</g></svg>`;

export default {
  part1: [
    {
      q: r`Cấu hình electron của nguyên tử magnesium ($Z = 12$) ở trạng thái cơ bản là`,
      options: [r`$1s^2 2s^2 2p^6 3p^2$`, r`$1s^2 2s^2 2p^6 3s^2$`, r`$1s^2 2s^2 2p^6 3s^1$`, r`$1s^2 2s^2 2p^4 3s^2 3p^2$`],
      answer: 1,
      explain: r`12 electron được xếp theo thứ tự mức năng lượng $1s \to 2s \to 2p \to 3s$: $1s^2 2s^2 2p^6 3s^2$. Phân lớp $3s$ phải đầy trước khi electron vào $3p$.`,
    },
    {
      q: r`Cho phản ứng nung vôi: $\mathrm{CaCO_3}(s) \to \mathrm{CaO}(s) + \mathrm{CO_2}(g)$ có $\Delta_r H^\circ_{298} = +178$ kJ. Phát biểu nào sau đây đúng?`,
      options: [
        r`Phản ứng tỏa nhiệt, làm môi trường xung quanh nóng lên.`,
        r`Khi nung $1$ mol $\mathrm{CaCO_3}$, phản ứng giải phóng $178$ kJ nhiệt.`,
        r`Phản ứng tự xảy ra ở nhiệt độ thường mà không cần đun nóng.`,
        r`Phản ứng thu nhiệt, phải cấp nhiệt liên tục thì phản ứng mới tiếp diễn.`,
      ],
      answer: 3,
      explain: r`$\Delta_r H^\circ_{298} > 0$ nên phản ứng thu nhiệt: để phân hủy $1$ mol $\mathrm{CaCO_3}$ cần cung cấp $178$ kJ. Vì vậy lò vôi phải được đốt nóng liên tục.`,
    },
    {
      q: r`Ở $25\,^\circ\mathrm{C}$, dung dịch $\mathrm{HCl}$ $0{,}01$ M có pH bằng`,
      options: [r`$2$`, r`$1$`, r`$12$`, r`$0{,}01$`],
      answer: 0,
      explain: r`$\mathrm{HCl}$ là acid mạnh, phân li hoàn toàn nên $[\mathrm{H^+}] = 0{,}01 = 10^{-2}$ M, suy ra $\mathrm{pH} = -\lg[\mathrm{H^+}] = 2$.`,
    },
    {
      q: r`Chất nào sau đây là alcohol bậc hai?`,
      options: [r`Ethanol`, r`Propan-1-ol`, r`Propan-2-ol`, r`2-Methylpropan-2-ol`],
      answer: 2,
      explain: r`Bậc của alcohol là bậc của nguyên tử carbon mang nhóm $\mathrm{-OH}$. Trong propan-2-ol $\mathrm{CH_3{-}CH(OH){-}CH_3}$, carbon này nối với hai carbon khác nên là alcohol bậc hai. Ethanol và propan-1-ol bậc một, 2-methylpropan-2-ol bậc ba.`,
    },
    {
      q: r`Đốt than đá chứa nhiều sulfur trong nhà máy nhiệt điện thải ra một khí là nguyên nhân chính gây mưa acid. Khí đó là`,
      options: [r`$\mathrm{CO}$`, r`$\mathrm{SO_2}$`, r`$\mathrm{CH_4}$`, r`$\mathrm{N_2}$`],
      answer: 1,
      explain: r`Sulfur trong than cháy tạo $\mathrm{SO_2}$. Trong khí quyển $\mathrm{SO_2}$ bị oxi hóa rồi hòa vào nước mưa thành $\mathrm{H_2SO_4}$, làm nước mưa có pH dưới $5{,}6$.`,
    },
    {
      q: r`Tên gọi của ester $\mathrm{CH_3COOC_2H_5}$ là`,
      options: [r`ethyl acetate`, r`methyl acetate`, r`ethyl formate`, r`methyl propionate`],
      answer: 0,
      explain: r`Tên ester = tên gốc hydrocarbon của alcohol + tên gốc acid (đuôi "ate"). Gốc $\mathrm{C_2H_5{-}}$ là ethyl, gốc $\mathrm{CH_3COO{-}}$ là acetate.`,
    },
    {
      q: r`Tristearin là chất béo rắn có nhiều trong mỡ động vật. Công thức của tristearin là`,
      options: [
        r`$\mathrm{(C_{17}H_{33}COO)_3C_3H_5}$`,
        r`$\mathrm{(C_{15}H_{31}COO)_3C_3H_5}$`,
        r`$\mathrm{C_{17}H_{35}COOH}$`,
        r`$\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$`,
      ],
      answer: 3,
      explain: r`Tristearin là triester của glycerol với stearic acid $\mathrm{C_{17}H_{35}COOH}$. $\mathrm{(C_{17}H_{33}COO)_3C_3H_5}$ là triolein, $\mathrm{(C_{15}H_{31}COO)_3C_3H_5}$ là tripalmitin.`,
    },
    {
      q: r`Carbohydrate nào sau đây thuộc loại disaccharide?`,
      options: [r`Glucose`, r`Cellulose`, r`Saccharose`, r`Fructose`],
      answer: 2,
      explain: r`Saccharose gồm một gốc glucose và một gốc fructose nên là disaccharide. Glucose và fructose là monosaccharide, cellulose là polysaccharide.`,
    },
    {
      q: r`Cho dung dịch glucose vào ống nghiệm chứa thuốc thử Tollens rồi ngâm trong nước nóng, thành ống nghiệm xuất hiện lớp bạc sáng. Thí nghiệm này chứng tỏ phân tử glucose ở dạng mạch hở có nhóm chức`,
      options: [r`aldehyde ($\mathrm{-CHO}$).`, r`ketone ($\mathrm{>C{=}O}$).`, r`carboxyl ($\mathrm{-COOH}$).`, r`ester ($\mathrm{-COO-}$).`],
      answer: 0,
      explain: r`Nhóm $\mathrm{-CHO}$ khử ion $\mathrm{Ag^+}$ trong thuốc thử Tollens thành $\mathrm{Ag}$ bám lên thành ống nghiệm (phản ứng tráng bạc).`,
    },
    {
      q: r`Chất nào sau đây là amine bậc hai?`,
      options: [r`$\mathrm{CH_3NH_2}$`, r`$\mathrm{C_2H_5NH_2}$`, r`$\mathrm{(CH_3)_3N}$`, r`$\mathrm{CH_3NHCH_3}$`],
      answer: 3,
      explain: r`Bậc của amine bằng số nguyên tử hydrogen trong $\mathrm{NH_3}$ bị thay bằng gốc hydrocarbon. Trong $\mathrm{CH_3NHCH_3}$ có hai gốc methyl gắn vào nitrogen nên là amine bậc hai.`,
    },
    {
      q: r`Dung dịch của amino acid nào sau đây làm quỳ tím chuyển sang màu xanh?`,
      options: [r`Glycine`, r`Alanine`, r`Lysine`, r`Glutamic acid`],
      answer: 2,
      explain: r`Lysine có hai nhóm $\mathrm{-NH_2}$ và một nhóm $\mathrm{-COOH}$ nên dung dịch có môi trường base. Glycine và alanine (một $\mathrm{-NH_2}$, một $\mathrm{-COOH}$) không làm đổi màu quỳ; glutamic acid (hai $\mathrm{-COOH}$) làm quỳ hóa đỏ.`,
    },
    {
      q: r`Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?`,
      options: [r`Polyethylene`, r`Nylon-6,6`, r`Poly(vinyl chloride)`, r`Polystyrene`],
      answer: 1,
      explain: r`Nylon-6,6 tạo thành khi trùng ngưng hexamethylenediamine với adipic acid, có tách ra nước. Ba polymer còn lại được trùng hợp từ monomer có liên kết đôi $\mathrm{C{=}C}$.`,
    },
    {
      q: r`Một pin Galvani được lắp như hình bên. Khi pin hoạt động, ở anode (cực âm) xảy ra quá trình nào?`,
      figure: PIN_ZN_CU,
      options: [
        r`$\mathrm{Zn \to Zn^{2+} + 2e}$`,
        r`$\mathrm{Cu \to Cu^{2+} + 2e}$`,
        r`$\mathrm{Zn^{2+} + 2e \to Zn}$`,
        r`$\mathrm{Cu^{2+} + 2e \to Cu}$`,
      ],
      answer: 0,
      explain: r`Kẽm có tính khử mạnh hơn đồng nên thanh kẽm là anode: $\mathrm{Zn}$ bị oxi hóa thành $\mathrm{Zn^{2+}}$ và nhường electron cho mạch ngoài. Ở cathode (thanh đồng), $\mathrm{Cu^{2+}}$ nhận electron.`,
    },
    {
      q: r`Cho thế điện cực chuẩn: $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V và $E^\circ_{\mathrm{Ag^+/Ag}} = +0{,}80$ V. Sức điện động chuẩn của pin Galvani Zn – Ag là`,
      options: [r`$0{,}04$ V`, r`$0{,}80$ V`, r`$2{,}36$ V`, r`$1{,}56$ V`],
      answer: 3,
      steps: [
        r`Cặp có thế điện cực lớn hơn làm cathode: $\mathrm{Ag^+/Ag}$. Cặp $\mathrm{Zn^{2+}/Zn}$ làm anode.`,
        r`$E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 0{,}80 - (-0{,}76)$.`,
        r`$E^\circ_{\text{pin}} = 1{,}56$ V.`,
      ],
    },
    {
      q: r`Trong công nghiệp, kim loại nào sau đây chỉ được điều chế bằng phương pháp điện phân nóng chảy?`,
      options: [r`Đồng`, r`Sắt`, r`Sodium`, r`Bạc`],
      answer: 2,
      explain: r`Sodium là kim loại rất mạnh, ion $\mathrm{Na^+}$ không bị khử trong dung dịch nước và không bị $\mathrm{CO}$, $\mathrm{H_2}$ khử, nên phải điện phân $\mathrm{NaCl}$ nóng chảy. Đồng, sắt, bạc điều chế được bằng nhiệt luyện hoặc thủy luyện.`,
    },
    {
      q: r`Ở điều kiện thường, kim loại nào sau đây dẫn điện tốt nhất?`,
      options: [r`Đồng`, r`Bạc`, r`Nhôm`, r`Vàng`],
      answer: 1,
      explain: r`Độ dẫn điện giảm dần theo thứ tự: bạc, đồng, vàng, nhôm, sắt. Dây điện thường làm bằng đồng hoặc nhôm vì rẻ hơn bạc nhiều.`,
    },
    {
      q: r`Chất nào sau đây làm mềm được nước có tính cứng vĩnh cửu?`,
      options: [r`$\mathrm{HCl}$`, r`$\mathrm{NaCl}$`, r`$\mathrm{Ca(OH)_2}$`, r`$\mathrm{Na_2CO_3}$`],
      answer: 3,
      explain: r`Nước cứng vĩnh cửu chứa $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ cùng $\mathrm{Cl^-}$, $\mathrm{SO_4^{2-}}$. Ion $\mathrm{CO_3^{2-}}$ của $\mathrm{Na_2CO_3}$ kết tủa hai cation này thành $\mathrm{CaCO_3}$, $\mathrm{MgCO_3}$. $\mathrm{Ca(OH)_2}$ chỉ làm mềm được nước cứng tạm thời.`,
    },
    {
      q: r`Số oxi hóa của nguyên tử trung tâm trong phức chất $\mathrm{[Fe(CN)_6]^{4-}}$ là`,
      options: [r`$+3$`, r`$+6$`, r`$+2$`, r`$-4$`],
      answer: 2,
      steps: [
        r`Mỗi phối tử $\mathrm{CN^-}$ mang điện tích $-1$; sáu phối tử có tổng điện tích $-6$.`,
        r`Gọi số oxi hóa của $\mathrm{Fe}$ là $x$: $x + (-6) = -4$.`,
        r`Vậy $x = +2$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Isoamyl acetate (dầu chuối) được điều chế trong phòng thí nghiệm bằng cách đun hồi lưu $6{,}0$ gam acetic acid với $8{,}8$ gam isoamyl alcohol $\mathrm{(CH_3)_2CHCH_2CH_2OH}$, có vài giọt $\mathrm{H_2SO_4}$ đặc. Sau khi tách và làm khô, thu được $7{,}8$ gam ester. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      statements: [
        {
          text: r`$\mathrm{H_2SO_4}$ đặc vừa là chất xúc tác, vừa hút nước giúp tăng hiệu suất tạo ester.`,
          answer: true,
          explain: r`Ion $\mathrm{H^+}$ xúc tác cho phản ứng; $\mathrm{H_2SO_4}$ đặc giữ nước, làm cân bằng chuyển dịch theo chiều tạo ester.`,
        },
        {
          text: r`Phản ứng ester hóa giữa acetic acid và isoamyl alcohol là phản ứng một chiều.`,
          answer: false,
          explain: r`Phản ứng ester hóa là phản ứng thuận nghịch: ester tạo ra bị thủy phân một phần trở lại thành acid và alcohol, nên hiệu suất luôn dưới $100\%$.`,
        },
        {
          text: r`Ester thu được có công thức phân tử $\mathrm{C_7H_{14}O_2}$.`,
          answer: true,
          explain: r`Ester là $\mathrm{CH_3COOCH_2CH_2CH(CH_3)_2}$: có $2 + 5 = 7$ C, $3 + 11 = 14$ H và $2$ O.`,
        },
        {
          text: r`Hiệu suất của phản ứng ester hóa là $75\%$.`,
          answer: false,
          steps: [
            r`$n_{\text{acid}} = \dfrac{6{,}0}{60} = 0{,}1$ mol; $n_{\text{alcohol}} = \dfrac{8{,}8}{88} = 0{,}1$ mol. Hai chất phản ứng theo tỉ lệ $1 : 1$ nên vừa đủ.`,
            r`Nếu hiệu suất $100\%$ thì $n_{\text{ester}} = 0{,}1$ mol, $m = 0{,}1 \cdot 130 = 13{,}0$ gam.`,
            r`Hiệu suất thực tế: $H = \dfrac{7{,}8}{13{,}0} \cdot 100\% = 60\%$.`,
            r`Vậy hiệu suất là $60\%$, không phải $75\%$.`,
          ],
        },
      ],
    },
    {
      q: r`Điện phân dung dịch $\mathrm{CuSO_4}$ (dư) bằng điện cực than chì với dòng điện không đổi $I = 2$ A trong $1930$ giây. Cho hằng số Faraday $F = 96\,500$ C/mol; nguyên tử khối: Cu = 64.`,
      statements: [
        {
          text: r`Ở cathode xảy ra quá trình khử ion $\mathrm{Cu^{2+}}$ thành $\mathrm{Cu}$.`,
          answer: true,
          explain: r`Cathode là cực âm, hút cation. $\mathrm{Cu^{2+}}$ có tính oxi hóa mạnh hơn $\mathrm{H_2O}$ nên bị khử trước: $\mathrm{Cu^{2+} + 2e \to Cu}$.`,
        },
        {
          text: r`Khí thoát ra ở anode là oxygen.`,
          answer: true,
          explain: r`Ion $\mathrm{SO_4^{2-}}$ không bị oxi hóa trong dung dịch, nên nước bị oxi hóa ở anode: $\mathrm{2H_2O \to O_2 + 4H^+ + 4e}$.`,
        },
        {
          text: r`Trong quá trình điện phân, pH của dung dịch tăng dần.`,
          answer: false,
          explain: r`Ở anode sinh ra $\mathrm{H^+}$ (dung dịch có thêm $\mathrm{H_2SO_4}$), nên pH giảm dần.`,
        },
        {
          text: r`Khối lượng đồng bám trên cathode là $1{,}28$ gam.`,
          answer: true,
          steps: [
            r`Số mol electron trao đổi: $n_e = \dfrac{I t}{F} = \dfrac{2 \cdot 1930}{96\,500} = 0{,}04$ mol.`,
            r`$\mathrm{Cu^{2+} + 2e \to Cu}$ nên $n_{\mathrm{Cu}} = \dfrac{0{,}04}{2} = 0{,}02$ mol.`,
            r`$m_{\mathrm{Cu}} = 0{,}02 \cdot 64 = 1{,}28$ gam. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Peptide X có cấu tạo Gly-Ala-Gly. Cho phân tử khối: glycine $= 75$; alanine $= 89$.`,
      statements: [
        {
          text: r`Phân tử X có ba liên kết peptide.`,
          answer: false,
          explain: r`X gồm ba gốc $\alpha$-amino acid nối với nhau bằng $3 - 1 = 2$ liên kết peptide.`,
        },
        {
          text: r`X tác dụng với $\mathrm{Cu(OH)_2}$ trong môi trường kiềm tạo dung dịch màu tím.`,
          answer: true,
          explain: r`Peptide có từ hai liên kết peptide trở lên (từ tripeptide) có phản ứng màu biuret, tạo phức màu tím.`,
        },
        {
          text: r`Thủy phân hoàn toàn $1$ mol X thu được $2$ mol glycine và $1$ mol alanine.`,
          answer: true,
          explain: r`Mỗi phân tử X có hai gốc Gly và một gốc Ala; thủy phân hoàn toàn cắt hết các liên kết peptide.`,
        },
        {
          text: r`Phân tử khối của X là $221$.`,
          answer: false,
          steps: [
            r`Khi tạo tripeptide từ ba amino acid, tách ra $2$ phân tử nước.`,
            r`$M_X = 2 \cdot 75 + 89 - 2 \cdot 18$.`,
            r`$M_X = 203$, không phải $221$ (số $221$ là do quên trừ nước).`,
          ],
        },
      ],
    },
    {
      q: r`Trong một bình kín có cân bằng: $\mathrm{N_2O_4}(g) \rightleftharpoons \mathrm{2NO_2}(g)$, $\Delta_r H^\circ_{298} = +58$ kJ. Biết $\mathrm{N_2O_4}$ không màu, $\mathrm{NO_2}$ có màu nâu đỏ.`,
      statements: [
        {
          text: r`Phản ứng thuận là phản ứng thu nhiệt.`,
          answer: true,
          explain: r`$\Delta_r H^\circ_{298} > 0$ ứng với chiều thuận, nên chiều thuận thu nhiệt.`,
        },
        {
          text: r`Ngâm bình vào nước đá thì màu nâu đỏ của khí trong bình nhạt dần.`,
          answer: true,
          explain: r`Giảm nhiệt độ, cân bằng chuyển dịch theo chiều tỏa nhiệt, tức chiều nghịch: $\mathrm{NO_2}$ nâu đỏ chuyển thành $\mathrm{N_2O_4}$ không màu.`,
        },
        {
          text: r`Nén bình để tăng áp suất thì cân bằng chuyển dịch theo chiều thuận.`,
          answer: false,
          explain: r`Tăng áp suất, cân bằng chuyển dịch theo chiều làm giảm số mol khí. Vế trái có $1$ mol khí, vế phải có $2$ mol khí, nên cân bằng chuyển dịch theo chiều nghịch.`,
        },
        {
          text: r`Ở một nhiệt độ, tại trạng thái cân bằng có $[\mathrm{N_2O_4}] = 0{,}04$ M và $[\mathrm{NO_2}] = 0{,}02$ M. Hằng số cân bằng $K_C$ của phản ứng ở nhiệt độ đó là $0{,}02$.`,
          answer: false,
          steps: [
            r`Biểu thức: $K_C = \dfrac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]}$.`,
            r`Thay số: $K_C = \dfrac{0{,}02^2}{0{,}04} = \dfrac{0{,}0004}{0{,}04}$.`,
            r`$K_C = 0{,}01$, không phải $0{,}02$.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Lên men $45$ kg glucose để sản xuất ethanol theo phương trình $\mathrm{C_6H_{12}O_6 \to 2C_2H_5OH + 2CO_2}$ với hiệu suất $80\%$. Khối lượng ethanol thu được là bao nhiêu kilôgam? (Cho nguyên tử khối: H = 1; C = 12; O = 16. Làm tròn kết quả đến hàng phần mười.)`,
      answer: "18,4",
      steps: [
        r`$n_{\text{glucose}} = \dfrac{45}{180} = 0{,}25$ kmol.`,
        r`Theo phương trình, nếu hiệu suất $100\%$: $n_{\text{ethanol}} = 2 \cdot 0{,}25 = 0{,}5$ kmol.`,
        r`Với hiệu suất $80\%$: $n_{\text{ethanol}} = 0{,}5 \cdot 0{,}8 = 0{,}4$ kmol.`,
        r`$m_{\text{ethanol}} = 0{,}4 \cdot 46 = 18{,}4$ kg.`,
      ],
    },
    {
      q: r`Một cơ sở sản xuất xà phòng đun $44{,}5$ kg tristearin $\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$ với dung dịch $\mathrm{NaOH}$ dư. Giả sử phản ứng xảy ra hoàn toàn, khối lượng muối sodium stearate thu được là bao nhiêu kilôgam? (Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23. Làm tròn kết quả đến hàng phần mười.)`,
      answer: "45,9",
      steps: [
        r`Phương trình: $\mathrm{(C_{17}H_{35}COO)_3C_3H_5 + 3NaOH \to 3C_{17}H_{35}COONa + C_3H_5(OH)_3}$.`,
        r`$M_{\text{tristearin}} = 890$ g/mol nên $n = \dfrac{44{,}5}{890} = 0{,}05$ kmol.`,
        r`$n_{\text{muối}} = 3 \cdot 0{,}05 = 0{,}15$ kmol.`,
        r`$M_{\mathrm{C_{17}H_{35}COONa}} = 306$ g/mol nên $m = 0{,}15 \cdot 306 = 45{,}9$ kg.`,
      ],
    },
    {
      q: r`Có bao nhiêu ester là đồng phân cấu tạo của nhau, cùng có công thức phân tử $\mathrm{C_4H_8O_2}$?`,
      answer: "4",
      steps: [
        r`$\mathrm{C_4H_8O_2}$ là ester no, đơn chức, mạch hở, dạng $\mathrm{RCOOR'}$ với tổng số carbon của R và R' là $3$ (R' có ít nhất $1$ C).`,
        r`Gốc acid formate ($\mathrm{HCOO-}$), R' là $\mathrm{C_3H_7}$: có $2$ chất, $\mathrm{HCOOCH_2CH_2CH_3}$ và $\mathrm{HCOOCH(CH_3)_2}$.`,
        r`Gốc acetate: $\mathrm{CH_3COOC_2H_5}$. Gốc propionate: $\mathrm{C_2H_5COOCH_3}$.`,
        r`Tổng cộng có $2 + 1 + 1 = 4$ ester.`,
      ],
    },
    {
      q: r`Cho enthalpy tạo thành chuẩn $\Delta_f H^\circ_{298}$ (kJ/mol) của các chất trong bảng. Đốt cháy hoàn toàn $8$ gam methane theo phương trình $\mathrm{CH_4}(g) + \mathrm{2O_2}(g) \to \mathrm{CO_2}(g) + \mathrm{2H_2O}(l)$ ở điều kiện chuẩn thì tỏa ra bao nhiêu kilôjun nhiệt? (Cho nguyên tử khối: H = 1; C = 12. Làm tròn kết quả đến hàng đơn vị.)`,
      table: {
        head: [r`Chất`, r`$\mathrm{CH_4}(g)$`, r`$\mathrm{CO_2}(g)$`, r`$\mathrm{H_2O}(l)$`],
        rows: [[r`$\Delta_f H^\circ_{298}$`, r`$-74{,}6$`, r`$-393{,}5$`, r`$-285{,}8$`]],
      },
      answer: "445",
      steps: [
        r`$\Delta_r H^\circ_{298} = \sum \Delta_f H^\circ_{298}(\text{sp}) - \sum \Delta_f H^\circ_{298}(\text{cd})$; đơn chất $\mathrm{O_2}$ có $\Delta_f H^\circ_{298} = 0$.`,
        r`$\Delta_r H^\circ_{298} = [-393{,}5 + 2 \cdot (-285{,}8)] - (-74{,}6) = -890{,}5$ kJ.`,
        r`Tức là đốt $1$ mol $\mathrm{CH_4}$ tỏa ra $890{,}5$ kJ.`,
        r`$n_{\mathrm{CH_4}} = \dfrac{8}{16} = 0{,}5$ mol nên nhiệt tỏa ra là $0{,}5 \cdot 890{,}5 = 445{,}25$ kJ.`,
        r`Làm tròn đến hàng đơn vị: $445$ kJ.`,
      ],
    },
    {
      q: r`Để xác định nồng độ dung dịch $\mathrm{FeSO_4}$, một học sinh lấy $10{,}00$ mL dung dịch này vào bình tam giác, thêm dung dịch $\mathrm{H_2SO_4}$ loãng rồi chuẩn độ bằng dung dịch $\mathrm{KMnO_4}$ $0{,}02$ M. Thể tích dung dịch $\mathrm{KMnO_4}$ trung bình sau ba lần chuẩn độ là $15{,}00$ mL. Phản ứng chuẩn độ: $\mathrm{MnO_4^- + 5Fe^{2+} + 8H^+ \to Mn^{2+} + 5Fe^{3+} + 4H_2O}$. Nồng độ của dung dịch $\mathrm{FeSO_4}$ là bao nhiêu mol/L?`,
      answer: "0,15",
      steps: [
        r`$n_{\mathrm{MnO_4^-}} = 0{,}02 \cdot 0{,}015 = 3 \cdot 10^{-4}$ mol.`,
        r`Theo phương trình: $n_{\mathrm{Fe^{2+}}} = 5 \cdot n_{\mathrm{MnO_4^-}} = 1{,}5 \cdot 10^{-3}$ mol.`,
        r`$C_{\mathrm{FeSO_4}} = \dfrac{1{,}5 \cdot 10^{-3}}{0{,}010} = 0{,}15$ mol/L.`,
      ],
    },
    {
      q: r`Hòa tan hoàn toàn $5{,}4$ gam nhôm trong dung dịch $\mathrm{HCl}$ dư. Thể tích khí hydrogen thu được ở điều kiện chuẩn ($25\,^\circ\mathrm{C}$, $1$ bar) là bao nhiêu lít? (Cho nguyên tử khối: Al = 27; ở điều kiện chuẩn $1$ mol khí chiếm $24{,}79$ lít. Làm tròn kết quả đến hàng phần trăm.)`,
      answer: "7,44",
      steps: [
        r`Phương trình: $\mathrm{2Al + 6HCl \to 2AlCl_3 + 3H_2}$.`,
        r`$n_{\mathrm{Al}} = \dfrac{5{,}4}{27} = 0{,}2$ mol.`,
        r`$n_{\mathrm{H_2}} = \dfrac{3}{2} \cdot 0{,}2 = 0{,}3$ mol.`,
        r`$V_{\mathrm{H_2}} = 0{,}3 \cdot 24{,}79 = 7{,}437$ lít, làm tròn thành $7{,}44$ lít.`,
      ],
    },
  ],
};

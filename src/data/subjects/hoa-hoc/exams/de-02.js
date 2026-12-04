// Đề luyện thi tốt nghiệp THPT môn Hóa học, số 2. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Quy ước môn Hóa học: xem NOTES.md cùng thư mục.
const r = String.raw;

// Đồ thị thể tích CO2 theo thời gian: (1) đá vôi dạng viên, (2) đá vôi dạng bột.
const DO_THI_CO2 = `<svg viewBox="0 0 320 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M40 20 V180 H305"/><path d="M36 26 L40 18 L44 26 M299 176 L307 180 L299 184"/>
<path d="M40 31 H292" stroke-dasharray="3 4" stroke-width="1"/>
<path d="M124 180 V185 M208 180 V185 M292 180 V185 M35 31 H40" stroke-width="1"/>
<polyline points="40,180 82,113 124,72 166,48 208,36 250,31 292,31" stroke-width="2" stroke-linejoin="round"/>
<polyline points="40,180 61,112 82,72 103,51 124,41 166,32 208,31 292,31" stroke-width="2" stroke-linejoin="round" stroke-dasharray="7 4"/>
<g fill="currentColor" stroke="none">
<text x="124" y="199" text-anchor="middle">60</text><text x="208" y="199" text-anchor="middle">120</text><text x="292" y="199" text-anchor="middle">180</text>
<text x="40" y="199" text-anchor="middle">0</text><text x="31" y="35" text-anchor="end">124</text>
<text x="172" y="219" text-anchor="middle">Thời gian (giây)</text>
<text x="50" y="14">Thể tích CO<tspan baseline-shift="sub" font-size="9">2</tspan> (mL)</text>
<text x="139" y="88">(1)</text><text x="62" y="68">(2)</text>
</g></svg>`;

// Sơ đồ mạ bạc: thanh bạc nối cực dương, chiếc thìa nối cực âm của nguồn điện.
const MA_BAC = `<svg viewBox="0 0 320 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M70 85 V185 H250 V85"/><path d="M72 110 H248" stroke-dasharray="4 3" stroke-width="1"/>
<rect x="100" y="65" width="14" height="100"/>
<path d="M213 65 V120"/><ellipse cx="213" cy="140" rx="11" ry="20"/>
<path d="M107 65 V28 H140 M180 28 H213 V65"/>
<rect x="140" y="14" width="40" height="28"/>
<g fill="currentColor" stroke="none">
<text x="150" y="33" text-anchor="middle">+</text><text x="171" y="33" text-anchor="middle">−</text>
<text x="160" y="58" text-anchor="middle" font-size="12">nguồn điện</text>
<text x="60" y="78" text-anchor="middle" font-size="12">thanh bạc</text>
<text x="268" y="78" text-anchor="middle" font-size="12">chiếc thìa</text>
<text x="160" y="205" text-anchor="middle" font-size="12">dung dịch AgNO<tspan baseline-shift="sub" font-size="9">3</tspan></text>
</g></svg>`;

export default {
  part1: [
    {
      q: r`Chất nào sau đây có liên kết ion trong phân tử?`,
      options: [r`$\mathrm{HCl}$`, r`$\mathrm{CO_2}$`, r`$\mathrm{KCl}$`, r`$\mathrm{NH_3}$`],
      answer: 2,
      explain: r`$\mathrm{KCl}$ tạo bởi kim loại điển hình (potassium) và phi kim điển hình (chlorine): K nhường $1$ electron cho Cl, tạo các ion $\mathrm{K^+}$ và $\mathrm{Cl^-}$ hút nhau bằng lực hút tĩnh điện. Ba chất còn lại chỉ gồm các phi kim nên có liên kết cộng hóa trị.`,
    },
    {
      q: r`Nhúng đầu que platinum sạch vào dung dịch potassium chloride rồi đưa vào ngọn lửa đèn khí không màu. Ngọn lửa có màu`,
      options: [r`tím.`, r`vàng.`, r`đỏ tía.`, r`đỏ cam.`],
      answer: 0,
      explain: r`Hợp chất của potassium cho ngọn lửa màu tím. Màu vàng là của sodium, đỏ tía là của lithium, đỏ cam là của calcium.`,
    },
    {
      q: r`Đun nóng methyl propionate $\mathrm{C_2H_5COOCH_3}$ với dung dịch $\mathrm{NaOH}$ dư, thu được muối có công thức là`,
      options: [r`$\mathrm{CH_3COONa}$`, r`$\mathrm{C_2H_5COONa}$`, r`$\mathrm{HCOONa}$`, r`$\mathrm{CH_3ONa}$`],
      answer: 1,
      explain: r`$\mathrm{C_2H_5COOCH_3 + NaOH \xrightarrow{t^\circ} C_2H_5COONa + CH_3OH}$. Muối giữ nguyên gốc acid $\mathrm{C_2H_5COO-}$ của ester; gốc $\mathrm{CH_3-}$ đi vào alcohol (methanol).`,
    },
    {
      q: r`Cao su buna được điều chế bằng phản ứng trùng hợp monomer nào sau đây?`,
      options: [r`Isoprene`, r`Styrene`, r`Vinyl chloride`, r`Buta-1,3-diene`],
      answer: 3,
      explain: r`Trùng hợp buta-1,3-diene $\mathrm{CH_2{=}CH{-}CH{=}CH_2}$ (xúc tác Na) thu được polybuta-1,3-diene, tức cao su buna. Isoprene là monomer của cao su isoprene, styrene tạo polystyrene, vinyl chloride tạo PVC.`,
    },
    {
      q: r`Tơ nào sau đây thuộc loại tơ bán tổng hợp (tơ nhân tạo)?`,
      options: [r`Tơ visco`, r`Tơ nylon-6,6`, r`Tơ tằm`, r`Tơ nitron`],
      answer: 0,
      explain: r`Tơ visco được chế biến bằng phương pháp hóa học từ cellulose, một polymer thiên nhiên, nên là tơ bán tổng hợp. Tơ tằm là tơ thiên nhiên; nylon-6,6 và nitron là tơ tổng hợp.`,
    },
    {
      q: r`Nhỏ vài giọt dung dịch $\mathrm{HNO_3}$ đặc vào ống nghiệm chứa dung dịch lòng trắng trứng. Hiện tượng quan sát được là`,
      options: [
        r`dung dịch chuyển sang màu tím.`,
        r`dung dịch chuyển sang màu xanh lam.`,
        r`xuất hiện kết tủa màu vàng.`,
        r`xuất hiện kết tủa màu đen.`,
      ],
      answer: 2,
      explain: r`Protein trong lòng trắng trứng bị đông tụ bởi acid, đồng thời các gốc amino acid có vòng benzene phản ứng với $\mathrm{HNO_3}$ đặc tạo sản phẩm màu vàng. Màu tím là của phản ứng biuret với $\mathrm{Cu(OH)_2}$ trong môi trường kiềm.`,
    },
    {
      q: r`Nguyên tử của nguyên tố X có cấu hình electron $1s^2 2s^2 2p^6 3s^2 3p^4$. Vị trí của X trong bảng tuần hoàn là`,
      options: [
        r`chu kì 3, nhóm IVA.`,
        r`chu kì 3, nhóm VIA.`,
        r`chu kì 4, nhóm VIA.`,
        r`chu kì 6, nhóm IIIA.`,
      ],
      answer: 1,
      explain: r`X có $3$ lớp electron nên ở chu kì 3. Lớp ngoài cùng $3s^2 3p^4$ có $6$ electron và electron cuối cùng vào phân lớp $p$, nên X thuộc nhóm VIA (X là sulfur).`,
    },
    {
      q: r`Ở nhiệt độ cao, khí $\mathrm{CO}$ khử được oxide nào sau đây thành kim loại?`,
      options: [r`$\mathrm{Al_2O_3}$`, r`$\mathrm{MgO}$`, r`$\mathrm{CaO}$`, r`$\mathrm{Fe_2O_3}$`],
      answer: 3,
      explain: r`Phương pháp nhiệt luyện chỉ khử được oxide của kim loại hoạt động trung bình và yếu, ví dụ $\mathrm{Fe_2O_3 + 3CO \xrightarrow{t^\circ} 2Fe + 3CO_2}$. $\mathrm{Al_2O_3}$, $\mathrm{MgO}$, $\mathrm{CaO}$ là oxide của kim loại mạnh, không bị $\mathrm{CO}$ khử.`,
    },
    {
      q: r`Trong công nghiệp, người ta điện phân dung dịch $\mathrm{NaCl}$ bão hòa có màng ngăn xốp. Khí thoát ra ở anode là`,
      options: [r`$\mathrm{H_2}$`, r`$\mathrm{Cl_2}$`, r`$\mathrm{O_2}$`, r`$\mathrm{HCl}$`],
      answer: 1,
      explain: r`Ở anode (cực dương), ion $\mathrm{Cl^-}$ bị oxi hóa: $\mathrm{2Cl^- \to Cl_2 + 2e}$. Ở cathode, nước bị khử tạo $\mathrm{H_2}$ và $\mathrm{OH^-}$, nên dung dịch quanh cathode chứa $\mathrm{NaOH}$.`,
    },
    {
      q: r`Ở điều kiện thường, chất nào sau đây làm mất màu nước bromine?`,
      options: [r`Propene`, r`Propane`, r`Benzene`, r`Toluene`],
      answer: 0,
      explain: r`Propene $\mathrm{CH_2{=}CH{-}CH_3}$ có liên kết đôi $\mathrm{C{=}C}$ nên cộng bromine ngay ở điều kiện thường: $\mathrm{CH_2{=}CH{-}CH_3 + Br_2 \to CH_2Br{-}CHBr{-}CH_3}$. Propane là alkane; benzene và toluene có vòng thơm bền, không phản ứng với nước bromine.`,
    },
    {
      q: r`Phát biểu nào sau đây về saccharose là đúng?`,
      options: [
        r`Saccharose có phản ứng tráng bạc với thuốc thử Tollens.`,
        r`Saccharose thuộc loại polysaccharide.`,
        r`Dung dịch saccharose không hòa tan được $\mathrm{Cu(OH)_2}$.`,
        r`Thủy phân saccharose trong môi trường acid thu được glucose và fructose.`,
      ],
      answer: 3,
      explain: r`Saccharose là disaccharide gồm một gốc glucose và một gốc fructose, nên thủy phân cho hai chất này. Phân tử saccharose không còn nhóm $\mathrm{-OH}$ hemiacetal nên không mở vòng, không tráng bạc; nhưng có nhiều nhóm $\mathrm{-OH}$ kề nhau nên hòa tan được $\mathrm{Cu(OH)_2}$ tạo dung dịch xanh lam.`,
    },
    {
      q: r`Điện phân (điện cực trơ) dung dịch chứa đồng thời $\mathrm{Zn(NO_3)_2}$, $\mathrm{Cu(NO_3)_2}$ và $\mathrm{AgNO_3}$ có cùng nồng độ. Biết $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V; $E^\circ_{\mathrm{Ag^+/Ag}} = +0{,}80$ V. Ion bị khử đầu tiên ở cathode là`,
      options: [r`$\mathrm{Zn^{2+}}$`, r`$\mathrm{Cu^{2+}}$`, r`$\mathrm{Ag^+}$`, r`$\mathrm{NO_3^-}$`],
      answer: 2,
      explain: r`Ở cathode, ion có tính oxi hóa mạnh hơn (cặp oxi hóa – khử có $E^\circ$ lớn hơn) bị khử trước. $\mathrm{Ag^+/Ag}$ có $E^\circ$ lớn nhất nên $\mathrm{Ag^+}$ bị khử đầu tiên, sau đó mới đến $\mathrm{Cu^{2+}}$. Ion $\mathrm{NO_3^-}$ là anion, đi về anode.`,
    },
    {
      q: r`Nguyên tử sắt ($Z = 26$) có cấu hình electron $[\mathrm{Ar}]3d^6 4s^2$. Cấu hình electron của ion $\mathrm{Fe^{2+}}$ là`,
      options: [r`$[\mathrm{Ar}]3d^6$`, r`$[\mathrm{Ar}]3d^4 4s^2$`, r`$[\mathrm{Ar}]3d^5 4s^1$`, r`$[\mathrm{Ar}]3d^5$`],
      answer: 0,
      explain: r`Khi tạo cation, nguyên tử kim loại chuyển tiếp nhường electron ở phân lớp $4s$ (lớp ngoài cùng) trước. Sắt nhường $2$ electron $4s$ thành $\mathrm{Fe^{2+}}$: $[\mathrm{Ar}]3d^6$. Cấu hình $[\mathrm{Ar}]3d^5$ là của $\mathrm{Fe^{3+}}$.`,
    },
    {
      q: r`Thạch nhũ trong các hang động đá vôi lớn dần lên qua hàng nghìn năm. Phản ứng nào sau đây giải thích sự tạo thành thạch nhũ?`,
      options: [
        r`$\mathrm{CaCO_3 + CO_2 + H_2O \to Ca(HCO_3)_2}$`,
        r`$\mathrm{CaCO_3 \xrightarrow{t^\circ} CaO + CO_2}$`,
        r`$\mathrm{Ca(HCO_3)_2 \to CaCO_3 + CO_2 + H_2O}$`,
        r`$\mathrm{CaO + CO_2 \to CaCO_3}$`,
      ],
      answer: 2,
      explain: r`Nước chứa $\mathrm{Ca(HCO_3)_2}$ nhỏ giọt từ trần hang; $\mathrm{Ca(HCO_3)_2}$ kém bền, phân hủy dần thành $\mathrm{CaCO_3}$ rắn bám lại, tạo thạch nhũ. Phản ứng $\mathrm{CaCO_3 + CO_2 + H_2O \to Ca(HCO_3)_2}$ là chiều ngược lại: nước mưa hòa tan đá vôi, tạo ra hang động.`,
    },
    {
      q: r`Hòa tan $\mathrm{CuSO_4}$ khan màu trắng vào nước, thu được dung dịch màu xanh do tạo thành phức chất aqua $\mathrm{[Cu(H_2O)_6]^{2+}}$. Trong phức chất này, phối tử và số phối tử lần lượt là`,
      options: [
        r`$\mathrm{Cu^{2+}}$ và $6$.`,
        r`$\mathrm{H_2O}$ và $2$.`,
        r`$\mathrm{SO_4^{2-}}$ và $4$.`,
        r`$\mathrm{H_2O}$ và $6$.`,
      ],
      answer: 3,
      explain: r`$\mathrm{Cu^{2+}}$ là nguyên tử trung tâm. Sáu phân tử $\mathrm{H_2O}$ dùng cặp electron chưa liên kết của oxygen để tạo liên kết cho – nhận với $\mathrm{Cu^{2+}}$, nên $\mathrm{H_2O}$ là phối tử và có $6$ phối tử. Ion $\mathrm{SO_4^{2-}}$ nằm ngoài phức chất.`,
    },
    {
      q: r`Đặt hỗn hợp gồm glycine, alanine, lysine và glutamic acid trong một điện trường ở $\mathrm{pH} = 6{,}0$. Amino acid di chuyển về phía cực dương là`,
      options: [r`glycine.`, r`glutamic acid.`, r`lysine.`, r`alanine.`],
      answer: 1,
      steps: [
        r`Ở $\mathrm{pH} = 6{,}0$, glycine và alanine (một nhóm $\mathrm{-NH_2}$, một nhóm $\mathrm{-COOH}$) tồn tại chủ yếu ở dạng ion lưỡng cực, tổng điện tích bằng $0$ nên hầu như không di chuyển.`,
        r`Glutamic acid có hai nhóm $\mathrm{-COOH}$: ở $\mathrm{pH} = 6{,}0$ cả hai nhóm đã nhường $\mathrm{H^+}$, phân tử mang điện tích âm (dạng anion).`,
        r`Lysine có hai nhóm $\mathrm{-NH_2}$: ở $\mathrm{pH} = 6{,}0$ phân tử mang điện tích dương (dạng cation), di chuyển về cực âm.`,
        r`Anion bị hút về cực dương. Vậy glutamic acid di chuyển về phía cực dương.`,
      ],
    },
    {
      q: r`Phổ hồng ngoại (IR) của chất X có một tín hiệu hấp thụ mạnh ở khoảng $1715\ \mathrm{cm^{-1}}$ và không có tín hiệu hấp thụ trong vùng $2500 - 3600\ \mathrm{cm^{-1}}$ của liên kết $\mathrm{O{-}H}$. Chất X có thể là`,
      options: [r`ethanol.`, r`acetic acid.`, r`acetone.`, r`phenol.`],
      answer: 2,
      steps: [
        r`Tín hiệu mạnh ở khoảng $1715\ \mathrm{cm^{-1}}$ là của liên kết $\mathrm{C{=}O}$. Ethanol và phenol không có nhóm $\mathrm{C{=}O}$ nên bị loại.`,
        r`Không có tín hiệu của liên kết $\mathrm{O{-}H}$ nên X không có nhóm $\mathrm{-OH}$. Acetic acid $\mathrm{CH_3COOH}$ có nhóm $\mathrm{-OH}$ (tín hiệu tù, rộng ở $2500 - 3300\ \mathrm{cm^{-1}}$) nên bị loại.`,
        r`Acetone $\mathrm{CH_3COCH_3}$ có nhóm $\mathrm{C{=}O}$ và không có nhóm $\mathrm{-OH}$. Vậy X có thể là acetone.`,
      ],
    },
    {
      q: r`Để sản xuất bơ thực vật, người ta hydrogen hóa hoàn toàn $88{,}4$ kg triolein $\mathrm{(C_{17}H_{33}COO)_3C_3H_5}$ (xúc tác Ni, $t^\circ$) thành tristearin. Khối lượng tristearin thu được là (cho nguyên tử khối: H = 1; C = 12; O = 16)`,
      options: [r`$89{,}0$ kg.`, r`$88{,}6$ kg.`, r`$89{,}6$ kg.`, r`$88{,}8$ kg.`],
      answer: 0,
      steps: [
        r`Mỗi gốc $\mathrm{C_{17}H_{33}COO-}$ có một liên kết đôi $\mathrm{C{=}C}$, nên một phân tử triolein cộng $3$ phân tử $\mathrm{H_2}$: $\mathrm{(C_{17}H_{33}COO)_3C_3H_5 + 3H_2 \xrightarrow{Ni,\,t^\circ} (C_{17}H_{35}COO)_3C_3H_5}$.`,
        r`$M_{\text{triolein}} = 3 \cdot 281 + 41 = 884$ g/mol nên $n_{\text{triolein}} = \dfrac{88{,}4}{884} = 0{,}1$ kmol.`,
        r`$n_{\text{tristearin}} = 0{,}1$ kmol; $M_{\text{tristearin}} = 884 + 3 \cdot 2 = 890$ g/mol.`,
        r`$m_{\text{tristearin}} = 0{,}1 \cdot 890 = 89{,}0$ kg.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Một nhóm học sinh điều chế xà phòng trong phòng thí nghiệm theo các bước sau. Bước 1: cho vào bát sứ khoảng $2$ gam dầu dừa và $5$ mL dung dịch $\mathrm{NaOH}$ $40\%$. Bước 2: đun sôi nhẹ hỗn hợp và khuấy liên tục bằng đũa thủy tinh khoảng $10$ phút, thỉnh thoảng thêm vài giọt nước cất để thể tích hỗn hợp không đổi. Bước 3: để nguội, thêm vào khoảng $10$ mL dung dịch $\mathrm{NaCl}$ bão hòa nóng, khuấy nhẹ rồi để yên.`,
      statements: [
        {
          text: r`Sau bước 3, có lớp chất rắn màu trắng nổi lên trên; đó là muối sodium của các acid béo (xà phòng).`,
          answer: true,
          explain: r`Ở bước 2, chất béo bị thủy phân trong kiềm tạo muối sodium của acid béo và glycerol. Sau khi thêm $\mathrm{NaCl}$ bão hòa, các muối này tách ra và nổi lên thành lớp rắn màu trắng.`,
        },
        {
          text: r`Thêm dung dịch $\mathrm{NaCl}$ bão hòa ở bước 3 để làm tăng tốc độ của phản ứng xà phòng hóa.`,
          answer: false,
          explain: r`Đến bước 3 phản ứng đã xong. $\mathrm{NaCl}$ bão hòa làm giảm độ tan của muối acid béo và làm tăng khối lượng riêng của dung dịch, nhờ đó xà phòng tách ra và nổi lên. $\mathrm{NaCl}$ không phải chất xúc tác.`,
        },
        {
          text: r`Nếu thay dầu dừa bằng dầu nhờn bôi trơn máy (thành phần chính là hydrocarbon) thì vẫn thu được xà phòng.`,
          answer: false,
          explain: r`Dầu nhờn bôi trơn máy là hỗn hợp hydrocarbon, không có nhóm chức ester nên không bị thủy phân bởi $\mathrm{NaOH}$. Chỉ chất béo (triester của glycerol với acid béo) mới cho phản ứng xà phòng hóa.`,
        },
        {
          text: r`Xà phòng hóa hoàn toàn $8{,}06$ gam tripalmitin $\mathrm{(C_{15}H_{31}COO)_3C_3H_5}$ bằng dung dịch $\mathrm{NaOH}$ thì thu được $0{,}92$ gam glycerol. (Cho nguyên tử khối: H = 1; C = 12; O = 16.)`,
          answer: true,
          steps: [
            r`Phương trình: $\mathrm{(C_{15}H_{31}COO)_3C_3H_5 + 3NaOH \xrightarrow{t^\circ} 3C_{15}H_{31}COONa + C_3H_5(OH)_3}$.`,
            r`$M_{\text{tripalmitin}} = 3 \cdot 255 + 41 = 806$ g/mol nên $n = \dfrac{8{,}06}{806} = 0{,}01$ mol.`,
            r`$n_{\text{glycerol}} = n_{\text{tripalmitin}} = 0{,}01$ mol; $M_{\mathrm{C_3H_5(OH)_3}} = 92$ g/mol.`,
            r`$m_{\text{glycerol}} = 0{,}01 \cdot 92 = 0{,}92$ gam. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Cho thế điện cực chuẩn của một số cặp oxi hóa – khử trong bảng. Từ các cặp này, người ta lắp các pin Galvani ở điều kiện chuẩn; mỗi pin gồm hai điện cực kim loại nhúng trong dung dịch muối của chính kim loại đó, nối với nhau bằng cầu muối. Cho nguyên tử khối: Ni = 59; Cu = 64.`,
      table: {
        head: [r`Cặp oxi hóa – khử`, r`$\mathrm{Fe^{2+}/Fe}$`, r`$\mathrm{Ni^{2+}/Ni}$`, r`$\mathrm{Cu^{2+}/Cu}$`, r`$\mathrm{Ag^+/Ag}$`],
        rows: [[r`$E^\circ$ (V)`, r`$-0{,}44$`, r`$-0{,}26$`, r`$+0{,}34$`, r`$+0{,}80$`]],
      },
      statements: [
        {
          text: r`Trong bốn kim loại trên, sắt có tính khử mạnh nhất; trong bốn ion kim loại, $\mathrm{Ag^+}$ có tính oxi hóa mạnh nhất.`,
          answer: true,
          explain: r`Thế điện cực chuẩn càng nhỏ thì dạng khử (kim loại) có tính khử càng mạnh; càng lớn thì dạng oxi hóa (ion) có tính oxi hóa càng mạnh. $\mathrm{Fe^{2+}/Fe}$ có $E^\circ$ nhỏ nhất, $\mathrm{Ag^+/Ag}$ có $E^\circ$ lớn nhất.`,
        },
        {
          text: r`Trong pin Ni – Cu, thanh nickel là cathode (cực dương).`,
          answer: false,
          explain: r`Cặp $\mathrm{Ni^{2+}/Ni}$ có $E^\circ$ nhỏ hơn cặp $\mathrm{Cu^{2+}/Cu}$, nên nickel là anode (cực âm), bị oxi hóa: $\mathrm{Ni \to Ni^{2+} + 2e}$. Thanh đồng mới là cathode.`,
        },
        {
          text: r`Trong các pin lắp được từ hai trong bốn cặp trên, pin Fe – Ag có sức điện động chuẩn lớn nhất và bằng $1{,}24$ V.`,
          answer: true,
          steps: [
            r`$E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$, nên pin có sức điện động lớn nhất khi ghép cặp có $E^\circ$ lớn nhất với cặp có $E^\circ$ nhỏ nhất.`,
            r`Đó là cặp $\mathrm{Ag^+/Ag}$ (cathode) và cặp $\mathrm{Fe^{2+}/Fe}$ (anode).`,
            r`$E^\circ_{\text{pin}} = 0{,}80 - (-0{,}44) = 1{,}24$ V. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Khi pin Ni – Cu hoạt động, nếu khối lượng điện cực nickel giảm $1{,}18$ gam thì khối lượng điện cực đồng tăng $0{,}64$ gam.`,
          answer: false,
          steps: [
            r`Phản ứng trong pin: $\mathrm{Ni + Cu^{2+} \to Ni^{2+} + Cu}$.`,
            r`$n_{\mathrm{Ni}}$ tan ra $= \dfrac{1{,}18}{59} = 0{,}02$ mol.`,
            r`Theo phương trình, $n_{\mathrm{Cu}}$ bám vào cathode $= 0{,}02$ mol, ứng với $0{,}02 \cdot 64 = 1{,}28$ gam.`,
            r`Điện cực đồng tăng $1{,}28$ gam, không phải $0{,}64$ gam.`,
          ],
        },
      ],
    },
    {
      q: r`Một học sinh làm ba thí nghiệm với amine. Thí nghiệm 1: nhúng hai mẩu giấy quỳ tím, một mẩu vào dung dịch methylamine, một mẩu vào ống nghiệm chứa aniline và nước. Thí nghiệm 2: nhỏ vài giọt nước bromine vào ống nghiệm chứa dung dịch aniline loãng. Thí nghiệm 3: cho vài giọt aniline vào ống nghiệm chứa nước, lắc đều, sau đó thêm dung dịch $\mathrm{HCl}$ dư và lắc tiếp.`,
      statements: [
        {
          text: r`Ở thí nghiệm 1, cả hai mẩu giấy quỳ tím đều chuyển sang màu xanh.`,
          answer: false,
          explain: r`Dung dịch methylamine có tính base đủ mạnh để làm quỳ tím hóa xanh. Aniline có tính base rất yếu (vòng benzene làm giảm mật độ electron trên nguyên tử nitrogen) nên không làm đổi màu quỳ tím.`,
        },
        {
          text: r`Ở thí nghiệm 2, xuất hiện kết tủa màu trắng.`,
          answer: true,
          explain: r`Nhóm $\mathrm{-NH_2}$ làm vòng benzene dễ thế: aniline phản ứng ngay với nước bromine tạo 2,4,6-tribromoaniline là chất kết tủa màu trắng: $\mathrm{C_6H_5NH_2 + 3Br_2 \to C_6H_2Br_3NH_2 + 3HBr}$.`,
        },
        {
          text: r`Ở thí nghiệm 3, lúc đầu hỗn hợp bị vẩn đục rồi tách lớp; sau khi thêm $\mathrm{HCl}$ dư và lắc thì thu được dung dịch trong suốt.`,
          answer: true,
          explain: r`Aniline rất ít tan trong nước nên hỗn hợp vẩn đục, để yên thì tách lớp. Với $\mathrm{HCl}$, aniline tạo muối phenylammonium chloride tan tốt trong nước: $\mathrm{C_6H_5NH_2 + HCl \to C_6H_5NH_3Cl}$.`,
        },
        {
          text: r`Cho $0{,}93$ gam aniline phản ứng hoàn toàn với nước bromine dư thì thu được $3{,}30$ gam kết tủa. (Cho nguyên tử khối: H = 1; C = 12; N = 14; Br = 80.)`,
          answer: true,
          steps: [
            r`$M_{\mathrm{C_6H_5NH_2}} = 93$ g/mol nên $n_{\text{aniline}} = \dfrac{0{,}93}{93} = 0{,}01$ mol.`,
            r`$\mathrm{C_6H_5NH_2 + 3Br_2 \to C_6H_2Br_3NH_2 + 3HBr}$ nên $n_{\mathrm{C_6H_2Br_3NH_2}} = 0{,}01$ mol.`,
            r`$M_{\mathrm{C_6H_2Br_3NH_2}} = 93 - 3 + 3 \cdot 80 = 330$ g/mol.`,
            r`$m_{\mathrm{C_6H_2Br_3NH_2}} = 0{,}01 \cdot 330 = 3{,}30$ gam. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Để nghiên cứu tốc độ phản ứng $\mathrm{CaCO_3 + 2HCl \to CaCl_2 + CO_2 + H_2O}$, một học sinh cho đá vôi dạng viên (lấy dư) vào bình chứa $50$ mL dung dịch $\mathrm{HCl}$ $0{,}2$ M ở $25\,^\circ\mathrm{C}$ rồi đo thể tích khí $\mathrm{CO_2}$ thoát ra theo thời gian (thí nghiệm 1, kết quả trong bảng và đường (1) trên đồ thị). Thí nghiệm 2 lặp lại y hệt, chỉ thay đá vôi dạng viên bằng cùng khối lượng đá vôi đã nghiền thành bột (đường (2)). Coi $\mathrm{CO_2}$ không tan trong nước; ở điều kiện thí nghiệm $1$ mol khí chiếm $24{,}79$ lít.`,
      figure: DO_THI_CO2,
      table: {
        head: [r`Thời gian (giây)`, r`$0$`, r`$30$`, r`$60$`, r`$90$`, r`$120$`, r`$150$`, r`$180$`],
        rows: [[r`$V_{\mathrm{CO_2}}$ (mL)`, r`$0$`, r`$56$`, r`$90$`, r`$110$`, r`$120$`, r`$124$`, r`$124$`]],
      },
      statements: [
        {
          text: r`Trong $60$ giây đầu của thí nghiệm 1, tốc độ trung bình của phản ứng tính theo thể tích $\mathrm{CO_2}$ thoát ra là $1{,}5$ mL/giây.`,
          answer: true,
          steps: [
            r`Tốc độ trung bình $=$ thể tích khí thoát ra chia cho khoảng thời gian tương ứng.`,
            r`Trong $60$ giây đầu, thể tích $\mathrm{CO_2}$ tăng từ $0$ lên $90$ mL.`,
            r`$\bar{v} = \dfrac{90 - 0}{60 - 0} = 1{,}5$ mL/giây. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Ở thí nghiệm 1, tốc độ phản ứng giảm dần theo thời gian vì nồng độ $\mathrm{HCl}$ giảm dần.`,
          answer: true,
          explain: r`Cứ mỗi $30$ giây, thể tích khí tăng thêm lần lượt $56$; $34$; $20$; $10$; $4$ mL, tức là ngày càng chậm. Lí do: $\mathrm{HCl}$ bị tiêu thụ dần, nồng độ giảm nên số va chạm hiệu quả giữa $\mathrm{H^+}$ và bề mặt đá vôi giảm.`,
        },
        {
          text: r`Từ giây thứ $150$ trở đi, thể tích khí không tăng nữa vì đá vôi đã tan hết.`,
          answer: false,
          explain: r`Đá vôi được lấy dư. Phản ứng dừng lại vì $\mathrm{HCl}$ đã phản ứng hết: $n_{\mathrm{HCl}} = 0{,}05 \cdot 0{,}2 = 0{,}01$ mol tạo $0{,}005$ mol $\mathrm{CO_2}$, ứng với $0{,}005 \cdot 24\,790 \approx 124$ mL, đúng bằng thể tích khí đo được.`,
        },
        {
          text: r`Thí nghiệm 2 xảy ra nhanh hơn thí nghiệm 1 và thu được tổng thể tích khí $\mathrm{CO_2}$ lớn hơn.`,
          answer: false,
          explain: r`Nghiền nhỏ làm tăng diện tích tiếp xúc nên phản ứng nhanh hơn: đường (2) dốc hơn. Nhưng lượng $\mathrm{HCl}$ (chất phản ứng hết) ở hai thí nghiệm như nhau, nên tổng thể tích $\mathrm{CO_2}$ bằng nhau, đều khoảng $124$ mL: hai đường cùng đi ngang ở một mức.`,
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Trộn $50$ mL dung dịch $\mathrm{H_2SO_4}$ $0{,}01$ M với $150$ mL dung dịch $\mathrm{NaOH}$ $0{,}02$ M, thu được $200$ mL dung dịch X. Ở $25\,^\circ\mathrm{C}$, pH của dung dịch X bằng bao nhiêu? (Coi $\mathrm{H_2SO_4}$ phân li hoàn toàn cả hai nấc.)`,
      answer: "12",
      steps: [
        r`$n_{\mathrm{H^+}} = 2 \cdot 0{,}05 \cdot 0{,}01 = 0{,}001$ mol (mỗi phân tử $\mathrm{H_2SO_4}$ cho $2$ ion $\mathrm{H^+}$).`,
        r`$n_{\mathrm{OH^-}} = 0{,}15 \cdot 0{,}02 = 0{,}003$ mol.`,
        r`$\mathrm{H^+ + OH^- \to H_2O}$ nên $\mathrm{OH^-}$ dư: $0{,}003 - 0{,}001 = 0{,}002$ mol.`,
        r`$[\mathrm{OH^-}] = \dfrac{0{,}002}{0{,}2} = 0{,}01$ M, suy ra $[\mathrm{H^+}] = \dfrac{10^{-14}}{10^{-2}} = 10^{-12}$ M.`,
        r`$\mathrm{pH} = 12$.`,
      ],
    },
    {
      q: r`Có bao nhiêu amine là đồng phân cấu tạo của nhau, cùng có công thức phân tử $\mathrm{C_4H_{11}N}$?`,
      answer: "8",
      steps: [
        r`Amine bậc một $\mathrm{C_4H_9NH_2}$: gốc $\mathrm{C_4H_9-}$ có $4$ dạng nên có $4$ chất: $\mathrm{CH_3CH_2CH_2CH_2NH_2}$, $\mathrm{CH_3CH_2CH(NH_2)CH_3}$, $\mathrm{(CH_3)_2CHCH_2NH_2}$, $\mathrm{(CH_3)_3CNH_2}$.`,
        r`Amine bậc hai (hai gốc có tổng $4$ carbon): $\mathrm{CH_3NHCH_2CH_2CH_3}$, $\mathrm{CH_3NHCH(CH_3)_2}$, $\mathrm{C_2H_5NHC_2H_5}$. Có $3$ chất.`,
        r`Amine bậc ba (ba gốc có tổng $4$ carbon): chỉ có $\mathrm{(CH_3)_2NC_2H_5}$. Có $1$ chất.`,
        r`Tổng cộng: $4 + 3 + 1 = 8$ amine.`,
      ],
    },
    {
      q: r`Trong công nghiệp, ethanol được sản xuất bằng phản ứng cộng nước vào ethylene: $\mathrm{CH_2{=}CH_2}(g) + \mathrm{H_2O}(g) \to \mathrm{CH_3CH_2OH}(g)$. Dựa vào năng lượng liên kết trong bảng, biến thiên enthalpy chuẩn $\Delta_r H^\circ_{298}$ của phản ứng trên bằng bao nhiêu kilôjun?`,
      table: {
        head: [r`Liên kết`, r`$\mathrm{C{-}H}$`, r`$\mathrm{C{-}C}$`, r`$\mathrm{C{=}C}$`, r`$\mathrm{C{-}O}$`, r`$\mathrm{O{-}H}$`],
        rows: [[r`$E_b$ (kJ/mol)`, r`$414$`, r`$347$`, r`$611$`, r`$360$`, r`$464$`]],
      },
      answer: "-46",
      steps: [
        r`$\Delta_r H^\circ_{298} = \sum E_b(\text{cd}) - \sum E_b(\text{sp})$: tổng năng lượng liên kết của chất đầu trừ tổng năng lượng liên kết của sản phẩm.`,
        r`Chất đầu: $\mathrm{CH_2{=}CH_2}$ có $1$ liên kết $\mathrm{C{=}C}$ và $4$ liên kết $\mathrm{C{-}H}$; $\mathrm{H_2O}$ có $2$ liên kết $\mathrm{O{-}H}$. Tổng: $611 + 4 \cdot 414 + 2 \cdot 464 = 3195$ kJ.`,
        r`Sản phẩm: $\mathrm{CH_3CH_2OH}$ có $5$ liên kết $\mathrm{C{-}H}$, $1$ liên kết $\mathrm{C{-}C}$, $1$ liên kết $\mathrm{C{-}O}$ và $1$ liên kết $\mathrm{O{-}H}$. Tổng: $5 \cdot 414 + 347 + 360 + 464 = 3241$ kJ.`,
        r`$\Delta_r H^\circ_{298} = 3195 - 3241 = -46$ kJ. Phản ứng tỏa nhiệt.`,
      ],
    },
    {
      q: r`Để mạ bạc một chiếc thìa bằng thép, người ta lắp bình điện phân như hình bên: chiếc thìa nối với cực âm, thanh bạc nối với cực dương của nguồn điện, dung dịch điện phân là $\mathrm{AgNO_3}$. Cho dòng điện không đổi $I = 1{,}5$ A chạy qua bình trong $64$ phút $20$ giây. Giả sử toàn bộ điện lượng dùng để khử $\mathrm{Ag^+}$ và bạc sinh ra bám hết lên thìa. Khối lượng bạc bám lên chiếc thìa là bao nhiêu gam? (Cho $F = 96\,500$ C/mol; nguyên tử khối: Ag = 108. Làm tròn kết quả đến hàng phần trăm.)`,
      figure: MA_BAC,
      answer: "6,48",
      steps: [
        r`Chiếc thìa nối với cực âm nên là cathode, tại đó xảy ra: $\mathrm{Ag^+ + 1e \to Ag}$.`,
        r`Thời gian: $t = 64 \cdot 60 + 20 = 3860$ giây.`,
        r`Số mol electron: $n_e = \dfrac{I t}{F} = \dfrac{1{,}5 \cdot 3860}{96\,500} = 0{,}06$ mol.`,
        r`$n_{\mathrm{Ag}} = n_e = 0{,}06$ mol.`,
        r`$m_{\mathrm{Ag}} = 0{,}06 \cdot 108 = 6{,}48$ gam.`,
      ],
    },
    {
      q: r`Một xưởng sản xuất ruột phích dùng phản ứng của glucose với thuốc thử Tollens để tráng bạc: cứ $1$ mol glucose phản ứng tạo ra $2$ mol $\mathrm{Ag}$. Để tráng một lô ruột phích cần $64{,}8$ gam bạc bám lên thủy tinh. Biết hiệu suất của cả quá trình tính theo glucose là $75\%$. Khối lượng glucose cần dùng là bao nhiêu gam? (Cho nguyên tử khối: H = 1; C = 12; O = 16; Ag = 108.)`,
      answer: "72",
      steps: [
        r`$n_{\mathrm{Ag}} = \dfrac{64{,}8}{108} = 0{,}6$ mol.`,
        r`Cứ $1$ mol glucose tạo $2$ mol $\mathrm{Ag}$, nên lượng glucose đã phản ứng là $\dfrac{0{,}6}{2} = 0{,}3$ mol.`,
        r`Hiệu suất $75\%$ nên lượng glucose cần lấy là $\dfrac{0{,}3}{0{,}75} = 0{,}4$ mol.`,
        r`$M_{\mathrm{C_6H_{12}O_6}} = 180$ g/mol nên $m_{\text{glucose}} = 0{,}4 \cdot 180 = 72$ gam.`,
      ],
    },
    {
      q: r`Nhúng một thanh sắt nặng $40{,}0$ gam vào $250$ mL dung dịch $\mathrm{CuSO_4}$ $0{,}8$ M. Sau một thời gian, lấy thanh sắt ra, rửa nhẹ, sấy khô rồi cân lại thì được $41{,}2$ gam. Giả sử toàn bộ đồng sinh ra bám lên thanh sắt và thể tích dung dịch không đổi. Nồng độ của $\mathrm{CuSO_4}$ trong dung dịch sau thí nghiệm là bao nhiêu mol/L? (Cho nguyên tử khối: Fe = 56; Cu = 64.)`,
      answer: "0,2",
      steps: [
        r`Phương trình: $\mathrm{Fe + CuSO_4 \to FeSO_4 + Cu}$.`,
        r`Cứ $1$ mol $\mathrm{Fe}$ phản ứng thì có $56$ gam sắt tan ra và $64$ gam đồng bám vào: khối lượng thanh tăng $64 - 56 = 8$ gam.`,
        r`Khối lượng thanh tăng thực tế: $41{,}2 - 40{,}0 = 1{,}2$ gam, nên $n_{\mathrm{CuSO_4}}$ đã phản ứng $= \dfrac{1{,}2}{8} = 0{,}15$ mol.`,
        r`$n_{\mathrm{CuSO_4}}$ ban đầu $= 0{,}25 \cdot 0{,}8 = 0{,}2$ mol, còn lại $0{,}2 - 0{,}15 = 0{,}05$ mol.`,
        r`Nồng độ $\mathrm{CuSO_4}$ còn lại: $\dfrac{0{,}05}{0{,}25} = 0{,}2$ mol/L.`,
      ],
    },
  ],
};

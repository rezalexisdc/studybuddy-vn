// Đề luyện thi tốt nghiệp THPT môn Hóa học, số 3. Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Quy ước môn Hóa học: xem NOTES.md cùng thư mục.
const r = String.raw;

const VO_TAU = `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M10 50 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke-width="1"/>
<path d="M40 20 H280 L250 130 H70 Z"/>
<rect x="130" y="130" width="60" height="14" fill="currentColor" fill-opacity="0.35"/>
<path d="M205 137 H230" stroke-width="1"/>
<g fill="currentColor" stroke="none">
<text x="160" y="85" text-anchor="middle">vỏ tàu bằng thép</text>
<text x="234" y="142" text-anchor="start">tấm kẽm</text>
<text x="14" y="165" text-anchor="start" font-size="12">nước biển</text>
</g></svg>`;

export default {
  part1: [
    {
      q: r`Phân tử nào sau đây có liên kết cộng hóa trị không phân cực?`,
      options: [r`$\mathrm{HCl}$`, r`$\mathrm{NH_3}$`, r`$\mathrm{Cl_2}$`, r`$\mathrm{H_2O}$`],
      answer: 2,
      explain: r`Trong $\mathrm{Cl_2}$, hai nguyên tử giống nhau nên có độ âm điện bằng nhau, cặp electron chung không lệch về phía nào: liên kết cộng hóa trị không phân cực. Ở $\mathrm{HCl}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$, cặp electron chung lệch về nguyên tử có độ âm điện lớn hơn.`,
    },
    {
      q: r`Cho propene $\mathrm{CH_2{=}CH{-}CH_3}$ tác dụng với $\mathrm{HBr}$. Sản phẩm chính của phản ứng là`,
      options: [r`2-bromopropane`, r`1-bromopropane`, r`1,2-dibromopropane`, r`bromoethane`],
      answer: 0,
      explain: r`Theo quy tắc Markovnikov, nguyên tử hydrogen của $\mathrm{HBr}$ ưu tiên cộng vào carbon của liên kết đôi có nhiều hydrogen hơn (nhóm $\mathrm{CH_2}$), còn bromine cộng vào carbon bên cạnh. Sản phẩm chính là $\mathrm{CH_3{-}CHBr{-}CH_3}$ (2-bromopropane); 1-bromopropane là sản phẩm phụ.`,
    },
    {
      q: r`Trong các chất sau, chất nào có nhiệt độ sôi cao nhất?`,
      options: [r`Propane ($\mathrm{C_3H_8}$)`, r`Acetaldehyde ($\mathrm{CH_3CHO}$)`, r`Ethanol ($\mathrm{C_2H_5OH}$)`, r`Acetic acid ($\mathrm{CH_3COOH}$)`],
      answer: 3,
      explain: r`Bốn chất có phân tử khối gần nhau. Acetic acid tạo liên kết hydrogen giữa các phân tử bền hơn ethanol nên sôi cao nhất (khoảng $118\,^\circ\mathrm{C}$). Propane và acetaldehyde không có liên kết hydrogen giữa các phân tử nên sôi thấp hơn nhiều.`,
    },
    {
      q: r`Trong phòng thí nghiệm, khí chlorine được điều chế theo phản ứng: $\mathrm{MnO_2 + 4HCl \xrightarrow{t^\circ} MnCl_2 + Cl_2 + 2H_2O}$. Phát biểu nào sau đây đúng?`,
      options: [
        r`$\mathrm{MnO_2}$ là chất khử.`,
        r`$\mathrm{HCl}$ là chất khử.`,
        r`Nguyên tử manganese nhường electron.`,
        r`Số oxi hóa của chlorine giảm sau phản ứng.`,
      ],
      answer: 1,
      steps: [
        r`Xác định số oxi hóa: $\mathrm{Mn}$ từ $+4$ (trong $\mathrm{MnO_2}$) xuống $+2$ (trong $\mathrm{MnCl_2}$); $\mathrm{Cl}$ từ $-1$ (trong $\mathrm{HCl}$) lên $0$ (trong $\mathrm{Cl_2}$).`,
        r`$\mathrm{Mn}$ nhận electron nên $\mathrm{MnO_2}$ là chất oxi hóa.`,
        r`$\mathrm{Cl^{-}}$ nhường electron, số oxi hóa tăng, nên $\mathrm{HCl}$ là chất khử.`,
      ],
    },
    {
      q: r`Benzyl acetate là ester có mùi thơm của hoa nhài. Công thức của benzyl acetate là`,
      options: [
        r`$\mathrm{CH_3COOCH_2C_6H_5}$`,
        r`$\mathrm{CH_3COOC_6H_5}$`,
        r`$\mathrm{C_6H_5COOCH_3}$`,
        r`$\mathrm{HCOOCH_2C_6H_5}$`,
      ],
      answer: 0,
      explain: r`Gốc benzyl là $\mathrm{C_6H_5CH_2{-}}$, gốc acetate là $\mathrm{CH_3COO{-}}$, nên benzyl acetate là $\mathrm{CH_3COOCH_2C_6H_5}$. $\mathrm{CH_3COOC_6H_5}$ là phenyl acetate, $\mathrm{C_6H_5COOCH_3}$ là methyl benzoate.`,
    },
    {
      q: r`Xà phòng hóa hoàn toàn tripalmitin bằng dung dịch $\mathrm{NaOH}$, thu được glycerol và muối có công thức là`,
      options: [
        r`$\mathrm{C_{17}H_{35}COONa}$`,
        r`$\mathrm{C_{17}H_{33}COONa}$`,
        r`$\mathrm{C_{15}H_{31}COONa}$`,
        r`$\mathrm{C_{15}H_{31}COOH}$`,
      ],
      answer: 2,
      explain: r`Tripalmitin là triester của glycerol với palmitic acid $\mathrm{C_{15}H_{31}COOH}$: $\mathrm{(C_{15}H_{31}COO)_3C_3H_5 + 3NaOH \to 3C_{15}H_{31}COONa + C_3H_5(OH)_3}$. Trong môi trường kiềm, sản phẩm là muối sodium palmitate chứ không phải acid tự do.`,
    },
    {
      q: r`Tinh bột gồm amylose và amylopectin. Trong phân tử amylopectin, các gốc $\alpha$-glucose nối với nhau bằng liên kết`,
      options: [
        r`chỉ $\alpha$-1,4-glycoside.`,
        r`$\alpha$-1,4-glycoside và $\alpha$-1,6-glycoside.`,
        r`chỉ $\beta$-1,4-glycoside.`,
        r`$\beta$-1,4-glycoside và $\beta$-1,6-glycoside.`,
      ],
      answer: 1,
      explain: r`Amylopectin có mạch phân nhánh: trong mỗi đoạn mạch, các gốc $\alpha$-glucose nối bằng liên kết $\alpha$-1,4-glycoside; ở chỗ phân nhánh là liên kết $\alpha$-1,6-glycoside. Amylose không phân nhánh, chỉ có $\alpha$-1,4-glycoside. Liên kết $\beta$-1,4-glycoside là của cellulose.`,
    },
    {
      q: r`Poly(methyl methacrylate) trong suốt, bền, được dùng làm thủy tinh hữu cơ. Polymer này được điều chế bằng phản ứng trùng hợp monomer nào sau đây?`,
      options: [
        r`$\mathrm{CH_2{=}CH{-}COOCH_3}$`,
        r`$\mathrm{CH_3COOCH{=}CH_2}$`,
        r`$\mathrm{CH_2{=}C(CH_3){-}COOH}$`,
        r`$\mathrm{CH_2{=}C(CH_3){-}COOCH_3}$`,
      ],
      answer: 3,
      explain: r`Methyl methacrylate là ester của methacrylic acid $\mathrm{CH_2{=}C(CH_3){-}COOH}$ với methanol, có công thức $\mathrm{CH_2{=}C(CH_3){-}COOCH_3}$. $\mathrm{CH_2{=}CH{-}COOCH_3}$ là methyl acrylate, $\mathrm{CH_3COOCH{=}CH_2}$ là vinyl acetate.`,
    },
    {
      q: r`Chất nào sau đây vừa được dùng làm bột nở trong chế biến thực phẩm, vừa được dùng làm thuốc giảm đau dạ dày do thừa acid?`,
      options: [r`$\mathrm{Na_2CO_3}$`, r`$\mathrm{NaHCO_3}$`, r`$\mathrm{NaCl}$`, r`$\mathrm{NaOH}$`],
      answer: 1,
      explain: r`$\mathrm{NaHCO_3}$ bị nhiệt phân tạo khí $\mathrm{CO_2}$ làm bánh nở xốp: $\mathrm{2NaHCO_3 \xrightarrow{t^\circ} Na_2CO_3 + CO_2 + H_2O}$. Nó cũng trung hòa bớt $\mathrm{HCl}$ trong dạ dày: $\mathrm{NaHCO_3 + HCl \to NaCl + CO_2 + H_2O}$. $\mathrm{NaOH}$ là base mạnh, ăn da nên không dùng được.`,
    },
    {
      q: r`Nhỏ dung dịch $\mathrm{Na_2SO_4}$ vào dung dịch chất nào sau đây thì thấy xuất hiện kết tủa trắng?`,
      options: [r`$\mathrm{KCl}$`, r`$\mathrm{MgCl_2}$`, r`$\mathrm{NaNO_3}$`, r`$\mathrm{BaCl_2}$`],
      answer: 3,
      explain: r`$\mathrm{Ba^{2+} + SO_4^{2-} \to BaSO_4}$ (kết tủa trắng, không tan trong acid). Trong nhóm IIA, độ tan của muối sulfate giảm dần từ $\mathrm{MgSO_4}$ (tan tốt) đến $\mathrm{BaSO_4}$ (không tan).`,
    },
    {
      q: r`Dãy nào sau đây xếp các chất theo chiều lực base tăng dần?`,
      options: [
        r`Aniline, ammonia, methylamine`,
        r`Ammonia, aniline, methylamine`,
        r`Methylamine, ammonia, aniline`,
        r`Aniline, methylamine, ammonia`,
      ],
      answer: 0,
      explain: r`Gốc methyl đẩy electron làm tăng mật độ electron trên nguyên tử nitrogen, nên methylamine có lực base mạnh hơn ammonia. Gốc phenyl hút electron nên aniline có lực base yếu hơn ammonia (dung dịch aniline không làm đổi màu quỳ tím).`,
    },
    {
      q: r`Trong hợp chất nào sau đây, chromium có số oxi hóa $+6$?`,
      options: [r`$\mathrm{Cr_2O_3}$`, r`$\mathrm{CrCl_2}$`, r`$\mathrm{K_2Cr_2O_7}$`, r`$\mathrm{Cr(OH)_3}$`],
      answer: 2,
      steps: [
        r`Trong $\mathrm{K_2Cr_2O_7}$: $\mathrm{K}$ có số oxi hóa $+1$, $\mathrm{O}$ có số oxi hóa $-2$. Gọi số oxi hóa của $\mathrm{Cr}$ là $x$.`,
        r`$2 \cdot (+1) + 2x + 7 \cdot (-2) = 0$, suy ra $x = +6$.`,
        r`Trong $\mathrm{Cr_2O_3}$ và $\mathrm{Cr(OH)_3}$, chromium có số oxi hóa $+3$; trong $\mathrm{CrCl_2}$ là $+2$.`,
      ],
    },
    {
      q: r`Trong công nghiệp, nhôm được sản xuất bằng cách điện phân nóng chảy $\mathrm{Al_2O_3}$ (hòa tan trong cryolite) với các điện cực than chì. Quá trình xảy ra ở cathode là`,
      options: [
        r`$\mathrm{2O^{2-} \to O_2 + 4e}$`,
        r`$\mathrm{Al \to Al^{3+} + 3e}$`,
        r`$\mathrm{2H_2O + 2e \to H_2 + 2OH^-}$`,
        r`$\mathrm{Al^{3+} + 3e \to Al}$`,
      ],
      answer: 3,
      explain: r`Cathode là cực âm, hút ion dương $\mathrm{Al^{3+}}$ và ở đó xảy ra quá trình khử: $\mathrm{Al^{3+} + 3e \to Al}$. Ion $\mathrm{O^{2-}}$ bị oxi hóa ở anode. Chất điện phân ở trạng thái nóng chảy, không có nước.`,
    },
    {
      q: r`Nhỏ từ từ đến dư dung dịch $\mathrm{NH_3}$ vào ống nghiệm chứa dung dịch $\mathrm{CuSO_4}$. Hiện tượng quan sát được là`,
      options: [
        r`có kết tủa màu xanh, kết tủa không tan khi $\mathrm{NH_3}$ dư.`,
        r`có kết tủa màu xanh, sau đó kết tủa tan tạo dung dịch màu xanh lam đậm.`,
        r`có kết tủa màu trắng, sau đó kết tủa tan tạo dung dịch không màu.`,
        r`dung dịch mất màu xanh và không có kết tủa.`,
      ],
      answer: 1,
      explain: r`Lúc đầu $\mathrm{NH_3}$ tạo môi trường base, sinh ra kết tủa $\mathrm{Cu(OH)_2}$ màu xanh. Khi $\mathrm{NH_3}$ dư, các phân tử $\mathrm{NH_3}$ đóng vai trò phối tử, tạo phức chất tan của $\mathrm{Cu^{2+}}$ với $\mathrm{NH_3}$ có màu xanh lam đậm, nên kết tủa tan.`,
    },
    {
      q: r`Thủy phân không hoàn toàn tetrapeptide mạch hở Gly-Ala-Val-Gly thu được tối đa bao nhiêu dipeptide khác nhau?`,
      options: [r`$3$`, r`$2$`, r`$4$`, r`$1$`],
      answer: 0,
      steps: [
        r`Dipeptide tạo ra khi giữ lại hai gốc amino acid đứng liền nhau trong mạch.`,
        r`Các cặp liền nhau: Gly-Ala, Ala-Val, Val-Gly.`,
        r`Ba dipeptide này khác nhau từng đôi (Gly-Ala và Val-Gly có thành phần khác nhau).`,
        r`Vậy thu được tối đa $3$ dipeptide.`,
      ],
    },
    {
      q: r`Cho thế điện cực chuẩn của một số cặp oxi hóa – khử trong bảng. Pin Galvani tạo bởi hai cặp nào sau đây có sức điện động chuẩn bằng $0{,}78$ V?`,
      table: {
        head: [r`Cặp oxi hóa – khử`, r`$\mathrm{Mg^{2+}/Mg}$`, r`$\mathrm{Fe^{2+}/Fe}$`, r`$\mathrm{Cu^{2+}/Cu}$`, r`$\mathrm{Ag^+/Ag}$`],
        rows: [[r`$E^\circ$ (V)`, r`$-2{,}36$`, r`$-0{,}44$`, r`$+0{,}34$`, r`$+0{,}80$`]],
      },
      options: [
        r`$\mathrm{Mg^{2+}/Mg}$ và $\mathrm{Fe^{2+}/Fe}$`,
        r`$\mathrm{Cu^{2+}/Cu}$ và $\mathrm{Ag^+/Ag}$`,
        r`$\mathrm{Fe^{2+}/Fe}$ và $\mathrm{Cu^{2+}/Cu}$`,
        r`$\mathrm{Fe^{2+}/Fe}$ và $\mathrm{Ag^+/Ag}$`,
      ],
      answer: 2,
      steps: [
        r`$E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$, tức là lấy thế lớn trừ thế nhỏ.`,
        r`Mg – Fe: $-0{,}44 - (-2{,}36) = 1{,}92$ V. Cu – Ag: $0{,}80 - 0{,}34 = 0{,}46$ V.`,
        r`Fe – Cu: $0{,}34 - (-0{,}44) = 0{,}78$ V. Fe – Ag: $0{,}80 - (-0{,}44) = 1{,}24$ V.`,
        r`Vậy pin Fe – Cu có sức điện động chuẩn $0{,}78$ V.`,
      ],
    },
    {
      q: r`Đồng thau là hợp kim của đồng với kẽm. Ngâm $10{,}0$ gam một mẫu đồng thau trong dung dịch $\mathrm{HCl}$ dư đến khi phản ứng kết thúc, thu được $1{,}2395$ lít khí $\mathrm{H_2}$ (ở điều kiện chuẩn, $1$ mol khí chiếm $24{,}79$ lít). Phần trăm khối lượng của đồng trong mẫu đồng thau là (Cho nguyên tử khối: Zn = 65.)`,
      options: [r`$32{,}5\%$`, r`$67{,}5\%$`, r`$35{,}0\%$`, r`$65{,}0\%$`],
      answer: 1,
      steps: [
        r`Đồng đứng sau hydrogen trong dãy điện hóa nên không phản ứng với dung dịch $\mathrm{HCl}$. Chỉ có kẽm phản ứng: $\mathrm{Zn + 2HCl \to ZnCl_2 + H_2}$.`,
        r`$n_{\mathrm{H_2}} = \dfrac{1{,}2395}{24{,}79} = 0{,}05$ mol nên $n_{\mathrm{Zn}} = 0{,}05$ mol.`,
        r`$m_{\mathrm{Zn}} = 0{,}05 \cdot 65 = 3{,}25$ gam, suy ra $m_{\mathrm{Cu}} = 10{,}0 - 3{,}25 = 6{,}75$ gam.`,
        r`$\%m_{\mathrm{Cu}} = \dfrac{6{,}75}{10{,}0} \cdot 100\% = 67{,}5\%$.`,
      ],
    },
    {
      q: r`Một mẫu poly(vinyl chloride) (PVC) dùng làm ống nước có phân tử khối trung bình là $250\,000$. Số mắt xích trung bình trong một phân tử PVC của mẫu này là (Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5.)`,
      options: [r`$2500$`, r`$3876$`, r`$8929$`, r`$4000$`],
      answer: 3,
      steps: [
        r`Mắt xích của PVC là $\mathrm{-CH_2{-}CHCl-}$, tức $\mathrm{C_2H_3Cl}$.`,
        r`Khối lượng một mắt xích: $2 \cdot 12 + 3 \cdot 1 + 35{,}5 = 62{,}5$.`,
        r`Số mắt xích: $n = \dfrac{250\,000}{62{,}5} = 4000$.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Ba ống nghiệm X, Y, Z, mỗi ống chứa dung dịch của một trong ba chất: glucose, saccharose, hồ tinh bột (không theo thứ tự). Một học sinh lấy mẫu thử từ mỗi ống và làm ba thí nghiệm, kết quả ghi trong bảng. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      table: {
        head: [r`Thí nghiệm`, r`X`, r`Y`, r`Z`],
        rows: [
          [r`Thêm vài giọt dung dịch iodine`, r`không đổi màu`, r`màu xanh tím`, r`không đổi màu`],
          [r`Thêm $\mathrm{Cu(OH)_2}$ trong môi trường kiềm, lắc nhẹ ở nhiệt độ thường`, r`$\mathrm{Cu(OH)_2}$ tan, dung dịch xanh lam`, r`$\mathrm{Cu(OH)_2}$ không tan`, r`$\mathrm{Cu(OH)_2}$ tan, dung dịch xanh lam`],
          [r`Thêm thuốc thử Tollens, ngâm trong nước nóng`, r`có lớp bạc sáng`, r`không hiện tượng`, r`không hiện tượng`],
        ],
      },
      statements: [
        {
          text: r`Ống X chứa glucose, ống Y chứa hồ tinh bột, ống Z chứa saccharose.`,
          answer: true,
          explain: r`Chỉ hồ tinh bột tạo màu xanh tím với iodine nên Y là hồ tinh bột. Trong hai chất còn lại, chỉ glucose có phản ứng tráng bạc nên X là glucose. Z là saccharose.`,
        },
        {
          text: r`Thí nghiệm với $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường chứng tỏ phân tử glucose có nhóm chức aldehyde.`,
          answer: false,
          explain: r`Hòa tan $\mathrm{Cu(OH)_2}$ ở nhiệt độ thường tạo dung dịch xanh lam là tính chất của hợp chất có nhiều nhóm $\mathrm{-OH}$ liền kề. Saccharose không có nhóm aldehyde vẫn cho hiện tượng này. Nhóm aldehyde được chứng minh bằng phản ứng với thuốc thử Tollens.`,
        },
        {
          text: r`Đun nóng dung dịch trong ống Z với vài giọt $\mathrm{H_2SO_4}$ loãng, sau đó trung hòa acid rồi cho tác dụng với thuốc thử Tollens thì thấy có lớp bạc sáng.`,
          answer: true,
          explain: r`Trong môi trường acid, saccharose bị thủy phân thành glucose và fructose. Hai chất này đều có phản ứng tráng bạc (trong môi trường kiềm của thuốc thử Tollens, fructose chuyển hóa thành dạng có nhóm $\mathrm{-CHO}$).`,
        },
        {
          text: r`Thủy phân hoàn toàn $34{,}2$ gam chất tan trong ống Z thu được $36{,}0$ gam glucose.`,
          answer: false,
          steps: [
            r`Z là saccharose: $\mathrm{C_{12}H_{22}O_{11} + H_2O \to C_6H_{12}O_6\,(glucose) + C_6H_{12}O_6\,(fructose)}$.`,
            r`$n_{\text{saccharose}} = \dfrac{34{,}2}{342} = 0{,}1$ mol.`,
            r`$n_{\text{glucose}} = 0{,}1$ mol nên $m_{\text{glucose}} = 0{,}1 \cdot 180 = 18{,}0$ gam.`,
            r`$36{,}0$ gam là tổng khối lượng glucose và fructose. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Vỏ tàu biển làm bằng thép (hợp kim của sắt với carbon) ngâm trong nước biển bị ăn mòn điện hóa. Để bảo vệ, người ta gắn các tấm kẽm vào phần vỏ tàu chìm dưới nước như hình bên và thay tấm kẽm theo định kì. Cho thế điện cực chuẩn: $E^\circ_{\mathrm{Zn^{2+}/Zn}} = -0{,}76$ V; $E^\circ_{\mathrm{Fe^{2+}/Fe}} = -0{,}44$ V; $E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34$ V. Nguyên tử khối: Zn = 65.`,
      figure: VO_TAU,
      statements: [
        {
          text: r`Khi vỏ tàu chưa gắn kẽm bị ăn mòn điện hóa, sắt đóng vai trò anode và bị oxi hóa: $\mathrm{Fe \to Fe^{2+} + 2e}$.`,
          answer: true,
          explain: r`Trong thép, sắt có tính khử mạnh hơn carbon nên sắt là anode (cực âm) và bị oxi hóa; carbon là cathode, ở đó oxygen hòa tan trong nước biển bị khử.`,
        },
        {
          text: r`Khi gắn tấm kẽm vào vỏ tàu, kẽm đóng vai trò cathode nên vỏ tàu được bảo vệ.`,
          answer: false,
          explain: r`$E^\circ_{\mathrm{Zn^{2+}/Zn}} < E^\circ_{\mathrm{Fe^{2+}/Fe}}$ nên kẽm có tính khử mạnh hơn sắt. Kẽm là anode và bị ăn mòn thay cho sắt (kim loại hi sinh); vỏ tàu thép trở thành cathode nên được bảo vệ.`,
        },
        {
          text: r`Nếu thay các tấm kẽm bằng các tấm đồng thì vỏ tàu vẫn được bảo vệ theo cách tương tự.`,
          answer: false,
          explain: r`$E^\circ_{\mathrm{Cu^{2+}/Cu}} > E^\circ_{\mathrm{Fe^{2+}/Fe}}$ nên đồng có tính khử yếu hơn sắt. Khi đó sắt là anode và bị ăn mòn còn nhanh hơn. Kim loại hi sinh phải có tính khử mạnh hơn sắt.`,
        },
        {
          text: r`Một tấm kẽm nặng $6{,}5$ kg được thay khi đã bị ăn mòn $80\%$ khối lượng. Tính đến lúc đó, tấm kẽm đã nhường $160$ mol electron.`,
          answer: true,
          steps: [
            r`Khối lượng kẽm đã bị ăn mòn: $6500 \cdot 0{,}8 = 5200$ gam.`,
            r`$n_{\mathrm{Zn}} = \dfrac{5200}{65} = 80$ mol.`,
            r`$\mathrm{Zn \to Zn^{2+} + 2e}$ nên $n_e = 2 \cdot 80 = 160$ mol. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Kết quả phân tích một mẫu nước giếng cho thấy trong $1$ lít nước có các ion với lượng như trong bảng (bỏ qua các ion khác). Cho nguyên tử khối: C = 12; O = 16; Na = 23. Coi các muối carbonate của calcium và magnesium kết tủa hoàn toàn.`,
      table: {
        head: [r`Ion`, r`$\mathrm{Ca^{2+}}$`, r`$\mathrm{Mg^{2+}}$`, r`$\mathrm{HCO_3^-}$`, r`$\mathrm{Cl^-}$`, r`$\mathrm{SO_4^{2-}}$`],
        rows: [[r`Lượng (mmol trong $1$ lít)`, r`$2{,}0$`, r`$1{,}0$`, r`$4{,}0$`, r`$1{,}0$`, r`$0{,}5$`]],
      },
      statements: [
        {
          text: r`Mẫu nước này chỉ có tính cứng tạm thời.`,
          answer: false,
          explain: r`Mẫu nước chứa $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$ cùng với cả $\mathrm{HCO_3^-}$ (gây tính cứng tạm thời) và $\mathrm{Cl^-}$, $\mathrm{SO_4^{2-}}$ (gây tính cứng vĩnh cửu). Đây là nước có tính cứng toàn phần.`,
        },
        {
          text: r`Lớp cặn bám ở đáy ấm sau nhiều lần đun sôi loại nước này có thể được làm sạch bằng giấm ăn.`,
          answer: true,
          explain: r`Cặn chủ yếu là $\mathrm{CaCO_3}$ và $\mathrm{MgCO_3}$, sinh ra khi muối hydrogencarbonate bị nhiệt phân. Acetic acid trong giấm ăn hòa tan muối carbonate: $\mathrm{CaCO_3 + 2CH_3COOH \to (CH_3COO)_2Ca + CO_2 + H_2O}$.`,
        },
        {
          text: r`Đun sôi kĩ $1$ lít mẫu nước rồi lọc bỏ kết tủa thì nước thu được không còn ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$.`,
          answer: false,
          steps: [
            r`Khi đun sôi: $\mathrm{2HCO_3^- \xrightarrow{t^\circ} CO_3^{2-} + CO_2 + H_2O}$, nên $4{,}0$ mmol $\mathrm{HCO_3^-}$ tạo $2{,}0$ mmol $\mathrm{CO_3^{2-}}$.`,
            r`$2{,}0$ mmol $\mathrm{CO_3^{2-}}$ chỉ kết tủa được $2{,}0$ mmol ion $\mathrm{Ca^{2+}}$, $\mathrm{Mg^{2+}}$.`,
            r`Tổng lượng hai cation là $2{,}0 + 1{,}0 = 3{,}0$ mmol, nên còn $1{,}0$ mmol ở lại trong nước (ứng với $\mathrm{Cl^-}$ và $\mathrm{SO_4^{2-}}$).`,
            r`Đun sôi chỉ làm mất tính cứng tạm thời. Phát biểu sai.`,
          ],
        },
        {
          text: r`Để kết tủa hết ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$ trong $1\ \mathrm{m^3}$ nước này cần dùng ít nhất $318$ gam $\mathrm{Na_2CO_3}$.`,
          answer: true,
          steps: [
            r`Trong $1\ \mathrm{m^3} = 1000$ lít nước có $1000 \cdot 3{,}0 = 3000$ mmol $= 3{,}0$ mol ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$.`,
            r`$\mathrm{M^{2+} + CO_3^{2-} \to MCO_3}$ nên cần $3{,}0$ mol $\mathrm{Na_2CO_3}$.`,
            r`$m_{\mathrm{Na_2CO_3}} = 3{,}0 \cdot 106 = 318$ gam. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Hợp chất hữu cơ X (chứa C, H, O) có phần trăm khối lượng các nguyên tố: $62{,}07\%$ C; $10{,}34\%$ H; còn lại là O. Trên phổ khối lượng của X, peak ion phân tử có giá trị $m/z = 116$. Phổ hồng ngoại của X có peak hấp thụ mạnh ở $1740\ \mathrm{cm^{-1}}$ và ở $1240\ \mathrm{cm^{-1}}$, không có tín hiệu đặc trưng của liên kết $\mathrm{O{-}H}$. Số sóng hấp thụ đặc trưng của một số liên kết cho trong bảng. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      table: {
        head: [r`Liên kết`, r`Loại hợp chất`, r`Số sóng ($\mathrm{cm^{-1}}$)`],
        rows: [
          [r`$\mathrm{O{-}H}$`, r`alcohol`, r`3600 – 3300`],
          [r`$\mathrm{O{-}H}$`, r`carboxylic acid`, r`3300 – 2500 (vân rộng)`],
          [r`$\mathrm{C{=}O}$`, r`aldehyde, ketone, carboxylic acid, ester`, r`1750 – 1670`],
          [r`$\mathrm{C{-}O}$`, r`ester`, r`1300 – 1000`],
        ],
      },
      statements: [
        {
          text: r`Công thức đơn giản nhất của X là $\mathrm{C_3H_6O}$.`,
          answer: true,
          steps: [
            r`$\%\mathrm{O} = 100\% - 62{,}07\% - 10{,}34\% = 27{,}59\%$.`,
            r`Tỉ lệ số nguyên tử $\mathrm{C : H : O} = \dfrac{62{,}07}{12} : \dfrac{10{,}34}{1} : \dfrac{27{,}59}{16} \approx 5{,}17 : 10{,}34 : 1{,}72$.`,
            r`Chia cho số nhỏ nhất ($1{,}72$): $\mathrm{C : H : O} \approx 3 : 6 : 1$.`,
            r`Công thức đơn giản nhất là $\mathrm{C_3H_6O}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Công thức phân tử của X là $\mathrm{C_6H_{12}O_2}$.`,
          answer: true,
          steps: [
            r`Peak ion phân tử có $m/z = 116$ nên phân tử khối của X là $116$.`,
            r`Công thức phân tử có dạng $\mathrm{(C_3H_6O)}_n$ với $58n = 116$, suy ra $n = 2$.`,
            r`Vậy X là $\mathrm{C_6H_{12}O_2}$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Dựa vào phổ hồng ngoại, X là một carboxylic acid.`,
          answer: false,
          explain: r`Carboxylic acid phải có vân hấp thụ rộng của liên kết $\mathrm{O{-}H}$ ở vùng $3300$ – $2500\ \mathrm{cm^{-1}}$, nhưng phổ của X không có. Peak ở $1740\ \mathrm{cm^{-1}}$ (liên kết $\mathrm{C{=}O}$) cùng peak ở $1240\ \mathrm{cm^{-1}}$ (liên kết $\mathrm{C{-}O}$) cho thấy X là ester.`,
        },
        {
          text: r`Để xà phòng hóa hoàn toàn $11{,}6$ gam X cần vừa đủ $200$ mL dung dịch $\mathrm{NaOH}$ $1$ M.`,
          answer: false,
          steps: [
            r`X là ester có $2$ nguyên tử oxygen nên là ester đơn chức: phản ứng với $\mathrm{NaOH}$ theo tỉ lệ mol $1 : 1$.`,
            r`$n_X = \dfrac{11{,}6}{116} = 0{,}1$ mol nên $n_{\mathrm{NaOH}} = 0{,}1$ mol.`,
            r`$V = \dfrac{0{,}1}{1} = 0{,}1$ lít $= 100$ mL, không phải $200$ mL. Phát biểu sai.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho các chất: phenol, ethanol, methyl acetate, glycine, aniline, saccharose, Gly-Ala, tristearin. Có bao nhiêu chất trong dãy tác dụng được với dung dịch $\mathrm{NaOH}$ (đun nóng nếu cần)?`,
      answer: "5",
      steps: [
        r`Phenol có tính acid yếu: $\mathrm{C_6H_5OH + NaOH \to C_6H_5ONa + H_2O}$. Glycine có nhóm $\mathrm{-COOH}$ nên cũng tác dụng với $\mathrm{NaOH}$.`,
        r`Methyl acetate (ester) và tristearin (chất béo) bị thủy phân trong dung dịch $\mathrm{NaOH}$ khi đun nóng.`,
        r`Gly-Ala (dipeptide) bị thủy phân trong dung dịch $\mathrm{NaOH}$ đun nóng, tạo muối của glycine và alanine.`,
        r`Ethanol, aniline (có tính base) và saccharose không tác dụng với dung dịch $\mathrm{NaOH}$.`,
        r`Vậy có $5$ chất: phenol, methyl acetate, glycine, Gly-Ala, tristearin.`,
      ],
    },
    {
      q: r`Cho $14{,}7$ gam glutamic acid $\mathrm{HOOC{-}CH_2{-}CH_2{-}CH(NH_2){-}COOH}$ vào $200$ mL dung dịch $\mathrm{HCl}$ $1$ M, thu được dung dịch X. Thêm dung dịch $\mathrm{NaOH}$ vừa đủ để phản ứng hết với các chất trong X, rồi cô cạn dung dịch thì thu được bao nhiêu gam muối khan? (Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16; Na = 23; Cl = 35,5. Làm tròn kết quả đến hàng phần mười.)`,
      answer: "30,8",
      steps: [
        r`$M_{\text{glutamic acid}} = 147$ nên $n = \dfrac{14{,}7}{147} = 0{,}1$ mol; $n_{\mathrm{HCl}} = 0{,}2$ mol.`,
        r`Coi như $\mathrm{NaOH}$ phản ứng riêng với $\mathrm{HCl}$ và với glutamic acid ban đầu. Muối khan sau cùng gồm $\mathrm{NaCl}$ và $\mathrm{NaOOC{-}CH_2{-}CH_2{-}CH(NH_2){-}COONa}$.`,
        r`$n_{\mathrm{NaCl}} = n_{\mathrm{HCl}} = 0{,}2$ mol nên $m_{\mathrm{NaCl}} = 0{,}2 \cdot 58{,}5 = 11{,}7$ gam.`,
        r`Muối của glutamic acid: thay $2$ H bằng $2$ Na nên $M = 147 + 2 \cdot 22 = 191$; $m = 0{,}1 \cdot 191 = 19{,}1$ gam.`,
        r`Tổng khối lượng muối khan: $11{,}7 + 19{,}1 = 30{,}8$ gam.`,
      ],
    },
    {
      q: r`Cellulose trinitrate dùng làm thuốc súng không khói, được điều chế từ cellulose và nitric acid đặc (xúc tác $\mathrm{H_2SO_4}$ đặc): $\mathrm{[C_6H_7O_2(OH)_3]}_n + 3n\mathrm{HNO_3} \to \mathrm{[C_6H_7O_2(ONO_2)_3]}_n + 3n\mathrm{H_2O}$. Từ $32{,}4$ kg cellulose, với hiệu suất phản ứng $85\%$, thu được bao nhiêu kilôgam cellulose trinitrate? (Cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16. Làm tròn kết quả đến hàng phần mười.)`,
      answer: "50,5",
      steps: [
        r`Khối lượng một mắt xích cellulose $\mathrm{C_6H_{10}O_5}$: $162$. Một mắt xích cellulose trinitrate $\mathrm{C_6H_7O_2(ONO_2)_3}$: $162 + 3 \cdot 45 = 297$.`,
        r`Số mol mắt xích cellulose: $\dfrac{32{,}4}{162} = 0{,}2$ kmol.`,
        r`Với hiệu suất $85\%$, số mol mắt xích sản phẩm: $0{,}2 \cdot 0{,}85 = 0{,}17$ kmol.`,
        r`$m = 0{,}17 \cdot 297 = 50{,}49$ kg, làm tròn thành $50{,}5$ kg.`,
      ],
    },
    {
      q: r`Cho $0{,}40$ mol $\mathrm{SO_2}$ và $0{,}30$ mol $\mathrm{O_2}$ vào bình kín dung tích $2$ lít (có chất xúc tác) rồi giữ ở nhiệt độ không đổi. Khi phản ứng $\mathrm{2SO_2}(g) + \mathrm{O_2}(g) \rightleftharpoons \mathrm{2SO_3}(g)$ đạt trạng thái cân bằng, trong bình có $0{,}24$ mol $\mathrm{SO_3}$. Hằng số cân bằng $K_C$ của phản ứng ở nhiệt độ này bằng bao nhiêu?`,
      answer: "25",
      steps: [
        r`Tạo $0{,}24$ mol $\mathrm{SO_3}$ thì đã phản ứng $0{,}24$ mol $\mathrm{SO_2}$ và $0{,}12$ mol $\mathrm{O_2}$.`,
        r`Lúc cân bằng: $n_{\mathrm{SO_2}} = 0{,}40 - 0{,}24 = 0{,}16$ mol; $n_{\mathrm{O_2}} = 0{,}30 - 0{,}12 = 0{,}18$ mol.`,
        r`Chia cho thể tích $2$ lít: $[\mathrm{SO_2}] = 0{,}08$ M; $[\mathrm{O_2}] = 0{,}09$ M; $[\mathrm{SO_3}] = 0{,}12$ M.`,
        r`$K_C = \dfrac{[\mathrm{SO_3}]^2}{[\mathrm{SO_2}]^2 \cdot [\mathrm{O_2}]} = \dfrac{0{,}12^2}{0{,}08^2 \cdot 0{,}09}$.`,
        r`$K_C = \dfrac{0{,}0144}{0{,}000576} = 25$.`,
      ],
    },
    {
      q: r`Để xác định hàm lượng acetic acid trong một loại giấm ăn, một học sinh lấy $10{,}00$ mL giấm, pha loãng bằng nước cất thành $100{,}0$ mL dung dịch Y. Lấy $10{,}00$ mL dung dịch Y vào bình tam giác, thêm vài giọt phenolphthalein rồi chuẩn độ bằng dung dịch $\mathrm{NaOH}$ $0{,}050$ M đến khi dung dịch có màu hồng nhạt bền. Thể tích dung dịch $\mathrm{NaOH}$ đã dùng trong ba lần chuẩn độ ghi trong bảng. Coi acid trong giấm chỉ là acetic acid. Trong $1$ lít giấm ăn này có bao nhiêu gam acetic acid? (Cho nguyên tử khối: H = 1; C = 12; O = 16. Làm tròn kết quả đến hàng phần mười.)`,
      table: {
        head: [r`Lần chuẩn độ`, r`1`, r`2`, r`3`],
        rows: [[r`Thể tích dung dịch $\mathrm{NaOH}$ (mL)`, r`$16{,}40$`, r`$16{,}35$`, r`$16{,}45$`]],
      },
      answer: "49,2",
      steps: [
        r`Thể tích $\mathrm{NaOH}$ trung bình: $\dfrac{16{,}40 + 16{,}35 + 16{,}45}{3} = 16{,}40$ mL.`,
        r`$\mathrm{CH_3COOH + NaOH \to CH_3COONa + H_2O}$ nên trong $10{,}00$ mL dung dịch Y: $n_{\mathrm{CH_3COOH}} = 0{,}050 \cdot 0{,}01640 = 8{,}2 \cdot 10^{-4}$ mol.`,
        r`Trong $100{,}0$ mL dung dịch Y (tức trong $10{,}00$ mL giấm): $n = 8{,}2 \cdot 10^{-3}$ mol.`,
        r`Trong $1$ lít giấm: $n = 8{,}2 \cdot 10^{-3} \cdot 100 = 0{,}82$ mol.`,
        r`$m = 0{,}82 \cdot 60 = 49{,}2$ gam.`,
      ],
    },
    {
      q: r`Trong lò cao, sắt được tạo ra theo phản ứng tổng quát $\mathrm{Fe_2O_3 + 3CO \xrightarrow{t^\circ} 2Fe + 3CO_2}$. Một nhà máy dùng $12$ tấn quặng hematite chứa $80\%$ $\mathrm{Fe_2O_3}$ về khối lượng (tạp chất không chứa sắt) để luyện gang. Biết hiệu suất của cả quá trình là $92\%$ và gang thu được chứa $96\%$ sắt về khối lượng. Khối lượng gang thu được là bao nhiêu tấn? (Cho nguyên tử khối: O = 16; Fe = 56. Làm tròn kết quả đến hàng phần trăm.)`,
      answer: "6,44",
      steps: [
        r`$m_{\mathrm{Fe_2O_3}} = 12 \cdot 0{,}80 = 9{,}6$ tấn.`,
        r`Trong $160$ tấn $\mathrm{Fe_2O_3}$ có $112$ tấn $\mathrm{Fe}$, nên lượng sắt theo lí thuyết: $9{,}6 \cdot \dfrac{112}{160} = 6{,}72$ tấn.`,
        r`Với hiệu suất $92\%$: $m_{\mathrm{Fe}} = 6{,}72 \cdot 0{,}92 = 6{,}1824$ tấn.`,
        r`Sắt chiếm $96\%$ khối lượng gang: $m_{\text{gang}} = \dfrac{6{,}1824}{0{,}96} = 6{,}44$ tấn.`,
      ],
    },
  ],
};

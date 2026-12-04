// Đề thi thử tốt nghiệp THPT môn Hóa học, số 2 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Quy ước môn Hóa học: xem NOTES.md cùng thư mục.
const r = String.raw;

const PIN_NHIEN_LIEU = `<svg viewBox="0 0 320 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="60" y="75" width="200" height="105"/>
<rect x="100" y="75" width="16" height="105" fill="currentColor" fill-opacity="0.25"/>
<rect x="204" y="75" width="16" height="105" fill="currentColor" fill-opacity="0.25"/>
<rect x="150" y="75" width="20" height="105" stroke-dasharray="4 3"/>
<path d="M108 75 V30 H142 M178 30 H212 V75"/>
<circle cx="160" cy="30" r="18"/><path d="M148 18 L172 42 M172 18 L148 42" stroke-width="1"/>
<path d="M12 100 H54"/><path d="M308 100 H266"/><path d="M262 160 H304"/>
<g fill="currentColor" stroke="none">
<path d="M60 100 L50 95 V105 Z"/><path d="M260 100 L270 95 V105 Z"/><path d="M310 160 L300 155 V165 Z"/>
<text x="30" y="92" text-anchor="middle">H<tspan baseline-shift="sub" font-size="9">2</tspan></text>
<text x="290" y="92" text-anchor="middle">O<tspan baseline-shift="sub" font-size="9">2</tspan></text>
<text x="290" y="152" text-anchor="middle">H<tspan baseline-shift="sub" font-size="9">2</tspan>O</text>
<text x="160" y="66" text-anchor="middle" font-size="12">bóng đèn</text>
<text x="92" y="198" text-anchor="middle" font-size="12">điện cực A</text>
<text x="228" y="198" text-anchor="middle" font-size="12">điện cực B</text>
<text x="160" y="216" text-anchor="middle" font-size="12">màng chỉ cho ion H<tspan baseline-shift="super" font-size="9">+</tspan> đi qua</text>
</g>
<path d="M160 182 V203" stroke-width="1"/>
</svg>`;

const BE_MA_NICKEL = `<svg viewBox="0 0 320 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M70 85 V185 H250 V85"/>
<path d="M72 110 H248" stroke-dasharray="4 3" stroke-width="1"/>
<rect x="100" y="70" width="14" height="100"/>
<rect x="200" y="95" width="26" height="60" rx="4" fill="currentColor" fill-opacity="0.25"/>
<path d="M213 95 V70"/>
<path d="M107 70 V25 H130 M190 25 H213 V70"/>
<rect x="130" y="10" width="60" height="30"/>
<g fill="currentColor" stroke="none">
<text x="160" y="30" text-anchor="middle" font-size="12">nguồn</text>
<text x="122" y="20" text-anchor="middle">+</text>
<text x="198" y="20" text-anchor="middle">−</text>
<text x="44" y="100" text-anchor="middle" font-size="12">thanh</text>
<text x="44" y="116" text-anchor="middle" font-size="12">nickel</text>
<text x="284" y="120" text-anchor="middle" font-size="12">chi tiết</text>
<text x="284" y="136" text-anchor="middle" font-size="12">thép</text>
<text x="160" y="205" text-anchor="middle" font-size="12">dung dịch NiSO<tspan baseline-shift="sub" font-size="9">4</tspan></text>
</g>
<path d="M62 108 H98 M262 124 H228" stroke-width="1"/>
</svg>`;

export default {
  part1: [
    {
      q: r`Trong bảng tuần hoàn, nguyên tố sulfur ($Z = 16$) nằm ở`,
      options: [r`chu kì 2, nhóm VIA.`, r`chu kì 3, nhóm IVA.`, r`chu kì 3, nhóm VIA.`, r`chu kì 3, nhóm VIB.`],
      answer: 2,
      explain: r`Cấu hình electron của sulfur: $1s^2 2s^2 2p^6 3s^2 3p^4$. Có 3 lớp electron nên thuộc chu kì 3. Có 6 electron hóa trị ở phân lớp $s$ và $p$ nên thuộc nhóm VIA.`,
    },
    {
      q: r`Đun nóng ethyl formate $\mathrm{HCOOC_2H_5}$ với dung dịch $\mathrm{NaOH}$ dư đến khi phản ứng hoàn toàn. Sản phẩm hữu cơ thu được gồm`,
      options: [
        r`$\mathrm{HCOONa}$ và $\mathrm{C_2H_5OH}$.`,
        r`$\mathrm{HCOOH}$ và $\mathrm{C_2H_5ONa}$.`,
        r`$\mathrm{CH_3COONa}$ và $\mathrm{CH_3OH}$.`,
        r`$\mathrm{HCOONa}$ và $\mathrm{CH_3OH}$.`,
      ],
      answer: 0,
      explain: r`Ester bị thủy phân trong kiềm tạo muối của acid và alcohol: $\mathrm{HCOOC_2H_5 + NaOH \xrightarrow{t^\circ} HCOONa + C_2H_5OH}$. Gốc acid là formate, gốc alcohol là ethyl.`,
    },
    {
      q: r`Khi nấu kẹo, người ta đun dung dịch saccharose với một ít acid (nước chanh) để đường bị thủy phân, kẹo ít bị "lại đường". Thủy phân hoàn toàn một phân tử saccharose thu được`,
      options: [
        r`hai phân tử glucose.`,
        r`một phân tử glucose và một phân tử galactose.`,
        r`hai phân tử fructose.`,
        r`một phân tử glucose và một phân tử fructose.`,
      ],
      answer: 3,
      explain: r`Saccharose là disaccharide gồm một gốc glucose nối với một gốc fructose: $\mathrm{C_{12}H_{22}O_{11} + H_2O \xrightarrow{H^+,\,t^\circ} C_6H_{12}O_6\,(glucose) + C_6H_{12}O_6\,(fructose)}$. Chất cho hai phân tử glucose là maltose.`,
    },
    {
      q: r`Mùi tanh của cá chủ yếu do một số amine, nhiều nhất là trimethylamine $\mathrm{(CH_3)_3N}$. Khi nấu canh cá, người ta thường cho thêm chất chua (giấm, me, khế) để giảm mùi tanh. Cách làm này dựa trên tính chất nào của amine?`,
      options: [
        r`Amine bị acid oxi hóa thành chất không mùi.`,
        r`Amine có tính base, tác dụng với acid tạo muối tan trong nước và không bay hơi.`,
        r`Amine bị thủy phân trong môi trường acid thành alcohol.`,
        r`Amine có tính acid, bị chất chua đẩy ra khỏi thịt cá.`,
      ],
      answer: 1,
      explain: r`Nguyên tử nitrogen trong amine còn cặp electron chưa liên kết nên amine có tính base: $\mathrm{(CH_3)_3N + CH_3COOH \to [(CH_3)_3NH]^+ + CH_3COO^-}$. Muối ammonium tạo ra tan trong nước và không bay hơi nên hết mùi tanh. Đây không phải phản ứng oxi hóa hay thủy phân.`,
    },
    {
      q: r`Tơ nào sau đây thuộc loại tơ bán tổng hợp (tơ nhân tạo)?`,
      options: [r`Tơ visco`, r`Tơ tằm`, r`Tơ nylon-6,6`, r`Tơ nitron`],
      answer: 0,
      explain: r`Tơ visco được chế biến bằng phương pháp hóa học từ cellulose, một polymer có sẵn trong thiên nhiên, nên là tơ bán tổng hợp. Tơ tằm là tơ thiên nhiên; nylon-6,6 và nitron là tơ tổng hợp.`,
    },
    {
      q: r`Soda được dùng để tẩy dầu mỡ bám trên dụng cụ nhà bếp vì dung dịch của nó có môi trường kiềm. Dung dịch nào sau đây (nồng độ $0{,}1$ M, ở $25\,^\circ\mathrm{C}$) có $\mathrm{pH} > 7$?`,
      options: [r`$\mathrm{KNO_3}$`, r`$\mathrm{NH_4Cl}$`, r`$\mathrm{Na_2CO_3}$`, r`$\mathrm{AlCl_3}$`],
      answer: 2,
      explain: r`Ion $\mathrm{CO_3^{2-}}$ bị thủy phân: $\mathrm{CO_3^{2-} + H_2O \rightleftharpoons HCO_3^- + OH^-}$, nên dung dịch $\mathrm{Na_2CO_3}$ có $\mathrm{pH} > 7$. Dung dịch $\mathrm{KNO_3}$ trung tính; ion $\mathrm{NH_4^+}$ và $\mathrm{Al^{3+}}$ thủy phân tạo $\mathrm{H^+}$ nên hai dung dịch còn lại có $\mathrm{pH} < 7$.`,
    },
    {
      q: r`Để pháo hoa có màu vàng, người ta trộn vào thuốc pháo một lượng nhỏ muối của kim loại nào sau đây?`,
      options: [r`Potassium`, r`Sodium`, r`Calcium`, r`Barium`],
      answer: 1,
      explain: r`Khi bị đốt nóng, hợp chất của sodium cho ngọn lửa màu vàng. Hợp chất của potassium cho màu tím nhạt, calcium cho màu đỏ cam, barium cho màu lục.`,
    },
    {
      q: r`Nguyên tử sắt có $Z = 26$. Cấu hình electron của ion $\mathrm{Fe^{2+}}$ là`,
      options: [r`$\mathrm{[Ar]}\,3d^4 4s^2$`, r`$\mathrm{[Ar]}\,3d^5$`, r`$\mathrm{[Ar]}\,3d^5 4s^1$`, r`$\mathrm{[Ar]}\,3d^6$`],
      answer: 3,
      explain: r`Nguyên tử $\mathrm{Fe}$: $\mathrm{[Ar]}\,3d^6 4s^2$. Khi tạo ion, nguyên tử mất electron ở lớp ngoài cùng ($4s$) trước, nên $\mathrm{Fe^{2+}}$ là $\mathrm{[Ar]}\,3d^6$. Cấu hình $\mathrm{[Ar]}\,3d^5$ là của $\mathrm{Fe^{3+}}$.`,
    },
    {
      q: r`Chất hữu cơ X chỉ chứa C, H, O. Phổ khối lượng của X có peak ion phân tử ứng với $m/z = 46$. Phổ hồng ngoại của X có một peak hấp thụ rộng, mạnh ở vùng $3200 - 3600\ \mathrm{cm^{-1}}$ và không có peak ở vùng $1700\ \mathrm{cm^{-1}}$. Chất X là (cho nguyên tử khối: H = 1; C = 12; O = 16)`,
      options: [r`ethanol.`, r`dimethyl ether.`, r`acetic acid.`, r`propan-1-ol.`],
      answer: 0,
      steps: [
        r`Peak ion phân tử cho biết phân tử khối: $M_X = 46$. Loại acetic acid và propan-1-ol (đều có $M = 60$).`,
        r`Còn lại ethanol $\mathrm{C_2H_5OH}$ và dimethyl ether $\mathrm{CH_3OCH_3}$, cùng có $M = 46$.`,
        r`Peak rộng ở $3200 - 3600\ \mathrm{cm^{-1}}$ là tín hiệu của liên kết $\mathrm{O{-}H}$ trong alcohol. Dimethyl ether không có nhóm $\mathrm{-OH}$.`,
        r`Vậy X là ethanol.`,
      ],
    },
    {
      q: r`Thức ăn để trong ngăn mát tủ lạnh lâu ôi thiu hơn để ở ngoài. Giả sử các phản ứng làm hỏng một loại thức ăn có hệ số nhiệt độ Van't Hoff $\gamma = 3$. Khi hạ nhiệt độ bảo quản từ $25\,^\circ\mathrm{C}$ xuống $5\,^\circ\mathrm{C}$, tốc độ các phản ứng đó giảm đi bao nhiêu lần?`,
      options: [r`$6$ lần`, r`$3$ lần`, r`$9$ lần`, r`$27$ lần`],
      answer: 2,
      steps: [
        r`Hệ số $\gamma = 3$ nghĩa là cứ thay đổi $10\,^\circ\mathrm{C}$ thì tốc độ phản ứng thay đổi $3$ lần.`,
        r`Tỉ số tốc độ: $\dfrac{v_{25}}{v_{5}} = \gamma^{\frac{25 - 5}{10}} = 3^2$.`,
        r`Vậy tốc độ phản ứng giảm $9$ lần.`,
      ],
    },
    {
      q: r`Cho thế điện cực chuẩn của một số cặp oxi hóa – khử trong bảng. Pin Galvani nào sau đây có sức điện động chuẩn bằng $0{,}78$ V?`,
      table: {
        head: [r`Cặp oxi hóa – khử`, r`$\mathrm{Fe^{2+}/Fe}$`, r`$\mathrm{Ni^{2+}/Ni}$`, r`$\mathrm{Cu^{2+}/Cu}$`, r`$\mathrm{Ag^+/Ag}$`],
        rows: [[r`$E^\circ$ (V)`, r`$-0{,}44$`, r`$-0{,}26$`, r`$+0{,}34$`, r`$+0{,}80$`]],
      },
      options: [r`Pin Fe – Ni`, r`Pin Ni – Ag`, r`Pin Cu – Ag`, r`Pin Fe – Cu`],
      answer: 3,
      steps: [
        r`$E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$, trong đó cathode là cặp có thế điện cực lớn hơn.`,
        r`Pin Fe – Ni: $-0{,}26 - (-0{,}44) = 0{,}18$ V. Pin Ni – Ag: $0{,}80 - (-0{,}26) = 1{,}06$ V.`,
        r`Pin Cu – Ag: $0{,}80 - 0{,}34 = 0{,}46$ V. Pin Fe – Cu: $0{,}34 - (-0{,}44) = 0{,}78$ V.`,
        r`Vậy pin Fe – Cu có sức điện động chuẩn $0{,}78$ V.`,
      ],
    },
    {
      q: r`Để bảo vệ vỏ tàu biển bằng thép, người ta gắn các tấm kẽm vào phần vỏ tàu ngâm trong nước biển. Phát biểu nào sau đây đúng?`,
      options: [
        r`Kẽm đóng vai trò cathode nên không bị ăn mòn.`,
        r`Kẽm đóng vai trò anode, bị oxi hóa thành $\mathrm{Zn^{2+}}$; thép là cathode nên được bảo vệ.`,
        r`Sắt trong thép bị oxi hóa trước vì sắt có tính khử mạnh hơn kẽm.`,
        r`Đây là phương pháp phủ bề mặt, tấm kẽm ngăn không cho thép tiếp xúc với nước biển.`,
      ],
      answer: 1,
      explain: r`Kẽm có tính khử mạnh hơn sắt. Trong pin điện hóa Zn – Fe với nước biển là dung dịch chất điện li, kẽm là anode và bị ăn mòn thay cho thép ($\mathrm{Zn \to Zn^{2+} + 2e}$). Đây là phương pháp điện hóa (dùng anode hi sinh), không phải phủ bề mặt: tấm kẽm chỉ che một phần nhỏ vỏ tàu và phải thay định kì.`,
    },
    {
      q: r`Ba chất rắn X, Y, Z là glucose, saccharose và tinh bột (không theo thứ tự). Kết quả thí nghiệm với các chất này được ghi trong bảng. Các chất X, Y, Z lần lượt là`,
      table: {
        head: [r`Thuốc thử`, r`X`, r`Y`, r`Z`],
        rows: [
          [r`Dung dịch iodine`, r`có màu xanh tím`, r`không đổi màu`, r`không đổi màu`],
          [r`$\mathrm{Cu(OH)_2}$, lắc nhẹ`, r`không hiện tượng`, r`dung dịch xanh lam`, r`dung dịch xanh lam`],
          [r`Thuốc thử Tollens, đun nóng nhẹ`, r`không hiện tượng`, r`có lớp bạc sáng`, r`không hiện tượng`],
        ],
      },
      options: [
        r`tinh bột, glucose, saccharose.`,
        r`tinh bột, saccharose, glucose.`,
        r`glucose, tinh bột, saccharose.`,
        r`saccharose, glucose, tinh bột.`,
      ],
      answer: 0,
      steps: [
        r`Chỉ tinh bột tạo màu xanh tím với dung dịch iodine, nên X là tinh bột.`,
        r`Y và Z đều hòa tan $\mathrm{Cu(OH)_2}$ tạo dung dịch xanh lam vì phân tử có nhiều nhóm $\mathrm{-OH}$ kề nhau: đó là glucose và saccharose.`,
        r`Y có phản ứng tráng bạc nên Y là glucose (dạng mạch hở có nhóm $\mathrm{-CHO}$). Saccharose không có phản ứng này nên Z là saccharose.`,
        r`Vậy X, Y, Z lần lượt là tinh bột, glucose, saccharose.`,
      ],
    },
    {
      q: r`Nhỏ một giọt dung dịch chứa hỗn hợp glycine, lysine và glutamic acid lên giữa một băng giấy đã thấm dung dịch đệm có $\mathrm{pH} = 6{,}0$, rồi đặt băng giấy vào điện trường. Sau một thời gian, amino acid nào di chuyển về phía cực âm?`,
      options: [r`Glycine`, r`Glutamic acid`, r`Glycine và glutamic acid`, r`Lysine`],
      answer: 3,
      explain: r`Ở $\mathrm{pH} = 6{,}0$: lysine (có hai nhóm $\mathrm{-NH_2}$) tồn tại chủ yếu ở dạng cation nên đi về cực âm; glutamic acid (có hai nhóm $\mathrm{-COOH}$) ở dạng anion nên đi về cực dương; glycine ở dạng ion lưỡng cực, tổng điện tích bằng $0$, nên hầu như không di chuyển.`,
    },
    {
      q: r`Dẫn khí $\mathrm{CO}$ dư đi qua ống sứ chứa hỗn hợp bột $\mathrm{Al_2O_3}$, $\mathrm{CuO}$, $\mathrm{Fe_2O_3}$ và $\mathrm{MgO}$ nung nóng, đến khi phản ứng xảy ra hoàn toàn. Chất rắn còn lại trong ống sứ gồm`,
      options: [
        r`$\mathrm{Al}$, $\mathrm{Mg}$, $\mathrm{Cu}$, $\mathrm{Fe}$.`,
        r`$\mathrm{Al_2O_3}$, $\mathrm{MgO}$, $\mathrm{Cu}$, $\mathrm{Fe}$.`,
        r`$\mathrm{Al_2O_3}$, $\mathrm{Mg}$, $\mathrm{Cu}$, $\mathrm{Fe}$.`,
        r`$\mathrm{Al_2O_3}$, $\mathrm{MgO}$, $\mathrm{Cu}$, $\mathrm{FeO}$.`,
      ],
      answer: 1,
      explain: r`Trong phương pháp nhiệt luyện, $\mathrm{CO}$ chỉ khử được oxide của kim loại hoạt động trung bình và yếu (đứng sau nhôm): $\mathrm{CuO \to Cu}$, $\mathrm{Fe_2O_3 \to Fe}$ (vì $\mathrm{CO}$ dư và phản ứng hoàn toàn nên không dừng ở $\mathrm{FeO}$). $\mathrm{Al_2O_3}$ và $\mathrm{MgO}$ là oxide của kim loại mạnh, không bị $\mathrm{CO}$ khử.`,
    },
    {
      q: r`Trong công nghiệp, sodium hydroxide được sản xuất bằng cách điện phân dung dịch $\mathrm{NaCl}$ bão hòa với điện cực trơ, có màng ngăn xốp giữa hai điện cực. Phát biểu nào sau đây đúng?`,
      options: [
        r`Ở cathode, ion $\mathrm{Na^+}$ bị khử thành kim loại $\mathrm{Na}$.`,
        r`Khí $\mathrm{Cl_2}$ thoát ra ở cathode, khí $\mathrm{H_2}$ thoát ra ở anode.`,
        r`Ở cathode, nước bị khử tạo khí $\mathrm{H_2}$ và ion $\mathrm{OH^-}$; dung dịch $\mathrm{NaOH}$ thu được ở khu vực cathode.`,
        r`Nếu bỏ màng ngăn thì sản phẩm thu được vẫn không thay đổi.`,
      ],
      answer: 2,
      explain: r`Ở cathode: $\mathrm{2H_2O + 2e \to H_2 + 2OH^-}$ (ion $\mathrm{Na^+}$ không bị khử trong dung dịch nước). Ở anode: $\mathrm{2Cl^- \to Cl_2 + 2e}$. Màng ngăn giữ cho $\mathrm{Cl_2}$ không gặp $\mathrm{NaOH}$; nếu bỏ màng ngăn, hai chất này phản ứng với nhau tạo nước Javel ($\mathrm{NaCl}$, $\mathrm{NaClO}$).`,
    },
    {
      q: r`Thủy phân hoàn toàn $8{,}8$ gam ester X (no, đơn chức, mạch hở) bằng dung dịch $\mathrm{NaOH}$ vừa đủ, đun nóng, thu được $9{,}6$ gam muối và một alcohol. Công thức của X là (cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23)`,
      options: [
        r`$\mathrm{C_2H_5COOCH_3}$`,
        r`$\mathrm{CH_3COOC_2H_5}$`,
        r`$\mathrm{HCOOC_3H_7}$`,
        r`$\mathrm{CH_3COOCH_3}$`,
      ],
      answer: 0,
      steps: [
        r`Đặt X là $\mathrm{RCOOR'}$: $\mathrm{RCOOR' + NaOH \to RCOONa + R'OH}$. Số mol muối bằng số mol ester.`,
        r`Khối lượng muối lớn hơn khối lượng ester, tức là gốc $\mathrm{R'}$ nhẹ hơn $\mathrm{Na}$ ($23$). Chỉ có $\mathrm{R'}$ là $\mathrm{CH_3}$ ($15$).`,
        r`Mỗi mol ester phản ứng, khối lượng tăng $23 - 15 = 8$ gam. Vậy $n_X = \dfrac{9{,}6 - 8{,}8}{8} = 0{,}1$ mol.`,
        r`$M_X = \dfrac{8{,}8}{0{,}1} = 88$, nên $\mathrm{R} = 88 - 44 - 15 = 29$, là gốc $\mathrm{C_2H_5}$.`,
        r`Vậy X là $\mathrm{C_2H_5COOCH_3}$ (methyl propionate).`,
      ],
    },
    {
      q: r`Nhỏ từ từ dung dịch $\mathrm{NH_3}$ đến dư vào ống nghiệm chứa dung dịch $\mathrm{CuSO_4}$. Lúc đầu xuất hiện kết tủa màu xanh nhạt, sau đó kết tủa tan, tạo dung dịch màu xanh lam đậm chứa phức chất $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$. Phát biểu nào sau đây đúng?`,
      options: [
        r`Trong phức chất trên, nguyên tử trung tâm có số oxi hóa $+4$.`,
        r`Kết tủa tan trong dung dịch $\mathrm{NH_3}$ dư vì $\mathrm{Cu(OH)_2}$ là hydroxide lưỡng tính.`,
        r`Phức chất trên có $6$ phối tử; mỗi phối tử dùng một cặp electron chưa liên kết để tạo liên kết cho – nhận với ion $\mathrm{Cu^{2+}}$.`,
        r`Phức chất mang điện tích $2+$ vì mỗi phối tử $\mathrm{NH_3}$ mang một phần điện tích dương.`,
      ],
      answer: 2,
      explain: r`Phức có $4$ phối tử $\mathrm{NH_3}$ và $2$ phối tử $\mathrm{H_2O}$, tổng cộng $6$ phối tử. Nguyên tử N và O của phối tử cho cặp electron vào orbital trống của $\mathrm{Cu^{2+}}$. Các phối tử đều trung hòa điện nên điện tích $2+$ của phức chính là của $\mathrm{Cu^{2+}}$ (số oxi hóa $+2$). $\mathrm{Cu(OH)_2}$ tan là do tạo phức với $\mathrm{NH_3}$, không phải do lưỡng tính.`,
    },
  ],

  part2: [
    {
      q: r`Rác thải nhựa là vấn đề môi trường lớn. Trên đồ nhựa thường in số trong hình tam giác để phân loại khi tái chế (xem bảng). PET được tổng hợp từ terephthalic acid $\mathrm{HOOC{-}C_6H_4{-}COOH}$ và ethylene glycol $\mathrm{HOCH_2CH_2OH}$. Một hướng tái chế PET là "depolymer hóa": cắt mạch polymer để thu lại các chất đầu. Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5.`,
      table: {
        head: [r`Kí hiệu`, r`Tên nhựa`, r`Mắt xích`, r`Vật dụng`],
        rows: [
          [r`Số 1`, r`PET`, r`$\mathrm{-OC{-}C_6H_4{-}COO{-}CH_2CH_2{-}O-}$`, r`chai nước, chai dầu ăn`],
          [r`Số 2 và số 4`, r`PE`, r`$\mathrm{-CH_2{-}CH_2-}$`, r`can nhựa, túi nylon`],
          [r`Số 3`, r`PVC`, r`$\mathrm{-CH_2{-}CHCl-}$`, r`ống nước, vỏ dây điện`],
        ],
      },
      statements: [
        {
          text: r`PE và PVC đều được điều chế bằng phản ứng trùng hợp, lần lượt từ ethylene và vinyl chloride.`,
          answer: true,
          explain: r`Ethylene $\mathrm{CH_2{=}CH_2}$ và vinyl chloride $\mathrm{CH_2{=}CHCl}$ đều có liên kết đôi $\mathrm{C{=}C}$ nên tham gia phản ứng trùng hợp, tạo PE và PVC mà không tách ra phân tử nhỏ nào.`,
        },
        {
          text: r`PET được điều chế bằng phản ứng trùng hợp terephthalic acid với ethylene glycol.`,
          answer: false,
          explain: r`Nhóm $\mathrm{-COOH}$ của acid phản ứng với nhóm $\mathrm{-OH}$ của alcohol tạo liên kết ester và tách ra nước. Phản ứng tạo polymer có tách phân tử nhỏ là phản ứng trùng ngưng, không phải trùng hợp.`,
        },
        {
          text: r`Đun nóng PET với dung dịch $\mathrm{NaOH}$ dư đến khi phản ứng hoàn toàn, thu được ethylene glycol và muối $\mathrm{NaOOC{-}C_6H_4{-}COONa}$.`,
          answer: true,
          explain: r`Các mắt xích của PET nối với nhau bằng nhóm ester $\mathrm{-COO-}$. Nhóm này bị thủy phân trong kiềm giống ester thường: phần acid thành muối sodium, phần alcohol thành ethylene glycol. Đây là một cách depolymer hóa PET.`,
        },
        {
          text: r`Đốt $1$ tấn rác nhựa chứa $25\%$ PVC về khối lượng (các nhựa khác không chứa chlorine). Nếu toàn bộ chlorine chuyển thành $\mathrm{HCl}$ thì khối lượng $\mathrm{HCl}$ sinh ra là $146$ kg.`,
          answer: true,
          steps: [
            r`Khối lượng PVC: $1000 \cdot 25\% = 250$ kg.`,
            r`Mắt xích $\mathrm{C_2H_3Cl}$ có $M = 62{,}5$, nên số mol mắt xích là $\dfrac{250}{62{,}5} = 4$ kmol.`,
            r`Mỗi mắt xích có một nguyên tử Cl, tạo một phân tử $\mathrm{HCl}$: $n_{\mathrm{HCl}} = 4$ kmol.`,
            r`$m_{\mathrm{HCl}} = 4 \cdot 36{,}5 = 146$ kg. Phát biểu đúng. Vì vậy không được tự đốt rác nhựa PVC.`,
          ],
        },
      ],
    },
    {
      q: r`Pin nhiên liệu hydrogen – oxygen dùng cho ô tô điện có cấu tạo như hình bên. Khí $\mathrm{H_2}$ được dẫn vào điện cực A, khí $\mathrm{O_2}$ (không khí) được dẫn vào điện cực B. Hai điện cực ngăn cách bởi màng chỉ cho ion $\mathrm{H^+}$ đi qua. Phản ứng chung của pin: $\mathrm{2H_2 + O_2 \to 2H_2O}$. Cho $E^\circ_{\mathrm{2H^+/H_2}} = 0{,}00$ V; $E^\circ_{\mathrm{O_2,\,H^+/H_2O}} = +1{,}23$ V; hằng số Faraday $F = 96\,500$ C/mol; nguyên tử khối: H = 1.`,
      figure: PIN_NHIEN_LIEU,
      statements: [
        {
          text: r`Điện cực A là anode, tại đó xảy ra quá trình $\mathrm{H_2 \to 2H^+ + 2e}$.`,
          answer: true,
          explain: r`Trong phản ứng chung, $\mathrm{H_2}$ là chất khử nên bị oxi hóa. Điện cực xảy ra sự oxi hóa là anode (cực âm của pin).`,
        },
        {
          text: r`Sức điện động chuẩn của pin là $1{,}23$ V.`,
          answer: true,
          explain: r`$E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 1{,}23 - 0{,}00 = 1{,}23$ V.`,
        },
        {
          text: r`Khi pin hoạt động, ở mạch ngoài electron di chuyển từ điện cực B qua bóng đèn sang điện cực A.`,
          answer: false,
          explain: r`Electron sinh ra ở anode (điện cực A, nơi $\mathrm{H_2}$ nhường electron) và đi theo dây dẫn sang cathode (điện cực B), ở đó $\mathrm{O_2}$ nhận electron: $\mathrm{O_2 + 4H^+ + 4e \to 2H_2O}$. Chiều đúng là từ A sang B.`,
        },
        {
          text: r`Khi pin tiêu thụ hết $2$ gam $\mathrm{H_2}$, điện lượng lớn nhất mà pin cung cấp là $96\,500$ C.`,
          answer: false,
          steps: [
            r`$n_{\mathrm{H_2}} = \dfrac{2}{2} = 1$ mol.`,
            r`$\mathrm{H_2 \to 2H^+ + 2e}$ nên $n_e = 2 \cdot 1 = 2$ mol.`,
            r`Điện lượng: $q = n_e \cdot F = 2 \cdot 96\,500 = 193\,000$ C.`,
            r`Vậy điện lượng lớn nhất là $193\,000$ C, không phải $96\,500$ C (mỗi phân tử $\mathrm{H_2}$ nhường $2$ electron).`,
          ],
        },
      ],
    },
    {
      q: r`Dầu thực vật chứa nhiều chất béo có gốc acid béo không no (xem bảng). Acid béo omega-3 và omega-6 là các acid béo không no có liên kết đôi $\mathrm{C{=}C}$ đầu tiên ở carbon số 3 và số 6, tính từ nhóm $\mathrm{CH_3}$ cuối mạch. Trong công nghiệp, người ta hydrogen hóa dầu thực vật (xúc tác Ni, đun nóng) để sản xuất bơ thực vật. Cho nguyên tử khối: H = 1; C = 12; O = 16.`,
      table: {
        head: [r`Acid béo`, r`Công thức`, r`Số liên kết $\mathrm{C{=}C}$`, r`Loại`],
        rows: [
          [r`Stearic acid`, r`$\mathrm{C_{17}H_{35}COOH}$`, r`$0$`, r`no`],
          [r`Oleic acid`, r`$\mathrm{C_{17}H_{33}COOH}$`, r`$1$`, r`omega-9`],
          [r`Linoleic acid`, r`$\mathrm{C_{17}H_{31}COOH}$`, r`$2$`, r`omega-6`],
          [r`$\alpha$-Linolenic acid`, r`$\mathrm{C_{17}H_{29}COOH}$`, r`$3$`, r`omega-3`],
        ],
      },
      statements: [
        {
          text: r`Dầu thực vật nhẹ hơn nước và tan tốt trong nước.`,
          answer: false,
          explain: r`Chất béo nhẹ hơn nước nhưng không tan trong nước (vì vậy dầu ăn nổi thành lớp trên mặt nước). Chất béo tan trong các dung môi hữu cơ như hexane, chloroform.`,
        },
        {
          text: r`Hydrogen hóa hoàn toàn trilinolein $\mathrm{(C_{17}H_{31}COO)_3C_3H_5}$ thu được tristearin.`,
          answer: true,
          explain: r`$\mathrm{H_2}$ cộng vào tất cả liên kết đôi $\mathrm{C{=}C}$ của ba gốc linoleate, biến chúng thành gốc stearate no $\mathrm{C_{17}H_{35}COO-}$. Sản phẩm là $\mathrm{(C_{17}H_{35}COO)_3C_3H_5}$, một chất béo rắn.`,
        },
        {
          text: r`Dầu chứa nhiều gốc acid béo omega-3, omega-6 để lâu trong không khí dễ bị ôi hơn mỡ chứa nhiều gốc acid béo no.`,
          answer: true,
          explain: r`Dầu mỡ bị ôi chủ yếu do liên kết đôi $\mathrm{C{=}C}$ trong gốc acid béo không no bị oxygen không khí oxi hóa chậm, tạo các chất có mùi khó chịu. Gốc acid càng nhiều liên kết đôi thì càng dễ bị oxi hóa.`,
        },
        {
          text: r`Để hydrogen hóa hoàn toàn $87{,}8$ kg trilinolein cần tối thiểu $0{,}6$ kg khí $\mathrm{H_2}$.`,
          answer: false,
          steps: [
            r`Trilinolein $\mathrm{C_{57}H_{98}O_6}$ có $M = 57 \cdot 12 + 98 + 6 \cdot 16 = 878$, nên $n = \dfrac{87{,}8}{878} = 0{,}1$ kmol.`,
            r`Mỗi gốc linoleate có $2$ liên kết $\mathrm{C{=}C}$; một phân tử trilinolein có $3 \cdot 2 = 6$ liên kết $\mathrm{C{=}C}$.`,
            r`$n_{\mathrm{H_2}} = 6 \cdot 0{,}1 = 0{,}6$ kmol.`,
            r`$m_{\mathrm{H_2}} = 0{,}6 \cdot 2 = 1{,}2$ kg, không phải $0{,}6$ kg (số $0{,}6$ là số kmol, hoặc do chỉ tính một liên kết đôi cho mỗi gốc acid).`,
          ],
        },
      ],
    },
    {
      q: r`Ammonia được tổng hợp theo quy trình Haber: $\mathrm{N_2}(g) + \mathrm{3H_2}(g) \rightleftharpoons \mathrm{2NH_3}(g)$, $\Delta_r H^\circ_{298} = -91{,}8$ kJ. Bảng dưới đây cho phần trăm thể tích $\mathrm{NH_3}$ trong hỗn hợp khí lúc cân bằng, khi hỗn hợp ban đầu có tỉ lệ mol $\mathrm{N_2} : \mathrm{H_2} = 1 : 3$. Trong nhà máy, phản ứng thường được thực hiện ở $400 - 450\,^\circ\mathrm{C}$, $150 - 200$ bar, với xúc tác sắt.`,
      table: {
        head: [r`Nhiệt độ`, r`$100$ bar`, r`$200$ bar`, r`$300$ bar`],
        rows: [
          [r`$300\,^\circ\mathrm{C}$`, r`$52{,}0\%$`, r`$62{,}8\%$`, r`$71{,}0\%$`],
          [r`$400\,^\circ\mathrm{C}$`, r`$25{,}1\%$`, r`$36{,}3\%$`, r`$47{,}0\%$`],
          [r`$500\,^\circ\mathrm{C}$`, r`$10{,}6\%$`, r`$17{,}6\%$`, r`$26{,}4\%$`],
        ],
      },
      statements: [
        {
          text: r`Khi hệ đạt trạng thái cân bằng, tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.`,
          answer: true,
          explain: r`Đây là định nghĩa trạng thái cân bằng hóa học. Hai phản ứng vẫn tiếp tục xảy ra với tốc độ bằng nhau (cân bằng động), nên nồng độ các chất không đổi theo thời gian.`,
        },
        {
          text: r`Xúc tác sắt làm cân bằng chuyển dịch theo chiều thuận, nhờ đó tăng phần trăm $\mathrm{NH_3}$ lúc cân bằng.`,
          answer: false,
          explain: r`Chất xúc tác làm tăng tốc độ phản ứng thuận và phản ứng nghịch với số lần như nhau, nên hệ đạt cân bằng nhanh hơn nhưng cân bằng không chuyển dịch. Phần trăm $\mathrm{NH_3}$ lúc cân bằng không đổi.`,
        },
        {
          text: r`Nhà máy chọn nhiệt độ $400 - 450\,^\circ\mathrm{C}$ vì theo bảng số liệu, ở khoảng nhiệt độ này phần trăm $\mathrm{NH_3}$ lúc cân bằng là lớn nhất.`,
          answer: false,
          explain: r`Theo bảng, ở cùng áp suất, nhiệt độ càng thấp thì phần trăm $\mathrm{NH_3}$ càng lớn (phản ứng thuận tỏa nhiệt), nên $300\,^\circ\mathrm{C}$ cho kết quả cao hơn $400\,^\circ\mathrm{C}$. Tuy nhiên ở nhiệt độ thấp phản ứng xảy ra quá chậm. $400 - 450\,^\circ\mathrm{C}$ là mức dung hòa giữa tốc độ phản ứng và hiệu suất.`,
        },
        {
          text: r`Ở $400\,^\circ\mathrm{C}$ và $100$ bar, nếu coi $\mathrm{NH_3}$ chiếm $25\%$ thể tích hỗn hợp lúc cân bằng thì hiệu suất phản ứng tổng hợp ammonia là $40\%$.`,
          answer: true,
          steps: [
            r`Chọn ban đầu $1$ mol $\mathrm{N_2}$ và $3$ mol $\mathrm{H_2}$. Gọi $x$ là số mol $\mathrm{N_2}$ đã phản ứng.`,
            r`Lúc cân bằng: $\mathrm{N_2}$ còn $1 - x$; $\mathrm{H_2}$ còn $3 - 3x$; $\mathrm{NH_3}$ có $2x$. Tổng số mol khí: $4 - 2x$.`,
            r`Phần trăm thể tích bằng phần trăm số mol: $\dfrac{2x}{4 - 2x} = 0{,}25$.`,
            r`Giải ra: $2x = 1 - 0{,}5x$, nên $x = 0{,}4$.`,
            r`Hiệu suất: $H = \dfrac{0{,}4}{1} \cdot 100\% = 40\%$. Phát biểu đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho các chất: glucose, fructose, saccharose, tinh bột, cellulose, ethyl acetate, glycine, Gly-Ala. Có bao nhiêu chất bị thủy phân khi đun nóng trong dung dịch acid?`,
      answer: "5",
      steps: [
        r`Glucose và fructose là monosaccharide, glycine là amino acid: ba chất này không bị thủy phân.`,
        r`Saccharose (disaccharide), tinh bột và cellulose (polysaccharide) bị thủy phân thành monosaccharide.`,
        r`Ethyl acetate là ester, bị thủy phân thành acetic acid và ethanol. Gly-Ala là dipeptide, bị thủy phân thành glycine và alanine.`,
        r`Vậy có $5$ chất bị thủy phân.`,
      ],
    },
    {
      q: r`Thủy phân không hoàn toàn pentapeptide mạch hở Gly-Ala-Val-Gly-Ala thu được tối đa bao nhiêu dipeptide khác nhau?`,
      answer: "3",
      steps: [
        r`Dipeptide tạo ra khi cắt mạch gồm hai gốc amino acid đứng liền nhau, giữ nguyên thứ tự.`,
        r`Đi dọc mạch Gly-Ala-Val-Gly-Ala, có $4$ cặp liền nhau: Gly-Ala, Ala-Val, Val-Gly, Gly-Ala.`,
        r`Cặp Gly-Ala xuất hiện hai lần nhưng chỉ là một chất.`,
        r`Vậy thu được tối đa $3$ dipeptide: Gly-Ala, Ala-Val, Val-Gly.`,
      ],
    },
    {
      q: r`Một xưởng sản xuất ruột phích tráng bạc bằng phản ứng của glucose với thuốc thử Tollens. Mỗi ruột phích cần lớp bạc nặng $0{,}756$ gam. Biết hiệu suất phản ứng tráng bạc tính theo glucose là $70\%$ và $1$ mol glucose phản ứng tạo tối đa $2$ mol $\mathrm{Ag}$. Để tráng $500$ ruột phích, xưởng cần dùng bao nhiêu gam glucose? (Cho nguyên tử khối: H = 1; C = 12; O = 16; Ag = 108. Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "450",
      steps: [
        r`Khối lượng bạc cần: $500 \cdot 0{,}756 = 378$ gam, nên $n_{\mathrm{Ag}} = \dfrac{378}{108} = 3{,}5$ mol.`,
        r`Số mol glucose phản ứng: $n = \dfrac{3{,}5}{2} = 1{,}75$ mol.`,
        r`Hiệu suất $70\%$ nên số mol glucose cần dùng: $\dfrac{1{,}75}{0{,}7} = 2{,}5$ mol.`,
        r`$m_{\text{glucose}} = 2{,}5 \cdot 180 = 450$ gam.`,
      ],
    },
    {
      q: r`Kết quả phân tích một mẫu nước giếng được ghi trong bảng (nồng độ tính bằng mg/L). Một xưởng giặt cần làm mềm $5\ \mathrm{m^3}$ nước này bằng soda $\mathrm{Na_2CO_3}$ để kết tủa hết ion $\mathrm{Ca^{2+}}$ và $\mathrm{Mg^{2+}}$ ở dạng $\mathrm{CaCO_3}$ và $\mathrm{MgCO_3}$. Khối lượng $\mathrm{Na_2CO_3}$ tối thiểu cần dùng là bao nhiêu gam? (Cho nguyên tử khối: C = 12; O = 16; Na = 23; Mg = 24; Ca = 40. Làm tròn kết quả đến hàng đơn vị.)`,
      table: {
        head: [r`Ion`, r`$\mathrm{Ca^{2+}}$`, r`$\mathrm{Mg^{2+}}$`, r`$\mathrm{HCO_3^-}$`, r`$\mathrm{Cl^-}$`, r`$\mathrm{SO_4^{2-}}$`],
        rows: [[r`Nồng độ (mg/L)`, r`$60{,}0$`, r`$28{,}8$`, r`$183{,}0$`, r`$49{,}7$`, r`$48{,}0$`]],
      },
      answer: "1431",
      steps: [
        r`Trong $1$ lít nước: $n_{\mathrm{Ca^{2+}}} = \dfrac{60{,}0}{40} = 1{,}5$ mmol; $n_{\mathrm{Mg^{2+}}} = \dfrac{28{,}8}{24} = 1{,}2$ mmol. Tổng: $2{,}7$ mmol.`,
        r`$5\ \mathrm{m^3} = 5000$ lít, nên tổng số mol hai ion là $2{,}7 \cdot 5000 = 13\,500$ mmol $= 13{,}5$ mol.`,
        r`$\mathrm{M^{2+} + CO_3^{2-} \to MCO_3}$ (M là Ca, Mg), nên $n_{\mathrm{Na_2CO_3}} = 13{,}5$ mol.`,
        r`$m_{\mathrm{Na_2CO_3}} = 13{,}5 \cdot 106 = 1431$ gam.`,
      ],
    },
    {
      q: r`Để hàn đường ray, người ta đốt hỗn hợp tecmit gồm $2{,}16$ kg bột nhôm và $8{,}00$ kg $\mathrm{Fe_2O_3}$. Phản ứng: $\mathrm{2Al}(s) + \mathrm{Fe_2O_3}(s) \to \mathrm{Al_2O_3}(s) + \mathrm{2Fe}(s)$. Dùng enthalpy tạo thành chuẩn trong bảng và giả sử phản ứng xảy ra hoàn toàn, nhiệt lượng tỏa ra ở điều kiện chuẩn là bao nhiêu megajun (MJ)? (Cho $1$ MJ $= 1000$ kJ; nguyên tử khối: O = 16; Al = 27; Fe = 56. Làm tròn kết quả đến hàng đơn vị.)`,
      table: {
        head: [r`Chất`, r`$\mathrm{Fe_2O_3}(s)$`, r`$\mathrm{Al_2O_3}(s)$`],
        rows: [[r`$\Delta_f H^\circ_{298}$ (kJ/mol)`, r`$-824{,}2$`, r`$-1675{,}7$`]],
      },
      answer: "34",
      steps: [
        r`Đơn chất $\mathrm{Al}$, $\mathrm{Fe}$ có $\Delta_f H^\circ_{298} = 0$, nên $\Delta_r H^\circ_{298} = -1675{,}7 - (-824{,}2) = -851{,}5$ kJ.`,
        r`$n_{\mathrm{Al}} = \dfrac{2160}{27} = 80$ mol; $n_{\mathrm{Fe_2O_3}} = \dfrac{8000}{160} = 50$ mol.`,
        r`$80$ mol $\mathrm{Al}$ chỉ cần $40$ mol $\mathrm{Fe_2O_3}$, nên $\mathrm{Fe_2O_3}$ dư, tính theo $\mathrm{Al}$.`,
        r`Cứ $2$ mol $\mathrm{Al}$ phản ứng tỏa ra $851{,}5$ kJ. Với $80$ mol $\mathrm{Al}$: $Q = \dfrac{80}{2} \cdot 851{,}5 = 34\,060$ kJ.`,
        r`$Q = 34{,}06$ MJ, làm tròn thành $34$ MJ.`,
      ],
    },
    {
      q: r`Một chi tiết máy bằng thép có tổng diện tích bề mặt $500\ \mathrm{cm^2}$ được mạ nickel trong bể mạ như hình bên. Lớp mạ cần dày đều $0{,}02$ mm. Biết khối lượng riêng của nickel là $8{,}9\ \mathrm{g/cm^3}$, cường độ dòng điện không đổi $I = 5$ A và hiệu suất dòng điện là $80\%$ (chỉ $80\%$ điện lượng dùng để khử $\mathrm{Ni^{2+}}$ thành $\mathrm{Ni}$ bám trên chi tiết). Thời gian mạ là bao nhiêu phút? (Cho $F = 96\,500$ C/mol; nguyên tử khối: Ni = 59. Làm tròn kết quả đến hàng đơn vị.)`,
      figure: BE_MA_NICKEL,
      answer: "121",
      steps: [
        r`Thể tích lớp mạ: $V = 500 \cdot 0{,}002 = 1{,}0\ \mathrm{cm^3}$ (đổi $0{,}02$ mm $= 0{,}002$ cm).`,
        r`Khối lượng nickel: $m = 1{,}0 \cdot 8{,}9 = 8{,}9$ gam.`,
        r`Ở cathode (chi tiết thép): $\mathrm{Ni^{2+} + 2e \to Ni}$, nên $n_e = 2 \cdot \dfrac{8{,}9}{59} \approx 0{,}3017$ mol.`,
        r`Điện lượng có ích: $q = n_e \cdot F \approx 29\,114$ C. Điện lượng thực tế phải cấp: $\dfrac{29\,114}{0{,}8} \approx 36\,392$ C.`,
        r`Thời gian: $t = \dfrac{36\,392}{5} \approx 7278$ giây $\approx 121{,}3$ phút.`,
        r`Làm tròn đến hàng đơn vị: $121$ phút.`,
      ],
    },
  ],
};

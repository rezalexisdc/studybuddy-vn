// Đề thi thử tốt nghiệp THPT môn Hóa học, số 3 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Quy ước môn Hóa học: xem NOTES.md cùng thư mục.
const r = String.raw;

// Đường cong chuẩn độ 10,0 mL HCl bằng NaOH 0,10 M: điểm tương đương ở V = 12,5 mL, pH = 7.
const DUONG_CONG_CHUAN_DO = `<svg viewBox="0 0 320 235" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M45 20 V195 H305"/>
<path d="M41 26 L45 18 L49 26 M299 191 L307 195 L299 199"/>
<path d="M70 195 v4 M95 195 v6 M120 195 v4 M145 195 v6 M170 195 v4 M195 195 v6 M220 195 v4 M245 195 v6 M270 195 v4 M295 195 v6 M39 171 h6 M39 147 h6 M39 123 h6 M39 111 h6 M39 99 h6 M39 75 h6 M39 51 h6 M39 27 h6" stroke-width="1"/>
<path d="M45 111 H170 V195" stroke-dasharray="4 3" stroke-width="1"/>
<path d="M45 184 C100 180 150 174 165 163 C169 158 170 140 170 111 C170 80 171 66 175 59 C185 53 220 48 295 44" stroke-width="2"/>
<circle cx="170" cy="111" r="3" fill="currentColor"/>
<g fill="currentColor" stroke="none">
<text x="34" y="199" text-anchor="end">0</text><text x="34" y="175" text-anchor="end">2</text><text x="34" y="151" text-anchor="end">4</text><text x="34" y="127" text-anchor="end">6</text><text x="34" y="115" text-anchor="end">7</text><text x="34" y="103" text-anchor="end">8</text><text x="34" y="79" text-anchor="end">10</text><text x="34" y="55" text-anchor="end">12</text><text x="34" y="31" text-anchor="end">14</text>
<text x="95" y="214" text-anchor="middle">5</text><text x="145" y="214" text-anchor="middle">10</text><text x="170" y="214" text-anchor="middle" font-size="11">12,5</text><text x="195" y="214" text-anchor="middle">15</text><text x="245" y="214" text-anchor="middle">20</text><text x="295" y="214" text-anchor="middle">25</text>
<text x="52" y="16">pH</text>
<text x="305" y="231" text-anchor="end">Thể tích dung dịch NaOH (mL)</text>
</g></svg>`;

// Bể điện phân nhôm oxide nóng chảy: anode than chì nhúng từ trên xuống, cathode than chì lót đáy bể.
const BE_DIEN_PHAN_NHOM = `<svg viewBox="0 0 320 225" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M40 70 V190 H280 V70" stroke-width="7" opacity="0.45"/>
<path d="M44 95 H85 M135 95 H185 M235 95 H276" stroke-dasharray="4 3" stroke-width="1"/>
<path d="M44 165 H276"/>
<rect x="85" y="50" width="50" height="85" fill="currentColor" fill-opacity="0.15"/>
<rect x="185" y="50" width="50" height="85" fill="currentColor" fill-opacity="0.15"/>
<path d="M110 50 V28 H210 V50 M160 28 V20"/>
<g fill="currentColor" stroke="none">
<text x="160" y="14" text-anchor="middle">anode than chì (+)</text>
<text x="160" y="154" text-anchor="middle">Al<tspan baseline-shift="sub" font-size="9">2</tspan>O<tspan baseline-shift="sub" font-size="9">3</tspan> tan trong cryolite nóng chảy</text>
<text x="160" y="182" text-anchor="middle">nhôm lỏng</text>
<text x="160" y="214" text-anchor="middle">cathode than chì lót đáy bể (−)</text>
</g></svg>`;

export default {
  part1: [
    {
      q: r`Nguyên tử sulfur có $Z = 16$. Trong bảng tuần hoàn, sulfur nằm ở`,
      options: [r`chu kì 2, nhóm VIA.`, r`chu kì 3, nhóm IVA.`, r`chu kì 3, nhóm VIA.`, r`chu kì 3, nhóm VIB.`],
      answer: 2,
      explain: r`Cấu hình electron: $1s^2 2s^2 2p^6 3s^2 3p^4$. Có 3 lớp electron nên ở chu kì 3. Lớp ngoài cùng có $6$ electron và electron cuối cùng điền vào phân lớp $p$ nên thuộc nhóm VIA.`,
    },
    {
      q: r`Để lấy tinh dầu sả, người ta đun thân và lá sả với nước. Hơi nước bay lên kéo theo tinh dầu, đi qua ống sinh hàn rồi ngưng tụ thành hai lớp chất lỏng. Phương pháp tách tinh dầu ra khỏi thân, lá sả trong cách làm trên là`,
      options: [r`chưng cất lôi cuốn hơi nước.`, r`kết tinh lại.`, r`sắc kí cột.`, r`lọc.`],
      answer: 0,
      explain: r`Tinh dầu không tan trong nước nhưng bay hơi cùng hơi nước ở nhiệt độ thấp hơn nhiệt độ sôi của nó. Dùng hơi nước kéo tinh dầu ra rồi ngưng tụ là chưng cất lôi cuốn hơi nước.`,
    },
    {
      q: r`Đun nóng ethyl propionate với dung dịch $\mathrm{NaOH}$ dư đến khi phản ứng xảy ra hoàn toàn. Muối thu được là`,
      options: [r`$\mathrm{CH_3COONa}$`, r`$\mathrm{HCOONa}$`, r`$\mathrm{C_2H_5ONa}$`, r`$\mathrm{C_2H_5COONa}$`],
      answer: 3,
      explain: r`Ethyl propionate là $\mathrm{C_2H_5COOC_2H_5}$. Phản ứng: $\mathrm{C_2H_5COOC_2H_5 + NaOH \xrightarrow{t^\circ} C_2H_5COONa + C_2H_5OH}$. Muối là sodium propionate. Ethanol không tác dụng với $\mathrm{NaOH}$ nên không có $\mathrm{C_2H_5ONa}$.`,
    },
    {
      q: r`Cellulose là thành phần chính của sợi bông, có mạch không phân nhánh. Phân tử cellulose được tạo thành từ nhiều đơn vị`,
      options: [r`$\alpha$-glucose.`, r`$\beta$-glucose.`, r`$\beta$-fructose.`, r`$\alpha$-glucose và $\beta$-fructose.`],
      answer: 1,
      explain: r`Cellulose gồm các đơn vị $\beta$-glucose nối với nhau bằng liên kết $\beta$-1,4-glycoside. Tinh bột mới tạo từ $\alpha$-glucose; saccharose gồm một đơn vị $\alpha$-glucose và một đơn vị $\beta$-fructose.`,
    },
    {
      q: r`Tơ nào sau đây thuộc loại tơ bán tổng hợp (tơ nhân tạo)?`,
      options: [r`Tơ tằm`, r`Tơ visco`, r`Tơ nylon-6,6`, r`Tơ nitron`],
      answer: 1,
      explain: r`Tơ visco được chế tạo từ cellulose (polymer thiên nhiên) qua xử lí hóa học nên là tơ bán tổng hợp. Tơ tằm là tơ thiên nhiên; nylon-6,6 và nitron là tơ tổng hợp.`,
    },
    {
      q: r`Dây tóc của bóng đèn sợi đốt nóng tới hơn $2\,000\,^\circ\mathrm{C}$ khi đèn sáng, nên phải làm bằng kim loại có nhiệt độ nóng chảy cao nhất. Kim loại đó là`,
      options: [r`đồng.`, r`nhôm.`, r`sắt.`, r`tungsten.`],
      answer: 3,
      explain: r`Tungsten ($\mathrm{W}$) nóng chảy ở khoảng $3\,400\,^\circ\mathrm{C}$, cao nhất trong các kim loại. Đồng, nhôm và sắt đều nóng chảy ở dưới $1\,600\,^\circ\mathrm{C}$.`,
    },
    {
      q: r`Nhúng đầu dây platinum sạch vào dung dịch muối X rồi đưa vào ngọn lửa đèn khí không màu, thấy ngọn lửa có màu vàng. X là muối của kim loại nào sau đây?`,
      options: [r`Sodium`, r`Potassium`, r`Lithium`, r`Calcium`],
      answer: 0,
      explain: r`Hợp chất của sodium cho ngọn lửa màu vàng. Potassium cho màu tím, lithium cho màu đỏ tía, calcium cho màu đỏ cam.`,
    },
    {
      q: r`Nguyên tử sắt ($Z = 26$) có cấu hình electron $[\mathrm{Ar}]3d^6 4s^2$. Cấu hình electron của ion $\mathrm{Fe^{2+}}$ là`,
      options: [r`$[\mathrm{Ar}]3d^4 4s^2$`, r`$[\mathrm{Ar}]3d^5 4s^1$`, r`$[\mathrm{Ar}]3d^6$`, r`$[\mathrm{Ar}]3d^5$`],
      answer: 2,
      explain: r`Khi tạo ion dương, nguyên tử kim loại chuyển tiếp nhường electron ở phân lớp $4s$ trước. Mất $2$ electron $4s$, sắt thành $\mathrm{Fe^{2+}}$: $[\mathrm{Ar}]3d^6$. Cấu hình $[\mathrm{Ar}]3d^5$ là của $\mathrm{Fe^{3+}}$.`,
    },
    {
      q: r`Trong tháp tổng hợp ammonia có cân bằng: $\mathrm{N_2}(g) + \mathrm{3H_2}(g) \rightleftharpoons \mathrm{2NH_3}(g)$, $\Delta_r H^\circ_{298} = -92$ kJ. Thay đổi nào sau đây làm cân bằng chuyển dịch theo chiều tạo ra $\mathrm{NH_3}$?`,
      options: [
        r`Tăng nhiệt độ của tháp.`,
        r`Tăng áp suất của hệ.`,
        r`Thêm chất xúc tác sắt.`,
        r`Lấy bớt khí $\mathrm{N_2}$ ra khỏi hệ.`,
      ],
      answer: 1,
      explain: r`Vế trái có $4$ mol khí, vế phải có $2$ mol khí. Tăng áp suất, cân bằng chuyển dịch theo chiều giảm số mol khí, tức chiều thuận. Tăng nhiệt độ hay lấy bớt $\mathrm{N_2}$ làm cân bằng chuyển dịch theo chiều nghịch. Chất xúc tác chỉ giúp nhanh đạt cân bằng.`,
    },
    {
      q: r`Trong hang động đá vôi, nước nhỏ giọt từ trần hang qua hàng nghìn năm tạo thành thạch nhũ. Phản ứng nào sau đây giải thích sự tạo thành thạch nhũ?`,
      options: [
        r`$\mathrm{CaCO_3 + CO_2 + H_2O \to Ca(HCO_3)_2}$`,
        r`$\mathrm{CaO + CO_2 \to CaCO_3}$`,
        r`$\mathrm{Ca(OH)_2 + CO_2 \to CaCO_3 + H_2O}$`,
        r`$\mathrm{Ca(HCO_3)_2 \to CaCO_3 + CO_2 + H_2O}$`,
      ],
      answer: 3,
      explain: r`Nước trong hang hòa tan $\mathrm{Ca(HCO_3)_2}$. Khi giọt nước treo trên trần hang, $\mathrm{CO_2}$ thoát ra, $\mathrm{Ca(HCO_3)_2}$ phân hủy và để lại $\mathrm{CaCO_3}$ rắn, tích dần thành thạch nhũ. Phản ứng $\mathrm{CaCO_3 + CO_2 + H_2O}$ là chiều ngược lại: nước mưa hòa tan đá vôi, tạo ra hang động.`,
    },
    {
      q: r`Để bảo vệ vỏ tàu biển bằng thép, người ta gắn các tấm kẽm vào phần vỏ tàu ngâm trong nước biển. Phát biểu nào sau đây đúng?`,
      options: [
        r`Kẽm là cathode nên không bị ăn mòn.`,
        r`Thép là anode, sắt bị oxi hóa thành $\mathrm{Fe^{2+}}$.`,
        r`Kẽm là anode, bị oxi hóa thành $\mathrm{Zn^{2+}}$, nhờ đó thép được bảo vệ.`,
        r`Electron di chuyển từ vỏ thép sang tấm kẽm.`,
      ],
      answer: 2,
      explain: r`Kẽm có tính khử mạnh hơn sắt. Trong nước biển (dung dịch chất điện li), kẽm là anode và bị ăn mòn: $\mathrm{Zn \to Zn^{2+} + 2e}$. Electron chuyển từ kẽm sang thép, thép là cathode nên không bị ăn mòn. Khi tấm kẽm mòn hết, người ta thay tấm mới.`,
    },
    {
      q: r`Cho thế điện cực chuẩn của một số cặp oxi hóa – khử trong bảng. Ở điều kiện chuẩn, phát biểu nào sau đây đúng?`,
      table: {
        head: [
          r`Cặp oxi hóa – khử`,
          r`$\mathrm{Zn^{2+}/Zn}$`,
          r`$\mathrm{Fe^{2+}/Fe}$`,
          r`$\mathrm{Cu^{2+}/Cu}$`,
          r`$\mathrm{Fe^{3+}/Fe^{2+}}$`,
          r`$\mathrm{Ag^+/Ag}$`,
        ],
        rows: [[r`$E^\circ$ (V)`, r`$-0{,}76$`, r`$-0{,}44$`, r`$+0{,}34$`, r`$+0{,}77$`, r`$+0{,}80$`]],
      },
      options: [
        r`Đồng khử được ion $\mathrm{Fe^{3+}}$ thành ion $\mathrm{Fe^{2+}}$.`,
        r`Sắt khử được ion $\mathrm{Zn^{2+}}$ thành kẽm.`,
        r`Bạc khử được ion $\mathrm{Cu^{2+}}$ thành đồng.`,
        r`Ion $\mathrm{Fe^{2+}}$ khử được ion $\mathrm{Cu^{2+}}$ thành đồng.`,
      ],
      answer: 0,
      steps: [
        r`Quy tắc: dạng khử của cặp có $E^\circ$ nhỏ hơn khử được dạng oxi hóa của cặp có $E^\circ$ lớn hơn.`,
        r`$E^\circ_{\mathrm{Cu^{2+}/Cu}} = +0{,}34 < E^\circ_{\mathrm{Fe^{3+}/Fe^{2+}}} = +0{,}77$ nên $\mathrm{Cu + 2Fe^{3+} \to Cu^{2+} + 2Fe^{2+}}$ xảy ra.`,
        r`Sắt ($-0{,}44$) không khử được $\mathrm{Zn^{2+}}$ ($-0{,}76$). Bạc ($+0{,}80$) không khử được $\mathrm{Cu^{2+}}$ ($+0{,}34$).`,
        r`$\mathrm{Fe^{2+}}$ là dạng khử của cặp $\mathrm{Fe^{3+}/Fe^{2+}}$ ($+0{,}77$), lớn hơn $+0{,}34$ nên không khử được $\mathrm{Cu^{2+}}$.`,
        r`Vậy chỉ có phát biểu về đồng và $\mathrm{Fe^{3+}}$ đúng.`,
      ],
    },
    {
      q: r`Điểm đẳng điện (pI) là giá trị pH mà tại đó amino acid tồn tại chủ yếu ở dạng ion lưỡng cực, có tổng điện tích bằng 0. Nhỏ hỗn hợp ba amino acid trong bảng lên giấy tẩm dung dịch đệm có $\mathrm{pH} = 6{,}0$ rồi đặt trong điện trường. Phát biểu nào sau đây đúng?`,
      table: {
        head: [r`Amino acid`, r`Glutamic acid`, r`Alanine`, r`Lysine`],
        rows: [[r`pI`, r`$3{,}2$`, r`$6{,}0$`, r`$9{,}7$`]],
      },
      options: [
        r`Cả ba amino acid đều di chuyển về phía cực âm.`,
        r`Glutamic acid di chuyển về cực dương, lysine di chuyển về cực âm, alanine hầu như không di chuyển.`,
        r`Glutamic acid di chuyển về cực âm, lysine di chuyển về cực dương, alanine hầu như không di chuyển.`,
        r`Cả ba amino acid đều không di chuyển vì chúng là ion lưỡng cực.`,
      ],
      answer: 1,
      steps: [
        r`Khi pH của môi trường lớn hơn pI, amino acid nhường $\mathrm{H^+}$ và tồn tại chủ yếu ở dạng anion. Khi pH nhỏ hơn pI, nó ở dạng cation.`,
        r`Glutamic acid: $6{,}0 > 3{,}2$ nên ở dạng anion, di chuyển về cực dương.`,
        r`Lysine: $6{,}0 < 9{,}7$ nên ở dạng cation, di chuyển về cực âm.`,
        r`Alanine: $\mathrm{pH} = \mathrm{pI}$ nên ở dạng ion lưỡng cực, tổng điện tích bằng 0, hầu như không di chuyển.`,
      ],
    },
    {
      q: r`Trong phương pháp Solvay sản xuất soda, người ta sục khí $\mathrm{CO_2}$ vào dung dịch $\mathrm{NaCl}$ bão hòa đã hòa tan $\mathrm{NH_3}$: $\mathrm{NaCl + NH_3 + CO_2 + H_2O \rightleftharpoons NaHCO_3 + NH_4Cl}$. Bảng dưới cho độ tan của các muối ở $20\,^\circ\mathrm{C}$. Phát biểu nào sau đây đúng?`,
      table: {
        head: [r`Muối`, r`$\mathrm{NaCl}$`, r`$\mathrm{NH_4HCO_3}$`, r`$\mathrm{NaHCO_3}$`, r`$\mathrm{NH_4Cl}$`],
        rows: [[r`Độ tan (g/100 g nước)`, r`$35{,}9$`, r`$21{,}7$`, r`$9{,}6$`, r`$37{,}2$`]],
      },
      options: [
        r`$\mathrm{NaHCO_3}$ tách ra vì đây là chất không tan trong nước.`,
        r`$\mathrm{NH_4Cl}$ kết tinh trước vì có độ tan lớn nhất.`,
        r`$\mathrm{NaHCO_3}$ kết tinh trước vì có độ tan nhỏ nhất trong bốn muối.`,
        r`Nung $\mathrm{NaHCO_3}$ thu được sản phẩm soda là $\mathrm{NaOH}$.`,
      ],
      answer: 2,
      explain: r`Trong dung dịch có các ion $\mathrm{Na^+}$, $\mathrm{NH_4^+}$, $\mathrm{Cl^-}$, $\mathrm{HCO_3^-}$. Muối có độ tan nhỏ nhất là $\mathrm{NaHCO_3}$ ($9{,}6$ g/100 g nước) nên bão hòa và kết tinh trước. $\mathrm{NaHCO_3}$ vẫn tan được trong nước, chỉ là tan ít hơn ba muối kia. Nung $\mathrm{NaHCO_3}$ thu được soda $\mathrm{Na_2CO_3}$: $\mathrm{2NaHCO_3 \xrightarrow{t^\circ} Na_2CO_3 + CO_2 + H_2O}$.`,
    },
    {
      q: r`Một món ăn để ở $30\,^\circ\mathrm{C}$ thì bị ôi sau $8$ giờ. Giả sử các phản ứng làm ôi thức ăn có hệ số nhiệt độ Van't Hoff $\gamma = 2$ (tốc độ phản ứng tăng $2$ lần khi nhiệt độ tăng thêm $10\,^\circ\mathrm{C}$). Nếu bảo quản trong ngăn mát tủ lạnh ở $0\,^\circ\mathrm{C}$, món ăn đó bị ôi sau khoảng`,
      options: [r`$16$ giờ.`, r`$24$ giờ.`, r`$48$ giờ.`, r`$64$ giờ.`],
      answer: 3,
      steps: [
        r`Nhiệt độ giảm $30\,^\circ\mathrm{C}$, tức là giảm $3$ lần, mỗi lần $10\,^\circ\mathrm{C}$.`,
        r`Tốc độ phản ứng giảm $\gamma^3 = 2^3 = 8$ lần.`,
        r`Tốc độ giảm $8$ lần thì thời gian để thức ăn ôi dài gấp $8$ lần.`,
        r`Thời gian: $8 \cdot 8 = 64$ giờ.`,
      ],
    },
    {
      q: r`Ester X có công thức phân tử $\mathrm{C_4H_8O_2}$. Xà phòng hóa hoàn toàn $8{,}8$ gam X bằng dung dịch $\mathrm{NaOH}$ vừa đủ, cô cạn dung dịch thu được $9{,}6$ gam muối khan. Tên gọi của X là (cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23)`,
      options: [r`methyl propionate.`, r`ethyl acetate.`, r`propyl formate.`, r`isopropyl formate.`],
      answer: 0,
      steps: [
        r`$M_X = 88$ g/mol nên $n_X = \dfrac{8{,}8}{88} = 0{,}1$ mol.`,
        r`Ester đơn chức: $\mathrm{RCOOR' + NaOH \to RCOONa + R'OH}$, nên $n_{\text{muối}} = 0{,}1$ mol.`,
        r`$M_{\mathrm{RCOONa}} = \dfrac{9{,}6}{0{,}1} = 96$ g/mol, suy ra $M_{\mathrm{R}} = 96 - 67 = 29$: R là $\mathrm{C_2H_5{-}}$.`,
        r`Muối là $\mathrm{C_2H_5COONa}$ nên X là $\mathrm{C_2H_5COOCH_3}$: methyl propionate.`,
      ],
    },
    {
      q: r`Để tráng lớp bạc cho một ruột phích, người ta dùng phản ứng của glucose với thuốc thử Tollens: $1$ mol glucose tạo ra $2$ mol $\mathrm{Ag}$. Mỗi ruột phích cần $4{,}32$ gam bạc và hiệu suất phản ứng tính theo glucose là $80\%$. Khối lượng glucose cần dùng cho một ruột phích là (cho nguyên tử khối: H = 1; C = 12; O = 16; Ag = 108)`,
      options: [r`$3{,}60$ gam.`, r`$2{,}88$ gam.`, r`$4{,}50$ gam.`, r`$9{,}00$ gam.`],
      answer: 2,
      steps: [
        r`$n_{\mathrm{Ag}} = \dfrac{4{,}32}{108} = 0{,}04$ mol.`,
        r`Số mol glucose đã phản ứng: $\dfrac{0{,}04}{2} = 0{,}02$ mol, ứng với $0{,}02 \cdot 180 = 3{,}60$ gam.`,
        r`Chỉ $80\%$ lượng glucose đem dùng tạo ra bạc, nên phải lấy nhiều hơn: $m = \dfrac{3{,}60}{0{,}8}$.`,
        r`$m = 4{,}50$ gam.`,
      ],
    },
    {
      q: r`Một học sinh lấy $10{,}0$ mL dung dịch $\mathrm{HCl}$ chưa biết nồng độ rồi thêm dần dung dịch $\mathrm{NaOH}$ $0{,}10$ M, đo pH sau mỗi lần thêm và vẽ được đồ thị như hình bên. Nồng độ của dung dịch $\mathrm{HCl}$ ban đầu là`,
      figure: DUONG_CONG_CHUAN_DO,
      options: [r`$0{,}080$ M`, r`$0{,}125$ M`, r`$0{,}100$ M`, r`$0{,}250$ M`],
      answer: 1,
      steps: [
        r`Điểm tương đương nằm giữa bước nhảy pH, tại $\mathrm{pH} = 7$ (acid mạnh tác dụng với base mạnh).`,
        r`Trên đồ thị, điểm này ứng với vạch chia nằm chính giữa $10$ và $15$ mL: $V_{\mathrm{NaOH}} = 12{,}5$ mL.`,
        r`$\mathrm{HCl + NaOH \to NaCl + H_2O}$ nên $n_{\mathrm{HCl}} = n_{\mathrm{NaOH}} = 0{,}10 \cdot 12{,}5 = 1{,}25$ mmol.`,
        r`$C_{\mathrm{HCl}} = \dfrac{1{,}25}{10{,}0} = 0{,}125$ M.`,
      ],
    },
  ],

  part2: [
    {
      q: r`Một nhà máy sản xuất ethanol sinh học từ sắn lát khô chứa $64{,}8\%$ tinh bột về khối lượng (phần còn lại không tạo ra ethanol). Giai đoạn 1: thủy phân tinh bột bằng enzyme thành glucose, hiệu suất $90\%$. Giai đoạn 2: lên men glucose thành ethanol, hiệu suất $80\%$. Sau đó ethanol được tách ra, làm khan rồi pha vào xăng tạo xăng E5 (ethanol chiếm $5\%$ thể tích). Cho khối lượng riêng của ethanol là $0{,}789$ g/mL; nguyên tử khối: H = 1; C = 12; O = 16.`,
      statements: [
        {
          text: r`Thủy phân hoàn toàn tinh bột thu được glucose.`,
          answer: true,
          explain: r`Tinh bột gồm các đơn vị $\alpha$-glucose. Khi thủy phân hoàn toàn (xúc tác acid hoặc enzyme): $\mathrm{(C_6H_{10}O_5)_n + nH_2O \to nC_6H_{12}O_6}$.`,
        },
        {
          text: r`Ở giai đoạn 2, cứ $1$ mol glucose lên men hoàn toàn thì tạo ra $2$ mol ethanol và $1$ mol khí $\mathrm{CO_2}$.`,
          answer: false,
          explain: r`Phương trình lên men: $\mathrm{C_6H_{12}O_6 \xrightarrow{enzyme} 2C_2H_5OH + 2CO_2}$. Một mol glucose tạo ra $2$ mol ethanol và $2$ mol $\mathrm{CO_2}$.`,
        },
        {
          text: r`Hiệu suất của cả quá trình từ tinh bột đến ethanol là $72\%$.`,
          answer: true,
          steps: [
            r`Hai giai đoạn nối tiếp nhau: sản phẩm của giai đoạn 1 là nguyên liệu của giai đoạn 2.`,
            r`Hiệu suất chung bằng tích hiệu suất các giai đoạn: $H = 0{,}90 \cdot 0{,}80 = 0{,}72$.`,
            r`Vậy $H = 72\%$. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Lượng ethanol thu được từ $1$ tấn sắn lát khô pha được khoảng $6\,700$ lít xăng E5.`,
          answer: true,
          steps: [
            r`Khối lượng tinh bột: $1000 \cdot 64{,}8\% = 648$ kg, ứng với $\dfrac{648}{162} = 4$ kmol mắt xích $\mathrm{C_6H_{10}O_5}$.`,
            r`Sơ đồ: $\mathrm{C_6H_{10}O_5 \to C_6H_{12}O_6 \to 2C_2H_5OH}$. Nếu hiệu suất $100\%$ thì được $8$ kmol ethanol.`,
            r`Với hiệu suất chung $72\%$: $m = 8 \cdot 46 \cdot 0{,}72 = 264{,}96$ kg.`,
            r`Thể tích ethanol: $V = \dfrac{264{,}96}{0{,}789} \approx 335{,}8$ lít.`,
            r`Ethanol chiếm $5\%$ thể tích xăng E5: $V_{\text{E5}} = \dfrac{335{,}8}{0{,}05} \approx 6\,716$ lít, tức khoảng $6\,700$ lít. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Trong công nghiệp, nhôm được sản xuất bằng cách điện phân $\mathrm{Al_2O_3}$ nóng chảy có mặt cryolite ($\mathrm{Na_3AlF_6}$) ở khoảng $950\,^\circ\mathrm{C}$ trong bể như hình bên. Hai điện cực đều làm bằng than chì. Một bể điện phân hoạt động với dòng điện không đổi $I = 193\,000$ A, hiệu suất điện phân (hiệu suất dòng) là $90\%$. Cho hằng số Faraday $F = 96\,500$ C/mol; nguyên tử khối: C = 12; O = 16; Al = 27.`,
      figure: BE_DIEN_PHAN_NHOM,
      statements: [
        {
          text: r`Ở cathode (cực âm) xảy ra quá trình oxi hóa ion $\mathrm{Al^{3+}}$ thành $\mathrm{Al}$.`,
          answer: false,
          explain: r`Ở cathode, ion $\mathrm{Al^{3+}}$ nhận electron: $\mathrm{Al^{3+} + 3e \to Al}$. Nhận electron là quá trình khử, không phải oxi hóa. Nhôm lỏng nặng hơn nên lắng xuống đáy bể.`,
        },
        {
          text: r`Cryolite giúp hạ nhiệt độ nóng chảy của $\mathrm{Al_2O_3}$, nhờ đó tiết kiệm năng lượng.`,
          answer: true,
          explain: r`$\mathrm{Al_2O_3}$ nóng chảy ở trên $2\,000\,^\circ\mathrm{C}$. Khi hòa tan trong cryolite nóng chảy, hỗn hợp nóng chảy ở khoảng $950\,^\circ\mathrm{C}$. Cryolite còn làm tăng độ dẫn điện và tạo lớp chất lỏng nổi lên trên, che cho nhôm lỏng không bị oxi hóa.`,
        },
        {
          text: r`Nếu toàn bộ oxygen sinh ra ở anode đều đốt cháy than chì thành $\mathrm{CO_2}$ thì để sản xuất $1$ tấn nhôm, anode bị tiêu hao khoảng $333$ kg carbon.`,
          answer: true,
          steps: [
            r`Ở anode: $\mathrm{2O^{2-} \to O_2 + 4e}$. Ở nhiệt độ cao, $\mathrm{O_2}$ đốt cháy anode: $\mathrm{C + O_2 \to CO_2}$. Vì thế anode mòn dần và phải thay định kì.`,
            r`Phương trình chung: $\mathrm{2Al_2O_3 + 3C \to 4Al + 3CO_2}$.`,
            r`Cứ $4 \cdot 27 = 108$ gam nhôm thì mất $3 \cdot 12 = 36$ gam carbon.`,
            r`Với $1$ tấn nhôm: $m_{\mathrm{C}} = 1000 \cdot \dfrac{36}{108} \approx 333$ kg. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Trong $24$ giờ, bể điện phân trên sản xuất được khoảng $1{,}56$ tấn nhôm.`,
          answer: false,
          steps: [
            r`Thời gian: $t = 24 \cdot 3600 = 86\,400$ giây.`,
            r`Số mol electron: $n_e = \dfrac{I t}{F} = \dfrac{193\,000 \cdot 86\,400}{96\,500} = 172\,800$ mol.`,
            r`$\mathrm{Al^{3+} + 3e \to Al}$ nên theo lí thuyết $n_{\mathrm{Al}} = \dfrac{172\,800}{3} = 57\,600$ mol, tức $57\,600 \cdot 27 = 1\,555\,200$ gam $\approx 1{,}56$ tấn.`,
            r`Hiệu suất chỉ $90\%$: $m_{\mathrm{Al}} = 1{,}5552 \cdot 0{,}9 \approx 1{,}40$ tấn.`,
            r`Vậy bể sản xuất được khoảng $1{,}40$ tấn nhôm. Số $1{,}56$ tấn là do chưa tính hiệu suất. Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Mùi tanh của cá chủ yếu do một số amine gây ra, trong đó có trimethylamine $\mathrm{(CH_3)_3N}$. Khi nấu canh cá, người ta thường thêm chất chua như giấm, me, khế để giảm mùi tanh. Bảng dưới cho pH của ba dung dịch cùng nồng độ $0{,}1$ M ở $25\,^\circ\mathrm{C}$.`,
      table: {
        head: [r`Dung dịch $0{,}1$ M`, r`Methylamine`, r`Ammonia`, r`Aniline`],
        rows: [[r`pH`, r`$11{,}8$`, r`$11{,}1$`, r`$8{,}8$`]],
      },
      statements: [
        {
          text: r`Trimethylamine là amine bậc ba.`,
          answer: true,
          explain: r`Trong $\mathrm{(CH_3)_3N}$, cả ba nguyên tử hydrogen của $\mathrm{NH_3}$ đã được thay bằng gốc methyl, nên đây là amine bậc ba.`,
        },
        {
          text: r`Theo bảng số liệu, lực base tăng dần theo thứ tự: aniline, ammonia, methylamine.`,
          answer: true,
          explain: r`Ba dung dịch cùng nồng độ, dung dịch nào có pH lớn hơn thì base trong đó mạnh hơn. pH tăng dần: $8{,}8 < 11{,}1 < 11{,}8$. Gốc methyl đẩy electron làm tăng lực base; vòng benzene hút electron làm giảm lực base.`,
        },
        {
          text: r`Giấm làm giảm mùi tanh vì acetic acid oxi hóa các amine thành chất không có mùi.`,
          answer: false,
          explain: r`Đây là phản ứng acid – base, không phải phản ứng oxi hóa – khử. Amine là base, nhận $\mathrm{H^+}$ của acetic acid tạo thành muối ammonium: $\mathrm{(CH_3)_3N + CH_3COOH \to (CH_3)_3NH^+ + CH_3COO^-}$. Muối này tan trong nước, không bay hơi nên không còn mùi tanh.`,
        },
        {
          text: r`Trong dung dịch methylamine $0{,}1$ M ở bảng trên, khoảng $6{,}3\%$ số phân tử methylamine đã nhận proton của nước.`,
          answer: true,
          steps: [
            r`Cân bằng: $\mathrm{CH_3NH_2 + H_2O \rightleftharpoons CH_3NH_3^+ + OH^-}$. Mỗi phân tử nhận proton tạo ra một ion $\mathrm{OH^-}$.`,
            r`$\mathrm{pH} = 11{,}8$ nên $\mathrm{pOH} = 14 - 11{,}8 = 2{,}2$.`,
            r`$[\mathrm{OH^-}] = 10^{-2{,}2} \approx 6{,}3 \cdot 10^{-3}$ M.`,
            r`Tỉ lệ methylamine đã nhận proton: $\dfrac{6{,}3 \cdot 10^{-3}}{0{,}1} \cdot 100\% = 6{,}3\%$. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Dung dịch $\mathrm{CuSO_4}$ loãng có màu xanh do phức chất aqua $\mathrm{[Cu(H_2O)_6]^{2+}}$. Một học sinh làm hai thí nghiệm. Thí nghiệm 1: nhỏ từ từ dung dịch $\mathrm{NH_3}$ đến dư vào dung dịch $\mathrm{CuSO_4}$; lúc đầu có kết tủa xanh nhạt, sau đó kết tủa tan, tạo dung dịch màu xanh lam đậm chứa phức $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$. Thí nghiệm 2: thêm dung dịch $\mathrm{HCl}$ đặc vào dung dịch $\mathrm{CuSO_4}$; dung dịch chuyển dần sang màu vàng do có cân bằng $\mathrm{[Cu(H_2O)_6]^{2+} + 4Cl^- \rightleftharpoons [CuCl_4]^{2-} + 6H_2O}$.`,
      statements: [
        {
          text: r`Trong phức chất $\mathrm{[Cu(H_2O)_6]^{2+}}$, nguyên tử trung tâm $\mathrm{Cu^{2+}}$ liên kết với $6$ phối tử $\mathrm{H_2O}$ bằng liên kết cho – nhận và phức có dạng hình học bát diện.`,
          answer: true,
          explain: r`Mỗi phân tử $\mathrm{H_2O}$ dùng một cặp electron chưa liên kết của oxygen để tạo liên kết cho – nhận với $\mathrm{Cu^{2+}}$. Sáu phối tử nằm ở sáu đỉnh của một hình bát diện.`,
        },
        {
          text: r`Ở thí nghiệm 1, khi $\mathrm{NH_3}$ dư, cả $6$ phối tử $\mathrm{H_2O}$ đều bị thay thế và số phối trí của đồng giảm xuống còn $4$.`,
          answer: false,
          explain: r`Phức thu được là $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$: chỉ $4$ phối tử $\mathrm{H_2O}$ bị thay bằng $\mathrm{NH_3}$, còn lại $2$ phối tử $\mathrm{H_2O}$. Nguyên tử trung tâm vẫn liên kết với $4 + 2 = 6$ phối tử nên số phối trí vẫn là $6$.`,
        },
        {
          text: r`Ở thí nghiệm 2, ion $\mathrm{Cu^{2+}}$ bị khử, vì điện tích của phức chất chuyển từ $2+$ thành $2-$.`,
          answer: false,
          steps: [
            r`Gọi số oxi hóa của đồng trong $\mathrm{[CuCl_4]^{2-}}$ là $x$. Mỗi phối tử $\mathrm{Cl^-}$ mang điện tích $-1$.`,
            r`$x + 4 \cdot (-1) = -2$ nên $x = +2$.`,
            r`Số oxi hóa của đồng vẫn là $+2$ như trong $\mathrm{[Cu(H_2O)_6]^{2+}}$. Đây là phản ứng thay thế phối tử, không phải phản ứng oxi hóa – khử.`,
            r`Điện tích của phức đổi dấu chỉ vì phối tử trung hòa $\mathrm{H_2O}$ được thay bằng phối tử mang điện âm $\mathrm{Cl^-}$. Phát biểu sai.`,
          ],
        },
        {
          text: r`Nếu thêm nhiều nước vào dung dịch màu vàng ở thí nghiệm 2 thì dung dịch chuyển dần về màu xanh.`,
          answer: true,
          steps: [
            r`Thêm nước làm nồng độ ion $\mathrm{Cl^-}$ giảm mạnh.`,
            r`Theo nguyên lí Le Chatelier, cân bằng chuyển dịch theo chiều tạo thêm $\mathrm{Cl^-}$, tức chiều nghịch.`,
            r`Phức $\mathrm{[CuCl_4]^{2-}}$ màu vàng chuyển lại thành $\mathrm{[Cu(H_2O)_6]^{2+}}$ màu xanh. Phát biểu đúng.`,
          ],
        },
      ],
    },
  ],

  part3: [
    {
      q: r`Cho các chất: ethylene, acetylene, benzene, toluene, styrene, phenol, ethanol. Có bao nhiêu chất làm mất màu nước bromine ở điều kiện thường?`,
      answer: "4",
      steps: [
        r`Ethylene, acetylene và styrene có liên kết đôi $\mathrm{C{=}C}$ hoặc liên kết ba $\mathrm{C{\equiv}C}$ ngoài vòng benzene nên cộng bromine: $3$ chất.`,
        r`Phenol thế bromine vào vòng benzene ngay ở điều kiện thường, tạo kết tủa trắng 2,4,6-tribromophenol: thêm $1$ chất.`,
        r`Benzene và toluene không phản ứng với nước bromine. Ethanol cũng không phản ứng.`,
        r`Vậy có $3 + 1 = 4$ chất.`,
      ],
    },
    {
      q: r`Một loại nhựa poly(vinyl chloride) (PVC) dùng làm ống dẫn nước có phân tử khối trung bình là $156\,250$. Hệ số polymer hóa trung bình của loại PVC này là bao nhiêu? (Cho nguyên tử khối: H = 1; C = 12; Cl = 35,5.)`,
      answer: "2500",
      steps: [
        r`PVC có công thức $\mathrm{(-CH_2-CHCl-)_n}$, mỗi mắt xích là $\mathrm{C_2H_3Cl}$.`,
        r`Khối lượng một mắt xích: $2 \cdot 12 + 3 \cdot 1 + 35{,}5 = 62{,}5$.`,
        r`Hệ số polymer hóa: $n = \dfrac{156\,250}{62{,}5} = 2500$.`,
      ],
    },
    {
      q: r`Chỉ số xà phòng hóa của một chất béo là số miligam $\mathrm{KOH}$ cần dùng để xà phòng hóa hoàn toàn $1$ gam chất béo đó. Một mẫu dầu thực vật coi như chỉ chứa triolein $\mathrm{(C_{17}H_{33}COO)_3C_3H_5}$. Chỉ số xà phòng hóa của mẫu dầu này là bao nhiêu? (Cho nguyên tử khối: H = 1; C = 12; O = 16; K = 39. Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "190",
      steps: [
        r`Phương trình: $\mathrm{(C_{17}H_{33}COO)_3C_3H_5 + 3KOH \to 3C_{17}H_{33}COOK + C_3H_5(OH)_3}$.`,
        r`Triolein là $\mathrm{C_{57}H_{104}O_6}$: $M = 57 \cdot 12 + 104 + 6 \cdot 16 = 884$ g/mol.`,
        r`Trong $1$ gam dầu có $\dfrac{1}{884}$ mol triolein, cần $\dfrac{3}{884}$ mol $\mathrm{KOH}$.`,
        r`$m_{\mathrm{KOH}} = \dfrac{3 \cdot 56}{884} \approx 0{,}19005$ gam $= 190{,}05$ mg.`,
        r`Làm tròn đến hàng đơn vị: chỉ số xà phòng hóa là $190$.`,
      ],
    },
    {
      q: r`Nhúng một thanh sắt vào $250$ mL dung dịch $\mathrm{CuSO_4}$ $0{,}4$ M. Sau một thời gian, lấy thanh sắt ra, rửa nhẹ, sấy khô rồi cân thì thấy khối lượng thanh tăng $0{,}6$ gam so với ban đầu. Giả sử toàn bộ đồng sinh ra bám hết vào thanh sắt và thể tích dung dịch không đổi. Nồng độ của $\mathrm{CuSO_4}$ trong dung dịch sau thí nghiệm là bao nhiêu mol/L? (Cho nguyên tử khối: Fe = 56; Cu = 64.)`,
      answer: "0,1",
      steps: [
        r`Phương trình: $\mathrm{Fe + CuSO_4 \to FeSO_4 + Cu}$.`,
        r`Cứ $1$ mol sắt tan ra ($56$ gam) thì có $1$ mol đồng bám vào ($64$ gam): thanh tăng $64 - 56 = 8$ gam.`,
        r`Thanh tăng $0{,}6$ gam nên số mol $\mathrm{CuSO_4}$ đã phản ứng là $\dfrac{0{,}6}{8} = 0{,}075$ mol.`,
        r`Ban đầu có $0{,}25 \cdot 0{,}4 = 0{,}1$ mol $\mathrm{CuSO_4}$, còn lại $0{,}1 - 0{,}075 = 0{,}025$ mol.`,
        r`Nồng độ còn lại: $\dfrac{0{,}025}{0{,}25} = 0{,}1$ mol/L.`,
      ],
    },
    {
      q: r`Một lò vôi nung $2{,}00$ tấn đá vôi chứa $90\%$ $\mathrm{CaCO_3}$ về khối lượng, phần còn lại là tạp chất trơ không bị phân hủy. Sau khi nung, khối lượng chất rắn lấy ra khỏi lò là $1{,}34$ tấn. Hiệu suất của phản ứng phân hủy $\mathrm{CaCO_3}$ là bao nhiêu phần trăm? (Cho nguyên tử khối: C = 12; O = 16; Ca = 40. Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "83",
      steps: [
        r`Phương trình: $\mathrm{CaCO_3 \xrightarrow{t^\circ} CaO + CO_2}$. Khối lượng chất rắn giảm đúng bằng khối lượng khí $\mathrm{CO_2}$ thoát ra.`,
        r`$m_{\mathrm{CO_2}} = 2{,}00 - 1{,}34 = 0{,}66$ tấn.`,
        r`Cứ $100$ gam $\mathrm{CaCO_3}$ phân hủy thì thoát ra $44$ gam $\mathrm{CO_2}$, nên $m_{\mathrm{CaCO_3}}$ đã phân hủy $= 0{,}66 \cdot \dfrac{100}{44} = 1{,}5$ tấn.`,
        r`Khối lượng $\mathrm{CaCO_3}$ ban đầu: $2{,}00 \cdot 90\% = 1{,}8$ tấn.`,
        r`Hiệu suất: $H = \dfrac{1{,}5}{1{,}8} \cdot 100\% \approx 83{,}3\%$, làm tròn thành $83\%$.`,
      ],
    },
    {
      q: r`Bếp gas mini dùng nhiên liệu butane. Phản ứng cháy: $\mathrm{C_4H_{10}}(g) + \dfrac{13}{2}\mathrm{O_2}(g) \to \mathrm{4CO_2}(g) + \mathrm{5H_2O}(g)$. Cho enthalpy tạo thành chuẩn của các chất trong bảng. Để đun $2$ kg nước từ $25\,^\circ\mathrm{C}$ đến $100\,^\circ\mathrm{C}$ cần đốt cháy hoàn toàn bao nhiêu gam butane? Biết chỉ $60\%$ nhiệt lượng tỏa ra được nước hấp thụ và để $1$ gam nước nóng thêm $1\,^\circ\mathrm{C}$ cần $4{,}18$ J. (Cho nguyên tử khối: H = 1; C = 12. Làm tròn kết quả đến hàng phần mười.)`,
      table: {
        head: [r`Chất`, r`$\mathrm{C_4H_{10}}(g)$`, r`$\mathrm{CO_2}(g)$`, r`$\mathrm{H_2O}(g)$`],
        rows: [[r`$\Delta_f H^\circ_{298}$ (kJ/mol)`, r`$-125{,}6$`, r`$-393{,}5$`, r`$-241{,}8$`]],
      },
      answer: "22,8",
      steps: [
        r`$\Delta_r H^\circ_{298} = [4 \cdot (-393{,}5) + 5 \cdot (-241{,}8)] - (-125{,}6) = -2657{,}4$ kJ; đơn chất $\mathrm{O_2}$ có $\Delta_f H^\circ_{298} = 0$. Vậy đốt $1$ mol butane tỏa ra $2657{,}4$ kJ.`,
        r`Nhiệt lượng nước cần hấp thụ: $Q = 2000 \cdot 4{,}18 \cdot (100 - 25) = 627\,000$ J $= 627$ kJ.`,
        r`Nước chỉ hấp thụ $60\%$ nên nhiệt lượng butane phải tỏa ra là $\dfrac{627}{0{,}6} = 1045$ kJ.`,
        r`$n_{\mathrm{C_4H_{10}}} = \dfrac{1045}{2657{,}4} \approx 0{,}39324$ mol.`,
        r`$m = 0{,}39324 \cdot 58 \approx 22{,}81$ gam, làm tròn thành $22{,}8$ gam.`,
      ],
    },
  ],
};

// Đề thi thử tốt nghiệp THPT môn Hóa học, số 1 (50 phút). Câu hỏi do StudyBuddy tự soạn theo cấu trúc đề từ năm 2025.
// Cách viết một đề: xem src/data/README.md. Quy ước môn Hóa học: xem NOTES.md cùng thư mục.
const r = String.raw;

const TINH_LUYEN_DONG = `<svg viewBox="0 0 335 215" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M60 80 V185 H260 V80"/>
<path d="M62 100 H258" stroke-dasharray="4 3" stroke-width="1"/>
<rect x="95" y="65" width="26" height="100" fill="currentColor" fill-opacity="0.3"/>
<rect x="203" y="65" width="8" height="100"/>
<path d="M90 178 Q108 168 126 178" stroke-width="1"/>
<path d="M108 65 V25 H130 M190 25 H207 V65"/>
<rect x="130" y="10" width="60" height="30"/>
<g fill="currentColor" stroke="none">
<text x="160" y="30" text-anchor="middle" font-size="12">nguồn</text>
<text x="120" y="20" text-anchor="middle">+</text>
<text x="200" y="20" text-anchor="middle">−</text>
<text x="34" y="112" text-anchor="middle" font-size="12">đồng</text>
<text x="34" y="128" text-anchor="middle" font-size="12">thô</text>
<text x="300" y="112" text-anchor="middle" font-size="12">lá đồng</text>
<text x="300" y="128" text-anchor="middle" font-size="12">tinh khiết</text>
<text x="160" y="205" text-anchor="middle" font-size="12">dung dịch CuSO<tspan baseline-shift="sub" font-size="9">4</tspan> và H<tspan baseline-shift="sub" font-size="9">2</tspan>SO<tspan baseline-shift="sub" font-size="9">4</tspan></text>
<text x="160" y="160" text-anchor="middle" font-size="11">bùn anode</text>
</g>
<path d="M54 118 H93 M266 118 H213 M132 158 L118 172" stroke-width="1"/>
</svg>`;

export default {
  part1: [
    {
      q: r`Nguyên tử chlorine có $Z = 17$. Số electron ở lớp ngoài cùng của nguyên tử chlorine là`,
      options: [r`$5$.`, r`$7$.`, r`$17$.`, r`$1$.`],
      answer: 1,
      explain: r`Cấu hình electron của chlorine: $1s^2 2s^2 2p^6 3s^2 3p^5$. Lớp ngoài cùng là lớp thứ ba, có $2 + 5 = 7$ electron.`,
    },
    {
      q: r`Nước ($M = 18$) sôi ở $100\,^\circ\mathrm{C}$, còn hydrogen sulfide $\mathrm{H_2S}$ ($M = 34$) sôi ở khoảng $-60\,^\circ\mathrm{C}$. Nguyên nhân chính khiến nước có nhiệt độ sôi cao hơn nhiều là`,
      options: [
        r`phân tử nước có khối lượng lớn hơn phân tử $\mathrm{H_2S}$.`,
        r`liên kết $\mathrm{O{-}H}$ trong phân tử nước là liên kết ion.`,
        r`nước có tương tác van der Waals mạnh hơn vì phân tử nhỏ hơn.`,
        r`giữa các phân tử nước có liên kết hydrogen.`,
      ],
      answer: 3,
      explain: r`Oxygen có độ âm điện lớn và kích thước nhỏ nên giữa các phân tử nước hình thành liên kết hydrogen $\mathrm{O{-}H \cdots O}$. Muốn nước sôi phải phá vỡ các liên kết này. Sulfur có độ âm điện nhỏ hơn nhiều nên $\mathrm{H_2S}$ hầu như không tạo liên kết hydrogen. Nước nhẹ hơn $\mathrm{H_2S}$, và liên kết $\mathrm{O{-}H}$ là liên kết cộng hóa trị phân cực.`,
    },
    {
      q: r`Ở $25\,^\circ\mathrm{C}$, dung dịch nào sau đây (cùng nồng độ $0{,}1$ M) có $\mathrm{pH} > 7$?`,
      options: [r`$\mathrm{NaCl}$.`, r`$\mathrm{HCl}$.`, r`$\mathrm{Na_2CO_3}$.`, r`$\mathrm{NH_4Cl}$.`],
      answer: 2,
      explain: r`Ion $\mathrm{CO_3^{2-}}$ nhận proton của nước: $\mathrm{CO_3^{2-} + H_2O \rightleftharpoons HCO_3^- + OH^-}$, nên dung dịch $\mathrm{Na_2CO_3}$ có môi trường base, $\mathrm{pH} > 7$. Dung dịch $\mathrm{NaCl}$ trung tính; $\mathrm{HCl}$ là acid; ion $\mathrm{NH_4^+}$ nhường proton nên dung dịch $\mathrm{NH_4Cl}$ có $\mathrm{pH} < 7$.`,
    },
    {
      q: r`Người nông dân không bón vôi bột (chứa $\mathrm{Ca(OH)_2}$) cùng lúc với phân đạm ammonium (như $\mathrm{NH_4Cl}$, $\mathrm{(NH_4)_2SO_4}$). Lí do là`,
      options: [
        r`vôi phản ứng với muối ammonium giải phóng khí $\mathrm{NH_3}$ bay đi, làm mất đạm.`,
        r`vôi phản ứng với muối ammonium tạo khí $\mathrm{N_2}$ độc cho cây.`,
        r`vôi làm muối ammonium kết tinh lại, cây không hấp thụ được.`,
        r`vôi oxi hóa ion $\mathrm{NH_4^+}$ thành ion $\mathrm{NO_3^-}$ gây hại cho đất.`,
      ],
      answer: 0,
      explain: r`Ion $\mathrm{OH^-}$ của vôi tác dụng với ion $\mathrm{NH_4^+}$: $\mathrm{NH_4^+ + OH^- \to NH_3 + H_2O}$. Khí ammonia bay vào không khí, lượng đạm trong phân bị mất. Vì vậy nên bón vôi trước, vài ngày sau mới bón phân đạm ammonium.`,
    },
    {
      q: r`Ethyl butyrate là ester có mùi dứa, được dùng làm hương liệu trong bánh kẹo. Công thức cấu tạo của ethyl butyrate là`,
      options: [
        r`$\mathrm{CH_3CH_2COOCH_2CH_2CH_3}$.`,
        r`$\mathrm{CH_3COOCH_2CH_2CH_2CH_3}$.`,
        r`$\mathrm{CH_3CH_2CH_2COOCH_2CH_3}$.`,
        r`$\mathrm{HCOOCH_2CH_2CH_2CH_3}$.`,
      ],
      answer: 2,
      explain: r`Tên ester = tên gốc alcohol + tên gốc acid (đuôi "ate"). "Ethyl" là gốc $\mathrm{C_2H_5{-}}$ của alcohol; "butyrate" là gốc của butyric acid $\mathrm{CH_3CH_2CH_2COOH}$. Vậy ethyl butyrate là $\mathrm{CH_3CH_2CH_2COOCH_2CH_3}$.`,
    },
    {
      q: r`Ở nhiệt độ thường, mỡ lợn ở thể rắn còn dầu lạc, dầu đậu nành ở thể lỏng. Nguyên nhân là phân tử chất béo trong dầu thực vật`,
      options: [
        r`có phân tử khối lớn hơn nhiều so với chất béo trong mỡ lợn.`,
        r`chứa chủ yếu gốc acid béo không no.`,
        r`chứa chủ yếu gốc acid béo no.`,
        r`không có gốc glycerol.`,
      ],
      answer: 1,
      explain: r`Chất béo là triester của glycerol với acid béo. Gốc acid béo không no có liên kết đôi $\mathrm{C{=}C}$ (dạng cis) làm mạch bị gập, các phân tử khó xếp khít nên chất béo ở thể lỏng. Mỡ động vật chứa nhiều gốc acid béo no, mạch thẳng xếp khít nên ở thể rắn.`,
    },
    {
      q: r`Trong các carbohydrate sau, chất nào có vị ngọt nhất?`,
      options: [r`Fructose.`, r`Glucose.`, r`Saccharose.`, r`Maltose.`],
      answer: 0,
      explain: r`Fructose ngọt nhất trong các loại đường thường gặp (ngọt hơn saccharose, glucose và maltose). Fructose có nhiều trong quả ngọt và mật ong, làm mật ong có vị ngọt sắc.`,
    },
    {
      q: r`Nhỏ nước bromine vào ống nghiệm chứa dung dịch aniline. Hiện tượng quan sát được là`,
      options: [
        r`dung dịch chuyển sang màu xanh lam.`,
        r`có khí không màu thoát ra.`,
        r`dung dịch chuyển sang màu tím.`,
        r`nước bromine mất màu và xuất hiện kết tủa trắng.`,
      ],
      answer: 3,
      explain: r`Nhóm $\mathrm{{-}NH_2}$ làm vòng benzene dễ thế hơn. Aniline phản ứng ngay với nước bromine, thế ba nguyên tử H ở các vị trí 2, 4, 6, tạo 2,4,6-tribromoaniline là kết tủa trắng: $\mathrm{C_6H_5NH_2 + 3Br_2 \to C_6H_2Br_3NH_2 \downarrow + 3HBr}$.`,
    },
    {
      q: r`Cho dung dịch lòng trắng trứng vào ống nghiệm chứa $\mathrm{Cu(OH)_2}$ trong môi trường kiềm. Hiện tượng quan sát được là`,
      options: [
        r`xuất hiện kết tủa màu đỏ gạch.`,
        r`xuất hiện màu tím đặc trưng.`,
        r`xuất hiện kết tủa màu vàng.`,
        r`dung dịch không đổi màu.`,
      ],
      answer: 1,
      explain: r`Đây là phản ứng màu biuret: protein (và các peptide có từ hai liên kết peptide trở lên) tác dụng với $\mathrm{Cu(OH)_2}$ trong môi trường kiềm, tạo hợp chất màu tím. Kết tủa vàng xuất hiện khi cho $\mathrm{HNO_3}$ đặc vào protein.`,
    },
    {
      q: r`Tơ nylon-6,6 được điều chế bằng phản ứng trùng ngưng hexamethylenediamine với adipic acid. Tơ nylon-6,6 thuộc loại`,
      options: [
        r`tơ thiên nhiên.`,
        r`tơ bán tổng hợp.`,
        r`tơ tổng hợp, loại polyamide.`,
        r`tơ tổng hợp, loại polyester.`,
      ],
      answer: 2,
      explain: r`Nylon-6,6 được tổng hợp hoàn toàn từ các monomer do con người sản xuất nên là tơ tổng hợp. Các mắt xích nối với nhau bằng nhóm amide $\mathrm{{-}CO{-}NH{-}}$ nên nó thuộc loại polyamide.`,
    },
    {
      q: r`Lớp chống dính trên mặt chảo thường là poly(tetrafluoroethylene) (Teflon). Monomer dùng để tổng hợp polymer này là`,
      options: [r`$\mathrm{CF_2{=}CF_2}$.`, r`$\mathrm{CH_2{=}CHF}$.`, r`$\mathrm{CH_2{=}CHCl}$.`, r`$\mathrm{CF_3{-}CF_3}$.`],
      answer: 0,
      explain: r`Tetrafluoroethylene là $\mathrm{CF_2{=}CF_2}$. Trùng hợp chất này thu được $\mathrm{({-}CF_2{-}CF_2{-})_n}$. $\mathrm{CF_3{-}CF_3}$ không có liên kết đôi nên không trùng hợp được.`,
    },
    {
      q: r`Cho thế điện cực chuẩn của một số cặp oxi hóa – khử trong bảng. Kim loại nào sau đây tác dụng được với dung dịch $\mathrm{HCl}$ loãng?`,
      table: {
        head: [r`Cặp oxi hóa – khử`, r`$\mathrm{Ni^{2+}/Ni}$`, r`$\mathrm{2H^+/H_2}$`, r`$\mathrm{Cu^{2+}/Cu}$`, r`$\mathrm{Ag^+/Ag}$`, r`$\mathrm{Au^{3+}/Au}$`],
        rows: [[r`$E^\circ$ (V)`, r`$-0{,}26$`, r`$0{,}00$`, r`$+0{,}34$`, r`$+0{,}80$`, r`$+1{,}50$`]],
      },
      options: [r`Đồng.`, r`Bạc.`, r`Vàng.`, r`Nickel.`],
      answer: 3,
      steps: [
        r`Kim loại khử được ion $\mathrm{H^+}$ khi thế điện cực chuẩn của nó nhỏ hơn của cặp $\mathrm{2H^+/H_2}$ ($0{,}00$ V).`,
        r`Chỉ có $E^\circ_{\mathrm{Ni^{2+}/Ni}} = -0{,}26\ \mathrm{V} < 0$.`,
        r`Đồng, bạc, vàng đều có $E^\circ > 0$ nên không khử được $\mathrm{H^+}$.`,
        r`Vậy nickel tác dụng được: $\mathrm{Ni + 2HCl \to NiCl_2 + H_2}$.`,
      ],
    },
    {
      q: r`Ở điều kiện thường, kim loại nào sau đây ở thể lỏng?`,
      options: [r`Sodium.`, r`Thủy ngân.`, r`Chì.`, r`Tungsten.`],
      answer: 1,
      explain: r`Thủy ngân (Hg) nóng chảy ở khoảng $-39\,^\circ\mathrm{C}$ nên ở thể lỏng ở điều kiện thường. Đây là kim loại duy nhất ở thể lỏng trong điều kiện này.`,
    },
    {
      q: r`Trong phương pháp thủy luyện, có thể dùng kim loại nào sau đây để đẩy đồng ra khỏi dung dịch $\mathrm{CuSO_4}$?`,
      options: [r`Sodium.`, r`Bạc.`, r`Sắt.`, r`Vàng.`],
      answer: 2,
      explain: r`Sắt đứng trước đồng trong dãy điện hóa ($E^\circ_{\mathrm{Fe^{2+}/Fe}} < E^\circ_{\mathrm{Cu^{2+}/Cu}}$) nên khử được ion $\mathrm{Cu^{2+}}$: $\mathrm{Fe + CuSO_4 \to FeSO_4 + Cu}$. Sodium phản ứng ngay với nước trong dung dịch tạo $\mathrm{NaOH}$, không đẩy được đồng. Bạc và vàng đứng sau đồng.`,
    },
    {
      q: r`Hộp đựng thực phẩm làm bằng sắt tây (sắt tráng thiếc). Nếu lớp thiếc bị xước sâu tới lớp sắt bên trong và hộp tiếp xúc với không khí ẩm thì`,
      options: [
        r`sắt bị ăn mòn nhanh vì sắt hoạt động mạnh hơn thiếc và đóng vai trò anode.`,
        r`thiếc bị ăn mòn trước nên sắt được bảo vệ.`,
        r`cả sắt và thiếc đều không bị ăn mòn.`,
        r`chỉ xảy ra ăn mòn hóa học, không xảy ra ăn mòn điện hóa.`,
      ],
      answer: 0,
      explain: r`Chỗ xước có hai kim loại khác nhau tiếp xúc nhau và cùng tiếp xúc với lớp nước ẩm (dung dịch điện li), nên xảy ra ăn mòn điện hóa. Sắt có thế điện cực chuẩn nhỏ hơn thiếc ($-0{,}44$ V so với $-0{,}14$ V), nên sắt là anode và bị ăn mòn nhanh hơn so với khi không có thiếc.`,
    },
    {
      q: r`Trong phòng thí nghiệm, kim loại sodium được bảo quản bằng cách ngâm trong`,
      options: [r`nước cất.`, r`ethanol.`, r`dung dịch $\mathrm{NaCl}$ bão hòa.`, r`dầu hỏa.`],
      answer: 3,
      explain: r`Sodium phản ứng mạnh với nước, với oxygen và hơi ẩm trong không khí, và phản ứng với ethanol giải phóng $\mathrm{H_2}$. Dầu hỏa là hỗn hợp hydrocarbon không phản ứng với sodium và ngăn sodium tiếp xúc với không khí.`,
    },
    {
      q: r`Cho $4{,}5$ gam ethylamine $\mathrm{C_2H_5NH_2}$ tác dụng vừa đủ với dung dịch $\mathrm{HCl}$. Khối lượng muối thu được là (cho nguyên tử khối: H = 1; C = 12; N = 14; Cl = 35,5)`,
      options: [r`$7{,}80$ gam.`, r`$8{,}15$ gam.`, r`$8{,}50$ gam.`, r`$9{,}15$ gam.`],
      answer: 1,
      steps: [
        r`$M_{\mathrm{C_2H_5NH_2}} = 45$ g/mol nên $n = \dfrac{4{,}5}{45} = 0{,}1$ mol.`,
        r`$\mathrm{C_2H_5NH_2 + HCl \to C_2H_5NH_3Cl}$: số mol muối bằng $0{,}1$ mol.`,
        r`$M_{\mathrm{C_2H_5NH_3Cl}} = 45 + 36{,}5 = 81{,}5$ g/mol.`,
        r`$m_{\text{muối}} = 0{,}1 \cdot 81{,}5 = 8{,}15$ gam.`,
      ],
    },
    {
      q: r`Thủy phân $34{,}2$ gam saccharose trong môi trường acid với hiệu suất $80\%$. Khối lượng glucose thu được là (cho nguyên tử khối: H = 1; C = 12; O = 16)`,
      options: [r`$18{,}0$ gam.`, r`$28{,}8$ gam.`, r`$14{,}4$ gam.`, r`$7{,}2$ gam.`],
      answer: 2,
      steps: [
        r`$M_{\mathrm{C_{12}H_{22}O_{11}}} = 342$ g/mol nên $n = \dfrac{34{,}2}{342} = 0{,}1$ mol.`,
        r`$\mathrm{C_{12}H_{22}O_{11} + H_2O \xrightarrow{H^+} C_6H_{12}O_6\ (\text{glucose}) + C_6H_{12}O_6\ (\text{fructose})}$.`,
        r`Một mol saccharose cho một mol glucose (mol còn lại là fructose). Với hiệu suất $80\%$: $n_{\text{glucose}} = 0{,}1 \cdot 0{,}8 = 0{,}08$ mol.`,
        r`$m = 0{,}08 \cdot 180 = 14{,}4$ gam.`,
      ],
    },
  ],
  part2: [
    {
      q: r`Trong dung dịch nước có cân bằng giữa ion chromate (màu vàng) và ion dichromate (màu da cam): $\mathrm{2CrO_4^{2-}}(aq) + \mathrm{2H^+}(aq) \rightleftharpoons \mathrm{Cr_2O_7^{2-}}(aq) + \mathrm{H_2O}(l)$. Một học sinh chia dung dịch $\mathrm{K_2CrO_4}$ màu vàng vào hai ống nghiệm. Ống 1 nhỏ thêm vài giọt dung dịch $\mathrm{H_2SO_4}$ loãng. Ống 2 giữ nguyên để so sánh.`,
      statements: [
        {
          text: r`Chromium có cùng số oxi hóa $+6$ trong ion $\mathrm{CrO_4^{2-}}$ và trong ion $\mathrm{Cr_2O_7^{2-}}$.`,
          answer: true,
          steps: [
            r`Trong $\mathrm{CrO_4^{2-}}$: $x + 4 \cdot (-2) = -2$ nên $x = +6$.`,
            r`Trong $\mathrm{Cr_2O_7^{2-}}$: $2x + 7 \cdot (-2) = -2$ nên $x = +6$.`,
            r`Hai số oxi hóa bằng nhau. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Sau khi nhỏ $\mathrm{H_2SO_4}$, dung dịch trong ống 1 chuyển từ màu vàng sang màu da cam.`,
          answer: true,
          explain: r`Thêm acid làm tăng nồng độ $\mathrm{H^+}$. Theo nguyên lí Le Chatelier, cân bằng chuyển dịch theo chiều làm giảm $\mathrm{H^+}$, tức chiều thuận, tạo thêm $\mathrm{Cr_2O_7^{2-}}$ màu da cam.`,
        },
        {
          text: r`Nếu sau đó nhỏ tiếp dung dịch $\mathrm{NaOH}$ dư vào ống 1 thì màu da cam càng đậm hơn.`,
          answer: false,
          explain: r`$\mathrm{OH^-}$ trung hòa $\mathrm{H^+}$ ($\mathrm{H^+ + OH^- \to H_2O}$), làm giảm nồng độ $\mathrm{H^+}$. Cân bằng chuyển dịch theo chiều nghịch, tạo lại $\mathrm{CrO_4^{2-}}$, dung dịch trở lại màu vàng.`,
        },
        {
          text: r`Phản ứng chuyển ion chromate thành ion dichromate là phản ứng oxi hóa – khử.`,
          answer: false,
          explain: r`Số oxi hóa của Cr ($+6$), O ($-2$) và H ($+1$) đều không thay đổi trong phản ứng. Đây là phản ứng acid – base (chromate nhận $\mathrm{H^+}$), không phải phản ứng oxi hóa – khử.`,
        },
      ],
    },
    {
      q: r`Túi sưởi tay dùng một lần chứa bột sắt, muối ăn, than hoạt tính và một ít nước. Khi bóc vỏ ngoài, không khí lọt vào và sắt bị oxi hóa: $\mathrm{4Fe}(s) + \mathrm{3O_2}(g) \to \mathrm{2Fe_2O_3}(s)$. Cho enthalpy tạo thành chuẩn của $\mathrm{Fe_2O_3}(s)$ là $-824{,}2$ kJ/mol; nguyên tử khối Fe = 56; ở điều kiện chuẩn, $1$ mol khí chiếm $24{,}79$ lít.`,
      statements: [
        {
          text: r`Phản ứng oxi hóa sắt trong túi sưởi là phản ứng thu nhiệt.`,
          answer: false,
          steps: [
            r`Fe và $\mathrm{O_2}$ là đơn chất bền nên có $\Delta_f H^\circ_{298} = 0$.`,
            r`$\Delta_r H^\circ_{298} = 2 \cdot (-824{,}2) - 0 = -1648{,}4$ kJ.`,
            r`$\Delta_r H^\circ_{298} < 0$ nên phản ứng tỏa nhiệt (vì thế túi nóng lên). Phát biểu sai.`,
          ],
        },
        {
          text: r`Muối ăn hòa tan trong nước tạo môi trường điện li, giúp sắt bị oxi hóa nhanh hơn.`,
          answer: true,
          explain: r`Sự gỉ sắt trong không khí ẩm là ăn mòn điện hóa: cần có dung dịch chất điện li tiếp xúc với kim loại. Dung dịch muối ăn dẫn điện tốt hơn nước nên sắt bị ăn mòn nhanh hơn, túi nóng lên nhanh hơn.`,
        },
        {
          text: r`Khi $28$ gam bột sắt bị oxi hóa hoàn toàn, lượng nhiệt tỏa ra khoảng $206$ kJ.`,
          answer: true,
          steps: [
            r`$n_{\mathrm{Fe}} = \dfrac{28}{56} = 0{,}5$ mol.`,
            r`Cứ $4$ mol Fe phản ứng thì tỏa ra $1648{,}4$ kJ.`,
            r`$Q = 0{,}5 \cdot \dfrac{1648{,}4}{4} = 206{,}05 \approx 206$ kJ. Phát biểu đúng.`,
          ],
        },
        {
          text: r`Để oxi hóa hoàn toàn $28$ gam bột sắt cần ít nhất $12{,}4$ lít khí $\mathrm{O_2}$ (điều kiện chuẩn).`,
          answer: false,
          steps: [
            r`Theo phương trình, $4$ mol Fe cần $3$ mol $\mathrm{O_2}$.`,
            r`$n_{\mathrm{O_2}} = 0{,}5 \cdot \dfrac{3}{4} = 0{,}375$ mol.`,
            r`$V = 0{,}375 \cdot 24{,}79 \approx 9{,}30$ lít, không phải $12{,}4$ lít (con số này ứng với $0{,}5$ mol $\mathrm{O_2}$, tức là quên tỉ lệ $4 : 3$). Phát biểu sai.`,
          ],
        },
      ],
    },
    {
      q: r`Một mẫu nước giếng có nồng độ ion $\mathrm{Ca^{2+}}$ là $80$ mg/L (bỏ qua các ion gây cứng khác). Một gia đình dùng nước này để giặt quần áo bằng xà phòng có thành phần chính là sodium stearate $\mathrm{C_{17}H_{35}COONa}$ và so sánh với chất giặt rửa tổng hợp sodium dodecylbenzenesulfonate. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23; Ca = 40.`,
      statements: [
        {
          text: r`Trong nước này, xà phòng tạo kết tủa calcium stearate, làm xà phòng ít bọt và bám cặn lên vải.`,
          answer: true,
          explain: r`$\mathrm{2C_{17}H_{35}COO^- + Ca^{2+} \to (C_{17}H_{35}COO)_2Ca \downarrow}$. Calcium stearate không tan, mất tác dụng giặt rửa và bám lên sợi vải làm vải cứng, xỉn màu.`,
        },
        {
          text: r`Chất giặt rửa tổng hợp cũng tạo kết tủa với ion $\mathrm{Ca^{2+}}$ nên không dùng được với nước cứng.`,
          answer: false,
          explain: r`Muối calcium của alkylbenzenesulfonic acid tan được trong nước, nên chất giặt rửa tổng hợp vẫn giặt tốt trong nước cứng. Đây là một ưu điểm của chất giặt rửa tổng hợp so với xà phòng.`,
        },
        {
          text: r`Trong phân tử sodium stearate, nhóm $\mathrm{{-}COONa}$ là phần kị nước, còn gốc $\mathrm{C_{17}H_{35}{-}}$ là phần ưa nước.`,
          answer: false,
          explain: r`Ngược lại. Nhóm $\mathrm{{-}COO^-}$ mang điện, tương tác tốt với nước nên là đầu ưa nước. Gốc hydrocarbon dài $\mathrm{C_{17}H_{35}{-}}$ là đuôi kị nước, ưa dầu mỡ, chui vào vết bẩn.`,
        },
        {
          text: r`Mỗi lít nước giếng này làm mất tác dụng của khoảng $1{,}22$ gam sodium stearate.`,
          answer: true,
          steps: [
            r`$n_{\mathrm{Ca^{2+}}} = \dfrac{0{,}080}{40} = 0{,}002$ mol trong $1$ lít.`,
            r`$\mathrm{Ca^{2+} + 2C_{17}H_{35}COO^- \to (C_{17}H_{35}COO)_2Ca}$ nên $n_{\text{xà phòng}} = 2 \cdot 0{,}002 = 0{,}004$ mol.`,
            r`$M_{\mathrm{C_{17}H_{35}COONa}} = 306$ g/mol.`,
            r`$m = 0{,}004 \cdot 306 = 1{,}224 \approx 1{,}22$ gam. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      q: r`Đồng dùng làm dây điện cần độ tinh khiết rất cao. Người ta tinh luyện đồng thô (lẫn một ít Zn, Fe, Ag, Au) bằng điện phân với anode tan trong bình như hình bên: thanh đồng thô nối với cực dương, lá đồng tinh khiết nối với cực âm. Cho hằng số Faraday $F = 96\,500$ C/mol; nguyên tử khối Cu = 64.`,
      figure: TINH_LUYEN_DONG,
      statements: [
        {
          text: r`Ở anode, đồng thô bị oxi hóa: $\mathrm{Cu \to Cu^{2+} + 2e}$.`,
          answer: true,
          explain: r`Anode làm bằng đồng nên chính đồng bị oxi hóa thành $\mathrm{Cu^{2+}}$ đi vào dung dịch (anode tan), thay vì nước bị oxi hóa.`,
        },
        {
          text: r`Ở cathode xảy ra quá trình oxi hóa ion $\mathrm{Cu^{2+}}$ thành đồng.`,
          answer: false,
          explain: r`Ở cathode, ion $\mathrm{Cu^{2+}}$ nhận electron: $\mathrm{Cu^{2+} + 2e \to Cu}$. Nhận electron là quá trình khử, không phải oxi hóa. Đồng tinh khiết bám lên lá đồng ở cathode.`,
        },
        {
          text: r`Bạc và vàng trong đồng thô không tan mà rơi xuống đáy bình thành bùn anode.`,
          answer: true,
          explain: r`Ag và Au có thế điện cực chuẩn lớn hơn Cu nên khó bị oxi hóa hơn. Khi đồng xung quanh tan hết, chúng rơi xuống đáy thành bùn anode, sau đó được thu hồi. Còn Zn và Fe có thế điện cực nhỏ hơn nên tan vào dung dịch dưới dạng ion, nhưng không bám lên cathode.`,
        },
        {
          text: r`Với dòng điện $10$ A trong $1$ giờ, khối lượng đồng bám vào cathode khoảng $23{,}9$ gam.`,
          answer: false,
          steps: [
            r`$n_e = \dfrac{It}{F} = \dfrac{10 \cdot 3600}{96\,500} \approx 0{,}373$ mol.`,
            r`$\mathrm{Cu^{2+} + 2e \to Cu}$ nên $n_{\mathrm{Cu}} = \dfrac{n_e}{2} \approx 0{,}187$ mol.`,
            r`$m_{\mathrm{Cu}} \approx 0{,}1865 \cdot 64 \approx 11{,}9$ gam.`,
            r`Con số $23{,}9$ gam là do quên chia cho số electron trao đổi ($n = 2$). Phát biểu sai.`,
          ],
        },
      ],
    },
  ],
  part3: [
    {
      q: r`Cho các polymer: polyethylene, poly(vinyl chloride), nylon-6,6, poly(ethylene terephthalate), polystyrene, poly(methyl methacrylate), nhựa phenol-formaldehyde. Có bao nhiêu polymer được điều chế bằng phản ứng trùng ngưng?`,
      answer: "3",
      steps: [
        r`Trùng hợp: monomer có liên kết đôi $\mathrm{C{=}C}$ cộng nối nhau. Đó là polyethylene, poly(vinyl chloride), polystyrene, poly(methyl methacrylate).`,
        r`Trùng ngưng: monomer có từ hai nhóm chức trở lên, nối nhau và tách ra phân tử nhỏ (như $\mathrm{H_2O}$).`,
        r`Nylon-6,6 (từ hexamethylenediamine và adipic acid), poly(ethylene terephthalate) (từ terephthalic acid và ethylene glycol), nhựa phenol-formaldehyde (từ phenol và formaldehyde) được điều chế bằng trùng ngưng.`,
        r`Vậy có $3$ polymer.`,
      ],
    },
    {
      q: r`X là một $\alpha$-amino acid trong phân tử có một nhóm $\mathrm{{-}NH_2}$ và một nhóm $\mathrm{{-}COOH}$. Cho $8{,}9$ gam X tác dụng với dung dịch $\mathrm{HCl}$ dư, cô cạn cẩn thận dung dịch thu được $12{,}55$ gam muối. Phân tử khối của X là bao nhiêu? (Cho nguyên tử khối: H = 1; Cl = 35,5.)`,
      answer: "89",
      steps: [
        r`$\mathrm{H_2N{-}R{-}COOH + HCl \to ClH_3N{-}R{-}COOH}$: số mol HCl phản ứng bằng số mol X.`,
        r`Theo bảo toàn khối lượng: $m_{\mathrm{HCl}} = 12{,}55 - 8{,}9 = 3{,}65$ gam.`,
        r`$n_{\mathrm{HCl}} = \dfrac{3{,}65}{36{,}5} = 0{,}1$ mol $= n_X$.`,
        r`$M_X = \dfrac{8{,}9}{0{,}1} = 89$ (X là alanine).`,
      ],
    },
    {
      q: r`Thạch cao sống $\mathrm{CaSO_4 \cdot 2H_2O}$ được nung ở khoảng $160\,^\circ\mathrm{C}$ để tạo thạch cao nung $\mathrm{CaSO_4 \cdot 0{,}5H_2O}$ dùng bó bột, đúc tượng. Nung $1$ tấn thạch cao sống (phản ứng hoàn toàn) thu được bao nhiêu kg thạch cao nung? (Làm tròn kết quả đến hàng đơn vị. Cho nguyên tử khối: H = 1; O = 16; S = 32; Ca = 40.)`,
      answer: "843",
      steps: [
        r`$\mathrm{CaSO_4 \cdot 2H_2O \xrightarrow{t^\circ} CaSO_4 \cdot 0{,}5H_2O + 1{,}5H_2O}$: $1$ mol thạch cao sống cho $1$ mol thạch cao nung.`,
        r`$M_{\mathrm{CaSO_4 \cdot 2H_2O}} = 136 + 36 = 172$ g/mol; $M_{\mathrm{CaSO_4 \cdot 0{,}5H_2O}} = 136 + 9 = 145$ g/mol.`,
        r`$m = 1000 \cdot \dfrac{145}{172} \approx 843{,}02$ kg.`,
        r`Làm tròn: $843$ kg.`,
      ],
    },
    {
      q: r`Đun $1$ mol acetic acid với $1$ mol ethanol (xúc tác $\mathrm{H_2SO_4}$ đặc) trong bình kín đến khi đạt cân bằng: $\mathrm{CH_3COOH + C_2H_5OH \rightleftharpoons CH_3COOC_2H_5 + H_2O}$. Ở nhiệt độ thí nghiệm, hằng số cân bằng $K_C = 4$. Hiệu suất phản ứng ester hóa là bao nhiêu phần trăm? (Làm tròn kết quả đến hàng đơn vị.)`,
      answer: "67",
      steps: [
        r`Gọi $x$ là số mol ester tạo thành. Lúc cân bằng: acid và alcohol còn $1 - x$ mol mỗi chất; ester và nước có $x$ mol mỗi chất.`,
        r`Thể tích $V$ bị triệt tiêu: $K_C = \dfrac{x \cdot x}{(1 - x)(1 - x)} = 4$.`,
        r`Lấy căn hai vế: $\dfrac{x}{1 - x} = 2$, suy ra $x = \dfrac{2}{3} \approx 0{,}667$ mol.`,
        r`Hiệu suất: $H = \dfrac{0{,}667}{1} \cdot 100\% \approx 66{,}7\%$, làm tròn: $67$.`,
      ],
    },
    {
      q: r`Cho năng lượng liên kết (kJ/mol): $E_{\mathrm{H{-}H}} = 436$; $E_{\mathrm{Cl{-}Cl}} = 243$; $E_{\mathrm{H{-}Cl}} = 432$. Tính biến thiên enthalpy (kJ) của phản ứng $\mathrm{H_2}(g) + \mathrm{Cl_2}(g) \to \mathrm{2HCl}(g)$.`,
      answer: "-185",
      steps: [
        r`Với phản ứng giữa các chất khí: $\Delta_r H^\circ_{298}$ = tổng năng lượng liên kết trong các chất đầu $-$ tổng năng lượng liên kết trong các sản phẩm.`,
        r`Phá vỡ liên kết ở chất đầu: $436 + 243 = 679$ kJ.`,
        r`Tạo liên kết ở sản phẩm: $2 \cdot 432 = 864$ kJ.`,
        r`$\Delta_r H^\circ_{298} = 679 - 864 = -185$ kJ (phản ứng tỏa nhiệt).`,
      ],
    },
    {
      q: r`Thủy phân hoàn toàn $24{,}5$ gam tripeptide mạch hở Ala-Gly-Val trong dung dịch $\mathrm{NaOH}$ dư, đun nóng. Tổng khối lượng các muối của amino acid thu được là bao nhiêu gam? (Làm tròn kết quả đến hàng phần mười. Cho phân tử khối: glycine $= 75$; alanine $= 89$; valine $= 117$; nguyên tử khối: H = 1; O = 16; Na = 23.)`,
      answer: "34,7",
      steps: [
        r`Tripeptide tạo từ ba amino acid, tách ra $2$ phân tử nước: $M = 89 + 75 + 117 - 2 \cdot 18 = 245$.`,
        r`$n = \dfrac{24{,}5}{245} = 0{,}1$ mol.`,
        r`Ala-Gly-Val $+ \mathrm{3NaOH} \to$ 3 muối $+ \mathrm{H_2O}$: cần $0{,}3$ mol $\mathrm{NaOH}$, tạo $0{,}1$ mol nước (từ nhóm $\mathrm{{-}COOH}$ cuối mạch).`,
        r`Bảo toàn khối lượng: $m_{\text{muối}} = 24{,}5 + 0{,}3 \cdot 40 - 0{,}1 \cdot 18 = 34{,}7$ gam.`,
      ],
    },
  ],
};

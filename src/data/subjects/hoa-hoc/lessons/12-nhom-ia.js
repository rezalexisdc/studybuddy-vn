// Hóa học 12, chương 7: Nguyên tố nhóm IA (kim loại kiềm) và các hợp chất quan trọng của sodium.
const r = String.raw;

export default {
  title: "Nguyên tố nhóm IA và hợp chất",
  goals: [
    r`Giải thích được vì sao kim loại nhóm IA mềm, nhẹ, dễ nóng chảy và có tính khử rất mạnh.`,
    r`Viết được phản ứng của kim loại nhóm IA với oxygen, chlorine, nước và nhận ra ion kim loại qua màu ngọn lửa.`,
    r`Nêu được tính chất, ứng dụng của $\mathrm{NaCl}$, $\mathrm{NaOH}$, $\mathrm{NaHCO_3}$, $\mathrm{Na_2CO_3}$.`,
    r`Tính toán được trong quá trình điện phân dung dịch $\mathrm{NaCl}$ và phương pháp Solvay.`,
  ],
  blocks: [
    { type: "heading", text: "Vị trí, cấu hình electron và trạng thái tự nhiên" },
    {
      type: "text",
      text: r`Nhóm IA gồm lithium (Li), sodium (Na), potassium (K), rubidium (Rb), caesium (Cs) và francium (Fr, nguyên tố phóng xạ). Chúng còn được gọi là kim loại kiềm. Lớp electron ngoài cùng của nguyên tử chỉ có 1 electron: $ns^1$. Electron này ở xa hạt nhân và dễ bị tách ra, nên trong mọi hợp chất kim loại nhóm IA đều có số oxi hóa $+1$.`,
    },
    {
      type: "text",
      text: r`Vì hoạt động hóa học rất mạnh, kim loại nhóm IA không tồn tại ở dạng đơn chất trong tự nhiên. Ta chỉ gặp chúng trong hợp chất: $\mathrm{NaCl}$ trong nước biển và mỏ muối, quặng sylvinite ($\mathrm{NaCl \cdot KCl}$), carnallite ($\mathrm{KCl \cdot MgCl_2 \cdot 6H_2O}$).`,
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Mỗi nguyên tử chỉ góp 1 electron vào liên kết kim loại, trong khi bán kính nguyên tử lại lớn. Liên kết kim loại vì thế yếu. Đó là lí do kim loại nhóm IA mềm (cắt được bằng dao), nhẹ và dễ nóng chảy.`,
    },
    {
      type: "table",
      table: {
        head: ["Kim loại", "Li", "Na", "K", "Rb", "Cs"],
        rows: [
          [r`Nhiệt độ nóng chảy (°C), khoảng`, "181", "98", "63", "39", "28"],
          [r`Khối lượng riêng (g/cm³), khoảng`, "0,53", "0,97", "0,86", "1,53", "1,90"],
        ],
      },
    },
    {
      type: "key",
      title: "Xu hướng từ Li đến Cs",
      text: r`Bán kính nguyên tử tăng dần nên liên kết kim loại yếu dần: nhiệt độ nóng chảy giảm dần, kim loại mềm dần. Khối lượng riêng nhỏ và nhìn chung tăng dần. Li, Na, K nhẹ hơn nước.`,
    },
    { type: "heading", text: "Tính khử rất mạnh" },
    {
      type: "text",
      text: r`Nguyên tử kim loại nhóm IA rất dễ nhường 1 electron: $\mathrm{M \to M^+ + 1e}$. Từ Li đến Cs, electron ngoài cùng càng xa hạt nhân nên càng dễ tách. Vì vậy mức độ phản ứng với nước, oxygen, chlorine mãnh liệt dần từ Li đến Cs.`,
    },
    {
      type: "list",
      items: [
        r`Với oxygen: kim loại bị oxi hóa nhanh trong không khí, bề mặt mới cắt mất ánh kim chỉ sau vài giây. Ví dụ $\mathrm{4Li + O_2 \to 2Li_2O}$.`,
        r`Với chlorine: sodium nóng chảy cháy sáng trong khí chlorine, tạo khói trắng là muối ăn: $\mathrm{2Na + Cl_2 \xrightarrow{t^\circ} 2NaCl}$.`,
        r`Với nước: $\mathrm{2M + 2H_2O \to 2MOH + H_2}$. Li phản ứng êm dịu. Na nóng chảy thành giọt tròn chạy trên mặt nước. K bốc cháy. Rb và Cs gây nổ.`,
      ],
    },
    {
      type: "key",
      title: "Bảo quản và nhận biết",
      text: r`Sodium, potassium được ngâm chìm trong dầu hỏa để không tiếp xúc với oxygen và hơi nước trong không khí. Khi đốt hợp chất của kim loại nhóm IA trên ngọn lửa không màu, ngọn lửa có màu đặc trưng: Li đỏ tía, Na vàng, K tím nhạt.`,
    },
    { type: "heading", text: "Sodium chloride và công nghiệp chlorine – kiềm" },
    {
      type: "text",
      text: r`$\mathrm{NaCl}$ là gia vị, chất bảo quản thực phẩm, dùng pha nước muối sinh lí (0,9%) và là nguyên liệu đầu của ngành hóa chất. Điện phân dung dịch $\mathrm{NaCl}$ bão hòa có màng ngăn cho ba sản phẩm cùng lúc:`,
    },
    {
      type: "text",
      text: r`$\mathrm{2NaCl + 2H_2O \to 2NaOH + H_2 + Cl_2}$ (điện phân dung dịch, có màng ngăn).`,
    },
    {
      type: "figure",
      svg: `<svg viewBox="0 0 320 210" font-family="sans-serif" font-size="12"><rect x="40" y="60" width="240" height="120" fill="none" stroke="currentColor" stroke-width="2"/><line x1="160" y1="60" x2="160" y2="180" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><rect x="88" y="40" width="10" height="110" fill="currentColor"/><rect x="222" y="40" width="10" height="110" fill="currentColor"/><text x="93" y="32" text-anchor="middle" fill="currentColor">Anode (+)</text><text x="227" y="32" text-anchor="middle" fill="currentColor">Cathode (−)</text><text x="160" y="200" text-anchor="middle" fill="currentColor">Màng ngăn</text><text x="70" y="100" text-anchor="middle" fill="currentColor">Cl<tspan baseline-shift="sub" font-size="9">2</tspan> ↑</text><text x="258" y="100" text-anchor="middle" fill="currentColor">H<tspan baseline-shift="sub" font-size="9">2</tspan> ↑</text><text x="100" y="170" text-anchor="middle" fill="currentColor">dung dịch NaCl</text><text x="220" y="170" text-anchor="middle" fill="currentColor">dung dịch NaOH</text><text x="160" y="125" text-anchor="middle" fill="currentColor">Na<tspan baseline-shift="super" font-size="9">+</tspan> →</text></svg>`,
      caption: r`Bể điện phân dung dịch NaCl có màng ngăn: chlorine thoát ra ở anode, hydrogen và NaOH tạo ra ở cathode.`,
    },
    {
      type: "list",
      items: [
        r`Ở anode (cực dương): $\mathrm{2Cl^- \to Cl_2 + 2e}$.`,
        r`Ở cathode (cực âm): $\mathrm{2H_2O + 2e \to H_2 + 2OH^-}$. Ion $\mathrm{Na^+}$ không bị khử, nên dung dịch quanh cathode là dung dịch $\mathrm{NaOH}$.`,
        r`Màng ngăn không cho $\mathrm{Cl_2}$ gặp $\mathrm{NaOH}$. Nếu bỏ màng ngăn, hai chất này phản ứng với nhau tạo nước Javel: $\mathrm{Cl_2 + 2NaOH \to NaCl + NaClO + H_2O}$.`,
      ],
    },
    {
      type: "key",
      title: "Sodium hydroxide",
      text: r`$\mathrm{NaOH}$ (xút ăn da) là chất rắn màu trắng, hút ẩm mạnh, tan nhiều trong nước và tỏa nhiệt. Đây là base mạnh, dùng để sản xuất xà phòng, giấy, tơ sợi và tinh chế quặng nhôm. $\mathrm{NaOH}$ ăn mòn da nên phải đeo kính và găng tay khi dùng.`,
    },
    { type: "heading", text: "Sodium hydrogencarbonate và sodium carbonate" },
    {
      type: "table",
      table: {
        head: ["Tính chất", r`$\mathrm{NaHCO_3}$ (baking soda)`, r`$\mathrm{Na_2CO_3}$ (soda)`],
        rows: [
          ["Độ bền nhiệt", r`Kém bền: $\mathrm{2NaHCO_3 \xrightarrow{t^\circ} Na_2CO_3 + CO_2 + H_2O}$`, "Bền, không bị phân hủy khi nung"],
          ["Với acid", r`$\mathrm{NaHCO_3 + HCl \to NaCl + CO_2 + H_2O}$`, r`$\mathrm{Na_2CO_3 + 2HCl \to 2NaCl + CO_2 + H_2O}$`],
          ["Với dung dịch NaOH", r`$\mathrm{NaHCO_3 + NaOH \to Na_2CO_3 + H_2O}$`, "Không phản ứng"],
          ["Ứng dụng", "Bột nở, thuốc giảm đau dạ dày do thừa acid, bình chữa cháy", "Sản xuất thủy tinh, chất giặt rửa, giấy; làm mềm nước cứng"],
        ],
      },
    },
    {
      type: "text",
      text: r`$\mathrm{NaHCO_3}$ làm bánh nở xốp vì khi nướng nó giải phóng khí $\mathrm{CO_2}$. Nó làm giảm đau dạ dày vì trung hòa bớt $\mathrm{HCl}$ trong dịch vị. Dung dịch $\mathrm{Na_2CO_3}$ có môi trường base do ion $\mathrm{CO_3^{2-}}$ bị thủy phân: $\mathrm{CO_3^{2-} + H_2O \rightleftharpoons HCO_3^- + OH^-}$.`,
    },
    {
      type: "key",
      title: "Phương pháp Solvay sản xuất soda",
      text: r`Bước 1: $\mathrm{NaCl + NH_3 + CO_2 + H_2O \to NaHCO_3 \downarrow + NH_4Cl}$. $\mathrm{NaHCO_3}$ ít tan nhất trong hỗn hợp nên kết tinh và được lọc ra. Bước 2: $\mathrm{2NaHCO_3 \xrightarrow{t^\circ} Na_2CO_3 + CO_2 + H_2O}$. Khí $\mathrm{CO_2}$ được đưa quay lại bước 1, còn $\mathrm{NH_3}$ được tái sinh từ $\mathrm{NH_4Cl}$ bằng vôi. Nguyên liệu tiêu tốn chủ yếu chỉ là muối ăn và đá vôi, nên giá thành thấp.`,
    },
    {
      type: "example",
      q: r`Một nhà máy sản xuất soda theo phương pháp Solvay từ $1{,}17$ tấn $\mathrm{NaCl}$. Hiệu suất của cả quá trình là 80%. Tính khối lượng $\mathrm{Na_2CO_3}$ thu được (kg). Cho nguyên tử khối: C = 12; O = 16; Na = 23; Cl = 35,5.`,
      steps: [
        r`Gộp hai bước: cứ 2 mol $\mathrm{NaCl}$ tạo 2 mol $\mathrm{NaHCO_3}$, rồi tạo 1 mol $\mathrm{Na_2CO_3}$. Sơ đồ: $\mathrm{2NaCl \to Na_2CO_3}$.`,
        r`$n_{\mathrm{NaCl}} = \dfrac{1170}{58{,}5} = 20$ kmol.`,
        r`Theo lí thuyết: $n_{\mathrm{Na_2CO_3}} = \dfrac{20}{2} = 10$ kmol, ứng với $10 \cdot 106 = 1060$ kg.`,
        r`Hiệu suất 80%: $m = 1060 \cdot 0{,}8 = 848$ kg.`,
        r`Vậy nhà máy thu được 848 kg $\mathrm{Na_2CO_3}$.`,
      ],
    },
    {
      type: "example",
      q: r`Nung $20$ g hỗn hợp $\mathrm{Na_2CO_3}$ và $\mathrm{NaHCO_3}$ đến khối lượng không đổi, còn lại $16{,}9$ g chất rắn. Tính phần trăm khối lượng $\mathrm{NaHCO_3}$ trong hỗn hợp đầu. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      steps: [
        r`Chỉ $\mathrm{NaHCO_3}$ bị nhiệt phân: $\mathrm{2NaHCO_3 \xrightarrow{t^\circ} Na_2CO_3 + CO_2 + H_2O}$.`,
        r`Khối lượng giảm là khối lượng $\mathrm{CO_2}$ và hơi nước bay đi: $20 - 16{,}9 = 3{,}1$ g.`,
        r`Cứ 2 mol $\mathrm{NaHCO_3}$ thì khối lượng giảm $44 + 18 = 62$ g. Vậy $n_{\mathrm{NaHCO_3}} = 2 \cdot \dfrac{3{,}1}{62} = 0{,}1$ mol.`,
        r`$m_{\mathrm{NaHCO_3}} = 0{,}1 \cdot 84 = 8{,}4$ g.`,
        r`Phần trăm khối lượng: $\dfrac{8{,}4}{20} \cdot 100\% = 42\%$.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Một bạn nhúng đầu dây platinum sạch vào một mẫu phân bón dạng muối chloride rồi đưa vào ngọn lửa đèn khí không màu. Ngọn lửa chuyển sang màu tím nhạt. Mẫu phân bón nhiều khả năng chứa ion nào?`,
      options: [r`$\mathrm{Li^+}$`, r`$\mathrm{Na^+}$`, r`$\mathrm{K^+}$`, r`$\mathrm{NH_4^+}$`],
      answer: 2,
      explain: r`Hợp chất của potassium cho ngọn lửa màu tím nhạt. Hợp chất của lithium cho màu đỏ tía, của sodium cho màu vàng. Mẫu này là phân kali ($\mathrm{KCl}$).`,
    },
    {
      kind: "choice",
      q: r`Trong công nghiệp chlorine – kiềm, người ta điện phân dung dịch $\mathrm{NaCl}$ bão hòa trong bể có màng ngăn giữa hai điện cực. Màng ngăn có vai trò chính là gì?`,
      options: [
        r`Không cho $\mathrm{Cl_2}$ sinh ra ở anode phản ứng với $\mathrm{NaOH}$ tạo ra ở cathode.`,
        r`Làm cho ion $\mathrm{Na^+}$ bị khử thành kim loại sodium ở cathode.`,
        r`Ngăn không cho nước bị điện phân ở cathode.`,
        r`Làm tăng độ tan của $\mathrm{NaCl}$ trong nước.`,
      ],
      answer: 0,
      explain: r`Không có màng ngăn, $\mathrm{Cl_2}$ sẽ phản ứng với $\mathrm{NaOH}$ tạo nước Javel ($\mathrm{NaCl}$, $\mathrm{NaClO}$), không thu được xút và chlorine riêng. Trong dung dịch, $\mathrm{Na^+}$ không bị khử; ở cathode nước bị khử tạo $\mathrm{H_2}$ và $\mathrm{OH^-}$.`,
    },
    {
      kind: "tf",
      q: r`Giáo viên cắt một mẩu sodium nhỏ bằng hạt đậu xanh, thấm khô dầu rồi thả vào chậu thủy tinh đựng nước có nhỏ sẵn vài giọt phenolphthalein.`,
      statements: [
        {
          text: r`Mẩu sodium nổi trên mặt nước và nóng chảy thành giọt tròn.`,
          answer: true,
          explain: r`Sodium nhẹ hơn nước (khoảng 0,97 g/cm³). Phản ứng tỏa nhiệt, trong khi sodium nóng chảy ở khoảng 98 °C nên chảy thành giọt tròn.`,
        },
        {
          text: r`Dung dịch trong chậu chuyển sang màu hồng.`,
          answer: true,
          explain: r`$\mathrm{2Na + 2H_2O \to 2NaOH + H_2}$. $\mathrm{NaOH}$ là base mạnh nên làm phenolphthalein hóa hồng.`,
        },
        {
          text: r`Trong phản ứng này, nước đóng vai trò chất khử.`,
          answer: false,
          explain: r`Sodium nhường electron nên là chất khử. Nước nhận electron (H từ $+1$ xuống $0$ trong $\mathrm{H_2}$) nên là chất oxi hóa.`,
        },
        {
          text: r`Nếu thay sodium bằng mẩu potassium cùng kích thước thì phản ứng xảy ra êm dịu hơn.`,
          answer: false,
          explain: r`Tính khử tăng dần từ Li đến Cs. Potassium phản ứng với nước mãnh liệt hơn sodium và thường bốc cháy.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Baking soda ($\mathrm{NaHCO_3}$) có trong bột nở và trong một số thuốc giảm đau dạ dày. Trong công nghiệp, nó là sản phẩm trung gian của phương pháp Solvay. Cho nguyên tử khối: H = 1; C = 12; O = 16; Na = 23.`,
      statements: [
        {
          text: r`$\mathrm{NaHCO_3}$ làm giảm đau dạ dày vì phản ứng với $\mathrm{HCl}$ trong dịch vị.`,
          answer: true,
          explain: r`$\mathrm{NaHCO_3 + HCl \to NaCl + CO_2 + H_2O}$. Lượng acid thừa trong dạ dày giảm đi.`,
        },
        {
          text: r`Nung $\mathrm{NaHCO_3}$ đến khối lượng không đổi thu được chất rắn là $\mathrm{Na_2O}$.`,
          answer: false,
          explain: r`$\mathrm{2NaHCO_3 \xrightarrow{t^\circ} Na_2CO_3 + CO_2 + H_2O}$. $\mathrm{Na_2CO_3}$ bền nhiệt nên không phân hủy tiếp thành $\mathrm{Na_2O}$.`,
        },
        {
          text: r`Trong phương pháp Solvay, $\mathrm{NaHCO_3}$ tách ra khỏi dung dịch vì nó ít tan hơn các muối khác trong hỗn hợp.`,
          answer: true,
          explain: r`Dung dịch chứa các ion $\mathrm{Na^+}$, $\mathrm{NH_4^+}$, $\mathrm{Cl^-}$, $\mathrm{HCO_3^-}$. Trong các muối có thể tạo thành, $\mathrm{NaHCO_3}$ ít tan nhất nên kết tinh trước.`,
        },
        {
          text: r`Nhiệt phân hoàn toàn $16{,}8$ g $\mathrm{NaHCO_3}$ thu được $2{,}479$ L khí $\mathrm{CO_2}$ ở điều kiện chuẩn.`,
          answer: true,
          steps: [
            r`$n_{\mathrm{NaHCO_3}} = \dfrac{16{,}8}{84} = 0{,}2$ mol.`,
            r`$\mathrm{2NaHCO_3 \to Na_2CO_3 + CO_2 + H_2O}$ nên $n_{\mathrm{CO_2}} = 0{,}1$ mol.`,
            r`$V = 0{,}1 \cdot 24{,}79 = 2{,}479$ L. Phát biểu đúng.`,
          ],
        },
      ],
    },
    {
      kind: "short",
      q: r`Một bể điện phân dung dịch $\mathrm{NaCl}$ bão hòa có màng ngăn hoạt động với cường độ dòng điện không đổi $9\,650$ A trong 1 giờ. Coi hiệu suất điện phân là 100%. Tính khối lượng $\mathrm{NaOH}$ tạo thành theo kg (làm tròn đến hàng phần mười). Cho $F = 96\,500$ C/mol; nguyên tử khối: H = 1; O = 16; Na = 23.`,
      answer: "14,4",
      steps: [
        r`Số mol electron trao đổi: $n_e = \dfrac{It}{F} = \dfrac{9\,650 \cdot 3\,600}{96\,500} = 360$ mol.`,
        r`Ở cathode: $\mathrm{2H_2O + 2e \to H_2 + 2OH^-}$, nên $n_{\mathrm{OH^-}} = n_e = 360$ mol.`,
        r`$n_{\mathrm{NaOH}} = 360$ mol.`,
        r`$m_{\mathrm{NaOH}} = 360 \cdot 40 = 14\,400$ g $= 14{,}4$ kg.`,
      ],
    },
    {
      kind: "short",
      q: r`Một nhà máy cần sản xuất $5{,}3$ tấn soda ($\mathrm{Na_2CO_3}$) theo phương pháp Solvay. Hiệu suất của cả quá trình tính theo $\mathrm{NaCl}$ là 75%. Tính khối lượng $\mathrm{NaCl}$ cần dùng theo tấn (làm tròn đến hàng phần mười). Cho nguyên tử khối: C = 12; O = 16; Na = 23; Cl = 35,5.`,
      answer: "7,8",
      steps: [
        r`Sơ đồ: $\mathrm{2NaCl \to 2NaHCO_3 \to Na_2CO_3}$.`,
        r`$n_{\mathrm{Na_2CO_3}} = \dfrac{5300}{106} = 50$ kmol.`,
        r`Theo lí thuyết cần $n_{\mathrm{NaCl}} = 2 \cdot 50 = 100$ kmol, ứng với $100 \cdot 58{,}5 = 5850$ kg.`,
        r`Hiệu suất 75% nên thực tế cần $\dfrac{5850}{0{,}75} = 7800$ kg.`,
        r`Vậy cần 7,8 tấn $\mathrm{NaCl}$.`,
      ],
    },
  ],
};

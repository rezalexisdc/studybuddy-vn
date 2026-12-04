// Hóa học 12, chương 7: Nguyên tố nhóm IIA (kim loại kiềm thổ) và các hợp chất quan trọng của calcium.
const r = String.raw;

export default {
  title: "Nguyên tố nhóm IIA và hợp chất",
  goals: [
    r`Nêu được vị trí, cấu hình electron, trạng thái tự nhiên và tính khử của kim loại nhóm IIA.`,
    r`Nắm được xu hướng từ Mg đến Ba: độ tan của hydroxide và muối sulfate, độ bền nhiệt của muối carbonate và nitrate.`,
    r`Trình bày được tính chất, ứng dụng của $\mathrm{CaO}$, $\mathrm{Ca(OH)_2}$, $\mathrm{CaCO_3}$, $\mathrm{CaSO_4}$ và giải thích sự tạo thành thạch nhũ.`,
    r`Nhận biết được ion $\mathrm{Ca^{2+}}$, $\mathrm{Ba^{2+}}$ và tính toán được bài nung đá vôi có hiệu suất.`,
  ],
  blocks: [
    { type: "heading", text: "Vị trí, cấu hình electron và trạng thái tự nhiên" },
    {
      type: "text",
      text: r`Nhóm IIA gồm beryllium (Be), magnesium (Mg), calcium (Ca), strontium (Sr), barium (Ba) và radium (Ra, nguyên tố phóng xạ). Lớp electron ngoài cùng của nguyên tử có 2 electron: $ns^2$. Nguyên tử dễ nhường cả 2 electron này, nên trong hợp chất kim loại nhóm IIA luôn có số oxi hóa $+2$.`,
    },
    {
      type: "text",
      text: r`Trong tự nhiên, các nguyên tố nhóm IIA chỉ tồn tại ở dạng hợp chất. Nước biển chứa nhiều ion $\mathrm{Mg^{2+}}$, $\mathrm{Ca^{2+}}$. Một số khoáng vật thường gặp:`,
    },
    {
      type: "list",
      items: [
        r`Đá vôi, đá phấn, đá hoa (cẩm thạch): thành phần chính là $\mathrm{CaCO_3}$.`,
        r`Dolomite: $\mathrm{CaCO_3 \cdot MgCO_3}$. Magnesite: $\mathrm{MgCO_3}$.`,
        r`Thạch cao: $\mathrm{CaSO_4 \cdot 2H_2O}$. Barite: $\mathrm{BaSO_4}$.`,
        r`Fluorite: $\mathrm{CaF_2}$. Apatite: quặng chứa calcium phosphate.`,
      ],
    },
    { type: "heading", text: "Tính chất vật lí" },
    {
      type: "text",
      text: r`Mỗi nguyên tử góp 2 electron vào liên kết kim loại và có bán kính nhỏ hơn nguyên tử nhóm IA cùng chu kì. Liên kết kim loại vì thế bền hơn: kim loại nhóm IIA cứng hơn, nặng hơn và khó nóng chảy hơn kim loại nhóm IA cùng chu kì. Dù vậy chúng vẫn là kim loại nhẹ. Nhiệt độ nóng chảy và khối lượng riêng không biến đổi đều từ Be đến Ba, vì các kim loại có kiểu mạng tinh thể khác nhau.`,
    },
    { type: "heading", text: "Tính khử mạnh" },
    {
      type: "text",
      text: r`$\mathrm{M \to M^{2+} + 2e}$. Tính khử của kim loại nhóm IIA mạnh, chỉ kém kim loại nhóm IA cùng chu kì, và tăng dần từ Be đến Ba vì electron ngoài cùng ngày càng xa hạt nhân.`,
    },
    {
      type: "list",
      items: [
        r`Với oxygen: $\mathrm{2M + O_2 \xrightarrow{t^\circ} 2MO}$. Dải magnesium cháy trong không khí cho ngọn lửa sáng chói: $\mathrm{2Mg + O_2 \xrightarrow{t^\circ} 2MgO}$.`,
        r`Với nước: Be không phản ứng. Mg phản ứng chậm ở nhiệt độ thường, nhanh hơn khi đun nóng. Ca, Sr, Ba phản ứng mạnh ngay ở nhiệt độ thường: $\mathrm{M + 2H_2O \to M(OH)_2 + H_2}$.`,
      ],
    },
    {
      type: "key",
      title: "Màu ngọn lửa",
      text: r`Hợp chất của calcium cho ngọn lửa màu đỏ cam, của strontium màu đỏ son, của barium màu lục (vàng lục). Pháo hoa có màu đỏ và màu lục là nhờ muối của strontium và barium.`,
    },
    { type: "heading", text: "Xu hướng biến đổi tính chất của hợp chất" },
    {
      type: "table",
      table: {
        head: ["Hợp chất", "Mg", "Ca", "Sr", "Ba"],
        rows: [
          [r`Hydroxide $\mathrm{M(OH)_2}$`, "không tan", "ít tan", "tan", "tan nhiều hơn"],
          [r`Sulfate $\mathrm{MSO_4}$`, "tan nhiều", "ít tan", "không tan", "không tan"],
          [r`Carbonate $\mathrm{MCO_3}$`, "không tan", "không tan", "không tan", "không tan"],
          [r`Nitrate $\mathrm{M(NO_3)_2}$`, "tan", "tan", "tan", "tan"],
        ],
      },
    },
    {
      type: "key",
      title: "Ba xu hướng cần nhớ từ Mg đến Ba",
      text: r`Độ tan của hydroxide tăng dần: $\mathrm{Mg(OH)_2}$ không tan, $\mathrm{Ba(OH)_2}$ tan tốt. Độ tan của muối sulfate giảm dần: $\mathrm{MgSO_4}$ tan tốt, $\mathrm{BaSO_4}$ không tan. Độ bền nhiệt của muối carbonate và muối nitrate tăng dần: $\mathrm{MgCO_3}$ dễ bị nhiệt phân nhất, $\mathrm{BaCO_3}$ khó bị nhiệt phân nhất.`,
    },
    {
      type: "text",
      text: r`Phản ứng nhiệt phân: $\mathrm{MCO_3 \xrightarrow{t^\circ} MO + CO_2}$ và $\mathrm{2M(NO_3)_2 \xrightarrow{t^\circ} 2MO + 4NO_2 + O_2}$. Ion $\mathrm{M^{2+}}$ càng nhỏ thì hút ion oxide càng mạnh, càng dễ "giật" oxygen khỏi gốc $\mathrm{CO_3^{2-}}$. Ion $\mathrm{Mg^{2+}}$ nhỏ nhất nên muối của magnesium kém bền nhiệt nhất.`,
    },
    { type: "heading", text: "Hợp chất quan trọng của calcium" },
    {
      type: "list",
      items: [
        r`$\mathrm{CaO}$ (vôi sống): tác dụng mạnh với nước và tỏa nhiều nhiệt, $\mathrm{CaO + H_2O \to Ca(OH)_2}$. Dùng làm vật liệu xây dựng, khử chua đất, hút ẩm, xử lí nước thải.`,
        r`$\mathrm{Ca(OH)_2}$ (vôi tôi): ít tan; phần tan tạo dung dịch nước vôi trong, có tính base mạnh. Nước vôi hấp thụ $\mathrm{CO_2}$ tạo kết tủa: $\mathrm{Ca(OH)_2 + CO_2 \to CaCO_3 \downarrow + H_2O}$.`,
        r`$\mathrm{CaCO_3}$ (đá vôi): bị nhiệt phân ở khoảng 900 đến 1000 °C, $\mathrm{CaCO_3 \xrightarrow{t^\circ} CaO + CO_2}$. Tan trong acid: $\mathrm{CaCO_3 + 2HCl \to CaCl_2 + CO_2 + H_2O}$. Dùng sản xuất vôi, xi măng, thủy tinh, làm chất độn.`,
        r`$\mathrm{CaSO_4}$: thạch cao sống là $\mathrm{CaSO_4 \cdot 2H_2O}$. Nung nhẹ thạch cao sống thu được thạch cao nung $\mathrm{CaSO_4 \cdot 0{,}5H_2O}$. Trộn thạch cao nung với nước, nó đông cứng nhanh nên dùng để bó bột, đúc tượng, làm trần nhà. Thạch cao sống được thêm vào xi măng để điều chỉnh thời gian đông cứng.`,
      ],
    },
    {
      type: "key",
      title: "Hang động và thạch nhũ",
      text: r`$\mathrm{CaCO_3 + CO_2 + H_2O \rightleftharpoons Ca(HCO_3)_2}$. Chiều thuận: nước mưa hòa tan $\mathrm{CO_2}$ bào mòn dần núi đá vôi, tạo hang động. Chiều nghịch: nước chứa $\mathrm{Ca(HCO_3)_2}$ nhỏ giọt từ trần hang, $\mathrm{CO_2}$ thoát ra, $\mathrm{CaCO_3}$ kết tủa lại và tích tụ qua hàng nghìn năm thành thạch nhũ. Cặn trắng trong ấm đun nước cũng tạo ra theo chiều nghịch.`,
    },
    { type: "heading", text: "Nhận biết ion và vai trò của calcium với cơ thể" },
    {
      type: "list",
      items: [
        r`$\mathrm{Ca^{2+}}$: tạo kết tủa trắng với dung dịch muối carbonate, $\mathrm{Ca^{2+} + CO_3^{2-} \to CaCO_3 \downarrow}$. Kết tủa tan trong acid và có sủi bọt khí.`,
        r`$\mathrm{Ba^{2+}}$: tạo kết tủa trắng với dung dịch muối sulfate, $\mathrm{Ba^{2+} + SO_4^{2-} \to BaSO_4 \downarrow}$. Kết tủa không tan trong acid.`,
        r`Có thể dùng thêm màu ngọn lửa: calcium đỏ cam, barium lục.`,
      ],
    },
    {
      type: "text",
      text: r`Khoảng 99% calcium của cơ thể nằm trong xương và răng. Phần còn lại tham gia quá trình đông máu, co cơ và dẫn truyền thần kinh. Thiếu calcium, trẻ em dễ bị còi xương, người lớn tuổi dễ bị loãng xương. Sữa, tôm, cua, cá nhỏ ăn cả xương và rau xanh là nguồn calcium tốt. Vitamin D giúp cơ thể hấp thụ calcium.`,
    },
    {
      type: "example",
      q: r`Một lò vôi nung $1$ tấn đá vôi chứa 90% $\mathrm{CaCO_3}$ về khối lượng (còn lại là tạp chất trơ, không bị phân hủy). Hiệu suất phản ứng nung là 85%. Tính khối lượng $\mathrm{CaO}$ tạo thành và khối lượng chất rắn lấy ra khỏi lò (kg). Cho nguyên tử khối: C = 12; O = 16; Ca = 40.`,
      steps: [
        r`$m_{\mathrm{CaCO_3}} = 1000 \cdot 0{,}9 = 900$ kg, nên $n_{\mathrm{CaCO_3}} = \dfrac{900}{100} = 9$ kmol.`,
        r`$\mathrm{CaCO_3 \xrightarrow{t^\circ} CaO + CO_2}$. Hiệu suất 85% nên lượng phản ứng là $9 \cdot 0{,}85 = 7{,}65$ kmol.`,
        r`$m_{\mathrm{CaO}} = 7{,}65 \cdot 56 = 428{,}4$ kg.`,
        r`Khí $\mathrm{CO_2}$ bay đi: $7{,}65 \cdot 44 = 336{,}6$ kg.`,
        r`Chất rắn lấy ra gồm $\mathrm{CaO}$, $\mathrm{CaCO_3}$ chưa phân hủy và tạp chất: $1000 - 336{,}6 = 663{,}4$ kg.`,
      ],
    },
    {
      type: "example",
      q: r`Dẫn từ từ $3{,}7185$ L khí $\mathrm{CO_2}$ (điều kiện chuẩn) vào dung dịch chứa $0{,}1$ mol $\mathrm{Ca(OH)_2}$. Tính khối lượng kết tủa thu được khi phản ứng kết thúc. Cho nguyên tử khối: C = 12; O = 16; Ca = 40.`,
      steps: [
        r`$n_{\mathrm{CO_2}} = \dfrac{3{,}7185}{24{,}79} = 0{,}15$ mol.`,
        r`Đầu tiên: $\mathrm{Ca(OH)_2 + CO_2 \to CaCO_3 \downarrow + H_2O}$. Hết $0{,}1$ mol $\mathrm{CO_2}$, tạo $0{,}1$ mol $\mathrm{CaCO_3}$.`,
        r`Còn dư $0{,}05$ mol $\mathrm{CO_2}$, hòa tan bớt kết tủa: $\mathrm{CaCO_3 + CO_2 + H_2O \to Ca(HCO_3)_2}$.`,
        r`Kết tủa còn lại: $0{,}1 - 0{,}05 = 0{,}05$ mol.`,
        r`$m_{\mathrm{CaCO_3}} = 0{,}05 \cdot 100 = 5$ g.`,
      ],
    },
  ],
  practice: [
    {
      kind: "choice",
      q: r`Kim loại nhóm IIA nào sau đây không phản ứng với nước, kể cả khi đun nóng?`,
      options: ["Magnesium", "Beryllium", "Calcium", "Barium"],
      answer: 1,
      explain: r`Beryllium không phản ứng với nước. Magnesium phản ứng chậm ở nhiệt độ thường và nhanh hơn khi đun nóng. Calcium và barium phản ứng mạnh ngay ở nhiệt độ thường.`,
    },
    {
      kind: "choice",
      q: r`Bác sĩ dùng một loại bột trắng trộn với nước để bó cố định xương gãy; hỗn hợp này đông cứng sau vài phút. Loại bột đó có công thức nào sau đây?`,
      options: [r`$\mathrm{CaCO_3}$`, r`$\mathrm{CaSO_4 \cdot 2H_2O}$`, r`$\mathrm{CaO}$`, r`$\mathrm{CaSO_4 \cdot 0{,}5H_2O}$`],
      answer: 3,
      explain: r`Bột bó là thạch cao nung $\mathrm{CaSO_4 \cdot 0{,}5H_2O}$. Khi trộn với nước, nó kết hợp với nước và đông cứng nhanh thành thạch cao sống $\mathrm{CaSO_4 \cdot 2H_2O}$. Thạch cao sống đã đủ nước kết tinh nên không tự đông cứng được như vậy.`,
    },
    {
      kind: "tf",
      q: r`Có hai ống nghiệm, một ống đựng dung dịch $\mathrm{MgCl_2}$, một ống đựng dung dịch $\mathrm{BaCl_2}$ (đều không màu, cùng nồng độ 0,1 M). Một học sinh dùng kiến thức về xu hướng của nhóm IIA để phân biệt hai ống.`,
      statements: [
        {
          text: r`$\mathrm{Mg(OH)_2}$ tan trong nước tốt hơn $\mathrm{Ba(OH)_2}$.`,
          answer: false,
          explain: r`Độ tan của hydroxide tăng dần từ $\mathrm{Mg(OH)_2}$ đến $\mathrm{Ba(OH)_2}$. $\mathrm{Mg(OH)_2}$ không tan, còn $\mathrm{Ba(OH)_2}$ tan tốt.`,
        },
        {
          text: r`Nhỏ dung dịch $\mathrm{Na_2SO_4}$ vào hai ống, chỉ ống chứa $\mathrm{BaCl_2}$ xuất hiện kết tủa trắng.`,
          answer: true,
          explain: r`$\mathrm{Ba^{2+} + SO_4^{2-} \to BaSO_4 \downarrow}$. $\mathrm{MgSO_4}$ tan tốt nên ống còn lại không có hiện tượng.`,
        },
        {
          text: r`$\mathrm{MgCO_3}$ bị nhiệt phân ở nhiệt độ thấp hơn $\mathrm{BaCO_3}$.`,
          answer: true,
          explain: r`Độ bền nhiệt của muối carbonate tăng dần từ $\mathrm{MgCO_3}$ đến $\mathrm{BaCO_3}$, nên $\mathrm{MgCO_3}$ dễ bị phân hủy hơn.`,
        },
        {
          text: r`Đưa dung dịch $\mathrm{BaCl_2}$ vào ngọn lửa không màu, ngọn lửa chuyển sang màu đỏ cam.`,
          answer: false,
          explain: r`Hợp chất của barium cho ngọn lửa màu lục (vàng lục). Màu đỏ cam là của hợp chất calcium.`,
        },
      ],
    },
    {
      kind: "tf",
      q: r`Trong các hang động ở vùng núi đá vôi, nước ngầm chứa $\mathrm{Ca(HCO_3)_2}$ nhỏ giọt từ trần hang và tạo nên thạch nhũ. Quá trình liên quan đến cân bằng: $\mathrm{CaCO_3 + CO_2 + H_2O \rightleftharpoons Ca(HCO_3)_2}$.`,
      statements: [
        {
          text: r`Thành phần chính của thạch nhũ là $\mathrm{CaSO_4}$.`,
          answer: false,
          explain: r`Thạch nhũ là $\mathrm{CaCO_3}$ kết tủa lại từ $\mathrm{Ca(HCO_3)_2}$.`,
        },
        {
          text: r`Thạch nhũ được tạo thành theo chiều nghịch của cân bằng trên.`,
          answer: true,
          explain: r`Khi giọt nước ra khỏi khe đá, $\mathrm{CO_2}$ thoát vào không khí, $\mathrm{Ca(HCO_3)_2}$ chuyển lại thành $\mathrm{CaCO_3}$ không tan.`,
        },
        {
          text: r`Nước mưa hòa tan càng nhiều $\mathrm{CO_2}$ thì càng khó hòa tan đá vôi.`,
          answer: false,
          explain: r`Nồng độ $\mathrm{CO_2}$ tăng làm cân bằng chuyển dịch theo chiều thuận, đá vôi bị hòa tan nhiều hơn.`,
        },
        {
          text: r`Chiều thuận của cân bằng giải thích sự bào mòn núi đá vôi tạo thành hang động.`,
          answer: true,
          explain: r`$\mathrm{CaCO_3}$ không tan chuyển thành $\mathrm{Ca(HCO_3)_2}$ tan và bị nước cuốn đi, để lại khoảng rỗng trong núi đá.`,
        },
      ],
    },
    {
      kind: "short",
      q: r`Một lò nung vôi dùng $2{,}5$ tấn đá vôi chứa 80% $\mathrm{CaCO_3}$ về khối lượng (tạp chất không bị phân hủy). Hiệu suất phản ứng nung là 90%. Tính khối lượng $\mathrm{CaO}$ tạo thành theo kg (làm tròn đến hàng đơn vị). Cho nguyên tử khối: C = 12; O = 16; Ca = 40.`,
      answer: "1008",
      steps: [
        r`$m_{\mathrm{CaCO_3}} = 2500 \cdot 0{,}8 = 2000$ kg, nên $n_{\mathrm{CaCO_3}} = \dfrac{2000}{100} = 20$ kmol.`,
        r`$\mathrm{CaCO_3 \xrightarrow{t^\circ} CaO + CO_2}$. Lượng phản ứng: $20 \cdot 0{,}9 = 18$ kmol.`,
        r`$n_{\mathrm{CaO}} = 18$ kmol.`,
        r`$m_{\mathrm{CaO}} = 18 \cdot 56 = 1008$ kg.`,
      ],
    },
    {
      kind: "short",
      q: r`Một loại viên bổ sung calcium chứa $1{,}25$ g $\mathrm{CaCO_3}$ mỗi viên. Một người uống 2 viên mỗi ngày và cơ thể hấp thụ được 30% lượng calcium trong viên. Mỗi ngày người đó hấp thụ được bao nhiêu mg calcium từ viên uống? (Làm tròn đến hàng đơn vị.) Cho nguyên tử khối: C = 12; O = 16; Ca = 40.`,
      answer: "300",
      steps: [
        r`Hai viên chứa $2 \cdot 1{,}25 = 2{,}5$ g $\mathrm{CaCO_3}$.`,
        r`Trong $\mathrm{CaCO_3}$, calcium chiếm $\dfrac{40}{100} = 40\%$ khối lượng.`,
        r`$m_{\mathrm{Ca}} = 2{,}5 \cdot 0{,}4 = 1$ g $= 1000$ mg.`,
        r`Lượng hấp thụ: $1000 \cdot 0{,}3 = 300$ mg.`,
      ],
    },
  ],
};
